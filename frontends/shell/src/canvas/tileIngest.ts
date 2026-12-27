// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { ResidentBatch } from "./decodeBatch";
import { EvictionPlan, planTileEviction, TileResidentSet } from "./tileResidentSet";
import { tileDistanceToPoint, TileGridFrame, TileKey } from "./tileGrid";
import type { TileKeyMembership } from "./tileGrid";
import { INITIAL_TILE_KEY, UNPLACED_ROWS_TILE_KEY } from "./tileGridConstants";
import type { TileGridLevel } from "./tileGridConstants";
import type { AuthoritativeBbox } from "./viewportBbox";
import { bboxesIntersect } from "./extent";

/** P5f complex-gate must-fix 3: the reserved-key set every `planTileEviction` call in this module
 * passes as `reservedTileKeys` -- a module-level singleton (never mutated) rather than allocated per
 * call, since it names the two keys with no grid position and never varies. */
const RESERVED_TILE_KEYS: ReadonlySet<string> = new Set([INITIAL_TILE_KEY, UNPLACED_ROWS_TILE_KEY]);

/**
 * Viewport-residency cut P3w item B: the candidate arm's own ingest DECISION, pulled out of
 * `WorkingCanvas.tsx`'s imperative handle into a pure, DI-free function -- the same testability
 * reason `applyStyleChange`/`admitAndResetStaleUiState` are pure functions in their own files
 * (`WorkingCanvas`'s real `Deck` construction needs a WebGL context jsdom does not provide, so
 * nothing that needs a live canvas can be unit-tested directly; everything that does NOT need one
 * lives here instead). `WorkingCanvas.tsx`'s own `pushTileBatch` method is a thin wrapper: decode,
 * call `ingestTileBatch`, `render()`.
 */

/** `tileGrid.ts`'s own `tileKeyToString` is one-way by design ("there is no `tileKeyFromString`;
 * nothing needs to parse this back") -- eviction ordering here is the one place that genuinely
 * does, since `TileResidentSet` only ever stores the STRING form. A local, minimal parse of that
 * same stable `"${row}:${col}"` format, not exported from `tileGrid.ts` itself.
 *
 * P5f complex-gate must-fix 3: fails loudly (throws) on anything that is not exactly two
 * finite-numeric, colon-separated parts -- before this fix, a non-`"row:col"` input (the reserved
 * `INITIAL_TILE_KEY`, `"initial-untiled-look"`, being the one that actually reached this in
 * practice) silently produced `{ row: NaN, col: undefined }`, and a `NaN` distance made
 * `planTileEviction`'s own `Array.prototype.sort` comparator return `false` for every comparison
 * involving it -- not a total order, so the sort's own result became engine-dependent (a
 * "comparator artifact"), observed as the reserved key's own tile evicting first, nondeterministically.
 * The real fix is `RESERVED_TILE_KEYS` above (this key is never handed to `planTileEviction`'s own
 * `distanceToViewCentre` callback, so this function is never actually called with it any more) --
 * this throw is the loud safety net for any OTHER caller that reaches this function with a genuinely
 * malformed key, so a future such bug fails fast instead of silently corrupting eviction order again. */
function parseTileKey(key: string): TileKey {
  const parts = key.split(":");
  const row = parts.length === 2 ? Number(parts[0]) : NaN;
  const col = parts.length === 2 ? Number(parts[1]) : NaN;
  if (!Number.isFinite(row) || !Number.isFinite(col)) {
    throw new Error(`parseTileKey: not a "row:col" tile key: ${JSON.stringify(key)}`);
  }
  return { row, col };
}

export interface TileGridContext {
  frame: TileGridFrame;
  level: TileGridLevel;
}

