NAMES PIECE 3 FORM DRAFTED AT 39202383: cases in the rule table 12; places in the shell 7, left out 12; strings owed 5; tests 16; mutations 16; files 53 and the form; product lines about 216; test lines about 630; wire <changed: each `describe` schema row gains `name_in_file`, a string or null, key always present, under a new literal; no request, command, code or data-plane byte changes>; timed run <not owed>; documents that become untrue 1 (SKP-V0.md section 1) and one code comment; posture (a) docs/09: no new authority, one more untrusted text drawn as text (b) ADR-019, ADR-020: how the data plane admits a consumer is unchanged (c) the page may call nothing new; open points 13

## Found otherwise than the consult and the probe say

All by reading; nothing was run.

1. **Fewer hand-built test rows change, but the total is larger.** `kernel/src/skp.rs` `describe_dataset` is the only Rust code that builds `FieldInfo`. If the TypeScript member is optional, as `candidate_columns` and `set_aside_column` are in `skp/types.ts`, the 22 shell test files that build rows by hand need no edit. The new literal alone cost piece 1 272 lines over 21 files. With tests for each place, the piece is about 1,190 lines over 53 files. The consult counts 600 to 800 over about 40.
2. **A renamed struct field is visible today.** The consult says nobody sees its values. Its name is seen: `FieldInfo.arrow_type` holds the struct's type text, `f_1` included, and `CommandBar.tsx` prints that text in the `@` list. The projection refusal's detail prints it too.
3. **No renamed geometry column can open.** `check_geometry_column` refuses it as `GeoMetadata`.
4. **The identity form has two sources.** On a session-tier open the describe reply is in hand. On a refused open the list is a comma-joined field of `engine.identity_unusable`, with no file name on the wire. That second list stays as it is, as a named limit.
5. **The file's name must not go into the Arrow field's metadata.** `the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames` in `engine/tests/b1_projection_hostile_names.rs` asserts that a renamed column's metadata is empty. It also already pins the empty name shown as `C2`, and `zone`, `Zone`, `Zone_1` shown as `zone`, `Zone_1`, `Zone_1_1`.
6. **The member costs 20 bytes on an ordinary row**, counted from `"name_in_file":null,`. The consult says about 17, without fixing a name.

-----
# The file's own name beside the shown one: full preregistration

