**A consult, not gate evidence:** the architect's second bounded reading of the NaN fault, ordered by ADV-2026-12-19-06 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-the-nan-probes-result-what-is-ordered-at-once-before-the-class-is-ruled.md`) on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`, read in the reader worktree D:/wt/read-main-95b023ac at main 95b023ac66f92f5ecbc83275516d26ea1bbd1cbd; no code, form or command.

*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived (20481 bytes, sha256 31a1b21e3cd2b41da5c0c86f4e6576392894efbbbdbfebfa0dc576ffe143b06a); claude-opus-5-5 alone by the facts script, with no call on the main checkout. ADV-2026-12-19-08, ruled before this reading was filed, grades the fault S1 and gives item 105's new words; its item 5 says the advisor rules the containment's shape and its form's class when this reading is filed. Nothing in it is a ruling.*

---

READING NAN 2: deciding step named; same rows without rewriting by a setting; other values named; containment class full; saved filters replay differently yes; overlap with the containment KNOWN-LIMITATIONS.md; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches

Read at: main @ 95b023ac66f92f5ecbc83275516d26ea1bbd1cbd, in the reader worktree D:/wt/read-main-95b023ac, as the brief names it. I have no shell tool, so I did not check the worktree's HEAD myself. This is a reading only. Nothing was run, written or proposed as a form. The bundled DuckDB's source is not in the repository. Every DuckDB component I name below is my own reading of DuckDB's design and documentation (paraphrase, not read here). The run shows the levels at which the decisions happen; it does not show the code that makes them.

