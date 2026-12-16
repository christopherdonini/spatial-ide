IDSCAN BUILD AT fe486c64, ARCHITECT: PASS WITH NOTES; conditions (i) holds (ii) holds (iii) holds (iv) holds; integration binary none; ceiling 99 lines; measurement lines gone yes; race claimed no; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 4, of which before the merge 2 — reviewed cut/identity-scan-execute-window-hook @ fe486c64b5ab2daa5e2226ad11374ce57f1b6031 (gate range c06f2f507e0f86e8dcec847e43ece28fbd9a3c55...fe486c64b5ab2daa5e2226ad11374ce57f1b6031)

The verdicts in §22 terms: Correctness is closed. Evidence is closed except CI, which was pending when the custodian captured it (finding 3, a wait and not a defect). Documentation has one finding that must be fixed before the merge (finding 1). It is words only, in the worker's own comments, and the replacement words are given below.

## 1. The four conditions (ADV-2026-12-15-06 item 5)
- **(i) Holds.** Inside the product functions the piece adds two lines in each. In `engine/src/dataset.rs`, `run_identity_scan` gets `#[cfg(test)]` followed by `crate::cancel::test_support::run_scan_hook();`, between `prepare` and `query`. In `engine/src/index.rs`, `SpatialIndex::scan` gets the same two lines, between `prepare` and `query_arrow`. No other added line in the diff falls inside a product function body. No `cfg(feature…)` was added. Everything added to `engine/src/cancel.rs` is inside `test_support`, a module that is itself `#[cfg(test)]`. The worker's check (w-10-check.log) agrees: 2 added lines in each scan function.
- **(ii) Holds.** No signature in round.diff changes for `run_identity_scan`, `SpatialIndex::scan`, `admit_identity`, `SpatialIndex::build` or `build_observed`. The only change to a `pub` item is the doc text of `CancelToken::is_executing`; its code is untouched. w-10 checks the same five signatures and agrees.
- **(iii) Holds.** `test_support::SCAN_HOOK` is a `thread_local!` `RefCell<Option<Box<dyn FnOnce()>>>`. `install_scan_hook` and `run_scan_hook` reach it only through `SCAN_HOOK.with`. The scan runs on the test's own thread: `admit_identity` → `CancelToken::execute_guarded` (which runs `f()` inline) → `run_identity_scan`, and `build_observed` → `execute_guarded` → `Self::scan`. Neither path spawns a thread. No other test installs a hook, so a scan on any other thread finds its slot empty.
- **(iv) Holds, by reading.** I read round.diff and the two function bodies at H. In a build without tests, the one `#[cfg(test)]` statement in each function is removed before type checking, and what remains of each body is token for token the body at B. `test_support` is not compiled in such a build, either before or after the change. The `is_executing` change is doc text only. Supporting evidence: w-14-build.log shows `Compiling spatial-engine` in the `dev` profile, rc=0. The log does not record the command line.

## 2. Integration binaries (ADV-2026-12-15-16 item 3)
The change reaches no integration binary. I searched the whole branch checkout with Grep for `install_scan_hook|run_scan_hook|SCAN_HOOK|cancel_when_executing`. The only code hits are the three `engine/src` files; nothing under `engine/tests`, no other crate, no example. `test_support` is `pub(crate)` and `#[cfg(test)]`, and the hook calls are `#[cfg(test)]` statements. An integration test links the library built without `cfg(test)`, so neither exists there. `engine/tests/cancel_execute_window.rs` is not in numstat.txt.

## 3. Scope
numstat.txt lists exactly three files: `engine/src/cancel.rs` 22/23, `engine/src/dataset.rs` 17/9 and `engine/src/index.rs` 19/9. That is 99 changed lines against a ceiling of 150. Every hunk is in a place the Scope line names:
- `cancel.rs`: the doc comment of `is_executing`, and `test_support`;
- `dataset.rs`: `run_identity_scan`, the test module's `use` of `cancel_when_executing` (removed), and the identity test with its doc comment;
- `index.rs`: `SpatialIndex::scan`, and the index test with its doc comment and its inner `use`.

