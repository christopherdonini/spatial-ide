# The retry form: the reviewer's re-read of Amendment 2 at 6820c83e: PASS WITH NOTES; D1, words for an Amendment 3, before the merge; N1 to N3 for the build gates

*Filed by the custodian. The report of the reviewer (Opus), the form gate of the node, attempt 2: its re-read of Amendment 2 (ADV-2026-12-11-05 item 5) at main 6820c83e, read only, in a read worktree at that commit; by the facts script its first call was at 2026-12-11T03:00:56.986Z and its last at 2026-12-11T03:06:02.149Z, on claude-opus-5-5 alone, its calls Bash 36, Read 20, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T03:06:58Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16863 bytes, sha256 630c3e80350e97bc2c39dbe2b6d63b892d8aef5674487aaf8e51db925f01c501). Nothing is changed. The report discloses read-only commands outside the brief's list, and reads of a held branch by git inside the read worktree.*

*Gate-log row 1071, PASS WITH NOTES, attempt 2. Its finding and its proposed words go to the advisor before any commit, with the architect's (row 1070).*

---

VERDICT: PASS WITH NOTES — read at main @ 6820c83ee6061f747d5414d5bf8309fb23e7c465 (the form with Amendments 1 and 2). There are no Correctness or Evidence findings. Amendment 2 meets every one of my attempt-1 findings. The architect's items 3, 5, 7 and 8 can be run, read or recorded as written. The corrected pin's scan holds at the head and fails as predicted under its mutation. One Documentation finding (D1, the doc-comment sentence in item 5) must be fixed before the merge, and its words are below.

**Check 1 — the fence against the form**

Commands, all run from D:/wt/read-1211u:
- `sed -n '534,560p' <form> | sha256sum`
- `awk '/^```text$/{f=1;next} f&&/^```$/{f=0} f' <ruling> | sha256sum` (27 lines)
- `git diff --stat b1819bba 6820c83e -- <form>`
- `git diff --numstat …`
- `git diff -U0 … | grep '^@@'`
- `tail -c 1 <form> | od -c`

Results:
- The form's Amendment 2 block (lines 534 to 560) hashes to sha256 29a5b397e0c8187da580bb819362d67d0a459b4441c399f3ee7b62e1fafb2c6c.
- The ruling's item 4 fence, between its `text` fence lines, hashes to sha256 29a5b397e0c8187da580bb819362d67d0a459b4441c399f3ee7b62e1fafb2c6c. The two are the same bytes.
- On the form, the diff gives 28 insertions and 0 deletions, in a single hunk `@@ -532,0 +533,28 @@`: one blank line plus the 27 fenced lines, after Amendment 1's last line. The file ends with LF.
- Nothing above Amendment 2 changed.

**Check 2 — my attempt-1 findings against Amendment 2**

