# The file's own name beside the shown one: full preregistration

**Path:** governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md
**Piece:** piece 3 of the names group. Nodes: `wrong-values-file-two-columns-both-named-name`; `case-sibling-column-and-extreme-timestamps-read-as-infinity` in what stays of it; `engine-column-name-case-siblings`.
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 of the names group and piece P-A of the covering fix merge first (ADV-2026-12-23-02 item 9 names piece 1 and P-A; piece 2 is ahead in the queue); section 2 is read again against main before the build starts. `read_under` and `own_row_number_column`, named in 2.3, are piece 1's and are not on main at the draft.
**Form and gating:** full form, full gating (`governance/AUTONOMY.md` section 21a: the wire changes; also over section 21c's size and new behaviour the user sees).
**Rulings it carries:** the human's ruling of 2026-10-23 on OPEN-4 (2.1 quotes it and names its file); ADV-2026-12-23-02; ADV-2026-12-23-07; ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4.
**Reuse lookup** (`reuse2.txt`), four queries: "column rename", "schema column names", "duplicate column names parquet", "field name display original". Each answered: `No prior art recorded for "<query>". Research it before planning an implementation.` The form copies nothing from elsewhere.

## 0. Disclosure

- Drafted by reading alone. OBSERVED marks what the probe's report or an existing test shows. HYPOTHESIS marks what no run has shown.
- Every outcome of a test or a mutation below is a PREDICTION.
- The probe did not print the file's own names for letters outside A to Z. This piece's first run does (section 6).
- The strings are the advisor's, ruled after the form gates (ADV-2026-12-23-07 item 2).
- The size is over the consult's count; section 7 says why and how the piece can split.

## 1. What the piece may and may not claim

**May claim, once its tests are green:**
- `describe` says, for each top-level column, the file's own name where the app reads the column under another name.
- The six places of section 2.5, numbers 1 and 3 to 7, show it.
- For a file with no such column, those places read as before.

**May not claim:**
- that every place naming a column says it (section 2.6 lists fourteen that do not);
- that a filter written with a file's own name reads that column (section 2.7);
- anything on fields inside a struct;
- anything on speed;
- that a saved project means the same column after its file changes;
- anything on files from other writers: every test file is written in the test.

## 2. The change

### 2.1 The rule

The yardstick is the human's ruling of 2026-10-23, in the paragraph on the covering-case route read of `state/directives/2026-10-23-clicks-245-246-247-sort-window-fix-before-port-2-covering-case-route-1-244-c1-milestone-4-and-1c-open-items-ruled.md`: "OPEN-4 split: the file's names for names the file supplies, the app's names for names the operator supplies." It was given for the covering-case route. ADV-2026-12-16-19 item 3, the advisor's, applies it to what the app shows of a file's columns (paraphrase). Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ. A name the user types or chooses stays the app's name.

"Today" is the same for rows 1 to 4, 6 to 8, 13 and 14: the shown name, and nothing says it is not the file's. In rows 5, 11 and 12 the shown name is the file's.

| # | The file's names, in order | Shown | After | Basis |
|---|---|---|---|---|
| 1 | `name`, `name` | `name`, `name_1` | `name_1` says `name` | OBSERVED |
| 2 | `name`, `name`, `name` | `name`, `name_1`, `name_2` | the 2nd and 3rd say `name` | HYPOTHESIS on the 3rd shown name |
| 3 | `name`, `name`, `name_1` | `name`, `name_1`, `name_1_1` | `name_1` says `name`; `name_1_1` says `name_1` | OBSERVED |
| 4 | `cell`, `CELL`; also `CELL`, `cell` | the later gets `_1` | the later says its own spelling | first order OBSERVED; second HYPOTHESIS |
| 5 | a pair differing in the case of a letter outside A to Z, such as `Ä`, `ä` | both unchanged | nothing | shown names OBSERVED; the file's names by the first run |
| 6 | an empty name at position 2, counted from 0 | `C2` | says that its name in the file is empty | OBSERVED at position 2 only |
| 7 | an empty name beside the file's own `C2` | not predicted | each shown name that differs says its own | HYPOTHESIS: the rule does not depend on the shown name |
| 8 | `ID`, then `id` | `ID`, `id_1`; session identity | `id_1` says `id` | OBSERVED (N5-b) |
| 9 | a struct with fields `f`, `f` | the column unchanged; `f_1` in its type text | nothing: a named limit | OBSERVED |
| 10 | a geometry column that would be renamed | none | the open is refused, as today | read in `check_geometry_column` |
| 11 | a name that holds U+0000 and is not renamed | the same name | nothing | HYPOTHESIS: `parquet_schema` returns it whole |
| 12 | an ordinary file | the file's names | nothing | OBSERVED |
| 13 | a name that holds U+0000 and is renamed: `zone\0x`, `ZONE\0x` | the 2nd as `ZONE\0x_1` | the 2nd says its own name whole | shown names OBSERVED (`b1_projection_hostile_names.rs`); the file's name HYPOTHESIS, as row 11 |
| 14 | two empty names, at positions 2 and 3 | `C2`, `C3` | each says that its name in the file is empty | HYPOTHESIS |

In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Row 7 can be the same case for `C2`; no run has shown which column gets that name. Rows 1, 2, 4, 6, 8 and 14 show right values under a name the file does not hold (S3). The renamed column of row 13 has such a name too, but none of its values is shown: the engine refuses to project a name that holds U+0000 (`check_geometry_and_identity` in `engine/src/attributes.rs`).

### 2.2 How the two lists are paired

- By position. The first list is `file_schema`'s fields. The second is the top-level children that `read_file_names` read from the footer. Never by name: a lookup by name fails on row 3.
- The two names are compared byte for byte.
- If the counts differ, `check_names_align` has already refused the open as `InternalInconsistency`. The pairing runs after it, so no case is left unpaired. That check and its unit test do not change.
- Top-level columns only. No nested name is on the wire except inside `arrow_type`, and no place in the shell lists nested fields.

### 2.3 Engine, `engine/src/dataset.rs`

- A private function, called in `open_inner` after `check_names_align`, returns one `Option<String>` per column: the file's name where it differs, else `None`. An empty name is `Some("")`.
- `Dataset` keeps the list in one new private field.
- One accessor, `Dataset::name_in_file(column: usize) -> Option<&str>`. Its product caller is `describe_dataset`.
- No statement is added. The list is not put into Arrow field metadata.
- `admit_identity` is untouched, and `read_under` is not used: it returns text escaped for a message.
- `own_row_number_column` stays on the file's names. S-2 and S-3 of piece 1 are unchanged.

### 2.4 The wire

`protocol/skp/src/v0/commands.rs`, `FieldInfo`:

```
/// The file's own name for this column, where `name` is not it. `None` when the two are the same.
/// `Some("")` is a column whose name in the file is empty. Top-level columns only.
pub name_in_file: Option<String>,
```

- The key is always present, as `null` when the names are equal. Nothing is skipped when serializing.
- `kernel/src/skp.rs`: `describe_dataset` fills it from the accessor by the row's index.
- **The literal.** `deny_unknown_fields` holds both ways and `skp` is compared with `==`, so the member needs a new literal. This form names no number. The piece takes the next one free on main when it last takes main in before its merge. Literal, fixtures and types move in one commit.
- **Fixtures.** Four describe replies gain the key on their nine rows: `v0-describe-response.json` and its `-caller-asserted`, `-session-ordinal` and `-session-ordinal-set-aside` forms. One is new: `v0-describe-response-renamed-columns.json`.
- **TypeScript.** `name_in_file?: string | null` in `skp/types.ts`. Absent reads as null. The code tests for null or undefined and never for a falsy value, because `""` is a real answer.
- **An old reader** is refused as `skp.version_unsupported`, as at every literal.
- **An old project** opens as before: a project file holds no schema row, and its column names are the shown names.
- **SKP-V0.md:** section 1's `schema` line and one paragraph on the member; section 4 item 3; a section 8 entry. The paragraph says: the key is always present; `null` means that the file's own name equals `name`, byte for byte; an empty text means that the column's name in the file is empty, so a client tests for `null` and never for an empty or falsy value; top-level columns only; `name` stays the bound name and is the only name a request takes.

**The later piece, a file with two differing `geo` keys (ADV-2026-12-22-51 item 5).** It shares neither the literal nor the shape (ADV-2026-12-23-02 item 5): this member is a fact of one column and that one a fact of the file, and a shared literal would bind the two merges or put a member on main with no producer. Each takes its own literal round; the first to merge takes the lower.

### 2.5 Where the shell shows it

One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Each of the six places that change uses it. The lookup is a `Map`, never a plain object: a file's column may be named `constructor` or `__proto__`. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows.

A lookup is always built from the `describe` of the dataset whose columns are drawn. `App.tsx` builds one per admitted dataset for places 1 and 3 to 5. Place 6 builds its own from the describe of the admission that carries the offer (`state.admitted.describe` in `AdmissionPanel.tsx`), and place 7 from the describe it is given. The identity form of a refused open gets no lookup: an earlier dataset can still be on the map then, and its names are not the refused file's. W9 holds this.

| Place | After, for a renamed column | When long | Screen reader |
|---|---|---|---|
| 1. Feature tab, a field's name (`FeatureTab.tsx`) | S-1 or S-2 after the shown name, in its own span | the span wraps anywhere | read as part of the term |
| 2. Feature tab, the line on fields not shown | not changed: its entries stay the shown names alone (ADV-2026-12-23-07 item 4; 2.6 item 14) | as today | as today |
| 3. Table, column heads (`TableGrid.tsx`) | S-1 or S-2 in the head, after the shown name; the head's `title` holds the whole text | cut with an ellipsis | the whole text: the cut is CSS only |
| 4. Command bar, the `@` list (`CommandBar.tsx`) | the same after the name; choosing it inserts the shown name | wraps in the row | read in the option |
| 5. Style tab, the Colour by list (`StylePanel.tsx`) | the same in the option's text; its value is the shown name | the platform's own list | read in the option |
| 6. Identity choice after a session-tier open (`IdentityDeclarationForm.tsx`) | the same beside the radio button; the declaration sends the shown name | wraps | read in the label |
| 7. Source section, the Schema row (`DescribeSummary.tsx`) | a second line, S-3 or S-4, listing at most 20 columns, then S-5 | wraps | read after the count |

**When nothing was renamed:** no element, class, title or character is added. W8 holds this against each place's markup recorded from the base before the shell is changed. The existing tests that assert these places' text are not edited; they hold the text only.

A sighted keyboard user cannot reach a head's `title`. The Schema row gives the same names, up to its limit of 20.

### 2.6 Left out, each a named limit

1. The Identity row of the Source section, such as `mapped:Key_1`; the Schema row beside it says the name.
2. The Style tab's Coloured by line.
3. The legend's accessible name.
4. The style document's text.
5. Filter cards and typed conditions: the user's own text.
6. Refusal texts, from the engine and the kernel, and the shell's own message for an attribute type the map does not support (`canvas/decodeBatch.ts`, the human's wording, unchanged).
7. The identity list beside a refused open: no file name is on the wire there. `AdmissionPanel.tsx` draws the same form in both places and gives the lookup only to the one beside an admitted file. The refused file is another than the one on the map, whose lookup would say something false there.
8. The line that repeats a carried identity declaration.
9. The notice that a saved Colour by was not restored.
10. The export summary's Columns published line.
11. Console rows.
12. Field names inside a struct, in the type text of the `@` list.
13. The session identity sentence of the Source section (`SESSION_IDENTITY_STATEMENT` in `engine/src/identity.rs`). Over the file of row 8 it says that the dataset has no admissible identity column, although the file holds `id`; the app reads it as `id_1`. The Schema row says the name; the sentence does not change.
14. The Feature tab's line on fields not shown. The human has sat that sentence as it is drawn, so an entry in it does not grow before they have seen it (ADV-2026-12-23-07 item 4).