export interface TileBatchIngestResult {
  /** Rows/features this call actually admitted into `tileSet` -- `0` when every row was either a
   * cross-tile duplicate (item C) or trimmed away by the budget boundary (item D). */
  rowsAdmitted: number;
  duplicatesDropped: number;
  /** Tile keys evicted (farthest-from-view-centre first, `planTileEviction`'s own order) to make
   * room for this batch, if any. */
  evictedTileKeys: string[];
  /** True only when a row this set did not already hold was cut: evicting every evictable tile still could not make room for the rows it would add, so the batch was
   * trimmed to the remaining budget boundary rather than admitted whole (item D's own contract:
   * "accept up to the budget boundary" -- never the baseline's `ResidentVertexCeilingExceeded`
   * refusal, which this function never throws or references). */
  overBudget: boolean;
  /** True only when a trim cut at least one row, the caller's `viewBox` answered a box, and no cut row this set does not hold meets that box (each row's own extent; a row with no geometry does not count). `false` otherwise, including when no `viewBox` was given or it answered `null`: an unknown view is never told as outside. */
  cutOnlyOutsideView: boolean;
  /** Present where the batch was cut at `tileVertexLimit`; that cut alone never sets `overBudget`. */
  overTileLimit?: true;
  /** The dataset-lifetime union of every batch extent this tile set has ever admitted, unioned with
   * this batch's own extent -- mirrors `WorkingCanvas.tsx`'s own `fitAnchorRef` accumulation
   * (`tileGrid.ts`'s own top doc comment: "the same anchor `WorkingCanvas.tsx`'s `fitAnchorRef`
   * already accumulates"). Provided so a caller (`WorkingCanvas.tsx`) can feed it straight into that
   * same ref rather than this function reaching into React state itself. `null` only when this
   * batch AND every prior one carried no geometry at all. */
  unionedExtent: AuthoritativeBbox | null;
  /** Residency-debt cut 1b, entry 48 (a) third attempt, design item 1: the extent of THIS batch's
   * rows as actually admitted into `tileSet` -- post-trim (`toAdmit`, not the pre-trim `batch`
   * parameter) AND post-dedupe (`result.accepted`, which excludes any row `addBatch` dropped as a
   * cross-tile duplicate) -- `null` when nothing was admitted (every row was either trimmed away by
   * the budget boundary or deduped against an already-resident id). Computed from `result.accepted`
   * via the SAME injected `extentOfBatch` -- no second DECODE (the wire bytes are parsed into
   * `ResidentBatch` exactly once, above); this IS a second extent PASS, over the admitted rows only
   * (a second, smaller `min`/`max` scan of ring coordinates already held in memory, not a re-parse of
   * anything -- no perf claim attaches either way) -- rather than over the pre-trim `batch` --
   * `unionedExtent`/`fitAnchor` above stay unchanged (still computed from the pre-trim `batch`, the
   * dataset-lifetime anchor's own existing contract). The corrected reading `candidateArmSession.ts`
   * unions per batch to build `firstLookRunningExtent` -- protection derived from the batches
   * actually admitted under `INITIAL_TILE_KEY`, never from a terminal-time snapshot (the attempt
   * that finally holds up: see that module's own doc comments). */
  batchExtent: AuthoritativeBbox | null;
}

/**
 * The item-B/item-D ingest decision for one batch, tagged with the tile key its stream was issued
 * for: budget check (`planTileEviction`) BEFORE admission, apply any resulting eviction, trim the
 * batch to the remaining budget boundary if eviction alone could not make room, then admit via
 * `tileSet.addBatch` (which performs item C's own cross-tile dedupe internally, unconditionally).
 *
 * **The count (C-3's fix).** The check counts what the batch would add, not what it carries: a row whose id this set already holds (`TileResidentSet.ownerOf`) costs nothing, since `addBatch` drops it as a duplicate. The same count is the plan's `incomingVertices`; the plan counts each tile at what its eviction frees net of this batch's rows it owns, and is offered no tile that frees nothing, since evicting an owner makes its rows in this batch new again. After eviction the verdict is taken again on the rows with no owner, each owner read afresh, so the ceiling rests on the admission's own arithmetic. The trim gives a held row no cost, so the prefix breaks only at a row this set does not hold that does not fit; the rows after it, held or not, are cut, and `overBudget` is true only when a row this set does not hold is cut. Held rows are kept in the batch, not filtered out before it, because `addBatch` records a suppressor only for a held row it sees; a held row after the trim's cut is cut with it, as today, and the batch's tile is then marked partial. Before this fix the check counted every row as decoded, which let tiles go, trimmed held rows, marked tiles partial and raised the over-budget flag while the distinct data fitted (C-3).
 *
 * `grid` is `null` until `TileViewportStreamManager.establishGridFrame` has run at least once this
 * session (`WorkingCanvas.tsx`'s own `establishTileGridContext` call) -- eviction cannot be ordered
 * by distance without a frame/level to derive tile centres from. A batch arriving before that (should
 * not happen in practice: the very first stream IS what establishes the frame) still cannot be left
 * to silently exceed the ceiling, so it is trimmed to budget with no eviction attempted.
 */
