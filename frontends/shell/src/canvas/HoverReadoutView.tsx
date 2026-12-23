// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import {
  isPickBelowResolution,
  isPickConfirming,
  isPickMaybeSeveral,
  isPickSessionEnded,
  isPickSeveral,
  isPickTooMany,
  type HoverReadout,
  type PickResult,
  type PickStanding,
  type SessionEndReason,
} from "./pick";

/**
 * **The marker's text -- FINAL wording** (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M3).
 * DECISIONS-PENDING entry 88 / 75 (3), RULED 2026-09-14 (question set B, B1): the human's own
 * example line is `id 6430 · confirming…`, and the ruling's last sentence holds the wording open --
 * *"Wording sighted live at the sitting; the state itself is ruled now."* **Sighted and accepted at the
 * 2026-09-15 sitting, Row 6 (a)** -- the human, verbatim: *"Row 6 is now perfect"*, the wording judged
 * in their own words (entry 91 (b) discharged; MANUAL-WALKTHROUGH.md, the 2026-09-14/15 sitting). The
 * example line is therefore the FINAL wording. Re-wording it remains a one-line change here, with no
 * behaviour, type or test structure depending on the characters themselves.
 *
 * It is the MARKER only -- the leading separator included, the id excluded. The id is rendered by
 * the same code that renders a confirmed one, and the two are never concatenated into one string
 * (M2): the marker is its own element, so it can be styled muted, read structurally by a test, and
 * can never be mistaken for part of the identity.
 */
export const HOVER_CONFIRMING_MARKER_TEXT = " · confirming…";

/** The id line exactly as this canvas has always rendered it -- `id <stable id>`, then the
 * authoritative f64 anchor when the pick carried one (`pick.ts`'s `PickResult.anchor`). Shared by
 * the confirmed and the labelled states so the id the operator sees under a marker is character-for
 * -character the id they saw before the camera moved (B1: *"the standing id stays visible"*). */
export function idLine(pick: PickResult): string {
  return `id ${pick.id.toString()}${pick.anchor ? ` @ (${pick.anchor[0].toFixed(3)}, ${pick.anchor[1].toFixed(3)})` : ""}`;
}

/** The refusals' texts. The Feature tab reads the below-resolution one as exported, and the session-ended ones through `sessionEndedText` (milestone 2, Amendment 2 item 7). The
 * source-changed text equals the text this component has always rendered: its JSX lines trimmed and joined by one space. Its wording is the human's at P6; the coverage-lost one is the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). */
const HOVER_SESSION_ENDED_TEXT =
  "The source file changed while it was open, so what was on the canvas was cleared and features here can no longer be identified — reopen the dataset to continue.";
const HOVER_SESSION_COVERAGE_LOST_TEXT =
  "The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.";
export const HOVER_BELOW_RESOLUTION_TEXT = "Features here are below pick resolution — zoom in to inspect them.";

/**
 * The three sentences that name no id (ADR-028 Amendment 5; the strings ADV-2026-12-22-27 item 5). The labelled marker stands after each as it stands after an id.
 *
 * Recorded beside N3: an object whose batch has just left the map still counts toward the 21 until the next draw, so for that instant the refusal can stand
 * where fewer than 21 objects of resident batches are drawn.
 */
const HOVER_SEVERAL_TEXT = "Several features are here.";
const HOVER_MAYBE_SEVERAL_TEXT = "There may be several features here.";
export const HOVER_TOO_MANY_TEXT = "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart.";

/** What a standing answer says: its id line, or the sentence of the state that names none. */
function standingText(standing: PickStanding): string {
  if (isPickSeveral(standing)) return HOVER_SEVERAL_TEXT;
  if (isPickMaybeSeveral(standing)) return HOVER_MAYBE_SEVERAL_TEXT;
  if (isPickTooMany(standing)) return HOVER_TOO_MANY_TEXT;
  return idLine(standing);
}

/** The session-ended refusal's text for the reason the session ended: the hover readout renders it, and so does the Feature tab's last-click line. */
export function sessionEndedText(reason: SessionEndReason): string {
  return reason === "coverage-lost" ? HOVER_SESSION_COVERAGE_LOST_TEXT : HOVER_SESSION_ENDED_TEXT;
}

/**
 * The hover readout, all six of its renders (nothing for null, the session-ended refusal, the below-resolution refusal, a standing answer with its marker, one sentence for several, maybe-several and too many, and the bare id), in one place -- extracted verbatim from `App.tsx`'s
 * own two inline branches (same slot, same classes, same text) so that the LABELLED state's render
 * is a single return that emits the id and its marker **together** and nothing can render one
 * without the other (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M2, invariants 1 and 3;
 * ADR-010 rule 5, `:68` -- staleness signalled, never silently served).
 *
 * The type does the structural half of the work: `PickConfirming` carries its id in `standing` and
 * has no `id` of its own, so the confirmed branch below cannot accept it and the compiler, not a
 * convention, is what keeps a stale id out of the bare-id line. This component does the rest: the
 * marker element is emitted in the same `return` as the id it labels.
 *
 * Viewport-residency cut P6a, decision 24(c) (carried over from `App.tsx`): `hover` is a
 * `HoverReadout`, not merely `PickResult | null` -- a below-pick-resolution refusal is its own
 * distinct branch, a typed hover-readout state (never null-silence), rendered in the SAME
 * `.hover-readout` slot an ordinary pick uses.
 */
export function HoverReadoutView({ readout }: { readout: HoverReadout }): JSX.Element | null {
  if (readout === null) return null;

  // **Placed FIRST, before every other branch** (P3b §2a(iv)) -- the same structural discipline
  // this file already states above for the labelled state, applied to the stronger fact. A standing
  // id must never be rendered after the session ended, and the way to make that true structurally
  // is that no later branch can be reached once this one matches. `latchedHoverReadout` (`pick.ts`)
  // already guarantees no other variant arrives while latched; this ordering means the guarantee is
  // not the only thing holding.
  //
  // The source-changed wording is the human's at P6 (§9: the two strings P3b adds join the P6
  // sight list); the coverage-lost wording is the human's own wording at their sitting (AC10;
  // approved with ADV-2026-12-06-14 item 4). `HoverReadoutView.test.tsx` asserts the structural
  // property -- that the refusal renders and no id does -- that each reason has its own sentence,
  // and the coverage-lost sentence verbatim.
  if (isPickSessionEnded(readout)) {
    return (
      <div className="hover-readout hover-readout-session-ended">{sessionEndedText(readout.reason)}</div>
    );
  }

  if (isPickBelowResolution(readout)) {
    return (
      <div className="hover-readout hover-readout-below-resolution">{HOVER_BELOW_RESOLUTION_TEXT}</div>
    );
  }

  if (isPickConfirming(readout)) {
    return (
      <div className="hover-readout hover-readout-confirming">
        {standingText(readout.standing)}
        <span className="hover-readout-confirming-marker">{HOVER_CONFIRMING_MARKER_TEXT}</span>
      </div>
    );
  }

  if (isPickSeveral(readout) || isPickMaybeSeveral(readout) || isPickTooMany(readout)) {
    return <div className="hover-readout hover-readout-several">{standingText(readout)}</div>;
  }

  return <div className="hover-readout">{idLine(readout)}</div>;
}
