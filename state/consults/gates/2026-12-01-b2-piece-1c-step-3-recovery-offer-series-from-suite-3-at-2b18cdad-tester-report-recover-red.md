# b2-piece-1c-step-3-recovery-offer: the tester's report of the series from suite 3 at 2b18cdad, 24 green and recover red on its first run

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T08:31:07Z, and its message was received before 2026-12-01T09:36:09Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T08:31:02Z to 2026-12-01T09:34:53Z, 141 on claude-sonnet-5-5; its calls: Bash 136, Read 4, SubagentHandback 1; 68 of its calls name the main checkout only as the shell's starting folder, and 8 name it only by the shared fixtures folder or its filter-zoned.parquet, as its brief allows. As received, 13121 bytes, sha256 510def8c4d929f3491dc8dc790ad45a9075045110c962f6c98a47557ffeaacde. One change by the custodian: the temp folder's full path is masked to <temp> where the report names a store, 3 times. This report is no gate verdict and takes no gate-log row. Its words are the tester's.*

---

RECOVERY SERIES: 24 green (2 of them in its first part), 1 red (recover: `[RECOVER] FAIL (40830ms): no .recovery-entry-text appeared at start`), 0 VOID, 0 not run; instruments debug-session exit 0, residency-harness exit 0; not in the series: conditions, conditions-baseline, colour-refill

Model: Sonnet 5.5 (per my definition), no override, no context handoff. No token figures at hand.

Failure classes for this harness:
- Interface: every suite ran through its own README or package.json command, so the harness is the product's interface.
- Results table: every result below points to a log, `rs-NN-*` in D:/wt-data/recov/rs2-1201/, that exists.
- Operator-facing lines: they describe this commit, 2b18cdad, and nothing older.
- Assertion: every suite reached its assertion lines. recover reached RUN-1 and failed at RECOVER.

Where the second start stopped: before suite 3, because C: was under its floor. The custodian then emptied the two cache folders of the app's webview data (ADV-2026-12-01-05 item 2). This part went on from suite 3 at the same head and target. It made no build, no cargo command and no git write.

Checks first: HEAD was 2b18cdad1a41a6836a17be44982c51cfdb17447f and the porcelain was empty. I stopped at no check. No warm-up was needed, and none was used, so each suite has one run. No PAUSE file was present at any boundary, so there was no ACK and no pause.

## The 27 lines
1. admission-remediation: green, in the first part; not run again.
2. attributes: green, in the first part; not run again.
3. colour: green (exit 0). PB-E1, PB-E5, PB-E2, PB-E3 and PB-E4 PASS.
4. command-bar: green (exit 0). OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL and E-SEL PASS. The fixture sha256 is unchanged.
5. console: green (exit 0). HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS' and LABEL' PASS. MEASURE' SKIP, as the suite's own opt-in.
   - The started suites printed only these two lines:
     - `[e2e:regression] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-Bbtcrr`
     - `[e2e:admission] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-Bbtcrr`
   - `[REGRESS'] PASS (392295ms): npm run e2e:regression exited 0 (317817ms); npm run e2e:admission exited 0 (74478ms); both attached to THIS run's own already-launched app (same fresh session)`.
   - REGRESS' did not fail, so there is no admission line for the advisor.
