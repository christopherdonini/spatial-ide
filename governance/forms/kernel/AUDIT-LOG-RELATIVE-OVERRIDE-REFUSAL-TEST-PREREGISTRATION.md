# kernel: a test that pins resolve_log_path's answers to the audit log's override, its refusal of a relative or empty value on each platform (kernel-audit-log-relative-override-refusal-test) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed. The PLAN node `kernel-audit-log-relative-override-refusal-test` (S3, the kernel lane's queue), opened by ADV-2026-12-04-22 item 7 and placed next by ADV-2026-12-04-28 item 1; its form, shape, rows, mutations, run, claims and merge request follow ADV-2026-12-04-28 items 2 to 7 and 10, under the delegation of 2026-11-13. Drafted by lead-data from the code at main 7c647b0f; the facts below are by that reading and the gate checks them. Nothing below quotes a ruling or a form: every sentence about one is a paraphrase. Text marked verbatim is byte-copied from the file named.

---

## 1. Facts to confirm

- **F1, the function and its public path.** `resolve_log_path` in `kernel/src/permission/audit/log.rs` takes no argument and returns `Result<PathBuf, AuditError>`. A test reaches it as `spatial_kernel::permission::audit::resolve_log_path` (the re-export in `kernel/src/permission/audit/mod.rs`; `pub mod audit` in `kernel/src/permission/mod.rs`; `pub mod permission` in `kernel/src/lib.rs`). `AuditError` (`kernel/src/permission/error.rs`) is re-exported as `spatial_kernel::permission::AuditError` and derives `Debug` alone, so a test matches it by pattern. `AUDIT_LOG_ENV` is `spatial_kernel::permission::AUDIT_LOG_ENV`, the text `SPATIAL_IDE_AUDIT_LOG`.
- **F2, its answers.** It reads the variable with `std::env::var`. When the variable is present and valid Unicode, a value that `Path::is_absolute` does not take as absolute is refused as `AuditError::Unwritable`, its `path` the value as read and its `detail` a text that begins with the variable's name followed by the words `must be an absolute path` (verbatim from the function's source); any other value is returned unchanged as the path. When the variable is absent, or not valid Unicode, it takes the default under `data_dir()`, whose refusal carries the path `(unresolved)` and another text. No row here reaches the default.
- **F3, no file and no folder** (ADV-2026-12-04-28 item 3). The function reads the environment, builds a path and checks it; its default branch reaches `spatial_engine::app_dirs::user_data_dir`, `data_dir_for` and `absolute_value` (`engine/src/app_dirs.rs`), which read variables and join paths. The file system is touched only by `AuditLog::open_for` after the function returns. Every row sets the override, so no row reaches `data_dir()` or `absolute_value`; the override's own check is `Path::is_absolute` alone, and the empty value is refused because an empty path is not absolute. No row touches the file system or a network.
- **F4, the empty value in the test's own process.** The kernel's manifest is edition 2021, so `std::env::set_var` and `std::env::remove_var` are safe calls, as the concurrency test in `log.rs`'s own tests uses them. That `set_var` with the empty value leaves the variable present and empty on Windows, and that `std::env::var` then reads it as an empty value, is the drafter's understanding of the standard library, not read here: each row asserts the read-back before it calls the function, so the run confirms it on each platform or the stop rule of §3 applies.
- **F5, no manifest line** (ADV-2026-12-04-28 item 2). `kernel/Cargo.toml` declares no `[[test]]` section and no `autotests` key, so a new file under `kernel/tests/` is its own test target by cargo's discovery, and the test needs no dependency beyond the crate.
- **F6, one test function in its own binary.** The file holds one test function, so nothing else in its test binary reads or sets the variable while the rows run. The library's own tests, which set it too, are another binary.
- **F7, CI.** `.github/workflows/product-ci-rust.yml` runs `cargo test --workspace --locked` on `windows-2022`, `ubuntu-24.04` and `macos-latest` for a pull request touching `kernel/**`; `.github/workflows/rust-fmt.yml` checks the file's formatting.

## 2. The change

