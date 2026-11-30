Read: the detached checkout D:/wt/m5a-base at 6bc401267d2ea4532215397b79264869b4c83570, with its target D:/wt/m5a-base-target and its logs in D:/wt-data/m5a-base/bs-1130, read only. This is the custodian's filing note, 2026-11-30: milestone 5 PR A's base series at port 5180, part one of the base series' report (ADV-2026-11-30-14 item 2; `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-14-pr-as-series-colour-refill-not-one-of-them-table-at-base-and-head-with-its-oracle-pr-365-takes-the-port.md`). Part two is `table` at the base, filed with this report's next part. It takes no gate-log row. The run is from the facts script only (ADV-2026-11-26-02).

- **Part one,** dispatched at 2026-11-30T01:59:32Z and received at 2026-11-30T06:35:07Z: 2026-11-30T01:59:19.876Z to 2026-11-30T06:34:34.035Z, on claude-sonnet-5-5 only; the completion notice counts 256 tool uses. Main-checkout calls: 253 with the shell's starting folder, and 12 naming the fixtures folder, which the brief allows.
- **Read under ADV-2026-11-30-14 items 1 and 4.** `colour-refill` is not one of this series (ADV-2026-11-29-18 item 6), so the series is 26 of the re-sweep's 27, and the one left out runs at PR A's final candidate. Of the 25 that ran, 23 are suites with a verdict, all green. The other two, `debug-session` and `residency-harness`, are instruments: each ran and exited 0 and gives no verdict line, and they are not counted as green suites. `table` did not run here, for want of its oracle, and runs at the base as part two. The admission suite's first end at the attach wait is a warm-up; one warm start and the suite's own run followed it.
- **Its oracle** is cited in place of a generator run, by item 2 of the ruling: `state/consults/2026-11-23-console-stream-lane-e2e-tester-2-report.md` (filed at 4a5f886d6bc8e69c5860c98fa7938d7fd4b7325a), its lines 44 and 45, give the generator's printed `zone_counts=[402, 392, 389, 421]` with that run's `filter-zoned.parquet` sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46, and the report below gives the shared copy's sha256 at its start as the same value.
- **The six temp folders** it names as gone were removed by the custodian under ADV-2026-11-30-05, each after its copy to D:/spatial-ide-local-evidence/temp-folders-1130: PR A's three at its d6c2daf6 rows, and the second-save piece's three, copied at 2026-11-30T03:26:07Z. The tester removed none.

---

