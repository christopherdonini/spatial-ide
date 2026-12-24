NARROW READ: PASS WITH NOTES

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-amendment-2-narrow-read-reviewer.md

Read at: cut/covering-unplaced-rows @ f07f76cd75e350ceb85d485ce3351703f4393f4c.

Classes: no Correctness or Evidence finding blocks. N1 is a false record fact (Documentation, must-fix). It must be fixed before the results section and the closing amendment repeat it.

## 1. The commit (by script)

- One file changed. The old 35,972 bytes are the exact start of the new 40,920. LF only, and the file ends in a line break.
- The three full commit ids in the text exist and are commits.
- 291101fb364712a45aba9b69c729b202cce008a1 is the first commit of the test file, and the loop is in it. The test file's later two commits keep the loop. The test at this head equals the one at 73de59225.

## 2. Against the rulings

**ADV-2026-12-23-26**

| Item | Result |
|---|---|
| 1 | carried |
| 2 | carried, but one fact in it is false in the ruling as well: "no report of the build said it" (N1) |
| 3 | not carried: the advisor's reading that the tile comes about 50 to 60 ms later. No harm; the figures are in the record |
| 4 | carried, with (b) as changed by -27 |
| 5 | carried. Its ground for the cancel being cheap (7.7 and 23.1 ms) is left out; no harm |
| 6 | carried |
| 7 | **half missing**: a gate's yes on a refusal for want of a lease must also go to the advisor before the merge request (N2). That the engine's two marks are not read is also left out |
| 8 | the three merge conditions are carried. That nothing in the app asks for the statement until P-B is left out; §2.9 of the form already says it |
| 9 | carried. Sending the figures and the outcome to the advisor stands only in the ruling's list of ordered work |
| 10 | carried |

**ADV-2026-12-23-27**
- Items 1, 3 and 4 are carried.
- Item 2 is carried, and made stricter: size as well as sha256. No harm.
- Item 5 is order of work and is met so far. Item 6 is order of work.

**Said without a ruling:** only explanation, namely how BA and BF were made and that the statement "reads the whole file" (N3).

**Filing:** neither ruling is in `state/directives/` on main at 91cdaa202. The amendment names them as its authority, so they must be filed no later than main takes the text.

## 3. Facts

- **The three stops:** cells and names match the record. By my arithmetic from its figures, 1/64 b is 49.548 ms above and not met.
- **"Started again and again":** true. In `the_unplaced_rows_timed_series` a thread repeats `drain_statement` on a second `Dataset` until the tile's first batch has come. It starts 5 ms before the tile.
- **"No report of the build said it":** false. The near-quarter worker report, on main since f0210d332363dfadfc02162baad5e862b7ef72ad and before the series ran, says in its row for cell 4: "The beside case drains the statement in a loop on a second `Dataset::open` of S in another thread, with 5 ms of start-up". Its verdict there was "the rest as the form says". So it was reported, but not named as a difference.
- **BA and BF:** right by the probe's `rewrite`, `hit` and `recipe_first_kind`. BA has NaN as the smallest x in every row; BF has it in the last row of each of 13 groups. Size and sha256 of BF match the trial report. The file in the trial's folder has that size; I did not hash it.
- **BF read whole:** not exact. The trial report gives 151,671,374 bytes read of 152,745,984.
- **R6 as ground for the prediction:** sound. `child_r6` runs one statement, and the tiles start when it raises its flag. Three limits:
  - On the near quarter, p95 was 113.080 beside and 92.517 alone. That is 20.563 ms more, a ratio of 1.222: over one tenth, under 50 ms.
  - Its three 1/64 tiles ran together and are not §6's three areas.
  - Its connections were opened and its statements prepared before the clock started.

## 4. Can the cells be built and run as registered?

Yes. The worker must not decide these points alone; I give the reading that keeps the registered words.

1. **Same moment.** Both threads are ready. The statement's thread raises a flag directly before it calls `stream_unplaced_rows_with_cancel`. The tile's clock starts when it sees the flag. No 5 ms sleep.
2. **One statement.** It is drained to its end once and joined before the next trial.
3. **Quiet start (the most important).** `first_batch` drops its stream after one batch, which cancels it while its producer still runs. Today `Dataset::open` and the sleep hide some of that. Without them, a cancelled "alone" tile would run into the "beside" tile and could make a false stop. Before every start, alone and beside, wait until `active_leases()` is 0 on both handles.
4. **Handles.** Open the second handle once per file, before the trials, so no open falls between alone and beside.
5. **Extents.**
   - The test has one setting, for S. BF takes the same values, since its geometry and its other box members come from S.
   - P needs its own. By the probe's `write_p` I compute 2600000,1200000,2726480,1326440; the worker confirms this from the file. S's extent must not be used for P.
   - The run prints each extent.
