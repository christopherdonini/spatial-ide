VERDICT: PASS WITH NOTES - the longer limit, pull request 574 at c58d69d03: runs beside a compile 3 of 5, cut off 0, longest time of T-R6 8234 ms; the setting reaches every test yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

All five runs lay inside the hold. Full load is shown for runs 1 to 3 only, and run 3 did not finish: the script's own 300 seconds ended it, not the limit of twenty.

**1. The diff (seen).** Two files against main: the test file, 4 added and 0 removed, and the form, 30 added. The four lines are two of comment, the setting and a blank. No assertion, step or product line changed. Declared budget 8, used 4.

**2. Does the setting reach every test, and no other file?**
- **Every test (seen).** With a temporary line that printed the limit each test holds, all eight printed 20000. With 5 in its place, each of the eight run alone ended with `Test timed out in 5ms.` The line was put back; the file's bytes equal those before, the tree is clean.
- **No other file (by reading, runner 5.0.1).** The setting is stored in the worker's own configuration. Each test takes its limit from there when it is declared, which is after this line. After each file the runner restores the old values. It is the only such setting under `frontends/shell/src` (seen).
- **Shorter limits that stay:**
  - Hooks keep 10 seconds (seen: a hook I made hang ended with `Hook timed out in 10000ms.`). The file's two hooks reset stand-ins and unmount the page, so I do not expect this load to reach it. Their time was not measured.
  - The runner gives a worker 90 seconds to start (by reading). Loading before the first test took 259 s in run 3. That limit did not fire, but it is not this file's to set.
  - The tests have no timed wait of their own.

**3. The comment.**
- "Four times the runner's own limit": true.
- "beside a compile that keeps every processor busy": true by the report.
- "these tests were cut off at 5 seconds": too wide. The report has one test, T-R6, cut off in three runs of five; the other five passed. See finding 1.
- "no assertion failed": true.
- The reader sees why the file differs and where the reason stands. The named report is on main and not in this head, so it resolves after the merge.

**4. Amendment 1.** True of what I saw: 20000 gives eight passed; 5 on the whole file gives eight failed, two by the limit; 5 on each alone gives eight by the limit. On the six it says enough: another reason, so that run alone proves nothing, and item 3 closes the gap. All six failed with `no element matches .admission-open-project`. Its words read as if the missing element had been left behind. That an earlier test causes it follows from item 3; how it does so is not shown.

**5. The five runs** (2027-01-02, UTC; seen)

| Run | Begin | End | Average before | T-R6 | Longest other | Result |
|---|---|---|---|---|---|---|
| 1 | 01:51:55 | 01:53:03 | 92 % | 6254 ms | T-R5, 5859 ms | 8 passed |
| 2 | 01:53:19 | 01:55:28 | 100 % | 4757 ms | T-R5, 5967 ms | 8 passed |
| 3 | 01:55:47 | 02:00:55 | 100 % | 8234 ms | T-R5, 7152 ms | 6 passed, 2 not finished |
| 4 | 02:01:13 | 02:02:00 | 100 % | 1657 ms | T-R5, 1391 ms | 8 passed |
| 5 | 02:02:05 | 02:02:23 | 53 % | 1485 ms | seventh test, 1525 ms | 8 passed |

- **Run 3.** 259 of its 300 seconds went into loading. Its first six tests ended at 02:00:46 and the run was over by 02:00:55, so the seventh test had at most ten seconds and was not cut off by the limit of twenty.
- **What stood beside them.** The hold "a click that finds nothing: the runs in the app", begun 01:51:38, was found before each run. That a compile ran is not shown by the hold's line. The averages and times fit one for runs 1 to 3. Run 4 read 100 % before it, but its times are near the quiet ones; run 5 had no full load before it.

**6. Is twenty seconds enough?** Yes, for the load seen.
- The longest time, 8234 ms, is 41 % of the limit and about six and a half times the quiet time of part one. A test would have to run about 2.4 times slower than in run 3 to be cut off.
- At the old limit T-R5 would have been cut off in runs 1, 2 and 3, and T-R6 in runs 1 and 3. So a limit for the whole file is right.
- It would be too short with a heavier load than run 3's (two compiles at once, or memory and disk also short, which the 259 s of loading hints at), or if tests grow by more rounds.
- A test that waits for ever still fails, at 20 seconds. One cut-off test can bring down those after it, as the run with 5 shows, so read the first failure.

**7. The form's claims.**
- Scope, one file and under 8 lines: holds; the form is the second file of the diff.
- "Fifteen seconds later": true for each test that waits for ever. A test that loops without a pause is ended by neither limit (by reading).
- What it may not claim: kept. Neither December's load nor the app's speed is claimed.
- Its test line asks for five runs beside a compile: met in part, see finding 2.

**8. Posture** (from the diff alone)
- (a) changes nothing: no security rule or boundary is touched; only a test's limit and a form.
- (b) changes nothing: no code that lets a consumer onto the data plane is in the diff.
- (c) changes nothing: no command, permission or call open to the page is in the diff.

**FINDINGS**

Blocking: none.

1. **Documentation, wording alone; fix before the merge.** The comment in the test file; a worker's line, not the human's.
   OLD: `these tests were cut off at 5 seconds with no assertion failed`
   NEW: `one of these tests was cut off at 5 seconds in three runs of five, with no assertion failed`
   Checked against part two: one test, T-R6; three of five; each failure the runner's line on the limit. OLD stands once. A comment alone; no second gate.
2. **Evidence, not blocking; for the advisor who merges.** ADV-2027-01-02-12 item 3 asks for five runs beside a compile. Three are shown under full load, one of them unfinished. I do not block: no run reached the limit, and all three loaded runs had a test past the old one. I started nothing again, as ordered.
3. **Note, no change asked.** The words on the six in Amendment 1, item 2 (answer 4). The form is append-only and the meaning can be recovered.

**NOT ESTABLISHED**
- What `vitest.config.ts` in `frontends/shell` sets. I saw its name in a listing and did not read it: your order names `vite.config.ts`. The run's print shows a project name, so it probably splits the tests. The limits of 5 and 10 seconds are shown by runs without it.
- Whether the plan carries the line on other files (the ruling's item 4); the plan was not among my places.
- The text of docs/09, for the same reason.
- The last two tests under run 3's load. They took at most 4359 ms in runs 1 and 2.
- CI: the list shows twelve jobs, all at this head and all successful; I read the list, not the jobs.

Beyond the files you named, inside the checkout: one search of `frontends/shell/src` for the setting, and this test file's history. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2027-01-02-the-test-of-the-not-applied-line-a-longer-limit-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
