VERDICT: PASS WITH NOTES — item 90's form at e5b7a081 with Amendment 1; class fits; rulings carried departures 1; disclosures hold 11 of 12; change buildable; no leak between holders holds; boundary kept; ADR changes the one Note; trace covered; tests gaps 3; runs enough; export before and after right; span answers; draft sentences holds 13 of 15; amendments proposed 1; rules untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: main (detached checkout D:/wt/read-main-ae244b33) @ ae244b33082766f27f688eb519a6c933a646f452

Mapped onto AUTONOMY §22: **Correctness**: closed, nothing blocks. **Evidence**: three gaps (E-1 to E-3). None blocks, because each property they cover is held by a code line I read. Amendment 2 below closes them. **Documentation**: five must-fix findings before the merge (Doc-1 to Doc-5) and three notes.

## Checks

**1. The class.** It fits. The planned ADR-021 Note (Amendment 1 item 2) is an ADR amendment under AUTONOMY §21a. The piece also changes which rows a stated guarantee covers (the map's and the export's rows), and it is over §21c's size. ADV-2026-11-16-06 item 2 (a) applies too: an ADR, concurrency (a pooled connection's state), and over 260 lines. So it takes the full form, both form gates and both build gates.

**2. The rulings carried.**
- ADV-2026-12-19-20, items 1 to 5: carried. Route (b) is §2.3 and sight 4. "After the containment" is §11. The name alone is §2.1. The words are the advisor's (§11). S2 and the full form are in the header. The measured run is R6. ADR-017 takes no Note (§3 change 3). Item 3 leaves the covering-fix node unchanged (§11). Item 5's section-6 items are E1, E2, E3 and K2.
- ADV-2026-12-19-16 item 6: carried.
- ADV-2026-12-19-15: carried (D-11).
- ADV-2026-12-19-14 item 3: carried.
- ADV-2026-12-19-14 item 4: **departs on its third test.** The ruling asks for "a cancel during a statement that carries it" (paraphrase). §4 declares that test absent for `AREA_SETTING_SET` and leans on T9, which drives the same `Err(_) => drop(lease)` arm of `stream_inner`'s producer closure, but under `FLOAT_FILTER_SET`. That is finding E-1.
- ADV-2026-12-20-01 items 1 to 6: carried. The Amendment 1 block matches the ruling's fence on reading; I did not hash it. Item 6: R6's rule can be kept (check 10).

**3. The disclosures.** 11 of 12 hold.
- D-1 holds. In `Dataset::build_sql`, every path of the `q.bbox` arm appends the four comparisons, the filter stays leftmost, and `NoCoveringBbox` is raised before the lease. The three product plans use `IndexUse::Off`.
- D-2 holds. In `stream_inner`, `let bbox = q.bbox`; `produce` binds xmax, xmin, ymax, ymin after the path.
- D-3 holds. It matches `FloatFilter`, `Dataset::float_filter`, `prepare_float_filter` and `produce` (the cancel check, then `prepare_float_filter`, then `conn.prepare`).
- D-4 holds. The `Ok(())` arm runs `!float.setting_live.get() || … FLOAT_FILTER_RESET ….is_ok()`, then `release_healthy`, or drops the lease. `Err(_) => drop(lease)`.
- D-5 holds. `CONFIGURE_SQL` holds three settings and no optimizer. The probe's section 7 and the cost run read empty after each RESET.
- D-6 holds. The publish plan is `StreamPlan::for_publish`, ordered `ByIdentityAscending`.
- D-7 holds. Checked in `PublishScope::to_query`, publish-bundle's `ViewportQuery` construction, the operation's `Filter::CoveringBboxIntersects`, and `Filter::to_json`'s `covering-bbox-intersects`.
- D-8 holds. `GeometryMode::RowsWithBounds` writes bounds "as given; they are not checked"; `row_group_rows` and `encode_point` are pub.
- D-9 holds. Checked in trace.rs.
- D-10 holds against the deciding probe. Its NANIDS line for N with statistics_propagation alone delivered none; with no setting it delivered [1].
- D-11 holds against the cost run's TABLE and MEASUREMENT 3: the figures, the Setting words, 13 groups each, and F's scan filters and 25,108 rows equal D's.
- D-12: cannot say. It is a reading, consistent with the probe's section 8 (statistics_propagation acts at plan time, filter_pushdown is the scan-time skip). No code of this repository decides it.

