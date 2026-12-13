# shell-filter-panel-says-applied-after-a-refused-reopen: the series at a6078876, attempt 2 (ADV-2026-12-04-13), the tester's report (RED: reopen's E-REFUSED, at its first fill)

*The tester's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (10463 bytes, sha256 90bdfbe7dd1320a40ebe9277ee7d69639a9d23822badcf2557565924d42dd8a0). It was dispatched as logged at 2026-12-04T05:00:52Z and its message was received before 2026-12-04T05:21:57Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T05:00:47.226Z to 2026-12-04T05:20:56.750Z, 469 on claude-sonnet-5-5; its calls: Read 2, Bash 836, Write 6, SubagentHandback 1. Of the calls the script lists as naming the main checkout, 418 are the Bash tool's starting folder and 6 name the shared fixtures folder the brief allows; none reads or writes there otherwise by that list. The red went to the advisor before anything else; ADV-2026-12-04-14 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-14-the-filter-panel-series-red-at-e-refuseds-first-fill-the-steps-own-fault-one-statement-the-series-on-from-reopen.md`) rules on it. Nothing is changed or masked.*

---

STOP: step 5.1, `reopen` ended red at E-REFUSED. Its first action, `page.fill` into `input.filter-predicate`, timed out after 30000 ms. The element resolved but was "not visible". Exit 1, not VOID, not the bound. Per the brief's stops I started nothing further. `filter-panel`, `command-bar`, `project`, `regression` and the M1 run were not run.
SERIES: red at a6078876: reopen: E-REFUSED FAIL (35235ms): "E-REFUSED: page.fill: Timeout 30000ms exceeded." R1 to R9 and E-CHANGED were PASS.
M1: not run
T-R: T-R1, T-R2, T-R3, T-R4, T-R5 and T-R6 each passed in step 3 (all 1613 tests passed; T-8 passed too).

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-a6078876-attempt-2-tester-report.md (not written; this message is the report)

**Identity.** I observed myself as Sonnet 5.5 (claude-sonnet-5-5), the model my definition gives. There was no model override and no context handoff. I have no usage figures at hand.

**Four failure classes, for the harness.**
- Interface: the product's own `npm run` scripts, with the real app on WebView2 and no store or `SPATIAL_E2E_` variables. Every command used `CARGO_TARGET_DIR=D:/wt-targets/fpanel-target`.
- Result claims: every claim below points to a file in D:/wt-data/fpanel/port (p-NN names).
- Operator-facing lines: each describes this run at a60788768.
- Assertion reached: the vitest reached its assertions. The `reopen` suite did not reach E-REFUSED's assertions, only its setup (the fill). So there is no E-REFUSED measurement to hand a gate. What I have is a red setup step, and I name no cause.

**Before state (step 1, p-11-before.txt)**
- HEAD was a60788768eceab194742840113dcefc6c266f8e9 and the porcelain was empty.
- C: 47377 MB and D: 60911 MB free, both above the floors.
- No spatial-ide-shell.exe was running. LISTENING rows on 5180 and 9223: 0.
- Every fixture the suites name was present in the shared fixtures folder: 100k-happy-path, filter-zoned, absent-crs-contradicted, line-l1, multipolygon-f1, no-crs-refused, no-id-column, point-p1, slow-filter-scan, string-id-refused. `parcels.parquet` and the other names the suites make themselves are not in that folder.
- The three newest session logs were session-1796356235, -1796356203 and -1796356171.
- e2e/out did not exist before.
- The temp folder held 91 `spatial-` folders (listing in p-11-before.txt).

**Frontend build (step 2)**
- p-12-start.txt gives start 05:01:21Z and end 05:02:27Z, exit 0 (p-12-rc.txt).
- The three commands, `npm ci` twice and `npm run build`, were chained in one hold.
- HEAD and the porcelain were unchanged after it.
- Last 20 lines of p-12-build.log: `generate:notice` wrote `src/generated/NOTICE.txt` (3506979 bytes). The second vite build then transformed 949 modules and ended with "built in 4.51s". It also printed the chunk-size warning for bootstrap-2JpGrQMc.js (4,700.71 kB), the usual large-chunk notice.

**Full vitest (step 3, p-13-vitest.log)**
- Start 05:02:36Z, end 05:03:29Z, exit 0. It reported its own duration as 49.11s.
- Hold: `MACHINE_HOLD shared project=<m> …`. Release: `MACHINE_RELEASED project=<m> …`.
- Counts: Test Files 127 passed (127). Tests 1613 passed (1613). Failed: 0.
- Lines for T-8 and T-R1 to T-R6 (all ✓, at p-13-vitest.log lines 12177, 12190, 12197, 12333, 12433, 12471, 12515):
  - `✓ src/App.reopen.test.tsx > … > T-8: the saved filter and clauses apply in the admission's turn, so the first look runs under them 171ms`
  - `✓ src/App.reopenNotApplied.test.tsx > … > T-R1 (baseline arm): a reopen whose first look is refused shows the not-applied line and no Applied line, with saved cards and with a saved filter alone 559ms`
  - `… T-R2 (candidate arm): the same, through the session's first look 293ms`
  - `… T-R3 (both arms): the not-applied line stands while the first look is in flight, and its issued outcome turns it into Applied 595ms`
  - `… T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line 808ms`
  - `… T-R5 (both arms): a refused Apply's recovery re-issue of the saved filter, when issued, turns the line into Applied; when refused, the line stands 1312ms`
  - `… T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line 1275ms`

