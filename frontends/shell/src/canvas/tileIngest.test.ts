// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { readRow } from "../attributes/values";
import { decodeBatch } from "./decodeBatch";
import type { BatchAttributes, ResidentBatch } from "./decodeBatch";
import { FILTER_DIALECT_DUCKDB_EXPR_0 } from "../skp/types";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { partsOfFeatures, partsOfPolygons } from "../testUtils/partsOfPolygons";
import { extentOfBatch, unionBbox } from "./extent";
import { cellSizeForLevel, coverMembershipFor, deriveTileGridFrame, tileCoverForBbox, tileKeyToString } from "./tileGrid";
import type { AuthoritativeBbox } from "./viewportBbox";
import { INITIAL_TILE_KEY, UNPLACED_ROWS_TILE_KEY } from "./tileGridConstants";
import { TileResidentSet } from "./tileResidentSet";
import { ingestTileBatch, trimBatchToVertexBudget } from "./tileIngest";

function batch(streamHandle: string, batchSeq: number, ids: number[], verticesPerFeature = 1): ResidentBatch {
  const idArray = new BigUint64Array(ids.map(BigInt));
  const polygons = ids.map(() => [Array.from({ length: verticesPerFeature }, (_, i) => [i, 0] as [number, number])]);
  return {
    streamHandle,
    batchSeq,
    ids: idArray,
    ...partsOfPolygons(polygons),
    totalVertices: ids.length * verticesPerFeature,
    attributes: null, filter: null,
  };
}

const GRID = { frame: deriveTileGridFrame({ xmin: 0, ymin: 0, xmax: 100, ymax: 100 }, "metre"), level: "medium" as const };

function baseParams(overrides: Partial<Parameters<typeof ingestTileBatch>[0]> = {}) {
  return {
    tileSet: new TileResidentSet(),
    tileKey: "0:0",
    batch: batch("sh_a", 0, [1, 2, 3]),
    grid: GRID,
    viewportTileKeys: new Set<string>(),
    viewCentre: { x: 0, y: 0 },
    maxResidentVertices: 2_000_000,
    priorExtent: null,
    extentOfBatch,
    unionBbox,
    ...overrides,
  };
}

describe("trimBatchToVertexBudget", () => {
  it("keeps the largest whole-feature prefix that fits", () => {
    const b = batch("sh_a", 0, [1, 2, 3], 10); // 10 vertices/feature, 30 total
    const trimmed = trimBatchToVertexBudget(b, 25);
    expect(trimmed.ids.length).toBe(2); // only 2 features fit (20 <= 25, 30 > 25)
    expect(trimmed.totalVertices).toBe(20);
  });

  it("remainingVertices <= 0 yields an empty batch, never negative-length", () => {
    const b = batch("sh_a", 0, [1, 2], 5);
    const trimmed = trimBatchToVertexBudget(b, 0);
    expect(trimmed.ids.length).toBe(0);
    expect(trimmed.totalVertices).toBe(0);
  });

  it("a whole batch that already fits is returned unchanged in content", () => {
    const b = batch("sh_a", 0, [1, 2, 3], 2);
    const trimmed = trimBatchToVertexBudget(b, 1000);
    expect(trimmed.ids.length).toBe(3);
    expect(trimmed.totalVertices).toBe(6);
  });
});

describe("ingestTileBatch: item C dedupe across tiles", () => {
  it("a feature already resident via another tile is dropped, counted, never double-admitted", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: batch("sh_a", 0, [100, 101]) }));
    const second = ingestTileBatch(
      baseParams({ tileSet, tileKey: "0:1", batch: batch("sh_b", 0, [100, 102]) })
    );
    expect(second.duplicatesDropped).toBe(1);
    expect(second.rowsAdmitted).toBe(1);
    expect(tileSet.totalResidentFeatures).toBe(3);
  });
});