**4. The change.** It can be built as written, in `produce`'s order. The cancel check runs first, so a stream cancelled before it starts makes no SET. Then `prepare_float_filter` (with the new `area` arm), then `conn.prepare`.
- §2.2: `area = q.bbox.is_some()` is taken from the same `q` that opens `build_sql`'s arm and fills `produce`'s bbox, so the setting and the comparisons cannot part.
- §2.3, cases (a) to (d): each is a local branch of `prepare_float_filter`. Case (c) goes in the early-return branch; case (d) replaces the step-4 RESET.
- Amendment 1 item 1: an error of case (c) is `classify(cancel, AREA_SETTING_PHASE, …)` followed by `?`, so `setting_live` is never set, `produce` returns `Err`, and the closure drops the lease. `classify` gives `Cancelled` first, so a cancel during that SET is reported as a cancel. The message is "area setting: <DuckDB's text>", an engine fact.
- Can the setting reach another holder? No, on every path:
  - completion: the RESET runs, then `release_healthy`;
  - a failed RESET: drop;
  - an error: drop;
  - a cancel before the first batch: either before the SET, or `Guarded::Cancelled` and drop;
  - a cancel after the first batch: drop;
  - a failed SET in case (c): drop;
  - a failed step-4 SET: the two names stay live, `setting_live` stays set, the RESET follows;
  - a spawn failure: the closure is dropped and the lease discarded;
  - an unwinding producer: `Lease`'s `Drop` discards.
- A statement with an area and a float filter runs under the right text. A column holding NaN gives the two names. A column learned or known to hold none gives `AREA_SETTING_SET`.
- §2.7's In list is complete. The only product callers of `stream_*` are `open_engine_stream` (kernel/src/lib.rs, which `SkpHost::viewport_query` and `create_from_raw_params` call) and `run_inner` (which `publish_unguarded` and `boundary::execute` reach through `publish_prepared`). The shell makes no other area query: commands.rs has only `viewport_query`, and publish.rs has only `to_query`. Examples and benches call no stream. The engine's other covering SQL (index builds, `covering_statistics`, `covering_sample`, layout.rs) carries no area and is in Out 2.

**5. Concurrency and ADR-006.**
- The stream stays class 1. The setting is connection-local, made and undone inside one lease.
- The export stays an approval-gated side effect: `boundary::execute` is unchanged and no shell file is touched.
- Leaks: a `Lease` moves its connection out of the pool, so two holders never share one. Each physical connection is its own in-memory database (`ConnectionPool::configure_new` calls `Connection::open_in_memory`), so even a database-wide `disabled_optimizers` cannot reach a concurrent stream. A connection returns to `idle` only through `release_healthy`, after a successful RESET.
- Nothing new is shared: `area` is a per-stream bool. The NaN facts are the existing Mutex, and a fact only ever goes from absent to known.

**6. The boundary, the wire and ADR-021.**
- Product code changes in engine/src/stream.rs only, so docs/02's module map and docs/10's split are kept. There is no SKP, MCP, data-plane, project-format or ticket change.
- `viewport_query` keeps its shape and dialect.
- ADR-021 decision 3 (one dialect), decision 4 (`build_sql` and the WHERE string are untouched) and decision 6 (admission is untouched) stand, as §2.5 says.
- Amendment 1 item 2's further Note is the only ADR change, and it is needed. Note 2026-12-19 item 2's sentence (quoted byte-for-byte at §3 change 4, checked) becomes untrue for a statement with an area.
- ADR-017 needs nothing: §12 is scoped to "the same publisher binary", and §8's `covering-bbox-intersects` is only made truer.

