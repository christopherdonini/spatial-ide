// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { _ComponentState, COORDINATE_SYSTEM } from "@deck.gl/core";
import type { Layer, Position } from "@deck.gl/core";
import { PathLayer, ScatterplotLayer, SolidPolygonLayer } from "@deck.gl/layers";

import {
  batchForLayerId,
  buildLayers,
  layerId,
  LINE_WIDTH_PX,
  pathsForBatch,
  PICK_PARTS_ID,
  pickPartsLayer,
  POINT_RADIUS_PX,
  pointsForBatch,
  toResolvedDrawParams,
} from "./buildLayers";
import type { ResolvedDrawParams } from "./buildLayers";
import { decodeBatch, ENCODING_LINESTRING, ENCODING_MULTILINESTRING, ENCODING_POINT } from "./decodeBatch";
import type { ResidentBatch } from "./decodeBatch";
import { DEFAULT_STYLE_STATE, parseStyleState, resolveDrawParameters } from "../style/document";
import type { StyleState } from "../style/document";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import {
  lineL1Positions,
  loadBatchFixture,
  multilinestringMl1Positions,
  pointP1Positions,
} from "../testUtils/batchFixtures";
import { partsOfFeatures, partsOfPolygons } from "../testUtils/partsOfPolygons";
import { PickCeilingExceeded } from "./limits";
import { OffsetFrame } from "./offsetFrame";

// The pre-P2 fixed default (`buildLayers.ts`'s own git history: `getFillColor: [66, 133, 244,
// 180]`), reused here as the fixture every existing test's `buildLayers` call passes as the new
// third parameter -- so every pre-existing assertion below is otherwise unchanged. `outlineWidth: 0`
// -- every test in this file except the "outline PathLayer" describe block below never asks for an
// outline, so `buildLayers` never pushes a second (`-outline`) layer for any of them (NEXT-CUT.md
// P5: "only when outline_width > 0").
const FIXED_DRAW: ResolvedDrawParams = {
  fillColor: [66, 133, 244, 180],
  outlineColor: [0, 0, 0, 255],
  outlineWidth: 0,
};

function batch(streamHandle: string, batchSeq: number): ResidentBatch {
  return {
    streamHandle,
    batchSeq,
    ids: BigUint64Array.from([1n, 2n]),
    ...partsOfPolygons([
      [[[2_600_000, 1_200_000], [2_600_001, 1_200_000], [2_600_001, 1_200_001], [2_600_000, 1_200_000]]],
      [
        [[2_600_010, 1_200_010], [2_600_011, 1_200_010], [2_600_010, 1_200_010]],
        [[2_600_010.4, 1_200_010.4], [2_600_010.6, 1_200_010.4], [2_600_010.4, 1_200_010.4]],
      ],
    ]),
    totalVertices: 4 + 6,
    attributes: null, filter: null,
  };
}

/** Every test in this file except the "outline PathLayer" describe block below uses
 * `outlineWidth: 0`, so `buildLayers` never returns anything but `SolidPolygonLayer`s for them --
 * this narrows the union return type once, at the point a test needs a fill-layer-only prop
 * (`getFillColor`, which `PathLayer` does not have), rather than casting at each call site. Throws
 * (never silently narrows wrong) if a test that thinks it built only fill layers actually got a
 * `PathLayer` back -- that would itself be a real bug in the test's own `draw` fixture. */
function asFillLayer(layer: SolidPolygonLayer<Position[][]> | PathLayer<Position[]>): SolidPolygonLayer<Position[][]> {
  if (!(layer instanceof SolidPolygonLayer)) {
    throw new Error("asFillLayer: expected a SolidPolygonLayer, got a PathLayer");
  }
  return layer;
}

describe("buildLayers (ADR-010 rules 3 and 6)", () => {
  it("builds one layer per resident batch, id'd by stream handle and batch sequence", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([batch("sh_a", 0), batch("sh_b", 3)], frame, FIXED_DRAW, "polygonal");
    expect(layers).toHaveLength(2);
    expect(layers[0].id).toBe("sh_a:0");
    expect(layers[1].id).toBe("sh_b:3");
  });

  it("coordinates are offset-relative to the frame's current origin (rule 3), not absolute", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const [layer] = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal");
    const data = layer.props.data as Array<Array<Array<[number, number]>>>;
    // Feature 0, ring 0, vertex 0: (2_600_000, 1_200_000) - origin(2_600_000, 1_200_000) = (0, 0).
    expect(data[0][0][0]).toEqual([0, 0]);
    // Feature 0, ring 0, vertex 1: (2_600_001, 1_200_000) -> (1, 0).
    expect(data[0][0][1]).toEqual([1, 0]);
  });

  it("preserves the exterior-ring-then-holes structure deck.gl's own normalizer expects", () => {
    // deck.gl's polygon normalizer (@deck.gl/layers/solid-polygon-layer/polygon.js) treats
    // `polygon[0][0]` being a finite number as "simple flat" and a hole-bearing polygon must
    // therefore stay nested as [[x,y],...] per ring, never flattened -- verified by reading that
    // module's `isSimple`/`isNested` checks; this asserts this function's own output shape rather
    // than re-importing deck.gl internals into a test.
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const [layer] = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal");
    const data = layer.props.data as Array<Array<Array<[number, number]>>>;
    expect(data[1]).toHaveLength(2); // exterior + one hole
    expect(Array.isArray(data[1][0][0])).toBe(true); // each ring is an array of [x,y] pairs
    expect(typeof data[1][0][0][0]).toBe("number"); // and each pair holds plain numbers
  });

  it("recomputes from the authoritative source for a genuinely new batch object -- a later recenter changes the output", () => {
    // `batch("sh_a", 0)` returns a FRESH object on each call (a real cache miss regardless of the
    // P9 caching fix below), so this asserts the same thing it always has: a later recenter is
    // reflected in freshly-computed output. See the next `describe` block for the caching fix's own
    // reference-stability coverage (same object, unchanged origin -> same `data` reference).
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const before = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal")[0].props.data as number[][][][];
    frame.maybeRecenter(2_600_500, 1_200_500); // past the threshold; forces a recenter
    const after = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal")[0].props.data as number[][][][];
    expect(before[0][0][0]).not.toEqual(after[0][0][0]);
  });

  it("propagates the 24-bit pick ceiling refusal rather than constructing an oversized layer", () => {
    const frame = new OffsetFrame(100);
    // `checkPickCeiling` is called with `partCount` (ADR-034 Decision 6), a plain number, so no
    // 16,777,216-element array is allocated for a value never read.
    const huge: ResidentBatch = { ...batch("sh_a", 0), partCount: 16_777_216 };
    expect(() => buildLayers([huge], frame, FIXED_DRAW, "polygonal")).toThrow(PickCeilingExceeded);
  });

  /**
   * SH-5, the `buildLayers` site (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4): the pick
   * ceiling is counted in parts. A batch of two features whose PART count is over the ceiling is
   * refused, and a batch whose FEATURE count is over the ceiling but whose part count is not is not.
   *
   * RECORDED MUTATION: pass `batch.ids.length` to `checkPickCeiling` in `buildLayers`. The first
   * assertion then fails by name.
   *
   * Observed over `ac538440` on the uncommitted tree of the shell commit: `counts the pick ceiling in
   * parts, not features, at this site (SH-5)` FAILED by name with the mutation applied (the updated
   * ceiling test above it failed with it), then reverted.
   */
  it("counts the pick ceiling in parts, not features, at this site (SH-5)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const manyParts: ResidentBatch = { ...batch("sh_a", 0), partCount: 16_777_216 };
    expect(manyParts.ids.length).toBe(2);
    expect(() => buildLayers([manyParts], frame, FIXED_DRAW, "polygonal")).toThrow(PickCeilingExceeded);

    const manyFeatures: ResidentBatch = {
      ...batch("sh_a", 1),
      ids: { length: 16_777_216 } as unknown as BigUint64Array,
    };
    expect(() => buildLayers([manyFeatures], frame, FIXED_DRAW, "polygonal")).not.toThrow();
  });
});

