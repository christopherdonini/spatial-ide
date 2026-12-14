// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { PREPARE_CANCEL_KEY_PREFIX, prepareCancelKey } from "./client";
import type { DialogSettleResult } from "./PublishDialog";
import {
  cancelControlVisible,
  CURRENT_VIEW_DISABLED_REASON,
  currentViewOptionDisabled,
  formatBytesHashed,
  nextStateFromDialogSettled,
  nextStateFromPrepareOutcome,
  PREPARE_CANCEL_FAILED_LOG,
  PublishControls,
  requestPrepareCancel,
  resolvePublishScope,
  settlePrepareOutcome,
  stateAfterCancelRejected,
  stateAfterCancelRequested,
  stateAfterPinProgress,
} from "./PublishPanel";
import type { PublishControlsProps, PublishPanelState } from "./PublishPanel";
import { FILTER_SCOPE_SENTENCE } from "./types";
import type { ExecuteOutcome, PrepareOutcome, PublishPromptData } from "./types";

const HERE = dirname(fileURLToPath(import.meta.url));

function viewBox(xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox {
  return { xmin, ymin, xmax, ymax };
}

const PROMPT: PublishPromptData = {
  operation: "publish",
  class: 3,
  reversibility: "irreversible",
  source_name: "parcels",
  source_content_hash: "sha256:abc",
  style_hash: "sha256:def",
  destination_display: "C:\\out\\bundle",
  grantor: "os-user chris",
  grant_remaining_s: 120,
  row_scope: "row scope: the whole file",
  filter_scope: null,
  outcome_summary:
    'This will create a folder named "bundle" at C:\\out, containing the selected rows as one or ' +
    "more data partitions, the interactive viewer page, and a manifest.",
  published_columns: "Columns published: id and the geometry only.",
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

describe("nextStateFromPrepareOutcome", () => {
  it("prompt -> the dialog state, carrying attempt_id and the prompt verbatim", () => {
    const outcome: PrepareOutcome = { status: "prompt", attempt_id: "att_1", prompt: PROMPT };
    expect(nextStateFromPrepareOutcome(outcome)).toEqual({ kind: "dialog", attemptId: "att_1", prompt: PROMPT });
  });

  it("picker-cancelled -> silent return to idle, never a refusal (NEXT-CUT.md P3 item 4)", () => {
    const outcome: PrepareOutcome = { status: "picker-cancelled" };
    expect(nextStateFromPrepareOutcome(outcome)).toEqual({ kind: "idle" });
  });

  it("refused -> a formatted refusal carrying the host's message verbatim", () => {
    const outcome: PrepareOutcome = { status: "refused", message: "row filter not recordable" };
    const next = nextStateFromPrepareOutcome(outcome);
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.message).toBe("row filter not recordable");
    }
  });

  // RELEASE-0.1 item 10 (DECISIONS-PENDING entry 7's ruled pre-fix): the pin phase's own
  // cancellation outcome, shown rather than silently absorbed -- distinct from `picker-cancelled`
  // (a native-dialog dismissal with nothing to report).
  it("cancelled -> a distinct, visible 'cancelled' state, never folded into idle or a refusal", () => {
    const outcome: PrepareOutcome = { status: "cancelled" };
    expect(nextStateFromPrepareOutcome(outcome)).toEqual({ kind: "cancelled" });
  });

  // The string is what `publish.rs::a_pin_phase_engine_failure_refuses_as_publish_engine` received
  // at this branch's fix commit, byte-captured on Windows (its OS text is Windows'); no assertion
  // below depends on that text.
  it("refused, pin-phase engine failure -> code publish.engine, message without the prefix", () => {
    const outcome: PrepareOutcome = {
      status: "refused",
      message: "publish.engine: source: open for hashing: The system cannot find the file specified. (os error 2)",
    };
    const next = nextStateFromPrepareOutcome(outcome);
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.code).toBe("publish.engine");
      expect(next.refusal.message.startsWith("publish.")).toBe(false);
    }
  });
});

