# PR 369: the tester's report, second part: M-RD8 at 8fc701bd, TEXTID-C1 failed at (5) as declared, the other 13 steps green

*Filed by the custodian. The report of the tester (Sonnet) on M-RD8 at the port at 8fc701bd, alone and once, under ADV-2026-12-10-40, the second part of the report on E-R1 and M-RD8; by the facts script its first call was at 2026-12-10T22:48:00.364Z and its last at 2026-12-10T22:51:35.533Z, on claude-sonnet-5-5 alone, its calls Bash 36, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 4 entries the script lists as commands into the main checkout are its reads of the fixtures' names and sha256 under target/fixtures/manual-walkthrough, which its brief allows. Received before 2026-12-10T22:52:29Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14808 bytes, sha256 83a4ca7b0666a1880d793ddb29ef91e6a2efd205e8587e2c3f986587134bbfa6). Nothing is changed. The facts script counts most calls twice (ledger 1210k). The first part is `state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-e-r1-and-m-rd8-at-8fc701bd-tester-report.md`.*

---

C1 M-RD8 AT 8fc701bd: TEXTID-C1 failed at (5) as declared, (1) to (4) passed; exe reused

Model: I observed myself as Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No model override and no context handoff. Usage figures: none at hand.

Four failure classes, as they apply to this harness:
- Interface: the run used the product's own `npm run e2e:admission` launch. It started the real app and drove it through CDP on port 9223.
- Result claims: every claim below points to a file in D:/wt-data/c1rd/mrd8-1210/er, named in this report.
- Operator-facing lines: the step lines below are byte-copied from this commit's log. No older results file was reused.
- Assertion reached: the declared failure is the suite's own assertion at (5), not a setup error. The log contains the declared line at (5).
- Caveat: no step-by-step lines for (1) to (4) are printed. I infer that they passed because the suite is sequential and failed at (5). The log gives only the line `[TEXTID-C1] FAIL (2059ms)`. It does not list sub-steps (1) to (4) separately.

## M-RD8
- Command (written out, from D:/wt/c1rd/frontends/shell): `CARGO_TARGET_DIR=D:/wt/c1rd/target TMP=D:/wt-data/c1rd/mrd8-1210/tmp TEMP=D:/wt-data/c1rd/mrd8-1210/tmp timeout 2400 npm run e2e:admission > .../er/er-05-admission-MRD8.log 2>&1`. It ran inside the shared hold (-Minutes 30), in the shape the brief gave.
- Exit code: 1. The suite ran to its summary and printed the line saying it left the app running on CDP port 9223.
- Hold lines (verbatim, in m-05-hold.txt):
  - `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:80776 also=bash.exe:81624 (commands started from now on inherit it; release when done)`
  - `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:80776 affinity=FF (cores 0-7)`
- Launch note: the log shows the store folder D:\wt-data\c1rd\mrd8-1210\tmp\spatial-textid-store-747hQq (kept). It shows the mount-readiness gate passing after 2195ms.
- The log has no cargo "Compiling" or "Finished" line (count 0), and the exe's sha256, size and time are unchanged. So the exe was reused, not rebuilt.
- Step lines, verbatim, with the cut applied at about 420 characters. The `[...]` prefix is the suite's own, and the first three numbers are timings:
  - ASSERT' PASS (5495ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-10T22:49:13Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
  - PASTED' PASS (5190ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
  - AXISTRAP' PASS (88ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
  - NODEF' PASS (35ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
  - MAP' PASS (10287ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
  - DECLARE-SESSION' PASS (5334ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
  - TEXTID' PASS (16845ms): (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the choice …
  - **TEXTID-C1 FAIL (2059ms): `TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of `id``**. The log has this line twice, as the live line and in the summary table. The summary row reads `TEXTID-C1         FAIL          TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of ` followed by `id` in backticks.
  - DUPKEY' PASS (199ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
  - BOTHNEEDED' PASS (11246ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
  - CONFLICT' PASS (42ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
  - CANCELOPEN' PASS (491ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
  - NOPERSIST' PASS (35ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
  - OVERBOUND' PASS (1658ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
- Closing lines of the log, verbatim:
  - `Full render-trace ledger: D:\wt\c1rd\frontends\shell\e2e\out\admission-remediation-render-trace-1796943012102.json`
  - `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.`
