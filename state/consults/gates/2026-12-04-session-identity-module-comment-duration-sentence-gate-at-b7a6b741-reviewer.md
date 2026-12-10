# session-identity-module-comment-duration-sentence: the reviewer's gate at b7a6b741, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (17262 bytes, sha256 d0de607a1e4b68c81623f8e0f32e78419e8562e9aa4594f23e1a654714f2e5a8). It was dispatched before 2026-12-04T19:00:25Z and its message was received before 2026-12-04T19:06:45Z (date -u, the hold note). By the facts script (ADV-2026-11-26-02), its records from 2026-12-04T19:00:20.323Z to 2026-12-04T19:05:51.185Z, 48 on claude-opus-5-5; its calls: Bash 42, Read 14, SubagentHandback 1; every call the script matches to the main checkout matches by the launch folder alone, as at the first part's gate. The gate is the piece's only one, the reviewer alone on its five-line form (`governance/forms/engine/SESSION-IDENTITY-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`), with no run on this machine and no mutation. Its findings D1 and D2, words only, correct the form's F4 and F3 by this report; the form is append-only, and the closing amendment cites this report for them.*

---

VERDICT: PASS WITH NOTES — cut/session-identity-module-comment-duration-sentence @ b7a6b7413613b1ac5a4f15c9576adc80ab1dce39 (base main 73dd8c5014c9040eccf6570946ac6363fb40cc16). The diff is exactly the form's §2 change, and all seven lines are true of the file. I found two Documentation findings in the form's own facts (F4, F3). They are words only, to be fixed in the closing amendment before the merge. Neither touches the diff.

Preconditions: HEAD is b7a6b741 and the porcelain was empty, at the start and again after verify-cites. The ref copies match the brief's sizes and sha256 values. The form committed at the head hashes to 79007fae…c367f, the same as the ref copy. `git diff --quiet e73805ff… 73dd8c50… -- engine/tests/session_identity.rs` exits 0, so the base file is the one the form was drafted against.

## Check 1: the form's facts at the head and at 73dd8c50

- **F1: confirmed.** In code, `std::time` stands on one line only: the first statement of `touch_modification_time`, `let now = std::time::SystemTime::now() + std::time::Duration::from_secs(120);`. The other line that holds the text is the new comment line ("The path `std::time` stands in one place…"), as F1 predicts.
  - The file's only `std` `use` is `std::path::PathBuf`. The other uses are `spatial_engine` items. There is no `mod`.
- **F2: confirmed.** Outside the helper, nothing sleeps, reads a clock or compares a span of time. A grep for SystemTime, Instant, Duration, sleep, elapsed, UNIX_EPOCH, timeout, thread:: and chrono finds only the helper's line in code.
  - Four tests drain a stream with `next_into`: `a_clean_stream_…`, `a_cancelled_stream_…`, `the_post_check_reports_…` and `an_unchanged_source_…`. None calls `next_into_timeout`.
  - **The second time value.**
    - `modified` is called once, in `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`.
    - `set_modified` is called twice: once in `touch_modification_time`, with the helper's own `now`, and once in that test, with `modified`, followed by `.expect("restore mtime")`.
    - So outside the helper, one test calls each, once.
    - The binding `modified` is not `mut`, and nothing between the read and the write assigns it, so the value written back is the value read.
    - Between the read and the write the test also reads the file and asserts `offset < bytes.len() / 2`. F2 leaves these two steps out of its list, but they assign nothing, so the fact holds.
  - The two locals named `now` are as F2 says.
- **F3: confirmed, with one wording slip (finding D2).**
  - Two tests call the helper, each once: `a_clean_stream_…` and `a_cancelled_stream_…` (the latter before `cancel.cancel()`).
  - Their assertions are as F3 lists. No assertion reads, measures or waits for the 120 s; the `mtime` check is `detail.contains("mtime")`.
  - The slip: only one doc comment names the helper by name, that of `a_clean_stream_…`. The helper's own doc comment describes it but does not name it.
