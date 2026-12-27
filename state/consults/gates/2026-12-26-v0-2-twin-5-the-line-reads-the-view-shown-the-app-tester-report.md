V0.2 TWIN 5, THE APP at bad0096c2: on the ground the fault seen at steps 2 and 4; at the head the table held in 3 of 3 tries of the five steps and 3 of 3 of the filter; requests sent by a change of size 0; the window there throughout yes; selection green, open-fills-fit-view green, layout green, export-view green, regression green; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.6 (claude-sonnet-5-6). No override, no context handoff. Usage figures are not at hand. All files named below are in D:/wt-data/twin5-r6-1224/t/ unless a path is given.

**Ground** (the four product files at 03ac70f5, one try of each driver). Judged from the drivers' table lines by my script t-08-rows.mjs; rows in t-10-rows-base.txt and t-11-rows-base.txt.

Sentences: C(n) is "Showing all features in view. n features loaded, including any outside the view." N is "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." "Loaded" for N comes from the resident hook.

| Step | Sentence | Loaded | Requests (with an area) | Drawn of in view | Table's |
|---|---|---|---|---|---|
| 1, 900x700 | C(38370) | 38370 | 55 (54) | 31428 of 31428 | yes |
| 2, 1500x950 | C(38370) | 38370 | 0 (0) | **38374 of 72593** | yes (the fault) |
| 3, 900x700 | C(38370) | 38370 | 0 (0) | 31428 of 31428 | yes |
| 4, 1500x950 | C(38370) | 38370 | 0 (0) | **38374 of 72593** | yes (the fault) |
| 5, drag of 6 px | C(80518) | 80518 | 115 (115) | 72593 of 72593 | yes |
| B0, filter driver, open | C(38370) | 38370 | 55 (54) | 31428 of 31428 | yes |
| B1, after Apply of `id < 5000` | C(5000) | 5000 | 55 (54), the Apply's | 3104 of 3104 | yes |
| B2, 1500x950 | C(5000) | 5000 | 0 (0) | 5000 of 5000 | yes |

**Head** (three tries of each driver; t-12-rows-head.txt and t-13-rows-head.txt hold one row per try and step). The three tries gave identical rows, so one row stands for tries 1, 2 and 3.

| Step | Sentence | Loaded | Requests (with an area) | Drawn of in view | Table's, tries 1/2/3 |
|---|---|---|---|---|---|
| 1 | C(38370) | 38370 | 55 (54) | 31428 of 31428 | yes/yes/yes |
| 2 | **N** | 38370 | 0 (0) | 38374 of 72593 | yes/yes/yes |
| 3 | C(38370) | 38370 | 0 (0) | 31428 of 31428 | yes/yes/yes |
| 4 | **N** | 38370 | 0 (0) | 38374 of 72593 | yes/yes/yes |
| 5 | C(80518) | 80518 | 115 (115) | 72593 of 72593 | yes/yes/yes |
| B0 | C(38370) | 38370 | 55 (54) | 31428 of 31428 | yes/yes/yes |
| B1 | C(5000) | 5000 | 55 (54) | 3104 of 3104 | yes/yes/yes |
| B2 | C(5000) | 5000 | 0 (0) | 5000 of 5000 | yes/yes/yes |

- No figure differed from the table. No row is a failure as R6 names one.
- **Control of the judge:** the ground's log relabelled as head (t-19-control.log, t-19-control-rows.txt) exits 1, with steps 2 and 4 failed. So the judge can fail.
- **Dev server,** occurrences of `shownViewIsPlanned` in the served candidateArmSession.ts: ground 0 (first driver) and 0 (second); head 4 and 4. HTTP 200 on the first ask of each pair; the served files are t-10- to t-13-served-*.txt.
- **Status:** at the base exactly the four files showed, each with the base's blob (tileGrid.ts 1713aa84e, candidateArmSession.ts fe9c85fe1, App.tsx 67f408796, residencyStatus.ts 338cc5db2). They were put back by checkout, with HEAD bad0096c2 and an empty status shown. At the head the status was empty before and after.
- **Window:** map client 408x612 at 900x700 and 888x862 at 1500x950, dpr 1. **Display scale:** not made.

