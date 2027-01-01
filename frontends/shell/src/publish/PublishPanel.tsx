// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

import RefusalBlock from "../admission/RefusalBlock";
import type { FormattedRefusal } from "../admission/formatRefusal";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { recordNamed } from "../console/recorder";
import { registerE2eHook, unregisterE2eHook } from "../e2e-test-surface";
import { UNCONFIRMED_EXPORT_TEXT } from "../project/unanswered";
import { debounce } from "../streaming/debounce";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS } from "../streaming/viewportStreamManager";
import type { StyleState } from "../style/document";
import { toStyleDocument } from "../style/document";
import type { ResolvedScope, ScopeChange, ScopeCheck } from "../workspace/scope";
import { formatPublishRefusal } from "./formatPublishRefusal";
import {
  prepareCancelKey,
  publishCancel,
  publishExport,
  publishExportWithDestination,
  publishSummary,
  subscribePublishProgress,
} from "./client";
import { FILTER_SCOPE_SENTENCE } from "./types";
import type { ExportOutcome, PublishScopeInput, PublishSummary, SummaryOutcome } from "./types";

export type PublishScopeChoice = "whole" | "current";

/** How an export run ended (Amendment 7 item 2(a)): the export command's outcome. A summary call is not a run. */
export interface ExportRunEnd {
  outcome: ExportOutcome;
}

/**
 * What the panel reports to App when a run starts, once per run, at the Export click alone (Amendment 7 item 2(a)). A run is the export command to its outcome;
 * the summary call is not a run. `ended` never rejects. `cancel` is the existing `publishCancel` with the export's key, and its answer means
 * only that a token was found and set, never that the run stopped.
 */
export interface ExportRunReport {
  cancel: () => Promise<boolean>;
  ended: Promise<ExportRunEnd>;
}

/** The Export section's sentence that the selection is not used (milestone 2, Amendment 1 A6; ADR-024's scope is the whole file or the current view). A P6 placeholder. */
const EXPORT_SELECTION_SENTENCE = "[P6 placeholder] The selection is not used. The export covers the row scope chosen above.";

const SCOPE_CHANGE_WORDS: Record<ScopeChange, string> = {
  view: "the view",
  resource: "the dataset",
  generation: "the dataset's session",
  filter: "the filter",
  selection: "the selection",
};

/** S-22, a P6 placeholder: the page's refusal when the scope changed since the summary was shown, in the host's `refused` shape. */
function scopeChangedMessage(changed: readonly ScopeChange[]): string {
  const what = changed.map((c) => SCOPE_CHANGE_WORDS[c]).join(" and ");
  return `[P6 placeholder] The export was not run, because ${what} changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again.`;
}

/** S-6, a P6 placeholder: the host answered `name-taken`. */
export const NAME_TAKEN_NOTICE =
  "[P6 placeholder] A file or folder with that name already exists. Nothing was written and nothing was replaced. To export, choose Export interactive map… again and pick a new name.";
/** S-8, a P6 placeholder: the host answered `summary-changed`. */
export const SUMMARY_CHANGED_NOTICE =
  "[P6 placeholder] Not exported: what would be exported changed after it was shown. No folder was written. Check the summary above, then choose Export interactive map… again.";
/** S-18, a P6 placeholder: the host answered `export-running`. */
export const EXPORT_RUNNING_NOTICE =
  "[P6 placeholder] An export of this dataset is already running, so nothing was started. Wait for it to finish, or cancel it, then choose Export interactive map… again.";
/** S-23, a P6 placeholder: the host answered `name-refused` (gap D-6). */
export const NAME_REFUSED_NOTICE =
  "[P6 placeholder] Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one.";
/** S-2, S-9 and the new labels of S-12, P6 placeholders. S-3, S-4, S-10 and S-15 read as they did and carry no mark. */
const DETAILS_LABEL = "[P6 placeholder] Details";
const EXPORTING_LABEL = "[P6 placeholder] Exporting…";
const CANCEL_EXPORT_LABEL = "[P6 placeholder] Cancel export";
const FOLDER_LABEL = "[P6 placeholder] Folder";
const AUDIT_RECORD_LABEL = "[P6 placeholder] Audit record";

/**
 * Whether "Current view" may be chosen (`NEXT-CUT.md` P3 item 3: "if null -- no settled view yet
 * -- disable the option with a visible reason"). Pure over the boolean the panel derives from the
 * view box (`getViewBox() !== null`): the option needs a box the map shows, and its contents are not read.
 */
export function currentViewOptionDisabled(viewAvailable: boolean): boolean {
  return !viewAvailable;
}

