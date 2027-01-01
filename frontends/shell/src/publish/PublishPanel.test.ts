// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { createViewBoxStore } from "../feature/FeaturePanel";
import { DEFAULT_STYLE_STATE } from "../style/document";
import type { ResolvedScope } from "../workspace/scope";
import { PREPARE_CANCEL_KEY_PREFIX, prepareCancelKey } from "./client";
import PublishPanel, {
  answerIsCurrent,
  cancelControlVisible,
  CURRENT_VIEW_DISABLED_REASON,
  currentViewOptionDisabled,
  EXPORT_CANCEL_FAILED_LOG,
  EXPORT_RUNNING_NOTICE,
  formatBytesHashed,
  NAME_REFUSED_NOTICE,
  NAME_TAKEN_NOTICE,
  nextStateFromExportOutcome,
  PublishControls,
  requestExportCancel,
  resolvePublishScope,
  settleExportOutcome,
  stateAfterCancelRejected,
  stateAfterCancelRequested,
  stateAfterExportProgress,
  SUMMARY_CHANGED_NOTICE,
  summaryInputsKey,
} from "./PublishPanel";
import type { PublishControlsProps, PublishPanelState, SummaryAnswer, SummaryInputs } from "./PublishPanel";
import { FILTER_SCOPE_SENTENCE } from "./types";
import type { ExportOutcome, PublishSummary } from "./types";

// The mounted tests below drive the real panel with the host's commands replaced: the summary and the export are mocks the test answers, and every call is counted.
const host = vi.hoisted(() => ({
  summary: vi.fn(),
  export: vi.fn(),
  cancel: vi.fn(),
}));
vi.mock("./client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./client")>()),
  publishSummary: host.summary,
  publishExport: host.export,
  publishCancel: host.cancel,
  subscribePublishProgress: () => () => {},
}));

const HERE = dirname(fileURLToPath(import.meta.url));

function viewBox(xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox {
  return { xmin, ymin, xmax, ymax };
}

const SUMMARY: PublishSummary = {
  source_name: "parcels",
  source_content_hash: "sha256:abc",
  style_hash: "sha256:def",
  grantor: "os-user chris",
  row_scope: "row scope: the whole file",
  filter_scope: null,
  outcome_summary: "[P6 placeholder] This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest.",
  published_columns: "Columns published: id and the geometry only.",
  class_words: "[P6 placeholder] This writes a new folder. The app cannot undo that.",
  class_line: "publish-static-bundle — class 3 — irreversible",
  summary_digest: "sha256:digest-1",
};

const SUCCESS: Extract<ExportOutcome, { status: "success" }> = {
  status: "success",
  bundle_path: "C:\\out\\bundle",
  audit_path: "C:\\audit\\bundle.audit.jsonl",
  rows: 42,
  partitions: 2,
  total_bytes: 1000,
  manifest_bytes: 50,
  style_hash: "sha256:style-out",
  operation_digest: "d",
  build_millis: 12.5,
  grantor: "os-user grantor-out",
  source_content_hash: "sha256:source-out",
};

// RECORDED MUTATION for "UPP1" (export-current-view-after-unreported-fit): `currentViewOptionDisabled` returns false whatever it is given. Expected failure: the first case, "disabled while the map has no view box".
// OBSERVED AT 304ba2495dc7d4792ee9e104e146dfbc84b0a4b4: FAILED -- "disabled while the map has no view box": AssertionError: expected false to be true // Object.is equality; the render case "a disabled Current view shows the reason, and an available one shows none (UPP1)" also failed.
// Reverted after observing.
describe("currentViewOptionDisabled (NEXT-CUT.md P3 item 3; UPP1)", () => {
  it("disabled while the map has no view box", () => {
    expect(currentViewOptionDisabled(false)).toBe(true);
  });
  it("enabled once it has one", () => {
    expect(currentViewOptionDisabled(true)).toBe(false);
  });
});

describe("resolvePublishScope", () => {
  it("'whole' always yields whole-file, regardless of bbox", () => {
    expect(resolvePublishScope("whole", null)).toEqual({ kind: "whole-file" });
    expect(resolvePublishScope("whole", viewBox(1, 2, 3, 4))).toEqual({ kind: "whole-file" });
  });

  it("'current' with no view box (null) yields null -- the disabled option's own boundary case", () => {
    expect(resolvePublishScope("current", null)).toBeNull();
  });

  it("'current' sends the view box's four numbers as they are -- binding-local, not SKP, and nothing to decode", () => {
    const result = resolvePublishScope("current", viewBox(2683000.5, 1248000.25, 2684000.5, 1249000.25));
    expect(result).toEqual({
      kind: "viewport-bbox",
      bbox: { xmin: 2683000.5, ymin: 1248000.25, xmax: 2684000.5, ymax: 1249000.25 },
    });
  });
});

describe("nextStateFromExportOutcome -- one arm per host outcome", () => {
  it("success and succeeded-unaudited -> succeeded, carrying the outcome and the summary the click was made on", () => {
    expect(nextStateFromExportOutcome(SUCCESS, SUMMARY)).toEqual({ kind: "succeeded", outcome: SUCCESS, summary: SUMMARY });
    const unaudited: ExportOutcome = { status: "succeeded-unaudited", bundle_path: "C:\\out\\bundle", detail: "disk full" };
    expect(nextStateFromExportOutcome(unaudited, null)).toEqual({ kind: "succeeded", outcome: unaudited, summary: null });
  });

  it("picker-cancelled -> silent return to idle, never a refusal (NEXT-CUT.md P3 item 4)", () => {
    expect(nextStateFromExportOutcome({ status: "picker-cancelled" }, SUMMARY)).toEqual({ kind: "idle" });
  });

  // RELEASE-0.1 item 10 (DECISIONS-PENDING entry 7's ruled pre-fix): the pin phase's own
  // cancellation outcome, shown rather than silently absorbed -- distinct from `picker-cancelled`.
  it("cancelled -> a distinct, visible 'cancelled' state, never folded into idle or a refusal", () => {
    expect(nextStateFromExportOutcome({ status: "cancelled" }, SUMMARY)).toEqual({ kind: "cancelled" });
  });

  it("the four outcomes that write nothing each get their own state, never the generic refusal", () => {
    for (const status of ["name-taken", "summary-changed", "export-running", "name-refused"] as const) {
      expect(nextStateFromExportOutcome({ status }, SUMMARY)).toEqual({ kind: status });
    }
  });

  it("refused -> a formatted refusal carrying the host's message verbatim", () => {
    const next = nextStateFromExportOutcome({ status: "refused", message: "row filter not recordable" }, SUMMARY);
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") expect(next.refusal.message).toBe("row filter not recordable");
  });

  // The string is what `publish.rs::an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`
  // received at this branch's fix commit, byte-captured.
  it("refused, a typed refusal -> code publish.cancelled, message without the prefix", () => {
    const outcome: ExportOutcome = {
      status: "refused",
      message:
        "publish.cancelled: cancelled: no bundle exists under the destination name and the staging directory has been removed",
    };
    const next = nextStateFromExportOutcome(outcome, SUMMARY);
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.code).toBe("publish.cancelled");
      expect(next.refusal.message).toBe(
        "cancelled: no bundle exists under the destination name and the staging directory has been removed",
      );
    }
  });

  // The string is what `publish.rs::a_pin_phase_engine_failure_refuses_as_publish_engine` received
  // at this branch's fix commit, byte-captured on Windows (its OS text is Windows'); no assertion
  // below depends on that text.
  it("refused, pin-phase engine failure -> code publish.engine, message without the prefix", () => {
    const outcome: ExportOutcome = {
      status: "refused",
      message: "publish.engine: source: open for hashing: The system cannot find the file specified. (os error 2)",
    };
    const next = nextStateFromExportOutcome(outcome, SUMMARY);
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.code).toBe("publish.engine");
      expect(next.refusal.message.startsWith("publish.")).toBe(false);
    }
  });
});

