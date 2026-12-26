# A condition in the file's own spelling is refused with the name the column is read under: full preregistration

**Path:** governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md
**Node:** `a-filter-by-the-files-own-spelling-is-refused-as-no-column-of-the-file` (S3).
**Authority:** ADV-2026-12-23-07 item 6; ADV-2026-12-24-13 (state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-13-a-condition-in-the-files-own-spelling-the-one-ruling-on-its-two-form-gates.md), called "the ruling" below, which takes the pairs of both form gates and fences every word this piece adds.
**Drafted by** lead-data on the custodian's brief, from the branch of names piece 3 before its merge, and main 66804f24 for the records. Section 2 is read again on main after that merge, before any code.
**Committed before any code.** Append-only. An amendment made after an outcome was seen says so in its first line.
**Gating:** full (AUTONOMY sections 21a and 21c: new words the user sees).
**Reuse lookup:** three queries, "suggest the shown column name when a filter names an unknown column", "unknown column error suggestion", "column name case". Each answered: `No prior art recorded for "<query>". Research it before planning an implementation.` Nothing is copied from elsewhere.

## 0. Disclosure

- Drafted by reading alone. Every outcome of a test or a mutation is a PREDICTION.
- HYPOTHESES, settled by run R1: an unquoted name keeps its capitals in DuckDB's parse; `""` does not parse; the shown names of a third and later `CELL`, and of `A.B` after `a.b`.
- No measurement, so no drive is stated.

## 1. Claims

**May claim, once green:** where a condition names a column by the file's own name, that name is no shown name, and no other fault is found first, the refusal says what the column is read under. Found first are a fault of form (`A.B` without quotes, a name on the right of `LIKE` or inside the list of `IN`) and an unknown name that stands earlier in the condition. A column whose name in the file is empty cannot be named so: `""` is expected not to parse.

**May not claim:**
- that a condition by the file's own name works, or that any condition is now taken or refused that was not;
- that a condition which reads another column than the file's name suggests is reported (the S2 case);
- anything on the refusal of a field's name in a projection or in a publish: both still say that no such field or column is there, also where the file holds the name typed. That has a node of its own (item 7 of the ruling);
- anything on names inside a struct, on speed, or on a wrong spelling the file does not hold.

No ADR is amended.

## 2. The change

### 2.1 The rule

The checks run in today's order: the ambiguous `id`, the geometry column, the shown names. Only where no shown name equals the typed one, byte for byte:

| The typed name is | Refusal |
|---|---|
| the file's own name of one column, byte for byte | F-1 |
| the file's own name of two or more columns | F-2 |
| neither | today's words, byte for byte |

A name that reaches a column gets no word, also when the file calls another column so. This is the S2 fault, and this piece does not close it: in a file of `name`, `name`, `name_1` a condition on `name_1` is still answered from the second column, and nothing says so. It stays open on the node `wrong-values-file-two-columns-both-named-name`. KNOWN-LIMITATIONS item 109 declares it.

### 2.2 Engine

- `FilterError::UnknownColumn` gains `read_under: Vec<String>`: the shown names, in file order, of the columns the file itself calls `column`; empty where there is none. It is an engine fact that is no wire field, as `by_row_position` is on `IdentityAliasAmbiguous`. The variants stay eleven.
- `namespace_admit` fills it in its `None` arm, from `Dataset::name_in_file` at each position of `file_schema`. No statement, no new `pub` function, no second list of names.
- `type_of_value`'s unreachable arm gives an empty list.
- `Display`: an empty list gives today's text; one name F-1; more F-2, with at most three names and then F-3. In F-1 and F-2 every name goes through `render_visible_escape`.
- Two doc comments in engine/src/dataset.rs are corrected. The one on `name_in_file` says that the kernel's `describe_dataset` is its one product caller, which becomes untrue. The one on the field `names_in_file` says that it is never a name a request takes; that stays true, and it gains that a typed name is compared with it for the refusal only and is never taken in place of a shown name.

### 2.3 Kernel

`filter_error_of`'s arm ignores the new member by `..`. Code `skp.filter_unknown_column`, field `column`, protocol literal: unchanged.

### 2.4 The strings, as ruled

| # | Text | Clause check |
|---|---|---|
| F-1 | ``refused: the file holds `<typed>`, but that column is read under the name `<shown>`, so a condition that names `<typed>` does not read it`` | "the file holds": `name_in_file` is the footer's name, equal byte for byte. "that column": exactly one position. "is read under": `file_schema`'s name there. "does not read it": the compare in `namespace_admit` is exact |
| F-2 | ``refused: the file holds `<typed>`, but those columns are read under the names `<shown>`, `<shown>`, so a condition that names `<typed>` does not read them`` | the same, for two or more positions |
| F-3 | `, and <m> more` after the third name | m is the exact rest. The words of S-5 in ADV-2026-12-23-07 item 2 |

