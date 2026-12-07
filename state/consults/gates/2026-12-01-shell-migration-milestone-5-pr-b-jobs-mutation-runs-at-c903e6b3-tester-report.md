# Milestone 5's PR B: four runs of `jobs` at c903e6b3, each under one mutation, the tester's report

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) ran under ADV-2026-11-30-24 item 4; it was dispatched as logged at 2026-11-30T23:27:05Z, and its message was received before 2026-11-30T23:36:49Z (date -u, the hold note). By the facts script, its records run from 2026-11-30T23:27:00Z to 2026-11-30T23:33:30Z, 49 on claude-sonnet-5-5; its calls: Bash 42, Read 8, Grep 2, Write 2, SubagentHandback 1; 21 of its calls name the main checkout only as the shell's starting folder, and 20 name only the fixtures folder under it, which its brief allowed. Sha256 of the message as filed: 89909976ac8ee3763fd18caffbbd8e0fb9280baa183f17acf22505da64ffbef8. Its words are the tester's.*

---

JOBS MUTATIONS: M1 failed at "J-E1: .residency-status is the owner's relinquished statement" (NOT at the predicted "the row and button.filter-cancel are gone", which PASSED); M2 failed at "J-E2: the row leaves when the prepare ends"; M3 failed at "J-E2: Cancel answers false: S-11 shows and Cancel is offered again (H4)"; M4 failed at "J-E1: .residency-status is the owner's relinquished statement"; worktree clean

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No override, no context handoff. No usage figures. Harness: all runs used the suite's own `node e2e/jobs.mjs` on the real tauri dev app over CDP. Every result below points to a log in D:/wt-data/m5b/mut-1201. Each log's line is copied from the log. Each measurement reached its assertion lines (all 7 steps ran in all 4 runs). Line numbers in the file names below are the mu-NN numbers.

Note for the advisor: M1 did not fail where predicted. With the Jobs Cancel a no-op, the scan row and button.filter-cancel still went away (the 7-step run shows this PASS), and only the relinquished-status step failed. Reading before this suite's step shows "Showing all 99 features in view", so the scan ended on its own instead of being cancelled. Recorded as it ended. M1 and M4 failed identically.

