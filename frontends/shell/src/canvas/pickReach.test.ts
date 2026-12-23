// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { LINE_WIDTH_PX, POINT_RADIUS_PX } from "./buildLayers";
import type { GeometryKind } from "./decodeBatch";
import { drawnReachPx, mayLieAt, PICK_REACH_MARGIN_PX, placeAtPixel } from "./pickReach";
import type { DrawnWidths } from "./pickReach";
import { pickingRadiusFor } from "./pickResolution";

/** The widths `WorkingCanvas.tsx` hands the reach: what `buildLayers.ts` draws with and what `pickingRadiusFor` gives. */
const widthsFor = (kind: GeometryKind, outline: number): DrawnWidths => ({
  pointRadiusPx: POINT_RADIUS_PX,
  pointOutlineWidthPx: outline,
  lineWidthPx: LINE_WIDTH_PX,
  pickRadiusPx: pickingRadiusFor(kind),
});

/** How far from its coordinates something of the kind is drawn or can be picked, written out here from the layers' own constants and not from `drawnReachPx`. */
function farthestPickablePx(kind: GeometryKind, outline: number): number {
  if (kind === "point") return POINT_RADIUS_PX + outline;
  if (kind === "line") return LINE_WIDTH_PX / 2 + (pickingRadiusFor("line") ?? 0);
  return 0;
}

describe("pick reach (the widened box of a look's layer filter)", () => {
  // RECORDED MUTATION for "SF25: the widened box never leaves out a batch drawn at the pointer, for points with an outline, for lines and for polygons, at a coarse and a fine zoom": in `drawnReachPx` (pickReach.ts) take the reach as 0 (`return 0;`).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- with `return 0 * (drawn + pick + PICK_REACH_MARGIN_PX);` (a reach of 0, the tree compiling): "SF25": AssertionError: point, outline 0: the reach is the drawn extent, the pick radius and the margin: expected 0 to be greater than or equal to 6; and the test "a polygon is drawn from its coordinates and no further, a point with an outline further than one without, and every reach holds the margin": AssertionError: expected +0 to be 2 // Object.is equality. Reverted after observing.
  it("SF25: the widened box never leaves out a batch drawn at the pointer, for points with an outline, for lines and for polygons, at a coarse and a fine zoom", () => {
    const box = { xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_300, ymax: 1_200_120 };
    let compared = 0;
    for (const zoom of [-4, 3]) {
      const s = 2 ** zoom;
      for (const [kind, outline] of [["point", 0], ["point", 1], ["point", 6], ["line", 0], ["line", 5], ["polygonal", 0], ["polygonal", 4]] as const) {
        const r = farthestPickablePx(kind, outline);
        const reach = drawnReachPx(kind, widthsFor(kind, outline));
        expect(reach, `${kind}, outline ${outline}: the reach is the drawn extent, the pick radius and the margin`).toBeGreaterThanOrEqual(r + PICK_REACH_MARGIN_PX);
        // The farthest places something drawn of the batch can be found at: each side, and a corner at the same distance.
        const d = r / s;
        const diag = d / Math.SQRT2;
        const places: Array<[number, number]> = [
          [box.xmax + d, 1_200_050],
          [box.xmin - d, 1_200_050],
          [2_600_100, box.ymax + d],
          [2_600_100, box.ymin - d],
          [box.xmax + diag, box.ymax + diag],
          [box.xmin - diag, box.ymin - diag],
        ];
        for (const [x, y] of places) {
          compared += 1;
          expect(mayLieAt(box, reach, s, x, y), `${kind}, outline ${outline}, zoom ${zoom}, at ${x},${y}`).toBe(true);
        }
        // And a batch whose box lies well beyond the reach is left out, so that the box is not simply everything.
        const far = (reach + 50) / s;
        expect(mayLieAt(box, reach, s, box.xmax + far, 1_200_050), `${kind}, outline ${outline}, zoom ${zoom}: far right`).toBe(false);
        expect(mayLieAt(box, reach, s, 2_600_100, box.ymin - far), `${kind}, outline ${outline}, zoom ${zoom}: far below`).toBe(false);
      }
    }
    expect(compared, "places compared").toBe(2 * 7 * 6);
  });

  // RECORDED MUTATION for "a polygon is drawn from its coordinates and no further, a point with an outline further than one without, and every reach holds the margin": in `drawnReachPx` (pickReach.ts) give a polygon one pixel of drawn extent (`: 1;` in place of `: 0;` at the end of the `drawn` line).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- "a polygon is drawn from its coordinates and no further, a point with an outline further than one without, and every reach holds the margin": AssertionError: expected 3 to be 2 // Object.is equality. Reverted after observing.
  it("a polygon is drawn from its coordinates and no further, a point with an outline further than one without, and every reach holds the margin", () => {
    expect(drawnReachPx("polygonal", widthsFor("polygonal", 3))).toBe(PICK_REACH_MARGIN_PX);
    expect(drawnReachPx("point", widthsFor("point", 6))).toBeGreaterThan(drawnReachPx("point", widthsFor("point", 0)));
    expect(drawnReachPx("line", widthsFor("line", 0))).toBe(LINE_WIDTH_PX / 2 + (pickingRadiusFor("line") ?? 0) + PICK_REACH_MARGIN_PX);
  });

  // RECORDED MUTATION for "the place under a pixel follows the camera: the canvas centre is the target, a pixel further down is a smaller y, the origin is added": in `placeAtPixel` (pickReach.ts) add the pixel's offset to y in place of subtracting it.
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- "the place under a pixel follows the camera: the canvas centre is the target, a pixel further down is a smaller y, the origin is added": AssertionError: expected { x: 2600012, y: 1199981 } to deeply equal { x: 2600012, y: 1199979 }. Reverted after observing.
  it("the place under a pixel follows the camera: the canvas centre is the target, a pixel further down is a smaller y, the origin is added", () => {
    const camera = { targetX: 10, targetY: -20, originX: 2_600_000, originY: 1_200_000 };
    expect(placeAtPixel(camera, 4, 800, 600, 400, 300)).toEqual({ x: 2_600_010, y: 1_199_980 });
    expect(placeAtPixel(camera, 4, 800, 600, 408, 304)).toEqual({ x: 2_600_012, y: 1_199_979 });
  });
});
