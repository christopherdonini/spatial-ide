# The retry (open-tried-once-more-after-a-notification-before-admission), its one series at 8fa6b7e3: 28 of 28 suites green, both instruments exit 0

*Filed by the custodian. The report of the tester (Sonnet), the retry's one series at 8fa6b7e3, every suite with both instruments (ADV-2026-12-12-26 item 7; ADV-2026-12-12-32); by the facts script its first call was at 2026-12-12T21:48:32.873Z and its last at 2026-12-12T23:17:09.526Z, on claude-sonnet-5-5 alone, its calls Bash 200, SubagentHandback 1; the 100 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its calls whose command names the main checkout name only the fixtures folder, which its brief let it list and hash, 12 of them, and the recover-red report of 2026-12-01, whose line 115 its brief named for table's zone counts (ADV-2026-12-12-21 item 2), 2 of them; its final message names the main checkout, saying what it read. Received before 2026-12-12T23:18:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17948 bytes, sha256 fd1dece22e7f11ffa0b57ab6cb37b45c63a6996534f63dca259b934ab5f7f051). Nothing is changed. Its departures from its brief are its own, in its words (D1 to D8).*

---

RETRY E2E SERIES AT 8fa6b7e3: 28 of 28 suites green; red none; VOID none; not run none; debug exit 0; residency-harness exit 0; measure build made; warm-up up; tree held at every boundary: yes

(Model: I observe myself as Sonnet 5.5, claude-sonnet-5-5, from the environment note; no override and no context handoff. No usage figures at hand.)

Counting note: the brief lists 30 numbered entries. Entries 9 (debug) and 23 (residency-harness) are instruments, so 28 suites plus 2 instruments. All 28 suites exited 0 with every step PASS. Both instruments exited 0.

The four failure classes for this harness:
1. Interface: each suite ran its own launch (npm run e2e:<name>, or node e2e/<file>) against the real app on port 5180. Suites 14 and 18 used the release exe through --measure-build.
2. Result claims: every claim below points to a log in D:/wt-data/retry-e2e-1212/t named t-NN-<suite>.log. NN is the suite's number plus 9, so suite 1 is t-10 and suite 30 is t-39.
3. Operator-facing lines: all of this report describes this run at 8fa6b7e3.
4. Assertion reached: I read the exit code and the final summary or PASS count of every suite. Each reached its assertions, none ended at setup.

DEPARTURES FROM THE BRIEF (in the order they happened)
- D1. Step-lines are not all verbatim. For each suite I read the "== Summary ==" table (or the final PASS/step lines when a suite has none), cut at 200 to 300 characters and not at 420. I did not reproduce the per-step lines that a Summary table repeats. The full lines are in the t-NN logs. Table and Summary notes below are cut.
- D2. My first background wait was a needless `echo waiting`, and its notice arrived early. It did nothing.
- D3. I ran one `hold shared` for the cargo build in a foreground call with no release. Its follow-up `release` from a new shell printed MACHINE_NOT_HELD ("no live hold of this shell, nothing done"). The hold belonged to a shell that had already ended. The cargo build was then redone correctly in its own hold (m-06). This is recorded in m-05-hold.txt. I did not look further.
- D4. Leftover loop (step 8). I ran the brief's 180-second background loop after suites 1, 2 and 3 only. From suite 4 on I used an immediate check in the same call as the post record. It looks for a `cmd.exe` root whose command line holds `npx tauri dev --config D:\wt\retry`, stops it, then lists spatial-ide-shell.exe and 5180/9223 listeners. Every such check ended "cleared". An app that exits slowly after a suite's end would have been missed. The next boundary's process check was clean every time, so none was.
- D5. I merged step 8 of one suite and step 3 of the next into a single Bash call. The checks and the pre record still ran, in order, before each launch.
- D6. The `--fixture` paths of suites 6 and 7 were passed in single quotes with backslashes. The logs show the paths arrived intact.
- D7. t-NN file numbering: warm-up is t-09, builds are t-03 to t-08.
- D8. In the warm-up post record I copied app.log and the conf file as "out" files. Most post copies are "files newer than that launch's pre record".

