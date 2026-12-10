*The build worker's final message for the PLAN node `audit-show-invalid-utf8-whole-refusal`, at its branch head `9c89ae51950f13277a2422e4d1b96cd06ec3bdbc`. Filed by the custodian from the agent's final message, received before 2026-12-04T23:28:58Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. A worker's report, not a gate: its claims are the gates' to check.*

---

PUSHED: 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc

**Commits** (branch cut/audit-show-invalid-utf8-whole-refusal, from main 11e48d9f)
- C1 c39f6c1512f191cfbb36a689cc241a11f0b77ad4: test: audit show: T1 to T3 before the change (P0 of audit-show-invalid-utf8-whole-refusal)
- C2 1e68d3426c38e970129cdcf8397e80bd0a9d4f71: fix: audit show reports a line that is not valid UTF-8 as one CORRUPT line instead of refusing the whole log (audit-show-invalid-utf8-whole-refusal)
- C3 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc: test: audit show: the observed mutations M1 to M4 recorded at 1e68d342

**Start checks:** HEAD was 11e48d9f and the porcelain was empty. Both files matched the stated sizes and sha256 (42288 and 26996 bytes). df was C: 49848 MB and D: 61293 MB.

**The diff** (11e48d9f..HEAD). I print the product hunks whole. The test blocks are byte for byte §4 apart from the departures listed below, so the full test text is in `git diff 11e48d9faf789d1e5d481968065d4fb58d73b555 HEAD`.

kernel/src/bin/publish-bundle.rs, product hunk:
```
-    match std::fs::read_to_string(&path) {
-        Ok(text) => {
+    // Bytes, not a string: a line that is not valid UTF-8 is the reader's to report as one CORRUPT
+    // line (`render_audit_log`), where a read into a string would refuse the whole log for it.
+    match std::fs::read(&path) {
+        Ok(bytes) => {
...
-            lines.extend(spatial_kernel::permission::audit::render_audit_log(&text));
+            lines.extend(spatial_kernel::permission::audit::render_audit_log(&bytes));
```
It also adds T1, T2 and T3 at the end of `audit_show_tests` (+112 lines at C1, +14 mutation-comment lines at C3).