describe("ingestTileBatch: item D eviction at the budget boundary", () => {
  it("evicts the farthest non-viewport tile to make room, admits the incoming batch whole", () => {
    const tileSet = new TileResidentSet();
    // Tile far from the view centre -- fills most of a small budget.
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "10:10",
        batch: batch("sh_far", 0, [1, 2, 3, 4, 5], 100), // 500 vertices
        maxResidentVertices: 900,
        viewCentre: { x: 0, y: 0 },
      })
    );
    expect(tileSet.totalResidentVertices).toBe(500);

    // A new tile, close to the view centre, arrives with a batch that would overflow the budget
    // (500 + 500 = 1000 > 900) unless the far tile is evicted.
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_near", 0, [6, 7, 8, 9, 10], 100), // 500 vertices
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]),
        viewCentre: { x: 0, y: 0 },
      })
    );

    expect(result.evictedTileKeys).toEqual(["10:10"]);
    expect(result.overBudget).toBe(false);
    expect(result.rowsAdmitted).toBe(5);
    expect(tileSet.isTileResident("10:10")).toBe(false);
    expect(tileSet.totalResidentVertices).toBe(500);
  });

  it("never evicts a tile intersecting the current viewport, even to make room", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_view", 0, [1, 2, 3, 4, 5], 100), // 500 vertices, IS the viewport
        maxResidentVertices: 900,
      })
    );

    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "5:5",
        batch: batch("sh_new", 0, [6, 7, 8, 9, 10], 100), // another 500 vertices -- 500+500=1000 > 900
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]), // the ONLY resident tile is protected
      })
    );

    // Nothing evictable -- "0:0" is the current viewport and the only resident tile.
    expect(result.evictedTileKeys).toEqual([]);
    expect(result.overBudget).toBe(true);
    expect(tileSet.isTileResident("0:0")).toBe(true);
  });

  // Close-out fix piece F1, pre-committed unit test 3 (entry 44): mirrors the test above (`:131`'s
  // own `viewportTileKeys: new Set(["0:0"])`), but the protected tile is durably PARTIAL, not
  // merely resident -- protection here is geometric only (never conditioned on completeness), so a
  // partial-but-in-viewport tile is exactly as unevictable as a complete one.
  it("F1/entry-44 pin: an over-budget admission whose only distance-ordered candidate is an in-viewport PARTIAL tile evicts nothing and stays over budget", () => {
    const tileSet = new TileResidentSet();
    // "0:0" is durably partial (a prior trimmed delivery) AND is the current viewport -- the only
    // resident tile.
    tileSet.addBatch("0:0", batch("sh_partial", 0, [1, 2, 3, 4, 5], 100), true); // 500 vertices, partial

    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "5:5",
        batch: batch("sh_new", 0, [6, 7, 8, 9, 10], 100), // another 500 vertices -- 500+500=1000 > 900
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]), // the ONLY resident tile is protected, despite being partial
      })
    );

    expect(result.evictedTileKeys).toEqual([]);
    expect(result.overBudget).toBe(true);
    expect(tileSet.isTileResident("0:0")).toBe(true);
    expect(tileSet.isTilePartial("0:0")).toBe(true); // still partial -- protection never depends on completeness
  });

  it("when full eviction of everything evictable still cannot make room, truncates the incoming batch at the boundary", () => {
    const tileSet = new TileResidentSet();
    // "0:0" (the viewport, never evicted, 500 vertices) + "1:1" (evictable, 200 vertices) = 700 resident.
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_view", 0, [1, 2, 3, 4, 5], 100),
        maxResidentVertices: 900,
      })
    );
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "1:1",
        batch: batch("sh_far", 0, [6, 7], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(tileSet.totalResidentVertices).toBe(700);

    // Incoming: 500 vertices (5 features @ 100). projected = 700 + 500 = 1200 > 900. Evicting the
    // ONLY evictable tile ("1:1", 200) still leaves 1000 > 900 -- eviction alone cannot make room,
    // so the remaining 400 (900 - 500 resident-after-eviction) trims the incoming batch to 4 features.
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "5:5",
        batch: batch("sh_over", 0, [11, 12, 13, 14, 15], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]),
      })
    );

    expect(result.evictedTileKeys).toEqual(["1:1"]);
    expect(result.overBudget).toBe(true);
    expect(result.rowsAdmitted).toBe(4); // 400 remaining budget / 100 per feature
    expect(tileSet.totalResidentVertices).toBe(900); // ceiling never exceeded
    expect(tileSet.isTileResident("1:1")).toBe(false);
  });

  // P5f complex-gate must-fix 3: the reserved `INITIAL_TILE_KEY` (never a real `"row:col"` key) used
  // to reach `parseTileKey` during eviction ordering -- `"initial-untiled-look".split(":")` has no
  // colon, so `Number(...)` produced `NaN`, and a `NaN` distance made `Array.prototype.sort`'s own
  // comparator return `false` for every comparison involving it: not a total order, so which tile
  // sorted where (including "does the reserved tile evict first") became a per-engine artifact, not a
  // distance decision. Reproduced here: if the exclusion regressed, `parseTileKey`'s own new
  // fail-loudly throw would fire (a real `"row:col"` key never contains `INITIAL_TILE_KEY`'s letters),
  // so this test doubles as that regression's own tripwire -- it passing at all proves the reserved
  // key was never handed to `distanceToViewCentre`.
  it("the reserved INITIAL_TILE_KEY is excluded from distance-ordered eviction and evicted LAST -- never a NaN/comparator-artifact order", () => {
    const tileSet = new TileResidentSet();
    // Setup ingests use a generous budget (10,000) so neither one triggers eviction on its own --
    // only the FINAL, triggering ingest below uses the tight 250 ceiling this test is actually about.
    // The reserved tile -- "its content is what everything deduped against" (M3's own declared
    // policy): 2 features @ 100 vertices = 200.
    ingestTileBatch(
      baseParams({ tileSet, tileKey: INITIAL_TILE_KEY, batch: batch("sh_initial", 0, [1, 2], 100), maxResidentVertices: 10_000 })
    );
    // A real, evictable tile: 1 feature @ 100 = 100.
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "5:5",
        batch: batch("sh_far", 0, [3], 100),
        maxResidentVertices: 10_000,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(tileSet.totalResidentVertices).toBe(300); // 200 (reserved) + 100 ("5:5")

    // Incoming: 1 feature @ 100 = 100. projected = 300 + 100 = 400 > 250 -- evicting "5:5" (100)
    // alone still leaves 300 > 250, so the reserved tile must ALSO be evicted to fit (100 <= 250).
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_view", 0, [4], 100),
        maxResidentVertices: 250,
        viewportTileKeys: new Set(["0:0"]),
      })
    );

    // Deterministic, declared order: the real tile evicts BEFORE the reserved one, never the reverse.
    expect(result.evictedTileKeys).toEqual(["5:5", INITIAL_TILE_KEY]);
    expect(result.overBudget).toBe(false);
    expect(result.rowsAdmitted).toBe(1); // the incoming batch admitted whole -- eviction made room
    expect(tileSet.isTileResident(INITIAL_TILE_KEY)).toBe(false);
  });

  it("with no grid context yet, degrades to truncate-at-budget rather than exceeding the ceiling", () => {
    const tileSet = new TileResidentSet();
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_a", 0, [1, 2, 3, 4, 5], 100),
        maxResidentVertices: 300,
        grid: null,
      })
    );
    expect(result.overBudget).toBe(true);
    expect(tileSet.totalResidentVertices).toBeLessThanOrEqual(300);
  });

  // Viewport-residency cut P4, item B: "the refusal event is never fired by candidate ingest" --
  // `ingestTileBatch` is the deepest layer of that chain (`WorkingCanvas.tsx`'s `pushTileBatch` calls
  // this directly, with no try/catch of its own, unlike baseline's `pushBatch`). This asserts the
  // "never throws" half of that claim directly, at the MOST extreme over-budget condition this
  // function can reach (zero budget, nothing evictable) -- it returns `overBudget: true` with an
  // empty admitted batch, never a `ResidentVertexCeilingExceeded`-style exception.
  it("never throws, even at zero remaining budget with nothing evictable -- returns overBudget: true, not a baseline-style refusal", () => {
    const tileSet = new TileResidentSet();
    let result: ReturnType<typeof ingestTileBatch> | undefined;
    expect(() => {
      result = ingestTileBatch(
        baseParams({
          tileSet,
          tileKey: "0:0",
          batch: batch("sh_a", 0, [1, 2, 3], 100),
          maxResidentVertices: 0,
          viewportTileKeys: new Set(["0:0"]), // the only tile is the viewport itself -- unevictable
        })
      );
    }).not.toThrow();
    expect(result?.overBudget).toBe(true);
    expect(result?.rowsAdmitted).toBe(0);
  });
});