The words are item 2 of the ruling and are taken from its fence by a script, byte for byte. They follow the pattern of `held_but_read_under`, which answers a declared identity column. They state engine facts and give no advice. That builder is not reused: its words speak of a declared name, and it has no bound. `render_visible_escape` changes only U+0000, which no typed name can hold, so here it changes nothing. A backtick, a line break or a direction mark in a name is drawn raw, as today's refusal draws it.

### 2.5 Portability

No feature that depends on the system is touched.

## 3. Fixtures

Written in the tests with the helpers of engine/tests/name_in_file.rs; the kernel's test uses `write_names_seam_file`. Each engine fixture is hashed before and after.

| File's names after `geometry`, or as said | Shown | Typed, and predicted |
|---|---|---|
| `ID` first, `id` last | `ID`, `id_1` | `id = 1`, `"id" = 1`: F-1 with `id_1`; `ID`, `id_1`: admitted; `Id`: today's words |
| `cell`, `CELL`; and `CELL`, `cell` | the later gets `_1` | the later's own spelling: F-1 |
| `a.b`, `A.B` | `a.b`, `A.B_1` (HYPOTHESIS) | `"A.B" = 1`: F-1; `A.B = 1`: refused as a qualified reference, as today |
| `cell`, `CELL`, `CELL` | `CELL_1`, `CELL_2` (HYPOTHESIS) | `CELL`: F-2 with both |
| `cell`, then five of `CELL` | five renamed | `CELL`: F-2 with three names, `, and 2 more` |
| `zone`; and `Ä` alone | unchanged | `ZONE`, `nosuch`, `"ä"`: today's words |
| the seam file, through the host | `cell`, `CELL_1` | `CELL = 1`: F-1 |
| `id` first, then `id`, `fid`; opened with `fid` as the declared identity | `id`, `id_1`, `fid` | `id = 1`: refused as ambiguous, as today, and not F-1 |

## 4. Tests and mutations

| # | Test | File | Asserts | State on the piece 3 branch (predicted) | Mutation (predicted red) |
|---|---|---|---|---|---|
| T1 | `a_condition_in_the_files_own_spelling_is_refused_with_the_shown_name` | engine/tests/name_in_file.rs | rows 1 to 3: the variant's `column`, the whole text, and that the shown names are admitted | red: today's words | M1: `read_under` left empty |
| T2 | `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names` | the same | rows 4 and 5, the whole texts | red | M3: only the first position taken. M4: the bound of three removed. Also M1 |
| T3 | `a_name_neither_shown_nor_the_files_is_refused_in_todays_words` | the same | row 6 and `Id` of row 1: today's text, byte for byte | green: a pin | M2: the file's name compared with case ignored; red at `Id` |
| T4 | `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id` | the same | the last row of section 3: the variant `IdentityAliasAmbiguous` and its text | green: a pin | M7: the file's own names looked up before the ambiguity rule, and so before the shown names; the test that M5 names goes red with it |
| K1 | `a_condition_in_the_files_own_spelling_is_refused_on_the_wire_with_the_shown_name` | kernel/tests/name_in_file_skp.rs | through `SkpHost`: code `skp.filter_unknown_column`, message F-1, and `column` as the only field | red | M6: `read_under` sent as a second field. Also M1 |

**M5:** the file's own names are looked up before the shown ones. Predicted red: the existing `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`, which pins that no condition changes. The geometry check needs no such test: `check_geometry_column` refuses a file in which a second column has the geometry column's name, capitals ignored, so no renamed column can have it.

T1 to T3 match with `..` or by text, so that they compile before the product code. K1 is the end-to-end test of the seam, from a real file to the reply.

**Existing tests that change, one line each, by search.** They match the variant without `..`, or build it:
- `a_filter_on_a_file_with_a_nul_named_column_binds_and_streams_its_other_columns` in engine/tests/b1_projection_hostile_names.rs;
- the unknown-column row in engine/tests/predicate_admission.rs;
- the control in engine/tests/text_id_set_aside_session_tier.rs;
- `filter_unknown_column_maps_to_its_code_and_field` in kernel/src/skp.rs.

No assertion changes. The shell's tests and e2e suites that hold today's words use a name the file does not hold, and stay.

## 5. Predictions, unchanged, invalidators

- **P-1.** Each new test is green on the branch and each mutation turns its named test red.
- **P-2.** Every other test stays green with no edit.

