# The EPERM cause line: one run of second-open.mjs at a402f48d, the tester's report, a lead

*Filed by the custodian as a lead, never as gate evidence (ADV-2026-12-15-01 item 5; the form's Tests+mutation line). The report of the tester (Sonnet) on PLAN node e2e-second-open-scratch-folder-eperm-at-cleanup, at the head a402f48d8de9539d3091cf5e7cba9160c06b8c7b of draft PR 417. By the facts script its first call was at 2026-12-15T01:27:38.389Z and its last at 2026-12-15T02:11:21.726Z, on claude-sonnet-5-5 alone, its calls Bash 26, SubagentHandback 1; 13 of the Bash calls had the main checkout as their working folder, and 4 named the fixture there by its path, as the brief allows; no other path in the main checkout. The report's clock times are the machine's local time, an hour ahead of UTC (its last, 03:10:21, against the facts script's last call at 2026-12-15T02:11:21.726Z). Received before 2026-12-15T02:11:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8204 bytes, sha256 e8d0697cd5ca247c1076c550f0de57a35a32b9a89778f0b35034adb043fa6a31).*

---

EPERM LEAD RUN AT a402f48d: PASS; build rc 0; second-open rc 0 (E-SECOND PASS, E-CRASH-UNLOCK PASS); could-not-remove lines 0; cause lines 0; left after exit 0 processes, stopped 0; warm-up not used; audit line none printed; fixture unchanged; worktree clean

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, per the harness note). I used no model override and had no context handoff. No usage figures at hand. The report file at the REPORT PATH was not written, because the brief says the final message is the report and subagent file writes are refused. The report is this message.

Four failure classes for this harness:
- Interface: the suite ran as the product exposes it, through its own `node second-open.mjs`, with no flag and no changes.
- Pointers: every claim below points to a file in D:/wt-data/eperm-lead-1215.
- Operator lines: every line here describes this one run at a402f48d.
- Assertion reach: the E-SECOND and E-CRASH-UNLOCK PASS lines were printed, so both assertions were reached. The cause line was NOT reached, because no folder failed to be removed. This run therefore did not exercise `causeLine`.

**Step 1, before** (t-01-before.txt)
- HEAD was a402f48d8de9539d3091cf5e7cba9160c06b8c7b, and the porcelain was empty.
- Free space: C: 43442 MB, D: 230519 MB.
- No spatial-ide-shell.exe was running. The LISTENING count on 5180 and 9223, on 127.0.0.1 and [::1], was 0.
- Fixture: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- e2e/out did not exist.
- Newest file in dist: 2026-12-15 02:26:19.
- The log folder held 2255 names (listing in t-01-before.txt and t-04-logs-before.txt).
- The count of `function causeLine(` in second-open.mjs was 1.
- D:/wt-data/port-1130/PAUSE did not exist, so step 2 went on at once.

**Step 3, debug build** (t-03-debugbuild.log)
- Exit code 0. The last line is `Finished dev profile [unoptimized + debuginfo] target(s) in 13m 22s`, then `rc=0`.
- The last 15 lines, verbatim, with nothing to mask:
  - Compiling futures v0.3.33
  - Compiling windows-sys v0.60.2
  - Compiling parquet v58.4.0
  - Compiling spatial-skp v0.0.0 (D:\wt\eperm-cause\protocol\skp)
  - Compiling spatial-ide-shell v0.1.0 (D:\wt\eperm-cause\frontends\shell\src-tauri)
  - Compiling spatial-renderer v0.0.0 (D:\wt\eperm-cause\renderer)
  - Compiling open v5.4.1
  - Compiling spatial-data-plane v0.0.0 (D:\wt\eperm-cause\protocol\data-plane)
  - Compiling tao v0.35.3
  - Compiling webview2-com v0.38.2
  - Compiling duckdb v1.10505.0
  - Compiling spatial-engine v0.0.0 (D:\wt\eperm-cause\engine)
  - Compiling spatial-kernel v0.0.0 (D:\wt\eperm-cause\kernel)
  - Finished `dev` profile [unoptimized + debuginfo] target(s) in 13m 22s
  - rc=0
- The exe after the build: 92551168 bytes, 2026-12-15 02:53:15, sha256 287755d28e20295766b066b3cdf9fb95d82370de823d1a64b8ed795a8d37dd5f.
- After the build HEAD was unchanged, the porcelain was empty, and free space was C: 43411 MB, D: 223428 MB.

