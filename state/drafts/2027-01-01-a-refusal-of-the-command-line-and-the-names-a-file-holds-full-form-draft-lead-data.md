RESULT: the form is drafted, but its Write was refused, so the draft is at the end of this message, as the brief orders. Nothing was run and no file was written.

THE REFUSAL, WHOLE: the Write of D:/wt-data/rf-0101/form.md gave "spatial-guardian G6: refused, because this run writes only its brief's REPORT PATH." I made no second attempt.

REPORT PATH: state/drafts/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-full-form-draft-lead-data.md (not written by me)

SIZE: not measured, since I have no tool that counts bytes or hashes. The refused version was, by estimate, over 20,000 bytes. The draft below is that version shortened, with two loose statements made exact. Please measure it. No sha256 can be given.

RECOMMENDATION OF ANSWER 2: Clean at the point of printing, with one function `shown_text` in a small new kernel module; the set of 79 moves there and the columns line calls it. The same error texts go to the shell and SKP, are compared byte for byte by tests, and are partly the human's words, so cleaning inside them would change all of that and would still miss system, storage engine, licence and CRS text. Left open are a new print that forgets the function and the library's own prints.

QUESTIONS FOR THE ADVISOR (none blocks the form gates)
1. Breadth: the node names refusals only. Do `--audit-show`, the `audit log:` row, `verify-bundle` FAILED and the `crs` row of `slice-host` come in too? My answer: yes. The last two can each be struck alone.
2. A line feed: U+FFFD, or a backslash and n as the shell's `one_line` does? My answer: U+FFFD, the ruled set.
3. The prompt's other rows and the stdout row `bundle` stay raw? My answer: yes. One is the approval surface, the other is read by scripts.
4. Does a pipe or a file get the cleaned text too? My answer: yes.
5. Posture (a), docs/09: "changes nothing" or "changes, stricter"? My answer: changes nothing. ADV-2026-12-27-35 took a change of posture to the human for the parity piece, so please compare.
6. Is a limitation owed for the rows left raw? My answer: no. Words are proposed in section 7 in case it is.
7. The stale comment in `approval.rs` that `std` has no `isatty`: to the light lane? My answer: yes, not in this piece.

NOT VERIFIED
- Any behaviour at run time: that the engine opens the files of T1 and T9, and what a terminal does.
- That `Debug` escapes these characters in the refusals of `slice-host`, `time-open` and `make-fixture`: known of Rust, not run.
- Whether Windows and macOS allow U+202E in a folder name (T6, T7).
- The Node scripts and spikes, for what they print. Other open branches. The reuse lookup is yours, not mine.
- Line counts are estimates.

WHAT SURPRISED ME
- `--audit-show` turns a harmless escaped character in the log file into a real one on the terminal, and it takes any path.
- `build_verifier` in `kernel/tests/verify_bundle.rs` uses an example that already exists, so a test can run on an old program. The form orders a build first.
- `verify-bundle` and `time-open` write JSON strings with Rust's `{:?}`, which gives invalid JSON for an escape character. Not in this piece.
- `std::io::IsTerminal` exists, against the comment in `approval.rs`.
- No kernel test starts `slice-host` today. T9 would be the first.

SMALLER THAN A FULL FORM? The product change is about 100 lines; the tests are about 300. The form stays full, as ruled.

=== DRAFT OF THE FORM, BEGIN ===

# The command line prints a file's text without its hidden characters: full preregistration

- **Node:** `a-refusal-of-the-command-line-prints-a-files-column-names-with-their-control-characters` (S3).
- **Authority:** ADV-2026-12-27-32 item 5: a node of its own, a full form because it is of security, built after `publish-approval-kernel-parity`, with that piece's set of characters.
- **Drafted by:** lead-data, from main at 8ec5557f. Nothing was run. Every statement on behaviour is from reading.
- **Committed before any code.** Append-only once committed. An amendment made after a result says so in its first line.

## 0. Disclosure

**Reuse lookup** (run by the custodian): `node tools/reuse.mjs` with "terminal escape", "control characters column name" and "refusal message sanitize" answers "No prior art recorded" each time.

"Hidden characters" means the 79 of `is_hidden` in `kernel/src/permission/approval.rs` and no others: Unicode Cc, Bidi_Control, U+2028, U+2029. `<ESC>` stands for U+001B, `<CR>` and `<LF>` for the line ends, `<RLO>` for U+202E.

