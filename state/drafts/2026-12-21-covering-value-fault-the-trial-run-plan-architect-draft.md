COVERING TRIAL-RUN PLAN DRAFTED AT d2019e3b: statements 4; files 9; files within both floors as reasoned 9 of 9; runs 6, timed 3; stops 16; outside the product's code yes; product files touched none; open points 15
detached @ d2019e3b84aedba203343c08c9a8bfa460430777 (reader worktree D:/wt/read-main-d2019e3b; its code equals main d274603b6d5875df81dde83413f98f32f042f15e). This is a plan for the advisor, not a gate, so it gives no verdict.

Everything below is my paraphrase unless it is marked verbatim. Nothing is marked verbatim. Each SQL text is named by its filed source, and a script copies it from there.

---

## 1. Item 90's trial, read as the model

**What "outside the product's code" meant there** (item 90 trial-run tester report; ADV-2026-12-20-07 and -08):
- **Where it lived.** Two untracked integration-test files, written in a worktree of their own, D:/wt/i90trial-1220, detached at the build's base:
  - `engine/tests/nan_box_area_trial_probe.rs`
  - `kernel/tests/nan_box_area_trial_probe_skp.rs`
  No tracked file changed and nothing was committed. Had a probe needed a tracked change, the tester would have stopped.
- **What it linked.** Only the workspace's own crates and the dependencies they already declare:
  - spatial_engine with its `fixture` feature (`configured_connection`, `write_geoparquet`, `encode_point`, `encode_polygon`, `Dataset`, `ViewportQuery`, `AdmittedPredicate`, `CancelToken`);
  - duckdb, arrow, parquet and sha2;
  - for the kernel probe, spatial_kernel, spatial_data_plane and spatial_skp.
- **How it ran.**
  - Built with `cargo test --locked -p <crate> --test <probe> --no-run`, then run with `-- --nocapture --test-threads=1`.
  - Target was D:/wt-targets/i90trial-1220. TMP and TEMP pointed into D:/wt-data/i90trial-1220. CARGO_BUILD_JOBS=16 and RUST_TEST_THREADS=16 were set.
  - Each heavy command ran behind the shared hold with `&&`.
  - Files were written by the probe under D:/wt-data/i90trial-1220/files.
  - Logs were bounded. Each file's sha256 was taken before and after. HEAD and porcelain were recorded at the end.
- **The ways it used.**
  - Four ways went through the product's own interface: `Dataset::stream_with_cancel`, `SkpHost::viewport_query`, and `publish_unguarded`.
  - One way (way 3) wrote the statement by hand and ran it on a `configured_connection`, binding parameters in the engine's order.
  - The probes asserted nothing. They printed the comparison.
  - It used the debug profile.

**What this plan takes from it:**
- Untracked probe files in a new detached worktree, with the target, TMP and data all on D:.
- Linking only what the workspace already declares. If a probe would need a tracked change, the trial stops.
- Way 3's method for the statements that do not exist in the product yet (G, B, and the ruled tile T): SQL text on a `configured_connection`, bound in `produce`'s order.
- The hold-and-`&&` command form, the floor checks, bounded logs, sha256 before and after, and HEAD and porcelain at the end.
- The probe prints its results and asserts nothing.

**What it changes:**
- **Release profile.** The docs/08 budget harnesses refuse a debug build, and R0's debug run was recorded as a departure. (Open point 4.)
- **No written predictions.** The brief forbids predicted figures. In their place, the advisor fixes the decision rule for G against B before the first timed step. (Open point 1.)
- **Statement texts are copied by a script** from filed fences and source constants, never typed. In item 90, the probe's author wrote way 3's text.
- **One query per process** for every cell that records bytes read, because `io_read_bytes` counts the whole process (the kernel/tests/first_batch_factorial.rs pattern).
- **Only the engine crate is linked.** No kernel or SKP probe is needed.

## 2. The statements under trial

**Sources.** A copy script copies each text into `<run>/sql/` and prints each text's sha256. It stops (stop 2) unless each source is found exactly once.
- **TILE:** the lead-data draft (state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md), Section D, §1, the fence under "As the ruling words it".
- **ORDER:** the same §1, the fence under "With the two conjuncts that finding (c) below proposes, appended".
- **G:** Section D, §2, the fence under "Version G".
- **B:** Section D, §2, the fence under "Version B".
- **LE and BE:** the covering form (governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md), §2.2, the fence under "The term for the map entries". The script takes the single-quoted literals that begin with a backslash and x. It stops unless there are exactly two distinct ones.
  - LE is the literal whose first byte escape is 01.
  - BE is the literal whose first byte escape is 00.