kernel/src/permission/audit/reader.rs:
- Module comment, "Read-only" paragraph: "takes the file's own text" became "takes the file's own bytes".
- Module comment, corruption section:
```
//! record's meaning) governs the read side too.
//! A line that is not valid UTF-8, that does not
//! parse as JSON, that does not carry the `spatial-audit/1` schema tag, or that is missing a field
//! this reader needs to say anything about it, is reported as its own `CORRUPT` line in the output
//! — **never dropped, never merged into a neighbour, never silently skipped.**
//!
//! A line that is not valid UTF-8 is never repaired and then read. [… §2 item 2(b) words, 6 lines …]
```
- `render_audit_log` doc gained the "It takes bytes, not a string…" paragraph, and its signature is now `pub fn render_audit_log(log: &[u8]) -> Vec<String>`.
- Loop head and new arm:
```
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
  Hex of the line shows `20 43 4f 52 52 55 50 54 20 e2 80 94 20 6e 6f 74 20 76 61 6c 69 64 ...`, so the dash is E2 80 94.
- New private `split_lines` (doc plus body), placed directly after `render_audit_log`, as §2 item 5 gives it.
- The 11 existing call sites changed only by `.as_bytes()`:
  - `render_audit_log(&fixture())` became `render_audit_log(fixture().as_bytes())` (6 sites).
  - `render_audit_log(&text)` became `render_audit_log(text.as_bytes())` (4 sites).
  - `render_audit_log(text)` became `render_audit_log(text.as_bytes())` (1 site).
- T4 and T5 at the end of `mod tests`, with their mutation paragraphs.

**Runs** (all in a shared hold, from D:/wt/ash, `CARGO_TARGET_DIR=D:/wt-targets/ash-target`). `rustc --version`, taken beside the last run: rustc 1.97.1 (8bab26f4f 2026-07-14).

| Run | Filter | Start to end (UTC 2026-12-04) | Exit codes |
|---|---|---|---|
| a-01 (P0, at C1's tree) | `permission::audit::reader:: audit_show_tests::` | 23:13:47 to 23:22:29 | build rc=0 (8m41s, fresh DuckDB build); test rc=101 |
| a-02 (head, at C2's tree) | same | 23:23:31 to 23:23:45 | build 0; test 0 |
| a-03 (M1) | `--exact` T1 and T2 | 23:24:09 to 23:24:14 | build 0; test 101 |
| a-04 (M2) | `--exact` T5 | 23:24:27 to 23:24:40 | build 0; test 101 |
| a-05 (M3) | `--exact` T4 | 23:24:53 to 23:25:07 | build 0; test 101 |
| a-06 (M4) | `--exact` T3 | 23:25:19 to 23:25:32 | build 0; test 101 |
| a-07 (final, at C3's tree) | full filter | 23:26:08 to 23:26:21 | build 0; test 0 |

- **P0 (a-01).** The library ran 11 tests, all ok. The binary ran 8 tests: 6 passed and 2 failed, as predicted. `a_valid_log_reads_line_for_line_and_number_for_number_as_it_did_read_as_a_string` (T3) was ok, and so were the five existing tests. The two failures were at their `expect`, with the refusal:
  - `audit_show_tests::an_invalid_utf8_last_line_with_no_line_feed_is_one_corrupt_line` (T2), panicked at kernel\src\bin\publish-bundle.rs:881:14: `a last line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-last-line\\publish.jsonl (stream did not contain valid UTF-8)"`
  - `audit_show_tests::an_invalid_utf8_byte_in_a_middle_line_is_one_corrupt_line_among_the_sound_records` (T1), panicked at kernel\src\bin\publish-bundle.rs:850:14: `one line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-middle-line\\publish.jsonl (stream did not contain valid UTF-8)"`
  - Summary: `test result: FAILED. 6 passed; 2 failed`.
- **Head (a-02).** Library: `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 185 filtered out`. Binary: `test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`.
  - T4 is `the_byte_split_gives_the_lines_and_numbers_str_lines_gives`, ok. T5 is `a_record_whose_partner_line_is_not_valid_utf8_is_an_orphan_never_a_sound_pair`, ok.
  - T1, T2 and T3 are ok, and so are the ten old reader tests and the five old binary tests.
- **Final (a-07) at C3's tree.** Library 13 passed, binary 8 passed, both ok. `cargo fmt --check -p spatial-kernel` exit 0 beforehand.

**Mutations**, each applied at C2, one at a time. Each file was copied to D:/wt-data/ash first, and the copy was put back with cp afterwards. Each script exited 0 with every anchor counted exactly once.

- **M1** (a-03-m1.mjs, 585 bytes, sha256 3ffb1006af8e168b010f109011ca0aba07b342e0cd6454177a03e0e6e1bcbecc):
  - Change: `std::fs::read(&path)` became `std::fs::read_to_string(&path)`, and `render_audit_log(&bytes)` became `render_audit_log(bytes.as_bytes())`.
  - The copy of publish-bundle.rs had sha256 cb1ad868a4b3f3f70a60140c3e417f952f5a49ef29e87d822323a2b13e0ac381.
  - Failed, as predicted: T1 and T2, both at their `expect`.
    - T2, panicked at publish-bundle.rs:883:14: `a last line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-last-line\\publish.jsonl (stream did not contain valid UTF-8)"`
    - T1, panicked at publish-bundle.rs:852:14: `one line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-middle-line\\publish.jsonl (stream did not contain valid UTF-8)"`
  - Restore: `git diff --exit-code HEAD` on the file returned 0, and the sha256 matched the copy.