BEFORE STATE (mu-01-before.txt)
- HEAD c903e6b359c9877d22825530daf95a15ab8babc3, branch cut/shell-migration-milestone-5-pr-b, porcelain empty.
- df -m: C: 41645 MB available, D: 57753 MB available. C: is 685 MB over the 40960 floor.
- No spatial-ide-shell.exe running. LISTENING rows on 5180 and 9223: 0.
- Fixtures: slow-filter-scan.parquet 766186557 B, sha256 3fd819cb35aafa309c0c4c8452283ac4ccd5825f00d24894aa12d5ffc86f5ce5; 100k-happy-path.parquet 29933646 B, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- Newest three session logs: session-1796072590.log, session-1796071919.log, session-1796071690.log.
- e2e/out listing is in mu-01. tauri.e2e.conf.json has no top-level `build` key (it holds an `app.windows` section with additionalBrowserArgs ending `--remote-debugging-port=9223`). I printed the whole file instead.
- D:/wt-targets/m5b/debug exists. Newest spatial-ide-shell.exe there: 2026-11-30 18:05:40.
- Old-text counts: M1 1, M2 1, M3 1, M4 1 (M4 uses M1's old text).

mu-02-mutate.mjs: 2080 bytes, sha256 98606983532e323d63551b5d409a4024eae3fe5cdaa978589649b3cbf845f76a. Never changed after first use. The files mu-03, mu-06, mu-12 and mu-18 are the saved diffs (kept as written; the run logs are mu-04, mu-08, mu-14 and mu-20).

M1 (App.tsx)
- Diff (verbatim, one changed line): `-        "activity.jobs": <JobsTab jobs={jobsFrom(scanState, exportJobs, isScanInFlight)} scanLiveness={scanLivenessText(scanState)} onCancelScan={handleCancelScan} />,` / `+ ... onCancelScan={() => {}} />,`
- No warm-up (step lines appeared at the first start). Exit code 1.
- Hold and release lines: not captured for M1 (see departures).
- Log mu-04-jobs-M1.log, step lines, verbatim:
  - PASS  J-E1: the Jobs scan row shows S-8, and FilterPanel's Cancel stands  ::  "Loading the map's featuresCancel"
  - PASS  J-E1: the row and button.filter-cancel are gone  ::  row null, filter-cancel false
  - FAIL  J-E1: .residency-status is the owner's relinquished statement  ::  waited 20000ms for the relinquished statement; the last reading was {"scanRow":null,"exportRow":null,"exportCancel":null,"exportCancelDisabled":null,"notCancelled":null,"empty":"No map loading or export is running.","filterCancel":false,"residency":"Showing all 99 features in view","incomplete":false}
  - PASS  J-E1: .scan-incomplete stays absent over the settle window  ::  3000ms window, present false
  - PASS  J-E2: the export row shows S-9  ::  "Export interactive mapCancel"
  - PASS  J-E2: Cancel answers false: S-11 shows and Cancel is offered again (H4)  ::  {"scanRow":null,"exportRow":"Export interactive mapCancelNothing was cancelled.","exportCancel":"Cancel","exportCancelDisabled":false,"notCancelled":"Nothing was cancelled.","empty":null,"filterCancel":false,"residency":"Showing all 22692 features in view","incomplete":false}
  - PASS  J-E2: the row leaves when the prepare ends  ::  S-7 reads "No map loading or export is running."
  - Closing lines: "==== 6/7 PASS ====" and "FAILED: J-E1: .residency-status is the owner's relinquished statement". The log's first failing step is that status step. The log also holds a Node DEP0190 deprecation warning, which is harmless.
- Revert: sha256 1f06c2e566ddfc885eaa0e788d56e353b8d056dbd997dc0c79736cf0e1155cab equals HEAD's. Porcelain empty and diff 0 bytes.
- Step 4: C: 41644, D: 57753. No app running. 0 LISTENING rows on 5180 and 9223. No leftover m5b processes by command line (checked). e2e/out: only tauri.e2e.conf.json (rewritten 00:28:04) changed. app.log stayed 0 bytes and there is no app.err.log, so I saw no app.log or app.err.log content to quote. New session log session-1796081321.log, 96 lines (8149 B), copied to mu-05-session-session-1796081321.log. It holds 0 ` warn ` or ` error ` lines. The conf is copied as mu-05-out-tauri.e2e.conf.json.

M2 (App.tsx)
- Diff (verbatim): `-      setExportJobs((jobs) => jobs.filter((job) => job.id !== id));` / `+      void id; // MUTATION M2: the row is not removed`
- No warm-up. Exit code 1 (mu-10-rc-M2.txt).
- Hold: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:52188 also=bash.exe:34840 (commands started from now on inherit it; release when done)`. Release: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:52188 affinity=FF (cores 0-7)`.
- Log mu-08-jobs-M2.log: J-E1's four steps PASS (the status step reads "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded."). J-E2 "the export row shows S-9" PASS; "Cancel answers false: S-11 shows and Cancel is offered again (H4)" PASS (same JSON reading as M1's, with the export row holding "Nothing was cancelled."); then:
  - FAIL  J-E2: the row leaves when the prepare ends  ::  S-7 reads null
  - 6/7 PASS; FAILED: J-E2: the row leaves when the prepare ends. This is the predicted failing step.
- Revert sha256 matches HEAD. Porcelain empty, diff 0 bytes.
- Step 4: C: 41641, D: 57753. No app. 0 LISTENING rows on 5180/9223. No leftover m5b processes (checked after M2 in my next call). New session log session-1796081403.log, 86 lines, copied to mu-11-session-session-1796081403.log. It holds 0 warn or error lines. The conf is copied as mu-11-out-tauri.e2e.conf.json.

