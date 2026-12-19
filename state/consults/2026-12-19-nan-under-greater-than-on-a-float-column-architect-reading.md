**A consult, not gate evidence:** the architect's reading of the S2 fault that a greater-than filter on a float column also returns the rows whose value is NaN, which ADV-2026-12-18-35 item 6 places on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column` (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`); item 105 of KNOWN-LIMITATIONS.md states the fault, as ADV-2026-12-18-48 ruled (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-48-item-105-nan-under-greater-than-ruled-for-main-a-docs-piece-the-architects-run-2-line-taken.md`).

*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived (18022 bytes, sha256 1b1f7dfce96b54e80e17b0a5fb741d14ee612cf2d776863702c40c6542210e8d); the architect af193a65f5cba96f9, claude-opus-5-5 alone by the facts script, with Read, Grep and Glob only and no call on the main checkout, read at the reader of main a84e6c93. It ran nothing. It went to the advisor before this commit; the advisor rules on its section 3 run once this filing is on main. Nothing in it is a ruling.*

---

READING NAN: operators read 13; same statement on every path yes; result can differ by file cannot say; recommended option a; wire changes no; saved filters replay differently no; class five-line; overlap with the containment none; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches none

Read at: main @ a84e6c93a1de70d46630bbacfa16dca18468ef82, in the reader worktree D:/wt/read-main-a84e6c93, as the brief names it. I did not check the worktree's HEAD myself, because I have no shell tool. This is a reading only: nothing was run, written or proposed as a form.

## 1. The path today

**Admission.** `AdmittedPredicate::admit` in engine/src/predicate.rs runs four stages in order:
- `structural_admit`, then `walk_expr`, an allowlist walk over DuckDB's own parse.
- `namespace_admit`, which calls `filter_surrogate`. That calls `filterable_column_type`, which calls `crate::attributes::admit_attribute_type`. `duckdb_type_name` then maps Float64 to `DOUBLE` and Float32 to `REAL`.
- `bind_admit`.
- `type_walk`, which calls `check_comparison`, `check_between` and `check_in`, each through `check_pair` and `is_admitted_comparison`.

A float column passes `is_admitted_comparison` in these cases:
- rule 1: against the same type (column against column);
- rule 6(i): against a numeric literal within bounds (integer, decimal or double literal);
- rule 7: against integer columns of at most 16 or 32 bits;
- REAL against DOUBLE.

**The statement.** `Dataset::build_sql` in engine/src/stream.rs composes `WHERE (<sql_text verbatim>)`, then `AND` the bbox when there is one, then `ORDER BY` for publish, then `LIMIT`. Every entry point reaches it through `stream_inner`. `sql_text()` has no other product reader. ADR-021 decision 4 (Accepted) says the text is never rewritten. So DuckDB decides each row.

**Operators the grammar admits.** `walk_expr`'s COMPARISON arm admits every `COMPARE_*` type alike, and `comparison_construct_name` lists eight of them. The other arms admit BETWEEN, IN with literal members (`COMPARE_IN`), IS NULL, IS NOT NULL, NOT and AND/OR. The FUNCTION arm admits `+ - * /` as operand arithmetic, and LIKE/ILIKE, which `check_pattern` refuses on a non-text operand.

What each operator does with NaN is not in this repository's code. My paraphrase of DuckDB's documented ordering, which I did not read here: NaN sorts above every number and equals NaN.

| Operator, float column against a number | DuckDB's ordering (paraphrase) | IEEE 754 | Project's run |
|---|---|---|---|
| `>` | keeps NaN | leaves it out | **ran**: `f > 0` delivered ids {1, 2, 3}; id 2 is NaN. release/v0.2 only |
| `>=` | keeps | leaves out | not run |
| `<`, `<=` | leaves out | leaves out | not run |
| `=` | leaves out | leaves out | not run |
| `<>` (`!=`) | keeps | keeps | not run |
| IS DISTINCT FROM / IS NOT DISTINCT FROM | NaN not distinct from NaN | no IEEE counterpart | not run |
| BETWEEN | leaves out | leaves out | not run |
| IN (literal list) | leaves out (no NaN literal is admitted, by my reading of `literal_typed`) | leaves out | not run |
| IS NULL / IS NOT NULL | NaN is not null | the same | not run |
| NOT (f > x), NOT (f >= x) | leaves NaN out | keeps it | not run |
| column against column (`f = f`, `f >= g`) | NaN = NaN is true | false | not run |
| arithmetic (`f + 1 > 0`) | NaN carries through, so the same as `>` | the same as `>` | not run |

A user has no admitted way to name NaN: `walk_expr`'s FUNCTION arm refuses `isnan`, and the `CAST` arm refuses casts.

## 2. Every place a filter's rows are read

