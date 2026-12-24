// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { readRow } from "../attributes/values";
import { decodeBatch } from "./decodeBatch";
import type { BatchAttributes, ResidentBatch } from "./decodeBatch";
import { FILTER_DIALECT_DUCKDB_EXPR_0 } from "../skp/types";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { partsOfFeatures, partsOfPolygons } from "../testUtils/partsOfPolygons";
import { cellSizeForLevel, coverMembershipFor, deriveTileGridFrame, tileCoverForBbox, tileKeyToString } from "./tileGrid";
import { INITIAL_TILE_KEY } from "./tileGridConstants";
import { planTileEviction, TileResidentSet } from "./tileResidentSet";

function batch(streamHandle: string, batchSeq: number, ids: number[], verticesPerFeature = 1): ResidentBatch {
  const idArray = new BigUint64Array(ids.map(BigInt));
  const polygons = ids.map(() => [Array.from({ length: verticesPerFeature }, () => [0, 0] as [number, number])]);
  return {
    streamHandle,
    batchSeq,
    ids: idArray,
    ...partsOfPolygons(polygons),
    totalVertices: ids.length * verticesPerFeature,
    attributes: null, filter: null,
  };
}

/**
 * SH-7 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4), the dedupe half: a cross-tile
 * duplicate is dropped whole, and the kept features carry every one of their parts with `partToRow`
 * re-indexed to their new rows. Tile "0:0" owns id 2; tile "0:1" then delivers ids 2 (a duplicate,
 * two parts), 5 (three parts) and 7 (one part): the accepted batch is ids 5 and 7, with partToRow
 * [0, 0, 0, 1].
 *
 * RECORDED MUTATION: keep the source row in `partToRow` in `TileResidentSet.addBatch`'s rebuild
 * (push `srcIdx` where it pushes `dstIdx`). This test then fails by name.
 *
 * Observed over `ac538440` on the uncommitted tree of the shell commit: `drops a duplicate whole and carries every part of the kept features`
 * FAILED by name with the mutation applied, then reverted.
 */
describe("TileResidentSet.addBatch: dedupe keeps features whole and re-indexes partToRow (SH-7)", () => {
  const ring = (): Array<[number, number]> => [[0, 0], [1, 0], [1, 1], [0, 0]];

  it("drops a duplicate whole and carries every part of the kept features", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [2]));
    const incoming: ResidentBatch = {
      streamHandle: "sh_b",
      batchSeq: 0,
      ids: new BigUint64Array([2n, 5n, 7n]),
      ...partsOfFeatures([
        [[ring()], [ring()]], // id 2: the duplicate, two parts
        [[ring()], [ring()], [ring()]], // id 5
        [[ring()]], // id 7
      ]),
      totalVertices: 24,
      attributes: null, filter: null,
    };
    const result = set.addBatch("0:1", incoming);
    expect(result.duplicatesDropped).toBe(1);
    const accepted = result.accepted!;
    expect(Array.from(accepted.ids)).toEqual([5n, 7n]);
    expect(accepted.parts.map((f) => f.length)).toEqual([3, 1]);
    expect(Array.from(accepted.partToRow)).toEqual([0, 0, 0, 1]);
    expect(accepted.partCount).toBe(4);
    expect(accepted.totalVertices).toBe(16);
  });
});

describe("TileResidentSet.addBatch: a duplicate drop and the attributes (milestone 4 Amendment 3 item 3)", () => {
  /** Ids 2 (two parts), 5 (three) and 7 (one), as the SH-7 test above has them, with a text column `tag`; tile "0:0" already owns id 2. */
  function drop(projection: string[] | null, over: Partial<ResidentBatch> = {}) {
    const columns = projection === null ? [] : [{ name: "tag", kind: "utf8" as const, values: ["two", "five", "seven"] }];
    const { ipc, encoding } = attributeBatchIpc([2n, 5n, 7n], columns, [2, 3, 1]);
    const decoded = decodeBatch("sh_b", 0, ipc, "geometry", encoding, projection, null);
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [2]));
    return { decoded, accepted: set.addBatch("0:1", { ...decoded, ...over }).accepted! };
  }
  const tag = (text: string) => [{ name: "tag", value: { kind: "text", text } }];

  // RECORDED MUTATION for "PA-U9": the rebuild carries the block with `rows: null` (`{ ...held, rows: null }`). Expected failure: row 0 of the accepted batch reads "two".
  it("a duplicate drop carries the attributes with a row map, so each kept row reads its own values", () => {
    const { decoded, accepted } = drop(["tag"]);
    expect(Array.from(accepted.ids)).toEqual([5n, 7n]);
    expect(readRow(accepted, 0)).toEqual(tag("five"));
    expect(readRow(accepted, 1)).toEqual(tag("seven"));
    const [from, to] = [decoded.attributes as BatchAttributes, accepted.attributes as BatchAttributes];
    expect(to.data).toBe(from.data); // the same bytes: no second copy
    expect(to.bytes).toBe(from.bytes);
    expect(Array.from(to.rows!)).toEqual([1, 2]);
    expect(Array.from(accepted.partToRow)).toEqual([0, 0, 0, 1]);
  });

  // RECORDED MUTATION for "PA-U10": the rebuild writes `null` for any block that is not an object (`held === null || rows === null ? null : ...`). Expected failure: the not-held case.
  it("a duplicate drop keeps a not-held batch not-held and a null batch null", () => {
    expect(drop(["tag"], { attributes: "not-held" }).accepted.attributes).toBe("not-held");
    expect(drop(null).accepted.attributes).toBeNull();
  });

  // RECORDED MUTATION for "PC-U9": the rebuild writes `filter: null`. Expected failure: the accepted batch's filter is null where the decoded batch's filter object was expected.
  it("PC-U9: a duplicate drop carries the filter as the same object", () => {
    const filter = { predicate: "zone = 'residential'", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
    const { accepted } = drop(["tag"], { filter });
    expect(Array.from(accepted.ids)).toEqual([5n, 7n]);
    expect(accepted.filter).toBe(filter);
  });

  it("refuses to deduplicate a batch that already holds a row map", () => {
    const { accepted } = drop(["tag"]);
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [5]));
    expect(() => set.addBatch("0:1", accepted)).toThrow(/row map/);
  });
});

