VERDICT: PASS WITH NOTES - the approval prompt's rows, at dae453bd, architect: display apart from decision yes; the human's words as approved and true yes; a document left untrue none by this diff (item 135 becomes untrue at the merge unless its words go in first); blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing
Reviewed: cut/the-approval-prompt-shows-its-hidden-characters @ dae453bdb838e3278003302c48499d492abf5a65

All of this is by reading. I ran, built and tested nothing. Test, fmt and clippy results are the worker's claims.

# The fourteen answers

**1. Display and decision: apart.**
- `boundary::execute` is not in the diff. It still fills the prompt's fields with the exact text.
- `ApprovalPrompt::render` cleans three texts as it prints. `approval::check` compares the trimmed answer with the exact `confirmation_phrase`. `ApprovalRefused` carries the exact phrase, and the intent record takes the exact destination and principal.
- No product caller of `shown_text` compares, records or logs the result. Besides `render`, they are `compose_published_columns` (a display line), `publish-bundle`, `slice-host` and `verify-bundle`.
- C2 pins the comparison and C1 pins the record.

**2. Owner of the two lines: `render`, rightly.**
- Its only product caller is `StdinApproval::respond`. `PreNamedApproval` and the shell's `ShellPickerApproval` ignore the prompt.
- No surface prints a prompt field without `render`. The shell's export builds its own texts, and for a refused approval it shows its own words, not the kernel's.

**3. The human's words: as approved, and true.**
- Both lines and both refusal sentences match ADV-2027-01-01-46, items 2 and 3. No placeholder mark is left, and no other prompt word changed.
- Mark in the parent alone: the count line only; true.
- Mark in the last name alone: both lines; true, since the path holds the last name too.
- Mark in both: both lines; true.
- White space at an edge, no hidden character: no line. The typed name is always refused, because `check` trims the answer and not the phrase. The new words promise no acceptance, so they stay true. An older clause does not: F4.

**4. Form 4.8 and 4.10: met.**
- No product message still calls the shown name exact. What remains is a test comment in `publish_cli.rs` (about what `check` compares, true) and a recorded-mutation comment in `permission/error.rs`.
- `PERMISSION-BOUNDARY.md`, docs/09, ADR-006, `kernel/README.md` and limitation 66 do not say that these rows print raw.

**5. The module doc's new sentence on a stale `--approve`.**
- As it stands: true in its intended sense, a changed parent in `--out`. The grant is `DestinationScope::exact` of the same `--out`, and the approval compares the last name only.
- With `--grant-destination`: the sentence does not apply, and its own condition says so. That grant is separate and does catch the change.
- With a link that changes: it claims nothing.
- It agrees with the table in `PERMISSION-BOUNDARY.md` (neither check catches it at the CLI). It belongs in this module doc, because the sentence before it would otherwise claim too much. One phrase can be misread: F1.

**6. `shown.rs`: every clause holds.** The three texts are cleaned in `render`, the columns line in `compose_published_columns`. The remaining rows are constants, hashes, numbers, or a `--name` limited to plain ASCII. The list of what is left raw matches the prints I found.

**7. `kernel/README.md`: correct.** Both pointers (P1, C1) name tests that exist. The form is listed and its file exists. "Last verified at" names the change commit, as neighbouring rows do. No required pointer is missing.

**8. The next pieces are not blocked.**
- Changed link: `boundary.rs` and `publish/mod.rs` are untouched and the fields stay exact. The approved words about the path given stay true if that piece writes to the resolved place. One gap between the two pieces: F5.
- Verifier that can panic: nothing of it is touched.

**9. Portability: no system-dependent product code.**
- The tests use a junction on Windows and a symlink elsewhere, and compare the row's end, so a resolved temp prefix on macOS does no harm.
- The link helper is one more copy of one that stands in several kernel tests. Acceptable here (ADV-2026-11-16-18 accepted a copy). The changed-link piece needs it again, so a shared one in `kernel/tests/support` is worth a small test-only piece. Not owed here.

**10. Size: inside the stop.** 232 lines in 5 files, against 350 and 6; the sixth is reserved for `KNOWN-LIMITATIONS.md`. No new `pub` item, type or second character list. I see nothing to remove.

**11. Item 135, clause by clause.**
Untrue after this build:
- The title's claim that the prompt prints the path as it is.
- The sentence on how Windows Terminal draws a marked folder: true only of the earlier prompt.
- The source comment's claim that `render` prints the path as it is.

Stays:
- The typed last name can be accepted and the bundle goes to that folder (row not read, or a difference outside the 79).
- The tool cannot undo it.
- `--approve` shows no prompt.
- `--grant-destination` refuses another folder before the prompt.
- The place is worked out before asking, and the audit record names that place.
- A link changed after that sends the bundle elsewhere, also with `--grant-destination`.
- The app's export does not use this prompt but has the same link case.

