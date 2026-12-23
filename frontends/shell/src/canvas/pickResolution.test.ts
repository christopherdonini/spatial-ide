// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import type { ResidentBatch } from "./decodeBatch";
import {
  averageFeatureExtent,
  answersBelowPickResolution,
  averagePointSpacing,
  clearLabelledStateWithoutRepick,
  cursorForPointerState,
  decideHoverReadoutAtSettle,
  hoverRepickActionForCameraChange,
  isBelowPickResolution,
  isFramebufferIdentical,
  isPointerOnCanvas,
  LINE_PICK_RADIUS_PX,
  mayRepickAtSettle,
  pickingRadiusFor,
  pickResolutionExtentFor,
  reevaluateStandingHoverOnCameraChange,
  shouldArmHoverRepick,
  standingAfterMove,
  SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX,
} from "./pickResolution";
import type { HoverPointerCapture } from "./pickResolution";
import { confirmingReadout, isPickConfirming } from "./pick";
import type { HoverReadout, PickResult } from "./pick";

function batchOf(features: Array<Array<[number, number]>>): Pick<ResidentBatch, "parts"> {
  // One part per feature, one exterior ring, no holes -- `features[i]` is that feature's own ring
  // vertex list.
  return { parts: features.map((ring) => [[ring]]) };
}

describe("averageFeatureExtent", () => {
  it("is 0 for no batches at all", () => {
    expect(averageFeatureExtent([])).toBe(0);
  });

  it("is 0 when every batch carries no real vertex (empty rings)", () => {
    const b = batchOf([[]]);
    expect(averageFeatureExtent([b])).toBe(0);
  });

  it("a single feature's own extent is the larger of its width/height", () => {
    // A 10-wide, 4-tall box -- extent is max(10, 4) = 10.
    const b = batchOf([[[0, 0], [10, 0], [10, 4], [0, 4]]]);
    expect(averageFeatureExtent([b])).toBe(10);
  });

  it("averages across every feature in every batch", () => {
    const b1 = batchOf([[[0, 0], [2, 0]]]); // extent 2
    const b2 = batchOf([[[0, 0], [6, 0]]]); // extent 6
    expect(averageFeatureExtent([b1, b2])).toBe(4); // (2 + 6) / 2
  });

  it("a feature with no vertex at all (e.g. a null geometry) is excluded from the average, not counted as 0", () => {
    const withNull = batchOf([[[0, 0], [10, 0]], []]); // one real (extent 10), one empty
    expect(averageFeatureExtent([withNull])).toBe(10); // not (10 + 0) / 2
  });

  /**
   * SH-6 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4): a feature's extent is the union
   * over its parts, one feature counted once. Two distant parts are one feature of extent 100, never
   * two features of extent 1, and never part 0 alone.
   *
   * RECORDED MUTATION: read part 0 only in `averageFeatureExtent`. This test then fails by name.
   *
   * Observed over `ac538440` on the uncommitted tree of the shell commit: `a feature with two distant parts has one extent spanning both parts, counted once (SH-6)`
   * FAILED by name with the mutation applied, then reverted.
   */
  it("a feature with two distant parts has one extent spanning both parts, counted once (SH-6)", () => {
    const multi: Pick<ResidentBatch, "parts"> = {
      parts: [
        [
          [[[0, 0], [1, 0], [1, 1], [0, 0]]], // part 0: extent 1
          [[[99, 0], [100, 0], [100, 1], [99, 0]]], // part 1: far to the east
        ],
      ],
    };
    expect(averageFeatureExtent([multi])).toBe(100);
  });
});

// DECISIONS-PENDING entry 89 §4.4 (1), second clause: every case below is re-derived from
// `SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX` itself, never from the literal `2` -- the constant's
// declared value stays `2` on this branch (entry 91 (c) is the human's to rule on), but these
// cases hold unchanged the moment it is re-sighted to a new value, with no test edit owed.
// DECISIONS-PENDING entry 89 / 91 (c), RULED 2026-09-14 (question set B, B2):
// `POLISH-87-88-89-PREREGISTRATION.md` §4.4 (1), first clause -- the comparison AT THE NEW VALUE.
// These two cases are the only ones in this file that name a figure in pixels: the sighted value
// itself, which a silent change must not survive, and the three feature sizes the ruling's own
// walkthrough row hovers.
describe("the declared refusal threshold (entry 89: 9 px, sighted by the human on 2026-09-14)", () => {
  it("the declared value is the one the human sighted: 9 px", () => {
    expect(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX).toBe(9);
  });

  it("the sitting row's three feature sizes: ~5 px refused, ~9 px and ~15 px answered", () => {
    // "a sitting row hovering features of roughly 5, 9 and 15 px" (the ruling): the felt verdict on
    // exactly these is the only thing that may revise the value, so the comparison at each of them
    // is pinned here. 1 px per world unit, so the extent IS the on-screen size.
    expect(isBelowPickResolution(5, 1)).toBe(true); // below the line: refused by name
    expect(isBelowPickResolution(9, 1)).toBe(false); // exactly at the line: NOT below it
    expect(isBelowPickResolution(15, 1)).toBe(false); // comfortably above: answered
  });
});

