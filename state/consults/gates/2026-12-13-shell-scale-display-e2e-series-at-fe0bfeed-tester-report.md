# The scale display (shell-scale-display), its e2e series at fe0bfeed: the tester's report

*Filed by the custodian. The report of the tester (Sonnet, by its agent definition), the scale display's one e2e series at fe0bfeed (ADV-2026-12-13-06 item 1); by the facts script its first call was at 2026-12-13T03:51:49.234Z and its last at 2026-12-13T06:34:28.851Z, on claude-sonnet-5-5 alone, its calls Bash 278, SubagentHandback 1; the 139 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; 12 of its calls name files in the main checkout, its fixtures folders, the compatibility corpus's file #8 and one filed report, which its brief's steps 1 and 2 read in place. Received before 2026-12-13T06:35:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19468 bytes, sha256 11fd09ed7a20705f917eb759ebf1f44e15e74d162d100dc45e3c342ef21fbe01). Nothing is changed.*

---

SCALE E2E SERIES AT fe0bfeed: 28 of 28 suites green; red none; VOID none; not run none; debug exit 0; residency-harness exit 0; measure build made; warm-up up; tree held at every boundary: yes

**Observed model and handoff.** I observed myself running as Sonnet 5.5 (claude-sonnet-5-5), the model the agent definition gives. There was no model override and no context handoff. I have no usage figures at hand.

**The four failure classes, as they apply to this harness**
- *The harness uses the product's own interface.* The suites drive the real app (`tauri dev` debug exe, or the release exe for 14 and 18) over CDP on 9223 and the page on 5180. I started nothing else.
- *Every result claim points to a results table or report that exists.* Every claim below points to a log in `D:/wt-data/scale-e2e-1213/t` (t-NN-<suite>.log, t-NN-pre/post.txt). The made fixture and the exes are in the section on builds.
- *Operator-facing lines describe this commit.* All numbers below were measured at fe0bfeed. I wrote no results file and changed no tracked file.
- *Every measurement test reaches its assertion.* Each suite printed its own PASS/step lines before `rc=0`. The two instruments print no assertions: residency-harness printed its evidence lines, and debug printed its report.
- One thing weakens the assertion class for console. Its MEASURE' step printed SKIP, as the brief expected, with the variable unset.

**Conditions**
- X = fe0bfeed171815437cdf604fdc140b5bb767a9f5. `rev-parse HEAD` and the `ls-remote` of `refs/heads/cut/shell-scale-display` both printed X. The porcelain was empty, and node_modules existed in `frontends/shell` and `renderer/bundle-viewer`.
- **Tree record at every boundary** (t-NN-pre.txt, t-NN-post.txt, t-40-final.txt):
  - HEAD stayed X.
  - The porcelain stayed empty.
  - The six `e2e/out` files from step 5 kept their sha256 at every boundary. They were `app.log` (e3b0c442…), the three `layout-results-*.json` files, `tauri.e2e.conf.json` (71f983bb…, held from step 6 on) and `tauri.measure.conf.json` (2bf55539…).
- **Disk.** The lowest C: free was 44,175 MB, at the end. D: was 226,446 MB at the end. Neither crossed its floor.
- **Exes** (sha256, size, full time):
  - release, never changed: 9442cd1df0bca2ea636f74435bc8099723d525398cd5d8574586a9a196006f19, 73,247,744 bytes, 2026-12-13 05:49:27.97 +0100.
  - debug before: 0e8e28b662d5a1d354258d21d90ef52927beee59b999e3a5a5c8a86b35f4d176, 92,535,296 bytes, 04:46:29 +0100.
  - debug after the warm-up launch: 0543a6e0d2a5caa1e2169b818d4647a94638e99308fb7132355a55423fa68aef, 92,535,296 bytes, 05:51:19 +0100. It stayed that way to the end.
  - So `tauri dev`'s own launch rebuilt the debug exe during the warm-up. It is recorded, not held.
- **Step 2.** `t-02-zone-counts.txt` holds `[402, 392, 389, 421]`. The cmp printed rc=0, and MAIN's `filter-zoned.parquet` sha256 is 92ed800c… as required.
- **Step 1.** MAIN's top-level files matched `fixtures-first-part.txt` (diff rc=0, before and after). CORPUS8 is 79dabf9d…96bb7, 21,483 bytes, equal to its MANIFEST entry, and unchanged at the end.
- **PAUSE.** `D:/wt-data/port-1130/PAUSE` never existed, so I wrote no ACK. The process check before every launch found nothing of mine or anyone else's.