**7. The trace.** The docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE` speak only of a float filter. After the change they leave out the SET on every stream with an area, and §2.4 covers all three. `PRODUCER_FINISHED` and `SPAN_LEASE_TO_FIRST_ROW` stay true. Covered. One gap lies outside trace.rs: some engine/src/stream.rs doc comments go untrue (Doc-1).

**8. The tests.**
- Red on main: E1, E2, E4, K1 and K2 can be red on main by the reading. U2 compiles on main (it names no new item), and is red on (c) and on (d)'s NaN-free column. U3, E3, E5 and K3 are green on main.
- Mutations: M1 to M7 are each caught by the tests named. M5 also turns U2 red, since U2 reads whether the undo is owed; the row omits it (Doc-3).
- Gaps:
  - E-1: there is no cancel test under `AREA_SETTING_SET` (check 2).
  - E-2: Amendment 1 item 1's declaration says the case (c) SET error has no test. A unit test can reach it with no test-only path: run `SET lock_configuration = true` on a leased connection, then call `prepare_float_filter`, the product function U2 already calls. This is my reading of DuckDB, not run.
  - E-3: K3 has no mutation and is not on the declared list. M6 leaves its rows unchanged, because a statement with no area has no comparisons.

**9. Predictions, invalidators and block-on-sight.**
- Each prediction is testable or recordable. Sights 10 and 11 as Amendment 1 rewords them are checkable by diff.
- Falsification's third clause (no connection back to the pool without its RESET) has test evidence on the completion path only (U3). E-1 adds the cancel path.
- A K3 result against its prediction, or K2 green on main, goes to the advisor (invalidator 2 covers K2; nothing covers K3). Nothing carries it to the human, though draft item 4 promises that it comes back (Doc-4).

**10. The runs.** R1 to R6 are enough for the claims. One gap: §5's "every existing test's outcome" covers the frontends/shell/src-tauri Rust tests, which link the change (posture (d)), and no R-run names them (Doc-5). R6's rule can be kept as ADV-2026-12-20-01 item 6 has it: the whole report goes to the advisor before the build gates. R6's harness cannot import `FileId::S` or `ViewId::FarQuarter`, which are private to first_batch_factorial.rs's own test crate, so it rebuilds the path and the extent (note N2).

**11. The cost and the export.**
- No docs/08 claim. §3's cost words match ADV-2026-12-19-16 item 1 and D-11.
- Change 2's "before" and "after" are right by my reading of `build_sql` and `produce` with D-12, for the area, no filter and ORDER BY of `stream_for_publish`.
- What K2 and K3 can show: K2 shows the "carried though not held" case before and after. K3 shows the Whole dataset. Neither shows "left out though held" or a largest-value NaN through an export; those rest on the reading (E1 and E3 cover them on the engine stream).
- Edge (note N3): "every other feature's stored smallest x" should read "every other stored smallest x that is a number", since a second NaN is left out of the statistics.
- The last bullet is untrue for publish-bundle given `--limit` (Doc-2).

**12. The ceilings.**
- engine/src/stream.rs at 450 holds the constant, the phase word, the field, the branch, the doc lines and U1 to U3 (and U4 and U5 if adopted).
- trace.rs at 12 holds only if the clauses go in as new lines and no existing doc line is rewrapped. A changed line counts twice. Amendment 2 item 5 says so.
- `KNOWN-LIMITATIONS.md` at 12 for both items 90 and 105 is tight. Item 90 is a heading, a paragraph, a source line and a comment, and each changed line counts twice. An overrun is class 8; I note it only (N1).
- ADR-021 at 10, appended lines only, is enough for one Note.
- The total is 2,504 over 8 files, consistent with the table.

**13. The span check** answers the form's section. Open PRs: none. It finds 23 branch hits, all from release/v0.2 or the stale `cut/b1-close-nul-names`. I see no hit the record misreads.

**14. §11.** Complete, and in an order that can be kept: form, Amendment 1, span check, draft filed, form gates, build, R1 to R6, the advisor on R6, the advisor's KL 90/105 words and ADR-021 Note on the branch (Amendment 1 items 2 and 3), build gates, the human's answer, merge. The order of release/v0.2's eventual merge into main against this piece is not named. Both touch stream.rs, trace.rs and KL, so that merge will conflict; the span check records it.

**15. The three rules** (lines 20 to 22): untouched. No shell file changes. The export's row-scope sentence (`row_scope_sentence`) and its button are unchanged, and only which features the extent's comparison admits changes.

**16. The draft ADV-2026-12-20-02** (items 1 to 4, 15 sentences, identified by position; my summaries are paraphrase):
- 1, lead ("I take the change … as the form declares it"): holds.
- 1, bullet 1 (the file in question): holds.
- 1, bullet 2, sentence 1 (today: carried though not held, or left out though held): holds (the reading, file N, `build_sql`).
- 1, bullet 2, sentence 2 (depends on the view, the other stored values, the other features): holds (the reading).
- 1, bullet 3 (after: never carried, whatever the view): holds as planned (H1; E1 and K2 test it).
- 1, bullet 4, sentence 1 (largest x or y as today): holds (D-12; E3 guards it).
- 1, bullet 4, sentence 2 (a later piece): holds (ADV-2026-12-19-20 item 2 point 3).
- 1, bullet 5 (Whole dataset carries every such feature, before and after): holds (`ViewportQuery::all()` has no WHERE).
- 1, bullet 6 (publish-bundle maps to the two exports): **untrue** given `--limit`, which publish-bundle accepts and `build_sql` appends after the identity order. My words, exact: `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset; given `--limit` as well, it carries at most that many features, the lowest ids first, in either case.
  Each clause checked against the code:
  - with `--bbox`: publish-bundle builds `bbox: Some`, `bbox_crs: None`, `filter: None` → `build_sql`'s area arm;
  - without it: `bbox: None` → no WHERE;
  - "at most that many features": `LIMIT n`;
  - "the lowest ids first": `ORDER BY <source column> ASC`, from `StreamPlan::for_publish`'s `ByIdentityAscending`.
  These are not the human's words; the form's §3 change 2 carries the same sentence (Doc-2).
