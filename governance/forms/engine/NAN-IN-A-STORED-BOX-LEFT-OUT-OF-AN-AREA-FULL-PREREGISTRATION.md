# NaN in a stored box left out of an area: preregistration, full form

**Status:** written whole by the architect under ADV-2026-12-19-20, read at main 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7, after the NaN containment merged (pull request 460, merge commit 557533b1c93c99e48e2afcba5e4ee9f3a316fe23). It is committed as written, before any code, and is append-only from its commit. An amendment made after any outcome has been seen says so in its first line. It is not gate evidence.

- **File:** `governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`
- **PLAN node:** `item-90-area-comparisons-a-row-whose-stored-box-holds-nan` (S2; ADV-2026-12-19-20 item 2, point 6).
- **Authority:**
  - ADV-2026-12-19-20, items 1 to 5 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-20-item-90s-area-comparisons-the-reading-taken-route-b-after-the-nan-containment-the-name-alone-s2.md`): the reading taken, its nine points ruled, the covering fix beside it, the export, and the reading's section 6.
  - ADV-2026-12-19-16, item 6 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-the-nan-containments-cost-run-the-narrowing-the-form-takes-item-90s-area-comparisons-a-piece-of-their-own.md`): a piece of its own; a change to what an export sends is the human's.
  - ADV-2026-12-19-14, items 3 and 4 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-the-nan-containments-deciding-probe-the-setting-stands-what-the-cost-run-measures-item-90s-case.md`): item 90's case is this mechanism, and the tests a probe's limits call for.
  - ADV-2026-12-19-15 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-15-the-nan-containments-cost-run-which-file-each-measurement-runs-on.md`): the cost run's files, on which §0's figures were taken.
  - The NaN containment's form, `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`, with its amendments: the mechanism this piece builds on, and the precedent this form follows where it says so.
  - As the containment's form cites them: ADV-2026-11-16-06 (a), the full form and both gates; ADV-2026-11-29-06 item 2, the posture sentences; ADV-2026-12-17-39 item 4, the three rules; ADV-2026-12-18-50 item 2, the runs' build and test settings; ADV-2026-11-18-02 item 2, grounds, architecture.
- **Evidence filed** (each a consult, not gate evidence):
  - the architect's bounded reading: `state/consults/2026-12-19-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-architect-reading.md`;
  - the deciding probe, its file N: `state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md`;
  - the cost run: `state/consults/2026-12-19-nan-containment-cost-run-tester-report.md`;
  - the architect's second NaN reading, its section 1: `state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md`;
  - the covering probe, its file N: `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md`.
- **Prepared by:** the architect, by reading alone; nothing was run for it.
- **Form:** full, with both form gates and both build gates (ADV-2026-12-19-20 item 2, point 6). Reasons:
  - it changes the rows the map, an export of the Current view and a publish with an area deliver;
  - it changes a pooled lease's state inside every stream with an area (concurrency);
  - it declares a measured run;
  - it runs past 260 lines.
- **Order:**
  1. the advisor brings the export's change (§3, change 2) to the human once, as the advisor's draft, before the form gates (ADV-2026-12-19-20 item 4); when this form is committed is the advisor's word;
  2. this form's commit;
  3. the custodian's span check;
  4. the two form gates;
  5. the build, on a branch cut from main; the node's wait on the containment's merge (ADV-2026-12-19-20 item 2, point 9) is met by pull request 460;
  6. R1 to R5;
  7. R6; every figure of R6 over the first-pixels line goes to the advisor before the build gates (§6);
  8. the advisor's words in `KNOWN-LIMITATIONS.md` (§11);
  9. the two build gates;
  10. the merge, which waits on the human's answer on the export (§3, change 2).
