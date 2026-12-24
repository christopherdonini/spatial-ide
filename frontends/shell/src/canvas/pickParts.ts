// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { ResidentBatch } from "./decodeBatch";
import { mayLieAt } from "./pickReach";

/**
 * The parts of a batch that lie at a place (Amendment 5 of `governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`, part B item 1). Pure: a look
 * of ours on points and lines draws only these, in one small layer (`buildLayers.ts`, `pickPartsLayer`), where it drew whole batches before.
 *
 * Like `mayLieAt`, which it asks, it is a **superset** of what a pick can find in the batch and never a measure of it: a part left out is a part nothing of which is drawn
 * at the place. The box of each part is worked out from the authoritative f64 coordinates, not from the GPU's copy, at the first look that needs the batch.
 */
const boxes = new WeakMap<ResidentBatch, Float64Array>();

/** `xmin, ymin, xmax, ymax` of each part, in the order of the batch's parts (the order `partToRow` counts them in). A point's box is its coordinate; a line's is that of all its vertices. */
function boxesOf(batch: ResidentBatch, kind: "point" | "line"): Float64Array {
  const held = boxes.get(batch);
  if (held !== undefined) return held;
  const out = new Float64Array(batch.partCount * 4);
  let ordinal = 0;
  for (const feature of batch.parts) {
    for (const part of feature) {
      const path = part[0] ?? [];
      let xmin = Infinity;
      let ymin = Infinity;
      let xmax = -Infinity;
      let ymax = -Infinity;
      const last = kind === "point" ? Math.min(1, path.length) : path.length;
      for (let v = 0; v < last; v += 1) {
        const [x, y] = path[v];
        if (x < xmin) xmin = x;
        if (x > xmax) xmax = x;
        if (y < ymin) ymin = y;
        if (y > ymax) ymax = y;
      }
      out.set([xmin, ymin, xmax, ymax], ordinal * 4);
      ordinal += 1;
    }
  }
  boxes.set(batch, out);
  return out;
}

/**
 * The ordinals, rising, of the batch's parts whose box, widened on every side by `reachPx` at `pixelsPerWorldUnit`, holds the place (`x`, `y`) of the batch's frame. A part is
 * counted as `partToRow` counts it: one per point, per LineString row, and per linestring of a MultiLineString row.
 */
export function partsAt(batch: ResidentBatch, kind: "point" | "line", reachPx: number, pixelsPerWorldUnit: number, x: number, y: number): number[] {
  const held = boxesOf(batch, kind);
  const found: number[] = [];
  for (let ordinal = 0; ordinal < batch.partCount; ordinal += 1) {
    const at = ordinal * 4;
    if (mayLieAt({ xmin: held[at], ymin: held[at + 1], xmax: held[at + 2], ymax: held[at + 3] }, reachPx, pixelsPerWorldUnit, x, y)) found.push(ordinal);
  }
  return found;
}
