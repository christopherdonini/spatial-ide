# The command line prints a file's text without its hidden characters: full preregistration

- **Node:** `a-refusal-of-the-command-line-prints-a-files-column-names-with-their-control-characters` (S3).
- **Authority:** ADV-2027-01-01-28, which rules the draft's questions and adds row R6b; ADV-2026-12-27-32 item 5: a node of its own, a full form because it is of security, built after `publish-approval-kernel-parity`, with that piece's set of characters.
- **Drafted by:** lead-data, from main at 8ec5557f. Nothing was run. Every statement on behaviour is from reading.
- **Form gates, 2027-01-01:** the architect and the reviewer, each PASS WITH NOTES with nothing blocking. Their pairs are entered as ADV-2027-01-01-35 rules. Four joins are the custodian's and change no order: this line, the subject of one sentence in 2.7, the words before the proposed limitation in section 7, and the first lines of the posture in section 9.
- **Committed before any code.** Append-only once committed. An amendment made after a result says so in its first line.

## 0. Disclosure

**Reuse lookup** (run by the custodian): `node tools/reuse.mjs` with "terminal escape", "control characters column name" and "refusal message sanitize" answers "No prior art recorded" each time.

"Hidden characters" means the 79 of `is_hidden` in `kernel/src/permission/approval.rs` and no others: Unicode Cc, Bidi_Control, U+2028, U+2029. `<ESC>` stands for U+001B, `<CR>` and `<LF>` for the line ends, `<RLO>` for U+202E.

- F1. `main` of `publish-bundle` prints every refusal with `eprintln!("[publish] {e}")`: the error's `Display`, nothing replaced.
- F2. For an unknown column, `From<ProjectionError> for EngineError` (`engine/src/attributes.rs`) lists every column name of the file. `render_visible_escape` changes U+0000 alone. The refusal comes from `preflight`, before any prompt, record or bundle.
- F3. The same `Display` texts go to the shell and over SKP; for an unknown column SKP's viewport query has a text of its own (`ProjectionError`), and the list of F2 reaches the shell's export. Tests compare them byte for byte. Several are the human's words.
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
| R6b, added by the custodian (ADV-2027-01-01-28 item 7) | `slice-host`, row `geoparquet` | the `version` text of the file's `geo` metadata; the open takes any string (`engine/src/geoparquet.rs`) | raw | yes | cleaned |
| R7 | `StdinApproval`, the prompt | columns line; dataset name, destination, grantor, phrase | line cleaned, other rows raw | yes | left |
| R8 | `publish-bundle`, stdout row `bundle` | path from `--out` | raw | yes | left |
| R9 | prints of the library: `boundary::finish`, `publish` (staging folder), `lib.rs` (session end), `store.rs` | paths, dataset name, system messages | raw | rare | left |
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout, and its stderr for an unknown argument and for a summary that cannot be written; `make-fixture` stdout; `publish-bundle`, no Ctrl-C handler | name, path and argument as typed; a system message for the summary and for the handler | raw | yes; the stderr prints rare | left |
| R11 | refusals of the programs of F7 | as R1 | escaped | yes | nothing owed |
| R12 | `time-open` JSON, `scan-dist`, `transport-bakeoff`, the shell's console in a development build | CRS identifier, file names of our build, paths, log lines | raw | no | left |

Not surveyed: Node scripts, spikes.

## 1. What this form may and may not claim

- In R1 to R6b no hidden character of a file, a path or a message reaches the terminal from our program, and every other character is printed as today.
- Not that a name cannot mislead (2.6). Not that every print of every tool is cleaned (2.5). Not that a terminal was harmed: none was tried.
- No figure of speed. No wire change. No ADR is amended.

## 2. The change

**2.1 One function, in the kernel.** New module `kernel/src/shown.rs`, `pub fn shown_text(text: &str) -> String`: each hidden character becomes one U+FFFD; nothing is cut, quoted or sorted. `is_hidden` moves there and stays private. `compose_published_columns` calls `shown_text` for each name; its output does not change. This set of 79 is kept once in the kernel. Two private functions named `bounded`, in `kernel/src/project/mod.rs` and `kernel/src/recovery.rs`, replace control characters alone and cut at 256 bytes, for texts that go over SKP. They are left, because a change there changes texts on the wire. The module doc of `shown.rs` says who must call `shown_text`: each command-line program of the kernel, for every print that holds text from a file, a path or a message. It names the rows left raw (R7 to R10, R12), the two `bounded`, and the shell's `one_line` and `shownText.ts`. No check finds a new print that forgets it. It is `pub` because the binaries and the example are crates of their own, and each calls it.

