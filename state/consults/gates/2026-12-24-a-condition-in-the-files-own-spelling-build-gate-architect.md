VERDICT: FAIL — a condition in the file's own spelling at 48bd432e2, architect: beyond the approved piece nothing; conditions answered otherwise than at BASE 0; the walk still takes its columns from the shown names alone yes; untrue clauses: the strings 0, item 109 1, the note 0, the row 0; sights clear; blocking findings 1; posture (a) unchanged (b) unchanged (c) unchanged

Reviewed: `cut/a-condition-in-the-files-own-spelling @ 48bd432e2352d6e8f971f54ca081f52ad7e10bfd`, against main at `588832631382dbd18440021b4c3a351e96af877d`.

The FAIL is for the words of one sentence of KNOWN-LIMITATIONS item 109. The code's Correctness and Evidence are closed. The sentence is the advisor's wording, not the human's. Exact replacement words are in F1; they need no re-gate (`governance/AUTONOMY.md` section 31).

I read and searched only. I ran no test, build or script, and I changed nothing. Results of test runs and mutations named below are the worker's own account.

## 1. What the range changes beyond the approved piece

Nothing. There are three commits and 11 files: 359 lines added and 16 removed, 375 in all (counted from the numstat).

| Group (form, section 7) | Changed | Ceiling |
|---|---|---|
| Product: `engine/src/predicate.rs`, `engine/src/dataset.rs` (doc comments only), `kernel/src/skp.rs` | 58 | 70 |
| Tests | 309 | 300 |
| Documents | 8 | 35 |
| Total | 375 | 405 |

There is no new `pub` function, command, error code, wire field, literal or permission. Nothing under `protocol/`, `capabilities/` or the shell's sources changed.

The worker's three points:
- **Tests row, 309 of 300.** A section 7 overrun, to be recorded as class 8 (D5). It is not a stop: the total and the product row are inside their ceilings.
- **M5 and M7 made as refusing lookups.** Sound. In this design an own-name hit can only refuse, so a lookup that did nothing could not be seen. Both keep the places the form gives them: before the shown names, and before the ambiguity rule. By the report both turned named tests red. The closing amendment should name this in one line. No finding.
- **Part AM's opening, "the one row".** Untrue now that there are two rows (D1).

## 2. The order of the checks

`namespace_admit` in `engine/src/predicate.rs` asks, for each name in the condition:
1. Is it the ambiguous identity name (`identity_alias_ambiguity`)?
2. Is it the geometry column?
3. Is it a shown name?
4. Only when no shown name matches: is it a column's own name in the file, compared exactly?

Step 4 always returns an error, and that name already returned the same variant and code at BASE. The map handed to the later stages is built from `file_schema()` before the loop, and `name_in_file` never enters it. So no condition admitted at BASE is refused now, none refused at BASE is admitted, and none reads another column. Only the message changes. Conditions answered otherwise: 0.

## 3. The boundary

- **One list.** The own names come from `Dataset::name_in_file`, made once at the open. No second list or second reading of the footer exists.
- **`read_under` stays in the engine.** `filter_error_of` in `kernel/src/skp.rs` drops it and sends `column` alone.
- **No outside caller depends on it.** `AdmittedPredicate::admit` has two product callers, `viewport_query` and `record_step`; both go through the same mapping.
- **The shell does not read the text.** No product code branches on the message or compares it. `isSessionEndedRefusal` matches the code. The e2e suites use a name no file holds.
- **The seam rule is met.** K1 in `kernel/tests/name_in_file_skp.rs` goes from a real file through `SkpHost::viewport_query` to the code, the message and the one field. `read_under` has a product caller, `Display`.

## 4. The message as an output

- **New information:** none for the page. `describe` already gives each column's `name` and `name_in_file`.
- **Bound:** the typed name twice (each at most 4,096 bytes) and at most three shown names. The code does not bound the length of a shown name; section 7 of the form declares this. The whole list is built in memory, bounded by the file's column count, and three are printed.
- **Drawn as text everywhere.** `RefusalBlock` serves the filter panel, the filter cards, the command bar, the console and the Table tab. `ConditionView` serves the map's strip and the Problems tab. Each puts the message in as a React text child. Product code has no `innerHTML` and no `dangerouslySetInnerHTML`; the three hits are tests.
- **Session log:** `tile-stream-mint-refused` logs the code and fields. `filter-recovery-failed` can log the message when a saved filter is refused after a reopen. It goes through `append_redacted`; I did not read that function's body.