## 4. The measurement lines are gone
I ran these Greps at H:
- `IDSCAN|looks|largest|stderr|Instant|admit_ms|saw_window=` over `engine/src/dataset.rs`. The only hit is an unrelated doc line ("the engine looks for its own `id` column").
- `IDSCAN|largest|stderr|looks=|admit_ms|cancel_when_executing` over `engine/`. No hit belongs to this piece; the hits are in unrelated LOD and compat-corpus files.
- `IDSCAN-MEASURE|largest_gap|saw_window=|cancel_when_executing|…` over the whole checkout. Outside `engine/src`, the hits are only the form and records under `state/`.

commit2.diff shows C1's looker, its count of looks, its `Instant` stamps, its largest gap and its `IDSCAN-MEASURE` stderr block all removed. No `IDSCAN-MEASURE` line, look count, stamp or largest gap remains.

## 5. Tests and mutations
- **Names.** Both tests keep their names, and no test is added or removed (round.diff).
- **Assertions.** Neither is loosened. Each first assertion is still `assert!(saw_window, …)`, and each second assertion, the `matches!(…, Err(EngineError::Cancelled))` one, is unchanged. The identity test's first message now carries `{admitted:?}`. The index test's carries `built.as_ref().err()`; ADV-2026-12-15-16 item 5 puts that within the form.
- **M-1 and M-2.** I read w-17-mut.mjs, w-18-mut.log and all six w-21/w-22 run logs. w-18 records `HEAD fe486c64b5ab2daa5e2226ad11374ce57f1b6031`.
  - M-1 moves `run_identity_scan` and the counter in front of `execute_guarded`, inside `admit_identity`. M-2 moves `Self::scan` in front of `execute_guarded`, inside `build_observed`. Each search string was found exactly once.
  - Each of the six runs logged `1 failed` and rc=101. Each panicked with the first assertion's message: M-1 with "the identity scan never ran inside the execute window: Err(Cancelled)", M-2 with "the index scan never ran inside the execute window: Some(Cancelled)".
  - The panic lines agree with the first `assert!` of the mutated files. M-1 makes `dataset.rs` one line shorter and M-2 makes `index.rs` one line longer, and the logged lines shift by exactly that.
  - The sha256 values before and after are the same: `dataset.rs` 7376ef0d…a4b84 and `index.rs` 21e8c6d8…00a7.
- **RECORDED MUTATION comments.** They are not untrue, but they are not brought true to the observation: see finding 1.
- **Engine run.** w-13-engine-test.log holds 63 `test result:` lines, all ok, summing to 545 passed and 0 failed, and ends rc=0. Both tests are listed `... ok`. The log does not record its command line or its commit (finding 2).
- **Other checks.** w-15-fmt.log is rc=0. w-23-cites.log reports `verify:cites PASS` and rc=0. I ran no test.

## 6. The doc comments the piece changes, clause by clause
- **`CancelToken::is_executing`.** "Its only callers are the test suite" is true: Grep for `is_executing(` across `*.rs` finds only test code and `engine/tests`. "Through `test_support::install_scan_hook`'s closure" the two tests named is true: their closures call `token.is_executing()`. The unchanged clause "in the shipped build" is true by reading: the routing through the guard is the same in both builds, by (iv).
- **`test_support::SCAN_HOOK`.** "One hook this thread holds… Thread-local, so tests … on other threads never see each other's hook" is true.
- **`install_scan_hook`.** "Installs … in place of any it held; a scan on this thread takes it out and calls it once, between its `prepare` and its query" is true for both scans; `query_arrow` is the index scan's query.
- **`run_scan_hook`.** "Takes … out … calls it once; nothing when empty; the slot is not borrowed while the hook runs" is true: the `take()` happens inside `with`, and the call happens outside it.
- **The comment in both tests.** "The hook runs on this thread, inside the scan, between its prepare and its query[_arrow] … nothing depends on a second thread looking in time" is true. The re-interrupter thread exists, but the outcome rests on the `is_cancelled()` check after the guard.
- **RECORDED MUTATION M-1 and M-2.**
  - "called outside the guard in `admit_identity`" and "in the index build" are true to w-17.
  - The text verbatim: "Predicted outcome: this test fails at its first assertion" is true as a prediction, and w-18 and w-21/22 bear it out.
  - "because the scan never ran inside the execute window" is true by program order.
  - Neither comment records that the observation was made, or where (finding 1).