M3 (jobs.ts)
- Diff (verbatim): `-  if (!reached) applyState((previous) => (previous === "cancelling" ? "not-cancelled" : previous));` / `+  void reached; // MUTATION M3: no un-latch on false`
- No warm-up. Exit code 1.
- Hold: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:46284 also=bash.exe:46360 (commands started from now on inherit it; release when done)`. Release: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:46284 affinity=FF (cores 0-7)`.
- Log mu-14-jobs-M3.log: J-E1's four steps PASS (status reads "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded."). J-E2 "the export row shows S-9" PASS; then:
  - FAIL  J-E2: Cancel answers false: S-11 shows and Cancel is offered again (H4)  ::  {"scanRow":null,"exportRow":null,"exportCancel":null,"exportCancelDisabled":null,"notCancelled":null,"empty":"No map loading or export is running.","filterCancel":false,"residency":"Showing all 22692 features in view","incomplete":false}
  - PASS  J-E2: the row leaves when the prepare ends  ::  S-7 reads "No map loading or export is running."
  - 6/7 PASS; FAILED names the S-11 step. This is the predicted failing step. This reading shows the row was already gone at the check, as the suite's own step is built to see.
- Revert sha256 8e4ee8c36e6986da940416b7770fcbb46b07b067b385f9e5eaedf71d4e32df78 equals HEAD's. Porcelain empty, diff 0 bytes.
- Step 4: C: 41640, D: 57753. No app. 0 LISTENING rows. No leftover processes (checked at the start of my next call). New session log session-1796081471.log, 66 lines, copied to mu-17-session-session-1796081471.log. It holds 0 warn or error lines.

M4 (App.tsx)
- Diff (verbatim): `-  ... onCancelScan={handleCancelScan} />,` / `+  ... onCancelScan={() => applyScanEvent({ kind: "reset" })} />,`
- No warm-up. Exit code 1.
- Hold: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:63276 also=bash.exe:45188 (commands started from now on inherit it; release when done)`. Release: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:63276 affinity=FF (cores 0-7)`.
- Log mu-20-jobs-M4.log: same seven lines as M1 (same first failing step, J-E1 status, with the same reading "Showing all 99 features in view", and 6/7 PASS). Both the M1 and M4 runs saw the scan end before the cancel.
- Revert sha256 matches HEAD (1f06c2e5…cab). Porcelain empty, diff 0 bytes.
- Step 4: C: 41640, D: 57753. No app. 0 LISTENING rows. No leftover m5b processes. New session log session-1796081520.log, 92 lines (7925 B), copied to mu-23-session-session-1796081520.log. It holds 0 warn or error lines.

For the failed runs' app.err.log and app.log: e2e/out/app.log stayed 0 bytes and no app.err.log exists, so there are no last-40 lines to quote. The suite's own scratch store (a folder under the temp directory) was not opened, per the brief.

Pauses: none. D:/wt-data/port-1130/PAUSE was absent before each of the four runs, and I never created ACK.

STEP 6 STATE
- Fixtures unchanged: slow-filter-scan.parquet 766186557 B, sha256 3fd819cb35aafa309c0c4c8452283ac4ccd5825f00d24894aa12d5ffc86f5ce5; 100k-happy-path.parquet 29933646 B, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49. Both match the before state.
- HEAD c903e6b359c9877d22825530daf95a15ab8babc3; porcelain empty and diff empty (checked after M4's revert, 00:32:53 WEST).
- df -m: C: 41640 MB, D: 57753 MB.

DEPARTURES
1. The hold and release commands for M2, M3 and M4 had their stdout redirected to files (mu-07, mu-09, mu-13, mu-15, mu-19, mu-21), and the exit code was saved to mu-10, mu-16, mu-22 after release. This was to capture the lines the brief asked me to report. M1's hold line ran without redirect, and its hold and release lines were lost because the output went to the background task's output file, which I may not read. M1's hold was under the same shape (-Minutes 20, -MaxWaitMinutes 50). The only visible evidence is mu-04-rc-M1.txt (RC=1) and the log.
2. Because the hold shape was changed for M2–M4, the command is not byte-identical to the brief's shape. `exit $rc` still comes after release.
3. The suite sets LOCALAPPDATA to a scratch folder, but the app wrote its session logs to the real app log folder (session-17960813*, -1403, -1471, -1520), so those are the ones copied. I did not read the scratch folder, as the brief bars temp files.
4. Numbering: my files run mu-03.. in the order written (diff, run log, rc and so on), not mu-NN per mutation. M1's rc is mu-04-rc-M1.txt and its first copy is mu-05-*.
5. For M1 I did not run the leftover-process listing until after the revert; the listing was empty.
No stops. No Guardian refusal.