6. **A mark is not a stop.** `Table::row` puts every met rule in `stops`, and the test then panics. (b) needs its own verdict word and must not panic. All rows of (a), (b) and (c) print before any panic for (a).
7. **These cells only.** They need their own ignored test, run by its exact name. The tester's last command used `--ignored` with no name and would run the drains, the cancels and the loop again. The new test's name is reported, because §4 of the form names only one.
8. **(c) in one trial.** Three instants: the entry called, `next_into` giving None, no lease active. The second is taken inside the drain, not after `drain_statement` has returned.
9. **Files.** The `Files` struct, the stand-ins and the module comment gain BF. The old cells' printed labels take the true name.
10. **Overlap, printed.** For each beside cell, print the statement's own p50 and in how many trials it ended before the tile's first batch. Without this, "beside" is not shown. It adds no cell and no limit.

**A wrong test that fits the words:** it starts a thread, sleeps 5 ms, then times the tile. On S the statement's drain took 17.527 ms at p50 in R1, so much of it would be over before the tile starts. The rule would then be "not met" because little ran beside the tile. The mirror fault is point 3, which gives a false "met".

**Prediction, by reading:** the second figure of (c) is close to zero. `stream_inner` settles the lease before the channel closes, and the comment at the top of `engine/src/pool.rs` says the same for a natural end.

## 5. The decision

- "Met in any cell" and "met in none" cover every complete run, and each names one consequence for P-B. A missing cell is not covered (advisor, item 3).
- **§5 and §6 of this form** say that a met stop stops the piece and goes to the advisor. The amendment lets the piece go on if (a) meets its stop. That is ADV-2026-12-23-26 item 6, and the amendment says so. No conflict with §9 or §10.
- **P-B's form:**
  - Today a camera change leaves a running statement running (§2.5). The ruling foresees that change.
  - Run Q3 of P-B already times a tile on P with the statement running, under the same rule, as a stop. If "met", Q3 must be reworded, since the statement would then be cancelled. If "not met", Q3 stays and can still stop P-B.
  - The gap "One gap" agrees with P-B's own gap that the cost past the share is not measured for a tile.

## 6. What becomes untrue

**In the form above Amendment 2,** none of it blocking:
- §3's timed files are S, P and BA; BF now joins them for (b).
- §4 names one timed test; there will be two.
- §6 speaks of one series; there will be two.
- §7 and Amendment 1 give the tests ceiling as 2,000. Amendment 2 says 3,500 and names no source (N4).

**In the last section of `kernel/RESULTS.md`:**
- Rename four row labels: "first batch S, near quarter, beside", "first batch S, 1/64 a, beside", "first batch S, 1/64 b, beside", "first batch S, 1/64 c, beside". Each becomes "... beside the statement started again and again". Figures and stops stay.
- "tile first batch = the entry called, to the first batch" is given as the form's words. Add there that "beside" was the statement started again and again, not one statement.
- "**Beside the tile** the statement runs on a second handle of S" becomes: the statement is started again and again on a second handle of S for as long as the tile's first batch takes, and has been since the test's first commit. Use N1's fact there, not "no report".
- "**Stops met: three, all in the tile cell.**" stays, with one added sentence pointing to the new cells.
- "**Files**" gives S, P and BA. The new cells' record gives BF's size and sha256, and the extents of P and BF.

## 7. What blocks

Nothing blocks the test's commit or the run, provided the worker's brief carries points 1 to 10 of part 4. N1 comes before the results section's sentence is written.

## Corrections

I checked by script that the OLD of each pair stands once in the form.

**N1**, blocking for the results section and the closing amendment, not for the run
~~~
and no report of the build said it.
~~~
~~~
and one worker report of the build said it in its table, without naming it as a difference from the form (line 24 of `state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-tests-near-quarter-worker-report.md` at f0210d332363dfadfc02162baad5e862b7ef72ad, sha256 of that line b6820f295c857696360397b376f0da79c995d980d7db1fd9cd70d8fef18f0784).
~~~

