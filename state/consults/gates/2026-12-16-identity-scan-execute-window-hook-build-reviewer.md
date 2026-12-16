IDSCAN BUILD AT fe486c64, REVIEWER: PASS WITH NOTES; conditions (i) holds (ii) holds (iii) holds (iv) holds; integration binary none; ceiling 99 lines; measurement lines gone yes; race claimed no; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1, of which before the merge 1

Reviewed: cut/identity-scan-execute-window-hook @ fe486c64b5ab2daa5e2226ad11374ce57f1b6031 (gate range c06f2f507e0f86e8dcec847e43ece28fbd9a3c55...fe486c64b5ab2daa5e2226ad11374ce57f1b6031, three-dot). The form and rulings were read at main 16d1a1e196fb52739a7911daad7b350a0081d904 (D:/wt/read-covform-1216).

**Preliminary checks** (each run in the foreground, exit code printed, output in D:/wt-data/idscan-g-1216/rv):
- r-01: rev-parse HEAD printed fe486c64b5ab2daa5e2226ad11374ce57f1b6031, rc=0.
- r-02: ls-remote of the branch printed fe486c64b5ab2daa5e2226ad11374ce57f1b6031, rc=0.
- r-03: status --porcelain was empty (0 bytes), rc=0.

None failed.

The B...H diff I made (r-08) has sha256 525720236356a69254aab7d54e4944f97b7780ce991344aebb25e2d195fd11af. That matches ref/round.diff. The C1..H diff hashes to f4e0d7e3b6f648069525e6446a695cbfde8c370def6e0c899ea62990b50cb108, which matches ref/commit2.diff (r-24). The worker's report in MAIN has the same sha256 as ref/worker-report.md (r-24).

## 1. The four conditions of ADV-2026-12-15-06 item 5

**(i) Holds.** Every line added inside a product function is under `cfg(test)`, and none is under a feature.
- The only lines added inside product functions are two in each scan function:
  - in `engine/src/dataset.rs` `run_identity_scan`, `#[cfg(test)]` followed by `crate::cancel::test_support::run_scan_hook();`, between `prepare` and `query`;
  - in `engine/src/index.rs` `SpatialIndex::scan`, the same two lines, between `prepare` and `query_arrow`.
- The attribute covers the one statement that follows it.
- Everything else added sits in places that already sit under `cfg(test)`: the `#[cfg(test)] pub(crate) mod test_support` in `engine/src/cancel.rs`, and the two `mod tests` blocks.
- The only line outside `cfg(test)` is the doc-comment line of `CancelToken::is_executing`, and it is not code.
- `feature` appears on no line of the diff (grep exit 1, r-26).
- The worker's w-10-check.log agrees: two added lines inside each scan function's range.

**(ii) Holds.** No product signature changes.
- No hunk touches a signature line. The hunks inside product code start after the `prepare` in `run_identity_scan` and `SpatialIndex::scan`.
- `admit_identity`, `SpatialIndex::build` and `SpatialIndex::build_observed` have no hunk at all (r-08).
- The worker's w-10-check.log also compared all five signatures: same.

**(iii) Holds.** The hook is local to the test's thread.
- `engine/src/cancel.rs` `test_support::SCAN_HOOK` is a `thread_local!` `RefCell<Option<Box<dyn FnOnce()>>>`.
- `install_scan_hook` writes only the calling thread's slot, and `run_scan_hook` takes only the calling thread's slot.
- The hook does run on the test's own thread. `CancelToken::execute_guarded` calls `f()` on the calling thread (step 3). `admit_identity` calls `run_identity_scan` inside that closure, and `SpatialIndex::build_observed` calls `Self::scan` inside it. Both tests call `admit_identity` or `build_observed` on the thread that installed the hook.
- A test running at the same time on another thread reads its own, empty slot.
- Note: a hook installed by a test whose scan never runs would stay in that thread's slot. It can only act on the token and flag it captured, and libtest runs each test on its own thread. This is not a finding.