/** Why "Current view" is disabled (the form's section 2.4, OPEN-1 (a)): shown while the view box is null, which it is after an open until the map first reports the view it shows (`getViewBox`'s doc). These words are the human's: the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06), approved with ADV-2026-12-06-14 item 4, in place of their words of 2026-10-14 (the form's Amendment 4, item 3). They are copied by script from the filed source that the form of the strings piece G-Y4 names (`strings-g-y4-current-view-reason`). */
export const CURRENT_VIEW_DISABLED_REASON =
  "The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset.";

/**
 * Builds the wire-shape `PublishScope` the summary and export commands expect from the view box (`App.tsx`'s `viewBox`):
 * its numbers are plain `f64`s already, nothing is decoded -- `publish.rs`'s own module docs: this is a binding-local command, not SKP,
 * so its `JsBbox` carries plain numbers, never SKP's wire encoding.
 *
 * Returns `null` when `"current"` is chosen but there is no view box -- the disabled
 * option's own boundary case, defended here too even though the real Publish button is already
 * disabled by `currentViewOptionDisabled` (never trust a UI-level guard as the only guard, this
 * codebase's own recurring discipline).
 */
export function resolvePublishScope(choice: PublishScopeChoice, bbox: AuthoritativeBbox | null): PublishScopeInput | null {
  if (choice === "whole") return { kind: "whole-file" };
  if (bbox === null) return null;
  return {
    kind: "viewport-bbox",
    bbox: {
      xmin: bbox.xmin,
      ymin: bbox.ymin,
      xmax: bbox.xmax,
      ymax: bbox.ymax,
    },
  };
}

/** The panel's own visible state after the Export click. `"exporting"` covers the whole round trip -- the native Save
 * picker, the pin of an unpinned source, and the publish phases -- under the one host-made key (`prepareCancelKey`).
 * `writing` is set once an event without byte counts arrives: only the pin phase carries them, so from then on the
 * pin's readout is not shown. The four notices are the host's outcomes that write nothing and are not errors; the
 * user clears each by clicking Export again, and the panel never calls `publishExport` by itself. */
export type PublishPanelState =
  | { kind: "idle" }
  | { kind: "exporting"; phase: string | null; bytesDone: number | null; bytesTotal: number | null; cancelRequested: boolean; writing: boolean }
  | { kind: "cancelled" }
  | { kind: "name-taken" }
  | { kind: "summary-changed" }
  | { kind: "export-running" }
  | { kind: "name-refused" }
  | { kind: "refused"; refusal: FormattedRefusal }
  | {
      kind: "succeeded";
      outcome: Extract<ExportOutcome, { status: "success" | "succeeded-unaudited" }>;
      /** The summary the click was made on, so Details show every field after a success (also when the outcome record could not be audited). */
      summary: PublishSummary | null;
    };

const EXPORTING_START: PublishPanelState = {
  kind: "exporting",
  phase: null,
  bytesDone: null,
  bytesTotal: null,
  cancelRequested: false,
  writing: false,
};

type ExportingState = Extract<PublishPanelState, { kind: "exporting" }>;

/**
 * Whether a Cancel control may be rendered at all -- **MF1, and the criterion the whole fix turns on**.
 *
 * `binding_publish_export` (`commands.rs`) awaits the NATIVE Save picker first and registers the run's `CancelToken` in
 * `RunningPublishes` only afterwards. So for the whole picker window there is no token under `prepareCancelKey(datasetHandle)`
 * for `binding_publish_cancel` to reach: a Cancel click there returned `false`, the panel latched `cancelRequested` anyway, and the
 * button sat disabled reading "Cancelling" while the export ran on, uncancelled.
 *
 * **The criterion is `state.phase !== null`: the first progress event has actually arrived.** That event is emitted from inside the
 * call the token was registered before, so its arrival is PROOF the token is registered and reachable. Before it, no Cancel is
 * offered: during the picker window the user's own cancel is the native dialog's Cancel (`picker-cancelled`), which no host-side
 * control can substitute for. A type predicate, so the transitions below narrow on the one criterion.
 */
export function cancelControlVisible(state: PublishPanelState): state is ExportingState {
  return state.kind === "exporting" && state.phase !== null;
}

/** A progress event folded into the panel's state -- pure, so every branch is testable without a DOM. Only ever updates while
 * still `"exporting"`, so a late event after the export settled is a silent no-op. An event without byte counts is a publish
 * phase: `writing` is set, and the pin's last counts are kept but not shown. */
export function stateAfterExportProgress(
  prev: PublishPanelState,
  phase: string,
  bytesDone?: number,
  bytesTotal?: number
): PublishPanelState {
  if (prev.kind !== "exporting") return prev;
  return {
    ...prev,
    phase,
    bytesDone: bytesDone ?? prev.bytesDone,
    bytesTotal: bytesTotal ?? prev.bytesTotal,
    writing: bytesDone === undefined || bytesTotal === undefined,
  };
}

