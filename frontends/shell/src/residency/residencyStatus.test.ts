// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { fillActivity, nextResidencyStatus, residencyStatusLook, residencyStatusText, settledState, ResidencyStatus, ResidencyStatusEvent, SettledStateInputs } from "./residencyStatus";

// Viewport-residency cut P4 (decisions 24(a)/(b), resolved by the human): the over-budget render
// contract's UI. `residencyStatusText`'s own strings are asserted VERBATIM below -- these are the
// exact strings the human reads at the PR (the arm with a total as drafted in the piece; C-1 and C-2 as ruled in ADV-2026-12-06-08 items 2 and 3).
describe("residencyStatusText (decisions 24(a)/(b): the declared partial-view status wording)", () => {
  it("baseline-ceiling: byte-identical to the pre-P4 wording -- 'Baseline arm's wording is UNTOUCHED'", () => {
    const status: ResidencyStatus = { kind: "baseline-ceiling", residentFeatureCount: 97_500, datasetRowCount: "100000" };
    expect(residencyStatusText(status)).toBe(
      "97500 of 100000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)"
    );
  });

  it("candidate, within budget: the sentence says all features in view are shown and counts those loaded", () => {
    const status: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 42 };
    expect(residencyStatusText(status)).toBe("Showing all features in view. 42 features loaded, including any outside the view.");
  });

  it("candidate, over budget, an honest viewport total known: the ~{M} wording", () => {
    const status: ResidencyStatus = { kind: "candidate-over-budget", residentFeatureCount: 900, viewportTotal: 1_500 };
    expect(residencyStatusText(status)).toBe(
      "Showing 900 of ~1500 features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them."
    );
  });

  it("candidate, over budget, NO honest total known (the ordinary case -- viewportTotal: null): the degraded wording, never a guessed figure", () => {
    const status: ResidencyStatus = { kind: "candidate-over-budget", residentFeatureCount: 900, viewportTotal: null };
    expect(residencyStatusText(status)).toBe(
      "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
    );
  });

  // P4 item 2/binding note 4's own discipline (`App.tsx`'s `scanLivenessText`), extended to the
  // candidate-arm status strings this piece adds: no duration/rate/ETA word or figure anywhere in
  // them (docs/08: no invented numbers; ADR-018's cancellation vocabulary discipline applies the same
  // "never imply a timing claim you cannot measure" reasoning here). No mechanized sweep in this
  // package currently covers `.residency-status` copy specifically (`consoleLanguage.test.ts` and its
  // siblings scan console/GUI-action strings, not this component's own render output) -- this is a
  // direct assertion over the exact strings instead.
  it("no duration/rate/ETA word or figure in any candidate-arm string", () => {
    const withinBudget = residencyStatusText({ kind: "candidate-within-budget", residentFeatureCount: 1 });
    const overHonest = residencyStatusText({ kind: "candidate-over-budget", residentFeatureCount: 1, viewportTotal: 2 });
    const overDegraded = residencyStatusText({ kind: "candidate-over-budget", residentFeatureCount: 1, viewportTotal: null });
    const stalled = residencyStatusText({ kind: "candidate-over-budget", residentFeatureCount: 1, viewportTotal: null, stalled: true });
    const settledPartial = residencyStatusText({ kind: "candidate-over-budget", residentFeatureCount: 1, viewportTotal: null, settled: "partial" });
    const settledPartialFailure = residencyStatusText({ kind: "candidate-within-budget", residentFeatureCount: 1, settled: "partial-failure" });
    const relinquished = residencyStatusText({ kind: "candidate-relinquished", residentFeatureCount: 1 });
    const relinquishedUntiledRunning = residencyStatusText({
      kind: "candidate-relinquished",
      residentFeatureCount: 1,
      untiledStreamStillRunning: true,
    });
    for (const text of [
      withinBudget,
      overHonest,
      overDegraded,
      stalled,
      settledPartial,
      settledPartialFailure,
      relinquished,
      relinquishedUntiledRunning,
    ]) {
      expect(text).not.toMatch(/\b\d+\s?(ms|s|sec|secs|second|seconds|min|mins|minute|minutes)\b/i);
      expect(text).not.toMatch(/%|\beta\b/i);
    }
  });

  // Item A (residency-debt cut 1b, decisions 32a/33b): the two new DRAFT strings this piece adds --
  // asserted verbatim, same discipline as every other string in this describe block.
  describe("Item A's two new strings (drafts for the human's 24(b) sight)", () => {
    it("candidate-over-budget, NOT stalled: the ordinary over-budget sentence alone, with no suffix", () => {
      const status: ResidencyStatus = { kind: "candidate-over-budget", residentFeatureCount: 900, viewportTotal: null };
      expect(residencyStatusText(status)).toBe(
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
      );
    });

    it("candidate-over-budget, stalled: the ordinary sentence PLUS a named freeze, never a duration", () => {
      const status: ResidencyStatus = { kind: "candidate-over-budget", residentFeatureCount: 900, viewportTotal: null, stalled: true };
      expect(residencyStatusText(status)).toBe(
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
      );
    });

    // String 2, RULED 2026-09-05 (24(b) string sight): "not fetched" -> "not loaded", rest verbatim.
    it("candidate-relinquished: states the partiality, NEVER 'complete' (32a's own rider)", () => {
      const status: ResidencyStatus = { kind: "candidate-relinquished", residentFeatureCount: 500 };
      const text = residencyStatusText(status);
      expect(text).toBe("Filling stopped — showing 500 features already loaded; the rest of this view was not loaded.");
      expect(text.toLowerCase()).not.toContain("complete");
      expect(text.toLowerCase()).not.toContain("all ");
    });

    // String 3, REWORDED 2026-09-05 per entry 35's own string-3 reachability re-check: the honest
    // alternative when the untiled first-look/reissue stream is still running at relinquish time, when
    // the ordinary "Filling stopped" wording above would be false -- now reachable ONLY from the
    // frameless window (`candidateArmSession.ts`'s own `relinquishFill` doc comment has the trace), so
    // it names the frame's own absence rather than "the initial data load" (a frameless Apply/Clear
    // reissue racing the first look's own terminal is not "initial").
    it("candidate-relinquished, untiledStreamStillRunning: true: never claims 'Filling stopped' -- states the truth that Cancel does not stop the first data load (2026-09-06 ruled wording)", () => {
      const status: ResidencyStatus = {
        kind: "candidate-relinquished",
        residentFeatureCount: 500,
        untiledStreamStillRunning: true,
      };
      const text = residencyStatusText(status);
      expect(text).toBe(
        "Tile filling stopped — showing 500 features already loaded; this view's first data load is still running and Cancel does not stop it."
      );
      expect(text.toLowerCase()).not.toContain("complete");
      expect(text.toLowerCase()).not.toContain("initial data load");
      // Never the plain "Filling stopped" claim -- that would be false while the untiled stream
      // keeps delivering.
      expect(text).not.toBe("Filling stopped — showing 500 features already loaded; the rest of this view was not loaded.");
    });
  });

  // Item B (residency-debt cut 1b): the fourth DRAFT string this piece adds -- string 4, RULED
  // 2026-09-05 (24(b) string sight): the human's own wording, applied verbatim.
  describe("Item B's settled-partial string (RULED 2026-09-05, human's own wording)", () => {
    it("candidate-over-budget, settled: 'partial': the ordinary sentence PLUS the fill's own quiescence, never a completeness/total claim", () => {
      const status: ResidencyStatus = {
        kind: "candidate-over-budget",
        residentFeatureCount: 900,
        viewportTotal: null,
        settled: "partial",
      };
      const text = residencyStatusText(status);
      expect(text).toBe(
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
      );
      expect(text.toLowerCase()).not.toContain("complete");
      expect(text.toLowerCase()).not.toContain("all ");
    });

    it("candidate-over-budget, settled: 'partial' AND an honest viewportTotal: the suffix still appends to whichever base sentence applies", () => {
      const status: ResidencyStatus = {
        kind: "candidate-over-budget",
        residentFeatureCount: 900,
        viewportTotal: 1_500,
        settled: "partial",
      };
      expect(residencyStatusText(status)).toBe(
        "Showing 900 of ~1500 features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
      );
    });

    it("candidate-within-budget, settled: 'complete': the same within-budget sentence as an unsettled one, with no suffix", () => {
      const status: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 42, settled: "complete" };
      expect(residencyStatusText(status)).toBe("Showing all features in view. 42 features loaded, including any outside the view.");
    });

    // `stalled`/`settled: "partial"` are structurally mutually exclusive at the session level
    // (`candidateArmSession.ts`'s own `emitResidencyStatus` doc comment, and this file's own
    // `settledState`/`fillActivity` mutual-exclusion test below) -- this only proves the RENDER
    // function's own precedence is deterministic if both were ever somehow present on the same event.
    it("if both stalled and settled: 'partial' were present on the same event, stalled's own suffix wins (an event this codebase's own wiring never actually constructs)", () => {
      const status: ResidencyStatus = {
        kind: "candidate-over-budget",
        residentFeatureCount: 900,
        viewportTotal: null,
        stalled: true,
        settled: "partial",
      };
      expect(residencyStatusText(status)).toBe(
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
      );
    });
  });

  // Piece 2(ii) (residency-debt cut 1b, entry 36): the FIFTH new draft string -- the failure-partial
  // reading on the WITHIN-budget event, distinct from string 4 (budget-only).
  describe("Piece 2(ii)'s failure-partial string (draft for the human's 24(b) sight)", () => {
    it("candidate-within-budget, settled: 'partial-failure': its own complete sentence, never 'Showing all N', never string 4's budget-only claim", () => {
      const status: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" };
      const text = residencyStatusText(status);
      expect(text).toBe("Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.");
      expect(text.toLowerCase()).not.toContain("complete");
      expect(text.toLowerCase()).not.toContain("showing all");
      expect(text.toLowerCase()).not.toContain("render budget");
    });
  });

  // Close-out fix piece F2, pre-committed unit test 4 (entry 43): the sixth string --
  // settled, within budget, incomplete, no failure (a truncated covering set, or a covering tile
  // that never completed). Asserted verbatim, same discipline as every other string in this describe
  // block; the `/\ball\b/i` guard is this test's own pre-committed regression pin -- entry 43's own
  // recommended wording is deliberately NOT "Showing all N" (BS6: no completeness/finality claim
  // over a partial/truncated/mid-fill set).
  describe("F2's settled-partial-within-budget string (entry 43, entry 45 (1), RULED 2026-09-06)", () => {
    it("candidate-within-budget, settled: 'partial': its own complete sentence, never 'Showing all N', never the word 'all'", () => {
      const status: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 5, settled: "partial" };
      const text = residencyStatusText(status);
      expect(text).toBe("Filling has finished for this view — some areas were not loaded; pan or zoom to load them.");
      expect(text.toLowerCase()).not.toContain("complete");
      expect(text.toLowerCase()).not.toContain("showing all");
      expect(text).not.toMatch(/\ball\b/i);
    });
  });
});