**Builds, fixture, measure build, warm-up**
- `npm --prefix renderer/bundle-viewer run build`: exit 0, ended about 03:52Z. Log: t-03-build-viewer.log. Porcelain empty.
- `npm --prefix frontends/shell run build`: exit 0 (t-04-build-shell.log). Porcelain empty.
- `cargo build --locked -p spatial-kernel --example verify-bundle`: exit 0, "Finished `dev` profile … in 9m 51s" (t-05). The log has no `Downloading`, `Updating` or `Locking` line. Porcelain empty.
- Fixture step: exit 0 (t-06-fixture.log); the same cargo-line check was clean. The line it printed, verbatim: `wrote D:\wt\scale\kernel\../target/fixtures/manual-walkthrough\colour-refill-300k.parquet (300000 features, 1380022 vertices, 328242802 bytes)`.
  - Size: 328,242,802 bytes. sha256: 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84.
  - That sha256 equals the expected 2ce715fd… value. The file was unchanged at the end.
- Measure build, `npm run build:measure`: exit 0 (t-07-build-measure.log). It ran about 04:32Z to 04:49:27Z ("Finished `release` profile … in 17m 03s", "Built application at: D:\wt-targets\scale\release\spatial-ide-shell.exe").
  - It left `e2e/out/tauri.measure.conf.json` (2bf55539…, 275 bytes) beside the existing files. Porcelain empty.
- Warm-up: started 04:49:50Z, up by 04:51:26Z. The log (t-09-warm.log) ends `WARM-UP ATTACHED launched=true` and `rc=0`. I stopped its leftover tree.

**Suites.** Each ran as `PREFIX timeout 2400 <cmd>` from `D:/wt/scale/frontends/shell`, inside a hold, with its own log `t-NN-<suite>.log`. Every suite exited rc=0. Times are UTC, start to post-record. Each suite's app launch was its own; after each run I stopped the leftover tree or confirmed nothing remained.

Step lines are cut to roughly 200 characters in this message because the full set would not fit. The full verbatim logs are on disk at the paths above.

1. **admission** (`npm run e2e:admission`), exit 0, 04:52:09 to 04:53:37, `t-10-admission.log`. 14 of 14 steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', TEXTID', TEXTID-C1, DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'. Examples:
   - `PASTED' PASS same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)`
   - `OVERBOUND' PASS pasted 66536 bytes (over the 65536-byte limit) into the real form; … Submit stayed disabled; DOM unchanged over a 1500ms settle window …`
2. **attributes**, exit 0, 04:54:11 to 04:56:55, `t-11-attributes.log`.
   - `[PA-E1] PASS (12462ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers`
   - `[PA-E3] PASS (119474ms): unfiltered clicks showed ["[P6 placeholder] NULL","residential","industrial"]; …`
   - `[attributes] 2 PASS, 0 FAIL`
3. **colour**, exit 0, 04:57:05 to 04:58:10, `t-12-colour.log`. PB-E1, PB-E5, PB-E2, PB-E3 and PB-E4 all PASS. For example `PB-E3 PASS fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255`.
4. **colour-refill** (`node e2e/colour-refill.mjs`), exit 0, 05:01:33 to 05:04:04, `t-13-colour-refill.log`. `==== 3/3 PASS ====`.
   - (a) planned box equals the view shown, largest edge difference 0 against a pixel's world span 102.42.
   - (b) resident 300000, exceeding 10000.
   - (c) the not-held element is mounted.
   - Session log: session-1797138104.log, copied as t-13-session-….
5. **command-bar**, exit 0, 05:07:33 to 05:09:47, `t-14-command-bar.log`. 15 steps PASS: OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL, FIXTURES. For example:
   - `E-HELP PASS ? listed all 16 registry entries, every word and every chord label`
   - `E-TOOLONG PASS card A (2098 bytes) admitted; card B refused skp.filter_too_long by name at 4209 combined bytes; A stays`
