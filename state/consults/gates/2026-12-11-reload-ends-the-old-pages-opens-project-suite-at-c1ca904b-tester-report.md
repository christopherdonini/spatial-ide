# B (reload-ends-the-old-pages-opens): the project suite once at c1ca904b, as predicted

*Filed by the custodian. The report of the tester (Sonnet), the project suite once at c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8, with no mutation, after a warm-up build (ADV-2026-12-11-24 item 1); by the facts script its first call was at 2026-12-11T14:44:07.800Z and its last at 2026-12-11T15:03:11.056Z, on claude-sonnet-5-5 alone, its calls Bash 40, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 6 commands naming the main checkout listed and hashed the fixtures in place under its target folder, as its brief allows. Received before 2026-12-11T15:04:02Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8326 bytes, sha256 36ab467bc1b9a20d3e7cd3cd6a3679a2dea027025d55bf650fcf5afe779ff1af). Nothing is changed. No gate reads it, and no gate-log row is made: the advisor reads it whole at the merge check (ADV-2026-12-11-24 item 1).*

---

RELOAD PROJECT SUITE AT c1ca904b: as predicted

Model: I observed myself as Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- Interface: the suite's own launcher (npm run e2e:project) was used, with the overlay config unchanged.
- Result claims: each one below points to a file in D:/wt-data/reload-c4p-1211/t.
- Operator-facing lines: the step lines are copied from this run's log at H.
- Assertion: every step reached its PASS line, and E-1 reached both reopens.

