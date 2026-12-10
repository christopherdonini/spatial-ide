# text-id-reopen-with-a-recorded-declaration (C1): E-R1 at f7770e1a, with M-RD8, the tester's report

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T00:42:01Z. Its first hand-back was an in-progress note sent by mistake, so the harness refused its final one; the custodian asked for the report by message, and it was received before 2026-12-01T01:20:49Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T00:41:53Z to 2026-12-01T01:18:33Z, 77 on claude-sonnet-5-5; its calls: Bash 66, Read 6, Grep 4, Write 4, SubagentHandback 5, Edit 2; 33 of its calls name the main checkout only as the shell's starting folder, and 4 name only the fixtures folder under it, which its brief allowed. Sha256 of the message as filed: 0eef06d35c7df8b29407aa716a229c1afca54f015c97b4133a9231b1ca8ef47b. Its words are the tester's.*

---

C1 E-R1: admission 14/14 green, TEXTID-C1 PASS (on the rerun after one warm start); M-RD8 TEXTID-C1 failed at "TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of `id`"; worktree clean; fixtures unchanged

Model: Sonnet 5.5, no override, no handoff. LOGDIR = D:/wt-data/c1rd/er1-1201 (files er-NN-...). Names masked: <user>, <profile>, <m>.

Failure classes: interface = the suite's own launch (npm run e2e:admission) and its page hooks; every result claim points to a log named here that exists; operator-facing lines describe f7770e1a; TEXTID-C1 reached its step (5) assertion in both runs (passed in E-R1, failed under M-RD8).

DEPARTURES
1. I called SubagentHandback early by mistake with an "in progress" marker while npm ci ran; that consumed the first hand-back. I never stopped.
2. The 3-minute left-over waits used a foreground `until [ date -ge T ]; do sleep 5; done` loop; nothing heavy, no hold.
3. The warm start set LOCALAPPDATA to er-27-localappdata-warm1, but the app's session log still appeared in the normal logs folder (session-1796086979.log).
4. er-28-warm.ps1 was edited once before first use (left-over wait made 3 minutes); unchanged after.

BEFORE (er-01-before.txt)
HEAD f7770e1aa225b7902ea56a77c0d0dbd8321fb942, porcelain empty. Free: C 41613 MB, D 61172 MB. No spatial-ide-shell.exe; 0 LISTENING rows on 5180/9223. text-id-no-integer-refused.parquet sha256 b7b11a297ad35fa344b0c5cc8e79ba74eabdd21f5f4a0f750a7871fb63cfba7b (matches); no-id-column.parquet and dupkey-refused.parquet present. Generator diff vs b7a3dae6 printed nothing. Newest session logs: 1796085024, 1796084744, 1796084564. e2e/out absent. Temp spatial- folders listed in er-01-before.txt (newest 2026-12-01T00:32). Old-text count of M-RD8 = 1.

NPM CI AND BUILDS (all rc=0)
- bundle-viewer npm ci: last lines "added 31 packages, and audited 32 packages in 9s", "found 0 vulnerabilities", npm warn allow-scripts esbuild@0.28.2 postinstall not covered.
- shell npm ci: last lines "4 vulnerabilities (2 moderate, 2 high)", "npm audit fix", npm warn allow-scripts esbuild@0.25.12.
- bundle-viewer build: "dist\app.js 325.3kb", "Done in 419ms", "dist/index.html + dist/app.js + dist/NOTICE.txt + dist-metafile.json", "scan-dist: 3 files scanned, 2 findings, all reviewed; record written", three "reviewed row" lines (the last: app.js local-filesystem-path 7291: not found).
- shell build: dist asset sizes (bootstrap-WTPB7z1h.js 4,709.33 kB), chunk-size warning, "built in 6.81s".
- viewer-asset-hashes.json (261 B) and src/generated/NOTICE.txt (3506979 B) exist.

