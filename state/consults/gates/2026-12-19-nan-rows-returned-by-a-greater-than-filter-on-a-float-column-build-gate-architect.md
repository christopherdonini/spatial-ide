VERDICT: PASS WITH NOTES — the NaN piece at 8a69b64e; constitution kept; decision 3 as §3; words all hold; sights clear; posture (a) changes nothing (b) changes nothing (c) changes nothing; check's statement changes nothing; new ADR none — reviewed cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column @ 8a69b64e1da710a2137c46a7f5b742105e3b6b2d (gate range BASE 136d199c...HEAD, six commits)

Mapped onto AUTONOMY §22: Correctness has no finding. Evidence has no finding. Documentation has two must-fix findings, D1 and D2 in part 6. Both are test doc comments in the worker's words. Replacement words are given below, and they apply with no re-gate. Nothing blocks.

## 1. The constitution

- **docs/01 principle 7, and "never block the canvas": kept.** The piece adds three steps to `produce` in engine/src/stream.rs, through `prepare_float_filter`: the setting (SET), the NaN check, and the undo of the setting (RESET). They run on the producer thread, after the existing cancel check before prepare and before `conn.prepare`.
  - `check_nan` runs its statement inside `CancelToken::execute_guarded` (engine/src/cancel.rs). The guard checks the token on entry, re-interrupts while the closure is in flight, and re-checks afterwards. The result is drained inside the closure. A cancel ends the stream `Cancelled` and stamps the existing `PRODUCER_CANCELLED` mark.
  - The SET and the RESET of step 4 are not guarded. An interrupt that lands in either one makes it fail. For the SET, `classify` then returns `Cancelled`. For the RESET, the setting stays live, and the `execute_guarded` around `stream_arrow` returns `Cancelled`. No path waits on a cancel.
  - Progress reporting is unchanged: it is still data-plane batches only. A first stream's check lengthens the period before the first batch. That period is already ADR-021's named batches-may-be-empty shortfall, with its filter-panel liveness and cancel obligation. Nothing new is unmet.
  - T12 (`a_cancel_before_the_nan_check_completes_stores_nothing`, parts i and ii) and T9 prove cancellation at the stream and at the check.
- **Principle 3 (reproducible): strengthened.** For in-scope statements, rows no longer depend on stored statistics (see 2).
- **Principle 8 (no black boxes): kept.** The setting is an engine-internal plan constraint. It is declared in ADR-021's Note, in KNOWN-LIMITATIONS item 105, in the source comments, and in the span docs of engine/src/trace.rs.
- **ADR-006: kept, class 1.** A stream stays a pure read and its class is unchanged.
  - The SET and the RESET change only the session state of the stream's own leased connection. That state is undone before `release_healthy`, or the connection is discarded (the `Ok` and `Err` arms in `stream_inner`'s producer closure).
  - `Dataset`'s `nan_facts` field (engine/src/dataset.rs) is an in-memory memo of a fact about the open file. It follows the `pin` precedent, is never persisted, and starts empty at each open. It is not workspace state.
- **docs/02 and docs/10: kept.** Product code changes only in engine/src: stream.rs, dataset.rs, and doc lines in trace.rs. Nothing changes in protocol/, frontends/, renderer/ or kernel/src.
  - `open_engine_stream` in kernel/src/lib.rs is unchanged. It still calls `stream_with_cancel` or `stream_projected_with_cancel`, whose signatures are unchanged.
  - No control-plane or data-plane change: no ticket, frame, field or code. MCP is not touched.
- **Cross-module seam (round 4 rule): kept.** The only seam crossed is from kernel to engine, through the existing stream calls. K1 and K2 (kernel/tests/nan_filter_rows_skp.rs) go through the real shape: `SkpHost::viewport_query`, then `EngineSourceFactory::ticket_only`, then `create`, then `next_into`.
- **Caller rule: kept.**
  - `FloatFilter`, `prepare_float_filter`, `check_nan`, `nan_fact` and the four constants are private. Their product callers are `produce` and `stream_inner`, reached from `open_engine_stream`.
  - `Dataset::nan_facts` is `pub(crate)`, and its product caller is `Dataset::float_filter`.
  - The `#[cfg(test)]` call of `run_scan_hook` in `check_nan` was ruled in Amendment 2 item 1, on the precedent of `run_identity_scan`.
  - Note: `#[derive(Default)]` on `FloatFilter` has test-only callers: the existing `produce` test and T11. It is trivial and private, and it does not block.
