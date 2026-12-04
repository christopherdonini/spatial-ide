*DRAFT, not a ruling and not the human's words. Lead-data's draft of the five-line form for the node kernel-audit-log-relative-override-refusal-test, under ADV-2026-12-04-28 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-28-the-kernel-test-of-the-audit-log-override-goes-next-five-line-form-reviewer-alone-the-harness-windows-rows-widened-into-it.md`), read at main 7c647b0faa758a555f086eb721eaea5eaeb49569 in a detached read checkout. Filed by the custodian from lead-data's hand-back message, its text byte for byte with the harness's two-space indent removed (17859 bytes, sha256 0314e78cb1f1d48ec235071697de367ed65d19b5074e2dcdc45c9c354fb74e13); lead-data wrote no file. Received before 2026-12-04T13:33:46Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. The form's text, the fenced block below, is committed byte for byte at `governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md`. None of its tests had run when it was drafted.*

---

KAO FORM DRAFT: governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md; ROWS: 13; OPEN POINTS: none

Questions for the custodian (none of them blocks the draft):
- The owner's index. The kernel owner's index ("Owner's index" in kernel/README.md) lists every kernel form under preregistrations, and its class-3 permission-boundary row lists the tests that pin it. ADV-2026-12-04-28 item 2 limits this piece to one file, so the form leaves the index line out of the diff. Where that line goes is yours to place.
- The budget. The node's `budget_minutes` is 0. The form puts in 60 minutes of work as my proposal; you set the figure.
- The ruling's filed path. ADV-2026-12-04-28 is not filed at 7c647b0f (no file under state/directives), so the form cites it by number only. Add the path when you file it.

## Facts of section 1, each with its place

- **F1, the function and the path to it.** In kernel/src/permission/audit/log.rs, `resolve_log_path`. Its signature, verbatim: `pub fn resolve_log_path() -> Result<PathBuf, AuditError> {`. Tests reach it as `spatial_kernel::permission::audit::resolve_log_path`, through three declarations: `pub use log::{resolve_log_path, ...}` in kernel/src/permission/audit/mod.rs, `pub mod audit;` in kernel/src/permission/mod.rs, and `pub mod permission;` in kernel/src/lib.rs. `AuditError` is defined in kernel/src/permission/error.rs and re-exported as `spatial_kernel::permission::AuditError`. It derives `Debug` only, not `PartialEq`, so the test has to match it by pattern. `AUDIT_LOG_ENV` is `spatial_kernel::permission::AUDIT_LOG_ENV`, and its value is the text `SPATIAL_IDE_AUDIT_LOG`.
- **F2, its answers.** The function reads the variable with `std::env::var` and builds a `PathBuf` from the value.
  - If the path is not absolute by `Path::is_absolute`, it returns `AuditError::Unwritable`. The `path` field holds the value exactly as read. The `detail` field is a format string that starts with the variable's name followed by the words `must be an absolute path` (verbatim from the source).
  - Otherwise it returns the path unchanged.
  - If the variable is absent, or its value is not valid Unicode, it falls through to the default under `data_dir()`. That branch refuses with path `(unresolved)` and a different text. The gate's F3 already notes the non-Unicode case. No row covers it.
- **F3, no file and no folder (ruling item 3).** The body of `resolve_log_path` reads the environment, builds a path and checks it. Its default branch reaches `spatial_engine::app_dirs::user_data_dir`, then `data_dir_for`, then `absolute_value` in engine/src/app_dirs.rs, which also only read variables and join paths. The file-system calls (`create_dir_all`, the open probe, `rotate_if_needed`) belong to `AuditLog::open_for`, after the function has returned. Every row sets the variable, so no row reaches `data_dir()` or `absolute_value`. The override is checked by `Path::is_absolute` alone, with no separate empty check.
- **F4, the empty value in the test's own process.** kernel/Cargo.toml has `edition = "2021"`, so `std::env::set_var` and `std::env::remove_var` are safe calls there. The in-process precedent is the `concurrent_audit_log_instances_never_interleave_a_line` test in log.rs's own tests. The head of kernel/tests/app_data_dir_resolution.rs sets variables only on a child `Command` (`env`, `env_remove`), so it serves as the model for naming, not for setting.
  - On Windows, `set_var(name, "")` should leave a present, empty variable that `std::env::var` reads back as `Ok("")`. That comes from my knowledge of std, not from anything read here.
  - The gate's Check 6 showed an empty variable reaching a child that Node spawned on this machine. That is a different mechanism and does not settle this case.
  - Each row therefore asserts, before calling the function, that the variable reads back as the value it set. If that fails on a platform, the stop rule of item 4 applies.
- **F5, no manifest line (ruling item 2).** kernel/Cargo.toml has no `[[test]]` section and no `autotests` key, so cargo picks up a new kernel/tests/*.rs file as its own test target. The test needs nothing beyond the crate itself. Nothing is open here.
- **F6, CI.** .github/workflows/product-ci-rust.yml runs `cargo test --workspace --locked` on windows-2022, ubuntu-24.04 and macos-latest for any pull request that touches `kernel/**`. .github/workflows/rust-fmt.yml runs `cargo fmt --all -- --check` for `**/*.rs`.
- **F7, the gate's table.** The Check 4 table in the gate report at 4e2df619 has eight Windows rows, all with Rust's side documented and not run: `C:\l`, `C:/x`, `\l`, `/l`, `C:l`, `\\srv\share\l`, `\\?\C:\l` and empty. Outside the rows, it predicts that Rust does not take `\\server` as absolute. The harness's `ROWS` in frontends/shell/e2e/scratchStore.test.mjs holds seven of those, plus a separate `C:/l` assertion.

## The form, ready to commit

```markdown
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
```

## Files read
Everything listed is in D:/wt/read-1204k at 7c647b0faa758a555f086eb721eaea5eaeb49569 unless a path is given.
- D:/wt-data/kao/ref/ADV-2026-12-04-28.md: the whole file.
- kernel/README.md: the "Owner's index" section. engine/README.md: the "Owner's index" section.
- governance/PLAN.yaml: the node `kernel-audit-log-relative-override-refusal-test`, whole.
- kernel/src/permission/audit/log.rs: the whole file.
- kernel/src/permission/audit/mod.rs and kernel/src/permission/mod.rs: both whole.
- kernel/src/lib.rs: its `pub mod` and `pub use` lines, found by search.
- kernel/src/permission/error.rs: `AuditError` and its `Display`.
- kernel/Cargo.toml: the whole file.
- kernel/tests/app_data_dir_resolution.rs: its head, through `audit_show`.
- engine/src/app_dirs.rs: `absolute_value`, `data_dir_for`, `tier_root_for` and `user_data_dir`.
- state/consults/gates/2026-12-04-e2e-harness-scratch-store-follow-ups-first-part-gate-at-4e2df619-reviewer.md: the header, Checks 1 to 6, and the start of Check 7.
- governance/forms/frontends/E2E-HARNESS-SCRATCH-STORE-FOLLOW-UPS-FIRST-PART-PREREGISTRATION.md: the whole file.
- frontends/shell/e2e/scratchStore.test.mjs: from the end of the test before `NOT_USABLE` through the test after the helper's (the `ROWS` and the helper's tests).
- governance/AUTONOMY.md: §21 through §21d.
- scripts/plan/forms-layout.mjs: the whole file.
- governance/forms/kernel/VERIFY-BUNDLE-EXAMPLE-PATH-BUILD-DIR-LAYOUT-PREREGISTRATION.md: its head, for how a kernel form is named.
- .github/workflows/product-ci-rust.yml: its triggers and matrix. .github/workflows/rust-fmt.yml: its triggers and job.
- Searches only: the governance/forms/kernel/ listing; kernel/tests/*audit* (no matches); "must be an absolute path" in *.rs (log.rs only); the ADV-2026-12-04-27 and -28 filed names under state/directives.
- Not read: .claude/agents/architect.md and docs/PREREGISTRATION-TEMPLATE.md, because the ruling puts this piece before the reviewer alone. Nothing under C:/dev/spatial-ide was opened. No tool call was refused.

REPORT PATH: state/drafts/2026-12-04-kernel-audit-log-relative-override-refusal-test-form-lead-data-draft.md (I wrote no file; there is no sha256 to give, and it is yours to compute when you file it).
