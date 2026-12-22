LEADS B AND C SERIES AT bed07fd1f: regression green; selection green; open-fills-fit-view green; K7 passed; warm-ups 0; tree held yes; fixtures unchanged yes; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.5 (from the environment note; no file opened). No model override. One context compaction happened mid-task; I carried on from my own logs.

Four failure classes for this harness:
- The harness uses the product's interface. The suites launch the app by their own code (tauri dev for the first two, the measure exe for the third) and drive it over CDP.
- Every result claim points to a log named below, in D:/wt-data/bc-repair-1222/t.
- Every operator line below describes this run at bed07fd1f.
- Each suite reached its assertions: all three print per-step PASS lines and a summary.
- Limit: none of these suites reaches a lost row (the form's section 5 says so).

HEAD was bed07fd1f286ae8adca07930bd3ce436e4f50d53 before and after. The porcelain was empty before, after each build and after all suites. The step K7 is in the regression suite and passed. Its own bound of 60 s was not reached: the step's total time was 144417 ms (15 notches plus waits), and that is not a per-wait figure.

**Suite 1: regression**
- Command: `npm run e2e:regression` from D:/wt/bc-repair-1222/frontends/shell. Exit code 0.
- Start 2026-12-22 19:25:51 UTC, end 19:33:05 UTC.
- Log t-09-regression.log, 12480 bytes, sha256 f32a643145b8b848b389b225c91a308b8fb578f87a3dfe6ecb651e04f0dafd83.
- The pre-check inside the hold (t-02-pre.sh) printed no spatial-ide-shell.exe and no rows, and its rc was 0.
- Summary table lines, verbatim. These are the table's own lines; those over 130 characters are cut at the log's own text, and the full text is in the log.
```
A1'         PASS    title/header "Spatial IDE" present; "Open GeoParquet…" button present
A3'         PASS    admitted; DescribeSummary contains the five expected substrings; no refusal panel appears
A4'         PASS    overall 26.8% non-bg; 6/9 grid cells > 5%; "Zoom to layer" present (settled=true)
A5'/A6'     PASS    pan settled=true, zoom settled=true; no refusal/banner either time; pixels 25.3% non-bg after
A7'         PASS    panned off-data (2 drag(s) of 1002px, 0.00% non-bg <= 0.5% threshold), clicked "Zoom to layer", pixels 42.5% non-bg after (settled=true)
A8'         PASS    16 alternating pan/zoom gestures, no settle waits between; settled after=true; no refusal/banner; no too_many_pending_streams
A9'         PASS    (full text in t-09-regression.log)
K6          PASS    (full text in t-09-regression.log)
K7          PASS    (full text in t-09-regression.log)
CURSOR'     PASS    hover cursor "crosshair", mid-drag cursor "grabbing"
FIND'       PASS    (full text in t-09-regression.log)
MP'         PASS    admitted; ... no refusal or banner after the stream (settled=true)
PT'         PASS    admitted; ... no refusal or banner after the stream (settled=true)
LN'         PASS    admitted; ... no refusal or banner after the stream (settled=true)
B2'/B3'     PASS    refused engine.crs_undeclared; ...
ABSENTCRS'  PASS    refused engine.format_default_contradicted; ...
C2'/C3'     PASS    (full text in t-09-regression.log)
NET'        INFO    no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)
```
  Lines marked "(full text in ...)" or ending "..." are my abbreviations (paraphrase), not the log's text.
- K7's own line, verbatim:
```
[K7] PASS (144417ms): 15/15 discrete zoom-OUT notches from a "Zoom to layer" fit on the candidate arm (readback asserted); the page answered a fresh DOM read after every notch (no hang), no refusal/banner; render trace went quiet within its wait bound on 6/15 notches (last trace count 15833); .residency-status re-read under its own bound after the last notch and asserted verbatim = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (per-notch snapshot at that point: null); .hover-readout after a real pointer move: null; "Zoom to layer" restored 48.1% non-bg pixels
```
- Residency status lines this suite printed (K7 above, plus FIND'), verbatim:
```
.residency-status settled to "Showing all features in view. 99 features loaded, including any outside the view."
```
- app.log was 0 bytes, so it holds no ` warn ` or ` error ` lines: none. The suite's report file is the render-trace ledger, copied as t-11-regression-render-trace.json. The app's stderr is not captured separately by the suite.

**Suite 2: selection**
- Command: `npm run e2e:selection`. Exit code 0.
- Start 19:33:40 UTC, end 19:46:47 UTC.
- Log t-15-selection.log, 14553 bytes, sha256 1f3a87205eb6b8ba2418c77015fda7b9464c992978a136bcc5130b3a0904c649.
- The pre-check was clean.
- Summary lines, verbatim:
```
[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS
[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.
```
- Residency status sentence text: none printed. The only residency line is E-STATUS-HEIGHT, which says "the residency item present in B: true".
- app.log (t-16-selection-app.log) was 0 bytes: no warn or error lines.
- The suite wrote its out folders under D:/wt/bc-repair-1222/target (ignored by git; the porcelain stayed empty).

**Suite 3: open-fills-fit-view**
- Command: `npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/bc-repair-1222/release/spatial-ide-shell.exe`. Exit code 0.
- Start 19:47:25 UTC, end 19:47:43 UTC.
- Log t-19-open-fills.log, 2352 bytes, sha256 a3c261d850f3cc831a458f775e398e3e4270cb1e8a04c6f655a230a635ac4471.
- The pre-check was clean.
- Summary line, verbatim:
```
==== 4/4 PASS ====
```
- Residency status line, verbatim:
```
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."; pattern /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/
```
- Check (d): 28 qualifying cells, 0 blank. Check (e): 0 blank cells above the first look's rows.
- Picture t-22-open-fills-efl.png, 107990 bytes, sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519.
- measure-app.log is t-21-open-fills-measure-app.log. It has 3 lines and no warn or error. app.log was 0 bytes.
- The app had already exited after this suite; there was nothing to stop.

**Builds** (each in its own hold)
- `npm run build`: rc 0 (t-06-build.log).
- `cargo build --locked` of the shell's src-tauri, dev profile: rc 0. 18:54:23 to 19:08:07 UTC; cargo reported "Finished `dev` profile ... in 13m 43s" (t-07-cargo.log).
- `npm run build:measure`: rc 0. 19:08:21 to 19:25:37 UTC; cargo reported "Finished `release` profile [optimized] target(s) in 16m 28s" (t-08-measure.log).
- Measure exe: D:/wt-targets/bc-repair-1222/release/spatial-ide-shell.exe. sha256 3cc9e946cfc8e7ba9d8e3389f68e3a0f6ec143d6e40fe16569a1dcd2fd7330b3. Size 73291264 bytes.

**Holds:** m-01 to m-06-hold.txt. Each holds one MACHINE_HOLD line (shared, SpatialIDE, cores 0-15) and one MACHINE_RELEASED line. No wait lines and no exit code 96 to 99.

**Checks before and after**
- Before (t-01-before.txt):
  - HEAD as above and an empty porcelain.
  - The floor check printed "/c above floor" and "/d above floor".
  - No spatial-ide-shell.exe, and 0 LISTENING rows on 5180 or 9223.
  - Nine fixtures hashed. A tenth, selection-scratch.parquet, which selection.mjs makes in e2e/out, was absent.
- After (t-24-after.txt): the same HEAD and empty porcelain. The nine fixture sha256 values are identical to the before values (compared by diff; the only difference was an "rc=0" echo line in the before file). The floors held at both drives after each suite and after all.
- The log folder (listed by name in t-04, t-14, t-18 and t-23): 2294 names before. New names are session-1797967664.log, session-1797968032.log and session-1797968850.log. Hashes not taken.

**Processes stopped:** after regression, the tree rooted at cmd.exe pid 71336 (command line: `npx tauri dev --config D:\wt\bc-repair-1222\frontends\shell\e2e\out\tauri.e2e.conf.json`), through `taskkill //T //F` (t-13-kills-regression.txt). It covered the app pid 69556, vite pid 1600, tauri and webview children. After selection, the tree rooted at cmd.exe pid 69696 with the same command line (t-17-kills-selection.txt). It covered the app pid 54420 and vite pid 31148. The tasklist and the 5180/9223 rows were empty afterwards. I stopped no bash.exe or powershell.exe.

**Audit log:** none printed. Nothing in my logs names it. The folder D:/wt-data/bc-repair-1222/t/audit holds a publish.jsonl.

**Files written:** all under D:/wt-data/bc-repair-1222/t: t-01-before.txt, t-01-fix.sh, t-02-pre.sh, t-03-floor.sh, t-04, t-14, t-18 and t-23 (log-folder name lists), t-05-start.txt, t-06-b1.sh (written, not used), t-06-build.log, t-07-cargo.log, t-08-measure.log, t-09-regression.log, t-10-regression-app.log, t-11-regression-render-trace.json, t-12-regression-tauri.e2e.conf.json, t-13 and t-17 (kills), t-15-selection.log, t-16-selection-app.log, t-19-open-fills.log, t-20 and t-21 (app logs), t-22-open-fills-efl.png, t-24-after.txt, m-01 to m-06-hold.txt. No log passes 20 MB; the largest is the 8.5 MB render trace. The scratch store folders sit under t/tmp.

**Departures from the brief**
- The step-1 floor and tasklist checks were taken once, before the builds.
- The first-suite process listing used a CIM query on the command line (PowerShell) instead of tasklist, to find command lines.
- No separate stderr file exists for the launched apps: app.log was 0 bytes in each case.
- Suites 1 and 2 left the app running (their own design); I stopped them as above.
- The brief's order of "process stop right after each suite" was followed.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-the-three-suites-at-bed07fd1f-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report as it arrived on 2026-12-22, its lines without the two-space indent the message frame adds (10277 bytes, sha256 b40e22ff8b979540f8461019032ab040bf299ef6b67ec4c18aabbb9adbe7b6d5). The three suite logs it names have the hashes it gives, by the custodian's script.