## 5. Clause tables

**The strings F-1, F-2, F-3**

| Case | What `Display` gives | True |
|---|---|---|
| No column has that own name | today's words, unchanged | yes |
| One column | F-1: the typed name and its one shown name | yes |
| Two or three | F-2: every shown name, no F-3 | yes |
| More than three | F-2 with the first three, then F-3 with the number left (T2: five columns, 2 more) | yes |

The claim that the column is read under the other name follows from the pairing by position at the open. Names holding U+0000 are compared whole, so F-1 is not given falsely there.

**KNOWN-LIMITATIONS item 109**

| Text | Checked against | True |
|---|---|---|
| (a) the refusal gives both names, at most three columns, and how many more | `Display`, `MAX_READ_UNDER_SHOWN` | yes |
| (b) a message that refuses a condition for any other reason gives the shown or typed name alone | the other `FilterError` arms | yes |
| (b) a message that refuses a field | not touched by the range | yes |
| (c) 1, the condition can be refused or can read another column | order of the checks | yes |
| (c) 2, no column shown under that name and no other fault: the refusal says the shown names | the `None` arm | yes |
| (c) 3, another column is shown under that name: taken as that column's, and no message says so | `identity_alias_ambiguity`, and T4 | **no, see F1** |
| The added comment | the range | yes |

The rest of item 109, item 53 and item 85: no sentence became untrue. The refusal item 85 quotes is for a column that came from a folder name, which the file does not hold.

**The SKP-V0 note.** Every clause is true: same code, same field, only the message's text differs, the order of the checks is kept, and no literal changes. **Place:** at the end of section 7.5, after the note of 2026-11-05 and before section 7.6. That is still after the table, as ruled. It keeps the paragraph on the ambiguous `id` beside its table and the notes in date order.

**The empty-name sentence.** True. By the worker's R1, an empty quoted name does not parse. By the code, a parse failure ends in `structural_admit`, before any name is looked up. It may go in, and it closes the words in F1.

**The operator's row, AM2.** No clause is wrong. Its first step does not fit where AM1 ends, so I give the row whole in D2.

**`engine/README.md`, Filter admission row.** Its new pin is true. Its "Last verified at" line has no stamp for it (D3).

## 6. What else became untrue

Only the places in D1 to D4. My searches:
- **Terms:** `not a column this dataset`, `does not carry`, `no such column`, `filter_unknown_column`, `names no column`, `UnknownColumn`, `name_in_file`, `file's own name`.
- **Places:** `KNOWN-LIMITATIONS.md`, `protocol/skp/SKP-V0.md`, `docs/adr/`, the READMEs, the walkthrough, the shell's sources and suites, the engine and the kernel.

Results:
- ADR-021, docs/01 and docs/09 hold nothing newly untrue. ADR-023's note of 2026-12-23, that no request takes `name_in_file`, stays true. No ADR note is owed.
- The skp/0.20 entry in SKP-V0 speaks of that version and stays.
- "Field for field" in section 7.5 and in `FilterError`'s doc was already loosened at BASE by `by_row_position`. No finding.

## 7. Section 8, sights 1 to 8

1. The own-name branch only refuses: clear.
2. The order is kept: clear (M5, M7, T4).
3. No new variant, code, field or literal: clear. `FilterError` still has eleven variants.
4. The comparison is exact: clear (M2, T3).
5. Today's words are kept where no own name matches: clear.
6. The bound of three is there: clear (M4).
7. The strings are the ruled ones and give no advice: clear.
8. No new statement and no new `pub` function: clear.

## 8. The pieces beside it

I read parts of two forms by search: two geo keys that differ, and dates shown step 1. I did not read a form for filtering on dates.

**Two geo keys that differ**
- `engine/src/dataset.rs`: `names_in_file` in `open_inner`. A new early return or a second `Dataset` construction must keep the list paired by position.
- `kernel/src/skp.rs`: `filter_error_of` and the `describe` rows. Keep the `..`.
- `protocol/skp/SKP-V0.md`: that piece takes a new literal. This note's "no literal change" is about this piece only and stays beside it.
- `KNOWN-LIMITATIONS.md` and `engine/README.md`: long single lines conflict openly and must be merged by hand.

