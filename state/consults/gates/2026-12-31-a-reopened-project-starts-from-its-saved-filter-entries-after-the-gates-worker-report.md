ENTERED, the three entries after the build gates, head a183c431ef03c66481ad29268d78eb5fc0e4f790: T6's eight lines green and red under the reviewer's mutation, both comment lines changed, 376 of 400 lines in 5 of 5 files
REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-entries-after-the-gates-worker-report.md

**Commits** (new, on top of 3f65d5aa0; worktree `D:/wt/mk-build-1231` clean, not published)
- 99724d9f0 `test: T6 also holds that another open of the run is given no base`. `kernel/tests/recovery.rs` alone, the eight lines taken from `gate-reviewer.md` by script. T6's doc comment is unchanged.
- a183c431e `docs: two comment lines on a reopen's saved filter`. `kernel/src/session_history.rs` and `KNOWN-LIMITATIONS.md`, one line each. Each old text was counted once before the change.

**Whole branch against 443a6bc9c** (added, removed, sum, ceiling)

| File | Added | Removed | Sum | Ceiling |
|---|---|---|---|---|
| `KNOWN-LIMITATIONS.md` | 2 | 2 | 4 | 5 |
| `kernel/src/project/mod.rs` | 24 | 10 | 34 | 35 |
| `kernel/src/session_history.rs` | 26 | 8 | 34 | 40 |
| `kernel/tests/recovery.rs` | 283 | 13 | 296 | 300 |
| `protocol/skp/SKP-V0.md` | 6 | 2 | 8 | 20 |
| Total (5 files) | 341 | 35 | 376 | 400 |

**Green run** (before the first commit): the `recovery` binary passed 50 of 50 and `project_save` 23 of 23, exit 0.

**The reviewer's mutation**, run once and alone, in `mark_saved_here`:
- removed: `        let started = state.open(open).started_filter.clone();`
- added: `        let _ = open;`
- added: `        let started = state.opens.iter().find_map(|o| o.started_filter.clone());`

It compiled and the run exited 101:
- `recovery`: 49 passed, 1 failed. `project_save`: 23 passed.
- Only T6 (`a_filter_that_changed_with_no_step_recorded_takes_no_mark`) was red, at "a plain open": the save reported the mark `Written` where the test expects `Withheld`.

It was then taken back, and the status of `session_history.rs` was empty. The diff and logs are `mut-own.diff`, `hold6-green.log`, `hold6-mut-own.log` and `hold6-run.log` in `D:/wt-data/mk-build-1231/logs`.

**The two comment lines as they stand**
- Module head of `session_history.rs`: `//! and applies nothing; it holds in memory what the steps last set and a reopen's saved filter.`
- Limitation 70's source comment, end of clause (9): `..., or when it was never sent because the queue was full, or was refused because the history is full, can show the same line.`

**Checks after entry 2, before its commit**
- `cargo fmt --all -- --check`: exit 0.
- `verify-cites --files KNOWN-LIMITATIONS.md`: exit 0, PASS.
- Also run: `verify-test-claims` (exit 0, PASS) and `git diff --check`, which is clean over the whole branch.
- `verify-quotes` on the two entry-2 files and `recovery.rs`, and `verify-mutation`: each log ends in PASS. The command had moved to the background, so I did not read their two exit codes.

**Hold 6** (UTC, 2026-12-31): begun 18:42:45, ended 18:44:34, released. It first waited about 15 minutes for another hold of this project. The floor held at both readings.

**Not run:** the kernel's other test binaries and clippy at the new head, the Rust workspace and its macOS job, a whole-tree `verify-cites`, the app.

**A correction to my build report:** it said there was no context handoff. My context had in fact been summarised once before I sent it.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