// Item A (residency-debt cut 1b), BS3: the pure stall/filling predicate, unit-tested directly against
// its own four declared inputs -- the pre-committed test case 3 (RESIDENCY-DEBT-1B.md), no manager/
// canvas/timer involved anywhere in this describe block.
describe("fillActivity (Item A, BS3: a pure function of overBudget/queuedCount/inFlightCount/hasHeadroom)", () => {
  it("reads stalled exactly under queuedCount > 0 && overBudget && !hasHeadroom", () => {
    expect(fillActivity({ queuedCount: 1, overBudget: true, hasHeadroom: false, inFlightCount: 0 })).toBe("stalled");
    expect(fillActivity({ queuedCount: 5, overBudget: true, hasHeadroom: false, inFlightCount: 2 })).toBe("stalled");
  });

  it("hasHeadroom true breaks the stall -- reads filling instead (the over-budget drain-stop exception can still make progress)", () => {
    expect(fillActivity({ queuedCount: 1, overBudget: true, hasHeadroom: true, inFlightCount: 1 })).toBe("filling");
  });

  it("queuedCount === 0 breaks the stall -- reads filling while inFlight > 0, idle otherwise", () => {
    expect(fillActivity({ queuedCount: 0, overBudget: true, hasHeadroom: false, inFlightCount: 1 })).toBe("filling");
    expect(fillActivity({ queuedCount: 0, overBudget: true, hasHeadroom: false, inFlightCount: 0 })).toBe("idle");
  });

  it("overBudget === false breaks the stall -- reads filling while inFlight > 0, regardless of queuedCount/hasHeadroom", () => {
    expect(fillActivity({ queuedCount: 3, overBudget: false, hasHeadroom: false, inFlightCount: 1 })).toBe("filling");
  });

  it("filling otherwise, exactly while inFlightCount > 0", () => {
    expect(fillActivity({ queuedCount: 0, overBudget: false, hasHeadroom: true, inFlightCount: 4 })).toBe("filling");
  });

  it("idle when neither condition holds", () => {
    expect(fillActivity({ queuedCount: 0, overBudget: false, hasHeadroom: true, inFlightCount: 0 })).toBe("idle");
  });
});

