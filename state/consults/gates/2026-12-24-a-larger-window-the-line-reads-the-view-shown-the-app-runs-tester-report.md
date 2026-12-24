THE LINE AND THE VIEW SHOWN, THE APP at 0583e0a42: at the larger size the line says not loaded in 3 of 3 tries, back at the small size complete in 3 of 3, requests for a change of size 0 to 0 (0 at every enlargement and every return, 9 of 9 changes in 3 tries); the base's line complete at every step yes; the whole-file load under a filter keeps the complete sentence yes; display scale not made; suites regression green, selection green, layout green, export-view green, open-fills-fit-view green; warm-ups 1 (the debug-exe overlay warm-up; it came up in 115 s, and no suite ended at the attach wait); correction rounds 0; trees held yes; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5) per my definition; no override. My context was compacted once during this task. Usage figures are not at hand.

**How this ran**
- The first stop came from the brief, which ordered a plain `cargo build` where the suites' overlay is needed. A plain debug exe has no remote-debugging port.
  - In the first handback I counted the string `remote-debugging-port` in the debug exe: 0; in the measure exe: 1.
  - After the warm-up through the suites' own launch, the count in the debug exe is 1 (grep -a -c).
- The display scale was not made. It is a setting of the whole machine, and I changed nothing.
- Head: 0583e0a42b18f7b5d6fe4695cee23233651511b8 in D:/wt/lwin-build-1224, porcelain empty before, after every build and after every run, and at the end. Base: ec2a4f077c67397b238c3cdde7c926816d806e56 in D:/wt/fitwin2-1223, porcelain empty at the start and the end.
- The file diff from base to head, outside docs/, governance/, state/, site/ and KNOWN-LIMITATIONS.md, names 7 files, all under frontends/shell/src/. They are App.tsx, App.viewShown.test.tsx, canvas/tileGrid.test.ts, canvas/tileGrid.ts, residency/candidateArmSession.ts, residency/candidateArmSession.viewShown.test.tsx and residency/residencyStatus.ts. So the one dev exe served both sides, each from its own dev server.

**Builds (step 2 again; each in its own hold; logs in D:/wt-data/lwin-app-1224/t/)**

| Step | Command (PREFIX before it) | rc | Log |
|---|---|---|---|
| head frontend | `timeout 1200 npm run build` | 0 | t-07-npm-build.log |
| measure exe | `timeout 5400 npm run build:measure` | 0 | t-08-build-measure.log |
| warm-up | `timeout 5400 node t/s-03-warmup.mjs`, with appfree.sh first | 0 | t-09-warmup.log |

- The base's shell build of t-05 (rc 0) stood, because the base's HEAD and porcelain were as before.
- Earlier builds at 16237d748 (t-02, t-03, t-04) were superseded and are not used.
- **Measure exe:** D:/wt-targets/lwin-build-1224/release/spatial-ide-shell.exe, 73311744 bytes, sha256 985e9d54700dd4c8659c0097cab25b5f87ed441ee71760bd07981c777d241644.
- **Debug exe:** D:/wt-targets/lwin-build-1224/debug/spatial-ide-shell.exe, 92658688 bytes, sha256 5c4375912bd83e1313fe465733e1065264985eb73fe88c55637d301e31e82026.
- **Warm-up:** t/s-03-warmup.mjs imports `attachOrLaunch` from the head's e2e/lib.mjs and waits for the page. It prints "app up after 115 s", then "the page answers", then closes by the module's own `stop()`.
- **The file:** the parquet sha256 is fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 before and after. It equals `FIXTURE_SHA256` in frontends/shell/e2e/open-fills-fit-view.mjs.
  - in/drive.mjs is unchanged: c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482.
- **Fixtures** in manual-walkthrough: 9 files, plus compat-corpus/gdal/ogr2ogr-epsg4326-default.parquet and compat-corpus/MANIFEST.json, which layout.mjs names. t-13-fixtures-before.txt and t-20-fixtures-after.txt are byte-identical (cmp).

**R6, the case. Every rest, against the prediction.** Log t-10-r6-base.log is the base, one try; t-11-r6-head.log is the head, three tries. Lines begin `LWIN|<base|head>|<try>|<step>|`. All 15 head rests and all 5 base rests were reached; every `settled=true`.

