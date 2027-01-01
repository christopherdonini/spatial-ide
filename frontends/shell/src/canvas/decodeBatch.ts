// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { tableFromIPC, tableToIPC } from "apache-arrow";
import type { Table } from "apache-arrow";

import { isReadableAttributeType } from "../attributes/values";
import { emitDecodeLine } from "../diagnostics/stallTrace";
import { isResidencyInstrumentEnabled } from "../instrument/residencyInstrument";
import { isInstrumentedBuild } from "../isInstrumentedBuild";
import type { Filter } from "../skp/types";

/** ADR-010 rule 1's envelope tag, as `engine::envelope::BatchEnvelope` writes it. A batch whose
 * schema names a different frame is refused rather than rendered -- a bare buffer's only proof of
 * what space it is in lives here. */
export const EXPECTED_FRAME = "authoritative-project-crs";

export class UnexpectedFrameError extends Error {
  constructor(public readonly frame: string | undefined) {
    super(
      `batch schema names frame ${JSON.stringify(frame)}, expected ${JSON.stringify(EXPECTED_FRAME)} ` +
        "-- refusing rather than rendering an untagged or mistagged buffer (ADR-010 rule 1)"
    );
    this.name = "UnexpectedFrameError";
  }
}

/** The five geometry encodings the engine writes (ADR-034 Decision 2; the third is the points cut's,
 * `skp/0.10`, the fourth and fifth the lines cut's, `skp/0.11`), as the batch schema's
 * `geometry_encoding` key and `describe.geometry.encoding` both carry them. */
export const ENCODING_POLYGON = "geoarrow.polygon";
export const ENCODING_MULTIPOLYGON = "geoarrow.multipolygon";
export const ENCODING_POINT = "geoarrow.point";
export const ENCODING_LINESTRING = "geoarrow.linestring";
export const ENCODING_MULTILINESTRING = "geoarrow.multilinestring";

/** What an open draws: polygons (the polygon and multipolygon encodings), points, or lines (the
 * linestring and multilinestring encodings). */
export type GeometryKind = "polygonal" | "point" | "line";

/**
 * The kind an open's encoding draws as -- pure, and derived from the encoding string alone. The point
 * encoding is `point` and the two line encodings are `line`; every other value is `polygonal`, the
 * path that existed before the points cut, so that path is unchanged. A value the shell does not read
 * at all is still refused by `decodeBatch` (`UnexpectedEncodingError`) before any layer is built from
 * it.
 */
export function geometryKindOf(encoding: string): GeometryKind {
  if (encoding === ENCODING_POINT) return "point";
  if (encoding === ENCODING_LINESTRING || encoding === ENCODING_MULTILINESTRING) return "line";
  return "polygonal";
}

/**
 * A batch whose `geometry_encoding` is not the encoding this open fixed (`describe.geometry
 * .encoding`), or is none of the five encodings this shell reads. Refused rather than walked: a
 * multipolygon batch read as polygon rings is walked one nesting level short, misread, with no error
 * raised (ADR-034 Consequences). Its first two sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)); the third, which
 * lists the encodings, is the advisor's (ADV-2026-12-18-52 item 3), not the human's. It states the shell's own fact
 * only. A batch that names no encoding renders `undefined` in the first slot. Ordinary use does not reach this message:
 * the engine fixes the encoding at open, and every batch carries it (`engine/src/envelope.rs`). The attribute table's
 * source (`frontends/shell/src/table/tableSource.ts`) decodes its own stream's batches through this same check, so this
 * message can also be the table's refusal; there the batch is the table's, which the map never draws.
 */
export class UnexpectedEncodingError extends Error {
  constructor(
    public readonly batchEncoding: string | undefined,
    public readonly expectedEncoding: string
  ) {
    super(
      `This batch reports geometry encoding ${JSON.stringify(batchEncoding)}; the file was opened with encoding ${JSON.stringify(expectedEncoding)}.` +
        ` The map did not draw the batch because it could not safely interpret its geometry.` +
        ` The shell reads ${ENCODING_POLYGON}, ${ENCODING_MULTIPOLYGON}, ${ENCODING_POINT}, ${ENCODING_LINESTRING} and ${ENCODING_MULTILINESTRING}.`
    );
    this.name = "UnexpectedEncodingError";
  }
}

