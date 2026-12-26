VERDICT: PASS WITH NOTES — a condition in the file's own spelling, the last words, narrow read, architect, at 63b164b4e: the FAIL of the build gate closed yes; clauses of item 109 true 18 of 19 (the one untrue clause stands on main already and is not of this range); row AM2 as the app yes; the note true yes; lines nobody named 0; pairs 2, blocking 0; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/a-condition-in-the-files-own-spelling @ 63b164b4e39fd1c9168d3ccc1a983c364317c53b

I read and searched only. I ran nothing and changed nothing. Test runs, hashes and byte counts named here are the worker's or the reviewer's account.

# What blocks

Nothing. The sentence that my build gate failed (its finding F1) is replaced by the ruled words of ADV-2026-12-24-57 item 2, and every clause of the replacement is true at the head.

**For the advisor: one older sentence of item 109 is untrue in a case that ordinary use reaches (N1).**
- It stands word for word on main at c2c7bb365. This range neither wrote it nor made it untrue.
- In kind it is a Correctness finding on main, and holding this merge would not remove it there. So it does not hold this verdict.
- My earlier gates missed it. Pair P1 mends it.

# 1. Item 109's paragraph, clause by clause

"Table" means my build gate's table or the names piece's build-gate table is taken, because words and code are the same. "New" means read anew at the head.

| # | Clause | True | Shown by |
|---|---|---|---|
| 1 | In a file that opens the names all differ; equal names, names differing in case and empty names are renamed | yes | table |
| 2 | Not every such file opens; item 53 says when | yes | table; `check_geometry_column`, `judge_covering` |
| 3 | The file with an empty third name and `C2` is refused, with the database's message | yes | table |
| 4 | `name`, `name`, `name_1` | yes | table |
| 5 | The six places; a long head cut; 20 columns and how many more | yes | table; `RENAMED_LINE_MAX` is still 20 |
| 6 | The refusal of a condition by the file's own name gives both names, at most three, and how many more | yes | new: `Display` of `UnknownColumn`, `MAX_READ_UNDER_SHOWN`; T1, T2 |
| 7 | "Other places give the shown name alone, or the name as it was typed." | **no, one place left out** | new: N1 |
| 8 | The places listed after "Among them are" | yes | table; the split into a condition for any other reason and a field is right |
| 9 | The Columns published line | yes | table |
| 10 | A published bundle carries the shown name | yes | table |
| 11 | Fields inside a struct | yes | table |
| 12 | A filter, a style, a declaration and a project go by the shown name | yes | table |
| 13 | Such a condition can be refused, or can read another column | yes | new: `namespace_admit` |
| 14 | No column shown under that name and no other fault: the refusal says the shown name or names | yes | new: the `None` arm; T1, T2. Above three names it is read with clause 6 |
| 15 | Another column is shown under that name: taken as that column's, no message says so, except in one case | yes | new: see below |
| 16 | The case of `id`: refused as ambiguous | yes | new: see below |
| 17 | An empty name cannot be named in a condition | yes | new: see below |
| 18 | A rewritten file and a saved project | yes | table |
| 19 | `ID` before `id`, and the Source section | yes | table |

**The new end:**
- **Clause 15.** The find of the shown name comes before the look at the file's own names. Where the shown column is the geometry or has a type that cannot be filtered, a refusal does speak. It speaks of the shown column and does not say that the file calls another column so. The one exception is `identity_alias_ambiguity`, which is asked first for each name.
- **Clause 16, "another column was declared as the identity".** This is the `Mapped` arm with a column other than `id`, and a field shown as `id`. T4 shows it.
- **Clause 16, "or the file was opened by row position".**
  - A file that shows an `id` reaches the session tier only through `set_aside_outcome`, so `set_aside_column` is then always present.
  - Shown by `a_predicate_naming_id_on_a_set_aside_open_is_refused_as_ambiguous` in `engine/tests/text_id_set_aside_session_tier.rs`.
  - Where `id` is shown only as `id_1`, no column is shown as `id`. Clause 14 then holds.
- **Clause 16, "has no other fault".** This is needed: a fault of form, or a bad name standing earlier, is reported first.
- **Clause 17.** `structural_admit` ends in a parse failure before any name is looked up. By the worker's run R1 and the reviewer's probe, an empty quoted name does not parse.

