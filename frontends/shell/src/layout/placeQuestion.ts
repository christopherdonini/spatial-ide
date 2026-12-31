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

/** The form's one constant: what the block leaves free between itself and the pressed control. */
const CLEAR_PX = 8;

/**
 * The end of the panel on the side of the pressed control that has more room, and at most that room less `CLEAR_PX`.
 * With no press, or with as much room on each side, the bottom. `kept` keeps a standing question's end while its height is read again.
 */
export function placeQuestion(panel: Span, pressed: Span | null, kept?: QuestionPlace["side"]): QuestionPlace {
  const whole = panel.bottom - panel.top;
  const above = pressed === null ? whole : pressed.top - panel.top;
  const below = pressed === null ? whole : panel.bottom - pressed.bottom;
  const side = kept ?? (above > below ? "top" : "bottom");
  return { side, maxHeight: Math.max(0, (side === "top" ? above : below) - CLEAR_PX) };
}
