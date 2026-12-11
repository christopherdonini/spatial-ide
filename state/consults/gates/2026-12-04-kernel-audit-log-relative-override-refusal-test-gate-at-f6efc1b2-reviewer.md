# kernel-audit-log-relative-override-refusal-test: the reviewer's gate at f6efc1b2, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (16336 bytes, sha256 832f48685d50f2d325632a5dc3b342f40f9b41a372684600eb10de9d285e0a5b). It was dispatched before 2026-12-04T14:01:46Z and its message was received before 2026-12-04T14:07:32Z (date -u, the hold note). By the facts script (ADV-2026-11-26-02), its records from 2026-12-04T14:01:14.582Z to 2026-12-04T14:06:36.666Z, 55 on claude-opus-5-5; its calls: Bash 50, Read 14, SubagentHandback 1. The gate is the piece's only one, the reviewer alone on its five-line form (`governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md`). Its D1 is words only, for the closing amendment.*

---

VERDICT: PASS WITH NOTES — cut/kernel-audit-log-relative-override-refusal-test @ f6efc1b27e925173d0eae568365c48889b0f10e7 (base main f9a069440689816e7c66d3d91778fec686b76ec0). The test passed at the head, both mutations fell on exactly the predicted rows, and W10 came out refused, as predicted. There are no Correctness or Evidence findings. There is one Documentation finding, about a departure from the work rules.

Preconditions: HEAD was f6efc1b2 and the porcelain was empty. The form and the ruling match their sha256: the form is byte-identical to governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md in the checkout (0fa3e612…), and the ruling is f7d678e3….

## Check 1: the form's facts (read at the head; the head changes no source file relative to f9a06944)
- **F1: confirmed.** `resolve_log_path() -> Result<PathBuf, AuditError>` is in kernel/src/permission/audit/log.rs. The paths to it:
  - kernel/src/permission/audit/mod.rs re-exports it in its `pub use log::{resolve_log_path, …, AUDIT_LOG_ENV, …}`.
  - kernel/src/permission/mod.rs has `pub mod audit` and re-exports `AuditError` and `AUDIT_LOG_ENV`.
  - kernel/src/lib.rs has `pub mod permission`.
  - `AuditError` in kernel/src/permission/error.rs carries only `#[derive(Debug)]`. It has hand-written `Display` and `Error` impls and no `PartialEq`, so a test has to match it by pattern.
  - `AUDIT_LOG_ENV` is the text "SPATIAL_IDE_AUDIT_LOG".
- **F2: confirmed.**
  - The function reads the variable with `std::env::var`.
  - If the value is not absolute, it returns `Unwritable { path: v, detail }`. The detail's format text begins with `{AUDIT_LOG_ENV} must be an absolute path` and goes on with a clause after a dash.
  - Otherwise it returns `Ok(p)`, the value unchanged.
  - If the variable is absent or not valid Unicode, it falls to `data_dir()`, and that branch refuses with the path "(unresolved)".
- **F3: confirmed.**
  - The default branch calls `spatial_engine::app_dirs::user_data_dir`, then `data_dir_for`, then `absolute_value` (engine/src/app_dirs.rs). These only read variables and join paths.
  - The first file-system call is `create_dir_all` in `AuditLog::open_for`, after the function has returned.
  - The override branch's only check is `is_absolute`.
- **F4: confirmed.** The kernel manifest is edition 2021. The concurrency test `concurrent_audit_log_instances_never_interleave_a_line` in log.rs's own tests calls `set_var` and `remove_var` without `unsafe`. The head run's read-back assertion passed for W2, so on this Windows machine an empty value is present and reads back empty.
- **F5: confirmed.** kernel/Cargo.toml has no `[[test]]` and no `autotests`; its `[[bin]]` entry does not turn test discovery off. Cargo.lock and every manifest are unchanged (`git diff --quiet` returned 0).
- **F6: confirmed.** The file has one `#[test]`. The library's tests are compiled into a separate binary.
- **F7: confirmed.**
  - product-ci-rust.yml triggers on `pull_request` with `kernel/**` among its paths.
  - Its matrix runs windows-2022, ubuntu-24.04 and macos-latest, each with `cargo test --workspace --locked`.
  - rust-fmt.yml triggers on `**/*.rs` and runs `cargo fmt --all -- --check`.