## 7. Race claimed: no
Case-insensitive Grep of round.diff for `\brace\b|caused|the two (recorded )?failures|Windows|flak` found nothing. Nothing at H, in code, comments or test messages, claims that the race caused the two recorded failures. The commit message (w-16-msg.txt) makes no such claim either.

## 8. CI (ref/ci-425.txt, captured 2026-12-16T10:18:49Z, rc=8)
There are two sets of runs. From the capture alone I cannot say which commit or event each set ran at.
- **Run 49773183011, cargo test, all pending:**
  - `L1 portable correctness · cargo test --workspace (macos-latest)`
  - `cargo test --workspace (windows-latest)`
  - `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`
- **Run 49760412515, cargo test, all pass:**
  - `cargo test --workspace (windows-latest)`, 20m45s
  - `… (ubuntu-24.04)`, 7m37s
  - `… (macos-latest)`, 12m19s
- **Other checks, pending:**
  - `typecheck · build · vitest · cargo test` (run 49773182908)
  - `test · verify:plan · queue/site drift` (run 49773182614)
  - `tauri build (NSIS, build-only, no signing)` (run 49773182908)
- **Other checks, pass:**
  - `every commit is signed off`
  - `cfg boundary (PORTABILITY R2)`, twice
  - `cargo fmt --check (workspace and src-tauri)`, twice
  - `no profile path in the range`
  - `ported-notices`, twice
  - `tauri build (NSIS…)` (run 49760412728)
  - `test · verify:plan · queue/site drift` (run 49760412536)
  - `typecheck · build · vitest · cargo test` (run 49760412728)

Each pending check rests on what its name says it runs: the Rust workspace test on each of the three systems, the shell's typecheck/build/vitest/cargo test, the governance plan and drift checks, and the NSIS build. An inference, not proven by the capture: C1's run was 49509137363 (Amendment 1), so the 49760… set is most likely the push run at H, and the 49773… set the PR's own run. The reviewer reads CI live.

## 9. Out of scope: none changed
The following are all unchanged:
- `a_cancellable_open_read_runs_inside_the_execute_window` (context lines only in the diff);
- `engine/tests/cancel_execute_window.rs`;
- the guard, `admit_identity` and the index build in a build without tests;
- the node `session-end-drop-path-event-timeout-on-macos`;
- release/v0.2;
- docs/08 (no figures).

No §21a category is touched.

## 10. Posture
(a) docs/09: changes nothing. (b) Data-plane admission under ADR-019 and ADR-020: changes nothing. (c) The page's commands and `capabilities/`: changes nothing. The diff is three `engine/src` files, test-only code and doc text. I did not open docs/09, ADR-019 or ADR-020; these answers rest on the diff touching none of their surfaces. Against ADR-018: no product line changes, no cancellation figure is published, and the hook's `cancel()` stamps nothing without a running trace.

