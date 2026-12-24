FILTER BY THE FILE'S OWN SPELLING: the fault can be met yes: a file with the columns `ID`, `id` and the typed text `id = 1`; form full; product lines about 55 (ceiling 70), files 10; tests 4, mutations 6; strings owed 3; the wire changes no (no code, field or literal; the text of one `message` does, in this case alone); places in the shell 7; documents that become untrue 1; posture (a) changes nothing (b) changes nothing (c) changes nothing; open points 7

All paths are inside D:/wt/names3-build-1224 unless a line says main. By reading alone.

## 1. What happens today

How a typed name is matched:
- `walk_expr` (engine/src/predicate.rs) takes the name from DuckDB's own parse, one segment only.
- `namespace_admit` first asks `identity_alias_ambiguity`, then compares the name with the geometry column, then with each shown name by `f.name() == name`. That is exact, byte for byte.
- No match makes `FilterError::UnknownColumn`. The database's case-blind matching is never reached, because `bind_admit` runs after this check.
- The only other place that makes the variant is `type_of_value`, whose comment calls it unreachable.
- The refusal reads: refused: `<typed>` is not a column this dataset carries.

| File's names, in order | Shown | Typed | Today | Basis |
|---|---|---|---|---|
| `ID`, `id` | `ID`, `id_1` | `ID` | first column | read |
| | | `id` | **refused, untrue words** | read; shown names asserted by E3 in engine/tests/name_in_file.rs |
| | | `id_1` | second column | read |
| | | `Id` | refused; true, since no column is spelled so | read |
| `name`, `name`, `name_1` | `name`, `name_1`, `name_1_1` | `name` | first column | read |
| | | `name_1` | second column, though the file calls the third so: the S2 case | asserted by E5 |
| | | `name_1_1` | third column | read |
| an empty name in third place | `C2` | `C2` | that column | read |
| | | `""` | expected: does not parse | **only a run** |
| `Ä`, `ä` | both unchanged | either | its own column by the engine's check | shown names asserted by E2; the binder's side **only a run** |
| `Ä` alone | `Ä` | `ä` | refused; true byte for byte | read |
| `a.b`, `A.B` | `a.b`, `A.B_1` expected | `A.B` | refused as a qualified column reference | read |
| | | `"A.B"` | **refused, untrue words** | shown name **only a run** |

- **Quotes:** a quoted name keeps its letters. `"Num"` is admitted in engine/tests/b1_projection_hostile_names.rs. That an unquoted name keeps its capitals is stated in the doc of `referenced_columns` and I found no test that asserts it: **only a run**. `CONFIGURE_SQL` in engine/src/pool.rs sets nothing on it.
- **The identity rule does not catch it.** For `ID`, `id` the open is on the session tier with nothing set aside, so `identity_alias_ambiguity` answers `None`.
- **Several columns at once:** in `cell`, `CELL`, `CELL` the typed `CELL` is the file's own name of two columns, both shown otherwise.

## 2. Whether the fault can be met

Yes. A typed `id` does not reach `ID`. The refusal is met wherever a column was renamed for a difference in capitals and the user types its own spelling. It is not met for two equal names (`name`, `name`): there the typed name reaches the first.

## 3. Where the user reads it

The kernel gives `FilterError`'s text unedited as `message` (`filter_error_of`), and the field `column`. Two requests can return it: `viewport_query` and `record_step`.

| Place | Component |
|---|---|
| 1. Under the command bar | `CommandBar.tsx`, `RefusalBlock` |
| 2. Filter panel | `FilterPanel.tsx`, `RefusalBlock` |
| 3. Filter cards | `ClauseCards.tsx`, `RefusalBlock` |
| 4. Strip on the map, also after a reopen whose saved condition is refused | `ConditionView.tsx` |
| 5. Problems tab | `ProblemsTab.tsx`, `ConditionView` |
| 6. Table tab, filtered scope | `TableTab.tsx`, `RefusalBlock` |
| 7. Console, a refused row | `ConsolePanel.tsx`, `RefusalBlock` |