- **One new file:** `kernel/tests/audit_log_override_refusal.rs`, with the licence header the kernel's tests carry and a module comment naming this form and saying what the test pins and what it does not.
- **One test function:** `the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute`. It reads the variable first with `std::env::var_os` and puts it back as it found it, set to that value or unset, through a guard whose drop restores it, so a failing row restores it too. For each row of §3 for the platform it is compiled on (`#[cfg(windows)]` and `#[cfg(not(windows))]` tables): it sets the variable to the row's value, asserts that `std::env::var` reads back exactly that value, calls `resolve_log_path`, and compares the answer with the row's. A refused row must be `AuditError::Unwritable` whose `path` equals the value and whose `detail` contains the variable's name followed by ` must be an absolute path`; a returned row must be `Ok` with a path whose `OsStr` equals the value. Every row runs; the rows that disagree are collected and the test fails once at the end naming each, with the value, the expected answer and the answer given.
- **Nothing else:** no line of the audit log module (PR 367 changes that file), no line of a manifest, no other file.

## 3. The rows, the mutations and the run

**The answers.** R: refused as `Unwritable`, the value as its path, the detail as in §2. U: returned unchanged.

| # | Value (Rust source) | Platform | Expected | Ground |
|---|---|---|---|---|
| W1 | `"rel.jsonl"` | Windows | R | the code (F2); the gate at 4e2df619, Check 5 (`rel`) |
| W2 | `""` | Windows | R | the gate at 4e2df619, Check 4, row empty |
| W3 | `r"\l"` | Windows | R | Check 4, row `\l` |
| W4 | `"/l"` | Windows | R | Check 4, row `/l` |
| W5 | `"C:l"` | Windows | R | Check 4, row `C:l` |
| W6 | `r"C:\l"` | Windows | U | Check 4, row `C:\l` |
| W7 | `"C:/l"` | Windows | U | Check 4, row `C:/x`; the harness's forward-slash assertion |
| W8 | `r"\\srv\share\l"` | Windows | U | Check 4, row `\\srv\share\l` |
| W9 | `r"\\?\C:\l"` | Windows | U | Check 4, row `\\?\C:\l` |
| W10 | `r"\\srv"` | Windows | as the run gives it; predicted R | Check 4, outside the rows: a UNC prefix needs a share |
| X1 | `"rel.jsonl"` | off Windows | R | the code (F2) |
| X2 | `""` | off Windows | R | the code (F2) |
| X3 | `"/l"` | off Windows | U | the code (F2) |

W1 to W9 are the harness test table's rows (`ROWS` in `frontends/shell/e2e/scratchStore.test.mjs`) with its forward-slash case and a relative value. W10 is written with its predicted answer and a comment saying it is a prediction. If the run gives the other answer, the worker changes that row's expectation to the run's answer, runs once more, and records both runs; that is not a stop.

**The stop rule.** If any row but W10 comes out other than the table above has it, on any platform, the work stops and goes to the advisor: it is a finding on the harness's helper (`isAbsoluteFor`), and the row's expectation is not changed. The same holds if a row's read-back fails, so that the test cannot give the function the empty value in its own process on a platform. No retry, sleep, longer timeout, skip or `#[ignore]` is added.

**The mutations** (ADV-2026-12-04-28 item 5), each made in `kernel/src/permission/audit/log.rs` in the worker's tree alone, the test run on it by the command below, the rows that fall recorded from the test's own message, and the change reverted; never committed:

- **M1, the refusal removed:** the branch in `resolve_log_path` that refuses a value that is not absolute is deleted. Must fall: W1 to W5, and W10 when its run gave R.
- **M2, the empty value let through:** that branch's condition also requires the value to be non-empty, so the empty value is returned as the path. Must fall: W2 alone.

They are observed on Windows only. Off Windows no mutation is observed, and nothing is claimed of one.

**The run** (ADV-2026-12-04-28 item 6): `cargo test -p spatial-kernel --test audit_log_override_refusal`, once at the head, inside a shared hold, with the worktree's own target folder on D:. The bound is 45 minutes, the debug build's, since a fresh target compiles DuckDB. At the bound the run is stopped, is void, and goes to the advisor. Each mutation's run is under the same hold and bound. No port and no e2e suite. The start and end of the head's run are taken by `date -u`.

## 4. The form