Outside the window: the project file, the session history and a published bundle carry the shown name. The bundle is outside this piece (the consult's open point 11, taken in ADV-2026-12-22-15) and is named in the KNOWN-LIMITATIONS item of 2.9.

### 2.7 What must stay true

- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1, 3 to 5 and 7 now show which column that is; the filter bar and the cards do not.
- No value changes. A style, a projection and a saved project keep working by the shown name.
- **Limit, not repaired:** a filter typed with the file's own spelling, such as `CELL` in row 4, is refused with the text that it is not a column this dataset carries. `namespace_admit` compares exactly with the shown names. The words of that refusal are untrue of the file; the proposed node `a-filter-by-the-files-own-spelling-is-refused-as-no-column-of-the-file` holds it (S3, ADV-2026-12-23-07 item 6).
- **Limit, not repaired:** a project that names `name_1` can mean another column if the file is rewritten with other columns or another order.
- **Limit:** a file can hold a name made to look like this piece's wording, or one with direction marks. Backticks mark where the name starts and ends; nothing more is done.

### 2.8 The strings, ruled in ADV-2026-12-23-07 item 2

| # | Text | Clause check |
|---|---|---|
| S-1 | `` (in the file: `<name>`)`` after the shown name and a space | True for rows 1 to 4, 7, 8 and 13: the name comes from the file's footer |
| S-2 | `(its name in the file is empty)` after the shown name and a space | True for rows 6, 7 and 14: the footer's name has length 0; not said for a name of spaces |
| S-3 | ``1 column is shown under a name that is not its own in the file: `<shown>` <S-1 or S-2>.`` | Counts top-level columns only, as the Schema row's own count does |
| S-4 | ``<n> columns are shown under names that are not their own in the file: `<shown>` <S-1 or S-2>, ….`` | The same, for two or more |
| S-5 | `, and <m> more` before S-4's full stop | Used only where more than twenty columns are renamed; m is the exact rest |

The sign after the comma in S-4 stands for the further entries, each as the first, parted by a comma and a space. None gives advice, names the SQL layer or says why. No engine message changes. The shell owns all five.

### 2.9 Documents

- **Untrue after this piece:** SKP-V0.md section 1, whose `schema` line gives four members (the project's own contract text, not the human's words). Also the header comment of `fieldCompletion.ts`, which says each name is shown with its `arrow_type` "verbatim and nothing else".
- **KNOWN-LIMITATIONS item 53 stays true.** Its record calls it draft wording for the human's sight, not the human's own. Its comment says that names differing in the case of a letter outside A to Z are not established. The first run settles that for three files. The new item's comment records it, and item 53 is not edited.
- **Items 46, 59 and 66 stay true** (the `@` list, the bundle's one attribute column, the Columns published line).
- **One new item is owed**, words the advisor's, number the next free at the merge. Its purpose: the app reads some columns under another name; where it says so, and the limit of 20; the places of 2.6 that do not, among them the line on fields not shown, the session identity sentence, the text of the style document, the filter cards and typed conditions, and the line of a carried declaration; that the names an export line writes are the shown names; that a filter goes by the shown name, and a file's own spelling can be refused or read another column; that a published bundle carries the shown name; the saved-project limit. The advisor fences it from the reviewer's narrow read of this form (ADV-2026-12-23-07 item 5).
- **ADR-023:** its 2026-09-29 amendment says `schema[].name` is the bound name. That stays true. One dated Note is appended after its last block (ADV-2026-12-23-02 item 4), its words fenced in ADV-2026-12-23-07 item 3: 858 bytes, sha256 3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0. Both build gates say of every clause true or not. A note is enough: ADR-023 is Proposed, and the member changes no rule it states. Its clauses:

  | Clause | Held by |
  |---|---|
  | each schema row carries the member, always present; null where the names are equal; an empty text for an empty name | 2.3, 2.4; E1, K1, K2, P1 |
  | `name` stays the bound name and the only one a request takes | ADR-023, Amendment 2026-09-29 item 4; `namespace_admit`, `resolve_projection`, `admit_identity`; E5 |
  | paired by position at the open, top-level columns only | 2.2; E1, E4 |
  | admission, `projectable`, refusal codes and the data plane unchanged | section 5 |
- **Owner's index:** the accessor and its pin in `engine/README.md`; the kernel pin in `kernel/README.md`.

## 3. Fixtures

- **Engine:** each file is written in its test with `ArrowWriter`, ten rows, a `geo` key and an `id` where the case needs one. It is hashed before and after, as `covering_case_collision.rs` does. Text values name their column's position and row, so a misread is seen.
- **The seam file,** for K1 and the new wire fixture, in this order: `id`, `geometry`, `name`, `name`, `name_1`, an empty name, `cell` (Int64), `CELL` (Int64), `s` (a struct of `f`, `f`), `S` (a struct of `f`). Predicted shown names: `id`, `geometry`, `name`, `name_1`, `name_1_1`, `C5`, `cell`, `CELL_1`, `s`, `S_1`. `C5` is a HYPOTHESIS.
- **The new wire fixture:** its `schema` is what the host answers for that file. Its other blocks are copied from `v0-describe-response.json`. K1 compares `schema` alone and says so.
- **Walkthrough:** one small file made by `kernel/tests/manual_walkthrough_fixtures.rs`, with a pair of long names, and a pair of structs whose names differ only in case, so that the line on fields not shown has a renamed entry.

## 4. Tests and mutations

**Engine, `engine/tests/name_in_file.rs`, through `Dataset::open`:**

| # | Test | Asserts | On the base |
|---|---|---|---|
| E1 | `each_column_not_shown_under_its_own_name_carries_the_files_name` | Rows 1 to 4, 6, 7, 11 to 14. At each position the member, or the shown name where it is `None`, equals the written name; the member is `Some` only where the two differ. Exact lists for the OBSERVED rows | does not compile |
| E2 | `the_files_own_names_for_letters_outside_a_to_z_are_the_shown_names` | Prints, for three files, the shown names and the file's own; asserts equal names and no member | does not compile |
| E3 | `the_files_own_id_read_as_id_1_carries_the_name_id` | Row 8: the member, session identity, and `id_1` in the candidate list | does not compile |
| E4 | `a_renamed_field_inside_a_struct_is_not_reported` | Row 9: no member; the type text holds `f_1` | does not compile |
| E5 | `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` | Row 3: both reads of `name_1` give the second column's values | a pin: it uses no new item, so it is green when run alone; the file as a whole does not compile |

**Kernel, `kernel/tests/name_in_file_skp.rs`:**

| # | Test | Asserts | On the base |
|---|---|---|---|
| K1 | `describe_of_the_seam_file_answers_the_wire_fixtures_schema` | the host's `schema`, serialized, equals the new fixture's | red |
| K2 | `describe_of_an_ordinary_file_has_the_key_as_null_on_every_row` | the key is present and null in the JSON | red |

**Protocol, `protocol/skp/tests/fixtures.rs`:**

| # | Test | Asserts | On the base |
|---|---|---|---|
| P1 | `describe_fixtures_carry_name_in_file_on_every_schema_row` | all five replies have the key on every row and round-trip | red |

**Shell.** W1 is in `attributes/fileName.test.ts`, W7 in `DescribeSummary.test.tsx`. The others are in the new `App.nameInFile.test.tsx`, through the whole App with the new wire fixture as the describe answer.

| # | Test (short name) | Asserts | On the base |
|---|---|---|---|
| W1 | the wording for null, absent, empty and a name; the lookup for columns named `constructor` and `__proto__` that were not renamed | exact strings; no wording for those two | module absent |
| W2 | Feature tab | the field names carry S-1 or S-2; the line on fields not shown holds the shown names alone, a renamed column among them; values unchanged | red |
| W3 | Table heads | text and `title`; the cells under `name_1` are that column's | red |
| W4 | `@` list | the option's text; choosing it inserts `"name_1"` | red |
| W5 | Colour by | the option's text; the applied style names `name_1` | red |
| W6 | identity choice after a session-tier open | the label for `CELL_1`; the declaration sends `CELL_1` | red |
| W9 | identity choice of a refused open | with the seam fixture's dataset on the map, a second open is refused with `name_1` and `CELL_1` among its candidates: each label is the shown name alone | green, a pin |
| W7 | Schema row | S-3, S-4, the 20 limit and S-5 | red |
| W8 | nothing renamed | with the member null and with it absent, the markup (`outerHTML`, so that an element's own class and `title` are in it) of each of the six places, and of the line on fields not shown, equals a reference string recorded from the base, before the first change to the shell, and written in the test | green, a pin |

W6's reply joins the fixture's schema to an identity block from the session-tier fixture, with the list `cell`, `CELL_1`; the test says so. Row 10 has no new test: `covering_case_collision.rs` already holds the refusal of a primary column spelled like the later of two case twins.

**Existing tests that change:** the schema row's key list in `skp/__tests__/fixtures.test.ts`, and the literal's files. By search, no other. In particular the 22 files with hand-built rows do not change.

**Mutations,** each applied alone:

| # | Mutation | Predicted red |
|---|---|---|
| M1 | the engine gives the file's name also where it is equal | E1, E2, E4, K1, K2 |
| M2 | paired by a lookup of the name: a shown name that the file holds anywhere gives `None`, any other gives the name at its position | E1, K1 (row 3); E3 stays green |
| M3 | an empty name is given as `None` | E1, K1 |
| M4 | the key is skipped when null | P1, K1, K2, and the existing round-trip tests over the describe replies |
| M5 | `describe_dataset` always gives `None` | K1 |
| M6 | the shell tests for a falsy value | W1, W2, W7, and each of W3 to W5 that draws `C5` |
| M7 | the Feature tab's note removed | W2 |
| M8 | an entry of the line on fields not shown gets S-1 or S-2 | W2 |
| M9 | the Table's cells are looked up by the long text | W3 |
| M10 | App gives the Table no lookup | W3 |
| M11 | the `@` list inserts the long text | W4 |
| M12 | the Colour by option's value is the long text | W5 |
| M13 | the panel gives the identity form no lookup | W6 |
| M14 | the Schema row's line is drawn with no renamed column | W8 |
| M15 | the limit of 20 removed | W7 |
| M16 | `Dataset::admit_projection` (`engine/src/stream.rs`), which both the live read and `resolve_projection` go through, matches the file's own name first | E5, and the existing `hostile_names_colliding_after_case_folding_bind_one_column_each` |
| M17 | the panel gives the refused open's identity form the lookup of the dataset on the map | W9 |
| M18 | one place draws its note's element empty when nothing was renamed; applied to each of the six places in turn, and once more as a `title` on a Table head | W8 |
| M19 | the lookup is a plain object that holds the renamed columns only, not a `Map` | W1 |

**End to end:** the seam is held by K1 (the fixture is what the host answers) and W2 to W5 (the App on that fixture). An app run would add only how long names wrap, how a head is cut and how the platform draws the Colour by list. Default: no e2e case; one walkthrough row covers these. The row also says that the line on fields not shown gives the shown names alone.

## 5. Predictions, what is unchanged, invalidators

**Predictions**
- P-1. Every test of section 4 is green on the branch, and each mutation turns red the tests named beside it.
- P-2. Every existing test stays green with no edit beyond those listed.
- P-3. E2 prints equal names for all three files.

**Unchanged:** `protocol/data-plane/`; every request, command and code; every engine message; `resolve_projection`; the filter's admission; the project file; the bundle; ADR-006 classes (nothing here is undoable or recorded).

**Invalidators: stop and hand to the advisor**
- I-1. E2 prints a file's name that differs from the shown one.
- I-2. A name with U+0000 that was not renamed gets the member (row 11). The piece would then say something false.
- I-3. An existing test other than those listed needs an edit.
- I-4. A place needs the file's name on another reply.

A HYPOTHESIS on a shown name (rows 2, 4, 7, 14, and `C5`) that proves wrong is no invalidator: the rule is by position. The expected text is corrected and recorded in the closing amendment.

**Falsified if** a column shown under a name not its own in the file reaches one of the six places without the file's name, or an ordinary file's column gets one.

## 6. Runs

1. **First run, ordered by ADV-2026-12-22-32 item 5.** E2 alone, with `--nocapture`, before the shell work starts. The files hold `Ä` and `ä`; `straße` and `STRASSE`; `É` as one code point and as `E` with U+0301. The printed names go into the worker's report. If one is not as predicted, I-1 applies: the work stops, nothing is reworded, and the advisor gets the printout. The pairing still says what the file holds; what changes is what may be said of such letters.
2. The engine, kernel and protocol suites. Stop: 120 minutes or 50 MB of log.
3. The shell's tests, type check and build. Stop: 60 minutes or 20 MB.
4. The mutations. Stop: 180 minutes.

These stops follow piece 1's.

**No timed run is owed, because no speed is claimed.** At the open the cost is one comparison per column and the copies of the names that differ, with no statement. On the wire it is 20 bytes per ordinary column, plus the name where one differs, on one control-plane reply.

## 7. Size, as ceilings

| Group | Files | Lines |
|---|---|---|
| Product: `dataset.rs`, `commands.rs`, `mod.rs`, `skp.rs`; in the shell `fileName.ts` (new), `types.ts`, `FeatureTab.tsx`, `TableGrid.tsx`, `TableTab.tsx`, `CommandBar.tsx`, `fieldCompletion.ts`, `StylePanel.tsx`, `DescribeSummary.tsx`, `IdentityDeclarationForm.tsx`, `AdmissionPanel.tsx`, `App.tsx`, `styles.css` | 17 | 216 |
| Tests and fixtures: two new Rust test files, `fixtures.rs`, `manual_walkthrough_fixtures.rs`, five JSON, two new and two changed shell tests | 13 | 700 |
| The literal, beyond the files above: SKP-V0.md, four conformance files, twelve request fixtures, four shell tests | 21 | 272 |
| Documents: KNOWN-LIMITATIONS, two READMEs, ADR-023, the walkthrough | 5 | 75 |
| **Total** | **56** | **about 1,265** |

About 270 of these lines are the mechanical literal.

**Default: one piece,** as ADV-2026-12-22-15 took it. **If a gate finds it too much to read, it splits here:**
- *First half:* engine, wire, fixtures and place 7. For the user it ends the silence: the Source section names every such column, up to 20. The member then has a place that shows it.
- *Second half:* places 1 and 3 to 6, shell only, no wire. For the user it puts the name where the column is read or chosen.

If the piece is split, each half claims only its own places. `fileName.ts`, W1, W7 and W8 for place 7 go with the first half. The new limitation item is true as fenced only after the second half, so the first half waits for the advisor's words for an item that names the Schema row alone.

## 8. Block on sight

1. The file's name used as a key, a value, an inserted or a submitted name.
2. Pairing by name.
3. A falsy test on `name_in_file`.
4. The member skipped when null, or a protocol number in this form.
5. A change to an ordinary file's text or markup.
6. A new statement at the open, or an eighth argument on `admit_identity`.
7. The file's name in Arrow field metadata.
8. A change to the human's sentence on fields not shown, or to an entry in it.
9. An engine message that gives advice, or a string not ruled.
10. A pub item with no product caller.
11. A file's own name drawn beside a column of another file, the identity list of a refused open first among them.

## 9. Gates and posture

Architect and reviewer at the form and at the build. The strings and the note for ADR-023 are ruled (ADV-2026-12-23-07).

**Posture**
- Changed values and shapes: each row of the `describe` reply's `schema` gains one member; the protocol literal; the text of the six places and one `title`, only for a renamed column.
- Not changed: every request, command and code; the data plane's frames, tickets and metadata; the project file, the session history, the console, the audit log, the bundle; what a filter, a projection or a declaration accepts; every file under `capabilities/`.
- (a) docs/09: changes nothing. A column's own name is untrusted text and is drawn as text, as the shown name is.
- (b) ADR-019, ADR-020: changes nothing. No ticket, origin or stream is touched.
- (c) What the page may call, and the capabilities: changes nothing. One existing reply says more.
- Against ADV-2026-12-22-13: that member of a request let the page ask for a read it could not ask for before. This member of a reply gives the page nothing to ask with, and no request takes it back.

**The human's three rules of 2026-12-17**
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation is added, and no button's text changes.
- "Scrolling never changes a control that is not open." Kept: the added text is fixed for the open; no scroll handler is added.
- "Opening a tool never moves the map." Kept: opening the Style tab, the `@` list or the identity form runs no new code that reaches the camera.

## 10. Order

**Must merge first:** piece 1 of the names group and P-A of the covering fix, by the rule of one protocol piece at a time (ADV-2026-12-23-02 item 9). Piece 2 is ahead in the queue. The form's gates and its commit do not wait.

| Other piece | Shared files | Order |
|---|---|---|
| Names piece 1 | `dataset.rs`, the literal's files | before |
| Names piece 2 | `engine/README.md`, KNOWN-LIMITATIONS; not `dataset.rs`, which its form leaves unchanged | before; none by content |
| Several features under the pointer | `FeatureTab.tsx`, `App.tsx`, `styles.css`, KNOWN-LIMITATIONS, the walkthrough | none by content; default: it goes first |
| The line width | `StylePanel.tsx`, `App.tsx`, `types.ts`, `commands.rs`, the literal's files, KNOWN-LIMITATIONS, the walkthrough | none by content; both take a literal, so never both at their last main-in |
| Covering fix, P-A | `kernel/src/skp.rs`, `types.ts`, `commands.rs`, the literal's files, both READMEs | before |
| Covering fix, P-B | `App.tsx`, KNOWN-LIMITATIONS, the walkthrough, `kernel/README.md` | none by content; default: it goes first |
| A file with two differing `geo` keys | the describe reply, the literal's files | none by content; the first to merge takes the lower literal |
| `engine-open-neighbour-reads-unbound-to-cancel` (not placed) | `dataset.rs`, the open's reads | none by content; whichever is later takes main in |

Of two open together, the later one takes main in, reruns its suites and has a narrow read.

## 11. Amendments

Append only. An overrun of section 7 is a class 8 amendment and section 7 is not edited. The closing amendment carries E2's printed names, the literal taken, and any HYPOTHESIS that proved wrong.

### Amendment 1, 2026-12-23 (class 1, before any code)

The words of the new limitation item of 2.9 are the fence of ADV-2026-12-23-11 item 1 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-11-names-piece-3-its-limitation-item-and-two-geo-keys-the-fences-again.md`): 2302 bytes, sha256 6fbd9244b41a73767d469bf41137b972cd493a68108f92f5c5b229f77fd73322, with no line break at its end. The item takes the next free number when the branch last takes main in, and does not say which version it is true of. Both build gates say of every clause true or not, and a clause found untrue goes back to the advisor before the merge.

### Amendment 2, 2026-12-23 (class 1, before any code): the order

Piece P-A of the covering fix no longer merges before this piece. ADV-2026-12-23-40 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-40-the-order-of-the-protocol-pieces.md`) puts this piece ahead of it: it is built from main, which holds pieces 1 and 2 of the names group, and it merges first. The line "Drafted at" at the head and section 10 name P-A as merging first, in the sentence on what must merge first and in the table's row; both are superseded on that point alone. The covering branch takes main in later and takes the next free literal then. Section 2 is read again against main before the build starts, as the head of the form says. A request type or a file that P-A's range also changes is named in the worker's report (item 5 of the ruling).

### Amendment 3, 2026-12-24 (the closing amendment, written after the results were seen)

- **Class 8, the size** (budget overrun, §7 not edited). Declared: product 216 lines, tests and fixtures 700, the literal 272, documents 75, in all 56 files and about 1,265 lines. At 1dfeebb98, by `git diff --numstat` against the merge base c404ae812: product 229, over by 13; tests and fixtures 1417, over by 717, and 1505 with the writer below; the literal 234 and documents 44, both held; in all 57 files and 2012 lines. The tests took more lines than one line of the table allowed for, since each place that shows a name has its own cases and each mutation its own record. §7 is not edited.
- **Class 2, a file the table does not name.** `engine/src/fixture.rs` holds `write_names_seam_file`, 88 lines, the writer of the seam file for the kernel's two test files, `kernel/tests/name_in_file_skp.rs` and `kernel/tests/manual_walkthrough_fixtures.rs`. The seam file holds struct columns, and the kernel cannot write one itself, since `parquet` is no dependency of it. ADV-2026-12-24-03 items 1 and 2 took it as a departure. Both build gates say that it is compiled into no shipped binary.
- **The literal taken:** `skp/0.20`, the next free one on main.
- **E2's printed names,** the first run of §6, equal to the file's own, with no member: `Ä` and `ä`; `straße` and `STRASSE`; `É` as one code point, and `E` with U+0301 after it. I-1 was not triggered.
- **Two hypotheses proved wrong.** Row 7: a file with an empty name beside its own column `C2` does not open; the database refuses it with `duplicate column name "C2"`, and the test asserts the refusal. Row 14: two empty names are shown as `C2` and `_1`, not `C2` and `C3`; both members are the empty text. The hypotheses of rows 2 and 4 and of `C5` held.
- **The walkthrough has two fixture files** where §3 says one: `names-seam.parquet` and `names-long.parquet`. The seam file's names are short, and its writer takes no other names.
- **W8's reference strings are a reconstruction.** Stage A's probe was lost. They were green on stage A's head before the shell was changed, and the reviewer found W8 green on the base's own product files.
- **One test after the build gates,** W10, by ADV-2026-12-24-08 item 6: a second file with nothing renamed shows no name of the first. Its mutation, a lookup that is not refreshed at the second open, was seen red. It is called M20 beside the test. The fixture generator in `kernel/tests/manual_walkthrough_fixtures.rs` has a recorded mutation of the same number; the two are told apart by the test each names.
- **The words after the gates** (ADV-2026-12-24-08): two sentences of item 109 on a file that does not open, and the end of its comment; one sentence of `protocol/skp/SKP-V0.md`; one line of the conformance README; one sentence of the walkthrough's row AM1; six sentences of `protocol/skp/SKP-V0.md` that compared against the literal before. **One sentence more** (ADV-2026-12-24-09), at 1dfeebb98: the sentence on a file whose fourth column is called `C2` speaks of a file with one empty name, as the one that was run; and the head comment of `App.nameInFile.test.tsx` names W10. No product line changed after f764e991d (`state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-the-second-file-test-and-the-ruled-words-worker-report.md`; `state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-the-last-sentence-worker-report.md`).
- **The cites.** The log of the words commit's check covers the walkthrough alone, since the script keeps only the last file it is given. The run over the whole tree is the pull request's own, among the checks below.
- **Left as it is,** the reviewer's S3: the walkthrough's row AM1 does not visit the list under Declare an identity column, and it reads only the Feature tab and the heads for the long names. W6 holds the first. The row has not been run on the built app.
- **The gates.** Architect at f764e991d: PASS WITH NOTES (`state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-gate-architect.md`). Reviewer at f764e991d: FAIL on one clause of item 109 alone (`state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-gate-reviewer.md`). The reviewer's narrow read at 4061fdb83: FAIL, on one new sentence of item 109 (`state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-narrow-read-reviewer.md`).
- **How the FAIL is closed.** By the human's message of 2026-11-13 (`state/directives/2026-11-13-adv-04-and-05-approved-settings-two-places-ci-toolchain-pinned-merge-check-wording-only-fail-closed-under-31.md`) and ADV-2026-12-24-09 item 3: the report's only blocking finding is that sentence; the ruled words are applied exactly, in 1dfeebb98, with nothing else changed after 4061fdb83 but the head comment the reviewer's D2 names; and this amendment records the closing. No third read was made. The advisor checks the three things at the merge check.
- **Main.** No path of this piece has changed on main since its merge base, so the branch did not take main in.
- **The checks at 1dfeebb98:** all 14 pass, read 2026-12-24T06:29:41Z. They hold the Rust tests on macOS and on Linux, as well as on Windows, and the governance job, which runs the cite check over the whole tree.
