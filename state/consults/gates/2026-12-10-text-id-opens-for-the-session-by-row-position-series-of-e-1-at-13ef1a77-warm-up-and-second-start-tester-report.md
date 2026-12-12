# Text-id: the series of E-1 at 13ef1a77, a warm-up build and then the suite's own start once: green, 13 of 13 steps

*Filed by the custodian. The report of the tester (Sonnet) on the series of E-1 at 13ef1a77 under ADV-2026-12-10-33: a warm-up build, then the suite's own start once; by the facts script its first call was at 2026-12-10T20:06:19.156Z and its last at 2026-12-10T20:36:35.244Z, on claude-sonnet-5-5 alone, its calls Bash 64, SubagentHandback 1; the 32 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its other 14 calls under the main checkout list the fixtures folder under its target or take the sha256 of its files, as the brief allows, read only. Received before 2026-12-10T20:37:21Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13359 bytes, sha256 6c1c3267c0dd62fed9312c46ee27a134fd5249208b176d2fb16966c9449e5147). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

---

**SERIES OF E-1 AT 13ef1a77 GREEN: 13 of 13 steps passed; warm-up up after 13 min; exe rebuilt**

TEXTID' and DECLARE-SESSION' passed; CANCELOPEN' printed PASS (not SKIPPED-FAST). The suite ran once, exit 0, no mutation. No git write by me; porcelain empty throughout.

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. No usage figures at hand.

**Four failure classes, as they apply to this harness**
- **Interface:** the suite drives the real page through the app's own launcher (`npm run e2e:admission`) and the app's own buttons. The warm-up used the launcher's own command with the unchanged overlay.
- **Result claims:** every claim below points to a log or file in `D:/wt-data/textid-e1c-1210/e1/`.
- **Operator-facing lines:** the lines quoted below are the suite's own output at this commit, byte for byte except the long summary rows, which I cut.
- **Assertion reached:** all 13 step lines and the summary table printed, so the steps reached their assertions. My brief's checks (fixtures, overlay, processes) were done before and after.

**Warm-up (step 4)**
- **Timing:** I noted 20:17:29Z before it. The launcher's node process was created at 20:17:38Z. The app process was created at 20:30:16Z, and the wait file shows the exe listed and port 9223 returning 200 at 20:30:20Z. That is about 13 min after the launch (hold granted at about 20:17:46Z per the wait file; no pause).
- **Exe:** sha256 `244b0d41e025257909f1eb9ba2c5f7d34d20be6a4a57272797325f3e73b80ac5`, 91893248 bytes, 2026-12-10 21:30:08 +0100 (local time).
- **Overlay:** sha256 `71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094` before and after (the same as step 1).
- **df D:** 60706 MB before, 56526 MB after. Both are over the 30720 stop line.
- **Stopped:** root pid 65596, node.exe, created 2026-12-10T20:17:38.0328380Z, command line the npx-cli tauri dev --config e2e/out/tauri.e2e.conf.json. I ran `MSYS_NO_PATHCONV=1 taskkill /T /F /PID 65596` at about 20:30:30Z. It killed 17 processes in the tree, including the app (pid 57616) and its WebView children.
- **After:** no spatial-ide-shell.exe, nothing listening on 5180 or 9223, no leftover process with textid in its command line.
- **Warm log:** `e1-05-warm.log`, 2322 bytes, 15 lines. These are the last 20 lines (all of it from "spatial-ide-shell@0.1.0 dev" on), with ANSI colour codes removed and the Compiling and Building progress lines cut to their first words:

```
> spatial-ide-shell@0.1.0 dev
> vite

  VITE v6.4.3  ready in 770 ms

  ➜  Local:   http://localhost:5180/
  ➜  Network: use --host to expose
     Running DevCommand (`cargo  run --no-default-features --color always --`)
        Info Watching D:\wt\textid\frontends\shell\src-tauri for changes...
   Compiling libduckdb-sys v1.10505.0
   Compiling spatial-ide-shell v0.1.0 (D:\wt\textid\frontends\shell\src-tauri)
   Building [=======================> ] 563/571: spatial… … (progress lines; Compiling duckdb, spatial-engine, spatial-kernel)
     Running `D:/wt-targets/textid\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1796934617.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
