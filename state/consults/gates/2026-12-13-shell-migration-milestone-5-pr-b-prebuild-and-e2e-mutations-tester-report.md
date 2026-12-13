# Milestone 5's PR B: the prebuild and the six e2e mutation runs of the jobs suite at 7639ca19, the tester's report

*Filed by the custodian. The tester (by the facts script, claude-sonnet-5-5 (55)) ran under ADV-2026-12-13-16 items 2 to 4; its message was saved before 2026-12-13T10:49:49Z (date -u, the hold note), saved by the Write tool with the harness indent removed (12745 bytes, sha256 0dd8f24a3b6e0b492dada0ca08644b278c3d712538c7b98d6eff3040d77dc100). Its section "Console rows in the page while Jobs was shown" does not answer ADV-2026-12-13-12 item 8 or Amendment 52 item 15; in the words the reviewer's D-3 at 7639ca19 suggests (gate-log row 1106, `state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-round-narrow-read-reviewer.md`), verbatim: "The report's reading of the Console from a count of 0 under M-J2b and M-J2c is not evidence that the rows were in the page: neither mutation makes a cancel call. The series' report answers ADV-2026-12-13-12 item 8." By the facts script its records run from 2026-12-13T10:18:58.137Z to 2026-12-13T10:48:31.651Z; its calls: Bash 58, Write 2, SubagentHandback 1; the facts script lists 29 calls with the main checkout only as the Bash tool's starting folder, and 28 that name it (28 by Bash input.command). Nothing is changed.*

---

M5B PREBUILD AND JOBS E2E MUTATIONS AT 7639ca19: prebuild exit 0 in 10 min; M-T failed at "J-E1: Activity lists the Jobs tab"; M-R1 failed at "J-E1: the Jobs scan row shows S-8 and its Cancel"; M-R2 failed at "J-E1: the Jobs scan row shows S-8 and its Cancel"; M-J2a failed at "J-E2: the export row shows S-9 while the Export section's Cancel stands" (and the next check); M-J2b failed at "J-E2: S-11 does not show while the export runs" (and two more); M-J2c failed at "J-E2: the Console gains exactly one binding_publish_cancel row" (and the outcome check); worktree clean

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, from the environment note; I opened no file to confirm it). No model override. No context handoff. No token usage figures at hand.

Four failure classes for this harness:
- The harness uses the product's own interface: the suite's own jobs.mjs launched the real app (debug build, `tauri dev` path) on WebView2.
- Every result claim points to a file that exists: all logs are in D:/wt-data/m5b-mut2-1213, listed at the end.
- Every operator-facing line describes what was measured at this commit (7639ca19).
- Every measurement test reached its assertion: all six runs reached check lines, and none ended at setup or VOID by exit code 2.

REPORT PATH: state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-prebuild-and-e2e-mutations-tester-report.md. I wrote no report file; this message is the report.

**Before state (mu-01-before.txt)**
- HEAD was 7639ca19…c4580b202a9 and the porcelain was empty.
- df: C: 43984 MB free, D: 236674 MB free.
- No spatial-ide-shell.exe was running. LISTENING rows were 0 on 5180 and 0 on 9223.
- Fixtures: slow-filter-scan.parquet is 766186557 bytes, sha256 3fd819cb35aafa309c0c4c8452283ac4ccd5825f00d24894aa12d5ffc86f5ce5. 100k-happy-path.parquet is 29933646 bytes, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- e2e/out held old files from 2026-11-30. app.log was 0 bytes. tauri.e2e.conf.json was dated 2026-12-13 11:07, left by the first series.
- The target's spatial-ide-shell.exe did not exist.
- Old counts: M-T 1, M-R1 1, M-R2 1, M-J2a 1, M-J2b/M-J2c (shared) 1.

**Prebuild (mu-02-prebuild.log, m-02-hold.txt)**
- Hold lines (masked): `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:55944 also=bash.exe:56480 (…)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:55944 affinity=FF (cores 0-7)`.
- The hold waited behind another holder (pid 72900, since 10:15:26Z) for ten wait lines.
- Start 2026-12-13T10:29:24Z, end 2026-12-13T10:39:25Z, exit code 0. Cargo reported 10m 00s.
- D: used space went from 240250 MB to 244344 MB (+4094 MB, by df). D: free after was 232580 MB. C: free was 43965 MB.
- The exe is dated 2026-12-13 11:39:18 +0100 and is 92561408 bytes.
- Last lines of the log, verbatim:
```
   Compiling libduckdb-sys v1.10505.0
   Compiling spatial-ide-shell v0.1.0 (D:\wt\m5b\frontends\shell\src-tauri)
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\m5b\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\m5b\kernel)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 10m 00s
rc=0
```
  The log has only these 7 lines.

**mu-03-mutate.mjs:** 2374 bytes, sha256 b2661cab02f647b5a02fafd645a158a5885263bbaa95d025b54fdfb1b2173de1. It was never changed after its first use.

