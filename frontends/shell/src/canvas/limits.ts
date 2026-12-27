// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { keepMatchColumn } from "../attributes/values";
import type { ResidentBatch } from "./decodeBatch";

/**
 * Declared capacity ceilings (ADR-010 rule 6: "declared, not discovered"). A ceiling with no number
 * is not declared, so the values live here and are asserted at the point they could be exceeded --
 * never merely stated in prose.
 */

/**
 * deck.gl's pick index is 24-bit: 16,777,215 picking indices per layer, and past it
 * `encodePickingColor`/`decodePickingColor` truncate to a **wrong-but-plausible index with nothing
 * raised** (ADR-010 rule 6, read from deck.gl 9.3.7 source, and again with the same count from
 * 9.3.9, which the lockfile pins).
 *
 * **The ceiling is counted in parts, not features** (ADR-034 Decision 6): one deck.gl datum is one
 * polygon part and the pick index is the datum index, so a multi-part feature uses one index per
 * part. For a point open one datum is one point, so the ceiling counts points (a point row is one
 * part), and for a line open one datum is one line part (a LineString row is one part, a
 * MultiLineString row one per linestring). `checkPickCeiling` is called with a batch's `partCount` at both product sites
 * (`buildLayers.ts`, `residentSet.ts`).
 *
 * **Sharding strategy, declared before it is approached:** one deck.gl layer per resident batch
 * (`ResidentBatch`). A batch is bounded by the data plane's `MAX_FRAME_BYTES` (16 MiB), so per-layer
 * part counts sit orders of magnitude below this ceiling by construction. A batch that would
 * exceed it anyway is refused and not rendered -- see `checkPickCeiling`.
 */
export const DECKGL_PICK_INDEX_CEILING = 16_777_215;

/**
 * Bounds the cost of rule 2's own requirement: keeping the authoritative f64 lookup table resident
 * doubles coordinate memory against f32-only rendering. This is the resident-vertex ceiling across
 * every batch of every live stream in the shell, not per-batch. **Candidate arm** (the default, as
 * of RELEASE-0.1 item 7, 2026-09-07, DECISIONS-PENDING entry 52 = (a) applying ADR-028, Accepted
 * 2026-09-02 -- `DEFAULT_RESIDENCY_ARM` is `"candidate"`; only a dev-gated `setResidencyArm`
 * call can select baseline instead, see `residency/residencyArm.ts`): past it, distance-ordered
 * eviction keeps the resident set under this same ceiling and the shell shows a declared
 * partial-view status instead of a refusal (`residencyStatus.ts`). **Baseline arm** (selectable in
 * dev only; the discharged interim, ADR-011 gate 8, met 2026-09-02, discharged by ADR-028): past
 * it the shell stops accepting further batches
 * for that stream, cancels it, and shows a visible typed refusal naming this constant -- no silent
 * eviction, no partial view presented as complete. The ceiling value itself is unchanged, only what
 * happens at it differs by arm.
 *
 * **Open, unmeasured cost (2026-09-02 reviewer finding, viewport-residency P9):** the candidate
 * arm's per-tile render-layer cache (`buildLayers.ts`'s `geometryCache`) retains a THIRD `[x, y]`
 * copy per cached resident vertex -- the authoritative f64 array above, this file's own f32-render
 * doubling, and now the cache's own retained local-coordinate copy -- for as long as each batch
 * stays resident. Bounded by this same ceiling via the cache's `WeakMap` keying (it cannot grow
 * past the resident set independently), but the actual heap delta this adds at the ceiling is not
 * measured anywhere in this cut. Named debt, not silently folded into "doubles" above.
 *
 * **Open, unmeasured cost (MP-1, ADR-034 Decision 6):** `ResidentBatch.parts` adds one array level
 * per feature (a Polygon is one part), and `partToRow` is one `Int32Array` entry per part, resident
 * with the batch. Their heap cost at this ceiling is not measured anywhere in this cut. The
 * vertex ceiling itself counts vertices and is unchanged.
 *
 * **Points (the points cut):** a point counts one vertex against this ceiling. Each point row still
 * decodes to its own part array (one part, one single-position ring, `decodeBatch.ts`), so a point
 * open carries three small array levels per vertex on top of the coordinate pair. That per-point heap
 * cost is **unmeasured** and disclosed here as such, not folded into the ceiling.
 *
 * **Lines (the lines cut, SH-L7):** a line counts every position of every path as one vertex. Each line
 * part decodes to its own part array (one part holding one path ring, `decodeBatch.ts`), and
 * `buildLayers.ts` derives a second per-part path array for the cached layer data, so a line open
 * carries per-part arrays on top of the coordinate pairs. A style with an outline also draws a casing
 * from the same cached paths, so each vertex crosses to the GPU a second time. Those costs, the
 * per-part arrays' heap and the casing's second GPU copy of each vertex, are **unmeasured** and
 * disclosed here as such, not folded into the ceiling.
 */
export const MAX_RESIDENT_VERTICES = 2_000_000;

