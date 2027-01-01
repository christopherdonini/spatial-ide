// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";

import { recordNamed } from "../console/recorder";
import type { ExportOutcome, PublishProgressEvent, PublishScopeInput, SummaryOutcome } from "./types";

/**
 * NEXT-CUT.md P3 item B: recorded name-only, pre-invoke; resolved post-invoke, rethrown unchanged
 * -- inlined at each call site below rather than behind a shared helper that takes `command` as a
 * variable, deliberately: `console/surfaceCompleteness.test.ts`'s completeness scan classifies
 * every `invoke(`/`invoke<` call site by requiring a STRING LITERAL command name (its own file
 * header: "the ONE place invoke is ever called with a non-literal command name" is
 * `skp/client.ts::call()`); a shared `invokeRecorded(command, ...)` helper here would make
 * `command` a variable at its own `invoke(command, ...)` call site, which that scan would then
 * (rightly) flag as a second, unaccounted-for non-literal choke point outside `skp/client.ts`.
 */


/** `binding_publish_summary`'s own JS-visible key spelling: Tauri's `#[tauri::command]` macro
 * converts snake_case Rust parameter names to camelCase by default (`ArgumentCase::Camel`, the
 * macro's own default, unmodified anywhere in this crate) -- this is NOT the same discipline
 * `skp/client.ts` uses (whose commands take one already-snake_case request struct, unaffected by
 * this conversion since it is a single argument, not per-field). Read-only: no picker, no pin, no grant, no audit
 * log and no file (`publish.rs`'s `summary`); exactly the four inputs of the flow, and no destination.
 */
export async function publishSummary(
  datasetHandle: string,
  styleDoc: string,
  scope: PublishScopeInput,
  filterActive: boolean
): Promise<SummaryOutcome> {
  const entry = recordNamed("binding-command", "binding_publish_summary");
  try {
    const result = await invoke<SummaryOutcome>("binding_publish_summary", {
      datasetHandle,
      styleDoc,
      scope,
      filterActive,
    });
    entry.resolveOk();
    return result;
  } catch (e) {
    // S4 (reviewer gate, action-console P7 fixes): resolveThrew takes no message -- `e` is still
    // rethrown below unchanged, so the caller has the real text; the console does not, and the session log has it only where a caller or a global handler writes it
    // (BindingCommandHandle's own doc comment has where it still goes).
    entry.resolveThrew();
    throw e;
  }
}

/** `binding_publish_export` -- the four inputs of the flow and the digest of the summary the page shows. It opens
 * the **native** Save picker host-side, and the picker's accept is the approval (`publish.rs`'s module docs): the
 * destination never crosses from JS, and no typed value does either. **No comparison happens in this function or
 * anywhere else in this file**: the digest crosses unchanged, and the host's one comparison decides. */
export async function publishExport(
  datasetHandle: string,
  styleDoc: string,
  scope: PublishScopeInput,
  filterActive: boolean,
  summaryDigest: string
): Promise<ExportOutcome> {
  const entry = recordNamed("binding-command", "binding_publish_export");
  try {
    const result = await invoke<ExportOutcome>("binding_publish_export", {
      datasetHandle,
      styleDoc,
      scope,
      filterActive,
      summaryDigest,
    });
    entry.resolveOk();
    return result;
  } catch (e) {
    // S4: see `publishSummary` above.
    entry.resolveThrew();
    throw e;
  }
}

/** The `RunningPublishes` lookup key of an export's `CancelToken`, and the `attempt_id` of every progress event it
 * emits (the pin phase of RELEASE-0.1 item 10 and the publish phases alike) -- mirrors `frontends/shell/src-tauri/src/publish.rs::prepare_cancel_key`
 * EXACTLY (the two copies are pinned equal by `PublishPanel.test.ts` reading that file's own
 * source text, the same discipline `FILTER_SCOPE_SENTENCE` already established, above this file).
 * Computed client-side from `datasetHandle` alone -- a fact this shell already holds before it ever
 * calls `binding_publish_export` -- so the panel can register a `subscribePublishProgress`
 * listener AND a `publishCancel` call before the round trip even starts, with
 * **no new Tauri command**: `binding_publish_cancel` takes an arbitrary lookup string
 * (`publish.rs::prepare_cancel_key`'s own doc comment has the full reasoning for why this needs no
 * host-minted id and no new command). */
export const PREPARE_CANCEL_KEY_PREFIX = "prepare:";

