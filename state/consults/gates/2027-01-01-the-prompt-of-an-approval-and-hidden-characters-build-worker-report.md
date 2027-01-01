BUILT. Head dae453bdb838e3278003302c48499d492abf5a65, 232 lines added plus removed (216 and 16), 5 files; status empty; not pushed.
REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-worker-report.md

Commits on cut/the-approval-prompt-shows-its-hidden-characters: 73bfa97bdc6f1ab69f7727fa0f2e5e8eeba8767e (tests), d7df11de9f1c751975d967e5452f6f383ea664fb (change), dae453bdb838e3278003302c48499d492abf5a65 (documents).

ONE QUESTION FOR YOU (a place beyond mine)
Section 6 asks that `the_audit_log_row_prints_its_path_without_hidden_characters` is green on every system in CI. I did not look: the place is the CI runs on GitHub of pull request 556 or of main. The checkout records the merge on the advisor's merge check, and no run list. The test is green here on Windows.

READ AGAIN AT THE BASE (no difference that changes the work)
- Section 0.1: render, the fields as boundary::execute fills them, the `--name` rule (run by preflight), the grantor from USERNAME, USER or LOGNAME, ShellPickerApproval ignores the prompt.
- shown_text is pub and writes one character for one; "Left raw" read as the form states.
- KNOWN-LIMITATIONS item 66 speaks of the columns line and stays true; no item on this prompt is there. The file is not changed.

ALREADY THERE AND USED
shown_text (kernel/src/shown.rs); nothing new in the product besides render's use of it. In the tests: publish_bundle, publish_bundle_with_stdin, workspace, fixture, style_file, viewer_dir. The junction helper stands in five other test files and not in tests/support; I copied it once more rather than change existing tests. Caller check: `prompt.render()` in StdinApproval is the one product caller; no new pub item.