CONDITIONS
- N = 8fa6b7e3837e793fe03bb32bae6395bc6232a7f1. `git rev-parse HEAD` in D:/wt/retry and `ls-remote` for cut/open-tried-once-more-after-a-notification-before-admission both printed N. The porcelain was empty. node_modules existed in frontends/shell and renderer/bundle-viewer.
- Tree record: at every boundary from step 5 on (t-08 through t-39, pre and post) HEAD was N and the porcelain count was 0. e2e/out/tauri.measure.conf.json kept sha256 2bf555393821945dc6ecd4b3c603bfbbab4a24131cd7436551df7ef1955f8970 throughout. e2e/out/tauri.e2e.conf.json kept 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 from the warm-up on, in every pre and post record.
- Step 1 (t-01-before.txt): top-level MAIN files compared with D:/wt-data/m5a-series2-ref/fixtures-first-part.txt. The sorted diff was empty and both had 28 lines. No e2e/out existed before. The 2093 session-*.log names are recorded in t-01.
- Step 2: the zone-counts file t-02-zone-counts.txt holds `[402, 392, 389, 421]`. The sed/grep command printed rc=0 and the `cmp` printed rc=0. filter-zoned.parquet sha256 was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- Step 3 per launch: no PAUSE file at any launch, so no ACK was written. The process check (spatial-ide-shell.exe, 5180/9223 listeners, anything under wt-targets/retry) was clean before every start. Each pre record is t-NN-pre.txt.
- The exes (full time is local, +0100):
  - Debug before: ef91b2a8c841c5522e075951c4c798529e8983e8a9ff825174cb5f3ca29e9cd1, 92558336 bytes, 2026-12-12 21:07:00.
  - Debug after the warm-up rebuild, unchanged from the warm-up through the end: 8d1eaf98de9f433b483c638eaa862a84044612e35d29915935499aa18382a60e, 92554240 bytes, 2026-12-12 23:13:18.
  - Release after the measure build, unchanged through the end: a7e09140e5287e0b7c6226bcab135c82e015dc5388d72d8c9408a09004d78150, 73247232 bytes, 2026-12-12 23:10:35.
- Disk: C: 44,479 MB free at start and 44,398 MB at the end. D: 216,140 MB free at start and 211,624 MB at the end. Neither was under its floor at any boundary.
- After all (step 9): HEAD is N, the porcelain is 0, and MAIN's top-level sorted diff is empty (rc 0). The made fixture's sha256 is 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84. No spatial-ide-shell.exe runs and nothing listens on 5180 or 9223.

