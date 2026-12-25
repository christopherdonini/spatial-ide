V0.2 TWIN 2, THE APP'S SUITES at 5615a541d: broken-row on the base's file as predicted, at the head green; regression green, selection green, open-fills-fit-view green; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. Four failure classes: harness uses the real app via lib.mjs and its test hook; every claim points to a log in D:/wt-data/twin2-r7-1224/t (called t); results describe this commit's builds; each suite reached its assertion step. No usage figures.

Opening (t-01-before.txt): HEAD 5615a541d, porcelain empty, floor ok, no shell process, nothing on 5180/9223, 9 fixtures hashed (100k-happy-path, no-crs-refused, no-id-column, string-id-refused, absent-crs-contradicted, multipolygon-f1, point-p1, line-l1, filter-zoned); profile log folder 2445 files, newest session-1798123577.log.

Builds: npm run build rc=0 (t-02); cargo build --locked rc=0, log shows spatial-ide-shell compiled from D:\wt\twin2-1224\frontends\shell\src-tauri (t-03); build:measure rc=0 (t-04). Measure exe D:/wt-targets/applypan-v02-1223/release/spatial-ide-shell.exe, 72,720,384 bytes, sha256 f8f2b9279b88f8c3c42fb7d24e154424e6aecaf5fb5b0dbed3ca488d3c7e6e40. Porcelain empty after each.

R7a (base's candidateArmSession.ts, script s-02-r7a.sh; swap status showed that one file alone, t-05a): rc=1, "==== 3/5 PASS ====". Log t-05-r7a-broken-row-base-file.log, 2505 bytes, sha256 597ad0abccf4a8ab27de7ccd2d9b9afc4c998a231e0364ec9166abec9ffb4035. File put back by git checkout; HEAD 5615a541d and empty porcelain (t-05b). Checks (cut at "::" evidence): PASS (a) ProducerFailed with engine.wkb detail; PASS (b) status line is the failure sentence before the drag; FAIL (c) no second line for 8:8 within 60000ms; FAIL (d) 22 readings, 21 of them the complete sentence; at quiet "Showing all features in view. 20096 features loaded..."; PASS (e) fixture sha256 unchanged (90d39da7...4ff8).

R7b (head): rc=0, "==== 5/5 PASS ====". Log t-06-r7b-broken-row-head.log, 2348 bytes, sha256 261407ec1308e5e8e495a84ce86bef7b1097b975a499abb8b09d274addad5893. PASS (a) ProducerFailed engine.wkb; PASS (b) failure sentence before drag; PASS (c) a second terminal line names K from another stream, again ProducerFailed engine.wkb; PASS (d) 23 readings, 0 complete sentence, at quiet the failure sentence; PASS (e) sha256 unchanged.

R8, each once, each rc=0, no warm-up, no VOID:
- e2e:regression: all 16 steps PASS (A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'; NET' INFO). Log t-07-regression.log, 12,206 bytes, sha256 5ec76a4a9795aac3b6866ec1c49726975ae5581fd4d3490579840f8ad4139fd3. K7 read the sentence (verbatim): "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." K7 PASS, 15/15 notches, per-notch snapshot null.
- e2e:selection: "[selection] 18 PASS, 0 FAIL"; EXPORT-TODAY SKIP as its header says. Log t-08-selection.log, 14,516 bytes, sha256 3b4239e4ebbbb7c5527eca78c9d3ab62e66582e22f43ad77f6940ce36d08c004. It wrote bundle folders under D:/wt/twin2-1224/target/e2e-selection-out (git-ignored; porcelain stayed empty).
- e2e:open-fills-fit-view with the measure exe: "==== 4/4 PASS ====", (a) to (d) PASS. Log t-09-open-fills-fit-view.log, 2075 bytes, sha256 3767d2e0806892247d9878b3870fda699d364e04add07c7d06c7ff6f570b0fbe. Picture open-fills-fit-view-efl-1798140679090.png (in t-09-ofv-out-*). It printed times; none copied, no speed claimed.

What the runs do not show: none of the three beside is claimed to reach a failed tile; R7a/R7b cover one fixture on one machine, no timing, nothing on macOS/Linux.

Surprises: regression and selection leave their app running by design; stopped after copying outputs. Profile log folder gained 5 session logs (2445 to 2450), one per launch.

Copies right after each run: t-05-r7a-out-*, t-06-r7b-out-*, t-07-regression-out-*, t-08-selection-out-*, t-09-ofv-out-* (app.log, tauri.e2e.conf.json, render-trace json, measure-app.log, picture). app.log was 0 bytes after R7a.

Holds m-01..m-08 (npm build, cargo build, measure build, R7a, R7b, regression, selection, open-fills-fit-view); 16 floor lines, all above floor; every hold MACHINE_RELEASED; appfree.sh "app free after 0 s" each time.

Processes stopped (taskkill //T //F on roots): after regression cmd.exe 39592 (npx tauri dev --config D:\wt\twin2-1224\...\tauri.e2e.conf.json), node.exe 40708 (vite in D:\wt\twin2-1224), spatial-ide-shell.exe 44960 (D:/wt-targets/applypan-v02-1223\debug\spatial-ide-shell.exe), with their trees (node, cmd, esbuild, descendants); after selection cmd.exe 30548 (same tauri dev command) and its tree (31164, 57624 had already ended). Nothing of mine remained after R7a, R7b or the last suite. No bash.exe or powershell.exe touched.

Closing (t-10-after.txt): HEAD 5615a541d, empty porcelain, floor above both, no shell process, no listener on 5180/9223, the 9 fixtures' hashes and sizes identical to the opening. Largest log 14,516 bytes.

Choices: wrote s-01-check.sh and s-02-r7a.sh in t; R7a swap, run and restore are one script run inside the hold so the file is restored on any exit; fixture set taken from the suites' headers and constants; processes stopped right after each hold's release, not inside it.

Departures from the brief: the process stops came right after the hold's release and not inside it; the R7a swap/restore ran from a script as above. Nothing else.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-the-apps-suites-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (5623 bytes, sha256 298bb4a46800e56ce252954ba9d8cc7663182c437380e461dcb484ff1db92fd8). The five logs it names were hashed again and their last lines read: they are as it says.