describe("nextStateFromDialogSettled", () => {
  const SUCCESS: ExecuteOutcome = {
    status: "success",
    bundle_path: "C:\\out\\bundle",
    rows: 42,
    partitions: 2,
    total_bytes: 1000,
    manifest_bytes: 50,
    style_hash: "h",
    operation_digest: "d",
    build_millis: 12.5,
  };

  it("abandoned -> idle", () => {
    const result: DialogSettleResult = { kind: "abandoned" };
    expect(nextStateFromDialogSettled(result)).toEqual({ kind: "idle" });
  });

  it("executed/success -> succeeded, carrying the outcome", () => {
    const result: DialogSettleResult = { kind: "executed", outcome: SUCCESS };
    expect(nextStateFromDialogSettled(result)).toEqual({ kind: "succeeded", outcome: SUCCESS });
  });

  it("executed/succeeded-unaudited -> succeeded too (a real bundle, reported distinctly by the UI's own render, not by which panel state it lands in)", () => {
    const outcome: ExecuteOutcome = { status: "succeeded-unaudited", bundle_path: "C:\\out\\bundle", detail: "disk full" };
    const result: DialogSettleResult = { kind: "executed", outcome };
    expect(nextStateFromDialogSettled(result)).toEqual({ kind: "succeeded", outcome });
  });

  it("executed/refused -> a formatted refusal", () => {
    const outcome: ExecuteOutcome = { status: "refused", message: "typed phrase did not match" };
    const next = nextStateFromDialogSettled({ kind: "executed", outcome });
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") expect(next.refusal.message).toBe("typed phrase did not match");
  });

  // The string is what `publish.rs::an_execute_time_publish_refusal_carries_its_typed_code_and_a_permission_refusal_does_not`
  // received at this branch's fix commit, byte-captured.
  it("executed/refused, execute-time typed refusal -> code publish.cancelled, message without the prefix", () => {
    const outcome: ExecuteOutcome = {
      status: "refused",
      message:
        "publish.cancelled: cancelled: no bundle exists under the destination name and the staging directory has been removed",
    };
    const next = nextStateFromDialogSettled({ kind: "executed", outcome });
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.code).toBe("publish.cancelled");
      expect(next.refusal.message).toBe(
        "cancelled: no bundle exists under the destination name and the staging directory has been removed",
      );
    }
  });

  it("executed/unknown-attempt -> a refusal explaining nothing was authorized or denied", () => {
    const outcome: ExecuteOutcome = { status: "unknown-attempt" };
    const next = nextStateFromDialogSettled({ kind: "executed", outcome });
    expect(next.kind).toBe("refused");
    if (next.kind === "refused") {
      expect(next.refusal.message).toMatch(/no longer known to the host/);
    }
  });
});

