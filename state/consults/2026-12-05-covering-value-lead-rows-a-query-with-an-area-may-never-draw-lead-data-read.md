*The lead-data's read on the covering-value lead, rows a query with an area may never draw. Its dispatch is noted at 2026-12-05T20:32:33Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T20:40:55Z (date -u, the hold note), with the harness's two-space indent removed (19297 bytes, sha256 541c8133a886ce1894af5a6fa973b83c6de008790a95d42c231d761c879bfdad); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:32:09.213Z to 2026-12-05T20:39:54.607Z, the model claude-opus-5-5 only (181 records); tool_use items Grep 130, Glob 8, Read 112 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a read for the advisor, not a gate verdict.*

---

COVERING VALUE: Yes. On main, a file the engine admits can hold rows whose covering value is NULL (the whole struct or one member) and rows whose covering value does not cover the geometry, because nothing at open or on the data path checks any covering value against its row. Every query with an area filters inside DuckDB on the stored covering values, so an empty row is always left out, a non-covering row is left out whenever its stored box misses the area, and the stream still ends clean (completed) with no count, status or log of the rows left out.

Everything below comes from reading the files. No test was written and nothing was run.

## 1. Admission

**(a) Empty covering value, and (b) a covering value that does not cover its geometry. Both are admitted on main.**

What reads the covering at an open:
- **The footer's metadata.** `GeoMeta::parse` calls `parse_covering` (`engine/src/geoparquet.rs`). It checks only that each of `xmin`, `ymin`, `xmax` and `ymax` is a non-empty array of strings.
- **The paths' names.** In `open_inner`, `judge_covering` (`engine/src/dataset.rs`) runs once.
  - `covering_not_addressable_reason` checks for U+0000.
  - `field_path_exists` walks each path through the file's own names (`read_file_names`, from `parquet_schema`) and the resident schema (`probe_schema`).
  - That walk refuses an ambiguous or misbound name, and an inconsistent struct child count. It records an absent path, which makes the covering unusable.
  - It checks neither the leaf column's type nor its nullability. At the last segment the walk stops without looking at the `DataType`.
- **Values, as one aggregate only.** `sanity_check` reads values only when a format rule applied, and only after the geo `bbox` member and the usability verdict.
  - Either `covering_statistics` reads the footer's Parquet min and max per path, or `covering_sample` reads `min`/`max` over the first N rows of the covering columns.
  - Both are aggregates, and SQL `min`/`max` skip NULLs. Only when every sampled value of a member is NULL does `covering_sample` return `None`, and the open then still succeeds at level `NotChecked` with a reason. Partial NULLs, zeros, swapped bounds or inward bounds change at most the aggregate extent. Nothing is refused for them.

**Checks per row, against the geometry: none on the product path.**
- In `Dataset::build_sql` (`engine/src/stream.rs`) the covering columns appear only in the `WHERE` clause, never in the projection, so `produce` never sees a covering value.
- `TaggedBatch::xy_bounds`, which feeds the publish `bounds`, is computed from the geometry and compared with nothing.
- The one check per row is in the experimental index build, `SpatialIndex::build_observed` (`engine/src/index.rs`). It refuses a non-finite or inverted box, but does not compare it with the geometry. Its `scan` reads `Float64Array::value(r)` with no null check, so a NULL slot is read as whatever the buffer holds; what that is was not determined by reading. `engine/tests/planner_seam.rs::the_product_planner_never_reaches_the_index_seam` pins this seam off the product path.

**Branch (`release/v0.2` at 7402b645): no difference for these questions.**
- `judge_covering`, `field_path_exists`, `parse_covering` and `sanity_check` exist there, and `judge_covering`/`field_path_exists` read the same as on main.
- `covering_sample` keeps the same NULL handling, but reads `read_parquet('{p}')` rather than `read_parquet_file_only`. That is the hive-key fix of KNOWN-LIMITATIONS item 85 being absent from the branch, not a covering-value difference.