describe("TileResidentSet: per-tile bookkeeping", () => {
  it("accumulates vertex/feature totals across tiles", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2, 3]));
    set.addBatch("0:1", batch("sh_b", 0, [4, 5]));
    expect(set.totalResidentVertices).toBe(5);
    expect(set.totalResidentFeatures).toBe(5);
    expect(set.getBatches()).toHaveLength(2);
  });

  it("isTileResident is true only for tiles that were ingested (even if trivially empty)", () => {
    const set = new TileResidentSet();
    expect(set.isTileResident("0:0")).toBe(false);
    set.markTileResidentEmpty("0:0");
    expect(set.isTileResident("0:0")).toBe(true);
  });

  it("addBatch marks its own tile resident", () => {
    const set = new TileResidentSet();
    set.addBatch("2:3", batch("sh_a", 0, [1]));
    expect(set.isTileResident("2:3")).toBe(true);
  });
});

// Viewport-residency cut P6a, Defect A (architect gate, blocking): durable partiality as a property
// of the resident set itself, per ADR-028's appended clarification 2.
describe("TileResidentSet: durable partiality (Defect A)", () => {
  it("a tile with no batch ever admitted is neither resident, partial, nor complete", () => {
    const set = new TileResidentSet();
    expect(set.isTileResident("0:0")).toBe(false);
    expect(set.isTilePartial("0:0")).toBe(false);
    expect(set.isTileComplete("0:0")).toBe(false);
  });

  it("an ordinary (non-trimmed) addBatch leaves the tile complete, not partial", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    expect(set.isTilePartial("0:0")).toBe(false);
    expect(set.isTileComplete("0:0")).toBe(true);
  });

  it("addBatch(..., partial: true) marks the tile durably partial -- resident but not complete", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]), true);
    expect(set.isTileResident("0:0")).toBe(true);
    expect(set.isTilePartial("0:0")).toBe(true);
    expect(set.isTileComplete("0:0")).toBe(false);
  });

  it("partial is sticky: a LATER non-partial addBatch to the same tile does not clear it", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1]), true); // trimmed once -- partial
    set.addBatch("0:0", batch("sh_b", 0, [2]), false); // a later, whole batch for the same tile
    expect(set.isTilePartial("0:0")).toBe(true); // still partial -- nothing here proves recovery
  });

  it("markTilePartial marks an already-tracked tile without adding a batch (the mid-delivery-cancel case)", () => {
    const set = new TileResidentSet();
    set.markTileResidentEmpty("0:0");
    expect(set.isTilePartial("0:0")).toBe(false);
    set.markTilePartial("0:0");
    expect(set.isTilePartial("0:0")).toBe(true);
    expect(set.isTileComplete("0:0")).toBe(false);
  });

  it("markTilePartial is a no-op for a tile that was never tracked -- no phantom entry is created", () => {
    const set = new TileResidentSet();
    set.markTilePartial("9:9");
    expect(set.isTileResident("9:9")).toBe(false);
    expect(set.isTilePartial("9:9")).toBe(false);
  });

  it("evicting a partial tile and re-ingesting it fresh clears partial -- eviction is the only reset", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1]), true);
    expect(set.isTilePartial("0:0")).toBe(true);
    set.evictTile("0:0");
    set.addBatch("0:0", batch("sh_b", 0, [1]), false);
    expect(set.isTilePartial("0:0")).toBe(false);
    expect(set.isTileComplete("0:0")).toBe(true);
  });

  // Viewport-residency cut P6d (the sticky-partial exit): a covering tile is eviction-protected, so
  // the ONLY reset above (evict + re-ingest) can never fire for it -- `markTileComplete` is the
  // caller-proven, in-place alternative `candidateArmSession.ts`'s own refetch-generation tracking
  // uses once it holds real proof (every batch of a refetch arrived untrimmed, terminal `Completed`).
  describe("markTileComplete (P6d): the in-place partial-clear a caller with proof can reach for", () => {
    it("clears partial in place -- no eviction, no re-ingest needed", () => {
      const set = new TileResidentSet();
      set.addBatch("0:0", batch("sh_a", 0, [1]), true); // trimmed once -- partial, sticky
      expect(set.isTilePartial("0:0")).toBe(true);
      expect(set.isTileComplete("0:0")).toBe(false);

      set.markTileComplete("0:0");

      expect(set.isTilePartial("0:0")).toBe(false);
      expect(set.isTileComplete("0:0")).toBe(true);
      expect(set.isTileResident("0:0")).toBe(true); // residency itself untouched -- only the flag moves
    });

    it("is a no-op for a tile that was never tracked -- no phantom entry is created", () => {
      const set = new TileResidentSet();
      set.markTileComplete("9:9");
      expect(set.isTileResident("9:9")).toBe(false);
      expect(set.isTilePartial("9:9")).toBe(false);
    });

    it("is a harmless no-op for a tile that was never partial", () => {
      const set = new TileResidentSet();
      set.addBatch("0:0", batch("sh_a", 0, [1]), false);
      set.markTileComplete("0:0");
      expect(set.isTileComplete("0:0")).toBe(true);
    });

    // The full lifecycle this piece's own blocker names: trim -> partial -> (headroom opens
    // elsewhere) -> refetch delivers everything, untrimmed -> the caller's own proof arrives ->
    // markTileComplete -> the tile reads complete again, in place, still the SAME entry throughout
    // (never evicted -- `evictTile` is never called anywhere in this test).
    it("the full sticky-partial-exit lifecycle: trim, partial, refetch (untrimmed), complete -- in place", () => {
      const set = new TileResidentSet();
      const tileKey = "0:0";

      // Trim: the first delivery only fit {1,2} of a wider bbox before the budget boundary cut it.
      set.addBatch(tileKey, batch("sh_a", 0, [1, 2]), true);
      expect(set.isTilePartial(tileKey)).toBe(true);
      expect(set.isTileComplete(tileKey)).toBe(false);

      // Headroom opens elsewhere (some other tile's own eviction, not modeled here -- this class
      // itself has no opinion on WHY a refetch was planned, only what arrives).
      // Refetch: a fresh stream for the SAME tile key delivers the rest, untrimmed this time.
      const refetch = set.addBatch(tileKey, batch("sh_b", 0, [3, 4]), false);
      expect(refetch.duplicatesDropped).toBe(0); // genuinely new rows this bbox never delivered before
      expect(set.isTilePartial(tileKey)).toBe(true); // still sticky -- addBatch alone never clears it

      // The caller's own proof (this stream's generation was entirely untrimmed, Completed terminal)
      // arrives, and it clears the flag in place.
      set.markTileComplete(tileKey);

      expect(set.isTilePartial(tileKey)).toBe(false);
      expect(set.isTileComplete(tileKey)).toBe(true);
      expect(set.totalResidentFeatures).toBe(4); // 1,2,3,4 -- nothing was ever evicted or lost
    });
  });
});