MUTATION SCRIPT AND DIFF
er-06-mutate.mjs: 1571 bytes, sha256 e6c6831cd095885374fb32beb6d047ebf12ccbe6a34163cc40047f48b7faa3d9; printed before first use, never changed. HEAD sha256 of AdmissionPanel.tsx 5d43b67d9fa3756f7c09983b417d416534b41f8557ffce07c328520a001c4f9d; revert matched it. M-RD8 diff (er-44-mrd8.diff), exactly one changed line:
@@ -226,7 +226,7 @@ export function rowPositionOffer(state: State): RowPositionOffer | null {
-  if (fieldValue(state.refusal, "identity_source") !== "file:id") return null;
+  if (false && fieldValue(state.refusal, "identity_source") !== "file:id") return null;

E-R1 FIRST START (warm-up)
Hold: MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:71232 also=bash.exe:23952 (commands started from now on inherit it; release when done). Release: MACHINE_RELEASED project=SpatialIDE shell=bash.exe:71232 affinity=FF (cores 0-7). Exit 1. Log ended at the attach wait with no step line: "admission-remediation: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log". Warm-up, not the run. app.log 0 bytes, no app.err.log; D free fell about 2.7 GB (build running). Out files er-25, er-26. No new session log. Nothing left running.

WARM START 1
er-28-warm.ps1: 3522 bytes, sha256 3b04687a3773004053b6e209c3cf863596c7f140ff332f04bf5955209320cb8a; parse check 0 errors. Log (er-29-warm.log) whole:
2026-12-01T00:50:14.616Z warm start begin
2026-12-01T00:50:14.706Z started cmd.exe pid 74052
2026-12-01T01:02:59.449Z window found after 764.8 s
2026-12-01T01:03:09.478Z WindowPattern.Close called
2026-12-01T01:03:11.471Z cmd.exe exited code 0
2026-12-01T01:03:11.487Z spatial-ide-shell running: 0
2026-12-01T01:03:11.524Z LISTENING rows 5180/9223: 0
2026-12-01T01:03:13.110Z left-over processes: 0
2026-12-01T01:03:13.123Z WARM PASS
Session log session-1796086979.log (3 lines, er-35).

E-R1 RERUN (er-37-admission-ER1b.log)
Warm-up first: yes (above). Hold: MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=… (…) in er-36; release in er-39. Exit 0. Step lines (the TEXTID' line is cut with …):
admission-remediation: waiting for the app to mount (up to 90000ms)...
admission-remediation: mount-readiness gate PASSED after 3491ms
[ASSERT'] PASS (5557ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-01T01:06:08Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
[PASTED'] PASS (5163ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
[AXISTRAP'] PASS (80ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
[NODEF'] PASS (33ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
[MAP'] PASS (10263ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
[DECLARE-SESSION'] PASS (5137ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
[TEXTID'] PASS (16697ms): (a) text-id-no-integer-refused.parquet: refused with no candidate, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with only the choice, opened with S-3 on a click; (b) dupkey-refused…
[TEXTID-C1] PASS (2166ms): (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, the same folder with its identity recorded as {"column":"id"}, refused as engine.identity_unusable with identity_source mapped:id, R-ENG beside it and no choice offered
[DUPKEY'] PASS (151ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
[BOTHNEEDED'] PASS (10054ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
[CONFLICT'] PASS (57ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
[CANCELOPEN'] PASS (443ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
[NOPERSIST'] PASS (40ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
[OVERBOUND'] PASS (1730ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
14 of 14 PASS; no failing step. TEXTID-C1 line in full above and in er-40-textidc1-line.txt. The run left the app running; after 3 minutes I stopped spatial-ide-shell.exe pid 14900 (er-42-stop-ER1b.txt); then 0 shells, 0 LISTENING rows. Session log session-1796087164.log, 1705 lines (er-43, er-52). Out files er-41-out-* (render-trace json, app.log 0 bytes, tauri.e2e.conf.json).

M-RD8 RUN (er-46-admission-MRD8.log)
No warm-up first. Hold: MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:52568 also=bash.exe:37760 (commands started from now on inherit it; release when done). Release: MACHINE_RELEASED project=SpatialIDE shell=bash.exe:52568 affinity=FF (cores 0-7). Exit 1. First failing step: TEXTID-C1; every other step PASSed with the same text as E-R1 (timings ASSERT' 5302, PASTED' 5161, AXISTRAP' 90, NODEF' 43, MAP' 10322, DECLARE-SESSION' 5375, TEXTID' 16770, DUPKEY' 178, BOTHNEEDED' 10113, CONFLICT' 54, CANCELOPEN' 446, NOPERSIST' 38, OVERBOUND' 1717 ms; ASSERT' summary timestamp 2026-12-01T01:11:01Z). TEXTID-C1's line verbatim:
[TEXTID-C1] FAIL (2089ms): TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of `id`
This is the failure the suite's comment names for M-RD8, at step (5); nothing for the advisor beyond the series line. Revert: sha256 matched HEAD, porcelain empty, git diff 0 bytes. The run left the app running; after 3 minutes I stopped spatial-ide-shell.exe pid 57492 (er-50-stop-MRD8.txt); then 0 shells, 0 LISTENING rows. Session log session-1796087458.log, 1698 lines (er-51). Out files er-49-out-*. app.log 0 bytes, no app.err.log, so no last-40-lines exist for the failed run (same for the warm-up start).

SESSION LOGS
No line carries ` warn ` or ` error ` (er-35, er-43, er-51, er-52). A case-insensitive search found three policy statements containing "error": "policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error" at 1796087458879 and 1796087527884 (session-1796087458) and 1796087165793 (session-1796087164).

PAUSES
None; D:/wt-data/port-1130/PAUSE was absent at every check.

STEP 10
Shared fixtures: names, sizes, sha256 before and after identical (er-55-before-sorted.txt vs er-54-after-sorted.txt, the two directories 100k-happy-path and filter-zoned excluded because step 1's listing omitted them). HEAD f7770e1aa225b7902ea56a77c0d0dbd8321fb942, porcelain empty. Free disk at end: C 41599 MB, D 54041 MB (C lowest 41590, above the 40960 floor). Temp spatial- folders after equal the list before (er-58 vs er-57, empty diff); none made, none removed.

STOPS
None; the series ran to the end.

Key files in D:/wt-data/c1rd/er1-1201/: er-37-admission-ER1b.log, er-46-admission-MRD8.log, er-06-mutate.mjs, er-44-mrd8.diff, er-28-warm.ps1, er-29-warm.log, er-01-before.txt.