describe("settleExportOutcome -- S2, the publish cut's own reviewer gate: the un-caught-await fix", () => {
  it("a resolved promise passes its ExportOutcome through unchanged", async () => {
    await expect(settleExportOutcome(Promise.resolve(SUCCESS))).resolves.toEqual(SUCCESS);
  });

  it("a REJECTED promise (an IPC failure, not a typed refusal) resolves to a refused ExportOutcome instead of rejecting", async () => {
    const outcome = await settleExportOutcome(Promise.reject(new Error("invoke() failed: the webview lost its IPC channel")));
    expect(outcome).toEqual({ status: "refused", message: "invoke() failed: the webview lost its IPC channel" });
  });

  it("a rejection that is not an Error instance still resolves (never throws) -- String(e) covers it", async () => {
    // eslint-disable-next-line prefer-promise-reject-errors -- deliberately a non-Error rejection,
    // proving the `e instanceof Error` branch's own fallback.
    const outcome = await settleExportOutcome(Promise.reject("a bare string rejection"));
    expect(outcome).toEqual({ status: "refused", message: "a bare string rejection" });
  });
});

describe("FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy", () => {
  it("matches frontends/shell/src-tauri/src/publish.rs::FILTER_SCOPE_SENTENCE exactly, Rust line-continuation collapsed", () => {
    const rustSource = readFileSync(join(HERE, "../../src-tauri/src/publish.rs"), "utf8");
    const re = /FILTER_SCOPE_SENTENCE\s*:\s*&str\s*=\s*"([\s\S]*?)"\s*;/;
    const match = rustSource.match(re);
    expect(match).not.toBeNull();
    // In-memory variant: the literal on the next line after a CRLF must capture the same text.
    // RECORDED MUTATION: with the regex's whitespace after `=` set back to one literal space, this test "FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy > matches ... Rust line-continuation collapsed" fails at the in-memory expect (expected undefined to be the file's captured value); observed on the corrected tree, base a0aae0e plus this change.
    const moved = rustSource.replace(/(FILTER_SCOPE_SENTENCE\s*:\s*&str\s*=)\s*"/, '$1 \t\r\n    "');
    expect(moved).not.toBe(rustSource);
    expect(moved.match(re)?.[1]).toBe((match as RegExpMatchArray)[1]);
    // Rust string-literal line continuation: a trailing `\` followed by a newline and the next
    // line's leading whitespace collapses to nothing (no inserted space) -- the ONE escape this
    // particular literal uses, so this is not a general Rust string parser, just enough to prove
    // the two copies are the same text.
    const collapsed = (match as RegExpMatchArray)[1].replace(/\\\r?\n[ \t]*/g, "");
    expect(collapsed).toBe(FILTER_SCOPE_SENTENCE);
  });

  // RECORDED MUTATION: M-N1, each literal (publish.rs and types.ts) put back to the Old as on main (the "[P6 placeholder] " sentence); expected failure: this test, at its equality assertion, the panel's FILTER_SCOPE_SENTENCE against the human's words; the pin test and the others stay green.
  it("the panel's FILTER_SCOPE_SENTENCE is the human's block (ii) N1 sentence, without the word current and with no mark", () => {
    expect(FILTER_SCOPE_SENTENCE).toBe("This export uses the map extent, not your filter. It can include features your filter hides.");
  });
});

// -----------------------------------------------------------------------------------------------
// MF1 (this batch's reviewer gate): a Cancel offered during the native-picker window, where no
// `CancelToken` is registered yet, could not cancel anything -- and latched the button at
// "Cancelling" for the rest of an uncancelled pin. The criterion is now "the first pin-phase
// progress event has arrived" (`cancelControlVisible`).
// -----------------------------------------------------------------------------------------------

const EXPORTING_BEFORE_ANY_EVENT: PublishPanelState = {
  kind: "exporting",
  phase: null,
  bytesDone: null,
  bytesTotal: null,
  cancelRequested: false,
  writing: false,
};

describe("cancelControlVisible -- MF1's own criterion", () => {
  it("false during the picker window: still preparing, no phase event yet, so no token is proven registered", () => {
    expect(cancelControlVisible(EXPORTING_BEFORE_ANY_EVENT)).toBe(false);
  });

  it("true once the pin phase has actually reported -- the event is emitted from inside the call the token was registered before", () => {
    const withPhase = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    expect(cancelControlVisible(withPhase)).toBe(true);
  });

  it("false in every settled state -- there is nothing running to cancel", () => {
    expect(cancelControlVisible({ kind: "idle" })).toBe(false);
    expect(cancelControlVisible({ kind: "cancelled" })).toBe(false);
  });
});

describe("stateAfterExportProgress", () => {
  it("folds phase and bytes in, leaving cancelRequested alone", () => {
    expect(stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 10, 100)).toEqual({
      kind: "exporting",
      phase: "pinning-source",
      bytesDone: 10,
      bytesTotal: 100,
      cancelRequested: false,
      writing: false,
    });
  });

  it("a late event after the phase settled is a silent no-op, never a resurrection of 'preparing'", () => {
    const settled: PublishPanelState = { kind: "cancelled" };
    expect(stateAfterExportProgress(settled, "pinning-source", 10, 100)).toEqual(settled);
  });

  it("an event carrying no byte counts is a publish phase: the pin's last counts are kept, and writing is set", () => {
    const withBytes = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 10, 100);
    expect(stateAfterExportProgress(withBytes, "streaming")).toEqual({ ...withBytes, phase: "streaming", writing: true });
  });
});