- I found no place that cuts the text. Places 1 to 3 scroll inside a capped box. How a very long name wraps was not run; it is as today.
- A saved condition was admitted when it was saved, so it holds shown names. It meets this refusal only if the file changed or the project file was edited.
- An export sends no filter. The bundle's reader takes no typed condition: its `filter` is the whole file or a box.

**Why the full form.** AUTONOMY section 21b keeps the short form for documents, tests and polish, and section 21c shuts it for new behaviour the user sees. This refusal's words change in seven places.

-----
# A condition in the file's own spelling is refused with the name the column is read under: full preregistration

**Path:** governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md
**Node:** `a-filter-by-the-files-own-spelling-is-refused-as-no-column-of-the-file` (S3).
**Authority:** ADV-2026-12-23-07 item 6.
**Drafted by** lead-data on the custodian's brief, from the branch of names piece 3 before its merge, and main 66804f24 for the records. Section 2 is read again on main after that merge, before any code.
**Committed before any code.** Append-only. An amendment made after an outcome was seen says so in its first line.
**Gating:** full (AUTONOMY sections 21a and 21c: new words the user sees).
**Reuse lookup:** three queries, "suggest the shown column name when a filter names an unknown column", "unknown column error suggestion", "column name case". Each answered: `No prior art recorded for "<query>". Research it before planning an implementation.` Nothing is copied from elsewhere.

## 0. Disclosure

- Drafted by reading alone. Every outcome of a test or a mutation is a PREDICTION.
- HYPOTHESES, settled by run R1: an unquoted name keeps its capitals in DuckDB's parse; `""` does not parse; the shown names of a third and later `CELL`, and of `A.B` after `a.b`.
- No measurement, so no drive is stated.

## 1. Claims

**May claim, once green:** where a condition names a column by the file's own name, and that name is no shown name, the refusal says what the column is read under.

**May not claim:**
- that a condition by the file's own name works, or that any condition is now taken or refused that was not;
- that a condition which reads another column than the file's name suggests is reported (the S2 case);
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

A name that reaches a column gets no word, also when the file calls another column so. KNOWN-LIMITATIONS item 109 says it.

### 2.2 Engine

- `FilterError::UnknownColumn` gains `read_under: Vec<String>`: the shown names, in file order, of the columns the file itself calls `column`; empty where there is none. It is an engine fact that is no wire field, as `by_row_position` is on `IdentityAliasAmbiguous`. The variants stay eleven.
- `namespace_admit` fills it in its `None` arm, from `Dataset::name_in_file` at each position of `file_schema`. No statement, no new `pub` function, no second list of names.
- `type_of_value`'s unreachable arm gives an empty list.
- `Display`: an empty list gives today's text; one name F-1; more F-2, with at most three names and then F-3. In F-1 and F-2 every name goes through `render_visible_escape`.
- Two doc sentences in engine/src/dataset.rs become untrue and are corrected: that `name_in_file` has the kernel's `describe_dataset` as its one product caller, and that no request's name meets the list. The name is compared for the refusal only and is never taken in place of a shown name.

### 2.3 Kernel

`filter_error_of`'s arm ignores the new member by `..`. Code `skp.filter_unknown_column`, field `column`, protocol literal: unchanged.

### 2.4 The strings, proposals for the advisor to rule

| # | Text | Clause check |
|---|---|---|
| F-1 | ``refused: the file holds `<typed>`, but that column is read under the name `<shown>`, so a condition that names `<typed>` does not read it`` | "the file holds": `name_in_file` is the footer's name, equal byte for byte. "that column": exactly one position. "is read under": `file_schema`'s name there. "does not read it": the compare in `namespace_admit` is exact |
| F-2 | ``refused: the file holds `<typed>`, but those columns are read under the names `<shown>`, `<shown>`, so a condition that names `<typed>` does not read them`` | the same, for two or more positions |
| F-3 | `, and <m> more` after the third name | m is the exact rest. The words of S-5 in ADV-2026-12-23-07 item 2 |

They follow the pattern of `held_but_read_under`, which answers a declared identity column. They state engine facts and give no advice. That builder is not reused: its words speak of a declared name, and it has no bound.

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

## 4. Tests and mutations