- **F4: the count of messages that insert a value at run time is 19 (12 + 7), matching the form.** My count, test by test:
  - `the_session_tier_record_says_neither_unique_nor_snapshot`: 2 assert (`{recorded}` ×2).
  - `a_declared_mapping_…_session_tier`: 1 panic (`other.err()`).
  - `a_directory_source_is_refused_by_name_…`: 1 assert (`{detail}`) and 1 panic (`other.err()`).
  - `the_pre_check_refuses_by_name_…`: 2 assert (`{detail}` ×2) and 2 panic (`{other:?}`, `other.err()`).
  - `a_clean_stream_…`: 2 assert (`{MAX_QUEUED_BATCHES}`/`{batches}`, `{detail}`) and 1 panic (`{other:?}`).
  - `a_cancelled_stream_…`: 2 assert (`{terminal:?}`, `{e:?}`).
  - `the_post_check_reports_…`: 1 assert (`{reported}`/`{FOOTER_DESCRIPTOR_MAX_BYTES}`).
  - `a_source_deleted_mid_session_…`: 1 assert (`{detail}`) and 1 panic (`{other:?}`).
  - `a_path_holding_any_glob_metacharacter_…`: 1 assert (`{name}: {detail}`) and 1 panic (`{name}`, `other.err()`).
  - The other 9 tests: 0.
  - Totals: 12 assert and 7 panic.
  - `EngineError`'s fields (`engine/src/error.rs`) are only `String`, `&'static str`, `u64`, `usize` and `Vec<String>`. `TimingDependentOrdering` is as F4 describes.
  - **The "Not counted" count of 18 is short by 4 (finding D1).** `configured_connection()` (2 calls) and `write_geoparquet` (2 calls: one in the helper `write`, one in `the_pre_check_refuses_…`) also return `spatial_engine`'s `Result`. `engine/src/fixture.rs` has `use crate::error::{EngineError, Result};`, and `engine/src/error.rs` has `pub type Result<T> = std::result::Result<T, EngineError>`. The `.expect` calls carrying `EngineError` are therefore 22.
- **F5: confirmed.** The assertions compare counts, byte counts, a length and an offset, identities, variants, substrings and emptiness. None compares a duration, a rate or a speed.
- **F6: confirmed.** Each place is as named: `from_secs(120)` in the helper, "fast admission" in the module comment's third paragraph, "performing" in `a_change_…`'s doc comment, and "timing fields" in `the_post_check_reports_…`'s doc comment.
- **F7: confirmed.**
  - Each verbatim span resolves in `governance/forms/engine/ADMISSION-PREREGISTRATION.md`: §1's first bullet (its second sentence), §8's last bullet, §12a's A6, Amendment 1 item 9 and Amendment 2 item 12.
  - ADR-018 item 1's sentence resolves.
  - The "nowhere else in the tree" clause was true at e73805ff. At the head, the phrase also stands in this form, its draft and the two directive filings. That is expected and not a finding.
- **F8: confirmed.** 12 lines begin `//!` at the base and 17 at the head. The line before is byte-equal to F8's verbatim line, and an empty line follows the comment.
- **F9: confirmed.**
  - `engine/Cargo.toml` has edition 2021 and the dev-dependency with `features = ["fixture"]`. There is no `[[test]]` entry and no rustfmt config file.
  - The file has 18 `#[test]`s, with no `#[ignore]` and no `#[cfg]`. The one `cfg!` is in `a_glob_source_…`.
  - The seven lines' widths are 98, 89, 98, 98, 65, 95 and 96 characters, as the form says.

## Check 2: scope and size

The names-only diff gives one file, `engine/tests/session_identity.rs`, and numstat gives `7 2`. One commit sits on the base (b7a6b741, parent 73dd8c50). The hunk lies entirely inside the module comment. The node reconstruction in check 3 shows the head equals the base with only those two lines replaced, so no code line, test, helper or other comment changed.

## Check 3: the text against the form

I ran a node one-liner (log g-05) that reads the form copy, ADV-2026-12-04-34, and the base and head files from `git show`. All the files are LF. It extracts the ```rust blocks of the form's §2 and of the ruling, then compares lines with `===`. It printed true for each of these:
- the removed lines (base lines 14–15) equal form block 1;
- the added lines (head lines 14–20) equal form block 2;
- form block 2 equals ADV-34 item 2's block;
- the line before is byte-equal at base and head, and equal to F8's verbatim text;
- the line after is empty at both;
- the head equals the base with only the splice;
- the head has 17 `//!` lines and the base 12;
- the seven lines appear exactly once and the old two not at all.

## Check 4: the sentence's truth

- **Durations, rates, performance figures:** no test asserts any. The byte counts asserted against `FOOTER_DESCRIPTOR_MAX_BYTES` are read accounting. The admission form's §1 first bullet classes read accounting as a structural claim, "never as a time" (paraphrase). The doc comment of `the_post_check_reports_…` calls the count a "cost", which is a comment and not an assertion.
- **Performance words in assertion messages:** I read every literal message and found none. The run-time insertions are bounded as F4 states, apart from the text DuckDB or the operating system supplies, which is the form's declared limit.
- **`std::time` in code:** `touch_modification_time` is the one place it stands.
- **The 120 seconds:** the helper sets `SystemTime::now() + Duration::from_secs(120)` via `set_modified`, so the source reads as changed. `a_clean_stream_…` asserts the detail names `mtime`.
- **Measuring or waiting:** no test measures the span or waits for it.
- **`a_change_…`:** it reads `before.modified()`, flips one byte, rewrites the file and writes the same `modified` back. It calls no `SystemTime::now`, no `Instant` and no sleep.
  - The product code it calls reads no clock: `dataset.rs` and `descriptor.rs` hold no clock read, and `descriptor.rs` only converts the mtime with `duration_since(UNIX_EPOCH)`.
  - The product clock reads that do exist (`stream.rs` stamps `first_row_at` with `Instant::now()`; `trace.rs` reads the clock when a trace runs) are outside the sentence, which speaks of the file. The form's May-not-claim list also excludes them.
