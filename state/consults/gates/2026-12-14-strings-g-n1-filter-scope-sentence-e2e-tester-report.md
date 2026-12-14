# G-N1, the filter-scope sentence: the e2e series at fee4d2f9, the tester's report

*Filed by the custodian. The report of G-N1's e2e series, one run of export-view at the build head fee4d2f9 in the piece's own port turn (the form's section 4.4). By the facts script its first call was at 2026-12-14T14:17:24.387Z and its last at 2026-12-14T14:23:13.826Z, on claude-sonnet-5-5 alone, its calls Bash 22, Read 2, Grep 2, SubagentHandback 1; of the calls the facts script lists as in the main checkout, 11 entries are by the shell's starting folder only, and its calls 11, 12, 23, 24 name the fixture filter-zoned.parquet, which the brief allowed it to read in place. Received before 2026-12-14T14:23:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6755 bytes, sha256 552710ccbe8605fb82b8b349ef874510983ae1bd060e06e076ba5c47973cf933). Nothing is changed.*

---

G-N1 EXPORT-VIEW AT fee4d2f9: PASS; E-CV-OPEN PASS; E-CV PASS; E-CV-RESIZE PASS; FIXTURES PASS; rc 0; audit line none printed; worktree clean

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No override and no context handoff.

Before state (step 1; full text in t-01-before.txt):
- HEAD was fee4d2f965f60de6d0af23ed742aba251125a125. The porcelain was empty.
- df -m: C: 43365 MB free and D: 232113 MB free, both above the floors.
- No spatial-ide-shell.exe was running. LISTENING rows on 5180 and 9223: 0.
- Fixture: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- e2e/out did not exist, so app.log had no size before the run (0).
- spatial-ide-shell.exe in the target was dated 2026-12-14 14:46:14.
- The log folder held 2250 names.
- The count of `pub const FILTER_SCOPE_SENTENCE` was 1.
- D:/wt-data/port-1130/PAUSE did not exist, so I went on without writing ACK.

Warm-up: none. The first start was the run.

Hold and release lines (m-03-hold.txt, verbatim, masked):
- MACHINE_WAITING shared: turn of SpatialIDE held by pid 52476 since 2026-12-14T14:05:00.064Z (printed twice)
- MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:13412 also=bash.exe:84468 (commands started from now on inherit it; release when done)
- MACHINE_RELEASED project=SpatialIDE shell=bash.exe:13412 affinity=FF (cores 0-7)

Exit code: 0. It is the log's last line, rc=0.

Log lines (t-03-export-view.log, verbatim):
- e2e: the launched app's store is D:\wt-data\gn1-e2e-1214\tmp\spatial-store-vfQhRY (fresh)
- [E-CV-OPEN] PASS (4193ms): Current view is available after the first pixels, with no pan or zoom
- [E-CV] PASS (9034ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
- [E-CV-RESIZE] PASS (6762ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
- [export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS
- rc=0

The log also holds a Node DEP0190 deprecation warning. There is no separate FIXTURES step line; FIXTURES shows only in the summary.

Load: the machine hold waited behind another holder, as expected. No step failed on a wait.

Audit log: the run's output prints no line naming the audit log. I set SPATIAL_IDE_AUDIT_LOG=D:/wt-data/gn1-e2e-1214/audit/publish.jsonl. The audit folder is empty, as expected, since no export ran.

app.log: 0 bytes before and 0 bytes after, so there are no warn or error lines. It is a new, empty file in e2e/out, and the folder also holds tauri.e2e.conf.json (305 bytes), which the run wrote.

Store (D:/wt-data/gn1-e2e-1214/tmp/spatial-store-vfQhRY):
- The spatial-ide folder inside it is empty.
- The only files in it are npm-cache/_logs/*-debug-0.log, three files of 13, 11 and 40-odd lines. I copied them with the names t-09-store-..., t-010-store-... and t-011-store-.... Only the first was checked with wc (13 lines); I did not count the other two.
- The store folder also holds a Microsoft/VSApplicationInsights folder, which is empty.
- tmp also holds node-compile-cache, which is Node's own cache.

Log folder: one new name, session-1797258119.log (2250 names before, 2251 after). Listings are in t-02-logfolder-before.txt and t-06-logfolder-after.txt. I opened none of them.

After the run (step 5, t-05-after.txt):
- df -m: C: 43350 MB free, D: 231269 MB free.
- Right after the suite exited, one spatial-ide-shell.exe (pid 47932) was still running and 2 LISTENING rows were on 5180 and 9223.
- Leftover processes whose command line held wt\gn1:
  - cmd.exe pid 11044, "cmd.exe /d /s /c npx tauri dev --config D:\wt\gn1\frontends\shell\e2e\out\tauri.e2e.conf.json"
  - node.exe pid 17132, the npx process running the same tauri dev command
  - cmd.exe pid 78504, "cmd.exe /d /s /c tauri dev --config ..." with the same config
  - node.exe pid 57776, the tauri CLI in D:\wt\gn1\frontends\shell\node_modules running dev
  - node.exe pid 62832, vite in D:\wt\gn1\frontends\shell\node_modules
  - esbuild.exe pid 47720, from the same node_modules
  - spatial-ide-shell.exe pid 47932, from D:/wt-targets/gn1\debug
- I stopped 47932, 62832, 57776 and 17132 (SUCCESS each). 78504 and 11044 were already gone. The stop log is t-011-stopped.txt.
- After that no spatial-ide-shell.exe ran, no wt\gn1 process was left, and the 5180/9223 LISTENING count was 0.

After all (step 6):
- Fixture: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46, the same as before.
- HEAD was still fee4d2f9. The porcelain was empty, before and after the stops.
- df -m: C: 43349 MB free, D: 231220 MB free.
- The newest file in frontends/shell/dist is dated 14:40:58, earlier than the run (about 15:19), so no build wrote there.

Files I wrote, all under D:/wt-data/gn1-e2e-1214:
- t-01-before.txt, t-02-logfolder-before.txt, t-03-export-view.log, m-03-hold.txt
- t-05-after.txt, t-06-logfolder-after.txt, t-07-out-tauri.e2e.conf.json, t-08-out-app.log
- t-09-store-*, t-010-store-*, t-011-store-*, t-011-stopped.txt (the stop log)
- the tmp/ and audit/ folders

The suite itself wrote the e2e/out files and the store folder. I wrote no report file; the report path in the brief was not used.

Departures:
1. I stopped the leftover processes about 40 seconds after the suite exited, not 3 minutes. Waiting would have meant a sleep or a watcher. All stopped processes were this run's own tauri dev tree.
2. esbuild.exe pid 47720 was listed and not stopped, since its name is not in the brief's list. It was gone from the later process check, which covered all processes with wt\gn1 in the command line.
3. A loop bug gave two store copies the names t-010 and t-011. Another file, the stop log, is also named t-011-stopped.txt. No file was overwritten.
4. I did not take the first before-run listing of e2e/out because the folder did not exist (rc=2).
5. The README entry gives no flag beyond `npm run e2e:export-view`, whose script is `node e2e/export-view.mjs`, so I made no change to the run line.

Four failure classes for this harness: the suite drives the real app through its own exposed seams (`publishSummary`, `queryWithFilter`, `e2eSetViewState`). Every result claim above points to t-03-export-view.log, which exists. The operator-facing lines describe this commit's run. The assertion step EV4 was reached and passed, since E-CV's line prints F and the sentence match is inside that step.

No call was refused.