BASE SERIES: 25 green, 0 red, 2 not run (colour-refill: its fixture colour-refill-300k.parquet is not in the shared fixtures folder or in this checkout's target, and the README entry says it is made by a cargo test, which this brief forbids; table: the README entry says PC-E1 fails without SPATIAL_E2E_FILTER_ZONE_COUNTS, the printed zone_counts of a cargo-generated fixture, and none was available)

I run as Sonnet 5.5 (claude-sonnet-5-5), with no model override and no context handoff. No usage figures are at hand.

This is a record of the base, not a performance measurement. The suites assert behaviour and the "ms" figures in their logs are the suites' own waits. The residency-harness is the only measuring instrument here, and its evidence file is kept but not scored.

The four failure classes, for this harness:
1. Interface: every run used the product's own launch (`tauri dev` via `attachOrLaunch`, or the measure exe) at port 5180 and CDP 9223. No test hook was driven by me.
2. Result claims: the logs, copies and listings below are in D:/wt-data/m5a-base/bs-1130, named bs-NN-*.
3. Operator-facing lines: each line says what ran at 6bc40126 and nothing else.
4. Assertion reached: each green line below is from the suite's own final PASS lines, not from the exit code alone. Residency-harness has no PASS/FAIL line, so for it the exit code 0 and the evidence file are all that I can cite.

## Departures and stops
- No git write, and no stop. I stopped no process other than the series' own: the app, vite, tauri, esbuild and cmd.exe trees for `m5a-base`.
- I removed no temp folder. See step 9.
- Step 7's 3-minute wait before stopping leftovers was about 2.6 minutes after suite 17 (debug-session) and at least 3 minutes after the others.
- The hold and release lines were not visible to me. The background task output files were off limits and the commands redirect them, so I have none to give. Every hold call returned exit 0. The first hold waited a long time for the machine (the log appeared after about 25 minutes).
- The step lines below are cut to about 100 characters, not 420. Full logs are in the folder.
- The temp listing in the custodian's correction was applied from suite 11 on. bs-10's temp-before was in a wrong format, from a script bug that I fixed. The warm-up suite left no new folders.
- No suite produced app.err.log. Only e2e/out/app.log existed, at 0 bytes.
- Suite numbers are bs-12 to bs-36, in the order of the brief minus the two not run (admission is bs-12, its warm-up bs-10 and the warm start bs-11). The scripts are bs-08-prep.sh, bs-09-post.sh, bs-13-stop.ps1 and bs-14-finish.sh.
- Pause: the brief's step 8 applied once. At 02:39:11Z PAUSE existed ("PAUSE for PR 363 E-REOPEN at ae751e7e (ADV-2026-11-30-04 item 2)"). I wrote ACK with "admission 2026-11-30T02:39:11Z", waited, and PAUSE was gone by about 03:01:13Z (the wait returned FREE on its first call). A file GO-AP, not mine, appeared and went in the meantime. I deleted ACK. Later checks found no PAUSE.

## Before (step 1, bs-01-before.txt)
- HEAD 6bc401267d2ea4532215397b79264869b4c83570. Porcelain empty. C: 41240 MB free, D: 62576 MB free.
- No spatial-ide-shell.exe. Nothing listening on 5180 or 9223.
- 41 fixture files with sha256s (bs-02-fixtures-before.txt). Examples: 100k-happy-path.parquet fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49; filter-zoned.parquet 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- Newest session logs: session-1795994170, -1795994113, -1795992006.
- Temp had 82 `spatial-` folders.

## Builds and installs (each in its own hold)
- npm ci renderer/bundle-viewer: exit 0. A warning that esbuild@0.28.2 has an install script not yet covered by allowScripts.
- npm ci frontends/shell: exit 0. Same warning, for esbuild@0.25.12.
- renderer/bundle-viewer build: exit 0. The log has the line `scan-dist: reviewed row app.js local-filesystem-path 7291: not found`.
- shell build: exit 0.
- build:measure with CARGO_TARGET_DIR=D:/wt/m5a-base-target: exit 0, 20 m 24 s. It built D:\wt\m5a-base-target\release\spatial-ide-shell.exe.
- viewer-asset-hashes.json, src/generated/NOTICE.txt and the exe all exist.
- C: free ranged 41244 to 42852 MB through the series (never under 40960). D: ended at 48157 MB.

## The 27 suites
Exit codes are the suite command's own through the hold. Each suite had one run, except admission, which had a warm-up first. All 25 that ran exited 0.

1. admission-remediation: green. The first run (bs-10) ended `attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms`, before any step line, so it was a warm-up. It was followed by warm start 1, then the run bs-12. The log shows `mount-readiness gate PASSED after 2484ms`; ASSERT', PASTED', AXISTRAP', NODEF', MAP', DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST' and OVERBOUND' all PASS. Session log: 1035 lines.
2. attributes: green. `2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS`. `fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json 29e54fec6fcb, filter-zoned.parquet 92ed800ccbcc`.
3. colour: green. PB-E1, PB-E5, PB-E2, PB-E3 and PB-E4 PASS. PB-E4: `9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4`.
4. colour-refill (`node e2e/colour-refill.mjs`): NOT RUN. The fixture is missing, as given above. I never started it.
5. command-bar: green. OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL and FIXTURES all PASS (`filter-zoned.parquet sha256 92ed800c…`). Session log: 2287 lines.
6. console: green. HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS' and LABEL' PASS. MEASURE' SKIP (`CONSOLE_MEASURE=1 is not set`, opt-in by design). REGRESS' PASS: `npm run e2e:regression exited 0 (315766ms); npm run e2e:admission exited 0 (38782ms)`. Session log: 10795 lines.
7. debug-session (`npm run e2e:debug`): ran, exit 0. This is an instrument with no PASS/FAIL line. It reported `Admission outcome: {"kind":"admitted"}`, `Render-trace settle: settled at 325 entries`, `Last layers line: [render-trace] layers {layerCount: 49, totalPositions: 573544}`, `Pixel non-background fraction (overall): 26.83%` and `Errors observed: 1  [console] Failed to load resource: the server responded with a status of 404 (Not Found)`. I count it green on the README's rule that exit 0 means the run completed.
8. export-view: green. `4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`.
9. filter: green. OPEN, FILTER' (`unfiltered 16.5% non-bg, filtered 4.4%`) and REFUSED' (`skp.filter_unknown_column`) PASS.
10. filter-panel: green. OPEN, PANEL', PANELREFUSE', CLEAR' and FIND' PASS (`applied "id > 3999900" via the real DOM`).
11. layout: green. OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT (`native inner 1280x800: map 668x506`), E-FLOOR, RESIZEQ (`72 new viewport_query lines within 3000ms (base: 0)`), E-REOPEN, FILL, BURST (recorded, not asserted) and FIXTURES all PASS.
12. open-fills-fit-view: green. `==== 4/4 PASS ====` for (a) to (d). Run with the measure exe, as given.
13. pan-anchor: green. `==== 16/16 PASS ====`.
14. project: green. OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE and NOTICE-S18 PASS.
15. publish: green. OPEN, APPROVED', REFUSED' and FILTERED' PASS. EXPIRED' SKIP (by design: no TTL knob). The suite built `verify-bundle` with cargo itself; the target was the series' own.
16. recentre-crossing: green. `==== 6/6 PASS ====`.
17. recording: green. OPEN, APPLY, STYLE, RESET and RECORD PASS (`the recorded opacities 0.37 and 0.7058823529411765 equal the applied values bit for bit (H6)`).
18. refusal-contract-baseline: green. OVERCEIL', REOPEN' and SLOW'/CANCEL' PASS (`OVERCEIL' pattern observed openly (163440 of 4000000)`).
19. regression: green. A1', A3', A4', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN' and ABSENTCRS' PASS. `NET' INFO no >=400 response observed`.
20. reopen: green. R1 to R10 and E-CHANGED PASS.
21. residency-harness (default, no flags): ran, exit 0. It prints no PASS/FAIL line. The log ends with `[zoom-out-1] measured wallMs=685 firstPixel=22.59999942779541ms features=225 …` and `Evidence file: …\residency-harness-instrument-on-1796017708870.json` (copied as bs-31-out-…). The README says this suite measures and does not score, so there is no verdict.
22. second-open: green. E-SECOND PASS (B admitted on try 1, 106ms). E-CRASH-UNLOCK PASS (B admitted on try 2, 399ms; both evidence, not measurements).
23. selection: green. `18 PASS, 0 FAIL: E-SCENE … E-EXPORT=PASS …`. EXPORT-TODAY SKIP (by design).
24. source-changed: green. S1-open, S2, S3, S4, S5a, S5b, S5c and fixture-integrity PASS (`sha256 unchanged across the run: fd0c74ab…`).
25. source-watch-idle: green. W1 to W4, F0, F1, F2, F3 and fixture-integrity PASS.
26. style: green. Log ends `RESET' PASS … dominant non-bg bin 47,94,172,180`. The log has no summary line; I read the final PASS lines and found no FAIL.
27. table: NOT RUN, as given above. I never started it.

## Warm start (one only; bs-11-warm.ps1)
- The script is 3624 bytes, sha256 719f2eb704e6fed878ab8bfb7489ac6b0490dd62056e2623c2cc59431035572b, and parsed with 0 errors. An earlier version was edited before its first run; this is the version that ran.
- Its log, whole (UTC):
```
2026-11-30T03:08:32.236Z start
2026-11-30T03:08:32.369Z cmd pid 59516 started
2026-11-30T03:20:17.409Z window came after 705.1 s
2026-11-30T03:20:17.417Z waiting 10 s
2026-11-30T03:20:27.443Z WindowPattern.Close sent
2026-11-30T03:20:29.576Z cmd exited code 
2026-11-30T03:20:29.597Z waiting 178 s to 3 min after close
2026-11-30T03:23:27.615Z spatial-ide-shell running: False
2026-11-30T03:23:29.249Z listeners on 5180/9223: 
2026-11-30T03:23:29.756Z WARM PASS
```
- Nothing was left, so it stopped nothing. Its LOCALAPPDATA was a new empty folder (bs-11-localappdata), but a new session-1796008817.log (3 lines) still appeared in the app's normal log folder.

## Leftovers after each suite (step 7)
- Suites 12, 13, 15, 16, 17, 18, 19, 20, 21, 25, 28, 29, 31, 33, 34 and 36 each left their app running (their logs say "stays RUNNING"). After the 3-minute wait I stopped exactly seven processes each time (stop logs bs-NN-stop.txt):
  - cmd.exe, node (npx), cmd.exe, node (tauri.js), node (vite.js) and esbuild.exe, each with `m5a-base` in its command line, plus spatial-ide-shell.exe (`D:/wt/m5a-base-target\debug\spatial-ide-shell.exe`).
- Suites 14, 22, 23, 24, 26, 27, 30, 32 and 35 left nothing.
- After every stop: no spatial-ide-shell.exe, no listener on 5180 or 9223. The same was true after step 9.

## New session logs (bs-NN-session-*)
- Only three have ` warn ` or ` error ` lines, one each, identical in kind. Each is the expected source-changed warning from that suite.
  - bs-33 (selection, 2786 lines, session-1796018400): `1796018476422 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
  - bs-34 (source-changed, 337 lines): `1796019349287 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
  - bs-35 (source-watch-idle, 63 lines): `1796019697396 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
- The others have none. Line counts: warm start 3, admission 1035, attributes 781, colour 832, command-bar 2287, console 10795, debug 309, export-view 680, filter 627, filter-panel 759, layout 564, open-fills 55, pan-anchor 1838, project 450, publish 518, recentre 1551, recording 85, refusal 297, selection 2786, source-changed 337, source-watch-idle 63. I did not count the rest here.
- second-open produced two session logs, 1796018048 and 1796018052.

## Failed suites
None, so there are no app.err.log or app.log tails to give.

## Step 9
- Fixtures: `diff` of the sorted sha256 lists (bs-02-fixtures-before.txt and bs-38-fixtures-after.txt, 41 files each) shows them IDENTICAL.
- HEAD is still 6bc401267d2ea4532215397b79264869b4c83570. Porcelain empty.
- df -m after: C: 42768 MB free, D: 48157 MB free.
- Temp `spatial-` folders: 82 before, 76 after. No folder is new, so every suite cleaned up after itself, and the series' own folders left nothing for me to remove. I removed nothing.
- Six folders that were in my before-listing were gone by the after-listing. I did not remove them. They are `spatial-conditions-B0tc3y`, `-BDVwT1`, `-It9LYC`, `-baseline-OzQEwH`, `-baseline-segLYa` and `-save-1795992015131`. Three of them are the names I was told never to remove. Some other process or run took them away. The folder `spatial-conditions-save-1795969851314` is still there.

## Files
All in D:/wt-data/m5a-base/bs-1130: bs-01-before.txt, bs-02-fixtures-before.txt, bs-38-fixtures-after.txt, bs-03 to bs-07 (npm ci and builds), bs-11-warm.ps1 and bs-11-warm.log, then bs-10 and bs-12 to bs-36 (each suite's log, post.txt, stop.txt, temp-before/after, session copies and out copies).
