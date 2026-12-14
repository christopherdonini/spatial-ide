# G-AD, the Part AD strings: the e2e series at 525fa076, the tester's report

*Filed by the custodian. The report of G-AD's e2e series at the build head 525fa076 (draft PR 412), in the piece's own port turn (the form's section 4.5): the debug build on a fresh build folder, then reopen and admission-remediation, one run each. By the facts script its first call was at 2026-12-14T15:27:03.787Z and its last at 2026-12-14T15:56:04.175Z, on claude-sonnet-5-5 alone, its calls Bash 36, SubagentHandback 1; of the calls the facts script lists as in the main checkout, 18 entries are by the shell's starting folder only, and its calls 7, 9, 35 and 36 name the fixtures folder manual-walkthrough under the main checkout's target, which the brief allowed it to read in place. Received before 2026-12-14T15:56:42Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9868 bytes, sha256 78c4a98aa6bfdc6cc6c329caa569ff2977075300ec9f15d41deccebbf9b70fff). The report has no REPORT PATH line: the brief told the tester to write no report file, and this path is the brief's. Nothing is changed.*

---

G-AD SERIES AT 525fa076: PASS; build rc 0; reopen PASS rc 0 (R4 PASS, E-CHANGED PASS, R9 PASS); admission PASS rc 0 (TEXTID-C1 PASS); warm-up none; audit line none printed; fixtures unchanged; worktree clean

Model and handoff: I observed myself as Sonnet 5.5 (from the environment note; I opened no file to confirm it). There was no model override and no context handoff. I have no usage figures.

Failure classes, as they apply to this harness:
- The harness uses the product's own interface. The debug exe and both e2e suites were launched as the README entries give them.
- Every result claim below points to a file in D:/wt-data/gad-e2e-1214. The brief's REPORT PATH is not written, since the brief says to write no report file.
- Every operator-facing line is quoted from this run's logs at this commit.
- Both suites ran to their summary lines, so each assertion was reached.

BEFORE (t-01-before.txt)
- HEAD was 525fa076fbcc25e18b0c53b1c45a5ac485150a9a and the porcelain was empty.
- df at the start: C: 44013 MB free, D: 240261 MB free.
- No spatial-ide-shell.exe was running, and 0 LISTENING rows on 5180 or 9223.
- Nine fixtures, sizes and sha256 recorded in t-01-before.txt. Examples: filter-zoned 409872 bytes, sha256 92ed800c…; slow-filter-scan 766186557 bytes, sha256 3fd819cb….
- e2e/out did not exist.
- The log folder held 2251 names by name only. Those names are listed in t-02-logs-before.txt.
- The newest file in dist was dated 2026-12-14 15:41:25.
- The PAUSE file never existed, so there was no pause and no ACK.

BUILD
- rc 0. `Finished dev profile [unoptimized + debuginfo] target(s) in 13m 26s`. The last lines were `Compiling spatial-engine v0.0.0 (D:\wt\gad\engine)` and `Compiling spatial-kernel v0.0.0 (D:\wt\gad\kernel)`, then that Finished line and `rc=0`. The full log is t-03-debugbuild.log.
- D:/wt-targets/gad/debug/spatial-ide-shell.exe is 92575232 bytes, dated 2026-12-14 16:50:07 (+0100).
- After the build: HEAD unchanged, porcelain empty, C: 44005 MB free, D: 233086 MB free.
- The hold waited behind another hold (`MACHINE_WAITING shared: turn of <m> held by pid …`, nine lines). That is expected load. Then `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:44196 …` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:44196 affinity=FF (cores 0-7)`.
- Hold files are m-03, m-04 and m-05. The reopen and admission holds each showed one MACHINE_HOLD and one MACHINE_RELEASED line, with no wait.

REOPEN (t-04-reopen.log, rc 0)
R1 through R10, E-CHANGED and E-REFUSED all PASS. Lines over 420 characters are cut with `…`, except the three you asked for whole.
- `[R1] PASS (5175ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there`
- `[R2] PASS (8627ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572`
- `[R3] PASS (83ms): saved into P through the hook; spatial://project/ad9674bb1cab084ce7a2e77a595bbe77; locators machine-recorded,project-relative`
- `[R4] PASS (17ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept`
- `[R5] PASS (5147ms): another file opened; the first handle's close_dataset row is at ok (▾ Console — 149 actions …` (cut)
- `[R6] PASS (4058ms): opened; the open_project request carries answer and relink null, outcome ok (…` (cut). It also says "filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit".
- `[R7] PASS (44ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged`
- `[R8] PASS (5487ms): P's handle closed (…` (cut). It also says "Q (a hand copy of P) gave S8 with its text; the same choice opened it … folders.json lists both folders".
- `[R9] PASS (10715ms): P2's handle closed (▾ Console — 195 actions (1211 dropped: 1211 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 12 entries after it); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project`
- `[R10] PASS (10938ms): P3's handle closed (…` (cut). It also says "refused as skp.project_target_unresolvable with the re-link choice shown; the re-link slot's file opened the project".
- `[E-CHANGED] PASS (10906ms): F4's predecessor handle closed (▾ Console — 235 actions (2111 dropped: 2111 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 10 entries after it); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The project opened with the current data. The data differs from what the project recorded when it was saved. File differences: mtime."]`
- `[E-REFUSED] PASS (12128ms): R's handle closed (…` (cut). It also says "the strip's code skp.filter_unknown_column", the not-applied line, "and no Applied line", and "after Clear neither line, and 71600 non-background pixels".
- The log has a Summary block, but it carries no single total line. It ends with `Full console ledger: D:\wt\gad\frontends\shell\e2e\out\reopen-console-ledger-1797263612148.json` and `rc=0`.

ADMISSION (t-10-admission.log, rc 0)
All 13 steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', TEXTID', TEXTID-C1, DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST' and OVERBOUND'. That is 14 names, all PASS. The others are cut here.
- TEXTID-C1 whole, verbatim: `TEXTID-C1         PASS          (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}, refused as engine.identity_unusable with identity_source mapped:id, R-ENG beside it and no choice offered`
- The log's last lines are `Full render-trace ledger: D:\wt\gad\frontends\shell\e2e\out\admission-remediation-render-trace-1797263709436.json`, `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.` and `rc=0`.
- The suite left the app running, as its README says. I stopped it as described below.

AUDIT LOG
Neither suite printed a line naming an audit log, so I have none to quote. The value I set was D:/wt-data/gad-e2e-1214/audit/publish.jsonl. The audit folder is empty. No line named a file under the profile.

APP.LOG
e2e/out/app.log was created by the run at 16:50:25 and has 0 bytes. It was 0 bytes after reopen and after admission (copies t-06 and t-13). No ` warn ` or ` error ` lines exist.

STORES
- Each suite said its store was "kept", but the scratch stores and folders were gone from tmp afterwards. tmp holds only node-compile-cache, so there are no store files and no store line counts.
- The stores were named D:\wt-data\gad-e2e-1214\tmp\spatial-reopen-egQegO and D:\wt-data\gad-e2e-1214\tmp\spatial-textid-store-4672yp.

LOG FOLDER (by name only)
- Two new names appeared: session-1797263535.log (reopen launch) and session-1797263637.log (admission launch).
- Nothing was opened or removed. Listings are in t-02, t-09 and t-16.

PROCESSES STOPPED
- Before stopping, I listed the admission tree by name and pid:
  - cmd.exe 73496, node.exe 60820, cmd.exe 51884, node.exe 81088 and node.exe 62504;
  - esbuild.exe 65924 and spatial-ide-shell.exe 58340 (its parent 15528 was a different tree, so I ran taskkill on 58340 separately).
- `taskkill //T //F //PID 73496` ended the whole tree, with 19 SUCCESS lines. The second call, on 58340, said "not found" because the first had already ended it. The output is in t-11-killed.txt.
- After that no matching process and no spatial-ide-shell.exe remained.
- The reopen run left nothing behind.

STEP 7 AND STEP 8
- After reopen: C: 43988 MB free, D: 232992 MB free; 0 shell processes; 0 LISTENING rows.
- After admission: C: 43982 MB free, D: 232986 MB free; 0 LISTENING rows.
- The fixture diff of sorted size and sha256 lists was empty, so the fixtures are unchanged (t-18 before, t-17 after).
- HEAD is still 525fa076 and the porcelain is empty.
- The newest file in dist is still 2026-12-14 15:41:25, equal to step 1, so no build wrote there.
- Nothing was removed. The target D:/wt-targets/gad and tmp are left in place.

FILES I WROTE (all under D:/wt-data/gad-e2e-1214)
- t-01-before.txt, t-02-logs-before.txt, t-03-debugbuild.log, t-04-reopen.log, t-05-after-reopen.txt
- t-06-out-app.log, t-07-out-reopen-console-ledger.json, t-08-out-tauri.e2e.conf.json, t-09-logs-after-reopen.txt
- t-10-admission.log, t-11-killed.txt, t-12-after-admission.txt, t-13-out-app.log, t-14-out-tauri.e2e.conf.json
- t-15-out-render-trace.json, t-16-newlogs.txt, t-17-fx-after.txt, t-18-fx-before.txt
- m-03-hold.txt, m-04-hold.txt, m-05-hold.txt
- the folders tmp and audit.

The suites themselves wrote e2e/out under D:/wt/gad/frontends/shell: app.log, tauri.e2e.conf.json and the two ledgers. These are untracked-ignored, and porcelain stayed empty.

DEPARTURES
- I did not take a time-ordered listing of the log folder before each launch. I took one before the build and one after reopen, and the final diff covers both launches.
- The step 7 listing of the log folder after admission was only the final diff against the start. It was not taken separately.
- The step 1 PAUSE check and the tasklist and port checks before each launch were made but not all saved to files. They are only in my run.
- File numbering skips: there is no t-NN-reopen.log or t-NN-admission.log in the brief's NN pattern. They are t-04-reopen.log and t-10-admission.log.
- I used a short foreground `sleep 3` inside the process-check call after the taskkill. It was not a wait for a run.

No call was refused.
