V0.2 TWIN 1, THE APP'S SUITES at 3f61158ee: regression green, selection green, open-fills-fit-view green; warm-ups 0; tree held yes; processes stopped yes; floors held yes

**Model:** by my agent definition (Sonnet 5.5 per the harness note). I did not open any file to confirm it. No override. No context handoff.

**The four failure classes, as they apply to this harness**
- The harness uses the interface the product exposes: the three suites launch the app and drive it through the page (the CDP port and the in-page `window.__SPATIAL_E2E__` hooks). The first two used the dev-server debug build from this branch. The third launched the measure exe directly.
- Every result claim below points to a log in `D:/wt-data/twin1-r7-1224/t/`, and I checked that each exists.
- No results file was written, so there are no operator-facing lines to check.
- Each suite reached its summary and assertion lines, not only its setup. The summary lines are quoted below.

**Suites.** Each ran once, in its own hold, from `D:/wt/twin1-1224/frontends/shell`, with PREFIX written out in full. Inputs: the three suites need no `SPATIAL_E2E_` variable. `regression.mjs` reads an optional `SPATIAL_E2E_DEADLINE_MS`, which was unset. `selection.mjs` reads `SPATIAL_IDE_AUDIT_LOG`, which was set.

1. `npm run e2e:regression`
   - Exit code 0. Log `t-05-e2e-regression.log`, 12202 bytes, sha256 `090996c398b5dc369019e7049b942839df6c18a94c01d934438c87d37397a265`.
   - Every step A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3' read PASS. NET' read INFO.
   - Verbatim: `K7          PASS    15/15 discrete zoom-OUT notches from a "Zoom to layer" fit on the candidate arm (readback asserted); the page answered a fresh DOM read after every notch (no hang), no refusal/banner; render trace went quiet within its wait bound on 8/15 no…`
   - **K7 read the sentence** (from the PASS note, which is cut off in my reading; the step's own code requires it byte for byte): "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." K7 therefore ended inside its own bound.
   - It also read this in FIND': `Showing all features in view. 99 features loaded, including any outside the view.`

2. `npm run e2e:selection`
   - Exit code 0. Log `t-06-e2e-selection.log`, 14516 bytes, sha256 `8703a29d665d6c183c9ae3de44f1c30e0eef1d0afca69025d1b4e8d29f569a0d`.
   - Verbatim: `[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS`
   - Also verbatim: `[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); …` This is the suite's own designed skip, not a failure.

3. `npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/applypan-v02-1223/release/spatial-ide-shell.exe`
   - Exit code 0. Log `t-07-e2e-open-fills-fit-view.log`, 2075 bytes, sha256 `fdfb7884dc45ee0e54a83ccb09e45c9189ffc508faa3ff674e6a3319fe4ced4d`.
   - Verbatim: `==== 4/4 PASS ====`. Assertions (a), (b), (c) and (d) read PASS, with 0 blank qualifying cells of 28.
   - For (c) the log reads: `.residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."` I copy no time and claim no speed.

**Surprises:** none that changed a result. Three points to know:
- The first two suites leave their app running after a PASS ("it stays RUNNING on CDP port 9223"). I stopped it each time.
- `e2e/out` is not cleared between runs, so the `selection-out` and `openfills-out` copies also hold earlier files.
- The selection suite writes its bundles under `D:\wt\twin1-1224\target\e2e-selection-out`, inside the worktree. The porcelain stayed empty, so the folder is ignored by git.

**What the runs do not show:** none is claimed to reach a lost row. A PASS shows only what each suite asserts. K7's PASS shows that the "not loaded" sentence appeared after 15 zoom-out notches and that the step ended inside its bound.

**Builds**, each in its own hold, porcelain empty after each:
- `PREFIX timeout 1200 npm run build`: rc=0, `t-02-npm-build.log`.
- `PREFIX timeout 5400 cargo build --locked --manifest-path D:/wt/twin1-1224/frontends/shell/src-tauri/Cargo.toml`: rc=0, `t-03-cargo-build.log`. It printed `Compiling spatial-ide-shell v0.2.0 (D:\wt\twin1-1224\frontends\shell\src-tauri)` and finished the dev profile.
- `PREFIX timeout 5400 npm run build:measure`: rc=0, `t-04-build-measure.log`. It built the shell crate from `D:\wt\twin1-1224` and printed `Built application at: D:\wt-targets\applypan-v02-1223\release\spatial-ide-shell.exe`.
- Measure exe: `spatial-ide-shell.exe`, 72720384 bytes, sha256 `4e5d2ce415d8e9da43d98c6d5804c5ac593fe5736df119075f6b713ac964fec8`.

**Pictures and copies in `t/`:**
- `regression-out/`: `regression-render-trace-1798117487787.json`, `app.log` (0 bytes) and the two conf files.
- `selection-out/`: the same files plus `selection-scratch.parquet`.
- `openfills-out/`: `open-fills-fit-view-efl-1798118214864.png` (107990 bytes, sha256 `cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519`), `measure-app.log` (277 bytes, 3 lines), `app.log` (0 bytes), and the earlier files.
- I copied each right after its suite, in the same hold.
- The measure-app.log has 3 lines. I did not print it, because the first output line names the session log. I opened no other file under the profile.

**Holds (`m-02` to `m-07`, each `MACHINE_HOLD shared` then `MACHINE_RELEASED`):**
- m-02 is npm build, m-03 is the cargo debug build, m-04 is the measure build, m-05 is regression, m-06 is selection and m-07 is open-fills-fit-view.
- Each ran its floor script at the start and again as the last command before the release; both floors read above in every hold.
- `appfree.sh` ran in the three app holds and each reported "app free after 0 s". Every run's command exited 0. The hold script gave no 94, 95 or 96 to 99.

**Opening check (`t-01-before.txt`):**
- HEAD `3f61158eeb835db821d16206af1f80a1315cf0b2`, porcelain empty, floors above, no spatial-ide-shell.exe, nothing LISTENING on 5180 or 9223.
- Log folder before: 2430 files, newest `session-1798115189.log`.
- Fixture sha256, all nine:
  - 100k-happy-path `fd0c74ab…ddfb49`
  - absent-crs-contradicted `95e0fc3c…a260`
  - line-l1 `f9c55119…6040c`
  - multipolygon-f1 `93f57235…ceaf`
  - no-crs-refused `5139b97b…23d6e9`
  - no-id-column `b0c2f1ea…e405e82f424` (full value in t-01)
  - point-p1 `429452fa…eff3`
  - string-id-refused `4b86c87a…1d46`
  - filter-zoned `92ed800c…112e46`

**Closing check (`t-08-after.txt`):**
- HEAD unchanged, porcelain empty, floors above, no app, no listeners.
- Fixture hashes identical to the opening check (diffed).
- Log folder after: 2433 files (one new session log per app start), newest `session-1798118215.log`.

**Processes stopped**
- After regression: I stopped the tree rooted at cmd.exe 52096 (npx, `tauri dev --config D:\wt\twin1-1224\frontends\shell\e2e\out\tauri.e2e.conf.json`) with `taskkill //T //F //PID 52096`. Its tree included node 1188, cmd 28080, node 61460, vite node 67996, esbuild 74024 and spatial-ide-shell.exe 83560. All 19 processes reported SUCCESS. The second kill of 83560 found it already gone.
- After selection: root cmd.exe 47984 (same tauri dev line); 19 SUCCESS. The tree included node 54724, cmd 66624, node 1576, vite 82580, esbuild 84020 and spatial-ide-shell.exe 10516. The second kill of 10516 found it already gone.
- After open-fills-fit-view: the listing found none, so I stopped nothing.
- No bash.exe or powershell.exe was touched.
- In the tree kills I did not list the webview child processes individually, because `taskkill //T` took them in the tree.

**Choices where the brief left one:**
- I wrote two helper scripts by Write, `t/chk.sh` (opening and closing checks) and `t/after.sh` (copy and own-process listing), and ran them inside the holds.
- Each hold's last commands were the copy, the floor script and the release.
- I used the same measure exe path with forward slashes for the third suite.
- `LOCALAPPDATA` was whatever the shell already had; I set none, as ordered.

**Departures from the brief:**
- (1) I made one early foreground `echo waiting` call with a long timeout, which was a call only to pass the time. I then read the logs with repeated short `tail` and `stat` calls while a background command ran, which the one-way-to-wait rule discourages. No watcher, sleep loop or Monitor was used.
- (2) I used a few short foreground `sleep 3` and `sleep 5` calls after notices, to let the hold's release line land before reading it.
- (3) The process listing ran inside the hold, and the kill came after it with a separate call, not inside the hold.
- Otherwise none.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-the-apps-suites-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (9092 bytes, sha256 3058e8334862ee4b96835c957b91a5646954ee113028160710017d1b3d24cde5). It is run R7 of the twin's form. No figure of time in it is a claim of speed.