**N2**, not blocking for the run; needed before the build gates
~~~
If its p50 is above 20 ms on any file, it goes to the advisor before the merge request.
~~~
~~~
If its p50 is above 20 ms on any file, or a build gate answers that a request made at once after the end can be refused for want of a lease, it goes to the advisor before the merge request.
~~~

**N3**, not blocking
~~~
in which one row of each of the 13 row groups has such a box; the statement reads the whole file.
~~~
~~~
in which one row of each of the 13 row groups has such a box; the trial's statement read 151,671,374 of its 152,745,984 bytes.
~~~

**N4**, not blocking
~~~
- **Size.** The test's lines stay inside the ceiling the advisor ruled for the tests, 3,500 with the fixtures counted in.
~~~
~~~
- **Size.** The test's lines stay inside the ceiling the advisor gave for the tests by a message recorded under ledger 1223l, 3,500 with the fixtures counted in. It is over the 2,000 of §7, which is recorded as class 8.
~~~

**N5**, not blocking
~~~
whose cell R6 ran one statement beside the tiles (`state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md`).
~~~
~~~
whose cell R6 ran one statement beside the tiles (`state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md`). There the near quarter's p95 was 113.080 ms beside and 92.517 ms alone: over one tenth, under 50 ms. Its three 1/64 tiles ran together and are not the three of §6.
~~~

## For the advisor

1. **ADV-2026-12-23-26 item 2** orders a sentence that is false (N1).
2. **The sentence for "met in none".** It would say that the loop's cost was not found beside one statement. The rule can be unmet while a tile is clearly later: R6 was 20.563 ms later at p95 and unmet. I propose that the record says the rule was not met and gives the p50 and p95 differences. It is a declared outcome, so I give no pair.
3. **A missing cell** (BF's hash differs, or a run breaks) has no declared outcome. I propose that it does not count as "not met" and goes to the advisor.
4. **(a) may show little.** On S the statement is short beside a tile, so "not met" there is likely by its shape. P and BF carry the weight. Point 10 of part 4 makes this visible.
5. **The lease question asks only about the end.**
   - By my reading the engine cannot refuse after an end the consumer has seen.
   - After a cancel it can: the comment at the top of `engine/src/pool.rs` says that at the ceiling a consumer that cancels and at once asks again can be refused.
   - The consequence for P-B is exactly a cancel followed at once by tiles. I propose that the gates' question names that case too, and that P-B's amendment answers it.
6. **Q3 of P-B** must be reworded if the comparison is met (part 5).

## Files read

- In D:/wt/pa-build-1222:
  - `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`: §0 to §3 and §5 to §11; §4 by search only
  - `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`: §2, §5, §6 and most of §10
  - `engine/tests/unplaced_rows_timing.rs`, whole
  - `engine/src/stream.rs` and `engine/src/pool.rs`, in part; `engine/src/dataset.rs` by search and a short part
  - `kernel/RESULTS.md`, last section
  - the filed probe: the parts on files, areas and R6; and the trial's report: R6, BF and sizes
- From main, through that checkout's git: three P-A worker reports in part (the near-quarter report's cell table and closing note, build report 3, the second correction of the timed test), two more by search; ADV-2026-12-23-21 by search; the 1223l entry of `state/CUT-STATE.md`.
- D:/wt-data/pa-am2-1223/ruling-26.md and ruling-27.md, sizes and sha256 as in the brief; series-tester-report.md, whole.
- Written: D:/wt-data/pa-am2-1223/w/check1.mjs, ext.mjs, olds.mjs.

## Not read

- §1, §3, §4 and §7 to §9 of P-B's form, and part of its K10
- the per-trial tables of the trial
- the data-plane and kernel code
- docs/09, ADR-019 and ADR-020

I did not judge the engine's handling of the database crate's panic; that is for the build gates.

## Departures from the brief

- I read a few filed reports and one ledger entry on main, to test the sentence about the build's reports and to find the source of the 3,500.
- The trial's report and P-B's form each printed more than the tool shows. I read them again in parts and opened no saved copy.

Refusals: none.

---

*Filed by the custodian: the reviewer's narrow read of Amendment 2 of the form of piece P-A, at f07f76cd7 of its branch, whole, as it arrived (14091 bytes, sha256 a7431f632dd17238adbf71e4967201f95330f1cf59c2798c9c99e1b30508176f). The custodian checked its finding N1 on main: line 24 of the near-quarter worker report says what the reviewer quotes, and its sha256 is the one given. The custodian had told the advisor the contrary, and has said so to the advisor.*