**Unchanged:** which conditions are admitted; the order of the checks; every code, field and literal; the refusal of an ambiguous `id` and of the geometry column; `resolve_projection` and its own refusal; `held_but_read_under`; every file of the shell; undo classes (nothing here is recorded).

**Invalidators: stop and hand to the advisor**
- I-1. R1 shows that an unquoted name loses its capitals.
- I-2. R1 shows that `""` reaches `namespace_admit`. F-1 would then show an empty pair of backticks.
- I-3. A test outside section 4 needs an edit.
- I-4. A clause of F-1 to F-3 is untrue in a case a run shows.

A HYPOTHESIS on a shown name that proves wrong is no invalidator: the expected text is corrected and recorded as class 2.

**Falsified if** a condition is admitted or refused otherwise than before, or if the refusal names a column the file does not call by the typed name.

## 6. Runs

| Run | When | Stop |
|---|---|---|
| R1: a probe, not committed, prints the shown names of each file of section 3, and for each typed text of section 3 and for `"" = 1` the outcome and the refusal's text | on the base, before product code | I-1, I-2; 30 minutes or 10 MB of log |
| R2: the engine, kernel and protocol suites | before the gates | any red; 120 minutes or 50 MB |
| R3: each mutation once, its changed line and every red test in the report | before the gates | a named test stays green; 120 minutes or 50 MB |
| R4: `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation` | before the gates | any fault |

All assertions, no measurement: no speed is claimed. The cost is one pass over names in memory, on a refusal only. No shell run is owed, since no shell file changes.

## 7. Ceilings

| Group | Files | Lines |
|---|---|---|
| Product: engine/src/predicate.rs, engine/src/dataset.rs (doc text), kernel/src/skp.rs | 3 | 70 |
| Tests: name_in_file.rs, name_in_file_skp.rs, and three existing engine files | 5 | 300 |
| Documents: KNOWN-LIMITATIONS.md, engine/README.md, protocol/skp/SKP-V0.md, frontends/shell/MANUAL-WALKTHROUGH.md | 4 | 35 |
| **Total** | **12** | **405** |

**Bound on the message.** At most three shown names, and the typed name twice. The typed name is at most `MAX_PREDICATE_BYTES` (4,096). A shown name here is the typed one with a suffix, in an ordinary file a few bytes. So five names of about 4 KiB: by count 20,628 bytes with suffixes of two bytes, against 4,144 today. The length of the suffix is not bounded by this piece: in a file made with a chain of names, each the one before it with `_1` added, a later name gets a suffix as long as the chain (by a model, 2,049 such names, 4,198,401 bytes in all, give one of 4,098 bytes). It is declared here and not repaired (item 8 of the ruling). The bound of three is a private constant beside `MAX_PREDICATE_BYTES`.

## 8. Block on sight

1. A condition admitted, rewritten or corrected through a file's own name.
2. The own-name lookup before the ambiguity rule, the geometry check or the shown names.
3. A twelfth variant, a new code, field or literal.
4. A comparison that ignores case.
5. Today's words changed where the file does not hold the name.
6. A list without the bound.
7. A string not ruled, or one that gives advice.
8. A new statement, or a new `pub` function.

## 9. Gates and posture

Architect and reviewer, at the form and at the build. The advisor has ruled the strings, item 109 and the dated note (the ruling, items 2 to 4). Both build gates say of every clause of those words, and of the operator's row, true or not; a clause found untrue goes back to the advisor before the merge.

**One operator's row is owed** (item 5 of the ruling). It is the next one in the Part of the walkthrough that holds AM1. Its purpose: with `names-seam.parquet` open, apply the condition `CELL = 1` in the filter panel and read the refusal, its code and F-1 with `CELL` and `CELL_1`, verbatim; the finding is today's words in its place, or any other name in it. The worker drafts the row from this purpose with a blank result; the advisor fences it after the build gates.

- **(a) docs/09:** changes nothing. The construct allowlist is untouched. A column's name is untrusted text; the page already has it from `describe` and draws the message as text.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. No ticket, origin or stream is touched; the refusal comes before any ticket is minted, as today.
- **(c) What the page may call, its commands and `capabilities/`:** changes nothing. One existing refusal says more, and no request takes it back.

**The human's three rules of 2026-12-17**
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button changes.
- "Scrolling never changes a control that is not open." Not touched: no shell file changes.
- "Opening a tool never moves the map." Not touched, for the same reason.

## 10. Documents and order