**(iv) Holds, by reading.** A build without tests compiles both functions as it did before.
- In a build without `cfg(test)`, the one statement added to each of `run_identity_scan` and `SpatialIndex::scan` is removed by its attribute, and `test_support` does not exist.
- No other token of either function changed (r-08's hunks for dataset.rs at -2270 and index.rs at -462 add exactly those two lines).
- The other changes are inside `#[cfg(test)]` items or are doc comments.
- The worker's w-14-build.log (`cargo build --locked -p spatial-engine`) finished with no warning, with rc=0. That supports the reading; it is not the basis of it.

## 2. No integration binary

The change reaches no integration test binary.
- What I searched (r-09, r-26, at H, all tracked files outside governance/ and state/): `run_scan_hook`, `install_scan_hook`, `SCAN_HOOK` and `test_support`. They appear only in engine/src/cancel.rs, engine/src/dataset.rs and engine/src/index.rs. No file under engine/tests and no other crate names them.
- No `#[path]` or `include!` anywhere reaches engine/src (grep exit 1).
- `test_support` is `pub(crate)` and `#[cfg(test)]`. engine/src/lib.rs exports only `pub mod cancel` and `pub use cancel::CancelToken`.
- engine/Cargo.toml's dev-dependency on itself enables the `fixture` feature, not `cfg(test)`. So the library linked into the 61 engine/tests binaries is built without the hook, as ADV-2026-12-15-16 item 3 reads.
- The range touches no file under engine/tests: `git diff --name-only` lists only the three src files (r-26). engine/tests/cancel_execute_window.rs is unchanged.

## 3. The Scope line

- `git diff --numstat B...H` (r-05) lists engine/src/cancel.rs 22/23, engine/src/dataset.rs 17/9 and engine/src/index.rs 19/9: 58 + 41 = **99 changed lines**, under the ceiling of 150. Only those three files appear. It matches ref/numstat.txt.
- Every hunk lies in a place the Scope line names:
  - cancel.rs: the doc comment of `is_executing` (hunk -337) and the `test_support` module (hunk -415).
  - dataset.rs: `run_identity_scan` (-2270), the test module's `use` of `cancel_when_executing` (-2401), and the identity test with its doc comment (-2418, -2438).
  - index.rs: `SpatialIndex::scan` (-462), and the index test with its doc comment and its own `use` (-909, -940, -952).

## 4. The measurement lines go

At H, none of them remain.
- r-09: `git grep` for `IDSCAN-MEASURE|IDSCAN|largest_gap|looks=|saw_window=|admit_ms|cancel_when_executing` at H, outside governance/ and state/, found none. `TEST_LIVENESS_DEADLINE` appears only in `cancel.rs`'s own `mod tests` and in engine/tests/cancel_execute_window.rs, both unchanged.
- r-23: none of `IDSCAN|stderr|Instant|looks|largest|gap|stamp|eprint` appears on an added line of the diff, nor anywhere in the two tests' bodies at H (each grep exit 1).
- The control: the same words count 8 in dataset.rs at C1.
- CI's three Rust workspace job logs at H contain no `IDSCAN-MEASURE` line (r-22).

## 5. The tests and mutations

**The two tests keep their names, and none is added or removed.** The `#[test]` counts at B and at H are dataset.rs 5/5, index.rs 6/6 and cancel.rs 17/17. The sorted test-function names are the same at B and at H in each file (each diff exit 0, r-25).

**No assertion is loosened.** Both tests keep both assertions with the same conditions (`saw_window`, then `matches!(.., Err(EngineError::Cancelled))`). The first assertion's message now carries the result: `{admitted:?}` in the identity test and `built.as_ref().err()` in the index test (ADV-2026-12-15-16 item 5).

**M-1 and M-2 were each red at the first assertion in three runs, with the file's sha256 the same before and after.** Checked against the worker's logs:
- w-18-mut.log opens `HEAD fe486c64b5ab2daa5e2226ad11374ce57f1b6031`.
- M-1: the sha256 before and after is 7376ef0d33e6347f4e7afdc5fd90dcdc29c70a8fa9782b842160e751568a4b84, marked SAME.
- M-2: 21e8c6d87894429877573bc8ff42043764e095cb8162da4a9cea15c1162700a7, marked SAME.
- Both hashes equal H's committed blobs and the checkout's files (r-18; core.autocrlf is false).
- Each of the six run logs (w-21-M-1-run1..3, w-22-M-2-run1..3) ends rc=101 with `test result: FAILED. 0 passed; 1 failed`.
- The M-1 panics are at `engine\src\dataset.rs:2455:9`. The mutation's text in w-17-mut.mjs replaces 5 lines with 4, so the first `assert!` moves from 2456 at H to 2455.
- The M-2 panics are at `engine\src\index.rs:969:9`. That mutation replaces 2 lines with 3, so the first `assert!` moves from 968 to 969.
- Both, therefore, fail at the first assertion. Messages, verbatim from the logs: `the identity scan never ran inside the execute window: Err(Cancelled)` and `the index scan never ran inside the execute window: Some(Cancelled)`.
- The mutations are those the form names. w-17-mut.mjs moves `run_identity_scan` (with the counter) in front of the guard in `admit_identity`, and `Self::scan` in front of the guard in `build_observed`.

**Each RECORDED MUTATION doc comment: true in what it says, but not brought true to the observation** (finding 1). Both comments still say "Predicted outcome" and name no commit at which the outcome was observed, although the observation was made at H.

**The checks at H, against the worker's logs:**
- w-13-engine-test.log: 63 `test result:` lines, all ok; 545 passed and 0 failed by summing; no FAILED test line; `rc=0`. Both target tests appear `... ok`. source_watch_adapter ran its 13 tests to the end. There are 7 "running for over 60 seconds" lines (r-19, r-28).
- w-15-fmt.log: `rc=0`.
- w-23-cites.log ends with the verify:cites PASS line and `rc=0`.
- Bound: the engine run (09:27 local) predates the commit. That it ran on H's bytes rests on the worker's statement that the commit changed nothing after its hash check. CI's three Rust workspace jobs at H corroborate it (section 8).

I ran no test.

## 6. Each doc comment the piece changes, clause by clause

**a. `engine/src/cancel.rs` `CancelToken::is_executing`**, the changed clause "through `test_support::install_scan_hook`'s closure": **true.** At H the only callers of `is_executing` (r-13) are:
- the open-read test;
- the two closures that the two tests pass to `install_scan_hook`;
- engine/tests/cancel_execute_window.rs.

The sentence "Its only callers are the test suite" stays true.

**b. `test_support::SCAN_HOOK`:**
- "The one hook this thread holds, if a test installed one": true.
- "Thread-local, so tests that run side by side on other threads never see each other's hook": true (section 1 (iii)).

**c. `install_scan_hook`:**
- "Installs `hook` as this thread's hook, in place of any it held": true; it overwrites the slot.
- "A scan that runs on this thread takes it out and calls it once, between its `prepare` and its query": true of the two scans that call `run_scan_hook`, which are its only callers (r-09).

**d. `run_scan_hook`:**
- "Takes this thread's hook out of its slot and calls it once; nothing when the slot is empty": true.
- "The slot is not borrowed while the hook runs": true. The `borrow_mut().take()` borrow ends inside `with`, before `hook()` runs.

**e. The comments in both tests**, "The hook runs on this thread, inside the scan, between its prepare and its query[_arrow]: it reads the window and cancels there, so nothing depends on a second thread looking in time": true, against `run_identity_scan` and `SpatialIndex::scan` at H and against section 1 (iii).

**f. The RECORDED MUTATION M-1 comment** (dataset.rs, above `a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`):
- "`run_identity_scan` called outside the guard in `admit_identity`": true of w-17-mut.mjs.
- "this test fails at its first assertion (`saw_window`, ...)": true; observed 3 of 3.
- "because the scan never ran inside the execute window": true. The scan runs before `execute_guarded` sets `in_execute`, so the hook reads false, by program order.
- "Predicted outcome": not untrue, but it falls short of the form's Tests+mutation line. That line requires the comment to be brought true to the observation, and the comment records none. Replacement words are under finding 1.

**g. The RECORDED MUTATION M-2 comment** (index.rs, above `a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled`): the same reading as f, against w-22 and the M-2 text. Replacement words are under finding 1.

## 7. What the fix claims

**No** line at H claims that the race caused the two recorded failures, in code, a comment or a test message.
- I grepped the added lines for `race|cause|fail|windows|flak|intermittent|order` (r-24). The only hits are the M-1 and M-2 comments' "fails at its first assertion ... because the scan never ran inside the execute window", which is about each mutation's outcome, and the `saw_window` lines.
- The tests' comments say only that "nothing depends on a second thread looking in time".
- Neither commit message claims a cause.

## 8. CI

I ran `gh pr checks 425` into r-20; the exit code was 8, because checks were pending, captured at 2026-12-16T10:22:44Z. There are two sets of runs, both at H (r-21: `gh run view` headSha fe486c64… for runs 49760412515, 49760412536, 49760412728 (push) and 49773183011, 49773182614, 49773182908 (pull_request)).

**Push runs at H, all pass:**
- cargo test --workspace (windows-latest): pass, 20m45s.
- L1 portable correctness · cargo test --workspace (ubuntu-24.04): pass, 7m37s.
- L1 portable correctness · cargo test --workspace (macos-latest): pass, 12m19s.
- cargo fmt --check (workspace and src-tauri): pass.
- cfg boundary (PORTABILITY R2): pass.
- ported-notices: pass.
- tauri build (NSIS, build-only, no signing): pass.
- test · verify:plan · queue/site drift: pass.
- typecheck · build · vitest · cargo test: pass.

**Pull_request runs at H:**
- Passed: cargo fmt --check; cfg boundary; ported-notices; tauri build; test · verify:plan · queue/site drift; every commit is signed off; no profile path in the range.
- Pending (queued; they rest on runner pickup, the same commit as the green push run):
  - cargo test --workspace (windows-latest);
  - L1 … (ubuntu-24.04);
  - L1 … (macos-latest);
  - typecheck · build · vitest · cargo test.

None is red. All three systems' job logs at H show both tests `... ok` (r-22). The Tests+mutation line's "CI's Rust workspace run on all three systems" is met by run 49760412515.

## 9. Out of scope

None changed:
- `a_cancellable_open_read_runs_inside_the_execute_window` is untouched; only the `use` line above it goes, and that is in scope.
- engine/tests/cancel_execute_window.rs is unchanged.
- The guard, `admit_identity` and the index build have no hunk.
- No governance/ file is in the range, so the node `session-end-drop-path-event-timeout-on-macos` is untouched.
- There is no release/v0.2 commit; the PR goes into main.
- docs/08 is not in the range.

## 10. Posture

The range touches only the three engine/src files (r-26 name-only). Every code line it adds or removes is test-build code; the one other line is a doc comment.
- **(a) docs/09's coverage: changes nothing.** No security surface, file or check is touched.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No protocol/ or data-plane file is touched, and the shipped build's code is unchanged (section 1 (iv)).
- **(c) What the page may call: changes nothing.** No frontends/ file, no command and no file under `capabilities/` is in the range.

## 11. Findings

**1. RECORDED MUTATION doc comments say "Predicted outcome" after the observation was made.**
- **Place:** engine/src/dataset.rs, the doc comment of test `a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`; and engine/src/index.rs, the doc comment of test `a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled`.
- **Class:** Documentation.
- **Before the merge:** yes.
- **Words only:** yes.
- **What is wrong:** Both comments say "Predicted outcome" and name no commit. The form's Tests+mutation line requires each to be "brought true to that observation", and the observation of 3 red runs each was made at fe486c64 (w-18). The removed `observed at 2ccac3d1…` pin rightly went: it belonged to the looker version. Pinning the observation commit follows that precedent; 2ccac3d1 was a branch commit, reachable on main through the merge (r-25, r-29).
- **Not the human's wording;** under AUTONOMY §31 the worker applies these words with no re-gate, and the PR body lists them.

Replacement for dataset.rs, in place of the three lines starting `/// RECORDED MUTATION M-1:` (every line is at most 100 columns at its 4-space indent):
```
    /// RECORDED MUTATION M-1 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`, three runs):
    /// `run_identity_scan` called outside the guard in `admit_identity`. Observed outcome: this
    /// test fails at its first assertion (`saw_window`) each time, with "the identity scan never
    /// ran inside the execute window: Err(Cancelled)", because the scan never ran inside the
    /// execute window.
