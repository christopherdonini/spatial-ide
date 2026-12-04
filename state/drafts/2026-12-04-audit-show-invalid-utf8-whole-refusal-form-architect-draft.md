*The architect's draft of the full form for the PLAN node `audit-show-invalid-utf8-whole-refusal`, read at main `157da1c23b763ac8e9c8f7f39ca8dee61172522d` in a detached read checkout. Filed by the custodian from the agent's final message, received before 2026-12-04T22:58:56Z (date -u, the hold note), byte for byte; the agent wrote no file. It names no open point. The form is committed as `governance/forms/kernel/AUDIT-SHOW-INVALID-UTF8-WHOLE-REFUSAL-PREREGISTRATION.md`, its fenced text byte for byte, under ADV-2026-12-04-41 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-the-audit-show-piece-goes-next-s3-full-form-both-gates-the-tile-piece-behind-it-the-log-framing-node-closes.md`). A drafting consult, not a gate.*

---

ASH FORM DRAFT: governance/forms/kernel/AUDIT-SHOW-INVALID-UTF8-WHOLE-REFUSAL-PREREGISTRATION.md; LINES: about 270 changed lines of code and tests (insertions plus deletions), ceiling 330; the form itself about 390 lines; OPEN POINTS: none

main @ 157da1c23b763ac8e9c8f7f39ca8dee61172522d (the detached read checkout D:/wt/read-1204r). This is a drafting consult, not a gate. Nothing was run. The cites give file and symbol, with no line numbers.

## Section 1 facts, each with its place

- **F1. The read.** `audit_show_lines` in `kernel/src/bin/publish-bundle.rs` reads the whole file with one `std::fs::read_to_string` call. Its match has three arms:
  - `Ok(text)`: a header line, then `render_audit_log(&text)`. If the header is the only line, it adds the empty-log line.
  - `Err` with `NotFound`: `Ok` with one "no audit log at" line.
  - every other `Err`: `Err` with the refusal "could not read the audit log at {} ({e})".
  This agrees with ruling item 2.
- **F2. The path.** `audit_show_lines` takes the path argument if one is given, and otherwise calls `resolve_log_path` in `kernel/src/permission/audit/log.rs`. That function uses `SPATIAL_IDE_AUDIT_LOG`, which must be absolute, and otherwise the per-user data folder joined with `spatial-ide/audit/publish.jsonl`. `main` sends `--audit-show` (argument 1, with an optional path as argument 2) to `audit_show`. `audit_show` prints `Ok` lines to stdout and exits with success; on `Err` it prints `[publish] {e}` to stderr and exits with failure.
- **F3. How `render_audit_log` (reader.rs) splits and numbers lines.**
  - It loops over `text.lines().enumerate()` with `line_no = i + 1`.
  - A line whose `trim()` is empty is skipped, but it still uses up its number.
  - Line endings follow `str::lines`. I read this from the standard library's documentation, not from a pin; T4 in the form tests it. A line ends at `\n`. A `\r` just before that `\n` is removed. A last line with no `\n` after it keeps any `\r` it ends with. A final `\n` does not start another line. An empty text has no lines.
- **F4. The reader has six CORRUPT lines.** All six are byte-copied into form §0 F4: does not parse as JSON; not a spatial-audit/1 record; no `attempt` id; an intent missing `at` or `destination`; an outcome missing `at` or `outcome`; an unrecognized `phase`. None of them prints the line's bytes. The JSON line prints serde's error message.
- **F5. When an intent or an outcome is left without its partner** (`render_audit_log`, `render_orphan_outcome`, `render_orphan_intent`):
  - A line that does not parse is reported and skipped. It does not touch `pending` or `order`.
  - A sound outcome with no pending intent gives the orphan-outcome line ("outcome recorded with no matching intent (destination unknown)").
  - An intent still pending at the end of the file gives the orphan-intent line ("intent recorded, no outcome (interrupted?)"). These come after all the other lines, in the order the attempts first appeared.
  This agrees with ruling item 3.
- **F6. The tests that call `audit_show_lines`** (`audit_show_tests` in the binary file, under its "CLI-plumbing half" doc comment):
  - `an_explicit_path_argument_is_read_and_rendered`
  - `a_missing_log_is_reported_not_errored`
  - `an_empty_log_says_so`
  - `no_path_argument_falls_back_to_the_env_override`
  - `an_audit_log_whose_at_cuts_a_character_at_byte_16_is_shown_not_a_panic`
- **F7. Callers of `render_audit_log`.** A search of every `*.rs` file finds one product caller, the binary. The other uses are the re-export in `mod.rs` and 11 call sites in reader.rs's own tests. No crate under `frontends/` calls it.
- **F8. The writer** (`AuditLog::append` in log.rs) writes the bytes of a Rust `String`, then `\n`. The module comment of log.rs says that a single write is not atomic.
- **F9. KNOWN-LIMITATIONS.md.** No item mentions this refusal. Item 12 says `--audit-show` needs a development checkout. Item 30 mentions the "no outcome (interrupted?)" line. A search for UTF-8 finds two hits, items 85 and 69, and neither concerns the audit log. So no KNOWN-LIMITATIONS item is in scope and there is no OPEN POINT.
- **F10. CI.** `.github/workflows/product-ci-rust.yml` pins toolchain 1.100.0. Its `workspace` matrix has three jobs, and each runs `cargo build --workspace --tests --locked` and then `cargo test --workspace --locked`.
- Nothing contradicts ruling items 2 to 4. The words of ruling item 4 are true of the mechanism in form §2, and they do not need to say more.

## The form

````markdown
# `publish-bundle --audit-show` reports a line that is not valid UTF-8 as one CORRUPT line, instead of refusing the whole audit log (S3) — preregistration

**Authority:** PLAN node `audit-show-invalid-utf8-whole-refusal`. The advisor's ruling ADV-2026-12-04-41 placed it next and graded it S3; this form carries out that ruling's items 1 to 8 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-the-audit-show-piece-goes-next-s3-full-form-both-gates-the-tile-piece-behind-it-the-log-framing-node-closes.md`). The ruling is the advisor's under the human's delegation of 2026-11-13; it is not the human's words. Origin: the architect's consult `state/consults/2026-10-01-audit-reader-char-boundary-architect-draft.md`, the second report, in its section on the routed UTF-8 refusal. That consult is evidence, not Authority.
**Drafted by** the architect agent on the custodian's brief, read at main 157da1c23b763ac8e9c8f7f39ca8dee61172522d. Shape model: `governance/forms/kernel/AUDIT-READER-CHAR-BOUNDARY-PREREGISTRATION.md`. **Committed before any code**, on main, in a commit of its own, as the node's gate file. Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
**Gating:** full, with both gates, the architect and the reviewer (the ruling's item 6). ADV-2026-11-16-06 item 2 (a) names security, permissions among it, and the reader sits in the permission module's audit folder. The piece also changes a property under test, the reader's corruption-is-visible doctrine (`governance/AUTONOMY.md` §21a). No five-line form is committed for it (round 25, item 2 (e)).
**The words the app shows** are the advisor's, under the delegation's item 2 (strings the app shows). They are given in the ruling's item 4 and byte-copied in §2.

## §0. Disclosure

- Reasoned from code at 157da1c2; nothing has been run for this form. The finding has not been reproduced: §4's P0 is its first reproduction.
- The cites give file and symbol. All are read at 157da1c2.
- **F1. The read** (`audit_show_lines`, `kernel/src/bin/publish-bundle.rs`). Paraphrase: the function resolves the path, then reads the whole file with one `std::fs::read_to_string(&path)` call and matches on the result.
  - `Ok(text)`: a header line, then `render_audit_log(&text)`'s lines. When the header is the only line, the empty-log line is added.
  - `Err(e)` where `e.kind()` is `NotFound`: `Ok` with one line.
  - Any other `Err(e)`: `Err` with the refusal, so no record is shown.

  The three literals, verbatim, byte-copied from the function, each source line whole:
  ```
              let mut lines = vec![format!("[audit log: {}]", path.display())];
  ```
  ```
                  lines.push("(empty -- nothing has been published on this machine yet)".to_string());
  ```
  ```
              "no audit log at {} -- nothing has been published on this machine yet, or the log's \
               own location has never been written to",
  ```
  ```
              "could not read the audit log at {} ({e})",
  ```
  `read_to_string` fails with an I/O error of kind `InvalidData` on any byte sequence that is not valid UTF-8 (a reading of the standard library, not a pin). That error goes to the last arm. This agrees with the ruling's item 2.
- **F2. The path and the caller.**
  - `audit_show_lines` takes `path_arg` when it is given. Otherwise it calls `spatial_kernel::permission::audit::resolve_log_path()` (`kernel/src/permission/audit/log.rs`), which uses `SPATIAL_IDE_AUDIT_LOG` (refused when it is not absolute), or else the per-user data directory joined with `spatial-ide/audit/publish.jsonl`.
  - `main` sends `--audit-show` (argument 1, with an optional path as argument 2) to `audit_show`.
  - `audit_show` prints each `Ok` line to stdout and exits with success. On an `Err` it prints `[publish] {e}` to stderr and exits with failure.
  - Every line is built before any line is printed. This piece changes none of this.
- **F3. The split and the numbering** (`render_audit_log`, `kernel/src/permission/audit/reader.rs`).
  - The loop is `for (i, raw) in text.lines().enumerate()` with `let line_no = i + 1;`.
  - A line whose `raw.trim()` is empty is skipped (`continue`), but its number is still used.
  - `str::lines`, as this form reads the standard library's documentation (not pinned; T4 is the proof on whatever toolchain runs it): a line ends at each `\n`; one `\r` directly before that `\n` is removed; the last line needs no `\n` after it and keeps a `\r` it ends with; a `\n` at the very end starts no further line; an empty text has no line; a `\r` with no `\n` after it is not a line end.
  - So a line ended by `\r\n` is numbered and parsed without its `\r`. A last line ending in a bare `\r` keeps it, and serde's `from_str` accepts it as trailing JSON whitespace. A whitespace-only line (`"\r"` included) is skipped under its number.
- **F4. The CORRUPT lines today**, verbatim, byte-copied from `render_audit_log`, each source line whole, continuation and indentation included:
  ```
                      "line {line_no}: CORRUPT — does not parse as JSON ({e}); reported, not skipped"
  ```
  ```
                  "line {line_no}: CORRUPT — not a {AUDIT_SCHEMA} record (schema is {}); reported, \
                   not skipped",
  ```
  ```
                  "line {line_no}: CORRUPT — a {AUDIT_SCHEMA} record with no `attempt` id; reported, \
                   not skipped"
  ```
  ```
                      "line {line_no}: CORRUPT — an intent record missing `at` or `destination`; \
                       reported, not skipped"
  ```
  ```
                      "line {line_no}: CORRUPT — an outcome record missing `at` or `outcome`; \
                       reported, not skipped"
  ```
  ```
                  "line {line_no}: CORRUPT — a {AUDIT_SCHEMA} record with an unrecognized `phase` \
                   ({}); reported, not skipped",
  ```
  None of them prints the line's bytes. The first prints serde's error message.
- **F5. An intent or an outcome left without its partner** (`render_audit_log`, `render_orphan_outcome`, `render_orphan_intent`; paraphrase except the two literals).
  - Each CORRUPT arm pushes its line and `continue`s before it touches `pending` or `order`.
  - A sound outcome with no pending intent for its `attempt` gives the orphan-outcome line, at that point in the file's order.
  - An intent still pending at the end of the file gives the orphan-intent line, after all the other lines, in the order the attempts first appeared.
  - Verbatim, byte-copied, each source line whole:
  ```
          "{date} — publish to {} — intent recorded, no outcome (interrupted?)",
  ```
  ```
          "{date} — attempt {attempt} — outcome recorded with no matching intent (destination \
           unknown) — outcome: {}",
  ```
  This agrees with the ruling's item 3.
- **F6. The tests that call `audit_show_lines`** (`audit_show_tests` in the binary file; the doc comment above the first names them the CLI-plumbing half and leaves the rendering rules to reader.rs's own suite):
  - `an_explicit_path_argument_is_read_and_rendered`
  - `a_missing_log_is_reported_not_errored`
  - `an_empty_log_says_so`
  - `no_path_argument_falls_back_to_the_env_override`
  - `an_audit_log_whose_at_cuts_a_character_at_byte_16_is_shown_not_a_panic`
- **F7. The seam's other side.** A search of every `*.rs` file at 157da1c2 for `render_audit_log` finds:
  - one product caller, `audit_show_lines`;
  - the re-export `pub use reader::render_audit_log;` in `kernel/src/permission/audit/mod.rs`;
  - 11 call sites in reader.rs's `mod tests`.

  Nothing under `frontends/` calls it. The reader's module comment names the binary as its one caller.
- **F8. Where invalid UTF-8 can come from** (a reading, not a claim):
  - `AuditLog::append` (log.rs) writes a Rust `String`'s bytes and then `\n`, so the writer itself writes valid UTF-8.
  - log.rs's module comment says a single `write` is not atomic in general.
  - So a line that is not valid UTF-8 comes from a hand edit, from damage, or from a write cut short inside a character.
- **F9. The reader's doctrine.** The module comment of reader.rs, in its section "Corruption is visible, not silent", lists what is reported as CORRUPT: a line that does not parse as JSON, that does not carry the schema tag, or that is missing a field the reader needs. It states the rule against dropping, merging or skipping such a line. The ruling's item 3 quotes that rule; its words run across two comment lines in the source and are not re-quoted here.
- **F10. KNOWN-LIMITATIONS.md**, searched for the audit show, the audit log and UTF-8:
  - No item speaks of this refusal.
  - Item 12 says reading the log with `--audit-show` needs a development checkout.
  - Item 30 says an interrupted publish shows as an intent with no outcome.
  - The two UTF-8 hits (items 85 and 69) are not about the audit log.
  - Nothing there changes.

  `frontends/shell/MANUAL-WALKTHROUGH.md` (by search only) has a row saying that a line which fails to parse is reported as its own CORRUPT line. It is untouched, and this piece makes it hold for a line that is not valid UTF-8.
- **F11. CI** (`.github/workflows/product-ci-rust.yml`, job `workspace`):
  - toolchain `1.100.0`;
  - three matrix jobs: `cargo test --workspace (windows-latest)` on `windows-2022`; `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`; `L1 portable correctness · cargo test --workspace (macos-latest)`;
  - each runs `cargo build --workspace --tests --locked`, then `cargo test --workspace --locked`.
- **H1 (hypothesis):** for a log that is valid UTF-8, §2's byte split gives the same lines, under the same numbers, as `str::lines`.
  - Discriminators: T4 at the head; T3 at the base (P0) and at the head.
  - A `\n` or `\r` byte never occurs inside a multi-byte UTF-8 character, so splitting a valid log's bytes there cuts no character.
- **The custodian's facts for the scope** (recorded as the custodian's, by the custodian's method; the architect has no git):
  - At main 0e3b96ed, 47 remote branches have a commit main lacks.
  - By `git diff --name-only <merge-base> <branch>` over the 47, none changes `kernel/src/bin/publish-bundle.rs` or `kernel/src/permission/audit/reader.rs`.
  - The advisor's own script, by the ruling's item 5, adds that `cut/windows-case-fold-non-ascii` changes the writer's file and the normalize file in the same folder. This piece changes neither.
  - The custodian repeats the count at this form's commit and records any change in an amendment.
- **The custodian's facts for the run:**
  - The crate is `spatial-kernel`. On this machine its build compiles the bundled DuckDB, so a fresh worktree's first build is long.
  - The worker's `CARGO_TARGET_DIR` is on D:, one per worktree, never on C:.
- Nothing is measured, and no fixture drive is relevant.

## §1. May and may not claim

- **May claim:**
  1. For a log in which one or more lines are not valid UTF-8, `audit_show_lines` returns `Ok`. Each such line is one CORRUPT line with the ruling's item 4 words under its own line number. Every other line renders by today's rules (T1, T2, T5).
  2. Such a line is never rendered as a record. Its bytes are never replaced and then parsed, and its CORRUPT line prints none of them. Evidence: T1, T2 and T5's assertions, and M2's predicted failure.
  3. An intent or an outcome whose partner line is such a line shows what today's rule shows for a partner line that does not parse: an orphan outcome, or an orphan intent (T5).
  4. For a log that is valid UTF-8, the output equals the base's line for line and number for number. This is by reading (H1). It is sampled by T3, run at the base (P0) and at the head, and by T4 against `str::lines`.
  5. A missing file and an empty log behave as before (`a_missing_log_is_reported_not_errored`, `an_empty_log_says_so`, unchanged). A read that fails for another reason behaves as before by reading only: its arm's code is unchanged, and `std::fs::read` produces no `InvalidData` for UTF-8.
- **May not claim:**
  - any test of the other-reason arm;
  - the binary's stdout or exit code as observed (the tests go through `audit_show_lines`; `audit_show` is read, not run);
  - anything about the rotated generations of the log (the reader reads one file);
  - that the CORRUPT line says where or why the bytes are invalid;
  - that an orphan intent beside such a line was interrupted (today's wording stands, by the ruling's item 3);
  - that the equality in May 4 holds for every input by test rather than by reading;
  - any `docs/08` figure;
  - any platform beyond the three CI jobs' L1;
  - anything about a writer producing such a line (F8 is a reading).
- **Posture, listed so that the gates can read it** (the ruling's item 8). The piece reads the audit log and writes nothing to it. The three sentences are each gate's own, not this form's. Untouched:
  - **What is logged:** `kernel/src/permission/audit/record.rs` — `IntentRecord`, `OutcomeRecord`, `AUDIT_SCHEMA`, `no_control`.
  - **When:** `kernel/src/permission/boundary.rs` — the intent before authorization and the outcome at every terminal, as record.rs's module comment states.
  - **Where:** log.rs's `resolve_log_path` and `AuditLog::open_for` (the override, the default, the refusal of a log inside the destination), the rotation ceilings `MAX_AUDIT_LOG_BYTES` and `MAX_AUDIT_LOG_GENERATIONS`, and `audit_show_lines`' own path lines.
  - **The writer's scan:** log.rs's `AuditLog::classify` and `AuditLog::append`.
  - Also untouched: `normalize.rs`, `clock.rs` and `mod.rs`, and the publish gate.
  - The reader opens the file for reading only, by `std::fs::read`, as `read_to_string` did.
- **Seams:** one, the binary to the reader.
  - The reader's `pub fn render_audit_log` changes from `&str` to `&[u8]`. Its one product caller, `audit_show_lines` (F7), is changed in the same diff against the interface F1 and F7 record.
  - T1, T2 and T3 are the end-to-end tests from the real shape: real files on disk, through `audit_show_lines`.
  - `split_lines` is private, and its product caller is `render_audit_log`.
  - No new `pub` item, option, callback or hook.
- **Operator-visible text:** the new line states only the reader's own fact about a line it read.

## §2. The change

**In meaning** (the ruling's item 3):
- A line of the log that is not valid UTF-8 becomes one CORRUPT line under its line number, and every other line renders as today.
- Such a line is never rendered as a record, its bytes are never replaced and then parsed, and its CORRUPT line prints none of them.
- A log that is valid UTF-8 renders as today.
- A missing file, an empty log and a read that fails for another reason stay as they are.

**Where the split is: the reader.**
- Numbering and pairing already live in `render_audit_log`. A split in the binary would number lines in one place and parse them in another, and the pairing state (`pending`, `order`) spans lines, so the binary could not render line by line.
- With the split in the reader, one loop numbers every line, and the UTF-8 check is one more CORRUPT arm in that loop, ahead of the existing ones.

**The mechanism:**
- The binary reads bytes with `std::fs::read`.
- `render_audit_log` takes `&[u8]` and splits it with the new private `split_lines`, which does to bytes what `str::lines` does to a string (F3).
- Each line is checked with `std::str::from_utf8`.
  - On failure: the new CORRUPT line, then `continue`, before `trim`, before parsing, and before `pending` or `order` is touched. A partner therefore loses what F5 says a partner loses to a line that does not parse.
  - On success: the `&str` goes to today's code unchanged.
- For a valid log every line passes, and by H1 each `&str` is the one `str::lines` gave under the same number. So every later step (the blank skip, the parse, pairing, the orphan pass) sees today's input in today's order.
- The `NotFound` arm, the other-error arm and the empty-log line are not edited.

**The words**, verbatim, byte-copied from the fenced line of the ruling's item 4 (its three leading spaces of list indentation omitted). The diff holds them byte for byte, as the format string of the new arm:
```
line {line_no}: CORRUPT — not valid UTF-8; reported, not skipped
```

**Every new or changed line, whole.** In comment text the words are binding; wrapping at 100 columns is the worker's, and so is any layout rustfmt requires in code.

1. `kernel/src/bin/publish-bundle.rs`, `audit_show_lines`. The base lines (verbatim, byte-copied):
   ```
       match std::fs::read_to_string(&path) {
           Ok(text) => {
   ```
   and
   ```
               lines.extend(spatial_kernel::permission::audit::render_audit_log(&text));
   ```
   become:
   ```rust
       // Bytes, not a string: a line that is not valid UTF-8 is the reader's to report as one CORRUPT
       // line (`render_audit_log`), where a read into a string would refuse the whole log for it.
       match std::fs::read(&path) {
           Ok(bytes) => {
   ```
   and
   ```rust
               lines.extend(spatial_kernel::permission::audit::render_audit_log(&bytes));
   ```
   Nothing else in the binary's product code changes: not its module comment, `main`, `audit_show`, or `audit_show_lines`' doc, path lines, header, empty line or error arms.
2. `kernel/src/permission/audit/reader.rs`, the module comment.
   - (a) In the "Read-only" paragraph, "takes the file's own text and returns sentences" becomes "takes the file's own bytes and returns sentences". Nothing else in that paragraph changes.
   - (b) In "Corruption is visible, not silent", the text from "A line that does not parse as JSON" to the section's end is replaced by:
   ```rust
   //! A line that is not valid UTF-8, that does not
   //! parse as JSON, that does not carry the `spatial-audit/1` schema tag, or that is missing a field
   //! this reader needs to say anything about it, is reported as its own `CORRUPT` line in the output
   //! — **never dropped, never merged into a neighbour, never silently skipped.**
   //!
   //! A line that is not valid UTF-8 is never repaired and then read. Its bytes are not replaced, its
   //! `CORRUPT` line prints none of them, and it is never rendered as a record: a record that read
   //! well after a replacement would be shown as sound when it is not. The log is split into lines as
   //! bytes where `str::lines` splits a string (at each `\n`, with one `\r` before it removed), so a
   //! log that is valid UTF-8 gives the same lines, under the same numbers, as it did when it was read
   //! as a string.
   ```
     The section's first sentence (the paraphrase of `super::log`'s doctrine) is unchanged. The bold phrase keeps its base words.
3. reader.rs, `render_audit_log`'s doc and signature:
   ```rust
   /// Render one `spatial-audit/1` JSONL file's bytes as plain-language lines, one per intent/outcome
   /// pair (or per orphan, or per corrupt line) — [`publish-bundle --audit-show`'s][1] entire output.
   ///
   /// It takes bytes, not a string: a read into a string fails for the whole file over one byte that
   /// is not valid UTF-8, and here such a line is its own `CORRUPT` line.
   ///
   /// [1]: ../../../bin/publish-bundle.rs
   pub fn render_audit_log(log: &[u8]) -> Vec<String> {
   ```
4. reader.rs, the loop head and the new arm. The base's loop head `    for (i, raw) in text.lines().enumerate() {` (verbatim) becomes the following. The blank-line check and everything after it in the loop are unchanged.
   ```rust
       for (i, raw) in split_lines(log).enumerate() {
           let line_no = i + 1;
           // Checked before anything reads the line as text: its bytes are never replaced and parsed.
           let Ok(raw) = std::str::from_utf8(raw) else {
               out.push(format!(
                   "line {line_no}: CORRUPT — not valid UTF-8; reported, not skipped"
               ));
               continue;
           };
           if raw.trim().is_empty() {
   ```
5. reader.rs, a new private function, placed directly after `render_audit_log`:
   ```rust
   /// The log's bytes split into lines where `str::lines` splits a string: at each `\n`, with one
   /// `\r` directly before it removed. The last line needs no `\n` after it and keeps a `\r` it ends
   /// with, a `\n` at the very end starts no further line, and an empty log has no line. A `\n` or a
   /// `\r` byte never occurs inside a multi-byte UTF-8 character, so for a log that is valid UTF-8
   /// each line here is the same bytes as the matching line of `str::lines`, under the same number.
   fn split_lines(log: &[u8]) -> impl Iterator<Item = &[u8]> {
       log.split_inclusive(|&b| b == b'\n').map(|line| {
           let Some(line) = line.strip_suffix(b"\n") else {
               return line;
           };
           line.strip_suffix(b"\r").unwrap_or(line)
       })
   }
   ```
6. reader.rs, `mod tests`: each of the 11 existing calls of `render_audit_log` takes its argument's `.as_bytes()` and changes in nothing else:
   - `render_audit_log(&fixture())` becomes `render_audit_log(fixture().as_bytes())`;
   - `render_audit_log(&text)` and `render_audit_log(text)` become `render_audit_log(text.as_bytes())`.
7. Tests: T1, T2 and T3 in the binary's `audit_show_tests`; T4 and T5 in reader.rs's `mod tests` (§4).
8. **Scope** (the ruling's item 5):
   - Changed: `kernel/src/bin/publish-bundle.rs` (items 1 and 7) and `kernel/src/permission/audit/reader.rs` (items 2 to 7).
   - Untouched, by name: `kernel/src/permission/audit/log.rs`, `record.rs`, `normalize.rs`, `clock.rs` and `mod.rs`; `kernel/src/permission/boundary.rs`; every file under `frontends/`, `engine/`, `protocol/` and `docs/`; `KNOWN-LIMITATIONS.md` (F10); `frontends/shell/MANUAL-WALKTHROUGH.md`.
9. **Portability:** no `cfg`; no platform ignore; the only OS input is `std::env::temp_dir()` through the existing `workspace` helper; no destination in a new fixture carries a drive letter.

## §3. Fixtures and predicted outcomes

All fixtures are written by the tests themselves (§4): files under `workspace`, each with its own name, or bytes in memory. Nothing is hash-verified (disclosed). The predictions are labelled as predictions.

| # | Fixture | Base (prediction) | Head (prediction) |
|---|---|---|---|
| S1 | T1: five lines; line 3 an intent with byte `FF` inside its destination | `Err`, the refusal | `Ok`: header, pair `out/x`, `line 3:` the new CORRUPT line, pair `out/y` |
| S2 | T2: a pair, then line 3 cut after byte `C3`, with no `\n` | `Err`, the refusal | `Ok`: header, pair `out/x`, `line 3:` the new CORRUPT line |
| S3 | T3: valid UTF-8: `\r\n` endings, a blank `\r\n` line, an é, a line that does not parse, a last line ending `\r` | `Ok`, 5 lines as T3 asserts | the same 5 lines |
| S4 | T4: 13 strings | (does not compile at the base) | `split_lines` equals `str::lines` on each |
| S5 | T5: outcome line 2 and intent line 3 each with byte `FF` | (does not compile at the base) | 2 CORRUPT lines, an orphan outcome for `b2`, an orphan intent for `a1`; no `SUCCEEDED` |
| S6 | a missing file, an empty file (the existing tests) | as today | as today |

## §4. Tests and their mutations, declared before code

- No sleep, timeout, spawned thread, timing assertion or test-only hook. Workspace names are new and unique. The `fixture()` helper is not edited.
- The worker may change only what the compiler or rustfmt requires of the text below, listing each change in the PR body. A change to an asserted value or a fixture byte stops the work (I2).
- **P0**, before any product change: a test-only commit adds T1, T2 and T3, with no mutation comments yet.
  - Predicted: T1 and T2 fail at their `expect` with the refusal ("could not read the audit log at …"), the finding's first reproduction.
  - Predicted: T3 passes, which shows its literals are the base's output.
  - T4 and T5 come with the code; they cannot compile at the base.
- **Mutations.** A mutation is observed by applying it, running the named test, recording its failure by name in the test's doc comment with the commit it was observed at, and reverting it. A `verify-mutation` run is not an observation. Each comment below is written with `<commit>` filled, and only if the observed failure is the predicted one; otherwise the work stops (I3).
  - **M1:** in `audit_show_lines`, `std::fs::read(&path)` becomes `std::fs::read_to_string(&path)`, and `render_audit_log(&bytes)` becomes `render_audit_log(bytes.as_bytes())`. Applies to T1 and T2.
  - **M2:** in `render_audit_log`, the `let Ok(raw) = std::str::from_utf8(raw) else { … };` statement is replaced by `let raw = String::from_utf8_lossy(raw);` and `let raw: &str = &raw;`. Applies to T5.
  - **M3:** in `split_lines`, `line.strip_suffix(b"\r").unwrap_or(line)` becomes `line`. Applies to T4.
  - **M4:** in `split_lines`, the predicate `|&b| b == b'\n'` becomes `|&b| b == b'\n' || b == b'\r'`. Applies to T3.

**T1**, in `audit_show_tests` (`kernel/src/bin/publish-bundle.rs`):
```rust
    /// One byte that is not valid UTF-8, in the middle line of five, costs that line alone: the
    /// sound pairs on either side read as they do today, and the middle line is one CORRUPT line
    /// under its own number that prints none of its bytes.
    ///
    /// Mutation M1 observed at <commit>: with the read restored to `std::fs::read_to_string` (the
    /// argument `bytes.as_bytes()`), this test panics at its `expect` with the refusal ("could not
    /// read the audit log at …"); the change was reverted.
    #[test]
    fn an_invalid_utf8_byte_in_a_middle_line_is_one_corrupt_line_among_the_sound_records() {
        let d = workspace("audit-show-invalid-utf8-middle-line");
        let log = d.join("publish.jsonl");
        let parts: &[&[u8]] = &[
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"intent","at":"2026-08-17T08:44:08Z","destination":"out/x"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","approval_route":"shell-dialog","rows":10,"partitions":1}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"intent","at":"2026-08-17T09:00:00Z","destination":"out/hidden-"#,
            b"\xff",
            br#"-name"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"c3","phase":"intent","at":"2026-08-17T09:15:00Z","destination":"out/y"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"c3","phase":"outcome","at":"2026-08-17T09:15:01Z","outcome":"success","approval_route":"flag","rows":5,"partitions":2}"#,
            b"\n",
        ];
        std::fs::write(&log, parts.concat()).unwrap();

        let lines = audit_show_lines(Some(log.clone()))
            .expect("one line that is not valid UTF-8 is not a refusal of the log");
        assert_eq!(lines[0], format!("[audit log: {}]", log.display()));
        assert_eq!(
            lines[1..],
            [
                "2026-08-17 08:44 — publish to out/x — APPROVED via shell dialog and SUCCEEDED (10 rows, 1 partition)",
                "line 3: CORRUPT — not valid UTF-8; reported, not skipped",
                "2026-08-17 09:15 — publish to out/y — APPROVED via the --approve flag and SUCCEEDED (5 rows, 2 partitions)",
            ]
        );
        assert!(!lines.iter().any(|l| l.contains("out/hidden")), "{lines:?}");
    }
```

**T2**, in `audit_show_tests`:
```rust
    /// The last line of a log, cut inside a two-byte character with no line feed after it (the
    /// shape a write cut short inside a character would leave), is one CORRUPT line under its own
    /// number; the pair above it reads as it does today.
    ///
    /// Mutation M1 observed at <commit>: with the read restored to `std::fs::read_to_string` (the
    /// argument `bytes.as_bytes()`), this test panics at its `expect` with the refusal ("could not
    /// read the audit log at …"); the change was reverted.
    #[test]
    fn an_invalid_utf8_last_line_with_no_line_feed_is_one_corrupt_line() {
        let d = workspace("audit-show-invalid-utf8-last-line");
        let log = d.join("publish.jsonl");
        let parts: &[&[u8]] = &[
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"intent","at":"2026-08-17T08:44:08Z","destination":"out/x"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","approval_route":"shell-dialog","rows":10,"partitions":1}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"intent","at":"2026-08-17T09:00:00Z","destination":"out/caf"#,
            b"\xc3",
        ];
        std::fs::write(&log, parts.concat()).unwrap();

        let lines = audit_show_lines(Some(log.clone()))
            .expect("a last line that is not valid UTF-8 is not a refusal of the log");
        assert_eq!(lines[0], format!("[audit log: {}]", log.display()));
        assert_eq!(
            lines[1..],
            [
                "2026-08-17 08:44 — publish to out/x — APPROVED via shell dialog and SUCCEEDED (10 rows, 1 partition)",
                "line 3: CORRUPT — not valid UTF-8; reported, not skipped",
            ]
        );
        assert!(!lines.iter().any(|l| l.contains("out/caf")), "{lines:?}");
    }
```

**T3**, in `audit_show_tests`:
```rust
    /// A log that is valid UTF-8 reads as it did when the log was read into a string, line for line
    /// and number for number: lines ended by `\r\n`, a blank line, a non-ASCII character, a line
    /// that does not parse, and a last line ending in `\r` with no line feed after it. The expected
    /// lines are the base's output for these bytes, run at the base before the change.
    ///
    /// Mutation M4 observed at <commit>: with `split_lines` also ending a line at a `\r`, this test
    /// fails at its `line 5` assertion (the line that does not parse is numbered 8); the change was
    /// reverted.
    #[test]
    fn a_valid_log_reads_line_for_line_and_number_for_number_as_it_did_read_as_a_string() {
        let d = workspace("audit-show-valid-log-crlf");
        let log = d.join("publish.jsonl");
        let parts: &[&[u8]] = &[
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"intent","at":"2026-08-17T08:44:08Z","destination":"out/x"}"#,
            b"\r\n",
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","approval_route":"shell-dialog","rows":10,"partitions":1}"#,
            b"\r\n",
            b"\r\n",
            "{\"schema\":\"spatial-audit/1\",\"attempt\":\"b2\",\"phase\":\"intent\",\"at\":\"2026-08-17T09:00:00Z\",\"destination\":\"out/caf\u{e9}\"}".as_bytes(),
            b"\n",
            b"not json",
            b"\r\n",
            br#"{"schema":"spatial-audit/1","attempt":"c3","phase":"intent","at":"2026-08-17T09:15:00Z","destination":"out/last"}"#,
            b"\r",
        ];
        std::fs::write(&log, parts.concat()).unwrap();

        let lines = audit_show_lines(Some(log.clone())).expect("reads");
        assert_eq!(lines.len(), 5, "{lines:?}");
        assert_eq!(lines[0], format!("[audit log: {}]", log.display()));
        assert_eq!(
            lines[1],
            "2026-08-17 08:44 — publish to out/x — APPROVED via shell dialog and SUCCEEDED (10 rows, 1 partition)"
        );
        assert!(
            lines[2].starts_with("line 5: CORRUPT — does not parse as JSON ("),
            "{lines:?}"
        );
        assert!(lines[2].ends_with("); reported, not skipped"), "{lines:?}");
        assert_eq!(
            lines[3],
            "2026-08-17 09:00 — publish to out/caf\u{e9} — intent recorded, no outcome (interrupted?)"
        );
        assert_eq!(
            lines[4],
            "2026-08-17 09:15 — publish to out/last — intent recorded, no outcome (interrupted?)"
        );
    }
```

**T4**, in reader.rs's `mod tests`:
```rust
    /// The byte split gives the lines, and the numbers, that `str::lines` gives the same text:
    /// `\r\n` and `\n` endings, a bare `\r` inside a line and at the end, blank lines, a final `\n`,
    /// an empty log and non-ASCII characters.
    ///
    /// Mutation M3 observed at <commit>: with the `\r` strip in `split_lines` removed, this test fails
    /// at its `"a\r\nb"` sample (`[97, 13]` against `[97]`); the change was reverted.
    #[test]
    fn the_byte_split_gives_the_lines_and_numbers_str_lines_gives() {
        for text in [
            "",
            "a",
            "a\n",
            "a\n\n",
            "\n",
            "a\r\nb",
            "a\r\nb\r\n",
            "a\r\n\r\nb",
            "a\rb\n",
            "a\r",
            "a\n\r",
            "a\r\r\n",
            "caf\u{e9}\r\n\u{1f600}",
        ] {
            let split: Vec<(usize, &[u8])> = split_lines(text.as_bytes()).enumerate().collect();
            let lines: Vec<(usize, &[u8])> =
                text.lines().map(str::as_bytes).enumerate().collect();
            assert_eq!(split, lines, "{text:?}");
        }
    }
```

**T5**, in reader.rs's `mod tests` (the ruling's item 3 case):
```rust
    /// An intent or an outcome whose partner line is not valid UTF-8 is read by the rule a line that
    /// does not parse has today: the outcome left without its intent is an orphan outcome, the
    /// intent left without its outcome is an orphan intent, and neither is ever shown as a sound
    /// pair.
    ///
    /// Mutation M2 observed at <commit>: with the line's bytes replaced (`String::from_utf8_lossy`)
    /// and then parsed in place of the CORRUPT line, this test fails at its first assertion (both
    /// attempts render as SUCCEEDED); the change was reverted.
    #[test]
    fn a_record_whose_partner_line_is_not_valid_utf8_is_an_orphan_never_a_sound_pair() {
        let parts: &[&[u8]] = &[
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"intent","at":"2026-08-17T08:44:08Z","destination":"out/kept"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","grantor_name":"some"#,
            b"\xff",
            br#"one","approval_route":"flag","rows":1,"partitions":1}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"intent","at":"2026-08-17T09:00:00Z","destination":"out/lost-"#,
            b"\xff",
            br#""}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"outcome","at":"2026-08-17T09:00:01Z","outcome":"success","approval_route":"flag","rows":1,"partitions":1}"#,
        ];
        let lines = render_audit_log(&parts.concat());
        assert!(
            !lines.iter().any(|l| l.contains("SUCCEEDED")),
            "a record line that is not valid UTF-8 must never complete a pair: {lines:#?}"
        );
        assert_eq!(
            lines,
            [
                "line 2: CORRUPT — not valid UTF-8; reported, not skipped",
                "line 3: CORRUPT — not valid UTF-8; reported, not skipped",
                "2026-08-17 09:00 — attempt b2 — outcome recorded with no matching intent (destination unknown) — outcome: success",
                "2026-08-17 08:44 — publish to out/kept — intent recorded, no outcome (interrupted?)",
            ]
        );
    }
```

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions** (each a prediction; a wrong one is a result):
  - P0 as §4 gives it.
  - At the head, T1 to T5 pass, and every declared-unchanged test passes.
  - M1 fails T1 and T2 at their `expect` with the refusal. M2 fails T5 at its first assertion. M3 fails T4 at `"a\r\nb"`. M4 fails T3 at its `line 5` assertion.
  - On GitHub, all three jobs pass at the head.
- **Declared unchanged:**
  - reader.rs's ten existing tests, `a_success_pair_reads_as_one_plain_sentence` through `each_sentence_whose_at_cuts_a_character_at_byte_16_starts_with_the_stored_value`: their assertions and fixtures byte for byte, each call of `render_audit_log` changed only as §2 item 6 gives;
  - the binary's five tests in F6, byte for byte;
  - every product line of both files outside §2 items 1 to 5;
  - the six CORRUPT lines of F4, the orphan lines of F5, `render_pair`, `plain_date`, `plain_route`, `plain_reason`, `Intent` and `Outcome`;
  - the rest of the kernel's suite.
- **Invalidators** (each one stops the work; the stop goes to the advisor):
  - **I1:** P0 goes otherwise than §4 predicts (T1 or T2 passes, or fails other than with the refusal; T3 fails). Recorded as class 2.
  - **I2:** a run fails for any reason other than the one predicted, a declared-unchanged test fails, or a declared test needs a change beyond what §4 allows.
  - **I3:** a mutation's test passes, or fails other than as predicted.
  - **I4:** the change needs a file other than the two, or any line in a file §2 item 8 names untouched.
  - **I5:** the CORRUPT line needs words other than the ruling's item 4. It goes to the advisor before code.
  - **I6:** T4 fails at the head on any sample, so H1 is false on that toolchain. `split_lines` is not edited without an amendment.
  - **I7:** a second product caller of `render_audit_log` is found (§6 item 2).
  - **I8:** a build or a test run reaches its bound. The run is stopped and void.
- **Falsification:** any of the following.
  - A log that is valid UTF-8 renders differently from the base.
  - A line that is not valid UTF-8 renders as a record, or its CORRUPT line holds any of its bytes, or it costs another line more than F5's partner rule.
  - A missing file, an empty log or another read failure behaves differently from the base.

## §6. Instruments and runs

Assertions only; nothing is measured.
1. String equality, prefixes, suffixes, line counts and `Ok` (T1 to T5).
2. The caller search: `git grep -n "render_audit_log" -- "*.rs"`, read for product callers (I7).
3. The repair search: `git grep -nE "from_utf8_lossy|from_utf8_unchecked|REPLACEMENT_CHARACTER|unsafe" -- kernel/src/permission/audit/reader.rs kernel/src/bin/publish-bundle.rs`, with no hit at the head (§8 item 2).
4. The words check: a script compares the bytes of the new arm's format-string literal with the ruling's item 4 fenced line, trimmed of its indentation. Both must hold the dash U+2014 (bytes E2 80 94).
5. `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation` and `verify:plan`, each named with the tool's commit (round 15 (c)).

**The runs on this machine** (the ruling's item 7):
- All runs are from the worktree's root, with `CARGO_TARGET_DIR` on D:, each run inside a shared hold.
  - **Build:** `cargo test -p spatial-kernel --locked --lib --bin publish-bundle --no-run`, under 45 minutes.
  - **Test run:** `cargo test -p spatial-kernel --locked --lib --bin publish-bundle -- permission::audit::reader:: audit_show_tests::`, under 10 minutes.
  - At a bound the run is stopped, void, and goes to the advisor.
- **The worker runs:**
  - P0 at the test-only commit (build, then test run);
  - the head run;
  - each mutation as a build, then the named test with `--exact`, each under the same bounds;
  - `cargo fmt --check -p spatial-kernel`, read as no hunk in the two files.
  - The worker records `rustc --version` beside the head run.
- **The reviewer repeats** the head run and M1 on T1 and T2.
- **On GitHub:**
  - the Rust workspace's three jobs at the head (F11), each log read for `ok` beside T1 to T5's names;
  - CI's `node --test` scripts suite and the governance checks, read before either gate.
- **Not run:** clippy. Neither the ruling's item 7 nor the workflow runs it, and nothing is claimed for it.

## §7. Declared values and ceilings

- No new constant.
- **Size budget:** at most 330 changed lines, insertions plus deletions, over at most 2 files (`kernel/src/bin/publish-bundle.rs`, `kernel/src/permission/audit/reader.rs`).
  - Counting command: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/kernel/AUDIT-SHOW-INVALID-UTF8-WHOLE-REFUSAL-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:**
  - publish-bundle.rs: about 8 lines of product and comment, and about 125 of tests;
  - reader.rs: about 47 of product and doc, 22 for the 11 call sites, and about 67 for T4 and T5;
  - about 270 in all.
  - This form: about 390 lines.

## §8. Block-on-sight

1. The new CORRUPT line differs from the ruling's item 4 by a byte. Any of the line's bytes is printed, raw, escaped or replaced.
2. A line's bytes replaced and then parsed: `from_utf8_lossy`, `from_utf8_unchecked`, a replacement character, `unsafe`, or any path that renders such a line as a record.
3. Any edit to F4's six CORRUPT lines, F5's orphan lines, `render_pair`, the `plain_*` functions, `Intent` or `Outcome`.
4. A split or numbering other than §2 item 5, or a line skipped before it is numbered.
5. Any file other than the two. Any line in a file §2 item 8 names untouched. `main`, `audit_show`, the path lines, the `NotFound` arm, the other-error arm or the empty-log line edited.
6. A new `pub` item, option, callback or test-only hook; a `cfg(test)` branch in product code; a second product caller.
7. A declared-unchanged test's assertions or fixtures edited; a call site changed beyond `.as_bytes()`; `fixture()` edited.
8. A sleep, timeout, spawned thread or timing assertion; a shared workspace name; a drive letter in a new destination; any `cfg(windows|unix|target_os)`; a platform ignore.
9. A record that calls a `verify-mutation` run an observation; a mutation comment without its commit, or stating a failure that was not observed.
10. A §7 overrun not recorded as class 8, or §7 edited; any code of a scope addition before its class-9 amendment.
11. A run past its bound reported as valid; a run outside a shared hold; a target on C:.
12. Record form:
    - a line cite into `governance/DECISIONS-PENDING.md`;
    - a hash reference at a branch commit;
    - a test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id;
    - a bare self-line;
    - reproduced text without its reference and hash;
    - a correction round without its superseded index;
    - a post-result amendment whose first line does not say so.
13. A squash or rebase merge.

## §9. Gates

- **Architect:**
  - the Header's class reading;
  - §0's facts against the code at the head's merge base;
  - the ruling's items 2 to 8, each against the diff, item 4's words byte for byte (§6 item 4);
  - §1's claims and the seam (the caller rule; T1 to T3 from the real shape);
  - ADR-017's Exposure review, condition 2 (a valid log's legibility unchanged);
  - ADR-006 (the reader stays read-only);
  - the operator-visible text ruling;
  - the posture, with the three sentences of the ruling's item 8;
  - §8, item by item.
- **Reviewer:**
  - the full diff;
  - P0 at the test-only commit;
  - the head run and M1 on T1 and T2, repeated;
  - M2 to M4 as recorded;
  - §7 recounted;
  - §6 items 2 to 4 re-run;
  - the three CI jobs' logs at the head.
- **Suites, green before either gate:** §6's runs, §6 item 5, CI's `node --test` scripts suite, and branch CI read before gating.
- **Operator:** none. A valid log's output is unchanged, and the ruling names no operator run.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)
````

## Files read (all in D:/wt/read-1204r at 157da1c2)

- `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-…-the-log-framing-node-closes.md`, whole
- `governance/PLAN.yaml`: the nodes `audit-show-invalid-utf8-whole-refusal` and `tile-issue-epoch-growth` (summary), and the head of `audit-reader-char-boundary`
- `state/consults/2026-10-01-audit-reader-char-boundary-architect-draft.md`, whole
- `kernel/src/bin/publish-bundle.rs`: from the start through `audit_show` and the start of `run`, and from `ctrlc_handler` to the end (the `audit_show_tests` module whole)
- `kernel/src/permission/audit/reader.rs`, whole
- `kernel/src/permission/audit/mod.rs`, whole
- `kernel/src/permission/audit/log.rs`: the module comment, and from `append` through `resolve_log_path`
- `record.rs`, `normalize.rs`, `clock.rs`: module comments; `pub fn` names by search
- `governance/forms/kernel/AUDIT-READER-CHAR-BOUNDARY-PREREGISTRATION.md`, whole
- `governance/AUTONOMY.md`: §21 to §21d, and §25
- `state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-…-the-held-dispatches-go.md`, whole
- `docs/PREREGISTRATION-TEMPLATE.md`: from "The full form" to the end
- `scripts/plan/forms-layout.mjs`, whole
- `scripts/plan/verify-mutation.mjs`: the header and the first helpers
- `.github/workflows/product-ci-rust.yml`, whole
- `kernel/Cargo.toml`: the package and targets; `kernel/src/lib.rs`, by search
- `KNOWN-LIMITATIONS.md`: searched; items 12, 30, 69 and 85 read in part, and the item headings
- `QUICKSTART.md` (the audit log paragraph), `frontends/shell/MANUAL-WALKTHROUGH.md` and `docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md`: by search only
- a search of every `*.rs` file for `render_audit_log` and `audit_show_lines`

REPORT PATH: state/drafts/2026-12-04-audit-show-invalid-utf8-whole-refusal-form-architect-draft.md

No call was refused.