/** The Cancel click's own latch -- set ONLY when a token is proven registered ([`cancelControlVisible`]). A request before the
 * first event changes nothing: the button it would have disabled is not rendered yet (MF1). */
export function stateAfterCancelRequested(prev: PublishPanelState): PublishPanelState {
  if (!cancelControlVisible(prev)) return prev;
  return { ...prev, cancelRequested: true };
}

/** The latch cleared again when the cancel request did not reach a running export -- `binding_publish_cancel` answered `false`
 * (nothing found under the key) or the call itself REJECTED ([`requestExportCancel`] treats a throw as `reached === false`). */
export function stateAfterCancelRejected(prev: PublishPanelState): PublishPanelState {
  if (prev.kind !== "exporting") return prev;
  return { ...prev, cancelRequested: false };
}

/** The prefix of the one diagnostic [`requestExportCancel`] writes when the cancel call rejects -- exported so
 * `PublishPanel.test.ts` asserts the exact text. The message is normalized the way [`settleExportOutcome`] normalizes a rejected export. */
export const EXPORT_CANCEL_FAILED_LOG = "publish: the export cancel request failed; the export may still be running";

/**
 * The Cancel request itself: guard, latch, call, un-latch on a miss. At module scope taking its collaborators as parameters, so
 * `PublishPanel.test.ts` proves both halves of MF1 without a DOM: a request before the first event neither latches nor calls the
 * host, and one after it calls `publishCancel` with `prepareCancelKey(datasetHandle)`. The guard is defence in depth, not the only
 * guard: the button is not rendered before the first event either. **A REJECTION is treated as `reached === false`**: nothing was
 * cancelled either way, so the un-latch is the same; the error is logged, not swallowed, and never becomes a `RefusalBlock`, since
 * the in-flight export call is what settles this panel.
 */
export async function requestExportCancel(
  state: PublishPanelState,
  datasetHandle: string,
  applyState: (update: (prev: PublishPanelState) => PublishPanelState) => void,
  cancel: (key: string) => Promise<boolean>
): Promise<void> {
  if (!cancelControlVisible(state)) return;
  applyState(stateAfterCancelRequested);
  let reached: boolean;
  try {
    reached = await cancel(prepareCancelKey(datasetHandle));
  } catch (e) {
    reached = false;
    console.error(EXPORT_CANCEL_FAILED_LOG, e instanceof Error ? e.message : String(e));
  }
  if (!reached) applyState(stateAfterCancelRejected);
}

/** The bytes readout's own text. Digit grouping via `toLocaleString`, no dependency; the locale is pinned to `en-US`. A COUNT of
 * bytes read against the source's own length: never a rate, a percentage or an ETA (ADR-018). */
export function formatBytesHashed(bytesDone: number | null, bytesTotal: number): string {
  return `${(bytesDone ?? 0).toLocaleString("en-US")} / ${bytesTotal.toLocaleString("en-US")} bytes hashed`;
}

/** The export command's outcome, turned into this panel's next state -- pure; the `switch` has one arm per host outcome and no
 * default, so the compiler refuses a missing one. `summary` is the one the click was made on. */
export function nextStateFromExportOutcome(outcome: ExportOutcome, summary: PublishSummary | null): PublishPanelState {
  switch (outcome.status) {
    case "success":
    case "succeeded-unaudited":
      return { kind: "succeeded", outcome, summary };
    case "refused":
      return { kind: "refused", refusal: formatPublishRefusal(outcome.message) };
    case "picker-cancelled":
      // Silent return to idle -- not an error: nothing was attempted.
      return { kind: "idle" };
    case "cancelled":
      // Cancelled during the pin phase: shown, not silent (unlike `picker-cancelled`).
      return { kind: "cancelled" };
    case "name-taken":
    case "summary-changed":
    case "export-running":
    case "name-refused":
      return { kind: outcome.status };
  }
}

/**
 * Awaits a `binding_publish_export*` call and ALWAYS resolves to an `ExportOutcome` -- an unexpected REJECTION (an IPC failure;
 * `invoke()`'s failure mode when a Tauri command's `Result::Err` is a bare string) is turned into a `refused` outcome, so the panel
 * never wedges in `"exporting"` with no refusal shown (`docs/01` principle 7; S2 of the publish cut's reviewer gate).
 */
export async function settleExportOutcome(promise: Promise<ExportOutcome>): Promise<ExportOutcome> {
  try {
    return await promise;
  } catch (e) {
    return { status: "refused", message: e instanceof Error ? e.message : String(e) };
  }
}