// Viewport-residency cut P6a, Defect A (architect gate, blocking): a batch trimmed to the budget
// boundary must mark its own tile durably partial -- not merely "resident" (even empty), which is
// what a caller like `isFillComplete` (`candidateArmSession.ts`) would otherwise wrongly read as
// "done."
describe("ingestTileBatch: Defect A durable partiality", () => {
  it("a batch trimmed at the budget boundary marks its own tile partial, not merely resident", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_view", 0, [1, 2, 3, 4, 5], 100),
        maxResidentVertices: 900,
      })
    );
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "5:5",
        batch: batch("sh_over", 0, [11, 12, 13, 14, 15], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(result.overBudget).toBe(true);
    expect(result.rowsAdmitted).toBeGreaterThan(0); // some rows DID land -- not an empty refusal
    expect(tileSet.isTileResident("5:5")).toBe(true);
    expect(tileSet.isTilePartial("5:5")).toBe(true);
    expect(tileSet.isTileComplete("5:5")).toBe(false);
  });

  it("a whole (untrimmed) admitted batch leaves its tile complete, even when eviction ran to make room", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(
      baseParams({ tileSet, tileKey: "10:10", batch: batch("sh_far", 0, [1, 2, 3, 4, 5], 100), maxResidentVertices: 900 })
    );
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_near", 0, [6, 7, 8, 9, 10], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(tileSet.isTilePartial("0:0")).toBe(false);
    expect(tileSet.isTileComplete("0:0")).toBe(true);
  });

  // B1's own fix, exercised through the real `ingestTileBatch` call pattern (not `evictTile` alone):
  // a protected (viewport) tile that suppressed a duplicate id owned by the tile being evicted must
  // survive, and `evictedTileKeys` must report the TRUE list, never the eviction plan's own candidate
  // list.
  it("B1: evictedTileKeys is the TRUE list -- a protected suppressor survives eviction of the id's owner, marked partial", () => {
    const tileSet = new TileResidentSet();
    // The bootstrap/owner tile: ids 1, 2 -- far from the view centre, evictable.
    ingestTileBatch(
      baseParams({ tileSet, tileKey: "10:10", batch: batch("sh_owner", 0, [1, 2], 100), maxResidentVertices: 10_000 })
    );
    // The viewport tile: attempts ids 1, 2 (both suppressed as duplicates -- "10:10" already owns
    // them) plus its own genuinely new id 3.
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_viewport", 0, [1, 2, 3], 100),
        maxResidentVertices: 10_000,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(tileSet.totalResidentVertices).toBe(300); // owner's {1,2} (200) + viewport's own {3} (100)

    // A tight budget forces eviction of "10:10" (the only evictable tile) to admit a new incoming
    // batch -- the cascade this would trigger (owner evicted -> its suppressor "0:0" implicated) must
    // divert around "0:0" (protected) rather than blank it.
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "7:7",
        batch: batch("sh_new", 0, [4], 100),
        maxResidentVertices: 350,
        viewportTileKeys: new Set(["0:0"]),
      })
    );

    expect(result.evictedTileKeys).toEqual(["10:10"]); // "0:0" is never in the TRUE evicted list
    expect(tileSet.isTileResident("0:0")).toBe(true); // survives
    expect(tileSet.isTilePartial("0:0")).toBe(true); // marked for re-fetch (ids 1, 2 are now missing)
  });
});

/**
 * SH-7 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4), the trim half: `trimBatchToVertexBudget`
 * keeps a feature whole, with every one of its parts, and `partToRow` stays a consistent prefix.
 * Features A (two parts of four vertices), B (one part) and C (three parts) have 8, 4 and 12
 * vertices: a budget of 13 keeps A and B and cuts C entire.
 *
 * RECORDED MUTATION: slice the parts by feature count in `trimBatchToVertexBudget` (keep `count`
 * entries of `partToRow` and report `partCount: count`). This test then fails by name.
 *
 * Observed over `ac538440` on the uncommitted tree of the shell commit: `keeps features whole with
 * all their parts, and partToRow, partCount and totalVertices agree` FAILED by name with the
 * mutation applied, then reverted.
 */
describe("trimBatchToVertexBudget: whole features, every part, partToRow a prefix (SH-7)", () => {
  const ring = (): Array<[number, number]> => [[0, 0], [1, 0], [1, 1], [0, 0]];
  function multiPart(): ResidentBatch {
    return {
      streamHandle: "sh_m",
      batchSeq: 0,
      ids: new BigUint64Array([11n, 22n, 33n]),
      ...partsOfFeatures([
        [[ring()], [ring()]], // A: two parts
        [[ring()]], // B: one part
        [[ring()], [ring()], [ring()]], // C: three parts
      ]),
      totalVertices: 24,
      attributes: null, filter: null,
    };
  }

  it("keeps features whole with all their parts, and partToRow, partCount and totalVertices agree", () => {
    const trimmed = trimBatchToVertexBudget(multiPart(), 13);
    expect(Array.from(trimmed.ids)).toEqual([11n, 22n]);
    expect(trimmed.parts).toHaveLength(2);
    expect(trimmed.parts[0]).toHaveLength(2); // A keeps both parts
    expect(Array.from(trimmed.partToRow)).toEqual([0, 0, 1]);
    expect(trimmed.partCount).toBe(3);
    expect(trimmed.totalVertices).toBe(12);
  });

  it("a budget that fits no whole feature yields an empty batch with no parts", () => {
    const empty = trimBatchToVertexBudget(multiPart(), 7);
    expect(empty.ids).toHaveLength(0);
    expect(empty.partCount).toBe(0);
    expect(empty.partToRow).toHaveLength(0);
  });
});

describe("ingestTileBatch: unionedExtent mirrors fitAnchorRef's own accumulation", () => {
  it("unions across calls and never shrinks", () => {
    const tileSet = new TileResidentSet();
    const rings = (x: number, y: number): ResidentBatch => ({
      streamHandle: "sh",
      batchSeq: 0,
      ids: new BigUint64Array([BigInt(1)]),
      ...partsOfPolygons([[[[x, y]]]]),
      totalVertices: 1,
      attributes: null, filter: null,
    });
    const r1 = ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: rings(0, 0) }));
    expect(r1.unionedExtent).toEqual({ xmin: 0, ymin: 0, xmax: 0, ymax: 0 });
    const r2 = ingestTileBatch(
      baseParams({ tileSet, tileKey: "0:1", batch: rings(10, 10), priorExtent: r1.unionedExtent })
    );
    expect(r2.unionedExtent).toEqual({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 });
  });
});