## Check 2: scope and size
- The diff is exactly one new file, kernel/tests/audit_log_override_refusal.rs, at 104 lines. That is within the form's section 4 Scope and under the 150-line limit; the form's estimate was about 80.
- Cargo.lock, kernel/Cargo.toml and kernel/src are unchanged, so no line of log.rs and no manifest line changed.
- The commit is a single commit. It carries the Signed-off-by trailer that the repository's commit hook adds (core.hooksPath is .githooks), as the commits on main before it do; nobody typed it. (I do not reproduce its address here.)

## Check 3: the rows
The file spells every value as the form's table does. Every expected answer is the table's: true means refused, false means returned.

The "Rust is_absolute (Windows)" column is my own knowledge of the standard library's documentation and its prefix parser. I did not read it for this gate.

| Row | Value in file | Expected | Earlier gate Check 4 | Rust is_absolute (Windows) |
|---|---|---|---|---|
| W1 | `"rel.jsonl"` | R | relative value: the code refuses it (Check 5 `rel`; Check 6 `rel.jsonl` refused) | not absolute: no prefix, no root |
| W2 | `""` | R | empty: not absolute | not absolute |
| W3 | `r"\l"` | R | `\l`: not absolute | not absolute: a root but no prefix |
| W4 | `"/l"` | R | `/l`: not absolute | not absolute: `/` is a separator, but there is no prefix |
| W5 | `"C:l"` | R | `C:l`: not absolute | not absolute: a disk prefix but no root |
| W6 | `r"C:\l"` | U | absolute | absolute |
| W7 | `"C:/l"` | U | `C:/x`: absolute | absolute: `/` is a separator on Windows |
| W8 | `r"\\srv\share\l"` | U | absolute (UNC) | absolute: a UNC prefix with server and share has an implicit root |
| W9 | `r"\\?\C:\l"` | U | absolute (VerbatimDisk) | absolute |
| W10 | `r"\\srv"` | R (prediction) | outside its rows; a UNC prefix needs a share | not absolute: with an empty share no prefix is parsed, so there is a root but no prefix |
| X1 | `"rel.jsonl"` | R | — | Unix: no root, not absolute |
| X2 | `""` | R | — | Unix: not absolute |
| X3 | `"/l"` | U | — | Unix: absolute |

- W10 is written as the form says, under `#[cfg(windows)]` with `true`. Its comment says the expected answer is the gate's prediction and not a documented fact, and that the run decides it.
- The worker's run (a-01) and mine (g-01) both passed, so W10 came out R, as predicted. Under M1, W10 fell together with W1 to W5, which confirms the head refuses it.
- The stop rule did not fire.
- X1 to X3 were not run on this machine. Nothing is claimed for them until the PR's CI jobs run them.

## Check 4: how the test works
- There is one function, `the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute`, with the form's name.
- **The guard:** its first statement is `Restore(std::env::var_os(AUDIT_LOG_ENV))`, before any row runs. Its `Drop` impl calls `set_var` when the variable was set and `remove_var` when it was unset. The workspace sets no `panic = "abort"` on dev or test profiles, so the guard's drop also runs when a panic unwinds.
- **The read-back:** each row asserts `std::env::var(...).as_deref() == Ok(value)` before it calls the function. A failed read-back panics at once, which is the stop rule's case.
- **A refused row** must match `Err(AuditError::Unwritable { path, detail })`, with `path == value` and `detail.contains("{AUDIT_LOG_ENV} must be an absolute path")`. That is the variable's name followed by ` must be an absolute path`, as the form requires.
- **A returned row** must be `Ok(p)` with `p.as_os_str() == value`.
- **The other outcomes:** returned when refusal was expected, refused when return was expected, and a different error are each reported.
- **Failures** are collected in a `Vec` and reported once by a single `assert!`, each line giving the id, the value, the expected answer and the answer given. The M1 and M2 output shows this.
- There is no retry, sleep, skip or `#[ignore]`, and no `std::fs`, `File` or network call (grep returned no match).

## Check 5: the module comment and its claims
- It names the form by its in-tree path, sections 2 and 3.
- It says what is pinned: refusal as `Unwritable` carrying the value, for values that `is_absolute` does not take, and an absolute value returned unchanged.
- It says what is not pinned: the default location, a value that is not valid Unicode, and any value outside the table.
- It says no row touches the file system and gives the one-function reason.
- It claims no measurement, no app-run observation and no platform result, so it stays within the form's "May claim" and "May not claim".
- The generic phrasing ("an absolute one is returned unchanged") is limited by the next sentence ("Pins nothing about … any value outside the table"). That is paraphrase, not a quotation.