**Driver copies** (diffs in t-07-copies.log). Two lines changed in each, `RUN` (to D:/wt-data/twin5-r6-1224) and `EXE` (to D:/wt-targets/applypan-v02-1223/debug/spatial-ide-shell.exe). No path under lwin-build-1224 remains, and `FILE` still names the original input file.

| Copy | Bytes | sha256 |
|---|---|---|
| t-07-drive.mjs | 26442 | 1a32beb0c3fc98621f68bf04fe7972e55f7bd076f28e0d1fcacfc16e250b29fa |
| t-07-drive3b.mjs | 28585 | 4093f431603efc0777dec6a0edd2ff87b796f0a44d24c2f2c11ed5b846eb9e59 |

**Debug exe:** 91885056 bytes, sha256 06c2d28e77fb8f3c4e91aef38bf84a9ce54e5b237331e99f7018441e7134b860. It was the same after the selection suite, before and after each R6 side, and at the end.

**Logs**

| Log | Bytes | sha256 |
|---|---|---|
| t-09-r6-base.log | 1717 | 0d3d8f1cc27ea52496920c48da8af60332a6cd13217cd324d0dd5a00b9cdd0d7 |
| t-09-r6-head.log | 941 | 9fe776574e81c7fff6eba45a820b2225a73f57263be4ea53287422ead7dad308 |
| t-10-r6-base-drive.log | 29130 | 5a75555d88a103cda8582dd8c336cd0ec11ef1ffe14ff2060da14c02ce0c5441 |
| t-11-r6-base-drive3b.log | 18395 | 87047992a2fb3debc8cbf76bfcd8555c33f70a3913d7b99e5d2fe01667a2424d |
| t-12-r6-head-drive.log | 84164 | ec3af41d5d5773d0e5e0778ec8120e467f3b60387ada5b35032ece11590a37a9 |
| t-13-r6-head-drive3b.log | 51842 | 72503c4c5c14f2cd7dfc30a195938ee3926704614d6413cc83f954783717a641 |

**Pictures:** lwin-tw5-base-d1-base-1-step1.png to step5.png; lwin-tw5-head-d1-head-{1,2,3}-step1.png to step5.png; lwin-tw5-base-d2-base-1- and lwin-tw5-head-d2-head-{1,2,3}- followed by stepB0-open-no-filter.png, stepB1-after-apply-900x700.png and stepB2-enlarged-1500x950.png. Their hashes are equal between ground and head step for step. I did not open them.

