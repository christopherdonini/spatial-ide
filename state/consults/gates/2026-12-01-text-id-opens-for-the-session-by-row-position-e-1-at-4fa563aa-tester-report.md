# text-id-opens-for-the-session-by-row-position: the tester's report of E-1 at the new head 4fa563aa (ADV-2026-12-01-03 item 5)

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T06:44:08Z, and its message was received before 2026-12-01T06:55:17Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T06:43:50Z to 2026-12-01T06:54:26Z, 50 on claude-sonnet-5-5; its calls: Bash 56, SubagentHandback 2; 28 of its calls name the main checkout only as the shell's starting folder, and 6 name it only by the shared fixtures folder, as its brief allows. 9318 bytes, sha256 11c9faa25d6e7c49253b8aab8c931091590b5dee05627e635ee5ff72d39a80b0. This report is no gate verdict and takes no gate-log row. Its words are the tester's.*

---

TEXT-ID E-1 AT 4fa563aa: admission 12/12 green, TEXTID' PASS; worktree clean

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. Four failure classes for this harness: it is the product's own suite (npm run e2e:admission, which launches the real tauri app, drives it over CDP 9223 and uses the real UI); the result claims point to the log and the copies listed below; the log's lines were printed by this run at this commit, and the one operator-facing line that names a date, the ASSERT' summary, shows 2026-12-01T06:51:01Z; every step reached its assertion, since each shows PASS with a body line.

BEFORE (D:/wt-data/textid/e1n-1201/e1n-01-before.txt)
- HEAD was 4fa563aa4d3131813de5146d8e8a784a05f151c1 and the porcelain was empty.
- df before: C: 41094 MB free, D: 47075 MB free.
- Fixture text-id-no-integer-refused.parquet was present at 25267 bytes with sha256 b7b11a29...cba7b, as required.
- The newest three session logs were session-1796104592, -1796104507 and -1796104414.
- e2e/out held 6 render-trace json files, an empty app.log and tauri.e2e.conf.json.
- The temp folder had 84 `spatial-` folders.

NPM CI AND BUILDS (each in its own hold; the logs are e1n-03 to e1n-06 in the same folder)
- npm ci in renderer/bundle-viewer: exit 0.
- npm ci in frontends/shell: exit 0.
- Build of renderer/bundle-viewer: exit 0.
- Build of frontends/shell: exit 0.

ACK WAIT
- ACK was already there when I first looked: its mtime was 07:44:03 +0100, and my background wait loop returned at once (READY). The date -u time at that look was 06:44:30Z. I did not read the loop's output file, and READY is inferred from ACK existing. PAUSE was still there. I never touched PAUSE or ACK.
- Before E-1 started, no spatial-ide-shell.exe was running and the LISTENING rows on 5180 and 9223 counted 0. The ports were clear at 06:48:59Z.

WARM-UP
- None. The first start reached the mount-readiness gate after 2822 ms. The run was not repeated.

HOLDS
- The Bash tool showed no hold or release lines for the backgrounded holds, and I did not read task output files, as the brief says. I have no verbatim lines for the npm ci holds or the E-1 hold.
- The two build holds ran in the foreground and printed these lines, masked:
  MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)
  MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)
- The E-1 hold used -Minutes 40 -MaxWaitMinutes 50 in the background, and the bash call ended with exit 0.

EXIT CODE
- E-1 exited 0.

LOG (e1n-07-admission-E1.log, 40 lines, 7979 bytes)
Every step line is below. Lines of about 420 characters or more are cut with `…`, and the TEXTID' line is given in full after them.
- admission-remediation: waiting for the app to mount (up to 90000ms)...
- admission-remediation: mount-readiness gate PASSED after 2822ms
- [ASSERT'] PASS (5281ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-01T06:51:01Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
- [PASTED'] PASS (5183ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
- [AXISTRAP'] PASS (85ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
- [NODEF'] PASS (44ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
- [MAP'] PASS (10329ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
- [DECLARE-SESSION'] PASS (5338ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
- [TEXTID'] PASS (17534ms): (full line below)
- [DUPKEY'] PASS (265ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
- [BOTHNEEDED'] PASS (12205ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
- [CONFLICT'] PASS (90ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
- [CANCELOPEN'] PASS (457ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
- [NOPERSIST'] PASS (43ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
- [OVERBOUND'] PASS (1725ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
- The Summary table repeats the same 12 steps, all PASS.
- Final lines: "Full render-trace ledger: D:\wt\textid\frontends\shell\e2e\out\admission-remediation-render-trace-1796107919499.json" and "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."

TEXTID' line in full (verbatim, log line 15):
[TEXTID'] PASS (17534ms): (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the choice's button present and no declaration form under the panel, opened with S-3 on a click; (b) dupkey-refused.parquet opened by the choice after the close of (d)'s open was seen; (c) no-id-column.parquet opened with no choice and no S-3

NEW SESSION LOG
- session-1796107857.log has 1444 lines and no ` warn ` or ` error ` lines (grep count 0). The copy is in e1n-09-session-E1.
- This was the only new session log.
- e2e/out has no app.err.log. app.log is 0 bytes and was unchanged. Both of these were already so before the run.

PROCESSES STOPPED
- Stopped: spatial-ide-shell.exe pid 73416 ("D:/wt-targets/textid\debug\spatial-ide-shell.exe"), node.exe pid 15776 (node ...textid\node_modules\.bin\..\vite\bin\vite.js), node.exe pid 74348 (node ...@tauri-apps\cli\tauri.js dev --config D:\wt\textid\frontends\shell\e2e\out\tauri.e2e.conf.json).
- Already gone when I tried: cmd.exe pid 75404, node.exe pid 72504 (npx-cli.js tauri dev) and cmd.exe pid 73748. They had exited when their children were stopped.
- After the stops: spatial-ide-shell.exe count 0, LISTENING rows on 5180 and 9223 count 0, and no process of the named kinds had textid paths in its command line.
- df after the run: C: 41085 MB free, D: 47066 MB free.

COPIES (D:/wt-data/textid/e1n-1201)
- e1n-08-out-E1 holds admission-remediation-render-trace-1796107919499.json (the only file the run wrote) and tauri.e2e.conf.json. The conf was rewritten at 07:49 +0100, and I copied it too, along with the unchanged empty app.log.
- e1n-09-session-E1 holds session-1796107857.log.
- Other files there: e1n-01-before.txt, e1n-02-fixtures-before.sha, e1n-03 to e1n-06 (npm ci and build logs), e1n-07-admission-E1.log, e1n-10-fixtures-after.sha and e1n-11-temp-after.txt.

STEP 7
- The fixtures before and after (28 hashed files) differ by nothing: the diff is empty.
- HEAD is still 4fa563aa4d3131813de5146d8e8a784a05f151c1 and the porcelain is empty (0 lines).
- df: C: 41085 MB free, D: 47064 MB free.
- The temp folder has 84 `spatial-` folders, the same as before, and a comm of the two listings shows no new ones. I removed nothing.

DEPARTURES AND STOPS
- No stops.
- I could not give the hold and release lines of the backgrounded holds (see HOLDS).
- C: free space was only about 125 MB above the 40960 MB floor at each check. It never went under.
- I ran a few extra foreground until-loops that only looked at file and process state (no heavy work). One of them was moved to the background by the tool and left running. It is harmless.
- PAUSE and ACK in D:/wt-data/port-1130 were left as I found them. The lent port is free: nothing listens on 5180 or 9223, and the app is stopped.
