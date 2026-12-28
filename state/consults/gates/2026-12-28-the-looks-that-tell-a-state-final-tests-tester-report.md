*The tester's report on the tests of the final head, filed by the custodian as it came.*

STATE LOOKS, FINAL TESTS at 727326f75: unit files 4, tests 51/0; suites command-bar PASS 15/15, filter-panel PASS 5/5, layout PASS 13/13, selection PASS 18/18; panic lines 0 interrupts, others 0 seen in the logs I have (the app's own stderr was NOT captured, so this is not established for the four app runs); windows lost none; floors held yes

All in D:/wt-data/astra-prev-1227/t-st-final. Run on 2026-12-28, times UTC. Each run was made once.

HEAD AND DIFF
- D:/wt/cutarea-build-1227 detached at 727326f7564b358c0b0cfc4f3f4cb4cb7fa08c04; status empty before and after; look.css blob 826f78481ba775ce5a163bc073478eac251f3766.
- diffstat.log (501b534f6 to head): 4 files, 16+ 8-: engine/src/predicate.rs, frontends/shell/e2e/admission-remediation.mjs, kernel/src/publish/error.rs, kernel/src/publish/mod.rs.

RUNS, hold 1 (hold-1.txt), all in frontends/shell

| Command | Begin | End | Exit | Result | Log |
|---|---|---|---|---|---|
| npx vitest run src/layout/StudioLayout.words.test.tsx | 08:24:01 | 08:24:21 | 0 | 1 passed, 0 failed | unit-1.log |
| npx vitest run src/layout/StudioLayout.test.tsx | 08:24:21 | 08:24:35 | 0 | 13 passed, 0 failed | unit-2.log |
| npx vitest run src/App.layout.test.tsx | 08:24:35 | 08:24:48 | 0 | 11 passed, 0 failed | unit-3.log |
| npx vitest run src/App.command.test.tsx | 08:24:48 | 08:25:02 | 0 | 26 passed, 0 failed | unit-4.log |
| npm run build | 08:25:02 | 08:26:09 | 0 | built | npm-build.log |
| cargo build --no-default-features --locked --manifest-path src-tauri/Cargo.toml | 08:26:09 | 08:29:27 | 0 | recompiled spatial-engine, spatial-kernel, spatial-ide-shell | cargo-build.log |

COMPILER
cargo-build.log names no compiler: DuckDB was not rebuilt. The libduckdb-sys build-script output files in D:/wt-targets/cutarea-build-1227 (dated 12-26 and 12-27) read CXX_x86_64-pc-windows-msvc = Some(clang-cl), 364 lines each, and None 0.

RUNS, hold 2 (hold-2.txt)

| Command | Begin | End | Exit | Log | Report folder |
|---|---|---|---|---|---|
| npm run e2e:command-bar | 08:33:25 | 08:37:45 | 0 | command-bar.log | command-bar-report |
| npm run e2e:filter-panel | 08:37:50 | 08:38:39 | 0 | filter-panel.log | filter-panel-report |
| npm run e2e:layout | 08:38:44 | 08:39:56 | 0 | layout.log | layout-report |
| npm run e2e:selection | 08:40:01 | 08:50:50 | 0 | selection.log | (log only) |

- Suite inputs were left at their defaults; USERNAME was not set. selection.log also prints [EXPORT-TODAY] SKIP, its default.
- Each suite left its app running. I ended it by process id before the next: 67968, 70916, 6456, 28824 (taskkill /T /F).

THE APP'S STDERR
The suites' launch directs the app's output to frontends/shell/e2e/out/app.log. That file is 0 bytes and was last written 2026-12-27T00:10Z, so nothing from these four launches reached it. The four *-report/app.log copies are empty. The panic count therefore covers only the suite logs and cargo-build.log. I did not rerun anything, and I did not open the app's own log folder. An earlier "no other panic" statement resting on this file would have the same gap; I have not checked any.

DEPARTURES
- A stray call of mine: hold.sh with the argument --none took a shared hold at 08:30:55, ran nothing (exit 126) and released it at 08:30:59. It left the files --none and --none-status.log in t-st-final.
- While the first hold ran I made one call that only echoed "waiting-for-notice", against the rule on calls made to pass time.
- Profile names in the logs are masked as <user> as the logs were written.

STATE AT THE END
No hold and no booking; ports 5180 and 9223 not listening; no app process of mine; checkout at the head, status empty. Both holds had floor.sh rc 0 at the start and end, appfree rc 0 and release rc 0. Logs are each under 15 KB.

TESTER ITEMS
- Model observed: Sonnet 5.6 (claude-sonnet-5-6). Override: none.
- Context handoffs: none during this order (earlier compactions were reported with the previews).
- Interface: the product's own unit files, build commands and suite npm scripts.
- Result claims point to the logs and reports above. No results file in the repository was written, and no speed is claimed.
- Assertions reached: each suite printed its check rows with a verdict (counts above); each unit file printed its test totals.

No call was refused.