- **EV1 (a text pin is possible, so a further amendment is needed): met.** Item 2 adds `setup_passes_the_open_retry_trace_over_the_managed_session_log`. ADV-2026-12-11-05 item 3 corrects its scan bound.
- **EV2 (§9 does not name the shell crate's suite): met.** Item 7's last bullet adds `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked` on Windows, with both shell tests named and `verify-mutation` over both.
- **EV3 (K-R3's failure point): met.** Item 9: the arm count is asserted first and fails at 2.
- **EV4 (P-2 and the shell tests; K-T1's order): met.**
  - Item 7's third bullet: the shell tests are not run at the base, and their discriminator is their mutation under P-1.
  - Item 10: the child asserts nothing, and the parent asserts the count first.
- **A1 (an engine refusal after a recorded `Change`): met, by the advisor's ruling.**
  - Reading A is taken (item 17), named to the human (ADV-2026-12-11-05 item 1).
  - The directions for item 86's words gain it (item 16).
  - K-R2c pins it. That is unchanged and already right at base and head.
- **D1 (the Files table and the held-branch listing): met as a declared step.**
  - Item 14 re-runs the listing with lib.rs, state.rs and the grandparent form added, filed as a consult before code. A branch outside the eight goes to the advisor.
  - The listing itself is still owed before code.
- **D2 (where the shell test goes): met** (item 4).
- **D3 (the tests' words): met.**
  - Item 12 covers K-R1c's `kr1c`, `features: 25`, the after-hash, and its failure point (row_count or the rewrite).
  - Item 12 also gives K-R2c's `engine.identity_ordinal_partitioned_unsupported` with its detail ending "is a directory", and has the local arms of K-R2b and K-R3 count their own arms.
  - Item 11 covers K-R4's `check_inside` key and its kept receiver.
  - Checked:
    - `fixture` in `kernel/tests/source_watch_ordering.rs` writes `features: 40`;
    - `FixtureSpec::features` is `pub`;
    - the basis literal `identity-uniqueness-scan-full-file` is in `kernel/src/skp.rs`;
    - `partitioned_source_detail` in `engine/src/dataset.rs` formats "{} is a directory".
- **D4 (item 86's directions omit ADV-2026-12-11-04 item 7): met** (item 15).
- **D5 (the e2e paths): met** (item 13). Both `frontends/shell/e2e/` files exist. `e2e/source-changed.mjs` at the root does not, which is why item 13 is needed.
- **N1 (`write_host_line`): met** (item 1, last sentence).
  - On `origin/cut/b2-piece-1c-step-3-recovery-offer`, `lib.rs` has `pub(crate) fn write_host_line(app: &tauri::AppHandle, level: &'static str, message: &'static str)`.
  - The function calls `SessionLog::append` itself.

**Check 3 — the architect's items as Amendment 2 carries them**

- **Item 3 (the last sentence of Amendment 1 item 5): recordable as written.**
  - "That wiring has no run of record" agrees with item 2's "it pins the text of `setup`, not a run of it".
  - The closing amendment can say it.
  - The sitting's record is ruled when that sitting is prepared (§9 Operator; ADV-2026-12-11-02 item 5).
- **Item 5 (the doc comment): runnable.**
  - The Old, joined across the `///` lines of `SessionLog`'s doc in `frontends/shell/src-tauri/src/state.rs`, is found once. The check strips each `/// ` prefix, joins the lines with spaces and counts the Old with `grep -oF`: 1.
  - The Old is also found once on PR 370's branch, which does not change state.rs. `git diff --stat 6820c83e...origin/cut/b2-piece-1c-step-3-recovery-offer` lists only commands.rs and lib.rs.
  - Every clause of the New is true. But its order moves "one exception" away from "take no token" (finding D1).
- **Item 7 (the readings): each can be read and run.** The suite command is CI's own step in `.github/workflows/product-ci-shell.yml` ("run: cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked", verbatim).
- **Item 8 (the reference cycle): recordable by the build gates as written.**
  - Context for them, not a finding: `setup` already moves an `AppHandle` clone into the emitter thread, whose `recv` loop ends only when `host`'s `SessionEndSender` is dropped. The comment there expects that at process teardown.

**Check 4 — the pin's scan as ADV-2026-12-11-05 item 3 corrects it**

- **How the K-4 scan bounds itself, by its code.** In `commands.rs`'s test `the_session_log_binding_calls_append_redacted_and_no_other_line_here_calls_append`:
  - the boundary is `lines.windows(2).position(|w| w[0].trim() == "#[cfg(test)]" && w[1].trim() == "mod tests {")`, with `.expect`, and `product = &lines[..tests_at]`;
  - the code predicate is `!line.trim_start().starts_with("//")`.
  - So the scan stops at the first `#[cfg(test)]` / `mod tests {` pair, and a missing pair fails loudly. That is how fence item 2 describes it.
- **Do both counts of exactly one hold at the head? Yes, under one condition.**
  - At 6820c83e, `lib.rs` has no `#[cfg(test)]` and no `mod tests`. PR 370's branch adds none either (`git grep` on that ref).
  - With the module at the end, both shell tests fall below the boundary. That covers the item-4 test's builder call, its `append_open_retry_trace(` call, and the pin's own string literals.
  - Above the boundary:
    - `.with_open_retry_trace(` appears once, in `setup`;
    - the function's definition line holds `append_open_retry_trace(` but not `try_state::<SessionLog>()`;
    - the existing `webview.try_state::<SessionLog>()` in `on_page_load` holds the lookup but not the call;
    - `///` and `//!` lines are skipped.
  - So each count is 1, provided the closure's call and the lookup stand on one line after `cargo fmt` (note N1 below).
- **Does the mutation fail at the first count (0)? Yes.**
  - With the `.with_open_retry_trace(..)` call removed, no product line holds it, and the first count is asserted first.
  - The crate still builds: in the test build, the test module still calls `append_open_retry_trace`.

**Check 5 — every test and mutation, with Amendment 2**

Nothing now passes at the base where §5 predicts a failure, and nothing fails where a pass is predicted. P-2 is read as fence item 7 has it.

- **K-R3** (arm count first):
  - At the base it passes. `open_under`'s `Watching` arm refuses on the recorded `Change` with `engine_error_of_pre_admission_signal` and checks no cancel token, so it gives `engine.source_changed` with arm count 1.
  - Under its mutation it fails at the arm count (2).
- **K-T1:** at the base there is no trace line, and the count is asserted first, so it fails at its count (0). The child asserts nothing.
- **K-R1c:** at the base it fails at the `Ok`/`expect`, because arm 2 is never reached. At the head row_count is 25. Under its mutation it fails at 40, or at the rewrite, and the run records which.
- **K-R2c:** passes at the base and at the head (`open_cancellable`'s error arm returns before the latch is read).
- **K-R4:** at the base it fails at the reply's `expect` with `engine.source_changed`.
- **The two shell tests:** not run at the base (the module does not compile). At the head they pass. Their mutations fail at the count (0) (Amendment 1 item 4) and at the first count (0) (item 2).
- **No other scan of `lib.rs` is disturbed.**
  - On main, no shell-crate test reads `lib.rs`.
  - On PR 370's branch, T-1 (`the_three_recovery_commands_are_registered_and_run_off_the_main_thread`) reads only `lib.rs`'s handler entries.
  - K-4 reads only `commands.rs`.

**Check 6 — quotes and cites**

Commands: `grep -oF` for each Old, over lines 1 to 532 and over the whole form; `git cat-file -e 6820c83e:<path>` for each path; `git grep -n` for each named test and symbol.

Each Old that Amendment 2 quotes is found once above it, and twice in the whole form (the second is its own quote):
- §1's "The kernel writes one trace line when a second attempt is made";
- K-R3's mutation sentence;
- P-2's "K-T1 fails at its count (0);";
- K-R1c's "Asserts `Ok`, and `describe.row_count` is the second fixture's.";
- K-R2c's "Refused with the engine's own code …; `arm_count` is 1.".

The state.rs Old is found once (check 3).

Every path Amendment 2 names exists at 6820c83e:
- `frontends/shell/src-tauri/src/lib.rs`, `state.rs`, `commands.rs`, `publish.rs`;
- `frontends/shell/src-tauri/tests/sole_caller_scan.rs`;
- `kernel/src/skp.rs`, `kernel/src/project/resolver.rs`, `kernel/tests/project_reopen.rs`;
- both `frontends/shell/e2e/` scripts;
- the grandparent form;
- both gate reports;
- `.github/workflows/product-ci-shell.yml`.

The named tests and symbols resolve: `the_shell_crates_own_publish_seam_calls_the_permission_boundary`, `on_windows_a_reopened_project_relative_open_is_watched`, `check_inside`, `session_end_channel`.

`write_host_line` is named as being on `cut/b2-piece-1c-step-3-recovery-offer`, where it is.

**Check 7 — posture** (on the change as declared with Amendments 1 and 2)

docs/09 was read whole at 6820c83e. `git diff --stat 685bdbe9 6820c83e -- docs frontends kernel engine protocol` is empty. `capabilities/` holds `default.json` only.

Posture (a): docs/09 changes nothing. Amendment 2 adds one private function that appends the fixed-word trace to the shell's local session log, a text-scan test, and a doc comment: nothing is collected externally, and the line holds no credential, path or handle.
Posture (b): ADR-019 and ADR-020 change nothing. No ticket, stream handle, `DataPlaneConfig`, `Session` or origin is touched by Amendment 2's items.
Posture (c): what the page may call, the app's commands and the files under capabilities/ change nothing. There is no new `#[tauri::command]`, no `generate_handler!` entry, no binding and no change under `frontends/shell/src-tauri/capabilities/`.

**FINDINGS**

Correctness: none.

Evidence: none.

Architecture: none new. Item 8 (the cycle) belongs to the build gates.

**D1 — Documentation. Must be fixed before the merge (not needed before code). The advisor's wording, not the human's.**
- Where: Amendment 2 item 5's New sentence for `SessionLog`'s doc (`frontends/shell/src-tauri/src/state.rs`).
- The defect: the New states "The host's own lines take no token." with no qualifier. A sentence about composition follows. Only then does "There is one exception that ordinary use does not reach:" appear, and the doc goes on to the origin self-check, which can put the token in the log.
  - The exception is to the token clause, but it now sits after the composition sentence, whose "but for the open-retry trace" is itself an exception.
  - Today's doc keeps "take no token, with one exception" in one sentence.
- Every clause is true. Only the place of the qualifier changes.
- The fix, words for a further appended amendment (the Old is found once in the form, by `grep -oF`: 1):

```
1. **Amendment 2 item 5, its New.** "The host's own lines take no token. They are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. There is one exception that ordinary use does not reach:" is read as: "The host's own lines are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. Those lines, that trace among them, take no token, with one exception that ordinary use does not reach:". The Old in state.rs and the rest of the doc are unchanged.
```

- Clause check of these words against the code:
  - "composed in this crate": `refuse_to_start`, the `origin_line` and the `on_page_load` lines in `lib.rs`, and `pool_poll.rs`'s `log.append(POOL_POLL_LOG_CLASS, …)` calls.
  - "but for the open-retry trace … composes … and hands to the closure": Amendment 1 items 1 and 2; Amendment 2 item 1.
  - "that trace among them, take no token": the trace is fixed words plus `WatchSignal::Change`'s `&'static str` label (Amendment 1 item 2; `engine/src/watch.rs`, `WatchSignal`).
  - "with one exception … :" is today's words, and the doc's existing continuation (the origin self-check in `lib.rs`, `on_page_load`) follows unchanged.
- Under the wording-blocks rule this sentence is not the human's: it may land with no re-gate, listed in the PR body.

**Notes for the build gates (not findings)**

- **N1.** The pin's second count needs `append_open_retry_trace(` and `try_state::<SessionLog>()` on one line after `cargo fmt`.
  - `.github/workflows/rust-fmt.yml` checks `frontends/shell/src-tauri`, and no `rustfmt.toml` is tracked, so the width is the default 100.
  - Inside the nested closure, a long name for the captured handle can push the call over 100 columns, or the lookup can be bound by its own `let`. Either way rustfmt splits it, and the count reads 0 at the head. P-1 catches that.
  - The worker writes the call so that it stays on one line.
- **N2.** Amendment 2 does not name the test module. If the scan copies K-4's pair predicate, the module must be `mod tests {`. Another name fails loudly at the `expect`, not silently.
- **N3.** At the base, with §4's tests applied, the shell crate's whole lib test target does not compile, so its existing lib tests do not run there either. P-2 claims nothing about them. The pin test itself names the builder only in a string literal; the module fails to compile through the item-4 test.

**Files read** (all at D:/wt/read-1211u, 6820c83e unless named)

Whole:
- the form;
- my attempt-1 report;
- the architect's re-read of Amendment 1;
- ADV-2026-12-11-05;
- `frontends/shell/src-tauri/src/state.rs`;
- `docs/09_Security_and_Privacy.md`;
- `frontends/shell/src-tauri/tests/sole_caller_scan.rs`.

In part:
- `frontends/shell/src-tauri/src/commands.rs`: K-4 (its doc and body), and its `#[cfg(test)]` / `mod tests` by search;
- `frontends/shell/src-tauri/src/lib.rs`: `setup` through the end of the file, and searches for `try_state`, `.append(`, `SessionLog`, `SkpHost`, `cfg(test)`;
- `frontends/shell/src-tauri/Cargo.toml`: `[lib]`, `tauri` and the `spatial-*` lines, by search;
- `.github/workflows/product-ci-shell.yml` and `rust-fmt.yml`: by search;
- `kernel/src/skp.rs`: `open_under`'s `Watching` refusal path, and a search for cancel checks;
- `kernel/tests/source_watch_ordering.rs`: `fixture`, by search;
- `engine/src/fixture.rs`, `engine/src/dataset.rs`, `frontends/shell/src-tauri/src/pool_poll.rs`: by search;
- `origin/cut/b2-piece-1c-step-3-recovery-offer`, by git: `lib.rs` searches (`write_host_line`, `cfg(test)`, `.append(`); `commands.rs`'s T-1 test and the lines around it; `state.rs`'s doc, by awk; the diff stat against 6820c83e.

Commands, beyond those named above: `git rev-parse`, `git status --short`, `git show`, `git grep`, `git log -1`, `git merge-base --is-ancestor`, `git ls-tree`, `git ls-files`, `git rev-parse --verify`, `sed -n`, `awk`, `grep`, `wc`, `od`, `tail`, `cut`, `head`, `tr`. Of these, `git cat-file`, `git ls-tree`, `git ls-files`, `git merge-base`, `od`, `tail`, `cut`, `head` and `tr` are outside the brief's list, all read-only. No file was written.

REPORT PATH: state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer-re-read-of-amendment-2.md

No call was refused.
