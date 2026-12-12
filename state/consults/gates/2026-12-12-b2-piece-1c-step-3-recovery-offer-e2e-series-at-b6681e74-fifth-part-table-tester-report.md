# PR 370 (b2-piece-1c-step-3-recovery-offer): the e2e series at b6681e74, its fifth part, table alone, the tester's report (green)

*Filed by the custodian. The report of the tester (Sonnet), the fifth part of PR 370's e2e series at b6681e74, table alone, by the advisor's ruling ADV-2026-12-12-21 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-21-pr-370-table-once-more-alone-and-whole-at-b6681e74-with-the-filed-zone-counts-no-build.md`); by the facts script its first call was at 2026-12-12T14:44:42.115Z and its last at 2026-12-12T14:47:39.934Z, on claude-sonnet-5-5 alone, its calls Bash 34, SubagentHandback 1; the 17 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its calls whose command names the main checkout name only the one line of the filed report its brief gave it and its fixtures folder, which its brief let it list and hash; its final message names the main checkout, saying what it read. Received before 2026-12-12T14:48:06Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6587 bytes, sha256 f11c7281f73620ba8a50c7cedf3cd3c8ad7618f95d533ba9ca3de2da8f3f7e1d). Nothing is changed.*

*Table's row in the series is this part's (ADV-2026-12-12-21 item 4): table ran once more, alone and whole, at b6681e74, on the debug exe d5d21b64 that the fourth part ran on, with HEAD at the head and an empty porcelain at both boundaries, with SPATIAL_E2E_FILTER_ZONE_COUNTS copied by script from line 115 of `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-series-from-suite-3-at-2b18cdad-tester-report-recover-red.md`, and with the shared fixture's sha256 equal before and after; it was green. The fourth part's row for table stays as it ended, its cause in that part's brief (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fourth-part-tester-report.md`). The report is filed as it came.*

---

RECOVERY E2E SERIES AT b6681e74, FIFTH PART (TABLE): green; failing steps none; zone counts from line 115 [402, 392, 389, 421]; shared fixture sha256 before and after equal: yes; debug exe changed during: no; tree held at both boundaries: yes

MODEL: I observe myself as Sonnet 5.5 (per the harness note). No model override and no context handoff.

FOUR FAILURE CLASSES, as they apply to this harness (measurement handed to a gate):
- Interface: the suite is the product's own `npm run e2e:table`, and the app is the debug exe it launches itself.
- Claims point to results: every claim below points to a file in D:/wt-data/recov-e91-1212/t.
- Operator-facing lines describe this commit: all lines are from this run at W.
- Assertions reached: PC-E1 to PC-E4 each printed PASS and the suite printed its final tally, so the run reached the assertions rather than stopping at setup.

CONDITIONS
- W = b6681e744ce399ac940a127c3373c61be1d95024. The origin branch ref is also W.
- Step 1: t-01-zone-counts.txt holds exactly `[402, 392, 389, 421]`. The cmp check gave rc=0, and so did the sed command.
- Before the suite (t-02-before.txt, t-03-pre.txt) and after it (t-05-post.txt, plus the step 6 reads):
  - HEAD is W at every boundary.
  - The porcelain is empty at every boundary.
  - The overlay sha256 is 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 at every boundary.
  - The debug exe sha256 is d5d21b64fa2a97c8cc6532ead9e436d6a258cd0bfb551bb7b075dcab6f2c61d4. Its size is 92552192 and its time is 2026-12-12 14:24:45.695 +0100. All three are identical at every boundary.
- Fixture filter-zoned.parquet sha256: 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 before and after. The step 6 read of the .parquet files matched the before list. The only diff lines were the two .json files my after-hash glob did not cover, so those are not changes.
- Other fixtures: 100k-happy-path fd0c74ab…, slow-filter-scan 3fd819cb….
- Disk before: C 45383 MB and D 150271 MB available. Disk after: C 45385 to 45387 MB and D about 150266 MB.

Table ran on the debug exe with sha256 d5d21b64…, with HEAD at W and an empty porcelain, and with SPATIAL_E2E_FILTER_ZONE_COUNTS set from line 115 of the filed report. This is true.