- **Out of scope:**
  - `release/v0.2`, and v0.1.0;
  - a NaN as a stored largest x or largest y: it belongs to the covering fix's tile half (node `covering-value-fault-rows-left-out-of-a-query-with-an-area`) and stays in item 90's words until then (ADV-2026-12-19-20 item 2, point 3);
  - an infinite stored value, a missing member, a box the wrong way round, and a box that does not enclose its feature (item 90's other cases);
  - the covering fix's guards and order terms on the same four comparisons;
  - files from writers other than the arrow-rs writer (ADV-2026-12-19-20 item 5: not ordered);
  - every statement that carries no area (§2.7).

## §0. Disclosure: facts and hypotheses

Facts read in code at main 1891d48d are marked (r), each by file and symbol. Facts from a filed run name its report. A DuckDB behaviour that comes from neither is marked (reading): nothing done for this form tested it.

- **D-1 (r). The area.** `Dataset::build_sql` (engine/src/stream.rs) enters its arm for an area when `q.bbox` is `Some`, refusing `EngineError::NoCoveringBbox` before any lease when the file has no covering. Every path of that arm appends the four comparisons of the covering's smallest x, largest x, smallest y and largest y with the area's largest x, smallest x, largest y and smallest y, after the filter when there is one (ADR-021 decision 4). The product's plans (`stream_with_cancel`, `stream_projected_with_cancel`, `StreamPlan::for_publish`) use `IndexUse::Off` and reach the plain scan. A query with no area gets no comparison.
- **D-2 (r). The edges.** `stream_inner` copies `q.bbox` into the producer, and `produce` binds the path and then, when that `bbox` is `Some`, the area's largest x, smallest x, largest y and smallest y. So `q.bbox` alone decides both whether the statement has the comparisons and what they are bound to.
- **D-3 (r). The containment's mechanism.** `FloatFilter` (fields `columns`, `facts`, `setting_live`) is built by `Dataset::float_filter` from `q`'s filter. `produce` calls `prepare_float_filter` after its check for a cancel before prepare and before `conn.prepare`. That function does nothing when every named float column is known to hold no NaN, which holds when none is named. Otherwise it runs `FLOAT_FILTER_SET`, an error going through `classify` with `FLOAT_FILTER_SETTING_PHASE`; sets `setting_live`; runs `check_nan` for each column not yet known; and, when every named column is then known to hold no NaN and `FLOAT_FILTER_RESET` succeeds, clears `setting_live`.
- **D-4 (r). The undo.** In `stream_inner`'s producer closure, after `thread_cancel.detach()`: on `Ok(())` the connection is undone when `setting_live` is clear or `FLOAT_FILTER_RESET` succeeds, and then `lease.release_healthy()` runs; otherwise the lease is dropped, which discards the connection. Any `Err` drops the lease.
- **D-5 (r). Configuration.** `CONFIGURE_SQL` (engine/src/pool.rs) sets extension autoinstall, extension autoload and GeoParquet conversion, and no optimizer. After a RESET the setting read empty in both the deciding probe and the cost run, so a RESET returns a connection to its configured state.
- **D-6 (r). Who streams with an area.** `stream_with_cancel`, `stream_projected_with_cancel` and `stream_for_publish`, and the four `#[doc(hidden)]` experimental streams, all go through `stream_inner`. `open_engine_stream` (kernel/src/lib.rs) calls the first two for `SkpHost::viewport_query` and for `EngineSourceFactory::create_from_raw_params`, which builds a query with an area when its `StreamParams` carry a bbox and a bbox CRS, and `ViewportQuery::all` otherwise. `run_inner` (kernel/src/publish/mod.rs) calls `stream_for_publish`, whose plan orders by the identity's source column.
- **D-7 (r). The export and the publish.** `PublishScope::to_query` (frontends/shell/src-tauri/src/publish.rs) gives the Current view a query with the extent, no bbox CRS, no limit and no filter, and the Whole dataset `ViewportQuery::all()`. `publish-bundle` (kernel/src/bin/publish-bundle.rs) builds a query with an area from `--bbox`. The manifest names the operation by `Filter::CoveringBboxIntersects` (kernel/src/bundle/mod.rs), whose JSON kind is `covering-bbox-intersects`, with the extent.
- **D-8 (r). The fixture writer.** `GeometryMode::RowsWithBounds` (engine/src/fixture.rs) writes each row with the covering bounds given, unchecked; `row_group_rows` sets the largest row group; `encode_point` is public. The containment's engine tests write their own files with the arrow-rs writer (engine/tests/nan_filter_rows.rs, and `write_nan_file` in engine/src/stream.rs's test module).
- **D-9 (r). The trace.** The docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE` (engine/src/trace.rs) say the span holds `conn.prepare()` and, for a filter naming a float column not known to hold no NaN, the containment's setting, check and RESET. They say nothing of a stream with an area.
- **D-10 (the deciding probe, file N, as the reading records it).** In a one-group file, an area query with no filter and no setting delivered the row whose stored smallest x is NaN, outside the area; with `statistics_propagation` alone it did not.

**D-11 (the cost run; its figures, not this form's).** Time to the first batch in µs, n=31 each, on fresh connections outside the engine's stream, SET before the clock and RESET after the drain. The figures and the words in the File and Setting columns are copied from the report's TABLE section; the choice of rows and columns is this form's. A 95th percentile of 31 trials is coarse, as the report says. S is the reference file; S′ is its spec in `AttributeMode::MultiType`; both have 13 row groups.

| Cfg | File | Setting | Rows | p50 | p95 |
|---|---|---|---|---|---|
| D | S | none | 25108 | 90578 | 109835 |
| F | S | statistics_propagation | 25108 | 87059 | 105846 |
| D′ | S′ | none | 25108 | 92288 | 110997 |
| F′ | S′ | statistics_propagation | 25108 | 89534 | 107897 |

The report's plans give F's scan the same filters and the same rows out of the scan as D's.

- **D-12 (reading; the reading's section 2).** DuckDB orders NaN above every number and equal to NaN, and the arrow-rs writer leaves NaN out of a group's stored smallest and largest values. With no setting, a comparison can be dropped at plan time from the file's stored values, or a group skipped at the scan from its own. With `statistics_propagation` alone the comparison stays and each row read is tested, while a group can still be skipped at the scan.

**Hypotheses.**
- H1: with `statistics_propagation` alone, a row whose stored smallest x or smallest y is NaN is tested by its comparison in every group that is read, on files of more than two row groups and on reused leases, and so is never delivered (E1, E2, E4, K1, K2; the reading's section 6, items 1 and 2).
- H2: a row whose stored largest x or largest y is NaN behaves as D-12 says, the same with and without the setting (E3; the reading's section 6, item 3).
- H3: a SET of `disabled_optimizers` replaces the value an earlier SET left on the connection (U2).
- H4: on a file whose stored boxes hold no NaN, the setting changes no row (R6's row counts; every existing test).
- H5: the bundled DuckDB refuses an unknown optimizer name (the containment's T1, its control).

**Readings that no test here settles.**
- Whether `statistics_propagation` off changes a statement's plan other than by keeping comparisons (reading); R6 shows the cost, not why.
- What a group skipped at the scan does to the residual's rows on files from other writers (reading; not ordered).

## §1. Claims

- **Rows, and only rows.** For a statement in scope (§2.7), a row whose stored smallest x or smallest y is NaN is left out of every area, on the files E1, E2, E4, E5, K1 and K2 write. The claim is no wider than those files.
- **Not claimed.** A row whose stored largest x or largest y is NaN is delivered and left out as today. That residual belongs to the covering fix's tile half and stays in item 90's words until then (ADV-2026-12-19-20 item 2, point 3). E3 is a guard of this sentence by D-12's model, not a claim of the piece.
- **Unchanged.** A file whose stored boxes hold no NaN gives the same rows (H4); so does every statement with no area (§2.7, Out).
- **A filter on a float column that holds NaN.** The containment's behaviour for it is unchanged (§2.3, cases (b) and (d)).
- **No cost claim and no docs/08 claim** (§3, §6). R6 measures and claims nothing.
- **The trace.** No new mark (§2.4).

## §2. The change

### §2.1 The setting (ADV-2026-12-19-20 item 1; item 2, point 3)

The setting is `statistics_propagation` alone. Its text and its undo, each verbatim from the cost run's report, its section "THE AREA AND THE STATEMENTS", the bullet of SET texts: `SET disabled_optimizers = 'statistics_propagation'` and `RESET disabled_optimizers`. The undo is the containment's `FLOAT_FILTER_RESET`, unchanged. The text is one new private constant in engine/src/stream.rs, `AREA_SETTING_SET`, beside `FLOAT_FILTER_SET`.

### §2.2 How the engine tells that a statement carries an area (point 1)

`Dataset::float_filter` (engine/src/stream.rs) sets a new private field of `FloatFilter`, `area`, to `q.bbox.is_some()`. It is the same `q.bbox` that opens `build_sql`'s arm for an area (D-1) and gives `produce` the edges it binds (D-2), so the setting and the comparisons cannot part. `FloatFilter::default()` has no area. `build_sql` is not changed.

### §2.3 Where the setting is made and undone (points 1 and 2)

Made in `prepare_float_filter` (engine/src/stream.rs), the containment's one function, called from `produce` where it is today (D-3). The cases:
- (a) no area, and no named float column needs the containment's setting (none named, or every one known to hold no NaN): nothing, as today.
- (b) no area, and a named float column holds NaN or is not yet known: the containment's steps, unchanged.
- (c) an area, and no named float column needs the containment's setting (no filter, a filter naming no float column, or float columns all known to hold no NaN): `AREA_SETTING_SET`, then `setting_live` is set.
- (d) an area, and a named float column holds NaN or is not yet known: the containment's SET of both names and its check, unchanged. At its step 4, when every named float column is now known to hold no NaN, `AREA_SETTING_SET` runs in place of the RESET and `setting_live` stays set; otherwise the statement runs under both names, as today.

Undone by the containment's undo, unchanged in code (D-4): after a statement with `setting_live` set, the RESET runs before `release_healthy`, and a failed RESET discards the connection with no message; an `Err` outcome discards. There is no second SET-and-undo path and no second flag (point 2).

So a statement that carries both an area and a filter naming a float column that holds NaN runs under the containment's two names, as before this piece, and its area comparisons are decided row by row (the containment's §2.10, its item 90 fact): a row whose stored smallest x or smallest y is NaN fails its comparison and is left out, and a row whose stored largest x or largest y is NaN passes its comparison, NaN being above every number (reading; E5).

A step-4 `AREA_SETTING_SET` that fails gives no message: the statement runs under both names, `setting_live` stays set, and the undo after it runs as D-4 has it, on the precedent of the containment's Amendment 1, item 1.

**Open (not ruled; the architect's writing notes, point 1):** what an error of case (c)'s `AREA_SETTING_SET` does, and which phase word its error carries, are not settled, since each of the containment's three words names a float filter and case (c) may have none.

### §2.4 The trace

No new mark. For every stream with an area, `AREA_SETTING_SET` falls between the `PRODUCER_STARTED` and `SQL_PREPARED` marks, inside `SPAN_STATEMENT_PREPARE`. The docs of those three items in engine/src/trace.rs (D-9), the two comments in `produce` that name that span, the comment above its call of `prepare_float_filter`, and the comment on the undo in `stream_inner`'s `Ok(())` arm each take a clause saying so; comment and doc-comment lines only. The words are the worker's, and the build gates read each for truth, on the precedent of the containment's Amendment 1, item 2, and Amendment 2, item 10.

### §2.5 What stays the same

`build_sql` and the composed WHERE string (ADR-021 decision 4); the filter's text; admission (ADR-021 decision 6); `CONFIGURE_SQL` and engine/src/pool.rs; engine/src/dataset.rs; the NaN facts and `check_nan`; `FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET` and the containment's three phase words; the wire, SKP, the data plane and the project format; the manifest's operation record (D-7).

### §2.6 No new public item

The constant and the field are private. The tests reach them from inside the crate. If a gate wants an instrument read made public, it goes to the advisor.

### §2.7 The scope

**In:** every stream statement composed by `Dataset::build_sql` through `Dataset::stream_inner` for a query whose `bbox` is `Some`. Its product callers (D-6, D-7):
1. `stream_with_cancel` and `stream_projected_with_cancel`, through `open_engine_stream`: each map tile's query through `SkpHost::viewport_query`, and `slice-host`'s raw path with a bbox;
2. `stream_for_publish`, through `run_inner`: an export of the Current view, and `publish-bundle` with `--bbox`.
The four `#[doc(hidden)]` experimental streams fall in by construction; they have no product caller.