describe("isBelowPickResolution", () => {
  it("above the declared threshold: not below -- an ordinary pick behaves as today", () => {
    // worldUnits * 1 px/unit clearly above the threshold, whatever its declared value is.
    expect(isBelowPickResolution(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX + 3, 1)).toBe(false);
  });

  it("below the declared threshold: refused", () => {
    // worldUnits * 1 px/unit clearly below the threshold, whatever its declared value is.
    expect(isBelowPickResolution(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX - 1, 1)).toBe(true);
  });

  it("exactly at the threshold is NOT below it -- a strict less-than comparison", () => {
    expect(isBelowPickResolution(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX, 1)).toBe(false);
  });

  it("just above the threshold: not below", () => {
    expect(isBelowPickResolution(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX + 0.01, 1)).toBe(false);
  });

  it("just below the threshold: refused", () => {
    expect(isBelowPickResolution(SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX - 0.01, 1)).toBe(true);
  });

  it("zero average extent (nothing real resident yet) computes as below resolution -- the pure comparison alone, never reached in practice without a real pick first (WorkingCanvas.tsx's own onHover gates on a valid GPU pick index before ever calling this)", () => {
    expect(isBelowPickResolution(0, 1)).toBe(true);
  });
});

// The MID-GESTURE decision (entry 47's `HOVER-REPICK-PREREGISTRATION.md` D2; originally
// residency-debt cut 1b, Item C, DECISIONS-PENDING entry 29, "K6"): the standing hover re-evaluated
// while camera changes are still arriving, no GPU re-pick. Cases (a)-(e) are the ones pre-committed
// in `RESIDENCY-DEBT-1B.md`'s Item C, unchanged in meaning by entry 47 -- only relabelled, because a
// second decision (`decideHoverReadoutAtSettle`, below) now stands beside this one for the instant
// the burst stops.
describe("reevaluateStandingHoverOnCameraChange (the MID-GESTURE decision)", () => {
  const standingFeatureId = { streamHandle: "sh_test", batchSeq: 1, id: 42n, anchor: [0, 0] as [number, number] };
  const standingRefusal = { kind: "below-pick-resolution" as const };
  // DECISIONS-PENDING entry 89 §4.4 (1), second clause: every case below is re-derived from the
  // declared constant, never from a literal -- at 1 px per world unit these are "clearly above" and
  // "clearly below" the declared line whatever its sighted value is.
  const ABOVE_THRESHOLD_EXTENT = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX + 3;
  const BELOW_THRESHOLD_EXTENT = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX / 2;

  // Mirrors `e2e/regression.mjs`'s `stepK6` assertion (i), the CONTINUOUS case (DECISIONS-PENDING
  // entries 56/47, the K6 re-aim): a single camera change that itself crosses the threshold ->
  // the named refusal, not a clear.
  it("(a) standing feature id + zoom-out crosses below the threshold -> refuse by name", () => {
    const result = reevaluateStandingHoverOnCameraChange(standingFeatureId, BELOW_THRESHOLD_EXTENT, 1);
    expect(result).toEqual({ kind: "below-pick-resolution" });
  });

  // Mirrors `e2e/regression.mjs`'s `stepK6` assertion (ii), the DISCRETE case's own FIRST notch
  // (DECISIONS-PENDING entries 56/47): a camera change that itself stays above the threshold clears
  // the standing id rather than re-asserting it -- entry 56's diagnosed mechanism for why every
  // LATER discrete notch is then a no-op (test (e) below: `standing === null` -> `undefined`),
  // never a stale id.
  // RE-AIMED by DECISIONS-PENDING entry 88 / 75 (3), RULED 2026-09-14 (B1): this case asserted a
  // CLEAR until that ruling -- the blink the sitting felt. The ruling replaces the clear with the
  // labelled state, and nothing else about the case moves: the id is still never re-asserted bare.
  it("(b) standing feature id + zoom stays above the threshold -> the LABELLED state, never a bare id and never a clear", () => {
    const result = reevaluateStandingHoverOnCameraChange(standingFeatureId, ABOVE_THRESHOLD_EXTENT, 1);
    expect(result).toEqual(confirmingReadout(standingFeatureId));
  });

  it("(c) standing refusal + zoom-in crosses above the threshold -> clear to null", () => {
    const result = reevaluateStandingHoverOnCameraChange(standingRefusal, ABOVE_THRESHOLD_EXTENT, 1);
    expect(result).toBeNull();
  });

  it("(d) standing refusal + still below the threshold -> unchanged, no redundant re-emit", () => {
    const result = reevaluateStandingHoverOnCameraChange(standingRefusal, BELOW_THRESHOLD_EXTENT, 1);
    expect(result).toBeUndefined();
  });

  it("(e) null standing (nothing shown) -> no-op regardless of the new zoom", () => {
    expect(reevaluateStandingHoverOnCameraChange(null, BELOW_THRESHOLD_EXTENT, 1)).toBeUndefined();
    expect(reevaluateStandingHoverOnCameraChange(null, ABOVE_THRESHOLD_EXTENT, 1)).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------------------
// Entry 47 (`HOVER-REPICK-PREREGISTRATION.md`), the AT-SETTLE decision and the two pure predicates
// that gate it. Every case below is one of the ones pre-committed in that document's section 5.
// ---------------------------------------------------------------------------------------

const captureAt = (x: number, y: number): HoverPointerCapture => ({
  x,
  y,
  clientWidth: 800,
  clientHeight: 600,
  devicePixelRatio: 1,
});
const SAME_FRAMEBUFFER = { clientWidth: 800, clientHeight: 600, devicePixelRatio: 1 };

const idA = { streamHandle: "sh_test", batchSeq: 1, id: 42n, anchor: [0, 0] as [number, number] };
const idB = { streamHandle: "sh_test", batchSeq: 1, id: 99n, anchor: [5, 5] as [number, number] };

describe("isPointerOnCanvas (D5)", () => {
  it("an ordinary pixel is on canvas", () => {
    expect(isPointerOnCanvas(captureAt(120, 340))).toBe(true);
  });

  it("the origin pixel is on canvas -- the sentinel is strictly negative, never zero", () => {
    expect(isPointerOnCanvas(captureAt(0, 0))).toBe(true);
  });

  it("deck.gl's pointerleave sentinel (a negative x/y) is off canvas", () => {
    expect(isPointerOnCanvas(captureAt(-1, -1))).toBe(false);
    expect(isPointerOnCanvas(captureAt(-1, 340))).toBe(false);
    expect(isPointerOnCanvas(captureAt(120, -1))).toBe(false);
  });
});

describe("isFramebufferIdentical (D4)", () => {
  it("the same width, height and device pixel ratio: identical", () => {
    expect(isFramebufferIdentical(captureAt(10, 10), SAME_FRAMEBUFFER)).toBe(true);
  });

  it("a resize in either axis is NOT identical", () => {
    expect(isFramebufferIdentical(captureAt(10, 10), { ...SAME_FRAMEBUFFER, clientWidth: 801 })).toBe(false);
    expect(isFramebufferIdentical(captureAt(10, 10), { ...SAME_FRAMEBUFFER, clientHeight: 599 })).toBe(false);
  });

  it("a device-pixel-ratio change alone is NOT identical -- the same CSS size can mean a different framebuffer", () => {
    expect(isFramebufferIdentical(captureAt(10, 10), { ...SAME_FRAMEBUFFER, devicePixelRatio: 2 })).toBe(false);
  });
});

// D3 -- the declared switch, both values exercised. `HOVER_REPICK_ON_PAN`'s value is ruled
// (DECISIONS-PENDING entry 75 (1)); the pure rule takes it as a parameter, so neither value is a
// dormant branch.
describe("shouldArmHoverRepick (D3/D6(a))", () => {
  it("pan-and-zoom-alike (the ruling's words): a pure pan with a readout standing DOES arm", () => {
    expect(shouldArmHoverRepick(true, false, true)).toBe(true);
  });

  it("zoom-only (the alternative): a pure pan arms NOTHING", () => {
    expect(shouldArmHoverRepick(true, false, false)).toBe(false);
  });

  it("zoom-only: a zoom change with a readout standing still arms", () => {
    expect(shouldArmHoverRepick(true, true, false)).toBe(true);
  });

  it("nothing standing arms nothing, under either value of the switch", () => {
    expect(shouldArmHoverRepick(false, true, true)).toBe(false);
    expect(shouldArmHoverRepick(false, true, false)).toBe(false);
    expect(shouldArmHoverRepick(false, false, true)).toBe(false);
    expect(shouldArmHoverRepick(false, false, false)).toBe(false);
  });
});

describe("mayRepickAtSettle (D6: all three conditions, or no pick at all)", () => {
  it("armed, on canvas, framebuffer unchanged -> a pick may run", () => {
    expect(mayRepickAtSettle(true, true, true)).toBe(true);
  });

  it("any one of the three failing refuses the pick", () => {
    expect(mayRepickAtSettle(false, true, true)).toBe(false);
    expect(mayRepickAtSettle(true, false, true)).toBe(false);
    expect(mayRepickAtSettle(true, true, false)).toBe(false);
  });
});

// The sixth argument is the STANDING readout (what the operator currently sees), read for exactly
// one decision -- M4's, in `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`. The cases below keep their
// original meaning: a re-pick RESULT never consults it, and the no-re-pick cases pass a standing
// CONFIRMED id, for which M4 changes nothing (still: emit nothing at all).
describe("decideHoverReadoutAtSettle (the AT-SETTLE decision)", () => {
  it("the re-pick returns the SAME id -> that id is emitted, confirmed at this camera", () => {
    expect(decideHoverReadoutAtSettle(true, true, true, false, idA, null)).toEqual(idA);
  });

  it("the re-pick returns a DIFFERENT id -> the new id, never the retained one", () => {
    const result = decideHoverReadoutAtSettle(true, true, true, false, idB, null);
    expect(result).toEqual(idB);
    expect(result).not.toEqual(idA);
  });

  it("the re-pick returns nothing (including over a tile that is not resident, D8) -> clear", () => {
    expect(decideHoverReadoutAtSettle(true, true, true, false, null, null)).toBeNull();
  });

  it("below the threshold at the new camera -> the named refusal, WHATEVER the pick returned", () => {
    // ADR-028 Decision item 4 / 24(c): the refusal always wins over any id. The threshold is read
    // first; a pick outcome present here (the caller does not even resolve one in that state) must
    // not displace it.
    expect(decideHoverReadoutAtSettle(true, true, true, true, idA, null)).toEqual({ kind: "below-pick-resolution" });
    expect(decideHoverReadoutAtSettle(true, true, true, true, null, null)).toEqual({ kind: "below-pick-resolution" });
  });

  it("the framebuffer changed between capture and settle -> NOTHING is emitted (D4 disarms)", () => {
    expect(decideHoverReadoutAtSettle(true, true, false, false, idB, idA)).toBeUndefined();
    // ...including where the threshold alone would otherwise have produced the refusal.
    expect(decideHoverReadoutAtSettle(true, true, false, true, null, idA)).toBeUndefined();
  });

  it("not armed (no readout was standing when the burst began) -> nothing is emitted", () => {
    expect(decideHoverReadoutAtSettle(false, true, true, false, idB, idA)).toBeUndefined();
  });

  it("the pointer is off canvas -> nothing is emitted", () => {
    expect(decideHoverReadoutAtSettle(true, false, true, false, idB, idA)).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------------------
// DECISIONS-PENDING entry 88 / 75 (3), RULED 2026-09-14 (question set B, B1) -- the labelled state.
// The cases pre-committed in `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` §6 (3)-(8). The ruling's
// own two named tests are §6 (1)/(2) (render-level, `HoverReadoutView.test.tsx`) and (4) here.
// ---------------------------------------------------------------------------------------
describe("the labelled state (B1): the marker goes up mid-gesture and only a re-pick result takes it down", () => {
  const ABOVE = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX + 3;
  const BELOW = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX / 2;
  const labelledA = confirmingReadout(idA);

  it("a camera change over a standing id produces the labelled state, never a bare id or a clear", () => {
    const result = reevaluateStandingHoverOnCameraChange(idA, ABOVE, 1);
    expect(result).toEqual(labelledA);
    // Not the bare id (that would be a stale id served without its marker, ADR-010 rule 5) and not
    // a clear (the blink entry 88 recorded).
    expect(result).not.toEqual(idA);
    expect(result).not.toBeNull();
    // The id under the marker is the one the operator was already shown, unchanged.
    expect(isPickConfirming(result ?? null) && (result as ReturnType<typeof confirmingReadout>).standing).toEqual(idA);
  });

  it("only a re-pick result removes it", () => {
    // Every later camera change of the burst, above the threshold: the marker stands, and nothing is
    // even re-emitted. No number of camera changes can take it down.
    for (let i = 0; i < 5; i++) {
      expect(reevaluateStandingHoverOnCameraChange(labelledA, ABOVE, 1)).toBeUndefined();
    }
    // The one mid-gesture exception the ruling itself names: crossing below the threshold replaces it
    // with the refusal, which names no id at all.
    expect(reevaluateStandingHoverOnCameraChange(labelledA, BELOW, 1)).toEqual({ kind: "below-pick-resolution" });
  });

  it("confirm drops the marker and keeps the id", () => {
    // The re-pick resolved the same feature at this camera: a FRESH resolution (ADR-010 rule 2), so
    // the id is now shown bare -- "if the re-pick confirms, the marker drops".
    const result = decideHoverReadoutAtSettle(true, true, true, false, idA, labelledA);
    expect(result).toEqual(idA);
    expect(isPickConfirming(result ?? null)).toBe(false);
  });

  it("a different feature replaces the readout", () => {
    const result = decideHoverReadoutAtSettle(true, true, true, false, idB, labelledA);
    expect(result).toEqual(idB);
    expect(result).not.toEqual(idA);
    expect(isPickConfirming(result ?? null)).toBe(false);
  });

  it("none or below-threshold becomes the refusal or clears", () => {
    // Nothing resolved under the pixel -> clear.
    expect(decideHoverReadoutAtSettle(true, true, true, false, null, labelledA)).toBeNull();
    // Below the declared threshold at the new camera -> the named refusal, whatever the pick said.
    expect(decideHoverReadoutAtSettle(true, true, true, true, idA, labelledA)).toEqual({
      kind: "below-pick-resolution",
    });
    expect(decideHoverReadoutAtSettle(true, true, true, true, null, labelledA)).toEqual({
      kind: "below-pick-resolution",
    });
  });

  it("the disarm case: a settle that runs no re-pick clears a standing labelled state", () => {
    // M4. Each of the four conditions on which no pick runs, and therefore no result will ever
    // arrive: the marker would otherwise outlive its settle, which B1 forbids by name.
    expect(decideHoverReadoutAtSettle(true, true, false, false, idB, labelledA)).toBeNull(); // resize/DPR (B3 (2))
    expect(decideHoverReadoutAtSettle(true, false, true, false, idB, labelledA)).toBeNull(); // pointer off canvas
    expect(decideHoverReadoutAtSettle(false, true, true, false, idB, labelledA)).toBeNull(); // nothing armed
    expect(decideHoverReadoutAtSettle(true, true, false, true, null, labelledA)).toBeNull(); // ...even below threshold

    // The same rule, at the two sites where a settle is cancelled outright rather than fired.
    expect(clearLabelledStateWithoutRepick(labelledA)).toBeNull();
    // ...and it touches nothing else: a confirmed id, the named refusal and an empty readout are all
    // left exactly as they stand (emit nothing at all), exactly as before this piece.
    expect(clearLabelledStateWithoutRepick(idA)).toBeUndefined();
    expect(clearLabelledStateWithoutRepick({ kind: "below-pick-resolution" })).toBeUndefined();
    expect(clearLabelledStateWithoutRepick(null)).toBeUndefined();
    expect(decideHoverReadoutAtSettle(true, true, false, false, idB, idA)).toBeUndefined();
    expect(decideHoverReadoutAtSettle(true, true, false, false, idB, null)).toBeUndefined();
  });
});

// D11 (preregistration section 12 Amendment 2): the button-down guard, as a pure decision. The
// falsifier it closes is deck.gl's own documented behaviour -- no `onHover` while a button is down --
// which leaves the stored pixel frozen at its pre-drag value for a whole drag pan.
describe("hoverRepickActionForCameraChange (D11)", () => {
  it("a button held down: CANCEL, whatever the rest says -- the burst is dropped, nothing is armed", () => {
    expect(hoverRepickActionForCameraChange(true, true, true, true)).toBe("cancel");
    expect(hoverRepickActionForCameraChange(true, false, true, true)).toBe("cancel");
    expect(hoverRepickActionForCameraChange(false, true, false, true)).toBe("cancel");
  });

  it("no button down, a readout standing, the axis counts: ARM", () => {
    expect(hoverRepickActionForCameraChange(true, true, true, false)).toBe("arm");
    expect(hoverRepickActionForCameraChange(true, false, true, false)).toBe("arm"); // pan, under the words' reading
    expect(hoverRepickActionForCameraChange(true, true, false, false)).toBe("arm"); // zoom, under zoom-only
  });

  it("no button down but nothing to arm: SCHEDULE only -- the timer stays honest, the settle emits nothing", () => {
    expect(hoverRepickActionForCameraChange(false, true, true, false)).toBe("schedule");
    expect(hoverRepickActionForCameraChange(true, false, false, false)).toBe("schedule"); // pure pan, zoom-only
  });

  it("the release edge: the SAME camera change that cancelled while held arms once the button is up", () => {
    expect(hoverRepickActionForCameraChange(true, true, true, true)).toBe("cancel");
    expect(hoverRepickActionForCameraChange(true, true, true, false)).toBe("arm");
  });
});

// DECISIONS-PENDING entry 89 §4.3/§4.4 (2): the two values `getCursor`'s wiring in
// `WorkingCanvas.tsx` can ever receive, both exercised -- neither is a dormant branch.
describe("cursorForPointerState (entry 89 §4.3)", () => {
  it("no button down / not dragging: crosshair", () => {
    expect(cursorForPointerState(false)).toBe("crosshair");
  });

  it("dragging: grabbing", () => {
    expect(cursorForPointerState(true)).toBe("grabbing");
  });
});

/**
 * SH-P4 (`engine/GEOMETRY-POINTS-PREREGISTRATION.md` section 4; OPEN-4 ruled (A), question round 62): the
 * resident points' average spacing, branch by branch. A 10 x 10 grid at spacing 10 spans 90 x 90 over
 * 100 points, so the spacing is the square root of 8100 / 100, which is 9; coincident points give 0
 * (refused by the unchanged 9 px threshold at any zoom); collinear points give the span over (n - 1);
 * one point, and no point, give +Infinity (nothing to confuse, never refused for spacing). The points
 * are counted across batches, features and parts the way `decodeBatch` shapes them.
 *
 * RECORDED MUTATION: drop the division by n in the area branch (`Math.sqrt(w * h)`). The grid
 * assertion then fails by name.
 *
 * Observed over `edbc0f3c` on the uncommitted tree of the shell commit: `the spacing branches: grid, coincident, collinear, one point and none`
 * FAILED by name with the mutation applied, at the grid assertion (`expected 90 to be 9 // Object.is equality`), then reverted.
 */
describe("averagePointSpacing (SH-P4)", () => {
  /** `positions` as one batch, each point one part holding one single-position ring. */
  const pointsOf = (positions: Array<[number, number]>): Pick<ResidentBatch, "parts"> => ({
    parts: positions.map((p) => [[[p]]]),
  });

  it("the spacing branches: grid, coincident, collinear, one point and none", () => {
    const grid: Array<[number, number]> = [];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) grid.push([i * 10, j * 10]);
    expect(averagePointSpacing([pointsOf(grid)])).toBe(9);

    expect(averagePointSpacing([pointsOf([[5, 5], [5, 5], [5, 5]])])).toBe(0);
    expect(isBelowPickResolution(0, 1e9)).toBe(true); // 0 is below the threshold at any zoom

    expect(averagePointSpacing([pointsOf([[0, 0], [10, 0], [20, 0], [30, 0], [40, 0]])])).toBe(10); // 40 / 4
    expect(averagePointSpacing([pointsOf([[3, 0], [3, 8]])])).toBe(8); // vertical, 8 / 1

    expect(averagePointSpacing([pointsOf([[1, 2]])])).toBe(Infinity);
    expect(averagePointSpacing([])).toBe(Infinity);
    expect(averagePointSpacing([pointsOf([])])).toBe(Infinity);
    expect(isBelowPickResolution(Infinity, 0.001)).toBe(false);

    // Counted across two batches: the same four points as one batch of four.
    const split = averagePointSpacing([pointsOf([[0, 0], [10, 0]]), pointsOf([[0, 10], [10, 10]])]);
    expect(split).toBe(averagePointSpacing([pointsOf([[0, 0], [10, 0], [0, 10], [10, 10]])]));
    expect(split).toBe(5); // sqrt(100 / 4)
  });
});

/**
 * SH-P4's selector: a polygonal open compares the average feature extent (unchanged), a point open
 * the average point spacing. The same batches give different values under the two kinds.
 *
 * RECORDED MUTATION: return `averageFeatureExtent` for points in `pickResolutionExtentFor`. The point
 * assertion then fails by name.
 *
 * Observed over `edbc0f3c` on the uncommitted tree of the shell commit: `selects the average feature extent for a polygonal open and the average point spacing for a point open`
 * FAILED by name with the mutation applied, at the point assertion (`expected 10 to be close to 36.666666666666664`), then reverted.
 */
describe("pickResolutionExtentFor (SH-P4)", () => {
  it("selects the average feature extent for a polygonal open and the average point spacing for a point open", () => {
    // Two features, each one ring of two vertices: extents 10 and 10; four points spanning 110 x 0.
    const batches = [batchOf([[[0, 0], [10, 0]], [[100, 0], [110, 0]]])];
    expect(pickResolutionExtentFor("polygonal", batches)).toBe(10);
    expect(pickResolutionExtentFor("point", batches)).toBeCloseTo(110 / 3, 12);
  });
});

/**
 * SH-L4 (`engine/GEOMETRY-LINES-PREREGISTRATION.md` section 4, OPEN-4 ruled (A)). A line open's selector
 * gives the average feature extent, as a polygonal open's does (ADR-028 item 4 as written, not the point
 * spacing), and `pickingRadiusFor` gives `LINE_PICK_RADIUS_PX` (4) for `line` and `undefined` for
 * `polygonal` and `point`, so a polygonal or point open sets no radius at either wiring site.
 *
 * RECORDED MUTATION: return the radius for `polygonal` in `pickingRadiusFor` (the line check becomes
 * "not a point"). The polygonal assertion then fails by name.
 *
 * Observed over `26d4ccc0` on the uncommitted tree of the shell commit: `selects the average feature extent for a line open and gives the radius for a line open only`
 * FAILED by name with the mutation applied, at `expect(pickingRadiusFor("polygonal")).toBeUndefined()` (`expected 4 to be undefined`), then reverted.
 */
describe("the line open's pick tolerance and selector (SH-L4)", () => {
  it("selects the average feature extent for a line open and gives the radius for a line open only", () => {
    // The same batches as above: the average feature extent is 10, the average point spacing 110 / 3.
    const batches = [batchOf([[[0, 0], [10, 0]], [[100, 0], [110, 0]]])];
    expect(pickResolutionExtentFor("line", batches)).toBe(10);
    expect(pickResolutionExtentFor("line", batches)).toBe(pickResolutionExtentFor("polygonal", batches));

    expect(LINE_PICK_RADIUS_PX).toBe(4);
    expect(pickingRadiusFor("line")).toBe(4);
    expect(pickingRadiusFor("polygonal")).toBeUndefined();
    expect(pickingRadiusFor("point")).toBeUndefined();
  });
});

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 4, UB11 (Amendment 1 A4 and B6): the cursor per tool. The two
 * pre-existing `cursorForPointerState` tests above call it with the drag state alone and pass unedited: with no tool given
 * it is Navigate's.
 */
describe("UB11: cursorForPointerState per tool", () => {
  // RECORDED MUTATION for "UB11": swap the two tools' cursors in `cursorForPointerState` (pickResolution.ts)
  // (`return tool === "select" ? "crosshair" : "default";`). Expected failure: Navigate reads default.
  // OBSERVED AT b7bb54dd7df1333b1ce192e397644d150bf304f2: FAILED -- "Navigate stays crosshair and Select is the CSS keyword default, while nothing is held":
  //   AssertionError: expected 'default' to be 'crosshair' // Object.is equality. Reverted after observing.
  it("Navigate stays crosshair and Select is the CSS keyword default, while nothing is held", () => {
    expect(cursorForPointerState(false, "navigate")).toBe("crosshair");
    expect(cursorForPointerState(false, "select")).toBe("default");
    expect(cursorForPointerState(false)).toBe("crosshair");
  });

  // RECORDED MUTATION for "UB11" (second): return the tool's cursor while dragging in Select (pickResolution.ts:
  // `if (isDragging && tool !== "select") return "grabbing";`). Expected failure: a drag in Select reads default.
  // OBSERVED AT b7bb54dd7df1333b1ce192e397644d150bf304f2: FAILED -- "a drag is grabbing in both tools, and no state is ever pointer":
  //   AssertionError: expected 'default' to be 'grabbing' // Object.is equality. Reverted after observing.
  it("a drag is grabbing in both tools, and no state is ever pointer", () => {
    expect(cursorForPointerState(true, "navigate")).toBe("grabbing");
    expect(cursorForPointerState(true, "select")).toBe("grabbing");
    for (const dragging of [false, true]) {
      for (const tool of ["navigate", "select"] as const) expect(cursorForPointerState(dragging, tool)).not.toBe("pointer");
    }
  });
});

describe("several features: a point or line open answers below the pixel rule (ADR-028 Amendment 5)", () => {
  // RECORDED MUTATION for "SF9: on a point or line open a camera change labels any standing answer and never refuses by the average": in `reevaluateStandingHoverOnCameraChange` (pickResolution.ts) ignore the kind input (`if (below) {` in place of `if (below && !answersBelow) {`).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF9": AssertionError: {"streamHandle":"sh_test","batchSeq":1,"id":"42","anchor":[0,0]} at extent 4.5: expected { kind: 'below-pick-resolution' } to deeply equal { kind: 'confirming', …(1) }. Reverted after observing.
  it("SF9: on a point or line open a camera change labels any standing answer and never refuses by the average", () => {
    const id = { streamHandle: "sh_test", batchSeq: 1, id: 42n, anchor: [0, 0] as [number, number] };
    const standings: HoverReadout[] = [id, { kind: "several" }, { kind: "maybe-several" }, { kind: "too-many" }];
    const above = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX + 3;
    const below = SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX / 2;
    for (const standing of standings) {
      for (const extent of [above, below]) {
        const answered = reevaluateStandingHoverOnCameraChange(standing, extent, 1, true);
        expect(answered, `${JSON.stringify(standing, (_k, v) => (typeof v === "bigint" ? v.toString() : v))} at extent ${extent}`).toEqual(confirmingReadout(standing as never));
      }
    }
    expect(reevaluateStandingHoverOnCameraChange({ kind: "below-pick-resolution" }, below, 1, true), "a standing refusal is no longer known true").toBeNull();
    expect(reevaluateStandingHoverOnCameraChange(id, below, 1, false), "a polygon open below the rule refuses as before").toEqual({ kind: "below-pick-resolution" });
    expect(reevaluateStandingHoverOnCameraChange(id, below, 1), "the default is the polygon's").toEqual({ kind: "below-pick-resolution" });
    expect([answersBelowPickResolution("point"), answersBelowPickResolution("line"), answersBelowPickResolution("polygonal")]).toEqual([true, true, false]);
  });
});

describe("several features: the answer that stands while the pointer moves (Amendment 3, part A item 5)", () => {
  const idA: PickResult = { streamHandle: "sh_test", batchSeq: 1, id: 42n, anchor: [0, 0] };
  const idB: PickResult = { streamHandle: "sh_test", batchSeq: 1, id: 43n, anchor: [1, 1] };
  const sameIdOtherBatch: PickResult = { streamHandle: "sh_test", batchSeq: 2, id: 42n, anchor: [0, 0] };
  const sentences: HoverReadout[] = [{ kind: "several" }, { kind: "maybe-several" }, { kind: "too-many" }];
  const label = (r: HoverReadout): string => JSON.stringify(r, (_k, v) => (typeof v === "bigint" ? v.toString() : v));

  // RECORDED MUTATION for "SF27: while the pointer moves an answer stands only with the marker, and only while what it named is still on top": in `standingAfterMove` (pickResolution.ts) return the standing answer without the marker (`return standing;` for a kept bare id and sentence); applied apart, keep it whatever is on top (skip the test of what deck's own pick found); applied apart, keep a standing refusal (`return standing;` for the refusal).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED, each of the three apart, "SF27": (1) `return standing;` for a kept bare id: AssertionError: expected { streamHandle: 'sh_test', …(3) } to deeply equal { kind: 'confirming', …(1) }; (2) the test of what deck's own pick found skipped: AssertionError: expected { kind: 'confirming', …(1) } to be null; (3) `return standing;` for the refusal: AssertionError: expected { kind: 'below-pick-resolution' } to be null. Reverted after observing.
  it("SF27: while the pointer moves an answer stands only with the marker, and only while what it named is still on top", () => {
    // A standing id stays, with the marker, while deck's own pick still finds that id on top; a bare id is never kept.
    expect(standingAfterMove(idA, { pick: idA })).toEqual(confirmingReadout(idA));
    expect(standingAfterMove(idA, { pick: { ...idA, anchor: [9, 9] } }), "the same feature again, whichever part is on top").toEqual(confirmingReadout(idA));
    // Another feature on top, an id that cannot be resolved, a pick that finds nothing, or the same id of another batch: it clears.
    expect(standingAfterMove(idA, { pick: idB })).toBeNull();
    expect(standingAfterMove(idA, { pick: null })).toBeNull();
    expect(standingAfterMove(idA, null)).toBeNull();
    expect(standingAfterMove(idA, { pick: sameIdOtherBatch })).toBeNull();
    // The marker stays as it stands, and the same rule decides whether it stays.
    expect(standingAfterMove(confirmingReadout(idA), { pick: idA })).toEqual(confirmingReadout(idA));
    expect(standingAfterMove(confirmingReadout(idA), { pick: idB })).toBeNull();
    expect(standingAfterMove(confirmingReadout(idA), null)).toBeNull();
    // A sentence without an id stays, with the marker, when deck's own pick finds anything, and clears when it finds nothing.
    for (const sentence of sentences) {
      const name = label(sentence);
      expect(standingAfterMove(sentence, { pick: idA }), name).toEqual(confirmingReadout(sentence as never));
      expect(standingAfterMove(sentence, { pick: null }), `${name}: something is on top and names no id`).toEqual(confirmingReadout(sentence as never));
      expect(standingAfterMove(sentence, null), name).toBeNull();
      expect(standingAfterMove(confirmingReadout(sentence as never), { pick: idB }), name).toEqual(confirmingReadout(sentence as never));
      expect(standingAfterMove(confirmingReadout(sentence as never), null), name).toBeNull();
    }
    // Nothing standing stays nothing, and it never makes an answer.
    expect(standingAfterMove(null, { pick: idA })).toBeNull();
    expect(standingAfterMove(null, null)).toBeNull();
    // A session that ended is left as it is.
    const ended: HoverReadout = { kind: "session-ended", reason: "source-changed" };
    expect(standingAfterMove(ended, { pick: idA })).toBe(ended);
    expect(standingAfterMove(ended, null)).toBe(ended);
    // A standing refusal of a polygon open below the pixel rule clears, whatever is under the pointer.
    const refusal: HoverReadout = { kind: "below-pick-resolution" };
    expect(standingAfterMove(refusal, null)).toBeNull();
    expect(standingAfterMove(refusal, { pick: idA })).toBeNull();
    expect(standingAfterMove(refusal, { pick: null })).toBeNull();
  });
});