/**
 * A batch whose attribute columns are not exactly the list this open projects, in order, after `id` and the geometry column
 * (`attribute_columns` in the schema metadata, and the schema's own fields). Refused rather than read by position: a value read
 * under the wrong name is a wrong value (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md section 2.2 (c)). The text is the
 * human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). It states the shell's own fact only.
 */
export class UnexpectedProjectionError extends Error {
  constructor(
    public readonly expected: readonly string[],
    public readonly declared: string | undefined,
    public readonly fieldNames: readonly string[]
  ) {
    super(
      `Cannot read this batch safely. Its attribute list is ${declared ?? "(absent)"}, its fields are ${JSON.stringify(fieldNames)}, and this view requested ${JSON.stringify(expected)}. ` +
        `The lists do not match; the app will not guess which field is which from its position.`
    );
    this.name = "UnexpectedProjectionError";
  }
}

/**
 * The attribute columns of one batch, held as one named copy out of the IPC message (ADR-004: the message buffer is released
 * with the message). `data` is an Arrow IPC stream of those columns alone, whose row `i` is the row `i` of `ids`; `attributes/values.ts`
 * reads it and nothing else does. `kept` says which columns: `"projection"` is every column of the open, in the declared order, as
 * decoded; `"match"` is the one Colour-by column alone, which a batch past the attribute ceiling keeps (`limits.ts`), and `readRow`
 * gives such a batch as not-held. `rows` is `null` as decoded; a duplicate drop sets it to the source row of each kept row
 * (`tileResidentSet.ts`). `bytes` is `data.byteLength`, the figure `RESIDENT_ATTRIBUTE_MAX_BYTES` sums.
 */
export interface BatchAttributes {
  readonly names: readonly string[];
  readonly data: Uint8Array;
  readonly bytes: number;
  readonly rows: Int32Array | null;
  readonly kept: "projection" | "match";
}

const sameNames = (a: readonly string[] | null, b: readonly string[]): boolean => a !== null && a.length === b.length && a.every((n, i) => n === b[i]);

/** The batch's attribute columns, checked against the open's `projection` and copied; `null` when the open projects none. */
function copyAttributes(table: Table, geometryColumn: string, projection: readonly string[] | null): BatchAttributes | null {
  const expected = projection ?? [];
  const declared = table.schema.metadata.get("attribute_columns");
  let parsed: unknown = null;
  try {
    parsed = declared === undefined ? null : JSON.parse(declared);
  } catch {
    parsed = null;
  }
  const names = Array.isArray(parsed) && parsed.every((n) => typeof n === "string") ? (parsed as string[]) : null;
  const fieldNames = table.schema.fields.map((field) => field.name);
  if (!sameNames(names, expected) || !sameNames(fieldNames, ["id", geometryColumn, ...expected])) {
    throw new UnexpectedProjectionError(expected, declared, fieldNames);
  }
  if (projection === null) return null;
  for (const field of table.schema.fields.slice(2)) {
    if (!isReadableAttributeType(field.type)) {
      // The message: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4).
      throw new Error(`Cannot read attribute field ${JSON.stringify(field.name)}: the map does not support its type (${String(field.type)}).`);
    }
  }
  const data = tableToIPC(table.select([...projection]), "stream");
  return { names: [...projection], data, bytes: data.byteLength, rows: null, kept: "projection" };
}

/** One ring: its `[x, y]` vertices in the dataset's own CRS, f64. */
export type Ring = Array<[number, number]>;
/** One part: a polygon's rings. Ring 0 is the exterior; any further rings are holes. */
export type Part = Ring[];

/**
 * One decoded batch, resident until its stream is superseded or closed.
 *
 * `ids`, `parts` and `partToRow` are built together, in one pass, over the same row index -- never
 * reordered, culled, sorted or produced independently. That is rule 2's actual hazard ("any cull,
 * chunk, sort or LOD" desyncing an ordinal from its identity), and building them from one decode pass
 * is what makes desyncing them structurally hard rather than a discipline to remember.
 *
 * **A feature is one row and may have several parts** (ADR-034 Decision 5: parts never become rows).
 * deck.gl draws one datum per part and picks by datum index, so a pick ordinal names a part
 * (`partToRow` turns it back into a row); see `PICKING.md`.
 *
 * **A Point row is one part holding one single-position ring**: `parts[row] = [[[[x, y]]]]` in the
 * `parts[feature][part][ring]` order above, so `partToRow` is the identity, and `partCount` and
 * `totalVertices` both equal the row count. The type is unchanged.
 *
 * **A line is one part holding one path** (the lines cut, ADR-034 Decision 6): the part's only ring
 * is the path, its positions in order, and it is not closed. A LineString row is one part, so for a
 * linestring open `partToRow` is the identity. A MultiLineString row is one such part per linestring,
 * in the engine's order, so its pick ordinals differ from its row indices. `totalVertices` counts every
 * position of every path. The type is unchanged.
 */
