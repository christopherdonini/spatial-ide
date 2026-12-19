# NaN under a float filter decided row by row: preregistration, full form

**Status:** written whole by the architect under ADV-2026-12-19-19 item 4, read at main d432ca8d375fbf1e116b5ec64c55d93c14941af8. It is committed as written, before any code, and is append-only from its commit. An amendment made after any outcome has been seen says so in its first line. It is not gate evidence.

- **File:** `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`
- **PLAN node:** `nan-rows-returned-by-a-greater-than-filter-on-a-float-column` (S1; ADV-2026-12-19-08 item 1).
- **Authority:**
  - ADV-2026-12-19-19, items 1 to 5 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-19-the-nan-containments-form-the-draft-taken-its-ten-open-points-ruled-how-it-becomes-the-form.md`): the content taken, its ten points ruled, two additions, how it becomes this form, and the posture question of §9.
  - ADV-2026-12-19-16, items 2 to 5 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-the-nan-containments-cost-run-the-narrowing-the-form-takes-item-90s-area-comparisons-a-piece-of-their-own.md`): the whole-file read, the narrowing, the measured run, and the place behind the wide decimal.
  - ADV-2026-12-19-14, items 1, 3 and 4 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-the-nan-containments-deciding-probe-the-setting-stands-what-the-cost-run-measures-item-90s-case.md`): both names, item 90's case left out, and the tests the probe's limits call for.
  - ADV-2026-12-19-10, items 1 and 4 to 8 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-10-the-nan-faults-containment-a-scoped-setting-the-probe-that-decides-it-a-full-form-after.md`): the shape, the class and scope, decision 3, saved filters, the plan line, and `release/v0.2`.
  - ADV-2026-12-19-05 item 5.
  - ADV-2026-12-18-50 item 2: the runs' build and test settings.
  - ADV-2026-11-16-06 (a): the full form and both gates.
  - ADV-2026-11-29-06 item 2: the posture sentences.
  - ADV-2026-12-17-39 item 4: the three rules.
  - ADV-2026-11-18-02 item 2: grounds, architecture.
- **Evidence filed** (each a consult, not gate evidence):
  - the statistics probe: `state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md`;
  - the deciding probe: `state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md`;
  - the cost run: `state/consults/2026-12-19-nan-containment-cost-run-tester-report.md`;
  - the architect's two readings: `state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md` and `state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md`.
- **Prepared by:** the architect, by reading alone; nothing was run for it.
- **Form:** full, with both form gates and both build gates. Reasons:
  - it changes the rows an admitted filter returns;
  - it changes a pooled lease's state inside a stream (concurrency);
  - it declares a measured run;
  - it runs past 260 lines.
- **Order:**
  1. this form's commit;
  2. the custodian's span check;
  3. the two form gates;
  4. the merge of the wide decimal's containment (node `wide-decimal-above-precision-38-read-as-a-number`); the build's branch is cut from main after that merge, and no build starts before it (§11);
  5. the build;
  6. R1 to R5;
  7. R6;
  8. R6's figures for the first stream go to the advisor, who rules whether a run or a change is owed (§3);
  9. the advisor's words: item 105's rewrite and item 90's clause in `KNOWN-LIMITATIONS.md`, and the Note appended to ADR-021 (§11);
  10. the two build gates.
- **Out of scope:**
  - `release/v0.2` (ADV-2026-12-19-10 item 8);
  - item 90's area comparisons on every statement outside §2.10's In list (ADV-2026-12-19-14 item 3; ADV-2026-12-19-16 item 6, a piece of their own);
  - NaN made by arithmetic over columns that are not floats;
  - 16-bit floats;
  - files from writers other than the arrow-rs writer and DuckDB's own `COPY`;
  - v0.1.0.

## §0. Disclosure: facts and hypotheses

Facts read in code at main d432ca8d are marked (r), each by file and symbol. Facts from a filed run name its report. A DuckDB behaviour that comes from neither is marked (reading): nothing done for this form tested it.

