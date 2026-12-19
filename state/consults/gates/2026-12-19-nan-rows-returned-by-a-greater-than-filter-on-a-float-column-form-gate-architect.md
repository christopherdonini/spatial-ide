VERDICT: FAIL — the NaN containment form at 19efcae9 with Amendment 1; class fits; rulings carried yes; disclosures hold 15 of 17; change buildable; no leak between holders holds; boundary kept; decision 3 yes; trace covered; tests gaps 3; runs enough; span answers; amendments proposed 1; rules untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list not complete; check's statement changes nothing — reviewed: detached checkout of main @ b0135594f536f04ceee171864431eebc7df06edf (D:/wt/read-main-b0135594)

The FAIL rests on two Evidence findings, E1 and E2. Both are fixed by one appended amendment before any code (Amendment 2, given in full below). No finding is a Correctness defect in the planned code.

## Checks

**1. Class: fits.** The piece needs the full form and both gates for four reasons:
- It changes rows a filter returns and a pooled lease's state, which is concurrency (ADV-2026-11-16-06 (a)).
- It is over 260 lines.
- It appends a Note to ADR-021 (AUTONOMY §21a).
- Its user-visible behaviour change and size put it past §21c's bound.

The §21b single-gate route is not available.

**2. Rulings carried: yes.**
- **ADV-2026-12-19-19:**
  - Item 1 is the form's content.
  - Item 2, points 1 to 10, are carried in §2.3, §11, §2.6, §2.7, §3, §6 and §2.9. I checked the three phase words in §2.6 against point 5: they are byte-equal.
  - Item 3's two additions are in §1 and §6.
  - Item 4: the cost figures appear only in §0, D-17.
  - Item 5 is in §9.
- **ADV-2026-12-19-16:**
  - Items 2 and 3 are in §3 and §2.3.
  - Item 4 is in §6, with ADV-19 point 4's refinement: the NaN-holding file is in filter-witness mode on the reference geometry spec.
  - Item 5 is in §11.
- **ADV-2026-12-19-14:** item 1 is in D-14 and §2.1; item 3 is in §2.10 and §11; item 4 is covered by T3, T9 and T10.
- **ADV-2026-12-19-10:**
  - Items 1 and 4 are in §2 and §2.10, narrowed per ADV-16. T1 is the name tripwire and M1 removes the setting.
  - Item 5 is in §3 and §9; item 6 in §3 (change 1) and §11; item 7 in §3 (change 3); item 8 in Out-of-scope and §8 (sight 1).
- **ADV-2026-12-19-22, items 1 to 5:** carried by Amendment 1, items 1 to 4. The amendment is appended after an empty line, beginning with `## Amendments`. It matches the fence by eye; the byte check is the custodian's script.

There is one internal tension, not a departure from a ruling: Amendment 1 item 1's failed-RESET path conflicts with §5's falsification bullet 2 and §8's sight 4. See finding D2.

**3. Disclosures: 15 of 17 hold.**
- **D-1 to D-13 hold by symbol:**
  - `Dataset::build_sql` and `produce` in engine/src/stream.rs.
  - `stream_inner`'s producer closure: `produce`, then `thread_cancel.detach()`, then `Ok(()) => lease.release_healthy()` or `Err(_) => drop(lease)`, with no `Dataset` captured.
  - `Lease`'s `Drop`, `release_healthy` and `verify` in engine/src/pool.rs.
  - `configure_new` (`Connection::open_in_memory`), `acquire` with one idle `Vec`, and `MAX_STREAM_CONNECTIONS = 4`.
  - `classify`, `flush`, `referenced_columns` and `duckdb_type_name` (Float64 to DOUBLE, Float32 to REAL).
  - `preflight_pinless_parts`, which refuses `query.filter.is_some()`.
  - `CONFIGURE_SQL` and its doc, and `trace::mark` and `SPAN_STATEMENT_PREPARE`'s doc.
  - `quote_ident`; `pin`, a `Mutex::new(None)` in `open_inner`'s `Ok(Self { .. })`.
  - `FILTER_WITNESS_F32` and `FILTER_WITNESS_F64`, each holding one NaN; `area_for` and `F32_VALUES`.