- **docs/08 risk: declared, not claimed.**
  - A first stream on a NaN-free float column reads that whole column before its first batch.
  - On a column that holds NaN, every area reads every row of the file.
  - Neither has a budget: ADR-021's Consequences and its "What this ADR does not decide" make no docs/08 claim for a filtered query.
  - R6 claims nothing. ADV-2026-12-19-38 item 3 placed lead node S3 for larger files and pans.

## 2. ADR-021

- **Decision 3: I read it as §3 does.** Decision 3 guards against silently changing what `duckdb-expr/0` means.
  - DuckDB's own semantics already order NaN above every number and equal to NaN. The deciding probe's case A shows this, and so does the tests' model `ord` in engine/tests/nan_filter_rows.rs.
  - The piece makes the engine's results agree with those semantics, where statistics-based shortcuts contradicted them.
  - The dialect value and the wire are unchanged. The change in rows is recorded, not silent: declared change 1, item 105, and the Note. So this is not a second dialect.
- **Decision 4: untouched at HEAD.** The only edit near `Dataset::build_sql` is the new line `let float = self.float_filter(q);` after it. `build_sql`'s body has no hunk. The check is a separate statement written by the engine; it is not composed into the WHERE clause.
- **Decision 6: untouched at HEAD.** engine/src/predicate.rs is not in the numstat, and `AdmittedPredicate::admit` is not called anywhere new in product code. `float_filter` only reads `referenced_columns` and `file_schema` on the caller's thread, and issues no statement.
- **The Consequences' replay sentence holds after the change, within the piece's premises.**
  - For a statement whose filter names a float column that holds NaN, rows follow the text and the file's rows. The NaN fact is itself a function of the rows, so stored min and max values no longer decide the result. This is shown by T2, T3, T4 and K2, and by the deciding probe (57 of 57 cases under both names).
  - For NaN-free columns, it rests on the narrowing premise. That premise is a declared gap beyond T5's values.
  - Files whose statistics are wrong in other ways carry no promise (§1).
  - The failed step-4 RESET case changes the plan, not the rows, under that same premise.
  - The Note says only that the sentence did not hold before. Read that way, it is consistent with the code.

## 3. The advisor's words, clause by clause

I compared them by eye with the fences of ADV-2026-12-19-38 items 4 to 6. The byte comparison is the reviewer's, by script. KNOWN-LIMITATIONS has 5+5 changed lines, matching item 5's "ten changed lines". ADR-021 has 8 added lines.

**Item 105, the bold sentence (two sentences).**
- "counts NaN as larger than every number": holds, by `prepare_float_filter` with `FLOAT_FILTER_SET`, the tests' `ord`, and T2 and T3.
- "each area then reads the whole file": holds, by the cost run's finding as Amendment 2 item 8 reads it (every row of the file came out of the scan) and the setting's constant text.
- The sentence on the v0.2 branch and v0.1.0: holds. `release/v0.2` is out of scope and untouched, and the earlier probes are carried in the comment.

**Item 105, the body.**
1. "A column ... show it as `NaN`." Carried unchanged from the earlier ruled item; no code in the diff touches it. Holds as carried. I did not re-read frontends.
2. "On `main`, when a filter names such a column and that column holds NaN in the open file, the engine has DuckDB decide the filter row by row, and DuckDB orders NaN above every number and equal to itself." Holds:
   - `Dataset::float_filter` keeps Float32 and Float64 names;
   - `prepare_float_filter` makes the SET unless every fact is false;
   - `FLOAT_FILTER_SET` turns off `filter_pushdown` and `statistics_propagation`;
   - the cost run showed the scan carrying no filter.
