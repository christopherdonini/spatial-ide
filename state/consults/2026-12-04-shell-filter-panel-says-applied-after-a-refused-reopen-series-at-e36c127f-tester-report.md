# shell-filter-panel-says-applied-after-a-refused-reopen: the series at e36c127f, attempt 3 (ADV-2026-12-04-15), the tester's report

*The tester's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (10283 bytes, sha256 e7eaf70beb0e73c96032b3a0d80402a4e0b37dbebda3c7ce223c74ab9b7b1b4e). It was dispatched as logged at 2026-12-04T06:03:05Z and its message was received before 2026-12-04T06:20:50Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T06:03:01.131Z to 2026-12-04T06:19:44.473Z, 58 on claude-sonnet-5-5; its calls: Bash 58, SubagentHandback 1. Of the calls the script lists as naming the main checkout, 29 are the Bash tool's starting folder and 4 name the fixtures folder the brief allowed. The ruling it runs under: `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-15-the-filter-panel-frontend-build-again-at-e36c127f-the-vitest-and-debug-build-stand-the-series-goes-on.md`; its M1 line and its departures were ruled by `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-16-the-filter-panel-series-green-m1-entry-as-observed-both-commits-to-one-worker-a-refusal-quoted-whole.md`. Nothing is changed or masked.*

*The custodian's two sentences, which ADV-2026-12-04-16 asks of this report:*

- *The exe's time (ADV-2026-12-04-16 item 3): the debug exe the suites ran, D:/wt-targets/fpanel-target/debug/spatial-ide-shell.exe, reads 91868160 bytes and a modification time of 2026-12-04T06:06:32Z (the file system, read at filing), inside the `reopen` run's span as the report gives it, later than the time the report's step 4 gives at the same size. The suites' own launch (`tauri dev`) built that dev binary at e36c127f; the full debug build itself was not run again (ADV-2026-12-04-15).*
- *M1 and the Applied line (ADV-2026-12-04-16 item 1): the step's check that no Applied line shows was not seen to fail in the suite, since under M1 the step stopped at its first check, the not-applied line. T-R1's own mutation, M1 in the focused vitest, shows it in the unit tests, by the build worker's run (`state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md`, its table "M1 to M6").*

---

SERIES: green at e36c127f: frontend build, reopen, filter-panel, command-bar, project, regression
M1: red at E-REFUSED, but NOT on `.filter-active` present. It failed earlier in the step, on the not-applied line: "E-REFUSED: the not-applied line reads null, expected "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'"". The custodian should take this wording difference to the advisor.
HEADS: the frontend build and every suite at e36c127f; the full vitest and the debug build stand from a6078876. The M1 run was also at e36c127f plus M1's one-statement change, reverted afterwards.

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff.

Failure classes for this harness:
- Interface: the suites' own `npm run e2e:*` commands against the real debug exe.
- Result claims: every claim below points to a file in D:/wt-data/fpanel/port (p-NN-*).
- Operator-facing lines: all are from this run at e36c127f.
- Assertions: every suite reached its steps, and the M1 run reached its assertion and failed there.

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-e36c127f-tester-report.md (not written, as ordered).

## Before state (step 1, p-40-before.txt)
- HEAD was e36c127f8fd5e7fd3b668bffa10c2db2871f88ae and the porcelain was empty.
- df -m: C: 47300 MB free, D: 53800 MB free.
- No spatial-ide-shell.exe ran, and there were 0 LISTENING rows on 5180 and 0 on 9223.
- All fixtures were present (28 files, plus the 100k-happy-path and filter-zoned folders). The sha256 of filter-zoned.parquet was 92ed800c…fd5f6; 100k-happy-path.parquet was fd0c74ab…ddfb49 (full values in p-40-before.txt).
- Newest three session logs: session-1796361490, 1796356235, 1796356203.
- e2e/out held leftovers from earlier attempts: app.log (0 bytes), reopen-console-ledger-1796361576470.json and tauri.e2e.conf.json.
- Temp: 91 `spatial-` folders, the newest being spatial-store-A0tL97, -Hw76Qi, -T4jKRU, -UWhCG8 and -uwAUVw (04:23 to 04:50, +0100). Full listing in p-40-before.txt.

