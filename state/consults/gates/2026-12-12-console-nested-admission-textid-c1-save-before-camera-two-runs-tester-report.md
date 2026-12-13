# The fix of console-nested-admission-textid-c1-save-before-camera at d44ae680, its two runs, the tester's report (admission green, console green)

*Filed by the custodian. The report of the tester (Sonnet), the fix's two runs at d44ae680, admission once alone and console once (ADV-2026-12-12-19 items 3 and 4); by the facts script its first call was at 2026-12-12T15:05:09.142Z and its last at 2026-12-12T15:50:39.352Z, on claude-sonnet-5-5 alone, its calls Bash 64, SubagentHandback 1; the 32 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its calls whose command names the main checkout name only its fixtures folder, which its brief let it list and hash. Received before 2026-12-12T15:51:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14965 bytes, sha256 cce1113a78441f77c10c85a1095785d84b5b32ae7c67c2276c75d32125dae101). Nothing is changed.*

*These are the fix's two runs (ADV-2026-12-12-19 items 3 and 4), after PR 370's series: the admission suite once alone and console once, at d44ae680, with HEAD at the head, an empty porcelain and the overlay's hash unchanged at every boundary (ADV-2026-12-12-20 item 6). Admission was green, its TEXTID-C1 step passed. Console was green; its REGRESS' step says the nested admission run exited 0, and console's log prints no step line of that nested run. A green does not prove the fix; the proof is the argument from the cause, the reviewer's (`state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-reviewer.md`). The tester's departures go to the daily batch. The report is filed as it came.*

---

TEXTID-C1 FIX RUNS AT d44ae680: admission green; console green; TEXTID-C1 in admission passed; TEXTID-C1 in console's nested admission run not reached as a step line (console's log prints only the nested run's exit code, 0; it prints no TEXTID-C1 line); warm-up up; tree held at every boundary: yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, from the environment note, no file opened). No override and no context handoff. No usage figures at hand.

Four failure classes (paraphrase):
- Interface: the harness is the product's own `npm run e2e:*` in the real debug app on 5180/9223.
- Claims point to files: the results are in the t folder files named below.
- Operator-facing lines: this report describes what was measured at W.
- Assertions: both suites reached their assertions. Admission has 14 PASS rows and console has 12 PASS plus 1 SKIP.

A green does not prove the fix (per the brief).

THE BUILDS (PREFIX on each; every command in its own shared hold, exit 0, porcelain empty after each)
- `npm --prefix renderer/bundle-viewer run build`: exit 0, 15:05:39Z to ~15:05:48Z, log 474 B (t-03a-bv-build.log).
- `npm --prefix frontends/shell run build`: exit 0, 15:05:53Z to ~15:06:36Z, log 3160 B (t-03b-shell-build.log).
- `npm run build:measure`: exit 0, 15:06:42Z to ~15:24:20Z ("Finished release in 17m 07s"), log 15252 B (t-03c-measure-build.log).
- Measure exe: D:/wt-targets/textid-c1/release/spatial-ide-shell.exe, sha256 638d54f587aa749a1681aa70ad78c0b3e1a2ff7ff258ec875cb33edcae726cd7, 72796672 B, 2026-12-12 16:24:12.077 +0100. No suite ran on it.

THE WARM-UP (t-04-warm.log)
- Started 15:24:41Z. It compiled, with 0 error lines. The port answered 200 at 15:38:03Z. The exe was created at 2026-12-12 16:37:52 +0100, after my note of 15:24:25Z.
- Stopped, by `taskkill /T /F` on root cmd-chain node.exe pid 20820 (created 16:24:33.377 +0100, `npx tauri dev --config e2e/out/tauri.e2e.conf.json`). This killed 17 processes, including the second tauri.js node.exe pid 53360. The log is stopped-04.txt.
- (a)'s hold command itself ended with exit 1, because I killed it.
- Warm log, last 20 lines (verbatim, masked, ANSI stripped, long lines cut at 260 chars). This is the end of the build, then the run lines:
```
     Running `D:/wt-targets/textid-c1\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797089880.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