- **M2** (a-04-m2.mjs, 691 bytes, sha256 216b3d8c8def2c77b4ce73aa30f4fad2b3f4d3ec7c8544569ff0ed5acf4266a0):
  - Change: the `let Ok(raw) = std::str::from_utf8(raw) else {…};` statement became `let raw = String::from_utf8_lossy(raw);` and `let raw: &str = &raw;`.
  - The copy of reader.rs had sha256 d5d81a2ed2da0fd45cd2e5ddc8e46a286691f10193c5c91ea5f11d84ba4d2e10.
  - Failed, as predicted: T5 only, at reader.rs:633:9, its first assertion. Message: `a record line that is not valid UTF-8 must never complete a pair: [ "2026-08-17 08:44 — publish to out/kept — APPROVED via the --approve flag and SUCCEEDED (1 rows, 1 partition)", "2026-08-17 09:00 — publish to out/lost-� — APPROVED via the --approve flag and SUCCEEDED (1 rows, 1 partition)", ]`.
  - Restore: exit 0, and the sha256 matched the copy.
- **M3** (a-05-m3.mjs, 449 bytes, sha256 eda513e9ea277e92eb74152d1a1ddb96f46a6e5f45894268069fcfad648f29fc):
  - Change: `line.strip_suffix(b"\r").unwrap_or(line)` became `line`.
  - Failed, as predicted: T4 only, at reader.rs:613:13. Message: `assertion `left == right` failed: "a\r\nb"  left: [(0, [97, 13]), (1, [98])] right: [(0, [97]), (1, [98])]`.
  - Restore: exit 0, and the sha256 matched the copy.
- **M4** (a-06-m4.mjs, 451 bytes, sha256 4eb02631026bb5f51b1582dbf0d4efd8e71af5f98815c7f5faa09b5d1a7744e2):
  - Change: `|&b| b == b'\n'` became `|&b| b == b'\n' || b == b'\r'`.
  - Failed, as predicted: T3 only, at publish-bundle.rs:925:9, the `line 5` assertion. Message: `["[audit log: D:\\wt-data\\ash\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-valid-log-crlf\\publish.jsonl]", "2026-08-17 08:44 — publish to out/x — APPROVED via shell dialog and SUCCEEDED (10 rows, 1 partition)", "line 8: CORRUPT — does not parse as JSON (expected ident at line 1 column 2); reported, not skipped", "2026-08-17 09:00 — publish to out/café — intent recorded, no outcome (interrupted?)", "2026-08-17 09:15 — publish to out/last — intent recorded, no outcome (interrupted?)"]`.
  - Restore: exit 0, and the sha256 matched the copy.
- I applied each mutation by its script before taking the hold, then built and ran inside the hold. No mutation touched the Edit tool.
- Two mutated-file copies are named a-04-m2-copy-reader.rs, a-05-m3-copy-reader.rs and so on. They hold the C2 content, not the mutant.

**Checks**
- `git status --porcelain` after C3 printed nothing. `git diff --exit-code` of Cargo.lock against 11e48d9f returned 0. Only the two files changed since 11e48d9f.
- Numstat at C3 (§7 ceiling 330):
  - `131	3	kernel/src/bin/publish-bundle.rs`
  - `121	19	kernel/src/permission/audit/reader.rs`
  - Total 274, so the ceiling is not exceeded.
- Repair grep (§6 item 3): one hit, and it is a comment. It is reader.rs:627, `/// with the line's bytes replaced (`String::from_utf8_lossy`) and then parsed in place of the`, inside T5's mutation paragraph. No code hit.
- `render_audit_log` grep (§6 item 2):
  - publish-bundle.rs:26 is a module comment.
  - publish-bundle.rs:197 is a code comment.
  - publish-bundle.rs:201 is the one product caller, `render_audit_log(&bytes)`.
  - audit/mod.rs:38 is `pub use reader::render_audit_log;`.
  - reader.rs:12 is a module comment.
  - reader.rs:69 is the definition.
  - reader.rs lines 417, 434, 454, 470, 483, 494, 501, 522, 536, 537 and 577 are the 11 old call sites in `mod tests`.
  - reader.rs:645 is the one new call, in T5.
  - No second product caller, so I7 does not apply.