// T-D (entry 48 (a) third attempt, design item 1): `batchExtent`'s own contract -- "the extent of
// THIS batch's rows as actually admitted (post-trim; `null` when nothing was admitted)", computed
// from `result.accepted` (post-trim AND post-dedupe) via the SAME injected `extentOfBatch`, never a
// second decode. `unionedExtent`/`fitAnchor` stay unchanged throughout -- still computed from the
// pre-trim `batch` parameter, exactly as before this piece.
describe("ingestTileBatch: T-D, batchExtent's own admitted-rows-only contract", () => {
  /** A batch whose features sit at DISTINCT positions (unlike this file's own `batch()` helper,
   * whose every feature shares one ring shape) -- needed so a partially-admitted (trimmed) prefix's
   * own bbox is a strict, observable subset of the whole batch's bbox. */
  function positionedBatch(
    streamHandle: string,
    batchSeq: number,
    features: Array<{ id: number; x: number; y: number; vertices: number }>
  ): ResidentBatch {
    return {
      streamHandle,
      batchSeq,
      ids: new BigUint64Array(features.map((f) => BigInt(f.id))),
      ...partsOfPolygons(features.map((f) => [Array.from({ length: f.vertices }, () => [f.x, f.y] as [number, number])])),
      totalVertices: features.reduce((sum, f) => sum + f.vertices, 0),
      attributes: null, filter: null,
    };
  }

  it("equals the admitted rows' own extent when nothing is trimmed or deduped", () => {
    const tileSet = new TileResidentSet();
    const b = positionedBatch("sh_t", 0, [
      { id: 1, x: 0, y: 0, vertices: 1 },
      { id: 2, x: 10, y: 10, vertices: 1 },
    ]);
    const result = ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: b }));
    expect(result.rowsAdmitted).toBe(2);
    expect(result.batchExtent).toEqual({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 });
  });

  it("is null when every row is a cross-tile duplicate -- nothing admitted, even though the pre-trim batch carried real geometry", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: batch("sh_a", 0, [100, 101]) }));
    const second = ingestTileBatch(baseParams({ tileSet, tileKey: "0:1", batch: batch("sh_b", 0, [100, 101]) }));
    expect(second.rowsAdmitted).toBe(0);
    expect(second.duplicatesDropped).toBe(2);
    expect(second.batchExtent).toBeNull();
    // fitAnchor unchanged: `unionedExtent` is computed from the pre-trim `batch` regardless of what
    // `addBatch` actually admitted, so it is NOT null here even though `batchExtent` is.
    expect(second.unionedExtent).not.toBeNull();
  });

  it("is null when trimmed to zero admitted rows at the budget boundary", () => {
    const tileSet = new TileResidentSet();
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_a", 0, [1, 2, 3], 100),
        maxResidentVertices: 0,
        viewportTileKeys: new Set(["0:0"]),
      })
    );
    expect(result.rowsAdmitted).toBe(0);
    expect(result.overBudget).toBe(true);
    expect(result.batchExtent).toBeNull();
  });

  it("fitAnchor (unionedExtent) is unchanged by this fix -- it still reflects the FULL pre-trim batch, while batchExtent reflects only the admitted prefix", () => {
    const tileSet = new TileResidentSet();
    const b = positionedBatch("sh_t", 0, [
      { id: 1, x: 0, y: 0, vertices: 100 },
      { id: 2, x: 50, y: 50, vertices: 100 },
    ]);
    // Only the first feature (100 vertices) fits; the second is cut by `trimBatchToVertexBudget`.
    const result = ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: b, maxResidentVertices: 100 }));
    expect(result.overBudget).toBe(true);
    expect(result.rowsAdmitted).toBe(1);
    expect(result.batchExtent).toEqual({ xmin: 0, ymin: 0, xmax: 0, ymax: 0 });
    expect(result.unionedExtent).toEqual({ xmin: 0, ymin: 0, xmax: 50, ymax: 50 });
  });
});

// ---------------------------------------------------------------------------------------
// Entry 66 (b) (`frontends/shell/ENTRY-66B-PREREGISTRATION.md`, pre-committed tests 1 and 2): the
// eviction path with a MEMBERSHIP predicate as `viewportTileKeys` instead of the materialised,
// `MAX_COVERING_TILES`-bounded covering array. Test 1: a resident tile the viewport genuinely covers
// but the enumerated window leaves out is not evicted. Test 2: the same fixture still evicts a tile
// the viewport does not cover -- the piece must not protect everything.
// ---------------------------------------------------------------------------------------