export function ingestTileBatch(params: {
  tileSet: TileResidentSet;
  tileKey: string;
  batch: ResidentBatch;
  grid: TileGridContext | null;
  /** The current viewport's own protection membership -- forwarded unchanged to `planTileEviction`'s
   * own `viewportTileKeys` and to `TileResidentSet.evictTile`'s own `protectedTileKeys` cascade
   * backstop, read for `.has` and nothing else. A `ReadonlySet<string>` satisfies the shape, so a
   * caller holding a genuine set (every non-candidate path, and every test that passes one) is
   * unaffected; the candidate arm passes `tileGrid.ts`'s own `coverMembershipFor` predicate, which
   * answers for the whole cover at every zoom (entry 66 (b)). */
  viewportTileKeys: TileKeyMembership;
  viewCentre: { x: number; y: number };
  maxResidentVertices: number;
  priorExtent: AuthoritativeBbox | null;
  extentOfBatch: (batch: Pick<ResidentBatch, "parts">) => AuthoritativeBbox | null;
  unionBbox: (a: AuthoritativeBbox | null, b: AuthoritativeBbox | null) => AuthoritativeBbox | null;
  /** The view the user is shown, or `null` when it is not known. Called at most once, and only when a trim cut a row; read for `cutOnlyOutsideView` and nothing else. */
  viewBox?: () => AuthoritativeBbox | null;
  /** The most vertices `tileKey` itself may hold, applied before the budget check. */
  tileVertexLimit?: number;
}): TileBatchIngestResult {
  const { tileSet, tileKey, batch, grid, viewportTileKeys, viewCentre, maxResidentVertices } = params;

  let evictedTileKeys: string[] = [];
  let overBudget = false;
  // The key's own share first: the budget is then judged on what it left. A row already held costs nothing.
  let offered = batch;
  if (params.tileVertexLimit !== undefined) {
    const room = Math.max(0, params.tileVertexLimit - tileSet.tileVertexCount(tileKey));
    const shared = trimBatchToVertexBudget(batch, room, (i) => tileSet.ownerOf(batch.ids[i]) !== undefined);
    if (shared.ids.length < batch.ids.length) offered = shared;
  }
  const overTileLimit = offered !== batch;
  let toAdmit = offered;

  let incomingNew = 0;
  const heldByOwner = new Map<string, number>();
  for (let i = 0; i < offered.ids.length; i++) {
    const vertices = vertexCountOfRow(batch, i);
    const owner = tileSet.ownerOf(batch.ids[i]);
    incomingNew += owner === undefined ? vertices : 0;
    if (owner !== undefined) heldByOwner.set(owner, (heldByOwner.get(owner) ?? 0) + vertices);
  }
  const projected = tileSet.totalResidentVertices + incomingNew;
  if (projected > maxResidentVertices) {
    if (grid) {
      const netVertices = (k: string): number => tileSet.tileVertexCount(k) - (heldByOwner.get(k) ?? 0);
      const plan: EvictionPlan = planTileEviction({
        residentTileKeys: tileSet.residentTileKeys().filter((k) => netVertices(k) > 0),
        tileVertices: netVertices,
        viewportTileKeys,
        incomingVertices: incomingNew,
        currentTotalVertices: tileSet.totalResidentVertices,
        maxResidentVertices,
        distanceToViewCentre: (k) => tileDistanceToPoint(grid.frame, grid.level, parseTileKey(k), viewCentre),
        reservedTileKeys: RESERVED_TILE_KEYS,
      });
      // B1 (re-review, blocking): `TileResidentSet.evictTile`'s own cascade can now divert a
      // PROTECTED (current-viewport) suppressor away from eviction (marks it partial instead, never
      // blanks it) -- its true return value, not `plan.evict` itself, is what actually happened.
      // `evictedTileKeys` -- the counters a caller (`WorkingCanvas.tsx`'s `traceTileIngest`,
      // `residencyInstrument.ts`'s `recordResidencyEvictionsApplied`) reads -- must report that TRUE
      // list, never the candidate plan, or a protected-suppressor diversion would silently overcount.
      const actuallyEvicted: string[] = [];
      for (const key of plan.evict) {
        actuallyEvicted.push(...tileSet.evictTile(key, viewportTileKeys));
      }
      evictedTileKeys = actuallyEvicted;
      let unowned = 0;
      for (let i = 0; i < offered.ids.length; i++) {
        unowned += tileSet.ownerOf(batch.ids[i]) === undefined ? vertexCountOfRow(batch, i) : 0;
      }
      overBudget = tileSet.totalResidentVertices + unowned > maxResidentVertices;
    } else {
      // No frame yet to order eviction by -- nothing evictable is identified, so this degrades
      // straight to "truncate at budget" rather than ever exceeding the declared ceiling.
      overBudget = true;
    }
    if (overBudget) {
      const remaining = Math.max(0, maxResidentVertices - tileSet.totalResidentVertices);
      toAdmit = trimBatchToVertexBudget(offered, remaining, (i) => tileSet.ownerOf(batch.ids[i]) !== undefined);
    }
  }

  // Defect A (architect gate, blocking): a batch trimmed to the budget boundary is durably partial --
  // `toAdmit !== batch` iff `trimBatchToVertexBudget` above actually cut something (the untrimmed,
  // whole-batch case reassigns `toAdmit = batch` nowhere; it simply stays the parameter's own value).
  const trimmed = overBudget && toAdmit.ids.length < offered.ids.length;
  // Row 34, choice 1: judged after the trim and before `addBatch`, so `ownerOf` still reads the set as the trim read it. A cut row the set already holds is not missing from any view.
  let cutOnlyOutsideView = false;
  const view = trimmed ? params.viewBox?.() ?? null : null;
  if (view) {
    cutOnlyOutsideView = true;
    for (let i = toAdmit.ids.length; i < offered.ids.length; i++) {
      if (tileSet.ownerOf(batch.ids[i]) !== undefined) continue;
      const extent = params.extentOfBatch({ parts: [batch.parts[i]] });
      if (extent && bboxesIntersect(extent, view)) {
        cutOnlyOutsideView = false;
        break;
      }
    }
  }
  const result = tileSet.addBatch(tileKey, toAdmit, trimmed || overTileLimit);
  const unionedExtent = params.unionBbox(params.priorExtent, params.extentOfBatch(batch));
  // Entry 48 (a) third attempt, design item 1: `result.accepted` is exactly the rows this call
  // actually admitted (post-trim, post-dedupe) -- `null` when `addBatch` accepted nothing.
  const batchExtent = result.accepted ? params.extentOfBatch(result.accepted) : null;

  return {
    rowsAdmitted: result.accepted?.ids.length ?? 0,
    duplicatesDropped: result.duplicatesDropped,
    evictedTileKeys,
    overBudget,
    ...(overTileLimit ? { overTileLimit: true as const } : {}),
    cutOnlyOutsideView,
    unionedExtent,
    batchExtent,
  };
}