## 2. A query with an area

**The viewport query.** `Dataset::build_sql` appends this clause, verbatim, in all four bbox arms (plain scan, row-group seam, index seam, and their fallbacks):

`"{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?"`

The parameters are bound in `produce` as the view's xmax, xmin, ymax, ymin. The comparison runs in DuckDB, so a row the clause rejects never reaches the producer. By SQL's three-valued logic (not run):
- **Struct NULL:** each field access is NULL, each comparison is NULL, and `WHERE` drops the row. Left out of every area query.
- **One member NULL:** that conjunct is NULL, so the `AND` is NULL or false. Left out of every area query.
- **Zeros `[0,0,0,0]`:** treated as a point at the origin. Kept only by a view that contains (0,0). For EPSG:2056 data, effectively never; for degrees, only a view spanning 0°/0°.
- **Swapped on an axis (stored xmin > xmax):** the clause becomes "the geometry's extent on that axis lies inside the view". The row is kept only by a view or tile that contains the feature on that axis, and left out by any box that only cuts it.
- **Rounded inward:** left out by any box that meets the geometry only in the margin between its true bounds and the stored ones.

**Whether the stream ends as completed: yes.**
- The producer drains and the post-check runs.
- `BatchStream::next_into` returns `None`, which `EngineSource::next_into` (`kernel/src/lib.rs`) passes on as the clean terminal.
- `EngineSource::total_batches` returns `None` by design, so there is no total to compare with.

**Whether anything says rows were left out: nothing that I found.**
- `StreamStats` counts rows generated, never rows excluded.
- `FilterPlan` (for example `ScanOnly`) names the plan, not the exclusions.
- No engine or kernel code computes the number, so no log line or Console statement downstream can carry it.

**Other routes that filter by an area all use the same `build_sql`:**
- **Shell tile streams.** Each tile is a `viewport_query` with its tile's bbox (`TileViewportStreamManager`, `candidateArmSession.ts`), through `build_viewport_query` (`kernel/src/skp.rs`) to `stream_with_cancel`, or `stream_projected_with_cancel` with columns.
- **Export, Current view.** `PublishScope::to_query`'s `ViewportBbox` arm (`frontends/shell/src-tauri/src/publish.rs`) goes through `stream_for_publish`, the same clause plus `ORDER BY`. The rows are left out and the publish completes.
  - The manifest's filter is `covering-bbox-intersects` (ADR-017 §8). It names the predicate as covering-based and not geometric intersection (paraphrase), but says nothing of rows left out.
  - `ceilings::predicted_features` predicts nothing for a bbox scope.
- **`publish-bundle --bbox`.** The same path, by `run_inner`. Not traced further.

**For contrast, the routes with no area include such rows:**
- **Whole dataset export:** `ViewportQuery::all()`, no `WHERE`. Every row, drawn in the bundle. A null geometry still stops the stream, as KNOWN-LIMITATIONS item 31 says.
- **A filter without an area:** the `WHERE` holds the predicate alone. Such rows are kept when the predicate holds. The shell's primary Apply/Clear and the default arm's `reissueUnrestricted` send `bbox: null`.
- **Describe count:** `describe_dataset` takes `row_count` from `admit_identity`'s full-file `count(*)`, so it counts every row. It is "not established" under the session-ordinal or declared-not-verified identity.

**Branch: no difference.** The same clause is in `build_sql` (four sites), and `PublishScope::to_query` and `describe_dataset`'s `row_count` basis are unchanged. I did not compare `kernel/src/lib.rs` or `index.rs` on the branch.

## 3. What a user meets (paraphrase, from the code)

This is for the default (candidate, tiled) arm, `DEFAULT_RESIDENCY_ARM`.