6. **conditions** (`-- --fixture …\100k-happy-path.parquet`), exit 0, 05:09:58 to 05:10:32, `t-15-conditions.log`. `==== 12/12 PASS ====`. For example `PASS the save notices are exactly SAVED_NOTICE then MARK_WITHHELD_NOTICE, in DOM order (Amendment 26, C-E2-1)`. The suite itself says it reads no session log.
7. **conditions-baseline** (`-- --fixture …\over-ceiling-refused.parquet`), exit 0, 05:13:53 to 05:14:39, `t-16-conditions-baseline.log`. `==== 12/12 PASS ====`. For example `PASS the refusal is the strip's top`. The session log session-1797138845.log was copied.
8. **console**, exit 0, 05:18:01 to 05:24:49, `t-17-console.log`. 11 steps PASS (HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS', LABEL') and REGRESS' PASS. One SKIP:
   - `MEASURE' SKIP CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form …) and runs after the human's sitting`
   - `REGRESS' PASS npm run e2e:regression exited 0 (286512ms); npm run e2e:admission exited 0 (77707ms); both attached to THIS run's own already-launched app (same fresh session)`
9. **debug (instrument)**, exit 0, 05:25:00 to 05:25:32, `t-18-debug.log`. Last lines:
   - `Pixel non-background fraction (overall): 26.83%`
   - `Errors observed: 1 / [console] Failed to load resource: the server responded with a status of 404 (Not Found)`
   - `Full report: …\debug-session-1797139519901.json`
10. **export-view**, exit 0, 05:25:42 to 05:26:29, `t-19-export-view.log`. `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`. Example: `[E-CV-OPEN] PASS (4152ms): Current view is available after the first pixels, with no pan or zoom`.
11. **filter**, exit 0, 05:26:39 to 05:27:16, `t-20-filter.log`.
    - `FILTER' PASS admitted; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered); …`
    - `REFUSED' PASS refused skp.filter_unknown_column; …`
    - OPEN also PASS.
12. **filter-panel**, exit 0, 05:27:27 to 05:28:26, `t-21-filter-panel.log`. OPEN, PANEL', PANELREFUSE', CLEAR' and FIND' all PASS. Example: `FIND' PASS fresh open; applied "id > 3999900" via the real DOM; scan completed on its own …; camera landed on the matches (0.28% non-bg, > 0.08% floor for 668 x 712, settled=true)`.
13. **layout**, exit 0, 05:28:38 to 05:30:01, `t-22-layout.log`. 13 steps PASS (OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, BURST, E-SCALE, FIXTURES). **E-SCALE, whole, verbatim:** `E-SCALE       PASS    Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 SHELL-SCALE-DISPLAY S-4; Z1 100 m 100.00px; W zoom 0.930 50 m (CRS) 95.25px (Z1 was 100 m (CRS)); D SHELL-SCALE-DISPLAY S-3, no bar; devicePixelRatio 1`. It was the last step before FIXTURES, which also PASSed. CORPUS8 was unchanged afterwards.
14. **open-fills-fit-view** (`-- --measure-build D:/wt-targets/scale/release/spatial-ide-shell.exe`), exit 0, 05:30:11 to 05:30:36, `t-23-open-fills-fit-view.log`. `==== 4/4 PASS ====`. For example:
    - `PASS (c) .residency-status reads the complete-in-view sentence :: … "Showing all features in view. 30443 features loaded, including any outside the view."`
    - `PASS (d) … 28 qualifying cell(s) of 64; 0 blank: none; …`
    - It wrote `measure-app.log`, a png and session-1797139815.log.
