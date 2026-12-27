COVERING BRANCH, MAIN TAKEN IN: head 4667f654b2499802feceafd78138bfc125cfc5b7, parents 71f3f5b30 and eed70f6ab; conflicts 1 files; members added 0; lines of the branch that differ 0, each explained yes (none to explain); Rust 1477/0; shell 1961 of 1961; backend 131; size 68 files, 4133 added, 185 removed; published yes

1. Start was as briefed (head, empty status, merge base). `git merge --no-ff --no-commit` exit 1; the one conflict is in protocol/skp/SKP-V0.md, at the end of section 8.
2. Resolved by my script w/resolve.mjs, exit 0, then `git add`: main's note on dates, one blank line, this branch's skp/0.23 entry with its last line under it. No word changed.
3. engine/README.md: says what both meant (main's sentence that the filter takes a date column, and the branch's unplaced-rows entry and governed-by additions, are all there).
   kernel/tests/skp_projection.rs: says what both meant (main's new date-filter test, decimal X1 and lease wait, and the branch's `unplaced_rows: false` in `base_request`, which main's new test builds through).
4. Nothing added. A search of the Rust `ViewportQueryRequest {` sites showed none without the member; `tsc`, the shell suite and both Rust runs agree.
5. Before the commit:
   - `node w/compare.mjs`, exit 0: 68 files on each side, 4318 added and removed lines, none differing.
   - Conflict marks: none in the three shared files or anywhere outside state/ and governance/; the marks the search found in state/ are text in a filed report equal to main's.
   - `git diff --cached --check eed70f6ab…` exit 0.
   - No lockfile, package.json, Cargo.toml, workflow or capabilities file differs from main's; no file under governance/ or state/ differs; KNOWN-LIMITATIONS.md has the same blob as main's.
   - `skp/0.22` outside governance/, state/ and site/ (19 lines, none changed, no finding; all are history or lists of entries, and none says the host speaks it now): protocol/skp/SKP-V0.md lines 495, 1299, 1303, 1311, 1370, 1426, 1440, 1463, 1518, 1576, 1648, 1690, 1737; protocol/skp/src/v0/mod.rs lines 177, 179; protocol/skp/tests/conformance/README.md lines 128, 132, 134; protocol/skp/tests/fixtures.rs line 1091. I also left site/ out of that search, one folder more than the brief excludes.
6. Runs, each in a shared hold, each floor check above the floor:
   - frontends/shell `npm ci` (its lockfile changed by the merge) exit 0, `npm run build` exit 0. No `npm ci` in renderer/bundle-viewer (its lockfile did not change).
   - `npx tsc --noEmit` exit 0. `npx vitest run` exit 0: 158 files, 1961 tests; suite begin 2026-12-27T06:01:25Z, end 06:03:15Z.
   - `cargo fmt --all -- --check` exit 0. `cargo test --locked --workspace --no-fail-fast` exit 0: 1477 passed, 0 failed, 81 ignored.
   - src-tauri `cargo test --locked` exit 0: 131 passed, 0 failed.
7. `verify-test-claims` exit 0, PASS (1506 claimed tests, 446 files). `verify-cites` PASS, exit 0 (7182 files; 328 loose references advised).
8. One commit with `git commit -s -F`, exit 0; one sign-off line; the two trailers as given.
9. `git status --porcelain` empty; parents 71f3f5b3067588e016e9f5c2b0614b1218126404 and eed70f6ab3b7e0aeefcb858525fdd7b1683d19b7; shortstat against main as in the first line, added plus removed 4318.
10. `git push origin cut/covering-unplaced-rows`, alone in its call, 71f3f5b30 to 4667f654b. The pull request was not touched.

Departures: the first `verify-cites` run went to the background after 180 s and its exit code was not captured (its log ended in PASS), so I ran it a second time with the code written to the log. The merge and the other git commands ran from the worktree.
Model observed: Sonnet 5.6 (claude-sonnet-5-6); no override; no context handoff.
Logs are in D:/wt-data/pa-mainin-1227/w.

REPORT PATH: state/consults/gates/2026-12-27-covering-unplaced-rows-main-taken-in-with-the-cut-area-repair-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged. The custodian read the exit codes and the counts of the Rust and the shell run in the logs, and the parents and the size from git: as reported. The run of the whole shell suite stood beside the records gate of ledger 1227m, which was started at 2026-12-27T05:56:17Z and read as ended at 2026-12-27T06:17:42Z; no test failed or ran past its limit.*