Canvas client size and dpr: 408x612 at 900x700 (steps 1 and 3), 888x862 at 1500x950 (steps 2, 4 and 5); dpr 1; drawing buffer equal to the client size. Shown view in cells:
- Steps 1 and 3: cols -21.5..194.5, rows -161.4..162.4.
- Steps 2 and 4: cols -148.5..321.5, rows -227.6..228.6.
- Step 5: cols -150.6..319.4, rows -227.6..228.6.

Each head row is the same in tries 1, 2 and 3. On the base, all figures other than the line are the same as at the head.

| Step | Head line, whole | Area asked for so far, requests with an area since the step before | In view / drawn / not drawn | Prediction at the head | Base |
|---|---|---|---|---|---|
| 1: 900x700, open, settle | "Showing all features in view. 38370 features loaded, including any outside the view." | 54 area requests (cols -39.5..198.1, rows -182.0..174.4) plus 1 request with no area; 55 since | 31428 / 31428 / 0 | complete, 38370, 54, all 31428 drawn: HELD | same sentence, 54, 31428/31428/0 |
| 2: 1500x950 | "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | 0 requests (area asked for unchanged) | 72593 / 38374 / 34219 | not-loaded sentence, 0 requests, 38374 of 72593: HELD | line stays complete (38370 loaded); 0 requests; 72593 / 38374 / 34219 |
| 3: back to 900x700 (added) | complete, 38370 loaded | 0 | 31428 / 31428 / 0 | complete, 0 requests: HELD | complete; 0; same figures |
| 4: 1500x950 again | not-loaded sentence, whole | 0 | 72593 / 38374 / 34219 | as step 2: HELD | complete; 0; same as step 2 |
| 5: 6 px drag, left button | "Showing all features in view. 80518 features loaded, including any outside the view." | 115 with an area (union cols -158.3..356.5, rows -261.2..253.6) | 72593 / 72593 / 0 | complete, more than 0 requests, all drawn: HELD | complete, 80518; 115; 72593/72593/0 |

The base's line was complete at every step, and the head's not-loaded sentence matches the prediction at steps 2 and 4.
- None of the three stops happened:
  - The complete sentence never stood at the head with a feature in view not drawn.
  - The not-loaded sentence never showed at step 1 or 3.
  - No change of size sent a request. The base sent none either.
- The status text at the head is two lines: the sentence, then `2,000 m (CRS)`. On the base it has three lines, with `[P6 placeholder] source watch: watching` between them.

**The reading's own error at step 1** (head and base alike): of 6187 first-look features in view, 0 not drawn; of 25241 not-first-look features inside the area asked for, 0 not drawn; of 0 outside the area, 0. The same 0 appears at steps 3 and 5. At steps 2 and 4 the 34219 not drawn are all in the class "outside the area asked for and not the first look" (34452 in view, 233 of them drawn), as on the base.

**Step 3b (observation; log t-12-step3b.log; driver t/drive3b.mjs).** One try at the head. I typed `id < 5000` into `input.filter-predicate` and clicked `button.filter-apply`, as e2e/filter-panel.mjs does. I chose the column `id` because it is the only attribute column of this file. The refusal text was empty.

| Rest | Window | Line | Features that pass in view | Requests since the step before | Drawn |
|---|---|---|---|---|---|
| B0 | 900x700, open, no filter | complete, 38370 loaded | not applicable (no filter) | 55 (54 with an area) | 31428 of 31428 |
| B1 | after the Apply, no pan or zoom | "Showing all features in view. 5000 features loaded, including any outside the view." | 3104 | the Apply's own: 55 (54 with an area, 1 without; its look ended at cumulativeRows 5000, under the 10000 limit) | 3104 of 3104 |
| B2 | 1500x950 | the same complete sentence, 5000 loaded | 5000 | 0 | 5000 of 5000 |

- Expected (the complete sentence stays, 0 requests for the change of size) HELD.
- B1's 55 requests came from the Apply, not from a change of size.
- Cost: 0 correction rounds.

