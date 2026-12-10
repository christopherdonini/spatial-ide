Read: the detached checkout D:/wt/m5a-base at 6bc401267d2ea4532215397b79264869b4c83570, with its target D:/wt/m5a-base-target and its logs in D:/wt-data/m5a-base/bt-1130, read only. This is the custodian's filing note, 2026-11-30: milestone 5 PR A's base series at port 5180, part two, the suite `table` with its oracle (ADV-2026-11-30-14 item 2; `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-14-pr-as-series-colour-refill-not-one-of-them-table-at-base-and-head-with-its-oracle-pr-365-takes-the-port.md`). Part one is `state/consults/gates/2026-11-30-shell-migration-milestone-5-pr-a-base-series-at-6bc40126-tester-report.md`, filed at 8d7e3768d66b716079d177d657076fc8cc851441. It takes no gate-log row. The run is from the facts script only (ADV-2026-11-26-02).

- **Part two,** dispatched at 2026-11-30T07:30:06Z and received at 2026-11-30T07:42:23Z: 2026-11-30T07:30:00.409Z to 2026-11-30T07:35:32.568Z, on claude-sonnet-5-5 only; the completion notice counts 15 tool uses. Main-checkout calls: 15 with the shell's starting folder, and 6 naming the fixtures folder or a fixture in it, which the brief allows.
- **With part one,** the base series is the 26 of ADV-2026-11-30-14 item 1: 24 suites with a verdict, all green, and the two instruments, each run with exit 0 and no verdict line.

---

TABLE AT BASE: green

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff.

Four failure classes for this harness:
- The harness uses the interface the product exposes: the suite's own `npm run e2e:table` launch, on real WebView2.
- Every result claim points to a file: the log and copies are in D:/wt-data/m5a-base/bt-1130 (bt-01-before.txt, bt-01-fx-before.sha, bt-02-table.log, bt-03-after.txt, bt-04-out-tauri.e2e.conf.json, bt-05-session-session-1796023832.log, bt-06-*).
- Operator-facing lines describe what was measured at 6bc40126.
- The assertions were reached: all four PC steps printed PASS lines. Nothing was timed, and the suite makes no performance claim.

ORACLE
Lines 44 and 45 of the filed report, read with `git show origin/main:...`, verbatim:
- `  \`wrote C:\dev\wt\console67\kernel\../target/fixtures/manual-walkthrough\filter-zoned.parquet (2000 features, 24014 vertices, zone_counts=[402, 392, 389, 421], zone_nulls=396)\``
- `- (c) sha256 of my copy and of the shared copy are both \`92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46\`. They are identical, so run 12 was made.`

The shared copy's sha256 before the run was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46, which matches.

BEFORE STATE (bt-01-before.txt)
- HEAD was 6bc401267d2ea4532215397b79264869b4c83570 and the porcelain was empty.
- df -m: C: 42673 MB available, D: 46897 MB available. Both are above the floors.
- No spatial-ide-shell.exe was running, and nothing listened on 5180 or 9223.
- The newest three session logs were session-1796023223.log, session-1796023138.log and session-1796022890.log.
- e2e/out held the earlier suites' files (listing in bt-01-before.txt).
- Temp `spatial-*` folders: 80 before, all listed in bt-01-before.txt.
- The fixtures' names, sizes and sha256 are in bt-01-before.txt and bt-01-fx-before.sha.