describe("ingestTileBatch: geometric protection past the enumeration bound (entry 66 (b))", () => {
  /** A viewport bbox whose cover is 300 x 300 = 90,000 cells -- past `MAX_COVERING_TILES` (65,536),
   * so `tileCoverForBbox` keeps the centred `COVER_WINDOW_CELLS_PER_AXIS` window and omits the
   * corner cells. Anchored at the frame origin, so cell (0, 0) is one of the omitted ones. */
  function overBoundViewport(): AuthoritativeBbox {
    const cellSize = cellSizeForLevel(GRID.frame, GRID.level);
    return {
      xmin: GRID.frame.originX,
      ymin: GRID.frame.originY,
      xmax: GRID.frame.originX + 300 * cellSize,
      ymax: GRID.frame.originY + 300 * cellSize,
    };
  }

  /** The three-tile fixture both tests below share: `"0:0"` (covered by the viewport, OUTSIDE the
   * enumerated window), `"150:150"` (inside the window) and `"1000:1000"` (not covered at all), each
   * 100 vertices resident, plus the membership and view centre of that same viewport. */
  function fixture() {
    const bbox = overBoundViewport();
    const cover = tileCoverForBbox(GRID.frame, GRID.level, bbox);
    // The fixture is only meaningful in the window regime -- assert it, never assume it.
    expect(cover.kind).toBe("truncated");
    const windowKeys = new Set(cover.keys.map(tileKeyToString));
    expect(windowKeys.has("0:0")).toBe(false);
    expect(windowKeys.has("150:150")).toBe(true);
    const membership = coverMembershipFor(GRID.frame, GRID.level, bbox);
    expect(membership.has("0:0")).toBe(true); // covered, though the window omits it
    expect(membership.has("1000:1000")).toBe(false); // genuinely outside the viewport

    const tileSet = new TileResidentSet();
    // Distinct ids per tile: item C's own cross-tile dedupe would otherwise admit the first tile's
    // rows and refuse the other two, leaving them resident but empty.
    ["0:0", "150:150", "1000:1000"].forEach((key, i) => {
      ingestTileBatch(
        baseParams({ tileSet, tileKey: key, batch: batch(`sh_${key}`, 0, [i + 1], 100), viewportTileKeys: membership })
      );
    });
    expect(tileSet.totalResidentVertices).toBe(300);
    const viewCentre = { x: (bbox.xmin + bbox.xmax) / 2, y: (bbox.ymin + bbox.ymax) / 2 };
    return { tileSet, membership, viewCentre };
  }

  it("test 1: a resident tile the viewport covers but the WINDOW omits is not evicted, and stays resident", () => {
    const { tileSet, membership, viewCentre } = fixture();
    // A batch that forces eviction: 300 resident + 100 incoming, against a 350-vertex budget.
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "150:151",
        batch: batch("sh_incoming", 0, [900], 100),
        viewportTileKeys: membership,
        viewCentre,
        maxResidentVertices: 350,
      })
    );
    expect(result.evictedTileKeys).not.toContain("0:0");
    expect(tileSet.isTileResident("0:0")).toBe(true);
  });

  it("test 2: the same fixture DOES evict a resident tile the viewport genuinely does not cover", () => {
    const { tileSet, membership, viewCentre } = fixture();
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "150:151",
        batch: batch("sh_incoming", 0, [900], 100),
        viewportTileKeys: membership,
        viewCentre,
        maxResidentVertices: 350,
      })
    );
    expect(result.evictedTileKeys).toContain("1000:1000");
    expect(tileSet.isTileResident("1000:1000")).toBe(false);
  });
});

describe("trimBatchToVertexBudget: the attributes (milestone 4 Amendment 3 item 2)", () => {
  // RECORDED MUTATION for "PA-U8": in the trim's returned literal write `attributes: null`. Expected failure: `trimmed.attributes` is not the source's block.
  it("trimBatchToVertexBudget carries the attributes unchanged, so each kept row reads its own values", () => {
    const { ipc, encoding } = attributeBatchIpc([11n, 22n, 33n], [{ name: "tag", kind: "utf8", values: ["a", "b", "c"] }]);
    const source = decodeBatch("sh_t", 0, ipc, "geometry", encoding, ["tag"], null);
    const trimmed = trimBatchToVertexBudget(source, 8); // each feature is one 4-vertex ring: two whole features
    expect(Array.from(trimmed.ids)).toEqual([11n, 22n]);
    expect(trimmed.attributes).toBe(source.attributes); // the same object: no copy
    expect(readRow(trimmed, 0)).toEqual([{ name: "tag", value: { kind: "text", text: "a" } }]);
    expect(readRow(trimmed, 1)).toEqual([{ name: "tag", value: { kind: "text", text: "b" } }]);
    expect((trimmed.attributes as BatchAttributes).bytes).toBe((source.attributes as BatchAttributes).bytes); // the rows trimmed away stay held until release
    expect(trimBatchToVertexBudget({ ...source, attributes: "not-held" }, 8).attributes).toBe("not-held");
  });
});

describe("trimBatchToVertexBudget: the filter (milestone 4 PR C, section 2.4 (c))", () => {
  // RECORDED MUTATION for "PC-U8": in the trim's returned literal write `filter: null`. Expected failure: `trimmed.filter` is null where the source's filter object was expected.
  it("PC-U8: trimBatchToVertexBudget carries the filter as the same object", () => {
    const filter = { predicate: "zone = 'residential'", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
    const { ipc, encoding } = attributeBatchIpc([11n, 22n, 33n], [{ name: "tag", kind: "utf8", values: ["a", "b", "c"] }]);
    const trimmed = trimBatchToVertexBudget(decodeBatch("sh_t", 0, ipc, "geometry", encoding, ["tag"], filter), 8);
    expect(Array.from(trimmed.ids)).toEqual([11n, 22n]);
    expect(trimmed.filter).toBe(filter);
  });
});

describe("C-3: the budget check on a batch of rows the map already holds", () => {
  // RECORDED EXPECTED FAILURE (the C-3 form's F1 to F3): `ingestTileBatch` counts `batch.totalVertices` for every row of the batch as decoded, duplicates included, so rows the map already holds push the projected total past the cap; the plan then lets a tile go, the trim cuts rows that `addBatch` would only drop as duplicates, and the tile is marked partial.
  // OBSERVED AT 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1, run without the mark: FAILED, AssertionError: no tile is let go while the distinct data fits: expected [ '9:9' ] to deeply equal []
  // The fix piece removes the mark.
  // The mark was removed by the C-3 fix piece (its form, section 4.2); the lines above and the next two (the seam piece's RECORDED MUTATION and its OBSERVED AT 5c01a53a) stay as history.
  // RECORDED MUTATION: in `ingestTileBatch`, `const projected = tileSet.totalResidentVertices + batch.totalVertices;` becomes `const projected = tileSet.totalResidentVertices;`.
  // OBSERVED AT 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1: the marked test FAILED, Error: Expect test to fail. Reverted after observing.
  // RECORDED MUTATION (M1, the C-3 fix's form, section 4.4): in `ingestTileBatch`, the owner test is dropped where the count decides, so every row counts as not held in `incomingNew` and in the verdict after eviction.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M1): AssertionError: the batch is not over budget while the distinct data fits: expected true to be false // Object.is equality Reverted after observing.
  it("C-3: a batch of rows the map already holds, while the distinct data fits, lets no tile go, trims no row, marks no tile partial and is not over budget", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: INITIAL_TILE_KEY, batch: batch("sh_first", 0, [1, 2, 3, 4, 5], 100), maxResidentVertices: 900 }));
    ingestTileBatch(baseParams({ tileSet, tileKey: "9:9", batch: batch("sh_far", 0, [5], 100), maxResidentVertices: 900 }));
    expect(tileSet.totalResidentVertices, "the first look holds every row: 500 distinct vertices").toBe(500);
    expect(tileSet.isTileResident("9:9"), "the out-of-view tile is resident").toBe(true);
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_cover", 0, [1, 2, 3, 4, 5], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0", INITIAL_TILE_KEY]),
      })
    );
    expect(result.rowsAdmitted, "every row of the batch is one the map already holds").toBe(0);
    expect(result.evictedTileKeys, "no tile is let go while the distinct data fits").toEqual([]);
    expect(result.duplicatesDropped, "no row of the batch is trimmed before the dedupe").toBe(5);
    expect(tileSet.isTilePartial("0:0"), "the covering tile is not marked partial").toBe(false);
    expect(result.overBudget, "the batch is not over budget while the distinct data fits").toBe(false);
    expect(tileSet.isTileResident("9:9"), "the out-of-view tile stays resident").toBe(true);
    expect(tileSet.totalResidentVertices, "the distinct data is unchanged").toBe(500);
  });
});