describe("nextResidencyStatus: candidate-relinquished (Item A, decisions 32a/33b)", () => {
  it("sets the relinquished status, carrying residentFeatureCount through", () => {
    expect(nextResidencyStatus({ kind: "candidate-relinquished", residentFeatureCount: 42 })).toEqual<ResidencyStatus>({
      kind: "candidate-relinquished",
      residentFeatureCount: 42,
    });
  });

  // M1 (reviewer gate, residency-debt cut 1b): the event carries `untiledStreamStillRunning` through
  // unchanged, the same "carried through, never re-derived" contract every other field on this event
  // already gets (e.g. `candidate-over-budget`'s own `viewportTotal`).
  it("carries untiledStreamStillRunning through when present, and never invents it when absent", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-relinquished", residentFeatureCount: 42, untiledStreamStillRunning: true })
    ).toEqual<ResidencyStatus>({ kind: "candidate-relinquished", residentFeatureCount: 42, untiledStreamStillRunning: true });
    expect(nextResidencyStatus({ kind: "candidate-relinquished", residentFeatureCount: 42 })).toEqual<ResidencyStatus>({
      kind: "candidate-relinquished",
      residentFeatureCount: 42,
    });
  });

  it("dataset-changed/query-issued/delivery-complete still clear it -- the same shared machinery every other status already goes through", () => {
    expect(nextResidencyStatus({ kind: "candidate-relinquished", residentFeatureCount: 1 })).not.toBeNull();
    expect(nextResidencyStatus({ kind: "dataset-changed" })).toBeNull();
    expect(nextResidencyStatus({ kind: "query-issued" })).toBeNull();
    expect(nextResidencyStatus({ kind: "delivery-complete" })).toBeNull();
  });
});

