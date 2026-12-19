**A draft, not a form and not gate evidence:** the architect's draft of the NaN containment's full form for main, under the S1 node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`, which ADV-2026-12-19-10 item 4 orders after the deciding probe and the cost run, with the tests of ADV-2026-12-19-14 item 4 and the narrowing and the measured run of ADV-2026-12-19-16 items 3 and 4 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-the-nan-containments-cost-run-the-narrowing-the-form-takes-item-90s-area-comparisons-a-piece-of-their-own.md`), by reading alone at main 93f97abb in a reader worktree. It goes to the advisor, who rules its open points before any form is committed.
*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived (27180 bytes, sha256 ec6de070aa580714bfa690ab1eb2314ea412c41a00322672fc68dd0876e7531d); a fresh architect, claude-opus-5-5 alone by the facts script, with no call on the main checkout. ADV-2026-12-19-16 was made after its dispatch; I gave it the ruling's text whole and verbatim while it ran, as the draft says. My span check over the draft's eight files and its form path, against the 54 remote branches not merged into main and the open pull requests (none): of branches bound for main, only the wide decimal's shares a file, engine/src/dataset.rs; 22 more are on release/v0.2's line, which comes into main once after the tag, and one more is a branch of September never merged. Nothing in it is a ruling.*

---

NAN FORM DRAFTED AT 93f97abb: files 8; lines about 1730; tests 12; mutations 9; statements in scope 2, out 15; decision 3 read as the advisor yes; docs/08 budget none; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches; open points 10

Read in the main reader D:/wt/read-main-93f97abb at 93f97abb0619e2795f8ce8e3c8094c9ae5a0b869. I have no shell, so I did not check the worktree's HEAD myself. This is a draft from reading alone. Nothing was run or written. ADV-2026-12-19-16, which the custodian passed on mid-task as verbatim text, governs where it differs from the brief. Its item 3 narrowing is taken: the draft shows no reason it cannot be. Every DuckDB behaviour named below that does not come from the two filed reports is my reading, not something I read here. I mark each one as a reading.

---

## 1. The change

**Shape** (ADV-2026-12-19-10 item 1, narrowed by ADV-2026-12-19-16 item 3). When a stream's admitted filter names a 32-bit or 64-bit float column, and that column holds NaN in the open file, the stream's own connection runs the statement under one setting. The setting text is verbatim from the cost run's report, "SET texts" line: `SET disabled_optimizers = 'filter_pushdown,statistics_propagation'`. The undo is `RESET disabled_optimizers`. It is undone before the connection goes back to the pool. Both names are used, from the deciding probe's report: with both, 57 of 57 statements gave DuckDB's ordering; with either name alone, some did not (its section 8).

**How the engine tells that a filter names a float column.** `AdmittedPredicate::referenced_columns` (engine/src/predicate.rs) lists the admitted names. Admission matched each one exactly to a field of `Dataset::file_schema` (engine/src/dataset.rs). A new private function in engine/src/stream.rs, beside `build_sql`, looks up each name and picks out the fields whose type is `DataType::Float32` or `DataType::Float64`. These are the only float types in the filter namespace: `duckdb_type_name` (engine/src/predicate.rs) maps only them to REAL and DOUBLE. A name not found in the schema counts as float. That fails closed: the statement fails at bind anyway.

**How it learns that a column holds NaN** (ADV-2026-12-19-16 item 3).
- The fact is learned once per open file and column, and kept with the open file. A new field on `Dataset` (engine/src/dataset.rs), on the precedent of its `pin` field, holds a shared map from column name to holds-NaN. It is set in `open_inner` and starts empty.
- The engine reads the fact itself, by an engine-written statement of the shape `SELECT 1 FROM read_parquet(?, hive_partitioning = 0) WHERE isnan(<quoted column>) LIMIT 1`. It runs:
  - in the producer thread, on the stream's own lease;
  - when a filter first names the column;
  - after `produce`'s check for a cancel before prepare, and before the statement is prepared;
  - through `CancelToken::execute_guarded` (engine/src/cancel.rs), so it can be cancelled like the statement.