**Debug build (step 4, p-14-debugbuild.log)**
- Start 05:03:38Z, end 05:16:03Z, exit 0. Cargo reported `Finished dev profile … in 12m 23s`.
- The hold and release lines are in p-14-hold.txt and p-14-release.txt (same shape as above).
- D:/wt-targets/fpanel-target/debug/spatial-ide-shell.exe is 91868160 bytes, modified 2026-12-04 06:15:56 +0100.
- Last lines of the log are the Compiling lines for spatial-skp, spatial-ide-shell, spatial-renderer, tao, spatial-data-plane, webview2-com, duckdb, spatial-engine and spatial-kernel, then Finished.

**df -m (MB free)**

| Boundary | C: | D: |
|---|---|---|
| Before (step 1) | 47377 | 60911 |
| After frontend build | 47375 | 60901 |
| Before debug build | 47346 | 60900 |
| After debug build | 47355 | 53888 |
| After `reopen` | 47360 | 53802 |
| Final | 47360 | 53801 |

**Suite 1, `reopen` (p-20-reopen.log)**
- Start 05:16:27Z, end 05:19:36Z, exit 1 (p-20-rc.txt).
- Hold: `MACHINE_HOLD shared project=<m> …`. Release: `MACHINE_RELEASED project=<m> …`.
- PORT: no PAUSE file existed before launch, so there were no pauses.
- Step lines (the long ones cut with `…`):
  - R1 PASS (5124ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there
  - R2 PASS (8916ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
  - R3 PASS (26ms): saved into P through the hook; spatial://project/e6e88e4c13bb0230b30a1324ff69928f; locators machine-recorded,project-relative
  - R4 PASS (18ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept
  - R5 PASS (5086ms): another file opened; the first handle's close_dataset row is at ok (▾ Console — 146 actions …); the close_dataset row has 18 entries after it)
  - R6 PASS (3991ms): opened; the open_project request carries answer and relink null, outcome ok (▾ Console — 153 actions …); … filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit
  - R7 PASS (20ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged
  - R8 PASS (5391ms): P's handle closed (▾ Console — 162 actions …); Q (a hand copy of P) gave S8 with its text; the same choice opened it (…); folders.json lists both folders
  - R9 PASS (10343ms): P2's handle closed (▾ Console — 186 actions …); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project
  - E-CHANGED PASS (10342ms): F4's predecessor handle closed (▾ Console — 203 actions …); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The data differs from what the project recorded when it was saved. In the file: mtime. The project was opened on the data as it is now."]
  - E-REFUSED FAIL (35235ms): see the next section.

**The failing step (what the log records, not a diagnosis)**
```
[E-REFUSED] FAIL (35235ms): E-REFUSED: page.fill: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('input.filter-predicate')
    - locator resolved to <input value="" type="text" class="filter-predicate" placeholder="e.g. zone = 'residential'"/>
    - fill(""zone" = 'residential'")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not visible
    - retrying fill action
    - waiting 20ms
    2 × … element is not visible … 59 × … element is not visible … (retry waits 100 ms, then 500 ms)
```
- The step never reached the card, the not-applied line, the `.filter-active` check or Clear.
- E-REFUSED's facts (step 8) are therefore not available. There is no E-REFUSED PASS line.

**Logs and sessions for the red run**
- app.log is 0 bytes (p-20-app.log). There is no app.err.log in e2e/out.
- New session log: session-1796361490.log, 1236 lines, copied as p-20-session-session-1796361490.log. It has no ` warn ` or ` error ` level lines. Its only match for "error" is line 3, the recovery-policy text.
- Other copies: p-20-reopen-console-ledger-1796361576470.json and p-20-tauri.e2e.conf.json. The listing is in p-20-out.txt.
- The suite removed its own store and folders. They did not appear in the temp listing afterwards.

**Processes, port and pauses**
- After `reopen`, no spatial-ide-shell.exe was running and 0 LISTENING rows were on 5180 or 9223. The scan for fpanel-path processes found none, so I stopped none (p-20-after-reopen.txt).
- No pause was ever active.

**Step 10 (p-30-*.txt)**
- Fixtures: names, sizes and sha256 are identical before and after (empty diff).
- HEAD is still a60788768eceab194742840113dcefc6c266f8e9, and the porcelain is empty.
- Temp `spatial-` folders: 91 before and 91 after, with no new and no gone ones. I removed nothing, since the series was not green.

**Departures and stops**
1. The stop above.
2. Step 2: the hold and release lines were not written to a file. I only saw them in the task output, which I was told not to read. p-12 has start, end, rc and the logs but no hold line. From step 3 on, hold and release went to p-NN-hold.txt and p-NN-release.txt.
3. Step 2's three commands ran chained in one hold, as the brief's "one shared hold".
4. My after-script p-17-after.sh failed to copy the new session log, because `read` ate the backslashes in the path. The log was copied by hand, with the same name, right afterwards. No other effect.
5. The `df` boundary "before vitest" is the "after frontend build" row, because p-13-df-before.txt was taken just before the vitest.
6. I waited for notices by reading my own logs, not by sleeping.
7. In the first read-only check I listed the `port-1130` folder. It was empty.
8. Nothing was changed in the repository, and there was no git write. No M1 script was applied. p-15-m1-apply.mjs and p-16-m1-revert.mjs were written but never run.

Files, all under D:/wt-data/fpanel/port: p-11-before.txt, p-12-*, p-13-vitest.log, p-14-debugbuild.log, p-20-reopen.log, p-20-after-reopen.txt, p-30-final.txt, p-30-fixtures-after.txt, p-30-temp-after.txt, p-17-after.sh.