- **D-14 holds against the deciding probe:**
  - Its section 7's `AGG way=both: ... equal_A=57 equal_IEEE=34` and the nine empty `current_setting` lines.
  - Its section 8 on single names.
  - File C's statistics show min=none and max=none.
- **D-15 holds:** the statistics probe report's line "stats hold NaN no".
- **D-16: cannot say.** It rests on the wide decimal's form and an unmerged branch, not on code at this commit.
- **D-17: the figures hold** against the cost run's TABLE and MEASUREMENT 3. **The column label does not hold** (finding E2): the report's plan figures are the scan operator's output rows, and the report says the plans name no row group.
- **Hypotheses H1 to H3** each carry a discriminator: T6, T5 and T1's control.

**4. The change: buildable as written, in `produce`'s order.**
- Steps 2 to 4 (SET, then the guarded check, then the conditional RESET) fit between the pre-prepare cancel check and `conn.prepare`.
- The undo fits in the closure's `Ok` arm after `detach()` and before `release_healthy()`. `Lease::connection` is `pub(crate)` and the lease is moved into the closure.

Leak, path by path. The setting cannot reach another holder:
- **Completion:** the RESET runs; if it fails, the lease is dropped, which discards the connection.
- **Error, cancel before or after the first batch, or a lost consumer:** `Err`, so the lease is dropped.
- **Spawn failure:** the closure is dropped and the lease with it.
- **Unwind:** `Lease`'s `Drop` discards.
- **Failed RESET at step 4:** safe only if the closure's undo is keyed on "SET made and not undone" (Amendment 1 item 1). §2.4 does not say how `produce` tells the closure; Amendment 2 item 2 fixes the trigger.

Each pooled connection is its own in-memory database, so a global-scoped SET stays on that connection.

§2.3's fact:
- It is stored once per open `Dataset`, behind an `Arc`, by name.
- A cancel during the check gives `Guarded::Err`, which `classify` turns into `Cancelled`, or `Guarded::Cancelled` at the guard's step 4. Nothing is stored and the lease is discarded, provided the store happens on `Guarded::Ok` only. T12 as written cannot show that (E1).

§2.10:
- The Out list covers every DuckDB statement site in engine/src outside the stream: the `.prepare(`, `query_row(`, `execute_batch(` sites in dataset.rs, index.rs, rowgroup.rs, layout.rs, predicate.rs and pool.rs. The remaining sites are test code.
- `Dataset::stream`, which wraps `stream_with_cancel`, is not named but is in scope by construction.
- Item 90's one declared fact is right: only rows whose stored box holds NaN can change, since statistics pruning is sound for finite values. It also holds in Amendment 1 item 1's failed-RESET case (D2).

**5. Concurrency and ADR-006.**
- A stream stays a class 1 pure read. The SET and RESET act on an engine resource, not on the workspace.
- No leak between holders under any interleaving the pool allows: leases are exclusive and the setting is per connection.
- **New shared state: yes.** The NaN map is behind an `Arc` and, on the `pin` precedent, a `Mutex`. The form names the state but not the rule that its lock is never held across a statement (Amendment 2 item 2). There is no new wait, and pool.rs is unchanged.

**6. Boundary: kept.** The change is engine-only in product code (docs/02, docs/10). There is no control-plane, data-plane, SKP or MCP change, and `viewport_query` keeps its shape and dialect.

**ADR-021 decision 3: yes, I read it as §3 does.** My reasons:
- Decision 3 guards against silently changing what `duckdb-expr/0` means.
- The text and decision 4's WHERE string are untouched.
- The piece makes DuckDB's own ordering of the same expression hold where statistics pruning contradicted it.
- The change is declared, not silent: §3 change 1, the Note and item 105.