**On open:**
- The untiled first look is `bbox: null` with `UNTILED_FIRST_LOOK_ROW_LIMIT` = 10,000 (`tileGridConstants.ts`). It delivers empty-covering and non-covering rows if they fall among the first 10,000 rows returned, and those are drawn under `INITIAL_TILE_KEY`.
- Every later tile query has an area:
  - Rows with an empty covering are never fetched again.
  - Swapped rows come only from a tile that wholly contains them on the swapped axis, so a feature straddling a tile edge comes from no tile.
  - Inward-rounded rows come only from tiles that meet their stored box.
- By `candidateArmSession.ts`'s comments, the first-look batches are protected while the view meets their extent, and evicted once the user pans or zooms fully away. The eviction itself was not traced through `tileResidentSet.ts`.
- So with fewer than 10,000 rows, such rows show at first and vanish after panning away and back, until the next Apply, Clear or reopen. With more than 10,000, those outside the first look are never drawn.

**Status line:** the within-budget, settled-complete sentence is `Showing all ${status.residentFeatureCount} features in view` (`residencyStatusText`, `residencyStatus.ts`). It still reads "all" over a view whose rows were left out by the covering predicate. No partial or failure sentence fires, because every tile ended `Completed`.

**Export:** Whole dataset carries every such row. Current view leaves them out (or, for swapped and inward rows, leaves them out by box), and the dialog's row-scope sentence names only the extent.

**Where a count can differ from what is drawn:**
- Describe's `row_count` (the summary) against the status sentence's N after Zoom to layer.
- The Table tab (`tableSource.ts`: `bbox: null`, the filter, `TABLE_MAX_ROWS`) lists rows the map does not draw.
- A Whole-dataset bundle against a Current-view bundle over the full extent.
- A Current-view bundle can leave out an inward or swapped feature that the map draws in part through a neighbouring resident tile.
- The baseline arm's ceiling sentence divides by describe's `row_count`, but that arm is dev-only.

**Branch:** the status sentence, the first-look limit and the publish scopes are identical. I did not compare the eviction code on the branch.

## 4. What the records already say

**Searches I ran:**
- `(?i)covering` over `docs/` (11 files).
- `(?i)covering[ .-]bbox|covering column|bbox column` over ADR-028: none.
- `covering` over `KNOWN-LIMITATIONS.md`.
- `(?i)(null|empty)[^\n]{0,40}covering|covering[^\n]{0,40}(null|nan)\b` over the repository, excluding `state`, `site`, `target` and `node_modules`.
- `(?i)covering.{0,200}(null|nan\b|per row|per-row|each row|does not cover|not cover|inward|swapped|inverted|value)` over `governance/forms/engine`.
- `covering` (count) over `governance/forms` gave 75 files. I read only the engine forms named below, so a statement elsewhere in the other forms is not excluded.

**What I found:**
- **KNOWN-LIMITATIONS item 31 says it in part.** Verbatim: "A stream for an area of the map reads only the rows whose `covering.bbox` values meet that area, so a null-geometry row whose bounding box is null as well is not read by such a stream: that stream does not stop for it, and the row is not drawn." It states the rule in general, and its consequence only for a row whose geometry is also null. Nothing in it covers:
  - a drawable row with an empty covering;
  - a covering that does not cover its geometry;
  - the clean "completed" end, the "Showing all" sentence, or the export scopes.
- **KNOWN-LIMITATIONS items 9, 22 and 41.**
  - Item 9: a covering is required, and refusals are by path.
  - Item 22: the sanity check reads covering statistics or the first row group, and "convicts, never confirms".
  - Item 41: a selected feature in view but not drawn is shown with no reason.
  - None of them states the per-row case.