- It runs under the setting. Statistics leave NaN out of min and max, so without the setting DuckDB might decide `isnan` from the statistics. That is a reading; section 7 item 2.
- An answer is stored only when the check completes. If no named column holds NaN, the producer runs `RESET` before the statement, and the statement runs with today's plan.

**Where the setting is made and undone.**
- **Made:** in `produce` (engine/src/stream.rs), through a new parameter, after the check for a cancel before prepare and before `conn.prepare`. That is either the SET of the NaN check, kept for the statement, or a SET for a fact already known. An error goes through `classify` with its own phase word: cancelled if the token is cancelled, otherwise `EngineError::Query`. Open point 5.
- **Undone:** in `stream_inner`'s producer closure (engine/src/stream.rs), after `thread_cancel.detach()`, in the `Ok(())` arm, before `lease.release_healthy()`. That position means a late cancel cannot interrupt the RESET.
- **Ordering inside one stream:** cancel check, then SET, then NaN check(s), then RESET if no NaN, then prepare and `stream_arrow`.

**What happens to the connection:**
- **The undo fails:** the lease is dropped, which discards the connection (`Lease`'s `Drop`, engine/src/pool.rs), and its capacity is freed. The stream's terminal stays `ok`, because its rows were complete. This follows the precedent of a `verify` failure inside `release_healthy`, which also discards without a message.
- **The statement is cancelled:** `produce` returns `Err(Cancelled)`, and the existing `Err(_) => drop(lease)` arm discards the connection. No RESET is attempted, and the setting never goes back to the pool.
- **The producer ends early:** a consumer drop turns a `tx.send` failure in `flush` into `EngineError::Cancelled`, so the connection is discarded as above. A row `LIMIT` that ends the stream is a normal `Ok`, which runs RESET and then `release_healthy`. Any other error is discarded.
- **A cancel or an error during the NaN check:** nothing is stored, the connection is discarded, and the next stream checks again.

**What stays the same:** the filter's text; the composed WHERE string (`build_sql`, ADR-021 decision 4); the wire; the dialect value; the project format; the session history. `referenced_columns` is still recorded as `dependencies.fields` by kernel/src/session_history.rs, unchanged. Also unchanged: ADR-021 decision 6's three admission stages, and `CONFIGURE_SQL` (engine/src/pool.rs).

## 2. The scope

**In:**
1. A stream statement composed by `Dataset::build_sql` through `Dataset::stream_inner` whose admitted filter names a float column that holds NaN in the open file. The product callers are `Dataset::stream_with_cancel` and `Dataset::stream_projected_with_cancel`, reached from `open_engine_stream` (kernel/src/lib.rs). The four `#[doc(hidden)]` experimental streams share `stream_inner` and fall in by construction. They have no product caller.
2. The new NaN check itself.

**Out**, each by symbol:
1. Every stream with no filter: the map's area queries, and `ViewportQuery::all`.
2. A stream whose filter names no float column.
3. A stream whose filter names only float columns found to hold no NaN (ADV-2026-12-19-16 item 3).
4. `Dataset::stream_for_publish` (export and publish), reached from `run_inner` (kernel/src/publish/mod.rs). It shares `stream_inner`, but `preflight_pinless_parts` refuses any filter (`PublishError::RowFilterNotRecordable`).
5. `read_kv_metadata`, on `open_inner`'s maintenance lease.
6. `probe_schema`.
7. `read_file_names`.
8. `run_identity_scan` (from `admit_identity`).
9. `sanity_check`'s `covering_statistics` and `covering_sample`.
10. `Dataset::duckdb_version`.
11. `Dataset::build_index_observed` (`SpatialIndex::build_observed`).
12. `Dataset::build_row_group_index_observed`.
13. `AdmittedPredicate::admit`'s statements on the admission lease: `structural_admit` and the bind on the surrogate.
14. The variant rewriter in engine/src/layout.rs, on its own unpooled connection.
15. The pool's `verify` (`SELECT 1`).

Items 5 to 15 are all in engine/src/dataset.rs unless named otherwise.

Item 90's case stays out (ADV-2026-12-19-14 item 3). One fact still has to be declared. A statement in scope runs whole under the setting, so its area comparisons are also decided row by row. For those statements only, a row whose stored box holds NaN can change. I say nothing of the reach (ADV-2026-12-19-16 item 6).

## 3. The cost

**What the cost run's first measurement shows**, in words; the figures are in item 6's §0 only. On the second reference file (13 row groups) with an area query and a float filter:
- The first batch came markedly later with both names than without them.
- With SET and RESET inside the clock, the first batch was no later than with them outside.
- With both names, the plan's scan carried no filter, the area comparisons included. It read all 100,000 rows, where the same statement without the setting read only the area's rows.
- So under the setting a statement reads the whole file whatever the area. Its cost grows with the file, not with the view (ADV-2026-12-19-16 item 2).
- The run timed the first batch only.

**After the narrowing:**
- A filter on a column with no NaN keeps today's plan.
- It pays the NaN check once per open file and column. That is a read of that one column, which stops at the first NaN found; with no NaN it reads the whole column. It is paid inside the time to first batch of the first stream that names the column. Nothing measures it yet; R6 does.
- A filter on a column that holds NaN reads the whole file for each area, so for each map tile.

**docs/08.** No budget binds:
- ADR-021's Consequences and "What this ADR does not decide" make no docs/08 claim for a filtered query.
- The cancellation budget in docs/08 covers any operation. ADR-021's Consequences record filtered-stream cancellation as a property, asserted as REACHED, never as a duration. The piece keeps that path and runs the check under the same guard.

The second measurement is the advisor's. I say nothing of it.

## 4. The changes declared

1. A saved filter on such a column can return other rows after the piece than before, from the same text (ADV-2026-12-19-10 item 6). It replays to DuckDB's ordering, where NaN sorts above every number and equals NaN. Examples from the probe: on S2, `f > 0` gives [2,3,4,5] where it gave [3,4,5]; on S1, `NOT (f > 0)` gives [1,3] where it gave [1,2,3].
2. Item 105 is rewritten at the merge, in the advisor's words. So is the declaration that a filter on a column holding NaN reads the whole file for each area (ADV-2026-12-19-16 item 3).
3. The engine is tied to two optimizer names of the bundled DuckDB, `filter_pushdown` and `statistics_propagation`, and to `isnan`. An upgrade reads them again (ADV-2026-12-19-10 item 7). Test T1 is the tripwire.
4. For statements in scope only, the area comparisons are decided row by row too (§2).

## 5. ADR-021 decision 3

I read it as the advisor does, yes. Decision 3 guards against silently changing what `duckdb-expr/0` means. The piece does not change what the expression means. It makes DuckDB's own evaluation of the expression hold, where DuckDB's shortcuts from statistics contradicted it. The text and decision 4's WHERE string are untouched. What was untrue before the piece was the Consequences' replay sentence, not decision 3.

**Facts the Note needs from the form:**
- the scope: a stream statement whose filter names a Float32 or Float64 column that holds NaN in the open file;
- the two names, and the bundled DuckDB (libduckdb-sys 1.10505.0, v1.5.5 per `CONFIGURE_SQL`'s doc);
- that the rows follow DuckDB's ordering (Model A), not IEEE: with both names, 57 of 57 equal A and 34 equal IEEE (probe, section 7);
- that columns with no NaN are untouched;
- that decisions 4 and 6 are unchanged;
- the whole-file read for each area;
- that the probed writers' statistics leave NaN out (arrow-rs), and that DuckDB's own COPY wrote no min or max for the float column;
- the evidence: the deciding probe and the cost run.

## 6. The form, as a draft

```
# NaN under a float filter decided row by row: preregistration, full form

- File: governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
- PLAN node: nan-rows-returned-by-a-greater-than-filter-on-a-float-column (S1; ADV-2026-12-19-08 item 1).
- Authority: ADV-2026-12-19-16 items 2-5; ADV-2026-12-19-14 items 1, 4; ADV-2026-12-19-10 items 1, 4-8;
  ADV-2026-12-19-05 item 5; ADV-2026-11-16-06 (a); ADV-2026-11-29-06 item 2; ADV-2026-12-17-39 item 4;
  ADV-2026-11-18-02 item 2 (architecture).
- Evidence (consults, not gate evidence): state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md;
  state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md;
  state/consults/2026-12-19-nan-containment-cost-run-tester-report.md; the architect's two readings.
- Form: full, both form gates, both build gates. Reasons: changes the rows an admitted filter returns; changes
  a pooled lease's state inside a stream (concurrency); a measured run; over 260 lines.
- Order: commit; span check; form gates; build; R1-R5; R6; the advisor's KNOWN-LIMITATIONS words and ADR-021
  Note; build gates. Behind the wide decimal's containment where the two share a file (§11).
- Out of scope: release/v0.2 (ADV-2026-12-19-10 item 8); item 90's area comparisons on statements without such
  a filter (ADV-2026-12-19-14 item 3; ADV-2026-12-19-16 item 6); NaN made by arithmetic over non-float
  columns; 16-bit floats; files from other writers; v0.1.0.

## §0. Disclosure
Facts (by symbol, at 93f97abb): build_sql composes WHERE (<sql_text>) AND <area>; stream_inner's producer
discards on any Err and calls release_healthy on Ok; Lease's Drop discards; each pooled connection is its own
Connection::open_in_memory; the pool's idle list is shared by the three lease classes; flush maps a lost
consumer to Cancelled; preflight_pinless_parts refuses a filter.
The cost run's figures, quoted from its report and marked as its figures (time to first batch, µs, p50/p95,
n=31; a p95 of 31 trials is coarse): A (float filter, no setting) 90437/109352; B (both names, SET outside the
clock) 130342/157358; C (both names, SET and RESET inside) 128841/162596; D (no filter, no setting)
90578/109835; E (no filter, both) 122222/149646. Scan rows: A 12,494; B and C 100,000.
Hypotheses: H1 isnan under the setting finds every NaN (T6); H2 a NaN-free float column gives DuckDB's
ordering without the setting (T5); H3 DuckDB refuses an unknown optimizer name (T1's control).

## §1. Claims
Rows only: in scope, the delivered ids equal DuckDB's ordering on the test files. No cost claim, no docs/08
claim (ADR-021 Consequences).

## §2. The change
As §1 of the architect's draft: decision function, NaN fact on Dataset, check in produce under the setting,
SET in produce, RESET in stream_inner's closure after detach and before release_healthy, failed RESET
discards. No new pub item.

## §3. Changes declared
The four of the draft's item 4.

## §4. Tests, red first on main
engine/tests/nan_filter_rows.rs (new). It writes its own files with the arrow-rs writer, as the probe did,
streams through Dataset::stream_with_cancel with ViewportQuery::all, a whole-area viewport, a part-area
viewport, and a limit, and compares ids with Model A:
- T2 s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter. Main: red on the 14 S cases the probe's
  "none" aggregate names; green on the rest.
- T3 a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering (NaN in groups below and above c, an all-NaN
  group, an area holding part of the rows). Main: red on f > 0 and f >= 0, predicted.
- T4 a_float32_column_is_contained_as_a_float64_one (S3 shape). Main: red on f > 0 and f >= 0.
- T5 a_nan_free_float_column_keeps_its_rows (inf, -inf, -0.0, 0.0 in separate groups). Main: green.
- T7 a_duckdb_copy_written_file_gives_the_same_rows (file C). Main: green (regression).
- T8 a_filter_naming_no_float_column_is_unchanged. Main: green.

engine/src/stream.rs, unit tests (private items reach them; no new pub):
- T1 the_row_by_row_setting_names_are_accepted_by_the_bundled_duckdb: the product constant's SET succeeds,
  current_setting names both, RESET reads empty, and a misspelled name is refused. Main: does not compile.
- T6 the_nan_check_finds_nan_left_out_of_statistics_and_in_a_group_with_none (S1 and S5 shapes; fact true;
  S5-shaped NaN-free control false). Main: does not compile.
- T9 a_cancelled_stream_under_the_setting_never_returns_its_connection: cancel after the first batch on a
  multi-group NaN file; terminal Cancelled; the next lease's physical id differs from the cancelled stream's
  ConnectionFacts.physical_id; current_setting is empty there. Main: green (a guard; it discriminates under M5).
- T10 the_next_lease_on_the_same_connection_does_not_carry_the_setting: an S2 f > 0 stream to completion; an
  Admission lease from ds.connections() has the same physical id; current_setting('disabled_optimizers') is
  empty. Main: green (a guard; M4).
- T11 the_setting_is_decided_only_by_a_float_column_that_holds_nan: no filter, integer filter, float fact
  false, true, unknown. Main: does not compile.
- T12 a_cancel_before_the_nan_check_completes_stores_nothing: on a large NaN-free file, cancel before the first
  batch; the fact is absent or false, never true; the connection is discarded. Main: does not compile.

kernel/tests/nan_filter_rows_skp.rs (new), the seam from the real shape:
- K1 a_float_filter_on_a_column_holding_nan_returns_duckdbs_ordering_through_viewport_query: SkpHost's
  viewport_query with filter f64 > 0 over a FixtureSpec in AttributeMode::FilterWitness with row_group_rows 2
  (ids 4 and 5 share a group whose stored max is -inf). Main: red (NaN ids in such groups missing). Before
  writing it the worker reads the FilterWitness writer and kernel/tests/skp_filter_cancellation.rs; if the
  shape cannot be produced without a change to engine/src/fixture.rs, it stops and the point goes to the advisor.

Mutations (R4), each on its named tests:
- M1 the SET removed (the setting never made): T2, T3, K1.
- M2 statistics_propagation alone: T2 (S2 f > 0).
- M3 filter_pushdown alone: T2 (S1 f > 0).
- M4 the RESET removed: T10.
- M5 release_healthy on the Err arm: T9.
- M6 the NaN fact always false: T2, T6, K1.
- M7 the NaN fact always true (the narrowing removed): T6's control, T11.
- M8 Float64 only: T4.
- M9 the SET after stream_arrow: T2.
Declared without a mutation: a failed RESET that releases instead of discarding (no seam reaches a failing
RESET; a test-only seam would have no product caller); the check run without the setting (H1, untestable if
DuckDB does not use statistics for isnan).

## §5. Predictions
T2, T3, T4 and K1 red on main as listed, green after; T5, T7, T8, T9, T10 green on both; T1, T6, T11, T12 do
not compile on main. Invalidators: T1's control passing an unknown name (H3 false, so T1 alone cannot catch a
renamed optimizer); T5 red after the change (H2 false, so the narrowing falls). Either comes to the advisor.

## §6. Runs (each with a time limit, a log bound, ADV-2026-12-18-50's settings)
- R1: a debug build of the engine and kernel tests; minutes.
- R2: red first on main; the new files, once; minutes.
- R3: green; the whole engine test run, then the kernel's; tens of minutes.
- R4: M1 to M9; one rebuild and one narrow test run each; roughly an hour in all.
- R5: regressions: engine/tests/connection_reuse.rs, filter_composition.rs, cancel_execute_window.rs,
  filter_type_admission.rs; kernel/tests/skp_filter_cancellation.rs; minutes.
- R6 (ADV-2026-12-19-16 item 4): the tester, machine alone, release build, on the engine's own stream
  (Dataset::stream_with_cancel); harness engine/tests/nan_filter_cost.rs (new, ignored). It times the first
  batch and the whole drain for the far-quarter area query with a float filter, on a column with no NaN and on
  a column holding NaN; the first stream after open (which pays the check) apart from later ones; one warm-up,
  31 trials; figures to kernel/RESULTS.md. Cost: a release build about as long as the cost run's, and a series
  of minutes. No docs/08 budget claimed.

## §7. Ceilings (insertions plus deletions, comments and tests counted, git diff --numstat origin/main...HEAD)
| engine/src/stream.rs | 300 |
| engine/src/dataset.rs | 40 |
| engine/tests/nan_filter_rows.rs (new) | 750 |
| engine/tests/nan_filter_cost.rs (new) | 300 |
| kernel/tests/nan_filter_rows_skp.rs (new) | 260 |
| kernel/RESULTS.md | 60 |
| KNOWN-LIMITATIONS.md | 12 |
| docs/adr/ADR-021-row-filter-on-viewport-query.md (the advisor's Note, appended) | 8 |
| Total | 1,730 over 8 files |
An overrun is class 8; this section is never edited to match.
Budget: the ceilings; the worker eight hours; the tester's R6 one machine turn.

## §8. Block on sight
Any change on release/v0.2, in Cargo.toml or Cargo.lock, in protocol/, renderer/, frontends/, predicate.rs,
pool.rs, fixture.rs or kernel/src; a changed WHERE string or filter text; the setting made for a statement
outside §2; a new pub item; a new SKP code or field; words in KNOWN-LIMITATIONS or ADR-021 other than the
advisor's; a cost or docs/08 claim; a changed assertion in an existing test.

## §9. Gates and posture
Form gates: the architect and the reviewer. Build gates: the reviewer and the architect.
- (a) docs/09: changes nothing. The added statements (SET, RESET, the isnan check) are engine-written over an
  admitted, quoted field name; no caller text reaches them; the allowlist and the three stages are untouched;
  isnan is core, and with autoload off a missing function fails closed.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing; no ticket, frame or field.
- (c) The page's calls, its commands and capabilities/: change nothing; viewport_query keeps its shape and
  dialect; only rows differ.
- (d) Reaches an integration binary: the shell app (frontends/shell/src-tauri) and slice-host
  (kernel/src/main.rs) take the path; publish-bundle (kernel/src/bin/publish-bundle.rs) and the kernel examples
  link it without taking it; every cargo integration-test binary.

## §10. The three rules: none touched; no shell code.

## §11. Merge order and KNOWN-LIMITATIONS
Shared with the wide decimal's containment: engine/src/dataset.rs and KNOWN-LIMITATIONS.md; this piece goes
behind it there (ADV-2026-12-19-16 item 5). The custodian's span check lists every open pull request and remote
branch touching a §7 file or this form's path; each hit goes to the advisor before the form gates.
```

## 7. What a reading cannot settle

1. Whether DuckDB refuses an unknown name in `disabled_optimizers`. If it does not, T1 cannot catch a rename. Settled by T1's control at R2.
2. Whether `isnan` without the setting is decided from statistics that leave NaN out. That is why the check runs under the setting. Only a probe without the setting would tell; T6 proves the check as built.
3. Whether `LIMIT 1` under the setting stops the check early, and what the check costs on the reference file. Settled by R6's first-stream configuration.
4. What a NaN column costs the map. Each tile reads the whole file. R6 times one area query only, and an app run would be needed.
5. Repeated cancels (pans) before the check completes could each pay a partial column read with nothing stored. Settled by an engine run that cancels first streams in a loop on a NaN-free reference file.
6. Up to four concurrent first streams (`MAX_STREAM_CONNECTIONS`) each running the check. Settled by the same run.
7. The narrowing's premise beyond T5's values: that a NaN-free float column's statistics agree with DuckDB's ordering. T5 settles it for its values only.
8. NaN produced by `/` over non-float columns, and statistics through arithmetic. Out of scope; a probe of its own.
9. Other writers (pyarrow, GDAL, parquet-mr). These need a tool that is not installed, which is the human's.
10. `SET`'s scope, session or global. Moot by reading, because each connection is its own database; T10 settles what can be observed.

## 8. Open points for the advisor

1. Where the NaN fact lives. The `Dataset` field in engine/src/dataset.rs is the right owner but is shared with the wide decimal, so this piece goes behind it. `ConnectionPool` (engine/src/pool.rs) would not be shared, but a pool is the wrong owner for a column fact.
2. Where the check is paid. The first stream's producer (drafted) can be cancelled and is off the control path. Admission would change ADR-021 decision 6's pre-lease stages and would block Apply's reply.
3. A check that fails without a cancel. The draft ends the stream. The alternative is to run the statement under the setting with nothing stored.
4. R6's file. The second reference file (multi-type mode) has no column holding NaN. The choices are a filter-witness-mode file on the same geometry spec, or a fixture change in engine/src/fixture.rs, which is shared.
5. Three new phase words inside `EngineError::Query` details (setting, check, reset), which can reach the operator. Whose words they are, under P6.
6. Item 90. Statements in scope also decide their area comparisons row by row. Whether item 90's words or comment take a clause at this merge.
7. Trace. The SET and the check fall inside `producer_started → sql_prepared`. The choice is to declare that, or add a mark, which widens scope.
8. Whether the risk of repeated cancels (section 7 item 5) is accepted before R6, or a run goes first.
9. The KNOWN-LIMITATIONS words: item 105's rewrite and the whole-file-read declaration, as one item or two.
10. Whether the instrument reads stay crate-private, as drafted with no new `pub`, or the gates want them public under the instrument exemption.

---

Files read:
- Under D:/wt/read-main-93f97abb, the three directives in full: ADV-2026-12-19-10, ADV-2026-12-19-14 and ADV-2026-12-19-15.
- ADV-2026-12-19-05 and ADV-2026-12-19-08, both in full.
- state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md, in full.
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md: its opening; sections 3, 4 (S1 to S7 and C), 5 (the S1 table and the start of S2), 7, 8, 9, 10, 11 and 12; a heading search.
- state/consults/2026-12-19-nan-containment-cost-run-tester-report.md, in full.
- docs/adr/ADR-021-row-filter-on-viewport-query.md: Decision, Consequences, What this ADR does not decide, Open; a heading search.
- docs/08_Testing.md: lines 1 to 40.
- KNOWN-LIMITATIONS.md: items 90 and 105 with their comments, and the comment above item 90.
- engine/src/stream.rs: `ConnectionFacts`; the stream entry points; `stream_inner`; `build_sql`; `post_check_source`; `produce`; `flush`'s send; `classify`; a symbol list.
- engine/src/pool.rs: `CONFIGURE_SQL` through `verify`; a symbol list.
- engine/src/dataset.rs: `Dataset`'s struct; `open_inner`'s lease; `duckdb_version`; `build_index_observed`'s lease; `lease_for_stream`; a symbol list and searches.
- engine/src/predicate.rs: `admit`'s opening; `sql_text`; `referenced_columns`; `filterable_column_type`; `filter_surrogate`; `duckdb_type_name`.
- engine/src/cancel.rs: a search for `execute_guarded` and `Guarded`.
- engine/src/fixture.rs: `AttributeMode`; the witness lists; `area_for`; `F32_VALUES`; searches.
- kernel/src/lib.rs: search only.
- kernel/src/publish/mod.rs: `preflight_pinless_parts`'s filter refusal; a function list.
- kernel/Cargo.toml: the dependencies.
- Globs of engine/tests and kernel/tests.
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md: lines 1 to 66, §6 to the span check, and a heading search.
- D:/wt/nanprobe-c9f2e354/engine/tests/nan_disabled_optimizers_probe.rs: `specs` only, and a search.
- D:/wt/nanprobe-c9f2e354/engine/tests/nan_cost_run.rs: not opened. The report reproduces it whole.

REPORT PATH: state/drafts/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-architect-draft.md

No call was refused.
