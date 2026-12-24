// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { GeometryKind } from "./decodeBatch";
import type { AuthoritativeBbox } from "./viewportBbox";

/**
 * How far from its coordinates a feature is drawn, and so how far from them a pick can still find it (Amendment 3 of
 * `governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`, part A items 1 and 2). Pure: it is the one judgement the picking pass's
 * `layerFilter` (`WorkingCanvas.tsx`) makes for a batch, so that a look draws only the batches that lie at the pointer, on polygons and when the small layer cannot be used. On points and lines
 * `partsAt` (`pickParts.ts`) asks `mayLieAt` for each part with the same reach, so that a look draws only the parts that lie there (Amendment 5, part B).
 *
 * The widened box is a **superset** of what a pick can find in the batch, never a measure of it: a batch left out is a batch no object of which is drawn at the
 * place. Every term below errs wide, and the margin is declared, not fitted (ADR-010 rule 6).
 */
export const PICK_REACH_MARGIN_PX = 2;

/** The widths in pixels that the layers of `buildLayers.ts` draw with, which the reach must cover. */
export interface DrawnWidths {
  /** The radius of a point's disc (`POINT_RADIUS_PX`). */
  pointRadiusPx: number;
  /** The width of the outline of a point, `0` when the style has none (`outlineWidth`). The whole width is taken, not half of it. */
  pointOutlineWidthPx: number;
  /** The width of the pickable line (`LINE_WIDTH_PX`). Its casing is not pickable and is not counted. */
  lineWidthPx: number;
  /** The radius deck's pick looks within (`pickingRadiusFor`), `undefined` when the kind has none. */
  pickRadiusPx: number | undefined;
}

/**
 * The distance in screen pixels from a feature's coordinates within which a pick can find it: what is drawn of the kind beyond its coordinates, the pick radius
 * and a margin of {@link PICK_REACH_MARGIN_PX}. A polygon is drawn from its coordinates and no further.
 */
export function drawnReachPx(kind: GeometryKind, widths: DrawnWidths): number {
  const pick = widths.pickRadiusPx ?? 0;
  const drawn = kind === "point" ? widths.pointRadiusPx + widths.pointOutlineWidthPx : kind === "line" ? widths.lineWidthPx / 2 : 0;
  return drawn + pick + PICK_REACH_MARGIN_PX;
}

/** Whether `box`, widened on every side by `reachPx` at `pixelsPerWorldUnit`, holds the place (`x`, `y`) of the same frame as the box. */
export function mayLieAt(box: AuthoritativeBbox, reachPx: number, pixelsPerWorldUnit: number, x: number, y: number): boolean {
  const reach = reachPx / pixelsPerWorldUnit;
  return x >= box.xmin - reach && x <= box.xmax + reach && y >= box.ymin - reach && y <= box.ymax + reach;
}

/**
 * The authoritative place under a canvas pixel, from the canvas's own camera and size. `targetX`, `targetY` are local to the origin (`cameraRef`); the result is in
 * the dataset's frame. Y runs up, so a pixel further down is a smaller y. Worked out inside the canvas and never leaves it (ADR-010 rule 1).
 */
export function placeAtPixel(
  camera: { targetX: number; targetY: number; originX: number; originY: number },
  pixelsPerWorldUnit: number,
  widthPx: number,
  heightPx: number,
  px: number,
  py: number
): { x: number; y: number } {
  return {
    x: camera.originX + camera.targetX + (px - widthPx / 2) / pixelsPerWorldUnit,
    y: camera.originY + camera.targetY - (py - heightPx / 2) / pixelsPerWorldUnit,
  };
}