- **`governance/forms/engine/ADMISSION-PREREGISTRATION.md`** §2c (R-S1 to R-S3) and §3/§4 handle the covering by path and level only. Nothing is registered on per-row values.
- **`COVERING-NAMES-MISSING-COLUMN-PREREGISTRATION.md`** and **`COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md`** deal with names and paths. The full form's P0 section ("What every row records" and its row table) uses this very behaviour as a probe signal (paraphrase): a bbox stream over the true extent returning 0 rows means the offset values were read. It does not register it as a limit. I read its predictions, not its recorded P0 outcomes.
- **`GEOMETRY-POINTS-PREREGISTRATION.md`** introduced `GeometryMode::RowsWithBounds`. The fixture's own doc says, verbatim, "The bounds are written as given; they are not checked against the rows."
- **ADRs:** ADR-017 §8 names `covering-bbox-intersects` and says it is not geometric intersection. ADR-019 and ADR-023 mention the covering only for presence or outcome at open. ADR-028's matches are tile coverings. None addresses empty or non-covering values.
- **docs/05:** nothing on the covering.
- **`engine/README.md`:** the overview table says, verbatim, "SQL over the covering `bbox` columns — a linear scan". The index section says the answered predicate is `covering-bbox-intersects`, not geometry. It states the predicate, not the consequence.
- **`protocol/skp/SKP-V0.md`:** `covering_bbox` (a boolean) and `NoCoveringBbox` only.

**Branch:** item 31's sentence is present, once. I did not compare the other records on the branch.

## 5. The smallest test that would show it (described, not written)

**File:** a new `engine/tests/<name>.rs`, for example `covering_value_rows.rs`.

**Fixture:**
- **Case (b)** is writable today through `spatial_engine::fixture` with `GeometryMode::RowsWithBounds` and polygon WKB rows: zeros, x swapped, and bounds shrunk inward.
- **Case (a)** is not writable by the in-tree writer: `bbox_fields` declares all four members non-nullable, and the builders only `append_value`. It needs either a local `ArrowWriter` in the test with nullable children (in the shape of `write_hostile_covering`, plus a struct-null row and a member-null row), or a change to `fixture.rs` behind the `fixture` feature.
- **No existing fixture or corpus file** is known, by search, to hold such rows. The per-row covering values of the corpus files were not read.

**Rows:** one sound control, one struct-NULL row, one member-NULL row, zeros, swapped, inward. Coordinates in LV95.

**Assertions:**
1. The open is `Ok` and `covering().is_some()`.
2. `ViewportQuery::all()` streams every id.
3. A viewport over the full true extent streams only the control and the swapped and inward rows. It does not stream the two NULL rows or the zeros row.
4. A view cutting the swapped row leaves it out, and a view meeting only the inward row's margin leaves it out.
5. Each stream ends with `next_into` returning `None`, with no error.

As written this pins today's behaviour (it would pass now). Whether it should instead assert the wanted behaviour is for the gates.

**Where a fix would land (no fix drafted):**
- **Engine alone, nothing new on the wire:** changing `build_sql` so that NULL-covering rows reach area queries. That changes what every area route returns, including what ADR-017 §8's `covering-bbox-intersects` means in a published bundle. That is a guarantee change and a question for the custodian.
- **A check per row in `produce` cannot see these rows**, because the `WHERE` removes them first.
- **Saying so:**
  - A count at open could share `admit_identity`'s full pass, but no such pass exists for the session-ordinal tier (the admission form's boundary 6: no whole-file read). That is a question for the custodian.
  - Carrying the count, or a new refusal code, crosses into the kernel (`describe_dataset`, `error_of`), the protocol (the SKP-V0 describe payload or the §5 codes) and the shell. The text of KNOWN-LIMITATIONS item 31 would also change.

**What reading alone could not tell, and what would:**
- DuckDB's handling of a NULL struct field access, and of NaN in these comparisons: a run, or the pinned DuckDB's docs.
- Whether real writers (GDAL, GeoPandas, DuckDB spatial, Overture) emit NULL or non-covering values for any row: reading the corpus files' covering columns.
- What a float32 or non-numeric leaf does in the comparison: a run.
- The shell's exact eviction of the first look: tracing `tileResidentSet.ts`, or an e2e run.

**Branch:** `RowsWithBounds` is present, so the same test shape applies there.