**Untrue after this piece:** KNOWN-LIMITATIONS item 109, in three places. The words are item 3 of the ruling, each Old and New fenced, with the paragraph whole after the three. The item's comment gains one sentence before its closing mark: that the sentences on a condition in the file's own spelling were ruled in ADV-2026-12-24-13. If R1 shows that an empty quoted name does not parse, the ruling's sentence on an empty name is added at the end of its third New in the words commit after the build gates. The purpose of the three:
- its closed list of the places that give both names, the Feature tab and the Schema row. The message that refuses a condition by the file's own name joins it, with its bound of three columns;
- its list of places that give "the shown name alone, or the name as it was typed" holds "a message that refuses a condition or a field". The message that refuses a condition by the file's own name leaves that list; the one that refuses a field stays;
- "A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name." The first half becomes: is refused with the name the column is read under, where no other fault is found and no column is shown under that name. The second half stays, with one sentence that no message says so.

Items 53 and 85 stay true: a condition still goes by the shown name, and item 85's quoted refusal is of a column the file does not hold. The table of SKP-V0 section 7.5 stays true. The section gains one dated note, with no literal change, that the message of `skp.filter_unknown_column` says more in this one case; the precedent is section 9.5's note of 2026-12-17. The note's words are item 4 of the ruling; its date is that of the commit that adds it. engine/README.md's owner's index gains the pin T1, in the row on filter admission.

**Order.** Behind names piece 3, which gives `name_in_file` and both test files. It takes no literal. The two-keys piece goes first, and this piece may be built beside it (item 6 of the ruling): a dated note of one paragraph with no literal is not a turn under the rule of one piece at a time in `protocol/`. Two terms: the note is added in this piece's last words commit and not before; and of the two pieces the later one takes main in, runs its suites again and has a narrow read.

| Other piece | Shared files | Order that costs least |
|---|---|---|
| Two `geo` keys | dataset.rs, kernel/src/skp.rs, SKP-V0.md, KNOWN-LIMITATIONS, engine/README.md | none by content; the two-keys piece goes first (item 6 of the ruling) |
| Covering fix, P-A and P-B | kernel/src/skp.rs, SKP-V0.md, both READMEs or one, KNOWN-LIMITATIONS; not predicate.rs, which its section 8 item 10 forbids | none by content; this one first |

Of two open together the later takes main in, reruns its suites and has a narrow read.

## 11. Amendments

None.

### Amendment 1, 2026-12-25 (the closing amendment; pull request 488 at `5c66622045da528ceee5302cbb051623e1ec1609`)

References and hashes only. Section 11's "None." stood until this line.

- **Class 8: `budget overrun, §7 not edited`.** The tests' row of section 7: declared 300 lines, final 309 at `5c66622045da528ceee5302cbb051623e1ec1609`. The count is added plus removed over the files under engine/tests and kernel/tests, by `git diff --numstat c2c7bb365...5c6662204`. The reason: the comments that record the seven mutations stand in the test files. The product is 58 lines of 70, the documents 20 of 35, the whole 387 of 405, in the 12 files the form names.
- **Mutations M5 and M7** were made as lookups of the file's own names that refuse, at the places section 4 gives them: in this design a lookup that finds an own name can only refuse, so one that did nothing could not be seen. Both turned their named tests red.
- **Run R4:** `verify-quotes`, pointed by hand at the walkthrough, does not find 20 quotations there; all stand in lines this piece does not change (`state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-worker-report.md`). Every other check of R4 passes at `63b164b4e`.
- **The operator's row AM2** of the walkthrough is not run; no run of the app is owed by section 6.
- **The words:** ADV-2026-12-24-57 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-57-a-condition-in-the-files-own-spelling-the-words-after-both-build-gates.md`), and for item 109 ADV-2026-12-25-02 and ADV-2026-12-25-03, filed with this amendment. The item's paragraph line is 3602 bytes, sha256 8789c97a565635d95ef48882f860e89c0026c8cbc03bd12c83b4b1751d9ddd66.
- **The gates:** the reviewer PASS WITH NOTES (`state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-gate-reviewer.md`); the architect FAIL on words at `48bd432e2` (`state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-gate-architect.md`), closed by its narrow read at `63b164b4e`, PASS WITH NOTES (`state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-last-words-narrow-read-architect.md`). After that head one commit changes two lines of KNOWN-LIMITATIONS.md, signed by the architect clause by clause (`state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-last-words-the-second-refusal-architect-answer.md`).
- **Main** is taken in at `c2c7bb365`, by `5561d422c`; the suites ran again after it, 1340 tests passed and none failed (`state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-words-worker-report.md`).
- **The checks at the head.** All 12 jobs are green, macOS among them (run 51713263626). The runs: DCO sign-off 51713263671; Exposure scan 51713263610; Governance CI — plan, queue, site 51713263581; Ported notices 51713257447; Ported notices 51713263594; Product CI — Rust workspace 51713263626; Product CI — shell 51713263729; Rust fmt 51713263586.