- `node scripts/plan/verify-cites.mjs` ended `verify:cites PASS — every rooted (in-tree) path:line reference across 4531 file(s) resolves. (411 loose reference(s) advised above.)` with exit 0.
- Push, run alone:
```
remote: Create a pull request for 'cut/audit-show-invalid-utf8-whole-refusal' on GitHub by visiting:
remote:      https://github.com/<owner>/spatial-ide/pull/new/cut/audit-show-invalid-utf8-whole-refusal
branch 'cut/audit-show-invalid-utf8-whole-refusal' set up to track 'origin/cut/audit-show-invalid-utf8-whole-refusal'.
 * [new branch]        cut/audit-show-invalid-utf8-whole-refusal -> cut/audit-show-invalid-utf8-whole-refusal
```
  No pull request opened.

**Hold lines** (masked; the same two lines every time apart from process ids). Each hold ended with `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`.
- a-01 to a-07 each began `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`.
- No wait was reported, and there were no exit codes 96 to 99.

**df before each hold** (MB available, C: / D:):
- a-01: 49848 / 61387
- a-02: 49849 / 59064
- a-03: 49849 / 58946
- a-04: 49849 / 58946
- a-05: 49848 / 58968
- a-06: 49848 / 58968
- a-07: 49848 / 58969

After the last run it was 49848 / 58968. Both floors were met every time.

**Departures and notes**
1. **Module comment layout.**
   - The form's §2 item 2(b) block begins with "A line that is not valid UTF-8, that does not". The base line already holds "governs the read side too. A line that does not parse as JSON, …" on one line, so I could not splice mid-line without a 100-column overflow.
   - I kept "record's meaning) governs the read side too." on its own line. The new block's own lines follow it unchanged, starting "A line that is not valid UTF-8, that does not".
   - The words are the form's. Only the line break before the block is mine. The gates should read that wrap.
2. **rustfmt.** The first `cargo fmt --check` showed one hunk, in a line I added (T4). `let lines: Vec<(usize, &[u8])> =\n text.lines()…` was joined onto one line. I applied that by Edit before C2 and the check then passed. No other layout change.
3. **Mutation paragraphs.** I wrapped them differently from the form's lines. With the full 40-character hash the form's wrapping overflows 100 columns, so the hash ends the first line after its colon. The words are the form's, with `<commit>` replaced by C2's full hash. T3's paragraph, for example, reads "...observed at 1e68d342…:\n with `split_lines` also ending a line at a `\r`, …".
4. **Tool errors.**
   - First, an Edit of publish-bundle.rs after C1 failed with "File has not been read yet. Read it first before writing to it." I read the file and repeated the edit.
   - Second, my first reader.rs module-comment Edit used an old_string that did not match the file. Nothing was written, and I redid it from the correct text. A stray `PLACEHOLDER` text I had put in that failed call never reached the file.
   - Third, I first wrote a-03 to a-06 with bash heredocs, which collapsed the `\` escapes. I deleted those four scripts before any use and re-created them with the Write tool. Their hashes are above.
5. The commit message files are a-11-msg.txt, a-12-msg.txt and a-13-msg.txt. They carry only the Co-Authored-By trailer plus the `-s` sign-off, with no email typed.
6. Not done: clippy (the form says it is not run), `verify-quotes`, `verify-test-claims`, `verify-mutation` and `verify:plan` (§6 item 5 names them but the brief did not ask me to run them), the §6 item 4 words-check script (I did a hex check of the line), and no test of `audit_show`'s stdout or exit code.
7. No stop and no invalidator fired. I1 did not fire (P0 as predicted), and I2 to I8 did not fire either.

Refusals: No call was refused.