- **The node:** `kernel-audit-log-relative-override-refusal-test`, S3 (ADV-2026-12-04-28 item 1).
- **Its class:** the five-line form and the reviewer alone, with the standard worker (ADV-2026-11-16-06 item 2 (b); ADV-2026-12-04-28 item 2): test code only, one file, one module. No ADR, wire, CRS, product concurrency, persistence or seam is touched, and nothing ADR-020, ADR-009 or ADR-021 governs. The test pins a refusal that the code already makes and changes no guarantee. The gate gives the posture's three sentences.
- **Scope:** `kernel/tests/audit_log_override_refusal.rs` (new). Any other file goes to the custodian before it changes.
- **Size:** about 80 lines by the drafter's estimate, against §21c's 150 lines and 8 files. Past 150 the work stops and goes to the custodian.
- **Budget:** 60 minutes of work (the drafter's proposal; declared, not measured).
- **May claim** (ADV-2026-12-04-28 item 7): for Windows, what the run on this machine shows, row by row, and the mutations as observed; for macOS and Linux, what the pull request's own Product CI — Rust workspace jobs show for X1 to X3, each job named with its run id, and nothing for a platform whose job did not run the test.
- **May not claim:** that the app's refusal of a publish was observed in an app run (this test is of the kernel's function); anything for a value outside the table, among them a value that is not valid Unicode and the other forms the gate named outside its rows; that a test passed before its run is filed.
- **The merge request** (ADV-2026-12-04-28 item 10) goes to the advisor after the gate, with the head run's wall time, the mutations' records, W10's result beside its prediction, and each CI job that ran the test by name and run id.
- **After the merge** (ADV-2026-12-04-28 item 8), by reference only: the harness node's item on the bare server name takes W10's result, and the first part's limit on the Rust side gets one reference line in that node's records. No README or comment changes for it in this piece.

## Amendment 1 — 2026-12-04 — the custodian's: the gate; the runs; the CI jobs that ran the test; the worker's departure (D1); the closing amendment before the merge check

*References only. Nothing above is edited.*

1. **The gate** at `f6efc1b27e925173d0eae568365c48889b0f10e7` (PR 385, branch `cut/kernel-audit-log-relative-override-refusal-test`), the reviewer alone, PASS WITH NOTES, gate-log row 995: `state/consults/gates/2026-12-04-kernel-audit-log-relative-override-refusal-test-gate-at-f6efc1b2-reviewer.md` (17183 bytes, sha256 6abd9dd0b59acc2b9140076a9e0c3f968b50590fa15d593026f37e9c5d188a9f). Its checks 1 to 10 are its record: the facts, the scope (one new file of 104 lines), the rows, the test's working, the runs and the posture.
2. **The run at the head on Windows,** this machine: the worker's, from 2026-12-04T13:47:10Z to 2026-12-04T13:55:52Z by its start and end files (8 min 42 s, a fresh build, inside the 45-minute bound), and the gate's re-run; both green (the gate's Checks 7 and 9). W10, the bare server name, came out refused, as the gate at 4e2df619 predicted (the gate's Check 3).
3. **The mutations,** observed by the worker and re-observed by the gate, each restored to the base blob of `kernel/src/permission/audit/log.rs` and never committed: M1 fell at W1 to W5 and W10, M2 at W2 alone, as §3 names them (the gate's Check 8). Off Windows no mutation is observed.
4. **macOS and Linux, by the pull request's CI** at `f6efc1b27e925173d0eae568365c48889b0f10e7`: each job below ran the test, and its log holds the line `test the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute ... ok`: cargo test --workspace (macos-latest), job 145097013898 of the push run 47349241365; cargo test --workspace (ubuntu-24.04), job 145097013890 of the push run 47349241365; cargo test --workspace (windows-latest), job 145097013382 of the push run 47349241365; cargo test --workspace (macos-latest), job 145098141445 of the pull_request run 47349577894; cargo test --workspace (ubuntu-24.04), job 145098142087 of the pull_request run 47349577894; cargo test --workspace (windows-latest), job 145098141056 of the pull_request run 47349577894. Nothing more is claimed for X1 to X3 than those runs show.
5. **D1, the worker's departure** (the gate's Documentation finding, words only). The harness refused a foreground sleep of the worker's, and the worker went on and waited for its notices, where ADV-2026-12-04-16 item 4 says a refusal stops the work. Its report names the refused command and gives no text of the refusal; the custodian does not open its transcript (ADV-2026-11-26-02), so none is recorded here. The gate re-observed every run on its own (its Checks 7 to 9). The worker's three other departures are in the gate's Check 9.
6. **A harness warning.** At the worker's interim notice the harness gave a security warning classed as logging or audit tampering. The custodian checked read-only at that time: the audit module was at its base blob, the two mutation scripts were §3's M1 and M2 on the worktree's own copy, not yet applied, and the test sets the variable in its own process only. The custodian reads the warning as the classifier's reading of the preregistered mutations (ADV-2026-12-04-28 item 5).
7. **Next:** the merge request to the advisor (ADV-2026-12-04-28 item 10); after the merge, item 8 by reference only.

