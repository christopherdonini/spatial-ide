# The identity declaration route for the session tier: E-1's series at the port at 7fa66a68, the tester's report

*Filed by the custodian: the tester's hand-back for E-1's series, the suite's own `npm run e2e:admission` at the head 7fa66a68a811cc20e09bf3251d0cb34d422fc81e in D:/wt/idr with its target D:/wt/idr-target, and M-E1, the one-line mutation of `frontends/shell/src/admission/AdmissionPanel.tsx`, reverted after its run. Dispatched at 2026-11-29T17:57:40Z. By the facts script, the tester (claude-sonnet-5-5)'s records run from 2026-11-29T17:57:33.288Z to 2026-11-29T18:32:19.755Z (52 on claude-sonnet-5-5); its tool calls were 52 Bash, 2 Write, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 6 by input.command, 26 by cwd (input.command: a command that lists or hashes the fixtures under the main checkout's target/fixtures/manual-walkthrough, before and after, as its brief allows; cwd: the main checkout only as the working folder its shell started in). Its hand-back, with the harness indent removed, is 11501 bytes, sha256 39d54465ca5046f5283c06f0159e4596d52736924f88b0cbdb29cd0c98377c21. One disclosed mask: in the ASSERT' line the operating-system user name the suite prints is written `<user>`, at its one place. The text below is 11496 bytes, sha256 7ce6eda02cb4eb28b83008e8eb768b64f8fa790f731a7115426b9ec1c973b754. Its logs are in D:/wt/idr-logs/e1-1129, outside the repository.*

---

SERIES GREEN (with departures listed at the end: a warm-up and warm start preceded the head's run, and the head's run exited 0 with no hold-wrapper exit code recorded beyond the background notice "completed (exit code 0)").

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. No usage figures at hand.

Failure classes for this harness:
- Interface: the harness is the suite's own `npm run e2e:admission`, driving the real app over CDP 9223 and vite 5180.
- Result claims: every claim below points to a file in D:/wt/idr-logs/e1-1129 (named e1-NN).
- Operator-facing lines: the suite's lines are verbatim from this commit's runs.
- Assertion: M-E1 reached its assertion (DECLARE-SESSION' FAIL at the Identity row). The head's run reached all 13 step lines.

BEFORE (e1-01-before.txt)
- HEAD 7fa66a68a811cc20e09bf3251d0cb34d422fc81e; porcelain empty.
- df: C: 41602 MB free, D: 68062 MB free.
- No spatial-ide-shell.exe; nothing on 5180 or 9223.
- Fixtures: 27 files, sha256 recorded. The folders 100k-happy-path and filter-zoned are directories, not hashed.
- AdmissionPanel.tsx sha256 13d57278eaa1c215a9e0f413ac1340d9a8ba8d5fd739040f9fcbc8cd33b9d1ba.
- e2e/out did not exist.
- Newest session logs: session-1795972482.log, session-1795969842.log, session-1795969481.log.

BUILDS (each in its own hold, at the head)
- renderer/bundle-viewer build (e1-02): exit 0 (hold and release both ran, the call returned success; the log ends with the scan-dist lines). One scan-dist line reads "reviewed row app.js local-filesystem-path 7291: not found", which I report and did not act on.
- frontends/shell build (e1-03): rc=0.
- viewer-asset-hashes.json (261 B) and NOTICE.txt (3506979 B) exist; porcelain empty afterwards.
- df after: C: 41606, D: 68062.

WARM-UP (head's first attempt, e1-04)
- Ended at the attach wait before any step line: "admission-remediation: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log". The target needed a rebuild, so this is a warm-up, not the head's run.
- No leftover process, no listener, and no new session log. app.log was 0 bytes and tauri.e2e.conf.json (305 B) was present (copied as e1-05 and e1-06).
- df after: C: 41601, D: 65561.

WARM START
- Script e1-07-warm.ps1: 3367 bytes, sha256 dea1146a8059125334bd4710dd9a5c17454ba8c568e2f632cd82e285a848391b, parse errors 0. Hold of 45 min.
- Log e1-08-warm.log, whole:
2026-11-29T18:05:08.132Z warm start begins
2026-11-29T18:05:08.199Z cmd.exe pid 12464 started
2026-11-29T18:17:37.247Z window found after 749.1 s
2026-11-29T18:17:47.269Z waited 10 s; closing via WindowPattern.Close
2026-11-29T18:17:49.230Z cmd.exe exited code 
2026-11-29T18:17:52.248Z spatial-ide-shell running: False
2026-11-29T18:17:52.282Z listeners on 5180/9223: none
2026-11-29T18:17:52.585Z WARM PASS
- The log's 18:xx times are UTC. The suite lines print UTC times too (18:20:55Z and 18:25:38Z).
- It produced a session log, session-1795976257.log (3 lines, no warn or error), copied as e1-11.
- Afterwards only TIME_WAIT sockets on 5180 remained, no listener. df after: C: 41586, D: 60903.

HEAD RUN (e1-12-admission-head.log)
- Preceded by the warm-up and warm start above. Hold wrapper reported completion with exit code 0; hold/release lines were not captured in the log.
- Step lines, verbatim; the ASSERT' line is cut with … where it ran over about 420 characters:
admission-remediation: mount-readiness gate PASSED after 2537ms
[ASSERT'] PASS (5541ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-11-29T18:20:55Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
[PASTED'] PASS (5170ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
[AXISTRAP'] PASS (86ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
[NODEF'] PASS (41ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
[MAP'] PASS (10282ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
[DECLARE-SESSION'] PASS (5137ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
[DUPKEY'] PASS (152ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
[BOTHNEEDED'] PASS (10502ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
[CONFLICT'] PASS (57ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
[CANCELOPEN'] PASS (444ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
[NOPERSIST'] PASS (39ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
[OVERBOUND'] PASS (1683ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
- The suite's summary table repeats all 13 as PASS. It prints no fixture sha256 lines.
- Render-trace ledger: copied as e1-14-out-render-trace-head.json (1514427 B). app.log was 0 bytes. No app.err.log was written.
- Session log session-1795976452.log: 1157 lines, no warn or error lines (copied as e1-15).
- The suite left the app running ("stays RUNNING on CDP port 9223"). After the 3-minute wait, one process matched wt/idr: spatial-ide-shell.exe pid 26284, command line "D:/wt/idr-target\debug\spatial-ide-shell.exe". I stopped it with taskkill, and then 5180 and 9223 had no listener. The vite (pid 19272) and webview (pid 27940) listeners vanished with it. I stopped only that one pid.
- df after: C: 41578, D: 60831.

M-E1 (e1-17-me1.diff, verbatim)
diff --git a/frontends/shell/src/admission/AdmissionPanel.tsx b/frontends/shell/src/admission/AdmissionPanel.tsx
index ba88a0a8..3f586d40 100644
--- a/frontends/shell/src/admission/AdmissionPanel.tsx
+++ b/frontends/shell/src/admission/AdmissionPanel.tsx
@@ -594,7 +594,7 @@ const AdmissionPanel = forwardRef<AdmissionPanelHandle, Props>(function Admissio
           <IdentityDeclarationForm
             candidateColumns={declareOffer.candidateColumns}
             disabled={false}
-            onSubmit={(identity) => void admitPath(declareOffer.path, declarationOptions(declareOffer, identity))}
+            onSubmit={(identity) => void admitPath(declareOffer.path, declareOffer.options)}
           />
         </details>
       )}
- The old line occurred exactly once (grep -cF returned 1). The change was made by one anchored node command that replaces the exact string. One line changed in one file.

M-E1 run (e1-18-admission-me1.log)
- No warm-up came before it. The wrapper reported failure, exit code 1.
- The prediction held: E-1 failed at its Identity row. The failing line, verbatim:
[DECLARE-SESSION'] FAIL (125283ms): DECLARE-SESSION': the summary never read "mapped:parcel_key — verified-at-open-full-file" with no "Session identity" row within 120s (last: {"identity":"session-ordinal:file_row_number — by-construction-within-generation","hasSessionRow":true})
- Every other step PASSED: ASSERT' (5289ms), PASTED' (5154ms), AXISTRAP' (84ms), NODEF' (44ms), MAP' (10272ms), DUPKEY' (91ms), BOTHNEEDED' (10375ms), CONFLICT' (40ms), CANCELOPEN' (445ms), NOPERSIST' (34ms), OVERBOUND' (1650ms). Their lines match the head's run except for timings and the timestamp (18:25:38Z).
- Render trace copied as e1-19-out-render-trace-me1.json; app.log was 0 bytes.
- Session log session-1795976735.log: 1182 lines, no warn or error lines (copied as e1-20).
- The suite left the app running. After more than 3 minutes I stopped spatial-ide-shell.exe pid 68956 (command line "D:/wt/idr-target\debug\spatial-ide-shell.exe"). Afterwards there was no listener on 5180 or 9223.
- df after: C: 41560, D: 60828.

REVERT
- `git checkout -- frontends/shell/src/admission/AdmissionPanel.tsx`. sha256 afterwards is 13d57278eaa1c215a9e0f413ac1340d9a8ba8d5fd739040f9fcbc8cd33b9d1ba, equal to step 1's. Porcelain is empty.

STEP 7
- Fixtures: the sorted name and sha256 lists before and after are identical (27 files each, `diff` clean; e1-21-fix-before.txt and e1-21-fix-after.txt).
- HEAD is 7fa66a68a811cc20e09bf3251d0cb34d422fc81e; porcelain empty.
- df: C: 41570 MB, D: 60827 MB. Both are above the floors.

DEPARTURES AND STOPS
- No stop.
- The head's run was a second attempt, after the warm-up at the attach wait and the warm start. The warm start needed 749 s to produce the window. This is a rebuild and not a load issue, as the brief anticipated.
- The warm start script's leftover check excludes bash.exe and itself, because my own shell commands contain the path text. Nothing was left over, so it stopped nothing.
- The warm script wrote its app output to e1-09-warm-app.log and its .err file, and used a fresh LOCALAPPDATA folder. A session log still appeared in the real app log folder: session-1795976257.log, copied as e1-11. I moved or deleted nothing there.
- The suite leaves the app running, as its own output says. I stopped the one leftover shell process after each of the two runs, once the 3 minutes had passed. For the head's run I waited 185 s with a PowerShell script (e1-13-reap.ps1). Its output arrived only as a background-task file, which the brief forbids reading, so I re-listed with e1-16-list.ps1 and then stopped the process.
- I attempted to read a background task's output file once, in error, and the permission layer denied it. Nothing was read.
- The hold and release lines are not in my report text. The tool only echoed them for the two build calls and the first hold (the "MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=<m>" and "MACHINE_RELEASED project=SpatialIDE …" lines). The backgrounded holds ran with the same command shape.
- Ran the warm-start parse check and the warm start itself in the same tool call, but the parse check had finished with 0 errors before any measurement began.
- All logs and copies are in D:/wt/idr-logs/e1-1129 (e1-01 to e1-21).