/**
 * SH-8 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4, styling): one deck.gl datum per PART,
 * all drawn with the style's fill, and the outline holds every ring of every part. Row 0 has two
 * parts (the first with a hole), row 1 has one: three datums, four outline paths. The datum order is
 * `partToRow`'s feature-then-part order, which is what makes a datum index a part ordinal.
 *
 * RECORDED MUTATION: build one datum per feature in `geometryForBatch` (take only each feature's
 * first part). The datum count and the outline path count then fail by name.
 *
 * Observed over `ac538440` on the uncommitted tree of the shell commit: `builds one datum per part
 * with the style's fill, and an outline holding every ring of every part` FAILED by name with the
 * mutation applied, then reverted.
 */
describe("buildLayers -- one datum per part (SH-8)", () => {
  function multiPartBatch(): ResidentBatch {
    return {
      streamHandle: "sh_m",
      batchSeq: 0,
      ids: BigUint64Array.from([10n, 20n]),
      ...partsOfFeatures([
        [
          [
            [[2_600_000, 1_200_000], [2_600_004, 1_200_000], [2_600_004, 1_200_004], [2_600_000, 1_200_000]],
            [[2_600_001, 1_200_001], [2_600_002, 1_200_001], [2_600_001, 1_200_002], [2_600_001, 1_200_001]],
          ],
          [[[2_600_100, 1_200_100], [2_600_101, 1_200_100], [2_600_101, 1_200_101], [2_600_100, 1_200_100]]],
        ],
        [[[[2_600_200, 1_200_200], [2_600_201, 1_200_200], [2_600_201, 1_200_201], [2_600_200, 1_200_200]]]],
      ]),
      totalVertices: 16,
      attributes: null, filter: null,
    };
  }

  it("builds one datum per part with the style's fill, and an outline holding every ring of every part", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const draw: ResolvedDrawParams = { fillColor: [9, 8, 7, 200], outlineColor: [1, 2, 3, 255], outlineWidth: 2 };
    const b = multiPartBatch();
    expect(b.partCount).toBe(3);
    const [fill, outline] = buildLayers([b], frame, draw, "polygonal");

    const data = asFillLayer(fill).props.data as Array<Array<Array<[number, number]>>>;
    expect(data).toHaveLength(3); // one datum per part, never per feature
    expect(data[0]).toHaveLength(2); // row 0's first part: exterior + hole
    expect(data[1]).toHaveLength(1); // row 0's second part
    expect(data[2]).toHaveLength(1); // row 1's only part
    // Datum order is feature-then-part (`partToRow`'s order), offset-relative to the frame origin.
    expect(data[0][0][0]).toEqual([0, 0]);
    expect(data[1][0][0]).toEqual([100, 100]);
    expect(data[2][0][0]).toEqual([200, 200]);
    expect(asFillLayer(fill).props.getFillColor).toEqual([9, 8, 7, 200]);

    const paths = (outline as PathLayer<Position[]>).props.data as Position[][];
    expect(paths).toHaveLength(4); // 2 + 1 + 1 rings
  });
});

describe("buildLayers -- P9 paint-cost fix (viewport-residency cut, Amendment 23): cached, reference-stable `data`", () => {
  it("the SAME batch object at an UNCHANGED frame origin gets the exact same `data` array reference across two calls -- what lets deck.gl's own reference-only `diffDataProps` skip attribute regeneration", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = batch("sh_a", 0); // ONE object, reused across both calls -- unlike the tests above
    const first = buildLayers([b], frame, FIXED_DRAW, "polygonal")[0].props.data;
    const second = buildLayers([b], frame, FIXED_DRAW, "polygonal")[0].props.data;
    expect(second).toBe(first); // reference equality, not merely deep equality
  });

  it("the outline layer's `data` is also reference-stable for the same batch and unchanged origin", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const draw: ResolvedDrawParams = { fillColor: [1, 2, 3, 4], outlineColor: [5, 6, 7, 255], outlineWidth: 2 };
    const b = batch("sh_a", 0);
    const first = buildLayers([b], frame, draw, "polygonal")[1].props.data;
    const second = buildLayers([b], frame, draw, "polygonal")[1].props.data;
    expect(second).toBe(first);
  });

  it("a recenter (origin move) invalidates the cache for the SAME batch object -- a fresh `data` reference, with recomputed values", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = batch("sh_a", 0);
    const before = buildLayers([b], frame, FIXED_DRAW, "polygonal")[0].props.data as number[][][][];
    frame.maybeRecenter(2_600_500, 1_200_500); // past the threshold; forces a recenter
    const after = buildLayers([b], frame, FIXED_DRAW, "polygonal")[0].props.data as number[][][][];
    expect(after).not.toBe(before);
    expect(before[0][0][0]).not.toEqual(after[0][0][0]);
  });

  it("a genuinely different batch object (e.g. a real refetch) never reuses another batch's cached geometry", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const first = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal")[0].props.data;
    const second = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal")[0].props.data; // a NEW object, same field values
    expect(second).not.toBe(first);
  });
});

