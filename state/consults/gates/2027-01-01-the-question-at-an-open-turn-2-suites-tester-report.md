THE QUESTION AT AN OPEN, TURN 2, in the app at bcc429ce3f7fc41f92ac769d0c176b57beb76a54: whole unit run 2097 of 2097, T-R6 1901 ms; E9a PASS, E9b PASS, E1 to E8 PASS, E8's new cells PASS (Open, and Recover at 200 px); mutated runs red as named 6 of 8; other suites 20 of 20 passed, and the timing suite ended at its limit with 0 counted trials; VOID 0; inconclusive 2 (one mutated run, twice); windows lost none.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-suites-tester-report.md

## Doubts, first
1. **E8's least-height mutated run** turned red, but the spot did not lie open (its first reading has under true). Amendment 4 item 6 expects it open. So the Recover cell does not show that the least height is what covers the spot.
2. **E8's "live at once" mutation** ends inconclusive, twice: the live button cancels the export, and the suite checks "ended" before "off". It cannot go red by a named condition.
3. **Stop 6, timing suite:** its output does not show whether the question came.
4. **One panic line** in the timing launch (answer 6).
5. **command-bar ran twice;** the first run was stopped from outside and has no verdict.

## The six questions
**1. What ended the first command-bar run (begun 11:35:12Z, hold F).** I did not stop it. The harness's notice to me said the background command was "stopped because the system is running low on memory", and "This is not a failure of the command". That notice is my only source for the cause; I did not verify the memory state at that moment. No time limit of mine ended it: it had run under five minutes, and other background holds ran far longer. It ended between 11:35:48Z (last write of its log) and 11:35:54Z (my first reading). The suite's node process and the hold script's bash processes were no longer listed.

**2. Hold F's release.** The script never reached its release line. My call `machine.ps1 status` at 11:37:46Z printed "holds none" (the second your message gives for the stale hold). My `release -Project SpatialIDE` at 11:39:06Z answered MACHINE_NOT_HELD, "no live hold of this shell, nothing done", exit 0; I count that as no refusal.
Left running: spatial-ide-shell.exe, listeners on 9223 and 5180, and the launch's node processes. Ended at 11:37:39Z by end-launch.ps1 (run start 11:35:12Z), launch id 67332 (made 11:35:15.103Z) with its children, 18 processes; appfree.sh then 0. The app thus ran from the stop to 11:37:39Z with no live owner of the hold.
Next floor reading: 11:39:06Z, floor.sh exit 0, both drives above. Hold F had no last-of-hold reading.
To find what was left I listed, read only, processes made since 11:31Z named bash, node or spatial-ide-shell. Nothing was ended by name.

**3. command-bar-stopped.log** is my copy, made before the second run, of the first run's suite log (10 lines): up to E-REVEAL PASS, with no summary and no exit code. With times in ms, the node process number and the store folder's name masked, its 10 lines equal the first 10 of the second run's log: OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL all PASS. The second run (11:39:24Z to 11:41:38Z, same head, command and program) goes on through E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL and FIXTURES, all PASS, exit 0. I ran it again without handing back first: the app had come up, so I did not take this for a failed launch or a red. Whether the second run counts is yours to judge.

**4. T-R6** ran in the whole unit run on this head (10:14:25Z to 10:16:45Z, exit 0, 168 files, 2097 of 2097), at the usual limit (no testTimeout in either vite or vitest config, none on the test): passed, 1901 ms.

**5. Suites and mutated runs**, below.

**6. The timing run, Q5 on P.** Head bcc429ce3. Release program built by `npm run build:measure`, 11:42:49Z to 12:00:57Z, exit 0, program time 12:00:55.441Z (73350656 bytes, same before and after the run), sha256 1a6762d7c9fe080a8f9b34f5b86d201262a7e261d24e7d6a5d202444d42e1caa; libduckdb-sys built with clang-cl. File D:/wt-data/covtrial-1221/files-2/P.parquet, sha256 58a93667fe7c4d302ccb8140df11b3f5f4c5bb685e0b11679125083d91f84f60. Arguments `--q 5 --as P --label head`, full cell. Run 12:00:58Z to 12:18:26Z, exit 0.
- The cell printed that it "ended at its limit, 21 trials made again", 0 counted, "no claim on a time is made". Every trial stood at the place, asked three tiles with none ended, and pressed Apply; each lacked only the gave-way line. The session log copy has 0 such lines and 22 unplaced-rows terminals, all CompletedCounted. The source writes that line only if the statement still runs when a tile is asked for.
- This matches what the covering form already records ("Q5 on P ended at their limit of trials, since the statement gave way in none of 44", its block on what the timed runs do not say).
- What this piece's form asks of the suite: each Q5 trial after an Apply meets the question and opens over changes. All opens were admitted. The helper (`mayNotCome`) prints nothing either way, so **that the question came is not shown**.
- **Panic line**, in out/timing/measure-app.log: thread 'engine-geoparquet-stream' panicked, duckdb crate 1.10505.0, arrow_batch.rs line 46, "Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!". No time on it, so no trial can be named. The suite did not fail. engine/src/stream.rs (line 2305) wraps that fetch in catch_unwind, so by the source this is the panic hook's print of a caught panic; I did not establish that this one was caught. The branch changes no file under kernel, engine or protocol. I found it while writing this: my run script counts panic lines in app.log only.