**Where the run changes my first reading** (state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md):
- Its §3, "result can differ by file: cannot say", is now answered: yes. The result differs by file and by row group.
- Its operator table (DuckDB's ordering: `>` keeps NaN, NOT leaves NaN out) holds only where DuckDB evaluates the rows one by one. Where statistics decide, a NaN row goes the way of the non-NaN values in its group or file.
- Its recommendation (a), "the engine changes nothing; item 105 stands", no longer holds.
- Its class is now full, not five-line.
- Its replay answer is now yes, not no.
- Its overlap is now KNOWN-LIMITATIONS.md, not none.
- Its posture (d) is now "reaches", not "reaches none".
- Its option list looked only at IEEE against DuckDB's ordering, and both of those need a rewrite. The run shows a smaller question: whether the result is the same under DuckDB's own ordering whatever the row groups. That question might be answered without touching the text.

## 1. The deciding step

The run is consistent with three steps, named here as my reading:
- **P, at plan time.** DuckDB uses statistics for the whole file, which the Parquet scan reports (for one file, merged over its row groups). With them it can drop a filter that is always true, or replace the scan with an empty result when the filter is always false.
- **S, at scan time.** A filter pushed into the Parquet scan is checked against each row group's min/max, and a group that can never match is skipped without its rows being read.
- **R, row by row.** Each row is evaluated under DuckDB's ordering, where NaN sorts above every number and equals NaN. This is the report's Model A.

The footer statistics leave NaN out in every group (report, "The files"). The three steps act on each result as follows:

| File | Filter | Delivered | What decided it (reading) |
|---|---|---|---|
| S1 (one group, [-2,-1]) | `f > 0`, `f >= 0`, `f > 1e200` | [] | Statistics, P or S. The run cannot tell which, because the file's statistics are the group's. Not R, which would keep id 2. |
| S1 | `NOT (f > 0)` | [1,2,3] | Not R (R gives [1,3]), and not a skip (a skip removes rows, it cannot add one). The filter was dropped as always true. S2's group 0 has the same shape and evaluated its NaN row, so I read this as P on the whole file's statistics. |
| S1 | `f <> 1` | [1,2,3] | P (always true) or R. Both give the same rows. |
| S2/S3 (file [-2,3]; g0 [-2,-2]; g1 [1,3]) | `f > 0`, `f >= 0` | [3,4,5] | Group 0 was skipped whole, NaN id 2 included. That is S: R would keep id 2, and P cannot decide on [-2,3]. Group 1's NaN id 4 was kept by R (under A), or by a shortcut for a group whose statistics say always true. The run cannot tell which. |
| S2/S3 | `f > 1e200` | [] | P (the file's max is 3) or S on both groups. The run cannot tell which. Not R, which would keep ids 2 and 4. |
| S2/S3 | `NOT (f > 0)` | [1] | Group 0 was evaluated by R (id 2 dropped under A). Group 1 was dropped by S or by R; both give the same rows. |
| S2/S3 | `f <> 1` | [1,2,4,5] | R, or always true in group 0. Both give the same rows. |

Float32 (S3) acts as Float64. The area and the limit changed nothing: the area holds every point, and the limit is above the row count.

**What stays unknown:**
- the DuckDB code that does P and S;
- whether S has a shortcut for a group whose statistics say the filter is always true (the run neither shows it nor excludes it);
- whether `NOT (...)` is pushed into the scan at all, or rewritten first (for example to `f <= 0`);
- whether DuckDB also uses page-level statistics or bloom filters (arrow-rs writes page statistics by default, as I read the writer; this is unverified);
- which of P or S decided S1's `>` rows and S2's `f > 1e200`.

The engine's own part is unchanged from the first reading:
- `Dataset::build_sql` (engine/src/stream.rs) composes `WHERE (<sql_text>)` over `read_parquet_file_only`'s `read_parquet(?, hive_partitioning = 0)` (engine/src/dataset.rs).
- `CONFIGURE_SQL` (engine/src/pool.rs) sets only the two extension settings and `enable_geoparquet_conversion`.
- Each pooled connection is its own `Connection::open_in_memory` (`ConnectionPool`, engine/src/pool.rs).
- `sql_text()` has one product reader, `build_sql`.
- No engine step uses NaN-free statistics itself: `IndexUse::RowGroups` is off in every product plan.

Consequence (my reading of the tables): a NaN row passes `f > c` only where its row group, and its file, hold a non-NaN value above c. This happens on a file with one row group as well, as S1 shows.

## 2. The same rows whatever the row groups, without rewriting the text

**(i) By a setting: `disabled_optimizers`.** This is my paraphrase of DuckDB's documentation, not read here. The setting would take the optimizer names for statistics propagation (step P) and filter pushdown (which is what puts a filter into the scan for step S).
- What it changes: on a statement that runs with the setting, the filter would be evaluated by R alone. The rows would then follow DuckDB's ordering (Model A) whatever the row groups, which is what item 105's sentence already says for `>`. The WHERE string of ADR-021 decision 4 is untouched.
- Scope (a): on every connection, through `CONFIGURE_SQL`. Every query, unfiltered ones included, would lose DuckDB's row-group skipping on the covering bbox. kernel/RESULTS.md's seventh section, cited in `build_sql`'s comment, records that skipping: six of 13 groups skipped for a quarter extent.
- Scope (b): only on a stream statement whose admitted predicate names a Float32 or Float64 column. The setting would be set on the stream lease before `produce` and reset before `release_healthy`. On any error the lease is already discarded (`stream_inner`'s producer closure), so a changed setting never returns to the pool. Only those statements, their area conjuncts included, lose the skipping.
- Cost against docs/08: the risk is on "First pixels < 100 ms after query start", for area and tile queries on multi-row-group files: under (a) every such query, under (b) those carrying a float filter. ADR-021's Consequences already state that a filtered scan carries no first-pixels claim, so under (b) this is a risk to measure, not a budget claim withdrawn. "Cancellation acknowledged < 100 ms" uses the same interrupt path; I read no change, and a run would confirm it. No figure is known.
- Unknown: whether v1.5.5 accepts those names, whether disabling them removes both P and S, and whether any other optimizer still pushes the filter into the scan.
- The run that would show it: an uncommitted probe on S1, S2 and S3, plus the extra cases in item 7. It runs the statement `build_sql` composes on a connection configured as the engine configures one (`fixture::configured_connection`). It records `EXPLAIN` and `EXPLAIN ANALYZE` (where the filter sits, whether a group is skipped, whether the plan is an empty result) and the ids delivered. It runs without the setting, with each name alone and with both, and checks every case against Model A. A cost run by the tester then follows on the 13-row-group reference file, with and without the setting.

**(ii) By composition.** Decision 4 fixes the WHERE string (paraphrase: the predicate verbatim in one added paren pair, leftmost, with the plan's conditions AND-appended after it). Any change to that string amends an Accepted ADR, even with the text untouched. A change only in the FROM, such as a subquery between the scan and the WHERE, leaves the string as it is. As I read DuckDB, it pushes filters through plain subqueries, so I can name no barrier that works and still streams. The one barrier I know of, a materialized CTE, reads the whole file before the first row. That costs the first-pixels budget and the memory row, and it delays the first batch against docs/01's streaming principle. I cannot say that any composition works. The same EXPLAIN probe would show it.

**(iii) Otherwise.**
- (iii-a) Count NaN per float column, at open or at the first filter naming that column, and apply (i)(b) only where NaN is present. This narrows the cost to files that hold NaN. But it adds a whole-column read: at open, a cost on "Cold open of a 5 GB GeoParquet < 5 s"; done lazily, a cost on the first filtered query's first pixels. Footer statistics cannot replace the count, because they leave NaN out.
- (iii-b) The engine reads the Parquet itself and hands DuckDB an Arrow stream with no statistics. This loses every pushdown (area and projection). It is far larger, and the cost is unknown.
- Refusing ordered comparisons on float columns does not give the same rows; it gives none.

## 3. Other values than NaN

The grammar's filterable types are the outputs of `duckdb_type_name` (engine/src/predicate.rs): VARCHAR, BOOLEAN, the signed and unsigned integers up to 64 bits, DOUBLE and REAL. By reading only, statistics and rows can disagree where a writer orders or leaves out a value differently from how DuckDB compares it:
- **NaN under operators the run did not try** (still NaN). In a group whose non-NaN values all equal c, `f <> c` would be skipped by S and lose the group's NaN rows, which both models keep. In a file whose statistics say `f < c` or `f <= c` always holds, P would keep NaN rows that Model A drops (S1's `NOT` case suggests this).
- **Signed zero.** A writer that does not follow the Parquet rule for ±0 bounds (paraphrase: the minimum is written as -0.0 and the maximum as +0.0) could disagree with DuckDB's comparison. The platform run's lead says `= 0` matches -0.0 and 0.0 alike in the engine.
- **UInt32 and UInt64 values at or above 2^31 and 2^63**, and **non-ASCII VARCHAR**, in files carrying legacy statistics computed in signed order (old writers' deprecated min/max fields, or no column order). Whether DuckDB v1.5.5 ignores such statistics is unknown.
- **A writer that writes wrong statistics.** Not a value class; it is out of the engine's control.

Infinities: by reading, writers include them in min/max and DuckDB orders them consistently, so no disagreement is expected. That is unrun.

Lead only, outside the grammar: the engine's own area conjuncts on the covering's double columns are open to the same mechanism. Item 90's source comment records that "why a value that is not a number is read for some areas and not others was not determined" (verbatim, from KNOWN-LIMITATIONS.md item 90's comment). Only a run shows any of item 3.

## 4. Other writers (lead only)

As I recall, not read here and paraphrased:
- Arrow C++ (pyarrow, and GDAL through it) and arrow-rs leave NaN out of float min/max. A group whose values are all NaN gets no min/max.
- parquet-mr (Java) had versions whose statistics could hold NaN; later readers were told to ignore such statistics.
- A newer Parquet format revision adds a NaN count and an IEEE 754 total order, under which NaN may sit in min/max. Whether DuckDB v1.5.5 reads either is unknown.
- What DuckDB's own `COPY ... TO` writes for NaN is unknown. It can be run with the bundled crate and no new dependency.
- A file written with statistics turned off gives neither P nor S anything to act on, so it would follow Model A.

## 5. One containment recommended

**(i)(b): a scoped setting on the stream statement.** When the admitted predicate's `referenced_columns()` names a Float32 or Float64 field of `file_schema()`, the producer sets the optimizer setting on the stream lease before the statement and resets it before `release_healthy`. A failed reset discards the lease. The WHERE string, the text, the wire, the dialect, the project format and the session history do not change.
- It is conditional on the EXPLAIN probe of item 7 first showing that the setting exists in v1.5.5 and yields Model A on every case. If it does not, this recommendation falls, and the question returns to the advisor.
- Class: full form, both gates (ADV-2026-11-16-06, list (a)). It is over 260 changed lines. It changes the rows an admitted filter returns. It changes a pooled lease's state inside a stream, which is concurrency. It carries a docs/08 measurement. "In doubt, the piece is full" also applies.
- Files:
  - engine/src/stream.rs (`stream_inner` and `produce`'s caller, where the producer runs);
  - possibly engine/src/pool.rs (a reset-or-discard helper);
  - engine/tests, a new file that writes S1 to S3 and the item 7 cases inside itself, with no change to engine/src/fixture.rs;
  - kernel/tests, a new file through `SkpHost`'s `viewport_query` on an S2-shaped file: the seam test from the real shape;
  - KNOWN-LIMITATIONS.md, item 105's words, ruled by the advisor;
  - the tester's results file for the cost run.
- Rough size: product code about 50–100 lines; tests about 500–750 lines, in about 10–14 tests. These include a pool-reuse test (the next lease on the same physical connection does not carry the setting) and a mutation (the setting removed turns the S2 `f > 0` test red).
- Saved filters (ADR-006, pure transform, replayed from the text): yes, they replay differently. On reopen and Recover the same `duckdb-expr/0` text is admitted again and run again, and now returns Model A rows. Where statistics decide today, NaN rows come back for `>`/`>=` (S2: [3,4,5] becomes [2,3,4,5]), and NaN rows leave for `NOT`/`<`/`<=` (S1 `NOT (f > 0)`: [1,2,3] becomes [1,3]). Nothing stored changes. My reading is that this brings the engine to what `duckdb-expr/0` means (DuckDB's ordering) and does not change that meaning, so ADR-021 decision 3's new-dialect rule is not engaged. That is a reading; see item 8.
- Shared with the wide-decimal form (its §7 and Amendment 1, item 10): KNOWN-LIMITATIONS.md only, item 105's lines against item 104's and its new paragraph. If the kernel test cannot write its file without engine/src/fixture.rs, that file is shared as well. Every other file of that form (engine/src/dataset.rs, its own tests, the shell's e2e, README and package.json) is untouched.

## 6. Posture sentences for that containment

- (a) docs/09 changes nothing. Its "Predicate admission" section and the no-function, no-subquery allowlist are unchanged. The added statement is engine-authored, and no caller text reaches it.
- (b) How the data plane admits a consumer under ADR-019 and ADR-020 changes nothing. There is no ticket, frame or field change.
- (c) What the page may call, its commands and `capabilities/` changes nothing. `viewport_query` keeps its shape and its dialect value.
- (d) It reaches an integration binary. It reaches the shell app (frontends/shell/src-tauri) and `slice-host` (kernel/src/main.rs), both of which stream filtered queries through `stream_inner`. `publish-bundle` (kernel/src/bin/publish-bundle.rs) links the code but never takes the path, because publish carries no filter (`PublishScope::to_query`; `preflight_pinless_parts` refuses one).

## 7. What I cannot say without a run

1. Whether P or S decided S1's `>` rows and S2's `f > 1e200`, and whether S has an always-true shortcut. The run: the EXPLAIN / EXPLAIN ANALYZE probe of item 2 (i).
2. Whether `disabled_optimizers` exists in v1.5.5, which names it takes, and whether they remove both P and S. The run: the same probe, without the setting, with each name and with both.
3. NaN with `f <> c` on a group whose values all equal c, `<`/`<=`/`=`/BETWEEN/IN on one-group and multi-group files, column against column, arithmetic, a group of all NaN, ±Inf, and -0.0 against 0.0. The run: the same probe with those files and filters, each against Model A and IEEE.
4. The docs/08 first-pixels cost of the containment. The run: the tester's measured run on the 13-row-group reference file, an area query with a float filter, with and without the setting, p50/p95.
5. Other writers' NaN statistics and the engine's rows on them. The runs: DuckDB's own `COPY ... TO` inside the probe (no new dependency); pyarrow, GDAL and parquet-mr files, which need a tool the brief's limits do not provide and so go to the advisor.
6. Legacy signed-order statistics on unsigned or text columns. The run: a file from such a writer through the same probe.
7. Whether item 90's undetermined NaN-in-covering behaviour is this mechanism. The run: the probe's EXPLAIN on an area query over file N of the covering-value probe.
8. release/v0.2's tip and v0.1.0. The runs ordered in ADV-2026-12-19-06 item 2.

## 8. Open, for the advisor

- Item 105 as it stands is untrue for S1 (one row group: `f > 0` returned no NaN row), not only for multi-row-group files.
- Whether restoring Model A everywhere is a change of `duckdb-expr/0`'s meaning under ADR-021 decision 3, or the dialect's meaning made to hold.
- ADR-021's Consequences call a filter "fully replayable from its own predicate text" (paraphrase). Today, the same rows written into other row groups give a saved filter other rows.
- Whether the engine's own area conjuncts (item 90) belong in the containment's scope, which would mean scope (a) and its cost.
- The containment ties the engine to DuckDB optimizer names, which a DuckDB upgrade may rename. This sits beside ADV-2026-12-19-05 item 5's upgrade line.
- The cost run's placement against the machine's turns, and whether v0.2 is touched (ADV-2026-12-19-06 item 5).

## Files read (all under D:/wt/read-main-95b023ac)

- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-06-the-nan-probes-result-what-is-ordered-at-once-before-the-class-is-ruled.md (whole)
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-05-nan-under-greater-than-the-architects-reading-taken-its-section-3-run-ordered-now.md (whole)
- state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md (whole)
- state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md (whole)
- KNOWN-LIMITATIONS.md: item 105 with its source comment, and the comment block just above it (item 90's)
- governance/PLAN.yaml: the node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`
- docs/adr/ADR-021-row-filter-on-viewport-query.md: Decision, Consequences, What this ADR does not decide, Open; the heading list
- docs/adr/ADR-006-lineage-undo-side-effects.md (search for replay)
- docs/08_Testing.md: the budgets section and the benchmark matrix
- docs/09_Security_and_Privacy.md: "Predicate admission"
- engine/src/predicate.rs: the module doc, `AdmittedPredicate`, `admit`, `sql_text`, `referenced_columns`, `walk_expr`, `namespace_admit`, `filterable_column_type`, `filter_surrogate`, `duckdb_type_name`, `engine_type_of_surrogate`, `literal_typed`, `is_admitted_comparison`, `comparison_construct_name`, `check_pair`, `check_comparison`, `check_between`, `check_in`, `check_pattern`; a symbol list
- engine/src/stream.rs: `stream_inner`, `build_sql`; a symbol search
- engine/src/dataset.rs: `read_parquet_file_only`, `duckdb_literal_path`
- engine/src/pool.rs: `CONFIGURE_SQL` with its doc, `configure_connection`, `apply_configuration`, `LeaseClass`; a search for settings
- engine/src: a search for connection opens; the repository's Rust files: a search for `sql_text()`
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md: §7, Amendments; a heading and path search
- state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md (search for the classes)
- state/consults/2026-12-18-platform-run-unusual-column-types.md (NaN search only; a lead)

REPORT PATH: state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md

No call was refused.