THE RUN
- No PAUSE file existed, so step 2 did not wait. There was no pause.
- No warm-up came. One run, `bt-02-table.log`, started 08:30. It exited 0, and the Bash call printed `table-rc=0`.
- I did not read the background task's output file, so I have no hold or release lines to quote.
- The command was the brief's, with no difference. The e2e README's "table" entry gives no fixture argument or set-up step beyond the oracle env var.
- Step lines of the log, verbatim:
  - `[PC-E1] PASS (11090ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])`
  - `[hover-barrier] PC-E2 (notch 0): standing before {"state":"clear","text":null,"id":null,"marker":null}; found clear already; no id, last state {"state":"refusal","text":"Features here are below pick resolution — zoom in to inspect them.","id":null,"marker":null}`
  - `[hover-barrier] PC-E2 (notch 1): standing before {"state":"clear","text":null,"id":null,"marker":null}; found clear already; confirmed id 288`
  - `[hover-barrier] PC-E2 (notch 1): standing before {"state":"confirmed","text":"id 288 @ (2600754.839, 1200260.000)","id":"288","marker":null}; saw the change to clear; confirmed id 382`
  - `[hover-barrier] PC-E2 (notch 1): standing before {"state":"confirmed","text":"id 382 @ (2600910.583, 1200340.000)","id":"382","marker":null}; saw the change to clear; confirmed id 423`
  - `[PC-E2] PASS (22278ms): 3 selected (288, 382, 423); under id <> 423 the second scope lists 288, 382 ("[P6 placeholder] Showing 2 of 3 selected features that pass the filter; 1 could not be checked against it.") and the third still lists 3`
  - `[PC-E3] PASS (4758ms): the first scope reached the limit: "[P6 placeholder] Showing the first 1000 features returned, in no declared order; the file may hold more."; 1000 rows`
  - `[PC-E4] PASS (18166ms): the liveness line and Cancel showed; the table's stream sh_7e4116a8ae359c5ae9b8b33eb5b9a9ab was cancelled through the client (class-A cancel row ok); the table issued no other query in 3000ms. The engine releasing the stream is not shown by any operator surface`
  - `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`
- The fixture sha256 line the log prints, verbatim: `[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc, 100k-happy-path.parquet fd0c74ab2d5d, slow-filter-scan.parquet 3fd819cb35aa`
- The log also carries a DEP0190 Node deprecation warning, which is not a step.
- Nothing failed, so there is no app.err.log or app.log tail. e2e/out's app.log is 0 bytes and was last written at 04:01, before this run.

AFTER THE RUN
- The suite leaves the app running, as its README says. At 08:31:49 I found:
  - spatial-ide-shell.exe, pid 33980, command line `"D:/wt/m5a-base-target\debug\spatial-ide-shell.exe"`.
  - node.exe, pid 51468 (vite), command line `"node" "D:\wt\m5a-base\frontends\shell\node_modules\.bin\\..\vite\bin\vite.js"`.
  - A listener on 5180 (the node pid above) and one on 9223 (a webview2 pid).
- At 08:34:42, 3 minutes after the suite exited, both were still there. I stopped exactly those two with Stop-Process, pids 33980 and 51468, without /T.
- After that, no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223.
- About 13 msedgewebview2.exe processes remain. None had `wt/m5a-base` in its command line, so I left them alone. Their ownership is unknown, and I did not check whether any are this launch's leftovers.
- e2e/out: the run wrote or changed only `tauri.e2e.conf.json` (305 bytes, 08:30:23), copied to bt-04-out-tauri.e2e.conf.json. It is gitignored, and the porcelain is clean. The suite wrote no evidence JSON.
- New session log: session-1796023832.log, 719 lines at the copy (60012 bytes at 08:34), copied to bt-05-session-session-1796023832.log. It has no lines with ` warn ` or ` error `. Nothing in the app's log folder was moved or deleted.
- df -m after: C: 42668 MB available (before 42673), D: 46897 MB available (unchanged).

STEP 6
- The fixtures' sha256 lists before and after were diffed over every file in the folder (bt-01-fx-before.sha against bt-06-fx-after-all.sha). The diff is empty.
- HEAD is still 6bc401267d2ea4532215397b79264869b4c83570 and the porcelain is empty.
- The temp `spatial-` folders are the same before and after (names and times diffed). I removed none.

DEPARTURES
- Two harmless things in the checks. The fixtures' sha256 had two "Is a directory" errors for subfolders. My e2e/out "newer than 08:00" find shows only the one file.
- I stopped nothing outside the two pids named above.
- No stops, no refusals, no git write.