THE SUITE
- Command: the step 4 command, in one shared hold. It exited 0. The log's last line is `rc=0`.
- Start: 2026-12-12T14:45:06Z. End: 2026-12-12T14:46:29Z.
- Log: D:/wt-data/recov-e91-1212/t/t-04-table.log. The hold output is m-04-hold.txt.
- Step lines, verbatim (masked; nothing was over 420 characters):
  - `[PC-E1] PASS (11058ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])`
  - `[PC-E2] PASS (22283ms): 3 selected (288, 382, 423); under id <> 423 the second scope lists 288, 382 ("[P6 placeholder] Showing 2 of 3 selected features that pass the filter; 1 could not be checked against it.") and the third still lists 3`
  - `[PC-E3] PASS (4798ms): the first scope reached the limit: "[P6 placeholder] Showing the first 1000 features returned, in no declared order; the file may hold more."; 1000 rows`
  - `[PC-E4] PASS (17393ms): the liveness line and Cancel showed; the table's stream sh_d50ad67b7af664d0cd8c3f5b91ee576d was cancelled through the client (class-A cancel row ok); the table issued no other query in 3000ms. The engine releasing the stream is not shown by any operator surface`
  - `[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc, 100k-happy-path.parquet fd0c74ab2d5d, slow-filter-scan.parquet 3fd819cb35aa`
  - `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`
- Also in the log, not step lines: several `[hover-barrier] PC-E2 ...` progress lines and a Node DEP0190 deprecation warning.

SESSION LOGS
- One new one: session-1797086721.log (569 lines), copied as t-05-session-session-1797086721.log.
- It has no lines with ` warn ` or ` error `.

PROCESSES STOPPED
- The log did not say the app was left running, so I ran the leftover check (left-05.txt). It found these:
  - spatial-ide-shell.exe, pid 35468, created 14:45:20Z.
  - The webview (msedgewebview2.exe), pid 42736, which held the 9223 listener.
  - The vite node.exe, pid 45884, which held the 5180 listener.
- All of these descended from the suite's own `npx tauri dev` tree. That tree's root was cmd.exe pid 31404, created 2026-12-12T14:45:13Z, after the noted start of 14:45:06Z. Its command line is `C:\Windows\system32\cmd.exe /d /s /c "npx tauri dev --config D:\wt\recov\frontends\shell\e2e\out\tauri.e2e.conf.json"`. Its parent was 73124, the suite's node, which was already gone.
- I stopped the whole tree with `MSYS_NO_PATHCONV=1 taskkill /T /F /PID 31404`. The output is in t-07-kill.txt: 19 processes, including the shell exe, the webview and its 5 child processes, vite, cargo, and the cmd and node wrappers. Afterwards no spatial-ide-shell process and no 5180 or 9223 listener remained.
- The pids with names, parents and creation times are in the command output above. The command lines of the root and the tree's cmd and node wrappers hold `wt\recov\`. The shell exe's command line holds `wt-targets/recov`. I did not read the command line of every one of the 19 pids before the kill.

FILES READ
- Of C:/dev/spatial-ide: the one line 115 of the filed 2026-12-01 series report, and MAIN's listing and hashes.
- D:/wt-data/port-1130 was checked for PAUSE only. It did not exist.
- The logs folder (names, and the one new session log).
- e2e/out (a listing, and a copy of the file the suite wrote).
- Everything else is under my own folder.

DEPARTURES
- I ran one stray `echo waiting` background call while waiting. It served no purpose and held no file.
- I checked the leftover app's parent processes (cargo 69056, cmd 34572) by pid before the kill. This was read-only.
- Step 6's fixture hash covered `*.parquet` only. The before list also held two .json fixtures, so the diff shows those two as missing. They are not changes.
- Step 5's copy of the e2e/out files the suite wrote found only tauri.e2e.conf.json (its time moved, its sha256 did not). It is copied as t-05-out-tauri.e2e.conf.json. My first find used an overbroad local-time cutoff and listed older files, which I did not copy. The suite wrote no app stderr log there this run.
- The tauri-dev tree was left running by the suite (see above), though the log did not say so.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fifth-part-table-tester-report.md

No call was refused.
