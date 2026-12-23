// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import {
  confirmingReadout,
  isPickBelowResolution,
  isPickConfirming,
  isPickSessionEnded,
  type HoverReadout,
  type PickResult,
  type PickStanding,
} from "./pick";

/**
 * Viewport-residency cut P6a, decision 24(c): sub-pixel pick refusal by name (ADR-028 item 4, ADR-010
 * rule 6 discipline -- "declared, not discovered"). At extreme zoom-out a single on-screen pixel can
 * cover many resident features; `resolvePick` (`pick.ts`) always returns SOME feature under a raw GPU
 * pick ordinal, but which one is arbitrary once features are smaller than a pixel -- a
 * plausible-but-arbitrary answer, not an honest one. This module names the threshold and the pure
 * comparison; `WorkingCanvas.tsx` calls it from the settle after a camera change, from the camera-change decision, and through `readPick` in every look and click (the same accessor `render()` uses, Defect B),
 * for both arms alike -- the check needs only the batches already resident and the
 * current zoom, neither of which is arm-specific.
 *
 * **The threshold, declared:** `SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX` below, sighted by the human at
 * **9 px** on 2026-09-14 (DECISIONS-PENDING entry 89 / 91 (c), question set B, B2;
 * `POLISH-87-88-89-PREREGISTRATION.md` §4.2). It is a **declared choice, not a measurement or a fit**
 * (ADR-010 rule 6, "declared, not discovered") -- see the constant's own comment for the rationale,
 * the measured figure it records beside itself, and the only thing that may revise it.
 *
 * **The mechanic, kept simple and honest:** rather than sizing every individual feature under the
 * cursor (expensive), this
 * compares the AVERAGE resident feature's own on-screen extent at the current zoom against the
 * threshold -- "average feature's on-screen extent at the current zoom, computed from resident data"
 * is the whole rule. When the average is below the line, individual features are, on the whole, too
 * small for a single pick to mean anything at this zoom; when it is above, an individual pick is
 * treated as meaningful exactly as it always has been. This is a coarser signal than a per-feature
 * check would be (a handful of oversized features could pull the average up even in a genuinely dense
 * area, or vice versa) -- an honest simplification, not a precise one, consistent with "keep the
 * mechanic simple." That is the rule for a polygon open. For a point or line open the average decides nothing: the pick answers by what it found (`answersBelowPickResolution`, ADR-028 Amendment 5).
 *
 * **Declared limitation (architect re-verification, viewport-residency cut P6b, item 6b).** This
 * threshold is style-independent: `averageFeatureExtent` measures each feature's own GEOMETRIC
 * extent (the rings `decodeBatch` carries), never a style-resolved on-screen symbol size, while
 * ADR-022 (style v0 as the project's single style model) lets a resolved point/symbol radius vary
 * independently of the geometry underneath it -- a tiny point rendered with a large circle symbol
 * can be genuinely pickable well past this threshold, and a large polygon styled with a hairline
 * stroke may not be. Rule 6's own framing applies to the gap itself, not only the number: a
 * style-dependent threshold (folding the resolved symbol/stroke size into the on-screen extent this
 * module compares) is future work, owed once pick discrimination becomes style-aware -- not
 * attempted here.
 */