**7. Trace: covered.**
- `SPAN_STATEMENT_PREPARE`'s doc ("`conn.prepare()` plus the pre-prepare cancellation check", paraphrase) becomes incomplete for in-scope streams. Amendment 1 item 2's clause covers it.
- Two other docs in engine/src/trace.rs become untrue, and the amendment's general clause covers them without naming them:
  - `PRODUCER_STARTED`'s doc calls the span `conn.prepare()`'s own cost.
  - `SQL_PREPARED`'s doc says what `conn.prepare()` costs is settled by that span.
- In stream.rs, two comments in `produce` name that span: the one above the `PRODUCER_STARTED` mark and the one below the `SQL_PREPARED` mark. §2.7 says "comment", singular.
- Amendment 2 item 8 names all four.

**8. Tests: 3 gaps.**
- T1 to T11 and K1 test what their names say. K1's shape holds by `generate`: ids start at 0, so with `row_group_rows` 2 the group of ids 4 and 5 holds -inf and NaN, and its stored largest value is -inf.
- The red-first claims can be red on main. Per the probe, the engine check equalled the unset statement in 47 of 47, and 14 S cases differ from A.
- M1 to M9 are each caught as named:
  - M2 and M3 by the probe's S2 and S1 rows.
  - M5 by T9, which is deterministic because the terminal is sent after the lease decision (`next_into` reads the producer's terminal). It depends on `verify` passing after an interrupt; R4 observes that.

The gaps:
- **(E1) T12 tests only the harmless direction.** On a NaN-free file, "absent or false" passes when a cancelled or failed check is wrongly stored as no-NaN. That wrong store is the harmful one: later streams then skip the setting. No mutation covers it. T12 is also not shown to land its cancel inside the check.
- **(D3) Step 4's RESET has no test or mutation and is not declared.**
- **(D4) T9 and T10 cannot be observed green on main** in the same test module as T1, T6, T11 and T12, which do not compile there. R2 needs a procedure.

The "Declared without a mutation or a test" list, with Amendment 1's addition, declares nothing a product seam reaches.

**9. Predictions, invalidators and block-on-sight: testable or recordable,** with two exceptions:
- §5's falsification bullet 2 is not observable by any test and is contradicted by Amendment 1 item 1's path, as is §8's sight 4 (D2).
- Invalidator 6 cannot fire: the filter-witness `f64` column holds NaN in every seventh row at any size.

Amendment 1 item 2's sight can be checked from the diff.

**10. Runs: enough.**
- R6's S′ text `area > 4980.356077036669` was admitted through `AdmittedPredicate::admit` in the cost run's own harness at c9f2e354.
- `"f64" > 1` can be admitted by my reading of `admit`:
  - The quoted identifier parses to the column name `f64`.
  - `namespace_admit` matches it exactly to a Float64 field.
  - The probe admitted `f > 0` on DOUBLE.
  - Amendment 1 item 3 stops the run if admission refuses it.
- The trace split brackets the prepare together with the setting and the check, as §6 says.
- No run is missing beyond D4's R2 procedure.

**11. Cost and accepted risk.** The accepted risk is declared in the committed form, before R6. There is no docs/08 claim. One measurement claim is unsupported (E2): §3's contrast that the unset statement "read only the area's rows" (verbatim, byte-copied from the form's §3).

**12. Ceilings.** The ceilings match §2 and §4 in files.
- engine/src/stream.rs at 300 is tight. My estimate is about 125 code and comment lines plus about 225 for six unit tests and a parquet-writing helper.
- engine/tests/nan_filter_cost.rs at 300 is tight against the cost run's harness size.
- trace.rs at 12 is enough for three doc clauses.
- An overrun is class 8; Amendment 2 raises stream.rs by the lines it adds.

**13. Span checks: they answer** the form's section and Amendment 1 item 4. I see no hit that a record misreads. PR 457 was not open at the first check but its branch was read in step 3a. ADV-2026-12-19-21's comment commit is confined to the dataset source.

**14. §11: complete and keepable.**
- The order is: form, span check, form gates, the wide decimal's merge, the build, R1 to R6, the advisor on R6, the advisor's words for items 105 and 90 and the ADR-021 Note, the build gates, the merge.
- `release/v0.2`'s merge into main touches three §7 files and is checked when it comes (Amendment 1 item 4).

**15. Three rules: untouched.** No shell code changes and no operation or button is added. Lines 20 to 22 concern button-side record counts, scrolling and tool opening.

**16. Posture**
- Posture (a): changes nothing — docs/09's Predicate admission section governs the admission parser and its no-runtime-fetch property. The SET and RESET are engine constants. Admission's stages, the allowlist and `CONFIGURE_SQL` are untouched.
- Posture (b): changes nothing — no ticket, frame, field or origin rule of ADR-019 or ADR-020 is touched.
- Posture (c): changes nothing — no command, no capabilities/ file, and `viewport_query`'s shape and dialect are the same.
- Posture (d): §9's list is not complete. The shell app (frontends/shell/src-tauri) takes the path through `viewport_query` with a filter. `slice-host` (kernel/src/main.rs) runs `stream_inner` but cannot make the setting or the check, because `StreamParams` in kernel/src/params.rs has no row filter. `publish-bundle`, kernel/examples/time-open.rs, kernel/examples/verify-bundle.rs and engine/examples/make-fixture.rs link the code without taking it; the form omits the engine example. Every cargo integration-test binary of the engine, the kernel and src-tauri is reached.

**17. The check's statement.**
The check's statement: changes nothing. docs/09's section says the admission parser is statically linked and that admission performs no runtime extension fetch. The check is not admission. It carries no caller text, only a field name that `namespace_admit` matched byte-equal to `file_schema`, wrapped by `quote_ident`, which doubles any quote. It runs on the stream lease of a connection whose `CONFIGURE_SQL` turns autoload and autoinstall off, so an `isnan` that is not compiled in fails at bind and is never fetched. The no-function-call allowlist binds caller predicates, and the engine's own statement is not one.

## Findings

These are mapped to AUTONOMY §22's three verdicts.

**Correctness:** none.

**Evidence (blocking):**
- **E1. T12 cannot fail on the harmful store** (§4 T12, §2.3 "When it is stored", §5 falsification bullet 4). Its NaN-free file makes "stored false after a cancel" indistinguishable from the truth, and nothing makes its cancel land inside the check. There is no mutation for a cancelled or failed check stored as no-NaN. The fix is Amendment 2 item 1, which follows the `run_scan_hook` precedent in `run_identity_scan` and `SpatialIndex::build_observed`.
- **E2. A measurement claim the evidence does not support** (§0 D-17's column header; §3's third cost bullet). The cost run's plan figures are rows leaving the scan operator. For A they are the area-and-filter rows (12,494), not the area's rows (25,108). The report states the plans name no row group, so "read only" is not shown. The fix is Amendment 2 item 6, whose clauses I checked against the report's MEASUREMENT 3: B, C and E show 100,000 rows and no `Filters:` block in the scan; A shows the area and filter in `Filters:` and 12,494 rows; ROWGROUP-LINE reads `not shown`.

**Documentation (must-fix before the merge, no re-gate):**
- **D1.** §9 posture (d)'s list: slice-host does not take the setting path, and engine/examples/make-fixture.rs is missing (Amendment 2 item 7).
- **D2.** §5's falsification bullet 2 and §8's sight 4 contradict Amendment 1 item 1's failed-RESET path (Amendment 2 item 4).
- **D3.** Step 4's RESET is neither tested nor declared (Amendment 2 item 3).
- **D4.** R2 has no procedure for T9 and T10 beside tests that do not compile on main (Amendment 2 item 5).
- **D5 (Architecture, non-blocking).** §2.4 leaves three things unstated (Amendment 2 item 2):
  - the undo's trigger;
  - that the map's lock is never held across a statement;
  - that the check's result is drained, which is `read_kv_metadata`'s and `probe_schema`'s discipline.
- **D6.** Amendment 1 item 2 does not name the trace docs it reaches (Amendment 2 item 8).
- **D7.** Ceiling pressure on stream.rs (Amendment 2 item 9).
- **D8 (note).** The form's section order departs from docs/PREREGISTRATION-TEMPLATE.md: §3 is not "Fixtures / corpus", amendments are not §10, and §9 names no Operator row. "The app is not run" is declared in §5. No fix is required beyond awareness.

None of these sentences is the human's wording.

## Amendment proposed (append after Amendment 1, exact text; it goes to the advisor first)

```

### Amendment 2

Made before any code, on the architect's form gate of 2026-12-19, attempt 1; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings are the gate's; none is a ruling.

1. T12, the harmful direction. T12 keeps its name and its stream-level assertions, and gains a part on the check itself: on a file whose filter column holds NaN, the private function that runs the check of §2.3 and stores its result is called on the test's own thread under a token that a scan hook of `crate::cancel::test_support` cancels between the check's prepare and its query, through a `#[cfg(test)]` call of `run_scan_hook` at that point, on the precedent of `run_identity_scan` and `SpatialIndex::build_observed`. The part asserts that the call ends `Cancelled` and that no fact is stored for that column, neither true nor false. §4's mutations gain M10: a check that does not end `Guarded::Ok` is stored as holding no NaN; it turns T12 red.

2. The undo's trigger, the lock and the drain. The undo after the statement (§2.4) is made whenever the SET of step 2 was made and no RESET of step 4 succeeded; `produce` gives the producer closure that fact. The map's lock is held only to read or insert a fact, never across a statement. The check's result is drained in full before the next statement on the connection, as `read_kv_metadata` and `probe_schema` drain theirs.

3. §4's list "Declared without a mutation or a test" gains: the RESET of step 4 itself. Its removal changes no row and leaves no setting on a later lease, since item 2's undo then runs; only that first statement's plan would show it, and no test here reads a plan.

4. §5's falsification bullet 2 and §8's sight 4 do not apply to a statement that runs under the setting because the RESET of step 4 failed (Amendment 1, item 1). That statement is the one case outside §2.10's In list that runs under the setting, and §2.10's item 90 fact holds for it too.

5. R2 for the unit tests. T9 and T10 are observed green on main with T1, T6, T11 and T12 left out of the test module for that run; those four are recorded as not compiling on main.

6. The cost words. §0 D-17's column "Rows the scan read" is the row count EXPLAIN ANALYZE gives for the scan operator: the rows that left the scan after any filter pushed into it. The cost run's plans name no row group, so they do not show how many rows a scan read. §3's third cost bullet is read as: with both names the scan carried no filter, the area comparisons included, and all 100,000 rows of the file left it, where the same statement without the setting had the area and the filter in the scan and 12,494 rows left it; so under the setting a statement's scan passes the whole file whatever the area. No claim of this form rests on how many rows the unset statement read.

7. §9 posture (d) is read as: the shell app (frontends/shell/src-tauri) takes the path, through `viewport_query` with a filter; `slice-host` (kernel/src/main.rs) runs `stream_inner` but never makes the setting or the check, since its `StreamParams` carry no row filter; `publish-bundle` (kernel/src/bin/publish-bundle.rs), the kernel examples time-open and verify-bundle, and the engine example make-fixture link the code without taking it; every cargo integration-test binary of the engine, the kernel and frontends/shell/src-tauri.

8. The trace docs, by name. Amendment 1 item 2's other doc comments include the docs of `PRODUCER_STARTED` and `SQL_PREPARED` in engine/src/trace.rs, each of which presents `SPAN_STATEMENT_PREPARE` as the cost of `conn.prepare()`. §2.7's comment of `produce` is both comments there that name that span: the one above the `PRODUCER_STARTED` mark and the one below the `SQL_PREPARED` mark.

9. §7's row for `engine/src/stream.rs` reads 340, for item 1's test part and hook call; §7's total reads 1,782 over 9 files. An overrun is class 8, and §7 is not edited to match.
```

## Files read (all under D:/wt/read-main-b0135594)
- **The form, whole:** governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md.
- **Rulings, whole:**
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-22-the-nan-containments-form-its-three-open-points-the-span-check-and-amendment-1.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-19-the-nan-containments-form-the-draft-taken-its-ten-open-points-ruled-how-it-becomes-the-form.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-the-nan-containments-cost-run-the-narrowing-the-form-takes-item-90s-area-comparisons-a-piece-of-their-own.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-the-nan-containments-deciding-probe-the-setting-stands-what-the-cost-run-measures-item-90s-case.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-10-the-nan-faults-containment-a-scoped-setting-the-probe-that-decides-it-a-full-form-after.md
- **Rulings, by search:**
  - state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md (its (a) lines)
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-21-the-wide-decimals-build-gates-the-words-for-the-six-stale-comments-and-what-follows.md (by search)
- **Span checks, whole:**
  - state/consults/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-span-check-after-the-form.md
  - state/consults/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-span-check-for-the-trace-source.md
- **Evidence, in part:**
  - state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md: section 5's S1 and S2 tables, sections 7 and 8, and by search.
  - state/consults/2026-12-19-nan-containment-cost-run-tester-report.md: TABLE, MEASUREMENT 3 and its reading, and by search.
  - state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md: by search.
  - state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md: sections 2 to 6.
  - state/consults/2026-12-19-nan-under-greater-than-on-a-float-column-architect-reading.md: not opened.
- **Code, by symbol:**
  - engine/src/stream.rs: `Dataset::stream`, `stream_with_cancel`, `stream_for_publish`, `stream_inner`, the start of `build_sql`, `quote_ident`, `produce` through the fetch loop's start, `next_into`, `classify`, `OUT_OF_RANGE_DETAIL`, the start of `flush`.
  - engine/src/pool.rs: lines 1 to 620, the header, `CONFIGURE_SQL`, `acquire`, `Lease`, `release_healthy`, `Drop` and `verify`.
  - engine/src/cancel.rs: lines 1 to 440.
  - engine/src/trace.rs: event and span docs, `PRODUCER_STARTED` to `SPAN_LEASE_TO_FIRST_ROW`, and `start` by search.
  - engine/src/dataset.rs: the `Dataset` struct, the end of `open_inner`, `duckdb_version`, `pin_content_observed`, `connections`, `read_kv_metadata`, `probe_schema`, `lease_for_stream`, and the `run_scan_hook` call sites by search.
  - engine/src/predicate.rs: header, `admit`, `referenced_columns`, `namespace_admit`, `duckdb_type_name`.
  - engine/src/fixture.rs: `AttributeMode` docs, the witness lists, `FixtureSpec` fields, `write_geoparquet_cancellable` and `generate` in part.
  - engine/src/index.rs and engine/src/rowgroup.rs: by search only.
  - kernel/src/lib.rs: `open_engine_stream` and its callers by search.
  - kernel/src/skp.rs: by search.
  - kernel/src/publish/mod.rs: by search.
  - kernel/src/main.rs and kernel/src/params.rs: by search.
  - kernel/examples and engine/examples/make-fixture.rs: by search.
  - Cargo.toml files: by search.
- **KNOWN-LIMITATIONS.md:** items 90 and 105 with their comments.
- **Constitution and rules:**
  - docs/09_Security_and_Privacy.md, lines 1 to 62.
  - docs/adr/ADR-021-row-filter-on-viewport-query.md: Decision, Consequences, "What this ADR does not decide", Open, and the Notes of 2026-10-03, 2026-11-06 and 2026-11-23.
  - ADR-019 and ADR-020: Status lines by search.
  - governance/AUTONOMY.md: §21 to §21d.
  - docs/PREREGISTRATION-TEMPLATE.md: the full form and the Round 25 additions.
  - Lines 18 to 23 of state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md.
- **Not read:** ADR-006's file (its path guess failed; I relied on ADR-021's Consequences for class 1), docs/02, docs/10, and the drafting architect's writing notes, which the brief excludes.

Budget: all 17 checks were made. Checks 6 and 5 rest on code and ADR-021's text, without docs/02 and docs/10 read in full.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect.md

Refusals: one call failed, and it was not a refusal: a Grep on docs/adr/ADR-006-undo-classes.md returned "Path does not exist" (a wrong file name on my part). No call was refused.