/**
 * SH-P2 (`engine/GEOMETRY-POINTS-PREREGISTRATION.md` section 4; real shape: the engine's own
 * `lv95-point-batch`, decoded by the product `decodeBatch`). A point open gives one pickable
 * `ScatterplotLayer` per batch, id'd by `layerId`, and no `PathLayer` even when the style has an
 * outline. Its data is the six offset-relative positions in `partToRow`'s order; the radius is
 * `POINT_RADIUS_PX` (4) in pixels; the fill is the style's, passed through; the stroke exists only
 * when `outlineWidth > 0`, in pixels, in the outline's colour and width. The pick ceiling is counted
 * from `partCount`, never the row count.
 *
 * RECORDED MUTATION: build a `SolidPolygonLayer` for points (ignore `kind` in `buildLayers`). The
 * first `ScatterplotLayer` assertion then fails by name.
 *
 * Observed over `edbc0f3c` on the uncommitted tree of the shell commit: `a point batch gives one pickable ScatterplotLayer with the radius, fill and stroke rule, no PathLayer, and the ceiling counted in partCount (SH-P2)`
 * FAILED by name with the mutation applied, at `expect(layer).toBeInstanceOf(ScatterplotLayer)` (`expected SolidPolygonLayer{ …(6) } to be an instance of ScatterplotLayer`), then reverted.
 */
describe("buildLayers -- a point open (SH-P2)", () => {
  function p1(streamHandle: string, batchSeq: number): ResidentBatch {
    return decodeBatch(streamHandle, batchSeq, loadBatchFixture("lv95-point-batch"), "geometry", ENCODING_POINT, null, null);
  }

  it("a point batch gives one pickable ScatterplotLayer with the radius, fill and stroke rule, no PathLayer, and the ceiling counted in partCount (SH-P2)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = p1("sh_p", 2);

    const plain = buildLayers([b], frame, FIXED_DRAW, "point");
    expect(plain).toHaveLength(1);
    const layer = plain[0];
    expect(layer).toBeInstanceOf(ScatterplotLayer);
    expect(layer.id).toBe("sh_p:2");
    expect(layer.props.pickable).toBe(true);
    expect(POINT_RADIUS_PX).toBe(4);
    expect(layer.props.radiusUnits).toBe("pixels");
    expect(layer.props.getRadius).toBe(POINT_RADIUS_PX);
    expect(layer.props.getFillColor).toBe(FIXED_DRAW.fillColor); // the style's own array, not cloned
    expect(layer.props.stroked).toBe(false); // outlineWidth 0: no stroke

    // One datum per point, offset-relative, in partToRow's order (datum k is pick ordinal k).
    const data = layer.props.data as Array<[number, number]>;
    expect(data).toHaveLength(6);
    pointP1Positions().forEach(([x, y], k) => {
      expect(data[k]).toEqual([x - 2_600_000, y - 1_200_000]);
    });

    // An outline in the style gives a stroke on the same layer, in pixels, and never a PathLayer.
    const outlined = buildLayers([b], frame, { ...FIXED_DRAW, outlineColor: [17, 17, 17, 255], outlineWidth: 3 }, "point");
    expect(outlined).toHaveLength(1);
    expect(outlined.some((l) => (l as unknown) instanceof PathLayer)).toBe(false);
    expect(outlined[0].props.stroked).toBe(true);
    expect(outlined[0].props.lineWidthUnits).toBe("pixels");
    expect(outlined[0].props.getLineColor).toEqual([17, 17, 17, 255]);
    expect(outlined[0].props.getLineWidth).toBe(3);

    // The ceiling is `partCount`: a batch over it is refused; a batch with only its ROW count over it is not.
    const manyParts: ResidentBatch = { ...b, partCount: 16_777_216 };
    expect(() => buildLayers([manyParts], frame, FIXED_DRAW, "point")).toThrow(PickCeilingExceeded);
    const manyRows: ResidentBatch = { ...b, ids: { length: 16_777_216 } as unknown as BigUint64Array };
    expect(() => buildLayers([manyRows], frame, FIXED_DRAW, "point")).not.toThrow();
  });

  /**
   * SH-P2's cache rule: a point batch's `data` is cached per batch object and frame origin, as the
   * polygon path's is (`geometryForBatch`), so deck.gl's reference-only data diff skips regeneration
   * for an unchanged batch; a recenter recomputes it from the authoritative f64 positions.
   *
   * RECORDED MUTATION: delete the cache hit in `pointsForBatch` (always recompute). The reference
   * assertion then fails by name.
   *
   * Observed over `edbc0f3c` on the uncommitted tree of the shell commit: `a point batch's data is reference-stable at an unchanged origin and recomputed after a recenter (SH-P2, the cache rule)`
   * FAILED by name with the mutation applied, at `expect(second).toBe(first)` (`expected [ [ 0.1234567891806364, …(1) ], …(5) ] to be [ [ 0.1234567891806364, …(1) ], …(5) ] // Object.is equality`), then reverted.
   */
  it("a point batch's data is reference-stable at an unchanged origin and recomputed after a recenter (SH-P2, the cache rule)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = p1("sh_p", 0);
    const first = buildLayers([b], frame, FIXED_DRAW, "point")[0].props.data;
    const second = buildLayers([b], frame, FIXED_DRAW, "point")[0].props.data;
    expect(second).toBe(first);

    frame.maybeRecenter(2_600_500, 1_200_500); // past the threshold; forces a recenter
    const third = buildLayers([b], frame, FIXED_DRAW, "point")[0].props.data as Array<[number, number]>;
    expect(third).not.toBe(first);
    expect(third[0]).not.toEqual((first as Array<[number, number]>)[0]);
  });
});

