# G-N1's twin (strings-g-n1-twin-on-release-v0-2), the export-view series at 44bbdd5c: PASS

*Filed by the custodian. The report of the tester (Sonnet): one `export-view.mjs` run at the twin's head, under its form (`governance/forms/frontends/G-N1-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, Amendment 1 item 6). By the facts script its first call was at 2026-12-14T19:23:28.106Z and its last at 2026-12-14T19:35:53.421Z, on claude-sonnet-5-5 alone, its calls Bash 26, SubagentHandback 1. The 13 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script lists 4 Bash commands that name the main checkout, at call numbers 5, 7, 15, 16 of the run. Its brief named the main checkout for the fixture alone, read in place, with its size and sha256 taken before and after the run; the script does not say which command each call ran. The brief asked for a line beginning REPORT PATH; the report carries none and names the path in its second paragraph. Received before 2026-12-14T19:36:28Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7036 bytes, sha256 46c66b5cc4969c6cde58e4963ef1dac56a52ca66c1e9e28d1a683a2c7308c881). Nothing is changed.*

---

G-N1 TWIN EXPORT-VIEW AT 44bbdd5c: PASS; E-CV-OPEN PASS; E-CV PASS; E-CV-RESIZE PASS; FIXTURES PASS; rc 0; warm-up not used; audit line none printed; worktree clean

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No override and no context handoff. Report path named in the brief: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-e2e-tester-report.md. I wrote no report file, so this message is the report.

Four failure classes for this harness:
- Interface: the suite launches the real app through `tauri dev` and drives it on WebView2. The prompt comes from the host's real approval payload.
- Result claims: every claim below points to a file in D:/wt-data/twin-gn1-e2e-1214.
- Operator-facing lines: the step lines are copied from the log of this run at this commit.
- Assertions: E-CV's EV4 reached its assertion. That is the check of `filter_scope` against `FILTER_SCOPE_SENTENCE`, and the step passed.

BEFORE (t-01-before.txt)
- HEAD was 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c. Porcelain was empty.
- df: C: 43728 MB free and D: 231941 MB free, so both floors were met.
- No spatial-ide-shell.exe was running. LISTENING rows on 5180 and 9223: 0.
- Fixture: 409872 bytes, 2026-08-13 18:50:25 +0200, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- e2e/out did not exist, so app.log did not exist before the run.
- Exe: 91888128 bytes, 2026-12-14 19:39:36 +0100, sha256 4b66a315f19262b316a90c630d7ed47d255111c9d686f7533733fb680fc96002.
- Log folder: 2253 names (t-02-logs-before.txt).
- `pub const FILTER_SCOPE_SENTENCE` count in publish.rs: 1.
- D:/wt-data/port-1130/PAUSE did not exist, so I went on without an ACK.

RUN
- One start, in the hold, into t-03-export-view.log. No warm-up was needed.
- The exe was rebuilt inside this run's one start by `tauri dev`; see the exe line below.
- Hold lines, masked (m-03-hold.txt):
  - MACHINE_WAITING shared: turn of SpatialIDE held by pid 28996 since 2026-12-14T19:12:03.013Z; earlier request of SpatialIDE waiting, pid 56452 (twice)
  - MACHINE_WAITING shared: turn of SpatialIDE held by pid 44788 since 2026-12-14T19:25:40.167Z (three times)
  - MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:904 also=bash.exe:52608 (commands started from now on inherit it; release when done)
  - MACHINE_RELEASED project=SpatialIDE shell=bash.exe:904 affinity=FF (cores 0-7)
  - No other project's lines appeared.
- Exit code: rc=0. It is the log's last line.

LOG (t-03-export-view.log, 7 lines; none cut)
```
(node:51664) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
[E-CV-OPEN] PASS (4178ms): Current view is available after the first pixels, with no pan or zoom
[E-CV] PASS (9092ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
[E-CV-RESIZE] PASS (6789ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS
rc=0
```
No load-related wait showed in the steps.