describe("settlePrepareOutcome -- S2, this cut's own reviewer gate: the un-caught-await fix", () => {
  it("a resolved promise passes its PrepareOutcome through unchanged", async () => {
    const outcome: PrepareOutcome = { status: "prompt", attempt_id: "att_1", prompt: PROMPT };
    await expect(settlePrepareOutcome(Promise.resolve(outcome))).resolves.toEqual(outcome);
  });

  it("a REJECTED promise (an IPC failure, not a typed refusal) resolves to a refused PrepareOutcome instead of rejecting", async () => {
    const rejected = Promise.reject(new Error("invoke() failed: the webview lost its IPC channel"));
    const outcome = await settlePrepareOutcome(rejected);
    expect(outcome).toEqual({
      status: "refused",
      message: "invoke() failed: the webview lost its IPC channel",
    });
  });

  it("a rejection that is not an Error instance still resolves (never throws) -- String(e) covers it", async () => {
    // eslint-disable-next-line prefer-promise-reject-errors -- deliberately a non-Error rejection,
    // proving the `e instanceof Error` branch's own fallback.
    const rejected = Promise.reject("a bare string rejection");
    const outcome = await settlePrepareOutcome(rejected);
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

  // RECORDED MUTATION: M-N1, each literal (publish.rs and types.ts) put back to the Old as on release/v0.2 before this piece (the "[P6 placeholder] " sentence); expected failure: this test, at its equality assertion, the panel's FILTER_SCOPE_SENTENCE against the human's words; the pin test and the others stay green.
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

const PREPARING_BEFORE_ANY_EVENT: PublishPanelState = {
  kind: "preparing",
  phase: null,
  bytesDone: null,
  bytesTotal: null,
  cancelRequested: false,
};

describe("cancelControlVisible -- MF1's own criterion", () => {
  it("false during the picker window: still preparing, no phase event yet, so no token is proven registered", () => {
    expect(cancelControlVisible(PREPARING_BEFORE_ANY_EVENT)).toBe(false);
  });

  it("true once the pin phase has actually reported -- the event is emitted from inside the call the token was registered before", () => {
    const withPhase = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    expect(cancelControlVisible(withPhase)).toBe(true);
  });

  it("false in every settled state -- there is nothing running to cancel", () => {
    expect(cancelControlVisible({ kind: "idle" })).toBe(false);
    expect(cancelControlVisible({ kind: "cancelled" })).toBe(false);
  });
});

describe("stateAfterPinProgress", () => {
  it("folds phase and bytes in, leaving cancelRequested alone", () => {
    expect(stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 10, 100)).toEqual({
      kind: "preparing",
      phase: "pinning-source",
      bytesDone: 10,
      bytesTotal: 100,
      cancelRequested: false,
    });
  });

  it("a late event after the phase settled is a silent no-op, never a resurrection of 'preparing'", () => {
    const settled: PublishPanelState = { kind: "cancelled" };
    expect(stateAfterPinProgress(settled, "pinning-source", 10, 100)).toEqual(settled);
  });

  it("an event carrying no byte counts keeps whatever counts were last reported", () => {
    const withBytes = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 10, 100);
    expect(stateAfterPinProgress(withBytes, "pinning-source")).toEqual({ ...withBytes });
  });
});

describe("requestPrepareCancel -- MF1: what a Cancel click may and may not do", () => {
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
    const box = stateBox(PREPARING_BEFORE_ANY_EVENT);
    const cancel = vi.fn().mockResolvedValue(false);
    await requestPrepareCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).not.toHaveBeenCalled();
    expect(box.get()).toEqual(PREPARING_BEFORE_ANY_EVENT);
  });

  it("AFTER the first phase event: publishCancel is called with the prepare key, and the button latches", async () => {
    const running = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockResolvedValue(true);
    await requestPrepareCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: true });
  });

  it("a host answer of `false` (nothing found under the key) un-latches -- the pin is still running, so Cancel must stay clickable", async () => {
    const running = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockResolvedValue(false);
    await requestPrepareCancel(box.get(), "ds_abc123", box.apply, cancel);
    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: false });
  });

  /**
   * **The re-review's own PROBE SCENARIO, shipped as a test.** `publishCancel` REJECTS (an IPC
   * failure -- `client.ts` rethrows whatever `invoke` rejected with) instead of answering `false`.
   * That is the same fact about the world as `false` -- nothing was cancelled, the pin is still
   * running -- so it must produce the same state: the latch cleared and a live Cancel back in the
   * operator's hands. Before the fix the rejection unwound out of `requestPrepareCancel`, leaving
   * `cancelRequested` latched forever (a disabled "Cancelling" over a running pin, MF1's own defect
   * through its other exit) and an unhandled rejection out of the `void requestPrepareCancel(...)`
   * call site.
   *
   * MUTATION (run, and its failure quoted in this commit's own message): delete the `try`/`catch`
   * in `requestPrepareCancel` so the `await cancel(...)` stands bare again, and this test fails --
   * the `await requestPrepareCancel(...)` below rejects with "IPC channel closed" before any
   * assertion runs.
   */
  it("a cancel call that REJECTS is treated as `false`: the latch clears, Cancel is live again, and the error is recorded", async () => {
    const running = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockRejectedValue(new Error("IPC channel closed"));
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});

    // No `.rejects` wrapper and no `.catch`: the point is that awaiting this RESOLVES.
    await requestPrepareCancel(box.get(), "ds_abc123", box.apply, cancel);

    expect(cancel).toHaveBeenCalledWith(prepareCancelKey("ds_abc123"));
    expect(box.get()).toEqual({ ...running, cancelRequested: false });
    expect(cancelControlVisible(box.get())).toBe(true);
    expect(logged).toHaveBeenCalledWith(PREPARE_CANCEL_FAILED_LOG, "IPC channel closed");
    logged.mockRestore();
  });

  it("a rejection that is not an Error is recorded as its string form, the same normalization settlePrepareOutcome uses", async () => {
    const running = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705);
    const box = stateBox(running);
    const cancel = vi.fn().mockRejectedValue("unknown attempt");
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});

    await requestPrepareCancel(box.get(), "ds_abc123", box.apply, cancel);

    expect(box.get()).toEqual({ ...running, cancelRequested: false });
    expect(logged).toHaveBeenCalledWith(PREPARE_CANCEL_FAILED_LOG, "unknown attempt");
    logged.mockRestore();
  });
});

