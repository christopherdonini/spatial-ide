ROW 34 CHOICE 1 SERIES AT a7fdebe7b: regression green; selection green; open-fills-fit-view green; warm-ups 0; tree held yes; fixtures unchanged yes; processes stopped yes; floors held yes

All three suites passed on the first start. No suite was started twice. These suites show that nothing else broke; none reaches a look that cuts rows, and the third was run for pass or fail only. Files named t-NN are under D:/wt-data/c1-repair-1222/t.

Model: I observed myself running as Sonnet 5.5 (claude-sonnet-5-5). No override and no context handoff. No token usage figures at hand.

Four failure classes, as they apply to this harness:
- Real interface: the suites launched the app through their own code (attachOrLaunch for regression and selection, attachOrLaunchExe for the third). I used no hook of my own.
- Result claims point to existing files: every claim below names a log in my folder.
- Operator-facing lines describe this commit: every line is from a run at a7fdebe7b.
- Assertions reached: each suite printed its own pass lines and summary, quoted below.

STEP 1, BEFORE (t-01-before.txt, t-03-fixhash-before.txt, t-04-logs-before.txt)
- HEAD was a7fdebe7bbf67813456c35dfa24d33c9ce927970 and the porcelain was empty.
- clang-cl was at /c/Program Files/LLVM/bin/clang-cl. Both floors were above.
- No spatial-ide-shell.exe was running. There were 0 LISTENING rows on 5180 and 0 on 9223.
- The fixtures I hashed are the 9 the suites name: 100k-happy-path, absent-crs-contradicted, filter-zoned, line-l1, multipolygon-f1, no-crs-refused, no-id-column, point-p1, string-id-refused. Their sha256 values are in t-03-fixhash-before.txt.
- The app's log folder is dev.spatialide.shell/logs under the profile's local app-data folder, listed by name only.

BUILDS
- npm run build exited 0 (t-05-npmbuild.log).
- cargo build --locked (the dev build) exited 0. Its last line is "Finished `dev` profile" (t-06-cargobuild.log).
- npm run build:measure exited 0 (t-07-measurebuild.log). It ran 20:44:36 to 21:01:46 UTC, which includes the frontend build.
- Measure exe: D:/wt-targets/c1-repair-1222/release/spatial-ide-shell.exe, sha256 94473663993c22ef0f68f6ff9048fc7964e5ed53c013758e7470a4a2b0c83f03, 73311744 bytes.
- The porcelain was empty after each build.