## Own suite and mutated runs (all 2027-01-01, Z)
`node e2e/open-over-changes.mjs`, 10:23:30 to 10:34:46, exit 0, as printed:
- E9a PASS: the buttons shown at 800, at the top at 480, and at the bottom at 800 again
- E9b PASS: after a press on the panel's ground the question came at the same end and height, and Keep opened nothing
- E1 PASS: 26 cells
- E2 PASS: the block stood over the spot, the second click met no button, and the block went when the pointer left it
- E3 PASS: the second Recover asked, and Keep sent no recover_session
- E4 PASS: going on, the outline width that the second session did not set stayed
- E5 PASS: the open over an applied filter asked, and Keep sent no open_dataset
- E6 PASS: Recover was disabled while the slow open ran, and enabled at its Cancel
- E7 PASS: the saved file held the recovered filter, and the next open did not ask
- E8 PASS: Open: the export's question came off and under the pointer, the second click did not answer it, and no button moved when it went live. Recover at 200 px: the following question was as high as the answered one and covered the pressed spot, and the second click did not answer it

Fixtures' sha256 unchanged.

Readings. E3 to E7 read and print no place or height.
- E8 Open: answered block 310 px. Follower: off both, spot covered, side bottom, 310 px (256 without the least height), buttons at [21,661] and [21,690]; same after the second click. Alive after the pointer left the block: buttons at the same places, none moved; block 310 then 256 px.
- E8 Recover: answered 364 px. Follower: off both, spot covered, side top, 364 px (361 without), buttons at [21,327] and [21,356]; same after the second click. When they came alive is not read.
- E9a: bottom, block y 496, 256 px high; at 480 top, y 40; back bottom. Block x 8, width 244; map from x 266. Both buttons in the window each time. E9b: bottom, same height, both presses.
- E1: no button out of the window, at least 5 lines of text in every cell; 4 cells with cut text, as the assertion allows; in 2 cells the export ended with no Cancel button, after the readings.
- Pictures: none; the suite takes one only on a failed start.

Mutated runs: one changed line each by one anchored command, restored by `git checkout -- <file>`, status empty after each. All exit 1.
- E3 10:34:52–10:35:51, App.tsx, recovered values as the baseline: "page.waitForSelector: Timeout 10000ms exceeded" (no question at the second Recover). Red.
- E4 10:35:55–10:36:42, workspaceState.ts, admit takes the default style: "the outline width was 4 and is 0". Red.
- E5 10:36:46–10:37:07, App.tsx, Keep answers true: "1 open_dataset before the press, 2 after Keep". Red.
- E6 10:37:11–10:37:41, RecoveryOffer.tsx, place not looked at: "Recover is enabled while the slow open holds the place". Red.
- E7 10:37:45–10:38:17, App.tsx, save writes no baseline: "the open after the save: {"question":true}". Red.
- E8 live at once, 10:38:21–10:39:00, PanelQuestion.tsx: "E8 Open: INCONCLUSIVE, never a pass: the export had ended at a reading" (first reading off false, false). Again 10:41:51–10:42:32: same.
- E8 no justifyContent, 10:39:04–10:39:43: "E8 Open: a button moved when it went live" (y 607/636 off, 661/690 live). Red.
- E8 no least height, 10:39:47–10:40:47: Open passed; "E8 Recover: the following block, 361 px high, is lower than the answered one, 385 px". Red by height; spot still covered. I removed the least height at the top end only, so that the Open cell passes and the Recover cell is reached. Why the answered block was 385 here and 364 in the whole run is not established.