/** What a summary and an export are asked of: the four inputs of the flow. The destination and any typed value are not among them. */
export interface SummaryInputs {
  datasetHandle: string;
  styleDoc: string;
  scope: PublishScopeInput;
  filterActive: boolean;
}

/** The key of a set of inputs; under Current view the view box is in `scope`, so it is part of it. */
export function summaryInputsKey(inputs: SummaryInputs): string {
  return JSON.stringify([inputs.datasetHandle, inputs.styleDoc, inputs.scope, inputs.filterActive]);
}

/** One answer of `publishSummary`, keyed by the inputs it was asked for, with the scope staged when it was asked. */
export interface SummaryAnswer {
  key: string;
  inputs: SummaryInputs;
  staged: ResolvedScope | null;
  outcome: SummaryOutcome;
}

/**
 * **The one predicate** that decides whether an answer is shown and the Export button enabled: the answer's key equals the key of
 * the current inputs. From an input change or a move of the map until the answer for the current inputs arrives, an earlier answer is
 * withdrawn; an answer for inputs that are no longer current is never shown and never enables the button. `null` is no answer, or
 * no current inputs (Current view with no view box).
 */
export function answerIsCurrent(answer: SummaryAnswer | null, currentKey: string | null): answer is SummaryAnswer {
  return answer !== null && currentKey !== null && answer.key === currentKey;
}

export interface PublishPanelProps {
  /** `admitted.dataset` -- the opaque `ds_<hex>` handle the host resolves against the shell's own catalog (never a name or path crossing from JS). */
  datasetHandle: string;
  /** App-owned style state (`App.tsx`'s own `style`) -- this panel derives the wire-shape §5a document from it via `toStyleDocument`, the SAME producer `StylePanel` uses. */
  style: StyleState;
  /** `App.tsx`'s `activeFilter !== null` -- sent as the host's own `filter_active`, so the host can embed the filter-scope sentence in the summary. */
  filterActive: boolean;
  /** The Colour by is in force and was not set since a reopen that found the file changed (`project/unanswered.ts`). It adds a line and disables nothing. */
  coloursUnanswered?: boolean;
  /** The box the map shows, at CALL TIME (`App.tsx`'s `viewBox.get`), never a snapshotted value. `null` after each open until the canvas first reports the view it shows (`onViewShown`, `onViewportChanged` or `onViewportWithinLastQuery`, through `App.tsx`'s `showBox`). No data of this file is drawn while it is `null`: the automatic fit reports at the first batch with geometry. A box does not by itself mean that data is drawn: a pan before that batch reports one.
   * **When the map has a width or a height of 0 this is not an area the map shows:** after a resize to 0 it is the box from before (the canvas reports nothing),
   * and after a fit at size 0 it is a box computed for 1 px. Current view sends it as it is, at both reads at the click. */
  getViewBox: () => AuthoritativeBbox | null;
  /** Subscribes to changes of that box (`App.tsx`'s `viewBox.subscribe`), so the option's availability and the summary follow it. */
  subscribeViewBox: (listener: () => void) => () => void;
  /** The export's scope as it is now, resolved with each summary the panel asks for (`App.tsx`, over `workspace/scope.ts`'s `resolveScope`; the selection is not part of it). `null` when the view is gone. */
  stageScope: () => ResolvedScope | null;
  /** The staged scope against the current one (`checkScope`): ok, or what changed. A `null` staged scope never passes. */
  checkStagedScope: (staged: ResolvedScope | null) => ScopeCheck;
  /** Called once when the Export click starts a run (`App.tsx` holds an operation consumer on the resource until `ended` resolves). Never for a summary call. */
  onExportRunning: (run: ExportRunReport) => void;
}

/** What the command bar's `/export` calls (SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md section 2.7): it opens the Export disclosure and focuses the button, and starts nothing. */
export interface PublishPanelHandle {
  reveal(): void;
}

/** The refusal a summary call that throws becomes, in the host's `refused` shape. */
const NO_VIEW_YET_MESSAGE = "no settled view yet -- pan or zoom the canvas once first";

/**
 * The publish affordance (`NEXT-CUT.md` P3): collapsed-by-default disclosure, a scope choice, the host's summary and one
 * "Export interactive map…" button. Placed in the Export section of the Inspector's Layer tab
 * (`App.tsx`'s `"section.export"` slot; `layout/contributions.ts` and `layout/StudioLayout.tsx`
 * render the `section.*` slots there). `styles.css`'s `.publish-panel` comment opens with HISTORY
 * (milestone 1): its layout budget was measured on the stacked layout and does not describe the
 * current frame.
 *
 * **Accepting the Save picker is the approval**: the click calls `publishExport` with the inputs the shown summary was asked for and
 * its digest, and the host holds the export to that summary. **Default scope is "Current view"**; the summary states the scope in words (`row_scope`).
 */