**Path:** governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md
**Piece:** piece 3 of the names group. Nodes: `wrong-values-file-two-columns-both-named-name`; `case-sibling-column-and-extreme-timestamps-read-as-infinity` in what stays of it; `engine-column-name-case-siblings`.
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 merge first; section 2 is read again against main before the build starts.
**Form and gating:** full form, full gating (`governance/AUTONOMY.md` section 21a: the wire changes; also over section 21c's size and new behaviour the user sees).
**Rulings it carries:** ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4.
**Reuse lookup** (`reuse2.txt`), four queries: "column rename", "schema column names", "duplicate column names parquet", "field name display original". Each answered: `No prior art recorded for "<query>". Research it before planning an implementation.` The form copies nothing from elsewhere.

## 0. Disclosure

- Drafted by reading alone. OBSERVED marks what the probe's report or an existing test shows. HYPOTHESIS marks what no run has shown.
- Every outcome of a test or a mutation below is a PREDICTION.
- The probe did not print the file's own names for letters outside A to Z. This piece's first run does (section 6).
- The strings are proposals. The advisor rules them after the form gates.
- The size is over the consult's count; section 7 says why and how the piece can split.

## 1. What the piece may and may not claim

**May claim, once its tests are green:**
- `describe` says, for each top-level column, the file's own name where the app reads the column under another name.
- The seven places of section 2.5 show it.
- For a file with no such column, those places read as before.

**May not claim:**
- that every place naming a column says it (section 2.6 lists twelve that do not);
- that a filter written with a file's own name reads that column (section 2.7);
- anything on fields inside a struct;
- anything on speed;
- that a saved project means the same column after its file changes;
- anything on files from other writers: every test file is written in the test.

## 2. The change

### 2.1 The rule

By the yardstick of ADV-2026-12-16-19 item 3 (paraphrase): a name the file supplies is judged by the file's names, and a name the user supplies by the names the app shows. Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ.

"Today" is the same for rows 1 to 7: the shown name, and nothing says it is not the file's.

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

In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Rows 1, 2, 4, 6 and 8 show right values under a name the file does not hold (S3).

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
- **SKP-V0.md:** section 1's `schema` line and one paragraph on the member; section 4 item 3; a section 8 entry.

**The later piece, a file with two differing `geo` keys (ADV-2026-12-22-51 item 5): should it share the literal and the shape?** Default: neither.
- *The shape* cannot be shared usefully. This member is a fact of one column and that one is a fact of the file.
- *The literal*, if shared, binds the two merges together, or puts a member on main with no producer. That piece waits behind the covering fix; this one need not.
- *This piece first, that one later* costs one more literal round: about 272 lines over 21 files, mechanical, by piece 1's count.
- *That piece first* costs the same round and delays this one behind the covering fix.
- *Both in one merge* saves that round and gives one gate two features to read.

### 2.5 Where the shell shows it

One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Every place uses it. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows. `App.tsx` builds the lookup once per admitted dataset.

| Place | After, for a renamed column | When long | Screen reader |
|---|---|---|---|
| 1. Feature tab, a field's name (`FeatureTab.tsx`) | S-1 or S-2 after the shown name, in its own span | the span wraps anywhere | read as part of the term |
| 2. Feature tab, the line on fields not shown | the same after each such entry; the human's sentence is unchanged | wraps as text | read in the sentence |
| 3. Table, column heads (`TableGrid.tsx`) | the same in the head; the head's `title` holds the whole text | cut with an ellipsis | the whole text: the cut is CSS only |
| 4. Command bar, the `@` list (`CommandBar.tsx`) | the same after the name; choosing it inserts the shown name | wraps in the row | read in the option |
| 5. Style tab, the Colour by list (`StylePanel.tsx`) | the same in the option's text; its value is the shown name | the platform's own list | read in the option |
| 6. Identity choice after a session-tier open (`IdentityDeclarationForm.tsx`) | the same beside the radio button; the declaration sends the shown name | wraps | read in the label |
| 7. Source section, the Schema row (`DescribeSummary.tsx`) | a second line, S-3 or S-4, listing at most 20 columns, then S-5 | wraps | read after the count |

**When nothing was renamed:** no element, class, title or character is added. W8 holds this, and so do the existing tests that assert these places' exact text, which are not edited.

A sighted keyboard user cannot reach a head's `title`. The Schema row gives the same names, up to its limit of 20.

### 2.6 Left out, each a named limit

1. The Identity row of the Source section, such as `mapped:Key_1`; the Schema row beside it says the name.
2. The Style tab's Coloured by line.
3. The legend's accessible name.
4. The style document's text.
5. Filter cards and typed conditions: the user's own text.
6. Refusal texts, from the engine and the kernel.
7. The identity list beside a refused open: no file name is on the wire there.
8. The line that repeats a carried identity declaration.
9. The notice that a saved Colour by was not restored.
10. The export summary's Columns published line.
11. Console rows.
12. Field names inside a struct, in the type text of the `@` list.

Outside the window: the project file, the session history and a published bundle carry the shown name. The bundle is outside this piece (the consult's open point 11, taken in ADV-2026-12-22-15) and is named in the KNOWN-LIMITATIONS item of 2.9.

### 2.7 What must stay true

- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1 to 5 and 7 now show which column that is.
- No value changes. A style, a projection and a saved project keep working by the shown name.
- **Limit, not repaired:** a project that names `name_1` can mean another column if the file is rewritten with other columns or another order.
- **Limit:** a file can hold a name made to look like this piece's wording, or one with direction marks. Backticks mark where the name starts and ends; nothing more is done.

### 2.8 The strings, proposals for the advisor

| # | Text | Clause check |
|---|---|---|
| S-1 | `` (in the file: `<name>`)`` after the shown name and a space | True for rows 1 to 4 and 8: the name comes from the file's footer |
| S-2 | `(its name in the file is empty)` after the shown name and a space | Row 6: the footer's name has length 0; not said for a name of spaces |
| S-3 | ``1 column is shown under a name that is not its own in the file: `<shown>` <S-1 or S-2>.`` | Counts top-level columns only, as the Schema row's own count does |
| S-4 | ``<n> columns are shown under names that are not their own in the file: `<shown>` <S-1 or S-2>, ….`` | The same, for two or more |
| S-5 | `, and <n> more` before S-4's full stop | Used only over 20; n is the exact rest |

None gives advice, names the SQL layer or says why. No engine message changes. The shell owns all five.

### 2.9 Documents

- **Untrue after this piece:** SKP-V0.md section 1, whose `schema` line gives four members (the project's own contract text, not the human's words). Also the header comment of `fieldCompletion.ts`, which says each name is shown with its `arrow_type` "verbatim and nothing else".
- **KNOWN-LIMITATIONS item 53 stays true.** Its record calls it draft wording for the human's sight, not the human's own. Its comment says that names differing in the case of a letter outside A to Z are not established. The first run settles that for three files. The new item's comment records it, and item 53 is not edited.
- **Items 46, 59 and 66 stay true** (the `@` list, the bundle's one attribute column, the Columns published line).
- **One new item is owed**, words the advisor's, number the next free at the merge. Its purpose: the app reads some columns under another name; where it says so; the places of 2.6 that do not; that a filter goes by the shown name; that a published bundle carries the shown name; the saved-project limit.
- **ADR-023:** its 2026-09-29 amendment says `schema[].name` is the bound name. That stays true. Default: one dated Note there recording the member, words the advisor's (open point 2).
- **Owner's index:** the accessor and its pin in `engine/README.md`; the kernel pin in `kernel/README.md`.

## 3. Fixtures

- **Engine:** each file is written in its test with `ArrowWriter`, ten rows, a `geo` key and an `id` where the case needs one. It is hashed before and after, as `covering_case_collision.rs` does. Text values name their column's position and row, so a misread is seen.
- **The seam file,** for K1 and the new wire fixture, in this order: `id`, `geometry`, `name`, `name`, `name_1`, an empty name, `cell` (Int64), `CELL` (Int64), `s` (a struct of `f`, `f`), `S` (a struct of `f`). Predicted shown names: `id`, `geometry`, `name`, `name_1`, `name_1_1`, `C5`, `cell`, `CELL_1`, `s`, `S_1`. `C5` is a HYPOTHESIS.
- **The new wire fixture:** its `schema` is what the host answers for that file. Its other blocks are copied from `v0-describe-response.json`. K1 compares `schema` alone and says so.
- **Walkthrough:** one small file made by `kernel/tests/manual_walkthrough_fixtures.rs`, with a pair of long names.

## 4. Tests and mutations

**Engine, `engine/tests/name_in_file.rs`, through `Dataset::open`:**

| # | Test | Asserts | On the base |
|---|---|---|---|
| E1 | `each_column_not_shown_under_its_own_name_carries_the_files_name` | Rows 1 to 4, 6, 7, 11, 12. At each position the member, or the shown name where it is `None`, equals the written name; the member is `Some` only where the two differ. Exact lists for the OBSERVED rows | does not compile |
| E2 | `the_files_own_names_for_letters_outside_a_to_z_are_the_shown_names` | Prints, for three files, the shown names and the file's own; asserts equal names and no member | does not compile |
| E3 | `the_files_own_id_read_as_id_1_carries_the_name_id` | Row 8: the member, session identity, and `id_1` in the candidate list | does not compile |
| E4 | `a_renamed_field_inside_a_struct_is_not_reported` | Row 9: no member; the type text holds `f_1` | does not compile |
| E5 | `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` | Row 3: both reads of `name_1` give the second column's values | green, a pin |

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
| W1 | the wording for null, absent, empty and a name | exact strings | module absent |
| W2 | Feature tab | names and the not-shown line carry S-1 or S-2; values unchanged | red |
| W3 | Table heads | text and `title`; the cells under `name_1` are that column's | red |
| W4 | `@` list | the option's text; choosing it inserts `"name_1"` | red |
| W5 | Colour by | the option's text; the applied style names `name_1` | red |
| W6 | identity choice | the label for `CELL_1`; the declaration sends `CELL_1` | red |
| W7 | Schema row | S-3, S-4, the 20 limit and S-5 | red |
| W8 | nothing renamed | with the member null and with it absent, all seven places have equal markup and today's exact texts | green, a pin |

W6's reply joins the fixture's schema to an identity block from the session-tier fixture, with the list `cell`, `CELL_1`; the test says so.

**Existing tests that change:** the schema row's key list in `skp/__tests__/fixtures.test.ts`, and the literal's files. By search, no other. In particular the 22 files with hand-built rows do not change.

**Mutations,** each applied alone:

| # | Mutation | Predicted red |
|---|---|---|
| M1 | the engine gives the file's name also where it is equal | E1, E2, E4, K2 |
| M2 | paired by a lookup of the name, not by position | E1, E3, K1 |
| M3 | an empty name is given as `None` | E1, K1 |
| M4 | the key is skipped when null | P1, K2 |
| M5 | `describe_dataset` always gives `None` | K1 |
| M6 | the shell tests for a falsy value | W1, W2 |
| M7 | the Feature tab's note removed | W2 |
| M8 | the not-shown line joins plain names | W2 |
| M9 | the Table's cells are looked up by the long text | W3 |
| M10 | App gives the Table no lookup | W3 |
| M11 | the `@` list inserts the long text | W4 |
| M12 | the Colour by option's value is the long text | W5 |
| M13 | the panel gives the identity form no lookup | W6 |
| M14 | the Schema row's line is drawn with no renamed column | W8 |
| M15 | the limit of 20 removed | W7 |
| M16 | `resolve_projection` matches the file's own name first | E5 |

**End to end:** the seam is held by K1 (the fixture is what the host answers) and W2 to W5 (the App on that fixture). An app run would add only how long names wrap, how a head is cut and how the platform draws the Colour by list. Default: no e2e case; one walkthrough row covers these.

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

A HYPOTHESIS on a shown name (rows 2, 4, 7, and `C5`) that proves wrong is no invalidator: the rule is by position. The expected text is corrected and recorded in the closing amendment.

**Falsified if** a column shown under a name not its own in the file reaches one of the seven places without the file's name, or an ordinary file's column gets one.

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
| Tests and fixtures: two new Rust test files, `fixtures.rs`, `manual_walkthrough_fixtures.rs`, five JSON, two new and two changed shell tests | 13 | 630 |
| The literal, beyond the files above | 18 | 272 |
| Documents: KNOWN-LIMITATIONS, two READMEs, ADR-023, the walkthrough | 5 | 75 |
| **Total** | **53** | **about 1,190** |

About 270 of these lines are the mechanical literal.

**Default: one piece,** as ADV-2026-12-22-15 took it. **If a gate finds it too much to read, it splits here:**
- *First half:* engine, wire, fixtures and place 7. For the user it ends the silence: the Source section names every such column, up to 20. The member then has a place that shows it.
- *Second half:* places 1 to 6, shell only, no wire. For the user it puts the name where the column is read or chosen.

## 8. Block on sight

1. The file's name used as a key, a value, an inserted or a submitted name.
2. Pairing by name.
3. A falsy test on `name_in_file`.
4. The member skipped when null, or a protocol number in this form.
5. A change to an ordinary file's text or markup.
6. A new statement at the open, or an eighth argument on `admit_identity`.
7. The file's name in Arrow field metadata.
8. A change to the human's sentence on fields not shown.
9. An engine message that gives advice, or a string not ruled.
10. A pub item with no product caller.

## 9. Gates and posture

Architect and reviewer at the form and at the build. The strings go to the advisor between the two.

**Posture**
- docs/09: no new authority. A column's own name is untrusted text and is drawn as text, as the shown name is.
- ADR-019, ADR-020: unchanged; how the data plane admits a consumer is not touched.
- The page may call nothing new; one existing reply says more.

**The human's three rules of 2026-12-17**
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation is added, and no button's text changes.
- "Scrolling never changes a control that is not open." Kept: the added text is fixed for the open; no scroll handler is added.
- "Opening a tool never moves the map." Kept: opening the Style tab, the `@` list or the identity form runs no new code that reaches the camera.

## 10. Order

**Must merge first:** pieces 1 and 2.

| Other piece | Shared files | Order |
|---|---|---|
| Names piece 1 | `dataset.rs`, the literal's files | before |
| Names piece 2 | `dataset.rs`, `engine/README.md`, KNOWN-LIMITATIONS | before |
| Several features under the pointer | `FeatureTab.tsx`, `App.tsx`, `styles.css`, KNOWN-LIMITATIONS, the walkthrough | none by content; default: it goes first |
| The line width | `StylePanel.tsx`, `App.tsx`, `types.ts`, `commands.rs`, the literal's files, KNOWN-LIMITATIONS, the walkthrough | none by content; both take a literal, so never both at their last main-in |
| Covering fix, P-A | `kernel/src/skp.rs`, `types.ts`, `commands.rs`, the literal's files, both READMEs | the same |
| Covering fix, P-B | `App.tsx`, KNOWN-LIMITATIONS, the walkthrough, `kernel/README.md` | none by content; default: it goes first |
| A file with two differing `geo` keys | the describe reply, the literal's files | after |

Of two open together, the later one takes main in, reruns its suites and has a narrow read.

## 11. Amendments

Append only. An overrun of section 7 is a class 8 amendment and section 7 is not edited. The closing amendment carries E2's printed names, the literal taken, and any HYPOTHESIS that proved wrong.
-----

## Open points for the advisor, each with my default

1. **The member's name.** Default: `name_in_file`.
2. **ADR-023, and whose decision the member is.** Earlier describe members came with an ADR amendment (ADR-016 Amendments 2 and 3). Default: one dated Note on ADR-023. Whether the added member needs the human's word as a contract change is a question for the custodian; I do not decide it.
3. **Fields inside a struct.** Default: a named limit.
4. **One literal and one shape with the two-keys piece.** Default: separate, for the reasons in 2.4.
5. **The identity list beside a refused open.** Default: a named limit. Showing it there needs a new field on `engine.identity_unusable`.
6. **The Identity row, the Coloured by line and the legend.** Default: left out; the Schema row says it once.
7. **The five strings and the KNOWN-LIMITATIONS item.** Default: as proposed; the item's words are the advisor's.
8. **The Schema row's limit of 20 columns.** Default: 20.
9. **The session statement on a file with `ID`, then `id`.** It says the dataset has no admissible identity column, while the file's own `id` is in it as `id_1`. ADV-2026-12-22-15 leaves this to the advisor. Default: unchanged here; place 6 now shows `id_1` with the name `id`.
10. **One piece or two.** Default: one, with the split of section 7 ready.
11. **An end-to-end case.** Default: none; one walkthrough row.
12. **Whether `@` also matches the file's name.** Default: no. In every observed rename except the empty name, the shown name already contains the file's.
13. **A file name made to look like the wording.** Default: backticks and a named limit.

## What a reading cannot settle

- The file's own names for letters outside A to Z (E2).
- The shown names in rows 2, 4 (second order) and 7, and `C5`.
- Whether `parquet_schema` returns a name with U+0000 whole (row 11).
- How long text wraps, is cut, or appears in the platform's Colour by list.
- What a screen reader actually says.
- The exact line counts: section 7 is an estimate, except the literal's, which is piece 1's own count.

## Files read

Under D:/wt/read-main-39202383 unless said.

- **Rulings:** ADV-2026-12-22-05, -15, -29 and -32; ADV-2026-12-16-19; ADV-2026-12-17-39; the human's design message of 2026-12-17. In D:/wt-data/names3-form-1222: `adv-51.md`, `form-p1.md`, `form-p2-draft.md`, `p1-build-gate-architect.md`, `reuse2.txt`.
- **Records:** the names consult; the probe's report.
- **Rules:** the preregistration template; `.claude/agents/architect.md`; AUTONOMY sections 21 to 21c; the owner's index of `engine/README.md` and of `kernel/README.md`.
- **Engine:** `dataset.rs` and `identity.rs` by symbol; `covering_case_collision.rs` and `b1_projection_hostile_names.rs` in part.
- **Kernel and protocol:** `describe_dataset`; `commands.rs` by symbol; `fixtures.rs` in part; one describe fixture whole; SKP-V0.md section 1's describe block and section 8 from the 2026-10-11 note on.
- **Shell, whole:** `FeatureTab.tsx`, `TableGrid.tsx`, `fieldCompletion.ts`, `projection.ts`, `DescribeSummary.tsx`, `describeSummaryText.ts`, `IdentityDeclarationForm.tsx`.
- **Shell, in part or by search:** `AdmissionPanel.tsx`, `TableTab.tsx`, `CommandBar.tsx`, `StylePanel.tsx`, `Legend.tsx`, `App.tsx`, `types.ts`, `styles.css`, `reopenNotices.ts`, `openProject.ts`, `PublishPanel.tsx`, `src-tauri/src/publish.rs`.
- **KNOWN-LIMITATIONS:** items 46, 53, 65, 66, 90 and 105, and all titles.

**Folders searched:** `engine/src`, `engine/tests`, `kernel/src`, `kernel/tests`, `protocol/skp`, `frontends/shell/src`, `frontends/shell/src-tauri/src`, `frontends/shell/e2e`, `renderer/bundle-viewer/src`, `docs`, `governance/forms`, `governance/PLAN.yaml`.

## What I did not read

- The probe's run-lines file beyond its first lines and the lines on column names, found by search: the whole file is over the reading tool's size limit. Its test file in part only.
- The forms of the several-features piece, the line width, P-A and P-B: by search for shared files, not whole. Section 10 rests on that.
- docs/02, 04, 06 and 10, and ADR-016, 023, 032 and 034: by search for `describe` and column names only.
- `engine/src/attributes.rs` and `engine/src/predicate.rs`: by search only. M16's exact site is for the worker to fix.
- The built code of piece 1 itself: only its form and its build gate.
- `renderer/bundle-viewer`: by search; it reads column names from the manifest.

REPORT PATH: state/drafts/2026-12-22-the-files-own-name-beside-the-shown-one-names-piece-3-full-form-lead-data-draft.md

No call was refused. Two reads were cut by the reading tool's size limit, not by a hook or a check: the probe's run-lines file, and one range of KNOWN-LIMITATIONS.md, whose needed items I then read in smaller parts.

---

*Custodian's filing note (2026-12-23): lead-data's draft of the full form of piece 3 of the names group, as it arrived (32176 bytes, sha256 32c634acf58650b55499a5018c2597eddb652abe7eab9bffe8d34f5269a2f9cb). It is a draft and binds nothing. It was drafted at the main it names; piece 2 has since been cut and no longer changes `engine/src/dataset.rs`, so its section 10 is out of date in that one row. Both form gates read this text; the corrections go into the form's one commit.*