## Frontend build (step 2, p-41-*)
- Start 06:03:24Z (an early stamp taken before the hold), end about 06:04:40Z.
- Exit: viewer npm ci rc=0, shell npm ci rc=0, `npm run build` rc=0 (p-41-rc.txt).
- Hold and release lines are in p-41-hold.txt: "MACHINE_HOLD shared project=SpatialIDE … affinity=FF" and "MACHINE_RELEASED project=SpatialIDE … (cores 0-7)".
- After the build, HEAD was unchanged and the porcelain was empty.
- Last lines of p-41-build.log, verbatim:
```
src/generated/NOTICE.txt (3506979 bytes)
vite v6.4.3 building for production...
transforming...
✓ 949 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.53 kB │ gzip:   0.37 kB
dist/assets/bootstrap-D4rSiXjT.css  16.23 kB │ gzip:   3.52 kB
dist/assets/index-BEf5j3d4.js       17.51 kB │ gzip:   5.31 kB
dist/assets/bootstrap-2JpGrQMc.js   4,700.71 kB │ gzip: 532.38 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 4.73s
```
- The debug exe (step 4) was 91868160 bytes, modified 2026-12-04 06:18:01 +0100. It was present, so no stop.

## df -m (MB free)
| Boundary | C: | D: |
|---|---|---|
| Before | 47300 | 53800 |
| After frontend build | 47299 | 53863 |
| After reopen | 47271 | 53864 |
| After project (the check before regression) | not recorded separately | not recorded separately |
| After regression | 47271 | 53831 |
| End (step 10) | 47272 | 53815 |

The floors (C: 40960, D: 30720) held throughout. The per-suite df readings are in the p-NN-after-*.txt files (for example p-44-after-reopen.txt).

## Suites
All holds were granted without a wait, and each has a MACHINE_RELEASED line in p-NN-hold-*.txt. D:/wt-data/port-1130/PAUSE was absent at every launch, so there were no pauses and no ACK. Every run was a single start; there was no warm-up. The suites used their own stores, and nothing set an `E2E` or `LOCALAPPDATA` variable.

| # | Suite | Start (UTC) | End (UTC) | Exit |
|---|---|---|---|---|
| 1 | reopen | 06:04:59 | 06:07:43 | 0 |
| 2 | filter-panel | 06:08:03 | 06:08:45 | 0 |
| 3 | command-bar | 06:09:04 | 06:11:00 | 0 |
| 4 | project | 06:11:18 | 06:11:51 | 0 |
| 5 | regression | 06:12:08 | 06:16:43 | 0 |

No FAIL line appears in any of the five logs (grep count 0 each).

The step lines are verbatim in these logs, cut at 420 characters or fewer, in the Summary block of each:
- reopen (p-44-reopen.log): R1 to R9, E-CHANGED and E-REFUSED all PASS.
- filter-panel (p-45-filter-panel.log): OPEN, PANEL', PANELREFUSE', CLEAR' and FIND' PASS.
- command-bar (p-46-command-bar.log): OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL and E-SEL PASS. The FIXTURES line PASS shows filter-zoned.parquet's sha256 unchanged.
- project (p-47-project.log): OPEN, CLAUSES, STYLE, POSE, SAVE, READBACK-FILTER, READBACK-STYLE, READBACK-VIEW, SECOND-SAVE, INSIDE-OPEN, INSIDE-SAVE and NOTICE-S18 PASS.
- regression (p-48-regression.log): A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS' and C2'/C3' PASS.

I did not paste every step line here. If the gate needs them in the report body, ask and I will, or the custodian can read them from the p-NN-*.log files.

## E-REFUSED facts (step 8, from p-44-reopen.log line 20; masked, verbatim)
`[E-REFUSED] PASS (11109ms): R's handle closed (▾ Console — 220 actions (2175 dropped: 2175 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 22 entries after it); "zone" = 'residential' became "zone_gone" = 'residential' in the file's two places; the reopen was admitted; the strip's code skp.filter_unknown_column; the not-applied line read "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'" and no Applied line; the card read ["\"zone_gone\" = 'residential'"], switch true; after Clear neither line, and 71600 non-background pixels`