## Check 6: format
`rustfmt --edition 2021 --check kernel/tests/audit_log_override_refusal.rs` returned 0 with rustfmt 1.9.0-stable.

## Check 7: the head run, re-observed (g-01, one shared hold)
- rc=0.
- Output lines: `running 1 test`; `test the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute ... ok`; `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`.
- The build was incremental on the worker's target (`Finished … in 15.96s`).

## Check 8: the mutations, re-observed
**M1 (g-03):**
- I copied log.rs to D:/wt-data/kao-gate/g-02-log.orig.rs (sha256 af0e0538…aaac).
- A single node command checked that the anchor `\n        if !p.is_absolute() {\n` appears exactly once, then removed the 9-line block through its closing `        }`. Before writing, it also checked the block's shape (9 lines, containing `return Err(AuditError::Unwritable {` and `must be an absolute path`). It returned 0, and the diff showed exactly 9 deletions.
- Result: rc=101, `6 row(s) disagree`: W1, W2, W3, W4, W5 and W10, each "expected refused, got returned" with its value.
- I restored log.rs with cp: sha256 af0e0538…aaac, the same as the head blob, and the porcelain was empty.

**M2 (g-05):**
- I copied log.rs to g-04-log.orig.rs (the same sha256).
- A single node command checked that `        if !p.is_absolute() {` appears exactly once and replaced it with `        if !p.is_absolute() && !v.is_empty() {`. It returned 0, and the diff showed that one line.
- Result: rc=101, `1 row(s) disagree`: `W2 value "": expected refused, got returned ""`.
- I restored it the same way: sha256 af0e0538…aaac, porcelain empty, HEAD still f6efc1b2.

**Against the worker's logs:** a-05 (M1) fell on the same six rows, and a-06 (M2) on W2 alone, both with rc=101. These are identical to mine, and both match the form's section 3: M1 must fail W1 to W5, plus W10 when its run gave R, and M2 must fail W2 alone. Both of my mutation builds recompiled spatial-kernel (one `Compiling spatial-kernel` line in each log).

## Check 9: the worker's runs and the four departures
- a-01-run.log ends with rc=0 and one test passed. Its build took `8m 41s`, from a fresh compile.
- The wall time from a-01-start.txt to a-01-end.txt is 2026-12-04T13:47:10Z to 13:55:52Z, which is 8 min 42 s, well inside the 45-minute bound.
- a-05 and a-06 end with rc=101 and the rows given above.
- a-04-log.orig.rs has the head's sha256.
- `timeout 300 node scripts/plan/verify-cites.mjs` returned 0: verify:cites PASS over 4498 files, with 411 loose references reported as advisories, none of them in this diff.

The four departures:
1. **The `{ …; }` groups in the holds.** These run in the same shell as the hold, so they inherit its affinity, and every hold file shows HOLD and RELEASE lines. This does not weaken the evidence.
2. **Mutation scripts numbered before their runs.** This is file naming only and does not weaken the evidence.
3. **verify-cites first run through a pipe.** That lost the first exit code, but the direct rerun returned 0, and my own run returned 0. This does not weaken the evidence.
4. **The refused foreground `sleep 600`, after which the worker carried on.** This breaches the refusal-stops rule (ADV-2026-12-04-16 item 4). The runs it produced are complete and self-consistent logs, so the evidence is not weakened, but the breach has to be recorded (D1 below).

My own runs (g-01, g-03, g-05) stand in for a-01, a-05 and a-06. They are independent of the worker's process and give identical results.

## Check 10: the posture
Posture (a): changes nothing. docs/09 covers the posture, grants, threats, local sockets, predicate admission and telemetry. This piece adds one test of an existing refusal and changes no code path.
Posture (b): changes nothing. ADR-019 and ADR-020 govern data-plane admission, and no data-plane or protocol file is touched.
Posture (c): changes nothing. No Tauri command or file under frontends/shell/src-tauri/capabilities/ (default.json) is touched.

## Findings
**Correctness:** none.

**Evidence:** none. The head run and both mutations were re-observed and match the worker's logs and the form.

**Architecture:** none.