- **D-1 (r). The statement.** `Dataset::build_sql` (engine/src/stream.rs) puts the admitted filter's `sql_text` into the WHERE clause unchanged, in parentheses, ahead of the area's four comparisons when the query has an area (ADR-021 decision 4). The file's path and the area's edges are bound by `produce`.
- **D-2 (r). The producer and its lease.** `Dataset::stream_inner` (engine/src/stream.rs) takes the lease on the caller's thread through `lease_for_stream` (engine/src/dataset.rs), which acquires a `LeaseClass::Stream` lease and binds the cancel token to its connection. The producer thread runs `produce`, then `thread_cancel.detach()`, then decides the lease: `Ok(())` calls `lease.release_healthy()`, and any `Err` drops the lease. The producer closure holds no reference to the `Dataset`; it moves in clones of what it needs.
- **D-3 (r). Discard and return.** `Lease`'s `Drop` (engine/src/pool.rs) discards the connection and frees its slot. `Lease::release_healthy` runs `verify` (`SELECT 1`, drained) and, when it fails, leaves the connection to `Drop`, which discards it with no message.
- **D-4 (r). Connections.** Each pooled connection is its own `Connection::open_in_memory` (`ConnectionPool::configure_new`, engine/src/pool.rs), and one idle list serves the three lease classes (`ConnectionPool::acquire`). `MAX_STREAM_CONNECTIONS` is 4.
- **D-5 (r). `produce`'s order.** The `PRODUCER_STARTED` mark; the check for a cancel before prepare; `conn.prepare`, then the `SQL_PREPARED` mark; the parameters; `stmt.stream_arrow` inside `CancelToken::execute_guarded` (engine/src/cancel.rs), whose closure stamps `EXECUTE_CALLED`.
- **D-6 (r). The phase word.** `classify` (engine/src/stream.rs) returns `EngineError::Cancelled` when the token is cancelled, stamping `PRODUCER_CANCELLED`; DuckDB's out-of-range class gets the fixed `OUT_OF_RANGE_DETAIL`; any other failure becomes `EngineError::Query` holding the phase word, a colon, a space and DuckDB's text. `produce` passes the words `prepare` and `execute`.
- **D-7 (r). A lost consumer.** `flush` (engine/src/stream.rs) turns a failed `tx.send` into `EngineError::Cancelled`.
- **D-8 (r). The filter's columns.** `AdmittedPredicate::referenced_columns` (engine/src/predicate.rs) lists the admitted names; admission matched each to a field of `Dataset::file_schema` by that exact name, or refused the predicate. Of the float types, `duckdb_type_name` maps only `Float32` and `Float64`, to REAL and DOUBLE.
- **D-9 (r). Publish.** `preflight_pinless_parts` (kernel/src/publish/mod.rs) refuses any row filter with `PublishError::RowFilterNotRecordable`.
- **D-10 (r). Configuration.** `CONFIGURE_SQL` (engine/src/pool.rs) turns extension autoinstall and autoload off and GeoParquet conversion off; its doc names `core_functions`, `parquet` and `json` as compiled in, and the bundled DuckDB as libduckdb-sys 1.10505.0, v1.5.5.
- **D-11 (r). The trace.** `trace::mark` (engine/src/trace.rs) does nothing unless a trace was started with `trace::start`. `SPAN_STATEMENT_PREPARE` is `producer_started` to `sql_prepared`; its doc says the span holds `conn.prepare()` and the check for a cancel before it.
- **D-12 (r). Quoting, and a precedent.** `quote_ident` (engine/src/stream.rs) wraps a name in double quotes and doubles any double quote inside it. `Dataset`'s `pin` field (engine/src/dataset.rs) is a `Mutex` made empty in `open_inner`: the precedent for a fact learned after the open and kept with it.
- **D-13 (r). The fixture writer.** In `AttributeMode::FilterWitness` (engine/src/fixture.rs) each row's `f32` and `f64` values are taken by its id from `FILTER_WITNESS_F32` and `FILTER_WITNESS_F64`, and each list holds one NaN. In `AttributeMode::MultiType`, `area` comes from `area_for`, in [10, 10,000), and `f32` from `F32_VALUES`; neither holds NaN.
- **D-14 (the deciding probe).** The bundled DuckDB accepts the setting. With both names, 57 of 57 statements gave DuckDB's ordering, and 34 of them also the IEEE rule's (its section 7); with either name alone, some did not (its section 8). After a RESET the setting read empty. DuckDB's own `COPY` wrote no smallest or largest value for the float column.
- **D-15 (the statistics probe).** The arrow-rs writer, at its default statistics settings, leaves NaN out of a group's stored smallest and largest values.
- **D-16 (the wide decimal's form, its §8 item 3; a sight read, not code).** After that containment merges, a column declared decimal above precision 38 is not recorded as `Float64`, so it does not count as a float column here.

**D-17 (the cost run; its figures, not this form's).** Copied from the report's TABLE section and, for the rows the scan read, its MEASUREMENT 3 section; the setting's descriptions are paraphrase. Time to the first batch in µs, n=31 each; a 95th percentile of 31 trials is coarse, as the report says. A, B and C ran on S′, the reference spec in `AttributeMode::MultiType`, with the filter `area > 4980.356077036669`; D and E ran on S, the reference file, with no filter. Both files have 13 row groups.

| Cfg | Setting | p50 | p95 | Rows the scan read |
|---|---|---|---|---|
| A | none | 90437 | 109352 | 12,494 |
| B | both names, SET before the clock | 130342 | 157358 | 100,000 |
| C | both names, SET and RESET inside the clock | 128841 | 162596 | 100,000 |
| D | none | 90578 | 109835 | 25,108 |
| E | both names, SET before the clock | 122222 | 149646 | 100,000 |

**Hypotheses.**
- H1: `isnan` run under the setting finds every NaN in the column, whatever the file's statistics (T6).
- H2: a float column that holds no NaN gives DuckDB's ordering without the setting (T5, for T5's values only).
- H3: the bundled DuckDB refuses an unknown name in `disabled_optimizers` (T1's control).

**Readings that no test here settles.**
- Without the setting, DuckDB might decide `isnan` from statistics that leave NaN out (reading). That is why the check runs under the setting; only a probe without the setting would tell, and none is ordered.
- Whether `LIMIT 1` under the setting stops the check at the first NaN found (reading); R6's figures for the first stream show what the check costs, not why.
- The setting's scope, session or global, is moot because each connection is its own database (D-4; reading); T10 settles what can be observed.
- `isnan` is among the functions compiled in (reading); with autoload off (D-10), a missing function fails the check closed.

## §1. Claims

- **Rows, and only rows.** For a statement in scope (§2.10), the ids delivered equal DuckDB's ordering, in which NaN sorts above every number and equals NaN, on the files T2, T3, T4 and T6 write and K1 streams. The claim is no wider than those files.
- **A column with no NaN** keeps today's plan and today's rows (§2.3). Beyond T5's values the piece claims nothing for it.
- **No promise about other wrong statistics.** The piece makes no promise about a filter's rows on a file whose statistics are wrong in some other way than leaving NaN out.
- **No cost claim and no docs/08 claim** (§3). R6 measures and claims nothing.
- **The trace.** No new mark; the piece claims no split of the span the setting and the check fall in (§2.7).

## §2. The change

### §2.1 The setting (ADV-2026-12-19-10 item 1; ADV-2026-12-19-14 item 1)

When a stream's admitted filter names a 32-bit or 64-bit float column that holds NaN in the open file, the stream's own connection runs the statement under one setting, undone before the connection goes back to the pool. The setting's text and its undo, each verbatim from the cost run's report, its section "THE AREA AND THE STATEMENTS", the bullet of SET texts: `SET disabled_optimizers = 'filter_pushdown,statistics_propagation'` and `RESET disabled_optimizers`. Both names are used, by D-14. Both texts are private constants in engine/src/stream.rs.

### §2.2 Which filter (engine/src/stream.rs)

A new private function beside `build_sql` looks up each name `referenced_columns` gives in `Dataset::file_schema` and keeps the fields whose type is `DataType::Float32` or `DataType::Float64` (D-8). A name not found there counts as a float column; that fails closed, since the check on it fails at bind and the stream ends with the check's error (§2.6). A stream with no filter, or whose filter names no float column, takes today's path: no setting and no check.

### §2.3 The NaN fact (ADV-2026-12-19-16 item 3; ADV-2026-12-19-19 item 2, points 1 to 3)

- **Where it lives:** on the open file, in the dataset source. A new private field on `Dataset` (engine/src/dataset.rs), on the precedent of `pin` (D-12), holds a map from column name to holds-NaN, made empty in `open_inner`. It is shared behind an `Arc`, because the producer outlives the call and holds no reference to the `Dataset` (D-2). engine/src/stream.rs reaches it through one `pub(crate)` accessor in engine/src/dataset.rs. A file opened again starts empty.
- **How it is learned:** by an engine-written statement of this shape, its path bound as the stream's is: `SELECT 1 FROM read_parquet(?, hive_partitioning = 0) WHERE isnan(<column>) LIMIT 1`, where `<column>` is the name quoted by `quote_ident` (D-12). A row means the column holds NaN; no row means it holds none.
- **Where it is paid:** in the producer of a stream whose filter names a float column whose fact is not yet known, on that stream's own lease; after `produce`'s check for a cancel before prepare and before `conn.prepare`; through `CancelToken::execute_guarded`, so a cancel stops it as it stops the statement; and under the setting (§0, readings). Each named float column whose fact is not yet known is checked. Admission is not touched: `AdmittedPredicate::admit` and ADR-021 decision 6's three stages stay as they are.
- **When it is stored:** only when the check completes. A cancel during the check ends the stream `Cancelled`; a check that fails without a cancel ends the stream with its error (§2.6). In either case nothing is stored, the connection is discarded (§2.5), and the next stream checks again.
- **A column with no NaN:** when every named float column is known to hold none, the statement runs with today's plan (§2.4).

### §2.4 Where the setting is made and undone

Inside one stream's producer, in this order:
1. the `PRODUCER_STARTED` mark and the check for a cancel before prepare, as today;
2. the SET, if a named float column's fact is true or not yet known; an error goes through `classify` with the setting's phase word (§2.6);
3. the check of each named float column whose fact is not yet known (§2.3); an error goes through `classify` with the check's phase word;
4. the RESET, if the SET was made and every named float column is now known to hold no NaN;
5. `conn.prepare` and `stream_arrow`, as today.

Steps 2 to 4 are made in `produce`, through new parameters that carry the float columns and the shared map. The undo after a statement that ran under the setting is made in `stream_inner`'s producer closure, after `thread_cancel.detach()`, in the `Ok(())` arm, before `lease.release_healthy()`; with the token detached there, a late cancel cannot interrupt it.

**Open (not ruled; the architect's writing notes, point 1):** what the producer does when the RESET of step 4 fails is not settled: a failed RESET gives no message (§2.6), and nothing ruled says whether the statement then runs under the setting with its connection discarded after it, or something else happens.

### §2.5 What happens to the connection

- **The undo after the statement fails:** no message; the lease is dropped, which discards the connection and frees its slot (D-3). The stream's terminal stays `ok`, because its rows were complete. A failed `verify` inside `release_healthy` is the precedent: it too discards without a message.
- **The statement is cancelled:** `produce` returns `Err(Cancelled)`, and the `Err` arm drops the lease. No RESET is attempted, and the setting never goes back to the pool.
- **The producer ends early:** a consumer that is gone ends it `Cancelled` (D-7), and the connection is discarded as above. A row limit that ends the stream is a normal `Ok`: the RESET, then `release_healthy`. Any other error discards.
- **A cancel or an error during the check:** nothing is stored, the connection is discarded, and the next stream checks again (§2.3).

### §2.6 The phase words (ADV-2026-12-19-19 item 2, point 5)

The strings are the advisor's. Each is given once in this form, below, byte for byte from the ruling's point 5, the text inside its quotation marks: the first for the SET, the second for the check, the third for a failed RESET.

```
float filter setting
float filter NaN check
float filter reset
```

The first two go before DuckDB's text through `classify` (D-6), as `prepare` and `execute` do today, so an error from the SET or the check reads as its word, a colon, a space and DuckDB's text. A failed RESET gives no message; where the code needs a word for it, the word is the third string. A change to any of the three goes to the advisor.

### §2.7 The trace (ADV-2026-12-19-19 item 2, point 7)

No new mark. For a stream in scope, the setting and the check fall between the producer's start and the statement's prepare, that is between the `PRODUCER_STARTED` and `SQL_PREPARED` marks, inside `SPAN_STATEMENT_PREPARE` (D-11); so does the RESET of §2.4 step 4. The check's guarded closure stamps no mark. `produce`'s comment on that span says so, and the results page says so beside R6's figures (§6).

**Open (not ruled; the architect's writing notes, point 2):** `SPAN_STATEMENT_PREPARE`'s doc in engine/src/trace.rs says the span holds `conn.prepare()` and the check for a cancel before it; that file is not in §7, and nothing ruled says whether its doc takes a clause or stays as it reads.

### §2.8 What stays the same

The filter's text; the composed WHERE string (`build_sql`, ADR-021 decision 4); the wire; the dialect value; the project format; the session history, where `referenced_columns` is still recorded as `dependencies.fields` by kernel/src/session_history.rs; ADR-021 decision 6's three admission stages; `CONFIGURE_SQL`; engine/src/pool.rs and engine/src/predicate.rs.

### §2.9 No new public item (ADV-2026-12-19-19 item 2, point 10)

The function, the constants and the field are private, and the accessor is `pub(crate)`. The tests reach them from inside the crate. If a gate wants an instrument read made public, under the instrument exemption or otherwise, it goes to the advisor.

### §2.10 The scope

**In:**
1. A stream statement composed by `Dataset::build_sql` through `Dataset::stream_inner` whose admitted filter names a float column that holds NaN in the open file. Its product callers are `Dataset::stream_with_cancel` and `Dataset::stream_projected_with_cancel`, reached from `open_engine_stream` (kernel/src/lib.rs). The four `#[doc(hidden)]` experimental streams share `stream_inner` and fall in by construction; they have no product caller.
2. The NaN check itself.

**Out**, each by symbol, in engine/src/dataset.rs unless named otherwise:
1. every stream with no filter: the map's area queries, and `ViewportQuery::all`;
2. a stream whose filter names no float column;
3. a stream whose filter names only float columns known to hold no NaN (ADV-2026-12-19-16 item 3), apart from the check its first stream makes;
4. `Dataset::stream_for_publish` (export and publish), reached from `run_inner` (kernel/src/publish/mod.rs): it shares `stream_inner`, but `preflight_pinless_parts` refuses any filter (D-9);
5. `read_kv_metadata`, on `open_inner`'s maintenance lease;
6. `probe_schema`;
7. `read_file_names`;
8. `run_identity_scan` (from `admit_identity`);
9. `sanity_check`'s `covering_statistics` and `covering_sample`;
10. `Dataset::duckdb_version`;
11. `Dataset::build_index_observed` (`SpatialIndex::build_observed`);
12. `Dataset::build_row_group_index_observed`;
13. `AdmittedPredicate::admit`'s statements on the admission lease (engine/src/predicate.rs): `structural_admit` and the bind on the surrogate;
14. the variant rewriter in engine/src/layout.rs, on its own unpooled connection;
15. the pool's `verify` (engine/src/pool.rs).

**Item 90.** Its case stays out (ADV-2026-12-19-14 item 3). One fact is declared: a statement in scope runs whole under the setting, so its area comparisons are decided row by row too, and for those statements only, a row whose stored box holds NaN can change. This form says nothing of the reach (ADV-2026-12-19-16 item 6).

## §3. Changes declared, the cost, the accepted risk, ADR-021

**Changes declared:**
1. A saved filter on such a column can return other rows after the piece than before, from the same text (ADV-2026-12-19-10 item 6). It replays to DuckDB's ordering, where NaN sorts above every number and equals NaN. From the deciding probe: on S2, `f > 0` gives [2,3,4,5] where it gave [3,4,5]; on S1, `NOT (f > 0)` gives [1,3] where it gave [1,2,3].
2. A filter on a column that holds NaN reads the whole file for each area (ADV-2026-12-19-16 items 2 and 3); item 105 is rewritten at the merge to hold it (§11).
3. The engine is tied to two optimizer names of the bundled DuckDB, `filter_pushdown` and `statistics_propagation`, and to `isnan`; an upgrade reads them again (ADV-2026-12-19-10 item 7). T1 is the tripwire.
4. For statements in scope only, the area comparisons are decided row by row too (§2.10, Item 90).

**The cost, in words** (the figures are in §0, D-17, only). On S′, the second reference file, with an area query and a float filter, the cost run showed:
- with both names, the first batch came markedly later than without them;
- with the SET and the RESET inside the clock, the first batch was no later than with them outside;
- with both names, the scan carried no filter, the area comparisons included, and read every row of the file, where the same statement without the setting read only the area's rows; so under the setting a statement's cost grows with the file, not with the view (ADV-2026-12-19-16 item 2);
- the run timed the first batch only.

**After the narrowing:**
- a filter on a column with no NaN keeps today's plan, and pays the check once per open file and column, inside the time to the first batch of the first stream that names the column; with no NaN the check reads the whole column; nothing measures it yet, and R6 does;
- a filter on a column that holds NaN reads the whole file for each area, so for each map tile.

**docs/08.** No budget binds. ADR-021's Consequences and its "What this ADR does not decide" make no docs/08 claim for a filtered query. The cancellation budget in docs/08 covers any operation; ADR-021's Consequences record a filtered stream's cancellation as a property, asserted as reached, never as a duration. The piece keeps that path and runs the check under the same guard.

**The accepted risk** (ADV-2026-12-19-19 item 2, point 8). Accepted before R6 and declared here:
- repeated cancels of first streams before the check completes, as pans make them, each pay a partial read of the column, and nothing is stored;
- up to `MAX_STREAM_CONNECTIONS` (D-4) first streams at once can each pay the check for the same column.

R6's figures for the first stream go to the advisor before the build gates; the advisor rules then whether a run or a change is owed.

**ADR-021 decision 3** (ADV-2026-12-19-10 item 5). Read as the advisor reads it: this is not a second dialect. Decision 3 guards against silently changing what `duckdb-expr/0` means; the piece does not change what the expression means but makes DuckDB's own evaluation of it hold, where DuckDB's shortcuts from statistics contradicted it. The text and decision 4's WHERE string are untouched. What was untrue before the piece was the Consequences' replay sentence, not decision 3.

**What the advisor's Note to ADR-021 needs from this form:**
- the scope: a stream statement whose filter names a `Float32` or `Float64` column that holds NaN in the open file;
- the two names, and the bundled DuckDB (D-10);
- that the rows follow DuckDB's ordering, not the IEEE rule (D-14);
- that columns with no NaN are untouched;
- that decisions 4 and 6 are unchanged;
- the whole-file read for each area;
- that the arrow-rs writer's statistics leave NaN out, and DuckDB's own `COPY` wrote no smallest or largest value for the float column (D-14, D-15);
- the evidence: the deciding probe and the cost run.

## §4. Tests, red first on main

### Engine file tests: `engine/tests/nan_filter_rows.rs` (new)

It writes its own files with the arrow-rs writer, as the deciding probe did, streams each through `Dataset::stream_with_cancel` with `ViewportQuery::all`, a viewport holding every row, a viewport holding part of the rows, and a row limit, and compares the ids with DuckDB's ordering.

- **T2** `s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter`. Main: red on the 14 S cases the deciding probe's "none" aggregate names; green on the rest.
- **T3** `a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering`: NaN in groups whose values lie below and above the compared number, a group that is all NaN, and an area holding part of the rows. Main: red on `f > 0` and `f >= 0`, predicted.
- **T4** `a_float32_column_is_contained_as_a_float64_one` (the S3 shape). Main: red on `f > 0` and `f >= 0`.
- **T5** `a_nan_free_float_column_keeps_its_rows`: inf, -inf, -0.0 and 0.0 in separate groups. Main: green.
- **T7** `a_duckdb_copy_written_file_gives_the_same_rows` (the probe's file C). Main: green, a regression.
- **T8** `a_filter_naming_no_float_column_is_unchanged`. Main: green.

### Engine unit tests: engine/src/stream.rs's test module (private items reach them; no new `pub`)

- **T1** `the_row_by_row_setting_names_are_accepted_by_the_bundled_duckdb`: the product constant's SET succeeds; `current_setting('disabled_optimizers')` names both; after the RESET it reads empty; a misspelled name is refused. Main: does not compile.
- **T6** `the_nan_check_finds_nan_left_out_of_statistics_and_in_a_group_with_none`: the S1 and S5 shapes give true; an S5-shaped file with no NaN, the control, gives false. Main: does not compile.
- **T9** `a_cancelled_stream_under_the_setting_never_returns_its_connection`: a cancel after the first batch on a NaN file of several groups; the terminal is `Cancelled`; the next lease's physical id differs from the cancelled stream's `ConnectionFacts.physical_id`; `current_setting` is empty there. Main: green (a guard; it discriminates under M5).
- **T10** `the_next_lease_on_the_same_connection_does_not_carry_the_setting`: an S2 `f > 0` stream to completion; an `Admission` lease from `ds.connections()` has the same physical id; `current_setting('disabled_optimizers')` is empty. Main: green (a guard; M4).
- **T11** `the_setting_is_decided_only_by_a_float_column_that_holds_nan`: no filter, an integer filter, and a float column whose fact is false, true and not yet known. Main: does not compile.
- **T12** `a_cancel_before_the_nan_check_completes_stores_nothing`: on a large file with no NaN, a cancel before the first batch; the fact is absent or false, never true; the connection is discarded. Main: does not compile.

### Kernel test: `kernel/tests/nan_filter_rows_skp.rs` (new), the seam from the real shape

- **K1** `a_float_filter_on_a_column_holding_nan_returns_duckdbs_ordering_through_viewport_query`: `SkpHost`'s `viewport_query` with the filter `f64 > 0` over a `FixtureSpec` in `AttributeMode::FilterWitness` with `row_group_rows` 2, so that ids 4 and 5 share a group whose stored largest value is -inf. Main: red, the NaN ids in such groups missing. Before writing it the worker reads the `FilterWitness` writer and kernel/tests/skp_filter_cancellation.rs; if the shape cannot be made without a change to engine/src/fixture.rs, the worker stops and it goes to the advisor.

### Mutations (R4)

Each is observed by applying it, running its named tests, recording the failure by name, and reverting it.

| Mutation | Turns red |
|---|---|
| M1: the SET removed, so the setting is never made | T2, T3, K1 |
| M2: `statistics_propagation` alone | T2 (S2, `f > 0`) |
| M3: `filter_pushdown` alone | T2 (S1, `f > 0`) |
| M4: the RESET after the statement removed | T10 |
| M5: `release_healthy` on the `Err` arm | T9 |
| M6: the NaN fact always false | T2, T6, K1 |
| M7: the NaN fact always true (the narrowing removed) | T6's control, T11 |
| M8: `Float64` only | T4 |
| M9: the SET after `stream_arrow` | T2 |

**Declared without a mutation or a test:**
- a failed RESET that releases instead of discarding: no seam reaches a failing RESET, and a test-only seam would have no product caller;
- the check run without the setting: H1 cannot be tested here if DuckDB does not use statistics for `isnan` (§0, readings);
- a SET or a check that fails without a cancel, and so the first two phase words in an error: no test file makes either fail, and a test-only path would have no product caller.

## §5. Predictions, invalidators, falsification, declared gaps

**Predictions.** T2, T3, T4 and K1 are red on main as §4 says, and green after; T5, T7, T8, T9 and T10 are green on both; T1, T6, T11 and T12 do not compile on main. Each mutation turns its named tests red.

**Declared unchanged:** every existing test's outcome; every message text, apart from the two phase words §2.6 adds; the composed WHERE string; the wire, project files and session history; admission; the rows of every stream outside §2.10's In list.

**Invalidators** (each stops the build and goes to the advisor):
1. T1's control passes an unknown name: H3 is false, so T1 alone cannot catch a renamed optimizer;
2. T5 is red after the change: H2 is false, so the narrowing falls;
3. an existing test changes its outcome;
4. the build needs a file outside §7, a dependency, a lockfile change or a new `pub` item;
5. K1's shape needs a change to engine/src/fixture.rs (§4);
6. R6's file in `AttributeMode::FilterWitness` cannot give a column holding NaN at the reference size (§6).

**Falsification:** after the build, any of these:
- a statement in scope delivers ids other than DuckDB's ordering on a test file;
- a stream whose named float columns are known to hold no NaN runs its statement under the setting;
- a connection that ran a statement under the setting goes back to the pool without its RESET;
- a NaN fact is stored true for a column with no NaN, or stored after a cancel or an error during its check.

**Declared gaps:**
- files from other writers (pyarrow, GDAL, parquet-mr): they need a tool that is not installed, which is the human's;
- NaN made by `/` over columns that are not floats, and statistics through arithmetic: a probe of their own, out of scope;
- the narrowing's premise beyond T5's values: that a float column with no NaN has statistics that agree with DuckDB's ordering;
- what a column holding NaN costs the map: each tile reads the whole file, R6 times one area query only, and only an app run would show the map;
- the check run without the setting (§4);
- the app is not run.

## §6. Runs

Each run's brief carries a time limit, a bound on its log, and ADV-2026-12-18-50 item 2's settings.

| Run | What |
|---|---|
| R1 | a debug build of the engine and kernel tests; minutes |
| R2 | red first on main: the new files, once; minutes |
| R3 | green: the whole engine test run, then the kernel's; tens of minutes |
| R4 | M1 to M9, one rebuild and one narrow test run each; roughly an hour in all |
| R5 | regressions: engine/tests/connection_reuse.rs, engine/tests/filter_composition.rs, engine/tests/cancel_execute_window.rs, engine/tests/filter_type_admission.rs and kernel/tests/skp_filter_cancellation.rs; minutes |
| R6 | the measured run below |

**R6** (ADV-2026-12-19-16 item 4; ADV-2026-12-19-19 item 2, points 4, 7 and 8, and item 3):
- The tester, with the machine alone, on a release build, on the engine's own stream (`Dataset::stream_with_cancel`), with the harness `engine/tests/nan_filter_cost.rs` (new, ignored).
- **The column with no NaN:** on S′, the second reference file: the reference file's spec (`spec_s` of kernel/tests/first_batch_factorial.rs, as the cost run copied it) in `AttributeMode::MultiType`, written by `write_geoparquet_cancellable` (engine/src/fixture.rs) as the cost run wrote it.
- **The column holding NaN:** on a file written by the same writer in `AttributeMode::FilterWitness` on that same geometry spec. engine/src/fixture.rs is not changed. If that mode cannot give such a column at that size, the tester stops and it goes to the advisor. The report says how many rows of the column hold NaN and in how many row groups.
- **Open (not ruled; the architect's writing notes, point 3):** the filter's text on each file, and which float column of each file it names, are not settled: S′ has two float columns with no NaN, and the filter-witness file two that each hold NaN (D-13).
- **What it times:** for the far-quarter area query with a float filter on each file, the time to the first batch and to the end of the whole drain, each as a median and a 95th percentile; the first stream after each open, which pays the check, apart from the later streams; one warm-up and 31 trials.
- **The first stream apart from the check:** for the column with no NaN, the report gives the first stream's time apart from the check where the trace allows it, from that stream's `PRODUCER_STARTED` and `SQL_PREPARED` marks, which bracket the setting, the check and the RESET together with the prepare (§2.7); where the trace does not allow it, the report says that it cannot.
- **Where the figures go:** to kernel/RESULTS.md, with §2.7's declaration beside them. The figures for the first stream go to the advisor before the build gates (§3, the accepted risk).
- **Its cost:** a release build about as long as the cost run's, and a series of minutes. No docs/08 budget is claimed.

## §7. Ceilings

Insertions plus deletions per file, comments and tests counted, by `git diff --numstat origin/main...HEAD`.

| File | Ceiling |
|---|---|
| `engine/src/stream.rs` | 300 |
| `engine/src/dataset.rs` | 40 |
| `engine/tests/nan_filter_rows.rs` (new) | 750 |
| `engine/tests/nan_filter_cost.rs` (new) | 300 |
| `kernel/tests/nan_filter_rows_skp.rs` (new) | 260 |
| `kernel/RESULTS.md` | 60 |
| `KNOWN-LIMITATIONS.md` (the advisor's words) | 12 |
| `docs/adr/ADR-021-row-filter-on-viewport-query.md` (the advisor's Note, appended) | 8 |
| **Total** | **1,730 over 8 files** |

An overrun is class 8, and this section is never edited to match.

**Budget:** the ceilings; the worker, eight hours; the tester's R6, one machine turn.

## §8. Block on sight

1. Any change on `release/v0.2`, or in `Cargo.toml` or `Cargo.lock`.
2. Any change in protocol/, renderer/, frontends/, engine/src/predicate.rs, engine/src/pool.rs, engine/src/fixture.rs or kernel/src.
3. A changed WHERE string or filter text.
4. The setting made for a statement outside §2.10's In list.
5. The check made at admission, or anywhere but a stream's producer (§2.3).
6. A new `pub` item.
7. A new SKP code or field.
8. A new trace mark (§2.7).
9. A phase word other than §2.6's three, or any of them changed by one byte.
10. Words in `KNOWN-LIMITATIONS.md` or ADR-021 other than the advisor's.
11. A cost or docs/08 claim.
12. A changed assertion in an existing test.

## §9. Gates and posture

- **Form gates:** the architect and the reviewer, after the commit and the span check.
- **Build gates:** the reviewer and the architect, after R6, the advisor's ruling on R6's figures for the first stream, and the advisor's words in `KNOWN-LIMITATIONS.md` and ADR-021.
- **Runs:** R1 to R5 are the worker's; R6 is the tester's.

**Posture** (ADV-2026-11-29-06 item 2). This is the drafter's reading; each gate states it in so many words.
- (a) **docs/09, its section "Predicate admission (control-plane filter parsing)", apart from the check's statement: changes nothing.** The SET and the RESET are engine-written constant texts that no caller text reaches; the admission parser, the allowlist and the three admission stages are untouched; `CONFIGURE_SQL`'s settings are untouched.
- (b) **The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.** No ticket, frame or field.
- (c) **The page's calls, its commands and capabilities/: change nothing.** `viewport_query` keeps its shape and dialect; only rows differ.
- (d) **Reaches integration binaries:** the shell app (frontends/shell/src-tauri) and `slice-host` (kernel/src/main.rs) take the path; `publish-bundle` (kernel/src/bin/publish-bundle.rs) and the kernel examples link it without taking it; every cargo integration-test binary.

**The check's statement** (ADV-2026-12-19-19 item 5). It uses a function, `isnan`, on a column name the engine quotes itself (`quote_ident`). Each gate states in so many words whether that changes anything in what docs/09 says of predicate admission. If one says it does, or cannot say, the piece goes to the human. The drafter's reading of that question is not in this form.

**ADR-021 decision 3** (ADV-2026-12-19-10 item 5). Each gate says whether it reads decision 3 as §3 does; if one does not, it goes to the advisor.

**Drafter's checks:**
- ADR-006: a stream stays a pure read; its class is unchanged.
- docs/02 and docs/10: engine only in product code; no control-plane or data-plane change.
- The caller rule: the new private function, constants and field have a product caller, `produce` and `stream_inner`, reached from `open_engine_stream` (kernel/src/lib.rs).
- No docs/08 claim (§3).
- Verbatim quotations: the setting's two texts (§2.1), the three strings (§2.6) and the cost run's figures (§0, D-17).

## §10. The three rules (the human's design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4)

None of the three rules is touched: the piece changes no shell code, and nothing the window shows apart from the rows a filter returns and, where an error is shown, §2.6's words in it. The human's words are item 5 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`; this form does not quote them.

## §11. Merge order and KNOWN-LIMITATIONS

- **Behind the wide decimal** (ADV-2026-12-19-19 item 2, point 1; ADV-2026-12-19-16 item 5). The NaN fact lives on the open file, in the dataset source, engine/src/dataset.rs, which the wide decimal's containment also changes (`governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md`); the two also share `KNOWN-LIMITATIONS.md`. This form is committed and gated now; its build starts when that containment has merged, on a branch cut from main after it.
- **Merge order:** on main, after the form's commit, the span check, both form gates, that merge, the build, R1 to R6, the advisor's ruling on R6's figures for the first stream, the advisor's words, and both build gates.
- **KNOWN-LIMITATIONS** (ADV-2026-12-19-19 item 2, points 6 and 9): item 105 is rewritten at this piece's merge, in the advisor's words, and holds the whole-file read, as one item with no new number. Item 90 takes one clause at this piece's merge, in the advisor's words, given with item 105's rewrite before the build gates. The worker writes no word of either.
- **ADR-021:** the advisor's Note, appended, in the advisor's words, after R6 and before the build gates.

## The span check (after the form's commit, before the form gates)

The custodian's script lists:
- every open pull request whose changed files include a §7 file or this form's path;
- every remote branch whose `origin/main...origin/<branch>` diff names one.

Each hit goes to the advisor before the form gates. The wide decimal's branch is expected among them, at least on engine/src/dataset.rs.

## Amendments

### Amendment 1

Made before any gate has read this form and before any code exists, to settle the three points the form marks open (§2.4, §2.7 and §6) and to take in the span check's result. A declaration before any code; no class of the template's list is claimed. The rulings are the advisor's (ADV-2026-12-19-22); none is the human's. No build, run or mutation outcome has been seen.

1. §2.4's open point. When the RESET of step 4 fails, the statement runs under the setting. From there the stream is one that ran under the setting: the undo after the statement and §2.5 apply as they read. The fact the check found stays stored. Nothing is said to the operator. §4's list "Declared without a mutation or a test" gains: a RESET of step 4 that fails, because no seam reaches a failing RESET.

2. §2.7's open point. `engine/src/trace.rs` joins §7 with a ceiling of 12, doc-comment lines only. `SPAN_STATEMENT_PREPARE`'s doc takes a clause: for a stream whose filter names a Float32 or Float64 column, the span also holds the setting, the check of §2.3 and the RESET of §2.4 step 4. Any other doc comment of that file that the piece makes untrue takes a clause too. The words are the worker's, and the build gates read each for truth. §7's total reads 1,742 over 9 files. §8 gains one sight: a change in engine/src/trace.rs that is not a doc-comment line.

3. §6's open point, R6's filters. On S′ the filter's text is the cost run's, `area > 4980.356077036669`, on the Float64 column `area`. On the filter-witness file it is `"f64" > 1`, on the Float64 column `f64`. If admission refuses either text, the tester stops and it goes to the advisor. The report gives, for each, the rows delivered. The two `f32` columns are not timed; §5's declared gaps gain that.

4. The span check (state/consults/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-span-check-after-the-form.md). Its hits change nothing in this form or in its order. The one merge of `release/v0.2` into main after the tag is a piece of its own and is checked then. The check is run again for engine/src/trace.rs alone before the form gates; a hit other than `release/v0.2` and the branches already in it goes to the advisor.

### Amendment 2

Made after the two form gates, attempt 1, each FAIL (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect.md and state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, and item 15, are the advisor's (ADV-2026-12-19-24); none is the human's.

1. §4, T12, reads: `a_cancel_before_the_nan_check_completes_stores_nothing`, in two parts. Part (i), at the stream: on a file of several row groups whose float column holds NaN only in its last row group, a cancel before the first batch; the terminal is `Cancelled`; the fact is absent or true, never false; the connection is discarded. Part (ii), on the check itself: on a file whose filter column holds NaN, the private function that runs the check of §2.3 and stores its result is called on the test's own thread under a token that a scan hook of `crate::cancel::test_support` cancels between the check's prepare and its query, through a `#[cfg(test)]` call of `run_scan_hook` at that point, on the precedent of `run_identity_scan` and `SpatialIndex::build_observed`; the call ends `Cancelled`, and no fact is stored for that column, neither true nor false. Main: does not compile. §4's mutations gain M10: a check that does not end `Guarded::Ok` is stored as holding no NaN; it turns T12 red, by part (ii).

2. §4, T10, gains: after the stream, the dataset's fact for `f` reads true. §4's mutations gain M11: a completed check's fact is never stored; it turns T10 red.

3. The undo's trigger, the lock and the drain. The undo after the statement (§2.4) is made whenever the SET of step 2 was made and no RESET of step 4 succeeded; `produce` gives the producer closure that fact. The lock of the fact's map (§2.3) is held only to read or insert a fact, never across a statement. The check's result is drained in full before the next statement on the connection, as `read_kv_metadata` and `probe_schema` drain theirs.

4. §4's list "Declared without a mutation or a test" gains: the RESET of §2.4 step 4 itself. Its removal changes no row and leaves no setting on a later lease, since item 3's undo then runs; only that first statement's plan would show it, and no test here reads a plan.

5. Read with Amendment 1 item 1: a stream whose step-4 RESET fails runs its statement under the setting although its named float columns are known to hold no NaN. §1's "keeps today's plan", §2.3's last bullet, §5's second falsification bullet and §8's sight 4 hold except in that case, which no test reaches. It is the one case outside §2.10's In list that runs under the setting, and §2.10's item 90 fact holds for it too.

6. R2 for the unit tests. T9 and T10 are observed green on main with T1, T6, T11 and T12 left out of the test module for that run; those four are recorded as not compiling on main.

7. §3, the cost in words, second bullet, reads: with the SET and the RESET inside the clock, the median first batch was no later than with them outside and the 95th percentile was later; the run shows no cost of the two statements beyond the spread of its trials.

8. §3, the cost in words, third bullet, reads: with both names, the scan carried no filter, the area comparisons included, and every row of the file came out of it, where without the setting only the rows that passed the filter and the area came out of the scan; the plans do not show which row groups were read; so under the setting a statement's cost grows with the file, not with the view (ADV-2026-12-19-16 item 2, as ADV-2026-12-19-24 item 3 reads it). §0, D-17's last column is the rows out of the scan, the plan's count for its scan operator after any filter pushed into it, not the rows read. No claim of this form rests on how many rows the statement without the setting read.

9. §9 posture (d) reads: the shell app (frontends/shell/src-tauri) takes the path, through `viewport_query` with a filter; `slice-host` (kernel/src/main.rs) runs `stream_inner` but never makes the setting or the check, since its `StreamParams` carry no row filter; `publish-bundle` (kernel/src/bin/publish-bundle.rs), the kernel examples time-open and verify-bundle, and the engine example make-fixture link the code without taking it; every cargo integration-test binary of the engine, the kernel and frontends/shell/src-tauri.

10. The trace docs, by name. Amendment 1 item 2's other doc comments include the docs of `PRODUCER_STARTED` and `SQL_PREPARED` in engine/src/trace.rs, each of which presents `SPAN_STATEMENT_PREPARE` as the cost of `conn.prepare()`. §2.7's comment of `produce` is both comments there that name that span: the one above the `PRODUCER_STARTED` mark and the one below the `SQL_PREPARED` mark.

11. §2.10's Out list: `ViewportQuery::all` (item 1) and `Dataset::stream_for_publish` (item 4) are in engine/src/stream.rs.

12. §5's gap "the app is not run" has its reason: the piece changes no shell code (§10), and K1 crosses the kernel seam from `SkpHost`'s `viewport_query`.

13. §5's invalidator 3 is read against main's CI run at the build branch's merge base: every existing test that passes there passes in R3 and R5.

14. T2's row-limit case asserts that the delivered ids are a subset of DuckDB's ordering's ids and number the lesser of the limit and that set's size. T9's file gives more batches than `MAX_QUEUED_BATCHES` plus one, so the cancel lands before the producer ends.

15. (ruled before any code, on the reviewer's comparison of three ceilings with the probe's and the cost run's own files and on item 1's added part; not class 8, no overrun exists) §7's ceilings read: `engine/src/stream.rs` 360; `engine/tests/nan_filter_rows.rs` 1,000; `engine/tests/nan_filter_cost.rs` 450; the other six files as §7 and Amendment 1 item 2 have them. Total 2,202 over 9 files. An overrun of any of them is class 8, as §7 says.

### Amendment 3

Made after the two form gates, attempt 2, each FAIL (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-2.md and state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, and item 8, are the advisor's (ADV-2026-12-19-26); none is the human's.

1. T10 on main. Amendment 2 item 2's assertion reads the dataset's fact through the accessor of §2.3, which main does not have, so T10 with that assertion does not compile on main. For R2 that one assertion is left out, with T1, T6, T11 and T12 (Amendment 2 item 6), and is recorded as not compiling on main; T10 without it is observed green on main. §4's "Main: green" for T10, §5's prediction for T10 and Amendment 2 item 6 are read of T10 without that assertion. M11 turns T10 red by that assertion, in R4.

2. The batch counts. `flush` checks the token before its send and not after, and `produce` returns `Ok` after its last flush, so a producer blocked sending its last batch ends its stream `Ok` after a cancel. T9's file therefore gives more batches under its filter than `MAX_QUEUED_BATCHES` plus two, the one batch its consumer takes before the cancel counted; Amendment 2 item 14's "plus one" reads "plus two". T12 part (i)'s file gives more batches under its filter than `MAX_QUEUED_BATCHES` plus one, so its terminal is `Cancelled` and its connection discarded in every order of the cancel and the producer.

3. §9 posture (d), as Amendment 2 item 9 reads it, also names the unit-test binaries of the engine, the kernel and frontends/shell/src-tauri, which link the code; the engine's runs T1, T6 and T9 to T12 and takes the path.

4. Amendment 2 item 10's last sentence reads: §2.7's comment of `produce` is both comments there that name that span: the one above the `PRODUCER_STARTED` mark and the one between `conn.prepare` and the `SQL_PREPARED` mark.

5. Amendment 2 item 4's second sentence reads: Its removal changes no row of a file whose stored boxes hold no NaN, and on any other file only the rows §2.10's item 90 fact names, and leaves no setting on a later lease, since item 3's undo then runs; only that first statement's plan would show it, and no test here reads a plan.

6. The sentences Amendment 2 item 5 says hold except in the case of a failed step-4 RESET also include: §3's "keeps today's plan", after the narrowing; §3's "that columns with no NaN are untouched", among what the advisor's Note needs; and §5's "the rows of every stream outside §2.10's In list", among the declared unchanged, where in that case only the rows §2.10's item 90 fact names can change.

7. §6's R4 runs M1 to M11, one rebuild and one narrow test run each.

8. (ruled before any code, on both gates' reading that 360 is tight and the reviewer's that the unit tests need a GeoParquet writer of their own in the test module; not class 8, no overrun exists) §7's ceiling for `engine/src/stream.rs` reads 480; the other eight files as Amendment 2 item 15 has them. Total 2,322 over 9 files. An overrun of any of them is class 8, as §7 says.

### Amendment 4

Made after the two form gates, attempt 3, each PASS WITH NOTES (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-3.md and state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-3.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. Items 1 and 2 are the gates' findings and words, the architect's and the reviewer's in that order, and change words only; item 3 is the advisor's (ADV-2026-12-19-29); none is the human's.

1. The sentences Amendment 2 item 5 and Amendment 3 item 6 say hold except in the case of a failed step-4 RESET also include §3's change 4, "For statements in scope only"; in that case a statement outside §2.10's In list also has its area comparisons decided row by row, and §2.10's item 90 fact holds for it (Amendment 2 item 5).

2. T9's bound (Amendment 3 item 2) holds for the rows its filter returns on main as well as after the change, since R2 observes T9 green on main and main's statistics can leave rows that hold NaN out of what its filter returns.

3. (ruled before any code, on both gates' estimates by reading, the architect's of roughly 430 to 610 lines and the reviewer's of about 600 to 700; not class 8, no overrun exists) §7's ceiling for `engine/src/stream.rs` reads 720; the other eight files as Amendment 2 item 15 has them. Total 2,562 over 9 files. An overrun of any of them is class 8, as §7 says.

### Amendment 5

Post-result amendment, with a deviation recorded after results (the template's classes 1 and 2): made AFTER an outcome was seen. The outcome is the build worker's trial runs of the red-first tests on main at 136d199c90c625a4572134a7d1ca33c7f0ff0c8b, on the uncommitted tree and before any commit of the build (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-build-worker-report.md). No product line had been written. It invalidates K1 as a red-first witness and K1's place in M1's and M6's rows, and nothing else of the form.

1. (class 2) §4's and §5's prediction that K1 is red on main did not hold. In that run K1, in §4's shape, passed: of ids 0 to 13 it returned those whose `id % 7` is 0, 1, 2, 3, 5 or 6, the NaN ids 5 and 12 among them. The prediction stays in §4 and §5 as registered and is recorded here as failed. The reason, as far as it is known: §4's premise, that under `f64 > 0` the NaN row is left out of a group whose stored largest value is -inf, did not hold in that run. The worker's reading, that this DuckDB does not skip a group whose stored bound is infinite, is an inference; no run of this piece tests it and nothing here rests on it. K1 stays as §4 writes it, as a guard: green on main by that run, and predicted green after the change.

2. (class 1) A test K2 is added to kernel/tests/nan_filter_rows_skp.rs: `a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query`, K1's file and K1's call with the filter `f64 > 1e20`. The ids expected are those of ids 0 to 13 whose `id % 7` is 2, 3 or 5: 2, 3, 5, 9, 10 and 12. Its outcome on main was seen before this amendment and is not a prediction: in the same report a throwaway copy of K1 with that filter and those expected ids failed, the stream returning 2, 3, 5, 9 and 10 and leaving out id 12, whose group of two rows holds NaN and 1e20. Predicted: green after the change. R2 records K2's outcome on main by name with the ids returned; an outcome on main other than id 12 alone missing stops the build and goes to the advisor.

3. (class 1) K2 joins M1's row and M6's row of §4's table. Predicted before either is run: each turns K2 red and leaves K1 green. K1 as those two rows name it is item 1's deviation carried over; R4 records what K1 does under each by name.

4. (class 2) In the same run T3 and T4 were red on `f > 1e200` as well as on the two filters §4 names for them on main. Recorded; it invalidates nothing.

5. (class 1) §4's words for T7, "the probe's file C", are read as the worker built it: the values of the column and the row groups of the probe's file C, written by DuckDB's COPY, with the `geo` footer metadata and the box column the engine needs to open a file, which the probe's file C did not carry. T7 was green on main in that run, as predicted.

6. No ceiling of §7 changes, and no file joins it.

### Amendment 6

Post-result amendment, with a deviation recorded after results (the template's classes 1 and 2): made AFTER an outcome was seen. The outcome is the tester's first timed series for R6, on the piece's branch at f83186d853a175509ce5e356f1cfe99f9e66c819, whose entry stands in kernel/RESULTS.md at that commit and whose first-stream figures the custodian gave the advisor. Ruled by ADV-2026-12-19-37.

1. (class 2) §6 has R6 run "with the machine alone". The first series did not have the machine alone. By the custodian's own account a records gate of the custodian's ran on 2026-12-19 from about 17:25Z to 17:48Z, and the tester's timed hold ran from 17:39:57Z to 17:41:55Z, inside that time; the traced series ran in the same test. So the first series is not R6, and the words "machine alone" in its entry are untrue of it. Its figures stay on the record as taken. Nothing rests on them: not the advisor's ruling under §3, not the advisor's words, and no gate.

2. (class 1) R6 is a second series: the harness of commit fafaca5d7047f30e4e41fb2ad69daab12edcb3fb, unchanged; the release build of fee324647226dbed50842f8eda3c240c824073bb and the same two files; one warm-up and 31 trials and the traced series, as §6 and Amendment 1 item 3 have them; with the machine alone, and no records gate running from the start of the tester's hold to its end. Declared before the second series is run: it is R6 whatever it shows, and the two series are not compared to choose between them. A further series is taken only if the machine was again not alone, and that goes to the advisor first.

3. (class 1) In kernel/RESULTS.md the first entry is not edited. A correction is appended under it, headed as that page heads a correction before merge. It says that the first series ran while a records gate ran and is not R6, and it gives the second series' figures in the shape of the first entry's two tables. The first entry's quotation of §2.7 serves both.

4. (ruled before the second series is run; not class 8, no overrun exists) §7's ceiling for kernel/RESULTS.md reads 110; the other eight files as Amendment 4 item 3 has them. Total 2,612 over 9 files. An overrun of any of them is class 8, as §7 says.