**N1. Clause 7.**
- **Steps in the app:** open a file without `id` that holds the integer columns `key` and `Key`. Under Declare an identity column, type `Key` in the free text and submit.
- **What the app shows:** `admit_identity` answers through `held_but_read_under`, and `RefusalBlock` shows it. The detail says that the file holds `Key`, but that column is read under the name `Key_1` (paraphrase). So this message gives both names.
- **Shown by:** `a_declared_name_read_under_another_name_is_refused_with_that_name` in `engine/tests/own_row_number_column.rs`; `IdentityDeclarationForm`; `AdmissionPanel`.
- **The harm is small:** the item says the app tells less than it does.
- **For a source comment, not the text:** the refusals of item 53 also give both names, but for files that do not open. So does the refusal to set aside `id`, which the shell reaches only when the file or the project changed in between.

# 2. The walkthrough's Part AM

- **Opening: true.** Two rows; section 3 and section 4 for AM1, and section 9 of this form for AM2, are the right places. The authorship clause agrees with the record.
- **"Before AM1": true.** Section 11 is the amendments in both forms. This form's section 11 still says "None." on main; the closing amendment is owed, and the operator will need it.
- **Log lines: true.** One new line stands for AM2, and the amendment line asks for each form.
- **AM2, in the row's order:**

| What the row says | Shown by |
|---|---|
| AM1 ends with the long-names file open, so the seam file is opened again | row AM1 |
| The filter panel starts empty on that open | the `FilterPanel` key on the dataset in `App.tsx` |
| Layer tab, Filter section, Apply | `contributions.ts`, `FilterPanel` |
| A refusal region below the filter's controls | `FilterPanel`: `filter-refusal` comes after `filter-controls` |
| Code, then message, then the field `column` with `CELL` | `RefusalBlock`, in that order |
| No line beyond these | `refusalGuidance` gives nothing for this code |
| The message word for word, and `column` as the only field | F-1; K1 in `kernel/tests/name_in_file_skp.rs`, on the same seam file |

The app was not run for this read.

- **The Parts after it.** Main brought two, AN and AO. No number, fixture or row clashes with AM. Neither speaks of this refusal, and AM's log ends before AN begins.

# 3. engine/README.md

- **The bracket: true.** "That name" is the file's own name. In `name`, `name`, `name_1` the condition on `name_1` is admitted, and the bracket now leaves that case out.
- **The end of the "Last verified at" list: true.** T1 exists at 48bd432e2, and main's stamp for `other_geo_keys` stands before it unchanged.

# 4. The dated note in SKP-V0

**Place: right.** It is the last note of section 7.5, after the one of 2026-11-05 and before section 7.6. It carries the date of the words commit.

| Clause | True | Shown by |
|---|---|---|
| The file holds a column of the name in `column`, read under another name | yes | the `None` arm; exact comparison |
| The name, or at most three of them and how many more | yes | `Display`; T2 |
| Code, field and every other message unchanged | yes | `filter_error_of`; K1; T3 |
| The pairs are in `name_in_file` of `describe`'s `schema` | yes | `describe_dataset` in `kernel/src/skp.rs` |
| "no literal change" | yes | the range against main touches only this note under `protocol/` |

The literal at the head is `skp/0.21`, and it is main's. The entries for `skp/0.20` and `skp/0.21` say "no message" of those versions only, so the note does not contradict them.

# 5. The comment on M5 and M7

**True by both gates' reports.**
- In the worker's recorded runs M5 turned two tests red and M7 three, and the comment names exactly those.
- In the reviewer's own runs the test with several columns stayed green under both, because its lookup returned the whole list. The reviewer's addendum says that its D3 is unaffected.
- T2's own comment already gives the cause: the worker's lookup gave one name.

# 6. Nothing else changed

**The words commit, line by line:**

| File | Lines | Named by |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | item 109's paragraph | ruling 57, item 2 |
| `engine/README.md` | the bracket; the stamp | items 3 and 5 |
| `engine/tests/name_in_file.rs` | one comment line | item 5 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | opening, "Before AM1", AM2, two log lines | item 4 |
| `protocol/skp/SKP-V0.md` | the note and its empty line | item 6; ruling 13, item 4 |

**The merge of main:**
- The two piece diffs show the same product and test hunks. The one changed test line is the comment above.
- `engine/src/predicate.rs`, `engine/tests/b1_projection_hostile_names.rs`, `engine/tests/predicate_admission.rs`, `engine/tests/text_id_set_aside_session_tier.rs` and `kernel/tests/name_in_file_skp.rs` have the same blob ids on both sides in both diffs. So main did not touch them.
- The conflict in the walkthrough is resolved rightly: AM2's log line, then main's Part AN.