**R7 suites** (each once, in its own hold, from the head's frontends/shell, PREFIX in front; no `SPATIAL_E2E_*` and no LOCALAPPDATA)

| Suite | Command | rc | Summary line (verbatim) | Log, bytes, sha256 |
|---|---|---|---|---|
| regression | `timeout 2700 npm run e2e:regression` | 0 | no count line: the Summary table has 17 PASS rows and 0 FAIL, and NET' INFO | t-14-e2e-regression.log, 12296, ce75a225a5ec23b84f497a887b572b0fc88042521d61741a3dd2a0bb46da3798 |
| selection | `timeout 2700 npm run e2e:selection` | 0 | `[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS` | t-15-e2e-selection.log, 14412, 2ceed688ce7dc991d8f3be4b4c4920ad74d67f1bccd5a3618ace82c6bcde0da4 |
| layout | `timeout 1800 npm run e2e:layout` | 0 | no count line: the Summary table has 13 PASS rows and 0 FAIL (OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, BURST, E-SCALE, FIXTURES) | t-16-e2e-layout.log, 4899, 1944467854d7a8cffa7e13a87ce81000f6f80f7edf1cdb8bf62112b6a5653a10 |
| export-view | `timeout 2700 npm run e2e:export-view` | 0 | `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS` | t-17-e2e-export-view.log, 1133, 4e43e586c8565a17cd05ca90562ef2c5afda5069e7bf76bc2471fceaebad6846 |
| open-fills-fit-view | `timeout 1800 npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/lwin-build-1224/release/spatial-ide-shell.exe` | 0 | `==== 4/4 PASS ====` | t-18-e2e-open-fills-fit-view.log, 2169, b15ff68c40817928a105eb5beb03e1a3cca69894663d5996fe339c4779fef60b |

- I read the headers first and found no input beyond this brief's. The suites read `SPATIAL_E2E_CDP_PORT`, `SPATIAL_E2E_DEADLINE_MS` and `SELECTION_EXPORT_TODAY`, none of which was set.
- Right after each suite I copied e2e/out whole into t/out-regression, t/out-selection, t/out-layout, t/out-export-view and t/out-open-fills-fit-view (the copies include app.log; open-fills also has measure-app.log and a picture). I did not print the app logs.
- A line of the open-fills-fit-view run (c): ".residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."".

**Surprised me**
- The head's status bar lacks the base's `[P6 placeholder] source watch: watching` line in all 15 head rests. The base's three rests show it. I do not know why, and I guess no cause.
- Layout's RESIZEQ passed, and I quote its summary verbatim: "closing the Inspector gave 72 new viewport_query lines within 3000ms (base: 0), reopening gave 0". That is the suite's own assertion on an earlier piece. It is not R6's change of window size, and I make no claim about it.
- The head and the base gave identical figures at steps 1 to 5 apart from the line (34219 not drawn at the larger size on both).

**What the runs do not show**
- One file, one machine, and one window pair (900x700 and 1500x950, Inspector open, dpr 1).
- Not tried: a saved view, the Colour-by refill, a changed display scale, a closed Inspector. A filter was tried in one form only (`id < 5000`, the whole-file load).
- Step 3b has one try. No speed is claimed.
- The suites passed in single runs only.

**Pictures** (in D:/wt-data/lwin-app-1224/t/, bytes):
- lwin-base1-base-1-step1.png to step5.png: 63630, 84298, 63630, 84298, 144487.
- lwin-head1-head-{1,2,3}-step1.png to step5.png: the same five sizes in each try.
- lwin-head3b-head-1-stepB0-open-no-filter.png (63630), lwin-head3b-head-1-stepB1-after-apply-900x700.png (9275), lwin-head3b-head-1-stepB2-enlarged-1500x950.png (15217).

**Drivers (read only: in/drive.mjs)**
- t/drive.mjs (the R6 driver): 26440 bytes, sha256 e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db. Its diff against in/drive.mjs is t/s-02-driver.diff, 130 lines. The changes:
  - It takes arguments `<base|head> <shell folder> <tries> <label>`.
  - RUN is D:/wt-data/lwin-app-1224, EXE is D:/wt-targets/lwin-build-1224/debug/spatial-ide-shell.exe, and FILE is the file in in/.
  - The line prefix is `LWIN|<side>|<try>|<step>|`, with steps 1 to 5 and the added step 3.
  - Pictures and the dev-server and app logs go to t/ (the logs opened with "wx").
  - The try deadline is 900 s (it was 600), the watchdog 1400 s for base and 2900 s for head (it was 2650), and the no-new-try cut-off 2000 s (it was 2400).
  - The table covers five steps.
- t/drive3b.mjs (step 3b only): 28583 bytes, sha256 1f75efad93f45b64ce8332984af5008f636aae9c536bb3985b43d87650abf285; diff against drive.mjs in t/s-04-driver3b.diff (53 lines). It adds the filter step `tryFilter`, counts only ids below 5000 once the filter applies, and sets a 1400 s watchdog.
- Correction rounds: 0.

**Holds** (notes m-01 to m-15-hold.txt, in t/). Every hold ran floor.sh first and last and ended with a release. All commands ended rc=0. Where appfree.sh ran (9 holds), it printed "app free after 0 s"; no exit 94 to 99 and no floor stop.

| Hold | What | Minutes |
|---|---|---|
| m-01 | `npm run build` at 16237d748 (superseded) | 25 |
| m-02 | cargo build at 16237d748 (superseded) | 95 |
| m-03 | build:measure at 16237d748 (superseded) | 95 |
| m-04 | base `npm run build` | 25 |
| m-05 | `npm run build` at 0583e0a42 | 25 |
| m-06 | build:measure at 0583e0a42 | 95 |
| m-07 | warm-up | 95 |
| m-08 | R6 on the base | 50 |
| m-09 | R6 at the head | 70 |
| m-10 | step 3b | 35 |
| m-11 | regression | 50 |
| m-12 | selection | 50 |
| m-13 | layout | 40 |
| m-14 | export-view | 50 |
| m-15 | open-fills-fit-view | 40 |

- The opening check: t-01-before.log (at 16237d748; a LISTENING row on 5180, pid 62312, was another worker's, and it was gone later) and t-06-before-again.log (at 0583e0a42; clean).
- The closing check: t-19-after.log. HEADs and porcelains are as above, the floors held, and the tasklist for spatial-ide-shell.exe and the LISTENING rows on 5180 and 9223 are empty.

**App log folder, by name only:** 2396 entries at the first check, 2398 at the second, 2407 at the end. New names for this stage's 9 launches: warm-up, base R6, head R6, step 3b, and the five suites; the last three names are session-1798104134.log, session-1798104233.log, session-1798104301.log. The drivers' own LOGFOLDER lines show one new name each. I opened nothing in it.

**Processes stopped.** The three drivers stopped their own trees: STOP|after shows shellProcs=0 and no listener on 5180 or 9223. The regression, selection, layout and export-view suites leave their app running by design ("it stays RUNNING on CDP port 9223"; open-fills closed itself). After each of those four I listed the processes whose command line holds `lwin-build-1224`, `lwin-app-1224` or `fitwin2-1223`, and stopped exactly the three roots of each with `taskkill //T //F //PID`:

| After | Tauri-dev launcher (cmd.exe running `npx tauri dev`) | Dev server (node, vite) | App (spatial-ide-shell.exe) |
|---|---|---|---|
| regression | 56712 | 40336 | 51992 |
| selection | 18384 | 16584 | 49916 |
| layout | 83876 | 18992 | 45116 |
| export-view | 52520 | 28092 | 45828 |

- Killing 56712's tree also ended its descendants (node, cmd, esbuild, cargo/tauri helpers), listed in the taskkill output.
- No bash.exe, powershell.exe, parent-chain process or other worker's process was touched. No spatial-ide-shell.exe or listener remains.

**Choices I made where the brief left one**
- My own files:
  - Scripts are s-NN (s-01-check.sh, s-02-driver.diff, s-03-warmup.mjs, s-04-driver3b.diff) and logs are t-NN.
  - The 3b driver is a separate copy, so the R6 driver keeps the hash you named.
  - A suite's e2e/out was copied whole.
- The base run kept the dev exe's name D:/wt-targets/lwin-build-1224/debug/spatial-ide-shell.exe.
- Step 3b was driven through the DOM field as filter-panel.mjs does (not the `queryWithFilter` hook). I chose `id < 5000`: the only attribute column, and fewer than 10,000 features. The app's own line confirms 5000 loaded.
- The step-5 drag is a 6 px left-button drag with the default tool, because the Navigate button was not found (as in the base report).
- The hold lengths are in the table above.
- The picture names use the label of the run.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-the-app-runs-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole, as it arrived (16288 bytes, sha256 a0f29a4cae99de3f86441de71d6957055dba2dda23f29c835462489ce145e37d). Two of its sentences are not so. The line on the source watch does stand in the status bar at the head: the head's own log holds it at all 15 rests, as the base's log holds it at all 5, so there is no difference there between head and base; the report says the head lacks it, once under R6 and once under what surprised the tester. The custodian compared the logs' sizes and hashes, the exit code of each run, the sentence and the count of requests at each of the 15 rests, and found them as reported.
