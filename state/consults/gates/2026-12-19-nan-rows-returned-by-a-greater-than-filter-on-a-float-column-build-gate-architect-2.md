VERDICT: PASS WITH NOTES — the NaN piece at d091ae00, attempt 2; words all hold; Note's form appended; attempt-1 verdict holds; posture (a) changes nothing (b) changes nothing (c) changes nothing; new ADR none — reviewed cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column @ d091ae009f929abf30d4c632527a57d913e9b0eb (PREV 8a69b64e1da710a2137c46a7f5b742105e3b6b2d..HEAD, one commit)

How this maps onto AUTONOMY §22: there is no Correctness finding and no Evidence finding. There is one Documentation finding, D3 in part 5. It is must-fix before the merge and does not block. Nothing goes to the advisor as untrue or as "cannot say". D3's words and the observations in part 5 do go to the advisor, because the text is the advisor's ruled wording.

## 1. The changed words, clause by clause

The commit is words only. The numstat lists five files. In the diff, every changed `.rs` line is a `///` or `//!` doc line. No code changed between PREV and HEAD. So every claim below is judged against the code that attempt 1 read, re-read at HEAD by symbol.

**ADR-021, the Note of 2026-12-19, item 1** (new words, quoted: "set before the statement and, after it, undone or the connection discarded").
- "set before the statement": **holds.** `produce` calls `prepare_float_filter` before `conn.prepare(sql)`. `prepare_float_filter` runs `FLOAT_FILTER_SET` unless every named fact is `Some(false)`, and then sets `setting_live`.
- "after it, undone": **holds.** In `stream_inner`'s producer closure, the `Ok(())` arm runs `FLOAT_FILTER_RESET` while `float.setting_live` is set, and calls `release_healthy` only when that succeeds. Tests: T10 (`the_next_lease_on_the_same_connection_does_not_carry_the_setting`, the same physical connection with an empty setting) and T1.
- "or the connection discarded": **holds.** A failed undo leads to `drop(lease)` on the same arm. The `Err(_)` arm leads to `drop(lease)`. The closure's comment says any error, cancel included, discards. Tests: T9 (`a_cancelled_stream_under_the_setting_never_returns_its_connection`) and T12 part (i) (`a_cancel_before_the_nan_check_completes_stores_nothing`), where the next lease has another physical id. If the producer thread fails to spawn, the statement never runs, so no setting is made.
- The rest of item 1 is unchanged and held in attempt 1.

**ADR-021, the Note's item 2,** the two new sentences.
- "A statement whose named float columns all hold no NaN in the open file keeps its plan": **holds.**
  - When every fact is already `Some(false)`, `prepare_float_filter` returns before any SET.
  - When a fact is not yet known: SET, then `check_nan`, then the step-4 RESET when every fact is now `Some(false)`, all before `conn.prepare`. The statement is prepared without the setting.
  - A statement naming one NaN column beside a NaN-free one keeps the setting, and the new words no longer claim otherwise.
  - Test: T11 (`the_setting_is_decided_only_by_a_float_column_that_holds_nan`): "not yet known: the check finds none" and "known false" are both clean.
  - The failed step-4 RESET is the Note's named "case apart".
- "Until it is known whether a column holds NaN, every stream that names it reads the column to find out": **holds.**
  - The loop in `prepare_float_filter` calls `check_nan` for each named column whose `nan_fact` is `None`.
  - `check_nan` stores a fact only after its statement completes.
  - The lock in `Dataset`'s `nan_facts` field is held only to read or to insert, so no stream waits on another's check.
  - Once a fact is `Some(true)` or `Some(false)`, no check is made (T11: "known true", "known false").
- "the first, any others started beside it": **holds,** by the same symbols. Concurrent streams each find `None` and each check.
- "and any stream after a read that did not finish": **holds.** `check_nan` returns on `Guarded::Cancelled` and on `Guarded::Err` without inserting. T12 part (ii) asserts the fact stays `None` after a cancel between the check's prepare and its query.
- "The one case apart ... reset of the setting fails": unchanged, and it holds.

