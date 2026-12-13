# The reload piece's port series at c166343b: STOP; run A green, all 13 steps, the second reload seen for the first time; M-E1b not run

*Filed by the custodian. The report of the tester (Sonnet), the reload piece's port series at c166343b (Amendment 18): run A, then M-E1b, on port 5180; by the facts script its first call was at 2026-12-11T03:56:27.817Z and its last at 2026-12-11T04:24:14.820Z, on claude-sonnet-5-5 alone, its calls Bash 52, SubagentHandback 1; the 26 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 6 calls the script lists as naming the main checkout name its fixtures folder, which the brief lets it list and hash in place. Received before 2026-12-11T04:24:48Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7564 bytes, sha256 7b4fafc04436b2838b04012296bccf1a2e1428f17676563d403631003a590e1f). Nothing is changed.*

*Both starts of M-E1b ended at the attach wait with the exe untouched. The custodian's lead, by reading only: the patch it made on 2026-12-10 leaves both arms of the match `None`, so `name` has no type and the mutated source most likely does not compile. The advisor ruled on it in `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-07-the-reload-pieces-m-e1b-the-patch-corrected-in-one-token-alone-once-no-cargo-check-no-amendment-now.md`.*

---

STOP: run B (M-E1b) ended twice at the attach wait with no step line, which is the stop rule for a second end in the same run; run A green; M-E1b not run (no step ran under the patch).

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff. No usage figures at hand.

The four failure classes, as they apply here:
- Interface: I used only the suite's own launcher, `npm run e2e:project`, against the real app. I added no harness of my own.
- Result claims: every one below points to a log in D:/wt-data/reload-e1b-1211/t.
- Operator-facing lines: the step lines are verbatim from the logs of this run at H.
- Assertions: run A reached its assertions. All 13 steps passed, so E-1's second-reload part has now run for the first time. Run B reached none.

**Runs** (all times UTC, 2026-12-11; the start times were taken before the hold, so the hold wait is included)

| run | patch | exit | start / end | log | warm-up? | exe sha256 before | exe sha256 after | time before and after | as predicted? |
|---|---|---|---|---|---|---|---|---|---|
| A | none | 0 | 03:58:14 / 04:03:04 | t-04-project.log | no | 448f5dc8…cc7a | 69fef9ef…dbc818 | 2026-11-29 22:57:15 +0100, then 2026-12-11 05:02:20 +0100 | yes. Both are valid: the time is after the launch began, and the hash differs. |
| B, first start | M-E1b | 1 | 04:06:37 / 04:11:41 | t-06-project.log | warm-up (attach wait, no step line) | 69fef9ef…dbc818 | unchanged | unchanged | no run |
| B, second start | M-E1b | 1 | 04:15:13 / 04:20:22 | t-08-project.log | second attach-wait end | 69fef9ef…dbc818 | unchanged | unchanged | stop |

Both B starts ended with `attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`. The exe in the target was not rebuilt in either, so the mutated source was never compiled into a host, and M-E1b was never exercised. I did not look into why. e2e/out/app.log is an empty file from 2026-11-29. The patch was applied before both starts. `git diff H` was identical in both (diff-05.txt and diff-07.txt, checked with cmp). It held only the one line in commands.rs: `Ok(OpenProjectResponse::Opened(opened)) => Some(...)` became `Ok(OpenProjectResponse::Opened(_)) => None`.