| # | Test | File | Asserts | State on the piece 3 branch (predicted) | Mutation (predicted red) |
|---|---|---|---|---|---|
| T1 | `a_condition_in_the_files_own_spelling_is_refused_with_the_shown_name` | engine/tests/name_in_file.rs | rows 1 to 3: the variant's `column`, the whole text, and that the shown names are admitted | red: today's words | M1: `read_under` left empty |
| T2 | `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names` | the same | rows 4 and 5, the whole texts | red | M3: only the first position taken. M4: the bound of three removed |
| T3 | `a_name_neither_shown_nor_the_files_is_refused_in_todays_words` | the same | row 6 and `Id` of row 1: today's text, byte for byte | green: a pin | M2: the file's name compared with case ignored; red at `Id` |
| K1 | `a_condition_in_the_files_own_spelling_is_refused_on_the_wire_with_the_shown_name` | kernel/tests/name_in_file_skp.rs | through `SkpHost`: code `skp.filter_unknown_column`, message F-1, and `column` as the only field | red | M6: `read_under` sent as a second field. Also M1 |

**M5:** the file's own names are looked up before the shown ones. Predicted red: the existing `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`, which pins that no condition changes.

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
| R1: print, for each typed text of section 3 and for `"" = 1`, the outcome and the refusal's text | on the base, before product code | I-1, I-2; 30 minutes or 10 MB of log |
| R2: the engine, kernel and protocol suites | before the gates | any red; 120 minutes or 50 MB |
| R3: each mutation once, its changed line and every red test in the report | before the gates | a named test stays green; 120 minutes or 50 MB |
| R4: `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation` | before the gates | any fault |

All assertions, no measurement: no speed is claimed. The cost is one pass over names in memory, on a refusal only. No shell run is owed, since no shell file changes.

## 7. Ceilings

| Group | Files | Lines |
|---|---|---|
| Product: engine/src/predicate.rs, engine/src/dataset.rs (doc text), kernel/src/skp.rs | 3 | 70 |
| Tests: name_in_file.rs, name_in_file_skp.rs, and three existing engine files | 5 | 260 |
| Documents: KNOWN-LIMITATIONS.md, engine/README.md | 2 | 15 |
| **Total** | **10** | **345** |

**Bound on the message.** At most three shown names. The typed name is under `MAX_PREDICATE_BYTES` (4,096), and F-1 and F-2 give it twice. A shown name here is the file's own name, equal to the typed one, with a suffix. So five names of about 4 KiB, about 20 KiB at worst, against about 4 KiB today. The bound of three is a private constant beside `MAX_PREDICATE_BYTES`.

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

Architect and reviewer, at the form and at the build. The advisor rules the strings between the form gates and the commit. No operator row is owed.

- **(a) docs/09:** changes nothing. The construct allowlist is untouched. A column's name is untrusted text; the page already has it from `describe` and draws the message as text.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. No ticket, origin or stream is touched; the refusal comes before any ticket is minted, as today.
- **(c) What the page may call, its commands and `capabilities/`:** changes nothing. One existing refusal says more, and no request takes it back.

**The human's three rules of 2026-12-17**
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button changes.
- "Scrolling never changes a control that is not open." Not touched: no shell file changes.
- "Opening a tool never moves the map." Not touched, for the same reason.

## 10. Documents and order

**Untrue after this piece:** KNOWN-LIMITATIONS item 109, in two places. The words are the advisor's; what replaces them, as a purpose:
- its list of places that give "the shown name alone, or the name as it was typed" holds "a message that refuses a condition or a field". The message that refuses a condition by the file's own name leaves that list; the one that refuses a field stays;
- "A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name." The first half becomes: is refused with the name the column is read under. The second half stays.

Items 53 and 85 stay true: a condition still goes by the shown name, and item 85's quoted refusal is of a column the file does not hold. SKP-V0 section 7.5 stays true. engine/README.md's owner's index gains the pin T1.

**Order.** Behind names piece 3, which gives `name_in_file` and both test files. It takes no literal, so the rule of one literal at a time does not hold it.