15. **pan-anchor** (`node e2e/pan-anchor.mjs`), exit 0, 05:33:56 to 05:36:58, `t-24-pan-anchor.log`. `==== 16/16 PASS ====`. Eight small and eight large cases, grab-point residuals 0.00 to 1.00 buffer px (tolerance 4). For example `PASS large: there-and-back-net :: net residual 1.00 buffer px (tol 4)`.
16. **project**, exit 0, 05:40:20 to 05:41:17, `t-25-project.log`. 14 steps PASS: OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE, NOTICE-S18, E-1 and one more row. Example: `E-1 PASS the fixture was opened and saved into the fourth folder; after a reload the reopen of that folder answered "admitted", and after a second reload it did so again`.
17. **publish**, exit 0, 05:44:39 to 05:45:12, `t-26-publish.log`. OPEN, APPROVED', TAKEN', CHANGED' and FILTERED' all PASS. Example: `APPROVED' PASS summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, …)`.
18. **recentre-crossing** (`-- --measure-build …release…`), exit 0, 05:45:24 to 05:48:52, `t-27-recentre-crossing.log`. `==== 6/6 PASS ====`. For example `PASS case 2 (iii): W is continuous across the origin change at the wheel tick :: 1 origin change(s), worst jump 0.00 buffer px (tol 4)`. It wrote `measure-app.log`, two pngs, session-1797139815.log and session-1797140727.log.
19. **recording**, exit 0, 05:52:15 to 05:52:43, `t-28-recording.log`. OPEN, APPLY, STYLE, RESET and RECORD all PASS. Example: `RECORD PASS … a header and five steps, in order and chained; … the recorded opacities 0.37 and 0.7058823529411765 equal the applied values bit for bit (H6)`.
20. **refusal-contract-baseline**, exit 0, 05:56:06 to 05:57:11, `t-29-refusal-contract-baseline.log`. OVERCEIL', REOPEN' and SLOW'/CANCEL' PASS. For example `OVERCEIL' PASS … 78191 of 100000 features rendered (23.8% pixels non-bg); …`.
21. **regression**, exit 0, 05:57:21 to 06:02:24, `t-30-regression.log`. 21 rows PASS: A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'. One INFO row: `NET' INFO no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)`.
22. **reopen**, exit 0, 06:02:35 to 06:04:15, `t-31-reopen.log`. R1 to R10, E-CHANGED and E-REFUSED all PASS. For example `E-REFUSED PASS … "zone" = 'residential' became "zone_gone" = 'residential' …; the reopen was admitted; the strip's code skp.filter_unknown_column; …`.
23. **residency-harness (instrument, default mode)**, exit 0, 06:07:36 to 06:08:12, `t-32-residency-harness.log`. It printed measured lines. Examples, verbatim:
    - `[open-drain] measured wallMs=930 firstPixel=113ms segments=byte=34.3…ms decode=30ms paint=48.7…ms`
    - `[fit] measured wallMs=936 firstPixel=25ms features=2000 bytes=460632 tiles=0 dup=0 evict=0 …`
    - `[gridFrame] null (baseline arm, or frame never established)`
    - The panning steps pan-north, pan-east and pan-south printed `n/a (no-batch)`.
    - The last lines name the evidence file `residency-harness-instrument-on-1797142080512.json`, then `rc=0`.
24. **second-open**, exit 0, 06:08:21 to 06:08:52, `t-33-second-open.log`.
    - `[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere … B's reopen was admitted on try 1 (83ms; evidence, not a measurement)`
    - `[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 2 (387ms; evidence, not a measurement) after A's process tree was killed`
    - **Cleanup error:** `second-open: could not remove D:\wt-data\scale-e2e-1213\tmp\spatial-second-wv2b-p4fInX: EPERM, Permission denied: …`. The exit was still 0. The directory stays under my tmp folder.