**Suites** (each once, in its own hold, from the head's frontends/shell, PREFIX in front; selection ran before R6)

| Suite | Command | Exit | Log, bytes, sha256 |
|---|---|---|---|
| selection | `timeout 2700 npm run e2e:selection` | 0 | t-05-e2e-selection.log, 14738, 96e84754b1332e553cf5b4644b07c91e676501302a6a82fc5e7551c006042c14 |
| open-fills-fit-view | `timeout 1800 npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/applypan-v02-1223/release/spatial-ide-shell.exe` | 0 | t-14-e2e-open-fills-fit-view.log, 2309, c47b192f6a231b0e307f0810797dcf9a5d6eb6131cd79e39e5f156ed009af8fe |
| layout | `timeout 2700 npm run e2e:layout` | 0 | t-15-e2e-layout.log, 4483, 9e352138ca32f59b626ec2181cf47b0471951565978117371e28d2e4d9700799 |
| export-view | `timeout 2700 npm run e2e:export-view` | 0 | t-16-e2e-export-view.log, 1271, 34fe6fdd31a173c6da4866732e6efd77cf43900ece5924d3b4ba816e264bdcb5 |
| regression | `timeout 2700 npm run e2e:regression` | 0 | t-17-e2e-regression.log, 12432, d6c4f02a71f8c70ef80440f872223e1cba6cfb8bf602e95e3205ef2194607ac1 |

Summary lines:
- selection, verbatim: `[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS`. It also prints `[EXPORT-TODAY] SKIP`, as its header says it does.
- open-fills-fit-view, verbatim: `==== 4/4 PASS ====`
- export-view, verbatim: `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`
- layout prints no count line. Its Summary table has 12 PASS rows (OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, BURST, FIXTURES) and no FAIL.
- regression prints no count line. Its Summary table has 17 PASS rows, no FAIL, and `NET'` INFO.

The copies of e2e/out are t-05-out-selection, t-14-out-open-fills-fit-view, t-15-out-layout, t-16-out-export-view and t-17-out-regression.

**What surprised me**
- e2e/out/app.log is 0 bytes after every suite, so there is no app stderr from the four `tauri dev` suites. I do not know why and guess no cause. measure-app.log (277 bytes) comes from open-fills-fit-view.
- e2e/out is never cleared, so each later copy also holds earlier suites' files.
- Another worker's app (pid 82676, with rows on 5180 and 9223) ran at the opening check. It was gone at each of my app holds (`app free after 0 s`).
- Several holds waited their turn (MACHINE_WAITING lines in the m-files).

**What the runs do not show**
- One file, one laptop, one pair of window sizes, dpr 1.
- Not tried in the app: a saved view, the Colour by refill, a closed region, a changed display scale, a filter other than `id < 5000`.
- The drivers assert nothing; the pass is my script's reading of their table lines.
- The suites passed in single runs only. No speed is claimed.

**The four failure classes, as they apply to this harness**
1. **Product interface:** the window size is set over CDP, not dragged by hand. The file is opened by the `openPath` e2e hook, not the native picker. The filter is typed into the app's own field and applied with its button. Pixels are read by the `capturePixels` hook.
2. **Claims point to records:** every result above is in a log or rows file named here.
3. **Operator-facing lines:** the copies keep the originals' header comments and the `LWIN` line prefix, which describe the earlier piece's run. The figures in this report are from this run at bad0096c2.
4. **Reaching the assertion:** all expected rows are present (1 try per driver on the ground, 3 per driver at the head), and the judge was shown to fail on the control.

**Builds** (each in its own hold; porcelain empty after each)

| Build | Exit | Log, bytes, sha256 |
|---|---|---|
| `timeout 1200 npm run build` | 0 | t-02-npm-build.log, 2909, cf1772798e939e50b36adeb4e0a96c45c7daf48d77b72cf9b5f002eccd0b76d9 |
| `timeout 5400 cargo build --no-default-features --locked --manifest-path ...` | 0 | t-03-cargo-build.log, 490, c048237bd6eec95edccb6459dfa27beafd1c2f74cfe3f74b285f57e362e68653 |
| `timeout 5400 npm run build:measure` | 0 | t-04-build-measure.log, 2842, 54451809c5940617aa89363501cf033c5b5d559bd336e956f1f8d666ea695476 |

- Both cargo logs show `spatial-ide-shell v0.2.0 (D:\wt\twin5-1224\frontends\shell\src-tauri)` compiled, with the engine, kernel and protocol crates also from D:\wt\twin5-1224. The `cd` into frontends/shell was the start of the hold line.
- The measure exe is D:/wt-targets/applypan-v02-1223/release/spatial-ide-shell.exe, 72721920 bytes, sha256 d4d2197f1ff094e5914db6bd692e6d2b31ec04bc8d5b1f42263fb66a3035b3b5. Unchanged at the end.

**Holds.** The hold line was the brief's. Each has one MACHINE_HOLD and one release, the floor script first and last, and no floor UNDER. Every command ended rc=0, with no code 94 to 99. All six app holds ran appfree.sh and printed `app free after 0 s`.

| Note | What | Minutes |
|---|---|---|
| m-01 | npm run build | 25 |
| m-02 | debug cargo build | 95 |
| m-03 | measure build | 95 |
| m-04 | selection | 50 |
| m-05 | R6 ground | 60 |
| m-06 | R6 head | 70 |
| m-07 | open-fills-fit-view | 40 |
| m-08 | layout | 50 |
| m-09 | export-view | 50 |
| m-10 | regression | 50 |

**Opening and closing checks** (t-01-before.log, t-18-after.log)
- HEAD bad0096c2fe36a06fbbfd59cecf48e741f650b39 with an empty porcelain, both times. Floors held, both times.
- At the close there was no spatial-ide-shell.exe and no LISTENING row on 5180 or 9223.
- Unchanged before and after: the input file (fd0c74ab..., 29933646 bytes), both drivers (e7acd483..., 1f75efad...), and the nine fixtures the suites name: 100k-happy-path, filter-zoned, multipolygon-f1, point-p1, line-l1, no-crs-refused, no-id-column, string-id-refused, absent-crs-contradicted. Layout's and export-view's own fixture checks passed.
- App log folder: 2492 at the opening, newest session-1798258723.log; 2505 at the close. New names, each `session-<n>.log` with n = 1798259524, 1798260323, 1798261481, 1798262219, 1798262310, 1798262430, 1798262698, 1798265833, 1798266826, 1798268458, 1798268563, 1798269459, 1798269606. The four drivers' own lines name 1798262219, 262310, 262430 and 262698. I did not establish which run made each of the others. I opened none.

**Processes stopped**
- Each driver stopped its own app and dev-server trees (`STOP|after` shows 0 processes and 0 listeners, four times).
- open-fills-fit-view left nothing.
- After each of the other four suites I listed the processes (script t-06-procs.ps1), ran `taskkill //T //F //PID` on the tree's root, and relisted, which gave `none`. The tree kill also ended unlisted descendants (npm, cargo and webview helpers).

| Suite | Root killed (cmd.exe, `npx tauri dev --config ...twin5-1224...`) | Also listed |
|---|---|---|
| selection | 33452 | node 45108 (npx), cmd 83032, node 60444 (tauri.js), node 55472 (vite), esbuild 83128, spatial-ide-shell 78968 |
| layout | 60804 | node 19864, cmd 61100, node 67520, node 77644 (vite), esbuild 45336, spatial-ide-shell 62996 |
| export-view | 30028 | node 68100, cmd 29984, node 47888, node 43796 (vite), esbuild 57500, spatial-ide-shell 82228 |
| regression | 16516 | node 53400, cmd 41004, node 58656, node 66440 (vite), esbuild 60412, spatial-ide-shell 12816 |

All the command lines name D:\wt\twin5-1224, except the app's, which is D:/wt-targets/applypan-v02-1223\debug\spatial-ide-shell.exe. No shell or other worker's process was touched.

**Choices I made where the brief left one**
- My scripts are numbered t-NN like the logs. The drivers' own files keep their names (lwin-tw5-base-d1, -d2, head-d1, -d2).
- Each R6 side ran from t-09-r6.sh, with appfree.sh again between its two drivers, and with a gate that would not start the second driver after a failure of the first.
- The dev server was asked at about 50 s for the first driver and 30 s for the second, because a one-try run is short.
- The second driver's own 1400 s watchdog was left as it is.
- The judge is my script t-08-rows.mjs.

Departures from the brief:
- While the first build (npm run build) was still waiting, I made one call before its completion notice to read its hold note and log, then one `echo` call that did nothing. Both went against "no call only to pass the time". After that I waited for notices only. Neither call changed or started anything.
- The dev server was asked once in each of the two driver runs on each side, not only during the first copy.
- The build logs carry no `date -u` start and end, which the form's section 5 asks of each run. The R6 and suite logs carry them.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-the-app-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as the tester gave it, unchanged (14046 bytes, sha256 293c15eb2be8b789969f4f34965074373d07bc58dcc2cae97b296ae309cdd264). After the hand-back the custodian read the tester's row files, every row of the head and of the ground as the tables have them, and the last lines and hashes of the five suites' logs.