const PublishPanel = forwardRef<PublishPanelHandle, PublishPanelProps>(function PublishPanel({
  datasetHandle,
  style,
  filterActive,
  coloursUnanswered,
  getViewBox,
  subscribeViewBox,
  stageScope,
  checkStagedScope,
  onExportRunning,
}, ref) {
  const [expanded, setExpanded] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  // `reveal` expands (recording the existing row only if the panel was closed) and asks for the focus, which the effect below moves once the button is mounted.
  useImperativeHandle(ref, () => ({ reveal() { if (!expanded) recordNamed("gui-action", "publish.togglePanelExpanded"); setExpanded(true); setRevealed((n) => n + 1); } }), [expanded]);
  useEffect(() => {
    if (revealed === 0) return;
    const root = rootRef.current;
    (root?.querySelector<HTMLButtonElement>(".publish-open:not(:disabled)") ?? root?.querySelector<HTMLElement>(".publish-disclosure"))?.focus();
  }, [revealed]);
  const [scope, setScope] = useState<PublishScopeChoice>("current");
  const viewBox = useSyncExternalStore(subscribeViewBox, getViewBox);
  const currentViewAvailable = viewBox !== null;
  const [state, setState] = useState<PublishPanelState>({ kind: "idle" });
  const [answer, setAnswer] = useState<SummaryAnswer | null>(null);
  const styleDoc = useMemo(() => JSON.stringify(toStyleDocument(style)), [style]);

  /** The inputs for `choice` with the box read now. `null` when Current view has no box. */
  function inputsFor(choice: PublishScopeChoice, box: AuthoritativeBbox | null): SummaryInputs | null {
    const scopeInput = resolvePublishScope(choice, box);
    return scopeInput === null ? null : { datasetHandle, styleDoc, scope: scopeInput, filterActive };
  }
  const currentInputs = inputsFor(scope, viewBox);
  const currentKey = currentInputs === null ? null : summaryInputsKey(currentInputs);

  // The latest answer, set together with the state and so readable before the next render (the e2e hook below reads it), and the sequence number of the latest ask.
  const answerRef = useRef<SummaryAnswer | null>(null);
  const askSeq = useRef(0);

  /** Takes the summary for `choice` on the box as it is now, stages the scope with it, and keeps the answer if no later ask was made. A call that throws becomes a refusal. */
  async function askSummary(choice: PublishScopeChoice = scope): Promise<SummaryOutcome> {
    const inputs = inputsFor(choice, getViewBox());
    if (inputs === null) return { status: "refused", message: NO_VIEW_YET_MESSAGE };
    const staged = stageScope();
    const seq = ++askSeq.current;
    let outcome: SummaryOutcome;
    try {
      outcome = await publishSummary(inputs.datasetHandle, inputs.styleDoc, inputs.scope, inputs.filterActive);
    } catch (e) {
      outcome = { status: "refused", message: e instanceof Error ? e.message : String(e) };
    }
    if (seq === askSeq.current) {
      answerRef.current = { key: summaryInputsKey(inputs), inputs, staged, outcome };
      setAnswer(answerRef.current);
    }
    return outcome;
  }
  const askRef = useRef(askSummary);
  useEffect(() => {
    askRef.current = askSummary;
  });

  // The summary is taken when the section opens and whenever the dataset handle, the style, the row-scope choice or the filter flag changes (under Current view the box is read at that moment).
  useEffect(() => {
    if (expanded) void askRef.current();
  }, [expanded, datasetHandle, styleDoc, scope, filterActive]);

  // Under Current view the summary follows the map: a change of the view-box store withdraws the shown summary at once (the key includes the box), and arms one trailing wait; when it ends the settled box is read and asked for.
  useEffect(() => {
    if (!expanded || scope !== "current") return;
    const settle = debounce(() => void askRef.current(), VIEWPORT_QUERY_MIN_INTERVAL_MS);
    const unsubscribe = subscribeViewBox(() => settle.call());
    return () => {
      unsubscribe();
      settle.cancel();
    };
  }, [expanded, scope, subscribeViewBox]);

  /**
   * One export run, shared by the click and the dev hook: reports the run, follows the export's progress under its key, awaits the
   * outcome and settles the panel. The run is reported once, here, and never for a summary call.
   */
  async function runExport(summary: PublishSummary | null, send: () => Promise<ExportOutcome>): Promise<ExportOutcome> {
    setState(EXPORTING_START);
    const unsubscribe = subscribePublishProgress(prepareCancelKey(datasetHandle), (phase, bytesDone, bytesTotal) => {
      setState((prev) => stateAfterExportProgress(prev, phase, bytesDone, bytesTotal));
    });
    const settled = settleExportOutcome(send());
    onExportRunning({
      cancel: () => publishCancel(prepareCancelKey(datasetHandle)),
      ended: settled.then((outcome): ExportRunEnd => ({ outcome })),
    });
    const outcome = await settled;
    unsubscribe();
    setState(nextStateFromExportOutcome(outcome, summary));
    // What would be exported changed after the summary was shown: take it again so the section shows the host's present answer. The export is never called again by the page.
    if (outcome.status === "summary-changed") void askRef.current();
    return outcome;
  }

  /** The scope staged with the summary against the scope now (section 2.5), before any export call. A refusal is S-22. */
  function scopeRefusal(staged: ResolvedScope | null): ExportOutcome | null {
    const check = checkStagedScope(staged);
    return check.ok ? null : { status: "refused", message: scopeChangedMessage(check.changed) };
  }

  function handleExportClick(): void {
    if (!answerIsCurrent(answer, currentKey) || answer.outcome.status !== "summary") return;
    const { inputs, staged } = answer;
    const { summary } = answer.outcome;
    const refusal = scopeRefusal(staged);
    if (refusal !== null) {
      setState(nextStateFromExportOutcome(refusal, summary));
      // The summary on screen was staged against a scope that is gone: take it again, so the next click is held to the scope as it is now. The export is not called.
      void askRef.current();
      return;
    }
    void runExport(summary, () => publishExport(inputs.datasetHandle, inputs.styleDoc, inputs.scope, inputs.filterActive, summary.summary_digest));
  }

  /**
   * **E2E TEST SEAM ONLY** -- no button in this component's own JSX calls this. Stands in for the picker and the approving click
   * (`publishExportWithDestination` -> `commands.rs`'s `binding_publish_export_e2e_destination`, `#[cfg(debug_assertions)]`, compiled
   * out of a release build): it sends the page's CURRENT inputs with the digest it is given, through the same run and the same
   * staged-scope check as the click. An E2E run through it does not exercise the native picker; only the operator's walkthrough does.
   */
  async function runExportWithDestination(scopeChoice: PublishScopeChoice, summaryDigest: string, destination: string): Promise<ExportOutcome> {
    const inputs = inputsFor(scopeChoice, getViewBox());
    if (inputs === null) {
      const outcome: ExportOutcome = { status: "refused", message: NO_VIEW_YET_MESSAGE };
      setState(nextStateFromExportOutcome(outcome, null));
      return outcome;
    }
    const refusal = scopeRefusal(answerRef.current?.staged ?? null);
    if (refusal !== null) {
      setState(nextStateFromExportOutcome(refusal, null));
      return refusal;
    }
    const shown = answerRef.current?.outcome;
    return runExport(shown?.status === "summary" ? shown.summary : null, () =>
      publishExportWithDestination(inputs.datasetHandle, inputs.styleDoc, inputs.scope, inputs.filterActive, summaryDigest, destination)
    );
  }

  /** The Cancel control (S-9): the same `publishCancel`, addressed at the export's key; best-effort, the in-flight export call is what settles this panel (see [`requestExportCancel`]). */
  function handleCancelExporting(): void {
    void requestExportCancel(state, datasetHandle, setState, publishCancel);
  }

  // E2E TEST SURFACE (dev builds only): `publishSummary` drives the SAME `askSummary` the panel's own effects call, and
  // `publishExportWithDestination` the SAME `runExport` the click calls -- not a second, parallel path (`e2e-test-surface.ts`'s own top comment doctrine).
  // Both exist for as long as this panel does, whether or not the disclosure is open.
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    registerE2eHook("publishSummary", (scopeOverride?: PublishScopeChoice) => askSummary(scopeOverride ?? scope));
    registerE2eHook(
      "publishExportWithDestination",
      (destination: string, summaryDigest: string, scopeOverride?: PublishScopeChoice) =>
        runExportWithDestination(scopeOverride ?? scope, summaryDigest, destination)
    );
    return () => {
      unregisterE2eHook("publishSummary");
      unregisterE2eHook("publishExportWithDestination");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datasetHandle, style, filterActive, scope]);

  return (
    <div ref={rootRef} className="publish-panel">
      <button
        type="button"
        className="publish-disclosure"
        onClick={() => {
          // S5 (reviewer gate, action-console P7 fixes): pure view state, same class-C treatment
          // as StylePanel's own togglePanelExpanded row.
          recordNamed("gui-action", "publish.togglePanelExpanded");
          setExpanded((v) => !v);
        }}
        aria-expanded={expanded}
      >
        {expanded ? "▾" : "▸"} Export
      </button>
      {expanded && (
        <PublishControls
          state={state}
          scope={scope}
          currentViewAvailable={currentViewAvailable}
          filterActive={filterActive}
          coloursUnanswered={coloursUnanswered}
          answer={answer}
          currentKey={currentKey}
          onScopeChange={setScope}
          onExportClick={handleExportClick}
          onCancelExporting={handleCancelExporting}
        />
      )}
    </div>
  );
});