**Out:**
1. every query with no area, `ViewportQuery::all`: the untiled first look, an export of the Whole dataset, `publish-bundle` without `--bbox`, and the raw path without a bbox;
2. the open's statements and `sanity_check`'s aggregates (engine/src/dataset.rs), `Dataset::duckdb_version`, the index builds, admission's statements (engine/src/predicate.rs), the variant rewriter (engine/src/layout.rs) and the pool's `verify`;
3. `check_nan`, which runs under the containment's setting as today.

## §3. Changes declared, the export, the cost, the ADRs

**Changes declared:**
1. **Rows.** Through every caller in §2.7's In list, a row whose stored smallest x or smallest y is NaN is no longer delivered for any area. Before this piece such a row could be delivered for an area it does not meet and left out of an area it lies in (KNOWN-LIMITATIONS item 90; D-10).
2. **The export, and a publish with an area** (ADV-2026-12-19-20 item 2, point 5, and item 4; the reading's section 4, in plain words).
   - Before: take a GeoParquet file in which one feature's stored box has NaN as its smallest x or its smallest y. An export with **Current view** carries that feature even where the extent does not hold it, when every other feature's stored smallest x (or y) in the file lies at or left of the extent's right edge (or at or below its top edge) and the feature's other three stored values meet the extent. Otherwise it leaves the feature out, even where the extent holds it.
   - Before, a feature whose NaN is its stored largest x (or y) is carried whenever its other three values meet the extent and its row group holds a feature whose stored largest x (or y) reaches the extent's left (or bottom) edge, so it can be carried for extents far from the feature; otherwise it is left out.
   - After: a feature with NaN as a stored smallest value is never carried by an export of the Current view, whatever the extent. A feature with NaN as a stored largest value is carried and left out exactly as before.
   - Before and after: an export of the **Whole dataset** carries every such feature; the Rows count shows what the bundle carries; nothing in the app says that a feature was added or left out.
   - `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset.
   - The "before" conditions rest on the second NaN reading's section 1, a reading; no export of such a file has been run. K2 and K3 run one.
   This change is the human's. The advisor brings it to the human once, as the advisor's draft, before the form gates (ADV-2026-12-19-20 item 4); the piece does not merge without the human's answer, and an answer other than taking the change as declared here goes to the advisor before anything more is built or merged. This form writes no words for the human.
3. **The bundle's record across versions** (point 8). The manifest records the same operation before and after (D-7), so two bundles of one file and one extent, made by app versions before and after this piece, can hold different features under the same record. ADR-017's determinism guarantee (its §12) is scoped to the same publisher binary, so this does not break it, and ADR-017 takes no Note. KNOWN-LIMITATIONS says it, in the advisor's words at the merge (§11).
4. **A filtered statement with an area.** A statement with an area whose filter names only float columns known to hold no NaN runs under `AREA_SETTING_SET`, where after the containment it ran under none.
   **Open (not ruled; the architect's writing notes, point 2):** ADR-021's Note of 2026-12-19, item 2, reads verbatim "A statement whose named float columns all hold no NaN in the open file keeps its plan.", which this piece can make untrue for such a statement with an area, whose plan is then made with `statistics_propagation` off, and nothing ruled says whether that Note takes a further Note.
   **Open (not ruled; the architect's writing notes, point 3):** KNOWN-LIMITATIONS item 105 reads verbatim "A filter whose floating-point columns all hold no NaN in the open file is decided as before.", and nothing ruled says whether item 105 takes words at this merge, now that such a filter's statement with an area runs under `statistics_propagation` alone and item 90's are the only words ADV-2026-12-19-20 names.
5. **One more statement on every stream with an area,** on its own pooled lease: the SET before the prepare and the RESET after the statement (§2.3); R6 measures what they cost.
6. **The name.** The engine is tied to `statistics_propagation` alone for every statement with an area. The containment's T1 fails if the bundled DuckDB no longer accepts that name inside the containment's two-name text, but it runs `FLOAT_FILTER_SET`, not `AREA_SETTING_SET`, so it does not cover the new text; U1 is added for it (ADV-2026-12-19-20 item 5; the reading's section 6, item 8).

**The cost, in words** (the figures are in §0, D-11, only). With `statistics_propagation` alone the cost run showed no cost to the first batch beyond the spread of its trials, on S and on S′, and the same scan as with no setting. It timed the first batch only, on fresh connections outside the engine's stream, with no ORDER BY.

**docs/08.** Its first-pixels line (section "Performance budgets") is in play: ADR-021's Consequences call that budget structurally unreachable for a filtered scan whose predicate matches late, and a query with an area and no filter is not such a scan; this piece adds a statement to it. R6 reports its figures beside that line and claims nothing for or against it (point 7).

**ADRs.** ADR-006: the map's stream stays a pure read and the export an approval-gated side effect. ADR-021 decisions 3, 4 and 6: unchanged (§2.5). ADR-017: no Note (change 3).

## §4. Tests, red first on main

### Engine unit tests: engine/src/stream.rs's test module, its `nan_filter` module (private items reach them; no new `pub`)

- **U1** `the_area_setting_name_is_accepted_by_the_bundled_duckdb`: `AREA_SETTING_SET` succeeds on a configured connection; `current_setting('disabled_optimizers')` reads `statistics_propagation` and names no other optimizer; after the RESET it reads empty. Main: does not compile.
- **U2** `the_setting_follows_the_area_and_the_float_filter`: §2.3's four cases, each on a fresh lease through `prepare_float_filter` with a `FloatFilter` from `Dataset::float_filter`, reading whether the undo is owed and what the connection holds: (a) and (b) as the containment's T11 has them; (c) with no filter, an integer filter, and a float column learned to hold no NaN, each reading `statistics_propagation` alone; (d) on a column holding NaN reading both names, and on a column not yet known that holds no NaN reading `statistics_propagation` alone after the check. It names no new item, so it compiles on main. Main: red on (c) and on (d)'s column with no NaN; green on the rest.
- **U3** `the_next_lease_after_an_area_stream_does_not_carry_the_setting`: a stream with an area and no filter run to completion; an `Admission` lease from `ds.connections()` has the same physical id; `current_setting('disabled_optimizers')` is empty. Main: green (a guard; it discriminates under M5).

### Engine file tests: `engine/tests/nan_box_area_rows.rs` (new)

It writes its own files with the arrow-rs writer, as engine/tests/nan_filter_rows.rs does (D-8): point rows with stored boxes given row by row, in four or more row groups with differing stored ranges. It streams each area in turn through `Dataset::stream_with_cancel` on one open dataset, so later streams run on reused connections, and compares the ids delivered with the rows the test's own rule gives (the reading's section 6, items 1 and 2).

- **E1** `a_row_whose_stored_smallest_x_is_nan_is_left_out_of_every_area`: NaN as the stored smallest x of one row in a group whose other stored smallest x all lie at or left of the area's right edge, and of another in a group whose stored smallest x reach past it; areas: one holding each feature, and one beside each that it does not meet, whose right edge lies at or right of every other stored smallest x in the file. Expected: the sound rows whose stored boxes meet the area, and neither NaN row in any area. Main: red on an area the feature does not meet, predicted from D-10 for one group; for files of more groups the prediction is a reading.
- **E2** `a_row_whose_stored_smallest_y_is_nan_is_left_out_of_every_area`: E1 for y. Main: red, predicted by the reading alone; no run has had NaN in a stored smallest y.
- **E3** `a_row_whose_stored_largest_value_is_nan_is_read_as_today`: NaN as one row's stored largest x and another's stored largest y; an area beyond each feature that a sound row of its group reaches, where the row is expected delivered, and an area its group's other stored largest values do not reach, where it is expected left out (D-12). Main: green, predicted by the reading; a guard of §1's "Not claimed" (the reading's section 6, item 3).
- **E4** `an_area_with_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row`: E1's file with a float column holding no NaN, under a filter on it that keeps every row; two streams of the area the NaN row does not meet, in turn on one open dataset, the first paying the containment's check and the second finding its fact. Expected: the NaN row in neither. Main: red on both, predicted: after the check finds no NaN the containment's RESET leaves today's plan.
- **E5** `an_area_with_a_filter_on_a_float_column_holding_nan_keeps_both_names`: E1's and E3's NaN rows in a file whose float column holds NaN, under a filter on it that keeps those rows' values; expected: the stored-smallest NaN rows in no area, and the stored-largest NaN row delivered for the area beyond it that its group's other stored values do not reach, both decided row by row (§2.3). Main: green, predicted (the containment already runs such a statement under both names).

### Kernel tests: `kernel/tests/nan_box_area_rows_skp.rs` (new), the seams from the real shape

The file is written by `write_geoparquet` (engine/src/fixture.rs) with `GeometryMode::RowsWithBounds`, so its stored boxes are given row by row, in four or more row groups, in E1's shape for x. Before writing it the worker reads that writer, kernel/tests/nan_filter_rows_skp.rs and kernel/tests/publish.rs; if the shape cannot be made, opened or published without a change to engine/src/fixture.rs or kernel/src, the worker stops and it goes to the advisor.

- **K1** `a_row_whose_stored_smallest_x_is_nan_is_left_out_through_viewport_query`: `SkpHost`'s `viewport_query` with a bbox and the dataset's CRS and no filter, redeemed into the data plane's source as the containment's K1 does, for the area beside the feature that main delivers it for. Main: red.
- **K2** `a_current_view_export_does_not_carry_a_row_whose_stored_smallest_x_is_nan`: `publish_unguarded` with the query `PublishScope::to_query` gives a Current view (an extent, no bbox CRS, no limit, no filter; D-7), the bundle's partitions read for their ids: the NaN row absent, and the manifest's operation `covering-bbox-intersects` with the extent. Main: red, predicted by the reading (the reading's section 6, item 6).
- **K3** `a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan`: the same file through `publish_unguarded` with `ViewportQuery::all()`; the NaN row present. Main: green.

### Mutations (R4)

Each is observed by applying it, running its named tests, recording the failure by name, and reverting it.

| Mutation | Turns red |
|---|---|
| M1: `AREA_SETTING_SET` never run (cases (c) and (d) as before this piece) | E1, E2, E4, K1, K2, U2 |
| M2: the containment's two names in place of `AREA_SETTING_SET` | U2; E3, predicted by D-12 |
| M3: at step 4 of case (d), the RESET as before this piece in place of `AREA_SETTING_SET` | E4 (its first stream), U2 |
| M4: case (c) does nothing when the filter names float columns all known to hold no NaN | E4 (its second stream), U2 |
| M5: `setting_live` left clear after `AREA_SETTING_SET` | U3 |
| M6: `area` read as true for a query with no area | the containment's T11, U2 |
| M7: in case (d) with a column holding NaN, `AREA_SETTING_SET` in place of the two names | E5, U2; the containment's T2 on its areas, predicted |

**Declared without a mutation or a test:**
- an error of case (c)'s SET (§2.3, its open point): no test file makes it fail, and a test-only path would have no product caller;
- a step-4 `AREA_SETTING_SET` that fails: no seam reaches it;
- a cancel during a statement under `AREA_SETTING_SET`: its `Err` arm is the containment's, which the containment's T9 covers for that setting.

## §5. Predictions, invalidators, falsification, declared gaps

**Predictions.** E1, E2, E4, K1 and K2 are red on main as §4 says, and green after; U2 is red on main on (c) and on (d)'s column with no NaN, and green after; E3, E5, K3 and U3 are green on both; U1 does not compile on main. Each mutation turns its named tests red.

**Declared unchanged:** every existing test's outcome; every message text; the composed WHERE string; the wire, project files and session history; admission; the rows of every statement outside §2.7's In list; the rows of a file whose stored boxes hold no NaN.

**Invalidators** (each stops the build and goes to the advisor):
1. E3 or E5 red, on main or after: D-12's model of a NaN as a stored largest value is wrong, and §1's "Not claimed" and §2.3's sentence on a statement with both an area and such a filter need a reading;
2. E1, E2, E4, K1 or K2 green on main: a prediction failed, recorded as a deviation (class 2) before anything else;
3. U1's text is refused, or reads other than `statistics_propagation`;
4. an existing test changes its outcome, read against main's CI run at the build branch's merge base;
5. the build needs a file outside §7, a dependency, a lockfile change or a new `pub` item;
6. a test's shape needs a change to engine/src/fixture.rs or kernel/src (§4);
7. R6's rows differ between its two builds (H4), or its export cannot be built on the reference file (§6).

**Falsification:** after the build, any of these:
- a statement in scope delivers a row whose stored smallest x or smallest y is NaN, on a test file;
- a statement with no area runs under a setting it did not run under on main;
- a connection that ran a statement under `AREA_SETTING_SET` goes back to the pool without its RESET;
- a statement whose filter names a float column holding NaN runs under anything but the two names, apart from a failed step-4 statement of the containment's own.

**Declared gaps:**
- a NaN as a stored largest value: the covering fix's (§1);
- infinite stored values (the reading's section 6, item 10);
- files from other writers (ADV-2026-12-19-20 item 5: not ordered);
- the app is not run (the reading's section 6, item 7): the piece changes no shell code (§10), K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape;
- `publish-bundle` and `slice-host` are not run; they reach `run_inner` and `open_engine_stream`, which K2 and K1 cross;
- R6 is one file and one area, with a warm file cache; a larger file and a cold cache are not timed.

## §6. Runs

Each run's brief carries a time limit, a bound on its log, and ADV-2026-12-18-50 item 2's settings, as the containment's form has them.

| Run | What |
|---|---|
| R1 | a debug build of the engine and kernel tests; minutes |
| R2 | red first on main, at the build branch's merge base: the new files and U2 and U3, once; U1 left out and recorded as not compiling on main; minutes |
| R3 | green: the whole engine test run, then the kernel's; tens of minutes |
| R4 | M1 to M7, one rebuild and one narrow test run each; roughly an hour in all |
| R5 | regressions: engine/tests/nan_filter_rows.rs, engine/tests/connection_reuse.rs, engine/tests/filter_composition.rs, engine/tests/cancel_execute_window.rs, kernel/tests/nan_filter_rows_skp.rs, kernel/tests/publish.rs, kernel/tests/publish_partition_golden.rs, kernel/tests/skp_filter_cancellation.rs and kernel/tests/trace_spans.rs; minutes |
| R6 | the measured run below |

**R6** (ADV-2026-12-19-20 item 2, point 7):
- The tester, with the machine alone, on release builds, with the harness `kernel/tests/nan_box_area_cost.rs` (new, ignored), which uses only items main already has.
- **Configurations:** *before*, no setting: the harness built at the build branch's merge base, the same file byte for byte, its sha256 recorded, untracked there; *after*, the name alone: the harness built at the branch's head. No switch is added to the product for it.
- **The file:** the reference file S, `FileId::S` of kernel/tests/first_batch_factorial.rs (100,000 features, 13 row groups), its size and sha256 recorded and compared with the cost run's S. **The area:** `ViewId::FarQuarter` of that file.
- **What it times,** on each build: (i) the engine's own stream, `Dataset::stream_with_cancel` with the area and no filter: the time from the call to the first batch with rows, and to the end of the whole drain; (ii) an export of the Current view: `publish_unguarded` with the query `PublishScope::to_query` gives for that area (D-7), its whole time from the call to its return, the outcome's `build_millis` beside it.
- **Trials:** one warm-up and 31 trials of each, the series run before, after, before, after; each series' median, 95th percentile and maximum are given, unpooled; the report says a 95th percentile of 31 trials is coarse. Each trial's rows delivered are recorded; a count that differs between the builds stops the run and goes to the advisor (H4).
- **If the export cannot be built** on S with a request the harness makes as kernel/tests/publish.rs makes its own, the tester stops and it goes to the advisor.
- **Where the figures go:** to kernel/RESULTS.md, beside docs/08's first-pixels line and with §2.4's declaration, claiming nothing (point 7). Every figure over that line's 100 ms, the drain's and the export's included, goes to the advisor before the build gates.
- **Its cost:** two release builds, each about as long as the cost run's, and series of some tens of minutes. No docs/08 budget is claimed.

## §7. Ceilings

Insertions plus deletions per file, comments and tests counted, by `git diff --numstat origin/main...HEAD`.

| File | Ceiling |
|---|---|
| `engine/src/stream.rs` | 450 |
| `engine/src/trace.rs` (doc-comment lines only) | 12 |
| `engine/tests/nan_box_area_rows.rs` (new) | 800 |
| `kernel/tests/nan_box_area_rows_skp.rs` (new) | 600 |
| `kernel/tests/nan_box_area_cost.rs` (new) | 500 |
| `kernel/RESULTS.md` | 120 |
| `KNOWN-LIMITATIONS.md` (the advisor's words) | 12 |
| **Total** | **2,494 over 7 files** |

An overrun is class 8, and this section is never edited to match.

**Budget:** the ceilings; the worker, eight hours; the tester's R6, one machine turn.

## §8. Block on sight

1. Any change on `release/v0.2`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change in protocol/, renderer/, frontends/, engine/src/dataset.rs, engine/src/predicate.rs, engine/src/pool.rs, engine/src/fixture.rs, engine/src/layout.rs or kernel/src.
3. `build_sql` changed, a changed WHERE string, or a changed filter text.
4. The setting made on every connection, or anywhere but `prepare_float_filter` (route (a), not taken).
5. A second SET-and-undo path, or a second flag for the undo (point 2).
6. A name in `AREA_SETTING_SET` other than `statistics_propagation`, or `FLOAT_FILTER_SET` or `FLOAT_FILTER_RESET` changed by one byte.
7. A new `pub` item.
8. A new SKP code or field.
9. A new trace mark.
10. A phase word written for case (c)'s SET before the advisor's word on §2.3's open point; any of the containment's three words changed.
11. Words in `KNOWN-LIMITATIONS.md` other than the advisor's; any change to an ADR.
12. A cost or docs/08 claim.
13. A changed assertion in an existing test.
14. A change in engine/src/trace.rs that is not a doc-comment line.

## §9. Gates and posture

- **Form gates:** the architect and the reviewer, after the commit and the span check, and after the advisor has brought the export's change to the human (ADV-2026-12-19-20 item 4).
- **Build gates:** the reviewer and the architect, after R6, the advisor's word on any R6 figure over the first-pixels line, and the advisor's words in `KNOWN-LIMITATIONS.md`.
- **Runs:** R1 to R5 are the worker's; R6 is the tester's.
- **The merge** waits on the human's answer on the export (§3, change 2).

**Posture** (ADV-2026-11-29-06 item 2). This is the drafter's reading; each gate states it in so many words, each part as changes nothing, changes, or cannot say.
- (a) **docs/09, its section "Predicate admission (control-plane filter parsing)": changes nothing.** `AREA_SETTING_SET` and the RESET are engine-written constant texts that no caller text reaches; the admission parser, the allowlist and ADR-021 decision 6's three stages are untouched; `CONFIGURE_SQL` is untouched, so extension autoinstall and autoload stay off.
- (b) **The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.** No ticket, frame or field.
- (c) **The page's calls, its commands and `capabilities/`: change nothing.** `viewport_query` and the export command keep their shapes; only rows differ.
- (d) **Reaches integration binaries:** the shell app (frontends/shell/src-tauri) takes the path, through `viewport_query` with an area for each tile and through an export of the Current view; `slice-host` (kernel/src/main.rs) takes it on its raw path when a request carries a bbox and a bbox CRS; `publish-bundle` (kernel/src/bin/publish-bundle.rs) takes it with `--bbox`; the kernel examples time-open and verify-bundle and the engine example make-fixture link the code without taking it; every cargo integration-test and unit-test binary of the engine, the kernel and frontends/shell/src-tauri links it.

**Drafter's checks:**
- ADR-006: classes unchanged (§3).
- docs/02 and docs/10: engine only in product code; no control-plane or data-plane change; MCP untouched.
- The caller rule: the constant and the field have a product caller, `prepare_float_filter` through `produce`, reached from `open_engine_stream` (kernel/src/lib.rs) and `run_inner` (kernel/src/publish/mod.rs).
- No docs/08 claim (§3, §6).
- Verbatim quotations: the setting's two texts (§2.1), the cost run's figures and words (§0, D-11), and the two sentences of §3, change 4.

## §10. The three rules (the human's design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

The piece touches no file of `frontends/shell/`, so none of the three rules is touched; nothing the window shows changes apart from the rows an area delivers and the features an export of the Current view carries. The human's words are item 5 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`; this form does not quote them.

## §11. Merge order and KNOWN-LIMITATIONS

- **After the containment** (ADV-2026-12-19-20 item 2, points 2 and 9): the node waited on the containment's merge, which pull request 460 made at 557533b1c93c99e48e2afcba5e4ee9f3a316fe23; the build is cut from main after it.
- **Beside the covering fix** (ADV-2026-12-19-20 item 3): the node `covering-value-fault-rows-left-out-of-a-query-with-an-area` depends on this node, and its summary carries the line item 3 gives (read in `governance/PLAN.yaml` at 1891d48d). This form changes nothing of that node. Its tile half changes `build_sql`'s four comparisons in engine/src/stream.rs, which this piece does not touch, and merges after this one.
- **Merge order:** on main, after the form's commit, the span check, the advisor's bringing the export to the human, both form gates, the build, R1 to R6, the advisor's word on R6's figures, the advisor's words, both build gates, and the human's answer on the export.
- **KNOWN-LIMITATIONS** (ADV-2026-12-19-20 item 2, points 4 and 8): item 90's words at this piece's merge are the advisor's, and say the cross-version point of §3, change 3, in the advisor's words; the advisor gives them before the build gates. The worker writes no word of them. Whether item 105 takes words is §3's open point on it (change 4).
- **ADR-017:** no Note (point 8). **ADR-021:** §3's open point on its Note (change 4).
- **`release/v0.2`:** this form names no change to it.

## The span check (after the form's commit, before the form gates)

The custodian's script lists:
- every open pull request whose changed files include a §7 file or this form's path;
- every remote branch whose `origin/main...origin/<branch>` diff names one.

Each hit goes to the advisor before the form gates. The covering fix's branch, if one exists, is expected among them on engine/src/stream.rs.

## Amendments

### Amendment 1

Made before any gate has read this form and before any code exists, to settle the three points the form marks open (§2.3, and §3, change 4, twice) and to say when the form gates run. A declaration before any code; no class of the template's list is claimed. The rulings are the advisor's (ADV-2026-12-20-01); none is the human's. No build, run or mutation outcome has been seen.

1. §2.3's open point. An error of case (c)'s `AREA_SETTING_SET` ends the stream. It goes through `classify` with a new phase word, `area setting`, as an error of `FLOAT_FILTER_SET` goes with its own word; `setting_live` is not set, and the `Err` outcome discards the connection (D-4). In case (c) the statement is never run without the setting. The word is one new private constant in engine/src/stream.rs, beside the containment's phase words, which do not change. §5's "Declared unchanged" holds for every existing message text; this word is new. §8's sight 10 reads: a phase word for case (c)'s SET other than `area setting`; any of the containment's phase words changed. §4's first bullet under "Declared without a mutation or a test" reads with this item in place of the open point.

2. §3, change 4, its first open point. ADR-021 takes a further Note at this piece's merge: appended, in the advisor's words, given with the words of §11 before the build gates. It says that a statement that carries an area runs with `statistics_propagation` off, and that the sentence of the Note of 2026-12-19, item 2, which §3 quotes, holds from then on for a statement with no area. Nothing above the new Note changes. `docs/adr/ADR-021-row-filter-on-viewport-query.md` joins §7 with a ceiling of 10, appended lines only. §7's total reads 2,504 over 8 files. §8's sight 11 reads: words in `KNOWN-LIMITATIONS.md` other than the advisor's; any change to an ADR other than that appended Note. §3's line "ADRs" and §11's line on ADR-021 read with this item. The worker writes no word of the Note.

3. §3, change 4, its second open point. Whether item 105 takes words at this merge is decided by the advisor with item 90's words, before the build gates, on what E4 and the build show. §7's ceiling of 12 for `KNOWN-LIMITATIONS.md` covers both items. The worker writes no word of either.

4. The header's Order, item 1, and §9. The export's change is brought to the human by the advisor's draft ADV-2026-12-20-02, filed as a draft. The form gates run once it is filed and do not wait for the human's answer; the merge does, as §9 has it. Each form gate also reads that draft against §3, change 2, and the code it reads, and marks each of its sentences holds, untrue or cannot say.

### Amendment 2

Made after the two form gates, attempt 1, were read, the architect's PASS WITH NOTES and the reviewer's FAIL (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect.md and state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, items 6 and 11, and the last clause of item 10 are the advisor's (ADV-2026-12-20-04); none is the human's.

1. §4, engine unit tests, adds U4 `a_cancelled_area_stream_never_returns_its_connection`: the containment's T9 with an area and no filter in place of its filter, on a file giving more than `MAX_QUEUED_BATCHES` + 2 batches in the area; the first batch arrives, the cancel, the terminal `Cancelled`; the next `Admission` lease has another physical id and `disabled_optimizers` reads empty. Main: green (a guard; ADV-2026-12-19-14 item 4's third test, for this setting). Mutation M8: the `Err` arm of `stream_inner`'s producer closure runs `FLOAT_FILTER_RESET` and `release_healthy` when `setting_live` is set; U4 red. §4's third bullet under "Declared without a mutation or a test" is withdrawn.

2. §4, engine unit tests, adds U5 `an_area_setting_that_fails_ends_the_stream_with_its_phase_word`: on a fresh `Admission` lease whose connection has run `SET lock_configuration = true`, `prepare_float_filter` with a `FloatFilter` from `Dataset::float_filter` for an area query with no filter returns `EngineError::Query` whose text begins `area setting: `, and `setting_live` reads false; the lease is then dropped, which discards it. It names no new item, so it compiles on main. Main: red. Mutation M9: case (c)'s SET error carries `FLOAT_FILTER_SETTING_PHASE`; U5 red. If the bundled DuckDB does not refuse the SET after `lock_configuration`, the worker writes no U5 and no M9, records that in the PR body, and §4's first bullet under "Declared without a mutation or a test" stands as Amendment 1 item 1 has it; otherwise that bullet is withdrawn.

3. §4, Mutations. M2 is applied to the text of the constant `AREA_SETTING_SET`, which then holds the containment's two names; its row reads: U1, U2; E3, predicted by D-12. M5's row reads: U3, U2. K3 joins "Declared without a mutation or a test" as a guard: the Whole dataset's statement carries no area comparison, so no mutation inside §2's change reaches its rows.

4. U2 and E4 check every case and every stream and fail once, naming each that differs, as engine/tests/nan_filter_rows.rs's `assert_no_mismatch` does. R2 and R4 record the names; §5's per-case predictions for U2, E4's "red on both", and M3's and M4's streams are read from them.

5. U2 and U3 write their files with the `nan_filter` module's `write_nan_file`; U3's area holds every row.

6. §5 and §6 take the new rows. §5's Predictions gain: U4 is green on both; U5, where it is written, is red on main and green after. R2 runs U4 and U5 with U2 and U3. R4 runs M1 to M9.

7. §6, R3: §5's "every existing test's outcome" covers the Rust tests of frontends/shell/src-tauri, which link the change (§9 (d)); their evidence is the branch's CI run, named by run id in the PR body beside R3.

8. §2.4. Its "For every stream with an area" reads: for every stream with an area under which `AREA_SETTING_SET` runs (§2.3, case (c), and case (d) at step 4). Its list also takes, in engine/src/stream.rs, the doc comments of `prepare_float_filter`, `Dataset::float_filter`, `FloatFilter` and its `setting_live`, and `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET`, each made true for a statement with an area; comment and doc-comment lines only, read for truth by the build gates. In engine/src/trace.rs each clause is added as new lines and no existing doc line is rewrapped (§7's 12).

9. §5 gains invalidator 8: K3 red, on main or after. Invalidator 2's K2 case and invalidator 8 each stop the build and go to the advisor, who brings them to the human before the merge, since §3, change 2's "before" is what the human is asked to take.

10. §3, change 2. In its first "Before" bullet, "every other feature's stored smallest x (or y) in the file" reads: every other stored smallest x (or y) in the file that is a number. Its "After" holds on the files §1 names; files from other writers are §5's declared gap. Its bullet on `publish-bundle` reads: `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset; given `--limit` as well, it carries at most that many features, the lowest ids first, in either case, so with `--bbox` a feature this piece leaves out can make room for the next id.

11. §3, change 2's sentence on when the advisor brings the change, and §11's merge order, read with Amendment 1 item 4 and with this item. The form gates' first attempt ran once draft ADV-2026-12-20-02 was filed. That draft is withdrawn, the two gates having marked four of its sentences, and draft ADV-2026-12-20-05, filed as a draft, replaces it. Each form gate's read of this amendment marks each sentence of the new draft as Amendment 1 item 4 has it. The advisor puts the new draft to the human once, when both reads have marked every sentence of it as holding. The merge waits on the human's answer.

12. §6, R6: the harness opens S at the path `FileId::S` names in kernel/tests/first_batch_factorial.rs and uses the extent `ViewId::FarQuarter` gives there, rebuilt in the harness since both are private to that test file; S's size and sha256 are compared with the cost run's S as §6 has it.

### Amendment 3

Made after the reviewer's form gate, attempt 2, and the architect's read of Amendment 2 were read, each PASS WITH NOTES (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-2.md and state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-2.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, U5's new name and item 5 are the advisor's (ADV-2026-12-20-06); none is the human's.

1. §2.5's "`FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET`" and §8's sight 6 read on the two constants' texts; their doc comments change as Amendment 2 item 8 has it, comment and doc-comment lines only.

2. §4's bullet under "Declared without a mutation or a test" on a step-4 `AREA_SETTING_SET` that fails reads: a step-4 `AREA_SETTING_SET` that fails: no product seam makes it fail, and this piece writes no test for it; the code holds it, since `setting_live` stays set from the containment's SET, so the statement runs under the two names and the undo after it runs as D-4 has it.

3. U5 (Amendment 2 item 2) reaches `prepare_float_filter`, not a stream. It is named `an_area_setting_that_fails_returns_its_phase_word_and_owes_no_undo`. Its doc comment names the `?` on `produce`'s call of `prepare_float_filter`, and the `Err` arm of `stream_inner`'s producer closure, as what ends the stream and discards its connection; read for truth by the build gates.

4. Where Amendment 2 item 2's stop is taken, Amendment 2 item 6 reads without U5 and M9: R2 runs U4 with U2 and U3, and R4 runs M1 to M8. The PR body then quotes the line of U5's trial that shows the SET accepted after `lock_configuration`, so that a build gate can tell that case from a U5 that fails for another reason.

5. M8 (Amendment 2 item 1) runs `FLOAT_FILTER_RESET` and then `release_healthy` whatever the RESET returns. §6, R4's "roughly an hour" was written for seven mutations; nine take longer, and the brief's time limit is set for nine.

### Amendment 4

Class 2, a deviation recorded after results: written after the result of R2 on main was seen. It records a result and edits no prediction.

1. The result. At base cb861719c4c6825e0b8808fe700f181a13b47e73, on the tests-only commit c48e73a9faf8b169da28111aab9691fec8a2ca67 (local, not pushed), R2 on main ended with E1, E2, E4, K1 and K2 green where §4 and §5 predict them red. That is invalidator 2, and K2 is among the five (Amendment 2 item 9). The evidence is the worker's report, state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md.

2. The rest of R2, as that report has it: U2 and U5 red, and E3, E5, K3, U3 and U4 green; invalidators 1 and 8 did not fire.

3. The build is stopped at R2. No commit follows the tests-only one, R3 to R6 have not run, and nothing is pushed.

4. What the result shows of §3. K2's extent has its right edge at or right of every other stored smallest x in its file, and both NaN rows' other three stored values meet it. Those are the conditions under which §3, change 2's first "Before" bullet says an export carries such a feature; the export did not carry it. That bullet is not shown by any test of this piece and, as worded, is contradicted by K2.

5. The reason is not established. The advisor's reading of it, and the trial run that tests that reading, are in ADV-2026-12-20-07. An amendment after that run records the reason and says what of §0, §3, §4 and §5 it touches, and both gates read that amendment before the build starts again. Draft ADV-2026-12-20-05, which rests on §3, change 2, is withdrawn.

### Amendment 5

Made after the results of R2 on main (Amendment 4) and of the trial run ordered by ADV-2026-12-20-07 were seen. It records the reason for Amendment 4's deviation and adds tests and words beside the form's own. It edits no prediction: what §4 and §5 predict of E1, E2, E4, K1 and K2 on main stands as written and as failed.

1. **The reason.** The trial run (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md; main at cb861719c4c6825e0b8808fe700f181a13b47e73; three files of four row groups each, 11 areas, five ways) showed one rule, called W, in 38 of 38 cases. With no setting, a row whose stored smallest x or smallest y is NaN is delivered only for an area that every other stored box in the file meets, the row's own three other stored values included. For such an area the plan shows none of the four comparisons, and every row of the file is delivered. For every other area all four comparisons stay in the scan, with and without the setting, and the row is left out; that holds also where the area is met by every other stored box of the row's own row group. Under `statistics_propagation` alone the row was delivered for no area. W also fits the five areas of file N run on 2026-12-16 (state/consults/2026-12-16-covering-value-fault-probe-tester-report.md). Two of them, q3 and q5, already contradicted the rule §3 and §4 were written on, and neither the reading, the gates nor the advisor weighed them. In no file of E1, E2, E4, K1 or K2 does every other stored box meet an area of the test, so the five were green on main. The limits are the report's: three small files, this DuckDB build, one machine, and way 3's statement outside the engine's stream.

2. **§0.** D-10 stands. D-12's sentence on a comparison dropped at plan time reads with item 1: in every filed run the four comparisons were dropped together or not at all. That is read from the plans of those runs, not from DuckDB's source. H1 stands. The trial run's way 3 supports it on files of four row groups, outside the engine's stream; the piece's tests remain its test through the stream.

3. **§3.** Change 1's "Before" stands and reads with item 1: such a row was delivered only for an area that every other stored box in the file meets. Change 2's first "Before" bullet reads: an export with **Current view** carries that feature only when every other stored box in the file meets the extent, the feature's own three other stored values included; it then carries every feature of the file, that one too, whether or not the extent holds it. For every other extent it leaves the feature out, even where the extent holds it. The trial run's way 5 exported one such file for three extents; the other cases ran through the engine's area query. Change 2 gains a bullet: an export that carries such a feature before this piece, for an extent that holds it, does not carry it after. Change 2's other bullets stand as Amendment 2 item 10 has them.

4. **§4, new tests,** in a further tests-only commit after c48e73a9faf8b169da28111aab9691fec8a2ca67, which stays. Areas are written as each test file writes its own.
   - **E6** `a_nan_smallest_x_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: E1's file; the areas `bbox(0, 0, 400, 60)`, which every sound row meets and neither NaN row lies in, and `bbox(0, 0, 650, 60)`, which also holds row A; in turn on one open dataset. Expected: every sound row and neither NaN row, in both. Main: red on both, each delivering both NaN rows (the trial run's way 1, a1 and a5).
   - **E7** `a_nan_smallest_y_row_is_left_out_of_an_area_that_every_other_stored_box_meets`: E2's file; the area `bbox(0, 0, 60, 400)`. Expected: every sound row and neither NaN row. Main: red, both NaN rows delivered (way 1, b1).
   - **E8** `such_an_area_under_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row`: E4 with `bbox(0, 0, 400, 60)` in place of its area, two streams in turn on one open dataset. Expected: the NaN rows in neither. Main: red on both (way 2).
   - **E9** `a_nan_smallest_row_is_left_out_of_an_area_that_its_row_groups_other_stored_boxes_meet`: E1's file with `bbox(100, 0, 150, 60)` and `bbox(300, 0, 350, 60)`, and E2's file with `bbox(0, 100, 60, 150)`. Expected for each: the four sound rows of that row group and no NaN row. Main: green. A guard of the row-group case (ways 1 and 3; a2, a3 and b2).
   - **K4** `a_nan_smallest_x_row_is_left_out_through_viewport_query_of_an_area_that_every_other_stored_box_meets`: K1 with the area of x offsets 0 to 400 and y offsets 0 to 20 from the fixture's origin. Expected: ids 0 to 2 and 4 to 14. Main: red, ids 3 and 15 delivered as well (way 4, k1).
   - **K5** `a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row`: K2 with that area as its extent. Expected: the bundle carries 14 features, ids 3 and 15 absent, and the manifest's operation is `covering-bbox-intersects` with the extent. Main: red, 16 features carried (way 5, k1).

5. **§4 and §5, how the first five read from here.** E1, E2, E4, K1 and K2 stay as written and run wherever the form runs them. From here they are expected green on main and green after, as guards of areas that not every other stored box meets. Invalidator 2 has fired and is recorded. At later runs it reads on E6, E7, E8, K4 and K5, and K5 takes K2's place in Amendment 2 item 9. §5's Predictions gain: E6, E7, E8, K4 and K5 are red on main and green after; E9 is green on both.

6. **§4, Mutations.** M1's row reads: E6, E7, E8, K4, K5, U2. M3's row reads: E8 (its first stream), U2. M4's row reads: E8 (its second stream), U2. Amendment 2 item 4's check of every case and every stream holds for E6, E8 and E9 as for E4. No row names E1, E2, E4, K1, K2 or E9, and no mutation is expected to turn them red.

7. **§6.** R2 runs again at the same base, on the two tests-only commits. §7's ceilings stand.

8. **The human's answer.** Amendment 2 item 11 reads with draft ADV-2026-12-20-09 in place of the withdrawn ADV-2026-12-20-05.

### Amendment 6

Made after the results of R2 on main and of the trial run were seen, and after both gates' narrow reads of Amendments 4 and 5 (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md and state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md). A post-result amendment (class 1). It corrects words, adds one invalidator and edits no prediction. Its superseded index ends it.

1. Wherever Amendment 5 says that every other stored box in the file meets an area or an extent (items 1, 3 and 5, and the test names of item 4), it reads: every stored value in the file that is a number meets its side of the area, the NaN row's own three included: every stored smallest x at or left of the area's right edge, every stored largest x at or right of its left edge, every stored smallest y at or below its top edge and every stored largest y at or above its bottom edge. Each file of the trial run holds two NaN rows, so a reading that counts the other row's box as not meeting the area contradicts a1, a5, b1 and k1; these words are ADV-2026-12-20-07 item 3's third bullet and the trial run's `w_rule` (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, section 2). On this reading W fits 38 of 38 of the trial run's cases. The test names of Amendment 5 item 4 stay as written.

2. Amendment 5 item 2's "in every filed run" reads: in every filed run whose plans were recorded. The probe of 2026-12-16 recorded ids only.

3. Amendment 5 item 3's "the other cases ran through the engine's area query" reads: the other cases ran through the engine's area query or, in way 3, through a statement of its shape outside the engine, the only way run under the setting.

4. §3, change 2's bullet on what the "before" conditions rest on reads: the first "Before" bullet rests on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents, and the build's R2 on main ran K2's and K3's exports; the second rests on the second NaN reading's section 1 and on E3, and no export of a file with NaN as a stored largest value has been run. K2, K3 and K5 run an export before and after this piece.

5. §5 gains invalidator 9: E1, E2, E4, E9, K1 or K2 red, on main or after, stops the build and goes to the advisor, since W (Amendment 5 item 1) or the design under it is then contradicted. A K1 or K2 case goes on to the human before the merge, as Amendment 2 item 9 has it for K5.

6. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show. E4 is green on main (Amendment 4), so it does not show the case.

7. §5, declared gaps. In the bullet on the app not run, "K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape" reads: K1 and K4 cross the kernel seam from `SkpHost`'s `viewport_query`, and K2 and K5 the publish seam from `PublishScope::to_query`'s shape; of these, K4 and K5 are the ones red on main. In the bullet on `publish-bundle` and `slice-host`, "which K2 and K1 cross" reads: which K2 and K5, and K1 and K4, cross.

Superseded index: Amendment 5's words "every other stored box in the file meets" and their variants (by item 1 here); Amendment 5 item 2's "in every filed run" (item 2); Amendment 5 item 3's "the other cases ran through the engine's area query" (item 3); §3, change 2's bullet beginning "The "before" conditions rest on" (item 4); Amendment 1 item 3's "E4" (item 6); §5's declared gaps, the two spans item 7 quotes (item 7).

### Amendment 7

A record of a budget overrun, §7 not edited, written after R6's first machine turn and before its second. No class of the template's list names a run's budget; this is recorded as class 8 records an overrun of a line budget, with the declared figure, the final figure and the reason. It edits no prediction, no ceiling and no word of §6. The ruling is the advisor's (ADV-2026-12-20-13); it is not the human's.

1. Declared: §7's budget for the tester's R6 is one machine turn. Final: two.
2. The reason. In the first turn the four series ran in full, both builds on the same bytes of the harness. The format check at the head then exited 1 on one line of that harness, and the tester stopped with nothing committed or published. In the second turn the harness is formatted, copied byte for byte to the build at the merge base, both are built again and the four series are run again, so that the figures entered in kernel/RESULTS.md are of the harness the branch holds, byte for byte.
3. The first turn's figures are not entered in kernel/RESULTS.md. They stay in the tester's first report, filed whole, and the second report sets both turns' medians side by side. A row count in the second turn that differs between its builds, or from the first turn's, stops the run and goes to the advisor (H4).

### Amendment 8

Made after the piece's results and both build gates were seen (class 1), and before the corrections those gates ask for. It edits no prediction, no ceiling and no word of §6, and it invalidates no result. The ruling is the advisor's (ADV-2026-12-20-15); it is not the human's.

1. What it records. §6 has the harness built on both builds as "the same file byte for byte", and Amendment 7 item 2 gives the second turn's reason as figures "of the harness the branch holds, byte for byte". Both hold for the bytes R6 ran, which commit fafe33bc5cdc234b05f156f4b24d93457fc515e7 holds (sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446). From the corrections on, the branch's harness differs from those bytes by its licence header: the three lines its sibling kernel/tests/nan_box_area_rows_skp.rs begins with, two comment lines and an empty one, which the reviewer's build gate found missing (its Doc-5).
2. Why no third turn is run. The header changes no line that is compiled, and kernel/RESULTS.md names the harness that ran by that commit and that sha256, so the entry says of which bytes its figures are.

### Amendment 9 — U5 renamed by Amendment 3 item 3 (class 1, a reference and its hash only)

1. governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md:362 @ ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc sha256:2a97f8b2205301e0c6892322e74b8544af3c935689ff46b7691775625a43b80c is superseded: the test it names was renamed by Amendment 3 item 3 to `an_area_setting_that_fails_returns_its_phase_word_and_owes_no_undo`, in engine/src/stream.rs.