WARM-UP
- Command: tauri dev with the overlay and the throw-away store, inside a shared hold. Launch log: t-05-warm.log. Hold log: m-05-hold.txt.
- Start: 2026-12-11T14:55:21Z (warm-answer.txt first line). I noted 14:44:42Z before it.
- Compiled: yes. cargo said Finished dev in 2m 17s. The compile-error count was 0.
- The port 9223 answered 200 at 14:57:48Z.
- Exe before: sha256 f173ddf63f96d44067f596e6aeb027200a8c7a36105549882de5d4110cb8384a, 92041728 bytes, 2026-12-11 13:40:03 +0100.
- Exe after: sha256 29bafddca71459e2c39ef76d4370cd748cd51f5b5c83cc069b13061ecffd8359, 92035072 bytes, 2026-12-11 15:57:33 +0100 (14:57:33Z). It was rebuilt by the warm-up, and its time is after my noted time.
- Overlay sha256, before and after: 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094.
- Pid stopped: node.exe 72808, created 2026-12-11T14:55:16.5149820Z, command line `npx-cli.js tauri dev --config e2e/out/tauri.e2e.conf.json`. Its parent was a bash.exe. I used taskkill /T /F, which also ended its child tree (17 processes in all, including the shell exe). Log: t-06-stopped.txt.
- The warm launch's own exit code was 1, from the kill.
- The warm log is 1735 bytes and 19 lines. Its last 20 lines (paraphrase of the vite and cargo lines; the build output is trimmed to the log's tail) are the full log:
  - `Running BeforeDevCommand (npm run dev)`, then vite v6.4.3 ready in 700 ms at http://localhost:5180/.
  - `Running DevCommand (cargo run --no-default-features --color always --)`, then `Info Watching D:\wt\reload\frontends\shell\src-tauri for changes...`.
  - `Compiling spatial-ide-shell`, `spatial-engine` and `spatial-kernel`, then `Finished dev profile ... in 2m 17s`.
  - `Running D:/wt/reload-target\debug\spatial-ide-shell.exe`.
  - `[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797001061.log`
  - `[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180`
- After the warm-up (left-05.txt): no spatial-ide-shell.exe and nothing on 5180 or 9223. The app wrote its session log to the real %LOCALAPPDATA%\dev.spatialide.shell path, not to the warm-store. I did not open that log.

SUITE
- Command: `CARGO_TARGET_DIR=D:/wt/reload-target TMP=D:/wt-data/reload-c4p-1211/tmp TEMP=D:/wt-data/reload-c4p-1211/tmp timeout 2400 npm run e2e:project`, run in a shared hold (m-09-hold.txt). Log: t-09-project.log (4466 bytes).
- Exit code: 0 (rc-09.txt).
- Times: I noted 2026-12-11T15:01:34Z before the hold line. The suite ended at 2026-12-11T15:02:17Z (suite-end.txt). The hold was granted at once.
- The exe was reused. It was the same file as after the warm-up (same sha256, same 15:57:33 +0100 time). The suite did not build.
- The suite's own fixture sha256 was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 before and after (unchanged).
- Step lines, verbatim (masked):
  - `[OPEN] PASS (5174ms): admitted; the Save control and the first pixels are there`
  - `[CLAUSES] PASS (6606ms): three clauses, the second off; the Filter section reads Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL); their 4 record_step rows reached ok`
  - `[STYLE] PASS (3485ms): opacity 0.37 and colour #112233 committed; their record_step rows reached ok`
  - `[POSE] PASS (3282ms): camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572`
  - `[SAVE] PASS (68ms): answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/040a2a5e09072ddfa2765121185b952a`
  - `[READBACK-FILTER] PASS (0ms): the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)`
  - `[READBACK-STYLE] PASS (0ms): the file's style holds the fill colour #112233 and the applied opacity 0.37`
  - `[READBACK-VIEW] PASS (0ms): the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc`
  - `[SECOND-SAVE] PASS (43ms): answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back`
  - `[INSIDE-OPEN] PASS (5207ms): the copy under "parcels.parquet" in the third folder was admitted`
  - `[INSIDE-SAVE] PASS (39ms): answered "asked"; the third folder holds project.spatial and the copy; spatial://project/861ffb98ce1b5a73a65201e083340bb8`
  - `[NOTICE-S18] PASS (7ms): the save notices hold S18's text once; the dataset entry's locators read machine-recorded`
  - `[E-1] PASS (6434ms): the fixture was opened and saved into the fourth folder; after a reload the reopen of that folder answered "admitted", and after a second reload it did so again`
- E-1 whole: the line above. Both reopens answered "admitted": the one after the first reload, and the one after the second.
- The log has no line saying the app was left running. The leftover check found none. After the suite there was no spatial-ide-shell.exe, nothing on 5180 or 9223, and no node, cmd, cargo or rustc process of mine.
- Files the suite wrote or changed in e2e/out, copied:
  - project-console-ledger-1797001337134.json, as t-10-out-project-console-ledger-1797001337134.json.
  - tauri.e2e.conf.json, as t-10-out-tauri.e2e.conf.json. The suite rewrote it (new mtime), but its sha256 is unchanged.
  - Directory listings: t-08-out-pre.txt and t-10-out-post.txt.

SESSION LOGS
- The suite wrote one new log, session-1797001304.log (604 lines, copy t-12-session-session-1797001304.log). It has no line with ` warn ` or ` error `.
- The warm-up's session-1797001061.log existed before the suite, so it is not in the new-log diff. I did not read it.

STEPS 1 AND 6
- HEAD is c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8 before and after. The porcelain was empty at every boundary. node_modules exists in frontends/shell and in renderer/bundle-viewer.
- Fixtures: 100 files before and after, and the diff of the sorted sha256 lists is empty. The 28 top-level lines match fixtures-first-part.txt exactly. Lists: t-02-fix-before.txt and t-13-fix-after.txt.
- df -m free space, in MB:

| Boundary | C: | D: |
|---|---|---|
| Before | 46116 | 161402 |
| After warm-up | 46104 | 163247 |
| After suite and at the end | 46096 | 163244 |

  All of these are above the floors (40960 and 30720).
- Exe now in the target: sha256 29bafddca71459e2c39ef76d4370cd748cd51f5b5c83cc069b13061ecffd8359, time 15:57:33 +0100.
- warm-store: removed with `rm -rf D:/wt-data/reload-c4p-1211/warm-store`, and it is gone. PAUSE never existed.
- The only process I stopped is node.exe 72808 with its tree, as above. No test binary from another worktree's build folder was seen.

FILES READ
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt.
- The fixtures folder (listed and hashed).
- My own folder.
- The names in the real logs folder (listed only).
- tauri.e2e.conf.json in the worktree (hashed).
- The suite's new session log (grep for warn and error only).

DEPARTURES
- suite-start.txt was written before the hold line, so 15:01:34Z is the time I noted before launching, not the moment the suite began. The hold was granted at once.
- The warm-up wrote its session log to the real %LOCALAPPDATA%, not to the warm-store.
- The leftover loop was run only for the warm-up (left-05.txt). After the suite I checked by tasklist, netstat and a process query instead, because the log said nothing was left running.
- The first hash pass wrote one file of 2154 lines, which was too long to print; I compared the fixtures from the extracted copies instead.
- I made no git write. The only files changed are in my own folder (t, tmp, warm-store) and the suite's own e2e/out outputs.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-project-suite-at-c1ca904b-tester-report.md

No call was refused.