- **Settings:** engine/src/stream.rs, the constants `AREA_SETTING_SET`, `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET`. The script takes the string between the quotes.

**The four statements:**

| Id | Text | Whose text |
|---|---|---|
| T0, today's tile | TILE cut just before its first ` AND "bbox"."xmin" - `. A second derivation checks it: `PREFIX`, then ` WHERE `, then `BBOX_COND`, taken from engine/src/stream.rs's test `the_where_composition_matrix_matches_the_declared_rule_exactly`, with Rust's backslash-newline continuation removed. That test pins the product's own composed text. The copy stops if the two derivations differ. | The cut and the cross-check are mine. |
| T, the ruled tile | TILE followed by ORDER: four comparisons, four guards, and the two order conjuncts. | Lead-data's text. Section D says "appended"; ADV-2026-12-17-09 item 2 took it. |
| G | The G fence, with the literal `'<LE>'` replaced by LE and `'<BE>'` replaced by BE. Each placeholder must occur exactly once. | Lead-data's text, with the form's literals. |
| B | The B fence as it stands. The probe then drops each returned row that fails any of G's three geometry guards: geometry null; octet length under 21; bytes equal to LE or to BE (the probe decodes the two literals into 21-byte values). | The guard code is mine. Stop 10 checks it against G's SQL. |

**Parameters.** The path is always the first parameter. T0 and T then bind xmax, xmin, ymax, ymin, in `produce`'s order. G and B bind the path only.

**Areas.**
- The near-quarter (NQ) and 1/64 areas are `ViewId::bbox` with `edge` in kernel/tests/first_batch_factorial.rs, with cols = ceil(sqrt(features)). The probe copies these two functions by symbol.
- R6 also uses two more 1/64 tiles, shifted by one edge in x and by one edge in y. That choice is mine.

**Filter variants (my text, marked).**
- I insert `(<predicate>) AND ` right after the only ` WHERE `. This is the rule Section D states for the tile and the rule `build_sql` follows. Applying it to G and B is mine.
- Predicate fI is `"k" >= 50001`, on an Int64 column.
- Predicate fF is `"f" >= 50001`, on a Float64 column that holds NaN.
- Both have the shape the engine admits, but they are not passed through `AdmittedPredicate` admission.

**`prepare_float_filter`'s cases, as the probe applies them.** The probe issues the copied setting text before the statement, on a fresh connection in each process.
- (a) No area and no float column that needs the setting: nothing is set.
  - Covers G and B with no filter, and with fI.
  - `statistics_propagation` stays on in this case, so this is where an `m - m` fold could happen (R2).
- (b) No area, and a float column that holds NaN or has not been checked: `FLOAT_FILTER_SET` stays set.
  - Covers G and B with fF.
- (c) An area and no such column: `AREA_SETTING_SET`.
  - Covers T0 and T with no filter, and with fI.
- (d) An area and such a column: `FLOAT_FILTER_SET`, then the NaN check. If the column holds NaN, `FLOAT_FILTER_SET` stays.
  - Covers T0 and T with fF.
  - The NaN-free branch of (d) ends under `AREA_SETTING_SET`, the same setting as (c) with a filter, so it is not a separate cell.
- `check_nan` itself is not run. Its cost is main's existing cost and is the same for G and B (item 8).

**Why the with-filter cells matter (by reading Section D, not measured).**
- Without a filter, B has a single filter, which is pushed as an `ExpressionFilter` on `bbox`.
- With a filter there is more than one filter, so B's throwing OR may stay in a FILTER above the scan. B's read pattern may then change.
- The trial measures this.

**Item 8's declared limit: slot.** The value is open and will be proposed by the carrier's form after the trial. For every G and B cell, the trial records:
- rows returned by the SQL;
- rows left after B's guards;
- the sum and the maximum of geometry octet lengths;
- the Arrow batch count;
- the largest `RecordBatch::get_array_memory_size`;
- drain p50, p95 and max.
File BA, where every row is first-kind, gives these at a returned-row count equal to the file's rows.

## 3. The files