```
Replacement for index.rs, in place of the three lines starting `/// RECORDED MUTATION M-2:`:
```
    /// RECORDED MUTATION M-2 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`, three runs):
    /// `Self::scan` called outside the guard in the index build. Observed outcome: this test fails
    /// at its first assertion (`saw_window`) each time, with "the index scan never ran inside the
    /// execute window: Some(Cancelled)", because the scan never ran inside the execute window.
```

Each clause checked:
- "observed at fe486c64…": w-18-mut.log's HEAD line, and the pre-mutation sha256 values equal H's blobs (r-18).
- "three runs" and "each time": w-21 and w-22, six logs, each rc=101.
- "outside the guard in `admit_identity`" and "in the index build": the old/new text in w-17-mut.mjs.
- "first assertion (`saw_window`)": the panic lines dataset.rs:2455:9 and index.rs:969:9, after each mutation's line shift.
- The quoted messages: byte-copied from w-21-M-1-run1.log and w-22-M-2-run1.log.
- "because the scan never ran inside the execute window": `execute_guarded` sets `in_execute` at step 1, after the mutated scan has already run, so the hook reads false.

Applying these words adds 3 lines, giving 102 changed lines against the ceiling of 150. Both changes are comment-only, so the observation at fe486c64 stands for the new head.

There are no Correctness, Evidence or Architecture findings.

## Files read

**From the branch at H** (D:/wt/read-idscan-g-1216; read by git show into r-10, r-11 and r-12):
- engine/src/cancel.rs (lines 1–460);
- engine/src/dataset.rs (admit_identity, set_aside_outcome, run_identity_scan, the test module's head and the two tests);
- engine/src/index.rs (build, build_observed, scan, the index test);
- engine/Cargo.toml (grep);
- engine/src/lib.rs (grep);
- the engine/tests list (count);
- commit messages (r-24).

**From MAIN** (D:/wt/read-covform-1216):
- governance/forms/engine/IDENTITY-SCAN-EXECUTE-WINDOW-HOOK-PREREGISTRATION.md (whole);
- state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-06-…-four-conditions.md (whole);
- state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-13-…-the-node-stays-open.md (whole);
- state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-16-…-a-fresh-twin-worker.md (whole);
- state/consults/gates/2026-12-16-identity-scan-execute-window-hook-fix-second-worker-report.md (whole);
- state/consults/2026-12-15-identity-scan-execute-window-cancel-test-on-windows-architect-read.md (the first 12000 bytes).

I did not open docs/09, ADR-018, ADR-019, ADR-020 or AUTONOMY. The posture answers rest on the range's file list and the cfg(test) reading.

**From the worker's folder** (D:/wt-data/idscan-fix-1215/w): w-10-check.log, w-13-engine-test.log (by grep, head, tail and lines 883–900), w-14-build.log, w-15-fmt.log, w-16-msg.txt, w-17-mut.mjs, w-18-mut.log, w-21-M-1-run1..3.log, w-22-M-2-run1..3.log, and w-23-cites.log (tail). No m-* file was opened.

**From the reference folder** (D:/wt-data/idscan-g-1216/ref): SIZES.txt, round.diff (by sha256), commit2.diff (by sha256), worker-report.md (by sha256), ci-425.txt and numstat.txt.

**Also read:** by gh, `gh pr checks 425`, `gh run view` for six runs, and three job logs filtered by grep.

**My outputs:** D:/wt-data/idscan-g-1216/rv/r-01 to r-30.

REPORT PATH: state/consults/gates/2026-12-16-identity-scan-execute-window-hook-build-reviewer.md

No call was refused.