describe("TileResidentSet: cross-tile dedupe by stable feature id (item C)", () => {
  it("a feature id already resident via tile A is dropped when it arrives again via tile B, counted", () => {
    const set = new TileResidentSet();
    const resultA = set.addBatch("0:0", batch("sh_a", 0, [100, 101]));
    expect(resultA.duplicatesDropped).toBe(0);
    expect(resultA.accepted?.ids.length).toBe(2);

    // The misaligned-grid case: the SAME feature id (100) also intersects tile B's own bbox and
    // arrives there too.
    const resultB = set.addBatch("0:1", batch("sh_b", 0, [100, 102]));
    expect(resultB.duplicatesDropped).toBe(1);
    expect(resultB.accepted?.ids.length).toBe(1);
    expect(resultB.accepted?.ids[0]).toBe(102n);

    // Exactly one resident copy of id 100 -- not two.
    expect(set.totalResidentFeatures).toBe(3); // 100, 101, 102
  });

  it("a batch that is ENTIRELY duplicate rows is dropped in full -- accepted is null", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    const result = set.addBatch("0:1", batch("sh_b", 0, [1, 2]));
    expect(result.accepted).toBeNull();
    expect(result.duplicatesDropped).toBe(2);
    // The tile is still marked resident even though nothing new landed in it.
    expect(set.isTileResident("0:1")).toBe(true);
    expect(set.totalResidentFeatures).toBe(2);
  });

  it("a batch with no duplicates at all is accepted unchanged (identity fast path)", () => {
    const set = new TileResidentSet();
    const b = batch("sh_a", 0, [1, 2, 3]);
    const result = set.addBatch("0:0", b);
    expect(result.duplicatesDropped).toBe(0);
    expect(result.accepted).toBe(b);
  });

  // Viewport-residency cut P6d (nit): a tile re-delivering rows it already owns itself (the ordinary
  // shape of a refetch's own batch -- it necessarily re-sends everything in its bbox, including rows
  // this SAME tile already admitted in an earlier generation) is a self-duplicate, not a cross-tile
  // ownership conflict -- it must never register the tile as its own suppressor.
  it("a tile re-delivering its own already-owned id is a self-duplicate, counted, but never registers the tile as its own suppressor", () => {
    const set = new TileResidentSet();
    set.addBatch("A", batch("sh_a", 0, [1, 2])); // A owns 1, 2
    const redeliver = set.addBatch("A", batch("sh_a2", 0, [1, 3])); // 1 is A's own id again; 3 is new
    expect(redeliver.duplicatesDropped).toBe(1); // still counted, exactly as any duplicate is
    expect(Array.from(redeliver.accepted?.ids ?? [])).toEqual([3n]);

    // Observable proof of no self-suppression: evicting A (its own eviction, unprotected) must name
    // ONLY A -- a self-registered suppressor entry would be indistinguishable from a genuine second
    // suppressor tile that also needed evicting/marking partial in the same cascade.
    const evicted = set.evictTile("A");
    expect(evicted).toEqual(["A"]);
    expect(set.totalResidentFeatures).toBe(0);

    // Fully recoverable, exactly like any other evicted tile's own ids -- no residual bookkeeping
    // from the self-duplicate left id 1 in a half-owned state.
    const reAdd = set.addBatch("A", batch("sh_a3", 0, [1, 2, 3]));
    expect(reAdd.duplicatesDropped).toBe(0);
    expect(reAdd.accepted?.ids.length).toBe(3);
  });

  // The sibling of the test above, at the point the guard is actually meant to matter: a PROTECTED
  // tile that has self-duplicated one of its own ids must never be marked partial "against itself"
  // when some OTHER, unrelated tile's own eviction cascade later touches a DIFFERENT id it genuinely
  // suppressed -- the self-duplicate entry (if the guard were absent) would be indistinguishable
  // bookkeeping-wise from a real cross-tile suppression of the SAME id it owns.
  it("a protected tile's self-duplicate never interferes with a genuine, unrelated suppressor cascade", () => {
    const set = new TileResidentSet();
    const protectedTile = "viewport-tile";
    set.addBatch(protectedTile, batch("sh_p", 0, [1, 2])); // owns 1, 2
    set.addBatch(protectedTile, batch("sh_p2", 0, [1, 4])); // self-redelivers 1 (self-dup); 4 is new

    // A different, evictable tile genuinely tries to deliver id 2 too (loses -- protectedTile owns it).
    const other = set.addBatch("other", batch("sh_o", 0, [2, 5]));
    expect(other.duplicatesDropped).toBe(1);

    const protectedKeys = new Set([protectedTile]);
    const evicted = set.evictTile(protectedTile, protectedKeys);
    expect(evicted).toEqual([]); // never evicted -- protected
    expect(set.isTileResident(protectedTile)).toBe(true);
    expect(set.isTilePartial(protectedTile)).toBe(false); // its own eviction never even runs
    // Its surviving content (1, 2, 4) is untouched -- the self-duplicate cost it nothing.
    expect(set.totalResidentFeatures).toBe(4); // 1, 2, 4 (protectedTile) + 5 (other)
  });
});