export interface ResidentBatch {
  streamHandle: string;
  batchSeq: number;
  /** Authoritative stable identity (ADR-016 §7) -- never narrowed to `Number`. One per row. */
  ids: BigUint64Array;
  /** Authoritative f64 geometry per feature: `parts[feature][part][ring]` is an array of `[x, y]`
   * pairs in the dataset's own CRS. A Polygon row decodes as one part; a null geometry as none.
   * Never mutated, never sent to the GPU directly -- `offsetFrame.ts` derives a GPU-ready view from
   * this. */
  parts: Part[][];
  /** For each part, in feature-then-part order, the row (index into `ids` and `parts`) it belongs
   * to: the pick ordinal's map back to a feature. Non-decreasing, and `partToRow.length ===
   * partCount`. */
  partToRow: Int32Array;
  /** The number of parts in the batch: the number of deck.gl datums, so the pick-ordinal count that
   * `checkPickCeiling` bounds (ADR-010 rule 6). */
  partCount: number;
  totalVertices: number;
  /** The projected attribute columns, co-indexed with `ids` from the same decode pass (ADR-010 rule 2): the block `copyAttributes`
   * made, `null` when the open projects no column, or, when the block would pass `RESIDENT_ATTRIBUTE_MAX_BYTES` (`limits.ts`;
   * the geometry stays), the match column's block while a Colour-by column is current and `"not-held"` otherwise. REQUIRED: every site that rebuilds a batch must carry it (milestone 4 PR A, Amendment 3 item 5). */
  attributes: BatchAttributes | "not-held" | null;
  /** The filter the stream that delivered this batch was issued with (milestone 4 PR C, section 2.4 (c)): set in the decode call from the manager's `onBatch`, carried as the same object by
   * every rebuild, and read by the table's second scope and by the click's captured member. `null` when the stream was issued with none. REQUIRED, so every site that rebuilds a batch carries it. */
  filter: Filter | null;
}

/**
 * Decode one self-contained Arrow IPC batch (`engine::envelope::TaggedBatch`'s wire form) into a
 * `ResidentBatch`. Throws `UnexpectedFrameError` if the schema's `frame` metadata is not what rule
 * 1 requires, `UnexpectedEncodingError` if its `geometry_encoding` is not `expectedEncoding` (the
 * open's own, from `describe`) or is none of the five encodings the shell reads, `UnexpectedProjectionError` if its attribute
 * columns are not exactly `projection` (the open's set, `attributes/projection.ts`; `null` for none), and propagates a decode
 * error rather than returning a partial batch. `projection` and `filter` are REQUIRED, with no default.
 */