/**
 * SH-L2 (`engine/GEOMETRY-LINES-PREREGISTRATION.md` section 4; real shape: the engine's own
 * `lv95-linestring-batch` and `lv95-multilinestring-batch`, decoded by the product `decodeBatch`). A
 * line open gives one pickable `PathLayer` per batch, id'd by `layerId`, and no `SolidPolygonLayer`:
 * width `LINE_WIDTH_PX` (2) in pixels, the style's fill colour passed through, rounded joints and caps,
 * CARTESIAN. Its data is one offset-relative path per part, in `partToRow`'s order (L-1's five rows,
 * ML-1's six parts). With an outline in the style a non-pickable casing comes first, id'd
 * `${layerId}-casing`, sharing the line's data and of width `LINE_WIDTH_PX + 2 * outlineWidth` in the
 * outline colour. The pick ceiling is counted from `partCount`, never the row count.
 *
 * RECORDED MUTATION: build a `SolidPolygonLayer` for lines (the line branch of `buildLayers` not taken,
 * so the batch falls to the polygon path). The first `PathLayer` assertion then fails by name.
 *
 * Observed over `26d4ccc0` on the uncommitted tree of the shell commit: `a line batch gives one pickable PathLayer with the pixel width, colour and rounding, no SolidPolygonLayer, a casing first only with an outline, and the ceiling counted in partCount (SH-L2)`
 * FAILED by name with the mutation applied, at `expect(layer).toBeInstanceOf(PathLayer)` (`expected SolidPolygonLayer{ …(6) } to be an instance of PathLayer`), then reverted.
 */
describe("buildLayers -- a line open (SH-L2)", () => {
  function l1(streamHandle: string, batchSeq: number): ResidentBatch {
    return decodeBatch(streamHandle, batchSeq, loadBatchFixture("lv95-linestring-batch"), "geometry", ENCODING_LINESTRING, null, null);
  }

  it("a line batch gives one pickable PathLayer with the pixel width, colour and rounding, no SolidPolygonLayer, a casing first only with an outline, and the ceiling counted in partCount (SH-L2)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = l1("sh_l", 2);

    const plain = buildLayers([b], frame, FIXED_DRAW, "line");
    expect(plain).toHaveLength(1);
    const layer = plain[0];
    expect(layer).toBeInstanceOf(PathLayer);
    expect(plain.some((l) => (l as unknown) instanceof SolidPolygonLayer)).toBe(false);
    expect(layer.id).toBe("sh_l:2");
    expect(layer.props.pickable).toBe(true);
    expect(LINE_WIDTH_PX).toBe(2);
    expect(layer.props.widthUnits).toBe("pixels");
    expect(layer.props.getWidth).toBe(LINE_WIDTH_PX);
    expect(layer.props.getColor).toBe(FIXED_DRAW.fillColor); // the style's own array, not cloned
    expect(layer.props.jointRounded).toBe(true);
    expect(layer.props.capRounded).toBe(true);
    expect(layer.props.coordinateSystem).toBe(COORDINATE_SYSTEM.CARTESIAN);

    // One path per part, offset-relative, in partToRow's order (datum k is pick ordinal k).
    const data = layer.props.data as Array<Array<[number, number]>>;
    expect(data).toHaveLength(5);
    lineL1Positions().forEach((positions, k) => {
      expect(data[k]).toEqual(positions.map(([x, y]) => [x - 2_600_000, y - 1_200_000]));
    });

    // An outline in the style adds the casing, first, non-pickable, wider by twice the outline width.
    const outlined = buildLayers([b], frame, { ...FIXED_DRAW, outlineColor: [17, 17, 17, 255], outlineWidth: 3 }, "line");
    expect(outlined).toHaveLength(2);
    const [casing, line] = outlined;
    expect(casing).toBeInstanceOf(PathLayer);
    expect(casing.id).toBe("sh_l:2-casing");
    expect(casing.props.pickable).toBe(false);
    expect(casing.props.widthUnits).toBe("pixels");
    expect(casing.props.getWidth).toBe(LINE_WIDTH_PX + 2 * 3);
    expect(casing.props.getColor).toEqual([17, 17, 17, 255]);
    expect(casing.props.data).toBe(line.props.data); // the same cached data
    expect(line.id).toBe("sh_l:2");
    expect(line.props.pickable).toBe(true);
    expect(line.props.getWidth).toBe(LINE_WIDTH_PX);
    expect(line.props.getColor).toBe(FIXED_DRAW.fillColor);
    // The casing's id never resolves to a batch: only the line does.
    expect(batchForLayerId([b], casing.id)).toBeUndefined();
    expect(batchForLayerId([b], line.id)).toBe(b);

    // A multilinestring batch gives one path per part: ML-1's six parts, so ordinals differ from rows.
    const ml = decodeBatch(
      "sh_m",
      0,
      loadBatchFixture("lv95-multilinestring-batch"),
      "geometry",
      ENCODING_MULTILINESTRING,
      null,
      null
    );
    const mlData = buildLayers([ml], frame, FIXED_DRAW, "line")[0].props.data as Array<Array<[number, number]>>;
    expect(mlData).toHaveLength(6);
    expect(mlData.map((path) => path.length)).toEqual([2, 3, 2, 2, 2, 4]);
    const flat = multilinestringMl1Positions().flat();
    flat.forEach((positions, k) => {
      expect(mlData[k]).toEqual(positions.map(([x, y]) => [x - 2_600_000, y - 1_200_000]));
    });

    // The ceiling is `partCount`: a batch over it is refused; a batch with only its ROW count over it is not.
    const manyParts: ResidentBatch = { ...b, partCount: 16_777_216 };
    expect(() => buildLayers([manyParts], frame, FIXED_DRAW, "line")).toThrow(PickCeilingExceeded);
    const manyRows: ResidentBatch = { ...b, ids: { length: 16_777_216 } as unknown as BigUint64Array };
    expect(() => buildLayers([manyRows], frame, FIXED_DRAW, "line")).not.toThrow();
  });

  /**
   * SH-L2c's cache rule: a line batch's `data` is cached per batch object and frame origin, as the
   * polygon path's is (`geometryForBatch`), so deck.gl's reference-only data diff skips regeneration for
   * an unchanged batch; a recenter recomputes it from the authoritative f64 positions.
   *
   * RECORDED MUTATION: delete the cache hit in `pathsForBatch` (always recompute). The reference
   * assertion then fails by name.
   *
   * Observed over `26d4ccc0` on the uncommitted tree of the shell commit: `a line batch's data is reference-stable at an unchanged origin and recomputed after a recenter (SH-L2c, the cache rule)`
   * FAILED by name with the mutation applied, at `expect(second).toBe(first)` (`expected [ [ …(2) ], [ [ …(2) ], …(2) ], …(3) ] to be [ [ …(2) ], [ [ …(2) ], …(2) ], …(3) ] // Object.is equality`), then reverted.
   */
  it("a line batch's data is reference-stable at an unchanged origin and recomputed after a recenter (SH-L2c, the cache rule)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const b = l1("sh_l", 0);
    const first = buildLayers([b], frame, FIXED_DRAW, "line")[0].props.data;
    const second = buildLayers([b], frame, FIXED_DRAW, "line")[0].props.data;
    expect(second).toBe(first);

    frame.maybeRecenter(2_600_500, 1_200_500); // past the threshold; forces a recenter
    const third = buildLayers([b], frame, FIXED_DRAW, "line")[0].props.data as Array<Array<[number, number]>>;
    expect(third).not.toBe(first);
    expect(third[0][0]).not.toEqual((first as Array<Array<[number, number]>>)[0][0]);
  });
});