describe("TileResidentSet: eviction apply (evictTile)", () => {
  it("drops a tile's batches, vertex/feature totals, and its ids from the dedupe set", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    set.addBatch("0:1", batch("sh_b", 0, [3]));
    set.evictTile("0:0");

    expect(set.isTileResident("0:0")).toBe(false);
    expect(set.totalResidentFeatures).toBe(1);
    expect(set.totalResidentVertices).toBe(1);
    expect(set.getBatches()).toHaveLength(1);

    // The evicted tile's ids are no longer "known" -- a later re-fetch is treated as new data.
    const reAdd = set.addBatch("0:0", batch("sh_c", 0, [1, 2]));
    expect(reAdd.duplicatesDropped).toBe(0);
    expect(reAdd.accepted?.ids.length).toBe(2);
  });

  it("evicting an unknown tile is a harmless no-op", () => {
    const set = new TileResidentSet();
    expect(() => set.evictTile("9:9")).not.toThrow();
  });

  // P5f complex-gate must-fix 2: the reproduced boundary-feature-loss scenario. Tile A delivers
  // {100,101} first (owns both); tile B's own delivery of {100,102} has 100 suppressed as a
  // duplicate (the SAME feature genuinely intersects both tiles' bboxes at a misaligned grid
  // boundary) -- only 102 is admitted under B. Before this fix, evicting A (100's owner) simply
  // deleted 100 from the flat dedupe set while B -- which also tried to deliver it -- stayed
  // resident with no way to ever recover it: the feature vanished from the render set though it
  // still intersected the viewport, unrecoverable until an unrelated clear. This design's own
  // promise: B becomes non-resident (re-queryable) the moment A is evicted.
  it("M2: evicting the owner of a boundary feature also evicts every still-resident tile that tried to deliver it -- re-queryable, never silently lost", () => {
    const set = new TileResidentSet();
    const resultA = set.addBatch("A", batch("sh_a", 0, [100, 101]));
    expect(resultA.duplicatesDropped).toBe(0);
    const resultB = set.addBatch("B", batch("sh_b", 0, [100, 102]));
    expect(resultB.duplicatesDropped).toBe(1); // B's own 100 suppressed -- A already owns it
    expect(Array.from(resultB.accepted?.ids ?? [])).toEqual([102n]);
    expect(set.totalResidentFeatures).toBe(3); // 100, 101, 102 -- one resident copy of 100

    set.evictTile("A");

    expect(set.isTileResident("A")).toBe(false);
    // B is evicted too (this design's own promise) -- assert WHICHEVER the design promises: here,
    // B becomes re-queryable, not silently stuck with a permanent hole.
    expect(set.isTileResident("B")).toBe(false);
    expect(set.totalResidentFeatures).toBe(0);
    expect(set.totalResidentVertices).toBe(0);
    expect(set.getBatches()).toHaveLength(0);

    // Fully recoverable: re-fetching either tile treats every id as genuinely new again, and counts
    // stay honest (`duplicatesDropped` semantics unchanged).
    const reAddA = set.addBatch("A", batch("sh_a2", 0, [100, 101]));
    expect(reAddA.duplicatesDropped).toBe(0);
    expect(reAddA.accepted?.ids.length).toBe(2);
    const reAddB = set.addBatch("B", batch("sh_b2", 0, [100, 102]));
    expect(reAddB.duplicatesDropped).toBe(1); // A (re-added) owns 100 again
    expect(Array.from(reAddB.accepted?.ids ?? [])).toEqual([102n]);
  });

  it("M2: evicting the suppressed tile FIRST (its own unrelated reason) cleans up bookkeeping -- evicting the owner afterward is still safe", () => {
    const set = new TileResidentSet();
    set.addBatch("A", batch("sh_a", 0, [100, 101]));
    set.addBatch("B", batch("sh_b", 0, [100, 102]));

    set.evictTile("B"); // evicted first, for its own reason (e.g. ordinary budget eviction)
    expect(set.isTileResident("B")).toBe(false);
    expect(set.totalResidentFeatures).toBe(2); // A's own {100, 101} untouched

    expect(() => set.evictTile("A")).not.toThrow();
    expect(set.isTileResident("A")).toBe(false);
    expect(set.totalResidentFeatures).toBe(0);
  });

  // Viewport-residency cut P6a, B1 (re-review, blocking): the reviewer's own reproduced probe
  // scenario, extended into a real test. A "bootstrap" tile (the reserved untiled first-look key in
  // real production use; a plain owner tile here) owns ids {1, 2, 3}. A real, current-VIEWPORT tile
  // also attempts to deliver {1, 2, 3} (all suppressed as duplicates, the bootstrap already owns them)
  // plus a genuinely new id 4 of its own. Under a tight budget the bootstrap tile is evicted; before
  // this fix, the cascade (M2's own suppressor sweep) evicted the viewport tile too, BLANKING a tile
  // the "never evict a tile intersecting the current viewport" rule exists to protect, with no honest
  // record that it had happened. The fix: the viewport tile is named PROTECTED, survives with its own
  // surviving content (id 4) intact, is marked partial (Defect A's own re-fetch machinery, so planning
  // recovers ids 1-3 under the viewport tile's own delivery once headroom allows), and the returned
  // evicted list -- what a caller's own counters must read, never `plan.evict` itself -- names only
  // the tile that was ACTUALLY blanked.
  it("B1: a protected (current-viewport) suppressor survives a cascade -- its record is dropped, it is marked partial, never evicted; the returned list is the true one", () => {
    const set = new TileResidentSet();
    const bootstrap = "bootstrap";
    const viewportTile = "viewport-tile";
    set.addBatch(bootstrap, batch("sh_bootstrap", 0, [1, 2, 3])); // bootstrap owns 1, 2, 3
    const viewportResult = set.addBatch(viewportTile, batch("sh_viewport", 0, [1, 2, 3, 4]));
    expect(viewportResult.duplicatesDropped).toBe(3); // 1, 2, 3 all lost to the bootstrap's own ownership
    expect(Array.from(viewportResult.accepted?.ids ?? [])).toEqual([4n]); // only its own new id survives ingest

    const protectedTileKeys = new Set([viewportTile]); // the current covering set, protected absolutely
    const evicted = set.evictTile(bootstrap, protectedTileKeys);

    // The TRUE evicted list -- the viewport tile is never in it, however far the cascade reached.
    expect(evicted).toEqual([bootstrap]);
    expect(set.isTileResident(bootstrap)).toBe(false);
    // The protected tile survives, with its own surviving content untouched.
    expect(set.isTileResident(viewportTile)).toBe(true);
    expect(set.totalResidentFeatures).toBe(1); // only id 4 -- the bootstrap's {1,2,3} geometry is gone
    // Marked partial: it once tried to deliver 1-3 and lost that ownership race, and now that the
    // owner is gone, its own delivery of them was never stored either -- planning must re-fetch it.
    expect(set.isTilePartial(viewportTile)).toBe(true);
    expect(set.isTileComplete(viewportTile)).toBe(false);

    // Re-queryable: a fresh delivery from the viewport tile itself now owns 1-3 cleanly (the owner
    // slot is genuinely open -- evicting the bootstrap really did clear `knownIds` for them).
    const refetch = set.addBatch(viewportTile, batch("sh_viewport2", 0, [1, 2, 3]));
    expect(refetch.duplicatesDropped).toBe(0);
    expect(Array.from(refetch.accepted?.ids ?? [])).toEqual([1n, 2n, 3n]);
  });

  it("B1: a protected tile can never be evicted directly either, even if named in the caller's own evict list", () => {
    const set = new TileResidentSet();
    set.addBatch("viewport-tile", batch("sh_a", 0, [1]));
    const evicted = set.evictTile("viewport-tile", new Set(["viewport-tile"]));
    expect(evicted).toEqual([]);
    expect(set.isTileResident("viewport-tile")).toBe(true);
  });
});