- Mutation script er-02-mutate.mjs: 1439 bytes, sha256 `dad6ff17dcd2bcbcb2f4127d158b14a468d4c1d70ac1f28455524eb5e52f3653`. It was written and printed before its first use and not changed after.
- Diff, verbatim (saved as er-04-mutation.diff):
```
diff --git a/frontends/shell/src/admission/AdmissionPanel.tsx b/frontends/shell/src/admission/AdmissionPanel.tsx
index 3caaaeeb..cbec2016 100644
--- a/frontends/shell/src/admission/AdmissionPanel.tsx
+++ b/frontends/shell/src/admission/AdmissionPanel.tsx
@@ -226,7 +226,7 @@ export function rowPositionOffer(state: State): RowPositionOffer | null {
   if (state.kind !== "refused") return null;
   if (state.refusal.code !== "engine.identity_unusable") return null;
   if (fieldValue(state.refusal, "column") !== "id") return null;
-  if (fieldValue(state.refusal, "identity_source") !== "file:id") return null;
+  if (false && fieldValue(state.refusal, "identity_source") !== "file:id") return null;
   if (state.options.identity) return null;
   if (state.options.setAsideFileId !== undefined) return null;
   return { path: state.path, options: state.options };
```
- app.err.log does not exist in frontends/shell/e2e/out. app.log is 0 bytes (modified Dec 1, unchanged by this run), so it has no last 40 lines to report.
- Overlay: sha256 `71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094`, 305 bytes. The sha256 and size are unchanged from step 1. Its time moved from 23:40:12 to 23:49:02 (+0100) because the suite rewrote it.
- Exe: sha256 `fd730e9b5b4968a3a7e2d252da5a4d9120463f0734a3a9027378798274e7f78e`, 91893248 bytes, 2026-12-10 23:25:10.766481100 +0100. All three are unchanged, matching the ref file. Reused.
- Revert: `node er-02-mutate.mjs revert` printed "reverted; matches HEAD: true" with rc 0. Afterwards the porcelain printed nothing and `git diff` was empty (0 bytes).

## Process check (script er-00-proc.ps1: Get-CimInstance Win32_Process, image names holding `spatial`, executables under D:/wt/c1rd/target, and `spatial-ide-shell.exe` by name)
- Step 1 (22:48:23Z): nothing found. No spatial-ide-shell.exe, no executable under D:/wt/c1rd/target, 0 LISTENING rows on 5180 or 9223. No test binary of another worktree was seen.
- Step 3 (22:48:45Z): the same, nothing found, 0 LISTENING rows.
- Step 5, while the run's leftovers were present (22:50:19Z): the listing showed only my own launch's processes, all created after 22:48:53Z.
  - cmd.exe 49800 and 1736, and node.exe 44112, 56272 and 68496 (vite).
  - esbuild.exe 20224 and spatial-ide-shell.exe 11512.
  - Port 9223 was LISTENING under pid 25540, and [::1]:5180 under pid 68496 (vite).
  - Pid 25540 was not in my list of named leftovers. After the stops, neither port had a listener.
- Step 5, at the run's end (after the stops): the listing was empty, 0 LISTENING rows.
- No test binary of another worktree was found at any check, so none is logged.
- Pre-existing msedgewebview2.exe processes (created 2026-12-09 about 20:48Z, pids 27556, 77420, 6768, 20744, 44088 and 83824) were in the wider listing of step 5. They are not mine and I did not touch them.
- A listing of the other kind the brief lets me list by name (Name, ProcessId, ExecutablePath only) never needed logging of another project's lines. I read none.

## Steps 1 to 7
All files are in D:/wt-data/c1rd/mrd8-1210/er.
1. **Before** (22:48:23Z, er-01-before.txt, with the state script er-00-state.sh and process script er-00-proc.ps1). Before it ran I checked HEAD = H, porcelain empty, and both node_modules folders present. I then made the er and tmp folders.
   - HEAD = H and porcelain empty (0 lines).
   - df -m: C: 47020 MB free, D: 35996 MB free.
   - The exe's sha256, size and time are the same as the ref file.
   - viewer-asset-hashes.json and NOTICE.txt both exist.
   - 28 fixture files, FIXTURES-SAME against the list (fx-01.txt).
   - 2035 session-*.log files, listed in sess-before.txt.
   - e2e/out listing and overlay hash recorded in the file.
   - Old text count was 1. PAUSE did not exist.