All files are under D:/wt-data/<run>/files. The probe writes each in its child cell `make:<id>`. Stop 1 is a floor check before each file; stop 9 is a read-back check after each.
- **Floor check.** It prints only "/c above floor" or "UNDER floor", and "/d above floor" or "UNDER floor".
  - The floors are C: 35 GB and D: 30 GB.
  - For a file step, D:'s check adds a margin equal to that file's estimate rounded up to a whole GB (open point 11).
- **Sizes.** Every size below is my reasoned estimate, not a measurement: coordinate doubles compress little under SNAPPY.
- **Removal.** Every file stays until the report is filed and the advisor gives the word. It is then removed by a literal path in a brief.

| Id | Purpose (packet) | Recipe | Estimate |
|---|---|---|---|
| S | §2(b) the S file and docs/08's Polygons row; §8 G vs B, tile read volume with guards, tile first pixels. | `write_geoparquet` with the field values of `spec_s()` in kernel/tests/first_batch_factorial.rs: 100,000 features, average 100 vertices, a hole every 7th, its seed, chunk and row group 8,192 (so 13 row groups), `LicenseMode::DeclaredBySource`. Covering `bbox` struct of four non-null Float64; id UInt64; geometry Binary; geometry_types Polygon. No first-kind row. The probe prints `FixtureFacts` (features, vertices). | 0.15–0.25 GB |
| SF | §2(b) the filter variants; the base for BF and BA. | S read back with parquet's `ParquetRecordBatchReaderBuilder`, batch size 8,192, and rewritten with S's writer settings: SNAPPY, max row group 8,192, footer key-value metadata copied. Two columns are appended: `k` Int64 = id; `f` Float64 = id as f64, set to NaN where id % 1024 = 0. No box is changed. | as S |
| BF | §2(b) B on one first-kind row in each row group; §8 B's pending skips. | SF with `bbox.xmin` set to NaN at the last row of each of the 13 row groups. The last row is the worst case for Section D's pending-skip caveat (my choice; open point 10). 13 first-kind rows. | as S |
| BA | §8 the engine side of a file whose every box is first-kind; item 8's limit slot. | SF with every row's `bbox.xmin` set to NaN. | as S |
| P | §2(b) the Points row, 10M. | The probe's own chunked ArrowWriter, modelled on `write_file` in engine/tests/nan_box_area_rows.rs: one write and one flush per row group; row group 122,880 rows (82 groups; my choice; open point 12). id Int64; geometry Binary from `encode_point` on a raster grid (cols = ceil(sqrt(10,000,000)), spacing 40, from `E_LO`/`N_LO`); bbox four non-null Float64 with xmin = xmax and ymin = ymax; geo metadata in the form of that test's `geo_json` (Point, covering bbox, `LV95_PROJJSON`). No first-kind row. Rows are streamed, not held in memory; `GeometryMode::RowsWithBounds` holds every row in memory and is not used. | 0.4–0.7 GB |
| FC | §8 correctness pre-check (stop 10); the NaN-largest row against a tile (observed only). | The probe's own writer: 64 rows in 4 row groups of 16. Float64 bbox members, nullable; geometry Binary, nullable. One row or more of each kind: sound; NaN in each of the four members; +inf xmin; -inf xmax; null xmin; xmin > xmax; ymin > ymax; geometry null with a first-kind box; 9-byte geometry with a first-kind box; LE bytes with a first-kind box; BE bytes with a first-kind box; LE bytes with a sound box; a NaN-xmax row whose other members lie inside NQ. | under 1 MB |
| FI32, FI64, FDEC | §8 the `m - m` fold for integer or decimal members (P0-D style). | The probe's own writer, one file per type: covering members Int32, Int64, or Decimal128(18,3); nullable. 64 rows in 4 groups of 16, values in metres from `E_LO`/`N_LO`. Rows 17 and 49 carry a null xmin and a null ymax; row 33 has xmin > xmax; the rest are sound. Geometry is `encode_point` at (xmin, ymin); geo metadata as for P. | under 1 MB each |

**Read-back check (stop 9) after each file.** It checks:
- the row count;
- the row-group count, from `parquet_metadata`;
- the first-kind positions, read back by a model scan in Rust;
- the sha256.

**Floors as reasoned.** The nine files together are estimated at 1.0–1.5 GB, and every file is under 1 GB. With a check before each file that includes its margin, each file is within both floors as reasoned. The release target on D: has its own check before the build. I state no figure for its size.