## Files read
- `D:/wt-data/covering-1205/ref/`: ADV-2026-12-05-37.md, consult-kernel-stress-loop-2026-12-05.md and SIZES.txt, each whole.
- On main (`D:/wt/read-1205m`):
  - `engine/README.md`: the Owner's index section, the "Spatial index" section, and search hits.
  - `kernel/README.md`: the Owner's index section.
  - `engine/src/stream.rs`: the stream entry points (`stream`, `stream_with_cancel`, `stream_for_publish`, `resolve_projection`, `admit_projection`, `stream_projected_with_cancel`), the tail of `stream_inner`, `build_sql`, `post_check_source`, the start of `produce`, the batch-assembly lines, and search hits.
  - `engine/src/geoparquet.rs`: `FieldPath`, `CoveringBbox`, `GeoMeta` and the end of `GeoMeta::parse`, and `parse_covering`.
  - `engine/src/dataset.rs`: `open_inner` from the axis check to the end, `sanity_check`, `convict_or_record`, `covering_not_addressable_reason`, `CoveringFinding`, `read_file_names` (start), `judge_covering`, `field_path_exists`, `cancellable`, `first_row_group_rows`, `covering_statistics`, `covering_sample`, and `admit_identity`'s count statement.
  - `engine/src/index.rs`: `build_observed`, `scan`, and search hits.
  - `engine/src/fixture.rs`: `StatisticsMode`, `FixtureSpec`, `GeometryMode`, `schema`, `bbox_fields`, the row loop, the column assembly, and `write_hostile_covering`.
  - `kernel/src/skp.rs`: `describe`, `viewport_query`, `build_viewport_query`, `describe_dataset`, and search hits.
  - `kernel/src/lib.rs`: `impl BatchSource for EngineSource`.
  - `kernel/src/publish/mod.rs`: `preflight_pinless`, `admit_bundle_format`, `preflight_pinless_parts`, and `build_operation`'s start.
  - `frontends/shell/src-tauri/src/publish.rs`: `JsBbox` and the `PublishScope` impl.
  - `frontends/shell/src/App.tsx`: `ApplyFilterDeps`, `applyFilter`'s doc comment, `scanLivenessText`, and the canvas callbacks.
  - `frontends/shell/src/canvas/tileGrid.ts`: the top doc comment.
  - `frontends/shell/src/residency/candidateArmSession.ts`: the top doc comment, `firstLookRunningExtent`'s doc comment, and search hits.
  - `frontends/shell/src/residency/residencyStatus.ts`: `settledState` to `residencyStatusText`.
  - `KNOWN-LIMITATIONS.md`: items 8, 9, 15's tail, 16, 29, 42, 44, 85, 22, 23, 31, 32, 33 and 41's text, and search hits.
  - `governance/forms/engine/ADMISSION-PREREGISTRATION.md`: §2c to §5's start.
  - `governance/forms/engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md`: the P0's "How it runs" and its row table.
  - `docs/05_Data_Engine.md`: whole.
  - `docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md`: the end of §8's filter text.
  - Search only: `governance/forms/engine/GEOMETRY-POINTS-PREREGISTRATION.md`, `MULTIPOLYGON-MP1-PREREGISTRATION.md`, `protocol/skp/SKP-V0.md`, `docs/`, `engine/tests`, `kernel/tests`, `frontends/shell/src`.
- On the branch (`D:/wt/read-1205r`): `engine/src/dataset.rs` (`judge_covering`, `field_path_exists`, `covering_sample`) and `engine/src/stream.rs` (the start of `build_sql`'s bbox arm), read. Searched only: `engine/src` (`fixture.rs`, `geoparquet.rs`), `KNOWN-LIMITATIONS.md`, the shell's `residencyStatus.ts` and `tileGridConstants.ts`, `src-tauri/src/publish.rs`, and `kernel/src/skp.rs`.

REPORT PATH: state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md

No call was refused.