export default PublishPanel;

export interface PublishControlsProps {
  state: PublishPanelState;
  scope: PublishScopeChoice;
  currentViewAvailable: boolean;
  filterActive: boolean;
  coloursUnanswered?: boolean;
  /** The latest summary answer and the key of the current inputs; the answer is shown only while [`answerIsCurrent`] holds. */
  answer: SummaryAnswer | null;
  currentKey: string | null;
  onScopeChange: (scope: PublishScopeChoice) => void;
  onExportClick: () => void;
  onCancelExporting: () => void;
}

/** The labelled fields of Details (S-4's three labels, kept: the source hash only when it is known), after the raw class line (S-3), drawn as sent. A field with no value is omitted. */
function DetailsFields({ classLine, styleHash, grantor, sourceHash, children }: { classLine: string | null; styleHash: string | null; grantor: string | null; sourceHash: string | null; children?: ReactNode }) {
  return (
    <>
      {classLine !== null && <p className="publish-class-line">{classLine}</p>}
      <dl className="publish-details-fields">
        {styleHash !== null && (
          <>
            <dt>Style hash</dt>
            <dd>{styleHash}</dd>
          </>
        )}
        {grantor !== null && (
          <>
            <dt>Grantor</dt>
            <dd>{grantor}</dd>
          </>
        )}
        {sourceHash !== null && (
          <>
            <dt>Source content hash</dt>
            <dd>{sourceHash}</dd>
          </>
        )}
        {children}
      </dl>
    </>
  );
}