**Holds** (m-03-hold.txt, m-04-hold.txt)
- Each hold waited behind another project's turn. The waiting lines are masked as `MACHINE_WAITING shared: turn of <m> held by pid … since …`, 12 of them for the build and 14 for the suite.
- Then, for the build, verbatim: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:17204 also=bash.exe:36272 (commands started from now on inherit it; release when done)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:17204 affinity=FF (cores 0-7)`.
- For the suite: HOLD with shell=bash.exe:14548 and also=bash.exe:76844, then RELEASED with shell=bash.exe:14548, the same two line forms.
- No exit code 96 to 99 occurred.

**Step 4, the run**
- Suite exit code: 0. The log's last line is `rc=0`.
- No warm-up was needed. The log did not end at the attach wait.
- e2e/out did not exist before the run, so the app.log and second-app.log sizes before were none.
- Log in full (t-04-second-open.log; the whole log is 8 lines, from the line `second-open: A and B are up`):
  - `second-open: A and B are up; store D:\wt-data\eperm-lead-1215\tmp\spatial-second-wUav8i; project folder D:\wt-data\eperm-lead-1215\tmp\spatial-second-p-IXNhyc`
  - `[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere with S9's other-window place; after A opened another file B's reopen was admitted on try 1 (78ms; evidence, not a measurement)`
  - `[E-CRASH-UNLOCK] A reopened P on try 1 (78ms); killing A's process tree`
  - `[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 2 (395ms; evidence, not a measurement) after A's process tree was killed`
  - `rc=0`
- Before that line the log held `e2e: the launched app's store is D:\wt-data\eperm-lead-1215\tmp\spatial-second-wUav8i (kept)` and a Node DEP0190 deprecation warning (2 lines).
- There was no "could not remove" line and no cause line.
- After exit the tmp folder held no `spatial-second*` folder at all. All three scratch folders (the store, folder P and B's WebView2 data folder) were removed. The only entries under tmp were `.tauri` and `node-compile-cache`.

**Audit log:** none printed. I set SPATIAL_IDE_AUDIT_LOG=D:/wt-data/eperm-lead-1215/audit/publish.jsonl for the whole run. The audit folder holds no file after the run.

**app.log and second-app.log** (t-08-out-app.log, t-09-out-second-app.log)
- app.log: 0 bytes after the run (it did not exist before).
- second-app.log: 203 bytes after, with these 2 lines. Neither has ` warn ` or ` error `, so there are 0 such lines.
  - `[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797300635.log`
  - `[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180`
- tauri.e2e.conf.json (305 bytes) was also written to e2e/out, and I copied it as t-10-out-tauri.e2e.conf.json.

**Step 6, right after exit** (t-06-procs.txt)
- The query found exactly one process, pid 80672 (parent 51464). It is the powershell.exe running that query itself, and it is not a leftover.
- There was no process under D:/wt/eperm-cause or D:/wt-targets/eperm-cause and none naming my folder.
- Folders: the tmp listing is above (`.tauri`, `node-compile-cache`). No `spatial-second*` folder existed to list.

**Step 7:** no leftovers. Nothing was stopped, so the second list is the same as the first.

**Step 8, after**
- Free space: C: 43434 MB, D: 223789 MB.
- No spatial-ide-shell.exe running. The LISTENING count on 5180 and 9223 was 0.
- The log folder went from 2255 to 2257 names. The new names are session-1797300631.log and session-1797300635.log. I opened none of them.
- e2e/out holds app.log (0 bytes), second-app.log (203 bytes) and tauri.e2e.conf.json (305 bytes).
- The audit folder is empty.
- The fixture is unchanged: 409872 bytes, the same sha256.
- **The exe changed during the run.** Before the suite it was 92551168 bytes, 02:53:15, sha256 287755d2…. After the suite it is 92551168 bytes, 03:10:21, sha256 974d8d28…15cab. The suite's own A launch (`tauri dev`) rebuilt it. I did not run a cargo command other than step 3's.
- HEAD is a402f48d8de9539d3091cf5e7cba9160c06b8c7b and the porcelain is empty.
- The newest dist file is still 2026-12-15 02:26:19, equal to step 1's.
- I removed nothing and left the target and tmp as they were.

**Files I wrote** (all under D:/wt-data/eperm-lead-1215): t-01-before.txt, m-03-hold.txt, t-03-debugbuild.log, m-04-hold.txt, t-04-logs-before.txt, t-04-second-open.log, t-06-procs.txt, t-08-logs-after.txt, t-08-out-app.log, t-09-out-second-app.log and t-10-out-tauri.e2e.conf.json. The folder also holds the empty `tmp` and `audit` folders. The suite wrote the tmp contents and the e2e/out files.

**Departures from the brief**
- The out-file copies are named t-08, t-09 and t-10 rather than t-NN-out-<name>.
- The report is not written to the REPORT PATH, for the reason given at the top.
- The exe rebuilt during the run (see step 8).
- The brief asks for the report to end with "No call was refused." Every call went through.

The result for the lead: in this one run, no folder stayed, so no cause line appeared. That is a result in itself, but it says nothing about what `causeLine` prints.

No call was refused.
