COVERING REDRAFT: drafted; SPLIT one switch; RULE needs the advisor; OPEN POINTS 6; CEILING 740 lines

Summary:
- The map entries keep rows whose box is unsound. These are the viewport query, the tile streams and the projected entry, plus the experimental seams, which are map-side. The publish entry, `stream_for_publish`, keeps today's four comparisons byte for byte. That entry is how both the Current view export and `publish-bundle --bbox` read their rows. build_sql tells the two apart with one match in one private helper, on a new crate-private two-variant enum carried in `StreamPlan`. No new `pub` item is needed.
- The term is one parenthesised conjunct after the caller's predicate. It uses no function except `octet_length`. It keeps the `geometry IS NOT NULL` guard (item 4) and adds a length guard: a blob shorter than 21 bytes is never kept, because no encoding of this build can decode one. That guard keeps the rule for every empty Polygon, MultiPolygon, LineString and MultiLineString, and for every zero-length blob.
- BLOCKING (OP-1): the term cannot keep the rule for an unsound-box row whose geometry is 21 bytes or more and that the decoder refuses. That covers an empty Point (NaN coordinates), a row of the wrong type, and malformed WKB. Keeping the rule for those means the stream skips a row where item 31 says it stops. Its words are below, not in the form, and the build waits on the ruling.
- By reading: the repository's fixture writer writes whatever box it is given, never checked, and cannot write a NULL box. Its private `bounds_of` would give [+inf, +inf, -inf, -inf] for a geometry with no positions, but nothing in the tree calls it with one. The repository holds no copy of the format's text. What writers and the format give an empty geometry is not established.
- My expectation, not a claim: an OR whose second branch the statistics cannot decide removes zone-map pruning. R6 may therefore cross item 6's bounds; if it does, the build stops (OP-4).

## 1. The form

Path: governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md

````markdown
# The covering-value fault: rows left out of a query with an area (preregistration, full form)