export function decodeBatch(
  streamHandle: string,
  batchSeq: number,
  ipcBytes: Uint8Array,
  geometryColumn: string,
  expectedEncoding: string,
  projection: readonly string[] | null,
  filter: Filter | null
): ResidentBatch {
  // The decode line's three clock reads and one call: an instrumented build with the instrument enabled only. A refused batch throws and writes none.
  const marked = isInstrumentedBuild() && isResidencyInstrumentEnabled();
  const t0 = marked ? performance.now() : 0;
  const table = tableFromIPC(ipcBytes);
  const frame = table.schema.metadata.get("frame");
  if (frame !== EXPECTED_FRAME) {
    throw new UnexpectedFrameError(frame);
  }
  const encoding = table.schema.metadata.get("geometry_encoding");
  if (
    (encoding !== ENCODING_POLYGON &&
      encoding !== ENCODING_MULTIPOLYGON &&
      encoding !== ENCODING_POINT &&
      encoding !== ENCODING_LINESTRING &&
      encoding !== ENCODING_MULTILINESTRING) ||
    encoding !== expectedEncoding
  ) {
    throw new UnexpectedEncodingError(encoding, expectedEncoding);
  }

  const idVector = table.getChild("id");
  if (!idVector) {
    throw new Error("batch carries no `id` column");
  }
  const geomVector = table.getChild(geometryColumn);
  if (!geomVector) {
    throw new Error(`batch carries no \`${geometryColumn}\` column`);
  }

  const attributes = copyAttributes(table, geometryColumn, projection);

  const n = table.numRows;
  const ids = new BigUint64Array(n);
  const parts: Part[][] = new Array(n);
  const partRows: number[] = [];
  let totalVertices = 0;

  const tLoop = marked ? performance.now() : 0;
  for (let i = 0; i < n; i++) {
    const rawId = idVector.get(i);
    // The engine's schema declares `id: UInt64 not null` -- a null here is a batch that violates
    // its own envelope, and `BigInt(null)` would silently become `0n`, a value indistinguishable
    // from a real id ADR-016 §7's uniqueness guarantee is supposed to rule out.
    if (rawId === null) {
      throw new Error(`batch row ${i} carries a null id, violating the declared \`id: UInt64 not null\` schema`);
    }
    ids[i] = typeof rawId === "bigint" ? rawId : BigInt(rawId as number);

    const featureParts: Part[] = [];
    const geometry = geomVector.get(i);
    if (geometry !== null && encoding === ENCODING_POINT) {
      // `geoarrow.point` rows are one `FixedSizeList<2, f64>` slot: `Array.from` reads its x and y
      // with their bits as stored, no arithmetic. One part holding one single-position ring.
      const [x, y] = Array.from(geometry as Iterable<number>);
      featureParts.push([[[x, y]]]);
      partRows.push(i);
      totalVertices += 1;
    } else if (geometry !== null && (encoding === ENCODING_LINESTRING || encoding === ENCODING_MULTILINESTRING)) {
      // A line is one part holding one path (the lines cut): a `geoarrow.linestring` row is a list of
      // vertices, so one part; a `geoarrow.multilinestring` row is a list of linestrings, one part
      // each. The branch is the batch's own encoding, checked above, never the data's shape.
      const sourceLines: Iterable<Iterable<Iterable<number>>> =
        encoding === ENCODING_MULTILINESTRING
          ? (geometry as Iterable<Iterable<Iterable<number>>>)
          : [geometry as Iterable<Iterable<number>>];
      for (const sourceLine of sourceLines) {
        const path: Ring = [];
        for (const vertex of sourceLine) {
          const [x, y] = Array.from(vertex);
          path.push([x, y]);
        }
        featureParts.push([path]);
        partRows.push(i);
        totalVertices += path.length;
      }
    } else if (geometry !== null) {
      // `geoarrow.polygon` rows are a list of rings (one part); `geoarrow.multipolygon` rows are a
      // list of parts, each a list of rings. The level count is the batch's own encoding, checked
      // above, never guessed from the data.
      const sourceParts: Iterable<Iterable<Iterable<Iterable<number>>>> =
        encoding === ENCODING_MULTIPOLYGON
          ? (geometry as Iterable<Iterable<Iterable<Iterable<number>>>>)
          : [geometry as Iterable<Iterable<Iterable<number>>>];
      for (const sourcePart of sourceParts) {
        const rings: Part = [];
        for (const ring of sourcePart) {
          // `ring` is a List<FixedSizeList<2>> slice; iterating it yields one length-2 leaf Vector
          // per vertex. `.toJSON()` on the ring only shallow-converts the outer container -- each
          // vertex stays a Vector unless flattened here explicitly, which is why this reads each
          // leaf Float64 pair via `Array.from` rather than trusting a single `.toJSON()` call.
          const points: Ring = [];
          for (const vertex of ring) {
            const [x, y] = Array.from(vertex);
            points.push([x, y]);
          }
          rings.push(points);
          totalVertices += points.length;
        }
        featureParts.push(rings);
        partRows.push(i);
      }
    }
    parts[i] = featureParts;
  }
  if (marked) emitDecodeLine(streamHandle, batchSeq, t0, tLoop, performance.now());

  return {
    streamHandle,
    batchSeq,
    ids,
    parts,
    partToRow: Int32Array.from(partRows),
    partCount: partRows.length,
    totalVertices,
    attributes,
    filter,
  };
}