BUILT (added plus removed; section 7's estimate)
- kernel/src/permission/approval.rs, 96 (150): render cleans the destination, grantor and name each by itself, counts the replaced characters of the path, adds the two lines; field docs; module doc's limit on a stale --approve; P1 to P4.
- kernel/tests/publish_cli.rs, 96 (145): C1, C2, helpers link_to and publish_to.
- kernel/src/permission/error.rs, 28 (24): the two sentences; P5.
- kernel/src/shown.rs, 6 (12): render joins the callers; the prompt's rows leave "Left raw".
- kernel/README.md, 6 (8): the boundary row gains P1 and C1, the forms list the form, "Last verified at" names them at d7df11de9.
- KNOWN-LIMITATIONS.md, 0 (6): free.

THE PROMPT AS THE PROGRAM NOW PRINTS IT (from logs/prompts.log; built program, empty stdin, no bundle made). Replaced by me: the two digests and the account name.
Mark in a parent folder:
```
── approval required ──────────────────────────────────────────────
operation      publish-static-bundle
class          3 (external side effect, ADR-006)
reversibility  irreversible
source         parcels  <digest left out>
style          <digest left out>
destination    \\?\D:\wt-data\prompt-0101\build\tmp\spatial-kernel-publish-cli-tests\prompt-parent-hidden\maps�x\again
               hidden characters in this path replaced by �: 1
grantor        os-user <account>   grant expires in 299s

Columns published: id, the geometry, and zone.

This cannot be undone. Nothing here can remove a published bundle.
Type the destination's name to approve, or anything else to refuse: again
> 
```
Mark in the last name, the rows that differ:
```
destination    \\?\D:\wt-data\prompt-0101\build\tmp\spatial-kernel-publish-cli-tests\prompt-name-hidden\again�x
               hidden characters in this path replaced by �: 1
               the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave
Type the destination's name to approve, or anything else to refuse: again�x
```
Its refusal: "... Refusal is the default on anything that is not the last name in the destination's path, `again�x` — a class-3 side effect never proceeds on silence".

TESTS (base = tests on the unchanged code; all seven ok at the change and in the whole run at the head). Each mutation applied alone at dae453bdb, seen red, put back by the exact old text, `git diff` empty after each.
- P1 a_parent_folders_hidden_characters_are_replaced_and_counted. Base FAILED, the whole-prompt assert_eq (row raw). (a) render's argument `destination` to `self.destination_display`: FAILED there (P2 too). (b) `if name != self.confirmation_phrase` to `if hidden > 0`: FAILED there.
- P2 a_hidden_character_in_the_name_to_type_is_replaced_and_said. Base FAILED, assert_eq. Argument `name` to `self.confirmation_phrase`: FAILED there.
- P3 the_grantors_row_is_printed_without_its_hidden_characters. Base FAILED, assert_eq. `shown_text(&self.grantor)` to `&self.grantor`: FAILED there.
- P4 a_prompt_without_hidden_characters_is_as_it_was. Base ok. (a) `if hidden > 0` to `if hidden < usize::MAX`: FAILED, assert_eq (P3 too). (b) the count to `destination.matches('\u{fffd}').count()`: FAILED, assert_eq.
- P5 a_refused_approval_names_the_last_name_and_never_calls_it_exact. Base FAILED, first assert_eq ("Expected exactly"). (a) "Expected exactly" put back: FAILED, first assert_eq. (b) "the exact phrase" put back: FAILED, second.
- C1 the_prompt_shows_a_parent_folders_hidden_character_and_the_plain_name_approves. Base FAILED at `rows[at].ends_with(&end)` (the row held the raw mark). boundary.rs `destination_display` filled with shown_text of the text: FAILED at the assert_eq of the row under the destination (it found the grantor row).
- C2 a_name_with_a_hidden_character_is_refused_as_shown_and_approved_as_given. Base FAILED at the name row. check compares with `shown_text(&prompt.confirmation_phrase)`: FAILED, "bundle�x\n" approved.

SECTION 6
- Predicted: held. Base 4 red in the lib filter and 2 in publish_cli, P4 ok; all seven green after; no existing test edited.
- Does not change: check, trim, grant, records, other refusals' words, exit codes, stdout, columns line, --approve, app, SKP, bundle: no code for any of them is in the diff.
- Read again at the base: as above; the CI reading is open.
- Stops: nothing newly approved and check unchanged; the answer is (b); no existing test edit; nothing in protocol, engine, shell, a manifest or a lock file; no test called red was green, P4 was green, no mutation stayed green; Windows takes the names of C1 and C2 (macOS and Linux not run); no second printer of render; 232 of 350 lines, 5 of 6 files.
- The way is wrong if: not met in P1 to P4, C1, C2.

SECTION 8
1 check, confirmation_phrase, execute's fields: unchanged. 2 no second list, no pub item. 3 three texts cleaned, not the prompt. 4 columns line, warning, instruction: bytes unchanged. 5 only the approved words; no "P6 placeholder" in the code. 6 none (P4). 7 expected texts are literals; `whole` is a literal template in the test. 8 no existing test edited; no shown_text in an error, Display or execute.

CHECKS
- `cargo fmt --all --check`: exit 0 (head-fmt.log, empty).
- `cargo clippy --locked -p spatial-kernel --all-targets`: exit 0; its warnings are in files this piece does not change (head-clippy.log).
- `cargo test --locked -p spatial-kernel`, whole, once: exit 0; 691 passed, 0 failed, 60 ignored, 84 result lines (head-test.log).
- Change run: lib filter 14 passed, publish_cli 18 passed (change-lib.log, change-cli.log). Base: 10 passed 4 failed, 16 passed 2 failed.
- libduckdb-sys was compiled in no build of mine, so there is no CXX line to show.
- verify-quotes --show-cites on the five files: exit 0, PASS, 0 quotes checked.
- numstat three-dot from 3c097753b: 232 lines, 5 files (172 after the tests, 220 after the change).
Logs: D:/wt-data/prompt-0101/build/logs, each under 2 MB.

HOLDS
One: asked 12:44:23Z, begun 12:53:15Z, ended 13:13:28Z (2027-01-01), asked for 60 minutes. The floor held at every reading: first, after every build (base, change, ten mutations, clippy, head), after the whole test run, after the prompts, and last.

POSTURE
docs/09: changes what a person reads before an act that cannot be undone, where a path, grantor or name holds one of the 79, and the refusal's words; who may publish, what is accepted and what is logged do not change. Data plane admission: changes nothing. What the page may call: changes nothing.

WHERE I LEFT THE FORM OR THE ORDER
- The order's off-limits line covers folders under a profile: I wrote and ran five small edit scripts in the session scratchpad the harness gave me, which is under one. They are left there. Nothing else of mine went there by my choice.
- While the hold waited I read the start of my own hold log once, which told me nothing I needed.
- The three commits were made by the work script inside the hold, each only after its readings matched and under the ceiling; the messages were written and read before. The tests commit followed the base run.
- Field docs: 4.7 has all three say that render "replaces and counts". render counts only in the path, so the name's doc says it "says that there is one" and the grantor's "with no line of its own".
- C2 also asserts that the refusal is the approval's, and that both approved bundles have a manifest. Each test carries a one-line RECORDED MUTATION comment in the neighbours' expected-failure form.
- I ran the built program twice (prompts.mjs in my folder) to copy the prompts.
- Commit messages carry a Claude-Session line before the Co-Authored-By line; `-s` put the sign-off after both.

NOT SHOWN
How any terminal draws it (the tests read bytes); macOS and Linux; CI; rustdoc (the new doc link's target is exported, not built); the operator's own sight of the prompt.

Worker facts: model claude-sonnet-5-6, no override known to me, no context handoff. Nothing of mine runs; the hold is released.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