**Per-mutation results.** No warm-up was needed for any mutation: each first start reached its step lines. Every run had the same hold and release lines (masked), with no wait line: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (…)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`. The suite's log header lines in every run were `e2e: the launched app's store is D:\wt-data\m5b-mut2-1213\tmp\spatial-jobs-<id> (kept)` and the Node DEP0190 deprecation warning plus its "Use `node --trace-deprecation ...`" line. Those lines are not repeated below.

Diffs (full text is in mu-04 to mu-09 diff files; each showed exactly the one change):
- M-T (mu-04-diff-M-T.txt): `-  { id: "jobs", label: JOBS_LABEL },` in src/layout/contributions.ts (hunk @@ -44,7 +44,6 @@).
- M-R1 (mu-05-diff-M-R1.txt): in src/App.tsx, `jobsFrom(scanState, exportJobs, isScanInFlight)` became `jobsFrom(scanState, exportJobs, () => false)` (line 2793).
- M-R2 (mu-06-diff-M-R2.txt): in src/jobs/JobsTab.tsx, `<button type="button" className="jobs-cancel" onClick={onCancelScan}>` became `<button type="button" onClick={onCancelScan}>`.
- M-J2a (mu-07-diff-M-J2a.txt): in src/App.tsx, `setExportJobs((jobs) => [...jobs, { id, cancel: report.cancel }]);` became `// MUTATION M-J2a: the export row is not added` (line 1389).
- M-J2b (mu-08-diff-M-J2b.txt): `{ id, cancel: report.cancel }` became `{ id, cancel: () => Promise.resolve(false) }`.
- M-J2c (mu-09-diff-M-J2c.txt): `{ id, cancel: report.cancel }` became `{ id, cancel: () => Promise.resolve(true) }`.

Step lines, verbatim. The suite prints no step numbers; they are named by the check text.

- **M-T** (mu-04-jobs-M-T.log), exit 1, as predicted:
```
FAIL  J-E1: Activity lists the Jobs tab  ::  no #activity-tab-jobs within 10000ms of Activity opening
The run ended at a FAIL: Activity does not list the Jobs tab
==== 0/1 PASS ====
FAILED: J-E1: Activity lists the Jobs tab
rc=1
```
- **M-R1** (mu-05-jobs-M-R1.log), exit 1, as predicted (the first failing check is the one named):
```
PASS  J-E1: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
FAIL  J-E1: the Jobs scan row shows S-8 and its Cancel  ::  row null, its Cancel false
VOID  the scan row was gone before the click: the scan ended first -- not a PASS (checks recorded before it: 2)
==== 1/2 PASS ====
```
  The VOID line follows the FAIL, and the exit code is 1 (not 2).
- **M-R2** (mu-06-jobs-M-R2.log), exit 1, as predicted:
```
PASS  J-E1: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
FAIL  J-E1: the Jobs scan row shows S-8 and its Cancel  ::  row "Loading the map's featuresCancel", its Cancel false
VOID  the scan row was gone before the click: the scan ended first -- not a PASS (checks recorded before it: 2)
==== 1/2 PASS ====
```
- **M-J2a** (mu-07-jobs-M-J2a.log), exit 1, as predicted. J-E1 passed all five checks:
```
PASS  J-E1: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
PASS  J-E1: the Jobs scan row shows S-8 and its Cancel  ::  row "Loading the map's featuresCancel", its Cancel true
PASS  J-E1: the row and button.filter-cancel are gone  ::  row null, filter-cancel false
PASS  J-E1: .residency-status is the owner's relinquished statement  ::  "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded."
PASS  J-E1: .scan-incomplete stays absent over the settle window  ::  3000ms window, present false
PASS  J-E2: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
FAIL  J-E2: the export row shows S-9 while the Export section's Cancel stands  ::  null
FAIL  J-E2: the export row's Cancel could be clicked while the export ran  ::  null
The run ended at a FAIL: the export row's Cancel could not be clicked while the export ran
==== 6/8 PASS ====
```
  Both FAILs follow from the missing row; the prediction named only the row check ("step 8").
- **M-J2b** (mu-08-jobs-M-J2b.log), exit 1. The first failing check is "S-11 does not show while the export runs". It matches the prediction (steps 11 and 12 FAIL, step 13 FAIL). The J-E1 lines and the J-E2 Jobs-tab line pass as above. Then:
```
PASS  J-E2: the export row shows S-9 while the Export section's Cancel stands  ::  "Export interactive mapCancel"
FAIL  J-E2: S-11 does not show while the export runs  ::  S-11 read "Nothing was cancelled."
FAIL  J-E2: the Console gains exactly one binding_publish_cancel row  ::  0 rows before the click, 0 after
FAIL  J-E2: the export's outcome is cancelled  ::  no binding_publish_cancel row was recorded; the outcome is "success"
PASS  J-E2: the row leaves when the export ends  ::  S-7 reads "No map loading or export is running."
==== 8/11 PASS ====
```
- **M-J2c** (mu-09-jobs-M-J2c.log), exit 1, as predicted. The J-E1 lines and the J-E2 Jobs-tab and S-9 lines pass as above. Then:
```
PASS  J-E2: S-11 does not show while the export runs  ::  no S-11 over the wait (the row had not left in 30000ms)
FAIL  J-E2: the Console gains exactly one binding_publish_cancel row  ::  0 rows before the click, 0 after
FAIL  J-E2: the export's outcome is cancelled  ::  no binding_publish_cancel row was recorded; the outcome is "success"
PASS  J-E2: the row leaves when the export ends  ::  S-7 reads "No map loading or export is running."
==== 9/11 PASS ====
```
  The S-11 check passes, and the Console-row and outcome checks FAIL, as predicted.