- F1. `main` of `publish-bundle` prints every refusal with `eprintln!("[publish] {e}")`: the error's `Display`, nothing replaced.
- F2. For an unknown column, `From<ProjectionError> for EngineError` (`engine/src/attributes.rs`) lists every column name of the file. `render_visible_escape` changes U+0000 alone. The refusal comes from `preflight`, before any prompt, record or bundle.
- F3. The same `Display` texts go to the shell and over SKP. Tests compare them byte for byte. Several are the human's words.
- F4. `render_audit_log` decodes the log's JSON, so an escape that is harmless in the file is a real one in the line that `--audit-show` prints. `--audit-show` takes any path, a log written by somebody else too.
- F5. `is_hidden` is private with one caller, `compose_published_columns`. `each_hidden_character_in_a_name_is_shown_as_the_replacement_character` pins the set over all of Unicode.
- F6. No line break on purpose was found in a refusal's text in `engine/src/error.rs`, `engine/src/attributes.rs`, `kernel/src/publish`, the errors of `kernel/src/permission` or `renderer/src/style.rs`. The storage engine's messages can hold one (`PENDING_RESULT_WRAPPER`, `engine/src/stream.rs`).
- F7. `slice-host`, `time-open` and `make-fixture` return their error from `main`. Rust prints `Debug`, which escapes these characters in strings. Known of Rust, not run here.

### 0.1 Where text from outside reaches a terminal

"In use": a person doing ordinary work with that tool can meet it. None of these command-line programs is in the packaged app.

| # | Place | Text from a file or a path | Today | In use | Here |
|---|---|---|---|---|---|
| R1 | `publish-bundle`, `main`, refusals | column names, CRS identifier, source licence, style keys, paths, messages of engine and system | raw; U+0000 in column names as text | yes | cleaned |
| R2 | `publish-bundle`, `audit_show`, lines | log path; the log's own fields | raw, decoded | yes | cleaned |
| R3 | `publish-bundle`, `audit_show`, error | log path, system message | raw | rare | cleaned |
| R4 | `publish-bundle`, row `audit log:` | log path, normalized | raw | yes | cleaned |
| R5 | `verify-bundle`, `FAILED` | asset paths, CRS, frame, encoding, column names of a bundle made elsewhere | mostly raw | yes | cleaned |
| R6 | `slice-host`, row `crs` | CRS identifier | raw | yes | cleaned |
| R7 | `StdinApproval`, the prompt | columns line; dataset name, destination, grantor, phrase | line cleaned, other rows raw | yes | left |
| R8 | `publish-bundle`, stdout row `bundle` | path from `--out` | raw | yes | left |
| R9 | prints of the library: `boundary::finish`, `publish` (staging folder), `lib.rs` (session end), `store.rs` | paths, dataset name, system messages | raw | rare | left |
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout | name and path as typed | raw | yes | left |
| R11 | refusals of the programs of F7 | as R1 | escaped | yes | nothing owed |
| R12 | `time-open` JSON, `scan-dist`, `transport-bakeoff`, the shell's console in a development build | CRS identifier, file names of our build, paths, log lines | raw | no | left |

Not surveyed: Node scripts, spikes.

## 1. What this form may and may not claim

- In R1 to R6 no hidden character of a file, a path or a message reaches the terminal from our program, and every other character is printed as today.
- Not that a name cannot mislead (2.6). Not that every print of every tool is cleaned (2.5). Not that a terminal was harmed: none was tried.
- No figure of speed. No wire change. No ADR is amended.

## 2. The change

**2.1 One function, in the kernel.** New module `kernel/src/shown.rs`, `pub fn shown_text(text: &str) -> String`: each hidden character becomes one U+FFFD; nothing is cut, quoted or sorted. `is_hidden` moves there and stays private. `compose_published_columns` calls `shown_text` for each name; its output does not change. The kernel keeps one list. It is `pub` because the binaries and the example are crates of their own, and each calls it.

**2.2 Called where the text is printed.** In R1 to R6 the program passes the whole message through `shown_text` and prints it. No error type, `Display`, error field or log reader changes.

| | At the print (chosen) | Where each message is made |
|---|---|---|
| Shell, SKP, logs | keep the exact name | change, with tests and with the human's words |
| System, storage engine, licence, CRS text | cleaned | raw unless each site remembers |
| A new message | cleaned | open until its author remembers |
| Left open | a new print that forgets the function; R9 | every message not touched |