describe("TileResidentSet: clear", () => {
  it("empties everything, including the dedupe set", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1]));
    set.clear();
    expect(set.totalResidentVertices).toBe(0);
    expect(set.totalResidentFeatures).toBe(0);
    expect(set.getBatches()).toHaveLength(0);
    expect(set.isTileResident("0:0")).toBe(false);
  });
});

describe("planTileEviction (item D)", () => {
  const distances: Record<string, number> = { a: 10, b: 50, c: 100, viewport: 5 };
  function distanceToViewCentre(key: string): number {
    return distances[key];
  }

  it("plans nothing when the incoming batch already fits", () => {
    const plan = planTileEviction({
      residentTileKeys: ["a", "b"],
      tileVertices: () => 100,
      viewportTileKeys: new Set(),
      incomingVertices: 50,
      currentTotalVertices: 100,
      maxResidentVertices: 1000,
      distanceToViewCentre,
    });
    expect(plan).toEqual({ evict: [], overBudget: false });
  });

  it("evicts the farthest tiles first until the incoming batch fits", () => {
    const plan = planTileEviction({
      residentTileKeys: ["a", "b", "c"],
      tileVertices: () => 40,
      viewportTileKeys: new Set(),
      incomingVertices: 30,
      currentTotalVertices: 100, // a+b+c = 120, total = 100 (no overlap in this synthetic scenario)
      maxResidentVertices: 100,
      distanceToViewCentre,
    });
    // currentTotal(100) + incoming(30) = 130 > 100 -- evict farthest ("c", dist 100) first: 130-40=90 <= 100, done.
    expect(plan.evict).toEqual(["c"]);
    expect(plan.overBudget).toBe(false);
  });

  it("never evicts a tile intersecting the current viewport, however far the budget overshoots", () => {
    const plan = planTileEviction({
      residentTileKeys: ["viewport", "a"],
      tileVertices: () => 1000,
      viewportTileKeys: new Set(["viewport"]),
      incomingVertices: 500,
      currentTotalVertices: 2000,
      maxResidentVertices: 100,
      distanceToViewCentre,
    });
    expect(plan.evict).not.toContain("viewport");
  });

  it("sets overBudget when evicting every evictable tile still cannot make room (the viewport's own tiles exceed the budget)", () => {
    const plan = planTileEviction({
      residentTileKeys: ["viewport"],
      tileVertices: () => 5000,
      viewportTileKeys: new Set(["viewport"]),
      incomingVertices: 500,
      currentTotalVertices: 5000,
      maxResidentVertices: 1000,
      distanceToViewCentre,
    });
    expect(plan.evict).toEqual([]); // nothing evictable -- the only resident tile IS the viewport
    expect(plan.overBudget).toBe(true);
  });

  // Close-out fix piece F1, pre-committed unit test 1 (entry 44, ADR-028's architect-gate
  // clarification 3 / Amendment 1's own geometric rule -- "never evict a tile intersecting the
  // current viewport"; NOT the accepted Decision's own item 3, which is cross-tile de-duplication).
  // This layer already enforces the
  // absolute rule unconditionally (the test above proves the same shape); this is the entry-44 PIN,
  // named here for the piece's own record: the ONLY tile whose eviction would actually make room is
  // itself the current-viewport tile, so nothing evicts and the plan honestly reports over budget --
  // regardless of that tile's own high vertex count, and regardless of whether it happens to be
  // durably partial (this function has no notion of partial; F1's own fix is one layer up, in
  // `TilePlanOutcome.covering`/`candidateArmSession.ts`'s `lastCoveringTileKeys`, which is what feeds
  // a COMPLETE viewport set into `viewportTileKeys` here in the first place).
  it("F1/entry-44 pin: the only room-maker is a resident, high-vertex tile in viewportTileKeys -- evict: [], overBudget: true", () => {
    const plan = planTileEviction({
      residentTileKeys: ["viewport"],
      tileVertices: () => 5000, // the only resident tile -- and it alone would make plenty of room
      viewportTileKeys: new Set(["viewport"]),
      incomingVertices: 500,
      currentTotalVertices: 5000,
      maxResidentVertices: 1000,
      distanceToViewCentre,
    });
    expect(plan.evict).toEqual([]);
    expect(plan.overBudget).toBe(true);
  });

  it("orders eviction strictly by distance, farthest first, among multiple evictable tiles", () => {
    const plan = planTileEviction({
      residentTileKeys: ["a", "b", "c"], // distances 10, 50, 100
      tileVertices: () => 10,
      viewportTileKeys: new Set(),
      incomingVertices: 1000,
      currentTotalVertices: 30,
      maxResidentVertices: 40,
      distanceToViewCentre,
    });
    // Needs to evict all three to fit (30+1000 way over 40) -- order must be c, b, a.
    expect(plan.evict).toEqual(["c", "b", "a"]);
  });

  describe("reservedTileKeys (P5f complex-gate must-fix 3)", () => {
    // `distanceToViewCentre` throws for the reserved key here -- exactly like `tileIngest.ts`'s own
    // real `parseTileKey` now does for a non-`"row:col"` input -- so this test doubles as proof the
    // reserved key is NEVER handed to it (a NaN-producing/comparator-artifact call would throw here
    // instead of silently corrupting the sort).
    function distanceOrThrowForReserved(key: string): number {
      if (key === "reserved") throw new Error(`distanceToViewCentre must never be called for: ${key}`);
      return distances[key];
    }

    it("never calls distanceToViewCentre for a reserved key -- NaN is structurally impossible", () => {
      expect(() =>
        planTileEviction({
          residentTileKeys: ["a", "b", "reserved"],
          tileVertices: () => 10,
          viewportTileKeys: new Set(),
          incomingVertices: 1000,
          currentTotalVertices: 30,
          maxResidentVertices: 40,
          distanceToViewCentre: distanceOrThrowForReserved,
          reservedTileKeys: new Set(["reserved"]),
        })
      ).not.toThrow();
    });

    it("evicts the reserved key LAST, only once every ordinary evictable tile is gone", () => {
      // Budget so tight that BOTH ordinary evictable tiles ("a", "b") AND the reserved one must go.
      const plan = planTileEviction({
        residentTileKeys: ["a", "b", "reserved"],
        tileVertices: () => 10,
        viewportTileKeys: new Set(),
        incomingVertices: 1000,
        currentTotalVertices: 30,
        maxResidentVertices: 40,
        distanceToViewCentre: distanceOrThrowForReserved,
        reservedTileKeys: new Set(["reserved"]),
      });
      // Ordinary tiles farthest-first ("b" dist 50, "a" dist 10), reserved key LAST regardless.
      expect(plan.evict).toEqual(["b", "a", "reserved"]);
    });

    it("does NOT evict the reserved key when evicting ordinary tiles alone already makes room", () => {
      const plan = planTileEviction({
        residentTileKeys: ["a", "b", "reserved"],
        tileVertices: () => 40,
        viewportTileKeys: new Set(),
        incomingVertices: 30,
        currentTotalVertices: 100, // a+b+reserved = 120, but no double-counted overlap in this synthetic case
        maxResidentVertices: 100,
        distanceToViewCentre: distanceOrThrowForReserved,
        reservedTileKeys: new Set(["reserved"]),
      });
      // Mirrors "evicts the farthest tiles first" above: evicting "b" (dist 50, farthest ordinary
      // tile) alone already fits -- the reserved key is never touched.
      expect(plan.evict).toEqual(["b"]);
    });

    it("a reserved key that is ALSO the current viewport is never evicted, same absolute rule every other tile gets", () => {
      const plan = planTileEviction({
        residentTileKeys: ["reserved"],
        tileVertices: () => 5000,
        viewportTileKeys: new Set(["reserved"]),
        incomingVertices: 500,
        currentTotalVertices: 5000,
        maxResidentVertices: 1000,
        distanceToViewCentre: distanceOrThrowForReserved,
        reservedTileKeys: new Set(["reserved"]),
      });
      expect(plan.evict).toEqual([]);
      expect(plan.overBudget).toBe(true);
    });
  });

  // Residency-debt cut 1b sub-amendment (entry 48 (a), pre-committed unit test 1): the untiled first
  // look is eviction-protected exactly while its own union extent intersects the viewport --
  // `candidateArmSession.ts`'s own `handleViewportChange` is what decides THAT (channel 1), by adding
  // `INITIAL_TILE_KEY` to the `viewportTileKeys` set this pure function receives; this function
  // itself needs no change (F1's own `viewportTileKeys`/`reservedTileKeys` seam already suffices) --
  // these two tests pin exactly that reuse, using the real constant rather than a synthetic key.
  describe("entry 48 (a): the untiled first look (INITIAL_TILE_KEY) protected while in view", () => {
    it("INITIAL_TILE_KEY resident (high vertices) and protected, plus one evictable grid tile: evicts the grid tile, never INITIAL_TILE_KEY", () => {
      const plan = planTileEviction({
        residentTileKeys: [INITIAL_TILE_KEY, "0:0"],
        tileVertices: (k) => (k === INITIAL_TILE_KEY ? 1000 : 50),
        // Protected: the first look's extent intersects the current viewport (channel 1's own input).
        viewportTileKeys: new Set([INITIAL_TILE_KEY]),
        incomingVertices: 40,
        currentTotalVertices: 1050, // 1000 (first look) + 50 (grid tile)
        maxResidentVertices: 1060,
        distanceToViewCentre: (k) => {
          if (k === INITIAL_TILE_KEY) throw new Error("distanceToViewCentre must never be called for a protected/reserved key");
          return 10;
        },
        reservedTileKeys: new Set([INITIAL_TILE_KEY]),
      });
      expect(plan.evict).toEqual(["0:0"]);
      expect(plan.evict).not.toContain(INITIAL_TILE_KEY);
      expect(plan.overBudget).toBe(false);
    });

    it("only the first look resident and protected: evict: [], overBudget: true", () => {
      const plan = planTileEviction({
        residentTileKeys: [INITIAL_TILE_KEY],
        tileVertices: () => 5000,
        viewportTileKeys: new Set([INITIAL_TILE_KEY]),
        incomingVertices: 500,
        currentTotalVertices: 5000,
        maxResidentVertices: 1000,
        distanceToViewCentre: () => {
          throw new Error("distanceToViewCentre must never be called for a protected/reserved key");
        },
        reservedTileKeys: new Set([INITIAL_TILE_KEY]),
      });
      expect(plan.evict).toEqual([]);
      expect(plan.overBudget).toBe(true);
    });
  });
});