- **File:** `governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md`
- **PLAN node:** `covering-value-fault-rows-left-out-of-a-query-with-an-area` (S2, a fault a user can meet; ADV-2026-12-06-18 item 1).
- **Authority:**
  - ADV-2026-12-16-03, items 1 to 11 (the form back for one round: keep for the map, the exports keep today's clause);
  - ADV-2026-12-06-18, items 1, 2, 3 and 5;
  - ADV-2026-12-16-02, items 3 and 4; ADV-2026-12-06-09, item 3; ADV-2026-12-05-52 (as the first draft cited them);
  - ADV-2026-11-29-06, item 2 (the posture sentences);
  - ADV-2026-11-18-02, item 2 (grounds: architecture).
- **Drafted by:** lead-data, as a draft only. Every decision in it is a draft that the gates check.
- **Form:** full, with both form gates and both build gates (ADV-2026-12-16-03 item 11). Under AUTONOMY §21a a property under test changes (the campaign's P1 and P3 oracles, §4 O-2), and §25 (e) applies.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Not committed until:** the advisor has ruled the redraft's open points, the blocking one (§2.4) among them, and the architect's narrow read of §2.2 (ADV-2026-12-16-03 item 5) has been answered. Each ruling enters this text before the commit.
- **Pins:**
  - main at 069d5944b975b22b2886967f54758f184296d7fa;
  - the probe's report, `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md` (the probe at e6f0d361);
  - lead-data's read, `state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md`.
- **Why a new file:** no form holds this node.
- **Out of scope:**
  - `release/v0.2`. Its KNOWN-LIMITATIONS item is a piece of its own, drafted apart (ADV-2026-12-16-03 item 10). Whether v0.2 carries the fix is the human's.
  - `protocol/`, `frontends/` and `kernel/` are not changed.
- **Rule (00):** left for the custodian.

## §0. Disclosure: facts and hypotheses

Facts re-read at 069d5944 are marked (r). Facts carried from the first draft's read at 16d1a1e1 are marked (c).

**D-1 (r). One clause, four arms, one caller.** `Dataset::build_sql` in `engine/src/stream.rs` writes the covering-bbox clause as four comparisons joined by AND, in four arms:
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

**D-5 (r). Every empty or unreadable geometry that a stream reads stops it by name.** In `engine/src/wkb.rs`:
- an empty Polygon ("zero rings") and an empty MultiPolygon or MultiLineString ("zero parts") are refused;
- so are a line with fewer than 2 positions and a Point with a NaN coordinate;
- a zero-length blob is refused in `Reader::new`;
- a ring with fewer than 4 positions or not closed is refused;
- a wrong type and EWKB flags are refused.

A null geometry is refused by `binary_value` in `engine/src/stream.rs`. Each refusal is an `EngineError::Wkb`, raised in `produce` through `push_wkb`, and the stream ends at that row. This is what KNOWN-LIMITATIONS item 31 states.

**D-6 (r). The shortest WKB any of this build's encodings decodes is a Point: 21 bytes** (1 + 4 + 16).
- Every other decodable row is longer: a LineString at least 41 bytes, a MultiLineString at least 50, a Polygon at least 77, a MultiPolygon at least 86.
- An empty Polygon, MultiPolygon, LineString or MultiLineString is 9 bytes.
- One of those with a single empty part is 18 bytes.
- An empty Point is 21 bytes.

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
- Not established: what GDAL, GeoPandas, DuckDB or the format's own text gives an empty geometry's covering.

**D-9 (r). Two files pin today's clause text** (by a Grep over the tree outside `state/` and `site/`):
- `engine/src/stream.rs`: `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly`, through `BBOX_COND`, and the three `build_sql` calls in that module's tests.
- `engine/tests/admission_property_campaign.rs`:
  - `composed_sql`;
  - `check_composed`, which requires the last four children of the top-level AND to be the four comparisons (P1(a)) and counts every non-operator function anywhere in the statement as a P3 violation, `read_parquet` apart;
  - `stream_check`'s count oracle (P1(b)).

**D-10 (r). The composition rule.**
- ADR-021 decision 4 fixes `WHERE (<predicate verbatim>) AND <bbox> [AND <ranges>]`.
- Decision 9's two sentinels stand in for `AND <bbox>` at the predicate's right edge.
- ADR-023 says a projection changes the SELECT list only. ADR-023 is Proposed and binds nothing, per the engine's owner's index.
- The kernel's publish refuses a predicate-carrying query, by the comment on `PublishScope::to_query`. The publish entry therefore carries no predicate.

**D-11 (c). The shell, read from code by the first draft and not shown.**
- The untiled first look carries `bbox: null` and a row limit of 10,000.
- Later tile queries carry an area.
- A row the first look held, once evicted, is fetched again only by a tile query, or by a new generation (Apply, Clear or reopen).

**D-12 (r). KNOWN-LIMITATIONS.**
- Item 31 says, in paraphrase:
  - a null or unreadable geometry that a stream reads stops it by name, and nothing is skipped;
  - an area stream reads only rows whose box meets the area, so a null geometry with a null box is not read by one.
- Items 9, 22 and 53 bear on the covering.
- Items 8 and 42 bear on the Current view export.
- The next free number at 069d5944 is 88.

**H-1, not established.** The NaN row's fate on main depends on its row group's statistics: a filter the statistics prove always true is not evaluated per row. The probe's N results fit this; nothing showed it.

**H-2, not established.** An OR whose second branch the statistics cannot decide may remove DuckDB's zone-map pruning. kernel/RESULTS.md's baseline section infers that pruning: a near-quarter query on the S raster file reads 51.8%.

**H-3, not established.** A WHERE that names the geometry column may stop the area condition being pushed into the Parquet scan, so the geometry is read for rows the area test drops today.

**Fixture-drive confound (§15a).** R6's tester records whether the S raster file was read from C: or D:.

## §1. What this piece may and may not claim

**First kind: the covering's own columns show it.** A row's box is unsound if any of these holds:
- the struct is NULL;
- a member is NULL;
- a member is NaN or infinite;
- xmin > xmax, or ymin > ymax.

A box with a NaN or infinite member on a geometry that is not empty is first kind, and it is kept (ADV-2026-12-16-03 item 3).

**Second kind: the columns cannot show it.** A finite, ordered box that does not cover its geometry: zeros, inward, moved. Nothing is checked for it in this piece. It stays a limitation (item 7).

**May claim, after the build:**
- Through the map entries (`stream_with_cancel`, `stream_projected_with_cancel`), every query with an area streams a row whose geometry the open's encoding reads and whose box is first kind, whatever its row group holds.
- A row with a sound box is streamed exactly when its box meets the area, as today.
- The publish entry's clause is today's, byte for byte.
- No query with an area through the map entries that ends cleanly on main stops after the change, for every row that §2.4 does not name.

**May not claim:**
- anything about the second kind;
- anything for the rows named in §2.4 until the advisor's ruling is entered;
- anything about the experimental seams' pre-selection;
- any cost figure before R6;
- anything about the app beyond R7;
- any change to an export's rows, to the manifest, or to ADR-017.

ADR-006: area queries stay pure transforms. No undo class changes. No wire change (SKP or MCP). No user-visible string changes.

## §2. The change

### §2.1 What the map reads (ADV-2026-12-16-03 item 1)

B: a row whose box is unsound is kept in every query with an area that the map makes. There is no refusal at the open, no read at the open, and no wire change.

### §2.2 The term, and the split (items 2, 4 and 5)

**How build_sql tells the two apart: one switch, no new `pub` item.**
- A new crate-private enum in `engine/src/stream.rs`, `CoveringAreaRule`, has two variants:
  - `KeepUnsoundBoxes`, for the map;
  - `BoxOnly`, for publish.
- It is carried as one new `pub(crate)` field of `StreamPlan`:
  - `StreamPlan::for_publish` sets `BoxOnly`;
  - the six other plan literals set `KeepUnsoundBoxes`;
  - `stream_inner` passes it to `build_sql` as one new parameter.
- One private helper, used at all four arms, holds the one `match` on it and returns the condition text.
- The bound parameters, their order and their count are unchanged.

**The term for the map entries,** written out with a caller's predicate. Without a predicate, the WHERE is the term alone:

```text
WHERE (<predicate verbatim>) AND (({xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?) OR ({geom} IS NOT NULL AND octet_length({geom}) >= 21 AND ({xmin} IS NULL OR {ymin} IS NULL OR {xmax} IS NULL OR {ymax} IS NULL OR NOT ({xmin} >= -1.7976931348623157e308 AND {xmin} <= {xmax} AND {xmax} <= 1.7976931348623157e308 AND {ymin} >= -1.7976931348623157e308 AND {ymin} <= {ymax} AND {ymax} <= 1.7976931348623157e308))))
```

**The publish entry's clause**, today's text, unchanged. The publish entry carries no predicate (D-10):

```text
WHERE {xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?
```

How the term is written and what it does:
- `{xmin}` and the others are the covering paths as `build_sql` renders them. `{geom}` is the primary geometry column, quoted as `build_sql` quotes it.
- 21 is `MIN_DECODABLE_WKB_BYTES` (§7).
- The two constants are `f64::MAX` rendered by Rust's `{:e}` formatting.
- The finiteness test uses comparisons only, so it binds whatever numeric type a leaf has. A NaN fails it under IEEE comparison and under DuckDB's NaN-largest order alike (P0-1 and P0-3 check both).
- **The `geometry IS NOT NULL` guard stays (item 4).** A row with a null geometry is not read by a query with an area. `octet_length` of a NULL is NULL, so the length guard excludes it as well. The two guards overlap, and §4 M1 says so.
- **The length guard** keeps out of the keep-disjunct every blob shorter than the shortest WKB any encoding of this build decodes (D-6). That covers every empty Polygon, MultiPolygon, LineString and MultiLineString, every such geometry with one empty part, and a zero-length blob.

### §2.3 The rule (item 3): no query with an area that ends cleanly on main may stop after the change

How the term keeps the rule. A query that ends cleanly on main can stop after the change only on a row that main's clause did not read, the keep-disjunct now reads, and the decoder refuses (D-5).
- **A row whose geometry decodes** never stops the stream, so keeping it cannot break the rule.
- **A row whose geometry is under 21 bytes** is never kept by the keep-disjunct, so it is read only where main read it.
- **A row read by the first disjunct** is read where main's four comparisons read it. The term carries main's four comparisons unchanged as its first disjunct.

What it costs:
- Every unsound row with a readable geometry is in every map tile's result: bytes, decode, the shell's dedupe by id, and each tile's LIMIT. For a file whose boxes are all NULL, every tile returns rows up to its limit.
- There is per-row evaluation of the keep-disjunct, H-2 and H-3, and the length guard's read of each blob's length.
- None of this is measured until R6.

What it does not cover: §2.4.

### §2.4 Held for the advisor before this form is committed

These rows are kept by the keep-disjunct and refused by the decoder: their box is first kind, and their geometry is 21 bytes or more but unreadable. Examples are an empty Point (NaN coordinates), a row whose type the open's encoding does not read, a ring under 4 positions or not closed, a MultiPolygon part with zero rings beyond 20 bytes in all, trailing bytes, and EWKB flags.

On main an area query passes such a row by wherever its box does not meet the area. After the change every map area query reads it and stops by name. The term alone cannot keep the rule for them: no SQL test of this build sees every refusal of the decoder.

The ruling (the redraft's open point 1) enters here before the commit, with its §4 test (CV-12) and, if it adds code, its §7 lines. The build does not start before it.

### §2.5 The routes (the read's section 2, and those added here)

| Route | Has an area | Engine entry | Reached by the change |
|---|---|---|---|
| SKP viewport query, no projection | yes | `open_engine_stream`, then `stream_with_cancel` | yes |
| SKP viewport query, with a projection | yes | `open_engine_stream`, then `stream_projected_with_cancel` | yes (CV-9a) |
| Shell tile streams | yes | the kernel's `build_viewport_query`, then the two rows above | yes |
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

ADR-017 and the manifest's `covering-bbox-intersects` filter are untouched, so Q4 falls away (item 2).

### §2.6 C-1's first clause, against the status-line form's Amendment 4 (item 8)

- Over the map's views after the build, a first-kind box no longer leaves a readable row out. The case Amendment 4 declares not covered therefore narrows to views from which a second-kind box has left rows out, with §2.4 held for the ruling.
- Amendment 4 stays true as written, because it is conditional on rows having been left out. This piece changes no line of the G-ST form.
- An export of the Current view still leaves first-kind rows out, as on main. The status line does not speak of exports, and KNOWN-LIMITATIONS says it (§11).

### §2.7 Other parts

- **Refusal:** none.
- **Seams and the sanity check:** not changed.
- **Portability:** not required; no OS-dependent feature is added or changed.

## §3. P0, before code (by a tester, on main at the form's pin, on the probe's method: one untracked engine test, no app, no new install)

**P0-1. The bind check.** Through `spatial_engine::fixture::configured_connection`, small files with covering leaves typed DOUBLE, FLOAT, INT32, INT64 and DECIMAL(18,3). It records whether today's clause and the term each bind, and that the two constants read back as `f64::MAX`.

**P0-2. The empty-geometry step (item 3).** File E is written by a local `ArrowWriter` in the shape of the probe's file A: Polygon declared, the struct and its four Float64 children nullable. Its rows:
- row 0: a control 300 m square with its own box;
- row 1: an empty Polygon (WKB, zero rings, 9 bytes) with a NULL struct;
- row 2: an empty Polygon with all four members NaN.

Through `Dataset::open`, `stream_with_cancel` and `next_into`, P0-2 records the open and the stored values (as the probe's `dump_stored`). Then, for each query, it records the ids streamed and the end, with any refusal's text:
- the first look: `ViewportQuery::all()` with the first look's limit of 10,000;
- q2, the control's extent with a 500 m margin;
- q4, the control alone;
- q6, the area around the origin;
- q9, an area far from every row.

**P0-3. The term as text.** Through the same connection, the term with each area's binds is run over files E, A, B and N, the probe's three files written again by the probe's own writers. It records which ids each area keeps.

| Observation on main | What it means | Build |
|---|---|---|
| The first look over E ends with an `engine.wkb` refusal at row 1 or row 2 | as item 31 and D-5 read | proceeds |
| The first look over E ends clean, or streams row 1 or row 2 | the reading of D-5 is wrong for an empty Polygon | stops before code; to the advisor |
| An area query ends clean and streams neither row 1 nor row 2 | under the rule; CV-10 and CV-11 pin it after the change | proceeds |
| An area query streams row 2 and stops by name | outside the rule (it stops on main, by H-1); recorded; after the change it may end clean, as declared in §5 | proceeds |
| An area query streams row 1 | contradicts the reading of today's clause | stops; to the advisor |
| The open refuses E | no query runs on main | stops; the advisor decides whether E stays a fixture |
| P0-3: the term keeps row 1 or row 2, keeps a sound row whose box misses the area, or leaves out a non-empty first-kind row | the term does not do what §2.2 says | stops; to the advisor |
| P0-1: a type binds today and not with the term, or a constant does not read back as `f64::MAX` | the term is not portable across leaf types | stops; to the advisor |

**P0-4. R2:** the new test file is red on main as §4 predicts.

## §4. Tests, red first on main

All tests are in the new file `engine/tests/covering_value_rows.rs`. They run through `Dataset::open`, `stream_with_cancel`, `stream_projected_with_cancel` (with `admit_projection(&[])`), `stream_for_publish` (with `resolve_projection(&[])`) and `next_into`, as the probe did. Ids are decoded from the IPC id column. Files are written under the test's own TMP.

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

### Queries

These are the probe's queries:
- q1, no area;
- q2, the whole extent with a 500 m margin;
- q3, a cut of each damaged row, or a margin-only area for the inward row;
- q4, the control alone;
- q5, an area containing each damaged row;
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
| CV-5 `a_sound_covering_row_is_streamed_exactly_when_its_box_meets_the_area` | In every file and every area query: the control rows, by their box | green on main and after |
| CV-6 `a_finite_ordered_box_that_misses_its_geometry_is_still_read_by_its_box` | On B: ids 1 and 3 exactly when their stored box meets the area (q6 streams 1; q3 leaves 3 out; q7 streams 3). The declared limit | green on main and after |
| CV-7 `a_null_geometry_row_with_a_null_covering_is_not_read_by_a_query_with_an_area` | On A2: every area query streams only the control and ends None | green on main and after |
| CV-8 `a_query_with_no_area_is_unchanged` | On A, B and N1 to N3: `ViewportQuery::all()` streams every id. On E: it ends with an `engine.wkb` refusal at the first empty row | green on main and after |
| CV-9a `the_projected_entry_keeps_the_same_rows_as_the_viewport_entry` | On A, q2, q3 and q5: `stream_projected_with_cancel` streams the same set as `stream_with_cancel`, ids 1 and 2 included | red |
| CV-9b `the_publish_entry_leaves_out_an_unsound_box_row_as_today` | On A, q2, q3 and q5: `stream_for_publish` streams the control only where its box meets the area, never ids 1 or 2, and ends None. The declared limit of item 2 | green on main and after |
| CV-10 `an_empty_geometry_whose_box_is_unsound_is_not_read_by_a_query_with_an_area` | On E, q2, q4, q6 and q9: only the control, by its box; rows 1 to 3 never; the end is None | rows 1 and 3 green, predicted; row 2 as P0-2 records |
| CV-11 `no_query_with_an_area_that_ends_cleanly_on_main_stops_after_the_change` | Over B, A, A2, N1 to N3 and E, each area query of this section through both map entries ends None | green, except where P0-2 records a stop for E row 2 |
| CV-12 | held for §2.4's ruling | — |

### The oracle changes (the only existing assertions that change)

- **O-1.** In `engine/src/stream.rs`, `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly` gains a rule axis:
  - under `KeepUnsoundBoxes`, each bbox cell's suffix carries the §2.2 term;
  - under `BoxOnly`, it carries today's `BBOX_COND`, byte for byte.

  The three `build_sql` calls in that module's tests pass the new argument and assert nothing new.
- **O-2.** In `engine/tests/admission_property_campaign.rs`:
  - `composed_sql` takes the term.
  - `check_composed` requires the top-level AND's last child to be the term: an OR whose first child is the four comparisons in today's order, and whose second child is the guarded keep-disjunct, compared node by node with the engine's own text.
  - Its predicate-operand checks read the children before that last one. The total parameter count stays 5.
  - The whole-statement P3 count exempts `octet_length` inside that last child, and nothing else and nowhere else. If DuckDB's serializer gives any other node of the term a forbidden class, the build stops (§5).
  - `stream_check`'s count oracle takes the term.
  - The campaign's fixtures stay sound, so its expected sets do not change.

### Mutations (each observed by applying it, running the named tests, recording the failure by name, and reverting it)

| Mutation | Turns red |
|---|---|
| M1: drop the `IS NOT NULL` guard and the length guard together (either alone is covered by the other for a null geometry, D-6) | CV-7, CV-10 |
| M2: drop the length guard | CV-10, CV-11 |
| M3: drop the four `IS NULL` disjuncts | CV-1 |
| M4: drop the four `f64::MAX` bounds | CV-4 |
| M5: drop `{xmin} <= {xmax}` | CV-2 |
| M6: `StreamPlan::for_publish` sets `KeepUnsoundBoxes` | CV-9b |
| M7: `stream_projected_with_cancel`'s plan sets `BoxOnly` | CV-9a |
| M8: today's clause restored at the plain arm only | CV-1, O-1 |

## §5. Predictions · declared unchanged · invalidators · falsification

**Predictions:**
- CV-1 to CV-4 and CV-9a are red on main and green after.
- CV-5 to CV-8 and CV-9b are green on main and after.
- CV-10 and CV-11 are green after, and on main as P0-2 records.
- O-1 and O-2 are green after.
- No result set changes for a file whose boxes are all sound.

**Declared changes:**
- A first-kind row with a readable geometry is in every area query on every route marked "yes" in §2.5.
- An area query that stopped on main on an empty geometry with a NaN box (H-1) may end clean after.

**Declared unchanged:**
- the open, with no new read;
- sanity, `describe`, the wire and the manifest object;
- the publish entry's SQL and every publish byte;
- the first look, and any query with no area;
- tier results;
- the seams' pre-selection;
- the bound parameters;
- `produce` and every decoder.

**Invalidators (each stops the build, and the numbers or records go to the advisor):**
1. an existing test other than O-1 and O-2 changes its outcome;
2. a P0 stop of §3;
3. R6 shows the near-quarter read volume up by more than 5 points, or p95 up by more than 20%. These two bounds are stop conditions, not claims (item 6). The fallback is not in this form; it would be an amendment of its own;
4. the build needs a file outside §7, a second switch, or a new `pub` item;
5. a P3 exemption beyond §4 O-2's.

**Falsification:**
- after the build, a first-kind row with a readable geometry is missing from an area query of CV-1 to CV-4 or CV-9a;
- a sound row's presence differs from its box;
- an area query that ends cleanly on main stops after, outside §2.4.

**Declared gaps:**
- the second kind;
- §2.4 until ruled;
- the seams;
- H-1;
- the pan away and back (a reading);
- each tile's LIMIT spent on unsound rows (not measured);
- the app beyond R7.

## §6. Instruments and heavy runs

Assertions only, apart from R6. No cost is claimed before R6. The machine rules are those of each run's brief. No bound is raised without the advisor's word.

| Run | What | Bound |
|---|---|---|
| P0-B, P0-R | Build, then run, the P0 probe test on main (§3) | 30 min, then 10 min |
| R1 | Build the engine and its tests | 30 min |
| R2 | Red first on main: the new test file | 15 min |
| R3 | Green: the whole engine test run once, then the kernel tests once | 45 min each |
| R4 | Mutations M1 to M8, each on its named tests | 15 min each |
| R5 | The admission property campaign | 20 min |
| R6 | Cost (docs/08): read volume and p50/p95 latency of the scale pass's ScanOnly near-quarter and 1/64 queries on the S raster file (kernel/RESULTS.md's baseline section), at main and at the head, on the same machine with the same flags. The tester names the docs/08 dataset row and the drive in its brief | 90 min in total |
| R7p, R7 | Shell preparation, then `frontends/shell/e2e/open-fills-fit-view.mjs` once, as a regression | 20 min, then 45 min |

## §7. Declared values and ceilings

- **`MIN_DECODABLE_WKB_BYTES = 21`**, a private constant at its own site in `engine/src/stream.rs`. It is the size of a WKB Point (1 + 4 + 16), the shortest WKB any encoding of this build decodes. It bounds what the keep-disjunct may keep.
- **Ceiling (ADV-2026-12-16-03 item 11), by AUTONOMY §21c's rule:** insertions plus deletions, comments and tests counted, per file, by `git diff --numstat origin/main...HEAD` read at a named commit. The form and the custodian's records are excepted.

| File | Ceiling |
|---|---|
| `engine/src/stream.rs` | 180 |
| `engine/tests/covering_value_rows.rs` (new) | 460 |
| `engine/tests/admission_property_campaign.rs` | 80 |
| `KNOWN-LIMITATIONS.md` | 20 |
| **Total** | **740 over 4 files** |

An overrun is class 8, and this section is never edited to match. A ruling under §2.4 that adds code enters its own lines here before the commit.

## §8. Block on sight

1. Any change under `protocol/`, `frontends/` or `kernel/`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change on `release/v0.2`.
3. The publish entry's clause other than today's text, byte for byte.
4. The term written other than through the one helper, or differing between the four arms or between the two map entries.
5. More than one `match` on `CoveringAreaRule`, or a new `pub` item.
6. A change to the bound parameters' order or count.
7. A change to `produce`, to any decoder, or to which rows a stream skips, until §2.4 is ruled and entered.
8. A new `EngineError` variant, or new refusal text.
9. Any change to the manifest filter object, its kind, or ADR-017.
10. Any change to `engine/src/predicate.rs` or to admission.
11. Any open-time read of row values.
12. Any change to the seams.
13. A changed assertion outside O-1 and O-2, or a P3 exemption beyond O-2's.
14. KNOWN-LIMITATIONS words other than the advisor's.
15. A cost or perf claim without R6's numbers.
16. An unsound fixture added to the campaign.

## §9. Gates, posture, and the drafter's reading

- **Form gates:** the architect and the reviewer. Before the commit, the architect's narrow read (item 5) covers ADR-021 decisions 4 and 9, ADR-023's rule and the campaign's P1, against §2.2's term and split.
- **Build gates:** the reviewer and the architect.
- **R6:** the tester.

**Posture (ADV-2026-11-29-06 item 2), the drafter's reading; each gate says it in so many words:**
- **What docs/09 covers: changes nothing.** The piece adds engine-authored SQL only: comparisons, IS NULL and the built-in `octet_length`. It adds no grant, approval, network use, extension or caller-authored text. Predicate admission and its parser are unchanged. Both exports keep today's clause, so an export's approval names the extent its rows are taken by, as today.
- **ADR-019 and ADR-020: change nothing.** No ticket, consumer admission, token, origin or CSP changes.
- **What the page may call: changes nothing.** No command, file under `capabilities/` or IPC payload changes.

**The drafter's reading of the architect's checks:**
- Principles: CRS is unchanged, and nothing touches JSON on a hot path.
- Module: engine only.
- ADR-006: no change.
- docs/08: R6.
- Scope: the second kind and the seams are out.
- No new interface and no new `pub` item; the one new crate-private enum has product callers.
- One verbatim quotation (D-7).
- No new engine message.

## §10. Rule (00), merge order, and out of scope

- **Rule (00):** left for the custodian.
- **Merge order:** on main, after both form gates and both build gates. Independent of the v0.2 KNOWN-LIMITATIONS piece.
- **Out of scope:**
  - `release/v0.2`, and whether v0.2 carries the fix (the human's);
  - the second kind;
  - the seams;
  - the sanity check;
  - the status line's words;
  - the manifest and the exports' rows (the proposed node of ADV-2026-12-16-03 item 2, placed after this piece's form gates).

## §11. KNOWN-LIMITATIONS

There is one new item on main, numbered with the next free number at the build's commit. Its words are the advisor's (item 9), committed as given.

## Amendments

None.
````

## 2. Open points for the advisor

1. **BLOCKING: the rule's residual (§2.4).** The term keeps the rule except for one class of row: its box is first kind, and its geometry is 21 bytes or more but the decoder refuses it (an empty Point, a wrong type, malformed WKB). No SQL in this build sees every refusal of the decoder. The only way I find to keep the rule for these rows is a skip, and per the brief it is not in the form.
   - **The skip, its words for you, not in the form:** "In a stream for an area of the map, a row that the stream reads only because its covering.bbox values are missing, not numbers, infinite or inverted, and whose geometry the open's encoding cannot read, is passed over as that area's stream passed it over before: the stream does not stop for it, and the row is not drawn. A row whose box values meet the area still stops the stream by name, as item 31 says."
   - **What the skip costs:**
     - `produce` and the decoders change. The polygon, multipolygon and point builders would have to roll back a refused row; the two line builders already do.
     - The producer must know whether the four comparisons held. It can project the covering columns, which changes P1(a)'s select-list count. Or it can project a boolean of the four comparisons, which needs the four binds twice, so the parameter count goes from 5 to 9.
     - Item 31's "nothing is skipped" changes for these rows.
     - ADR-034's accepted rider (no row silently dropped) wants the architect's read, though the rows dropped are the ones main's WHERE already drops.
     - Roughly 120 more lines and a fifth file (`engine/src/wkb.rs`).
   - **The other way: you narrow the rule.** Words: "the rule holds for every row whose geometry the open's encoding reads; a row whose box values are of the first kind and whose geometry it cannot read now stops every stream for an area of the map by name." The cost: a point file holding an empty Point with a NULL box stops every tile, where today tiles pass it by.
   - **Default:** the build waits. If you want the rule exactly as ruled, the skip is the only way I find.
2. **The split (item 2).** One switch, on a new crate-private enum `CoveringAreaRule` carried in `StreamPlan`; no new `pub` item. The alternative is to switch on the existing `RowOrdering`, since publish is the only ordered plan. That adds no type, but ties the area rule to ordering. Default: the new crate-private enum. The experimental seams take the map's variant.
3. **The length guard and the campaign's P3 (for the architect's item 5 read).** `octet_length` is the term's one function, and the whole-statement P3 count would flag it. O-2 exempts it inside the last conjunct only. Whether this changes what P1 or P3 guarantees is the architect's to say. Default: the exemption as written; anything wider stops the build.
4. **R6 and the bounds.** My expectation, not a claim: the OR, and naming the geometry in WHERE, may remove zone-map pruning (H-2, H-3), so R6 may cross item 6's bounds. Default: R6 runs after the build, as item 6 has it. The alternative is an R0 in P0 that runs the term as SQL text over the S raster file before code.
5. **P0-2's scope.** Item 3's step is one polygon file. The most common case §2.4 cannot keep is an empty Point in a point file. Default: not added. You may add a second file, E-P, to P0-2.
6. **KNOWN-LIMITATIONS.** The number is the next free one at the build's commit (88 at 069d5944), and the words are yours (item 9). Default: section 3 below is my draft.

## 3. KNOWN-LIMITATIONS words for main (draft for the advisor; not the human's, not ruled)

These are written for the form as drafted, with open point 1 unruled. The last sentence depends on that ruling.

> NN. **A row whose `covering.bbox` values do not place it where its geometry is can be left out of the map, and is left out of an export of the Current view, and nothing says so.**
> The app finds the rows for a part of the map from each row's `covering.bbox` values before it reads any geometry. Where a row's box values are missing, are not numbers, are infinite, or have a minimum above the maximum on an axis, the map keeps the row in every part of the map it reads, and draws it where its geometry is. An export of the Current view, and `publish-bundle --bbox`, still take rows by their box values alone: such a row is left out of the export and nothing says so, while an export of the Whole dataset carries it. Where the box values are ordinary numbers that put the box somewhere the geometry is not, neither the map nor an export can tell: the row is left out of any part of the map, and of a Current view export, that its geometry meets and its box does not, and the map can still say it shows all features in view. A row whose geometry is null or empty is not read for a part of the map when its box values are missing or not numbers (item 31). [Open point 1: one sentence on a row whose box values are of that kind and whose geometry the app cannot read, in the words your ruling gives.]

## 4. What changed from the first draft, section by section

- Header: authority now leads with ADV-2026-12-16-03; pins moved to 069d5944; the commit waits for the open points and the architect's item-5 read; the Out-of-scope line names `release/v0.2` as a piece drafted apart.
- §0: added D-2 (the publish entry is the export routes' only engine entry), D-5 and D-6 (the decoder's refusals and the shortest WKB), D-7 and D-8 (the fixture writer and the format text, by reading), H-3, and the drive confound. Removed ADR-017 §8 as a question and the G-ST finding (now Amendment 4).
- §1: claims are limited to the map entries and to rows whose geometry decodes; the publish clause is declared unchanged; the claim on exports was removed.
- §2: choice A was removed (item 1 rules B). The term is now function-free apart from `octet_length`: the `isfinite` and COALESCE forms were replaced by comparisons. The length guard was added. The split was added (one switch, crate-private enum). The rule section and the held §2.4 were added. The route table shows both export routes as not reached. C-1 is restated against Amendment 4.
- §3: P0-2 (item 3's step) and P0-3 (the term as text) were added, with an outcome table and its stop points; P0-1 now also checks the constants.
- §4: CV-9 split into 9a (red) and 9b (green on main and after). Added file E and CV-10, CV-11 and CV-12 (held). CV-8 now pins E's no-area stop. O-1 gained a rule axis. O-2 gained the P3 exemption. Mutations rewritten as M1 to M8.
- §5: the bounds are stop conditions, not claims, and the fallback is out. Added invalidators for a second switch, a `pub` item and a wider P3 exemption. The declared change on empty geometries was replaced by the rule.
- §6: P0's two runs were added with bounds; R4 now covers eight mutations.
- §7: `MIN_DECODABLE_WKB_BYTES` declared. The ceiling is now set per file: 740 over 4 files, up from 560 total.
- §8: added blocks on the publish clause, on a second switch or `pub` item, on any skip or decoder change, on ADR-017, and on a wider P3 exemption.
- §9: the posture now says both exports keep today's clause; Q4 and Q5 became item 5's narrow read.
- §10 and §11: the manifest and the exports' rows are out, pointing to the proposed node; the KNOWN-LIMITATIONS words now wait on item 9.
- Open points: eight became six; Q1, Q3, Q4, Q6, Q7 and Q8 are ruled or fall away, and the new points are the residual, the split, P3, R6's likely outcome and P0's scope.

## 5. Every file read

All are in D:/wt/read-cov-1216g unless stated otherwise.
- engine/README.md and kernel/README.md (the owner's index sections)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-03-the-covering-form-back-one-round-keep-for-the-map-the-exports-keep-todays-clause-the-g-st-line-declared-late.md
- state/drafts/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-full-form-lead-data-draft.md
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-18-the-covering-value-fault-after-lead-datas-read-as-filed-the-grade-stands-the-forms-shape-and-one-line-for-the-status-line-form.md
- state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md
- state/consults/2026-12-16-covering-value-fault-probe-tester-report.md
- state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md
- governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md (Grep, and Amendment 4 read)
- docs/PREREGISTRATION-TEMPLATE.md
- governance/AUTONOMY.md (§21 to §21c, and §25)
- .claude/agents/architect.md
- docs/09_Security_and_Privacy.md
- docs/adr/ADR-021-row-filter-on-viewport-query.md (decisions 3 to 10, and Grep)
- docs/adr/ADR-023-attribute-projection-on-viewport-query.md (Grep)
- docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md, docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md (Grep only)
- KNOWN-LIMITATIONS.md (items 9 and 31, the item headings, Grep)
- engine/src/stream.rs (`StreamPlan`, `RowOrdering`, `IndexUse`, every stream entry, `stream_inner`, `build_sql`, the row loop around `push_wkb`, `binary_value`, the `filter_composition` tests)
- engine/src/wkb.rs (the five builders, `read_ring`, `read_line`, `Reader::new`)
- engine/src/fixture.rs (`GeometryMode`, `bbox_fields`, the row loop, `bounds_of` and its callers, `point_p1_rows_with_bounds`, `write_hostile_covering`'s start)
- engine/src/dataset.rs (`sanity_check`'s start, and Grep)
- engine/src/attributes.rs (`admit_projection`)
- engine/src/lod.rs (Grep only)
- engine/tests/admission_property_campaign.rs (`composed_sql` to `stream_check`)
- engine/tests/b1_projection_hostile_covering.rs (Grep only)
- kernel/src/lib.rs (`open_engine_stream`)
- kernel/src/publish/mod.rs (the `stream_for_publish` call)
- kernel/src/bin/publish-bundle.rs (Grep only)
- frontends/shell/src-tauri/src/publish.rs (`PublishScope`, `to_query`)
- frontends/shell/src/admission/describeSummaryText.ts (Grep only)
- tools/corpus/MANIFEST.json and engine/compat-corpus/of-record/MANIFEST.json (Grep only)
- Outside the checkout: D:/wt/covprobe/engine/tests/covering_value_probe.rs
- Not re-read in this session, carried from the first draft as marked (c): the shell's residency files, ADMISSION-PREREGISTRATION, engine/src/lod.rs's `tier_schema`, kernel/RESULTS.md, and the directives ADV-2026-12-16-02, ADV-2026-12-06-09 and ADV-2026-12-05-52.

REPORT PATH: state/drafts/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-full-form-redraft-lead-data-draft.md
sha256: not computed here (I have no tool that hashes); the custodian computes it from these bytes at filing.
No call was refused.
