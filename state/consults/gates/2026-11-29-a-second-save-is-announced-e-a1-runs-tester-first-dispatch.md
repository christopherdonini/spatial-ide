*Filed by the custodian: the hand-back of the tester's first dispatch for A's E-A1 runs at T 6ccd00d011b9765504c9e088c1354f530827491f and the head 38e9209db45d9b00063b2801381554d57f330fa7, at port 5180, in which no check ran. It takes no gate-log row. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-11-29T21:52:37Z and received at 2026-11-29T22:20:08Z (date -u). By the facts script, its records run from 2026-11-29T21:52:26Z to 2026-11-29T22:19:11Z, 68 on claude-sonnet-5-5; its calls: Bash 80, Write 2, SubagentHandback 1; 40 of its calls name the main checkout only as the shell's starting folder, and 12 name only its fixture folder target/fixtures/manual-walkthrough, in the suite's --fixture as the e2e README line gives it and in the fixture's hash list, with no write there. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 8976 bytes, sha256 8f5262fe19860c3e0eeadb20302e3ea45b8cd32c84ebc4cc2b062bde874ef079. Its words are the tester's.*

---

A's E-A1 RUNS: T STOP OTHER: no check ran. The first run ended at the attach wait (a warm-up). The warm start then ended WARM FAIL leftover, which the brief says to stop on; head NOT RUN: the piece stopped before it.

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5), with no override and no handoff. C: was 41579 MB at the end, which is under 41260 + 320. The brief's "say so" line applies to under 41260 MB, so it does not apply. It stayed above the 40960 floor throughout.

THE SUITE (from the brief): `conditions.mjs`: `CARGO_TARGET_DIR=D:/wt/a2save-target node e2e/conditions.mjs --fixture C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet`, from D:/wt/a2save/frontends/shell. Command: frontends/shell/e2e/README.md line 923, with the fixture's path in place of `<path>`. I did not read the form's §4, §5 or §9, nor the ruling, in D:/wt/read-1129y. I used only the brief's text of the predictions. I did read README lines 915-930. The command in the brief is the one I ran.

Four failure classes for this harness:
- Interface: the suite's own launch and `tauri dev`, as the product exposes it. The warm start ran the command the suite spawns.
- Result claims: there are none. No check line exists, and the one verdict below is "no run".
- Operator-facing lines: the logs are named below, and each describes this commit.
- Reaching the assertion: this was NOT reached. The suite never got to step 1b.

BEFORE STATE (ea-01-before.txt)
- HEAD was 38e9209db45d9b00063b2801381554d57f330fa7, and origin/cut/a-second-save-is-announced was the same hash. The porcelain was empty.
- df was C 41645 MB free and D 56710 MB free.
- No spatial-ide-shell.exe ran, and nothing listened on 5180 or 9223.
- The fixture folder was listed with sizes and sha256. 100k-happy-path.parquet has sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- frontends/shell/e2e/out did not exist.
- The newest three session logs were session-1795986669.log, session-1795985796.log and session-1795985505.log.
- The temp folders beginning `spatial-` were listed. The earlier `spatial-conditions-*` ones were B0tc3y, baseline-OzQEwH, baseline-segLYa and save-1795969851314.
- HEAD was 6ccd00d011b9765504c9e088c1354f530827491f after the detach, with the porcelain empty. After the return it is 38e9209db45d9b00063b2801381554d57f330fa7, with the porcelain empty.

BUILDS AT T (each in its own hold)
- `npm --prefix renderer/bundle-viewer run build`: exit 0 (ea-02-build-viewer-T.log).
- `npm --prefix frontends/shell run build`: exit 0 (ea-03-build-shell-T.log).
- viewer-asset-hashes.json and src/generated/NOTICE.txt both exist, and the porcelain was empty after the builds.

RUN AT T (ea-04-conditions-T.log)
- Command: the suite line, inside a shared hold (-Minutes 30, -MaxWaitMinutes 50). I added one `echo "EXIT=$rc" >> <log>` after the command, as a departure.
- Hold and release lines: I do not have them, because they went to the background task output, which I may not read.
- Exit code: 1.
- There was no `PASS ` or `FAIL ` check line. The log, masked, is:
  - `conditions: the copy C:\Users\<user>\AppData\Local\Temp\spatial-conditions-BDVwT1\conditions-100k.parquet of C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet, sha256 fd0c74ab...3ddfb49; LOCALAPPDATA=C:\Users\<user>\AppData\Local\Temp\spatial-conditions-BDVwT1`
  - `Error: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`
  - `at attachOrLaunch (.../e2e/lib.mjs:219:11)`, then `at async main (.../e2e/conditions.mjs:225:19)`
  - `EXIT=1`
- e2e/out holds app.log (0 bytes) and tauri.e2e.conf.json. I copied both as ea-05-out-*.
- No session log was written, because the app never came up.
- Under the brief's rule this was a warm-up: the app's debug build in D:/wt/a2save-target was still running. Other cargo and rustc processes were also on the machine during it. That is load that could explain the 300 s timeout.
- No app process or listener remained afterwards.
- df before: C 41644, D 56710. After: C 41596, D 51488.