**Dates**
- `engine/src/predicate.rs`: step 1 adds an arm in `filterable_column_type`, which runs for shown names. It must not move ahead of the shown-name find in `namespace_admit`; git would not show that as a conflict.
- A new constructor of `UnknownColumn` without `read_under` fails the build, which is safe.
- If a later step adds a `FilterError` variant, "eleven" becomes untrue. If it admits a date literal or call, `walk_expr` must still collect the column names inside it.
- Item 109's "for any other reason" must hold for each new refusal.

## 9. The human's three rules of 2026-12-17, in my own words

- **Operations act, and are not only described:** no operation or button changes.
- **Controls stay as they are while the user scrolls:** no control changes.
- **Opening a tool does not move the map:** no layout changes.

No shell source file is in the range, so none is touched. A longer message sits in the refusal area, which already has a height limit and scrolls.

## 10. Posture

Posture (a): unchanged. The construct allowlist is untouched, and the condition's text is never rewritten.

Posture (b): unchanged. The refusal still comes before any lease or ticket.

Posture (c): unchanged. No command, capability or request member is new.

## Findings

**F1. Correctness. BLOCKS. `KNOWN-LIMITATIONS.md`, item 109, ruling item 3(c), third sentence.**

The sentence, byte-copied: "If another column is shown under that name, the name is taken as that column's and no message says so."

- **Where it is untrue:** a file where one column is shown as `id` and a second column is also `id` in the file, read as `id_1`. If another column is declared as the identity, or the file is opened by row position, `id = 1` is refused as ambiguous. The name is not taken as the shown column's, and a message does speak.
- **Shown by:** this piece's own test `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id` in `engine/tests/name_in_file.rs`, and `identity_alias_ambiguity` in `engine/src/predicate.rs`.
- **Reach:** ordinary use. When the first `id` cannot serve, the app itself offers both choices. BASE said only that the condition can be refused or can read another column, so the flat sentence is new.

Replace the whole of 3(c) with:

> A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. If another column is shown under that name, the name is taken as that column's and no message says so, except in one case. If a column is shown as `id`, and another column was declared as the identity or the file was opened by row position, a condition that names `id` and has no other fault is refused as ambiguous. A column whose name in the file is empty cannot be named by that name in a condition.

| New clause | Code |
|---|---|
| a column is shown as `id` | the `Mapped` arm looks for it in `file_schema()`; the session arm needs `set_aside_column()` |
| another column was declared as the identity | `IdSource::Mapped` with a column other than `id` |
| the file was opened by row position | `IdSource::SessionOrdinal` with the file's `id` set aside |
| has no other fault | a parse or structure fault, or another bad name, can be reported first |
| is refused as ambiguous | `IdentityAliasAmbiguous`, the first check for each name |
| an empty name cannot be named | `structural_admit`: an empty quoted name does not parse |

The advisor fences the paragraph again with its new bytes and hash.

**D1. Documentation. Does not block; fix before the merge. `frontends/shell/MANUAL-WALKTHROUGH.md`, Part AM.** Three places speak of one row or one form.

Opening, whole:

> This Part is two rows, with a blank result log: AM1, of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §3 and §4 (End to end), and AM2, of `governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md` §9. **No duration appears in the rows or their expected outcomes** (`docs/08_Testing.md`; ADR-018). AM1 is the worker's wording, for the custodian, and not the human's or the advisor's; AM2 was drafted by a worker and fenced by the advisor, and is not the human's. This Part is run on Windows.

"Before AM1", first sentence, whole:

> **Before AM1:** read §11 of each of the two forms, the last amendment first, and record the number of the last amendment you read in each.

Result log, two lines:

> Fill in after running AM1 and AM2 (the Part AM). Put each answer under its line as whole fenced lines.

> - **Last amendment read, for each form (its number):**

**D2. Documentation. Does not block; fix before the merge. The same Part, row AM2.** AM1 ends with `names-long.parquet` open, but AM2 begins as if the seam file were still open. The refusal area also shows the field. The row whole:

> | AM2 | Open `names-seam.parquet` again, type the condition `CELL = 1` into the filter panel and click **Apply**. Read the refusal: its code and its message. | The refusal region shows the code `skp.filter_unknown_column` and the message (verbatim) `` refused: the file holds `CELL`, but that column is read under the name `CELL_1`, so a condition that names `CELL` does not read it ``. Under the message it shows the field `column` with the value `CELL`. **Watch:** the message names the column the file holds, `CELL`, and the name the app reads it under, `CELL_1`, and no other name. **The finding:** the message of a column that does not exist, `` refused: `CELL` is not a column this dataset carries ``, in its place, or any other name in the message; record what you saw, and stop. |

**D3. Documentation. Does not block; fix before the merge. `engine/README.md`, "Last verified at".** Earlier pieces stamp their new pins there; this one does not. Add at the end of that list:

> ; the Filter admission row's test on a condition in the file's own spelling, at 48bd432e2

**D4. Documentation. Does not block; fix before the merge. `engine/tests/name_in_file.rs`, doc comment of `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`.** The bracket ends "these three tests were the red ones". It does not say which three, and by the worker's report M5 turned two red and M7 three. Replace the bracket with:

> (the whole of the engine's tests were run for both: M5 turned red this test and `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names`; M7 those two and `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id`)

This is a comment only.

**D5. Documentation. Does not block; fix before the merge. The form, section 11.** It has no amendment yet. The closing amendment records the tests row as class 8. Its first line carries the words `budget overrun, §7 not edited`, then the declared 300, the final figure at a named commit by section 7's own counting command, and the reason. The section 7 line is not edited. F1 and D1 to D4 change the counts, so the figure is taken after them.

**Note, not a finding.** The worker reports that `verify-quotes` ended with exit 1 on 20 lines, none of them changed by this range. I could not check that by reading; it is for the reviewer to repeat.

## For the advisor, in one place

1. F1: the new words of item 109's paragraph, with the empty-name sentence, and the paragraph's new bytes and hash.
2. D2: row AM2 whole, since the advisor fenced it. D1: Part AM's opening.
3. The SKP-V0 note: its place at the end of section 7.5.
4. D5: the tests row as class 8 in the closing amendment.

## Files read

At HEAD, under `D:/wt/ownspell-build-1224/`, unless said otherwise.

**Whole**
- The diff, numstat, log and worker report in `D:/wt-data/ownspell-bgate-1224/a/`.
- The form, the ruling and both form gates.
- ADR-021, docs/01 and docs/09.
- In the shell: `FilterPanel.tsx`, `ClauseCards.tsx`, `RefusalBlock.tsx`, `ConditionView.tsx`, `formatRefusal.ts`, `shownText.ts`, `log.ts`.

**In part, by symbol or search**
- `engine/src/predicate.rs`, `engine/src/dataset.rs`, `engine/src/addressability.rs`, `engine/src/fixture.rs`.
- `engine/tests/name_in_file.rs`, `engine/tests/b1_projection_hostile_names.rs`.
- `kernel/src/skp.rs`, `kernel/src/session_history.rs`, `kernel/tests/name_in_file_skp.rs` (through the diff).
- `App.tsx`, `CommandBar.tsx`, `recorder.ts`, `AdmissionPanel.tsx`, `RowPositionChoice.tsx`, `styles.css`, `commands.rs`.
- `KNOWN-LIMITATIONS.md` items 53, 85 and 109; the walkthrough's Part AM; `engine/README.md`; `kernel/README.md`.
- `protocol/skp/SKP-V0.md` sections 7.4 to 7.7 and the skp/0.20 entry.
- ADR-015, ADR-016, ADR-019, ADR-020 and ADR-023.
- In `D:/wt/read-main-58883263/`: the Round 25 additions of `docs/PREREGISTRATION-TEMPLATE.md`, and the two forms named in answer 8.

**Not read:** the reviewer's build report; the worker's run logs; `append_redacted` in the session log's writer; docs/02, docs/04 and docs/10; any form for filtering on dates. One search in the main worktree stopped at its time limit; it was only to find the two forms of answer 8, which I then found by name.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (18417 bytes, sha256 7d6f7668f103ba3305c76b265a6abe311a931d1429fe5141d724fab744fbaede). The one blocking finding is a sentence of limitation item 109 that the advisor ruled; the code is as the form orders. The words wait for the reviewer's build gate, and both go to the advisor together.*