/** The sum of the ring lengths of row `row`'s parts: the arithmetic `addBatch` and the trim both use. */
function vertexCountOfRow(batch: ResidentBatch, row: number): number {
  let vertices = 0;
  for (const rings of batch.parts[row]) {
    for (const ring of rings) {
      vertices += ring.length;
    }
  }
  return vertices;
}

/**
 * The largest PREFIX of `batch` (by feature index -- the same "ids and parts built together, one
 * pass" discipline `decodeBatch.ts`'s own `ResidentBatch` doc comment names) whose cumulative vertex
 * count does not exceed `remainingVertices`. A feature is included only whole, with ALL of its
 * parts -- there is no per-vertex truncation of an individual polygon's own rings and no
 * per-part truncation of a feature, since a feature is `decodeBatch`'s own atomic unit (rule 2: "any
 * cull, chunk, sort or LOD [that] desyncs an ordinal from its identity" is the hazard building
 * `ids`/`parts`/`partToRow` together in one pass exists to avoid; slicing a `ResidentBatch` by
 * feature index preserves that pairing exactly, and `partToRow` stays a prefix because it is
 * non-decreasing). `remainingVertices <= 0` yields an empty batch, never a negative-length slice.
 *
 * `isHeld` (C-3's fix, optional): a row for which it answers true costs 0 in the prefix, since the set drops it as a duplicate; the prefix then breaks only at a row not held that does
 * not fit. Absent, every row costs its vertices, as before. The returned `totalVertices` is the sum of the kept rows' ring lengths, held rows included, not the prefix's cost.
 */
export function trimBatchToVertexBudget(batch: ResidentBatch, remainingVertices: number, isHeld?: (row: number) => boolean): ResidentBatch {
  let vertices = 0;
  let cost = 0;
  let count = 0;
  let partsKept = 0;
  while (count < batch.ids.length) {
    const featureVertices = vertexCountOfRow(batch, count);
    const rowCost = isHeld?.(count) ? 0 : featureVertices;
    if (cost + rowCost > remainingVertices) break;
    cost += rowCost;
    vertices += featureVertices;
    partsKept += batch.parts[count].length;
    count++;
  }
  return {
    streamHandle: batch.streamHandle,
    batchSeq: batch.batchSeq,
    ids: batch.ids.slice(0, count),
    parts: batch.parts.slice(0, count),
    partToRow: batch.partToRow.slice(0, partsKept),
    partCount: partsKept,
    totalVertices: vertices,
    // The kept rows are a prefix, so each is the decode pass's own row for its id: the block is carried unchanged, the same object (no copy; milestone 4 Amendment 3 item 2).
    attributes: batch.attributes,
    filter: batch.filter,
  };
}