describe("requestExportCancel -- MF1: what a Cancel click may and may not do", () => {
  /** Applies the reducer updates the function pushes, so the assertions read the SAME state a
   * React `setState` would have produced -- not a list of un-applied updater functions. */
  function stateBox(initial: PublishPanelState) {
    let current = initial;
    return {
      apply: (update: (prev: PublishPanelState) => PublishPanelState) => {
        current = update(current);
      },
      get: () => current,
    };
  }

  it("a cancel request BEFORE the first phase event does not latch and never calls the host", async () => {
    const box = stateBox(EXPORTING_BEFORE_ANY_EVENT);
    const cancel = vi.fn().mockResolvedValue(false);
    await requestExportCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).not.toHaveBeenCalled();
    expect(box.get()).toEqual(EXPORTING_BEFORE_ANY_EVENT);
  });

  it("AFTER the first phase event: publishCancel is called with the prepare key, and the button latches", async () => {
    const running = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockResolvedValue(true);
    await requestExportCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: true });
  });

  it("a host answer of `false` (nothing found under the key) un-latches -- the pin is still running, so Cancel must stay clickable", async () => {
    const running = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockResolvedValue(false);
    await requestExportCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: false });
  });

  /**
   * **The re-review's own PROBE SCENARIO, shipped as a test.** `publishCancel` REJECTS (an IPC
   * failure -- `client.ts` rethrows whatever `invoke` rejected with) instead of answering `false`.
   * That is the same fact about the world as `false` -- nothing was cancelled, the pin is still
   * running -- so it must produce the same state: the latch cleared and a live Cancel back in the
   * operator's hands. Before the fix the rejection unwound out of `requestExportCancel`, leaving
   * `cancelRequested` latched forever (a disabled "Cancelling" over a running pin, MF1's own defect
   * through its other exit) and an unhandled rejection out of the `void requestExportCancel(...)`
   * call site.
   *
   * MUTATION (run, and its failure quoted in this commit's own message): delete the `try`/`catch`
   * in `requestExportCancel` so the `await cancel(...)` stands bare again, and this test fails --
   * the `await requestExportCancel(...)` below rejects with "IPC channel closed" before any
   * assertion runs.
   */
  it("a cancel call that REJECTS is treated as `false`: the latch clears, Cancel is live again, and the error is recorded", async () => {
    const running = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockRejectedValue(new Error("IPC channel closed"));
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});

    // No `.rejects` wrapper and no `.catch`: the point is that awaiting this RESOLVES.
    await requestExportCancel(box.get(), "ds_abc123", box.apply, cancel);

    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: false });
    expect(cancelControlVisible(box.get())).toBe(true);
    expect(logged).toHaveBeenCalledWith(EXPORT_CANCEL_FAILED_LOG, "IPC channel closed");
    logged.mockRestore();
  });

  it("a rejection that is not an Error is recorded as its string form, the same normalization settleExportOutcome uses", async () => {
    const running = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockRejectedValue("unknown attempt");
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});

    await requestExportCancel(box.get(), "ds_abc123", box.apply, cancel);

    expect(box.get()).toEqual({ ...running, cancelRequested: false });
    expect(logged).toHaveBeenCalledWith(EXPORT_CANCEL_FAILED_LOG, "unknown attempt");
    logged.mockRestore();
  });
});