describe("layerId / batchForLayerId", () => {
  it("round-trips a batch through its layer id", () => {
    const b = batch("sh_a", 7);
    expect(layerId(b)).toBe("sh_a:7");
    expect(batchForLayerId([b], "sh_a:7")).toBe(b);
    expect(batchForLayerId([b], "sh_a:8")).toBeUndefined();
  });
});

describe("buildLayers -- resolved draw parameters (NEXT-CUT.md P2)", () => {
  it("every batch's getFillColor is exactly the passed-in draw parameters", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const draw: ResolvedDrawParams = { fillColor: [10, 20, 30, 200], outlineColor: [0, 0, 0, 255], outlineWidth: 0 };
    const layers = buildLayers([batch("sh_a", 0), batch("sh_b", 3)], frame, draw, "polygonal");
    expect(asFillLayer(layers[0]).props.getFillColor).toEqual([10, 20, 30, 200]);
    expect(asFillLayer(layers[1]).props.getFillColor).toEqual([10, 20, 30, 200]);
  });

  it("passes the SAME array reference through untouched -- no per-batch or per-call reallocation (binding note 7)", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const draw: ResolvedDrawParams = { fillColor: [1, 2, 3, 4], outlineColor: [0, 0, 0, 255], outlineWidth: 0 };
    const layers = buildLayers([batch("sh_a", 0), batch("sh_b", 3)], frame, draw, "polygonal");
    // Reference equality, not merely value equality: this function must not clone `draw.fillColor`
    // per batch, or a caller memoizing it once per style change (`WorkingCanvas.tsx`) would still see
    // a fresh array reach deck.gl on every render.
    expect(asFillLayer(layers[0]).props.getFillColor).toBe(draw.fillColor);
    expect(asFillLayer(layers[1]).props.getFillColor).toBe(draw.fillColor);

    const againSameDraw = buildLayers([batch("sh_a", 0)], frame, draw, "polygonal");
    expect(asFillLayer(againSameDraw[0]).props.getFillColor).toBe(draw.fillColor);
  });
});

describe("buildLayers -- outline PathLayer (NEXT-CUT.md P5)", () => {
  const OUTLINE_DRAW: ResolvedDrawParams = {
    fillColor: [66, 133, 244, 180],
    outlineColor: [17, 17, 17, 255],
    outlineWidth: 3,
  };

  it("adds a second, distinctly-id'd layer per batch when outlineWidth > 0", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([batch("sh_a", 0), batch("sh_b", 3)], frame, OUTLINE_DRAW, "polygonal");
    expect(layers).toHaveLength(4); // 2 fill + 2 outline
    expect(layers.map((l) => l.id)).toEqual(["sh_a:0", "sh_a:0-outline", "sh_b:3", "sh_b:3-outline"]);
  });

  it("builds no outline layer at all when outlineWidth is exactly 0 -- never an invisible zero-width layer", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([batch("sh_a", 0)], frame, FIXED_DRAW, "polygonal");
    expect(layers).toHaveLength(1);
    expect(layers[0].id).toBe("sh_a:0");
  });

  it("the outline layer is a PathLayer, is never pickable, and carries the outline colour/width", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([batch("sh_a", 0)], frame, OUTLINE_DRAW, "polygonal");
    const outline = layers[1];
    expect(outline).toBeInstanceOf(PathLayer);
    expect(outline.props.pickable).toBe(false);
    expect((outline as PathLayer<Position[]>).props.getColor).toEqual([17, 17, 17, 255]);
    expect((outline as PathLayer<Position[]>).props.getWidth).toBe(3);
    expect((outline as PathLayer<Position[]>).props.widthUnits).toBe("pixels");
  });

  it("the fill layer stays pickable, unaffected by the outline layer's presence", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([batch("sh_a", 0)], frame, OUTLINE_DRAW, "polygonal");
    expect(asFillLayer(layers[0]).props.pickable).toBe(true);
  });

  it("the outline layer's id never collides with batchForLayerId's exact-match lookup -- fills only", () => {
    const b = batch("sh_a", 0);
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const layers = buildLayers([b], frame, OUTLINE_DRAW, "polygonal");
    const outlineId = layers[1].id;
    expect(outlineId).toBe("sh_a:0-outline");
    // The structural guarantee is `pickable: false` (never reachable from a real pick at all); this
    // is the redundant-insurance half this file's own `buildLayers.ts` comment names: even if an id
    // were ever handed to `batchForLayerId` by mistake, it still would not resolve to anything.
    expect(batchForLayerId([b], outlineId)).toBeUndefined();
    expect(batchForLayerId([b], layerId(b))).toBe(b);
  });
});

describe("toResolvedDrawParams (DrawParameters -> deck.gl's 0-255 RGBA accessor convention)", () => {
  it("reconstructs today's exact fixed default byte-for-byte", () => {
    // #4285f4 / 180 is buildLayers.ts's own pre-P2 fixed `getFillColor: [66, 133, 244, 180]`
    // (frontends/shell/src/style/document.ts's DEFAULT_STYLE_STATE doc comment has the hex math).
    expect(
      toResolvedDrawParams({ fillColor: "#4285f4", fillOpacity: 180 / 255, outlineColor: "#000000", outlineWidth: 0 })
    ).toEqual({
      fillColor: [66, 133, 244, 180],
      outlineColor: [0, 0, 0, 255],
      outlineWidth: 0,
    });
  });

  it("opacity 1.0 is alpha 255, opacity 0 is alpha 0", () => {
    expect(
      toResolvedDrawParams({ fillColor: "#ffffff", fillOpacity: 1, outlineColor: "#000000", outlineWidth: 0 })
        .fillColor[3]
    ).toBe(255);
    expect(
      toResolvedDrawParams({ fillColor: "#ffffff", fillOpacity: 0, outlineColor: "#000000", outlineWidth: 0 })
        .fillColor[3]
    ).toBe(0);
  });

  it("accepts uppercase hex too (defensive -- the shell's own producer only ever emits lowercase)", () => {
    expect(
      toResolvedDrawParams({ fillColor: "#AA3333", fillOpacity: 1, outlineColor: "#000000", outlineWidth: 0 })
        .fillColor
    ).toEqual([170, 51, 51, 255]);
  });

  it("outline colour converts the same way as fill colour, always at alpha 255 (no separate outline-opacity field)", () => {
    const result = toResolvedDrawParams({ fillColor: "#000000", fillOpacity: 0, outlineColor: "#112233", outlineWidth: 5 });
    expect(result.outlineColor).toEqual([17, 34, 51, 255]);
    expect(result.outlineWidth).toBe(5);
  });
});