Every path that carries a filter goes through the shell's `viewportQuery` in frontends/shell/src/skp/client.ts. That reaches `viewport_query` in frontends/shell/src-tauri/src/commands.rs, then `build_viewport_query` in kernel/src/skp.rs. There `AdmittedPredicate::admit` runs on the same text, and then `open_engine_stream` in kernel/src/lib.rs, which calls `stream_projected_with_cancel` or `stream_with_cancel`, then `stream_inner` and `build_sql`.

| Place | Code | Same filter clause? |
|---|---|---|
| The stream | `stream_with_cancel` and `stream_projected_with_cancel` | yes |
| The Table, Filtered scope | `tableSource.ts` start: bbox null, the view's filter, `TABLE_MAX_ROWS` | yes, plus LIMIT |
| The Table's selection scope | `secondScope` in `tableScope.ts` reads ids streamed under the same filter; the shell evaluates no predicate (`filterClauses.ts` only combines texts) | yes |
| Map area loads | `tileViewportStreamManager.ts` (bbox and filter); `viewportStreamManager.ts` | yes, plus bbox conjuncts |
| Map first look | `issueUntiledQuery` in `candidateArmSession.ts` (no bbox, LIMIT `UNTILED_FIRST_LOOK_ROW_LIMIT`) | yes, plus LIMIT |
| Export / publish | `PublishScope::to_query` in frontends/shell/src-tauri/src/publish.rs sends `filter: None` under both scopes; `preflight_pinless_parts` in kernel/src/publish/mod.rs refuses any filter (`RowFilterNotRecordable`) | **no filter at all**: an export carries every row, NaN rows included, whatever the filter |
| A saved filter on reopen | kernel/src/project/file.rs stores `predicate` and fixes `dialect` to `duckdb-expr/0`; App.tsx `handleReopened` sets `activeFilterRef`, and the first look runs under it | yes, the text is admitted again and run again |
| Session history and Recover | `prepare` in kernel/src/session_history.rs records the predicate text and dialect; `read_kept_intents` in kernel/src/recovery.rs returns the last `FilterApply` intent; App.tsx `handleRecovered` applies it | yes |

On every path that carries a filter, the clause is byte-identical, so the same rows pass, within that path's bbox and limit.

## 3. Whether the result can differ by file

**What the code shows:**
- The predicate goes into a `WHERE` directly over `read_parquet(?, hive_partitioning = 0)` (`read_parquet_file_only`).
- `CONFIGURE_SQL` in engine/src/pool.rs sets only the three extension and geoparquet settings. It disables no optimizer and no pushdown.
- The engine's own row-group seam (`IndexUse::RowGroups`, `crate::rowgroup`) is experimental, works on covering-bbox statistics only, and is off in every product plan.
- The `build_sql` comment records a measurement in kernel/RESULTS.md: DuckDB's own zone maps skipped six of 13 row groups on the covering-bbox statistics. So DuckDB does skip row groups by Parquet statistics in this engine, on some columns.

**What only a run can show:**
- whether DuckDB v1.5.5 pushes `f > 0` into the Parquet scan and skips a row group whose max is ≤ 0 when that max leaves NaN out;
- whether the writer the user's file came from leaves NaN out of min/max.

If DuckDB does skip such a group, N3's case keeps no NaN row from it, while another group of the same file keeps its NaN rows. The same filter would then keep NaN in some groups and not in others, which matches neither DuckDB's ordering nor IEEE. Item 105's "keeps every row whose value is NaN" would then be untrue for such a file. This is a Correctness question about the item's words. It cannot be read from this repository.

**The run that would settle it.** An uncommitted probe, for example `engine/tests/nan_row_group_statistics_probe.rs`, using only the arrow and parquet crates the lockfile already holds:
- File S1: one row group, f = [-2, NaN, -1].
- File S2: two row groups, [-2, NaN] and [1, NaN, 3].
- File S3: S2 written as Float32.

For each file it would print:
- each row group's footer statistics for `f` (min, max, null count, and whether NaN appears in them);
- the ids delivered through `AdmittedPredicate::admit` and `stream_with_cancel` for `f > 0`, `f >= 0`, `f > 1e200`, `NOT (f > 0)` and `f <> 1`, against the ids expected under DuckDB's ordering and under IEEE;
- the same run with a bbox query and with a LIMIT.

## 4. The options

**(a) The engine changes nothing; item 105 stands.**
- User: sees what they see today.
- Wire: none.
- Saved filters: replay the same (the same text, the same DuckDB).
- Item 105: stands. Rewording it is owed only if the §3 run shows statistics-dependent dropping, or to name `>=` and NOT once a run signs them.
- Class: no code. A rewording would be a five-line form with the reviewer alone (ADV-2026-11-16-06 item 2 (b), KNOWN-LIMITATIONS words).
- Files: KNOWN-LIMITATIONS.md, and only if reworded.