## Amendment 2 — 2026-12-04 — the custodian's: merged; main's runs, its macOS job given no runner; item 8 of ADV-2026-12-04-28 by reference; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 385 is merged at its head `f6efc1b27e925173d0eae568365c48889b0f10e7` by the merge commit `04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76`, by GitHub, at 2026-12-04T14:40:33Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-385-f6efc1b27e92.md`, with ADV-2026-12-04-29 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-29-pr-385-merged-the-closing-records-the-workers-departure-and-what-follows-for-briefs-the-harness-warning-what-goes-next.md`).
2. **Main's runs at the merge commit,** read by gh at 2026-12-04T15:33:20Z (ADV-2026-12-04-31 item 3, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-31-main-macos-job-no-runner-at-04fd30a8-re-run-once-the-closing-records-go-ahead-main-not-called-green.md`).
   - Six runs completed with success: Exposure scan 47356464808; Governance CI — plan, queue, site 47356464848; Pages — plan, site, deploy 47356464779; Ported notices 47356465049; Product CI — shell 47356465655; Rust fmt 47356465344.
   - Product CI — Rust workspace, run 47356465348, its first attempt read to its end (ADV-2026-12-04-29 item 2): completed, failure. Its jobs cargo test --workspace (ubuntu-24.04), job 145122201479 and cargo test --workspace (windows-latest), job 145122202080 succeeded, and each log holds the line `test the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute ... ok`. Its job cargo test --workspace (macos-latest), job 145122201849 was cancelled with no runner and no step, created at 2026-12-04T14:40:38Z and completed at 2026-12-04T14:55:38Z. GitHub's two annotations on it, verbatim: "The job was not acquired by Runner of type hosted even after multiple attempts" and "Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times."
   - At the head `f6efc1b2`, on the pull request, the two macOS jobs succeeded and their logs hold the test's line (Amendment 1 item 4).
   - **Main is not called green at `04fd30a8`: no macOS test has run at that commit.** The failed job was started once more at 2026-12-04T15:04:22Z (date -u, the hold note; ADV-2026-12-04-31 item 1). Its second attempt's macOS job 145137144189 was cancelled again with no runner and no step, started at 2026-12-04T15:04:17Z and completed at 2026-12-04T15:19:18Z, with GitHub's annotation "The job was not acquired by Runner of type hosted even after multiple attempts". No further re-run (ADV-2026-12-04-31 item 4). For macOS, the next piece's own macOS job stands as the check of main's tree (item 5).
3. **Item 8 of ADV-2026-12-04-28, by reference** (ADV-2026-12-04-29 item 4): by this machine's run (Amendment 1 item 2) and by the two Windows CI jobs (Amendment 1 item 4), Rust refuses two backslashes and a server name with no share (W10), where the harness's helper takes that value as absolute. The PLAN node `e2e-harness-scratch-store-follow-ups` takes that by reference, and its first part's form gets one reference line for its limit on the Rust side (`governance/forms/frontends/E2E-HARNESS-SCRATCH-STORE-FOLLOW-UPS-FIRST-PART-PREREGISTRATION.md`, Amendment 4). No README or comment changes now.
4. **D1 is closed for this piece** (ADV-2026-12-04-29 item 5); the briefs' rules from now on are that item's. **The harness's warning:** Amendment 1 item 6 stands as its record (ADV-2026-12-04-29 item 6).
5. **The closing records,** by literal paths, as logged at 2026-12-04T14:42:07Z (date -u, the hold note): the worktree D:/wt/kao, with its branch kept at its head; the build folder D:/wt-targets/kao-target, not kept, its last build having carried M2 (ADV-2026-12-04-29 item 3); the data folders D:/wt-data/kao and D:/wt-data/kao-gate; the read checkout D:/wt/read-1204k.
6. **The node is done.** The re-run has ended, with no runner. The advisor's next merge waits for main's runs at this records commit (ADV-2026-12-04-31 item 5). What the records may claim stays as the form has it (ADV-2026-12-04-29 item 7).