describe("C-3's fix: the check counts what a batch would add", () => {
  const ids = (count: number, from = 1): number[] => Array.from({ length: count }, (_, i) => from + i);
  const atOrUnderCap = (tileSet: TileResidentSet, cap: number): void => {
    expect(tileSet.totalResidentVertices, "the resident total is at or under the cap").toBeLessThanOrEqual(cap);
  };

  // RECORDED MUTATION (M2, the C-3 fix's form, section 4.4): in `ingestTileBatch`, the call of `trimBatchToVertexBudget` loses its third argument, the held-row test.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M2): AssertionError: ids 6 to 9 fit the 400 vertices left and are admitted: expected +0 to be 4 // Object.is equality Reverted after observing.
  it("C-3 fix, 2b: a batch of held and new rows keeps every held row in the prefix and cuts only the new rows that do not fit", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: INITIAL_TILE_KEY, batch: batch("sh_first", 0, ids(5), 100), maxResidentVertices: 900 }));
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_cover", 0, ids(11), 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0", INITIAL_TILE_KEY]),
      })
    );
    expect(result.rowsAdmitted, "ids 6 to 9 fit the 400 vertices left and are admitted").toBe(4);
    expect(result.duplicatesDropped, "ids 1 to 5 are held and dropped, not cut").toBe(5);
    expect(result.overBudget, "ids 10 and 11 are new and did not fit").toBe(true);
    expect(tileSet.isTilePartial("0:0"), "the tile whose new rows were cut is partial").toBe(true);
    expect(tileSet.totalResidentVertices, "the budget is filled").toBe(900);
    atOrUnderCap(tileSet, 900);
  });

  // RECORDED MUTATION (M1, the C-3 fix's form, section 4.4): in `ingestTileBatch`, the owner test is dropped where the count decides, so every row counts as not held in `incomingNew` and in the verdict after eviction.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M1): AssertionError: no tile is let go: the rows are held, so nothing is added: expected [ '9:9' ] to deeply equal [] Reverted after observing.
  it("C-3 fix, 2c: a batch of held rows that fits lets no tile go, so no protected suppressor is marked partial", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: INITIAL_TILE_KEY, batch: batch("sh_first", 0, ids(3), 100), maxResidentVertices: 10_000 }));
    ingestTileBatch(baseParams({ tileSet, tileKey: "9:9", batch: batch("sh_far", 0, [20], 400), maxResidentVertices: 10_000 }));
    ingestTileBatch(baseParams({ tileSet, tileKey: "0:1", batch: batch("sh_cover1", 0, [20], 400), maxResidentVertices: 10_000 }));
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_cover0", 0, ids(3), 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0", "0:1", INITIAL_TILE_KEY]),
      })
    );
    expect(result.evictedTileKeys, "no tile is let go: the rows are held, so nothing is added").toEqual([]);
    expect(tileSet.isTilePartial("0:1"), "the protected suppressor is not marked partial").toBe(false);
    expect(result.overBudget, "the batch is not over budget").toBe(false);
    expect(tileSet.isTileResident("9:9"), "the out-of-view owner stays resident").toBe(true);
    expect(tileSet.totalResidentVertices, "the distinct data is unchanged").toBe(700);
    atOrUnderCap(tileSet, 900);
  });

  // RECORDED MUTATION (M1 and M3, the C-3 fix's form, section 4.4): M1 drops the owner test where the count decides, in `incomingNew` and in the verdict after eviction; M3 hands the plan `tileSet.tileVertexCount(k)` and the unfiltered `residentTileKeys()`.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M1): AssertionError: the one new row fits once 5:5 is gone: expected true to be false // Object.is equality Reverted after observing.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M3): AssertionError: only the tile that frees something is let go; 9:9 owns the batch's held rows and frees nothing net: expected [ '9:9' ] to deeply equal [ '5:5' ] Reverted after observing.
  it("C-3 fix, note 2: a tile is counted at what its eviction frees net of the batch's rows it owns", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: "9:9", batch: batch("sh_nine", 0, ids(3), 100), maxResidentVertices: 10_000 }));
    ingestTileBatch(baseParams({ tileSet, tileKey: "5:5", batch: batch("sh_five", 0, [30], 100), maxResidentVertices: 10_000 }));
    ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: batch("sh_zero", 0, ids(5, 40), 100), maxResidentVertices: 10_000 }));
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:1",
        batch: batch("sh_one", 0, [1, 2, 3, 50], 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0", "0:1"]),
      })
    );
    expect(result.evictedTileKeys, "only the tile that frees something is let go; 9:9 owns the batch's held rows and frees nothing net").toEqual(["5:5"]);
    expect(result.overBudget, "the one new row fits once 5:5 is gone").toBe(false);
    expect(result.rowsAdmitted, "id 50 is the one row admitted").toBe(1);
    expect(tileSet.isTileResident("9:9"), "9:9 stays resident").toBe(true);
    expect(tileSet.totalResidentVertices, "the budget is filled exactly").toBe(900);
    atOrUnderCap(tileSet, 900);
  });

  // RECORDED MUTATION (M1, the C-3 fix's form, section 4.4): in `ingestTileBatch`, the owner test is dropped where the count decides, so every row counts as not held in `incomingNew` and in the verdict after eviction.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M1): AssertionError: ids 1 to 4 are held by this tile and cost nothing; ids 5 and 6 fit: expected true to be false // Object.is equality Reverted after observing.
  it("C-3 fix, the refetch: a partial tile's refetch, delivering the rows it already holds, is not trimmed again", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: "1:1", batch: batch("sh_one", 0, ids(5, 20), 100), maxResidentVertices: 900 }));
    ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: "0:0",
        batch: batch("sh_first_try", 0, ids(6), 100),
        maxResidentVertices: 900,
        viewportTileKeys: new Set(["0:0", "1:1"]),
      })
    );
    tileSet.evictTile("1:1");
    expect(tileSet.isTilePartial("0:0"), "setup: the first delivery was trimmed, so the tile is partial").toBe(true);
    expect(tileSet.totalResidentVertices, "setup: room is made, 400 vertices held").toBe(400);

    const refetch = ingestTileBatch(
      baseParams({ tileSet, tileKey: "0:0", batch: batch("sh_refetch", 0, ids(6), 100), maxResidentVertices: 900, viewportTileKeys: new Set(["0:0"]) })
    );
    expect(refetch.overBudget, "ids 1 to 4 are held by this tile and cost nothing; ids 5 and 6 fit").toBe(false);
    expect(refetch.evictedTileKeys).toEqual([]);
    expect(refetch.duplicatesDropped, "the four rows the tile already owns").toBe(4);
    expect(refetch.rowsAdmitted, "the two rows the first delivery cut").toBe(2);
    expect(tileSet.totalResidentVertices).toBe(600);
    expect(tileSet.isTilePartial("0:0"), "the ingest never clears the mark; that is the session's").toBe(true);
    atOrUnderCap(tileSet, 900);
  });
});

