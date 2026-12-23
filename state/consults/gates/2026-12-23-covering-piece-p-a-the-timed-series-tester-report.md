COVERING P-A TIMED SERIES: STOPPED at step 0 (reading the timed test before the run): engine/tests/unplaced_rows_timing.rs has no uncounted run for two cells, and the brief says to stop and not change it.

Model: I run as Sonnet 5.5 (claude-sonnet-5-5, from my system note; I opened no file to confirm it). No model override and no context handoff.

What I checked, all read only:
- The worktree D:/wt/pa-build-1222 is at HEAD fd813345d1309849162dc180dacf532092831386, and `git status --porcelain` printed nothing. Both start checks passed.
- `which clang-cl` gave /c/Program Files/LLVM/bin/clang-cl.
- I made only the folder D:/wt-data/pa-build-1222/t and its tmp subfolder. There is no t-01 file, so step 1 was not run: no floor check and no sha256 of the three files. I ran no hold, no build and no series. I made no commit, no push and no change to kernel/RESULTS.md.
- I read sections 0, 2.8, 5 and 6 of the form and the whole test file.

The test against section 6's table, by what I read:
- Drain on S, P and BA: present, with one uncounted run before the counted trials. It has the trials from UNPLACED_TIMING_TRIALS (20 when the variable is absent) and p50 and p95. The stops are 61.8, 501.3 and 1563.8 ms, each printed from its comparison.
- BA count and limit line (P4): present. It prints the count and whether the limit was reached.
- First batch on S, near quarter and three 1/64 tiles, alone and beside the statement: present. Trial 0 is uncounted, and there is a p95 comparison with the over-a-tenth and over-50-ms rule.
  - The "beside" statement runs on a second handle of S, as the brief says.
- Cancel on P and BA: **missing its uncounted run.** The 20 counted trials start straight away. Trials whose stream ended before the request are counted and made again, and the stop is p95 at or above 100 ms.
  - The cell does follow the drain cells in the same test, so the file is warm. That is not the "one uncounted run of each cell" that section 6 and the brief name.
- Lease cell, S, P and BA: **also missing its uncounted run.** It is 20 counted trials with no prior run of the cell.
  - It measures the entry called, to the lease given back. The loop is `while ds.connections().active_leases() != 0 { std::thread::yield_now(); }`, so it asks again with no fixed interval and yields its turn between questions.
  - That is the departure ADV-2026-12-23-21 records. The test prints "lease held, S/P/BA" with "no stop" and the loop is not in the printed line. RESULTS.md and the report would have had to carry the measured span's words, the form's span, the containment and the upper-bound wording.
- The test has no per-file line for the lease cell against the drain's p95 of the same file. That would have been my script's output.
- Environment: UNPLACED_TIMING_FILES, UNPLACED_TIMING_EXTENT and UNPLACED_TIMING_TRIALS are read as the custodian said, and the first line prints "stand-in" or "the trial's".

Why I stopped: the brief says that if a cell, an uncounted run, 20 trials, p50 and p95, or a stop printed from its comparison is missing, I stop and do not change the test. Running anyway would record a series that lacks the form's section 6 "after one uncounted run of each cell" for the cancel and lease cells. That is a decision for the custodian or the advisor.

Options for the custodian:
- Have a worker add an uncounted run to the cancel and lease cells, then re-dispatch me.
- Or get a ruling that the warm-up from the preceding cells suffices, and tell me so.

Both are outside my brief. My folder is empty apart from tmp, so a re-dispatch starts clean.

Floors, files, tree: not checked after, because I ran nothing. Files unchanged: not checked, since I did not touch them. The tree was clean at the start, and I made no git write.

Files I wrote: none. I made the empty folders D:/wt-data/pa-build-1222/t and D:/wt-data/pa-build-1222/t/tmp.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-series-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report of the first start of the timed series, whole, as it arrived (4000 bytes, sha256 36c47439076b7c21ccef4c57997ae188979ca7fad1e8d3fc9af2ee484cdeb9bc). Nothing was built or run. The custodian read the two cells in the source: the tester is right.
