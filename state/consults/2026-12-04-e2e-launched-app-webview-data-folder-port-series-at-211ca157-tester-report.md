# e2e-launched-app-webview-data-folder: the runs at the port at 211ca157, the tester (VOID at debug-session)

*The tester's report on the node's runs at the port (the form's Amendment 2 item 5; ADV-2026-12-04-06 item 5; `governance/forms/frontends/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION.md`; `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-06-the-webview-readme-sentence-lands-n1-and-n2-both-one-branch-commit-and-a-narrow-read-the-port-runs-go-with-their-bounds.md`), the standard tester on claude-sonnet-5-5 by the facts script, filed by the custodian from its hand-back message: the custodian's copy, saved by Write from the message with the harness's two-space indent removed (11704 bytes, sha256 cdace13829c47e370413f97ba1d063dd1beee94cad476c1f7dc690cf06860791); the tester wrote no record. It was dispatched as logged at 2026-12-04T02:54:52Z, and its message was received before 2026-12-04T03:29:19Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:54:39.705Z to 2026-12-04T03:27:41.699Z, 47 on claude-sonnet-5-5; its calls: Bash 48, SubagentHandback 1; 24 Bash calls had the main checkout as their working folder, the harness's default for an agent, and 4 named it in their input, each the shared fixtures folder that its brief allows it to list and hash. The VOID went to the advisor before any second start, by the custodian's message logged at 2026-12-04T03:30:13Z. Facts only; nothing in it is a ruling.*

---

SERIES: VOID at 211ca157: debug-session: no step line. The run exited 1 at 03:26:37Z. The page never attached: "debug-session: could not attach to or launch the app: findAppPage: no page with URL starting with "http://localhost:5180" appeared within 60s. Pages seen: (none)". It is the "attach wait" kind of VOID, and the suite's own message calls it "could not attach to or launch the app".
STOP: step 4 suite 2 (debug-session) ended VOID. I started nothing further: publish, second-open and console did not run, and nothing was re-run. Steps 5 and 7 were done.
WEBVIEW: open-fills-fit-view: folder line yes (fresh store, webview folder `D:\wt\webview\frontends\shell\e2e\out\webview`), e2e/out/webview 169 files / 10,368,327 bytes after it, shared folder times did not move. debug-session: folder line yes, e2e/out/webview 191 files / 11,749,119 bytes, shared folder times did not move. publish, second-open, console: not run.

Model: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives; no override and no context handoff. Usage figures: none at hand.

The four failure classes, as they apply to this harness. The harness is the suites' own npm commands, i.e. the product's real launch path, so it uses the interface the product exposes. Every result claim below points to a file in D:/wt-data/webview/port/. The p-NN-after-*.txt files describe this commit only. Suite 1's measurement reaches its assertions: its four PASS lines are assertions. Suite 2 did not reach its steps, and I claim no measurement from it.

REPORT PATH: state/consults/2026-12-04-e2e-launched-app-webview-data-folder-port-series-at-211ca157-tester-report.md (not written, as instructed)

## Before state (p-01-before.txt)
- HEAD 211ca1576c2dfc4733a8f65294b0beea34f07c82. The porcelain was empty. df: C: 47490 MB free, D: 61192 MB free.
- No spatial-ide-shell.exe ran. 13 msedgewebview2.exe processes were listed (pids 32672, 40088, 12528, 19340, 47972, 32800, 19176, 78192, 54796, 37216, 30404, 65336, 20996). I took them as other programs' and did not touch them. LISTENING rows: 5180 = 0, 9223 = 0.
- Fixtures: 28 files. 100k-happy-path.parquet (sha256 fd0c74ab…ddfb49, 29,933,646 bytes) and filter-zoned.parquet (92ed800c…, 409,872 bytes) were present. The full list with hashes is in p-01-before.txt.
- Newest three session logs: session-1796339011.log, session-1796141178.log, session-1796141081.log. There were 1942 session logs in all (p-01-sessions-all.txt).
- The shared EBWebView folder was last written 2026-12-04 00:08:15 +0100. The subfolders with recent times were BrowserMetrics (00:03:39), Default (00:04:10) and GrShaderCache (2026-11-30). The full list is in p-01-before.txt.
- frontends/shell/e2e/out did not exist, so it held no `webview`.
- 87 `spatial-` temp folders existed. The newest was spatial-ide-flush-refused (2026-12-04 03:05).
- PAUSE: D:/wt-data/port-1130/PAUSE did not exist at any check (before each build and before each suite). There were no pauses, and I wrote no ACK.

## Builds
Hold and release lines: the Bash notices carried no output, and I did not read the task output files. I have no hold or release lines to quote. Both holds were acquired and released (exit 0). Neither build waited long enough to trip -MaxWaitMinutes.

| Build | Exit | Start (UTC) | End (UTC) | Elapsed | Exe after |
|---|---|---|---|---|---|
| Debug (`cargo build`), p-02-debugbuild.log | 0 | 2026-12-04T02:55:15Z | 03:07:43Z | 748 s (cargo reports 12m 22s) | debug/spatial-ide-shell.exe, 91,869,184 bytes, 2026-12-04 04:07:35 +0100 |
| Measure (`npm run build:measure`), p-03-measurebuild.log | 0 | 03:07:54Z | 03:22:52Z | 898 s (cargo reports 14m 33s) | release/spatial-ide-shell.exe, 72,721,920 bytes, 2026-12-04 04:22:49 +0100 |

Last lines of the debug build (verbatim):
```
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\webview\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\webview\kernel)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 12m 22s
```
Last lines of the measure build (verbatim):
```
    Finished `release` profile [optimized] target(s) in 14m 33s
       Built application at: D:\wt-targets\webview-target\release\spatial-ide-shell.exe
npm notice New major version of npm available! 11.16.0 -> 12.2.3
```
The files hold more lines than this. After the measure build, HEAD was unchanged and the porcelain was empty.

## df -m (free MB)
| Point | C: | D: |
|---|---|---|
| Start | 47490 | 61192 |
| After debug build | 47506 | 54081 |
| After measure build | 47502 | 51106 |
| After open-fills-fit-view | 47501 | 51095 |
| After debug-session | 47499 | 51008 |
| End | 47499 | 51008 |

Both floors held at every boundary (C: at least 40960, D: at least 30720).

## Suites
**1. open-fills-fit-view** (p-04-*; start 03:23:09Z, end 03:23:32Z, exit 0, 23 s). The hold lines are not available, as above. Step lines, verbatim and cut where long:
- `e2e: the launched app's store is <profile>\AppData\Local\Temp\spatial-store-UWhCG8 (fresh), its webview folder is D:\wt\webview\frontends\shell\e2e\out\webview`
- `precondition: first stream-issued sh_811efcc662ca31d85e64a1109131081f, its batch rows 10000 (need 10000), fit view-state seen, describe.extent basis not-established-at-open, value null`
- `PASS  (b) settle: no viewport_query, stream-issued or batch line for 3 s within 180 s  ::  quiet after 4641 ms of waiting; 150 wire lines in all`
- `PASS  (a) a further stream-issued line arrives after the first look's last batch, with no input  ::  first look sh_811efcc6…, last batch at line 27; 42 further stream-issued line(s), 42 viewport_query line(s) after it`
- `PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all 30443 features in view"; pattern /^Showing all \d+ features in view$/`
- `PASS  (d) every qualifying cell of the 8x8 grid holds a pixel unlike the ring background (tolerance 8)  ::  28 qualifying cell(s) of 64; 0 blank: none; screenshot has a pixel below alpha 255: false`
- Report lines: (e) 0 blank qualifying cells lie wholly above the first look's rows. The alpha reading (REPORT) found no qualifying cell without a pixel above alpha 0.
- `==== 4/4 PASS ====`
- Form facts (p-04-after-open-fills-fit-view.txt). The store line was printed once, with the webview folder at e2e/out/webview, so the folder line is seen: yes. e2e/out/webview held 169 files, 10,368,327 bytes. The shared folder's last-write times (the folder and every direct subfolder) were identical to step 1. F10: none. The suite left no spatial-ide-shell.exe, so I stopped no process. No LISTENING row was on 5180 or 9223 afterward.
- Copies: p-04-out.txt, p-04-open-fills-fit-view-efl-1796354603889.png, p-04-measure-app.log, p-04-tauri.measure.conf.json and p-04-app.log (0 bytes).
- New session log: session-1796354604.log, copied as p-04-session-session-1796354604.log. It is a 0-line file, so it has no warn or error lines.

**2. debug-session** (p-05-*; start 03:23:45Z, end 03:26:37Z, exit 1, VOID). `npm run e2e:debug` was launched with CARGO_TARGET_DIR set. The hold lines are not available. The full log is 8 lines. Its only lines of substance, verbatim:
- `e2e: the launched app's store is <profile>\AppData\Local\Temp\spatial-store-T4jKRU (fresh), its webview folder is D:\wt\webview\frontends\shell\e2e\out\webview`
- `(node:60484) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.`
- `debug-session: could not attach to or launch the app: findAppPage: no page with URL starting with "http://localhost:5180" appeared within 60s. Pages seen: (none)`
- There is no step line and no PASS/FAIL table.
- It is not F10. No earlier app held the webview folder: the step 5 check after suite 1 showed no spatial-ide-shell.exe and no LISTENING on 5180 or 9223, and the same check after this run showed none either. The launch failed on its own: the page did not appear within 60 s. I did not diagnose the cause, and I changed and re-ran nothing.
- The compile listing was taken 120 s after the start of this run (p-05-cargo-at-launch.txt, stamped 03:25:53Z). It found no cargo.exe or rustc.exe process with `webview` in its command line. The debug build had already finished, so no compile was running. The attach failure is therefore not a compile wait. The listing started before I could confirm the app had launched, so it shows only "no compile running at 120 s".
- Form facts (p-05-after-debug-session.txt): the store line was printed once, webview folder e2e/out/webview, so the folder line is seen: yes. e2e/out/webview held 191 files, 11,749,119 bytes. The shared folder's times did not move (compared in step 7). F10: none.
- app.log is 0 bytes (p-05-app.log). No app.err.log exists in e2e/out (p-05-out.txt lists only app.log, measure-app.log, the open-fills-fit-view png, tauri.e2e.conf.json and tauri.measure.conf.json). The e2e.conf.json carries `--remote-debugging-port=9223` in additionalBrowserArgs.
- New session log: session-1796354737.log, 0 lines, so no warn or error lines.

**3. publish, 4. second-open, 5. console:** not run (stop). I made no per-suite hold for them.

## Processes and pauses
- No process was stopped, after either suite. p-00-stop.ps1 found no matching spatial-ide-shell.exe, msedgewebview2.exe, cmd.exe, node.exe, cargo.exe or rustc.exe.
- The 13 msedgewebview2.exe from step 1 are not from my commands and were not touched.
- No pauses.

## Step 7 (p-07-*)
- Fixtures: the before and after sorted lists (28 entries each) are identical (diff empty; FIXTURES-SAME).
- HEAD is 211ca1576c2dfc4733a8f65294b0beea34f07c82 and the porcelain is empty.
- Shared EBWebView folder: its last-write time (2026-12-04 00:08:15.710512 +0100) and the times of all direct subfolders are identical to step 1 (SHARED-SAME).
- Temp `spatial-` folders: the after-list adds two folders to step 1's list: `/tmp/spatial-store-UWhCG8` and `/tmp/spatial-store-T4jKRU`. My diff also showed one line, "spatial-", missing from the after-list. That is an artefact of my parsing step 1's listing (a header word), not a removed folder.
- Removal: none, because the series stopped (ADV-2026-11-29-23 item 7). The two new `spatial-store-*` folders, e2e/out/webview, both builds and D:/wt-targets are still in place.

## Departures
- The brief's hold lines could not be quoted, because I did not read background task output files. I read each run's own logs and rc and end-time files instead.
- The per-suite after-script, p-00-after.sh, had a faulty sed masking expression on its first run. It ran after suite 1, printed one error line, and still printed the store lines. I fixed it before suite 2. I masked the profile path in this report by hand.
- The copy loop in p-00-after.sh also copies every file in e2e/out not already copied. Suite 2's copies (p-05-open-fills-fit-view-efl-…png, p-05-measure-app.log, p-05-tauri.measure.conf.json) therefore duplicate files from suite 1's run, not files suite 2 wrote. Only p-05-tauri.e2e.conf.json is new, and p-05-app.log is the 0-byte app.log, rewritten at 04:23:55 +0100 by suite 2's start.
- The after-script's printout hid old-dated subfolders from the display (my grep -v, only in my terminal view). The files hold the full lists, and the comparison was done separately by diff.
- Nothing else departs from the brief.

Files: all in D:/wt-data/webview/port/ (p-01-before.txt, p-02-debugbuild.log, p-03-measurebuild.log, p-04-open-fills-fit-view.log, p-05-debug-session.log, p-04-after-open-fills-fit-view.txt, p-05-after-debug-session.txt, p-07-*, and the helper scripts p-00-after.sh and p-00-stop.ps1).