**2.2 Called where the text is printed.** In R1 to R6b the program passes the whole message through `shown_text` and prints it. No error type, `Display`, error field or log reader changes. The module doc of `publish-bundle`, at `--audit-show`, gains a sentence: each of the 79 hidden characters is printed as U+FFFD, an unknown outcome's text included, and the log file keeps the exact text.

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

- R7: the approval surface; the phrase must be the one that is typed. A dataset name with anything but ASCII letters, digits, `-`, `_` and `.` is refused before the prompt (`dataset_logical_uri`, `kernel/src/publish/mod.rs`). The intent record refuses a control character in the normalized destination and in the principal, who is the grantor here (`no_control`, `kernel/src/permission/audit/record.rs`). Direction marks, U+2028 and U+2029 pass in the destination, the phrase and the grantor.
- R8: scripts read this row, so the path must be the real one. Control characters were refused by then; direction marks stay.
- R9: left because these prints are rare and to keep this piece small. The library could call `shown_text` there, since it stands in the same crate. `boundary::finish` can print the audit log's path raw in the same run in which R4 cleans it. `store.rs` prints only the kind of an error. `kernel/src/skp.rs` prints lines of our own words, with no text of a file.
- R10, R12: typed by the same person, read by a program, names of our own build, or a rare system message that holds no text of a file.

**2.6 What can still mislead.** Letters that look alike. Right-to-left letters, which are not direction marks. Characters that draw nothing and are not among the 79, such as U+200B. A name of spaces only. A very long name that wraps. A name that imitates our words inside the line. A name that holds a comma and a space reads as more than one name in the list. A name copied from the list with a U+FFFD in it is not the file's name, so `--attributes` refuses it. Marks that are drawn over their neighbours. Two names that differ only in hidden characters look the same, and a name that holds U+FFFD looks cleaned. None is cured here.

**2.7 A pipe or a file gets the same text.** A saved output is shown in a terminal later; the tests see what a person sees; asking whether a terminal is there would be a second behaviour to test. Exact names stay in the file, the log file, the shell and SKP. Lost: a script that reads a name out of a refusal gets U+FFFD. Also lost: the refusal of a wrong confirmation names the phrase that was expected and calls it exact; if the destination's folder name holds a direction mark, U+2028 or U+2029, the phrase shown there is not the exact one. The prompt still shows the exact phrase. With `--approve` no prompt is shown, and the exact name is the last part of the path given in `--out`. Nothing is approved that was refused before. No script that reads a name out of a refusal was found among the repository's Rust, script and workflow files (search for `[publish]` and `[verify]`). Three scripts in `kernel/scripts` read the row `open` of `slice-host`, and one of them the row `connection`; none reads `crs` or `geoparquet`. Today a line feed in the CRS or version text can forge a row `open`; R6 and R6b end that.

## 3. Cases that stay as today

Names with accents, Japanese, a comma or a space. U+0000 in a column name, shown as the text `render_visible_escape` gives. A good publish, with or without `--approve`.

## 4. Tests

They run the built programs. Each test writes its own file: `write_hostile_names(path, "id", cols)` (`engine/src/fixture.rs`) writes names exactly as given, and the kernel's tests have that feature. For T9, `write_with_geo_keys` takes the `geo` text whole, with an `<ESC>`, written as the JSON escape `\u001b`, put into the authority of the definition's own `id` in `LV95_PROJJSON`. No fixture is committed; no writer changes.

T1, T2 and T5 to T9 run first on the unchanged code and are red. T3 and T4 are green before and after. Each mutation is applied alone, seen red by name, reverted. T1 to T7 stand in `kernel/tests/publish_cli.rs`, T8 in `verify_bundle.rs`, T9 in a new `slice_host_rows.rs`.