## M1 run (step 9)
- **Apply script** p-49-m1-apply.mjs: 621 bytes, sha256 c2636196…fb4f.
  - Output: `before sha256 0e709186cfd987025fc4bc280b64f6aabba4533251da79fb0d855dff594fafe5 bytes 7588`, then `after sha256 41b52142c20cdf4c0cd7e9d6e46c1fb85eb1a727e16477043c9315a6c71ff341 bytes 7578`.
  - The pattern `notAppliedToMap ? (` stood exactly once.
- **Run** (p-51-reopen.log):
  - Start 06:17:11Z, end 06:18:21Z, exit 1. The hold and release lines are in p-51-hold-reopen-m1.txt.
  - Step lines: R1 to R9 and E-CHANGED PASS.
  - E-REFUSED failure, whole: `E-REFUSED: the not-applied line reads null, expected "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'"`. Duration was 10915ms.
  - So the mutation turns E-REFUSED red, but at the not-applied-line assertion, not at `.filter-active` present. I did not check why. The `false ? (` change removes the not-applied branch, so that assertion appears to run before the `.filter-active` one.
  - The run was not VOID. No app.err.log was written (only a 0-byte app.log), so I give no log tails.
- **Revert script** p-50-m1-revert.mjs: 621 bytes, sha256 fec450a5…ee3d.
  - Output: `before sha256 41b52142…f341 bytes 7578`, then `after sha256 0e709186cfd987025fc4bc280b64f6aabba4533251da79fb0d855dff594fafe5 bytes 7588`.
  - `git hash-object` of FilterPanel.tsx is 364b548e178bfc60fbc69c0f5afafd063de0314b, equal to `rev-parse HEAD:` of the same file.
  - The porcelain after the revert is empty.
- I did not add M1's entry to reopen.mjs's header.

## New session logs
Each log was copied to p-NN-session-*. None has a ` warn ` or ` error ` line (count 0 each).

| Log | Lines |
|---|---|
| p-44-session-session-1796364400.log | 1366 |
| p-45-session-session-1796364491.log | 512 |
| p-46-session-session-1796364552.log | 2015 |
| p-47-session-session-1796364685.log | 467 |
| p-48-session-session-1796364736.log | 9654 |
| p-51-session-session-1796365038.log | 1345 |

## Processes and pauses
- After each of the five suites and the M1 run, step 6 stopped exactly one process: `spatial-ide-shell.exe` with command line `"D:/wt-targets/fpanel-target\debug\spatial-ide-shell.exe"`. The pids were 71948 (filter-panel), 21432 (command-bar), 18496 (regression) and, in the project and M1 runs, the same one app each. The reopen run left nothing to stop.
- After every check, no spatial-ide-shell.exe ran and there was no LISTENING row on 5180 or 9223.
- No pauses.

## Step 10
- Fixtures: the sorted sha256 lists before and after are identical (28 files), and the sizes are identical (p-52-fb.txt, p-52-fa.txt).
- HEAD is e36c127f8fd5e7fd3b668bffa10c2db2871f88ae and the porcelain is empty.
- Temp folders: before 91, after the run 94. The three new ones were spatial-store-2LEgfz, spatial-store-Wv5OeW and spatial-store-kgiq7w, with times matching the filter-panel, command-bar and regression runs.
- Removal: all five suites were green and the M1 run was not VOID, so I removed those three folders by literal paths. After that 91 `spatial-` folders remain, the same as before. The reopen, project and M1 runs left no store folder of their own.
- Nothing was removed from D:/wt-targets, and the frontend's output was left alone.

## Departures
- Step 2's three commands ran in one hold through a script (p-41-build.sh), because the brief asked for one hold while also saying one command per hold. The suites and the M1 run also ran through a one-line wrapper script (p-43-run.sh) so the start and end times land in a file. The hold line itself followed the brief's shape.
- p-41-times.txt's start time (06:03:24Z) was stamped before the hold was granted.
- My copy step for e2e/out files copied every file newer than p-40-before.txt, not only each run's own new ones. So the p-NN copies include files from earlier runs in the series (visible in `ls p-51-*`).
- The first removal try used `$TEMP` in the path and was refused by the safety check. I reran it with literal paths and it went through.

## Stops
None.