**Did either side make the other untrue? No.**
- **Callers of the admission:** still two in the product, `build_viewport_query` in `kernel/src/skp.rs` and `kernel/src/session_history.rs`. The one in `publish.rs` is a test.
- **Readers of `name_in_file`:** `describe_dataset` and `namespace_admit`, as its doc comment says.
- **Construction:** `names_in_file` is filled at one place, and `other_geo_keys_of` does not disturb the pairing.
- **Texts on the stages:** SKP-V0 section 7.6, ADR-021 and docs/02 name three stages, which stays true.
- **The new `geo` keys row** draws names of facts, never a column's name. Item 109 needs no word on it.

**Size:** 387 lines in 12 files: product 58, tests 309, documents 20. The ceilings are 405 lines and 12 files. Only the tests row is over its ceiling, as before (class 8, owed in the closing amendment).

# 7. Posture

- (a) docs/09: changes nothing. The construct allowlist is untouched, and the last words change no code.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The refusal still comes before any lease or ticket.
- (c) What the page may call, and `capabilities/`: changes nothing. No command, request member or capabilities file is in the range.

# The pairs

By search, each Old stands once in `KNOWN-LIMITATIONS.md`. None of these words is the human's.

**P1. Does not block. Item 109, clause 7 (N1).** The advisor decides whether it goes into this pull request or to a node. If it is taken here, the paragraph needs a new fence.

Old:
```
for at most three columns, and says how many more there are. Other places give
```
New:
```
for at most three columns, and says how many more there are. The message that refuses an identity declaration because it uses the file's own name gives both names too. Other places give
```

| New clause | Code |
|---|---|
| refuses an identity declaration because it uses the file's own name | `admit_identity`: the `Mapped` arm where no column is shown under the name and `read_under` finds one in the file |
| gives both names too | `held_but_read_under`, both `Declared` forms |

**P2. Documentation; fix before the merge. Item 109's comment, last sentence.** The end of the paragraph was ruled again in ADV-2026-12-24-57, and the comment names the older ruling alone.

Old:
```
were ruled in ADV-2026-12-24-13. -->
```
New:
```
were ruled in ADV-2026-12-24-13, and as they stand now in ADV-2026-12-24-57. -->
```

**Still owed, no new finding:** the closing amendment of ruling 57 item 7, with the tests row at 309. The worker did not record the exit code of `verify-cites`, only its PASS line; the merge check should take it from CI.

# Files read

**Whole**
- In `D:/wt-data/ownspell-narrow-1224/a/`: all eight files.
- In `D:/wt/read-main-c2c7bb36/`: the form, both build gates and the reviewer's addendum.
- At the head, under `D:/wt/ownspell-build-1224/frontends/shell/src/`: `admission/RefusalBlock.tsx`, `admission/formatRefusal.ts`, `admission/IdentityDeclarationForm.tsx`.

**In part, at the head, under `D:/wt/ownspell-build-1224/`**
- `engine/src/predicate.rs`, `engine/src/dataset.rs`, `engine/src/identity.rs`, `engine/src/error.rs`, `engine/src/fixture.rs`.
- `engine/tests/own_row_number_column.rs`, `kernel/src/skp.rs`, `protocol/skp/SKP-V0.md`.
- `KNOWN-LIMITATIONS.md` items 53, 108 and 109; the walkthrough's Parts AL to AO.
- `filter/FilterPanel.tsx`, `App.tsx`, `admission/AdmissionPanel.tsx`.
- By search: `engine/README.md`, `kernel/README.md`, `docs/`, `layout/contributions.ts`, `attributes/fileName.ts`.

**In part, on main:** the names piece's build gate by the architect and its narrow read by the reviewer.

# Not read

- The worker's run logs.
- The fences' hashes and the byte counts, which I did not recompute. I compared the words by eye against the rulings' fences.
- ADR-019, ADR-020 and docs/09 anew. The posture lines rest on the diff and on my build gate.
- Item 109's older clauses anew in the code, except where the table says "new".

# Departures

- I searched the gates folder on main for the names piece's reports, to learn whether N1 was already known. It is not named there.
- Some search lines came back shortened by the tool. Where one mattered, I read the place itself.

REPORT PATH: state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-last-words-narrow-read-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (14035 bytes, sha256 eaf11eda2e7e7dd52c41d90551c0d2a6c73b40bf2f92116b63d21073ded48e23). It closes the FAIL of the architect's build gate. Its two pairs of words are with the advisor.*