describe("ingestTileBatch: where the cut rows lie (row 34, choice 1)", () => {
  /** One row per entry: 4 vertices, its own box, id as given. */
  const placed = (streamHandle: string, rows: Array<{ id: number; box: AuthoritativeBbox }>): ResidentBatch => ({
    streamHandle,
    batchSeq: 0,
    ids: new BigUint64Array(rows.map((r) => BigInt(r.id))),
    ...partsOfPolygons(rows.map(({ box: b }) => [[[b.xmin, b.ymin], [b.xmax, b.ymin], [b.xmax, b.ymax], [b.xmin, b.ymax]] as Array<[number, number]>])),
    totalVertices: rows.length * 4,
    attributes: null,
    filter: null,
  });
  const box = (xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox => ({ xmin, ymin, xmax, ymax });
  const IN_VIEW = box(0, 0, 1, 1);
  const ELSEWHERE = box(10, 0, 11, 1);
  const VIEW = box(-0.3, -0.1, 1.3, 1.1);
  const CAP = 7; // one row of 4 vertices fits; a second does not

  // RECORDED MUTATION (M3, row 34 choice 1's form, section 4.5): the ingest judges the whole batch's extent, not the cut rows' own.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M3): the one cut row lies outside the view: expected false to be true // Object.is equality Reverted after observing.
  it("row 34, U1: a trim whose cut rows all lie outside the view says so", () => {
    const result = ingestTileBatch(
      baseParams({
        tileKey: INITIAL_TILE_KEY,
        batch: placed("sh_first", [{ id: 1, box: IN_VIEW }, { id: 2, box: ELSEWHERE }]),
        maxResidentVertices: CAP,
        viewBox: () => VIEW,
      })
    );
    expect(result.rowsAdmitted, "setup: row 1 is kept and row 2 is cut").toBe(1);
    expect(result.overBudget, "the trim is over budget").toBe(true);
    expect(result.cutOnlyOutsideView, "the one cut row lies outside the view").toBe(true);
  });

  // RECORDED MUTATION (M2, row 34 choice 1's form, section 4.5): the ingest answers `cutOnlyOutsideView` true whenever a trim cut a row.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M2): the last cut row lies in the view: expected true to be false // Object.is equality Reverted after observing.
  it("row 34, U2: a trim that cuts one row in the view does not say so", () => {
    const result = ingestTileBatch(
      baseParams({
        tileKey: INITIAL_TILE_KEY,
        batch: placed("sh_first", [{ id: 1, box: box(-0.2, 0, 0, 1) }, { id: 2, box: ELSEWHERE }, { id: 3, box: box(0.4, 0.4, 0.6, 0.6) }]),
        maxResidentVertices: CAP,
        viewBox: () => VIEW,
      })
    );
    expect(result.rowsAdmitted, "setup: row 1 is kept; rows 2 and 3 are cut").toBe(1);
    expect(result.overBudget, "the trim is over budget").toBe(true);
    expect(result.cutOnlyOutsideView, "the last cut row lies in the view").toBe(false);
  });

  // RECORDED MUTATION (M5, row 34 choice 1's form, section 4.5): an unknown view (a `viewBox` that answers null) counts as outside.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M5): a view that answers null: expected true to be false // Object.is equality Reverted after observing.
  it("row 34, U3: with no view known, a trim does not say its cut rows are outside", () => {
    const cutOnly = (viewBox?: () => AuthoritativeBbox | null) =>
      ingestTileBatch(
        baseParams({
          tileKey: INITIAL_TILE_KEY,
          batch: placed("sh_first", [{ id: 1, box: IN_VIEW }, { id: 2, box: ELSEWHERE }]),
          maxResidentVertices: CAP,
          ...(viewBox === undefined ? {} : { viewBox }),
        })
      );
    const unknown = cutOnly(() => null);
    expect(unknown.rowsAdmitted, "setup: row 2 is cut when the view answers null").toBe(1);
    expect(unknown.cutOnlyOutsideView, "a view that answers null").toBe(false);
    const left = cutOnly();
    expect(left.rowsAdmitted, "setup: row 2 is cut when the call has no viewBox").toBe(1);
    expect(left.cutOnlyOutsideView, "a call with no viewBox").toBe(false);
  });

  // RECORDED MUTATION (M4, row 34 choice 1's form, section 4.5): a cut row the map already holds counts as missing from the view.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M4): the new cut row lies outside the view; the held one is on the map: expected false to be true // Object.is equality Reverted after observing.
  it("row 34, U4: a cut row the map already holds does not count as missing from the view", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: placed("sh_held", [{ id: 1, box: IN_VIEW }]), maxResidentVertices: CAP }));
    expect(tileSet.ownerOf(1n), "setup: row 1, in the view, is held by tile 0:0").toBe("0:0");
    const result = ingestTileBatch(
      baseParams({
        tileSet,
        tileKey: INITIAL_TILE_KEY,
        batch: placed("sh_first", [{ id: 2, box: ELSEWHERE }, { id: 1, box: IN_VIEW }]),
        maxResidentVertices: CAP,
        viewBox: () => VIEW,
      })
    );
    expect(result.rowsAdmitted, "setup: row 2 does not fit and row 1, held, follows it into the cut").toBe(0);
    expect(result.overBudget, "the trim is over budget").toBe(true);
    expect(result.cutOnlyOutsideView, "the new cut row lies outside the view; the held one is on the map").toBe(true);
  });
});