// ---------------------------------------------------------------------------------------
// Entry 66 (b) (`frontends/shell/ENTRY-66B-PREREGISTRATION.md`, pre-committed test 4): the two
// protected-membership tests in this module -- `planTileEviction`'s own candidate filter and
// `evictTile`'s own guard -- read a MEMBERSHIP, so a cell the enumeration bound left out of the
// materialised cover is still protected. `ReadonlySet<string>` satisfies the same shape, which is
// why every test above this line passes a plain `Set` and is untouched.
// ---------------------------------------------------------------------------------------

describe("protection past the enumeration bound (entry 66 (b))", () => {
  it("a cell tileCoverForBbox OMITS is still protected: neither planned for eviction nor evicted", () => {
    const frame = deriveTileGridFrame({ xmin: 0, ymin: 0, xmax: 100, ymax: 100 }, "metre");
    const cellSize = cellSizeForLevel(frame, "medium");
    // 300 x 300 = 90,000 cells, past MAX_COVERING_TILES (65,536): the cover is the centred window.
    const bbox = {
      xmin: frame.originX,
      ymin: frame.originY,
      xmax: frame.originX + 300 * cellSize,
      ymax: frame.originY + 300 * cellSize,
    };
    const cover = tileCoverForBbox(frame, "medium", bbox);
    expect(cover.kind).toBe("truncated");
    const windowKeys = new Set(cover.keys.map(tileKeyToString));
    const K = "0:0"; // the corner cell: inside the viewport bbox, outside the enumerated window
    expect(windowKeys.has(K)).toBe(false);

    const membership = coverMembershipFor(frame, "medium", bbox);
    expect(membership.has(K)).toBe(true);

    const set = new TileResidentSet();
    set.addBatch(K, batch("sh_k", 0, [1, 2], 100));
    set.addBatch("far", batch("sh_far", 0, [3, 4], 100));

    // (a) The plan never names K, however far the budget overshoots -- it names the unprotected tile.
    const plan = planTileEviction({
      residentTileKeys: set.residentTileKeys(),
      tileVertices: (k) => set.tileVertexCount(k),
      viewportTileKeys: membership,
      incomingVertices: 1000,
      currentTotalVertices: set.totalResidentVertices,
      maxResidentVertices: 100,
      distanceToViewCentre: (k) => (k === K ? 1 : 2),
    });
    expect(plan.evict).not.toContain(K);
    expect(plan.evict).toContain("far");

    // (b) And the structural backstop refuses too, even asked directly for K.
    expect(set.evictTile(K, membership)).toEqual([]);
    expect(set.isTileResident(K)).toBe(true);
  });
});