// Piece 1 (residency-debt cut 1b, entry 35, "sticky per entry-1"): the `current`-aware refusal rule --
// a standing `candidate-relinquished` status is never silently replaced by a later batch-driven
// within/over-budget reading, only by a clearing-class event or another relinquish.
describe("nextResidencyStatus: the sticky-relinquished rule (Piece 1, entry 35)", () => {
  const relinquished: ResidencyStatus = { kind: "candidate-relinquished", residentFeatureCount: 7 };

  it("refuses a later candidate-within-budget/candidate-over-budget overwrite, returning the standing relinquished status unchanged", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 999, settled: "complete" }, relinquished)
    ).toEqual(relinquished);
    expect(
      nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 999, viewportTotal: null }, relinquished)
    ).toEqual(relinquished);
  });

  it("every clearing-class event still clears it -- query-issued/dataset-changed/delivery-complete/candidate-fill-progress", () => {
    expect(nextResidencyStatus({ kind: "query-issued" }, relinquished)).toBeNull();
    expect(nextResidencyStatus({ kind: "dataset-changed" }, relinquished)).toBeNull();
    expect(nextResidencyStatus({ kind: "delivery-complete" }, relinquished)).toBeNull();
    expect(nextResidencyStatus({ kind: "candidate-fill-progress" }, relinquished)).toBeNull();
  });

  it("another relinquish still applies (updates the standing status, never refused)", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-relinquished", residentFeatureCount: 12 }, relinquished)
    ).toEqual<ResidencyStatus>({ kind: "candidate-relinquished", residentFeatureCount: 12 });
  });

  it("with no current supplied (every pre-existing call site's own shape), behaves exactly as before -- the refusal never fires", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 5, settled: "complete" })
    ).toEqual<ResidencyStatus>({ kind: "candidate-within-budget", residentFeatureCount: 5, settled: "complete" });
  });

  it("a non-relinquished current never triggers the refusal -- ordinary over-budget/within-budget churn is untouched", () => {
    const withinBudget: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 1 };
    expect(
      nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 2, viewportTotal: null }, withinBudget)
    ).toEqual<ResidencyStatus>({ kind: "candidate-over-budget", residentFeatureCount: 2, viewportTotal: null });
  });
});

describe("nextResidencyStatus (candidate-arm transitions, viewport-residency cut P4)", () => {
  it("candidate-within-budget sets the within-budget status", () => {
    expect(nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 10 })).toEqual<ResidencyStatus>({
      kind: "candidate-within-budget",
      residentFeatureCount: 10,
    });
  });

  it("candidate-over-budget sets the over-budget status, carrying viewportTotal through unchanged", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 10, viewportTotal: null })
    ).toEqual<ResidencyStatus>({ kind: "candidate-over-budget", residentFeatureCount: 10, viewportTotal: null });
  });

  // D: "persists across pans while over-budget" -- modelled as two successive over-budget events
  // (what `candidateArmSession.ts`'s own `emitResidencyStatus` sends on each pan while the condition
  // still holds): the status stays non-null and reflects the LATEST counts, never silently nulled
  // between them the way a "clears" event would.
  it("persists (non-null, refreshed) across repeated over-budget events -- e.g. successive pans while still over budget", () => {
    const first = nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 500, viewportTotal: null });
    expect(first).not.toBeNull();
    const second = nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 620, viewportTotal: null });
    expect(second).not.toBeNull();
    expect(second).toEqual<ResidencyStatus>({ kind: "candidate-over-budget", residentFeatureCount: 620, viewportTotal: null });
  });

  // The shared clearing transitions (rider 1's own "dataset change" / the query-issued refinement) --
  // arm-aware reuse: the SAME three event kinds that clear a baseline ceiling status also clear a
  // candidate-arm one, with no separate candidate-only clearing event needed.
  it("dataset-changed clears a candidate over-budget status", () => {
    const withStatus = nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 500, viewportTotal: null });
    expect(withStatus).not.toBeNull();
    expect(nextResidencyStatus({ kind: "dataset-changed" })).toBeNull();
  });

  it("query-issued clears a candidate within-budget status", () => {
    const withStatus = nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 500 });
    expect(withStatus).not.toBeNull();
    expect(nextResidencyStatus({ kind: "query-issued" })).toBeNull();
  });

  it("query-issued clears a candidate over-budget status", () => {
    const withStatus = nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 500, viewportTotal: null });
    expect(withStatus).not.toBeNull();
    expect(nextResidencyStatus({ kind: "query-issued" })).toBeNull();
  });

  it("delivery-complete (baseline's own event) also clears a candidate status -- shared, arm-agnostic machinery", () => {
    const withStatus = nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 1 });
    expect(withStatus).not.toBeNull();
    expect(nextResidencyStatus({ kind: "delivery-complete" })).toBeNull();
  });

  // Item B (residency-debt cut 1b): `settled` carried through unchanged, the same "carried through,
  // never re-derived" contract every other field on these two events already gets (e.g.
  // `candidate-over-budget`'s own `viewportTotal`/`stalled`, `candidate-relinquished`'s own
  // `untiledStreamStillRunning`, `M1`'s own precedent test above).
  it("carries settled through for candidate-within-budget when present, and never invents it when absent", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 10, settled: "complete" })
    ).toEqual<ResidencyStatus>({ kind: "candidate-within-budget", residentFeatureCount: 10, settled: "complete" });
    expect(nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 10 })).toEqual<ResidencyStatus>({
      kind: "candidate-within-budget",
      residentFeatureCount: 10,
    });
  });

  it("carries settled through for candidate-over-budget when present, alongside stalled, and never invents either when absent", () => {
    expect(
      nextResidencyStatus({
        kind: "candidate-over-budget",
        residentFeatureCount: 10,
        viewportTotal: null,
        settled: "partial",
      })
    ).toEqual<ResidencyStatus>({ kind: "candidate-over-budget", residentFeatureCount: 10, viewportTotal: null, settled: "partial" });
    expect(
      nextResidencyStatus({ kind: "candidate-over-budget", residentFeatureCount: 10, viewportTotal: null })
    ).toEqual<ResidencyStatus>({ kind: "candidate-over-budget", residentFeatureCount: 10, viewportTotal: null });
  });

  // Piece 2(ii) (residency-debt cut 1b, entry 36): `settled: "partial-failure"` carried through
  // unchanged, the same contract as `"complete"` above.
  it("carries settled: 'partial-failure' through for candidate-within-budget unchanged", () => {
    expect(
      nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" })
    ).toEqual<ResidencyStatus>({ kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" });
  });

  // Piece 2(i) (residency-debt cut 1b, entry 36 rule (i)): the fourth clearing-class member.
  it("candidate-fill-progress clears a standing candidate-within-budget status -- the fourth clearing-class member", () => {
    const withStatus = nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 40, settled: "complete" });
    expect(withStatus).not.toBeNull();
    expect(nextResidencyStatus({ kind: "candidate-fill-progress" }, withStatus)).toBeNull();
  });
});

