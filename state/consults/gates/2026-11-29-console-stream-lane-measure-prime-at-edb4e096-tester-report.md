Read: the branch cut/console-stream-lane at edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a, in C:/dev/wt/console67, with its target D:/wt-targets/console67-target and its logs in D:/wt-data/console67/ms3-1129, and the form and the rulings at main 9973f0196fff455c41c1d449ee964941f648c80e in the read checkout D:/wt/read-1129k, read only. This is the custodian's filing note, 2026-11-29: MEASURE' whole at port 5180 with `SPATIAL_E2E_DEADLINE_MS=5400000` (the console form's Amendment 14; ADV-2026-11-29-17 items 1 and 5); dispatched at 2026-11-29T20:18:33Z and received at 2026-11-29T20:42:21Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T20:18:24Z to 2026-11-29T20:42:19Z, 61 records on claude-sonnet-5-5; Bash 70, SubagentHandback 2; main-checkout calls: 35 as the shell's starting folder, 4 naming the fixtures folder, which the brief allows. The suite's numbers are its own; the reviewer recomputes the JSON (§9.2). It takes no gate-log row.

**The first dispatch, not run** (ADV-2026-11-29-22 item 1). Its tester, received at 2026-11-29T20:16:41Z, stopped at its step 2: the command `npm --prefix frontends/shell run build`, from C:/dev/wt/console67, ended with exit code 2, and the suite never started. The last line of its log, `D:/wt-data/console67/ms2-1129/ms-04-build-shell.log` (28 non-empty lines), verbatim: `src/streaming/wire.property.test.ts(57,13): error TS7006: Parameter 'cuts' implicitly has an 'any' type.`. The cause: `fast-check`, which the branch's `package.json` pins, was not installed in the worktree (`error TS2307: Cannot find module 'fast-check'` in the same log). The custodian then ran `npm ci` in frontends/shell, in a shared hold, with exit code 0. No step ran, so this was no start of MEASURE' and is no finding.

Below the rule, the tester's report as handed back (saved by Write with the harness's indent removed; 6009 bytes, sha256 96fb227e107893acd0b3b5e2ca3958d23c1d0cf17a98024853e430418c250f03), byte for byte.

---

MEASURE' DONE: 24 runs settled, suite exit code 0 (the hold's exit code, and REGRESS' reports its own two sub-runs at 0)

Model: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No override and no context handoff. No numbers of mine below: every figure is what the suite printed or what a command output. Nothing is a performance result; the reviewer recomputes the JSON (§9.2).

Failure classes for this harness:
- Interface: the suite's own launch of the real app, driven through the console DOM.
- Result claims: each points to a file in ms3-1129 listed below.
- Operator lines: the suite's lines are quoted verbatim.
- Assertions: every step reached its assertion and printed PASS.

Folder: D:/wt-data/console67/ms3-1129

BEFORE (ms-01-before.txt)
- HEAD edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a. origin/cut/console-stream-lane after fetch is the same. Porcelain empty.
- df -m: C: 41441 MB free, D: 58439 MB free. Both are above the floors; C: is tight.
- No spatial-ide-shell.exe running. No listener on 5180 or 9223.
- Fixtures: 29 files plus two subfolders, 100k-happy-path and filter-zoned. Names, sizes and sha256 are in ms-01-before.txt.
- e2e/out held 37 entries.
- Newest three session logs before the run: session-1795981581.log, session-1795980909.log, session-1795980271.log.

BUILDS (each in its own hold)
- renderer/bundle-viewer build: exit 0, log ms-02-build-viewer.log.
- frontends/shell build: exit 0, log ms-03-build-shell.log.
- Porcelain empty after the builds.