**Benchmark size.** Nothing benchmark-sized is cut. docs/08's Points and Polygons rows are made at full size. The docs/08 Lines row is not in packet §2(b) and is not made (item 8).

## 4. The runs

Every process opens its own `configured_connection`, so each process is a fresh DuckDB instance, as each pooled product connection is.
- **Read volume.** `io_read_bytes` is copied by symbol from kernel/tests/first_batch_factorial.rs (a bare kernel32 extern, so no new dependency). It records the change in logical read bytes from just before `prepare` to the terminal.
- **Drain time.** From just before `prepare`, after the settings, to the end of the Arrow iterator. It covers B's guard loop and no WKB decode. It is neither R6's figure nor the product stream's.
- **Trials and order.** n = 20 for each timed cell. The order is interleaved: trial t runs the cells rotated by t. The order is printed.
- **Percentiles.** Nearest rank, giving p50, p95 and max (open point 3).
- **Cache.**
  - Warm OS cache, set by one untimed read of each input file in Rust (`std::fs::File`, chunked) at the start of each run step.
  - Cold cache cannot be set without a tool this project does not install (item 8).
- **Ceilings.**
  - Each trial process is killed by the driver at 120 s; the driver uses a `try_wait` loop, which is my code.
  - Each step has its own time limit (§5).
- **Outputs.** `<run>/out/<R>.tsv`, one row per process: cell, trial, order position, file, statement, variant, rows, rows after guards, geometry bytes, batches, read bytes, times. Also `<R>-summary.tsv`, with p50, p95 and max computed by the driver.

| Run | Timed | Measures | Cells × trials | Limit | Log bound |
|---|---|---|---|---|---|
| R1 correctness pre-check | no | On FC, BF, BA, S, SF and P. (i) G's ids equal B's ids after the guards. (ii) G is empty on S, SF and P; G equals the seeded rows on BF and BA; G equals the Rust model on FC. (iii) At NQ and 1/64: T ∩ G = ∅, T ⊆ T0, and T equals the model. (iv) T0's ids equal `Dataset::stream_with_cancel`'s ids at both areas on S. This is way 1 against way 3, and proves T0 is main's statement. (v) B's Rust guards drop exactly G's SQL-guarded rows on FC. | about 40 cells × 1 | 900 s step | 5 MB |
| R2 fold | no | On FI32, FI64 and FDEC: plain EXPLAIN text and the result ids of G, B, and T over an area meeting every sound box, under no setting, `AREA_SETTING_SET` and `FLOAT_FILTER_SET`. Records whether each `m - m` guard survives in the plan, and the ids against the model. | 27 × 1 | in R1's step | in R1's |
| R3 EXPLAIN ANALYZE | no | One process per R4 and R5 cell. Records the plan text with operator rows, and the read bytes of that one execution. | 30 × 1 | 900 s step | 5 MB |
| R4 file statement | **yes** | Drain time and read bytes for G and B on: S (a); SF (a); SF+fI (a); SF+fF (b); BF (a); BF+fI (a); BF+fF (b); BA (a); P (a). | 18 × 20 | 3600 s step | 5 MB |
| R5 tile | **yes** | Drain time and read bytes for T0 and T at NQ and 1/64 on: S (c); SF+fI (c); SF+fF (d, NaN found). | 12 × 20 | 3600 s step | 5 MB |
| R6 tile beside the file statement | **yes** | Time from each tile's execute to its first Arrow batch, for T on S under `AREA_SETTING_SET`. Tile sets: one NQ tile, or three 1/64 tiles at once (the shell's `MAX_IN_FLIGHT_TILE_STREAMS` is 3). Conditions: alone, with G beside, or with B beside. The file statement runs on its own connection and thread and starts just before the tiles; its drain time is recorded. This is the first batch at the engine, not pixels, so no docs/08 first-pixels claim is made. | 6 × 20 | 2700 s step | 5 MB |

**Cancel latency on ADR-018's terms is not taken.** The product's `cancel_requested → cancel_observed` stamps cannot reach a statement written by hand. A probe-clock interrupt time is not ADR-018's term. Cancel stays with P-A's own cancel run (open point 6).

**Section 8, item by item:**