// Item B (residency-debt cut 1b, RESIDENCY-DEBT-1B.md, BS5): `settledState`'s own pure inputs,
// unit-tested directly -- no manager/canvas/timer anywhere in this describe block, matching
// `fillActivity`'s own describe block immediately above it in this file.
describe("settledState (Item B, BS5: a pure function of hasPlanned/pendingViewportChange/trackedTileCount/untiledStreamRunning/fillComplete/hasCoveringFailure)", () => {
  // The preregistration's own predicate, quoted verbatim (RESIDENCY-DEBT-1B.md, Item B section):
  // `isSettled = hasPlanned && !pendingViewportChange && manager.trackedTileCount === 0`. Classified
  // `"settled-complete"` when `fillComplete` also holds, `"settled-partial"` otherwise. M1 (reviewer
  // gate, residency-debt cut 1b, "Item B input-list amendment", dated 2026-09-05) widens the predicate by one
  // input, `untiledStreamRunning` -- `settledBase` below defaults it `false` (the ordinary case: the
  // untiled first-look/reissue stream has already reached its own terminal), so every PRE-EXISTING test
  // in this describe block keeps exercising exactly the same three-input surface it always did. Piece
  // 2(ii) (residency-debt cut 1b, entry 36) widens it again by `hasCoveringFailure`, defaulted `false`
  // here for the same "every pre-existing test keeps exercising the same surface" reason.
  const settledBase: SettledStateInputs = {
    hasPlanned: true,
    pendingViewportChange: false,
    trackedTileCount: 0,
    untiledStreamRunning: false,
    fillComplete: true,
    hasCoveringFailure: false,
  };

  it("settled-complete: hasPlanned, no pending change, nothing tracked, the untiled stream at its own terminal, and the covering set reads complete", () => {
    expect(settledState(settledBase)).toBe("settled-complete");
  });

  it("settled-partial: the SAME settled preconditions, but the covering set does not read complete", () => {
    expect(settledState({ ...settledBase, fillComplete: false })).toBe("settled-partial");
  });

  it("not-settled: hasPlanned false alone forces not-settled, regardless of every other input", () => {
    expect(settledState({ ...settledBase, hasPlanned: false })).toBe("not-settled");
    expect(settledState({ ...settledBase, hasPlanned: false, fillComplete: false })).toBe("not-settled");
  });

  it("not-settled: pendingViewportChange true alone forces not-settled, regardless of every other input -- BS5's own re-plan-pending clause", () => {
    expect(settledState({ ...settledBase, pendingViewportChange: true })).toBe("not-settled");
    expect(settledState({ ...settledBase, pendingViewportChange: true, fillComplete: false })).toBe("not-settled");
  });

  it("not-settled: trackedTileCount > 0 alone forces not-settled, regardless of every other input -- BS5's own trackedTileCount clause, and the Amendment-1 reopening-exception guarantee", () => {
    expect(settledState({ ...settledBase, trackedTileCount: 1 })).toBe("not-settled");
    expect(settledState({ ...settledBase, trackedTileCount: 4, fillComplete: false })).toBe("not-settled");
  });

  // M1 (reviewer gate, residency-debt cut 1b): the new input's own dedicated case, the same shape as
  // the three siblings immediately above -- the untiled first-look/reissue stream is exempt from
  // `trackedTileCount`, so it needs its own independent forcing clause, never merely folded into an
  // existing one.
  it("not-settled: untiledStreamRunning true alone forces not-settled, regardless of every other input -- M1's own reachability fix (RESIDENCY-DEBT-1B.md, Item B input-list amendment)", () => {
    expect(settledState({ ...settledBase, untiledStreamRunning: true })).toBe("not-settled");
    expect(settledState({ ...settledBase, untiledStreamRunning: true, fillComplete: false })).toBe("not-settled");
  });

  // Piece 2(ii) (residency-debt cut 1b, entry 36): `hasCoveringFailure` only ever changes the
  // classification WHEN `fillComplete` is `false` (its own doc comment: `fillComplete` already
  // excludes every failure case by construction, `isFillComplete()`'s own new check,
  // `candidateArmSession.ts`) -- selecting `"settled-partial-failure"` over the budget/truncation
  // reading `"settled-partial"`, never overriding a genuinely `fillComplete: true` reading.
  it("settled-partial-failure: the SAME settled preconditions as settled-partial, but hasCoveringFailure is true -- typed accounting, replacing B1's silence", () => {
    expect(settledState({ ...settledBase, fillComplete: false, hasCoveringFailure: true })).toBe("settled-partial-failure");
  });

  it("hasCoveringFailure is irrelevant once fillComplete is true -- still settled-complete, never overridden by a stale failure flag", () => {
    expect(settledState({ ...settledBase, fillComplete: true, hasCoveringFailure: true })).toBe("settled-complete");
  });

  it("hasCoveringFailure is irrelevant while not settled -- still not-settled, regardless of the failure flag", () => {
    expect(settledState({ ...settledBase, trackedTileCount: 1, hasCoveringFailure: true })).toBe("not-settled");
  });

  // The exhaustive combination table (BUILD instruction 6, doubled by M1, tripled by Piece 2(ii)):
  // every reachable combination of the five boolean-shaped preconditions (`hasPlanned`,
  // `pendingViewportChange`, `trackedTileCount === 0` vs `> 0`, `untiledStreamRunning`,
  // `hasCoveringFailure`) crossed with `fillComplete` -- `isSettled` is `true` on exactly ONE
  // combination of the first four preconditions (all hold, `trackedTileCount === 0`), and
  // `fillComplete`/`hasCoveringFailure` then select the classification.
  it("the exhaustive combination table: every reachable (hasPlanned, pendingViewportChange, trackedTileCount, untiledStreamRunning, fillComplete, hasCoveringFailure) combination", () => {
    const trackedCounts = [0, 1, 3];
    for (const hasPlanned of [true, false]) {
      for (const pendingViewportChange of [true, false]) {
        for (const trackedTileCount of trackedCounts) {
          for (const untiledStreamRunning of [true, false]) {
            for (const fillComplete of [true, false]) {
              for (const hasCoveringFailure of [true, false]) {
                const input: SettledStateInputs = {
                  hasPlanned,
                  pendingViewportChange,
                  trackedTileCount,
                  untiledStreamRunning,
                  fillComplete,
                  hasCoveringFailure,
                };
                const isSettled =
                  hasPlanned && !pendingViewportChange && trackedTileCount === 0 && !untiledStreamRunning;
                const expected = !isSettled
                  ? "not-settled"
                  : fillComplete
                    ? "settled-complete"
                    : hasCoveringFailure
                      ? "settled-partial-failure"
                      : "settled-partial";
                expect(settledState(input), JSON.stringify(input)).toBe(expected);
              }
            }
          }
        }
      }
    }
  });

  // BS5's own two named cases, restated at the pure-function level (the session-level drive of both is
  // `candidateArmSession.test.ts`'s own "the reopening case" describe block): a state mid-reopening
  // (some covering tile freshly re-tracked, `trackedTileCount > 0`) can never read settled, so the
  // Amendment-1 partial-covering-eviction exception -- which only ever fires from WITHIN a live
  // `onCameraChange` admission -- can never still be in flight at a moment this predicate calls
  // settled.
  it("the reopening case and the partial-covering-eviction case are both not-settled: trackedTileCount > 0 during either", () => {
    // "Not settled, over budget, a durably-partial covering tile mid-reopen, queued work still
    // outstanding" -- `fillComplete: false` mirrors `overBudget: true` forcing `isFillComplete()`
    // false at the session level.
    expect(
      settledState({
        hasPlanned: true,
        pendingViewportChange: false,
        trackedTileCount: 3,
        untiledStreamRunning: false,
        fillComplete: false,
        hasCoveringFailure: false,
      })
    ).toBe("not-settled");
    // Even a single freshly re-admitted tile (the reopening exception's own admission) is enough.
    expect(
      settledState({
        hasPlanned: true,
        pendingViewportChange: false,
        trackedTileCount: 1,
        untiledStreamRunning: false,
        fillComplete: false,
        hasCoveringFailure: false,
      })
    ).toBe("not-settled");
  });

  // Stalled/settled mutual exclusion (BUILD instruction/test 5), at the structural level: `fillActivity`
  // reads `"stalled"` only when `queuedCount > 0`, and `queuedCount` is one of the THREE
  // `TileRequestState`s `TileViewportStreamManager.trackedTileCount` sums (`"queued"` + `"issuing"` +
  // `"in-flight"`, `tileViewportStreamManager.ts`'s own `trackedTileCount` getter) -- so
  // `queuedCount > 0` always implies `trackedTileCount > 0`, which `settledState` above excludes
  // unconditionally. This test drives that implication directly: for every `fillActivity` input that
  // reads `"stalled"`, the CORRESPONDING `trackedTileCount` (`queuedCount + inFlightCount`, a lower
  // bound -- real sessions may also have `"issuing"` tiles neither count) is `> 0`, so `settledState`
  // reads `"not-settled"` for it, regardless of `hasPlanned`/`pendingViewportChange`/`fillComplete`.
  it("stalled and settled are mutually exclusive: every stalled-triggering queuedCount forces trackedTileCount > 0, which forces not-settled", () => {
    const stalledInputs = [
      { queuedCount: 1, overBudget: true, hasHeadroom: false, inFlightCount: 0 },
      { queuedCount: 5, overBudget: true, hasHeadroom: false, inFlightCount: 2 },
    ];
    for (const stalledInput of stalledInputs) {
      expect(fillActivity(stalledInput)).toBe("stalled");
      const trackedTileCount = stalledInput.queuedCount + stalledInput.inFlightCount; // a lower bound
      expect(trackedTileCount).toBeGreaterThan(0);
      expect(
        settledState({
          hasPlanned: true,
          pendingViewportChange: false,
          trackedTileCount,
          untiledStreamRunning: false,
          fillComplete: true,
          hasCoveringFailure: false,
        })
      ).toBe("not-settled");
    }
  });
});