| # | Test | Mutation that turns it red |
|---|---|---|
| T1 | `a_refusal_prints_a_files_column_names_without_their_hidden_characters`: `<ESC>`, `<CR><LF>`, `<RLO>`, U+009B, U+2028; stderr ends with a line feed, the whole literal line, a line feed; exit not zero; no bundle | `main` prints `{e}` |
| T2 | `a_refusal_prints_a_style_files_key_without_its_hidden_characters` | `main` cleans only a message that begins with `refused:` |
| T3 | `a_refusal_prints_names_without_hidden_characters_byte_for_byte`: `Zürich Höhe`, `地番`, `area, m2` | `shown_text` also replaces what is not ASCII |
| T4 | `the_error_itself_keeps_the_names_the_file_holds`: the `Display` of the error from `Dataset::resolve_projection` | the `ColumnUnknown` arm of F2 replaces `<ESC>` |
| T5 | `audit_show_prints_a_logs_text_without_its_hidden_characters`: an orphan intent, an unknown outcome; the log's bytes the same afterwards | `audit_show` prints `{line}` |
| T6 | `the_audit_log_row_prints_its_path_without_hidden_characters`: a log folder with `<RLO>` in its name; the row is compared at its start and at its end, because the temporary folder becomes a token | that row prints the path raw |
| T7 | `a_failed_audit_show_prints_its_path_without_hidden_characters`: given a folder, which cannot be read as a file; the row is compared up to the system's own message, which differs by system and language | the error arm prints `{e}` |
| T8 | `a_failed_verification_prints_a_bundles_text_without_its_hidden_characters`: an unsafe asset path with `<ESC>` | `FAILED` prints `f.detail` |
| T9 | `the_crs_row_prints_a_files_identifier_without_its_hidden_characters`: reads stdout on a thread of its own and waits for that row with a time limit of 60 s, then ends the child by its own handle and waits for its end, on a failure and at the time limit too; the child's stderr is not piped. *Added by the custodian:* the same run has an `<ESC>` in the `version` text and reads the row `geoparquet` in the same way | the row prints the identifier raw; *added:* the row `geoparquet` prints the version raw |

Kept with no edit: the test of F5, which pins the moved set through its caller; `a_hidden_character_in_a_later_name_is_replaced_too`; `the_interactive_approval_requires_the_destination_name_and_refuses_everything_else`.

**A trap for T8.** `build_verifier` takes an example that already exists. So `cargo build --locked -p spatial-kernel --example verify-bundle` runs before each red, green and mutation run of T8.

## 5. Predictions, and what would show the way wrong

**Predicted.** T1, T2, T5 to T9 red before, all nine green after. Every existing test green with no edit.

**Does not change.** The shell and its copies of the set (`one_line`, `shownText.ts`). SKP, its codes and texts. Exit codes. The audit log's file. The prompt, the columns line, the approval. The bundle. The `open` row of `slice-host`.

**The way is wrong if** a refusal breaks its line on purpose; a program of ours reads a name out of stderr; T4 is red before the change; or in T1 a hidden character reaches stderr by a print that is not in 0.1.

**The build stops, and the custodian is told, if** an existing test needs an edit; the change needs the engine, `protocol/`, the shell, a manifest or a lock file; the engine does not open the file of T1 or T9; a system refuses the folder name of T6 or T7; a word of a message would have to change; a test that section 4 calls red is green on the unchanged code; T3 is red there; a mutation leaves its test green; or the stop of section 7 is reached.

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

**Stop:** above 480 lines or 10 files, by `git diff --numstat origin/main...HEAD`, added plus removed, without this form. A limitation ruled after the build gates would be an eleventh file: it comes in by an amendment of this section, or outside this pull request. R5 with T8, and R6 and R6b with T9, can each be struck alone; without both about 280 lines and 7 files.

No protocol file. None of `kernel/src/project/mod.rs`, `kernel/src/dataset_ref.rs` and `kernel/src/session_history.rs`, which the open piece on a save over a changed file changes. Other open branches were not seen.

**Documents.** `kernel/README.md`, owner's index: the row on the binaries gains T1, T5, T8 and T9; the list of forms gains this form; the clause "Last verified at" names the pointers that this piece adds. `KNOWN-LIMITATIONS.md` item 66 speaks of the columns line in the summary and the prompt; both stay, so it stays true. No limitation is proposed as owed. Whether one is owed is ruled after the build gates (ADV-2027-01-01-28 item 5). Proposed words, as the reviewer's form gate gives them, not ruled: "**A refusal of `publish-bundle`, the FAILED row of `verify-bundle` and two rows of `slice-host` show a replacement character in place of each of 79 hidden characters, but not every row these tools print does.** The rows of the approval prompt for the destination, the grantor and the name to type, and the row that names the finished bundle, print their text as it is, so a mark that sets the direction of text, in a folder's name for example, can change how such a row is drawn."

**Operator's part:** none. T1 to T9 show it all.