**2.3 Line breaks.** One message is one line. The program cleans the message first, then adds its own prefix and the one line end, so a line feed from a name never starts a row. Texts of several lines are ours alone (the prompt's frame, the closing rows of `slice-host`) and never pass through `shown_text` as a whole. By F6 no refusal of ours loses a break. A storage engine or system message with a break is shown on one line, with U+FFFD there.

**2.4 What the user reads.** No word is new and no word changes.

1. `--attributes nosuch`; the file has the columns `zo<ESC>[2Jne` and `a<CR><LF>[publish] done`.
   - Before: the list runs to "zo", a command clears the screen, and after "a" a false row "[publish] done" begins.
   - After, one line: "[publish] refused: `nosuch` cannot be published as an attribute — the file has no such column (it has: id, geometry, zo�[2Jne, a��[publish] done). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids"
2. A style file with the key `no<ESC>[2Jte` in its layer.
   - Before: the same line with the command in it.
   - After: "[publish] style: `no�[2Jte` at $.layer is not part of the style v0 schema"
3. `--audit-show`; the log's destination is `D:/maps/x<RLO>y`.
   - Before: the rest of the row can be drawn from right to left.
   - After: "2026-08-17 08:44 — publish to D:/maps/x�y — intent recorded, no outcome (interrupted?)"

**2.5 What is left, and why.**

- R7: the approval surface; the phrase must be the one that is typed. The intent record refuses a control character in dataset name, destination and grantor before the prompt (`no_control`, `kernel/src/permission/audit/record.rs`). Direction marks and U+2028 pass.
- R8: scripts read this row, so the path must be the real one. Control characters were refused by then; direction marks stay.
- R9: the library prints, and the program never holds the text.
- R10, R12: typed by the same person, read by a program, or names of our own build.

**2.6 What can still mislead.** Letters that look alike. Right-to-left letters, which are not direction marks. Characters that draw nothing and are not among the 79, such as U+200B. A name of spaces only. A very long name that wraps. A name that imitates our words inside the line. Two names that differ only in hidden characters look the same, and a name that holds U+FFFD looks cleaned. None is cured here.

**2.7 A pipe or a file gets the same text.** A saved output is shown in a terminal later; the tests see what a person sees; asking whether a terminal is there would be a second behaviour to test. Exact names stay in the file, the log file, the shell and SKP. Lost: a script that reads a name out of a refusal gets U+FFFD. None was found among the repository's Rust, script and workflow files (search for `[publish]` and `[verify]`).

## 3. Cases that stay as today

Names with accents, Japanese, a comma or a space. U+0000 in a column name, shown as the text `render_visible_escape` gives. A good publish, with or without `--approve`.

## 4. Tests

They run the built programs. Each test writes its own file: `write_hostile_names(path, "id", cols)` (`engine/src/fixture.rs`) writes names exactly as given, and the kernel's tests have that feature. For T9, `write_with_geo_keys` takes the `geo` text whole, with an `<ESC>` put into the authority of `LV95_PROJJSON`. No fixture is committed; no writer changes.

T1, T2 and T5 to T9 run first on the unchanged code and are red. T3 and T4 are green before and after. Each mutation is applied alone, seen red by name, reverted. T1 to T7 stand in `kernel/tests/publish_cli.rs`, T8 in `verify_bundle.rs`, T9 in a new `slice_host_rows.rs`.

| # | Test | Mutation that turns it red |
|---|---|---|
| T1 | `a_refusal_prints_a_files_column_names_without_their_hidden_characters`: `<ESC>`, `<CR><LF>`, `<RLO>`, U+009B, U+2028; stderr ends with a line feed, the whole literal line, a line feed; exit not zero; no bundle | `main` prints `{e}` |
| T2 | `a_refusal_prints_a_style_files_key_without_its_hidden_characters` | `main` cleans only a message that begins with `refused:` |
| T3 | `a_refusal_prints_names_without_hidden_characters_byte_for_byte`: `Zürich Höhe`, `地番`, `area, m2` | `shown_text` also replaces what is not ASCII |
| T4 | `the_error_itself_keeps_the_names_the_file_holds`: the `Display` of the error from `Dataset::resolve_projection` | the `ColumnUnknown` arm of F2 replaces `<ESC>` |
| T5 | `audit_show_prints_a_logs_text_without_its_hidden_characters`: an orphan intent, an unknown outcome; the log's bytes the same afterwards | `audit_show` prints `{line}` |
| T6 | `the_audit_log_row_prints_its_path_without_hidden_characters`: a log folder with `<RLO>` in its name | that row prints the path raw |
| T7 | `a_failed_audit_show_prints_its_path_without_hidden_characters`: given a folder, which cannot be read as a file | the error arm prints `{e}` |
| T8 | `a_failed_verification_prints_a_bundles_text_without_its_hidden_characters`: an unsafe asset path with `<ESC>` | `FAILED` prints `f.detail` |
| T9 | `the_crs_row_prints_a_files_identifier_without_its_hidden_characters`: reads stdout to that row, then ends the child by its own handle, on a failure too | the row prints the identifier raw |

Kept with no edit: the test of F5, which pins the moved set through its caller; `a_hidden_character_in_a_later_name_is_replaced_too`; `the_interactive_approval_requires_the_destination_name_and_refuses_everything_else`.

**A trap for T8.** `build_verifier` takes an example that already exists. So `cargo build --locked -p spatial-kernel --example verify-bundle` runs before each red, green and mutation run of T8.

## 5. Predictions, and what would show the way wrong

**Predicted.** T1, T2, T5 to T9 red before, all nine green after. Every existing test green with no edit.

**Does not change.** The shell and its copies of the set (`one_line`, `shownText.ts`). SKP, its codes and texts. Exit codes. The audit log's file. The prompt, the columns line, the approval. The bundle. The `open` row of `slice-host`.

**The way is wrong if** a refusal breaks its line on purpose; a program of ours reads a name out of stderr; T4 is red before the change; or in T1 a hidden character reaches stderr by a print that is not in 0.1.

**The build stops, and the custodian is told, if** an existing test needs an edit; the change needs the engine, `protocol/`, the shell, a manifest or a lock file; the engine does not open the file of T1 or T9; a system refuses the folder name of T6 or T7; a word of a message would have to change; or the stop of section 7 is reached.

## 6. Instruments

`cargo test --locked -p spatial-kernel`, whole, once at the head; the three test files and `approval.rs` by name while building; the repository's format and lint checks. Whether Windows and macOS allow U+202E in a folder name was not verified.

## 7. Scope

| File | Added + removed, estimate |
|---|---|
| `kernel/src/shown.rs`, new | 40 |
| `kernel/src/lib.rs` | 1 |
| `kernel/src/permission/approval.rs` | 20 |
| `kernel/src/bin/publish-bundle.rs` | 20 |
| `kernel/examples/verify-bundle.rs` | 8 |
| `kernel/src/main.rs` | 8 |
| `kernel/tests/publish_cli.rs` | 190 |
| `kernel/tests/verify_bundle.rs` | 35 |
| `kernel/tests/slice_host_rows.rs`, new | 75 |
| `kernel/README.md` | 8 |
| **Sum** | **405 lines, 10 files** |

**Stop:** above 480 lines or 10 files, by `git diff --numstat origin/main...HEAD`, added plus removed, without this form. R5 with T8, and R6 with T9, can each be struck alone; without both about 280 lines and 7 files.

No protocol file. None of `kernel/src/project/mod.rs`, `kernel/src/dataset_ref.rs` and `kernel/src/session_history.rs`, which the open piece on a save over a changed file changes. Other open branches were not seen.

**Documents.** `kernel/README.md`, owner's index: the row on the binaries gains T1, T5, T8 and T9; the list of forms gains this form. `KNOWN-LIMITATIONS.md` item 66 speaks of the columns line in the summary and the prompt; both stay, so it stays true. No limitation is proposed as owed. If the advisor wants 2.5 told to users, proposed words: "**The command-line tools show a replacement character in place of 79 hidden characters in their refusals, but not in every row they print.** The approval prompt's own rows and the row that names the finished bundle print a path as it is, so a direction mark in a folder's name can change how that row is drawn."

**Operator's part:** none. T1 to T9 show it all.

## 8. Block on sight

- A second list of hidden characters in the kernel, in product code or a new test.
- `shown_text` called inside an error, a `Display`, the log's reader, or anything SKP or the shell reads.
- A changed word, a changed exit code, an edit to an existing test.
- A new test that compares with the output of `shown_text` and not with a literal.
- Prefix, message and line end cleaned as one text.
- A `pub` item without a product caller.

## 9. Gates, posture, the three rules

Both form gates, then both build gates: architect and reviewer.

**Posture, the drafter's reading for the gates:**

- (a) docs/09: changes nothing. No grant, approval, audit or redaction rule changes. docs/09 names such text "untrusted input to the AI" and has no rule on what a tool prints to a terminal; the piece is stricter where no rule stands.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. `slice-host` changes one printed row; its origin check, tickets and address stay.
- (c) What the page may call: changes nothing. No command, message or permission of the page is touched.

**The human's three rules of 2026-12-17:** none is met. There is no button, no control that scrolls, no tool that opens and no map.

## 10. Amendments

None.

=== DRAFT OF THE FORM, END ===

Refusals: one, quoted whole: "spatial-guardian G6: refused, because this run writes only its brief's REPORT PATH." (the Write of D:/wt-data/rf-0101/form.md)

---

*Filed by the custodian as the lead-data agent gave it, unchanged. The agent's own Write of a second file was refused by the Guardian's rule G6, and this text is the agent's hand-back (ADV-2027-01-01-27 item 3).*