2. **Mutation script** (size and sha256 above). PAUSE did not exist, so there was no ACK and no pause. No pause occurred.
3. **Re-check** (22:48:45Z, er-03-recheck.txt, a call of its own). All of its checks passed: same HEAD and porcelain, nothing found, exe unchanged, fixtures the same, C: 47020 MB, D: 35996 MB. The noted time is 22:48:53Z.
4. **Apply** (22:48:56Z, a call of its own). rc 0, saved original sha `d4aad4c0b428e02b2516c7d0294b029ea3a3591eb3bcacbf729ebe916c80e9a0`; the diff is in er-04-mutation.diff.
5. **Suite once**, launched in the hold in the background at about 22:48:57Z, with exit code 1. The log is er-05-admission-MRD8.log (43 lines), the hold lines are in m-05-hold.txt. The run ended at the declared line.
6. **Leftovers** (22:50:19Z to 22:50:31Z): the log ended with the line that it left the app running, so I stopped the leftovers at once (list below, er-06-stopped.txt). New files copied: er-07-out-admission-remediation-render-trace-1796943012102.json, er-07-out-tauri.e2e.conf.json, er-07-session-session-1796942950.log. Revert done in a call of its own.
7. **After all** (22:50:48Z, er-09-after.txt):
   - HEAD = H, porcelain empty.
   - df -m: C: 47019 MB free, D: 35985 MB free.
   - The fixtures list is identical (diff of fx-01.txt and fx-09.txt is empty).
   - The tmp folder holds one top-level folder, `node-compile-cache`.
   - Note: the store folder named in the log (spatial-textid-store-747hQq) is not there. I do not know why it is gone from tmp, although the log says "(kept)".
   - The disk figures never fell below the floors (C: 40,960 MB, D: 30,720 MB) at any boundary.

## Session log
- New session log: `session-1796942950.log` (copied as er-07-session-session-1796942950.log). It has 1514 lines. It has no lines with ` warn ` or ` error `.
- Count of new session-*.log files: 1. Nothing was moved or deleted in the app's log folder.

## Process stopped, pauses, files read, departures
- **Stopped** (all my own launch's, all created after 22:48:53Z, all with a command line holding wt\c1rd or wt/c1rd; names qualify):
  - spatial-ide-shell.exe pid 11512, created 22:49:10Z, command line `"D:/wt/c1rd/target\debug\spatial-ide-shell.exe"`.
  - node.exe pid 68496 (vite), created 22:49:05Z.
  - node.exe pid 56272 (tauri.js dev --config ...e2e.conf.json), created 22:49:04Z.
  - node.exe pid 44112 (npx-cli.js tauri dev ...), created 22:49:02Z.
  - cmd.exe pid 1736 (created 22:49:04Z) and pid 49800 (created 22:49:02Z), whose command lines are `/d /s /c tauri dev --config D:\wt\c1rd\frontends\shell\e2e\out\tauri.e2e.conf.json` and the `npx` variant. Both had already gone when I came to stop them ("not found").
  - esbuild.exe pid 20224 (created 22:49:06Z) is not a name on the brief's list, so I did not stop it. It had gone on its own after the others ended.
- **Pauses:** none. PAUSE never existed. I did not write ACK.
- **Read:** the ref file D:/wt-data/c1rd/mrd8-1210-ref.txt (whole), D:/wt-data/m5a-series2-ref/fixtures-first-part.txt (whole), the fixtures folder (names and sha256 only), the app's logs folder (names and the one new session log), the e2e/out folder, and the logs and files of my own er folder. I did not read the e2e README, the comment above stepTextidC1, the app's real store, D:/wt/sit-v02, any transcript or any OS temp file. I read the process listing only for names, pids, creation times and command lines of my own launch.
- **Departures from the brief:**
  1. The brief says the run's store is under tmp and I would list "the names, and only the names" of tmp. The one folder there is `node-compile-cache`. The store the log names is gone, and I did not look for it.
  2. For the stops I used `taskkill //PID <pid> //F` one pid at a time, no `/T`. Two cmd.exe pids were already gone.
  3. The `left-NN.txt` wait loop was not run, since the log ended with the "left the app running" line.
  4. For the process check I ran Get-CimInstance with an extra filter by creation time at step 5, and the check at step 5 listed command lines of my own launch (the brief reads Name, ProcessId and ExecutablePath for the check itself; command lines were read for my own launch's leftovers only, under rule step 6).
  5. Nothing in git was written. The mutation script wrote the file and wrote it back; the revert was verified.
- No build, no cargo command, nothing installed, no other e2e suite and no watcher were run.

REPORT PATH: state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-m-rd8-at-8fc701bd-tester-report.md

No call was refused.