3. "So `f > 0` ... whichever part of the file a row is stored in." Holds. T2's `std_filters` include exactly these filters (`f > 0`, `f > 1e200`, `f < 0`, `NOT (f > 0)`, `f <> 1`), with expected sets from `ord`. T3 covers six row groups. R3 was green at fee32464 (worker report 2, section 3).
4. "This is DuckDB's rule, not the usual rule ..." Holds, since IEEE `NaN > 0` is false.
5. "The price is in reading: ... the app was not timed on such a file." Holds:
   - the whole-file read is the cost run's finding, as above;
   - "a large file can draw more slowly" is hedged and states no figure, and the cost run's first batch was markedly later under the setting;
   - the app was not run.
6. "A filter on a floating-point column that holds no NaN in the open file is decided as before." Holds:
   - when every named fact is `Some(false)`, `prepare_float_filter` returns at once;
   - on a first stream, the RESET comes before `conn.prepare`;
   - T11 has the clean cases, T5 is green, and M7 turns T11 red.
   - Exception: the failed-RESET case, which the comment's Not covered names.
   - Observation (not a finding): a filter naming a NaN-free float column together with one that holds NaN runs under the setting. Sentence 2 covers that filter, and its rows are the same under the premise. "A filter whose floating-point columns all hold no NaN" would be tighter, if the advisor wishes.
7. "To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come." Holds:
   - `check_nan`'s `SELECT 1 ... WHERE isnan(...) LIMIT 1` runs under the setting, with no pushdown, so a column with no NaN gives no row to stop at;
   - it runs before `conn.prepare` of the stream's own statement;
   - R6 shows the first-stream span at about 8 ms against under 1 ms later.
   - Observation: from the operator's view, "the first filter" includes the concurrent tile streams of that first application. Each can pay the check (§3's accepted risk), and so can a later stream after a check that was cancelled. The sentence does not deny this, and ADV-2026-12-19-38 item 3 keeps it declared.
8. "This is shown by tests ... a row limit; the app was not run on such a file." Holds. Each clause has a test or file:

   | Clause | Where it is shown |
   |---|---|
   | `>` `>=` `<` `<=` `=` `<>` `NOT`, a range, a list | `std_filters`, `s4_filters`, `s5_filters`, `s6_filters` |
   | a comparison of two columns | `f > g` in S7 |
   | infinite values | S6 and T5 |
   | an area holding every row | `Case::Area(1, n)` |
   | an area holding part of the rows | `Case::Area(2, 4)` and T3's `Area(4, 12)` |
   | a row limit | `Case::Limit` |
   | arrow-rs files | `write_file` |
   | one file written by DuckDB | T7's `COPY` |
   | two tests through the kernel | K1 and K2 |
9. "Before this change on `main`, and still on the v0.2 branch, ... above 0." Holds by the earlier probes carried in the comment, and by R2 at BASE: T2, T3, T4 and K2 red.
10. "The engine built from v0.1.0's source ..." Holds, carried from the earlier item's evidence.
11. "No released installer was run." Holds.
12. "The change is in no release." Holds; the piece targets main only.
- The comment's symbol cites hold at HEAD: `Dataset::float_filter`, `prepare_float_filter`, `produce`, `check_nan`, `FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET` and `Dataset::nan_facts`. So do its test-file descriptions (one to six groups, a 32-bit column, a NaN-free column, the COPY file, two kernel tests) and its Not covered list, which matches Amendment 2 item 5.

**Item 90, the body sentence.** "Under a filter that item 105 says is decided row by row, the area's comparisons are decided row by row as well, so such a feature can be read for other areas than without that filter; no run has shown which." Holds:
- the setting is per connection and covers the whole statement, including `build_sql`'s four area comparisons;
- the cost run showed the area comparisons carried out of the scan;
- this is the form's §2.10 item 90 fact.
- Observation: the deciding probe's file N area query (no filter, setting forced) left out its NaN-box row under both names where it was kept without them. So one area's direction has been seen outside the product path. "no run has shown which" holds for runs under such a filter. The advisor may wish to name the probe's N case.