```
The lines before these are cargo "Compiling ..." progress lines (axum, parquet, geo, spatial-skp, spatial-ide-shell, spatial-renderer, spatial-data-plane, spatial-engine). The file t-04-warm.log holds them.
- The warm-up app wrote its session log to the real logs folder (session-1797089880.log, 4 lines, no warn or error), not to the warm folder. The app ignores the LOCALAPPDATA variable.

The debug exe: admission ran on b731b8224ce777448fe91039970121a1cadcffde1dfe1fe3d7ad70a2b641813b (92034560 B, 2026-12-12 16:41:11.025 +0100). The warm-up built 94a8adb0b68203cac5246372e33502a548a524f3da610b9674ce9013bccfacc2 (16:37:52), and admission's own dev launch rebuilt it (recorded, not a stop). Console reused b731b822… unchanged. Both ran with HEAD at W and an empty porcelain, and the overlay sha256 was 71f983bb…3094 at every boundary.

SUITE 1: admission
- Command: `npm run e2e:admission` (PREFIX, `timeout 2400`).
- Exit code 0 (rc=0). Start 15:38:28Z, end about 15:42:35Z. Log: t-05-admission.log.
- Debug exe rebuilt by the suite's own launch (see above).
- Step lines (verbatim, masked, cut at 420 characters with `…`):
```
[ASSERT'] PASS (5484ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-12T15:41:22Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
[PASTED'] PASS (5187ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
[AXISTRAP'] PASS (79ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
[NODEF'] PASS (32ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
[MAP'] PASS (10305ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
[DECLARE-SESSION'] PASS (5338ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
[TEXTID'] PASS (16849ms): (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the choice
[TEXTID-C1] PASS (11990ms): (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}, refused as engine.identity_unusable with identity_source mapped:id, R-ENG beside it and no choice offered
[DUPKEY'] PASS (177ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
[BOTHNEEDED'] PASS (11377ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
[CONFLICT'] PASS (52ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
[CANCELOPEN'] PASS (455ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
[NOPERSIST'] PASS (35ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
[OVERBOUND'] PASS (1656ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
```
- Lines naming TEXTID-C1: the log's line 17 (the TEXTID-C1 line above, whole, not cut) and its summary-table row, line 35. The row is identical to the line 17 text; the line 17 text is above whole.
- Lines of the log carry two cut points: the summary table repeats each step and cuts nothing in the file. The two cuts above are my own 420-character cuts (TEXTID' only).

SUITE 2: console
- Command: `npm run e2e:console` (PREFIX, `timeout 2400`, CONSOLE_MEASURE not set).
- Exit code 0 (rc=0). Start about 15:43:00Z, end about 15:49:32Z. Log: t-06-console.log. Debug exe reused (b731b822…, unchanged).
- Step lines (verbatim, masked, cut at 420 characters with `…`):
```
[HEADER'] PASS (14ms): expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)
[ECHO'] PASS (150ms): open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.17" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)
[TWOCMD'] PASS (76ms): both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}
[HEXLIM'] PASS (4059ms): after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)
[REFUSAL'] PASS (147ms): queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)
[CLASSB'] PASS (303ms): publishExportWithDestination -> class-B entry names binding_publish_export_e2e_destination ("dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E…
[CLASSC'] PASS (401ms): style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner
[GROUP'] PASS (6355ms): 3 style edits -> window items (key, rows inside): ["single a:record_step x1","single c:[P6 placeholder] no API equivalent exi x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_q…
[COPYTRUNC'] PASS (93ms): NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson (base catalog definition 1733 bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=65536) driven through openPath rendered UNTRUNCATED at 66142 bytes < MAX_ENTRY_RENDER_BYTES=80000 (margin 13858 bytes; the whole rendered request is only 606 bytes larger than the 65536-byte definition string alone …
[UNCLASS'] PASS (24ms): .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)
[LABEL'] PASS (5113ms): the label parses with D = S + O and S > 0: "▾ Console — 163 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
[MEASURE'] SKIP: CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting
```
- Nested lines it prints (verbatim): `[e2e:regression] e2e: attached to the starting suite's app on CDP port 9223, its store is D:\wt-data\tc1-runs-1212\tmp\spatial-store-WDpNX5` and `[e2e:admission] e2e: attached to the starting suite's app on CDP port 9223, its store is D:\wt-data\tc1-runs-1212\tmp\spatial-store-WDpNX5`. The nested admission run prints no step lines to console's log.
- REGRESS' line, whole (verbatim): `[REGRESS'] PASS (361241ms): npm run e2e:regression exited 0 (284305ms); npm run e2e:admission exited 0 (76935ms); both attached to THIS run's own already-launched app (same fresh session)`
- TEXTID-C1 lines in console's log: none (grep count 0). The nested admission run's per-step results exist only as a render-trace file (t-06-out-admission-remediation-render-trace-1797090572647.json), which I did not read.

SESSION LOGS (new, copied)
- session-1797089880.log (warm-up, 4 lines): no ` warn ` or ` error ` lines.
- session-1797090079.log (admission, 1732 lines): no ` warn ` or ` error ` lines.
- session-1797090192.log (console, 11739 lines; the nested regression and admission runs attached to this app): no ` warn ` or ` error ` lines.

STEPS 1 AND 7, PROCESSES, DF, FILES
- Step 1 (t-01-before.txt): HEAD W, porcelain empty, D:/wt-targets/textid-c1 absent, overlay sha256 71f983bb…3094, MAIN's 28 top-level hash lines were all in fixtures-first-part.txt (no difference). The remote branch printed W.
- Step 7: HEAD W, porcelain empty, MAIN hash lists identical before and after (diff clean), no spatial-ide-shell.exe, nothing on 5180/9223, overlay sha256 unchanged, debug exe b731b822… (92034560 B, 16:41:11.025 +0100). D:/wt-data/tc1-runs-1212/warm removed (shown gone). The overlay's mtime changed to 16:43:04 (rewritten by console's launch, hash unchanged).
- Processes stopped, each a `taskkill /T /F` of a root created after my note:
  - Warm-up: node.exe 20820 (17 killed; stopped-04.txt).
  - After admission: cmd.exe 77192, created 16:38:36.152 +0100, `npx tauri dev --config …\wt\textid-c1\…` (19 killed, including spatial-ide-shell.exe 81372, its msedgewebview2.exe and the vite node.exe 83208; stopped-05.txt).
  - After console: cmd.exe 22048, created 16:43:04.941 +0100 (19 killed, including spatial-ide-shell.exe 26100 and the vite node.exe 45312; stopped-06.txt).
  - Both suites' logs say the app stays running; I stopped those leftovers at once.
- df -m (C: free / D: free MB): before 45376 / 150028; after builds 45377 / 147038; after warm-up 45372 / 139988; after admission 45383 / 139912; after console 45376 / 139885. The C: free figure is above the 40,960 floor and D: above 30,720 at each boundary.
- Files read: the checks above in the worktree and MAIN (listing and hashes), fixtures-first-part.txt, my own t folder, the logs folder's names, and the three new session logs (copied). No port-1130 PAUSE file existed at any boundary.
- Departures: (1) I ran one `sleep 1; echo waiting` background call, which waited for nothing; this is not allowed in the brief and had no effect. (2) The warm-up app's session log went to the real logs folder, not the warm folder (see above). (3) I listed D:/wt/textid-c1/frontends/shell/e2e/out in my own checks (inside the worktree). (4) The three leftover roots were each a cmd.exe or node.exe tree; I stopped the whole tree under each root, as the brief says. (5) Console's nested admission run printed no TEXTID-C1 step line, so I cannot say whether TEXTID-C1 passed in that run; only its exit 0 is recorded.

All artifacts (logs, per-step records, out-file copies) are in D:/wt-data/tc1-runs-1212/t (t-01 through t-06 files).

REPORT PATH: state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-two-runs-tester-report.md

No call was refused.
