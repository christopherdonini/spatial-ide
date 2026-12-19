Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-24. The NaN containment's form gates, attempt 1, both FAIL: one Amendment 2 from the two proposals, three ceilings, and a sentence of mine corrected.

Read by me, on main at ac795b05: in each gate's report, its verdict line, its findings and its proposed amendment whole; in the reviewer's, also its steps 7 and 8; in the architect's, also the lines of its checks that give its reason for T12. In the form: §1, §2.3, §3, the rows of T2, T9, T10 and T12, the mutations' table, §5, §8 and the head of §2.10's Out list. That the form on main is the form as committed with my Amendment 1 after it, byte for byte: 412 lines, 42433 bytes. In the engine's sources in the main checkout, by search: that the scan hook the architect names is called once in the dataset source and once in the index source. Not read: the gates' other steps and their scripts.

1. **Both gates are right, and one amendment closes both.** Neither finds a fault in the planned code. Where the two proposals say the same thing in different words I take one; where only one gate speaks I take its item. The text is the fence at the end of this ruling.

2. **The choices.**
   - T12: both parts. The reviewer's stream-level file and assertion, which face the harmful direction, and the architect's part on the check itself with the scan hook, because nothing else makes a cancel land inside the check and a mutation must fail every time. The hook call is under the test configuration only and follows two standing uses.
   - The cost words: the reviewer's two bullets, which put no figure in §3, with the architect's last sentence.
   - Step 4's RESET, the failed-RESET case, and posture (d): the architect's reasons and list, with every sentence either gate names.
   - The reviewer's items on T10, the Out list, the gap's reason, invalidator 3, T2 and T9, and the architect's on the undo's trigger, R2 and the trace docs: each taken as proposed.

3. **A sentence of mine corrected.** ADV-2026-12-19-16 item 2 says that the statement without the setting "read the rows of the area". The cost run does not show that. Its plans give the rows that came out of the scan after the filter and the area, and name no row group. Read it as: with both names every row of the file came out of the scan, where without the setting only the rows that passed the filter and the area came out. The item's conclusion stands, that under the setting a statement's cost grows with the file and not with the view, and so does everything that ruling orders.

4. **Three ceilings, before any code.** The reviewer compares three ceilings with the files the probe and the cost run needed, and item 1 adds a test part. The engine's stream source 360, the rows test 1,000, the cost harness 450; total 2,202 over 9 files. This is the amendment's item 15.

5. **What follows.** The fence is appended to the form's end, byte for byte, beginning with its empty line: 34 lines, by script. Then attempt 2 of both gates, narrow: each reads Amendment 2 with the form, says of each of its own findings whether it is closed, and reads the other gate's items for anything untrue or that cannot be built. The posture sentences and the two readings both gates gave, of the security document and of ADR-021 decision 3, are said again with the verdict. The architect's note on the template's section order asks for no change.

6. **Nothing is built before both gates pass.** The build's branch is cut from main after 32ef1ae2, whose push runs I read all green.

Work this ruling orders: the amendment's commit; attempt 2 of both form gates.

````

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
````