describe("stateAfterCancelRequested / stateAfterCancelRejected", () => {
  it("requested latches only where a token is proven registered", () => {
    expect(stateAfterCancelRequested(EXPORTING_BEFORE_ANY_EVENT)).toEqual(EXPORTING_BEFORE_ANY_EVENT);
    const running = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1, 2);
    expect(stateAfterCancelRequested(running)).toEqual({ ...running, cancelRequested: true });
  });

  it("rejected clears the latch while preparing, and leaves any settled state untouched", () => {
    const latched = stateAfterCancelRequested(stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1, 2));
    expect(stateAfterCancelRejected(latched)).toMatchObject({ cancelRequested: false });
    expect(stateAfterCancelRejected({ kind: "cancelled" })).toEqual({ kind: "cancelled" });
  });
});

describe("formatBytesHashed -- a count of bytes read, never a rate, percentage or ETA (ADR-018)", () => {
  it("groups digits and names what was counted", () => {
    expect(formatBytesHashed(1048576, 5004376705)).toBe("1,048,576 / 5,004,376,705 bytes hashed");
  });

  it("a null done (an event carrying only a total) reads as zero", () => {
    expect(formatBytesHashed(null, 1000)).toBe("0 / 1,000 bytes hashed");
  });
});

// -----------------------------------------------------------------------------------------------
// MF3: the render surface itself. `renderToStaticMarkup` over `PublishControls` -- the panel's own
// disclosure body, one component down -- an in-house route (no DOM harness, no new dependency).
// -----------------------------------------------------------------------------------------------

function renderControls(state: PublishPanelState, overrides: Partial<PublishControlsProps> = {}): string {
  const raw = renderToStaticMarkup(
    createElement(PublishControls, {
      state,
      scope: "whole",
      currentViewAvailable: true,
      filterActive: false,
      answer: null,
      currentKey: null,
      onScopeChange: vi.fn(),
      onExportClick: vi.fn(),
      onCancelExporting: vi.fn(),
      ...overrides,
    })
  );
  return raw.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&").replaceAll("&#x2F;", "/");
}

const WHOLE_INPUTS: SummaryInputs = { datasetHandle: "ds_x", styleDoc: "{}", scope: { kind: "whole-file" }, filterActive: false };
/** An answer whose key equals the current one: the summary is shown. */
function currentAnswer(summary: PublishSummary = SUMMARY): Pick<PublishControlsProps, "answer" | "currentKey"> {
  const key = summaryInputsKey(WHOLE_INPUTS);
  return { answer: { key, inputs: WHOLE_INPUTS, staged: null, outcome: { status: "summary", summary } }, currentKey: key };
}
const exportButton = (html: string): string => html.match(/<button[^>]*class="publish-open"[^>]*>/)?.[0] ?? "";