// Entry 84 (`FILTER-84-85-PREREGISTRATION.md` §3.4 item 3): `markTileResidentEmpty` gains its first
// caller outside this class (`candidateArmSession.ts`'s tile `onTerminal`, for a clean `Completed`
// terminal that delivered no batch). What that tile IS, to every other reader of this set, is what
// these cases pin: resident and complete, holding nothing, evictable like any other tile, and
// protected while the viewport covers it -- "an empty resident tile holds no vertices and counts for
// nothing in the budget" (§3.2).
describe("TileResidentSet: the empty resident tile (entry 84)", () => {
  it("is resident and complete, and contributes nothing to the totals or to the batches drawn", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    const verticesBefore = set.totalResidentVertices;
    const featuresBefore = set.totalResidentFeatures;

    set.markTileResidentEmpty("1:1");

    expect(set.isTileResident("1:1")).toBe(true);
    expect(set.isTilePartial("1:1")).toBe(false);
    expect(set.isTileComplete("1:1")).toBe(true); // nothing its bbox covers is missing
    expect(set.tileVertexCount("1:1")).toBe(0);
    expect(set.totalResidentVertices).toBe(verticesBefore);
    expect(set.totalResidentFeatures).toBe(featuresBefore);
    expect(set.getBatches()).toHaveLength(1); // the one real batch; an empty tile adds nothing to draw
  });

  it("is evictable like any other tile, and evicting it changes no total", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    set.markTileResidentEmpty("5:5");

    const plan = planTileEviction({
      residentTileKeys: set.residentTileKeys(),
      tileVertices: (k) => set.tileVertexCount(k),
      viewportTileKeys: new Set(["0:0"]),
      incomingVertices: 10,
      currentTotalVertices: set.totalResidentVertices,
      maxResidentVertices: 1, // forces a plan: everything evictable is a candidate
      distanceToViewCentre: (k) => (k === "5:5" ? 10 : 1),
    });
    expect(plan.evict).toEqual(["5:5"]);

    const evicted = set.evictTile("5:5");
    expect(evicted).toEqual(["5:5"]);
    expect(set.isTileResident("5:5")).toBe(false);
    expect(set.isTileComplete("5:5")).toBe(false); // gone is gone: nothing to be complete about
    expect(set.totalResidentVertices).toBe(2);
    expect(set.totalResidentFeatures).toBe(2);
  });

  it("is protected while the viewport covers it -- never a plan candidate, and never blanked directly", () => {
    const set = new TileResidentSet();
    set.addBatch("0:0", batch("sh_a", 0, [1, 2]));
    set.markTileResidentEmpty("1:1");
    const viewportTileKeys = new Set(["0:0", "1:1"]);

    const plan = planTileEviction({
      residentTileKeys: set.residentTileKeys(),
      tileVertices: (k) => set.tileVertexCount(k),
      viewportTileKeys,
      incomingVertices: 10,
      currentTotalVertices: set.totalResidentVertices,
      maxResidentVertices: 1,
      distanceToViewCentre: () => 1,
    });
    expect(plan.evict).toEqual([]); // both covered: the absolute rule, however far the budget overshoots
    expect(plan.overBudget).toBe(true);

    // The structural backstop too (`evictTile`'s own `protectedTileKeys` guard): an empty tile the
    // viewport covers is no more blankable than a full one.
    expect(set.evictTile("1:1", viewportTileKeys)).toEqual([]);
    expect(set.isTileResident("1:1")).toBe(true);
  });

  it("a later real delivery for the same tile is admitted normally -- an empty entry suppresses nothing", () => {
    const set = new TileResidentSet();
    set.markTileResidentEmpty("2:2");
    const result = set.addBatch("2:2", batch("sh_b", 0, [7, 8]));

    expect(result.duplicatesDropped).toBe(0);
    expect(result.accepted?.ids).toHaveLength(2);
    expect(set.tileVertexCount("2:2")).toBe(2);
    expect(set.isTileComplete("2:2")).toBe(true);
  });
});