SUITE
- README line it came from: `npm run e2e:console`, at frontends/shell/e2e/README.md line 242, under "Action console spec". The package script is `node e2e/console.mjs`.
- Run from C:/dev/wt/console67/frontends/shell, with CARGO_TARGET_DIR=D:/wt-targets/console67-target, CONSOLE_MEASURE=1 and SPATIAL_E2E_DEADLINE_MS=5400000.
- No warm-up came first and no warm start was needed. The app was up and mounted at the first attempt. df before the run: C: 41439, D: 58439.
- Hold and release lines: I did not capture them. The Bash tool wrote them to its background task output file, which I may not read. The release ran and the shell exit code was 0.
- Log: ms-04-suite.log. Step lines, verbatim, masked; long ones are cut at the suite's own "..." or at my 300-character view:
  - console: mount-readiness gate PASSED after 3117ms
  - [HEADER'] PASS (19ms)
  - [ECHO'] PASS (217ms)
  - [TWOCMD'] PASS (200ms)
  - [HEXLIM'] PASS (4371ms)
  - [REFUSAL'] PASS (99ms)
  - [CLASSB'] PASS (348ms)
  - [CLASSC'] PASS (553ms)
  - [GROUP'] PASS (7105ms)
  - [COPYTRUNC'] PASS (145ms)
  - [UNCLASS'] PASS (36ms)
  - [LABEL'] PASS (5538ms): the label parses with D = S + O and S > 0: "▾ Console — 162 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
  - [MEASURE'] PASS (225340ms): 24 runs, 24 settled; largest stream-added 264; per-run figures and labels in out/console-measure-<ms>.json (rule W is applied by the custodian's script, not here)
  - [REGRESS'] PASS (347154ms): npm run e2e:regression exited 0 (304970ms); npm run e2e:admission exited 0 (42183ms); both attached to THIS run's own already-launched app (same fresh session)
- Full text of every step, including the summary table, is in ms-04-suite.log.
- Ledger line: "Full render-trace ledger: C:\dev\wt\console67\frontends\shell\e2e\out\console-render-trace-1795984605805.json". The suite then printed "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."

FILES COPIED from e2e/out (the run wrote or changed these; each copy is ms-05-out-<name>)
| File | Bytes | sha256 |
|---|---|---|
| console-measure-1795984258648.json | 21325 | 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6 |
| console-render-trace-1795984605805.json | 4402091 | 63a7f3d9ef2f9a90a9e68a46668653973f1f542604f6e37764b1866d96a99d19 |
| regression-render-trace-1795984562551.json | 9296322 | 93782d296325cb1823d80533e34db9820dfa198de8e2a0f980077adb087c39d9 |
| admission-remediation-render-trace-1795984605639.json | 1362198 | 6ece8bf7e25128a10922966cd17f6aae1cee803ceb762a77d313df11a4f07546 |
| tauri.e2e.conf.json (rewritten, same 305 bytes) | 305 | 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 |

- The earlier 14:45 and 14:52 files in e2e/out are from the earlier run and were not copied.
- e2e/out is untracked or ignored: porcelain stayed empty.

SESSION LOG
- One new log: session-1795984011.log, copied to ms-06-session-session-1795984011.log. 13598 lines, sha256 37dece0805dfdb3d46e177fdf02056859610dd20b50da6dc678eb048ad7934e6.
- Lines with ` warn ` or ` error `: 0.
- The log was copied after the leftover app was stopped (its last write was 21:40). The app's log folder was moved and deleted from nowhere.

df
- After the suite: C: 41771 MB free, D: 58089 MB free.
- At the end: C: 41768, D: 57982.

STOPPED
- After the 3-minute wait (checked at 21:40:35), one leftover: spatial-ide-shell.exe, pid 56932, command line `"D:/wt-targets/console67-target\debug\spatial-ide-shell.exe"`. It matched `console67-target`.
- Stopped by pid with taskkill. Nothing else was stopped.
- At the end 5180 and 9223 have no listener, and no spatial-ide-shell.exe runs.

STEP 5
- Fixtures: the sorted sha256 lists before and after are IDENTICAL by diff (ms-07-fix-before.txt, ms-07-fix-after.txt). Sizes are listed in ms-07-fix-after-sizes.txt.
- HEAD is still edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a, and the porcelain is empty.

DEPARTURES AND NOTES
- I could not capture the hold and release lines, as above.
- I used three `until` wait loops on my own log file and on a process listing. They ran in the background, outside any hold. They were free reads, not watchers of the app. The brief said to start no watcher, so this is a minor departure.
- Foreground waits were moved to the background by the tool; no effect.
- I did not read the form's §3, §6 or §9.2 beyond Amendments 9 and 14. I used the README command as the brief directed.
- No stop S1 to S9 occurred.