| Item | Where it goes |
|---|---|
| G vs B | The trial supplies R3, R4 and R6. The advisor decides by the rule fixed beforehand. The two-pass form is not run (ADV-2026-12-21-10 item 6). |
| B's pending skips | The trial: BF against SF in R3 and R4. |
| The tile's read volume with guards | The trial: T against T0 in R3 and R5. |
| Tile first pixels under contention | The trial covers IO and CPU contention only (R6). Lease contention through the product pool stays with the forms' runs on product code. |
| The `m - m` fold for decimal or integer members | The trial: R2. The binding run on all five leaf types stays P0-1's. |
| Cancel latency | P-A. |
| Decoder refusals | P-A: read engine/src/wkb.rs, then the engine tests. |
| The reserved key under the cascade | The shell's vitest. |
| The render budget, every box first-kind | The trial gives the engine side only (BA in R4). The render side stays with the renderer or shell run. |
| D leaves a NaN-largest row out of a tile | Observed in R1(iii). It stays the form's engine test, E3's counterpart. |

## 5. The machine

- **Not today.** ADV-2026-12-21-10 item 16 holds the start while the human's release work has the machine. The start date is the advisor's.
- **Environment.** Every heavy command sets:
  - `CARGO_TARGET_DIR=D:/wt-targets/<run>`
  - `TMP` and `TEMP` = `D:/wt-data/<run>/tmp`
  - `CARGO_BUILD_JOBS=16`
  - `RUST_TEST_THREADS=16`
- **Command form.** Item 90's: the shared hold, `-Project SpatialIDE`, with ADV-2026-12-18-50's settings and `-MaxWaitMinutes 60`, its output appended to `<run>/logs/machine.log`, then `&&`, then the command under `timeout`.
  - One Bash call per step, run in the background, waiting for its notice.
  - `set -o pipefail`, with the output piped through `head -c <bound+1>` into the step's log.
- **One test at a time.** Runs pass `--test-threads=1`, so one driver runs at a time and no two trial processes overlap; overlapping processes would void the per-process read count. Inside a trial, DuckDB uses all logical processors by default, since `CONFIGURE_SQL` sets no thread count.
- **Heavy steps (hold minutes / timeout seconds):**
  - step 4, the release build (60 / 3600);
  - step 5, making the files (30 / 1800);
  - step 6, R1 and R2 (15 / 900);
  - step 7, R3 (15 / 900);
  - step 8, R4, timed (60 / 3600);
  - step 9, R5, timed (60 / 3600);
  - step 10, R6, timed (45 / 2700).
- **Light steps:** the floor checks; the copy script; writing the probe with Write; HEAD and porcelain; sha256 of the small files; checking log sizes; reading outputs.
- **No records gate** runs while steps 8 to 10 hold the machine. That is the custodian's side.

## 6. What stops it

At every stop, the tester hands back with the step's output and the log's last lines and does not retry. The custodian takes the stop to the advisor before any second start. Partial files stay on disk until the advisor's word.

1. A floor check prints UNDER, at any check: before the build, before each file, before each timed step, or after any step.
2. The copy script finds a source other than exactly once, finds a placeholder other than once, finds other than two distinct literals, or finds T0's two derivations differ.
3. Porcelain shows any change to a tracked file, or any untracked path other than the probe file. This includes a DuckDB `.tmp` folder: none is expected, because the statements have no blocking operator. A probe that cannot be written without a tracked change also stops here.
4. The build fails.
5. A step reaches its `timeout`, or a trial reaches its 120 s ceiling.
6. A log is past its bound.
7. Any call is refused by a hook, a permission check, or the Guardian. The tester quotes the refusal whole, names its source, and stops; it does not try another spelling.
8. The hold is not taken: the hold command exits nonzero, or its maximum wait passes.
9. A made file's read-back differs from its recipe.
10. Any R1 check fails, for example G and B differing in rows. This stops the trial before any timed step.
11. In R2, G and B differ. A difference from the model is recorded as R2's result, not a stop.
12. DuckDB returns an error for any statement, including a setting.
13. `io_read_bytes` returns None.
14. A trial process exits nonzero or panics.
15. A cell's returned rows differ between its trials.
16. An input file's sha256 differs between before and after a step.

## 7. Who runs it, and in what order

The tester runs it, as in item 90. Step 0 and step 12 belong to the custodian.