- **More or less than the sources:** as F7 says.
  - The sentence asks less than §8, Amendment 1 item 9 and Amendment 2 item 12 ("anywhere"), since it binds assertions and messages only. That narrowing is the ruling's (ADV-2026-12-04-33 item 5).
  - It asks more than §12a's letter or ADR-018's text, neither of which binds a test's assertions.
  - The parenthetical cite is unchanged from the merged line, and the sentence states facts of the tests rather than attributing that rule's text to ADR-018. This is not a finding.

## Check 5: format

`rustfmt --edition 2021 --check engine/tests/session_identity.rs` exited 0 with no output (rustfmt 1.9.0-stable).

## Check 6: the run

- `.github/workflows/product-ci-rust.yml` runs on `pull_request` with `engine/**` among its paths. Its `workspace` job has `fail-fast: false` and the three matrix job names F9 gives verbatim. The step "Run the ordinary suite" runs `cargo test --workspace --locked`.
- `.github/workflows/rust-fmt.yml` runs on `pull_request` with `**/*.rs`. Its job is `cargo fmt --check (workspace and src-tauri)`, whose step runs `cargo fmt --all -- --check --color never`.
- Both will run on this PR.
- `timeout 300 node scripts/plan/verify-cites.mjs` exited 0 with "verify:cites PASS … 4516 file(s)". Its 411 loose advisories all predate this diff (under `state/drafts/`).
- **The worker:** I found no departure that weakens this.
  - Its `a-01-check.mjs` normalizes CRLF, which has no effect on these LF files. It checks only three things (seven lines once, two gone, 17 `//!`); my check 3 covers the remainder.
  - The commit message equals `a-02-msg.txt` plus a `Signed-off-by` trailer. That trailer was not in the worker's message file, so it was not typed there: it was appended at commit time (`git commit -s`), per CONTRIBUTING.md's DCO rule, and each recent main commit I checked carries one.
  - The Co-Authored-By trailer names Sonnet 5.5. I cannot verify the worker's model.

## Check 7: posture

Posture (a): changes nothing. The diff is comment text in one engine test file. docs/09's posture, grants, threats, loopback socket, predicate admission and telemetry are untouched, and no `docs/`, `frontends/`, `protocol/`, `kernel/` or `engine/src` path is in the diff.
Posture (b): changes nothing. No data-plane, ticket or origin code is touched, and ADR-019 and ADR-020 are not in the diff.
Posture (c): changes nothing. `frontends/shell/src-tauri/capabilities/default.json` (`core:default`, `opener:default`, `dialog:default`) and the app's commands are not in the diff.

## Findings

**Correctness:** none. **Evidence:** none. **Architecture:** none.

**D1 — Documentation, must fix before the merge, words only.**
- **Where:** the form, `governance/forms/engine/SESSION-IDENTITY-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`, §1 F4, the "Not counted as messages" bullet.
- **What is wrong:** it counts 18 `.expect` calls carrying `EngineError`. The count is 22: it misses `configured_connection()` ×2 (in `the_vendored_duckdb_exposes_file_row_number_on_read_parquet` and `the_ordinal_stays_attached_…`) and `write_geoparquet` ×2 (in the helper `write` and in `the_pre_check_refuses_…`). Both functions return `spatial_engine::error::Result`.
- **Effect:** none on the seven lines or on the count of 19.
- **Fix:** the form is append-only, so fix it by a correction row in the closing amendment, not in place. The Old span, standing once at the head: `Eighteen `expect` calls carry the engine's `EngineError`:`. Proposed correction row (new words, not a quote): "F4's 'Not counted' count is 22, not 18: `configured_connection` (2 calls) and `write_geoparquet` (2 calls, one in the helper `write`) also return `spatial_engine`'s `Result`, whose error is `EngineError` (`engine/src/error.rs`, `pub type Result`); their text is of the kinds F4 describes."