## 8. Block on sight

- A second list of the 79 in the kernel, in product code or a new test; `bounded` (2.1) is none.
- `shown_text` called inside an error, a `Display`, the log's reader, or anything SKP or the shell reads.
- A changed word, a changed exit code, an edit to an existing test.
- A new test that compares with the output of `shown_text` and not with a literal.
- Prefix, message and line end cleaned as one text.
- A `pub` item without a product caller.

## 9. Gates, posture, the three rules

Both form gates, then both build gates: architect and reviewer.

**Posture. Both form gates say that the form changes none of the three, row R2 by name included, and ADV-2027-01-01-35 item 1 rules so for the form. Each build gate gives its own three sentences on the built code, and says of row R2 by name whether a cleaned line of `--audit-show` changes anything that docs/09 says of the audit record (ADV-2027-01-01-28 item 4).**

- (a) docs/09: changes nothing. No grant, approval, audit or redaction rule changes. docs/09 names such text "untrusted input to the AI" and has no rule on what a tool prints to a terminal; the piece is stricter where no rule stands. Whether docs/09 should have one is the human's to say; the advisor brings it to them apart from this piece, and nothing here waits for it.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. `slice-host` changes one printed row; its origin check, tickets and address stay.
- (c) What the page may call: changes nothing. No command, message or permission of the page is touched.

**The human's three rules of 2026-12-17:** none is met. There is no button, no control that scrolls, no tool that opens and no map.

## 10. Amendments

None.

### Amendment 1, 2027-01-01 (post-result, closing): pull request 556 at 09cbfaa21ed3fa6774d9ad7762f530adf8e5c84e

*Class 1, post-result; with it three corrections of the record by ADV-2027-01-01-41 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-41-the-command-lines-prints-after-both-build-gates.md`). It opens no gate route.*

- **A correction of section 9 (b).** It says that `slice-host` changes one printed row. It changes two, `crs` and `geoparquet` (rows R6 and R6b). The conclusion of (b) stands.
- **A row that table 0.1 does not have.** When a library panics, Rust itself prints the text of the panic to stderr, past every row, and no panic hook is set in the kernel or the engine. By reading, such a text can be the storage engine's message for a failed fetch and can hold a path. It is not cleaned. The comment of `kernel/src/shown.rs` names it, and its cure is on the node `the-verifier-of-a-bundle-can-end-by-a-panic-and-print-no-failed-row`.
- **One mutation of the reviewer's own stayed green.** A `verify-bundle` that cleans only a detail beginning with `unsafe` passes T8, because T8 pins one kind of failure. One print serves every failure at this head, and the reviewer's trials of three other failures came out cleaned. T8 is not changed here; a second bundle for it is on the same node.
- **Size:** 353 lines added plus removed in ten files, of 480 and ten.
- **Gates without a pass in all: none.** Both form gates and both build gates end PASS WITH NOTES, nothing blocking; the build gates at f76b5aad14514a4d47107ae1fb25ef935d09b1a5 (`state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-gate-architect.md`, `state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-gate-reviewer.md`). One commit of words alone follows, 09cbfaa21: five comment lines in `kernel/src/shown.rs` in place of one, and one row of `kernel/README.md`. No gate reads it again.
- **The tests:** the builder ran the kernel's tests whole, once, at 95df63862: 684 passed, none failed, 60 ignored (`state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-worker-report.md`). The two commits after it change comments and that README row alone. Seven of the nine new tests were red on the code before; T3 and T4 guard what stays and were green on both. The builder saw each of the nine turn red under its recorded change; the reviewer made those of T1, T2, T5, T6, T8 and both of T9 again, each red.
- **Row R11** (`Debug` of an error returned from `main`): nothing owed. The reviewer saw all 79 escaped in a program of its own, and in `slice-host` and `time-open` for an unknown argument; for a refused file it saw `slice-host` alone.
- **No limitation enters** `KNOWN-LIMITATIONS.md` (ADV-2027-01-01-41 item 2); this closes the open point of section 7.
- **Not shown:** the text of a failed fetch printed by a running program; a refusal of a file by `time-open`, which needs a release build.
- **Posture:** both build gates say "changes nothing" for each of the three, row R2 by name included.
- **Holds:** each hold of this piece was asked for through the machine's script and given back; the floor was held at every reading.
- **Checks at 09cbfaa21:** all 20 rows completed with success, the tests of the workspace on Windows, Ubuntu and macOS among them.