25. **selection**, exit 0, 06:12:13 to 06:21:22, `t-34-selection.log`. `[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS … E-DBLCLICK=PASS`. Last lines, verbatim: `[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.` The longest step was E-ASK-TWO at 149,410 ms. It wrote `selection-scratch.parquet` (409,872 bytes) into `e2e/out`.
26. **source-changed** (`node e2e/source-changed.mjs`), exit 0, 06:21:33 to 06:22:16, `t-35-source-changed.log`. S1-open, S2, S3, S4, S5a, S5b, S5c and `fixture-integrity` all PASS. For example `S5b-residency-cleared PASS resident vertices 0, resident features 0`.
27. **source-watch-idle** (`node e2e/source-watch-idle.mjs`), exit 0, 06:22:25 to 06:23:02, `t-36-source-watch-idle.log`. W1-open, W2, W3, W4, F0, F1, F2, F3 and `fixture-integrity` all PASS. For example `F0-no-new-viewport-query PASS viewport_query count unchanged at 43 -- the event route ended the session, not a re-issued query`. It tore its own app down.
28. **style**, exit 0, 06:26:23 to 06:26:55, `t-37-style.log`. OPEN, STYLE', OPACITY', OUTLINE', DOC' and RESET' all PASS. For example `OPACITY' PASS set fill_opacity=0.4 via the real DOM; dominant non-bg bin CHANGED 204,34,0,255 -> 82,14,0,102`.
29. **table** (SPATIAL_E2E_FILTER_ZONE_COUNTS="[402, 392, 389, 421]"), exit 0, 06:27:04 to 06:28:30, `t-38-table.log`.
    - `[PC-E1] PASS (11053ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])`
    - `[PC-E2] PASS`, `[PC-E3] PASS`, `[PC-E4] PASS`
    - `[table] 4 PASS, 0 FAIL`
30. **recover** (`node e2e/recover.mjs`), exit 0, 06:28:39 to 06:29:27, `t-39-recover.log`. RUN-1, RECOVER and DISCARD PASS. For example `DISCARD PASS unsaved-0fe9374f… is removed from the store`.

**Session logs.** For each log I searched for lines with the levels ` warn ` or ` error `. I found none in any.
- Copied: session-1797138104.log (4), session-1797138845.log (7), session-1797139815.log (14), session-1797140727.log (18) and session-1797142115.log (24). It also appears under t-27 for one run.
- Every log has one line, or three in the 18 log, that mentions the word "error" in a policy line: `policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`. That is not a log level.
- Suites 1, 2, 3 and 5 to 12 named no session log in their output.
- The `e2e/out` files each launch wrote are copied as `t-NN-out-<name>`.

**Processes I stopped**
- I stopped them by `taskkill /T /F` from each suite's root, `cmd.exe /d /s /c "npx tauri dev --config D:\wt\scale\frontends\shell\e2e\out\tauri.e2e.conf.json"`.
- Each root's executable path and command line lay under `wt\scale\`, and it was created after the noted start of that launch. That was after the warm-up and after suites 1, 2, 5, 8, 9, 10, 11, 12, 13, 15 to 17 and 19 to 22.
- Roots: PIDs 83188 and 32232 (warm-up and suite 1), 66092 (suite 2), 59832 (suite 5), 64796 (8), 82788 (9), 11388 (10), 74576 (11), 15304 (12), 31732 (13), 74508 (17), 82252 (20), 20012 (21), 71180 (23), 80996 (25), 59380 (26), 47580 (28), 12228 (29).
- Each was a tree of the tauri dev `cmd.exe`, `node.exe` (npx, tauri.js and vite) and `spatial-ide-shell.exe`.
- Taskkill's full reports are in `t-NN-kill.txt`. The creation times and command lines were recorded in `t-NN-procs.txt`.
- Nothing else was stopped. After the last suite and the final wait loop nothing ran, and nothing listened on 5180 or 9223.

**Files read.** Besides the files my commands wrote in my own folder, I read these.
- The `.md` report line named in step 2.
- `D:/wt-data/m5a-series2-ref/fixtures-first-part.txt`.
- MAIN's files, in place, to hash. I did not open the user's audit log.
- CORPUS8 and its MANIFEST, in place.
- The session logs `session-<n>.log` from `C:/Users/<user>/AppData/Local/dev.spatialide.shell/logs/`. Only the ones lib.mjs or a suite named were copied.
- `D:/wt/scale/frontends/shell/package.json` (script names), and my own logs.

**Departures**
1. One no-op background call (`echo waiting`) at the start, used to wait. It did nothing else.
2. Where a log said the app was left running, I stopped it at once. Where it did not, I ran the 18-iteration wait loop and found nothing left. I also stopped one leftover that logs for suites 5, 8, 9 and the like had not announced; see the stopped list.
3. Some suite logs held more PASS rows than fit in this message, and I cut them as noted above.
4. The session log folder under the user's app data was read only for the files the suites named. That folder is outside the brief's list.
5. I used one inline `powershell.exe Get-CimInstance` per boundary (name, pid, ppid, creation, command line) to find roots; `ExecutablePath` and Name were read as well.
6. The stray directory `spatial-second-wv2b-p4fInX` (EPERM at second-open's cleanup) remains in my tmp folder; the other scratch stores are also still there.

REPORT PATH: state/consults/gates/2026-12-13-shell-scale-display-e2e-series-at-fe0bfeed-tester-report.md

No call was refused.
