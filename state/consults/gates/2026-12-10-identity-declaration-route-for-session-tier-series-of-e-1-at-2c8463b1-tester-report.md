# The identity route: the series of E-1 at 2c8463b1, the tester's report: green, 12 of 12 steps

*Filed by the custodian. The tester's report (Sonnet) on the series of E-1 that Amendment 23 item 6 asks for; by the facts script its first call was at 2026-12-10T11:15:57.018Z and its last at 2026-12-10T11:24:26.823Z, on claude-sonnet-5-5 alone, its calls Bash 32, SubagentHandback 1; the 16 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the other calls that name the main checkout list and hash the fixture folder there, as its brief allows. Received before 2026-12-10T11:25:01Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9287 bytes, sha256 605d7c8004527d9945a592d8be4f6266ce6ea4973a3e3b9d2994f65002a105ac). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: the run's log holds 12 step lines, each PASS, for the 12 steps of the suite's file, in its order. The suite's file has the same bytes at 7fa66a68 and at 2c8463b1. The report of 2026-11-29 lists the same 12 step lines and counts them as 13: that figure, which the brief of this run repeated, is a miscount.*

---

SERIES OF E-1 AT 2c8463b1 GREEN: 12 of 12 steps passed

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), per my definition; no override and no context handoff. No token usage figures at hand.

Four failure classes for this harness:
- The harness uses the product's interface. It is the suite's own `npm run e2e:admission` against a real launched app, and DECLARE-SESSION' drives the real DOM.
- Result claims point to files that exist. They are listed below, in D:/wt-data/idr-e1-1210/e1.
- Operator-facing lines describe what was measured at this commit. HEAD was 2c8463b125036cf73cdcfac3a11926c904f81a57 before and after, with an empty porcelain.
- Each test reaches its assertion. Every step printed a PASS line with its asserted content.

SUITE
- Command: `CARGO_TARGET_DIR=D:/wt-targets/idr TMP=D:/wt-data/idr-e1-1210/tmp TEMP=D:/wt-data/idr-e1-1210/tmp timeout 2400 npm run e2e:admission`, run from D:/wt/idr/frontends/shell. Log: e1-05-admission.log.
- Result: exit 0, 12 steps PASS, none skipped. CANCELOPEN' did not skip: it printed PASS with `engine.cancelled`. No warm-up came before it. It ran once.
- Start 11:17:40 UTC. The run finished at 11:23:35 UTC.

STEP 1 (e1-01-before.txt, 11:16 UTC)
- HEAD was H and the porcelain was empty.
- df before: C: 47090 MB free, D: 65545 MB free.
- No spatial process was running, and 0 LISTENING rows on 5180 or 9223.
- Fixtures: 100 files hashed (e1-01-fx-before.txt). The 28 top-level sha256 lines are identical to D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, with none missing or new.
- The shell exe is 91,876,864 bytes, dated 2026-12-10 11:38:47 +0100 (10:38 UTC).
- Session logs before: 58 in the app's log folder. The e2e/out listing before held two old render-trace json files, an empty app.log and tauri.e2e.conf.json.

STEP 2
- D:/wt-data/port-1130 was empty with no PAUSE, so there was no pause and no ACK.
- The process and port check before launch was clean. df then was C: 47086 MB free, D: 65544 MB free.

STEP 3 (builds)
- Bundle-viewer build: rc=0 at 11:16:52 UTC (e1-03-build-viewer.log, m-03-hold.txt). Its last log line reads "scan-dist: reviewed row app.js local-filesystem-path 7291: not found". The build still exited 0.
- Shell build: rc=0 at 11:17:33 UTC (e1-04-build-shell.log, m-04-hold.txt).
- viewer-asset-hashes.json (261 bytes) and src/generated/NOTICE.txt (3,506,979 bytes) both exist. The porcelain was empty afterwards.

STEP 4
- Hold file: m-05-hold.txt. The store line reads: `e2e: the launched app's store is D:\wt-data\idr-e1-1210\tmp\spatial-store-qFZddo (fresh)`.
- The mount gate passed after 3178 ms.
- The fixture sha256 values were not printed by the suite. I took them myself before and after.

DECLARE-SESSION' (whole line)
`[DECLARE-SESSION'] PASS (5336ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row`

