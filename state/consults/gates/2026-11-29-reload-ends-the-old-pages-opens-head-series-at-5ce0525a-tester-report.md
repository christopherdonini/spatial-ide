Read: the branch cut/reload-ends-the-old-pages-opens at 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645, in D:/wt/reload, with its target D:/wt/reload-target and its logs in D:/wt/reload-logs (the bs-* files the first part's, the bs2-* files the second's), read only. This is the custodian's filing note, 2026-11-29: B's head series (§10) at port 5180, filed as one report of two parts (ADV-2026-11-29-21 item 5; the form's Amendment 13 item 4). It takes no gate-log row. Each part's run is from the facts script only (ADV-2026-11-26-02).

- **Part one,** dispatched at 2026-11-29T18:57:05Z and received at 2026-11-29T19:49:51Z: 2026-11-29T18:56:57Z to 2026-11-29T19:48:38Z, 113 records on claude-sonnet-5-5; Bash 132, Monitor 2, SubagentHandback 1; main-checkout calls: 66 as the shell's starting folder, 6 naming the fixtures folder, which the brief allows. Its four green suites stand and were not run again (ADV-2026-11-29-21 item 1). Its `table.mjs` PC-E1 failed at the suite's check of its own input, with `SPATIAL_E2E_FILTER_ZONE_COUNTS` not set, and is recorded as not run (that ruling's item 2; ledger 1129w). `pan-anchor.mjs` and `recentre-crossing.mjs` did not run. The cause was the series brief.
- **Part two** (ADV-2026-11-29-21 item 3; ADV-2026-11-29-22 items 2 and 3), dispatched at 2026-11-29T20:47:02Z and received at 2026-11-29T21:17:10Z: 2026-11-29T20:46:53Z to 2026-11-29T21:15:35Z, 56 records on claude-sonnet-5-5; Bash 54, SubagentHandback 1; main-checkout calls: 27 as the shell's starting folder, 8 naming the fixtures folder, which the brief allows. `table.mjs` whole, 4 PASS; `pan-anchor.mjs` under `timeout 900`, 16/16 PASS with exit code 0; `recentre-crossing.mjs` on a measure build of 5ce0525a, 6/6 PASS. The fixtures' sha256 lists before and after are the same.

Below the rule, the two testers' reports as handed back (each saved by Write with the harness's indent removed), byte for byte: part one, 12185 bytes, sha256 010fe4db8015cd25269f462a21064e632e814bd6e7a9c87898bff11f3bc60f6b; part two, 11633 bytes, sha256 c0e33252334d25c93226c12414a7909e431316799a70b52ceed4efa5614685e3.

---

## Part one

SERIES RED: table.mjs PC-E1 failed on setup (SPATIAL_E2E_FILTER_ZONE_COUNTS not set); pan-anchor.mjs and recentre-crossing.mjs were NOT RUN (no command available, see below). The other four suites and project.mjs passed.
M-E1 AS PREDICTED (E-1 FAIL with skp.project_open_elsewhere; every other step PASS).
E-1 line, head's project.mjs log, verbatim: `[E-1] PASS (7411ms): the fixture was opened and saved into the fourth folder, the page was reloaded, and the reopen of that folder answered "admitted"`

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No override and no handoff. Usage figures: none at hand.
Four failure classes: (1) interface: every run used the suites' own npm launches against the real app on WebView2. (2) every result points to a log in D:/wt/reload-logs named below. (3) the lines below describe this commit, 5ce0525a. (4) each suite reached its assertions: step lines are listed. The exception is table PC-E1, which failed at its setup check and so did not reach its assertion. M-E1 ran on the mutated build, whose fail came from the assertion on the reopen answer.

BEFORE (bs-01-before.txt)
- HEAD 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645, branch cut/reload-ends-the-old-pages-opens, porcelain empty.
- df: C: 41553 MB free, D: 60827 MB free.
- No spatial-ide-shell.exe running. Nothing listening on 5180 or 9223.
- Fixtures: 41 files, names, sizes and sha256 saved in bs-fix-before-sizes.txt and bs-fix-before-sha.txt.
- frontends/shell/e2e/out held app.log (0 bytes), project-console-ledger-1795956995548.json and tauri.e2e.conf.json.
- Newest three session logs: session-1795976735, session-1795976452, session-1795976257.

BUILDS (both from D:/wt/reload)
- `npm --prefix renderer/bundle-viewer run build` exited 0 (bs-02-build-viewer.log).
- `npm --prefix frontends/shell run build` exited 0 (bs-03-build-shell.log).
- viewer-asset-hashes.json and NOTICE.txt exist, and the porcelain is empty.

HOLD AND RELEASE LINES: I do not have them. The hold script's stdout went to the background-task output file, which I may not read. Every hold ran and released, and each command's exit code came from the completion notice. The second-open hold queued about 13 minutes behind another project-own hold, which was expected load.

SUITE RUNS (each from frontends/shell with CARGO_TARGET_DIR=D:/wt/reload-target; none was a warm-up, so no warm start was needed)

1. project.mjs, the head's run, exit 0, log bs-04-project.log. README line: `npm run e2e:project` (Project spec). It reached its first step line. Step lines (verbatim, masked):
```
[OPEN] PASS (5288ms): admitted; the Save control and the first pixels are there
[CLAUSES] PASS (8276ms): three clauses, the second off; the Filter section reads Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL); their 4 record_step rows reached ok
[STYLE] PASS (3376ms): opacity 0.37 and colour #112233 committed; their record_step rows reached ok
[POSE] PASS (3260ms): camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[SAVE] PASS (46ms): answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/920a95a1fc4e9a4dcc5789954195be31
[READBACK-FILTER] PASS (0ms): the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)
[READBACK-STYLE] PASS (0ms): the file's style holds the fill colour #112233 and the applied opacity 0.37
[READBACK-VIEW] PASS (0ms): the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc
[SECOND-SAVE] PASS (41ms): answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back
[INSIDE-OPEN] PASS (6043ms): the copy under "parcels.parquet" in the third folder was admitted
[INSIDE-SAVE] PASS (32ms): answered "asked"; the third folder holds project.spatial and the copy; spatial://project/cbbf99952731b804c15d8d9d65697430
[NOTICE-S18] PASS (15ms): the save notices hold S18's text once; the dataset entry's locators read machine-recorded
[E-1] PASS (7411ms): the fixture was opened and saved into the fourth folder, the page was reloaded, and the reopen of that folder answered "admitted"
```
The fixture sha256 was unchanged, 92ed800c....

2. reopen.mjs, the run, exit 0, bs-06-reopen.log. README line: `npm run e2e:reopen` (Reopen spec). Ten of ten steps PASS: R1, R2, R3, R4 (`refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept`), R5, R6, R7, R8, R9, E-CHANGED. The full lines are in the log.

3. second-open.mjs, the run, exit 0, bs-07-second-open.log. README line: `npm run e2e:second-open` (Second-open spec). Verbatim:
```
[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere with S9's other-window place; after A opened another file B's reopen was admitted on try 1 (125ms; evidence, not a measurement)
[E-CRASH-UNLOCK] A reopened P on try 1 (98ms); killing A's process tree
[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 2 (477ms; evidence, not a measurement) after A's process tree was killed
```

4. pan-anchor.mjs: NOT RUN. e2e/README.md has no command for it, and package.json has no `e2e:pan-anchor` script. The file's own header gives `node e2e/pan-anchor.mjs`, but that is not the README.

5. recentre-crossing.mjs: NOT RUN. The README gives `npm run e2e:recentre-crossing -- --measure-build <path to the measure build's exe>`. It runs on the measure build only, and none exists (only D:/wt/reload-target/debug/spatial-ide-shell.exe). `npm run build:measure` is a cargo build the brief does not allow, and without the argument the suite exits 2.

6. admission-remediation.mjs, the run, exit 0, bs-08-admission.log. The README has no command block for it (my grep for a line starting `npm run e2e:admission` found none). I used `npm run e2e:admission`, which package.json has. All eleven steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'. The ASSERT' line carries "caller-asserted by os-user <user> at 2026-11-29T19:24:34Z". The full lines are in the log.

7. table.mjs, the run, exit 1, bs-09-table.log. README line: `npm run e2e:table` (Table spec). Verbatim, masked:
```
[PC-E1] FAIL (0ms): PC-E1: SPATIAL_E2E_FILTER_ZONE_COUNTS is not set. Give the generator's printed zone_counts (generate_the_filter_fixture), e.g. [517, 498, 480, 505]; the oracle count is not guessed
[PC-E2] PASS (26139ms): 3 selected (836, 333, 337); under id <> 337 the second scope lists 836, 333 ("[P6 placeholder] Showing 2 of 3 selected features that pass the filter; 1 could not be checked against it.") and the third still lists 3
[PC-E3] PASS (5198ms): the first scope reached the limit: "[P6 placeholder] Showing the first 1000 features returned, in no declared order; the file may hold more."; 1000 rows
[PC-E4] PASS (19986ms): the liveness line and Cancel showed; the table's stream sh_739d5114b8cf7c955a0427f3ea45de3a was cancelled through the client (class-A cancel row ok); the table issued no other query in 3000ms. The engine releasing the stream is not shown by any operator surface
[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc, 100k-happy-path.parquet fd0c74ab2d5d, slow-filter-scan.parquet 3fd819cb35aa
[table] 3 PASS, 1 FAIL: PC-E1=FAIL PC-E2=PASS PC-E3=PASS PC-E4=PASS
```
The README (line 828) says PC-E1 needs `SPATIAL_E2E_FILTER_ZONE_COUNTS` from a `cargo test ... generate_the_filter_fixture` run, and fails without it. My brief gave neither the variable nor permission for a cargo command, so this FAIL is a setup gap and not a product result. I did not re-run the suite.

M-E1 (bs-10-me1.diff, run log bs-11-project-me1.log)
- Site: `frontends/shell/src-tauri/src/lib.rs`, inside the `on_page_load` arm for `PageLoadEvent::Started`. `start_page_end(webview);` is the only caller of `Pages::page_started`. It occurs once; `grep -cF` of the line returned 1.
- sha256 before: b0e5203242f4fb9596c1168491f67cdbde92116840b49c2c81834b4c29ccb2f4.
- I made it with one anchored node replace. Diff verbatim:
```
@@ -271,6 +271,7 @@ pub fn run() {
             if payload.event() == tauri::webview::PageLoadEvent::Started {
                 if let Some(pinned) = webview.try_state::<PinnedOrigin>() {
                     if webview.label() == pinned.window_label {
+                        return;
                         start_page_end(webview);
                     }
                 }
```
- project.mjs ran once and was not a warm-up (it reached its first step line); it exited 1. Twelve steps OPEN through NOTICE-S18 were PASS. E-1 line verbatim: `[E-1] FAIL (7369ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"`
- Revert: `git checkout -- frontends/shell/src-tauri/src/lib.rs`. sha256 after is b0e52032...ccb2f4, equal to the one before. The porcelain is empty.
- The target D:/wt/reload-target now holds the mutated debug build. The next launch from B's worktree rebuilds, so run a warm start first.

SESSION LOGS (all copied to bs-NN-session-*; none had a ` warn ` or ` error ` line)
- session-1795978985.log: 561 lines (project)
- session-1795979110.log: 1092 lines (reopen)
- session-1795980032.log: 153 lines and session-1795980037.log: 99 lines (second-open, apps A and B)
- session-1795980271.log: 876 lines (admission)
- session-1795980909.log: 462 lines (table)
- session-1795981581.log: 565 lines (M-E1 run)

OUT FILES: the post-run copies are bs-NN-out-* (ledgers, app.log, tauri.e2e.conf.json, second-app.log, admission render trace). The post-run listings are in bs-NN-post.txt for NN = 04, 06, 07, 08, 09, 11.

DF (the free MB column is the fourth number of each df line, read after each run)
- Before the series: C 41553, D 60827.
- After project: C 41538, D 60601.
- After reopen: C 41537, D 60968.
- After second-open: C 41517, D 59039.
- After admission: C 41515 (the listing said 41517 before the post step), D 59037.
- After table: C 41510, D 58373.
- After M-E1: C 41467, D 58439.
- After all: C 41466, D 58439.
- C: stayed above 40960 MB throughout. It was close: 41467 MB at the lowest, about 500 MB of margin.

WHAT WAS STOPPED
- After admission-remediation: spatial-ide-shell.exe pid 73508, command line `"D:/wt/reload-target\debug\spatial-ide-shell.exe"`. I waited more than 3 minutes first. Its vite (pid 49524, on 5180) and webview (pid 77792, on 9223) ended with it, and no listener remained.
- After table: spatial-ide-shell.exe pid 33480, same command line, after waiting more than 3 minutes. Nothing was left listening.
- I stopped nothing else. Every other suite left no process.

STEP 7
- Fixtures: names, sizes and sha256 are identical before and after (diff of both sorted lists empty; bs-fix-after-*.txt).
- HEAD is 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 and the porcelain is empty.
- df: C 41466 MB free, D 58439 MB free.

DEPARTURES AND STOPS
- Not run, as described above: pan-anchor.mjs and recentre-crossing.mjs.
- admission-remediation used the package script because the README had no command block for it.
- table PC-E1 failed on the missing environment variable, as the README says it would.
- I skipped the idle 3-minute waits after the suites that left nothing running (project, reopen, second-open, the M-E1 run). I did the check and found no process.
- My post-run script waited, polled and copied logs; it only read the app's log folder and copied from it.
- A first `taskkill` attempt failed on Git Bash path mangling. I used Stop-Process with the same pid, and nothing else was stopped.
- Hold and release lines are not reported, because the output was not readable.
- No warm-up or warm start was needed. No checkout, commit, stash or push was made.

Files, all in D:/wt/reload-logs: bs-01-before.txt, bs-02-build-viewer.log, bs-03-build-shell.log, bs-04-project.log, bs-06-reopen.log, bs-07-second-open.log, bs-08-admission.log, bs-09-table.log, bs-10-me1.diff, bs-11-project-me1.log, the bs-NN-post.txt files, bs-05-post.sh (my copy helper), and the bs-NN-out-* and bs-NN-session-* copies.

---

## Part two

SECOND SERIES GREEN. Nothing was NOT RUN. Model observed: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. C: was 41731 MB at the start, which is above 41260, so no low-disk notice.

THE SUITES (repeated from the brief)
- `table.mjs`: `SPATIAL_E2E_FILTER_ZONE_COUNTS="[402, 392, 389, 421]" npm run e2e:table`, from frontends/shell.
- `pan-anchor.mjs`: `timeout 900 node e2e/pan-anchor.mjs`, from frontends/shell.
- `recentre-crossing.mjs`: `npm run e2e:recentre-crossing -- --measure-build D:/wt/reload-target/release/spatial-ide-shell.exe`, from frontends/shell.

Four-failure-class statement for this harness:
- The suites and the warm start use the interface the app exposes: `tauri dev` and the exe launch, UIA window close, and the suites' own CDP drive.
- Every result below points to a log in D:/wt/reload-logs named bs2-NN.
- Operator-facing lines are quoted verbatim from this run's logs.
- Each suite reached its assertion lines, which are quoted below.

BEFORE STATE (D:/wt/reload-logs/bs2-01-before.txt)
- HEAD was 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645, and origin/cut/reload-ends-the-old-pages-opens was the same hash. The porcelain was empty.
- df -m: C: 41731 MB free, D: 57982 MB free.
- No spatial-ide-shell.exe was running. Nothing was listening on 5180 or 9223.
- viewer-asset-hashes.json and NOTICE.txt both exist, so no step-1 build was needed.
- e2e/tauri.e2e.conf.json existed.
- The 31 fixture entries were listed with sizes and sha256 (two entries are directories). The newest three session logs before the series were session-1795984011, -1795981581 and -1795980909.
- filter-zoned.parquet sha256 was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46, read again just before table.mjs, so table.mjs started.

WARM START: WARM PASS
- bs2-02-warm.ps1 is 3951 bytes, sha256 df096c6d43be2ac6cb58a47dc1f97c3fd1d46e02f5dbf1b89d3b707aad4e4016, and the parse check gave 0 errors.
- It is a copy of the first part's br-06 script with the paths renamed. One change: the leftover filter now needs a command line containing wt/reload.
- Hold: the Bash call exited 0. I could not see the hold and release lines, because the task output files are off limits.
- Log, verbatim:
```
2026-11-29T20:49:02.261Z start: LOCALAPPDATA=D:\wt\reload-logs\bs2-02-warm-localappdata CARGO_TARGET_DIR=D:/wt/reload-target
2026-11-29T20:49:02.321Z cmd.exe started pid=37040
2026-11-29T20:51:02.163Z window found after 119.8 s, pid=58172
2026-11-29T20:51:02.169Z waiting 10 s
2026-11-29T20:51:12.219Z WindowPattern.Close called
2026-11-29T20:51:13.870Z cmd.exe exited=True
2026-11-29T20:51:19.165Z spatial-ide-shell running: False
2026-11-29T20:51:19.212Z listeners on 5180/9223: 0
2026-11-29T20:51:19.224Z WARM PASS
```
- df after: C: 41705 MB, D: 57976 MB. Before it: C: 41731 MB, D: 57986 MB.
- The only 5180 socket entries afterwards were TIME_WAIT, with no listener.
- The scratch LOCALAPPDATA I set was not used by the app. The warm start's session log went to the real profile log folder: session-1795985462.log, 4 lines, no warn or error lines (copy: bs2-02-session-warm-session-1795985462.log).

TABLE (bs2-04-table.log)
- Command from the e2e README "Table spec" block, with the variable array from the filed report lines 44-45. Exit code 0.
- df before: C: 41705 MB, D: 57976 MB. After: C: 41700 MB, D: 57976 MB.
- Step lines, verbatim, with the profile path masked:
```
[PC-E1] PASS (11088ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])
[PC-E2] PASS (22726ms): 3 selected (288, 382, 423); under id <> 423 the second scope lists 288, 382 ("[P6 placeholder] Showing 2 of 3 selected features that pass the filter; 1 could not be checked against it.") and the third still lists 3
[PC-E3] PASS (4976ms): the first scope reached the limit: "[P6 placeholder] Showing the first 1000 features returned, in no declared order; the file may hold more."; 1000 rows
[PC-E4] PASS (19597ms): the liveness line and Cancel showed; the table's stream sh_76e60ec98da8eea72f6366c5e8cc0f56 was cancelled through the client (class-A cancel row ok); the table issued no other query in 3000ms. The engine releasing the stream is not shown by any operator surface
[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc, 100k-happy-path.parquet fd0c74ab2d5d, slow-filter-scan.parquet 3fd819cb35aa
[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS
```
- The log also holds [hover-barrier] diagnostic lines (see bs2-04-table.log).
- New session log: session-1795985505.log, 735 lines (first copy was 544 lines; recopied after the app closed). It has 0 warn or error lines. Copy: bs2-04-session-table-session-1795985505.log. e2e/out changed only in tauri.e2e.conf.json, copied to bs2-04-out-tauri.e2e.conf.json.
- After the run, spatial-ide-shell.exe pid 66616 was left running, with command line `"D:/wt/reload-target\debug\spatial-ide-shell.exe"`, listeners on 9223 and 5180. After the 3-minute wait I stopped exactly that pid (bs2-05-stop.log). No shell process and no listener remained afterwards.

PAN-ANCHOR (bs2-06-pan.log)
- Command from the suite header line 9. Exit code 0, so no timeout (not 124).
- 100k-happy-path.parquet sha256 before: fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49. After: unchanged (step-8 diff identical).
- df before: C: 41697 MB, D: 57976 MB. After: C: 41698 MB, D: 57976 MB.
- Every step line, verbatim:
```
--- window small: client 328x552, buffer 328x552, DPR 1 ---
PASS  small: pixel-spaces-coincide  ::  client==buffer (328x552 == 328x552), ratio 1.000
PASS  small: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: paint-vs-event dx=85  ::  painted 83.0 vs deck 83.0 -> 0.01 buffer px (tol 4)
PASS  small: paint-vs-event dx=-85  ::  painted -83.0 vs deck -83.0 -> -0.01 buffer px (tol 4)
PASS  small: there-and-back-net  ::  net residual 0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=-1200  ::  grab-point residual 0.00 buffer px (tol 4)
--- window large: client 788x812, buffer 788x812, DPR 1 ---
PASS  large: pixel-spaces-coincide  ::  client==buffer (788x812 == 788x812), ratio 1.000
PASS  large: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: paint-vs-event dx=250  ::  painted 243.9 vs deck 244.0 -> -0.08 buffer px (tol 4)
PASS  large: paint-vs-event dx=-250  ::  painted -244.0 vs deck -244.0 -> 0.03 buffer px (tol 4)
PASS  large: there-and-back-net  ::  net residual 1.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=-1200  ::  grab-point residual -0.00 buffer px (tol 4)
==== 16/16 PASS ====
```
- New session log: session-1795985796.log, 1884 lines, 0 warn or error lines (copy: bs2-06-session-pan-session-1795985796.log).
- Nothing was left running and no listener remained. I did not need to stop anything, and I did not wait the 3 minutes for this run.

MEASURE BUILD
- `npm run build:measure`, with CARGO_TARGET_DIR=D:/wt/reload-target. Exit code 0 (bs2-07-build.log: "Finished `release` profile [optimized] target(s) in 10m 23s").
- Start time: 2026-11-29T20:59:58Z.
- df before: C: 41696 MB, D: 57976 MB (above the 40960 MB threshold). After: C: 41696 MB, D: 56192 MB.
- Before the suite, HEAD was still 5ce0525a and the porcelain was empty.
- The exe is D:/wt/reload-target/release/spatial-ide-shell.exe, 72792576 bytes, sha256 c7a240df39e1291e6256614fd34e1bfd1e928e6c3a4e9c6f5331b23442f95fc8, modified 2026-11-29 22:10:54 +0100 (21:10:54Z), after the build start.

RECENTRE-CROSSING (bs2-08-recentre.log)
- Command from the README block, with the exe path in place of the placeholder. Exit code 0.
- df before: C: 41696 MB, D: 56192 MB. After: C: 41686 MB, D: 56191 MB.
- Step lines, verbatim, with the profile path masked:
```
--- case 1: z_fit -3.692532927362801, canvas 668x712 (buffer 668x712), L 300, T 131072, d 3749.395, n1 37, 76 drags ---
  origin changes: 2; in leg 1 1, in leg 2 1; at drags 35, 74
PASS case 1 (a): W is continuous across each origin change  ::  2 origin change(s), worst jump 0.00 buffer px (tol 4)
PASS case 1 (b): |W_end - W_start| <= d per axis  ::  |E| (0.000, 0.000) vs d 3749.395
REPORT case 1 (c): the start and end images do not differ  ::  do not differ: N 127606 -> 127606, C shift 0.00 buffer px
PASS case 1 (d): the drawn data's inner edges do not move  ::  do not differ: start box [left 66, right 667, top 0, bottom 357], end box [left 66, right 667, top 0, bottom 357]; K {left, bottom}; moves left 0.00, bottom 0.00 buffer px (tol 4)
--- case 2: z_fit -3.692532927362801, T 131072, double-click shift 300 px, window below T: (0, 1939.342] ---
  target 968.002 below the bound
PASS case 2 (i): no origin change from the double-click to its settle  ::  20 line(s), 0 origin change(s), settled true
PASS case 2 (ii): the zoom after the double-click is the zoom before plus 1  ::  zoom -3.692532927362801 -> -2.692532927362801 (+1)
PASS case 2 (iii): W is continuous across the origin change at the wheel tick  ::  1 origin change(s), worst jump 0.00 buffer px (tol 4)
==== 6/6 PASS ====
```
- The log also holds two image lines (start and end, each 107990 bytes), which have the same sha256: cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519. This agrees with REPORT (c) saying the two images do not differ. It also shows that the start and end views were byte-identical at this run's head, unlike the earlier note in the README.
- Copies: bs2-08-out-case1-start.png, bs2-08-out-case1-end.png and bs2-08-out-tauri.measure.conf.json. The measure conf was written by the build at 22:00, before the suite.
- New session log: session-1795986669.log, 1486 lines, 0 warn or error lines (copy: bs2-08-session-recentre-session-1795986669.log).
- After the run no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223. Nothing was stopped, and I did not wait the 3 minutes for this run.

WHAT WAS STOPPED
- Only spatial-ide-shell.exe, pid 66616, command line `"D:/wt/reload-target\debug\spatial-ide-shell.exe"`, after the table run (log: bs2-05-stop.log).

STEP 8
- The fixtures' sha256 list after the series is identical to the list before (diff empty; bs2-01-fix-before.txt against bs2-09-fix-after.txt).
- HEAD is 5ce0525a and the porcelain is empty.
- df -m: C: 41686 MB, D: 56191 MB.
- No spatial-ide-shell.exe is running.
- Temp folder: the search for folders with a `spatial-` prefix made after my step 1 found only `/tmp/spatial-ide-flush-refused`, 2648 KB. Judging by its name it was not made by these suites. It came from some other process that wrote there during the series. I left it alone. None of the three suites made a `spatial-<suite>-` folder, so I removed nothing.

DEPARTURES AND STOPS
- No stops. I did not see the hold and release lines, because the task output files are off limits to me. The Bash calls all exited 0.
- The warm start's session log went to the real profile log folder, not the scratch LOCALAPPDATA.
- I waited the 3 minutes only after the table run, the only one that left a process. After pan-anchor and recentre-crossing, tasklist and netstat showed nothing left.
- Files are in D:/wt/reload-logs (bs2-01 to bs2-09 and the copies). The post-run listings are bs2-04-post.txt, bs2-06-post.txt and bs2-08-post.txt.