describe("TileResidentSet: a row lost with its owner", () => {
  /** `A` owns id 2; `T` gives it up as a duplicate and delivers id 3; `A` is let go while `T` is protected, so `T` loses row 2. `trimmed` marks `T`'s first batch as trimmed to the budget. */
  function lostUnderT(trimmed = false): TileResidentSet {
    const set = new TileResidentSet();
    set.addBatch("A", batch("sh_a", 0, [2]));
    set.addBatch("T", batch("sh_t1", 0, [2, 3]), trimmed);
    set.evictTile("A", new Set(["T"]));
    return set;
  }

  // RECORDED MUTATION (M1, the lost-rows form, section 4.4): in `TileResidentSet.evictTile`, a protected suppressor of a cascaded id is marked partial with `markTilePartial` and no loss is recorded in its `lostIds`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M1): AssertionError: T lost row 2 with A, and the clean end of its stream does not make it complete: expected true to be false Reverted after observing.
  it("lost rows, U1: a row lost under the tile's latest stream outlives that stream's completion, and the tile's own later delivery of it ends the loss", () => {
    const set = lostUnderT();
    set.markTileComplete("T");
    expect(set.isTileComplete("T"), "T lost row 2 with A, and the clean end of its stream does not make it complete").toBe(false);
    expect(set.isTilePartial("T"), "T reads partial while row 2 is not on the map").toBe(true);
    set.addBatch("T", batch("sh_t2", 0, [2, 3]));
    set.markTileComplete("T");
    expect(set.isTileComplete("T"), "T delivered row 2 itself, so the loss is over").toBe(true);
  });

  // RECORDED MUTATION (M6, the lost-rows form, section 4.4): in `TileResidentSet.markTileComplete`, it returns before clearing the partial mark while a lost row is not on the map.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M6): AssertionError: the clean end cleared the trim: expected true to be false Reverted after observing.
  it("lost rows, U2: a clean end clears a trim while a lost row keeps the tile incomplete, and a lost row alone is not cut short", () => {
    const set = lostUnderT(true);
    expect(set.isTileCutShort("T"), "T's first batch was trimmed: cut short before the end").toBe(true);
    set.markTileComplete("T");
    expect(set.isTileCutShort("T"), "the clean end cleared the trim").toBe(false);
    expect(set.isTilePartial("T"), "row 2 is still lost").toBe(true);
    expect(set.isTileComplete("T"), "a lost row keeps the tile incomplete after the clean end").toBe(false);
  });

  // RECORDED MUTATION (M7, the lost-rows form, section 4.4): in `TileResidentSet.addBatch`, a delivered id is taken off the `lostIds` of every tile, not only of the tile it is delivered for.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M7): AssertionError: B was let go with T protected: row 2 is missing again: expected true to be false Reverted after observing.
  it("lost rows, U3: a lost row that another tile brings back leaves the tile complete, and is lost again when that tile is let go", () => {
    const set = lostUnderT();
    set.markTileComplete("T");
    expect(set.isTileComplete("T"), "T lost row 2 and nothing has brought it back").toBe(false);
    set.addBatch("B", batch("sh_b", 0, [2]));
    expect(set.isTileComplete("T"), "B delivered row 2: it is on the map, so T is complete").toBe(true);
    set.evictTile("B", new Set(["T"]));
    expect(set.isTileComplete("T"), "B was let go with T protected: row 2 is missing again").toBe(false);
    set.addBatch("B", batch("sh_b", 1, [2]));
    set.addBatch("T", batch("sh_t2", 0, [2, 3]));
    set.evictTile("B", new Set(["T"]));
    set.markTileComplete("T");
    expect(set.isTileComplete("T"), "T delivered row 2 again, then B was let go with T protected: lost again, whatever the clean end says").toBe(false);
  });
});