describe("the rendered publish controls (MF3)", () => {
  it("a disabled Current view shows the reason, and an available one shows none (UPP1)", () => {
    expect(CURRENT_VIEW_DISABLED_REASON).toBe("The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset.");
    expect(renderControls({ kind: "idle" }, { currentViewAvailable: false })).toContain(CURRENT_VIEW_DISABLED_REASON);
    expect(renderControls({ kind: "idle" })).not.toContain("publish-scope-disabled-reason");
  });

  // RECORDED MUTATION for P1: `PublishControls` does not read `coloursUnanswered`. Expected failure: the line is absent when told.
  it("P1: the line on a Colour by that is not confirmed shows only when told, under the selection sentence, and Export stays enabled", () => {
    const line = "[P6 placeholder] It is not certain that this project's Colour by was set for this data file. Check the colours on the map before you export.";
    const told = renderControls({ kind: "idle" }, { ...currentAnswer(), coloursUnanswered: true });
    expect(told).toContain(line);
    expect(told.indexOf(line)).toBeGreaterThan(told.indexOf("publish-selection-sentence"));
    expect(exportButton(told)).toContain("publish-open");
    expect(exportButton(told)).not.toContain("disabled");
    expect(renderControls({ kind: "idle" }, currentAnswer())).not.toContain(line);
  });

  // RECORDED MUTATION: the panel's condition back to `filterActive` alone. Observed at ec847095ccbebcfc7ebdec78b23a572e00b219de: this test FAILED by name at its first `expect` (`expected ... not to contain 'publish-filter-scope-sentence'`). Reverted.
  // This test renders no summary (`answer` is null), so it is about the panel's own echo, which shows under Current view alone. A summary shown under Whole dataset with a filter on carries the host's `WHOLE_FILE_FILTER_SENTENCE` (`publish.rs`), and the panel shows it.
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
    const html = renderControls({ kind: "idle" }, { scope: "whole", filterActive: true });
    expect(html).not.toContain("publish-filter-scope-sentence");
    expect(html).not.toContain(FILTER_SCOPE_SENTENCE);
  });

  // RECORDED MUTATION: the panel's condition without `filterActive`. Observed at ec847095ccbebcfc7ebdec78b23a572e00b219de: this test FAILED by name at its filter-off case (`expected ... not to contain 'publish-filter-scope-sentence'`). Reverted.
  it("Current view shows the filter sentence with a filter on and not with it off, while no summary is shown", () => {
    const on = renderControls({ kind: "idle" }, { scope: "current", filterActive: true });
    expect(on).toContain("publish-filter-scope-sentence");
    expect(on).toContain(FILTER_SCOPE_SENTENCE);
    const off = renderControls({ kind: "idle" }, { scope: "current", filterActive: false });
    expect(off).not.toContain("publish-filter-scope-sentence");
    expect(off).not.toContain(FILTER_SCOPE_SENTENCE);
  });

  it("exporting, before any event: the placeholder label, no byte readout, and NO Cancel button (MF1)", () => {
    const html = renderControls(EXPORTING_BEFORE_ANY_EVENT);
    expect(html).toContain("Preparing…");
    expect(html).not.toContain("bytes hashed");
    expect(html).not.toContain("publish-preparing-cancel");
  });

  it("exporting, after the first pin event: the host's phase label, the bytes readout, and a live Cancel export", () => {
    const html = renderControls(stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705));
    expect(html).toContain("pinning-source");
    expect(html).toContain("1,048,576 / 5,004,376,705 bytes hashed");
    expect(html).toContain("publish-preparing-cancel");
    expect(html).toContain(">[P6 placeholder] Cancel export<");
    // No rate, no percentage, no ETA anywhere on this surface (ADR-018).
    expect(html).not.toMatch(/%|\bETA\b|\bper second\b|\bremaining\b/);
  });

  it("exporting, past the pin: the publish phase's label and the marked Exporting… label, with the pin's readout gone", () => {
    const pinned = stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 10, 100);
    const html = renderControls(stateAfterExportProgress(pinned, "streaming"));
    expect(html).toContain("streaming");
    expect(html).toContain("[P6 placeholder] Exporting…");
    expect(html).not.toContain("bytes hashed");
    expect(html).toContain(">[P6 placeholder] Cancel export<");
  });

  it("a cancel already requested: the button reads 'Cancelling' and is disabled", () => {
    const latched = stateAfterCancelRequested(stateAfterExportProgress(EXPORTING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705));
    const html = renderControls(latched);
    expect(html).toContain("Cancelling");
    expect(html).toMatch(/class="publish-preparing-cancel"[^>]*disabled/);
  });

  it("cancelled: the ADR-006 sentence, verbatim, and Export enabled again once a summary is shown", () => {
    const html = renderControls({ kind: "cancelled" }, currentAnswer());
    expect(html).toContain("Preparing stopped — nothing was written.");
    expect(exportButton(html)).not.toBe("");
    expect(exportButton(html)).not.toContain("disabled");
    expect(html).toContain("Export interactive map…");
  });

  it("exporting disables Export (one export at a time) -- the contrast that makes the cancelled case's re-enable real", () => {
    expect(exportButton(renderControls(EXPORTING_BEFORE_ANY_EVENT, currentAnswer()))).toContain("disabled");
  });

  it("the four host outcomes that write nothing each show their marked sentence, and no refusal block", () => {
    const shown = { "name-taken": NAME_TAKEN_NOTICE, "summary-changed": SUMMARY_CHANGED_NOTICE, "export-running": EXPORT_RUNNING_NOTICE, "name-refused": NAME_REFUSED_NOTICE } as const;
    for (const kind of Object.keys(shown) as (keyof typeof shown)[]) {
      const html = renderControls({ kind });
      expect(html, kind).toContain(shown[kind]);
      expect(shown[kind].startsWith("[P6 placeholder] "), kind).toBe(true);
      expect(html, kind).not.toContain("admission-refusal");
    }
  });

  // RECORDED MUTATION for "P1": `disabled` loses its `summary === null` term. Expected failure: the button is enabled with no summary shown.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P1: the Export button is disabled until the summary is shown": AssertionError: expected '<button type="button" class="publish-…' to contain 'disabled'. Reverted after observing.
  it("P1: the Export button is disabled until the summary is shown", () => {
    expect(exportButton(renderControls({ kind: "idle" }))).toContain("disabled");
    expect(exportButton(renderControls({ kind: "idle" }, currentAnswer()))).not.toContain("disabled");
  });

  // RECORDED MUTATION for "P2": the class line is rendered above Details (outside the `details` element). Expected failure: the class line is not inside Details.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P2: the class line renders inside Details, and the plain words outside": AssertionError: expected '<details class="publish-details"><sum…' to contain 'publish-static-bundle — class 3 — irr…'. Reverted after observing.
  it("P2: the class line renders inside Details, and the plain words outside", () => {
    const html = renderControls({ kind: "idle" }, currentAnswer());
    const details = html.match(/<details[\s\S]*?<\/details>/)?.[0] ?? "";
    expect(details).toContain(SUMMARY.class_line);
    expect(details).not.toContain(SUMMARY.class_words);
    expect(html.replace(details, "")).toContain(SUMMARY.class_words);
    expect(html.replace(details, "")).not.toContain(SUMMARY.class_line);
    // S-4's three labels sit in Details; the source hash only when it is known.
    expect(details).toContain("Style hash");
    expect(details).toContain("Grantor");
    expect(details).toContain("Source content hash");
    expect(renderControls({ kind: "idle" }, currentAnswer({ ...SUMMARY, source_content_hash: null }))).not.toContain("Source content hash");
  });

  // RECORDED MUTATION for "P5": `PublishControls` renders `<input className="publish-dialog-phrase">`. Expected failure: the phrase input is found.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P5: no element publish-dialog-phrase, no typed input and no expiry sentence render in any state": AssertionError: idle: expected '<div class="publish-controls"><p clas…' not to contain 'publish-dialog-phrase'. Reverted after observing.
  it("P5: no element publish-dialog-phrase, no typed input and no expiry sentence render in any state", () => {
    const states: PublishPanelState[] = [
      { kind: "idle" },
      EXPORTING_BEFORE_ANY_EVENT,
      { kind: "cancelled" },
      { kind: "name-taken" },
      { kind: "summary-changed" },
      { kind: "export-running" },
      { kind: "name-refused" },
      { kind: "refused", refusal: { code: "publish-refused", message: "m", fields: [] } },
      { kind: "succeeded", outcome: SUCCESS, summary: SUMMARY },
    ];
    for (const state of states) {
      const html = renderControls(state, currentAnswer());
      expect(html, state.kind).not.toContain("publish-dialog-phrase");
      expect(html, state.kind).not.toMatch(/<input(?![^>]*type="radio")/);
      expect(html, state.kind).not.toMatch(/expire|minutes/i);
    }
  });

  // RECORDED MUTATION for "P6": the audit path's row is omitted from the success view. Expected failure: the audit path is not found.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P6: the success view's Details carry the style hash, the grantor, the source hash, the folder and the audit path": AssertionError: expected '<details class="publish-details" open…' to contain 'C:\audit\bundle.audit.jsonl'. Reverted after observing.
  it("P6: the success view's Details carry the style hash, the grantor, the source hash, the folder and the audit path", () => {
    const html = renderControls({ kind: "succeeded", outcome: SUCCESS, summary: SUMMARY });
    const details = html.match(/<details[\s\S]*?<\/details>/)?.[0] ?? "";
    for (const value of [SUCCESS.style_hash, SUCCESS.grantor, SUCCESS.source_content_hash, SUCCESS.bundle_path, SUCCESS.audit_path, SUMMARY.class_line]) {
      expect(details).toContain(value);
    }
    expect(details).toContain("[P6 placeholder] Folder");
    expect(details).toContain("[P6 placeholder] Audit record");
    expect(html).toContain("Exported.");
    expect(html).not.toContain("build_millis");
  });

  // RECORDED MUTATION for "P7": `summaryInputsKey` leaves out the scope's box (the key is built from `scope.kind`). Expected failure: the earlier summary is shown under a moved map.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P7: a summary of an earlier state never enables Export -- the keys differ in each input, the view box alone among them": AssertionError: the view box alone (Current view): expected '<div class="publish-controls"><p clas…' not to contain 'row scope: the whole file'. Reverted after observing.
  it("P7: a summary of an earlier state never enables Export -- the keys differ in each input, the view box alone among them", () => {
    const box = (xmax: number): SummaryInputs => ({ ...WHOLE_INPUTS, scope: { kind: "viewport-bbox", bbox: { xmin: 0, ymin: 0, xmax, ymax: 10 } } });
    const shownKey = summaryInputsKey(box(10));
    const answer: SummaryAnswer = { key: shownKey, inputs: box(10), staged: null, outcome: { status: "summary", summary: SUMMARY } };
    const differing: Record<string, SummaryInputs> = {
      "the view box alone (Current view)": box(11),
      "the dataset handle": { ...box(10), datasetHandle: "ds_y" },
      "the style": { ...box(10), styleDoc: '{"v":2}' },
      "the row-scope choice": { ...box(10), scope: { kind: "whole-file" } },
      "the filter flag": { ...box(10), filterActive: true },
    };
    for (const [what, current] of Object.entries(differing)) {
      const html = renderControls({ kind: "idle" }, { answer, currentKey: summaryInputsKey(current) });
      expect(html, what).not.toContain(SUMMARY.row_scope);
      expect(html, what).not.toContain(SUMMARY.class_words);
      expect(exportButton(html), what).toContain("disabled");
      expect(answerIsCurrent(answer, summaryInputsKey(current)), what).toBe(false);
    }
    // No current inputs at all (Current view with no box): no summary, no enabled button.
    expect(answerIsCurrent(answer, null)).toBe(false);
    const equal = renderControls({ kind: "idle" }, { scope: "current", answer, currentKey: shownKey });
    expect(equal).toContain(SUMMARY.row_scope);
    expect(exportButton(equal)).not.toContain("disabled");
  });
});

