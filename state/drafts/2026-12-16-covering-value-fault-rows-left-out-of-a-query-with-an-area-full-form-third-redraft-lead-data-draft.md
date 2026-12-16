COVERING THIRD REDRAFT: drafted; EMPTY-PART SHAPES ON MAIN all refused by reading; ALL-FIRST-KIND FILE bounded by reading; OPEN POINTS 3; CEILING 974 lines over 4 files

## 1. The form, whole

Path: governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md

````markdown
# The covering-value fault: rows left out of a query with an area (preregistration, full form)

- **File:** `governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md`
- **PLAN node:** `covering-value-fault-rows-left-out-of-a-query-with-an-area` (S2, a fault a user can meet; ADV-2026-12-06-18 item 1).
- **Authority:**
  - ADV-2026-12-16-14, items 1 to 7 (committed with open point 1's default once items 2 to 6 are entered; the rule narrowed once more; P0-2's three shapes; CV-12's MultiPolygon row; the file whose every box is of the first kind; the ceiling; the order);
  - ADV-2026-12-16-09, items 1 to 12 (the redraft stands with changes; no skip; the rule narrowed to null or empty geometry, and narrowed again by ADV-2026-12-16-14 item 2);
  - ADV-2026-12-16-16, item 8 (this piece does not wait for the C-3 seam test);
  - ADV-2026-12-16-03, items 1 to 11 (keep for the map; the exports keep today's clause);
  - ADV-2026-12-16-10, item 4 point 3 (the C-3 node's reading comes first among the readings);
  - ADV-2026-12-06-02, item 4 (read 1: the budget check counts a batch before its duplicates are dropped);
  - ADV-2026-12-06-18, items 1, 2, 3 and 5;
  - ADV-2026-12-16-02, items 3 and 4; ADV-2026-12-06-09, item 3; ADV-2026-12-05-52 (as the first draft cited them);
  - ADV-2026-11-29-06, item 2 (the posture sentences);
  - ADV-2026-11-18-02, item 2 (grounds: architecture).
- **Drafted by:** lead-data, as a draft only, read at main 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d, and, for the third redraft's added reads, at main 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094. Every decision in it is a draft that the gates check.
- **Form:** full, with both form gates and both build gates (ADV-2026-12-16-03 item 11). Under AUTONOMY §21a a property under test changes (the campaign's P1 and P3 oracles, §4 O-2), and §25 (e) applies.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Committed when** ADV-2026-12-16-14's items 2 to 6 are entered, with the second redraft's open point 1 closed by its default (ADV-2026-12-16-14 item 1). The advisor sees the form's matters again before the form gates only for: the KNOWN-LIMITATIONS words (Order, §11); ADV-2026-12-16-09 item 3's fallback, if P0-3 takes it (§2.2, §3); a shape of P0-2 that main reads (§3; ADV-2026-12-16-14 item 3); R0 past its bound (§3). A form gate's finding that §2.3's file whose every box is of the first kind needs a bound before the build goes to the advisor with its words before anything is built (ADV-2026-12-16-14 item 5).
- **Order (ADV-2026-12-16-14 item 7):** the form's commit; then P0 (§3), R0 included, on main at that commit; then the advisor's words for main's KNOWN-LIMITATIONS on P0-2 and P0-3 (§11), with any amendment that P0's outcome calls for under §3's table; then the form gates; then the build; then the build gates and R6.
- **Pins:**
  - main at 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094 (the third redraft's reads, marked (r3));
  - main at 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d (the second redraft's reads, marked (r2));
  - main at 069d5944b975b22b2886967f54758f184296d7fa (the first redraft's reads, marked (r));
  - the probe's report, `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md` (the probe at e6f0d361);
  - lead-data's read, `state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md`;
  - the architect's narrow read, `state/consults/2026-12-16-covering-value-fault-redraft-term-and-split-architect-narrow-read.md`;
  - the architect's reading of C-3, `state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md`, its section 4.
- **Why a new file:** no form holds this node.
- **Out of scope:**
  - `release/v0.2`. Its KNOWN-LIMITATIONS item is a piece of its own, drafted apart (ADV-2026-12-16-03 item 10). Whether v0.2 carries the fix is the human's.
  - `protocol/`, `frontends/` and `kernel/` are not changed.
- **Rule (00):** left for the custodian.

## §0. Disclosure: facts and hypotheses

Facts read at 65b83a1b are marked (r3). Facts read at 48bd4cd3 are marked (r2). Facts read at 069d5944 are marked (r). Facts carried from the first draft's read at 16d1a1e1 are marked (c).

**D-1 (r, r2). One clause, four arms, one caller.** `Dataset::build_sql` in `engine/src/stream.rs` writes the covering-bbox clause as four comparisons joined by AND, in four arms:
- the row-group seam's ranges arm;
- the row-group fallback;
- the index-narrowed arm;
- the plain arm, which is the product's (`FilterPlan::ScanOnly`, and the index's empty or too-fragmented fall-through).

Its only caller is `stream_inner`. Seven plan literals reach that:
- `stream_with_cancel`, and `stream` through it;
- `stream_projected_with_cancel`;
- `StreamPlan::for_publish`, used by `stream_for_publish`;
- `stream_indexed_experimental`;
- `stream_budgeted_experimental`;
- `stream_rowgroup_pruned_experimental`;
- `stream_rowgroup_pruned_budgeted_experimental`.

`produce` binds the view's xmax, xmin, ymax and ymin, in that order. The covering columns appear only in WHERE.

**D-2 (r). The publish entry is the export routes' only engine entry.**
- `StreamPlan::for_publish` is the only plan with `RowOrdering::ByIdentityAscending`.
- `stream_for_publish`'s product caller is the kernel's publish operation in `kernel/src/publish/mod.rs`, which serves both the shell's Current view export and `publish-bundle --bbox`.
  - The shell builds its query in `PublishScope::to_query` (`frontends/shell/src-tauri/src/publish.rs`).
  - `publish-bundle --bbox` builds its query in `run_inner` (`kernel/src/bin/publish-bundle.rs`).
- The map entries are reached through the kernel's `open_engine_stream` (`kernel/src/lib.rs`): with a projection it calls `stream_projected_with_cancel`, and without one `stream_with_cancel`.

**D-3 (r, c). The open reads no covering value to judge it.**
- `judge_covering` checks paths by name.
- `sanity_check` in `engine/src/dataset.rs` returns NotChecked early when no format rule applied, which was the probe's case.
- Its value reads, `covering_statistics` and `covering_sample`, are aggregates (c).
- On the session-ordinal tier the open does no whole-file read: ADMISSION-PREREGISTRATION boundary 6 and G-A1 (c).

**D-4. The probe at e6f0d361:** one untracked engine test, no app. Files B, A and N opened Ok, with the covering kept and sanity NotChecked. Every stream ended with a clean None.
- File B: the zeros row was left out of q2, q3 and q5, and streamed into q6 at the origin. The swapped-x row was left out by the cut. The inward row was left out by the margin-only area.
- File A: the struct-NULL row and the xmin-NULL row were left out of every area query.
- File N: the NaN row was streamed by q2 and by q4, where it does not meet the area, and left out by q3 and q5.

**D-5 (r, r2, r3). Every empty or unreadable geometry that a stream reads stops it by name.** In `engine/src/wkb.rs`:
- an empty Polygon ("zero rings") and an empty MultiPolygon or MultiLineString ("zero parts") are refused;
- so are a line with fewer than 2 positions and a Point with a NaN coordinate (`PointBuilder::push_wkb`);
- a zero-length blob is refused in `Reader::new`;
- a ring with fewer than 4 positions or not closed is refused;
- a wrong type, EWKB flags and trailing bytes are refused.

The three shapes of ADV-2026-12-16-14 item 3, by reading (r3):
- **A MultiPolygon of two empty parts**, under the MultiPolygon encoding: `MultiPolygonBuilder::push_wkb` reads the part count (2), then part 0's byte order and type (3), then `MultiPolygonBuilder::push_part` refuses its ring count of 0 (part 0 has zero rings). Under the Polygon encoding, `PolygonBuilder::push_wkb` refuses type 6 by type.
- **A Polygon of three empty rings**, under the Polygon or the MultiPolygon encoding: `PolygonBuilder::push_wkb` (or `MultiPolygonBuilder::push_part`) reads the ring count (3), then `read_ring` refuses ring 0's position count of 0 (fewer than 4).
- **A MultiPoint that holds one empty Point:** no encoding of this build reads WKB type 4. `READABLE_GEOMETRY_TYPES` in `engine/src/geoarrow.rs` does not name MultiPoint, so `encoding_for_declared_types` refuses a declared MultiPoint at the open. Under the Point encoding, `PointBuilder::push_wkb` refuses type 4 by type, before any coordinate is read; the unit test `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` covers type 4. Every other builder's type check refuses it too.
- A MultiLineString part with no positions is refused by `read_line` (fewer than 2).

A null geometry is refused by `binary_value` in `engine/src/stream.rs`. Each refusal is an `EngineError::Wkb`, raised in `produce` through `GeometryBuilder::push_wkb`, and the stream ends at that row. This is what KNOWN-LIMITATIONS item 31 states.

**D-6 (r, r3). The shortest WKB any of this build's encodings decodes is a Point: 21 bytes** (1 + 4 + 16).
- Every other decodable row is longer: a LineString at least 41 bytes, a MultiLineString at least 50, a Polygon at least 77, a MultiPolygon at least 86.
- An empty Polygon, MultiPolygon, LineString or MultiLineString is 9 bytes.
- A MultiPolygon or MultiLineString with a single empty part is 18 bytes; with two empty parts, 27 bytes (r3).
- A Polygon of one, two or three empty rings is 13, 17 or 21 bytes (r3).
- An empty Point is 21 bytes. A MultiPoint that holds one empty Point is 30 bytes (r3).

**D-7 (r). The repository's fixture writer and an empty geometry, by reading.**
- `write_geoparquet` with `GeometryMode::RowsWithBounds` writes the box each row is given. Its doc says, verbatim: "The bounds are written as given; they are not checked against the rows."
- `bbox_fields` declares all four members non-nullable, so this writer cannot write a NULL struct or a NULL member. It can write NaN or an infinity.
- `GeometryMode::Polygon` never writes an empty geometry.
- `GeometryMode::Rows` writes no covering.
- The private helper `bounds_of` starts from [+inf, +inf, -inf, -inf]. Over no positions it would return that box, inverted and infinite, but its only callers, `line_l1_rows_with_bounds` and `multilinestring_ml1_rows_with_bounds`, pass non-empty rows.
- `point_p1_rows_with_bounds` gives a point its own coordinates.
- `write_hostile_covering` writes non-empty polygons.
- No test under `engine/tests` writes an empty geometry with a covering. This rests on a Grep for `f64::NAN` (one unrelated hit) and for empty geometries (one unrelated hit).

**D-8 (r). The format's own text is not in the repository.**
- A Glob for files named after GeoParquet finds only ADR-032 and `engine/src/geoparquet.rs`.
- A Grep for "empty geometr" outside `state/`, `site/` and `governance/` finds `engine/src/wkb.rs`, `engine/src/lod.rs`, `engine/tests/lod_tier_builder.rs`, ADR-034 and the shell's `describeSummaryText.ts`. None of them states what covering a writer or the format gives an empty geometry.
- Not established: what GDAL, GeoPandas, DuckDB or the format's own text gives an empty geometry's covering, or which bits a writer gives an empty Point's coordinates.

**D-9 (r, r2). Two files pin today's clause text** (by a Grep over the tree outside `state/` and `site/`):
- `engine/src/stream.rs`: `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly`, through `BBOX_COND`, and the three `build_sql` calls in that module's tests.
- `engine/tests/admission_property_campaign.rs`:
  - the module doc's P1 and P3 statements, and `composed_sql` and its doc;
  - `check_composed`, which requires the last four children of the top-level AND to be the four comparisons (P1(a)) and counts every non-operator function anywhere in the statement as a P3 violation, `read_parquet` apart;
  - `stream_check`'s count oracle (P1(b)).

**D-10 (r). The composition rule.**
- ADR-021 decision 4 fixes `WHERE (<predicate verbatim>) AND <bbox> [AND <ranges>]`.
- Decision 9's two sentinels stand in for `AND <bbox>` at the predicate's right edge.
- ADR-023 says a projection changes the SELECT list only. ADR-023 is Proposed and binds nothing, per the engine's owner's index.
- The kernel's publish refuses a predicate-carrying query, by the comment on `PublishScope::to_query`. The publish entry therefore carries no predicate.
- The architect's narrow read finds ADR-021 decisions 4 and 9, ADR-023's rule and the campaign's P1 and P3 unchanged by §2.2's term and split.

**D-11 (c, r2). The shell.**
- The untiled first look carries `bbox: null` and a row limit of 10,000 (`UNTILED_FIRST_LOOK_ROW_LIMIT`, passed by `issueUntiledQuery` in `frontends/shell/src/residency/candidateArmSession.ts`) (r2).
- Every tile query carries an area and no row limit: `TileViewportStreamManager.mintAndStart` (`frontends/shell/src/streaming/tileViewportStreamManager.ts`) passes `null` as `viewportQuery`'s limit, and the kernel's `build_viewport_query` (`kernel/src/skp.rs`) adds a LIMIT only when the request carries one (r2).
- A row the first look held, once evicted, is fetched again only by a tile query, or by a new generation (Apply, Clear or reopen) (c).

**D-12 (r). KNOWN-LIMITATIONS.**
- Item 31 says, in paraphrase:
  - a null or unreadable geometry that a stream reads stops it by name, and nothing is skipped;
  - an area stream reads only rows whose box meets the area, so a null geometry with a null box is not read by one.
- Items 9, 22 and 53 bear on the covering.
- Items 8 and 42 bear on the Current view export.
- The next free number at 069d5944 is 88.

**D-13 (r2). The shell's budget check counts a batch before its duplicates are dropped** (ADV-2026-12-06-02 item 4, read 1).
- `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`) compares `tileSet.totalResidentVertices + batch.totalVertices` with the ceiling before `TileResidentSet.addBatch` (`frontends/shell/src/canvas/tileResidentSet.ts`) drops repeated ids and counts them in `duplicatesDropped`.
- Over the ceiling, it plans eviction for the batch's undeduped vertex count (`planTileEviction`); if eviction cannot make room, it trims the batch to a prefix by feature index (`trimBatchToVertexBudget`) and admits the tile as partial.
- On a trim, `ingestAndMaybeEstablishFrame` in `candidateArmSession.ts` calls `manager.setOverBudget(true, …)`. While over budget, `isFillComplete` reads false, and `emitResidencyStatus` emits the over-budget status.

**D-14 (r2). The WKB Point as this build reads it.**
- `Reader::new` reads the first byte as the byte order: 1 little-endian, 0 big-endian.
- `PointBuilder::push_wkb` reads the type by `Reader::u32` in that order and requires `WKB_POINT` (1) with no EWKB flag, then two coordinates by `Reader::f64`, refuses a NaN in either, and refuses trailing bytes.
- `fixture::encode_point` writes the little-endian layout: 1, then 1 as a u32, then x and y.
- The test `a_point_with_a_nan_in_either_coordinate_is_refused` in `engine/src/wkb.rs` uses `f64::NAN` and, apart from it, the bits 0x7FF8_0000_0000_0001.

**D-15 (r2). What the campaign's P3 walk counts.** `forbidden_in` in `engine/tests/admission_property_campaign.rs` counts nodes of class FUNCTION (bar the admitted operator functions), SUBQUERY, CAST, LAMBDA, STAR, COLLATE, CASE and WINDOW, table refs, and parameters. A COMPARISON and a CONSTANT are not counted.

**D-16 (r3). The shell's bounds on tile streams, and what the status line says, by reading.**
- At most `MAX_IN_FLIGHT_TILE_STREAMS` (3) tile streams run at once, and at most `MAX_QUEUED_TILES` (512) wait (`frontends/shell/src/canvas/tileGridConstants.ts`; `TileViewportStreamManager.onCameraChange` and `drainQueueIfRoom`).
- A tile's stream is cancelled when a camera change leaves the tile out of the cover (`onCameraChange`, through `cancelTileStream`), and when one of its batches is trimmed to the budget (`ingestAndMaybeEstablishFrame` calls `manager.cancelTile`; never for `INITIAL_TILE_KEY`).
- While the over-budget flag stands, no new tile stream starts unless the resident set has headroom (`onCameraChange`'s headroom exception; `drainQueueIfRoom`, per section 2 of the architect's reading of C-3).
- The budget is `MAX_RESIDENT_VERTICES`, 2,000,000 (`frontends/shell/src/canvas/limits.ts`), checked per batch by `ingestTileBatch` (D-13). An engine batch is bounded by `MAX_BATCH_BYTES` and `MAX_ROWS_PER_BATCH` (`engine/src/stream.rs`).
- A covering tile whose stream completes with no rows is marked resident and empty, and reads complete (`TileResidentSet.markTileResidentEmpty`, called from the manager's terminal handling in `candidateArmSession.ts`).
- When the first look reaches `UNTILED_FIRST_LOOK_ROW_LIMIT`, its terminal marks `INITIAL_TILE_KEY` partial. `isFillComplete` reads the covering tiles only, so that mark does not keep the complete sentence back.
- The status line is `residencyStatusText` (`frontends/shell/src/residency/residencyStatus.ts`). In paraphrase: within budget and settled complete, it says that all features in view are shown, with the count loaded; over budget, it gives the count shown, says that parts of the view are not drawn to stay within the render budget, and asks the user to zoom in.

**H-1, not established.** The NaN row's fate on main depends on its row group's statistics: a filter the statistics prove always true is not evaluated per row. The probe's N results fit this; nothing showed it.

**H-2, not established.** An OR whose second branch the statistics cannot decide may remove DuckDB's zone-map pruning. kernel/RESULTS.md's baseline section infers that pruning: a near-quarter query on the S raster file reads 51.8%. R0 shows the read volume before code (§3).

**H-3, not established.** A WHERE that names the geometry column may stop the area condition being pushed into the Parquet scan, so the geometry is read for rows the area test drops today.

**H-4, not established.** DuckDB binds a string literal written with `\xHH` escapes against a BLOB column with no CAST node in the parse, and compares it byte for byte. P0-1 and P0-3 show it.

**Fixture-drive confound (§15a).** R0's and R6's tester records whether the S raster file was read from C: or D:.

## §1. What this piece may and may not claim

**First kind: the covering's own columns show that the four comparisons cannot place the row.** A row's box is of the first kind if any of these holds:
- the struct is NULL;
- a member is NULL;
- a member is NaN or infinite;
- xmin > xmax, or ymin > ymax.

A box of the first kind on a geometry that is not empty is kept (ADV-2026-12-16-03 item 3).

**A box with xmin above xmax** (ADV-2026-12-16-09 item 9). Whether the format lets a box that crosses the antimeridian be written that way is not established. The term keeps such a row all the same. No words of this form call such a box damaged.

**Second kind: the columns cannot show it.** A finite, ordered box that does not cover its geometry: zeros, inward, moved. Nothing is checked for it in this piece. It stays a limitation (ADV-2026-12-16-03 item 7).

**May claim, after the build:**
- Through the map entries (`stream_with_cancel`, `stream_projected_with_cancel`), every query with an area streams a row whose box is of the first kind and whose geometry the open's encoding reads, whatever its row group holds.
- A row whose box is not of the first kind is streamed exactly when its box meets the area, as today.
- Through the map entries, every query with an area reads a row whose box is of the first kind and whose geometry is 21 bytes or more and is refused by the decoder, and stops at it by name (§2.4, the declared change).
- No query with an area through the map entries that ends cleanly on main stops after the change on a row whose geometry is null, is an empty geometry under 21 bytes, or is an empty Point written with the bits of either constant (ADV-2026-12-16-14 item 2).
- The publish entry's clause is today's, byte for byte.

**May not claim:**
- anything about the second kind;
- anything about the experimental seams' pre-selection;
- any cost figure before R6, or any latency from R0;
- any cost figure for a file whose every box is of the first kind (§2.3);
- anything about the app beyond R7;
- any change to an export's rows, to the manifest, or to ADR-017;
- anything about what a writer gives an empty geometry (D-8).

ADR-006: area queries stay pure transforms. No undo class changes. No wire change (SKP or MCP). No user-visible string changes, and no engine message text changes.

## §2. The change

### §2.1 What the map reads (ADV-2026-12-16-03 item 1)

B: a row whose box is of the first kind is kept in every query with an area that the map makes. There is no refusal at the open, no read at the open, and no wire change.

### §2.2 The term, and the split (ADV-2026-12-16-03 items 2, 4 and 5; ADV-2026-12-16-09 items 3, 4 and 5)

**How build_sql tells the two apart: one switch, no new `pub` item** (ADV-2026-12-16-09 item 4, as drafted and as the architect's read has it).
- A new crate-private enum in `engine/src/stream.rs`, `CoveringAreaRule`, has two variants:
  - `KeepUnsoundBoxes`, for the map;
  - `BoxOnly`, for publish.
- It is carried as one new `pub(crate)` field of `StreamPlan`:
  - `StreamPlan::for_publish` sets `BoxOnly`;
  - the six other plan literals set `KeepUnsoundBoxes`;
  - `stream_inner` passes it to `build_sql` as one new parameter.
- One private helper, used at all four arms, holds the one `match` on it and returns the condition text, outer parentheses included.
- The bound parameters, their order and their count are unchanged.

**The term for the map entries,** written out with a caller's predicate. Without a predicate, the WHERE is the term alone:

```text
WHERE (<predicate verbatim>) AND (({xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?) OR ({geom} IS NOT NULL AND octet_length({geom}) >= 21 AND {geom} <> '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F' AND {geom} <> '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00' AND ({xmin} IS NULL OR {ymin} IS NULL OR {xmax} IS NULL OR {ymax} IS NULL OR NOT ({xmin} >= -1.7976931348623157e308 AND {xmin} <= {xmax} AND {xmax} <= 1.7976931348623157e308 AND {ymin} >= -1.7976931348623157e308 AND {ymin} <= {ymax} AND {ymax} <= 1.7976931348623157e308))))
```

**The publish entry's clause**, today's text, unchanged. The publish entry carries no predicate (D-10):

```text
WHERE {xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?
```

How the term is written and what it does:
- `{xmin}` and the others are the covering paths as `build_sql` renders them. `{geom}` is the primary geometry column, quoted as `build_sql` quotes it.
- 21 is `MIN_DECODABLE_WKB_BYTES` (§7).
- The two `\x` literals are `EMPTY_POINT_WKB_LE` and `EMPTY_POINT_WKB_BE` (§7), rendered by the helper as `\x` and two upper-case hex digits per byte. They are an empty Point as D-14 reads the layout, in each byte order, with both coordinates the bits 0x7FF8_0000_0000_0000. They are compared as constants: no function and no CAST (H-4; item 3).
- The two numeric constants are `f64::MAX` rendered by Rust's `{:e}` formatting.
- The finiteness test uses comparisons only, so it binds whatever numeric type a leaf has. A NaN fails it under IEEE comparison and under DuckDB's NaN-largest order alike (P0-1 and P0-3 check both).
- **The `geometry IS NOT NULL` guard stays (ADV-2026-12-16-03 item 4).** A row with a null geometry is not read by a query with an area. `octet_length` of a NULL is NULL, so the length guard excludes it as well. The two guards overlap, and §4 M1 says so.
- **The length guard** keeps out of the keep-disjunct every blob shorter than the shortest WKB any encoding of this build decodes (D-6). That covers every empty Polygon, MultiPolygon, LineString and MultiLineString, every MultiPolygon or MultiLineString with one empty part, a Polygon of one or two empty rings, and a zero-length blob.
- **The two constants** keep out of the keep-disjunct an empty Point written with those bits in either byte order (ADV-2026-12-16-09 item 3). An empty Point written with other bits is not kept out; it falls under §2.4 and is declared.
- **An empty geometry of 21 bytes or more made only of empty parts** is not kept out by either guard, and no fixed set of constants can keep it out without a function. It falls under §2.4 and is declared (ADV-2026-12-16-14 item 2).
- **The campaign's P3:** `octet_length` is the term's one function, exempted inside the last child alone (ADV-2026-12-16-09 item 5; §4 O-2). The constants are CONSTANT nodes under a COMPARISON, which P3 does not count (D-15). If DuckDB's serializer gives any node of the term a class P3 forbids, other than `octet_length`'s FUNCTION, the build stops (§5).

**Item 3's fallback, ruled now so that nothing waits (ADV-2026-12-16-09 item 3).** It is taken only if P0-3 shows that the constants cannot keep the empty Point out (§3). If it is taken:
- an amendment says so in its first line, as made after P0's outcome was seen, and the advisor is told before the form gates;
- the two constants leave the term;
- the helper also reads `Dataset::geometry_encoding`, and under `GeometryEncoding::Point` the map entries keep today's four comparisons. The advisor does not count that read as a second switch;
- the fault then stays for point files, KNOWN-LIMITATIONS says so, and one proposed node holds the rest;
- §4's CV-13 and M14 apply, and CV-12's R-P part moves to CV-13.

### §2.3 The rule (ADV-2026-12-16-09 item 2, narrowed by ADV-2026-12-16-14 item 2): no query with an area that ends cleanly on main may stop after the change on a row whose geometry is null, is an empty geometry under 21 bytes, or is an empty Point written with the bits of either constant

How the term keeps the rule. A query that ends cleanly on main can stop after the change only on a row that main's clause did not read, the keep-disjunct now reads, and the decoder refuses (D-5).
- **A row whose geometry is null** is never kept by the keep-disjunct (the `IS NOT NULL` guard and the length guard).
- **A row whose geometry is an empty geometry under 21 bytes** (D-6) is never kept by the keep-disjunct (the length guard).
- **A row whose geometry is an empty Point** with the bits of either constant is never kept by the keep-disjunct.
- **A row read by the first disjunct** is read where main's four comparisons read it. The term carries main's four comparisons unchanged as its first disjunct.
- **A row whose geometry decodes** never stops the stream.
- **A row whose geometry is an empty geometry of 21 bytes or more made only of empty parts** is outside the rule as narrowed. With a box of the first kind it is kept and stops the query by name: §2.4's declared change.

What it costs:
- Every row whose box is of the first kind and whose geometry decodes is in every map tile's result: bytes, decode, and the shell's dedupe by id. Tiles carry no row limit (D-11), so a kept row cannot push a row whose box meets the area out of a tile's result.
- The shell counts each repeat of a kept row in `duplicatesDropped` (ADR-034 decision 5, by `TileResidentSet.addBatch`). The count grows by about one per kept row for each tile after the first that returns it.
- **The budget check (D-13).** A kept row's vertices are counted in every later tile's batch before `TileResidentSet.addBatch` drops the repeat. They never enter `totalResidentVertices`, so resident memory is not raised. But the check can trip earlier: eviction is planned for the undeduped count, and a trim keeps a prefix in which a repeat spends room and is then dropped. When a trim happens the session sets over-budget and shows the over-budget status, so no row is pushed out with no word to the user. By section 4 of the architect's reading of C-3, each later copy of a kept row counts at its full vertex count in the check, in `planTileEviction`'s incoming count and in the trim's prefix sum. This piece therefore widens the three cases that section names, while the distinct data fits: out-of-view tiles evicted for nothing; in-view tiles marked partial when a trim cuts only repeats, or cuts distinct rows that would have fitted; and the over-budget flag raised and then held by the partial tile, which also holds the fill queue. They are declared (§5), held by the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`, whose reading came first among the readings (ADV-2026-12-16-10 item 4 point 3). How often and by how much they happen is not established. This piece changes nothing in the shell.
- There is per-row evaluation of the keep-disjunct, H-2 and H-3, and the guards' reads of each blob.
- None of this is measured until R0 (read volume) and R6.

**A file whose every box is of the first kind (ADV-2026-12-16-14 item 5), by reading; nothing is run for it.** An example is a file whose writer left the whole covering column null.
- **On main:** every tile's query leaves every row out (under H-1 for a NaN member), so each covering tile completes empty and reads complete (D-16). The map shows only the first look's rows: every row of a file of 10,000 rows or fewer, and 10,000 rows of a larger one (fewer if the first look itself passes the budget). Nothing says that rows are missing: once the fill settles, the status line gives its complete sentence (D-16), the case §2.6 names.
- **After the change:** every tile's query keeps every row and returns the whole file, in engine batches (D-16). Each batch is checked against the budget before its repeats are dropped (D-13). Every row is a later copy in every tile after the first. With V the file's distinct vertices and b the vertices of its largest batch:
  - **V + b within the budget:** no check trips. Every row is drawn. Every tile after the first sends the whole file again, only for it to be dropped as repeats and counted in `duplicatesDropped`. The complete sentence shows, and it is true. The cost is the whole file read, sent and decoded once for each covering tile.
  - **V over the budget:** the first batch that passes the check evicts what lies out of view. When nothing more can go, that batch is trimmed, its tile is marked partial, the flag is set and that tile's stream is cancelled (D-13, D-16). Each stream already running passes the check on its next batch and goes the same way. No new tile stream starts while the flag stands without headroom. The over-budget sentence shows. Its first part is true. Its advice to zoom in does not help, since at any zoom each tile's query returns the whole file. Which rows are drawn follows the trim's feature order, not the view.
  - **V within the budget and V + b over it:** the three cases of section 4 of the architect's reading of C-3, named above, in every tile after the first. Declared (§5), with the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`.
- **What bounds it in the shell** (D-16): at most 3 tile streams at once and at most 512 waiting; a tile's stream is cancelled when the tile leaves the cover, or on a trim; no new stream starts while the flag stands without headroom; resident memory never passes `MAX_RESIDENT_VERTICES`. Only the file's size bounds the bytes that one tile's stream reads and sends.
- **What the user is shown:** the complete sentence where V + b fits; the over-budget sentence where V passes the budget; and, between them, the over-budget sentence as the C-3 reading's section 5 describes it. If the file also holds a row of §2.4, every tile's stream that reaches that row ends with its refusal (§2.4).
- **Not measured:** R0 and R6 run on the S raster file, whose boxes are sound, so neither measures this case. Declared gap (§5).
- If a form gate finds that this case needs a bound before the build, the finding goes to the advisor with its words before anything is built. The build does not wait for a fix of C-3 (ADV-2026-12-16-16 item 8). In a file with no box of the first kind this piece adds no copy, so it widens nothing there.

### §2.4 The declared change (ADV-2026-12-16-09 items 1, 2 and 3; ADV-2026-12-16-14 item 2)

**No skip (ADV-2026-12-16-09 item 1).** `produce`, the decoders and item 31's "nothing is skipped" do not change in this piece.

**These rows now stop every query with an area that the map makes, by name.** In each, the box is of the first kind, and the geometry is 21 bytes or more and is refused by the decoder:
- a geometry that is not empty:
  - a type the open's encoding does not read;
  - malformed bytes, trailing bytes, or EWKB flags;
  - a ring that is short or not closed;
- an empty Point written with bits other than the two constants', a Z, M or ZM empty Point among them (ADV-2026-12-16-09 item 3);
- an empty geometry of 21 bytes or more made only of empty parts (ADV-2026-12-16-14 item 2): a MultiPolygon or MultiLineString of two or more empty parts (27 bytes or more), a Polygon of three or more empty rings (21 bytes or more), or a MultiPoint that holds an empty Point (30 bytes or more). The term cannot tell such a row from a damaged one without a function, and a skip is ruled out. By reading, main's decoder refuses each of these wherever a stream reads it (D-5), so a read without an area that reaches such a row stops on main today. P0-2 shows it for the three shapes of ADV-2026-12-16-14 item 3. No encoding of this build reads a MultiPoint, so that shape is also a type the open's encoding does not read.

On main such a row was left out of an area query whose four comparisons it failed (and read under H-1), and nothing said so. After the change every map area query reads it and stops by name. This is ADR-034 decision 4's treatment (a) and what item 31 says of any unreadable geometry that a stream reads (the architect's narrow read). In the app, every tile's stream that reaches such a row ends with that refusal, and rows after it in that stream are not sent.

If P0-2 shows that main's decoder reads one of the three shapes and does not refuse it, that shape stops nothing after the change, and an amendment takes it out of this declared change before the form gates (ADV-2026-12-16-14 item 3).

CV-12 pins the change on R, R-P and R-M, R-M being the MultiPolygon of two empty parts, red on main and green after (ADV-2026-12-16-14 item 4). CV-11 leaves those fixtures out and says why. KNOWN-LIMITATIONS says it, in the advisor's words (§11).

### §2.5 The routes (the read's section 2, and those added here)

| Route | Has an area | Engine entry | Reached by the change |
|---|---|---|---|
| SKP viewport query, no projection | yes | `open_engine_stream`, then `stream_with_cancel` | yes |
| SKP viewport query, with a projection | yes | `open_engine_stream`, then `stream_projected_with_cancel` | yes (CV-9a) |
| Shell tile streams | yes, no row limit (D-11) | the kernel's `build_viewport_query`, then the two rows above | yes |
| Kernel raw admission path (`EngineSourceFactory`, `StreamParams`) | as its query | `open_engine_stream`, no projection | yes, when it carries an area |
| Untiled first look | no (`bbox: null`) | the same entries | no |
| A filter with no area (Apply, Clear, `reissueUnrestricted`), and the Table tab | no | the same entries | no |
| Export, Current view | yes | `PublishScope::to_query` (ViewportBbox), the kernel's publish, `stream_for_publish` | no: today's clause, the declared limit (CV-9b) |
| `publish-bundle --bbox` | yes | `run_inner`, the kernel's publish, `stream_for_publish` | no: today's clause, the declared limit |
| Export, Whole dataset | no | `ViewportQuery::all()` | no |
| `describe` (row count, covering flag) | no | none | no |
| LOD tier streams | yes, over tier files | `stream_with_cancel` (c) | the text is reached; results are unchanged, since tier boxes are recomputed from the simplified geometry (c) |
| Experimental seams (index, row-group, budgeted) | yes | their own entries; the term follows the seam's ranges | the text is reached; their pre-selection is unchanged and stays their limit |
| Pan away and back | — | D-11 | closes for the first kind through the tiles; a reading, not shown |

ADR-017 and the manifest's `covering-bbox-intersects` filter are untouched, so Q4 falls away (ADV-2026-12-16-03 item 2).

### §2.6 C-1's first clause, against the status-line form's Amendment 4 (ADV-2026-12-16-03 item 8)

- Over the map's views after the build, a box of the first kind no longer leaves a readable row out. The case Amendment 4 declares not covered therefore narrows to views from which a box of the second kind has left rows out.
- Amendment 4 stays true as written, because it is conditional on rows having been left out. This piece changes no line of the G-ST form.
- An export of the Current view still leaves rows with a box of the first kind out, as on main. The status line does not speak of exports, and KNOWN-LIMITATIONS says it (§11).

### §2.7 Other parts

- **Refusal:** no new refusal and no new text. §2.4's rows meet the decoder's existing refusals.
- **Seams and the sanity check:** not changed.
- **Portability:** not required; no OS-dependent feature is added or changed.

## §3. P0, before code and before the form gates (by a tester, on main at the form's commit, on the probe's method: one untracked engine test, no app, no new install)

Every file P0 writes has its sha256 recorded when written and again after the last run.

**P0-1. The bind check.** Through `spatial_engine::fixture::configured_connection`:
- small files with covering leaves typed DOUBLE, FLOAT, INT32, INT64 and DECIMAL(18,3). It records whether today's clause and the term each bind, and that the two numeric constants read back as `f64::MAX`;
- one row over the geometry column's types (the architect's note 4): small files whose geometry column is Arrow Binary, LargeBinary and BinaryView (the three `binary_value` reads), each with a sound covering. It records whether today's clause and the term each bind, and that a query matching no row returns none with no error.

**P0-2. The empty-geometry step (ADV-2026-12-16-03 item 3; ADV-2026-12-16-09 item 3; ADV-2026-12-16-14 item 3).** Five files, each written by a local `ArrowWriter` in the shape of the probe's file A: the struct and its four Float64 children nullable, and `geometry_types` declared as each file says.
- **File E,** Polygon declared:
  - row 0: a control 300 m square with its own box;
  - row 1: an empty Polygon (WKB, zero rings, 9 bytes) with a NULL struct;
  - row 2: an empty Polygon with all four members NaN.
- **File E-P,** Point declared:
  - row 0: a control point with its own box;
  - row 1: an empty Point, the bytes of `EMPTY_POINT_WKB_LE`, with a NULL struct;
  - row 2: an empty Point, the bytes of `EMPTY_POINT_WKB_BE`, with all four members NaN.
- **File E-MP,** MultiPolygon declared (ADV-2026-12-16-14 item 3):
  - row 0: a control 300 m square (a Polygon row, read as one part) with its own box;
  - row 1: a MultiPolygon of two empty parts, 27 bytes (01, then 06 00 00 00, then 02 00 00 00, then twice: 01, 03 00 00 00, 00 00 00 00), with a NULL struct.
- **File E-R3,** Polygon declared (ADV-2026-12-16-14 item 3):
  - row 0: a control 300 m square with its own box;
  - row 1: a Polygon of three empty rings, 21 bytes (01, then 03 00 00 00, then 03 00 00 00, then three times 00 00 00 00), with a NULL struct.
- **File E-MPt,** Point declared (ADV-2026-12-16-14 item 3; open point 2):
  - row 0: a control point with its own box;
  - row 1: a MultiPoint that holds one empty Point, 30 bytes (01, then 04 00 00 00, then 01 00 00 00, then the bytes of `EMPTY_POINT_WKB_LE`), with a NULL struct.
  - No encoding of this build reads a MultiPoint, and a declared MultiPoint is refused at the open (D-5). The file is Point declared, the encoding of the kind its parts are.

Each of the three files E-MP, E-R3 and E-MPt holds its shape at row 1, after the control, so that the first look reaches it.

Through `Dataset::open`, `stream_with_cancel` and `next_into`, P0-2 records each open and the stored values (as the probe's `dump_stored`). Then, for each query, it records the ids streamed and the end, with any refusal's text:
- the first look: `ViewportQuery::all()` with the first look's limit of 10,000;
- q2, the control's extent with a 500 m margin;
- q4, the control alone;
- q6, the area around the origin;
- q9, an area far from every row.

**P0-3. The term as text.** Through the same connection, over files E, E-P, A, B and N (the probe's three files written again by the probe's own writers), for each area's binds, it runs and records the ids kept by:
- today's clause;
- the term;
- the keep-disjunct alone (the term's second branch, which has no binds).

It also records `json_serialize_sql` of the term: the class of each node, and of the two constants in particular.

**R0. The term against today's clause, as text (ADV-2026-12-16-09 item 6).** Over the S raster file, for the scale pass's ScanOnly near-quarter and 1/64 queries (kernel/RESULTS.md's baseline section), today's clause and the term are each run as text through the same connection, with the same SELECT list as `build_sql`'s, on the same machine and with the same flags.
- **What it gives:** the read volume, by the scale pass's own read-volume method, which the tester names from that section, with the trial count that section used. ADV-2026-12-16-03 item 6's 5-point bound on read volume applies.
- **What it cannot give:** R6's p50/p95 latency, which is of the engine's stream (decode and IPC included), not of the SQL. R0 records the text's own drain time for each trial, labelled as not R6's measure. No bound is applied to it and no claim is made from it.
- **Bound and machine:** one background Bash call inside the machine's shared hold for this project, the run under a 20-minute timeout counted from the hold's grant. A timeout stops R0. It is told before any second attempt.
- The drive of the S raster file is recorded (§0).

| Observation on main | What it means | Next |
|---|---|---|
| The first look over E or E-P ends with an `engine.wkb` refusal at row 1 or row 2 | as item 31 and D-5 read | proceeds |
| The first look over E or E-P ends clean, or streams row 1 or row 2 | the reading of D-5 is wrong for that empty geometry | stops before code; to the advisor |
| The first look over E-MP, E-R3 or E-MPt streams row 0 and ends with an `engine.wkb` refusal at row 1 | as D-5 reads for that shape; the shape stays in §2.4's declared change | proceeds |
| The first look over E-MP, E-R3 or E-MPt streams row 1, or ends clean | main's decoder reads that shape (ADV-2026-12-16-14 item 3) | an amendment, made after P0's outcome was seen, takes the shape out of §2.4's declared change before the form gates; the advisor is told |
| An area query ends clean and streams neither row 1 nor row 2 | under the rule; CV-10 and CV-11 pin it after the change for E and E-P; for E-MP, E-R3 and E-MPt it is the declared change's "before" | proceeds |
| An area query streams row 2 and stops by name | outside the rule (it stops on main, by H-1); recorded; after the change it may end clean, as declared in §5 | proceeds |
| An area query streams row 1 | contradicts the reading of today's clause | stops; to the advisor |
| The open refuses a P0-2 file | no query runs on main for that file | stops; the advisor decides whether the file stays a fixture |
| P0-3: the keep-disjunct alone keeps E row 1 or row 2 | the length guard does not do what §2.2 says | stops; to the advisor |
| P0-3: a constant does not bind without a CAST, or the keep-disjunct alone keeps E-P row 1 or row 2, or the serializer gives a constant a class P3 forbids | the constants cannot keep the empty Point out | item 3's fallback is taken (§2.2); the advisor is told before the form gates |
| P0-3: the term keeps a row with a sound box whose box misses the area, or leaves out a row with a box of the first kind and a geometry that is not empty | the term does not do what §2.2 says | stops; to the advisor |
| P0-3: the term keeps a row whose geometry is null, an empty geometry under 21 bytes, or an empty Point with a constant's bits, that today's clause, run beside it, does not keep | the term breaks the rule of §2.3 | stops; to the advisor |
| P0-1: a type binds today and not with the term, or a numeric constant does not read back as `f64::MAX` | the term is not portable across leaf or geometry types | stops; to the advisor |
| R0: the term's read volume is up by more than 5 points on either query | past ADV-2026-12-16-03 item 6's bound | nothing is built; the numbers go to the advisor |

**P0-4. R2:** the new test file is red on main as §4 predicts.

## §4. Tests, red first on main

All tests are in the new file `engine/tests/covering_value_rows.rs`. They run through `Dataset::open`, `stream_with_cancel`, `stream_projected_with_cancel` (with `admit_projection(&[])`), `stream_for_publish` (with `resolve_projection(&[])`) and `next_into`, as the probe did. Ids are decoded from the IPC id column. Files are written under the test's own TMP, and each file's sha256 is checked before and after its queries.

### Fixtures

| File | Written by | Rows |
|---|---|---|
| B | `RowsWithBounds` | control (0), zeros (1), swapped-x (2), inward 100 m (3) |
| A | a local `ArrowWriter`, struct and children nullable | control (0), struct NULL (1), xmin NULL (2) |
| A2 | as A, geometry nullable | control (0), null geometry with a NULL struct (1) |
| N1 | `RowsWithBounds` | control inside the queried areas (0), xmin NaN (1) |
| N2 | `RowsWithBounds` | control far from every queried area (0), xmin NaN (1) |
| N3 | `RowsWithBounds` | control (0), xmin = xmax = +inf (1) |
| E | as A | control (0); empty Polygon with a NULL struct (1); empty Polygon with four NaN members (2); empty Polygon with [+inf, +inf, -inf, -inf] (3) |
| E-P | as A, Point declared | control point (0); `EMPTY_POINT_WKB_LE` with a NULL struct (1); `EMPTY_POINT_WKB_BE` with four NaN members (2); `EMPTY_POINT_WKB_BE` with a NULL struct (3) |
| R | as A | control (0); a LineString of 2 positions with a NULL struct (1) |
| R-P | as A, Point declared | control point (0); an empty Point whose coordinates are the bits 0x7FF8_0000_0000_0001, with a NULL struct (1) |
| R-M | as A, MultiPolygon declared | control (0); a MultiPolygon of two empty parts, the 27 bytes of P0-2's file E-MP row 1, with a NULL struct (1) |

### Queries

These are the probe's queries:
- q1, no area;
- q2, the whole extent with a 500 m margin;
- q3, a cut of each row with a box of the first kind, or a margin-only area for the inward row;
- q4, the control alone;
- q5, an area containing each row with a box of the first kind;
- q6, the area around the origin;
- q7, an area inside the inward row's stored box.

q9 is an area far from every row.

### Tests

| Test (proposed name) | Asserts | On main |
|---|---|---|
| CV-1 `a_null_covering_struct_or_member_row_is_kept_in_every_query_with_an_area_the_map_makes` | On A: ids 1 and 2 in every area query; the control exactly when its box meets the area; the end is None | red (D-4) |
| CV-2 `an_inverted_covering_row_is_kept_in_every_query_with_an_area_the_map_makes` | On B: id 2 in every area query, q3, q4 and q6 among them | red (q3) |
| CV-3 `a_nan_member_row_is_kept_whatever_its_row_group_holds` | On N1 and N2: id 1 in every area query | red (q3, q5) |
| CV-4 `an_infinite_member_row_is_kept_in_every_query_with_an_area_the_map_makes` | On N3: id 1 in every area query | red, predicted, not probed |
| CV-5 `a_covering_row_whose_box_is_not_of_the_first_kind_is_streamed_exactly_when_its_box_meets_the_area` | In every file and every area query: the control rows, by their box | green on main and after |
| CV-6 `a_finite_ordered_box_that_misses_its_geometry_is_still_read_by_its_box` | On B: ids 1 and 3 exactly when their stored box meets the area (q6 streams 1; q3 leaves 3 out; q7 streams 3). The declared limit | green on main and after |
| CV-7 `a_null_geometry_row_with_a_null_covering_is_not_read_by_a_query_with_an_area` | On A2: every area query streams only the control and ends None | green on main and after |
| CV-8 `a_query_with_no_area_is_unchanged` | On A, B and N1 to N3: `ViewportQuery::all()` streams every id. On E and E-P: it ends with an `engine.wkb` refusal at the first empty row | green on main and after |
| CV-9a `the_projected_entry_keeps_the_same_rows_as_the_viewport_entry` | On A, q2, q3 and q5: `stream_projected_with_cancel` streams the same set as `stream_with_cancel`, ids 1 and 2 included | red |
| CV-9b `the_publish_entry_leaves_out_a_first_kind_box_row_as_today` | On A, q2, q3 and q5: `stream_for_publish` streams the control only where its box meets the area, never ids 1 or 2, and ends None. The declared limit of ADV-2026-12-16-03 item 2 | green on main and after |
| CV-10 `an_empty_geometry_whose_box_is_of_the_first_kind_is_not_read_by_a_query_with_an_area` | On E and E-P, q2, q4, q6 and q9: only the control, by its box; the empty rows never; the end is None | E rows 1 and 3 and E-P rows 1 and 3 green, predicted; E row 2 and E-P row 2 as P0-2 records |
| CV-11 `no_query_with_an_area_that_ends_cleanly_on_main_stops_after_the_change` | Over B, A, A2, N1 to N3, E and E-P, each area query of this section through both map entries ends None. R, R-P and R-M are left out: their stop is §2.4's declared change, pinned by CV-12 | green, except where P0-2 records a stop for E row 2 or E-P row 2 |
| CV-12 `a_first_kind_box_row_whose_geometry_is_unreadable_and_not_null_stops_every_query_with_an_area_the_map_makes_by_name` | Through both map entries, the stream ends with an `EngineError::Wkb` refusal with the decoder's existing text: on R, q2, q3, q5 and q9, for the type; on R-P, the same queries, for the NaN coordinate; on R-M, q2, q4, q6 and q9 (an empty geometry has no place to cut or contain), for the part with zero rings | red (each ends None on main) |
| CV-13, only if item 3's fallback is taken `under_the_fallback_a_point_file_keeps_todays_clause_in_the_map` | On E-P and R-P, every area query through both map entries: the control by its box only, rows 1 to 3 never, the end None | green on main and after |

### The oracle changes (the only existing assertions that change)

- **O-1.** In `engine/src/stream.rs`, `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly` gains a rule axis:
  - under `KeepUnsoundBoxes`, each bbox cell's suffix carries the §2.2 term, byte for byte, as a pinned string;
  - under `BoxOnly`, it carries today's `BBOX_COND`, byte for byte.

  The three `build_sql` calls in that module's tests pass the new argument and assert nothing new. O-1 is the only test that reads the engine's own text.
- **O-2.** In `engine/tests/admission_property_campaign.rs`:
  - `composed_sql` takes the term, as the campaign's own restatement of it: the §2.2 text, byte for byte. `build_sql` is private, and no `pub` item is added, so O-2 compares with this restatement. The restatement is tied to the engine's text through O-1's pinned string, which is the same §2.2 text (the architect's note 2).
  - `check_composed` requires the top-level AND's last child to be the term: an OR whose first child is the four comparisons in today's order, and whose second child is the guarded keep-disjunct with its two constants, compared node by node, whole-subtree, with the parse of the restatement.
  - Its predicate-operand checks read the children before that last one. The total parameter count stays 5.
  - The whole-statement P3 count exempts `octet_length` inside that last child, and nothing else and nowhere else. If DuckDB's serializer gives any other node of the term a forbidden class, the build stops (§5).
  - `stream_check`'s count oracle keeps today's four comparisons, unchanged (the architect's note 1). On the campaign's sound fixtures the expected count is the same, and the oracle then also catches a keep-disjunct that fires on a sound row.
  - The campaign's module doc (its P1 and P3 statements) and `composed_sql`'s doc change with O-2 (the architect's note 3): P1(a) to the term as the top-level AND's last child, and P3 to no non-operator function but `octet_length` inside that child.
  - The campaign's fixtures stay sound, so its expected sets do not change.

### Mutations (each observed by applying it, running the named tests, recording the failure by name, and reverting it)

| Mutation | Turns red |
|---|---|
| M1: drop the `IS NOT NULL` guard and the length guard together (either alone is covered by the other for a null geometry, D-6) | CV-7, CV-10 |
| M2: drop the length guard | CV-10, CV-11 |
| M3: drop the four `IS NULL` disjuncts | CV-1, CV-12 (R, R-M) |
| M4: drop the four `f64::MAX` bounds | CV-4 |
| M5: drop `{xmin} <= {xmax}` | CV-2 |
| M6: `StreamPlan::for_publish` sets `KeepUnsoundBoxes` | CV-9b |
| M7: `stream_projected_with_cancel`'s plan sets `BoxOnly` | CV-9a |
| M8: today's clause restored at the plain arm only | CV-1, O-1 |
| M9: drop the comparison with `EMPTY_POINT_WKB_LE` | CV-10 (E-P row 1), CV-11 |
| M10: drop the comparison with `EMPTY_POINT_WKB_BE` | CV-10 (E-P row 3), CV-11 |
| M11: drop the keep-disjunct's `NOT` | CV-5 |
| M12: drop the term's first disjunct | CV-6 |
| M13: the no-area branch appends the keep-disjunct | CV-8 |
| M14, only if the fallback is taken: drop the helper's Point check | CV-13 |

## §5. Predictions · declared unchanged · invalidators · falsification

**Predictions:**
- CV-1 to CV-4, CV-9a and CV-12 are red on main and green after.
- CV-5 to CV-8 and CV-9b are green on main and after.
- CV-10 and CV-11 are green after, and on main as P0-2 records.
- O-1 and O-2 are green after.
- No result set changes for a file in which no box is of the first kind.

**Declared changes:**
- A row with a box of the first kind and a readable geometry is in every area query on every route marked "yes" in §2.5.
- A row of §2.4 stops every map area query by name, an empty geometry of 21 bytes or more made only of empty parts among them (ADV-2026-12-16-14 item 2).
- An area query that stopped on main on an empty geometry with a NaN box (H-1) may end clean after.
- In a file whose every box is of the first kind, every tile's query returns the whole file (§2.3).
- The three cases of section 4 of the architect's reading of C-3 are widened wherever a file holds a box of the first kind: out-of-view tiles evicted for nothing; in-view tiles marked partial; the over-budget flag raised and held, holding the fill queue (§2.3). They are held by the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`.

**Declared unchanged:**
- the open, with no new read;
- sanity, `describe`, the wire and the manifest object;
- the publish entry's SQL and every publish byte;
- the first look, and any query with no area;
- tier results;
- the seams' pre-selection;
- the bound parameters;
- `produce`, every decoder, and every refusal's text;
- the shell.

**Invalidators (each stops the build, and the numbers or records go to the advisor):**
1. an existing test other than O-1 and O-2 changes its outcome;
2. a P0 stop of §3, R0's bound among them;
3. R6 shows the near-quarter or 1/64 read volume up by more than 5 points, or p95 up by more than 20%. These two bounds are stop conditions, not claims (ADV-2026-12-16-03 item 6). The fallback for cost is not in this form; it would be an amendment of its own;
4. the build needs a file outside §7, a second switch, or a new `pub` item;
5. a P3 exemption beyond §4 O-2's, or a node of the term in a class P3 forbids other than `octet_length`'s FUNCTION.

P0-3's showing that the constants cannot is not an invalidator: it takes item 3's fallback (§2.2). P0-2's showing that main reads a shape of ADV-2026-12-16-14 item 3 is not an invalidator: it takes that shape out of §2.4 by amendment (§3).

**Falsification:**
- after the build, a row with a box of the first kind and a readable geometry is missing from an area query of CV-1 to CV-4 or CV-9a;
- a sound row's presence differs from its box;
- an area query that ends cleanly on main stops after on a row whose geometry is null, is an empty geometry under 21 bytes, or is an empty Point with the bits of either constant;
- a row of §2.4 does not stop a map area query by name.

**Declared gaps:**
- the second kind;
- an empty Point with other bits, and an empty geometry of 21 bytes or more made only of empty parts (§2.4);
- the seams;
- H-1;
- the pan away and back (a reading);
- the budget check's effect (§2.3): how often and by how much its three cases happen is not established, held by the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`;
- the cost of a file whose every box is of the first kind (§2.3), not measured by R0 or R6;
- the app beyond R7.

## §6. Instruments and heavy runs

Assertions only, apart from R0's read volume and R6. No cost is claimed before R6. The machine rules are those of each run's brief. No bound is raised without the advisor's word.

| Run | What | Bound |
|---|---|---|
| P0-B, P0-R | Build, then run, the P0 probe test on main (§3: P0-1 to P0-3) | 30 min, then 10 min |
| R0 | §3's R0, one background call inside the shared hold, under a timeout | 20 min from the hold's grant |
| R1 | Build the engine and its tests | 30 min |
| R2 | Red first on main: the new test file | 15 min |
| R3 | Green: the whole engine test run once, then the kernel tests once | 45 min each |
| R4 | Mutations M1 to M13 (M14 if the fallback is taken), each on its named tests | 15 min each |
| R5 | The admission property campaign | 20 min |
| R6 | Cost (docs/08): read volume and p50/p95 latency of the scale pass's ScanOnly near-quarter and 1/64 queries on the S raster file (kernel/RESULTS.md's baseline section), at main and at the head, on the same machine with the same flags. The tester names the docs/08 dataset row and the drive in its brief | 90 min in total |
| R7p, R7 | Shell preparation, then `frontends/shell/e2e/open-fills-fit-view.mjs` once, as a regression | 20 min, then 45 min |

## §7. Declared values and ceilings

- **`MIN_DECODABLE_WKB_BYTES = 21`**, a private constant at its own site in `engine/src/stream.rs`. It is the size of a WKB Point (1 + 4 + 16), the shortest WKB any encoding of this build decodes. It bounds what the keep-disjunct may keep.
- **`EMPTY_POINT_WKB_LE: [u8; 21]`**, private, in `engine/src/stream.rs`: 01, then 01 00 00 00, then 00 00 00 00 00 00 F8 7F twice. An empty Point, little-endian, coordinates the bits 0x7FF8_0000_0000_0000 (D-14). It names one byte string the keep-disjunct may not keep.
- **`EMPTY_POINT_WKB_BE: [u8; 21]`**, private, in `engine/src/stream.rs`: 00, then 00 00 00 01, then 7F F8 00 00 00 00 00 00 twice. The same, big-endian.
- If item 3's fallback is taken, the two constants are not added.
- **Ceiling (ADV-2026-12-16-03 item 11; ADV-2026-12-16-09 item 12; ADV-2026-12-16-14 item 6), by AUTONOMY §21c's rule:** insertions plus deletions, comments and tests counted, per file, by `git diff --numstat origin/main...HEAD` read at a named commit. The form and the custodian's records are excepted. The fallback's lines count only if the fallback is taken.

| File | Ceiling | Of which |
|---|---|---|
| `engine/src/stream.rs` | 230 | 180 as before; 30 for item 3's constants, their rendering and O-1's cells; 20 for item 3's fallback, if taken |
| `engine/tests/covering_value_rows.rs` (new) | 615 | 460 as before; 60 for ADV-2026-12-16-09 item 2 (R, R-P, CV-12); 70 for ADV-2026-12-16-09 item 3 (E-P, CV-10 and CV-11 over it; CV-13 if the fallback is taken); 25 for ADV-2026-12-16-14 item 4 (R-M, its 27-byte encoding, CV-12 over it, CV-11's note) |
| `engine/tests/admission_property_campaign.rs` | 105 | 80 as before, the architect's notes 1 to 3 within it; 25 for item 3's constants in the restatement and in O-2's node check |
| `KNOWN-LIMITATIONS.md` | 24 | 20 as before; 4 for the declared change's sentence and, if the fallback is taken, item 3's point-file sentence |
| **Total** | **974 over 4 files** | ADV-2026-12-16-09 item 6 adds nothing to these files (R0 lives in P0's untracked test); of ADV-2026-12-16-14, item 3 adds nothing (P0-2's rows live in P0's untracked test), item 4 adds 25 to the test file, and item 5 adds nothing (nothing is run for it) |

An overrun is class 8, and this section is never edited to match.

## §8. Block on sight

1. Any change under `protocol/`, `frontends/` or `kernel/`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change on `release/v0.2`.
3. The publish entry's clause other than today's text, byte for byte.
4. The term written other than through the one helper, or differing between the four arms or between the two map entries.
5. More than one `match` on `CoveringAreaRule`, or a new `pub` item.
6. A change to the bound parameters' order or count.
7. A change to `produce`, to any decoder, or to which rows a stream skips (ADV-2026-12-16-09 item 1).
8. A new `EngineError` variant, or new refusal text.
9. Any change to the manifest filter object, its kind, or ADR-017.
10. Any change to `engine/src/predicate.rs` or to admission.
11. Any open-time read of row values.
12. Any change to the seams.
13. A changed assertion outside O-1 and O-2, or a P3 exemption beyond O-2's.
14. KNOWN-LIMITATIONS words other than the advisor's.
15. A cost or perf claim without R6's numbers, or a latency claim from R0.
16. An unsound fixture added to the campaign.
17. A function other than `octet_length`, or a CAST, in the term; constants other than §7's bytes.
18. The helper reading the open's encoding without the amendment that records item 3's fallback taken on P0-3's outcome.

## §9. Gates, posture, and the drafter's reading

- **Form gates:** the architect and the reviewer, after P0 and the advisor's KNOWN-LIMITATIONS words (header, Order). The architect's narrow read (ADV-2026-12-16-03 item 5) is filed and its five notes are entered (§4 O-2, P0-1, §2.3).
- **Build gates:** the reviewer and the architect.
- **R0 and R6:** the tester.
- **Operator:** no walkthrough row; R7 is the app regression.

**Posture (ADV-2026-11-29-06 item 2; ADV-2026-12-16-09 item 11), the drafter's reading; each gate says it in so many words:**
- **What docs/09 covers: changes nothing.** The piece adds engine-authored SQL only: comparisons, IS NULL, two byte-string constants and the built-in `octet_length`. It adds no grant, approval, network use, extension or caller-authored text. Predicate admission and its parser are unchanged. Both exports keep today's clause, so an export's approval names the extent its rows are taken by, as today. The architect's read says the same, resting in part on a search.
- **ADR-019 and ADR-020: change nothing.** No ticket, consumer admission, token, origin or CSP changes.
- **What the page may call: changes nothing.** No command, file under `capabilities/` or IPC payload changes.

**The drafter's reading of the architect's checks:**
- Principles: CRS is unchanged, and nothing touches JSON on a hot path.
- Module: engine only.
- ADR-006: no change.
- ADR-034 decision 4: §2.4's rows, the empty geometries made only of empty parts among them, take treatment (a), refused by name; nothing is silently dropped.
- docs/08: R0 (read volume, before code) and R6. The file whose every box is of the first kind is not measured, and no claim is made of it (§2.3, §5).
- Scope: the second kind and the seams are out.
- No new interface and no new `pub` item; the one new crate-private enum has product callers.
- One verbatim quotation (D-7).
- No new engine message.

## §10. Rule (00), merge order, and out of scope

- **Rule (00):** left for the custodian.
- **Merge order:** on main, after P0, the advisor's KNOWN-LIMITATIONS words, both form gates and both build gates. Independent of the v0.2 KNOWN-LIMITATIONS piece, and of the C-3 seam test and fix (ADV-2026-12-16-16 item 8).
- **Out of scope:**
  - `release/v0.2`, and whether v0.2 carries the fix (the human's);
  - the second kind;
  - the seams;
  - the sanity check;
  - the status line's words;
  - the shell's budget check, and any bound in the shell on a file whose every box is of the first kind (the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`);
  - the manifest and the exports' rows (the proposed node of ADV-2026-12-16-03 item 2, placed after this piece's form gates);
  - whether the engine's decoders can hand on a row whose geometry is empty as a row with no shape (ADV-2026-12-16-14 item 8's proposed node; lead-data's reading after the tag).

## §11. KNOWN-LIMITATIONS

There is one new item on main, numbered with the next free number at the build's commit. Its words are the advisor's, ruled after P0-2 and P0-3 have run and before the form gates (ADV-2026-12-16-09 item 10; ADV-2026-12-16-14 item 7), and committed as given. They say what ADV-2026-12-16-03 items 2 and 7 and ADV-2026-12-16-09 item 2 ask; they cover ADV-2026-12-16-14 item 2's declared change and item 5's case; and, if item 3's fallback is taken, they say that the fault stays for point files.

## Open points (for the advisor; none blocks the commit)

1. **The KNOWN-LIMITATIONS words for main** (ADV-2026-12-16-09 item 10; ADV-2026-12-16-14 item 7): the advisor rules them after P0-2 and P0-3 have run, before the form gates.
2. **The MultiPoint row's file** (ADV-2026-12-16-14 item 3). The ruling places each shape in a file whose encoding reads its type. No encoding of this build reads a MultiPoint, and a file that declares MultiPoint is refused at the open (D-5), so no such file exists for that shape. **Default:** file E-MPt is Point declared; main refuses the row there by its type, before its empty Point is read. The shape is in §2.4's declared change twice over, as a type the open's encoding does not read and as an empty geometry made only of empty parts. Nothing waits on this point.
3. **The KNOWN-LIMITATIONS ceiling** (§7). ADV-2026-12-16-14 item 6 grows only the test file, so the item's 24 lines must hold the words for both ADV-2026-12-16-14 item 2's declared change and item 5's case. If the advisor's words need more, raising the ceiling is the advisor's call before the build. An overrun is class 8. Nothing waits on this point.

## Amendments

None.
````

## 2. The changes, one line each (paraphrase, mine)

- **Item 1 (commit with open point 1's default).** Header: "Committed when" now rests on ADV-2026-12-16-14 item 1 and lists what still goes to the advisor before the form gates. The old open point 1 is closed, its default now the §2.4 bullet.
- **Item 2 (the rule narrowed once more).** §2.3's title and bullets, §1's fourth claim, §2.2 (a new bullet on empty-part geometries of 21 bytes or more), §2.4's third bullet (now firm, with the ruling's reasons and the reading that main refuses these today), §5's declared changes, falsification and gaps, and P0-3's "breaks the rule" table row, all narrowed to: null, empty under 21 bytes, or the empty Point of either constant.
- **Item 3 (P0-2 shows main).** §3 P0-2 gains files E-MP, E-R3 and E-MPt, each with its shape at row 1 after a control, given byte by byte. §3's table gains two rows: refused as read, which proceeds; read by main, which leads to an amendment taking the shape out before the form gates. D-5 and D-6 gain the three shapes by symbol and size (r3). §2.4 and §5 say what follows if main reads one. Open point 2 records that no file can read a MultiPoint.
- **Item 4 (CV-12's row).** §4 gains fixture R-M, a MultiPolygon of two empty parts with a NULL struct. CV-12 asserts it on q2, q4, q6 and q9 with the zero-rings text. CV-11 leaves R-M out and says why. M3's row names R-M.
- **Item 5 (all-first-kind file).** §2.3 gains a paragraph covering main, the three cases after the change, what bounds it, what the user is shown, and that it is not measured. §2.3's budget bullet now takes in the C-3 reading's section 4 and names its three cases as declared, with the node. New D-16 gives the shell's bounds by symbol. §5's declared changes and gaps, §1's may-not list, §9 and §10 follow.
- **Item 6 (ceiling).** §7's test-file ceiling goes from 590 to 615 (+25 for item 4; +0 for items 3 and 5), and the total goes from 949 to 974 over 4 files. Open point 3 asks whether KNOWN-LIMITATIONS' 24 lines hold the words.
- **Also, mine:** Authority, Pins and Order (ADV-2026-12-16-14 item 7; ADV-2026-12-16-16 item 8; the C-3 reading) are updated. §11 now names when the words come and what they cover. D-6 corrects the Polygon sizes: one empty ring is 13 bytes, not 18. §2.2's length-guard bullet is made precise.

## 3. Item 2 in the form's own words (my words, as in the fence)

- **The rule as narrowed** (§2.3's title): no query with an area that ends cleanly on main may stop after the change on a row whose geometry is null, is an empty geometry under 21 bytes, or is an empty Point written with the bits of either constant. Its bullets: a null geometry is never kept, by the IS NOT NULL guard and the length guard; an empty geometry under 21 bytes is never kept, by the length guard; an empty Point with either constant's bits is never kept.
- **The declared change** (§2.4's third bullet): an empty geometry of 21 bytes or more made only of empty parts now stops every map area query by name. The examples are a MultiPolygon or MultiLineString of two or more empty parts (27 bytes or more), a Polygon of three or more empty rings (21 or more), and a MultiPoint holding an empty Point (30 or more). It sits beside the empty Point written with other bits (§2.4's second bullet).
- **The reasons given:** the term cannot tell such a row from a damaged one without a function, and a skip is ruled out. By reading, main's decoder refuses each such geometry wherever a stream reads it, so a read without an area that reaches the row stops on main today, which P0-2 shows.

## 4. Item 3, by reading

All three shapes are refused on main by reading. The MultiPoint is refused for its type, not for being empty, and no file can stand in an encoding that reads it.

- **MultiPolygon of two empty parts** (27 bytes, file E-MP, MultiPolygon declared). In a read without an area, `MultiPolygonBuilder::push_wkb` reads 2 parts, then part 0's byte order and type 3. `MultiPolygonBuilder::push_part` refuses its ring count of 0 as an `EngineError::Wkb` naming part 0 with zero rings, and the stream ends at that row through `GeometryBuilder::push_wkb` in `produce`. Shown by P0-2 file E-MP row 1, and the table row "The first look over E-MP, E-R3 or E-MPt streams row 0 and ends with an `engine.wkb` refusal at row 1".
- **Polygon of three empty rings** (exactly 21 bytes, file E-R3, Polygon declared). `PolygonBuilder::push_wkb` reads 3 rings, then `read_ring` refuses ring 0 for having 0 positions when a closed ring needs at least 4. The same happens under the MultiPolygon encoding through `MultiPolygonBuilder::push_part`. At 21 bytes it passes the length guard and matches neither constant, since its type bytes differ. Shown by P0-2 file E-R3 row 1, same table row.
- **MultiPoint holding one empty Point** (30 bytes, file E-MPt, Point declared). WKB type 4 is in no builder, and `READABLE_GEOMETRY_TYPES` (`engine/src/geoarrow.rs`) leaves out MultiPoint, so `encoding_for_declared_types` refuses a declared MultiPoint at the open. Under the Point encoding, `PointBuilder::push_wkb` refuses type 4 by type before reading any coordinate; the existing unit test `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` covers code 4. Shown by P0-2 file E-MPt row 1, same table row. Open point 2 holds the departure from "a file whose encoding reads its type".
- In a query with an area on main, each row has a NULL struct, so the four comparisons are not true. The row is left out and the query ends clean, which is the "before" of the declared change.

## 5. Item 5, by reading (nothing run)

- **On main:** every tile's query leaves every row out (a NaN member falls under H-1). Each covering tile completes empty and reads complete (`TileResidentSet.markTileResidentEmpty`, from the manager's terminal handling in `candidateArmSession.ts`). The map shows only the first look's rows (`UNTILED_FIRST_LOOK_ROW_LIMIT`, 10,000).
  - For a larger file, the look's terminal marks `INITIAL_TILE_KEY` partial. But `isFillComplete` reads only the covering tiles, so once the fill settles, `residencyStatusText` gives its complete sentence. Nothing says that rows are missing; the sentence says the opposite.
- **After the change:** every tile's query returns the whole file. Each batch is checked by `ingestTileBatch` before `TileResidentSet.addBatch` drops repeats. Take V as the file's distinct vertices, b as its largest batch's vertices, and the budget as `MAX_RESIDENT_VERTICES` (2,000,000):
  - **V + b fits:** nothing trips. Every row is drawn, and every later tile sends the whole file again, only for it to be dropped into `duplicatesDropped`. The complete sentence is true.
  - **V is over the budget:** `planTileEviction` evicts out-of-view tiles. Then `trimBatchToVertexBudget` trims, the tile is marked partial, `manager.setOverBudget(true, …)` sets the flag and `manager.cancelTile` cancels the stream (all in `ingestAndMaybeEstablishFrame`). The other running streams go the same way on their next batch, and no new stream starts while the flag stands without headroom.
    - The user sees the over-budget sentence. "Parts not drawn" is true, but "zoom in" does not help, because every tile returns the whole file at any zoom.
  - **V fits but V + b does not:** these are the C-3 reading's section 4 cases. The form names them as declared, with the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`:
    - out-of-view tiles evicted for nothing;
    - in-view tiles marked partial;
    - the flag raised and held, which also holds the fill queue.
- **What bounds it:**
  - `MAX_IN_FLIGHT_TILE_STREAMS` (3) and `MAX_QUEUED_TILES` (512), in `canvas/tileGridConstants.ts`;
  - cancellation when a tile leaves the cover (`TileViewportStreamManager.onCameraChange`, through `cancelTileStream`) or on a trim;
  - the held queue while the flag stands (`drainQueueIfRoom`, and `onCameraChange`'s headroom exception);
  - resident memory capped at `MAX_RESIDENT_VERTICES`.
  - Only the file's size bounds the bytes that one tile's stream reads. Neither R0 nor R6 measures this case, and it is declared as a gap.

## 6. The ceiling

974 lines over 4 files:
- `engine/src/stream.rs`: 230
- `engine/tests/covering_value_rows.rs`: 615. This is 590 plus 25 for item 4 (the R-M fixture, its encoding, CV-12 over it, CV-11's note). Item 3 adds 0, because P0-2 lives in P0's untracked test, and item 5 adds 0, because nothing is run for it.
- `engine/tests/admission_property_campaign.rs`: 105
- `KNOWN-LIMITATIONS.md`: 24

The form says this in §7's table and "Total" row. The fallback's lines count only if the fallback is taken.

Files read, all under D:/wt/read-cov-1216r unless named:
- the engine owner's index;
- ADV-2026-12-16-14, -09 and -16, whole;
- the second redraft, the C-3 reading and the probe's report, whole;
- `engine/src/wkb.rs` (builders and `Reader`, plus the MultiPoint test by offset);
- `engine/src/geoarrow.rs` (`GeometryEncoding`, `READABLE_GEOMETRY_TYPES`, `encoding_for_declared_types`);
- `engine/src/stream.rs` (Grep and short reads around `produce`'s `push_wkb` and `GeometryBuilder`; batch constants);
- `engine/src/fixture.rs` (`GeometryMode`, `DeclaredTypes`);
- under frontends/shell/src: `canvas/tileIngest.ts` (whole), `canvas/tileGridConstants.ts` (part), `streaming/tileViewportStreamManager.ts` (`onCameraChange`, plus Grep), `residency/candidateArmSession.ts` (`isFillComplete`, `emitResidencyStatus`, `ingestAndMaybeEstablishFrame`, the first look's terminal, plus Grep), and `residency/residencyStatus.ts` (Grep);
- D:/wt/covprobe/engine/tests/covering_value_probe.rs (whole).

I did not read the kernel README's owner's index, `docs/PREREGISTRATION-TEMPLATE.md` or `governance/AUTONOMY.md` this time. The form keeps the second redraft's shape, which was built against them.

REPORT PATH: state/drafts/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-full-form-third-redraft-lead-data-draft.md
sha256: not computed here, because I have no tool that hashes. The custodian computes it from these bytes at filing.
No call was refused.