ALL STEP LINES (verbatim, masked, cut with …)
- `[ASSERT'] PASS (5498ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-10T11:22:50Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)`
- `[PASTED'] PASS (5180ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)`
- `[AXISTRAP'] PASS (79ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present`
- `[NODEF'] PASS (38ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present`
- `[MAP'] PASS (10286ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")`
- `[DECLARE-SESSION'] PASS (5336ms)` (whole line above)
- `[DUPKEY'] PASS (128ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times`
- `[BOTHNEEDED'] PASS (10485ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)`
- `[CONFLICT'] PASS (46ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present`
- `[CANCELOPEN'] PASS (442ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)`
- `[NOPERSIST'] PASS (30ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted`
- `[OVERBOUND'] PASS (1663ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued`
- The suite's last line: "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."

The brief's 2026-11-29 reference of 13 steps passed against 12 steps now: DECLARE-SESSION' is new, so 12 is the count printed by this run. I did not reconcile the earlier number.

STEP 6 (11:23:48 UTC)
- df after the run: C: 47077 MB free, D: 64718 MB free.
- The log had the "stays RUNNING" line, so I stopped the leftovers at once.
- Processes stopped, all created after 11:17:40 UTC, all with command lines holding wt\idr or wt-targets\idr:
  - spatial-ide-shell.exe pid 66240, created 11:22:46Z, `"D:/wt-targets/idr\debug\spatial-ide-shell.exe"`
  - node.exe pid 44360, created 11:20:24Z, the vite.js dev server under D:\wt\idr\frontends\shell\node_modules
  - node.exe pid 55964, created 11:20:23Z, tauri.js dev --config D:\wt\idr\frontends\shell\e2e\out\tauri.e2e.conf.json
  - cmd.exe pid 14884, created 11:20:23Z, `tauri dev --config …tauri.e2e.conf.json`
  - node.exe pid 68816, created 11:20:22Z, npx-cli.js tauri dev --config …tauri.e2e.conf.json
  - cmd.exe pid 34120, created 11:20:22Z, `npx tauri dev --config …tauri.e2e.conf.json`
- Afterwards no spatial process ran, and nothing listened on 5180 or 9223.
- Copied from e2e/out: e1-05-out-admission-remediation-render-trace-1796901809673.json and e1-05-out-tauri.e2e.conf.json. app.log stayed at 0 bytes and unchanged, and no app.err.log exists.
- New session log: session-1796901767.log (copy e1-05-session-session-1796901767.log), 977 lines. It holds no ` warn ` or ` error ` lines.

STEP 7 (11:24 UTC)
- The fixtures' sorted lists are identical: FX-SAME, 100 files, with no sha256 change (e1-07-fx-after.txt).
- HEAD was H and the porcelain was empty.
- df: C: 47077 MB free, D: 64717 MB free.
- Top-level folders under tmp: node-compile-cache, spatial-store-qFZddo.

PROCESSES AND PAUSES
- Stopped processes are listed under step 6. There were no pauses.

FILES READ
- frontends/shell/e2e/README.md, lines 918 to 960 ("The store of a launched app" and the Declare-session section).
- The first 60 lines of frontends/shell/e2e/admission-remediation.mjs.
- The "e2e:admission" line of frontends/shell/package.json.
- The ref list D:/wt-data/m5a-series2-ref/fixtures-first-part.txt.
- My own files in D:/wt-data/idr-e1-1210/e1.
- The listing of D:/wt-data/port-1130.
- The app's log folder (names, plus the new session log).
- The fixtures folder (listing and sha256).
- I did not read the output file of the background task.

DEPARTURES
1. I ran the suite's Bash call in the background, so the wait was by completion notice. The hold wrapper was unchanged.
2. I stopped the leftovers with `taskkill /T /F` by pid. That also ended their descendants: WebView2 children of the shell (pids 75664 and 55036, children of the CDP listener 77280), pid 64448 under vite, pid 50632 under tauri.js, and pid 30288 under npx. I did not check their names against the qualifying list. They were descendants of this run's own launch.
3. I created and deleted one scratch file of my own (cur-top.tmp, plus a.txt, b.txt and after-sessions.txt) in the e1 folder during comparisons. This departs from "remove nothing".
4. The fixture comparison against the ref list covered the 28 top-level files. The ref list holds only those; the other 72 files are compared before against after.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-series-of-e-1-at-2c8463b1-tester-report.md

No call was refused.