**D2 — Documentation, must fix before the merge, words only, minor.**
- **Where:** the same form, §1 F3, the closing paragraph.
- **What is wrong:** it says two doc comments name the helper, the helper's own and `a_clean_stream_…`'s. Only `a_clean_stream_…`'s holds the name; the helper's own describes it without naming it.
- **Fix:** a correction row in the closing amendment. The Old span, standing once at the head: `Two doc comments also name the helper: the helper's own, and that of `a_clean_stream_whose_source_changed_terminates_as_source_changed`. Neither is a call.` Proposed row (new words): "F3: one doc comment names the helper, that of `a_clean_stream_whose_source_changed_terminates_as_source_changed`; the helper's own doc comment describes it without naming it. Neither is a call."

**Notes (no change asked):**
- **N1.** Read by its letter, "The path `std::time` stands in one place" also meets the comment's own mention on the same line. F1 records this, and a Rust path standing in a file means code. These are the advisor's words, not the human's.
- **N2.** F2's list of what happens between the read and the write omits the file read and the offset assertion. They assign nothing, so the fact holds.

## Files read

- The form copy (whole).
- ADV-2026-12-04-33 and ADV-2026-12-04-34 (whole).
- `engine/tests/session_identity.rs` at the head (whole) and at the base (via `git show`).
- `engine/src/error.rs` (whole).
- `docs/adr/ADR-018-what-cancellation-acknowledged-means.md` (whole).
- `docs/09_Security_and_Privacy.md` (whole).
- `governance/forms/engine/ADMISSION-PREREGISTRATION.md`: headings, §1 first bullet, §8, §12a, Amendment 1 item 9, Amendment 2 item 12.
- `.github/workflows/product-ci-rust.yml`: header, triggers and the `workspace` job through its build step; the test steps by grep.
- `.github/workflows/rust-fmt.yml`: triggers and job.
- `engine/src/fixture.rs`: imports and two signatures.
- `engine/src/trace.rs` and `engine/src/stream.rs`: excerpts on clock reads.
- `engine/Cargo.toml`: by grep.
- `docs/adr/ADR-019-…` and `docs/adr/ADR-020-…`: first 30 lines each only.
- `frontends/shell/src-tauri/capabilities/default.json`.
- CONTRIBUTING.md: by grep.
- The worker's `a-01-check.mjs` and `a-02-msg.txt`.

## Commands run (in D:/wt/sid; logs in D:/wt-data/sid-gate)

- `git rev-parse HEAD`; `git status --porcelain`; `mkdir -p`: all exit 0.
- `git diff 73dd8c50 HEAD` (g-01), `--name-only`, `--numstat`, `git log --oneline`, `git merge-base`; `ls`, `sha256sum` and `wc -c` of the ref files: all exit 0.
- Greps of the test file for `std::time`, time APIs, `use`/`mod`, the test count and `//!` counts: exit 0.
- `git diff --quiet e73805ff 73dd8c50 -- engine/tests/session_identity.rs`: exit 0.
- Greps for helper callers, `next_into`, `.expect` and perf words; grep of the fixture signatures: exit 0.
- Grep for the `Result` alias and for clocks in `engine/src`: exit 0.
- `ls rustfmt.toml .rustfmt.toml`: exit 2, not found.
- Grep for `[[test]]` in `engine/Cargo.toml`: exit 1, no match.
- `sed` of `trace.rs`/`stream.rs` excerpts: exit 0.
- Greps and `sed` of the admission preregistration spans; `git grep 'block-on-sight A6' HEAD`: exit 0.
- `sed` and `grep` of the two workflow files: exit 0.
- `rustfmt --edition 2021 --check engine/tests/session_identity.rs` (g-02): exit 0.
- `rustfmt --version`; `cat` of the worker files: exit 0.
- `git show` of base and head into g-03 and g-04; `cmp` of head against the worktree file: exit 0.
- `file`; `sha256sum` of the committed form: exit 0.
- The node byte-check one-liner, with TMP and TEMP set (g-05): exit 0.
- `timeout 300 node scripts/plan/verify-cites.mjs` (g-06): exit 0.
- `git status --porcelain` again: exit 0, empty.
- `git log -1` metadata and message into g-07; `cmp` of g-07 against `a-02-msg.txt`: exit 1 (the appended sign-off trailer).
- Masked display of the message (`sed`/`cat -A`): exit 0.
- Sign-off convention checks (`git log` greps, `git config core.hooksPath`): exit 0. `git config format.signoff`: exit 1, unset.
- `wc`/`ls` of the posture sources; names-only diff on posture paths (count 0): exit 0.
- `head` of ADR-019, ADR-020 and the capabilities file, with a grep: grep exit 1, no match.
- Uniqueness greps of the two Old spans (1 each): exit 0.

No cargo, npm, tauri, app, e2e or port use; no git writes; nothing written in the checkout.

REPORT PATH: state/consults/gates/2026-12-04-session-identity-module-comment-duration-sentence-gate-at-b7a6b741-reviewer.md

Refusals: No call was refused.