```

**Suite (step 5)**
- **Command:** `PREFIX timeout 2400 npm run e2e:admission`, run from the shell folder in its own hold, log `e1-06-admission.log`.
- **Timing and result:** noted time 20:30:54Z. It ended before 20:34:50Z with exit 0 (written to `e1-06-exit.txt`), and every step passed.
- **Exe rebuilt:** the suite's launch rebuilt the exe. After the suite it was sha256 `c64c2ef572eb7f2e33ce1363897b553fdfe2d4bcfd69f6c9d828cc68ad2fb265`, 91893248 bytes, 21:33:36 +0100. The warm-up's was `244b0d41…`. So cargo rebuilt after the suite's launch began, even though the overlay's sha256 is unchanged. The suite rewrote the overlay file at 21:31:02 +0100 (the mtime moved from 20:45:21 to 21:31:02 +0100), with identical content. I did not look into why that triggered a rebuild.
- **Overlay:** sha256 is still `71f983bb…`, the same as the warm-up's.

**Steps 1 to 7**
- **Step 1** (`e1-01-before.txt`, 20:06:28Z): HEAD was 13ef1a77. The porcelain was empty. Both node_modules folders under shell and bundle-viewer exist. D:/wt/textid/node_modules does not exist, and I took the "both" in the brief to mean those two.
  - D:/wt-targets/textid/debug/spatial-ide-shell.exe did not exist before the warm-up.
  - df: C: 45953 MB, D: 60707 MB.
  - No spatial process and no listener on 5180 or 9223.
  - **Fixtures:** 28 files, plus 5 folders. The sorted name and sha256 list is identical to the one in D:/wt-data/m5a-series2-ref/fixtures-first-part.txt (diff clean).
  - 2031 session logs before.
  - The out folder holds 7 render-trace files, a 0-byte app.log, and the overlay (305 bytes, sha256 `71f983bb…`).
- **Step 2:** the PAUSE file did not exist before any launch, so no ACK and no wait.
- **Step 3:** both builds exited 0. The viewer build was at about 20:16Z (it waited for the hold behind another run of this project). The shell build finished by 20:17Z (log e1-03-build-shell.log). Both asset files exist, the porcelain was empty, and the overlay was unchanged. df at the end: C: 46673 MB, D: 60706 MB. Hold logs `m-02-hold.txt` and `m-03-hold.txt`.
- **Step 4:** as above, hold log `m-05-hold.txt`.
- **Step 5 before:** fixtures identical, porcelain empty, no PAUSE, nothing running or listening, D: 56526 MB, C: 46653 MB. After the suite and the leftover stop: C: 46646 MB, D: 56451 MB.
- **Step 6, leftovers:** the log's last line says the app stays running on port 9223, so I stopped it at once. I used the log's line, not the wait loop.
  - I stopped three roots with `taskkill /T /F`: cmd.exe 2484 (created 20:31:02Z), node.exe 49460 (the vite server, created 20:31:05Z, with esbuild.exe 47712 as its child), and spatial-ide-shell.exe 71348 (created 20:33:44Z). The other qualifying processes died with them: node.exe 44344 and 31672, cmd.exe 15232, and the WebView children.
  - **Departure:** esbuild.exe is not on the brief's list of names I may stop. It died only as a child of vite under `/T`. I did not target it.
  - After that no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223 (checked at 20:35:05Z).
- **Step 6, copies:** I copied e1-06-out-app.log (0 bytes) and the render-trace file as e1-06-out-admission-remediation-render-trace-1796934887062.json. The out folder has no app.err.log.
- **Step 6, session logs:** two new logs appeared. `session-1796934617.log` is the warm-up's and `session-1796934825.log` is the suite's; I copied them as e1-05-session-… and e1-06-session-…. None of the 2031 older logs were touched.
- **Step 7:** fixtures diff clean (28 lines, 33 entries). HEAD is 13ef1a77 and the porcelain is empty. df at 20:35:31Z: C: 46646 MB, D: 56451 MB. Nothing of mine runs. I ran `rm -rf D:/wt-data/textid-e1c-1210/warm-store` and it is gone. Under tmp only one top-level folder name is listed: `node-compile-cache`. The suite's own store folder `spatial-textid-store-…` is not there; I did not check whether it was removed or never made.

**The two lines, whole**
```
[TEXTID'] PASS (17506ms): (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the choice's button present and no declaration form under the panel, opened with S-3 on a click; (b) dupkey-refused.parquet opened by the choice after the close of (d)'s open was seen; (c) no-id-column.parquet opened with no choice and no S-3
[DECLARE-SESSION'] PASS (5382ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
```

**All suite step lines** (the summary rows repeat these; long ones cut with `…`, user name masked):
```
e2e: the launched app's store is D:\wt-data\textid-e1c-1210\tmp\spatial-textid-store-tQaf7g (kept)
[ASSERT'] PASS (5509ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-10T20:33:48Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
[PASTED'] PASS (5190ms): same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
[AXISTRAP'] PASS (89ms): axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
[NODEF'] PASS (35ms): a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
[MAP'] PASS (10474ms): (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
[DECLARE-SESSION'] and [TEXTID'] PASS: whole lines above
[DUPKEY'] PASS (254ms): plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
[BOTHNEEDED'] PASS (12004ms): (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
[CONFLICT'] PASS (60ms): asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
[CANCELOPEN'] PASS (474ms): Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
[NOPERSIST'] PASS (36ms): reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
[OVERBOUND'] PASS (1718ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
Full render-trace ledger: D:\wt\textid\frontends\shell\e2e\out\admission-remediation-render-trace-1796934887062.json
This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.
```
The suite printed no fixture sha256 lines. It also printed a DEP0190 deprecation warning from Node about the shell option.

**Red or VOID:** not applicable, so no app.err.log or app.log tails. app.log is 0 bytes and app.err.log does not exist.

**Session logs**
- `session-1796934617.log` (warm-up): 3 lines, no warn or error line.
- `session-1796934825.log` (suite): 1419 lines, no line with the level ` warn ` or ` error `. A case-insensitive search for the word error finds one line, which is a startup policy line: `1796934826061 policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`.

**Processes and pauses:** I stopped the processes listed in steps 4 and 6 and no others. There was no pause: the PAUSE file never existed, and I made no ACK. All three holds, and the two builds' holds, were granted. The viewer build's hold waited behind another run of this project (the MACHINE_WAITING lines in `m-02-hold.txt`). No load-related step failure. The store removed: `warm-store` only.

**Files read:** the fixtures-first-part.txt list in full. The frontends/shell/package.json line for e2e:admission. The README entries for e2e:admission, DECLARE-SESSION', TEXTID' and "The store of a launched app". The head 60 lines of admission-remediation.mjs. The launcher parts of lib.mjs (lines 40 to 120 and 262 to 323). Everything else I read was under my own folder `e1`, and I read the session logs in the app's log folder (names only for the older ones).

**Departures:**
- I wrote `e1-06-exit.txt` (the exit code, from `rc`) inside the suite's own hold call. The hold call has the same shape otherwise.
- The warm-up's wait file shows the hold start at 20:17:46Z, 8 seconds after my noted 20:17:29Z. I counted the warm-up from the launch (20:17:38Z).
- I copied the warm-up's session log (`session-1796934617.log`) as well as the suite's, although the brief asked only for the new ones after the suite. Both were new.

REPORT PATH: state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-series-of-e-1-at-13ef1a77-warm-up-and-second-start-tester-report.md

No call was refused.