**(b) A comparison on a float column leaves NaN out, as IEEE has it.** No admitted text can say "not NaN", and DuckDB's ordering is fixed, so the engine would have to emit guards per comparison: `>`, `>=`, `<`, `<=` and `=` get "neither side is NaN"; `<>` gets "or either is NaN"; NOT and column against column get the same. This rewrites the predicate.
- It conflicts with ADR-021 decision 4 (Accepted: the text is never rewritten).
- It conflicts with decision 3 (paraphrase: a change of meaning gets a new dialect string, not a silent change to `duckdb-expr/0`).
- It is a red-line ADR amendment.

There are two forms:
- **(b1) Same dialect.** The user sees fewer rows for `>` and `>=` filters. The wire does not change. A saved filter replays differently with nothing said, against ADR-006 (pure transforms replay) and docs/01 principle 3. That would need saying at the least, and decision 3 forbids the form.
- **(b2) A new dialect `duckdb-expr/1`.**
  - Wire: changes (`FILTER_DIALECT_DUCKDB_EXPR_0` and `Filter::new` in protocol/skp/src/v0/commands.rs, an SKP version bump, the shell's skp/types.ts).
  - Persistence: the project format changes (kernel/src/project/file.rs fixes the dialect), and so does the session history.
  - Saved filters keep `/0` and replay the same.
  - Item 105: reworded so it holds of `/0` only.
- **Both forms:**
  - Performance (docs/08): the guards may stop DuckDB pushing the filter down, a risk on the first-pixels budget.
  - Class: full (wire, an ADR, persistence, a seam).
  - Files: engine/src/predicate.rs (an emitter over the parsed tree), engine/src/stream.rs, protocol/skp/src/v0/commands.rs, kernel/src/skp.rs, kernel/src/project/file.rs, kernel/src/session_history.rs, frontends/shell/src/skp/types.ts, frontends/shell/src/workspace/filterClauses.ts, the SKP-V0 doc, an ADR-021 amendment, KNOWN-LIMITATIONS.md, new engine and kernel tests.
  - Rough size: 1,000–2,000 lines and 25–40 tests.

**(c1) Admit `isnan` (and perhaps `isinf`) in `walk_expr`'s FUNCTION arm and `type_of_value`.** The user can write `f > 0 AND NOT isnan(f)`, and default results do not change.
- Wire: no new command or field. The meaning of texts already admitted is unchanged; `/0` admits more texts.
- Saved filters: replay the same.
- Item 105: reworded to name the way to leave NaN out.
- Posture: this crosses the boundary that the no-function rule's refusal text calls a docs/09 security boundary. That is the human's call.
- Class: full (security).
- Files: engine/src/predicate.rs, engine tests, one kernel SKP test, an ADR-021 note, KNOWN-LIMITATIONS.md.
- Rough size: 150–300 product lines and 200–400 test lines, about 10–15 tests.

**(c2) Say it in the app.**
- The engine learns, per float column, whether it holds NaN. That takes either an aggregate that reads the whole column at open (a docs/08 cost on the reference file) or a NaN count from the footer (I cannot say whether DuckDB exposes one).
- `describe` carries the engine fact; the shell, as owner, states the consequence.
- Wire: yes (`describe`).
- Saved filters: replay the same.
- Item 105: reworded.
- Class: full (wire; what the user is told about their data).
- Files: engine/src/dataset.rs, kernel/src/skp.rs, protocol, the shell's describe and filter panel, P6 strings.

**(c3) Refuse by name an ordered comparison on a float column.**
- The user loses range filters on float columns.
- Wire: yes, a new `TypeRefusalReason` code.
- Saved filters: they now refuse at reopen, so they replay differently.
- Class: full.
- Not proportionate to an S2.

**(c4) Present NaN as NULL to the predicate** through a substituted relation, with no rewrite of the text. This differs from IEEE on `<>` and NOT, and NaN would then satisfy IS NULL. It trades one mismatch for three and loses pushdown. Listed only.

## 5. Recommendation: (a), with the §3 run before any rewording

- The engine's contract is ADR-021's: an admitted predicate means what `duckdb-expr/0` means in DuckDB, verbatim. On every path that carries a filter, the engine applies one clause.
- Making `>` follow IEEE needs a rewrite. That amends an Accepted ADR on two decisions, and either changes the meaning of every saved filter silently (b1) or adds a dialect to the wire and the project format (b2). Both are far larger than an S2 that item 105 already states.
- The one fact that could make item 105 untrue is N3's statistics case, and only a run settles it.
- If that run shows rows dropped by statistics, the fault changes class (one filter, two results), and it comes back to the advisor.

## 6. Overlap with the containment in flight

Option (a) touches no file. A later rewording of item 105 would touch `KNOWN-LIMITATIONS.md`, which is in §7's list, though not item 104's lines. For the advisor's sight only: (c2) would touch `engine/src/dataset.rs`, also in that list.

## 7. Posture, for (a)

- (a) docs/09: changes nothing.
- (b) Data-plane admission of a consumer under ADR-019 and ADR-020: changes nothing.
- (c) What the page may call, its commands and `capabilities/`: changes nothing.
- (d) Reaches no integration binary.

For comparison:
- Option (b) leaves docs/09's text alone but amends ADR-021. ADR-019/020 are unchanged. The page's commands are unchanged, but `viewport_query`'s dialect value changes under (b2). It reaches the shell app (frontends/shell/src-tauri), `slice-host` (kernel/src/main.rs) and every cargo test binary; it does not reach `publish-bundle`, which carries no filter.
- Option (c1) changes the security boundary the no-function rule's refusal text calls docs/09's. It reaches the same binaries as (b).

## 8. What I cannot say without a run

1. Every operator other than `>`, on this engine (`>=`, `<`, `<=`, `=`, `<>`, BETWEEN, IN, NOT, column against column, arithmetic).
2. Float32 (REAL) and 16-bit floats; the platform lead says they behave the same, which is a lead and not a fact.
3. Infinite values, and whether NaN sorts above +Inf in this engine.
4. Row-group skipping on NaN-free statistics (N3), and whether arrow-rs or other writers put NaN into min/max.
5. Whether a bbox or a LIMIT changes which NaN rows pass, beyond area and count.
6. Main: the only NaN evidence is the run at release/v0.2 7f366ca6.
7. v0.1.0.
8. Whether a double literal such as `1.7976931348623157e308` is admitted, and whether `f > 0 AND f <= <that literal>` leaves NaN out today (it would also leave out +Inf).
9. Whether DuckDB v1.5.5 has any setting for IEEE comparison of NaN.
10. The pushdown cost of the guards in (b), against docs/08.

## 9. Open, for the advisor

- Export and publish never carry the filter. Item 105's comment lists "an export" under "Not covered".
- Item 105 says "every row whose value is NaN". N3 can make that untrue on multi-row-group files, and the §3 run is unordered.
- ADR-021 decision 3 binds any change of NaN semantics to a new dialect string.
- A DuckDB upgrade could change NaN ordering, and so change saved filters' results, with nothing in the engine saying so.
- No admitted way to leave NaN out exists; (c1) is a posture question.
- The platform lead's count for float16 (41 extra rows) rests on a column the engine reports as something else; that belongs to the S3 type-names node.

## Files read (all under D:/wt/read-main-a84e6c93)

- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-…-items-104-and-105.md (whole)
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-48-item-105-nan-under-greater-than-ruled-for-main-a-docs-piece-the-architects-run-2-line-taken.md (whole)
- KNOWN-LIMITATIONS.md (lines 636–642)
- governance/PLAN.yaml (node lines 10844–10860)
- state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md (lines 90–199, 488–599, 825–870, and a NaN search)
- state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md (whole)
- state/consults/gates/2026-12-18-known-limitations-items-104-and-105-on-main-build-reviewer.md (search for N3, lines 289–341)
- state/consults/2026-12-18-platform-run-unusual-column-types.md (NaN search only; a lead)
- engine/src/predicate.rs (lines 60–289, 930–1148, 1240–1340, 1744–1893, 2216–2510, and a symbol search)
- engine/src/stream.rs (lines 900–1029, 1400–1730, and a search)
- engine/src/dataset.rs (`read_parquet_file_only`)
- engine/src/pool.rs (`CONFIGURE_SQL`)
- engine/src (search for WHERE and SET)
- kernel/src/skp.rs (lines 1570–1619 and 2010–2060)
- kernel/src/session_history.rs (lines 680–739, and a search)
- kernel/src/recovery.rs (lines 925–984, and a search)
- kernel/src/publish/mod.rs (lines 480–504, and a search)
- kernel/src/project/file.rs (dialect search)
- kernel/src (search)
- protocol/skp/src/v0/commands.rs (dialect search)
- frontends/shell/src-tauri/src/publish.rs (lines 90–124)
- frontends/shell/src-tauri/src/commands.rs (command search)
- frontends/shell/src/table/tableScope.ts (whole)
- frontends/shell/src/table/tableSource.ts (search)
- frontends/shell/src/workspace/filterClauses.ts (lines 1–85)
- frontends/shell/src/App.tsx (search)
- frontends/shell/src (search for `viewportQuery(`)
- docs/adr/ADR-021-row-filter-on-viewport-query.md (lines 30–99, and a search)
- docs/adr/ADR-006-lineage-undo-side-effects.md (search)
- docs/09_Security_and_Privacy.md (lines 43–62)
- docs/01_Principles.md (lines 1–26)
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md (lines 398–454)
- state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-….md (search for the classes)

REPORT PATH: state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md

No call was refused.