**KNOWN-LIMITATIONS.md item 105,** the two changed sentences.
- "A filter whose floating-point columns all hold no NaN in the open file is decided as before": **holds,** as the Note's "keeps its plan" above (T11, and T5 green). The failed-RESET case is in the comment's Not covered.
- "To find out, the first filter ... before its first rows come": this is unchanged text, and attempt 1 found it holds: `check_nan` runs before `conn.prepare`, under the setting, with `LIMIT 1`.
- "the areas loaded together at that moment can each read it": **holds at the engine.** Each area is its own stream, and each stream that finds `None` checks (the symbols above). The premise that the map loads several areas at once comes from the shell. I did not read the shell. That premise rests on two reads on record: the ruling's own (its "Read by me" paragraph names the tile-grid constant), and the reviewer's attempt-1 F1, which names `MAX_IN_FLIGHT_TILE_STREAMS` in frontends/shell/src/canvas/tileGridConstants.ts.
- "and it is read again after a read that did not finish": **holds,** as the Note's last clause above (T12 part (ii)).

**KNOWN-LIMITATIONS.md item 90's comment,** the appended clause (the probe's file N): **holds.**
- The deciding probe's summary line (line 7 of its report), quoted: "N's q4 NaN row with both left out".
- The comment's "one area's query ... no filter" is the report's own label for N's case: "N (area [...], no filter; ...)" in its section 5 and section 6 plan headings. I saw these in my search output, and my attempt 1 read them.
- The clause does not contradict the body's "no run has shown which", because that run had no filter.
- The cited path exists on main.

**T7's doc** (`a_duckdb_copy_written_file_gives_the_same_rows`, engine/tests/nan_filter_rows.rs): **holds.**
- "DuckDB's `COPY` wrote no smallest or largest value for the float column of the deciding probe's file C (its statistics lines)": the probe's FILE C statistics lines read min=none and max=none for groups 0 and 1. My attempt 1 read this, and the Note's item 3 says the same. The clause speaks of the probe's file, not of T7's own copy, which matches Amendment 5 item 5.
- "this test was green on main in R2": the build worker's report 2, R2 engine, as attempt 1 read it. Amendment 5 item 5 also records T7 green on main in the trial run.
- "must stay green": T7 is unchanged and its assertions are intact.