| Other piece | Shared files | Order that costs least |
|---|---|---|
| Two `geo` keys | dataset.rs, kernel/src/skp.rs, KNOWN-LIMITATIONS, engine/README.md | none by content; this one first or beside it, as the smaller |
| Covering fix, P-A and P-B | kernel/src/skp.rs, both READMEs or one, KNOWN-LIMITATIONS; not predicate.rs, which its section 8 item 10 forbids | none by content; this one first |

Of two open together the later takes main in, reruns its suites and has a narrow read.

## 11. Amendments

None.
-----

## Open points for the advisor

1. **F-1 to F-3.** Default: as drafted. The other choice is to end F-1 with what to type (use `<shown>`). I left it out because the ruled strings of piece 3 give no advice.
2. **The form.** Default: full, with both gates. Whether a change of one refusal's words may count as polish is not mine to say.
3. **The bound of three names.** Default: three. The other is twenty, as in the Schema row; the worst case would then be near 90 KiB.
4. **A name that reaches another column than the file's (`name_1`).** Default: no word; item 109 declares it.
5. **A spelling the file does not hold but that differs only in capitals (`Id`, or `ZONE` for `zone`).** Default: today's words, which are true. A hint would be a guess, and a piece of its own.
6. **The same fault in a projection.** The refusal of an unknown field in engine/src/attributes.rs is not touched. The shell sends shown names there, so I expect only another client or an edited project to meet it. Default: left out, unnamed in the item.
7. **Order.** Default: straight behind piece 3, beside the two-keys piece.

## What a reading cannot settle

- That an unquoted name keeps its capitals in the parse, and that `""` does not parse (R1).
- The shown names of a third and later `CELL`, and of `A.B` (R1).
- Whether the binder keeps `Ä` and `ä` apart in a condition. This piece does not rest on it.
- How a very long name wraps in the seven places.

## Files read

**Branch, in part:** predicate.rs, dataset.rs, addressability.rs (whole) and part of fixture.rs in engine/src; name_in_file.rs (whole) and parts of b1_projection_hostile_names.rs and admission_property_campaign.rs in engine/tests; kernel/src/skp.rs and session_history.rs; kernel/tests/name_in_file_skp.rs (whole); in the shell `RefusalBlock.tsx`, `ConditionView.tsx`, `filterClauses.ts` (whole); SKP-V0 section 7; KNOWN-LIMITATIONS items 53, 85 and 109; piece 3's form without its sections 3 and 4.
**Branch, by search only:** the other files of engine/tests, kernel and frontends/shell that hold the variant, the code or its words, App.tsx and styles.css among them; engine/src/pool.rs; protocol/skp/src; renderer/bundle-viewer/src; the walkthrough; both owners' indexes.
**Main:** the PLAN node; ADV-2026-12-23-07; AUTONOMY sections 21a to 21d; the template; .claude/agents/architect.md; the human's message of 2026-12-17; the two-keys form from its section 10 on, the rest by search; names piece 1's form (THE-IDENTITY-AT-THE-OPEN) and the covering-value form by search.

## Not read

- engine/src/error.rs beyond two search hits; the filter error does not pass through it, but through `filter_error_of`.
- App.tsx, `FilterPanel.tsx`, `ClauseCards.tsx`, `CommandBar.tsx`, `TableTab.tsx` and `ConsolePanel.tsx` beyond the lines that draw the refusal, and `formatRefusal.ts`. That it passes the message as it came is taken from item 85's comment.
- P-B's own list of files. The table of shared files rests on the forms' own tables and on search.
- The long lines that a search left out, in both owners' indexes among them.
- The branch's commit id, which I had no tool to print. The custodian fills in what the form is read against.

## Departures from the brief

- I also read .claude/agents/architect.md and the two owners' indexes, as my definition orders, and searched renderer/bundle-viewer/src to answer the question on the bundle's reader. All lie inside the two folders you named.
- My definition asks for a report file and its hash. Your brief says to write nothing, so there is neither.

REPORT PATH: state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md

No call was refused.

---

**Filed by the custodian, whole, as it arrived (21445 bytes, sha256 16d99f5bf8a7d31fb4639579b391efc18bb0bd76d1aa2b9dc8008953221b597e). A draft: it binds nothing before its two form gates and the advisor's ruling on its strings.**