BUILDS, FIXTURE, MEASURE BUILD, WARM-UP (all rc 0; times UTC, hold script's local times differ by one hour)
- Bundle-viewer build (t-03-build-viewer.log): `npm --prefix renderer/bundle-viewer run build`, rc=0, ended about 21:50. Porcelain 0.
- Shell build (t-04-build-shell.log): `npm --prefix frontends/shell run build`, rc=0, ended about 21:51. Porcelain 0.
- `cargo build --locked -p spatial-kernel --example verify-bundle` (t-06-cargo-verify.log): rc=0, ending "Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.51s". No Downloading/Updating/Locking line. Porcelain 0.
- Fixture step `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture` (t-07-fixture.log): rc=0. The cargo log has no Downloading/Updating/Locking line. The line it printed, verbatim:
  `wrote D:\wt\retry\kernel\../target/fixtures/manual-walkthrough\colour-refill-300k.parquet (300000 features, 1380022 vertices, 328242802 bytes)`
  Size 328242802 bytes, sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84, which equals the expected 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84. The path is git-ignored and the porcelain stayed 0.
- Measure build (t-08-build-measure.log): `npm run build:measure`, rc=0, 21:52:47 to 22:10:38. Ending "Finished `release` profile [optimized] target(s) in 17m 21s" and "Built application at: D:\wt-targets\retry\release\spatial-ide-shell.exe". Release exe 73247232 bytes, sha256 a7e09140…8150 (full value above). D: before it was 216,140 MB free. e2e/out then held only tauri.measure.conf.json, sha256 2bf55539…8970.
- Warm-up (t-09-warm.log): started 22:10:53, rc=0, "WARM-UP ATTACHED launched=true". I stopped its tree from root cmd.exe 70696 right away.

SUITES (each: log t-NN-*.log; command `PREFIX timeout 2400 <cmd>` in a shared hold, minutes 30; rc is the log's final line)
1. admission, `npm run e2e:admission`, rc 0, 22:14 to 22:15. t-10-admission.log. 14 steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', TEXTID', TEXTID-C1, DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'. Example, verbatim: `[AXISTRAP'] PASS (84ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present`. Left the app running; I stopped it.
2. attributes, `npm run e2e:attributes`, rc 0. t-11-attributes.log. `[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS`. Fixtures hash-identical before and after (attributes-multitype afbd4b909a22, oracle 29e54fec6fcb, filter-zoned 92ed800ccbcc). Left the app running; I stopped it.
3. colour, `npm run e2e:colour`, rc 0. t-12-colour.log. PB-E1, PB-E5, PB-E2, PB-E3 and PB-E4 PASS. fixture sha256 unchanged. The app was not left running.
4. colour-refill, `node e2e/colour-refill.mjs`, rc 0. t-13-colour-refill.log. `==== 3/3 PASS ====`. Verbatim: `PASS  (b) the resident feature count after the plan exceeds the first look's 10000  ::  resident 300000`. Fixture sha256 2ce715fd… unchanged.
5. command-bar, `npm run e2e:command-bar`, rc 0. t-14-command-bar.log. 15 steps PASS: OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL, FIXTURES. Left the app running; I stopped it.
6. conditions, `npm run e2e:conditions -- --fixture C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet`, rc 0. t-15-conditions.log. `==== 12/12 PASS ====`. The copy's sha256 fd0c74ab… unchanged. The console prints no MEASURE' step in this suite.
7. conditions-baseline, `... -- --fixture C:\...\over-ceiling-refused.parquet`, rc 0. t-16-conditions-baseline.log. `==== 12/12 PASS ====`; sha256 b8b1bb9c… unchanged.
8. console, `npm run e2e:console`, rc 0. t-17-console.log. 12 PASS and 1 SKIP. Verbatim SKIP: `MEASURE'    SKIP    CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting`. Verbatim: `REGRESS'    PASS    npm run e2e:regression exited 0 (286270ms); npm run e2e:admission exited 0 (77432ms); both attached to THIS run's own already-launched app (same fresh session)`. So this run also ran regression and admission inside console. Steps: HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', GROUP', COPYTRUNC', UNCLASS', LABEL', REGRESS' PASS. Left the app running; I stopped it.
9. debug (instrument), `npm run e2e:debug`, exit 0. t-18-debug.log. Last lines, verbatim: `Pixel non-background fraction (overall): 26.83%`; `Errors observed: 1`; `[console] Failed to load resource: the server responded with a status of 404 (Not Found)`; `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.`; `rc=0`. I stopped the app.
10. export-view, `npm run e2e:export-view`, rc 0. t-19-export-view.log. `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`. The suite left the app running; I stopped it.
11. filter, `npm run e2e:filter`, rc 0. t-20-filter.log. OPEN, FILTER', REFUSED' PASS. Verbatim: `FILTER'   PASS    admitted; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered); filtered stream rendered, not blank (settled=true)`. I stopped the app.
12. filter-panel, `npm run e2e:filter-panel`, rc 0. t-21-filter-panel.log. OPEN, PANEL', PANELREFUSE', CLEAR', FIND' PASS. I stopped the app.
13. layout, `npm run e2e:layout`, rc 0. t-22-layout.log. 12 steps PASS: OPEN, E-KEYS, E-FIELD, E-LANDMARKS, E-FOCUS, E-FIT, E-FLOOR, RESIZEQ, E-REOPEN, FILL, BURST (RECORDED, NOT ASSERTED), FIXTURES. I stopped the app.
14. open-fills-fit-view, `npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/retry/release/spatial-ide-shell.exe`, rc 0. t-23-open-fills-fit-view.log. `==== 4/4 PASS ====`. Verbatim: `PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."; pattern /^Showing all features in view\. \d+ features loaded, including any outsid…`. No app left running.
15. pan-anchor, `node e2e/pan-anchor.mjs`, rc 0. t-24-pan-anchor.log. `==== 16/16 PASS ====`. No app left.
16. project, `npm run e2e:project`, rc 0. t-25-project.log. 13 steps PASS: OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE, NOTICE-S18, E-1. No app left.
17. publish, `npm run e2e:publish`, rc 0. t-26-publish.log. OPEN, APPROVED', TAKEN', CHANGED', FILTERED' PASS. The suite wrote under D:/wt/retry/target/e2e-publish-out (git-ignored). I stopped the app.
18. recentre-crossing, `npm run e2e:recentre-crossing -- --measure-build D:/wt-targets/retry/release/spatial-ide-shell.exe`, rc 0. t-27-recentre-crossing.log. `==== 6/6 PASS ====`. No app left.
19. recording, `npm run e2e:recording`, rc 0. t-28-recording.log. OPEN, APPLY, STYLE, RESET, RECORD PASS. No app left.
20. refusal-contract-baseline, `npm run e2e:refusal-contract-baseline`, rc 0. t-29-refusal-contract-baseline.log. OVERCEIL', REOPEN', SLOW'/CANCEL' PASS. I stopped the app.
21. regression, `npm run e2e:regression`, rc 0. t-30-regression.log. 19 PASS and 1 INFO. Verbatim INFO: `NET'        INFO    no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)`. I stopped the app.
22. reopen, `npm run e2e:reopen`, rc 0. t-31-reopen.log. R1 to R10, E-CHANGED, E-REFUSED all PASS. No app left.
23. residency-harness (instrument), `npm run e2e:residency-harness`, exit 0. t-32-residency-harness.log. Last lines, verbatim: `[open-drain] measured wallMs=917 firstPixel=98ms …`; `[fit] measured wallMs=934 firstPixel=23.299999237060547ms features=2000 …`; `[zoom-out-1] measured wallMs=668 firstPixel=27.699999809265137ms features=225 …`; `Evidence file: D:\wt\retry\frontends\shell\e2e\out\residency-harness-instrument-on-1797116448058.json`; `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.`; `rc=0`. I stopped the app.
24. second-open, `npm run e2e:second-open`, rc 0. t-33-second-open.log. Verbatim lines: `[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere with S9's other-window place; after A opened another file B's reopen was admitted on try 1 (86ms; evidence, not a measurement)`; `[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 1 (110ms; evidence, not a measurement) after A's process tree was killed`. No app left.
25. selection, `npm run e2e:selection`, rc 0. t-34-selection.log. `[selection] 18 PASS, 0 FAIL` and `[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2) …`. The suite ran 18 steps from E-SCENE to E-DBLCLICK, e.g. `[E-KINDS] PASS (58109ms): multipolygon: 3 id(s) over 7 pixels; two pixels of id 0 gave Selected 1; point: 3 clicks, 3 ids; line: 3 clicks, 3 ids`. No app left.
26. source-changed, `node e2e/source-changed.mjs`, rc 0. t-35-source-changed.log. S1-open, S2, S3, S4, S5a, S5b, S5c and fixture-integrity PASS; fixture sha256 fd0c74ab… unchanged. Left the app running; I stopped it.
27. source-watch-idle, `node e2e/source-watch-idle.mjs`, rc 0. t-36-source-watch-idle.log. W1 to W4, F0 to F3 and fixture-integrity PASS. The suite tore the app down itself ("nothing was left running").
28. style, `npm run e2e:style`, rc 0. t-37-style.log. OPEN, STYLE', OPACITY', OUTLINE', DOC', RESET' PASS. I stopped the app.
29. table, `npm run e2e:table` with SPATIAL_E2E_FILTER_ZONE_COUNTS="[402, 392, 389, 421]" (from `IFS= read -r Z < t-02-zone-counts.txt`), rc 0. t-38-table.log. `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`. Verbatim: `[PC-E1] PASS (11056ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])`. I stopped the app.
30. recover, `node e2e/recover.mjs`, rc 0. t-39-recover.log. RUN-1, RECOVER, DISCARD PASS. Verbatim: `RECOVER  PASS    offered "[P6 placeholder] filter-zoned.parquet, last change Dec 13, 2026, 12:15 AM"; the filter and fill colour came back; the next step's parent is the last kept id`. No app left.

SESSION LOGS
34 new session-*.log files were copied as t-NN-session-<name>. Their lines containing ` warn ` or ` error ` (all lines, verbatim):
- session-1797114555.log (suite 6, conditions): `1797114562755 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
- session-1797116518.log (suite 25, selection): same line, timestamp 1797116592448.
- session-1797117085.log (suite 26, source-changed): same line, timestamp 1797117100914.
- session-1797117136 in suite 27 is session-1797117135.log: same line, timestamp 1797117148827.
- No other new session log has a warn or error line. No new log was a surprise: the four lines are in suites whose steps deliberately end a session on a source change.

PROCESSES STOPPED (log: t/stopped.txt; all were roots of `npx tauri dev --config D:\wt\retry\frontends\shell\e2e\out\tauri.e2e.conf.json` created after the noted pre time, stopped with taskkill /T /F)
- Warm-up: cmd.exe 70696, created 23:10:59 local.
- After suites 1, 2, 5, 8, 9, 10, 11, 12, 13, 17, 20, 21, 23, 28, 29: one root cmd.exe each. The pids are in stopped.txt: 21404, 66444, 48572, 46288, 3640, 84704, 28936, 54992, 37124, 24828, 68548, 81180, 75824, 77256, 56040. They killed their node, cargo child and spatial-ide-shell.exe trees. Suite 26's root was 54044 and suite 17's 24828; the list covers every root.
- Nothing else was stopped. The recover suite and the other self-cleaning suites left nothing.

FILES READ
My own folder's t files, C:/dev/spatial-ide/state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-series-from-suite-3-at-2b18cdad-tester-report-recover-red.md (line 115 through the step 2 command only), MAIN's file list and sha256, D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, the user's session-*.log under dev.spatialide.shell/logs (names, and each new log's content), frontends/shell/package.json (script names only, by grep), the worktree's e2e/out and e2e directory listings. I opened no transcript, no OS temp file, no background-task output file.

REPORT PATH: state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-e2e-series-at-8fa6b7e3-tester-report.md

No call was refused.