describe("buildLayers -- a fill by category (milestone 4 PR B, section 2.3 (c))", () => {
  const FILL_MATCH = { column: "tag", cases: [{ when: "a", then: "#aa0000" }, { when: "b", then: "#0000bb" }], onNull: "#888888", onUnmatched: "#cccccc" };
  const state: StyleState = { ...DEFAULT_STYLE_STATE, fillOpacity: 0.5, fillMatch: FILL_MATCH };
  const style = parseStyleState(state);
  const drawOf = () => toResolvedDrawParams(resolveDrawParameters(state), style);
  /** What one value must draw as: the resolver's own answer for it, converted by the same function the product uses. */
  const colourOf = (value: string | null) => toResolvedDrawParams(style.resolve(value)).fillColor;
  const accessor = (layer: { props: { getFillColor?: unknown; getColor?: unknown } }, name: "getFillColor" | "getColor") =>
    layer.props[name] as (d: unknown, info: { index: number }) => number[];
  /** `base` with the attribute block of a decoded batch of `tags` as its tag column (the real decode over the helper's IPC). */
  function tagged(base: ResidentBatch, tags: Array<string | null>): ResidentBatch {
    const { ipc, encoding } = attributeBatchIpc(tags.map((_, i) => BigInt(i)), [{ name: "tag", kind: "utf8", values: tags }]);
    return { ...base, attributes: decodeBatch("sh_t", 0, ipc, "geometry", encoding, ["tag"], null).attributes };
  }
  const frame = () => {
    const f = new OffsetFrame(100);
    f.maybeRecenter(2_600_000, 1_200_000);
    return f;
  };
  const polygons = (): ResidentBatch => ({
    streamHandle: "sh_m",
    batchSeq: 0,
    ids: BigUint64Array.from([10n, 20n, 30n, 40n]),
    ...partsOfFeatures([
      [[[[2_600_000, 1_200_000], [2_600_004, 1_200_000], [2_600_004, 1_200_004], [2_600_000, 1_200_000]]], [[[2_600_100, 1_200_100], [2_600_101, 1_200_100], [2_600_101, 1_200_101], [2_600_100, 1_200_100]]]],
      [[[[2_600_200, 1_200_200], [2_600_201, 1_200_200], [2_600_201, 1_200_201], [2_600_200, 1_200_200]]]],
      [[[[2_600_300, 1_200_300], [2_600_301, 1_200_300], [2_600_301, 1_200_301], [2_600_300, 1_200_300]]]],
      [[[[2_600_400, 1_200_400], [2_600_401, 1_200_400], [2_600_401, 1_200_401], [2_600_400, 1_200_400]]]],
    ]),
    totalVertices: 20,
    attributes: null,
    filter: null,
  });

  // RECORDED MUTATION for PB-U3, applied alone: in `rowGroups` (canvas/matchGroups.ts) a non-null value that `Style.groupFor` gives as the Other group takes group 0, the first case.
  // Expected failure: the datum of an unlisted value (row 2, 'zzz') draws as the first case, not as Other.
  // OBSERVED AT 572bb917d93dd759196be47ddd218762abae1810: FAILED -- "PB-U3: each datum draws as Style.resolve gives its row's value, for polygons (a part reads its feature's row), points and lines; NULL is No value and an unlisted value is Other": AssertionError: polygon datum 3 (row 2, zzz): expected [ 170, +0, +0, 128 ] to deeply equal [ 204, 204, 204, 128 ]. Reverted after observing.
  // The same mutation also failed, in canvas/matchGroups.test.ts: OBSERVED AT 572bb917d93dd759196be47ddd218762abae1810: FAILED -- "PB-U10b: a match block gives the same groups as the full block of the same decode, and a block without the column, not-held and no block give every row Other": AssertionError: the groups of the full block: expected [ +0, 2, +0, 1, +0 ] to deeply equal [ +0, 2, 3, 1, +0 ]. Reverted after observing.
  it("PB-U3: each datum draws as Style.resolve gives its row's value, for polygons (a part reads its feature's row), points and lines; NULL is No value and an unlisted value is Other", () => {
    const rows = ["a", null, "zzz", "b"];
    const draw = drawOf();
    const polygon = buildLayers([tagged(polygons(), rows)], frame(), draw, "polygonal")[0];
    const partRows = [0, 0, 1, 2, 3];
    partRows.forEach((row, datum) => expect(accessor(polygon, "getFillColor")(undefined, { index: datum }), `polygon datum ${datum} (row ${row}, ${String(rows[row])})`).toEqual(colourOf(rows[row])));

    const pointBase = decodeBatch("sh_p", 0, loadBatchFixture("lv95-point-batch"), "geometry", ENCODING_POINT, null, null);
    const lineBase = decodeBatch("sh_l", 0, loadBatchFixture("lv95-linestring-batch"), "geometry", ENCODING_LINESTRING, null, null);
    const cycle = ["a", "b", null, "zzz"];
    for (const [base, kind, name] of [[pointBase, "point", "getFillColor"], [lineBase, "line", "getColor"]] as const) {
      const values = Array.from({ length: base.ids.length }, (_, i) => cycle[i % cycle.length]);
      const layer = buildLayers([tagged(base, values)], frame(), draw, kind)[0];
      for (let datum = 0; datum < base.partCount; datum++) {
        expect(accessor(layer, name)(undefined, { index: datum }), `${kind} datum ${datum} (${String(values[base.partToRow[datum]])})`).toEqual(colourOf(values[base.partToRow[datum]]));
      }
    }
    expect([colourOf(null), colourOf("zzz")], "No value and Other are not any case's colour").toEqual([[136, 136, 136, 128], [204, 204, 204, 128]]);
    for (const attributes of [null, "not-held"] as const) {
      const bare = buildLayers([{ ...polygons(), attributes }], frame(), draw, "polygonal")[0];
      expect(accessor(bare, "getFillColor")(undefined, { index: 0 }), `a batch with attributes ${String(attributes)} draws as Other`).toEqual(colourOf("zzz"));
    }
  });

  // RECORDED MUTATION for PB-U5, applied alone: in `fillProps` (canvas/buildLayers.ts) take the trigger as `++matchFillRevision` in place of `match.revision`.
  // Expected failure: a rebuild after ten pans carries a new trigger.
  // OBSERVED AT 572bb917d93dd759196be47ddd218762abae1810: FAILED -- "PB-U5: ten pans evaluate no accessor and leave every layer's update trigger as it was; a new style is a new trigger": AssertionError: the trigger after ten pans: expected { getFillColor: [ 17 ] } to deeply equal { getFillColor: [ 7 ] }. Reverted after observing.
  // The one-colour trigger (the correction of Amendment 20 item 4): the same mutation, applied alone over the staged tree that was then committed as ff01d91928e5fe8a414fba453a6277f19d659d6f, is OBSERVED AGAIN AT ff01d91928e5fe8a414fba453a6277f19d659d6f: FAILED -- "PB-U5: ten pans evaluate no accessor and leave every layer's update trigger as it was; a new style is a new trigger": AssertionError: the trigger after ten pans: expected { getFillColor: [ 17 ] } to deeply equal { getFillColor: [ 7 ] }. Reverted after observing.
  // The same mutation fails four tests in this file: OBSERVED AGAIN AT 95b6beb7: FAILED -- "PB-U5: ten pans evaluate no accessor and leave every layer's update trigger as it was; a new style is a new trigger" (as above), and three of PB-U12: "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for polygonal": AssertionError: deck.gl's view of the getFillColor change for polygonal: expected { matchToOneColour: true, …(4) } to deeply equal { matchToOneColour: true, …(4) } (diff: samePaintAgain expected false, received true); "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for point": AssertionError: deck.gl's view of the getFillColor change for point: expected { matchToOneColour: true, …(4) } to deeply equal { matchToOneColour: true, …(4) } (diff: samePaintAgain expected false, received true); "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for line": AssertionError: deck.gl's view of the getColor change for line: expected { matchToOneColour: true, …(4) } to deeply equal { matchToOneColour: true, …(4) } (diff: samePaintAgain expected false, received true). Reverted after observing.
  it("PB-U5: ten pans evaluate no accessor and leave every layer's update trigger as it was; a new style is a new trigger", () => {
    const draw = drawOf();
    let reads = 0;
    const counted = new Proxy(draw.match!.colours, { get: (target, key, receiver) => { if (typeof key === "string" && /^\d+$/.test(key)) reads += 1; return Reflect.get(target, key, receiver); } });
    const counting = { ...draw, match: { ...draw.match!, colours: counted } };
    const f = frame();
    const batches = [tagged(polygons(), ["a", null, "zzz", "b"])];
    const triggers: unknown[] = [];
    for (let pan = 0; pan < 10; pan++) {
      f.maybeRecenter(2_600_000 + pan * 500, 1_200_000);
      const layer = buildLayers(batches, f, counting, "polygonal")[0];
      triggers.push(layer.props.updateTriggers);
    }
    expect(reads, "colour reads made while building ten renders").toBe(0);
    expect(triggers[9], "the trigger after ten pans").toEqual({ getFillColor: [draw.match!.revision] });
    expect(new Set(triggers.map((t) => JSON.stringify(t))).size, "distinct triggers across the ten renders").toBe(1);
    expect(drawOf().match!.revision, "a style resolved again").not.toBe(draw.match!.revision);
    const oneColourTriggers: unknown[] = [];
    for (let pan = 0; pan < 10; pan++) {
      f.maybeRecenter(2_600_000 + pan * 500, 1_200_000);
      oneColourTriggers.push(buildLayers(batches, f, FIXED_DRAW, "polygonal")[0].props.updateTriggers);
    }
    const oneColour = oneColourTriggers[9] as { getFillColor?: unknown[] };
    expect(Object.keys(oneColour), "the accessors a one-colour fill triggers").toEqual(["getFillColor"]);
    expect(oneColour.getFillColor, "a one-colour fill's colour trigger").toHaveLength(1);
    expect([draw.match!.revision, drawOf().match!.revision].map((revision) => oneColour.getFillColor?.[0] === revision), "the one-colour trigger against two match revisions").toEqual([false, false]);
    expect(new Set(oneColourTriggers.map((t) => JSON.stringify(t))).size, "distinct triggers across ten pans under one colour").toBe(1);
  });

  const MATCH_B = { ...FILL_MATCH, cases: [{ when: "a", then: "#00aa00" }, { when: "b", then: "#0000bb" }] };
  const OTHER_state: StyleState = { ...state, fillMatch: MATCH_B };
  const ONE_COLOUR_STATE: StyleState = { ...state, fillMatch: null };
  const OTHER_COLOUR_STATE: StyleState = { ...ONE_COLOUR_STATE, fillColor: "#123456" };
  /** What the product draws for `s`: `WorkingCanvas.tsx`'s own conversion of the parsed style, a new match revision for each call. */
  const drawFor = (s: StyleState): ResolvedDrawParams => {
    const parsed = parseStyleState(s);
    return toResolvedDrawParams(parsed.resolve(null), parsed);
  };
  /** The shape of deck.gl's own change flags (`lib/layer-state.d.ts`, `ChangeFlags`), for the two members read below. */
  interface DeckChangeFlags {
    propsChanged: string | false;
    updateTriggersChanged: Record<string, true> | false;
  }
  /**
   * Whether deck.gl, given `next` as the update of `previous`, sees a change of the colour accessor `name`. It runs deck.gl's own
   * `_transferState` on the two real layer objects, which calls its `diffProps` (`compareProps` for the props, `diffUpdateTriggers` for
   * the triggers), and reads the change flags that comparison sets: the accessor's update trigger as changed, or the prop as changed.
   * `_ComponentState` is deck.gl's own; the layer is given no attribute manager, which needs a GPU device and which that comparison
   * only calls to invalidate the attribute a trigger names.
   */
  function deckSees(previous: Layer, next: Layer, name: string): boolean {
    const internal = new _ComponentState(previous);
    internal.resetOldProps();
    previous.internalState = Object.assign(internal, {
      changeFlags: { dataChanged: false, propsChanged: false, updateTriggersChanged: false, viewportChanged: false, stateChanged: false, extensionsChanged: false, propsOrDataChanged: false, somethingChanged: false },
    }) as never;
    next._transferState(previous);
    const flags = (next.internalState as unknown as { changeFlags: DeckChangeFlags }).changeFlags;
    return (flags.updateTriggersChanged !== false && flags.updateTriggersChanged[name] === true) || (typeof flags.propsChanged === "string" && flags.propsChanged.startsWith(`props.${name} `));
  }
  const cycleOf = (base: ResidentBatch): Array<string | null> => Array.from({ length: base.ids.length }, (_, i) => ["a", "b", null, "zzz"][i % 4]);
  const KINDS = [
    { kind: "polygonal", accessor: "getFillColor", batches: () => [tagged(polygons(), ["a", null, "zzz", "b"])] },
    {
      kind: "point",
      accessor: "getFillColor",
      batches: () => {
        const base = decodeBatch("sh_p", 0, loadBatchFixture("lv95-point-batch"), "geometry", ENCODING_POINT, null, null);
        return [tagged(base, cycleOf(base))];
      },
    },
    {
      kind: "line",
      accessor: "getColor",
      batches: () => {
        const base = decodeBatch("sh_l", 0, loadBatchFixture("lv95-linestring-batch"), "geometry", ENCODING_LINESTRING, null, null);
        return [tagged(base, cycleOf(base))];
      },
    },
  ] as const;

  // RECORDED MUTATION for PB-U12, applied alone: in `triggersOf` (canvas/buildLayers.ts) a one-colour fill's trigger is dropped, so that a one-colour layer carries no `updateTriggers` key (return `{}` when the trigger is the one-colour trigger).
  // Expected failure: the first step, a match to one colour, is not seen by deck.gl, for each of the three layer kinds; the other steps pass.
  // OBSERVED AT dfb96279f7531b27a29827be0e6bd0bf630bc9b5: FAILED -- "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for polygonal": AssertionError: deck.gl's view of the getFillColor change for polygonal: expected { matchToOneColour: false, …(4) } to deeply equal { matchToOneColour: true, …(4) }. Reverted after observing.
  // The same mutation failed the point and line cases the same way: OBSERVED AT dfb96279f7531b27a29827be0e6bd0bf630bc9b5: FAILED -- "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for point": AssertionError: deck.gl's view of the getFillColor change for point: expected { matchToOneColour: false, …(4) } to deeply equal { matchToOneColour: true, …(4) } and "PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for line": AssertionError: deck.gl's view of the getColor change for line: expected { matchToOneColour: false, …(4) } to deeply equal { matchToOneColour: true, …(4) }. Reverted after observing.
  // It also failed PB-U5's new fact: OBSERVED AT dfb96279f7531b27a29827be0e6bd0bf630bc9b5: FAILED -- "PB-U5: ten pans evaluate no accessor and leave every layer's update trigger as it was; a new style is a new trigger": AssertionError: the accessors a one-colour fill triggers: expected [] to deeply equal [ 'getFillColor' ]. Reverted after observing.
  it.each(KINDS)("PB-U12: deck.gl's own comparison sees a change of the colour accessor from a match to one colour, one colour to a match, a match to another match and one colour to another colour, for $kind", ({ kind, accessor, batches }) => {
    const f = frame();
    const held = batches();
    const layerOf = (draw: ResolvedDrawParams) => buildLayers(held, f, draw, kind)[0] as unknown as Layer;
    const seen = (before: StyleState, after: StyleState) => deckSees(layerOf(drawFor(before)), layerOf(drawFor(after)), accessor);
    const samePaint = (s: StyleState) => {
      const draw = drawFor(s);
      return deckSees(layerOf(draw), layerOf(draw), accessor);
    };
    expect(
      {
        matchToOneColour: seen(state, ONE_COLOUR_STATE),
        oneColourToMatch: seen(ONE_COLOUR_STATE, state),
        matchToOtherMatch: seen(state, OTHER_state),
        oneColourToOtherColour: seen(ONE_COLOUR_STATE, OTHER_COLOUR_STATE),
        samePaintAgain: samePaint(state) || samePaint(ONE_COLOUR_STATE),
      },
      `deck.gl's view of the ${accessor} change for ${kind}`
    ).toEqual({ matchToOneColour: true, oneColourToMatch: true, matchToOtherMatch: true, oneColourToOtherColour: true, samePaintAgain: false });
  });
});