**Run A step lines** (verbatim; none was cut at 420 characters)
```
[OPEN] PASS (5186ms): admitted; the Save control and the first pixels are there
[CLAUSES] PASS (7296ms): three clauses, the second off; the Filter section reads Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL); their 4 record_step rows reached ok
[STYLE] PASS (3494ms): opacity 0.37 and colour #112233 committed; their record_step rows reached ok
[POSE] PASS (3269ms): camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[SAVE] PASS (76ms): answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/02eb987590f6372649074204f7f47823
[READBACK-FILTER] PASS (1ms): the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)
[READBACK-STYLE] PASS (0ms): the file's style holds the fill colour #112233 and the applied opacity 0.37
[READBACK-VIEW] PASS (1ms): the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc
[SECOND-SAVE] PASS (56ms): answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back
[INSIDE-OPEN] PASS (5602ms): the copy under "parcels.parquet" in the third folder was admitted
[INSIDE-SAVE] PASS (72ms): answered "asked"; the third folder holds project.spatial and the copy; spatial://project/17671ce9ded6563551f96adf40e251c7
[NOTICE-S18] PASS (10ms): the save notices hold S18's text once; the dataset entry's locators read machine-recorded
[E-1] PASS (6850ms): the fixture was opened and saved into the fourth folder; after a reload the reopen of that folder answered "admitted", and after a second reload it did so again
```
The log ends with the fixture hash line: `project: fixture sha256 after 92ed800c…e46 (unchanged)`. It has no "left running" line.

**Run B step lines:** none, in either start. The only suite lines were the fixture line, the store and folder paths, and the attach error above.

**Session logs**
- session-1796961748.log (run A) has no lines with ` warn ` or ` error `.
- Run B wrote no session log. The only new one in the folder is run A's.
- Copies are in t-04-session-session-1796961748.log, t-04-out-project-console-ledger-1796961783700.json, t-04-out-tauri.e2e.conf.json and t-08-out-tauri.e2e.conf.json.

**Step 1 (t-01-before.txt)**
- HEAD was H and the porcelain was empty. node_modules was present in both folders.
- The patch sha256 was 2922727a…09f8, which matches the table.
- The process check found no spatial-ide-shell.exe, no listener on 5180 or 9223, and no process with an executable in the target.
- The 28 top-level fixtures matched fixtures-first-part.txt (a diff of the two sorted lists was empty). Names, sizes and hashes are in t-01-before.txt and fixtures-before.txt (100 files). The existing session-*.log names are listed in t-01-before.txt.
- Both builds ended with exit 0 and an empty porcelain (t-02-build-viewer.log, t-03-build-shell.log).
- df at the start: C: 46468 MB, D: 36181 MB.

**Step 5 and leftovers**
- The leftover check for A, the warm-up and the second B start found no spatial-ide-shell.exe and no listener on 5180 or 9223 (left-04.txt, left-06.txt, left-08.txt).
- After the warm-up I also looked for cargo, rustc and spatial-ide-shell processes with `wt.reload` in the command line and found none.
- I stopped no process.
- df after run A: C: 46459, D: 38535. After B's two starts: C: 46458, D: 38634. Neither went under 40,960 or 30,720.

**Step 6**
- No patch stands and the porcelain is empty. Each `git apply -R` ran straight after its B start and printed "reversed".
- HEAD is H.
- The fixtures' sha256 list matches the before list (FIXTURES-SAME, a diff of the sorted lists).
- The exe in the target now has sha256 69fef9efe8c7a6f12a192ea9f04bbb4dcb1d9fb9527d6eb3a9f87008adbdc818 and time 2026-12-11 05:02:20 +0100. It was built from H (clean source) during run A's launch, not from the mutated source.

**Departures from the brief**
- I made the leftover-wait call for the warm-up with `tail` commands inside it, which sent their output to the background task's output file. I did not read that file. I read app.log directly instead (empty, dated 2026-11-29).
- I created and then removed two temporary comparison files (top.tmp and ref.tmp) in my own t folder.
- The `start-NN.txt` times were taken before the hold, so each includes the hold wait.
- The brief's literal command was changed in one way: the PREFIX variables were written out and the rc and end time were written to files.
- Nothing else departed.

**Files read:** the patch, fixtures-first-part.txt, my own folder, and e2e/out/app.log and the listing of e2e/out. The e2e header, the E-1 step and the README entry were not opened. The run logs were read, not the suite source.

**Not established:** M-E1b's prediction (E-1 fails at the second reopen with skp.project_open_elsewhere). It needs the mutated host built, and both starts ended at the attach wait with the exe untouched. A further start needs the advisor's word, and the held branch's build behaviour under the patch needs a look.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-e-1-second-reload-at-c166343b-tester-report.md

No call was refused.