/**
 * The declared part of `MAX_RESIDENT_VERTICES` from which the candidate arm counts the render budget as used (ADR-010 rule 6:
 * "declared, not discovered"). Two functions compare with it, each its own sum:
 *  - `hasHeadroom` (`residency/candidateArmSession.ts`): the vertices of ALL resident tiles. While the over-budget flag is up, a
 *    plan asks for tiles only strictly BELOW this part.
 *  - `applyTileViewportContext` (`canvas/WorkingCanvas.tsx`): the vertices of the tiles the plan PROTECTS. A tile cut at the
 *    budget, in view, keeps the flag up only AT or ABOVE this part. The unplaced rows are left out of that sum.
 * One value for both: all resident tiles never hold less than the protected ones, so a plan that keeps the flag up for a cut
 * tile has no headroom either. `0.9` is a DECLARED choice, not a derived or measured one: the margin against the
 * re-scan/trim/cancel thrash that the comment at `hasHeadroom` in the session's `residency` accessor describes.
 */
export const HEADROOM_REFETCH_FRACTION = 0.9;

/** The most vertices the rows under `UNPLACED_ROWS_TILE_KEY` may take, half of `MAX_RESIDENT_VERTICES` (ADR-010 rule 6: declared, not measured).
 * A share of their own because they are never let go for room: the tiles and the first look keep the rest. */
export const MAX_UNPLACED_ROWS_VERTICES = 1_000_000;

/**
 * The copied attribute bytes (`ResidentBatch.attributes.bytes`) the resident batches of either arm may hold in all (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md
 * section 2.2 (d), OPEN-12 (a)). A batch that would pass it keeps its geometry and is marked `attributes: "not-held"` -- no refusal, no eviction, and the vertex
 * ceiling above is untouched. The sum counts `bytes` only; the row map and `partToRow` are not attribute data and are not summed.
 *
 * A batch that passes it while a match column is current (section 2.3, OPEN-20 (a)) keeps that one column instead
 * (`BatchAttributes.kept` is `"match"`): its bytes are in the sum, and **no byte bound of its own limits them**, so the declared
 * figure can be passed by the kept columns of many batches. That bound is not measured here.
 */
export const RESIDENT_ATTRIBUTE_MAX_BYTES = 268_435_456;

/** The attribute bytes the given resident batches hold, a match block's included: zero for a batch with no block or a not-held one. */
export function residentAttributeBytes(batches: readonly ResidentBatch[]): number {
  return batches.reduce((sum, b) => sum + (b.attributes === null || b.attributes === "not-held" ? 0 : b.attributes.bytes), 0);
}

/** `batch` itself while its attribute bytes, added to the `heldBytes` already resident, stay within the ceiling; else the same batch
 * with the one column `matchColumn` kept (a match block), or marked not-held when `matchColumn` is null or the block has no such column.
 * A block that is already a match block is returned as it is. */
export function withinAttributeCeiling(batch: ResidentBatch, heldBytes: number, matchColumn: string | null): ResidentBatch {
  const block = batch.attributes;
  if (block === null || block === "not-held" || block.kept === "match" || heldBytes + block.bytes <= RESIDENT_ATTRIBUTE_MAX_BYTES) return batch;
  const kept = matchColumn === null ? null : keepMatchColumn(block, matchColumn);
  return { ...batch, attributes: kept ?? "not-held" };
}

/** `n` as plain digits with a comma every three digits, fixed: never the machine's locale. */
function withThousandsCommas(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Both sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)). The ceiling is rendered
 * from `DECKGL_PICK_INDEX_CEILING` with a comma every three digits, fixed, never the machine's locale
 * (ADV-2026-12-18-52 item 4). Ordinary use does not reach this message: a batch is bounded by the data plane's
 * `MAX_FRAME_BYTES` (16 MiB), far below this many parts. On the baseline arm (dev only) `ResidentSet.addBatch` refuses
 * the batch before adding it, so it is not drawn, and the message reaches `onCanvasRefusal`; on the candidate arm
 * `buildLayers` throws inside `render()` before any layer update, and the message does not reach `onCanvasRefusal`.
 */
export class PickCeilingExceeded extends Error {
  constructor(public readonly pickOrdinalCount: number) {
    super(
      `This batch contains ${pickOrdinalCount} points and geometry parts in total.` +
        ` The map can identify at most ${withThousandsCommas(DECKGL_PICK_INDEX_CEILING)} per batch, so this batch was not drawn.`
    );
    this.name = "PickCeilingExceeded";
  }
}

/** `pickOrdinalCount` is a batch's `partCount`: one pick ordinal per polygon part, per line part or
 * per point, never the feature count (a multi-part feature uses several). */
export function checkPickCeiling(pickOrdinalCount: number): void {
  if (pickOrdinalCount > DECKGL_PICK_INDEX_CEILING) {
    throw new PickCeilingExceeded(pickOrdinalCount);
  }
}

export class ResidentVertexCeilingExceeded extends Error {
  constructor(public readonly attemptedTotal: number) {
    super(
      `accepting this batch would carry ${attemptedTotal} resident vertices, above the declared ` +
        `ceiling of ${MAX_RESIDENT_VERTICES} (MAX_RESIDENT_VERTICES) -- the stream is cancelled ` +
        `rather than silently evicting or tiling`
    );
    this.name = "ResidentVertexCeilingExceeded";
  }
}

/** Which declared ceiling an error is, by its class, for the condition store's typed code (milestone 5 section 2.2: `canvas.vertex_ceiling` or `canvas.pick_ceiling`, never read from the message). */
export type CeilingKind = "vertex-ceiling" | "pick-ceiling";

/** The ceiling kind of `e`, or `null` when `e` is neither declared ceiling. */
export function ceilingKindOf(e: unknown): CeilingKind | null {
  if (e instanceof ResidentVertexCeilingExceeded) return "vertex-ceiling";
  if (e instanceof PickCeilingExceeded) return "pick-ceiling";
  return null;
}
