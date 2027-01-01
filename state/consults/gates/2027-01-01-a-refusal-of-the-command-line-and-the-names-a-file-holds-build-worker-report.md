BUILT f76b5aad14514a4d47107ae1fb25ef935d09b1a5, 349 lines added plus removed (323 + 26), 10 files (stop 480 / 10)
REPORT PATH: state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-worker-report.md

Checkout D:/wt/rf-build-0101, branch cut/the-command-line-prints-without-hidden-characters, base b6c6821289f242de8f1b57f57ba813305597ce36, status clean, nothing published, nothing of mine running.
Commits: fc325ecd (tests), 9d04d682 (change), 95df6386 (owner's index), f76b5aad (module doc, comment lines only).

READ AGAIN AT THE BASE
The diff 8ec5557f6..base over engine, kernel, renderer, protocol and the two Cargo files was empty. Section 0's facts and the rows of 0.1 matched what I read in the code.

ALREADY THERE AND USED
The set of 79 (`is_hidden` in approval.rs, moved, not copied), std `str::replace`, the fixtures `write_hostile_names`, `write_with_geo_keys`, `LV95_PROJJSON`, the harnesses in publish_cli.rs and verify_bundle.rs, and the child-process pattern of open_retry_trace.rs. No new dependency.

BUILT (lines added plus removed / section 7)
- kernel/src/shown.rs, new, `pub fn shown_text`: 38 / 40
- kernel/src/lib.rs, `pub mod shown`: 1 / 1
- kernel/src/permission/approval.rs: 15 / 20
- kernel/src/bin/publish-bundle.rs, with the module doc sentence: 13 / 20
- kernel/examples/verify-bundle.rs: 3 / 8
- kernel/src/main.rs: 6 / 8
- kernel/tests/publish_cli.rs: 176 / 190
- kernel/tests/verify_bundle.rs: 19 / 35
- kernel/tests/slice_host_rows.rs, new: 72 / 75
- kernel/README.md: 6 / 8
Sum 349 / 405.
Callers of `shown_text` outside tests: publish-bundle.rs (4), main.rs (2), verify-bundle.rs (1), `compose_published_columns` (1).

ROWS
R1 publish-bundle `main`. R2 `audit_show`, Ok arm. R3 `audit_show`, Err arm. R4 publish-bundle `run`, row `audit log:`. R5 verify-bundle `main`, FAILED row. R6 slice-host `main`, crs row. R6b slice-host `main`, geoparquet row. R7 to R10 and R12: left raw, named in shown.rs's module doc. R11: nothing owed.

TESTS
Base = unchanged product code with the new tests (first hold; run just before the tests commit, same content). Head = 95df6386. Each mutation applied alone and reverted by its exact old text, diff empty after each.

T1 a_refusal_prints_a_files_column_names_without_their_hidden_characters. Base red: stderr's last line held the raw names. Head green. Mutation, publish-bundle `main`: `shown_text(&e.to_string())` to `{e}`. Red at "stderr ends with the literal [publish] line"; T2 red too.
T2 a_refusal_prints_a_style_files_key_without_its_hidden_characters. Base red: raw `no\u{1b}[2Jte`. Head green. Mutation, same line: clean only if the message starts with `refused:`. Red at the same kind of assertion.
T3 a_refusal_prints_names_without_hidden_characters_byte_for_byte. Base green, as the form has it. Head green. Mutation, shown.rs: `replace(is_hidden, ..)` to `replace(|c| is_hidden(c) || !c.is_ascii(), ..)`. Red at the last-line assertion; T1 and T5 red too.
T4 the_error_itself_keeps_the_names_the_file_holds. Base green. Head green. Mutation, engine/src/attributes.rs, `ColumnUnknown` arm, temporary: append `.replace('\u{1b}', "?")`. Red at `assert_eq!` of the error's text (`zo?[2Jne` against the raw name); T1 red too.
T5 audit_show_prints_a_logs_text_without_its_hidden_characters. Base red: raw `a\r\n\u{1b}[2Jb` and `x\u{202e}y`. Head green. Mutation: `println!("{}", shown_text(&line))` to `println!("{line}")`. Red at `assert_eq!` on stdout.
T6 the_audit_log_row_prints_its_path_without_hidden_characters. Base red: row ended with raw `logs\u{202e}here`. Head green. Mutation: row `audit log:` prints `audit.display_path()` raw. Red at the assertion on the row's end.
T7 a_failed_audit_show_prints_its_path_without_hidden_characters. Base red: raw `x\u{202e}y (Access is denied. (os error 5))`. Head green. Mutation: `eprintln!("[publish] {}", shown_text(&e))` to `{e}`. Red at the assertion on the row's start.
T8 a_failed_verification_prints_a_bundles_text_without_its_hidden_characters. Base red: raw `/a\u{1b}[2Jb`. Head green. Mutation: `shown_text(&f.detail)` to `f.detail`, example rebuilt first. Red at `assert_eq!` on stderr.
T9 the_crs_row_prints_a_files_identifier_without_its_hidden_characters. Base red at the crs `assert_eq!` (raw `EP\u{1b}SG:2056`). Head green. Mutation a: `shown_text(ds.crs().identifier())` to `ds.crs().identifier()`, red at the crs assertion. Mutation b: geoparquet row prints `ds.geoparquet_version()` raw, red at that row's assertion. On the base the version row was never reached; its red is mutation b alone.

SECTION 5
- "T1, T2, T5 to T9 red before, all nine green after": held. "Every existing test green with no edit": held. No existing test body changed; one import line of publish_cli.rs did.
- "Does not change": shell, `one_line`, `shownText.ts`, SKP, exit codes, audit log file (T5 compares its bytes), prompt, columns line, approval, bundle, `open` row: no code of them touched, and the kernel's tests pass. The shell crate was not built.
- "The way is wrong if": a deliberate line break in a refusal, none known from F6 (I ran no new search); a program reading a name out of stderr, none seen in a partial grep of scripts, .github, frontends, renderer and kernel/tests (e2e publish.mjs only puts verify-bundle's stderr into an error message; kernel tests assert on it); T4 red before the change, no; in T1 a hidden character by a print not in 0.1, none.
- Build-stop conditions: none met.

SECTION 8
- Second list of the 79: none. `HIDDEN` in the test is five sample names.
- `shown_text` inside an error, `Display`, log reader, SKP or shell: none directly. To judge: `compose_published_columns` calls it, as 2.1 orders, and the shell's export calls that function. Its output is as before.
- Changed word, exit code or existing test: none.
- New test comparing with `shown_text`'s output: none; all literals (the tests ran on the base, where it does not exist).
- Prefix, message and line end cleaned as one: no; each call takes the message or value alone.
- `pub` without a product caller: none.

CHECKS
At 95df6386, logs in D:/wt-data/rf-0101/build/logs:
- example rebuild: exit 0 (example.log)
- `cargo fmt --all --check`: exit 0 (fmt.log)
- `cargo clippy --locked -p spatial-kernel --all-targets`: exit 0 (clippy.log). It prints warnings in renderer, engine, kernel and two old tests; none is on a line I wrote (the three nearest, in files I touched, blame to older commits).
- `cargo test --locked -p spatial-kernel --no-run`: exit 0 (test-build.log)
- `cargo test --locked -p spatial-kernel`, once: exit 0; 84 result lines, 684 passed, 0 failed, 60 ignored (test.log)
- the three new or extended targets: 16, 4 and 1 passed (green.log)
- verify-quotes on my 10 files: exit 0, 0 quotes to check. verify-test-claims: exit 0. verify-cites: exit 0. verify-mutation, a records check only: exit 0, 9 of 9 new tests named.
At f76b5aad only `cargo fmt --all --check` was run again (exit 0).

HOLDS (2027-01-01, UTC)
1: asked 08:08:00, begin 08:22:03, end 08:32:46. Base build, red run (exit 101 as expected). Floor held at first, after each build and last.
2: asked 08:33:45, begin 08:40:27, end 09:01:21. Green, mutations, checks; work and release exit 0. Floor held at every reading.

POSTURE
- docs/09, row R2 by name: changes nothing; a cleaned line of `--audit-show` differs only in what is printed, and the log file keeps the exact bytes.
- Data plane admission: changes nothing.
- What the page may call: changes nothing.

WHERE I LEFT THE FORM OR THE PAGE, AND WHY
1. A fourth commit after the holds: shown.rs's module doc said `shown_text` is called in nothing the shell reads, which is false through `compose_published_columns`. Comment lines only, so I did not run the whole test or clippy again; rustdoc was not run, and the new doc link's target is re-exported by `permission`.
2. Section 9 (b) says slice-host changes one printed row; it changes two (R6, R6b). The sentence's conclusion stands.
3. T6: the harness puts the log beside `--out`, so the folder with U+202E also holds the bundle.
4. Each mutation ran its whole test file, hence the extra reds listed.
5. The clippy command is my choice; the repository's checks run no clippy.
6. A script of mine first left out the `use` line in approval.rs; seen in the diff and added before any compile or commit.

NOT SHOWN
No real terminal was observed. macOS and Linux not run (T6 and T7 folder names included). The shell crate not built or tested. CI not run. KNOWN-LIMITATIONS.md not opened. The left-raw prints stay raw.

SELF-CHECK
Cross-module calls use the exported signatures (compiled and tested); each completion claim above points to a log or commit, with the head limit in item 1; the one new user-facing description (module doc, README row) matches the code at this head; each new test reached its intended assertion under its mutation. Model: claude-sonnet-5-6, no override. My context was summarized once during the run; the spawn's background note from the coordinator session I took as context only.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
