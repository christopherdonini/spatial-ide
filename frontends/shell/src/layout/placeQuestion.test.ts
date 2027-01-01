// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 4, P1, and Amendment 2, P10: the side and the height of the question that stands in the Layers panel.

import { describe, expect, it } from "vitest";

import { placeQuestion } from "./placeQuestion";

// The panel begins at y 40 and is 680 or 712 px high (section 2.1); a pressed button here is 25 px high.
const LOW = { top: 40, bottom: 720 };
const HIGH = { top: 40, bottom: 752 };
const at = (top: number) => ({ top, bottom: top + 25 });

describe("placeQuestion", () => {
  // RECORDED MUTATION for "P1": in placeQuestion.ts do not read the pressed box (`above` and `below` become `whole`). Expected failure: the room is the whole panel.
  // OBSERVED AT fc214da0ecfb5ab67001c5627f2f432fd9a72885: FAILED -- "pressed at 90, panel to 720: expected { side: 'bottom', maxHeight: 672 } to deeply equal { side: 'bottom', maxHeight: 597 }". Reverted.
  it("P1: the side of the pressed control that has more room, at most that room less 8 px; no press or a press at the middle: the bottom", () => {
    const table = [
      [LOW, 90, "bottom"], [HIGH, 90, "bottom"], // Open, Open project
      [LOW, 396, "top"], [HIGH, 412, "top"], // Recover at 200 px: the first, also a lone entry
      [LOW, 576, "top"], [HIGH, 592, "top"], // the second
      [LOW, 684, "top"], [HIGH, 684, "top"], // the third, scrolled in
      [LOW, 333, "bottom"], [HIGH, 349, "bottom"], // Recover at 260 px: the first
    ] as const;
    for (const [panel, top, side] of table) {
      const room = side === "top" ? top - panel.top : panel.bottom - (top + 25);
      expect(placeQuestion(panel, at(top)), `pressed at ${top}, panel to ${panel.bottom}`).toEqual({ side, maxHeight: room - 8 });
    }
    expect(placeQuestion(LOW, null), "no press").toEqual({ side: "bottom", maxHeight: 672 });
    expect(placeQuestion(LOW, { top: 367.5, bottom: 392.5 }), "a press at the middle").toEqual({ side: "bottom", maxHeight: 319.5 });
  });

  // RECORDED MUTATION for "P10": in placeQuestion.ts do not hold a side's room to the panel's height. Expected failure: the room reaches below the panel.
  it("P10: never higher than the panel, also for a button below a panel that has become lower", () => {
    expect(placeQuestion({ top: 40, bottom: 432 }, at(576))).toEqual({ side: "top", maxHeight: 384 });
  });
});