describe("the share of one key (tileVertexLimit)", () => {
  /** Ten vertices a row, row i from x = i * 100. */
  const spread = (ids: number[]): ResidentBatch => ({
    ...batch("sh_u", 0, ids, 10),
    ...partsOfPolygons(ids.map((_, row) => [Array.from({ length: 10 }, (__, i) => [row * 100 + i, 0] as [number, number])])),
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation X-I1, a cut at the tile limit not said: AssertionError: expected [ 2, undefined, false, 20 ] to deeply equal [ 2, true, false, 20 ]
  it("a tile limit cuts a batch at a whole row, says so and raises no budget flag", () => {
    const tileSet = new TileResidentSet();
    const limited = (ids: number[], extra: Partial<Parameters<typeof ingestTileBatch>[0]> = {}) =>
      ingestTileBatch(baseParams({ tileSet, tileKey: UNPLACED_ROWS_TILE_KEY, batch: spread(ids), tileVertexLimit: 25, ...extra }));
    const cut = limited([1, 2, 3]);
    expect([cut.rowsAdmitted, cut.overTileLimit, cut.overBudget, tileSet.tileVertexCount(UNPLACED_ROWS_TILE_KEY)]).toEqual([2, true, false, 20]);
    expect(cut.unionedExtent!.xmax, "the anchor is the batch as decoded, the cut row included").toBe(209);
    const later = limited([4]);
    expect([later.rowsAdmitted, later.overTileLimit, later.overBudget], "no room left under the limit").toEqual([0, true, false]);
    const both = limited([5, 6, 7], { tileSet: new TileResidentSet(), maxResidentVertices: 15 });
    expect([both.rowsAdmitted, both.overTileLimit, both.overBudget], "past the limit, and what is left past the budget").toEqual([1, true, true]);
    const free = ingestTileBatch(baseParams({ tileSet: new TileResidentSet(), batch: spread([1, 2, 3]) }));
    expect([free.rowsAdmitted, "overTileLimit" in free]).toEqual([3, false]);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation X-I2, a row already held counted against the tile limit: AssertionError: expected [ +0, 1, true, 10 ] to deeply equal [ 1, 3, undefined, 20 ]
  it("a row already held costs nothing against the tile limit", () => {
    const tileSet = new TileResidentSet();
    ingestTileBatch(baseParams({ tileSet, batch: spread([1, 2]) }));
    ingestTileBatch(baseParams({ tileSet, tileKey: UNPLACED_ROWS_TILE_KEY, batch: spread([3]), tileVertexLimit: 25 }));
    const out = ingestTileBatch(baseParams({ tileSet, tileKey: UNPLACED_ROWS_TILE_KEY, batch: spread([1, 2, 3, 4]), tileVertexLimit: 25 }));
    expect([out.rowsAdmitted, out.duplicatesDropped, out.overTileLimit, tileSet.tileVertexCount(UNPLACED_ROWS_TILE_KEY)]).toEqual([1, 3, undefined, 20]);
  });
});

describe("ingestTileBatch: an entry of the first look that a cut emptied", () => {
  // RECORDED MUTATION (M2, the cut-row form, section 4): in `ingestTileBatch` (tileIngest.ts) the plan is handed `tileSet.residentTileKeys()` without the filter of entries that free no vertex.
  // OBSERVED AT bb2872674f2fd73db56b83ba960a10f3f23a5047 with the repair of the next commit in the tree (mutation M2; "C-3 fix, note 2" and "row 34, U4" fail with it): AssertionError: the look's entry is not let go: expected [ '5:5', 'initial-untiled-look' ] to not include 'initial-untiled-look' Reverted after observing.
  it("an entry of the first look that a cut emptied is not offered for eviction", () => {
    const tileSet = new TileResidentSet();
    const viewportTileKeys = new Set(["0:0"]);
    const take = (tileKey: string, id: number, vertices: number) =>
      ingestTileBatch(baseParams({ tileSet, tileKey, batch: batch(`sh_${id}`, 0, [id], vertices), viewportTileKeys, maxResidentVertices: 300 }));
    take(INITIAL_TILE_KEY, 1, 400);
    expect(tileSet.isTileResident(INITIAL_TILE_KEY), "setup: the look's entry is there").toBe(true);
    expect(tileSet.isTilePartial(INITIAL_TILE_KEY), "setup: it is partial").toBe(true);
    expect(tileSet.tileVertexCount(INITIAL_TILE_KEY), "setup: it holds no vertex").toBe(0);
    take("5:5", 2, 100);
    expect(tileSet.tileVertexCount("5:5"), "setup: another entry holds vertices").toBe(100);

    const result = take("0:0", 3, 400);

    expect(viewportTileKeys.has(INITIAL_TILE_KEY), "setup: the protected keys do not name the look's key").toBe(false);
    expect(result.evictedTileKeys, "setup: another entry was let go").toContain("5:5");
    expect(result.overBudget, "setup: the batch is still over budget, so the plan reached the reserved keys").toBe(true);
    expect(result.evictedTileKeys, "the look's entry is not let go").not.toContain(INITIAL_TILE_KEY);
    expect(tileSet.isTileResident(INITIAL_TILE_KEY), "the look's entry is still there").toBe(true);
    expect(tileSet.isTilePartial(INITIAL_TILE_KEY), "the look's entry is still partial").toBe(true);
  });
});