/**
 * The disclosure's whole body, as a PURE function of the panel's state -- extracted from [`PublishPanel`]'s own JSX (which renders
 * exactly this, and nothing else, when expanded) so `PublishPanel.test.ts` can render it one-shot with `renderToStaticMarkup` in any
 * state a test cares to construct, including the two an operator can only reach mid-flight ("exporting", "cancelled"). Not a second,
 * parallel render path: this IS the panel's render, one component down.
 */
export function PublishControls({
  state,
  scope,
  currentViewAvailable,
  filterActive,
  coloursUnanswered,
  answer,
  currentKey,
  onScopeChange,
  onExportClick,
  onCancelExporting,
}: PublishControlsProps) {
  const currentDisabled = currentViewOptionDisabled(currentViewAvailable);
  const busy = state.kind === "exporting";
  const shown = answerIsCurrent(answer, currentKey) ? answer.outcome : null;
  const summary = shown?.status === "summary" ? shown.summary : null;

  return (
    <div className="publish-controls">
      {/* OPEN-4 (question round 66, item 4): the export label's one-line purpose, a P6 placeholder. */}
      <p className="publish-purpose">[P6 placeholder] Writes a folder containing an interactive map of this layer.</p>
      <fieldset className="publish-scope">
        <legend>Row scope</legend>
        <label>
          <input
            type="radio"
            name="publish-scope"
            value="whole"
            checked={scope === "whole"}
            onChange={() => onScopeChange("whole")}
          />
          Whole dataset
        </label>
        <label>
          <input
            type="radio"
            name="publish-scope"
            value="current"
            checked={scope === "current"}
            disabled={currentDisabled}
            onChange={() => onScopeChange("current")}
          />
          Current view
        </label>
        {currentDisabled && (
          <p className="publish-scope-disabled-reason">{CURRENT_VIEW_DISABLED_REASON}</p>
        )}
      </fieldset>

      {/* The page's own echo of the filter-scope sentence, while no summary is shown; the shown summary carries the host's copy. */}
      {summary === null && filterActive && scope === "current" && <p className="publish-filter-scope-sentence">{FILTER_SCOPE_SENTENCE}</p>}

      <p className="publish-selection-sentence">{EXPORT_SELECTION_SENTENCE}</p>
      {coloursUnanswered && <p className="publish-colours-unanswered">{UNCONFIRMED_EXPORT_TEXT}</p>}

      {summary !== null && (
        <div className="publish-export-summary">
          <p className="publish-row-scope">{summary.row_scope}</p>
          {summary.filter_scope !== null && <p className="publish-filter-scope-sentence">{summary.filter_scope}</p>}
          <p className="publish-columns">{summary.published_columns}</p>
          <p className="publish-outcome-summary">{summary.outcome_summary}</p>
          <p className="publish-class-words">{summary.class_words}</p>
          <details className="publish-details">
            <summary>{DETAILS_LABEL}</summary>
            <DetailsFields classLine={summary.class_line} styleHash={summary.style_hash} grantor={summary.grantor} sourceHash={summary.source_content_hash} />
          </details>
        </div>
      )}
      {shown?.status === "refused" && <RefusalBlock refusal={formatPublishRefusal(shown.message)} />}

      <button
        type="button"
        className="publish-open"
        onClick={onExportClick}
        disabled={busy || summary === null || (scope === "current" && currentDisabled)}
      >
        {busy ? (state.writing ? EXPORTING_LABEL : "Preparing…") : "Export interactive map…"}
      </button>

      {/* The wait's own phase label, bytes count (the pin phase's alone) and a live Cancel control, addressed at the export's key.
        * No duration/rate/ETA anywhere (ADR-018): only a plain "<done> / <total> bytes hashed" count.
        *
        * **The Cancel button renders only once `cancelControlVisible(state)` holds** -- MF1; see that function's own doc comment. */}
      {state.kind === "exporting" && (
        <div className="publish-preparing" role="status">
          <p className="publish-preparing-phase">{state.phase ?? "Preparing…"}</p>
          {!state.writing && state.bytesTotal !== null && (
            <p className="publish-preparing-fraction">{formatBytesHashed(state.bytesDone, state.bytesTotal)}</p>
          )}
          {cancelControlVisible(state) && (
            <button
              type="button"
              className="publish-preparing-cancel"
              onClick={onCancelExporting}
              disabled={state.cancelRequested}
            >
              {state.cancelRequested ? "Cancelling" : CANCEL_EXPORT_LABEL}
            </button>
          )}
        </div>
      )}

      {state.kind === "cancelled" && (
        <p className="publish-cancelled" role="status">
          Preparing stopped — nothing was written.
        </p>
      )}

      {state.kind === "name-taken" && <p className="publish-notice" role="alert">{NAME_TAKEN_NOTICE}</p>}
      {state.kind === "summary-changed" && <p className="publish-notice" role="alert">{SUMMARY_CHANGED_NOTICE}</p>}
      {state.kind === "export-running" && <p className="publish-notice" role="alert">{EXPORT_RUNNING_NOTICE}</p>}
      {state.kind === "name-refused" && <p className="publish-notice" role="alert">{NAME_REFUSED_NOTICE}</p>}

      {state.kind === "refused" && <RefusalBlock refusal={state.refusal} />}

      {state.kind === "succeeded" && (
        // A quiet summary block -- NO auto-open of anything (NEXT-CUT.md P3 item 4). Deliberately
        // omits `build_millis`: the evidence guard rail ("no perf figure anywhere ... the UI
        // publish path is UNMEASURED and stays that way this cut") -- see `types.ts`'s own
        // comment on that field.
        <div className="publish-summary" role="status">
          {state.outcome.status === "succeeded-unaudited" ? (
            <>
              <p className="publish-summary-headline">Bundle written, but its outcome record could not be audited.</p>
              <p className="publish-summary-detail">{state.outcome.detail}</p>
            </>
          ) : (
            <p className="publish-summary-headline">Exported.</p>
          )}
          {state.outcome.status === "success" && (
            <dl className="publish-summary-fields">
              <dt>Rows</dt>
              <dd>{state.outcome.rows}</dd>
              <dt>Partitions</dt>
              <dd>{state.outcome.partitions}</dd>
            </dl>
          )}
          {/* After a success Details show every field, with the folder and where the audit record is (the paths without the verbatim prefix, as the host sends them). */}
          <details className="publish-details" open>
            <summary>{DETAILS_LABEL}</summary>
            {state.outcome.status === "success" ? (
              <DetailsFields
                classLine={state.summary?.class_line ?? null}
                styleHash={state.outcome.style_hash}
                grantor={state.outcome.grantor}
                sourceHash={state.outcome.source_content_hash}
              >
                <dt>{FOLDER_LABEL}</dt>
                <dd>{state.outcome.bundle_path}</dd>
                <dt>{AUDIT_RECORD_LABEL}</dt>
                <dd>{state.outcome.audit_path}</dd>
              </DetailsFields>
            ) : (
              <DetailsFields
                classLine={state.summary?.class_line ?? null}
                styleHash={state.summary?.style_hash ?? null}
                grantor={state.summary?.grantor ?? null}
                sourceHash={state.summary?.source_content_hash ?? null}
              >
                <dt>{FOLDER_LABEL}</dt>
                <dd>{state.outcome.bundle_path}</dd>
              </DetailsFields>
            )}
          </details>
        </div>
      )}
    </div>
  );
}
