# open-path-hive-key-and-footer-column-alignment: R6, the regression suite, at 4a099740 (green)

*The tester's report on the form's R6p and R6 (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`, section 6) at the branch head 4a09974033a48f260511d8fb976e6daa71e382d3, on port 5180, once. Filed by the custodian from the tester's final message, below the rule, byte for byte with the two-space indent the harness adds removed (8559 bytes, sha256 573b82acda26009a71860e1a4529ca7ab78ad236b6f1196f3ffd095b7db9ab44). The tester was dispatched as logged at 2026-12-03T22:45:12Z, and its message was received before 2026-12-03T23:10:07Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T22:45:06.571Z to 2026-12-03T23:09:21.510Z, 47 on claude-sonnet-5-5; its calls: Bash 46, SubagentHandback 1; of the calls naming the main checkout, 23 are by the working folder alone and 4 name the shared fixtures folder the brief lets it list. The custodian read the run's logs in D:/wt-data/openpath/r6: the suite's exit file reads 0, and its summary table has 17 PASS rows, 0 FAIL and 1 INFO; two PASS rows (A5'/A6' and B2'/B3') each cover two steps, which is how the report counts 19. The report says D:/wt-data/port-1130 does not exist; the custodian's listing before the dispatch showed that folder, empty, with no PAUSE.*

---

R6: regression green at 4a099740

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No override, no context handoff. Local token evidence: not at hand.

Four failure classes for this harness:
- Interface: the suite's own `npm run e2e:regression`, which launches the real Tauri app and drives it over CDP. No store or `SPATIAL_E2E_` variable was set by me.
- Result claims: all point to files in D:/wt-data/openpath/r6 (r6-01 to r6-09).
- Operator-facing lines: the step lines and summary below are copied from r6-06-regression.log, from this run at this commit.
- Assertions: every step line is a PASS from the suite's own assertions. I did not rerun anything.

**Before state (step 1, r6-01-before.txt)**
- HEAD was 4a09974033a48f260511d8fb976e6daa71e382d3. The porcelain was empty.
- No spatial-ide-shell.exe was running. The LISTENING count on 5180 and 9223 was 0.
- 100k-happy-path.parquet was among the 31 fixture files. Its sha256 is fd0c74ab…ff49.
- The newest three session logs were session-1796141003, session-1796141081 and session-1796141178.
- frontends/shell/e2e/out did not exist.
- The temp folder had 86 `spatial-` folders. None were in-flight ones.
- D:/wt-data/port-1130 does not exist, so there was no PAUSE, no ACK and no pause time.

**R6p (times are by `date -u` around each hold plus command, so they include the hold wait)**

| Command | Exit | Start | End | Elapsed |
|---|---|---|---|---|
| npm ci, bundle-viewer | 0 | 22:45:51Z | 22:45:59Z | 8 s |
| npm ci, shell (timeout 1190) | 0 | 22:46:08Z | 22:46:31Z | 23 s |
| npm run build (timeout 1160) | 0 | 22:46:39Z | 22:47:11Z | 32 s |

- Last lines of r6-02-npmci-viewer.log, verbatim:
  - `Run npm audit for details.`
  - `npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:`
  - `npm warn allow-scripts   esbuild@0.28.2 (postinstall: node install.js)`
  - `npm warn allow-scripts`
  - `npm warn allow-scripts Run npm approve-scripts --allow-scripts-pending to review, or npm approve-scripts <pkg> to allow.`
- Last lines of r6-03-npmci-shell.log: the same four allow-scripts warnings, with esbuild@0.25.12.
- Last lines of r6-04-build.log, verbatim, with ANSI colour codes dropped:
  - `dist/index.html 0.53 kB │ gzip: 0.36 kB`
  - `dist/assets/bootstrap-D3N92M-r.css 16.21 kB │ gzip: 3.51 kB`
  - `dist/assets/index-CpGho2sI.js 17.51 kB │ gzip: 5.31 kB`
  - `dist/assets/bootstrap-C-4bZFOR.js 4,700.13 kB │ gzip: 532.22 kB`
  - `(!) Some chunks are larger than 500 kB after minification.` followed by the usual rollup advice.
  - `✓ built in 4.40s`
- After R6p, HEAD was unchanged and the porcelain was empty.
- viewer-asset-hashes.json is 261 B, with a file time of 23:46 local, which is 22:46Z. NOTICE.txt is 3,506,979 B, with a file time of 23:47 local, which is 22:47Z.

**Debug build (r6-05-debugbuild.log)**
- Exit 0. Start 22:47:19Z, end 23:00:20Z. Cargo reported `Finished dev profile [unoptimized + debuginfo] target(s) in 12m 59s`.
- The last 20 lines of the log are `Compiling …` lines for the crates below, then the Finished line. Their order was:
  - rfd v0.16.0
  - twox-hash v2.1.3
  - sif-itree v0.4.1
  - parquet v58.4.0
  - geo v0.33.1
  - axum v0.8.9
  - wkb v0.9.2
  - futures v0.3.33
  - windows-sys v0.60.2
  - spatial-skp
  - spatial-ide-shell v0.1.0
  - spatial-renderer
  - tao v0.35.3
  - spatial-data-plane
  - open v5.4.1
  - webview2-com v0.38.2
  - duckdb v1.10505.0
  - spatial-engine
  - spatial-kernel
- The exe is D:/wt-data/openpath/target/debug/spatial-ide-shell.exe, 91,858,432 B, with a file time of 00:00 local on 2026-12-04, which is 23:00Z.

**df -m (MB available)**

| Point | C: | D: |
|---|---|---|
| Start | 42909 | 47858 |
| After R6p | 42905 | 47601 |
| After the build | 42907 | 40583 |
| After the launch | 42912 | 40490 |
| End | 42912 | 40480 |

C: stayed above 40960 and D: above 30720 at every boundary.

**R6**
- No warm-up came first. The run reached its step lines on the first launch.
- Start 23:00:33Z, end 23:08:02Z, about 7.5 minutes. Exit code 0 (r6-t6rc.txt).
- r6-07-cargo-at-launch.txt, taken at 23:02:39Z, shows one process: `rustc.exe 79772 spatial_ide_shell_lib`. The suite's own launch was still compiling the shell lib crate when I listed.
- I did not read the hold and release lines. They went to the background task's output, which I was told not to read.
- The app store was fresh, created by the suite's own code at a spatial-store-<id> folder in <profile> temp.
- Step lines from r6-06-regression.log, verbatim, cut at about 420 characters with `…`:
  - `regression: mount-readiness gate PASSED after 2176ms (.app-header and window.__SPATIAL_E2E__.openPath both present)`
  - `[A1'] PASS (2ms)`
  - `[A3'] PASS (104ms)`
  - `[A4'] PASS (6259ms): overall 26.8% non-bg; 6/9 grid cells > 5%; "Zoom to layer" present (settled=true)`
  - `[A5'/A6'] PASS (4284ms)`
  - `[A7'] PASS (15452ms)`
  - `[A8'] PASS (6647ms)`
  - `[A9'] PASS (11065ms): … hovered … "id 21981 @ (2604354.373, 1202780.000)"; moved to emptiest cell (#0, 35.0%) -> hover-readout gone`
  - `[K6] PASS (55593ms): (i) continuous: … refusal text verbatim ("Features here are below pick resolution — zoom in to inspect them.") …`
  - `[K7] PASS (122674ms): 15/15 discrete zoom-OUT notches … render trace went quiet … on 15/15 notches (last trace count 17540); .residency-status … = "Filling has finished for this vie…`
  - `[CURSOR'] PASS (285ms): hover cursor "crosshair", mid-drag cursor "grabbing"`
  - `[FIND'] PASS (22285ms): applied "id > 99900" … .residency-status settled to "Showing all 99 features in view"; …`
  - `[MP'] PASS (3480ms)`
  - `[PT'] PASS (5139ms)`
  - `[LN'] PASS (4955ms)`
  - `[B2'/B3'] PASS (29ms)`
  - `[ABSENTCRS'] PASS (5138ms): … EPSG:2056 catalog entry … admitted: CRS row "EPSG:2056 — caller-asserted by os-user <user> ...", …`
  - `[C2'/C3'] PASS (4965ms): (a) admitted; Identity "session-ordinal:file_row_number — by-construction-within-generation"; … (b) refused engine.identity_unusable …`
  - `[NET'] INFO (3ms): no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)`
- The summary table lists 19 PASS rows and one INFO row (NET'). It has no FAIL row. The full table is in r6-06-regression.log, with the same text as the step lines above.
- The suite named its render-trace ledger as `regression-render-trace-1796339282052.json`, 9,044,687 B.
- The failure-case log tails (app.log, app.err.log) were not needed because the run was green. app.log is 0 B and app.err.log was never written.

**Session log**
- One new log: session-1796339011.log, 9666 lines. It has 0 lines with ` warn ` or ` error `.

**Processes and pauses**
- I stopped one process, after the run: spatial-ide-shell.exe pid 43860, command line `"D:/wt-data/openpath/target\debug\spatial-ide-shell.exe"`.
- I used `taskkill /T`, which also ended its child processes, pids 48668, 35952, 34232, 47404, 41144 and 51752. These were its WebView2-side children. I did not read their names.
- No node.exe, cmd.exe, cargo.exe or rustc.exe matched at that point.
- Afterwards no spatial-ide-shell.exe ran and no LISTENING row was on 5180 or 9223.
- There were no pauses.

**Step 7**
- The fixtures' sorted sha256 lists, before and after, have an empty diff.
- HEAD is 4a09974033a48f260511d8fb976e6daa71e382d3. The porcelain is empty.
- The temp folder's `spatial-` folders went from 86 to 87 after the run.
- The one new folder was `spatial-store-jwHMQ3`, the suite's scratch store. R6 was green, so I removed it by literal path. The count is back to 86, and I removed nothing else.

**Departures**
- Hold, command and file times are by `date -u` around the whole call, so they include hold waits. Each wait looked short.
- Fixture lists went to temporary files in the r6 folder (r6-fix-before.tmp and r6-fix-after.tmp), not to the r6-NN names.
- I copied files from e2e/out as r6-08-<name>: app.log, the render-trace JSON and tauri.e2e.conf.json. tauri.e2e.conf.json was written at the launch, not copied for any failure.
- I built `r6-t*.txt` timing and exit-code files, and a process list in r6-08-procs.txt.
- I did not read frontends/shell/e2e/README.md before the run. I used the package.json script `e2e:regression` and the brief's command as given.
- The compile listing (r6-07) was taken at about 126 s, not 120 s.
- No stops fired.

REPORT PATH: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-r6-regression-at-4a099740-tester-report.md (I did not write it.)