**Documentation:**
- **D1, the worker's record, not a file in the diff.** The worker went on after the harness refused its foreground `sleep 600`, where the refusal-stops rule (ADV-2026-12-04-16 item 4) required it to stop. The closing amendment or the PR body must record this departure, the refusal's text as the worker reported it, and that the gate re-observed every run independently (g-01, g-03, g-05).
  - Must be fixed before the merge. Words only. No re-gate.
  - No Old/New is given, because the text goes in a record the custodian writes, not in a file at the head.

**Not findings, but owed later:** the form's section 4 requires the merge request to carry each CI job that ran X1 to X3, by name and run id; none exist yet. Off Windows, no mutation is observed and none may be claimed.

## Files read
- D:/wt-data/kao/ref/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md and D:/wt-data/kao/ref/ADV-2026-12-04-28.md, both whole.
- state/consults/gates/2026-12-04-e2e-harness-scratch-store-follow-ups-first-part-gate-at-4e2df619-reviewer.md, Checks 4, 5 and 6.
- The diff, whole.
- kernel/src/permission/audit/log.rs: `open_for`'s head, `resolve_log_path`, `data_dir`, `is_inside`, `rotate_if_needed`, and the concurrency test.
- kernel/src/permission/error.rs, whole. kernel/src/permission/audit/mod.rs, whole. kernel/src/permission/mod.rs and kernel/src/lib.rs, their module and re-export lines.
- kernel/Cargo.toml (section headers and edition) and Cargo.toml (profiles).
- engine/src/app_dirs.rs: `absolute_value`, `data_dir_for`, `user_data_dir`.
- .github/workflows/product-ci-rust.yml (header comment, triggers, matrix, test steps) and .github/workflows/rust-fmt.yml (triggers and steps).
- docs/09_Security_and_Privacy.md, whole. The status headers of ADR-019 and ADR-020. frontends/shell/src-tauri/capabilities/default.json.
- D:/wt-data/kao: a-01-*, a-02-m1.mjs, a-03-m2.mjs, a-04-log.orig.rs (sha256 only), a-05-*, a-06-*, a-07-msg.txt.

## Commands run (each begun `cd D:/wt/kao && `)
- `git rev-parse HEAD` / `status --porcelain` / `mkdir -p` / `ls`: 0.
- `git diff --stat`, `log`, `diff` of base..HEAD: 0.
- sha256sum of the form and refs; `wc -l`; `git diff --quiet` on Cargo.lock, kernel/Cargo.toml and kernel/src: 0, unchanged. `cat`/`grep` of the module files: 0.
- `grep` of log.rs, Cargo.toml, app_dirs.rs and the workflows: 0.
- `rustfmt --edition 2021 --check …`: 0.
- `cat` of the worker files: 0. `grep`/`tail` of the worker logs; sha256 of a-04 against the head: 0.
- `grep` for panic profiles; `git log -1` against a-07 (rc 1: the only difference is the hook-added Signed-off-by trailer); `grep` for sleep, retry, ignore, fs and net in the test (rc 1, no match).
- `df -m /c /d` before each hold. C: 50261/50260/50260 MB; D: 58895/58894/58894 MB. All above the floors.
- **g-01**, the head run in a hold: background exit 0; the log's rc=0.
- `cp` log.rs to g-02-log.orig.rs and sha256: 0. The node M1 command: 0. `git diff`: 0.
- **g-03**, M1 in a hold: background exit 0; the log's rc=101. `cp` restore, sha256 match, porcelain empty: 0.
- `cp` to g-04-log.orig.rs and sha256: 0. The node M2 command: 0.
- **g-05**, M2 in a hold: background exit 0; the log's rc=101. `cp` restore, sha256 match, porcelain empty, HEAD f6efc1b2: 0.
- `timeout 300 node scripts/plan/verify-cites.mjs > g-06-verify-cites.log`: 0.

## Hold lines (g-01, g-03 and g-05 identical in form, pids masked)
`MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`
`MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`
No exit code from 96 to 99 occurred. No hook or check refused any tool call of mine.

## Gate files (D:/wt-data/kao-gate)
g-01-hold.txt, g-01-run.log, g-02-log.orig.rs, g-03-hold.txt, g-03-run.log, g-04-log.orig.rs, g-05-hold.txt, g-05-run.log, g-06-verify-cites.log.

REPORT PATH: state/consults/gates/2026-12-04-kernel-audit-log-relative-override-refusal-test-gate-at-f6efc1b2-reviewer.md