**Item 90, the comment sentence.** "The sentence on a filter ... no file with such a stored value was run under such a filter." Holds:
- the ruling and §2.10's fact exist;
- the tests' boxes come from `x_of` and `y_of` (nan_filter_rows.rs) and from the fixture's geometry, so no NaN box;
- R6 uses generator files;
- the probe's N ran with no filter.

**ADR-021 Note, item 1.**
- Sentence 1: holds, by `float_filter`, `prepare_float_filter`, `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET`. The versions are as the doc comments name them (engine/src/pool.rs, `CONFIGURE_SQL`'s doc; engine/src/stream.rs, `PENDING_RESULT_WRAPPER`'s doc).
  - On "undone after it": on the `Ok` arm the RESET runs. On the `Err` arm and on a failed undo the connection is discarded, so the setting never reaches another statement. That holds in substance.
  - Observation: "undone after it, or its connection discarded" would be exact.
- Sentence 2: holds (T2, T3, T4, K2, the deciding probe).
- Sentence 3: holds (declared change 1).
- Sentence 4: holds as a stated obligation. T1 (`the_row_by_row_setting_names_are_accepted_by_the_bundled_duckdb`) is the tripwire for the names, and T6 for `isnan`.

**ADR-021 Note, item 2.**
- "Decision 3: this is not a second dialect." Holds (see 2).
- "What `duckdb-expr/0` means ... contradicted it." Holds (see 2).
- "Decisions 4 and 6 ... not touched." Holds (see 2).
- "A float column that holds no NaN in the open file keeps its plan; the first stream that names it reads the column once to find that out." Holds as written: each first stream reads the column once, inside `check_nan`.
  - Observation: "keeps its plan" is a statement's property. A statement naming such a column beside one that holds NaN does not keep its plan.
  - Observation: the column can be read by several first streams at once, and again after a check that was cancelled (§3's accepted risk).
  - Possible words, offered to the advisor: "A statement whose named float columns all hold no NaN in the open file keeps its plan; the first stream that names such a column reads it to find that out, as can other first streams running at the same time and any stream after a check that was cancelled."
- "The one case apart, which no test reaches, is a stream whose reset of the setting fails." Holds (Amendment 2 items 4 and 5).

**ADR-021 Note, item 3.**
- "Such a statement reads the whole file for each area; no `docs/08` claim is made for it." Holds, by the cost run.
- "The arrow-rs writer's statistics leave NaN out ..." Holds, by the deciding probe's statistics lines: file S1 group 0 reads min -2.0 and max -1.0 although it holds NaN.
- "DuckDB's own `COPY` wrote neither for the float column." Holds, by the deciding probe's file C groups 0 and 1, which read min=none and max=none.
- "Before this Note, ... did not hold for it." Holds: without the setting, 15 of 57 cases differed from A, and the plans were empty or dropped the filter.
  - The quoted words "fully replayable from its own predicate text" match the Consequences' ADR-006 bullet byte for byte, as read in the file at HEAD.
- Evidence line: both named reports exist on main.

**The Note's form fits.** It is appended at the end (hunk at the old line 287, additions only). It has a blank line, an "## Note <date> — <title>" heading and the italic provenance line, the same shape as the Notes of 2026-09-30 and 2026-11-23. Nothing above it changed, and the Status line is untouched.

No sentence is untrue, and none is "cannot say". The observations above are offered to the advisor. They are not findings and are not required for the merge.

## 4. The form's sights

- **§8 item 3** (WHERE string or filter text changed): clear. `build_sql` has no hunk, and predicate.rs is unchanged.
- **§8 item 4** (the setting outside §2.10's In list): clear.
  - `float_filter` gives empty `columns` when there is no filter or no float name, and `prepare_float_filter` then returns before any SET.
  - When every fact is `Some(false)` it also returns before any SET.
  - `stream_for_publish` gets no filter past `preflight_pinless_parts`.
  - The one exception is the failed step-4 RESET, which Amendment 2 item 5 allows.
- **§8 item 5** (the check anywhere but a stream's producer): clear. `check_nan` is called only from `prepare_float_filter`, which is called only from `produce`. `float_filter` issues no statement.
- **§8 item 7** (new SKP code or field): clear. No protocol/ or kernel/src change.
- **§8 item 10** (words other than the advisor's in KNOWN-LIMITATIONS.md or ADR-021): clear by eye, against ADV-2026-12-19-38's fences; the byte check is the reviewer's.
- **§8 item 11** (cost or docs/08 claim): clear.
  - The trace.rs doc says only what the span holds ("so its cost then is not `conn.prepare()` alone", quoted), with no figure.
  - kernel/RESULTS.md says no docs/08 budget binds.
  - Item 105's "can draw more slowly" is hedged, gives no figure, and rests on the cost run.
- **Ceilings (§7 as Amendment 6 item 4 has it): all held.** Total 1,831 against 2,612.

  | File | Lines | Ceiling |
  |---|---|---|
  | stream.rs | 590 | 720 |
  | dataset.rs | 13 | 40 |
  | trace.rs (doc lines only) | 9 | 12 |
  | nan_filter_rows.rs | 687 | 1,000 |
  | nan_filter_cost.rs | 295 | 450 |
  | nan_filter_rows_skp.rs | 157 | 260 |
  | kernel/RESULTS.md | 66 | 110 |
  | KNOWN-LIMITATIONS.md | 10 | 12 |
  | ADR-021 | 8 | 8 |

## 5. Posture and the form's statements

Posture (a): changes nothing. docs/09's section "Predicate admission (control-plane filter parsing)" covers the admission parser being statically linked with no runtime extension fetch. The SET and the RESET are engine constants that no caller text reaches. The admission parser, the allowlist and the three stages are untouched, and `CONFIGURE_SQL` (engine/src/pool.rs, unchanged) still turns autoload and autoinstall off on every pooled connection.

Posture (b): changes nothing. Data-plane admission (ADR-019, ADR-020) has no ticket, frame or field change, and protocol/ is untouched.

Posture (c): changes nothing. frontends/ is untouched, and `viewport_query` keeps its shape and dialect; only rows differ.

Posture (d): agrees with the form's reading (Amendment 2 item 9, Amendment 3 item 3) as far as I read.
- The shell app and the kernel tests take the path through `open_engine_stream` with a filter.
- The engine unit-test binary takes it in T1, T6 and T9 to T12.
- I did not read the claim that `slice-host`'s `StreamParams` carry no filter (kernel/src/main.rs is outside my reading). If they do carry none, `float_filter` gives no columns and no setting is made.

The check's statement: changes nothing.
- `isnan` is chosen by the engine; the caller cannot name a function through it.
- The one caller-influenced token is a column name that admission matched exactly to a `file_schema` field, quoted by `quote_ident`, which doubles any inner quote.
- It runs on a pooled connection configured by `CONFIGURE_SQL`, so a missing function fails closed with no fetch. T6, T10 and T11 run it green on pooled leases.
- docs/09's statement of predicate admission is unaffected.

Decision 3: read as §3 reads it.

Three rules: §10 holds at HEAD. No shell code changed. The window can differ only in the rows a filter returns, and in §2.6's two phase words if a SET or a check fails, which no ordinary path reaches.

## 6. Findings

- **D1, Documentation, must-fix before the merge; not the human's wording (worker's test text); does not block.** In engine/tests/nan_filter_rows.rs, the doc comment of `a_duckdb_copy_written_file_gives_the_same_rows` (T7), quoted: "DuckDB's writer keeps NaN in its statistics, so this is green on main and must stay green."
  - It is untrue against the deciding probe's statistics lines: file C, groups 0 and 1, read min=none and max=none. It is also untrue against the form's D-14 and the Note's item 3. This answers ADV-2026-12-19-38 item 8 the same way.
  - Replacement words: "DuckDB's COPY wrote no smallest or largest value for the float column of the probe's file C (the deciding probe's statistics lines), and this test was green on main in R2; it must stay green."
  - Clause check:
    - "wrote no smallest or largest value": the probe's FILE C lines.
    - "green on main in R2": worker report 2, section 3, R2 engine, T7 green.
- **D2, Documentation, must-fix before the merge; not the human's wording (worker's test text); does not block.** In kernel/tests/nan_filter_rows_skp.rs, the module doc says the shape of ids 4 and 5 is, quoted, "that makes a statistics-based drop lose id 5".
  - Amendment 5 item 1 records that it did not: K1 passed on main. This is a sentence resting on the failed premise, which is ADV-2026-12-19-34 item 4's third question.
  - Replacement: from "which is the shape" to the end of that doc sentence ("... every number."), read: "the shape the form's section 4 took to lose id 5 on main; in R2 on main it did not (Amendment 5, item 1), so K1 is a guard, green before and after the change, and K2 below is the test that was red on main, id 12 alone missing."
  - Clause check:
    - "K1 passed on main": worker report 2, R2 kernel.
    - "K2 red, id 12 alone missing": the same.
    - "green after": R3 kernel, the new file's line reads 2 passed.
- **A1, Architecture note, does not block.** `#[derive(Default)]` on `FloatFilter` (engine/src/stream.rs) has test-only callers. `#[cfg_attr(test, derive(Default))]` would keep the product build free of it. It is optional.
- **The observations in part 3** on item 105 sentence 6 and on item 90's body are offered to the advisor. So are those on Note item 1 sentence 1 and item 2 sentence 4. They are not findings, and nothing is untrue.

No Correctness or Evidence finding. No finding needs a new ADR or an amendment beyond the Note already appended.

## Files read

- D:/wt-data/nan-gate-1219/a: log.txt, numstat.txt and diff.txt, all whole.
- D:/wt/nan-build-1219:
  - docs/adr/ADR-021-row-filter-on-viewport-query.md, whole;
  - engine/src/stream.rs: `stream_inner` (lines 1140 to 1339 of the file), `produce` (lines 1914 to 2023), and `classify` (lines 2786 to 2805);
  - engine/src/cancel.rs: `execute_guarded` and `attach` (lines 260 to 369);
  - a search of engine/src for `read_parquet_file_only`, `duckdb_literal_path` and the DuckDB version docs;
  - kernel/src/lib.rs: `open_engine_stream` and its next 45 lines;
  - KNOWN-LIMITATIONS.md items 90 and 105, as whole lines in the diff;
  - the three new test files and the trace.rs, dataset.rs and RESULTS.md changes, through the diff.
- D:/wt/read-main-1219zn:
  - the NaN form, whole, with Amendments 1 to 6;
  - ADV-2026-12-19-34, -37 and -38, whole;
  - the build worker's report 2 and the tester's R6 report 2, whole;
  - the deciding probe's report, by search only: its statistics lines, NANIDS N, the AGG lines and the summary bullets;
  - docs/09_Security_and_Privacy.md, the section "Predicate admission" (lines 40 to 63);
  - docs/01_Principles.md, the principles and derived rules.
- Not read, judged from the numstat (no protocol/, frontends/ or kernel/src change): docs/02, docs/10, ADR-006, ADR-019 and ADR-020. Also not read: §10's direction file, since the form does not quote it and the judgement rests on no shell file changing.

No call was refused.

---

*Custodian's filing note (2026-12-19): the architect's build-gate hand-back, attempt 1, whole as it arrived, its lines without the two-space indent the message frame adds (23916 bytes, sha256 f009e09ee22831e608d2aff0ef23aead461e8e5b7a556af9e1a1a8a9fef3d30d). The architect a02ac2df09cde3505, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T19:34:56Z to 2026-12-19T19:41:24Z; no call names the main checkout. It read the head 8a69b64e1da710a2137c46a7f5b742105e3b6b2d (the branch on origin at this filing, by git ls-remote), base 136d199c90c625a4572134a7d1ca33c7f0ff0c8b, and main at 78f6aa0085c931e8ae85523bb06c9ca738098231. Its D1 and D2 and the reviewer's F4 and F3 propose different words for the same two test comments; those, the reviewer's F1 on the Note's item 2 and this report's observations in part 3 go to the advisor before any commit (ADV-2026-11-27-10 item 2; ADV-2026-12-19-38 item 9).*