// The stream-refusal piece S1 (`governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md`
// §2.3, §4 RS-F1): a first look that failed before any plan, with no frame or with no row of its own. W1 and W2 are the human's lines of the block (iii) filing, approved by ADV-2026-12-06-14 item 4,
// copied byte for byte from the form of strings-g-st-status-line-words by script.
describe("RS-F1: candidate-first-look-failed", () => {
  const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
  const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";

  it("reduces to its status; reads W1 without a frame and W2 with one; query-issued and candidate-fill-progress each clear it", () => {
    for (const frame of [false, true]) {
      const status = nextResidencyStatus({ kind: "candidate-first-look-failed", frame });
      expect(status).toEqual({ kind: "candidate-first-look-failed", frame });
      expect(residencyStatusText(status!)).toBe(frame ? W2 : W1);
      expect(nextResidencyStatus({ kind: "query-issued" }, status)).toBeNull();
      expect(nextResidencyStatus({ kind: "candidate-fill-progress" }, status)).toBeNull();
    }
  });
});

// A failed first load, repair A (`governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md` §2.1, §4 RS-F2): in an open that came from a project, with no frame, the line reads PS, the sentence of
// ADV-2026-12-06-19 item 2 (its apostrophe the curved one of W1); every other open reads W1 there; with a frame the line is W2 in both.
describe("RS-F2: the first load failed, in an open that came from a project", () => {
  const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
  const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";
  const PS = "The map couldn’t load data from this file. To try again, open another file or project, then open this project again.";

  // RECORDED MUTATION (M1, this form, section 4): `residencyStatusText` ignores its second parameter (the no-frame case answers W1 whatever the flag); this test fails at the project case.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M1): RS-F2 fails at the project case: expected 'The map couldn’t load data from this …' to be 'The map couldn’t load data from this …' // Object.is equality. Reverted after observing.
  // RECORDED MUTATION (M2, this form, section 4): the case answers PS also when `frame` is true; this test fails at the frame case, which reads PS where W2 is expected.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M2): RS-F2 fails at the frame case: expected 'The map couldn’t load data from this …' to be 'The map couldn’t load data for this v…' // Object.is equality. Reverted after observing.
  it("reads PS only with no frame and the flag; W1 without the flag; W2 with a frame, flag or not", () => {
    const noFrame = { kind: "candidate-first-look-failed", frame: false } as const;
    const frame = { kind: "candidate-first-look-failed", frame: true } as const;
    expect(residencyStatusText(noFrame, true)).toBe(PS);
    expect(residencyStatusText(noFrame, false)).toBe(W1);
    expect(residencyStatusText(noFrame)).toBe(W1);
    expect(residencyStatusText(frame, true)).toBe(W2);
    expect(residencyStatusText(frame, false)).toBe(W2);
    expect(residencyStatusText(frame)).toBe(W2);
  });
});