/**
 * **The declared refusal threshold: 9 CSS pixels of average on-screen feature extent.** Below it a
 * pick on a polygon open is refused by name instead of answered; a point or line open is not refused by it (`answersBelowPickResolution`).
 *
 * **Rationale (the human's own, RULED 2026-09-14, question set B, B2, verbatim):** *"human pointer
 * targeting, not pixel resolution, decides whether "which feature" is answerable."* That is the
 * quantity this number bounds -- not what the pick machinery can resolve, but what a person can aim
 * at well enough for the answer to mean anything.
 *
 * **The measured figure, recorded beside it and NEVER presented as its measurement** (ADR-010 rule
 * 6, `docs/adr/ADR-010-render-frames-origins-boundaries.md:74`): id discrimination was reliable only
 * from **2.27 px** separation (0.30 m at 1:500). Both of that figure's own caveats travel with it,
 * in the ADR's words (its own emphasis marks omitted): *"scale invariance was never verified at a second zoom, so 2.27 px is a
 * measurement at 1:500 rather than a demonstrated invariant"*, and *"because the figure moves with
 * style, a heavier symbol raises it with no change to the data or the CRS"* -- which this module's
 * own style-independence limitation (above) compounds. 9 px is roughly four times 2.27 px; that
 * relation is how the declared value was ARRIVED at
 * (`POLISH-87-88-89-PREREGISTRATION.md` §4.2), not evidence for it. **No claim is made that 9 px is
 * where discrimination or targeting fails.**
 *
 * **Revisable only by a walkthrough-recorded felt verdict** (the same ruling): a sitting row
 * hovering features of roughly 5, 9 and 15 px, recorded in `MANUAL-WALKTHROUGH.md` -- **never by a
 * guess**, and never by a number fitted after the fact.
 *
 * **Recorded tension, sighted with the value** (`POLISH-87-88-89-PREREGISTRATION.md` §4.2): entry
 * 47's sharpened criterion pulls the other way -- a higher threshold necessarily refuses at some
 * cameras where the operator could still tell which feature is under the pointer. The trade was the
 * human's to make, and was made here.
 */
export const SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX = 9;

/**
 * The average resident feature's own bounding-box extent (the larger of its width/height, across
 * every ring/hole of every part a feature carries -- the union over its parts), in the dataset's own CRS units -- `0` when `batches` carries no
 * feature with any real geometry at all (nothing to average). Pure and O(total vertices), the same
 * order of work `buildLayers` already does over the same batches each render -- computed once per
 * render (`WorkingCanvas.tsx`'s own `averageFeatureExtentRef`), never per hover event.
 */