describe("buildLayers -- the small layer of a look (Amendment 5 of the several-features form, part B item 3)", () => {
  // RECORDED MUTATION for "SF40: the small layer has the widths, outline and opacity of the drawn one": in `pickPartsLayer` (buildLayers.ts), after the shared spread, give the line another width (`getWidth: LINE_WIDTH_PX + 1`); applied apart: the point another radius.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- another line width: "line, outline 0: getWidth: expected 3 to deeply equal 2"; another point radius: "point, outline 0: getRadius: expected 5 to deeply equal 4". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF40: the small layer has the widths, outline and opacity of the drawn one", () => {
    const frame = new OffsetFrame(100);
    frame.maybeRecenter(2_600_000, 1_200_000);
    const draws: ResolvedDrawParams[] = [FIXED_DRAW, { ...FIXED_DRAW, fillColor: [10, 20, 30, 77], outlineColor: [9, 8, 7, 255], outlineWidth: 5 }];
    const cases = [
      ["line", ENCODING_LINESTRING, "lv95-linestring-batch", ["pickable", "coordinateSystem", "widthUnits", "getWidth", "jointRounded", "capRounded", "getColor"]],
      ["point", ENCODING_POINT, "lv95-point-batch", ["pickable", "coordinateSystem", "filled", "radiusUnits", "getRadius", "getFillColor", "stroked", "lineWidthUnits", "getLineColor", "getLineWidth"]],
    ] as const;
    for (const [kind, encoding, fixture, keys] of cases) {
      const b = decodeBatch("sh_s", 0, loadBatchFixture(fixture), "geometry", encoding, null, null);
      for (const draw of draws) {
        const drawn = buildLayers([b], frame, draw, kind).find((l) => l.id === layerId(b))!;
        const data = kind === "line" ? pathsForBatch(b, frame).paths : pointsForBatch(b, frame).points;
        const small = pickPartsLayer(kind, data, draw, () => true);
        expect(small.id).toBe(PICK_PARTS_ID);
        const of = (layer: Layer, key: string): unknown => (layer.props as unknown as Record<string, unknown>)[key];
        for (const key of keys) expect(of(small, key), `${kind}, outline ${draw.outlineWidth}: ${key}`).toEqual(of(drawn, key));
        expect(of(small, kind === "line" ? "getColor" : "getFillColor"), "the style's one colour, opacity included").toBe(draw.fillColor);
        expect(of(small, "data"), "the very positions of the drawn layer's").toBe(of(drawn, "data"));
      }
    }
  });
});