SUITE 1, REGRESSION
- Command: npm run e2e:regression. Exit 0.
- Start and end: 21:02:07 to 21:09:43 UTC.
- Log: t-08-regression.log, 12375 bytes, sha256 082e6eaf1a314b0d8df3ce8b4473611189a0dea1f10cd548959053efea62944c.
- Summary: every step in its summary table is PASS: A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'. NET' is INFO only.
- Residency status lines printed (the first two are cut from the K7 and FIND' PASS lines):
```
K7 ... asserted verbatim = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
FIND' ... .residency-status settled to "Showing all features in view. 99 features loaded, including any outside the view."
rc=0
```
- app.log in e2e/out was 0 bytes, so no warn or error lines. Copy: t-09-regression-app.log. The render-trace ledger is t-09-regression-render-trace.json.
- I did not open the session log, because it is under the profile.

SUITE 2, SELECTION
- Command: npm run e2e:selection. Exit 0.
- Start and end: 21:12:50 to 21:25:43 UTC.
- Log: t-12-selection.log, 14490 bytes, sha256 87423507fdbdd4a62b62bdd557fc9b09cc376f346d28fdf668274baffce5eb5f.
- Summary lines verbatim:
```
[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS
[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.
rc=0
```
- Residency status lines: none printed (the log has one match for "residency").
- app.log was 0 bytes (copy t-13-selection-app.log), so no warn or error lines. The suite's scratch fixture copy is t-13-selection-selection-scratch.parquet.
- The suite wrote its export folders under D:\wt\c1-repair-1222\target\e2e-selection-out. The porcelain stayed empty.

SUITE 3, OPEN-FILLS-FIT-VIEW
- Command: npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/c1-repair-1222/release/spatial-ide-shell.exe. Exit 0.
- Start and end: 22:03:38 to 22:03:51 UTC.
- Log: t-16-openfills.log, 2247 bytes, sha256 90e4e6c187403db4589f0a7801bdce4a44f1c6e8a9c0c243bb93837f9be0aa71.
- Precondition and status lines verbatim:
```
precondition: first stream-issued sh_cf7ea372411a859de79a95e1bf3e52b0, its batch rows 10000 (need 10000), fit view-state seen, describe.extent basis not-established-at-open, value null
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."; pattern /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/
==== 4/4 PASS ====
rc=0
```
- Steps (a), (b) and (d) are PASS. (d) found 28 qualifying cells with 0 blank, and (e) found 0 blank cells above the first look's rows. The lines are in the log.
- Picture: t-17-openfills-open-fills-fit-view-efl-1798063420345.png, 107990 bytes, sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519.
- app.log was 0 bytes. The measure-app.log copy (t-17-openfills-measure-app.log) has 3 lines and no warn or error lines. Its first line names the session log under the profile, not the audit log: `[spatial-ide-shell] session log: <profile>/AppData/Local/dev.spatialide.shell\logs\session-1798063421.log`.

HOLDS AND CHECKS
- Holds m-05, m-06, m-07, m-08, m-12 and m-16 each show `MACHINE_HOLD shared project=SpatialIDE ... affinity=FFFF` and `MACHINE_RELEASED project=SpatialIDE`. Holds m-06 and m-07 also show MACHINE_WAITING lines for the other project's turn.
- The floor check printed "above floor" for /c and /d before each run and after each.
- appfree.sh printed "app free after 0 s" before each of the three suites.
- After all: HEAD was still a7fdebe7bbf67813456c35dfa24d33c9ce927970 with an empty porcelain (t-19-after.txt).
- The 9 fixture hashes in t-19-after.txt match those in t-03-fixhash-before.txt. I compared them by eye, because my diff command was malformed.
- New names in the log folder (hashes not taken): session-1798059864.log (during the regression run), session-1798060385.log (during the selection run), session-1798063203.log and session-1798063421.log (during the third suite). Lists are in t-10, t-14 and t-18.

PROCESSES STOPPED
Each run left its own app up, so after regression and after selection I stopped one tree and the app (t-11-stop-regression.txt, t-15-stop-selection.txt).
- After regression: cmd.exe 50756, command line `npx tauri dev --config D:\wt\c1-repair-1222\frontends\shell\e2e\out\tauri.e2e.conf.json`. Its children (names read from the stop log) were node.exe 60668, 67896 and 25612 (vite), esbuild.exe 31784, and several intermediate and webview children. The extra taskkill on spatial-ide-shell.exe 34968 answered "not found" because it was already gone.
- After selection: cmd.exe 69060 with the same command line. 19 SUCCESS lines in all. The extra taskkill on spatial-ide-shell.exe 64288 also answered "not found".
- After the third suite nothing of mine was left, and no spatial-ide-shell.exe ran. The rows on 5180 and 9223 were 0 after the first two stops, and I did not re-check them after the third suite.

AUDIT LOG
No output line named SPATIAL_IDE_AUDIT_LOG. The set path was D:/wt-data/c1-repair-1222/t/audit/publish.jsonl, and the folder holds a publish.jsonl that I did not read.

FILES WRITTEN (all in my folder): t-01 to t-19, the m-05, m-06, m-07, m-08, m-12 and m-16 hold files, and the audit folder.

DEPARTURES FROM THE BRIEF
- My hold chain put the floor script before the command and the floor script again after it, with the command's exit code taken after the && chain. That differs from the brief's one-line shape in layout only.
- I listed the profile log folder's file names for the before and after lists, which I read as "by name only".
- The npm build exit code was read from the log's rc=0 line.
- t-07 holds only the time stamps and build output, not the hold output, which is in m-07.
- The stray diff I ran at the end was malformed and printed one spurious line. I compared the hashes by eye instead.

ROW 34 CHOICE 1 SERIES AT a7fdebe7b: regression green; selection green; open-fills-fit-view green; warm-ups 0; tree held yes; fixtures unchanged yes; processes stopped yes; floors held yes

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-the-three-suites-at-a7fdebe7b-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report of the three suites in the app at the head of the repair for choice 1 of row 34, whole, as it arrived (8921 bytes, sha256 15cbe3356f8649241558a159b6168491eba5eb70900f7c5eff4d1b98f160e13a); one path under the profile is masked as <profile>, with forward slashes in its first part. The custodian compared the three logs' size, hash and exit code with it, and the nine fixture hashes before and after by a script: all as the report says.