export function averageFeatureExtent(batches: readonly Pick<ResidentBatch, "parts">[]): number {
  let sumExtent = 0;
  let count = 0;
  for (const batch of batches) {
    for (const featureParts of batch.parts) {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      let sawVertex = false;
      for (const rings of featureParts) {
        for (const ring of rings) {
          for (const [x, y] of ring) {
            sawVertex = true;
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (!sawVertex) continue;
      sumExtent += Math.max(maxX - minX, maxY - minY);
      count++;
    }
  }
  return count > 0 ? sumExtent / count : 0;
}

/**
 * **The point open's counterpart of `averageFeatureExtent` (the points cut, OPEN-4 ruled (A) in
 * question round 62; `engine/GEOMETRY-POINTS-PREREGISTRATION.md` SH-P4):** the average spacing of the
 * resident points, in the dataset's own CRS units. A point has no extent of its own, so what a pick
 * can confuse is how closely the points sit. Over n resident points with a bounding box of width w
 * and height h:
 *
 * - n <= 1: `+Infinity` -- there is nothing to confuse, so a hover is never refused for spacing;
 * - w x h > 0: the square root of (w x h) / n -- the side of the cell each point holds on average;
 * - otherwise (all points on one line, or all coincident): the larger of w and h over (n - 1). Fully
 *   coincident points give `0`, which is below the unchanged 9 px threshold; a point open is not refused by it (`answersBelowPickResolution`).
 *
 * It is the **average**, never a per-pair nearest neighbour: clustered or coincident points among
 * widely spread ones can leave the average above the threshold; the average decides nothing for a point open, whose pick answers by what it found
 * (`pickedHere.ts`, ADR-028 Amendment 5). Pure, O(resident points), computed
 * once per render by the same site as `averageFeatureExtent`, never per pointer event. Every vertex of
 * every resident part counts as a point (`decodeBatch.ts`: one point is one single-position ring).
 */
export function averagePointSpacing(batches: readonly Pick<ResidentBatch, "parts">[]): number {
  let n = 0;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const batch of batches) {
    for (const featureParts of batch.parts) {
      for (const rings of featureParts) {
        for (const ring of rings) {
          for (const [x, y] of ring) {
            n++;
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
    }
  }
  if (n <= 1) return Infinity;
  const w = maxX - minX;
  const h = maxY - minY;
  if (w * h > 0) return Math.sqrt((w * h) / n);
  return Math.max(w, h) / (n - 1);
}

/**
 * The one value `WorkingCanvas.tsx` compares with the threshold, chosen by the open's kind: the
 * average feature extent for a polygonal or a line open (unchanged -- ADR-028 item 4 as written, so a
 * line's extent is its bounding box over all its parts), the
 * average point spacing for a point open. The threshold (`SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX`) is the same for all; what it decides is not:
 * only a polygon open is refused by it, a point or line open answers by what the pick found (`answersBelowPickResolution`).
 */
export function pickResolutionExtentFor(kind: GeometryKind, batches: readonly Pick<ResidentBatch, "parts">[]): number {
  return kind === "point" ? averagePointSpacing(batches) : averageFeatureExtent(batches);
}

/**
 * **The line open's pick tolerance: 4 CSS pixels** (the lines cut, OPEN-4 ruled (A) in question round
 * 63; `engine/GEOMETRY-LINES-PREREGISTRATION.md` SH-L4). A line is 2 CSS pixels wide
 * (`buildLayers.ts`'s `LINE_WIDTH_PX`), so a hover that must land exactly on it is hard to make. The
 * value is deck's `pickingRadius` (for deck's own pick at a move, which `onHover` reads only to keep or clear the standing answer) and the radius
 * `pickPassAt` passes to `deck.pickMultipleObjects` for a line open. It is declared, not fitted: a
 * walkthrough verdict (Part T, row T2) may revise it.
 */
export const LINE_PICK_RADIUS_PX = 4;

/**
 * The pick radius `WorkingCanvas.tsx` passes for an open of this kind, or `undefined` when it passes
 * none: the radius for a line open, `undefined` for a polygonal or a point one, whose `Deck`
 * `pickingRadius` stays unset and whose `pickMultipleObjects` is given no radius (round 62, item 4, for points;
 * the polygonal hover path is unchanged). The caller sets the prop and the argument only when the
 * value is defined.
 */
export function pickingRadiusFor(kind: GeometryKind): number | undefined {
  return kind === "line" ? LINE_PICK_RADIUS_PX : undefined;
}

/**
 * Whether an open of this kind answers a pick below the pixel rule: points and lines do, by what the pick found (`pickedHere.ts`, ADR-028 Amendment 5); a
 * polygon open does not, and every existing result for it stands. The camera-change decision and the settle read it as an input, so neither refuses by the
 * average for a point or line open.
 */
export function answersBelowPickResolution(kind: GeometryKind): boolean {
  return kind === "point" || kind === "line";
}

/**
 * The pure threshold comparison -- `averageFeatureExtentWorldUnits` (`averageFeatureExtent` above)
 * times `pixelsPerWorldUnit` (`WorkingCanvas.tsx`'s own `pixelsPerWorldUnitAtZoom`, evaluated at the
 * CURRENT zoom) is the average feature's own on-screen size in CSS pixels; below the declared
 * threshold, a single pick is refused by name rather than answered.
 */
export function isBelowPickResolution(averageFeatureExtentWorldUnits: number, pixelsPerWorldUnit: number): boolean {
  return averageFeatureExtentWorldUnits * pixelsPerWorldUnit < SUB_PIXEL_PICK_REFUSAL_THRESHOLD_PX;
}

/**
 * **The MID-GESTURE decision** (entry 47's piece: `HOVER-REPICK-PREREGISTRATION.md` D2; originally
 * residency-debt cut 1b, Item C -- DECISIONS-PENDING entry 29, "K6", `RESIDENCY-DEBT-1B.md`): what
 * the standing hover readout becomes at a NEW camera while camera changes are still arriving. Its
 * behaviour is unchanged by entry 47; only its name in the design is now explicit, because a SECOND
 * decision now sits beside it (`decideHoverReadoutAtSettle` below), for the moment the burst stops.
 *
 * K6's repro: hover a feature fully zoomed in (its id shows), keep the pointer stationary, zoom OUT
 * past this module's declared threshold -- `WorkingCanvas.tsx`'s `onHover` only fires on pointer
 * MOVE, so without this function the stale id readout would persist past the zoom where a look at the
 * pointer, on a polygon open, would refuse by name. It re-runs the same pure threshold comparison `isBelowPickResolution`
 * already makes on a fresh pointer move, against the SAME `averageFeatureExtentWorldUnits`
 * (unaffected by a camera move -- it is the resident set's own geometric average,
 * `WorkingCanvas.tsx`'s `averageFeatureExtentRef`) but the NEW zoom's `pixelsPerWorldUnit`.
 *
 * **Declared, not discovered (ADR-010 rule 6): mid-gesture, this piece does NOT re-pick.** That is
 * this piece's own choice, stated as one. A GPU re-pick per camera-change event is per-frame
 * picking during a gesture, which entry 47's preregistration declares a non-goal; the re-pick
 * belongs to the settle instant instead (`decideHoverReadoutAtSettle` below), where exactly one
 * pick answers the whole burst. Mid-gesture the honest answer is therefore the threshold's own on a polygon open:
 * refuse by name below it, and above it (or at any zoom on a point or line open, which the average never refuses, `answersBelow`) show the answer the operator already had **under a marker that
 * says nothing has re-confirmed it** -- never a bare id.
 *
 * **CHANGED by DECISIONS-PENDING entry 88 / 75 (3), RULED 2026-09-14 (question set B, B1;
 * `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M1):** the above-threshold branch returned `null`
 * (a clear) until that ruling -- the blink per notch the sitting felt. It now returns the **labelled
 * state** (`confirmingReadout`, `pick.ts`), in the human's own words: *"Between a camera change and
 * its settle re-pick, the standing id stays visible with a plain, muted marker ... never the bare
 * id. The marker is removed only by a re-pick result."* Nothing else about this decision moves.
 *
 * Returns the readout the caller should now emit, or `undefined` when nothing should be emitted at
 * all (the caller's own `lastHoverReadoutRef` -- mirroring the last EMITTED readout, not merely the
 * last-computed one -- is left exactly as it was):
 *
 * - `standing === null` (nothing shown): `undefined` -- a later real `onHover` evaluates normally
 *   once the pointer actually moves; there is nothing standing to go stale.
 * - Below the new threshold, `answersBelow` false (a polygon open): the named refusal (`PickBelowResolution`) -- UNLESS `standing` is
 *   already that same refusal, in which case `undefined` (no redundant re-emit, test case (d)). A
 *   standing LABELLED state is replaced by the refusal here: crossing the threshold is exactly the
 *   ruling's "below-threshold -> the readout becomes the refusal", and the refusal names no id.
 * - Not below the new threshold (or `answersBelow` true), `standing` a resolved feature id (test case (b)): the **labelled
 *   state** carrying that id. A previously-shown id still cannot be confirmed to sit under the
 *   pointer without a fresh GPU pick, and mid-gesture this piece still declines to run one -- so it
 *   is shown as what it is, unconfirmed at this camera, until the settle's re-pick result replaces
 *   or clears it. No id is ever ASSERTED across a camera change: an id is only ever emitted bare
 *   from a FRESH GPU-ordinal to stable-id resolution (ADR-010 rules 2 and 5), which at settle is
 *   exactly what happens.
 * - Not below the new threshold, `standing` already the labelled state: `undefined` -- **only a
 *   re-pick result removes it** (the ruling's second named test); a burst's later camera changes
 *   leave it exactly as it stands, with no re-emit.
 * - Not below the new threshold, `standing` the refusal itself (test case (c)): `null` -- a
 *   previously-shown refusal is no longer known true, and it names no id to keep standing.
 */
export function reevaluateStandingHoverOnCameraChange(
  standing: HoverReadout,
  averageFeatureExtentWorldUnits: number,
  pixelsPerWorldUnit: number,
  answersBelow = false
): HoverReadout | undefined {
  if (standing === null) return undefined;
  const below = isBelowPickResolution(averageFeatureExtentWorldUnits, pixelsPerWorldUnit);
  // A point or line open never refuses by the average (`answersBelowPickResolution`): below the rule a standing answer is labelled like any other.
  if (below && !answersBelow) {
    if (isPickBelowResolution(standing)) return undefined;
    return { kind: "below-pick-resolution" };
  }
  if (isPickConfirming(standing)) return undefined;
  if (isPickBelowResolution(standing)) return null;
  // P3b §2a(iv): a session-ended readout is never replaced by a confirming one -- the identities a
  // confirming readout would carry no longer refer to anything (ADR-010 rule 5). `undefined` is this
  // function's own "leave the standing readout alone", which is exactly right for a latched state.
  // The compiler, not a convention, is what required this branch: `PickSessionEnded` has no `id`.
  if (isPickSessionEnded(standing)) return undefined;
  return confirmingReadout(standing);
}

/**
 * **D5 -- what a pending re-pick stores about the pointer: screen x/y and nothing else.** No
 * unprojected renderer-local value is ever read or kept (ADR-010 rule 1; `PICKING.md`, and the scan
 * `noCoordinateLeak.test.ts` runs). `x`/`y` are deck's own screen pixel values as delivered to
 * `onHover`, in the same CSS-pixel basis `deck.pickMultipleObjects` takes back.
 *
 * **D4 -- the framebuffer identity captured WITH the pixel, and part of its meaning.** ADR-010 rule
 * 1 makes framebuffer identity and dimensions part of what a screen pixel means, so the three
 * values that fix that basis travel with the pixel: the canvas's CSS width and height (the basis
 * this canvas already uses everywhere) and the device pixel ratio in force when it was captured. A
 * stored pixel whose basis no longer holds is not the same pixel, and is not re-mapped into the new
 * one here (that is listed as undecided by the preregistration) -- it is refused, below.
 */
export interface HoverPointerCapture {
  x: number;
  y: number;
  clientWidth: number;
  clientHeight: number;
  devicePixelRatio: number;
}

/** The three values above, read at settle rather than at capture -- compared against the capture by
 * `isFramebufferIdentical`. */
export interface FramebufferIdentity {
  clientWidth: number;
  clientHeight: number;
  devicePixelRatio: number;
}

/**
 * D5: deck.gl's own pointerleave sentinel is a NEGATIVE screen x/y, and it is recorded like any
 * other capture (the pointer's last known state, "off canvas") rather than dropped -- so a burst
 * that settles after the pointer has left the canvas has something explicit to refuse against
 * instead of a stale on-canvas pixel.
 */
export function isPointerOnCanvas(capture: HoverPointerCapture): boolean {
  return capture.x >= 0 && capture.y >= 0;
}

/** D4: the captured pixel's basis, re-validated at settle. A resize or a device-pixel-ratio change
 * between capture and settle makes this `false`, and `mayRepickAtSettle` then refuses to pick at
 * all -- never a pick aimed at a framebuffer other than the one its pixel was captured against. */
export function isFramebufferIdentical(capture: HoverPointerCapture, now: FramebufferIdentity): boolean {
  return (
    capture.clientWidth === now.clientWidth &&
    capture.clientHeight === now.clientHeight &&
    capture.devicePixelRatio === now.devicePixelRatio
  );
}

/**
 * **D3/D6(a) -- whether a camera change arms the pending re-pick at all.** Pure, and the switch is a
 * PARAMETER rather than a module read, so both of `HOVER_REPICK_ON_PAN`'s values are exercised by
 * tests rather than one being dormant (`hoverRepickConstants.ts` carries the switch itself and the
 * standing of its default).
 *
 * - `readoutWasStanding`: was a readout actually shown to the operator at the burst's FIRST camera
 *   change. Only that first change can see one -- the mid-gesture decision above clears or refuses
 *   it immediately after -- so arming is sticky for the rest of the burst, and a burst that began
 *   with nothing shown arms nothing (there is no readout whose staleness a re-pick would answer).
 * - `zoomChanged`: read at the call site BEFORE the new zoom is written, i.e. "did this camera
 *   change move the zoom axis at all".
 * - `repickOnPan`: `true` = pan and zoom settle alike (the ruling's words); `false` = zoom-only,
 *   where a pure pan arms nothing and today's mid-gesture clear stands as the whole behaviour.
 */
export function shouldArmHoverRepick(readoutWasStanding: boolean, zoomChanged: boolean, repickOnPan: boolean): boolean {
  if (!repickOnPan && !zoomChanged) return false;
  return readoutWasStanding;
}

/**
 * **D6 -- the three conditions that must ALL hold before any pick runs at settle**, in one place so
 * the caller's "should I even pick" question and the decision's own guard cannot drift apart:
 * (a) the burst was armed, (b) the pointer is on canvas, (c) the captured pixel's framebuffer basis
 * still holds. When this is `false` the caller runs NO pick and emits nothing at all -- refusal to
 * act, the cheap and safe answer, leaving the standing readout whatever the mid-gesture decision
 * already made it.
 */
export function mayRepickAtSettle(armed: boolean, onCanvas: boolean, framebufferIdentical: boolean): boolean {
  return armed && onCanvas && framebufferIdentical;
}

/**
 * **The AT-SETTLE decision** (D6/D10) -- the pure counterpart of the mid-gesture decision above, for
 * the instant a burst of camera changes has stopped. Returns the readout to emit, or `undefined`
 * for "emit nothing".
 *
 * Order is load-bearing and declared: **on a polygon open after a camera change, the threshold decides first, and the refusal always wins
 * over any id** (ADR-028 Decision item 4; 24(c)) -- a fresh pick can perfectly well return a
 * feature at a camera where naming any single feature would be arbitrary, and that answer is
 * refused by name, not shown. `belowThreshold` is true only there: the settle (`createHoverRepickScheduler`) sets it only after a camera change and only for a polygon open, so a pointer's move or rest and a point or line open
 * never reach the refusal by the average. Otherwise the pick's own outcome speaks:
 *
 * - `pickOutcome` a `PickResult`: that id -- always a FRESH GPU-ordinal to stable-id resolution made
 *   at this camera by the caller (ADR-010 rule 2), never a retained string re-asserted across the
 *   change (rule 5). The same id as before is a legitimate result and means the pick confirmed it.
 * - `pickOutcome` one of the answers that name no one id (`several`, `maybe-several`, `too-many`, `pickedHere.ts`'s `hoverAnswer`), or the refusal of a polygon open below the rule on an object of a resident batch: that answer.
 * - `pickOutcome` `null`: clear. Nothing resolved under that pixel -- including over a tile that is
 *   not resident (D8: the re-pick only ever resolves against the batches actually resident; nothing
 *   is guessed, and a later ingest does not re-arm it).
 *
 * Each of those outcomes is a re-pick RESULT, and each of them removes the labelled state
 * (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M1) -- the id bare, a different id bare, or the
 * refusal/clear. `standing` is what the operator currently sees, and it is read for exactly one
 * thing: the no-re-pick branch below (M4).
 *
 * **M4, the disarm case:** when the three conditions do NOT hold, no pick runs and no result will
 * ever arrive -- so a standing labelled state is **cleared** rather than left marked forever (the
 * ruling: *"the marker never outlives a settle"*). A standing confirmed id or refusal still emits
 * nothing at all in that state, exactly as before this piece: refusal to act, unchanged.
 */
export function decideHoverReadoutAtSettle(
  armed: boolean,
  onCanvas: boolean,
  framebufferIdentical: boolean,
  belowThreshold: boolean,
  pickOutcome: HoverReadout,
  standing: HoverReadout
): HoverReadout | undefined {
  if (!mayRepickAtSettle(armed, onCanvas, framebufferIdentical)) return clearLabelledStateWithoutRepick(standing);
  if (belowThreshold) return { kind: "below-pick-resolution" };
  return pickOutcome;
}

/**
 * **M4 -- the one rule for every path on which no re-pick result can arrive** (the settle that
 * refuses to pick, above; a camera change under a held pointer button; the `pointerdown` edge that
 * cancels a pending settle -- `WorkingCanvas.tsx`'s two cancel sites). The ruling makes the marker's
 * removal the exclusive business of a re-pick result *and* forbids it outliving a settle; where no
 * result is coming, the only answer that satisfies both is to clear the readout.
 *
 * Returns `null` (clear) for a standing labelled state and `undefined` (emit nothing, leave the
 * readout exactly as it is) for everything else -- a confirmed id, the named refusal, or nothing
 * shown at all are all untouched by this piece.
 */
export function clearLabelledStateWithoutRepick(standing: HoverReadout): HoverReadout | undefined {
  return isPickConfirming(standing) ? null : undefined;
}

/**
 * What deck's own pick found on top at the pointer's new pixel, for `standingAfterMove`: `null` when it found nothing, else the feature it resolved to --
 * `pick: null` when something is on top whose ordinal names no feature (a layer with no resident batch, say).
 */
export type PickOnTop = { pick: PickResult | null } | null;

const sameFeature = (a: PickResult, b: PickResult): boolean => a.id === b.id && a.streamHandle === b.streamHandle && a.batchSeq === b.batchSeq;

/**
 * **What stands while the pointer moves** (Amendment 3 of `governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`, part A item 5).
 * `onHover` makes no pick of its own; it keeps or clears the answer that stands, from what deck's own pick found on top at the new pixel, and arms the settle that makes
 * the one look. An answer that stays stays **under the marker** and never bare, so that nothing the operator sees claims more than has been looked at:
 *
 * - a standing id stays, with the marker, when deck's own pick still finds that feature on top;
 * - a standing sentence without an id (several, maybe several, too many) stays, with the marker, when deck's own pick finds anything;
 * - otherwise the readout clears, and so does a standing refusal of a polygon open below the pixel rule;
 * - a session that ended is left as it is (ADR-010 rule 5), and nothing standing stays nothing.
 *
 * It never makes an answer: the readout it returns is the standing one, with or without the marker, or nothing.
 */
export function standingAfterMove(standing: HoverReadout, top: PickOnTop): HoverReadout {
  if (standing === null || isPickSessionEnded(standing)) return standing;
  if (isPickBelowResolution(standing)) return null;
  const inner: PickStanding = isPickConfirming(standing) ? standing.standing : standing;
  if (top === null) return null;
  if ("id" in inner) {
    if (top.pick === null || !sameFeature(inner, top.pick)) return null;
  }
  return isPickConfirming(standing) ? standing : confirmingReadout(standing);
}

/**
 * **D11 (preregistration §12 Amendment 2, recorded before this code) -- what a camera change does,
 * including while a pointer button is held down.** The architect gate's falsifier: deck.gl does not
 * deliver `onHover` while a mouse button is down (`@deck.gl/core/dist/lib/deck.js`: "Do not trigger
 * onHover callbacks if mouse button is down"), so through a whole drag pan neither the pointer
 * capture nor the cancel that a real hover performs ever runs, while the camera-change site arms and
 * schedules on every drag frame -- a settle would then pick at the PRE-DRAG pixel and confirm an id
 * for a feature that is not under the pointer. That is refused here rather than papered over: while
 * a button is down, arming is blocked AND any pending settle is cancelled; the first camera change
 * after the button is released arms as D1/D3 say.
 *
 * The three answers, and what the caller does with each:
 * - `"cancel"`: forget the burst entirely -- disarm and cancel the pending settle, schedule nothing.
 * - `"arm"`: a readout was standing and this axis counts (D3) -- arm, then (re)start the settle.
 * - `"schedule"`: nothing to arm, but the burst is still in motion -- (re)start the settle, which
 *   will find nothing armed and emit nothing. Keeping the timer honest here costs one `setTimeout`
 *   and keeps "settle" meaning the same thing at every site.
 */
export type HoverRepickCameraChangeAction = "cancel" | "arm" | "schedule";

export function hoverRepickActionForCameraChange(
  readoutWasStanding: boolean,
  zoomChanged: boolean,
  repickOnPan: boolean,
  pointerButtonDown: boolean
): HoverRepickCameraChangeAction {
  if (pointerButtonDown) return "cancel";
  return shouldArmHoverRepick(readoutWasStanding, zoomChanged, repickOnPan) ? "arm" : "schedule";
}

export type CanvasTool = "navigate" | "select";

/**
 * The canvas's cursor, `Deck`'s `getCursor` (declared, not deck's default grab hand; ADR-010 rule 6): one cursor per
 * tool, `"grabbing"` while dragging in both. Navigate is `crosshair` (entry 89 §4.3); Select is the CSS keyword
 * `default` (milestone 2 Amendment 1 A4). Never `"pointer"`: what a click does depends on the tool.
 */
export function cursorForPointerState(isDragging: boolean, tool: CanvasTool = "navigate"): "crosshair" | "default" | "grabbing" {
  if (isDragging) return "grabbing";
  return tool === "select" ? "default" : "crosshair";
}