0. **The custodian** runs `git worktree add --detach D:/wt/<run> <commit>` at the commit the advisor names, and creates `D:/wt-data/<run>/{files,tmp,sql,out,logs}`.
1. The tester records HEAD and porcelain (it must be empty), then runs the floor check (light).
2. The tester writes `copy.mjs` into `<run>/` with Write and runs it with node. It writes `<run>/sql/*.sql` and `sql/SHA256.txt` (light; stop 2).
3. The tester writes `engine/tests/covtrial_probe.rs` with Write. It contains:
   - child cells keyed by `COVTRIAL_CELL`, which return at once when that variable is unset;
   - drivers that re-execute `current_exe` once per trial.
   The SQL is read from `COVTRIAL_SQL=<run>/sql`, and the files from `COVTRIAL_FILES`. Porcelain must then show only this file (light; stop 3).
4. Floor check, then `cargo test --release --locked -p spatial_engine` with the features the engine's integration tests already build with, and `--test covtrial_probe --no-run` (heavy).
5. The make-files driver: a floor check with margin, then each file, then its read-back and sha256 (heavy; stops 1 and 9).
6. R1, then R2 (heavy; stops 10 and 11).
7. R3 (heavy).
8. Floor check, then R4 (heavy, timed).
9. Floor check, then R5 (heavy, timed).
10. Floor check, then R6 (heavy, timed).
11. sha256 of the files, HEAD and porcelain, the floor check, and the report (light).
12. After the report is filed and the advisor gives the word, **the custodian** removes, by literal paths, the files, `<run>`, the target, and the worktree.

**What is read or changed outside the worktree and the run folder:**
- Step 0 and step 12 write git's worktree records in the main repository's `.git` folder.
- The build reads the cargo registry under <profile>.
- The hold command writes its own records.
- The target is on D:/wt-targets/<run>.
- Nothing else. No product file is touched.

## 8. What the trial cannot settle, and where each goes

- **Lease contention through the product pool.** That is `MAX_STREAM_CONNECTIONS` (engine/src/pool.rs) and `MAX_CONCURRENT_STREAMS` (protocol/data-plane/src/server.rs). The trial does not call the doc-hidden `ConnectionPool::acquire`, whose doc warns against out-of-band Stream leases. This goes to the forms' runs on product code after the fix is built.
- **Cancel latency on ADR-018's terms.** P-A's cancel run.
- **docs/08 first pixels as rendered.** The renderer or shell run. The trial makes no docs/08 claim, following the precedent of ADR-021's Note 2026-12-20, item 3.
- **Decode cost and the counted form's refusal count** (ADV-2026-12-17-09 item 3). P-A's engine tests.
- **Cold cache.** Not settable without an install. Stated as a limit of the trial.
- **macOS and Linux.** The instrument is Windows-only. This stays a follow-up for hardware validation.
- **`check_nan`'s cost.** It is main's existing cost and the same for G and B. Not measured.
- **The tile without the order conjuncts.** ADV-2026-12-17-09 item 2 ruled on it. Not measured.
- **The binding text of the fix's builder.** The trial runs Section D's draft texts. P0-1 binds the builder's text on the five leaf types and the three geometry column types, and P0-3 runs over E, E-P, A, B and N. Both stay with the form.
- **The docs/08 Lines row.** It is not in packet §2(b). It stays with the form, if the advisor wants it.
- **The declared limit's value.** The carrier's form proposes it from §2's recorded slot (ADV-2026-12-21-10 item 8).
- **The reserved key under the cascade.** The shell's vitest.
- **Render cost when every box is first-kind.** The renderer or shell run.
- **The choice between G and B.** The advisor, by the rule in open point 1.

## 9. Open points for the advisor