- 2, sentence 1 (nothing in the app says so): holds (no shell change; KL item 90).
- 2, sentence 2 (KL says it, advisor's words): holds (§11).
- 3 (two bundles, same record, different features): holds (D-7; ADR-017 §8 and §12).
- 4, sentence 1 (read from code; no export run): holds.
- 4, sentence 2 (the tests run one): holds. K2 and K3 run `publish_unguarded`, the kernel function the app's export reaches through `boundary::execute`; the app itself is not run.
- 4, sentence 3 (if they show otherwise, back to me before merge): **cannot say**. No step of the form sends a contrary K2 or K3 result to the human, and K3 has no invalidator. My words, exact: If they show otherwise, the build stops and it comes back to me before the piece merges.
  This holds once Amendment 2 item 6 is appended: K2 green on main is invalidator 2, K3 red is the new invalidator 8, each stops the build, and the advisor brings it to the human before the merge. This is the draft's wording for the human's approval, so under ADV-2026-12-20-01 item 5 it goes to the advisor at once.

**17. Posture** (§9):
Posture (a) changes nothing: `AREA_SETTING_SET` and the RESET are engine constants no caller text reaches; the docs/09 predicate-admission path and `CONFIGURE_SQL` (autoinstall and autoload off) are untouched.
Posture (b) changes nothing: no ticket, frame or field; ADR-019 tickets and ADR-020 origin admission are untouched.
Posture (c) changes nothing: no file under frontends/shell; `viewport_query` and the export command keep their shapes, capabilities/ is untouched, only rows differ.
Posture (d) §9's list is complete. It names the shell app (tiles and the Current-view export), slice-host on its raw path with bbox and bbox CRS, publish-bundle with `--bbox`, the examples time-open, verify-bundle and make-fixture linking it without taking it, and the engine, kernel and shell test binaries. protocol/transport-bakeoff and renderer do not depend on the engine.

## Findings

- **E-1 (Evidence, does not block).** The cancel test under `AREA_SETTING_SET` is missing: a departure from ADV-2026-12-19-14 item 4 as the form's Authority cites it. The property is held by `stream_inner`'s `Err(_) => drop(lease)`, the same arm T9 drives. Amendment 2 item 1.
- **E-2 (Evidence, does not block).** The case (c) SET error can be reached by a unit test through `prepare_float_filter` on a connection with `lock_configuration` set; the declaration's reason does not exclude that. The behaviour is held by `?` in `prepare_float_filter` and D-4's drop. Amendment 2 item 2, with a stop if DuckDB does not refuse.
- **E-3 (Evidence, does not block).** K3 has no mutation and no declaration (template §4, AUTONOMY §14). Amendment 2 item 3 (class 4).
- **Doc-1 (must fix).** Doc comments in engine/src/stream.rs go untrue for a statement with an area, and §2.4 does not list them: the doc of `prepare_float_filter`, the doc of `Dataset::float_filter`, and those of `FloatFilter`, `setting_live` and `FLOAT_FILTER_SET`/`RESET`, which now also cover the area setting's undo. Byte-copied from engine/src/stream.rs at ae244b33:
```
/// Steps 2 to 4 of the producer's float-filter order (section 2.4): the SET when a named float
/// column's fact is true or not yet known, the check of each column not yet known, and the RESET
/// when every named column is now known to hold no NaN. A failed RESET leaves the setting live.
```
```
    /// The float columns `q`'s filter names, with this dataset's NaN facts (section 2.2). A name the
    /// file schema does not hold counts as a float column, which fails closed: its check fails at
    /// bind and the stream ends with the check's error. No filter, or a filter naming no float
    /// column, gives an empty `columns` and today's path.
```
  Amendment 2 item 5.
- **Doc-2 (must fix; Correctness if read as a guarantee, closed by these words).** §3 change 2's last bullet, the same sentence as draft item 1 bullet 6, is untrue with `--limit`. Amendment 2 item 7.
- **Doc-3 (must fix).** M5's row should name U2 too. Amendment 2 item 3.
- **Doc-4 (must fix).** There is no route from a contrary K2 or K3 result to the human, and no K3 invalidator. Amendment 2 item 6.
- **Doc-5 (must fix).** No R-run names the shell crate's Rust tests. Amendment 2 item 4.
- **N1 (note).** The KL ceiling of 12 for both items is tight; an overrun is class 8.
- **N2 (note).** R6's harness rebuilds S's path and the far-quarter extent; it cannot import the private `FileId` and `ViewId`. Amendment 2 item 8.
- **N3 (note).** Change 2's "before" condition has an edge where two features hold NaN. It is a reading, and the human's draft does not carry it; no amendment.

## Amendment proposed (exact text, appended after Amendment 1; for the advisor before any commit, ADV-2026-11-27-10 item 2)

```text
### Amendment 2

Made after the architect's form gate, attempt 1, was read (`state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect.md`), and before any code: a gate's findings are its results, so this is a post-result amendment (class 1); item 3 is also class 4. No build, run or mutation outcome has been seen. The words are the architect's, for the advisor's ruling; none is the human's.

1. §4, engine unit tests, adds U4 `a_cancelled_area_stream_never_returns_its_connection`: the containment's T9 with an area and no filter in place of its filter, on a file giving more than `MAX_QUEUED_BATCHES` + 2 batches in the area; the first batch arrives, the cancel, the terminal `Cancelled`; the next `Admission` lease has another physical id and `disabled_optimizers` reads empty. Main: green (a guard; ADV-2026-12-19-14 item 4's third test, for this setting). Mutation M8: the `Err` arm of `stream_inner`'s producer closure runs `FLOAT_FILTER_RESET` and `release_healthy` when `setting_live` is set; U4 red. §4's third bullet under "Declared without a mutation or a test" is withdrawn.

2. §4, engine unit tests, adds U5 `an_area_setting_that_fails_ends_the_stream_with_its_phase_word`: on a fresh `Admission` lease whose connection has run `SET lock_configuration = true`, `prepare_float_filter` with a `FloatFilter` from `Dataset::float_filter` for an area query with no filter returns `EngineError::Query` whose text begins `area setting: `, and `setting_live` reads false; the lease is then dropped, which discards it. Main: red (it names no new item). Mutation M9: case (c)'s SET error carries `FLOAT_FILTER_SETTING_PHASE`; U5 red. If the bundled DuckDB does not refuse the SET after `lock_configuration`, the worker writes no U5, records that in the PR body, and §4's first bullet under "Declared without a mutation or a test" stands as Amendment 1 item 1 has it; otherwise that bullet is withdrawn.

3. §4, Mutations: M5's row reads "U3, U2". K3 joins "Declared without a mutation or a test" as a guard: no mutation inside §2's change reaches a statement with no area but M6, under which that statement has no comparisons and K3's rows do not change.

4. §6, R3: §5's "every existing test's outcome" covers the Rust tests of frontends/shell/src-tauri, which link the change (§9 (d)); their evidence is the branch's CI run, named by run id in the PR body beside R3.

5. §2.4's list also takes, in engine/src/stream.rs, the doc comments of `prepare_float_filter`, `Dataset::float_filter`, `FloatFilter` and its `setting_live`, and `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET`, each made true for a statement with an area; comment and doc-comment lines only, read for truth by the build gates. In engine/src/trace.rs each clause is added as new lines and no existing doc line is rewrapped (§7's 12).

6. §5 gains invalidator 8: K3 red, on main or after. Invalidator 2's K2 case and invalidator 8 each stop the build and go to the advisor, who brings them to the human before the merge, since §3, change 2's "before" is what the human is asked to take.

7. §3, change 2's last bullet reads: `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset; given `--limit` as well, it carries at most that many features, the lowest ids first, in either case.

8. §6, R6: the harness opens S at the path `FileId::S` names in kernel/tests/first_batch_factorial.rs and uses the extent `ViewId::FarQuarter` gives there, rebuilt in the harness since both are private to that test file; S's size and sha256 are compared with the cost run's S as §6 has it.
```

## Files read
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md (whole).
- Rulings, whole: ADV-2026-12-20-01, ADV-2026-12-19-20, ADV-2026-12-19-16, ADV-2026-12-19-14, ADV-2026-12-19-15. By search: ADV-2026-11-16-06 item 2 (a); the 2026-11-13 grant directive, item 2.
- The draft ADV-2026-12-20-02 (whole); the span check (whole).
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md: N's plans, sections 7 and 8, the NANIDS lines (part).
- state/consults/2026-12-19-nan-containment-cost-run-tester-report.md: THE AREA AND THE STATEMENTS, ENGINE CHECKS, TABLE, MEASUREMENT 3, the current_setting lines (part).
- engine/src/stream.rs: the stream entry points to `stream_inner`, `float_filter`, `build_sql`, the constants, `FloatFilter`, `prepare_float_filter`, `check_nan`, `produce` up to the batch loop, `classify`, `StreamPlan::for_publish`, and the `nan_filter` tests T9 to T12 with their helpers (part).
- engine/src/pool.rs: `CONFIGURE_SQL`, `configure_connection`, `acquire`, `configure_new`, `return_healthy`, `discard`, `Lease`, `release_healthy`, `Drop`, `verify` (part).
- engine/src/trace.rs: the event and span docs (part).
- engine/src/dataset.rs: the function list and `judge_covering` (part).
- engine/src/fixture.rs: `GeometryMode` (part).
- engine/tests/nan_filter_rows.rs: the helpers and T2 to T5 (part).
- kernel/src/lib.rs: `open_engine_stream`, the factory, `create_from_raw_params` (part).
- kernel/src/skp.rs: `build_viewport_query` (part).
- kernel/src/publish/mod.rs: `publish_unguarded` to the start of `run_inner`, and the operation's filter (part).
- kernel/src/bundle/mod.rs: `Filter` (part).
- kernel/src/bin/publish-bundle.rs: the query construction (part).
- kernel/tests/nan_filter_rows_skp.rs (part); kernel/tests/first_batch_factorial.rs (by search).
- frontends/shell/src-tauri/src/publish.rs: `PublishScope`, `to_query`, `row_scope_sentence` (part); commands.rs (by search).
- KNOWN-LIMITATIONS.md items 90 and 105.
- docs/adr/ADR-021: Status, Context, Decision, Consequences, "What this ADR does not decide", Open, and the Notes of 2026-11-06 to 2026-12-19.
- ADR-017 §8 and §12; the Status lines of ADR-006, ADR-019 and ADR-020 (by search).
- docs/09 (whole); docs/08 "Performance budgets"; docs/01 (by headings); docs/10 (by headings).
- governance/AUTONOMY.md §21 to §21d.
- docs/PREREGISTRATION-TEMPLATE.md: the full form, the classes, the Round 25 additions.
- Lines 18 to 23 of the 2026-12-17 design-direction directive.
- Cargo.toml dependency lines across the workspace (by search).
- Not read: engine/src/cancel.rs beyond `produce`'s calls; docs/02; ADR-006's body.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's form-gate hand-back, attempt 1, whole as it arrived, its lines without the two-space indent the message frame adds (25531 bytes, sha256 0c12163e85b9337dec9098b2f3fcca3958f20062d509770c42b21d4d6d300e5b). The architect a23e41bff3a69451d, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T02:25:51Z to 2026-12-20T02:37:43Z; no call names the main checkout. It read main at ae244b33082766f27f688eb519a6c933a646f452 in a read checkout: the form as committed at e5b7a081e6bcf6ee42bf2c3be866a1c50174f2a8 with Amendment 1 at 348d1fe9c85f83de3ed0bad0c799c4f72f2000a1. Its two marks on the advisor's draft ADV-2026-12-20-02 (item 1 bullet 6 untrue, item 4 sentence 3 cannot say) went to the advisor at once (ADV-2026-12-20-01 item 5). Its proposed Amendment 2 goes to the advisor whole, beside the reviewer's, before any commit (ADV-2026-11-27-10 item 2).*
