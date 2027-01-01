// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The recovery offer (the recovery offer's preregistration, section 2.7 and Amendments 4, 17, 20 and 21). Client only: the kernel lists, recovers and
 * discards (`list_recoverable`, `recover_session`, `discard_recoverable`), and decides what can be offered; this file shows the list and turns each answer
 * into the owner's places.
 *
 * - **The list** is asked for at mount with no dataset (the sessions an earlier run left), and, for a reopen, once with the reopen's dataset (that project's
 *   record, shown after the reopen's notices). It is non-modal, and an entry no one answers stays in the kernel's store. Every string is the advisor's wording
 *   under the human's delegation of 2026-11-13, under the P6 marking; none is the human's. The two sentences of an answered entry are
 *   ADV-2026-12-28-19 A item 2, Cancel is ADV-2026-11-28-17 item 3, the others ADV-2026-11-23-39 item 1.
 * - **An answered entry keeps its place** after a Discard or a Recover that succeeded: its words, at least the height it had at the press, no button, and one
 *   of the two sentences, so that, at the same panel width, the answer itself moves no entry below it up. What comes or goes above the list or below it, and
 *   the panel's scroll bar, still can bring another button under the pointer. Once no entry with a button is left, the answered entries leave.
 * - **Recover** runs through `runAdmitPath` (`admission/AdmissionPanel.tsx`) with `admitRecovered` as its `admit`: `recover_session`, then `describe`.
 *   For a project's record it is `recover_session` with that open's handle, which opens nothing. What comes back is applied by `App.tsx`'s `handleRecovered`,
 *   which records no step.
 * - **Discard** asks first (`DiscardAsk.tsx`, by `App.tsx`'s one question) and is then `discardEntry`, on the record of the press. A `not-found` or `cannot-be-offered` entry offers Discard only.
 * - **Text from a file is bounded** (`project/shownText.ts`) before it reaches a place or the log, as `admitProject` does.
 * - **A refusal of the recover call writes `recover-refused`, and one after an `opened` reply writes `recover-describe-refused`** (ADV-2026-11-28-01 item 4);
 *   a refused discard writes `discard-refused`; a refused list (at mount or at a project's open) writes `recover-list-refused`; a success writes none of them.
 */

import { useEffect, useRef, useState } from "react";

import { describeOpened, type AdmissionOutcome, type Admitted } from "../admission/admitDataset";
import { isOpenInFlight, OPEN_LIVENESS_DELAY_MS, openCancelKey, openLivenessText, requestOpenCancel, runAdmitPath, type State } from "../admission/AdmissionPanel";
import { formatRefusal, type FormattedRefusal } from "../admission/formatRefusal";
import { useOpenHolder, type OpenPlace } from "../admission/openPlace";
import RefusalBlock from "../admission/RefusalBlock";
import { logSessionEvent } from "../diagnostics/log";
import { cancel, discardRecoverable, listRecoverable, recoverSession, SkpCallError } from "../skp/client";
import type { RecoverableRecord, ReopenCheck, StepIntent } from "../skp/types";
import type { DiscardQuestion } from "./DiscardAsk";
import { shownRefusal, shownText } from "./shownText";

/** R-S1, the list's heading. */
export const OFFER_HEADING = "[P6 placeholder] Unsaved changes from a session that did not close normally";
/** R-S2, an entry. */
export const ENTRY_TEXT = "[P6 placeholder] {file}, last change {time}";
/** R-S3, the two controls. */
export const RECOVER_LABEL = "[P6 placeholder] Recover";
export const DISCARD_LABEL = "[P6 placeholder] Discard";
/** An entry after a Discard or a Recover that succeeded. "These changes" are the steps the kernel kept for this entry. Of a history damaged in its middle,
 * Recover gives back the steps before the damage alone; a folder that a save failed to remove holds a copy of steps the save moved, and Discard removes that copy alone. */
export const DISCARDED_TEXT = "[P6 placeholder] These changes were discarded.";
export const RECOVERED_TEXT = "[P6 placeholder] These changes were recovered.";
/** R-S13, the control that cancels an open in flight (ADV-2026-11-28-17 item 3). */
export const CANCEL_LABEL = "[P6 placeholder] Cancel";
/** R-S4, shown by `App.tsx` after a recover whose check names a difference. */
export const CHANGED_TEXT = "[P6 placeholder] {file} has changed since then: {components}.";
/** R-S5, an entry whose data is not found. */
export const NOT_FOUND_TEXT = "[P6 placeholder] {file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.";
/** R-S6, the offer at a project's open. */
export const PROJECT_OFFER_TEXT = "[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at {time}.";
/** R-S7, the list's footer. */
export const MORE_TEXT = "[P6 placeholder] More unsaved sessions are kept than are shown here.";
/** R-S11, an entry the kernel cannot read. */
export const UNREADABLE_TEXT = "[P6 placeholder] These unsaved changes cannot be read. Discard removes them from this computer.";
/** R-S12, an entry a later version wrote. */
export const LATER_VERSION_TEXT = "[P6 placeholder] These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer.";
/** The first line of the question before a Discard: which entry, in a list at a start that holds more than one, and for a project's entry always. */
const PLACE_TEXT = "[P6 placeholder] Entry {n} of {count} in this list:";
const PROJECT_PLACE_TEXT = "[P6 placeholder] The entry of the project that is open:";

const TIME_OPTIONS: Intl.DateTimeFormatOptions = { dateStyle: "medium", timeStyle: "short" };

/** What a recover returns for the shell to apply: the steps, and the check of the data against the record's (`null` when nothing was opened). */
export interface Recovery {
  readonly steps: readonly StepIntent[];
  readonly check: ReopenCheck | null;
}

export type RecoveredOutcome =
  | Extract<AdmissionOutcome, { kind: "refused" }>
  | { kind: "admitted"; admitted: Admitted; recovery: Recovery }
  | { kind: "applied"; recovery: Recovery };

/**
 * Recover's `admit`: `recover_session`, then `describe` of the open it made. With a `dataset` the call opens nothing and its outcome is `applied`. A typed refusal is
 * bounded, logged once and returned; any other failure is rethrown, as `admitProject` rethrows it. A refusal of the recover call writes `recover-refused`, and one
 * that arrives after the `opened` reply (the describe's, after `describeOpened` has sent `close_dataset` and the close has settled or `DESCRIBE_FAILED_CLOSE_WAIT_MS` has passed, whichever is first) writes `recover-describe-refused` (ADV-2026-11-28-01 item 4).
 */
export async function admitRecovered(record: string, cancelKey: string, dataset: string | null): Promise<RecoveredOutcome> {
  let recovered = false;
  try {
    const reply = await recoverSession(record, cancelKey, dataset);
    if (reply.opened === null) return { kind: "applied", recovery: { steps: reply.steps, check: null } };
    recovered = true;
    const describe = await describeOpened(reply.dataset);
    return { kind: "admitted", admitted: { dataset: reply.dataset, describe, session: reply.opened.session }, recovery: { steps: reply.steps, check: reply.opened.check } };
  } catch (e) {
    if (!(e instanceof SkpCallError)) throw e;
    const refusal = shownRefusal(formatRefusal(e.skpError));
    if (recovered) {
      logSessionEvent("recover-describe-refused", `${refusal.code}: ${refusal.message}`);
    } else {
      logSessionEvent("recover-refused", `${refusal.code}: ${refusal.message}`);
    }
    return { kind: "refused", refusal };
  }
}

/** Discard: `null` when the record was removed, else the bounded refusal, logged once. */
export async function discardEntry(record: string): Promise<FormattedRefusal | null> {
  try {
    await discardRecoverable(record);
    return null;
  } catch (e) {
    if (!(e instanceof SkpCallError)) throw e;
    const refusal = shownRefusal(formatRefusal(e.skpError));
    logSessionEvent("discard-refused", `${refusal.code}: ${refusal.message}`);
    return refusal;
  }
}

interface Entry {
  record: string;
  /** The words shown, fixed when the list came. */
  text: string;
  /** The data file's bounded name, for R-S4. */
  file: string;
  recoverable: boolean;
  /** Set by a Discard or a Recover that succeeded: the sentence, and the entry's height when its button was pressed. */
  answered?: { readonly text: string; readonly height: number };
}

const newCancelKey = (): string => (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `recover-${Date.now()}-${Math.random()}`);
const fill = (text: string, slots: Record<string, string>): string => text.replace(/\{(file|time)\}/g, (_, slot: string) => slots[slot] ?? "");

function entryOf(item: RecoverableRecord, project: boolean, formatTime: (date: Date, options: Intl.DateTimeFormatOptions) => string): Entry {
  const file = shownText(item.file_name ?? "");
  const time = item.last_step_at === null ? "" : formatTime(new Date(item.last_step_at), TIME_OPTIONS);
  const { data } = item;
  if (data.state === "cannot-be-offered") return { record: item.record, text: data.reason === "later-version" ? LATER_VERSION_TEXT : UNREADABLE_TEXT, file, recoverable: false };
  if (data.state === "not-found") return { record: item.record, text: fill(NOT_FOUND_TEXT, { file }), file, recoverable: false };
  return { record: item.record, text: fill(project ? PROJECT_OFFER_TEXT : ENTRY_TEXT, { file, time }), file, recoverable: true };
}

interface Props {
  /** The open a reopen returned, for that project's record; `null` for the sessions an earlier run left. */
  projectDataset: string | null;
  /** Whether the open of `run` (the start offer's Recover) may go on: `App` asks what it has to ask and takes the place for the run. */
  confirmOpen: (run: string) => Promise<boolean>;
  /** The one place an open holds (`openPlace.ts`), given to the start offer alone: a project's Recover is no part of it. */
  openPlace?: OpenPlace;
  /** Answers no to the question that stands for `run`: a Discard in the list whose own Recover asked. */
  dropOpen?: (run: string) => void;
  /** App's question before a Discard; this list drops its own when it goes. */
  discardQuestion: DiscardQuestion;
  /** A recover's result: the admission it made (`null` for a project's record), what to apply, and the open the recover was asked for (`projectDataset`; `null` for the start offer). */
  onRecovered: (admitted: Admitted | null, recovery: Recovery, fileName: string, askedFor: string | null) => void;
  /** Whether an open is in flight elsewhere on the page (`App` gives it for the project's offer): Recover is not enabled while it is. Read only when `projectDataset !== null`. */
  openInFlight: boolean;
  /** Called with `isOpenInFlight(state)` of this offer's own `runAdmitPath` whenever it changes. */
  onOpenInFlightChange: (inFlight: boolean) => void;
  formatTime?: (date: Date, options: Intl.DateTimeFormatOptions) => string;
}

const defaultTime = (date: Date, options: Intl.DateTimeFormatOptions): string => date.toLocaleString(undefined, options);

export default function RecoveryOffer({ projectDataset, confirmOpen, openPlace, dropOpen, discardQuestion, onRecovered, openInFlight, onOpenInFlightChange, formatTime = defaultTime }: Props) {
  const [listed, setListed] = useState<{ entries: Entry[]; more: boolean } | null>(null);
  const [state, setState] = useState<State>({ kind: "idle", note: null });
  const [shown, setShown] = useState<FormattedRefusal | null>(null);
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState(false);
  const panelHolds = useOpenHolder(openPlace) === "panel";
  /** The run of this list's Recover while its open is being asked about. */
  const askingRef = useRef<string | null>(null);
  // The dataset whose refused list this offer has logged: strict mode runs the effect below twice for one offer, and the two calls write one line between them.
  const logged = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    let current = true;
    // A refused or failed list shows no offer: the records stay where they are. A typed refusal writes one `recover-list-refused` line, whether or not the offer is still mounted when it arrives, and any other failure writes none.
    Promise.resolve()
      .then(() => listRecoverable(projectDataset))
      .then(
        (reply) => current && setListed({ entries: reply.records.map((item) => entryOf(item, projectDataset !== null, formatTime)), more: reply.more }),
        (e: unknown) => {
          if (!(e instanceof SkpCallError) || logged.current === projectDataset) return;
          logged.current = projectDataset;
          const refusal = shownRefusal(formatRefusal(e.skpError));
          logSessionEvent("recover-list-refused", `${refusal.code}: ${refusal.message}`);
        }
      );
    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the list is asked for once for each open
  }, [projectDataset]);

  // A question about an entry of this list goes with the list. Neither dependency changes while this offer is mounted, so no standing question is dropped early.
  const { drop } = discardQuestion;
  useEffect(() => () => drop(projectDataset), [drop, projectDataset]);

  const ownOpenInFlight = isOpenInFlight(state);
  useEffect(() => {
    onOpenInFlightChange(ownOpenInFlight);
  }, [ownOpenInFlight, onOpenInFlightChange]);

  const key = openCancelKey(state);
  useEffect(() => {
    setLive(false);
    if (key === null) return;
    const timer = setTimeout(() => setLive(true), OPEN_LIVENESS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [key]);

  const answer = (record: string, text: string, height: number) =>
    setListed((prior) => {
      if (prior === null) return prior;
      const entries = prior.entries.map((e) => (e.record === record ? { ...e, answered: { text, height } } : e));
      return { ...prior, entries: entries.every((e) => e.answered !== undefined) ? [] : entries };
    });

  async function recover(entry: Entry, height: number): Promise<void> {
    setShown(null);
    if (projectDataset !== null) {
      // This Recover does not pass `confirmOpen`, which answers a standing question for every other open.
      drop(projectDataset);
      // Not looked at here: an open that begins while this Recover is in flight. Its steps can then be lost unasked.
      if (openInFlight) return;
      // A failure that is not a typed refusal (the page cannot reach the host) is rethrown by `admitRecovered` and leaves `busy` set, so this offer stays busy. Nothing here corrects that: what the shell does with such a failure is one question for every panel, the plan node `shell-failure-that-is-not-a-typed-refusal` (ADV-2026-11-28-17 item 4).
      setBusy(true);
      const outcome = await admitRecovered(entry.record, newCancelKey(), projectDataset);
      setBusy(false);
      if (outcome.kind === "applied") {
        onRecovered(null, outcome.recovery, entry.file, projectDataset);
        answer(entry.record, RECOVERED_TEXT, height);
      } else if (outcome.kind === "refused") setShown(outcome.refusal);
      return;
    }
    let recovery: Recovery | null = null;
    const outcome = await runAdmitPath(entry.record, {}, {
      admit: async (record, cancelKey) => {
        const result = await admitRecovered(record, cancelKey, null);
        if (result.kind === "applied") throw new Error("recover_session opened nothing for a null dataset");
        if (result.kind === "admitted") recovery = result.recovery;
        return result;
      },
      setState,
      onAdmitted: (admitted) => {
        if (recovery !== null) onRecovered(admitted, recovery, entry.file, null);
      },
      confirmOpen: async (run) => {
        askingRef.current = run;
        try {
          return await confirmOpen(run);
        } finally {
          if (askingRef.current === run) askingRef.current = null;
        }
      },
      releaseOpen: openPlace?.settle,
      makeCancelKey: newCancelKey,
    });
    if (outcome?.kind === "admitted") answer(entry.record, RECOVERED_TEXT, height);
  }

  /** The record is the one of the press. `discard_recoverable` compares nothing: a record that another window has since recovered, added steps to and left by a crash is removed as it then is. */
  async function discard(entry: Entry, height: number): Promise<void> {
    if (askingRef.current !== null) dropOpen?.(askingRef.current);
    // Answered entries are counted: each keeps its place in the list.
    const entries = listed?.entries ?? [];
    const place =
      projectDataset !== null ? PROJECT_PLACE_TEXT : entries.length > 1 ? PLACE_TEXT.replace("{n}", String(entries.indexOf(entry) + 1)).replace("{count}", String(entries.length)) : null;
    if (!(await discardQuestion.ask(projectDataset, { place, entry: entry.text }))) return;
    setShown(null);
    // A failure that is not a typed refusal is rethrown by `discardEntry` and leaves `busy` set, so this offer stays busy. Nothing here corrects that: the plan node `shell-failure-that-is-not-a-typed-refusal` takes it for every panel (ADV-2026-11-28-17 item 4).
    setBusy(true);
    const refusal = await discardEntry(entry.record);
    setBusy(false);
    if (refusal === null) answer(entry.record, DISCARDED_TEXT, height);
    else setShown(refusal);
  }

  if (listed === null || (listed.entries.length === 0 && !listed.more)) return null;
  const idle = !busy && !isOpenInFlight(state);
  const liveness = live ? openLivenessText(state) : null;
  const refusal = shown ?? (state.kind === "refused" ? state.refusal : null);
  // Read at the press, while the entry still has its buttons.
  const heightOf = (button: HTMLButtonElement): number => button.parentElement!.getBoundingClientRect().height;
  return (
    <div className="recovery-offer" role="group">
      {projectDataset === null && <h2 className="recovery-heading">{OFFER_HEADING}</h2>}
      <ul className="recovery-entries">
        {listed.entries.map((entry) => (
          <li key={entry.record} className="recovery-entry" style={entry.answered && { minHeight: entry.answered.height }}>
            <span className="recovery-entry-text">{entry.text}</span>
            {entry.answered !== undefined && <div className="recovery-answered">{entry.answered.text}</div>}
            {entry.answered === undefined && entry.recoverable && (
              <button type="button" className="recovery-recover" disabled={!idle || panelHolds || (projectDataset !== null && openInFlight)} onClick={(event) => void recover(entry, heightOf(event.currentTarget))}>
                {RECOVER_LABEL}
              </button>
            )}
            {entry.answered === undefined && (
              <button type="button" className="recovery-discard" disabled={!idle} onClick={(event) => void discard(entry, heightOf(event.currentTarget))}>
                {DISCARD_LABEL}
              </button>
            )}
          </li>
        ))}
      </ul>
      {listed.more && <p className="recovery-more">{MORE_TEXT}</p>}
      {key !== null && (
        <button type="button" className="recovery-cancel" onClick={() => requestOpenCancel(state, (cancelKey) => (openPlace?.cancel(cancelKey), cancel(cancelKey)))}>
          {CANCEL_LABEL}
        </button>
      )}
      {liveness !== null && <div className="recovery-liveness" role="status">{liveness}</div>}
      {state.kind === "idle" && state.note !== null && <p className="recovery-note">{state.note}</p>}
      {refusal !== null && <RefusalBlock refusal={refusal} />}
    </div>
  );
}