describe("stateAfterCancelRequested / stateAfterCancelRejected", () => {
  it("requested latches only where a token is proven registered", () => {
    expect(stateAfterCancelRequested(PREPARING_BEFORE_ANY_EVENT)).toEqual(PREPARING_BEFORE_ANY_EVENT);
    const running = stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1, 2);
    expect(stateAfterCancelRequested(running)).toEqual({ ...running, cancelRequested: true });
  });

  it("rejected clears the latch while preparing, and leaves any settled state untouched", () => {
    const latched = stateAfterCancelRequested(stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1, 2));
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
// disclosure body, one component down -- the identical in-house route `PublishDialog.test.ts:150-171`
// established (no DOM harness, no new dependency).
// -----------------------------------------------------------------------------------------------

describe("the rendered publish controls (MF3)", () => {
  function render(state: PublishPanelState, overrides: Partial<PublishControlsProps> = {}): string {
    const raw = renderToStaticMarkup(
      createElement(PublishControls, {
        state,
        scope: "whole",
        currentViewAvailable: true,
        filterActive: false,
        onScopeChange: vi.fn(),
        onPublishClick: vi.fn(),
        onCancelPreparing: vi.fn(),
        onDialogSettled: vi.fn(),
        ...overrides,
      })
    );
    return raw.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&").replaceAll("&#x2F;", "/");
  }

  it("a disabled Current view shows the reason, and an available one shows none (UPP1)", () => {
    expect(CURRENT_VIEW_DISABLED_REASON).toBe("Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset.");
    expect(render({ kind: "idle" }, { currentViewAvailable: false })).toContain(CURRENT_VIEW_DISABLED_REASON);
    expect(render({ kind: "idle" })).not.toContain("publish-scope-disabled-reason");
  });

  // RECORDED MUTATION: the panel's condition back to `filterActive` alone. Observed at ec847095ccbebcfc7ebdec78b23a572e00b219de: this test FAILED by name at its first `expect` (`expected ... not to contain 'publish-filter-scope-sentence'`). Reverted.
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
    const html = render({ kind: "idle" }, { scope: "whole", filterActive: true });
    expect(html).not.toContain("publish-filter-scope-sentence");
    expect(html).not.toContain(FILTER_SCOPE_SENTENCE);
  });

  // RECORDED MUTATION: the panel's condition without `filterActive`. Observed at ec847095ccbebcfc7ebdec78b23a572e00b219de: this test FAILED by name at its filter-off case (`expected ... not to contain 'publish-filter-scope-sentence'`). Reverted.
  it("Current view shows the filter sentence with a filter on and not with it off", () => {
    const on = render({ kind: "idle" }, { scope: "current", filterActive: true });
    expect(on).toContain("publish-filter-scope-sentence");
    expect(on).toContain(FILTER_SCOPE_SENTENCE);
    const off = render({ kind: "idle" }, { scope: "current", filterActive: false });
    expect(off).not.toContain("publish-filter-scope-sentence");
    expect(off).not.toContain(FILTER_SCOPE_SENTENCE);
  });

  it("preparing, before any phase event: the placeholder label, no byte readout, and NO Cancel button (MF1)", () => {
    const html = render(PREPARING_BEFORE_ANY_EVENT);
    expect(html).toContain("Preparing…");
    expect(html).not.toContain("bytes hashed");
    expect(html).not.toContain("publish-preparing-cancel");
  });

  it("preparing, after the first phase event: the host's phase label, the bytes readout, and a live Cancel", () => {
    const html = render(stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705));
    expect(html).toContain("pinning-source");
    expect(html).toContain("1,048,576 / 5,004,376,705 bytes hashed");
    expect(html).toContain("publish-preparing-cancel");
    expect(html).toContain(">Cancel<");
    // No rate, no percentage, no ETA anywhere on this surface (ADR-018).
    expect(html).not.toMatch(/%|\bETA\b|\bper second\b|\bremaining\b/);
  });

  it("a cancel already requested: the button reads 'Cancelling' and is disabled", () => {
    const latched = stateAfterCancelRequested(
      stateAfterPinProgress(PREPARING_BEFORE_ANY_EVENT, "pinning-source", 1048576, 5004376705)
    );
    const html = render(latched);
    expect(html).toContain("Cancelling");
    expect(html).toMatch(/class="publish-preparing-cancel"[^>]*disabled/);
  });

  it("cancelled: the ADR-006 sentence, verbatim, and Publish enabled again", () => {
    const html = render({ kind: "cancelled" });
    expect(html).toContain("Preparing stopped — nothing was written.");
    // The Publish button carries no `disabled` attribute in this state -- the operator may retry
    // immediately, which is what "nothing was written" means in practice.
    const publishButton = html.match(/<button[^>]*class="publish-open"[^>]*>/)?.[0] ?? "";
    expect(publishButton).not.toBe("");
    expect(publishButton).not.toContain("disabled");
    expect(html).toContain("Export interactive map…");
  });

  it("preparing disables Publish (one prepare at a time) -- the contrast that makes the cancelled case's re-enable real", () => {
    const publishButton =
      render(PREPARING_BEFORE_ANY_EVENT).match(/<button[^>]*class="publish-open"[^>]*>/)?.[0] ?? "";
    expect(publishButton).toContain("disabled");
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