**The kernel test file's module doc** (kernel/tests/nan_filter_rows_skp.rs): **holds.**
- "The form's section 4 took that shape to lose id 5 on main": §4's K1 bullet says "Main: red, the NaN ids in such groups missing", about the group of ids 4 and 5.
- "in R2 on main it did not (Amendment 5, item 1)": K1 was green on main in R2 (worker report 2, by attempt 1's read and the reviewer's F3). Amendment 5 item 1 records that the prediction failed, in the trial run before R2. Both say the same thing (observation O3).
- "so K1 is a guard, green before and after the change": Amendment 5 item 1 ("K1 stays as §4 writes it, as a guard"), and R3, as attempt 1 read it.
- "K2 is the test that was red on main: its filter `f64 > 1e20` lost id 12 alone": Amendment 5 item 2, and R2 ("K2 lost id 12 alone", the reviewer's F3).
- "the NaN row of the row group it shares with 1e20": in the file, `FILTER_WITNESS_F64[12 % 7]` is NaN and `[13 % 7]` is 1e20, and `row_group_rows: 2` puts ids 12 and 13 in one group. K2's own doc says the same.

**The three docs in engine/src/trace.rs.**
- `PRODUCER_STARTED`: "For a stream whose filter names a float column not known to hold no NaN, the float-filter setting and, where they are made, the NaN check and the RESET also run after this mark and before [`SQL_PREPARED`]". **Holds.** The SET is made exactly when some named fact is not `Some(false)`. The check runs only for `None` facts, and the step-4 RESET only when all facts end `Some(false)`. All of this is inside `prepare_float_filter`, between the `PRODUCER_STARTED` mark and the `SQL_PREPARED` mark in `produce`. See observation O2.
- `SQL_PREPARED`: "Where a float filter's setting, NaN check and RESET are made, that span holds them too". **Holds,** for the same reason.
- `SPAN_STATEMENT_PREPARE`: the same condition, and "so its cost then is not `conn.prepare()` alone". **Holds.** It states no figure.

None of these is untrue, and for none of them must I answer "cannot say".

## 2. The Note's form

- **Still appended.** PREV..HEAD touches ADR-021 only in the hunk of the Note's items 1 and 2. At HEAD these are the 5th and 6th lines after the heading "Note 2026-12-19". They change in place, inside the Note that the branch itself appends and that is not on main.
- **Nothing above the Note changed.** The hunk's context lines are the Note's own italic line and blank lines.
- **The Status line is untouched.** It is the third line of the file and is not in the diff.
- The numstat for ADR-021 is 2 and 2, which leaves the branch's total against the base at 8 added lines, as the ruling's Part A says.

## 3. Attempt 1's verdict at HEAD

**It holds.** PREV..HEAD changes no code, test assertion or test name. So part 1 (the constitution), part 2 (ADR-021's decisions), part 4 (the sights; the trace.rs doc lines are now 8 added and 3 removed, inside the ceiling of 12, as the ruling says) and the postures of attempt 1 are unchanged.

What is closed:
- D1 is closed by the ruling's item 5 words (T7), checked above.
- D2 is closed by the ruling's item 6 words (the kernel module doc), checked above.
- My observation on the Note's item 1 ("undone after it, or its connection discarded" would be exact) is closed by the ruling's item 2 words.
- My observations on the Note's item 2, on item 105's sentence 6 and its "first filter", and on item 90 are closed by the ruling's items 1, 3 and 4.
- The reviewer's F1, F3, F4 and F5 are closed as far as words are concerned, by the checks above. Its verdict is its own.
- A1 is not taken (the ruling's item 10). I called it optional.

## 4. Posture

Posture (a): changes nothing — docs/09's section "Predicate admission (control-plane filter parsing)": the commit changes only doc comments and prose, and the SET, the check's statement, `CONFIGURE_SQL` and admission are as attempt 1 read them.
Posture (b): changes nothing — the data plane's admission of a consumer (ADR-019, ADR-020): no ticket, frame, field or code, and protocol/ is untouched.
Posture (c): changes nothing — what the page may call (its commands and capabilities/): frontends/ is untouched, and `viewport_query` keeps its shape and dialect.

## 5. Findings

**D3: Documentation, must-fix before the merge; does not block.** It is the advisor's ruled wording, not the human's.
- **Where:** the source comment of KNOWN-LIMITATIONS.md item 105. It still says the item's words were "ruled in ADV-2026-12-19-38". Two of the body's sentences now hold ADV-2026-12-19-39's words. A later gate that resolves the body against ADV-2026-12-19-38's fence will find a mismatch with no ruling named for it.
- **The precedent:** item 90's comment records its own later correction ("corrected in ADV-2026-12-17-12 (item 2)").
- **Words for the advisor:** after "(governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md)" insert ", with the sentence on a filter whose floating-point columns all hold no NaN and the sentence after it worded in ADV-2026-12-19-39 (item 3)". The words are inside one existing line, so the changed lines against the base stay five and five.
- **Clause check:** the ruling's item 3 replaces exactly those two sentences (its Old and New fences), and no other sentence of item 105's body.
- **Who decides:** if the reviewer offers other words, they go to the advisor (ADV-2026-11-27-10 item 2).

**Observations: not findings, nothing untrue, nothing blocks.**
- **O1, the Note's "every stream that names it reads the column":** I read "every stream" as every stream that reaches its check. Some streams read less:
  - one cancelled at `produce`'s pre-prepare check;
  - one whose SET fails;
  - one whose check of an earlier-named unknown column ends early;
  - and, by timing alone, one whose lazily filtered loop in `prepare_float_filter` skips a column whose fact another stream stores in the meantime.

  None of these understates the cost the sentence discloses, so no words are needed. The advisor may record the timing case in the Note's or item 105's source comment, as the wording rule's timing exception allows.
- **O2, the trace docs:** in the trace docs, "the RESET" is step 4's RESET, before the statement. The undo after the statement, in `stream_inner`'s producer closure, lies outside `SPAN_STATEMENT_PREPARE`. The docs' order (setting, check, RESET, before `SQL_PREPARED`) and `produce`'s own comment read the same way. This is precision only.
- **O3, the kernel module doc's parenthetical:** it cites Amendment 5 item 1, which records the trial run. R2's result for K1 is in the worker's report 2. Both show K1 green on main, so the citation supports the clause.
- **O4, the Note's italic line:** "Appended under the advisor's ruling ADV-2026-12-19-38" stays true of the act of appending. Whether the Note should also name ADV-2026-12-19-39 for its items 1 and 2 is the advisor's choice. The line is red-line text, and I propose nothing for it.

No finding needs a new ADR or an amendment beyond the Note already appended.

## Files read

- D:/wt-data/nan-gate2-1219/a: diff.txt, numstat.txt and log.txt, all whole.
- D:/wt/nan-build-1219, at HEAD:
  - engine/src/stream.rs: lines 1200 to 1479 (`stream_inner`'s tail, the producer closure, `float_filter` and the head of `build_sql`); lines 1800 to 1969 (the constants, `FloatFilter`, `nan_fact`, `prepare_float_filter`, `check_nan` and `produce` up to `SQL_PREPARED`); lines 4249 to 4557 (T9, T10, T1, T6, T11 and T12); a search for the float-filter symbols and the test names.
  - engine/src/dataset.rs: the `nan_facts` field doc (lines 178 to 189), and a search.
  - engine/src/trace.rs: lines 400 to 514.
  - engine/tests/nan_filter_rows.rs: lines 596 to 655 (T7).
  - kernel/tests/nan_filter_rows_skp.rs, whole.
  - docs/adr/ADR-021-row-filter-on-viewport-query.md: the heading search and lines 286 to the end, with the Note whole.
  - KNOWN-LIMITATIONS.md items 90 and 105, as whole lines in the diff.
  - A search of engine/src also listed matching lines from other files (pool.rs among them). I relied on none of them.
- D:/wt/read-main-1219zq, at 66b1292a:
  - The ADV-2026-12-19-39 ruling, whole.
  - My attempt-1 report, whole.
  - The reviewer's attempt-1 report: F1 to F6 (lines 566 to 605).
  - The form: a search, Amendment 5 (lines 476 to 505) and §4's kernel and mutation part (lines 240 to 279).
  - The deciding probe's report: lines 1 to 8 (the header, the filing note and the summary line), plus a search for N whose output showed its N lines in sections 4 to 8.
  - docs/09: a search for the admission heading.
- Not read: ADR-006, ADR-019 and ADR-020 (no code change in the commit), the shell, kernel/src, and the worker's and tester's reports (I relied on attempt 1's filed reading of them, as named above).

No call was refused.

---

*Custodian's filing note (2026-12-19): the architect's build-gate hand-back, attempt 2, narrow, whole as it arrived, its lines without the two-space indent the message frame adds (15287 bytes, sha256 965959eb9a2f613d8ec6a554fc472e91eafe3e4da28196ece340f68de7b599ab). The architect a6a1ffa25492c77ec, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T21:00:36Z to 2026-12-19T21:04:42Z; no call names the main checkout. It read the head d091ae009f929abf30d4c632527a57d913e9b0eb (the branch on origin at this filing, by git ls-remote), its parent 8a69b64e1da710a2137c46a7f5b742105e3b6b2d, and main at 66b1292a602b1eb1c69906111edac77060eaa99f. Its D3 (the source comment of KNOWN-LIMITATIONS item 105 names ADV-2026-12-19-38 alone), with words, and its observations O1 to O4 go to the advisor before the merge request, with the reviewer's G1 and G2 (ADV-2026-12-19-39 item 13; ADV-2026-11-27-10 item 2).*