To be added, in the reviewer's words: what can still mislead. That is look-alike letters, invisible characters outside the 79, and two paths that differ only in which hidden character they hold.

**12. Section 8 and section 6.**

Section 8, no item is hit:
1. `check`, the phrase and `execute` are unchanged.
2. No second list and no new `pub`.
3. The three texts are cleaned separately.
4. The columns line, warning and instruction are unchanged.
5. Approved words only, no placeholder mark.
6. No new line when the count is zero (P4).
7. Expected texts are literals.
8. No existing test is edited, and no cleaning sits in an error, a `Display` or `execute`.

Section 6: no stop is met by reading. One condition is open, the CI results: F3.

**13. The human's three rules: kept.**
- Records named beside the button: no operation or control is added, and the prompt names its records as before.
- Scrolling never changes a closed control: no such control is touched.
- Opening a tool never moves the map: no tool or map code is touched.

**14. Posture.**
(a) docs/09: **changes**. What a person reads before approving an irreversible act changes when the path, grantor or name holds one of the 79 characters, and the refusal's words change for everyone who is refused. Both are in what the human approved: as wide as that, and no wider. No docs/09 line is owed, since it requires approval and a declared class but has no rule on how a prompt is displayed.
(b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. No data-plane, ticket or admission code is in the diff.
(c) What the page may call: **changes nothing**. No command, field or shell file is in the diff.

# Findings (none blocks)

**F1. Documentation. Fix before the merge; a comment alone, no re-gate.** `kernel/src/permission/approval.rs`, module doc. "A moved parent folder" can be read as a folder moved on disk, and that is caught: `resolve_destination` refuses a parent that no longer exists. Not the human's wording.
- OLD `nothing catches a moved parent folder.`
- NEW `nothing catches a change of the parent folder alone.`
- Clause check: the grant comes from the same `--out`, so it always matches; `check` compares the last name only; "alone" leaves out a changed last name, which the approval does catch.

**F2. Correctness, older than this piece and outside its diff.** `kernel/src/bin/publish-bundle.rs`, the comment at the `--approve` arm of `run`. It says a script that outlives a change of `--out` is refused. That is untrue when only the parent changed, and it contradicts this piece's new sentence and `PERMISSION-BOUNDARY.md`. It lies outside the form's six files. Proposed sense: a changed last name is refused; a change of the parent folder alone is not caught there.

**F3. Evidence. A condition before the merge request, not a fault in the code.** C1 and C2 make names with a direction mark, and the form's section 6 also relies on `the_audit_log_row_prints_its_path_without_hidden_characters`. All three must be read green by name in the branch's Windows, macOS and Linux CI jobs. I have not seen those results.

**F4. Correctness, older than this piece; not reworded by me.** `ApprovalRefused` in `permission/error.rs`, first clause: "the confirmation did not name the destination". This is untrue for a last name with white space at an edge, typed exactly, because the trimmed answer can never match. It fails on the safe side: nothing is published. The cure would be in `check`, or in words that are the human's.

**F5. Architecture, a gap between two pieces.** The changed-link draft says the `bundle` row without `shown_text` belongs with the prompt's rows. This piece leaves that row raw, and `shown.rs` says so. After the changed-link piece the row would print the real folder's name, which the person may never have typed. As drafted, neither piece takes it. It fits best in the changed-link piece, which is what makes that text new.

# For the advisor, in one place

1. Item 135: the reviewer's pair, ruled and entered on this branch with `main` taken in before the merge request (ADV-2027-01-01-51 item 4). Without it a limitation becomes untrue at the merge.
2. F1: apply the pair.
3. F2: which piece takes the older comment. I propose the changed-link piece or a documents batch.
4. F4: whether a name with white space at an edge gets a cure or a node.
5. F5: give the `bundle` row to the changed-link piece.
6. F3: the CI reading named in the merge check.

No ADR is missing, and no accepted ADR needs a note.

# What I did not establish

- Anything that needs a run: the tests, the mutations, the drawing in a terminal, the rustdoc link, fmt and clippy.
- Any CI result, and whether macOS and Linux accept the names in C1 and C2.
- Digests and byte sizes: my tools cannot compute them.
- ADR-017, ADR-019 and ADR-020 were not read whole. `kernel/README.md` was read through the diff, searches and parts.
- **A place beyond the order:** at the start I listed file names twice in the main checkout, `C:/dev/spatial-ide`, under `state/directives` and `state/consults`. I opened no file there. After that I stayed in the named places.

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