AUDIT
- The log prints no line naming an audit log (0 matches for "audit").
- I set SPATIAL_IDE_AUDIT_LOG=D:/wt-data/twin-gn1-e2e-1214/audit/publish.jsonl for the whole run.
- D:/wt-data/twin-gn1-e2e-1214/audit holds no file after the run.

APP.LOG
- e2e/out/app.log did not exist before. After the run it is 0 bytes, so it has no new part and no warn or error lines. The copy is t-07-out-app.log (0 lines).
- Copies from out:
  - t-07-out-app.log: 0 lines
  - t-08-out-tauri.e2e.conf.json: 11 lines
- The app's stderr was not written to out.
- Files the run wrote under tmp, listed:
  - .tauri/.gitignore, copied as t-09-tmp-tauri-gitignore (5 lines)
  - node-compile-cache/v24.18.1-x64-cf738c9d/, 542 cache files, listed only and not copied

LOG FOLDER (by name)
- Before: 2253 names (t-02-logs-before.txt). After: 2254 names (t-06-logs-after.txt).
- New name: session-1797276648.log.

EXE
- Before: 91888128 bytes, 2026-12-14 19:39:36 +0100, sha256 4b66a315f19262b316a90c630d7ed47d255111c9d686f7533733fb680fc96002.
- After: 91870720 bytes, 2026-12-14 20:30:40 +0100, sha256 cd7a7729f24cf5b1ad5047ab84bd2c0f10c2db78eafb553f1d3b633bc02dd068.
- The exe changed. `tauri dev` rebuilt it at 20:30:40, during this run's one start. The suite passed with the rebuilt exe.

STEP 5 AND STEP 6
- After the run (t-05-after.txt):
  - df: C: 43709 MB free, D: 231061 MB free.
  - A spatial-ide-shell.exe (pid 65080) was still running, and there were 2 LISTENING rows on 5180 and 9223.
  - I checked again after a bounded wait of about 3 minutes (the check loop stops early if the exe is gone). The processes were still there at 20:35, so I stopped them. The suite had exited at 20:31:13.
- Leftovers stopped, all from my run (command lines held `wt\twin-gn1\` or `wt-targets/twin-gn1`). Output is in t-10-kills.txt.
  - spatial-ide-shell.exe 65080, command line "D:/wt-targets/twin-gn1\debug\spatial-ide-shell.exe": terminated.
  - node 63812 (tauri.js dev): terminated.
  - node 76776 (vite.js): terminated.
  - node 76412 (npx-cli.js tauri dev): terminated.
  - cmd 27556 and cmd 21784 (`tauri dev` wrappers): "not found" when I issued the kill, because they had already exited with their children.
  - esbuild.exe 7920 was not in the brief's list. It was gone on the next check.
- After the stops: 0 spatial-ide-shell.exe, 0 LISTENING rows on 5180 and 9223, and no process with twin-gn1 in its command line. df: C: 43714 MB free, D: 230846 MB free.
- Fixture after: 409872 bytes, same sha256 92ed800c…12e46.
- HEAD after: 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c. Porcelain empty.
- Newest file in frontends/shell/dist: 2026-12-14 19:20:08, assets/bootstrap-l4jonRbH.js. That is before the run, so nothing built into dist.

FILES I WROTE (all in D:/wt-data/twin-gn1-e2e-1214)
- t-01-before.txt, t-02-logs-before.txt, t-03-export-view.log, t-05-after.txt, t-06-logs-after.txt, t-07-out-app.log, t-08-out-tauri.e2e.conf.json, t-09-tmp-tauri-gitignore, t-10-kills.txt, m-03-hold.txt.
- Folders: tmp and audit.
- The run itself created e2e/out (app.log and tauri.e2e.conf.json) and the files under tmp.

DEPARTURES
- I did not write t-04, because no warm-up was used.
- To wait out the 3-minute leftover rule I ran one background loop with its own deadline. It stopped early if the exe disappeared.
- I did not copy the node compile cache, only listed it.
- The fixture was read in place. Its sha256 was taken before and after.
- Nothing else departed from the brief.

No call was refused.