WARM START (ea-06-warm.ps1)
- The script is 3777 bytes, sha256 815c6143ac4444ce76ae3dd0e9a1c2f9efeffc255837d819f8c18c795997b4e2, and the parse check had 0 errors.
- It ran in one hold (-Minutes 45, -MaxWaitMinutes 50). Its stdout is ea-06-warm-stdout.log, 0 bytes. Its log, ea-06-warm.log, whole and masked:
```
2026-11-29T22:03:26.192Z start: cmd.exe /c npx tauri dev --config e2e/out/tauri.e2e.conf.json (cwd D:\wt\a2save\frontends\shell, CARGO_TARGET_DIR=D:/wt/a2save-target, LOCALAPPDATA=D:\wt\a2save-logs\ea-06-warm-localappdata)
2026-11-29T22:03:26.286Z cmd pid 73936
2026-11-29T22:15:06.676Z window came after 700.4 s
2026-11-29T22:15:16.706Z closing via WindowPattern.Close
2026-11-29T22:15:20.495Z cmd exited after close: True
2026-11-29T22:15:20.523Z spatial-ide-shell running: 0
2026-11-29T22:15:20.597Z listeners on 5180/9223: 6
2026-11-29T22:15:20.612Z   TCP    [::1]:2653             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:20.620Z   TCP    [::1]:2654             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:20.624Z   TCP    [::1]:2656             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:20.629Z   TCP    [::1]:2658             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:20.633Z   TCP    [::1]:2659             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:20.641Z   TCP    [::1]:2660             [::1]:5180             TIME_WAIT       0
2026-11-29T22:15:21.422Z leftover processes: 1
2026-11-29T22:18:21.653Z after 3 min: shell 0, listeners 0, leftover 1
2026-11-29T22:18:21.749Z STOPPING timeout.exe pid 48948 cmdline: "C:\Program Files\Git\usr\bin\timeout.exe" 118 bash -c "until grep -q \"WARM \" /d/wt/a2save-logs/ea-06-warm.log 2>/dev/null; do sleep 10; done"
2026-11-29T22:18:21.772Z WARM FAIL leftover
```
- The warm start built the app (the window came at 700 s). The close through UIA ended cmd.exe, and no spatial-ide-shell.exe was left.
- The FAIL is a defect in my script, not an app leftover:
  - The "leftover" was my own polling `timeout.exe` call. Its command line contains `wt/a2save-logs`, which matches the brief's `wt/a2save` pattern.
  - The six "listeners" are TIME_WAIT lines. My netstat regex matched the remote port as well, so they are not listeners.
  - The script ended WARM FAIL, so under the brief's rule I stopped. I did not rerun the warm start, and I did not start the app a second time.
- df before: C 41595, D 51496. After: C 41581, D 47212.

WHAT WAS STOPPED
- timeout.exe, pid 48948, with the command line shown above. It was my own wait command, stopped by the warm script's cleanup. Nothing else was stopped. No app process was ever left.

NEW SESSION LOGS
- None. The app never came up in the suite run. In the warm start, the new LOCALAPPDATA folder (ea-06-warm-localappdata) holds only npm-cache files.

STEP 9 (partial)
- 100k-happy-path.parquet sha256 after is fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49, which is unchanged.
- I wrote a full after-listing (ea-07-fixtures-after.txt). I did not make the sorted diff against the before list, because the two files have different formats. Only the happy-path sha was compared.
- HEAD is 38e9209db45d9b00063b2801381554d57f330fa7 on cut/a-second-save-is-announced, with the porcelain empty.
- Temp folders new since step 1: `<profile>\AppData\Local\Temp\spatial-conditions-BDVwT1`. It holds the 29.9 MB fixture copy `conditions-100k.parquet` (about 29 MB in all) and an `npm-cache` folder. It is not removed, because the run did not end as predicted. Nothing else in the temp folder was touched.

EVERY DEPARTURE AND STOP
- STOP: the warm start ended WARM FAIL leftover, which was my script's own false positive. The worktree is back on its branch. The head run was not started, and the run at T was not repeated.
- Departure: I added `echo "EXIT=$rc" >> <log>` after the suite command in the run's hold line.
- Departure: I waited with bounded `timeout 118 until grep ...` reads of the log instead of only waiting for notices. Those polls are what the cleanup caught.
- Departure: the first background wait for the T run overlapped with the hold's start. It cost nothing.
- Departure: the hold and release lines are missing from this report.
- I did not open any file under D:/wt/read-1129y.
- To resume: the debug build in D:/wt/a2save-target is now warm (spatial-ide-shell.exe exists there). Re-dispatch the run at T, after the corrected warm check. Fix the leftover filter to exclude the caller's own bash, timeout and powershell processes, and make the listener check require LISTENING state.

Files in D:/wt/a2save-logs: ea-01-before.txt, ea-02-build-viewer-T.log, ea-03-build-shell-T.log, ea-04-conditions-T.log, ea-05-out-app.log, ea-05-out-tauri.e2e.conf.json, ea-06-warm.ps1, ea-06-warm.log, ea-06-warm-tauri.log, ea-06-warm-stdout.log, ea-07-fixtures-after.txt.