// -----------------------------------------------------------------------------------------------
// The mounted panel: the real `PublishPanel` in jsdom, with the host's two commands answered by the test and every call counted.
// -----------------------------------------------------------------------------------------------

describe("the mounted panel", () => {
  const STAGED = { view: "v" } as unknown as ResolvedScope;
  const BOX = viewBox(0, 0, 100, 80);
  let container: HTMLDivElement;
  let root: Root;
  let store: ReturnType<typeof createViewBoxStore>;
  let checkStaged: ReturnType<typeof vi.fn>;
  let running: ReturnType<typeof vi.fn>;

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const pause = (ms: number) => act(async () => void (await new Promise((resolve) => setTimeout(resolve, ms))));
  const openSection = () => act(async () => q(".publish-disclosure")!.click());
  const clickExport = () => act(async () => q(".publish-open")!.click());
  const exportDisabled = () => q<HTMLButtonElement>(".publish-open")!.disabled;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    host.summary.mockReset().mockResolvedValue({ status: "summary", summary: SUMMARY });
    host.export.mockReset();
    host.cancel.mockReset();
    checkStaged = vi.fn(() => ({ ok: true }));
    running = vi.fn();
    store = createViewBoxStore();
    store.set(BOX);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  async function mount(): Promise<void> {
    await act(async () =>
      root.render(
        createElement(PublishPanel, {
          datasetHandle: "ds_x",
          style: DEFAULT_STYLE_STATE,
          filterActive: false,
          getViewBox: store.get,
          subscribeViewBox: store.subscribe,
          stageScope: () => STAGED,
          checkStagedScope: checkStaged as never,
          onExportRunning: running as never,
        })
      )
    );
  }

  /** Mounts, opens the section, and lets the summary arrive; then clicks Export and settles it with `outcome`, and waits past the debounce window to show nothing else is called. */
  async function exportWith(outcome: ExportOutcome): Promise<void> {
    host.export.mockResolvedValue(outcome);
    await mount();
    await openSection();
    expect(exportDisabled()).toBe(false);
    await clickExport();
    await pause(300);
  }
  const notice = () => q(".publish-notice")?.textContent;

  // RECORDED MUTATION for "P3": the panel calls `publishExport` again when the outcome is `name-taken`. Expected failure: `publishExport` was called twice.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P3: after NameTaken, publishExport was called exactly once and S-6 is shown": AssertionError: expected "vi.fn()" to be called 1 times, but got 2 times. Reverted after observing.
  it("P3: after NameTaken, publishExport was called exactly once and S-6 is shown", async () => {
    await exportWith({ status: "name-taken" });
    expect(host.export).toHaveBeenCalledTimes(1);
    expect(notice()).toBe(NAME_TAKEN_NOTICE);
    expect(q(".admission-refusal")).toBeNull();
  });

  // RECORDED MUTATION for "P4": the `summary-changed` state is settled through `RefusalBlock` (`{ kind: "refused", refusal: formatPublishRefusal("not exported") }`). Expected failure: S-8 is not shown.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P4: after SummaryChanged, publishExport was called exactly once and S-8 is shown, not the generic refusal block": AssertionError: expected undefined to be '[P6 placeholder] Not exported: what w…'. Reverted after observing.
  it("P4: after SummaryChanged, publishExport was called exactly once and S-8 is shown, not the generic refusal block", async () => {
    await exportWith({ status: "summary-changed" });
    expect(host.export).toHaveBeenCalledTimes(1);
    expect(notice()).toBe(SUMMARY_CHANGED_NOTICE);
    expect(q(".admission-refusal")).toBeNull();
    // The summary is taken again (read-only), so the section shows the host's present answer; the export is not.
    expect(host.summary).toHaveBeenCalledTimes(2);
  });

  // RECORDED MUTATION for "P8": `name-refused` is settled as `summary-changed`. Expected failure: the notice reads S-8.
  // OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "P8: after NameRefused, publishExport was called exactly once and S-23 is shown, not S-8": AssertionError: expected '[P6 placeholder] Not exported: what w…' to be '[P6 placeholder] Not exported: the fo…'. Reverted after observing.
  it("P8: after NameRefused, publishExport was called exactly once and S-23 is shown, not S-8", async () => {
    await exportWith({ status: "name-refused" });
    expect(host.export).toHaveBeenCalledTimes(1);
    expect(notice()).toBe(NAME_REFUSED_NOTICE);
    expect(notice()).not.toContain(SUMMARY_CHANGED_NOTICE);
  });

  it("the click sends the inputs the shown summary was asked for with its digest, and reports one run; a summary reports none", async () => {
    await exportWith({ status: "picker-cancelled" });
    expect(host.summary).toHaveBeenCalledTimes(1);
    expect(running).toHaveBeenCalledTimes(1);
    const [handle, styleDoc, scope, filterActive, digest] = host.export.mock.calls[0]!;
    expect([handle, scope, filterActive, digest]).toEqual(["ds_x", { kind: "viewport-bbox", bbox: BOX }, false, SUMMARY.summary_digest]);
    expect(host.summary.mock.calls[0]).toEqual(["ds_x", styleDoc, { kind: "viewport-bbox", bbox: BOX }, false]);
    expect(q(".publish-notice")).toBeNull(); // the picker was dismissed: nothing to report
  });

  it("a scope that changed since the summary was shown is refused at the click, before publishExport, with S-22", async () => {
    checkStaged.mockReturnValue({ ok: false, changed: ["filter", "view"] });
    host.export.mockResolvedValue({ status: "name-taken" });
    await mount();
    await openSection();
    await clickExport();
    expect(host.export).not.toHaveBeenCalled();
    expect(running).not.toHaveBeenCalled();
    expect(q(".admission-refusal-message")?.textContent).toBe(
      "[P6 placeholder] The export was not run, because the filter and the view changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again."
    );
  });

  it("a move of the map withdraws the summary at once, and the summary for the settled box follows one trailing wait later", async () => {
    await mount();
    await openSection();
    expect(q(".publish-export-summary")).not.toBeNull();
    const moved = viewBox(10, 10, 50, 40);
    await act(async () => store.set(moved));
    await act(async () => store.set(viewBox(20, 20, 60, 50))); // a further change restarts the wait
    expect(q(".publish-export-summary"), "withdrawn on the change, before any wait ends").toBeNull();
    expect(exportDisabled()).toBe(true);
    expect(host.summary).toHaveBeenCalledTimes(1);
    await pause(300);
    expect(host.summary).toHaveBeenCalledTimes(2);
    expect(host.summary.mock.calls[1]![2]).toEqual({ kind: "viewport-bbox", bbox: viewBox(20, 20, 60, 50) });
    expect(q(".publish-export-summary")).not.toBeNull();
    expect(exportDisabled()).toBe(false);
  });

  it("an answer for inputs that are no longer current is never shown and never enables Export", async () => {
    let answerFirst!: (value: unknown) => void;
    host.summary.mockReturnValueOnce(new Promise((resolve) => (answerFirst = resolve)));
    host.summary.mockReturnValue(new Promise(() => {})); // the ask for the settled box never answers in this test
    await mount();
    await openSection();
    await act(async () => store.set(viewBox(5, 5, 9, 9)));
    await pause(300);
    await act(async () => answerFirst({ status: "summary", summary: SUMMARY })); // the answer for the first box arrives late
    expect(q(".publish-export-summary")).toBeNull();
    expect(exportDisabled()).toBe(true);
  });

  // RECORDED MUTATION: M5, `summary === null` taken out of the Export button's `disabled`, applied alone at 983a9cdb124191603b99c4beaa81673410b7181a: this test failed by name at its first expect of `exportDisabled()`, expected false to be true; reverted.
  it("a refused summary stands in the summary's place and Export stays off", async () => {
    // The host's own text for the current view of a file with no covering.
    const message =
      "publish.engine: refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox); this slice has no spatial index (docs/07 open gate)";
    host.summary.mockResolvedValueOnce({ status: "refused", message });
    await mount();
    await openSection();
    expect(q(".admission-refusal-message")?.textContent).toBe(message.slice("publish.engine: ".length));
    expect(q(".publish-export-summary")).toBeNull();
    expect(exportDisabled()).toBe(true);
    await clickExport();
    expect(host.export).not.toHaveBeenCalled(); // the picker is the export command's, so none is asked for
    await act(async () => q<HTMLInputElement>('input[value="whole"]')!.click());
    expect(q(".admission-refusal")).toBeNull();
    expect(exportDisabled()).toBe(false);
  });
});