## 11. Findings
**1. The RECORDED MUTATION comments say "Predicted" and do not record the observation.**
- **Place:** the doc comments of `a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled` (`engine/src/dataset.rs`) and `a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled` (`engine/src/index.rs`). They say "Predicted outcome" and name no observation. The Tests+mutation line requires each to be "brought true to that observation".
- **Class:** Documentation. Must fix before the merge: yes. Words only: yes. These are the worker's words, not the human's, so under §31 the worker applies the words below with no re-gate, and the PR body lists them.
- **For the identity test, in place of the three comment lines:**
  ```
  /// RECORDED MUTATION M-1 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`):
  /// `run_identity_scan` called outside the guard in `admit_identity`. Observed outcome, in
  /// each of three runs: this test fails at its first assertion (`saw_window`, "the identity
  /// scan never ran inside the execute window"), because the scan never ran inside the
  /// execute window.
  ```
- **For the index test:**
  ```
  /// RECORDED MUTATION M-2 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`):
  /// `Self::scan` called outside the guard in the index build. Observed outcome, in each of
  /// three runs: this test fails at its first assertion (`saw_window`, "the index scan never
  /// ran inside the execute window"), because the scan never ran inside the execute window.
  ```
- **Each clause checked against the evidence:**
  - "observed at fe486c64…" matches w-18's HEAD line.
  - "called outside the guard in …" matches w-17's M-1 and M-2 replacements.
  - "in each of three runs" matches the three w-21 logs and the three w-22 logs, each rc=101 with 1 failed.
  - "fails at its first assertion (…)" matches each panic's message, and each panic's line is the first `assert!` of the mutated file.
  - "because the scan never ran inside the execute window" is true by program order: under the mutation, the hook's `is_executing()` runs before `execute_guarded`.
- **Lines:** each new comment is under 100 columns. Numstat grows by about 3 lines, well inside the 150 ceiling.

**2. The engine run's log does not show what it ran or where.**
- **Place:** w-13-engine-test.log records neither its command line (so `--locked` cannot be seen) nor a commit or tree. Its tie to H rests on the worker's statement that the hashes matched before the commit. I could not recompute those hashes without running anything. The mutation log does tie to H, by HEAD and the two file sha256 values.
- **Class:** Evidence. Must fix before the merge: no, provided CI's Rust workspace jobs read green at H (finding 3). Words only: not applicable; no change is asked.

**3. CI at H is not yet green in the capture.**
- **Place:** the Rust workspace check on all three systems is required by the form's Tests+mutation line. In run 49773183011 all three jobs were pending at 10:18:49Z. The 49760… set is green, but the capture does not show which commit it ran at.
- **Class:** Evidence. Must be settled before the merge: yes. The merge request waits for all three Rust jobs to read green at H; this is a wait, not a defect. Words only: no.

**4. The new tests check one point of the window, as the old ones mostly did in practice.**
- **Place:** the hook fixes where the cancel lands, after `prepare` and before execution starts. This is the gap that the guard's step 4 and the re-interrupter exist to close. The second assertion's `Cancelled` holds through the `is_cancelled()` check after the guard, at `admit_identity` and at `build_observed`, whatever DuckDB does. So neither test shows that the interrupt reaches a scan already running. The looker version did not reliably show it either: all three reads had looks=1.
- **Class:** Architecture. Must fix before the merge: no. Words only: not applicable. No change is asked; it is a note for the node's record. The property the form names (the scan runs inside the window, and a cancel there ends the operation Cancelled) stays under test, now by program order.

## Files read
- **BRANCH (D:/wt/read-idscan-g-1216):**
  - `engine/src/cancel.rs`, from its start through `mod tests` (`until_live`);
  - `engine/src/dataset.rs`: `admit_identity` (its guarded-scan tail), `set_aside_outcome`, `run_identity_scan`, and the test module's start through the identity test;
  - `engine/src/index.rs`: `build`, `build_observed`, `scan` (its start) and the index test;
  - Grep searches over `engine/` and over the whole checkout, as named in sections 2, 4 and 6.
- **MAIN (D:/wt/read-covform-1216):**
  - `governance/forms/engine/IDENTITY-SCAN-EXECUTE-WINDOW-HOOK-PREREGISTRATION.md`, whole;
  - the three rulings, whole: ADV-2026-12-15-06, ADV-2026-12-15-13 and ADV-2026-12-15-16;
  - `state/consults/gates/2026-12-16-identity-scan-execute-window-hook-fix-second-worker-report.md`, whole;
  - `docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, headings and the lines on cancel, by Grep.
- **Reference folder (D:/wt-data/idscan-g-1216/ref):** SIZES.txt, numstat.txt, round.diff, commit2.diff (from its line 60 on) and ci-425.txt.
- **Worker's folder (D:/wt-data/idscan-fix-1215/w):** w-10-check.log, w-13-engine-test.log (head and Grep), w-14-build.log, w-15-fmt.log, w-16-msg.txt, w-17-mut.mjs, w-18-mut.log, w-21-M-1-run1/2/3.log and w-22-M-2-run1/2/3.log (by Grep), and w-23-cites.log (by Grep). I read no m-* file.
- **Not read, and what that leaves unsaid:**
  - The architect's read of the node, `docs/09`, ADR-019 and ADR-020: posture rests on the diff alone.
  - The w-04 check script: the w-10 check lines are taken as the log prints them.

REPORT PATH: state/consults/gates/2026-12-16-identity-scan-execute-window-hook-build-architect.md

No call was refused.