1. **The decision rule.** ADV-2026-12-17-09 item 5 says B is acceptable "if the measurement favours B", but does not say what counts as favouring. The rule should be fixed before step 8: which of R4's and R6's p95, read bytes and cells it weighs, and whether BF's pending-skip cost counts against B.
2. **The base commit and the start date.** Should the worktree be at d274603b's code or at main's tip on the day of dispatch? The start is held by ADV-2026-12-21-10 item 16.
3. **n and the percentile method.** I propose n = 20 with nearest rank. At the scale pass's n = 7, nearest-rank p95 is the maximum, so p95 would say nothing new.
4. **The release profile.** I propose release instead of item 90's debug, because the docs/08 harnesses refuse a debug build.
5. **Whether S also serves as docs/08's Polygons row.** S matches the row's counts and is ordered on a raster, so tiles can prune by zone maps. Should there be a second Polygons file with shuffled ids?
6. **Cancel latency.** I propose leaving it to P-A rather than measuring it on a probe's clock.
7. **Lease occupancy.** It is not modelled, and `ConnectionPool::acquire` is not called. Is that taken?
8. **Warm cache only.** Is that taken?
9. **The filter predicates and NaN pattern.** The texts of fI and fF and SF's NaN pattern (id % 1024) are mine. Are they taken?
10. **BF's first-kind row position.** I put it at the last row of each group. Should a first-row variant be added?
11. **The floor margin.** I propose a margin of the file's estimate on D:'s check before each file.
12. **Points file.** The row-group size of 122,880 is mine. No tile runs on P. Is that taken?
13. **A probe review before step 4.** Should a narrow reviewer read the untracked probe and `copy.mjs` before the build?
14. **The trial's standing.** A consult, not gate evidence. The report would go under state/consults/, as item 90's did, not into kernel/RESULTS.md.
15. **Who creates and removes the worktree.** I propose the custodian (steps 0 and 12), because both steps write to the main repository's `.git`.

---

Files read (all under D:/wt/read-main-d2019e3b):
- state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-10-the-covering-packet-taken-as-the-base-its-open-points-answered-the-trial-run-plan-next-the-third-fault-closed-on-main.md (whole)
- state/drafts/2026-12-21-covering-value-fault-the-design-packet-architect-draft.md (whole)
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-09-section-d-taken-the-design-is-the-fix-the-file-statement-counted-a-design-packet-the-tile-half-merges-last.md (whole)
- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-07-item-90s-stop-stands-amendment-4-records-the-deviation-one-trial-run-by-the-tester-draft-05-withdrawn.md (whole)
- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-08-item-90s-trial-run-taken-amendment-5-records-the-reason-and-six-tests-the-design-kept-draft-09-replaces-05.md (whole)
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-16-no-new-file-states-a-figure-of-the-laptops-free-space-a-folders-size-or-what-is-installed.md (whole)
- state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md (nearly whole)
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md (Amendments 4 to 9)
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md (§2.2 including the map-entry fence; §3; §6; §7; Amendment 1; the record)
- state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (Section D to the end)
- state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md (its opening part: the R0 method and departures)
- kernel/tests/first_batch_factorial.rs (`spec_s`, `ViewId::bbox`, `edge`, `predicted_rows`, `io_read_bytes`, the ceilings, the drivers' use of `current_exe`)
- kernel/RESULTS.md (first and seventh sections)
- engine/src/stream.rs (`StreamPlan`, `Dataset::float_filter`, `build_sql`, `quote_ident`, the setting constants, `FloatFilter`, `prepare_float_filter`, `check_nan`, `produce`, the head of `stream_with_cancel`, the composition-matrix test)
- engine/src/pool.rs (`MAX_STREAM_CONNECTIONS`, `ConnectionPool::acquire`, `Lease`, `CONFIGURE_SQL`)
- engine/src/fixture.rs (`configured_connection`, `LV95_PROJJSON`, `FixtureSpec` and its Default, `FixtureFacts`, `GeometryMode`, `DeclaredTypes`, `schema`, the bbox fields, `geo_metadata`, `write_geoparquet`, `write_geoparquet_cancellable`, the opening of `generate`, `encode_point`, the witness lists, `zone_for` to `flag_for`, the heads of `write_hostile_covering`, `write_wide_decimal` and `write_wide_decimal_low`, the props helper)
- engine/src/lib.rs (the re-exports)
- engine/tests/nan_box_area_rows.rs (its function list, `geo_json`, `write_file`)
- frontends/shell/src/canvas/tileGridConstants.ts (`MAX_IN_FLIGHT_TILE_STREAMS` and `UNTILED_FIRST_LOOK_ROW_LIMIT`, by search)
- protocol/data-plane/src/server.rs (`MAX_CONCURRENT_STREAMS`, by search)
- docs/08_Testing.md (Performance budgets; Benchmark matrix)
- docs/adr ADR-018 (Decision)
- docs/adr ADR-021 (Notes 2026-12-19 and 2026-12-20)

REPORT PATH: state/drafts/2026-12-21-covering-value-fault-the-trial-run-plan-architect-draft.md

No call was refused.