6. debug-session (instrument): ran, exit 0. Its last lines: `Errors observed: 1`, `[console] Failed to load resource: the server responded with a status of 404 (Not Found)`, `Full report: D:\wt\recov\frontends\shell\e2e\out\debug-session-1796114589992.json`. I made no comparison with an earlier series.
7. export-view: green. `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`.
8. filter: green. OPEN, FILTER' and REFUSED' PASS.
9. filter-panel: green. OPEN, PANEL', PANELREFUSE', CLEAR' and FIND' PASS.
10. layout: green. OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, BURST and FIXTURES PASS.
11. open-fills-fit-view: green. `==== 4/4 PASS ====`.
12. pan-anchor: green. `==== 16/16 PASS ====`.
13. project: green. OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE, NOTICE-S18 and E-1 PASS.
14. publish: green. OPEN, APPROVED', REFUSED' and FILTERED' PASS. `[EXPIRED'] SKIP: no TTL-shortening env/test knob exists for PENDING_ATTEMPT_TTL (600s, publish.rs)…`, which is the suite's own skip.
15. recentre-crossing: green. `==== 6/6 PASS ====`.
16. recording: green. OPEN, APPLY, STYLE, RESET and RECORD PASS.
17. refusal-contract-baseline: green. OVERCEIL', REOPEN' and SLOW'/CANCEL' PASS.
18. regression: green (exit 0). A1' to C2'/C3' PASS and NET' INFO.
19. reopen: green. R1 to R10 and E-CHANGED PASS.
20. residency-harness (instrument, default mode): ran, exit 0. Its last lines are measured step lines, for example `[zoom-out-1] measured wallMs=690 firstPixel=30.100000381469727ms features=225 bytes=56904 …`, then `Evidence file: D:\wt\recov\frontends\shell\e2e\out\residency-harness-instrument-on-1796116649980.json`. No comparison with an earlier series was made.
21. second-open: green. E-SECOND and E-CRASH-UNLOCK PASS.
22. selection: green. `[selection] 18 PASS, 0 FAIL`. EXPORT-TODAY SKIP, as the suite's own.
23. source-changed: green. S1 to S5c PASS and fixture-integrity PASS.
24. source-watch-idle: green. W1 to F3 PASS and fixture-integrity PASS.
25. style: green. OPEN, STYLE', OPACITY', OUTLINE', DOC' and RESET' PASS.
26. table: green. `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`.
27. recover (E-RECOVER): **red**, exit 1.
   - Verbatim step lines:
     - `[RUN-1] PASS (13053ms): unsaved-8895eac7c685464c1c9d1a9f02f644ff: two steps recorded (filter.apply, style.set), the process tree killed`
     - `[RECOVER] FAIL (40830ms): no .recovery-entry-text appeared at start`
   - It printed a step line, so it is not void and was not run again.
   - It stopped after two launches. DISCARD never ran.
   - Its app.err.log was absent. app.log was 0 bytes, with the old 07:56 date, so it is not this run's.
   - Its scratch store is kept, as the suite says: `<temp>\spatial-recover-1btsO7`.

Not in the series:
- conditions and conditions-baseline: this tree holds milestone 5's PR A only through d6c2daf6. Their runs at d6c2daf6 are on record. They run on this branch once it holds f1a32558 or a later PR A head (ADV-2026-11-30-25 item 5).
- colour-refill: this tree holds the older copy of `colour-refill.mjs` (ADV-2026-11-29-18 item 6, by ADV-2026-11-30-25 item 5).

## Before state (rs-12-before.txt)
- HEAD and porcelain were as above. df was C: 41457 MB and D: 39886 MB.
- No spatial-ide-shell.exe ran, and there were 0 LISTENING rows on 5180 and 9223.
- 28 fixture files, with 100k-happy-path.parquet and filter-zoned.parquet among them. Names, sizes and sha256 are in rs-12-fixtures-before.txt.
- All the required files and folders existed:
  - release exe: 73263616 bytes, 08:38 local;
  - debug exe: 92506624 bytes, 08:58 local;
  - viewer-asset-hashes.json: 261 bytes;
  - NOTICE.txt: 3506979 bytes;
  - both node_modules folders.
- Newest three session logs: session-1796112111, session-1796111934 and session-1796107857.
- `e2e/out` held 4 files: the admission-remediation trace, a 0-byte app.log, tauri.e2e.conf.json and tauri.measure.conf.json. It is listed in rs-12-before.txt.
- Temp `spatial-*` folders: about 100 old ones, plus `spatial-store-lModJx` made by the second start. They are listed in rs-12-before.txt.

## df -m (C: MB free / D: MB free)
| Boundary | C: | D: |
|---|---|---|
| Start | 41457 | 39886 |
| after colour | 41431 | 39885 |
| after command-bar | 41398 | 39883 |
| after console | 41392 | 39870 |
| after debug-session | 41393 | 39858 |
| after export-view | 41392 | 39858 |
| after filter | 41391 | 39857 |
| after filter-panel | 41391 | 39856 |
| after layout | 41373 | 39854 |
| after open-fills-fit-view | 41376 | 39854 |
| after pan-anchor | 41375 | 39854 |
| after project | 41375 | 39853 |
| after publish | 41399 | 37760 |
| after recentre-crossing | 41369 | 37760 |
| after recording | 41367 | 37759 |
| after refusal-contract-baseline | 41371 | 37759 |
| after regression | 41365 | 37750 |
| after reopen | 41365 | 37739 |
| after residency-harness | 41371 | 37738 |
| after second-open | 41371 | 37738 |
| after selection | 41340 | 37608 |
| after source-changed | 41338 | 37521 |
| after source-watch-idle | 41337 | 37464 |
| after style | 41340 | 37406 |
| after table | 41339 | 37349 |
| after recover | 41343 | 37320 |
| End | 41343 | 37320 |

C: stayed above 40960 MB throughout. D: fell about 2.5 GB, most of it at publish (about 2.1 GB). Only `D:/wt/recov/target` and the e2e out folder are known to have grown. I did not measure the D: growth further.

## table's oracle
Lines 44 and 45 of the report, byte-copied (verbatim):
- `  `wrote C:\dev\wt\console67\kernel\../target/fixtures/manual-walkthrough\filter-zoned.parquet (2000 features, 24014 vertices, zone_counts=[402, 392, 389, 421], zone_nulls=396)``
- `- (c) sha256 of my copy and of the shared copy are both `92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46`. They are identical, so run 12 was made.`

The shared copy's sha256 was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 right before table (rs-12-oracle-sha-table.txt) and again right before recover (rs-12-oracle-sha-recover.txt). Both match.

## Holds and exit codes
Every suite ran in its own hold, with the shape you gave and `CARGO_TARGET_DIR=D:/wt-targets/recov` as prefix. Each wrote `MACHINE_HOLD shared project=<m> … ` and `MACHINE_RELEASED project=<m> …` to rs-NN-hold.txt. Exit 0 for all, except recover with 1.

## Warn and error lines
- Session logs, kept as `rs-NN-session-*`:
  - The only ` warn ` line was `tile-session-ended-source-changed: engine.source_changed …`. It is the expected line in the source-changed and source-watch-idle logs, and in the selection log (`E-GEN`, which changes the source).
  - Other suites showed no ` warn ` or ` error ` lines. console's long session log (11134 lines) is in rs-15-session-*.
- recover's two new session logs:
  - `session-1796117562.log`, 70 lines: run 1.
  - `session-1796117575.log`, 4 lines: the second launch, whose last line reads `recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`.
  - No line in either contains `recovery-`.
- recover made two session logs, not three, because it stopped at RECOVER before the Discard start. So there is no Discard run's log and no `recovery-discarded` line.

## Processes stopped
After each suite I checked for leftover processes. For every suite that left one, it was exactly one app: `spatial-ide-shell.exe`, command line `"D:/wt-targets/recov\debug\spatial-ide-shell.exe"`. I stopped these pids, and the full lines are in rs-NN-stopped.txt:
- command-bar 27216
- console 5712
- debug-session 82820
- export-view 48004
- filter 32000
- filter-panel 21780
- layout 62856
- publish 77708
- refusal-contract-baseline 7320
- regression 16712
- residency-harness 6392
- selection 68352
- source-changed 52492
- style 30076
- table 16736

The other suites left nothing: colour, pan-anchor, project, recording, recentre-crossing, reopen, second-open, source-watch-idle and recover. After every stop there were 0 shell processes and 0 LISTENING rows on 5180 and 9223.

## After all
- Fixtures: the before and after sorted lists are identical, and all 28 files have the same sha256 (`diff` printed nothing). The lists are rs-12-fixtures-before.txt and rs-12-fixtures-after.txt.
- HEAD is 2b18cdad1a41a6836a17be44982c51cfdb17447f and the porcelain is empty. df is C: 41343 MB and D: 37320 MB.
- Temp `spatial-` folders: 20 new ones, and nothing gone. recover is red, so I removed nothing. The 20 new folders are:
  - `spatial-recover-1btsO7`;
  - 19 `spatial-store-*` folders: 9btxwA, Bbtcrr, BkzY0I, FNcHUy, H1KKFZ, J30S8D, Oo1oIS, PF5IFV, RqHhLs, Rz3xxr, bolIHR, dM60oC, drSk3i, irc5rK, jMlEcg, nieKyr, p5YdnT, sDq9q2, u5nCxM.
  - `spatial-store-lModJx`, from the second start, was already in the step 1 listing.

## Departures
- I show step lines in condensed form: cut at about 150 to 200 characters, and `[hover-barrier]` lines left out. The full, unmasked logs are rs-NN-<suite>.log in D:/wt-data/recov/rs2-1201/.
- Numbering: suite n is rs-(n+10), so suite 3 is rs-13 and recover is rs-37. rs-12 holds the before and after state.
- Each hold call also wrote `rc=<n>` to rs-NN-rc.txt between the command and the release. I reused rs-08-*.sh (pre, post, kill) unchanged, and added rs-12-post.sh and rs-12-show.sh. They flatten out-folder paths when copying, because the first copy of source-changed's nested file failed. I copied it by hand to `rs-33-out-source-changed-targets-b-source-changed-scratch.parquet`.
- Three suites wrote into `D:/wt/recov/target`, which you said to write nothing in: publish into `e2e-publish-out`, selection into `e2e-selection-out`, and export-view into `e2e-export-view-out`, each by its own code. I wrote nothing there myself. `D:/wt/recov/target` is untracked, because the porcelain stayed empty. I did not remove any of it.
- Several suites left the 29.9 MB fixture copies `source-changed-scratch.parquet` and `source-watch-idle-scratch.parquet` in e2e/out. Later post-copies picked them up again because their modification times were newer than the marker.
- No `app.err.log` existed in e2e/out. The only `app.log` is the old 0-byte one.

Stops: none. recover is the one red result.

Files: D:/wt-data/recov/rs2-1201/ holds rs-12-before.txt, rs-12-fixtures-after.txt, rs-12-oracle-*.txt and the rs-13 to rs-37 logs, rc, hold, stopped, out and session files. The full recover log is rs-37-recover.log.
