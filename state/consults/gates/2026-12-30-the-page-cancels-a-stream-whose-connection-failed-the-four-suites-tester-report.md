A FAILED CONNECTION, THE FOUR SUITES at 63967e76f: table PASS 4/4, failed-first-look PASS 8/8, unplaced-rows PASS 5/5, console PASS 12/13 (1 skipped by design); a cancel or a close line where no connection failed not told; app output not captured; windows lost none; floors held yes

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-the-four-suites-tester-report.md

Model observed: Sonnet 5.6 (claude-sonnet-5-6). No override, no context handoff. 2026-12-30, times UTC. Logs are under D:/wt-data/cp-build-1230/t-suites/logs.

HEAD AND BUILD
- At start, `git rev-parse HEAD` gave 63967e76ff4e660402d59c1b3f5f244fb45123b2 and the status was empty. Both were the same at the end.
- `npm run build`, 17:15:26 to 17:16:06, exit 0 (web-build.log; it warns about chunk size).
- The cargo build as briefed, 17:16:06 to 17:17:58, exit 0 (cargo-build.log). It compiled spatial-ide-shell only, not DuckDB.

RUNS, from D:/wt/pa-build-1222/frontends/shell, each once
1. `npm run e2e:table`, zone counts [402, 392, 389, 421]. 17:17:58 to 17:22:09, exit 0. PC-E1 to PC-E4 passed; the three fixtures hash the same before and after. Log: table/suite.log.
2. `npm run e2e:failed-first-look -- --at head --strip shown --fixture D:/wt/firstlook-b-1224/target/fixtures/manual-walkthrough/broken-first-row.parquet`. 17:22:20 to 17:23:23, exit 0. E1, E-B1, E2, E-B2, E3, E-B3, E4 and E5 passed. The fixture's sha256 was 66859eff...896e, as named, before and after. Log: failed-first-look/suite.log.
3. `npm run e2e:unplaced-rows`. 17:23:32 to 17:25:19, exit 0. E1 to E5 passed; both files' sha256 unchanged. Log: unplaced-rows/suite.log.
4. `npm run e2e:console`. 17:25:42 to 17:33:43, exit 0. HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS', LABEL' and REGRESS' passed. MEASURE' was skipped because CONSOLE_MEASURE was unset. COPYTRUNC' passes with its own note NOT-REACHABLE. REGRESS' ran e2e:regression and e2e:admission, both exit 0; their steps are not printed in this log. Log: console/suite.log, with three render-trace ledgers beside it.

THE CANCEL AND THE CLOSE LINE: not told
- table: the one cancel row it reports is PC-E4's, from the suite's own click on Cancel. The step counts one new cancel row for that handle, outcome ok. It does not report cancel rows for other handles or any session-log line.
- failed-first-look: it reads Console rows for its own waits and prints none of them. It does not tell. This suite does make loads fail, by a broken row over a working connection.
- unplaced-rows: it prints the Console's label only, which counts dropped "data requests, cancels and log lines" together. It does not tell.
- console: GROUP' prints class-B rows that read "writes one diagnostic log line to a ho..." after style edits. The level and message are not shown, so whether any is a close line cannot be told. LABEL' prints counts only.
- A search of the four suite logs and the three ledgers found no "stream-connection" and no "websocket". The ledgers hold page console messages, not Console panel rows, and none has "cancel". The close line goes to the session log through the shell, so this absence does not show that none was written.

APP, WINDOWS, PROCESSES
- e2e/out/app.log was 0 bytes before and after each of the four launches. The app's output was not captured, so I say nothing on panics or interrupt lines.
- No call reported a closed page or browser.
- table and console left their app open, as designed. After each, one spatial-ide-shell process ran and the debugging port answered 200. After failed-first-look and unplaced-rows, no app ran and the port did not answer.
- After table and after console I ended seven processes each by id: the app (61328, then 49424) and the six cmd, node and esbuild processes of its dev server. I matched them by a creation time after the hold began and a path or command line under this worktree or build folder. appfree then exited 0.
- No app log folder was opened by hand. The regression script has a step that reads its own app's session log.
- I did not set USERNAME or SPATIAL_E2E_DEADLINE_MS.
- The audit folder stayed empty: no suite wrote a file at the SPATIAL_IDE_AUDIT_LOG path set for it.

HOLDS
- Hold 1 (suites 1 to 3): 17:15:25 to 17:25:31. Hold 2 (console): 17:25:41 to 17:33:52. Both released.
- machinehash, floor at start and end, and appfree at start all exited 0 for each. Neither hold had to wait.

FOUR FAILURE CLASSES, for these runs
- Interface: the real app window on WebView2. Some steps drive it through the dev-only e2e hooks (openPath and the publish test seam), not the on-screen controls.
- Result claims: each points to a log named above. No results table was written.
- Operator-facing lines: I wrote no results file.
- Assertions reached: every step above printed its own PASS or SKIP. The sub-suites inside REGRESS' rest on their exit codes.

DEPARTURES
- I made one empty `echo` call while the first hold ran, against the one way to wait.
- Of unplaced-rows.mjs I read its README entry and main part before the run, not its head comment.
- My hold and process scripts are in D:/wt-data/cp-build-1230/t-suites/scripts, a folder I added.
- Each suite's new top-level files in e2e/out were copied into logs/<suite>/ before the next began. app.log did not change and was not copied.

Nothing of mine runs and no hold of mine stands.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