export function prepareCancelKey(datasetHandle: string): string {
  return `${PREPARE_CANCEL_KEY_PREFIX}${datasetHandle}`;
}

/** `binding_publish_cancel` (`commands.rs`'s doc comment). `true` iff a running export under this key was found and
 * cancelled; `false` is not an error. Every export runs under the host-made [`prepareCancelKey`]; no attempt id exists. */
export async function publishCancel(attemptId: string): Promise<boolean> {
  const entry = recordNamed("binding-command", "binding_publish_cancel");
  try {
    const result = await invoke<boolean>("binding_publish_cancel", { attemptId });
    entry.resolveOk();
    return result;
  } catch (e) {
    // S4 (reviewer gate, action-console P7 fixes): resolveThrew takes no message -- `e` is still
    // rethrown below unchanged, so the caller has the real text; the action console does not, and the session log has it only where a caller or a global handler writes it
    // (BindingCommandHandle's own doc comment has where it still goes).
    entry.resolveThrew();
    throw e;
  }
}

/**
 * **DEV-ONLY E2E TEST SEAM.** `binding_publish_export_e2e_destination` (`commands.rs`,
 * `#[cfg(debug_assertions)]` -- compiled out of a release build entirely, not merely
 * runtime-gated; see that command's own doc comment for the full design note). Mirrors
 * `publishExport` exactly except it supplies `destination` directly instead of opening the
 * native Save picker, standing in for the picker and the approving click, which no CDP-driven E2E suite can reach
 * (`e2e/README.md`'s "Evidence class" paragraph).
 *
 * Everything after the picked name is the host's one inner function, the export command's too: the taken-name
 * check, the digest comparison and the withheld answer run as they do for the real command. **`e2e/publish.mjs`
 * therefore does not exercise the native picker itself -- only the operator's manual walkthrough does.**
 *
 * NEXT-CUT.md P3 item B: recorded exactly like every other binding command here, including in dev
 * sessions where this seam actually runs -- hiding it from the console would be a display lie.
 */
export async function publishExportWithDestination(
  datasetHandle: string,
  styleDoc: string,
  scope: PublishScopeInput,
  filterActive: boolean,
  summaryDigest: string,
  destination: string
): Promise<ExportOutcome> {
  const entry = recordNamed("binding-command", "binding_publish_export_e2e_destination");
  try {
    const result = await invoke<ExportOutcome>("binding_publish_export_e2e_destination", {
      datasetHandle,
      styleDoc,
      scope,
      filterActive,
      summaryDigest,
      destination,
    });
    entry.resolveOk();
    return result;
  } catch (e) {
    // S4: see `publishSummary` above.
    entry.resolveThrew();
    throw e;
  }
}

/** `publish.rs::PUBLISH_PROGRESS_EVENT` verbatim -- the one Tauri event name this seam emits. */
export const PUBLISH_PROGRESS_EVENT = "publish://progress";

/**
 * Subscribes to `PUBLISH_PROGRESS_EVENT`, filtered to `attemptId` (the event is broadcast to every
 * listener in the webview -- `tauri::Emitter::emit` has no per-attempt targeting, so the filter
 * happens here, not host-side). Returns an unsubscribe function; safe to call more than once.
 * `@tauri-apps/api/event`'s `listen` resolves asynchronously (it registers the listener over IPC),
 * so a caller that unsubscribes before that promise settles must not leak a live listener --
 * `cancelled` below covers exactly that race.
 *
 * `attemptId` is the [`prepareCancelKey`] of the export -- the filter is a plain string match.
 * `onPhase`'s two extra arguments are passed ONLY when the event itself carries them (the pin
 * phase's own `bytes_done`/`bytes_total`, non-null); every other phase still calls `onPhase` with
 * one argument, exactly as before this piece.
 */
export function subscribePublishProgress(
  attemptId: string,
  onPhase: (phase: string, bytesDone?: number, bytesTotal?: number) => void
): () => void {
  let unlisten: (() => void) | null = null;
  let cancelled = false;
  listen<PublishProgressEvent>(PUBLISH_PROGRESS_EVENT, (event) => {
    if (event.payload.attempt_id !== attemptId) return;
    const { phase, bytes_done, bytes_total } = event.payload;
    if (bytes_done != null && bytes_total != null) {
      onPhase(phase, bytes_done, bytes_total);
    } else {
      onPhase(phase);
    }
  }).then((fn) => {
    if (cancelled) {
      fn();
    } else {
      unlisten = fn;
    }
  });
  return () => {
    cancelled = true;
    unlisten?.();
  };
}