## Other suites (start–end, exit; all PASS unless said)
- recover 10:42:35–10:44:33, 0: RUN-1, RECOVER, DISCARD, A1, A2
- reopen 10:44:37–10:46:23, 0: R1–R10, E-CHANGED, E-REFUSED
- second-open 10:46:29–10:46:52, 0: E-SECOND, E-CRASH-UNLOCK
- selection 10:46:58–10:57:11, 0: 18 PASS, 0 FAIL; EXPORT-TODAY SKIP (by design)
- jobs 10:57:15–10:57:46, 0: 11/11
- unplaced-rows 10:57:49–10:59:25, 0: E1–E5
- console 11:02:51–11:10:39, 0: 12 PASS; COPYTRUNC' passes as NOT-REACHABLE; MEASURE' SKIP (opt-in)
- regression 11:10:45–11:16:02, 0: 17 PASS (A1' to C2'/C3')
- table 11:16:11–11:17:29, 0: PC-E1–PC-E4 (zone counts as ordered)
- project 11:17:46–11:18:31, 0: 13 PASS
- recording 11:18:35–11:18:48, 0: OPEN, APPLY, STYLE, RESET, RECORD
- conditions 11:18:52–11:19:12, 0: 15/15
- colour 11:19:15–11:20:06, 0: PB-E1–PB-E5
- filter-panel 11:20:10–11:20:57, 0: 5 PASS
- admission (admission-remediation.mjs) 11:21:02–11:22:27, 0: 14 PASS
- publish 11:22:33–11:30:58, 0: OPEN, APPROVED', TAKEN', CHANGED', FILTERED'
- layout 11:32–11:32:26 (from 11:31:14), 0: 13 rows PASS; BURST is recorded, not asserted
- attributes 11:32:30–11:35:08, 0: PA-E1, PA-E3
- command-bar 11:39:24–11:41:38, 0: 15 PASS (second start)
- source-changed 11:41:44–11:42:17, 0: 8 PASS
- unplaced-rows-timing 12:00:58–12:18:26, 0: answer 6

## Stops
Form section 5: 1 not met (E1). 2 not met (E2). 3 not met in the E9 readings; E1's cells I checked only by its PASS. 4, 5, 7 not judged by these runs. 6: console, jobs, regression, table, unplaced-rows passed with the helper, which fails if no question comes; no suite outside the six failed; timing not shown. 8 not met as far as E6 reads. 9 not met: no diff in styles.css, kernel, engine, protocol.
Amendment 2: both E9 buttons shown; no change of end or height seen beyond what Amendment 4 item 4 allows.
Amendment 4 item 9: item 3's tests are green in the unit run; their red on the merged code was not checked. 37 files, 1,846 lines of 1,850: not met. E8 Recover's spot is covered: not met.
Item 10 "Wrong if": not observed. The followers stood at bottom and top, the ends item 6 names; E8 prints no end of the answered block. No second click pressed anything.

## The builder's list
- E8 Recover: top end yes; follower alone lower than the answered block yes, but by only 3 px (the guard passes by 2); spot not open.
- E8 Open: higher while off than live, yes (310, 256); no button moved.
- Both mutated runs made (above); E1, E2, E9a, E9b PASS again. E6 and E8 were not inconclusive in the unmutated run.

## Build, holds, departures
- `npm run build` 10:13:31–10:14:25, exit 0. Warm-up 10:16:45–10:21:08, exit 0, ended by its launch id. Debug program time before it 09:05:57.547Z, after it 10:20:52.074Z (inside it; 92768256 bytes; sha256 77e4dde63f024c9427ef47492413d6536d5bd3df92dcfa7cf4b0dd401b718b11); 20 of the files listed under debug name spatial-ide-shell, no libduckdb-sys. That time and size held before and after every later run. No floor reading was under.
- Holds: A 10:13:30–10:22:59; B 10:23:28–10:40:54; C 10:41:49–10:59:32; D 11:02:50–11:17:36; E 11:17:45–11:31:03; F 11:31:13, stopped (answers 1, 2); F2 11:39:22–11:42:24; G 11:42:48–12:18:29.
- Window: the warm-up, the own suite (14 lines) and the least-height run print "window stayed: true"; other suites print no such line. No finished run's log has a closed-page message; nor has the stopped one's.
- Left running: nothing on 9223 or 5180 and no spatial-ide-shell.exe at 12:23:57Z; head unchanged, status empty.
- Other departures: `--reporter=verbose` on the unit run; two unplaced fixtures copied from pa-build-1222 into the checkout's ignored target/ folder, where that suite reads; I was stopped by the login after starting G, which ran on alone.
- Within the time limit and the log bound.

## What this does not show
Anything about the question on a release build (only the timing suite used one); how it looks (no pictures); panic lines in the development launches (app.log stayed at 0 bytes, so nothing is said of them); whether the panic line or Q5's result occur on main. I did not look at the machine's log (outside my places).

Harness classes: the suites drive the app's window, opening through its e2e hook with real clicks on the question; every result here is in a log under D:/wt-data/ask-t2-1231/runs/logs or runs/out; I wrote no results file; Q5 did NOT reach a counted trial, and the live-at-once mutation did not reach its off check.

Model: Sonnet 5.6 (claude-sonnet-5-6), no override known to me; my context was compacted during this task. No usage figures at hand.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