// The empty map's cure (`governance/forms/frontends/THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md` §2.4, §4 T8): a look refused for want of a connection carries `refused`, and reads W2 with a frame or without one.
describe("T8: a refused first look offers a pan or zoom", () => {
  const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
  const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";
  const PS = "The map couldn’t load data from this file. To try again, open another file or project, then open this project again.";

  it("reads W2 with a frame or a refusal, project or not; W1 or PS with neither", () => {
    const text = (frame: boolean, refused: boolean, fromProject: boolean) =>
      residencyStatusText(nextResidencyStatus({ kind: "candidate-first-look-failed", frame, ...(refused ? { refused: true as const } : {}) })!, fromProject);
    for (const fromProject of [false, true]) {
      expect(text(false, true, fromProject)).toBe(W2);
      expect(text(true, true, fromProject)).toBe(W2);
      expect(text(true, false, fromProject)).toBe(W2);
      expect(text(false, false, fromProject)).toBe(fromProject ? PS : W1);
    }
  });
});

describe("the count of unread rows and the row limit beside a reading", () => {
  const facts = [0n, 1n, 2n].flatMap((unread) => [false, true].map((more) => ({ unread, more })));
  const within = ([undefined, "complete", "partial", "partial-failure"] as const).map((settled): ResidencyStatus => ({ kind: "candidate-within-budget", residentFeatureCount: 7, settled }));
  const over: ResidencyStatus[] = [null, 100].flatMap((viewportTotal) =>
    [{}, { stalled: true as const }, { settled: "partial" as const }].map((more): ResidencyStatus => ({ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal, ...more }))
  );
  const others: ResidencyStatus[] = [
    { kind: "baseline-ceiling", residentFeatureCount: 7, datasetRowCount: "10" },
    { kind: "candidate-relinquished", residentFeatureCount: 7 },
    { kind: "candidate-relinquished", residentFeatureCount: 7, untiledStreamStillRunning: true },
    { kind: "candidate-first-look-failed", frame: true },
    { kind: "candidate-first-look-failed", frame: false },
  ];

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M9, more ignored when the count is zero: AssertionError: {"kind":"candidate-within-budget","residentFeatureCount":7,"unread":"0","more":true}: expected 'Showing all features in view. 7 featu… [cut]
  it("no status line claims every feature while a row is unread or more rows exist than are held", () => {
    for (const status of [...within, ...over, ...others]) {
      for (const unplaced of facts) {
        if (unplaced.unread === 0n && !unplaced.more) continue;
        const text = residencyStatusText({ ...status, unplaced } as ResidencyStatus);
        expect(text, JSON.stringify({ ...status, unread: String(unplaced.unread), more: unplaced.more })).not.toMatch(/Showing all|all features/i);
      }
    }
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M8, the field not carried by nextResidencyStatus: AssertionError: candidate-within-budget: expected { …(3) } to deeply equal { …(4) }
  it("the count and the limit fact pass the reducer and stand beside the over-budget and the partial readings", () => {
    const unplaced = { unread: 2n, more: true };
    const said = " 2 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.";
    for (const status of [...within.filter((s) => s.kind === "candidate-within-budget" && (s.settled === "partial" || s.settled === "partial-failure")), ...over]) {
      const event = { ...status, unplaced } as ResidencyStatusEvent;
      const reduced = nextResidencyStatus(event, null)!;
      expect(reduced, status.kind).toEqual(event);
      expect(residencyStatusText(reduced)).toBe(`${residencyStatusText(status)}${said}`);
    }
    const complete = (facts: { unread: bigint; more: boolean }): string => residencyStatusText(nextResidencyStatus({ kind: "candidate-within-budget", residentFeatureCount: 7, settled: "complete", unplaced: facts }, null)!);
    expect(complete({ unread: 1n, more: false })).toBe("Filling has finished for this view. 7 features loaded, including any outside the view. 1 row could not be read and is not drawn.");
    expect(complete({ unread: 2n, more: false })).toBe("Filling has finished for this view. 7 features loaded, including any outside the view. 2 rows could not be read and are not drawn.");
    expect(complete({ unread: 0n, more: true })).toBe("Filling has finished for this view. 7 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.");
  });
});

describe("residencyStatusLook: plain exactly where the sentence says that all features in view are shown", () => {
  const unplaced = [undefined, { unread: 0n, more: false }, { unread: 1n, more: false }, { unread: 2n, more: false }, { unread: 0n, more: true }, { unread: 1n, more: true }];
  const statuses: ResidencyStatus[] = [
    { kind: "baseline-ceiling", residentFeatureCount: 5, datasetRowCount: "9" },
    ...([undefined, "complete", "partial", "partial-failure"] as const).flatMap((settled) =>
      unplaced.map((facts): ResidencyStatus => ({ kind: "candidate-within-budget", residentFeatureCount: 5, settled, unplaced: facts }))),
    ...([null, 9] as const).flatMap((viewportTotal) => ([undefined, true] as const).flatMap((stalled) => ([undefined, "partial"] as const).flatMap((settled) =>
      unplaced.map((facts): ResidencyStatus => ({ kind: "candidate-over-budget", residentFeatureCount: 5, viewportTotal, stalled, settled, unplaced: facts }))))),
    { kind: "candidate-relinquished", residentFeatureCount: 5 },
    { kind: "candidate-relinquished", residentFeatureCount: 5, untiledStreamStillRunning: true },
    { kind: "candidate-first-look-failed", frame: true },
    { kind: "candidate-first-look-failed", frame: false },
  ];

  // RECORDED MUTATION (R1): the look is read from the kind alone (the within-budget case returns "plain").
  // OBSERVED AT 86209bc1a0b99fd6aae0459a04bfc90433016fe8: R1 fails: ...1 row could not be read and is not drawn.: expected 'plain' to be 'warning'. Reverted after observing.
  it("R1: for every kind and sub-state the look is plain exactly where the sentence begins with the whole-view words", () => {
    for (const status of statuses) {
      for (const openedFromProject of [false, true]) {
        const whole = residencyStatusText(status, openedFromProject).startsWith("Showing all features in view.");
        expect(residencyStatusLook(status), residencyStatusText(status, openedFromProject)).toBe(whole ? "plain" : "warning");
      }
    }
    expect(statuses.filter((status) => residencyStatusLook(status) === "plain").length, "settled absent or complete, no facts or facts that count none").toBe(4);
  });

  // RECORDED MUTATION (R3): the rows not placed are left out of the look (the terms on `unread` and `more` are dropped).
  // OBSERVED AT 86209bc1a0b99fd6aae0459a04bfc90433016fe8: R3 fails: expected 'plain' to be 'warning'. Reverted after observing.
  it("R3: one row not read is not plain", () => {
    const status: ResidencyStatus = { kind: "candidate-within-budget", residentFeatureCount: 42, settled: "complete", unplaced: { unread: 1n, more: false } };
    expect(residencyStatusText(status)).toBe("Filling has finished for this view. 42 features loaded, including any outside the view. 1 row could not be read and is not drawn.");
    expect(residencyStatusLook(status)).toBe("warning");
  });
});