describe("prepareCancelKey -- pinned against publish.rs::prepare_cancel_key's own prefix (RELEASE-0.1 item 10)", () => {
  it("PREPARE_CANCEL_KEY_PREFIX matches frontends/shell/src-tauri/src/publish.rs::PREPARE_CANCEL_KEY_PREFIX exactly", () => {
    const rustSource = readFileSync(join(HERE, "../../src-tauri/src/publish.rs"), "utf8");
    const re = /PREPARE_CANCEL_KEY_PREFIX\s*:\s*&str\s*=\s*"([^"]*)"\s*;/;
    const match = rustSource.match(re);
    expect(match).not.toBeNull();
    // In-memory variant: the literal on the next line after a CRLF must capture the same text.
    // RECORDED MUTATION: with the regex's whitespace after `=` set back to one literal space, this test "prepareCancelKey -- pinned against publish.rs::prepare_cancel_key's own prefix > PREPARE_CANCEL_KEY_PREFIX matches ... exactly" fails at the in-memory expect (expected undefined to be the file's captured value); observed on the corrected tree, base a0aae0e plus this change.
    const moved = rustSource.replace(/(PREPARE_CANCEL_KEY_PREFIX\s*:\s*&str\s*=)\s*"/, '$1 \t\r\n    "');
    expect(moved).not.toBe(rustSource);
    expect(moved.match(re)?.[1]).toBe((match as RegExpMatchArray)[1]);
    expect((match as RegExpMatchArray)[1]).toBe(PREPARE_CANCEL_KEY_PREFIX);
  });

  it("prepareCancelKey concatenates the prefix and the dataset handle verbatim", () => {
    expect(prepareCancelKey("ds_abc123")).toBe(`${PREPARE_CANCEL_KEY_PREFIX}ds_abc123`);
  });
});
