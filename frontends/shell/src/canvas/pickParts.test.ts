// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { LINE_WIDTH_PX, POINT_RADIUS_PX } from "./buildLayers";
import { decodeBatch, ENCODING_LINESTRING, ENCODING_MULTILINESTRING, ENCODING_POINT } from "./decodeBatch";
import type { ResidentBatch } from "./decodeBatch";
import { partsAt } from "./pickParts";
import { drawnReachPx } from "./pickReach";
import type { DrawnWidths } from "./pickReach";
import { pickingRadiusFor } from "./pickResolution";
import { loadBatchFixture } from "../testUtils/batchFixtures";

// The parts at one place (`pickParts.ts`; Amendment 5 of the several-features form, part B item 1), against the decoded coordinates of the engine's own committed batches.
const decoded = (encoding: string, fixture: Parameters<typeof loadBatchFixture>[0]): ResidentBatch =>
  decodeBatch("sh_a", 0, loadBatchFixture(fixture), "geometry", encoding, null, null);
const widthsFor = (kind: "point" | "line", outline: number): DrawnWidths => ({ pointRadiusPx: POINT_RADIUS_PX, pointOutlineWidthPx: outline, lineWidthPx: LINE_WIDTH_PX, pickRadiusPx: pickingRadiusFor(kind) });
/** The path of every part, in the batch's datum order, from the authoritative coordinates. */
const pathsOf = (batch: ResidentBatch): Array<Array<[number, number]>> => batch.parts.flatMap((feature) => feature.map((rings) => rings[0] as Array<[number, number]>));
/** The distance in metres from (x, y) to a path, worked out segment by segment (a single vertex: to that vertex). */
function distanceTo(path: Array<[number, number]>, x: number, y: number): number {
  let best = Math.hypot(path[0][0] - x, path[0][1] - y);
  for (let i = 0; i + 1 < path.length; i += 1) {
    const [ax, ay] = path[i];
    const [bx, by] = path[i + 1];
    const len2 = (bx - ax) ** 2 + (by - ay) ** 2;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / len2));
    best = Math.min(best, Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y));
  }
  return best;
}

describe("the parts at one place (Amendment 5 of the several-features form, part B item 1)", () => {
  // RECORDED MUTATION for "SF31: the parts chosen hold every part a pick can find, for points with an outline and for lines at their drawn width": in `partsAt` (pickParts.ts) widen the boxes by 0 in place of `reachPx` (`mayLieAt(box, 0, ...)`); applied apart: take a line's box from its first vertex only.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- reach 0: "point, outline 0, zoom -4: part 0 lies within 4 px of the place: expected [] to include 0"; first-vertex box: "line, outline 0, zoom -4: part 3 lies within 5 px of the place: expected [ 0, 1, 2 ] to include 3". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF31: the parts chosen hold every part a pick can find, for points with an outline and for lines at their drawn width", () => {
    const points = decoded(ENCODING_POINT, "lv95-point-batch");
    const lines = decoded(ENCODING_LINESTRING, "lv95-linestring-batch");
    let compared = 0;
    for (const zoom of [-4, 3]) {
      const s = 2 ** zoom;
      for (const [kind, outline, batch] of [["point", 0, points], ["point", 6, points], ["line", 0, lines]] as const) {
        const reach = drawnReachPx(kind, widthsFor(kind, outline));
        // What a pick can find: the disc and the whole outline of a point, half the width and the pick radius of a line, written out from the layers' own constants.
        const findablePx = kind === "point" ? POINT_RADIUS_PX + outline : LINE_WIDTH_PX / 2 + (pickingRadiusFor("line") ?? 0);
        const paths = pathsOf(batch);
        for (const path of paths) {
          // Each vertex and the middle of each segment, and from each a place as far as a pick can reach in eight directions.
          const spots: Array<[number, number]> = [...path, ...path.slice(1).map((p, i): [number, number] => [(p[0] + path[i][0]) / 2, (p[1] + path[i][1]) / 2])];
          for (const [sx, sy] of spots) {
            for (let a = 0; a < 8; a += 1) {
              const x = sx + (Math.cos((a * Math.PI) / 4) * findablePx) / s;
              const y = sy + (Math.sin((a * Math.PI) / 4) * findablePx) / s;
              const chosen = partsAt(batch, kind, reach, s, x, y);
              paths.forEach((other, k) => {
                if (distanceTo(other, x, y) * s > findablePx) return;
                compared += 1;
                expect(chosen, `${kind}, outline ${outline}, zoom ${zoom}: part ${k} lies within ${findablePx} px of ${x},${y}`).toContain(k);
              });
            }
          }
        }
        expect(partsAt(batch, kind, reach, s, 2_700_000, 1_300_000), `${kind}, zoom ${zoom}: far from every part, none`).toEqual([]);
      }
    }
    expect(compared, "parts compared").toBeGreaterThan(500);
  });

  // RECORDED MUTATION for "SF32: a chosen part's ordinal is its place among all parts of its batch, also behind a row of several parts": in `partsAt` (pickParts.ts) count rows in place of parts (the ordinal of a line part is its row's index).
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- rows counted: "at the first vertex of part 0, fine zoom: expected [] to deeply equal [ 0 ]" (and the first run of the row case: "parts of three rows, rising: expected [ 3 ] to deeply equal [ 2, 3, 4 ]" for the reach-0 edit). Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF32: a chosen part's ordinal is its place among all parts of its batch, also behind a row of several parts", () => {
    const batch = decoded(ENCODING_MULTILINESTRING, "lv95-multilinestring-batch");
    expect(Array.from(batch.partToRow), "rows of 2, 1 and 3 parts").toEqual([0, 0, 1, 2, 2, 2]);
    const paths = pathsOf(batch);
    const reach = drawnReachPx("line", widthsFor("line", 0));
    paths.forEach((path, k) => {
      expect(partsAt(batch, "line", reach, 8, path[0][0], path[0][1]), `at the first vertex of part ${k}, fine zoom`).toEqual([k]);
    });
    // At 0.2 px a metre the reach is 35 m: from the first vertex of part 3 (row 2) the parts 2, 3 and 4 lie within it, and 0, 1 and 5 beyond it.
    expect(partsAt(batch, "line", reach, 0.2, paths[3][0][0], paths[3][0][1]), "parts of three rows, rising").toEqual([2, 3, 4]);
  });
});