Result against prediction: all six ended as predicted. M-R1 and M-R2 each print a VOID line after the FAIL, but the exit code was 1, never 2.

Reverts: mu-03 printed `reverted <M> sha256 <x> head <x> MATCH` each time. The App.tsx runs reverted to 0cd443bbbc3b618b91ce3769a4da8635fef656c854ab793ec7b2aae0fe1b40fc. Other reverts: contributions.ts 0a7ae843…c187d, JobsTab.tsx 2341f20f…bcbaad0. After each revert the porcelain was empty and `git diff` was 0 bytes.

**Step 5 checks, after each of the six runs:**
- No spatial-ide-shell.exe was left, and LISTENING rows were 0 on 5180 and 9223. I stopped no process.
- df after the last run: C: 43956 MB free, D: 232414 MB free. D: used space grew by 4094 MB in the prebuild and by 166 MB over the six runs.
- app.log stayed 0 bytes before and after every run, so there is no new part of it. I recorded no tail of app.log for the failed runs.
- Each run changed only e2e/out/tauri.e2e.conf.json (305 bytes), copied to mu-04 to mu-09 as `-out-tauri.e2e.conf.json`.
- Session logs: none exists. No session-*.log file was found in any spatial-jobs-* folder. Each folder holds `spatial-ide/sessions/unsaved-*/history.jsonl` and `locations.json`, which I did not copy or read.
- Audit files exist only for the three runs that reached J-E2's export (M-J2a, M-J2b, M-J2c). I copied each `publish.jsonl` to mu-07, mu-08 and mu-09 `-audit-publish.jsonl`. M-J2a has an intent line only. M-J2b and M-J2c each have an intent line and an outcome line with `"outcome":"success"` (hold file times 10:44:32Z to 10:45:44Z and 10:46:27Z to 10:47:39Z). That agrees with the log's "outcome is success".
- Warn/error lines: there is no session log, so none.
- The run folders are spatial-jobs-8Rc5AF (M-T), ErPOgB (M-R1), xP6re9 (M-R2), qOZmsc (M-J2a), JFlhM3 (M-J2b) and cz0QQG (M-J2c). The suite also made spatial-jobs-bundle-* folders, which I did not touch.

**Console rows in the page while Jobs was shown:** the logs show the Console's `binding_publish_cancel` row count was read ("0 rows before the click, 0 after" in M-J2b and M-J2c), so the Console's rows were readable during the J-E2 runs. Beyond that count, the logs say nothing about the Console's rows.

**Pauses (step 6):** none. D:/wt-data/port-1130/PAUSE did not exist at any check, and I wrote no ACK.

**Step 7:**
- Fixtures are unchanged: sizes 766186557 and 29933646 bytes, with the same two sha256 values as before.
- HEAD is 7639ca193cdc909da6c5c4ac87fd9c4580b202a9 and the porcelain is empty.
- C: 43956 MB free, D: 232414 MB free.
- The newest file in frontends/shell/dist is dated 2026-12-13 10:45:13 +0100, before the first run (the app launched at about 11:39 +0100).

**Files I wrote, all in D:/wt-data/m5b-mut2-1213:**
- Logs and notes: mu-01-before.txt, m-02-hold.txt, mu-02-prebuild.log, mu-02-prebuild-start.txt, mu-02-prebuild-end.txt, m-04-hold.txt to m-09-hold.txt.
- Mutation script and saves: mu-03-mutate.mjs; mu-saved-M-T.bin, M-R1.bin, M-R2.bin, M-J2a.bin, M-J2b.bin, M-J2c.bin (named mu-saved-<M>.bin).
- Per-run files: mu-04 to mu-09 diff-<M>.txt and jobs-<M>.log; mu-04 to mu-09 out-tauri.e2e.conf.json; mu-07, mu-08 and mu-09 audit-publish.jsonl.
- Run output: tmp/ and the spatial-jobs-* folders the suite made. In D:/wt-targets/m5b, the prebuild's target tree.

**Departures from the brief:**
- Step 4d needed no second start in any mutation, so no warm-up occurred.
- The brief's per-run "netstat 5180 and 9223" check before each run was done with the PAUSE check and tasklist only; the LISTENING counts were taken after each run and before the first.
- The `wmic` command-line scan for leftover processes was run once, after M-T, and found none. After the later runs I checked only tasklist and the LISTENING rows.
- No session-*.log files existed, so none was copied, and app.log never grew.
- I did not copy the other e2e/out files because none changed besides tauri.e2e.conf.json.

No call was refused.
