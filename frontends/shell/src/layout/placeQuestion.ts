// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Where the question that stands in the Layers panel is put (AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.1).

/** The extent of a box from top to bottom, in the window's pixels. */
export interface Span {
  top: number;
  bottom: number;
}

export interface QuestionPlace {
  /** The end of the panel the block lies at. */
  side: "top" | "bottom";
  /** The most the block's height may be. */
  maxHeight: number;
}

/** The form's one constant: what the block leaves free between itself and the box of the press. */
const CLEAR_PX = 8;

/**
 * The end of the panel on the side of the box of the press that has more room, and at most that room, never more than the panel's height, less `CLEAR_PX`.
 * With no press, or with as much room on each side, the bottom. In a window too low for the block's two buttons on either side, they cannot both be
 * shown inside it (Amendment 2, item 3), and a little above that few or no lines of its text show. Escape keeps while the focus is in the block, not after a press elsewhere; a higher window brings the buttons back.
 */
export function placeQuestion(panel: Span, pressed: Span | null): QuestionPlace {
  const whole = panel.bottom - panel.top;
  const above = pressed === null ? whole : Math.min(whole, pressed.top - panel.top);
  const below = pressed === null ? whole : Math.min(whole, panel.bottom - pressed.bottom);
  const side = above > below ? "top" : "bottom";
  return { side, maxHeight: Math.max(0, (side === "top" ? above : below) - CLEAR_PX) };
}
