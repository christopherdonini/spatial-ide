LAYERS, FINAL TESTS at 761c293f4: unit files 3, tests 35/0; suites admission PASS 14/14, reopen PASS 12/12, recover PASS 3/3, second-open PASS 2/2; panic lines not captured; windows lost none; floors held yes

All times are 2026-12-30 UTC. Logs are in D:/wt-data/layers-1230/t-final/logs/, and `runs.log` there holds the begin, end and exit lines.

**Checkout** (D:/wt/cutarea-build-1227)
- `git checkout --detach 761c293f45ee34b9ecea2835e8a1196f92a8f363` gave rc 0.
- `git status --porcelain` was empty, and `HEAD:frontends/shell/src/look.css` is 7bc5350b33d2b745e74d47365cd940e880cbe1eb.
- `git diff --stat b7530f051 HEAD -- engine kernel protocol renderer frontends` exited 0 with no output, so no file under those five folders differs (`diff-stat.log`).
- At the end (15:36:59) HEAD was the same, the status empty, no shell process running and nothing listening on 9223 or 5180.
- On leaving b7530f051, git warned that 3 commits are not connected to any branch: d85849c43, 6c1f72aff and b7530f051. If a record cites them, a branch or tag would keep them. I made none.

**Unit tests** (in frontends/shell, `npx vitest run <file> --reporter=verbose`)

| File | Passed / failed | Exit | Begin to end | Log |
|---|---|---|---|---|
| `src/App.layout.test.tsx` | 11 / 0 | 0 | 15:22:34 to 15:23:01 | `unit-app-layout.log` |
| `src/project/RecoveryOffer.test.tsx` | 11 / 0 | 0 | 15:23:01 to 15:23:09 | `unit-recovery-offer.log` |
| `src/layout/StudioLayout.test.tsx` | 13 / 0 | 0 | 15:23:09 to 15:23:25 | `unit-studio-layout.log` |

R5 and R8 ran and passed in the first file. SB1 and SB2 ran and passed in the third.

**Builds**
- `npm run build`: 15:23:25 to 15:25:15, exit 0, with Vite's large-chunk warning (`npm-build.log`).
- `cargo build --no-default-features --locked --manifest-path src-tauri/Cargo.toml`: 15:25:15 to 15:29:22, exit 0 (`cargo-build.log`). The log compiles only `spatial-ide-shell`. DuckDB was not compiled again, so there was no compiler line to check.

**Suites**

| Suite | Command | Exit | Begin to end | Steps | Log |
|---|---|---|---|---|---|
| admission | `npm run e2e:admission` | 0 | 15:29:25 to 15:33:08 | 14 PASS, 0 FAIL or SKIPPED | `admission.log` |
| reopen | `npm run e2e:reopen` | 0 | 15:33:11 to 15:35:08 | R1 to R10, E-CHANGED, E-REFUSED PASS | `reopen.log` |
| recover | `node e2e/recover.mjs` | 0 | 15:35:10 to 15:36:10 | RUN-1, RECOVER, DISCARD PASS | `recover.log` |
| second-open | `npm run e2e:second-open` | 0 | 15:36:11 to 15:36:43 | E-SECOND, E-CRASH-UNLOCK PASS | `second-open.log` |

- **Reports:** each suite's files from e2e/out are in `logs/<suite>-out/`, copied before the next suite started. second-open writes no report file, so its log is its output.
- **What the app printed:** `app.log` gained 0 bytes at each of the four launches, so the launched app's output was not captured. second-open's app B wrote its own `second-app.log` (203 bytes): a session-log line and an expected-origin line, with no panic and no interrupt line.
- **Window:** no log holds a "page or browser has been closed" message.
- **admission:** it leaves its app open by design. After it, the app was still running (pid 70756, from this checkout's target) and 9223 was listening. I ended its launch tree with `taskkill /T /F` on root pid 84020, the process whose command line names this checkout's e2e overlay. `appfree.sh` then passed.
- **The other three:** each suite ended its own app, and `appfree.sh` passed before each following suite.

**Hold**
- One shared hold: asked 15:22:31, granted 15:22:34, released 15:36:46 (rc 0).
- `machinehash.sh` exited 0 before it. `floor.sh` exited 0 at the start and at the end, and `appfree.sh` exited 0.

**What these results do and do not show (the four failure classes)**
1. **Product interface:** the suites drive the real app but use DEV hooks for opening paths and choosing folders, so the native pickers are not exercised. No run here checks how the changed `look.css` looks.
2. **Results exist:** every result above has its log in the folder named.
3. **Operator-facing lines:** I wrote no results file. The times the suites print are not measurements, and I make no speed claim.
4. **Assertions reached:** every test and step listed printed its pass, and vitest reports no skipped test. I ran no mutations.

**Departures**
- All runs went through one script, `t-final/run.sh`, inside the one hold.
- The end-app step is `t-final/endapp.ps1`. It matches on process command lines and prints only ids and names.
- Vitest ran with the verbose reporter so the test names show.
- `tauri.e2e.conf.json` was copied into each `-out` folder along with the reports.
- The suite logs, and `second-app.log`, contain paths under a profile. Screen them before any of them goes into the repo.

**Model:** Claude Sonnet 5.6 (claude-sonnet-5-6). I know of no model override, and there was no context handoff.

REPORT PATH: state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-final-tests-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
