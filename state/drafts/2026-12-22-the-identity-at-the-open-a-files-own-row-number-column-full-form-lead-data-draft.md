PIECE 1 FORM: drafted; files 15 (40 if a literal), lines at most 980 (1,260 if a literal); refused: any open that would end on the session tier while the file's own top level holds a column named `file_row_number` in any letter case, plain or set aside; text, negative and null values covered yes; tests 16 new and 3 changed, red on the base 9 (3 more do not exist or compile there); mutations 20; wire change if the third value is a literal: the next literal after P-A's, with every fixture that carries it; if not: one dated note in SKP-V0 §8 and one new error fixture; strings proposed 6, plus the ADR-016 note; posture (a) changes nothing (b) changes nothing (c) changes nothing; OPEN POINTS 8

REPORT PATH: state/drafts/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-full-form-lead-data-draft.md

No ruled item was found that cannot hold. One needs a decision. If the architect says "literal", piece 1 must wait for P-A, and P-A waits for the human's word (ADV-2026-12-22-14). That conflicts with piece 1's place "behind nothing" (ADV-2026-12-22-18). See open point 1.

Everything here comes from reading. I ran nothing. Every run fact is the tester's (`state/consults/2026-12-22-a-files-own-row-number-column-the-engine-probe-and-one-run-of-the-app-tester-report.md`). Base: main `b6050e8a4a40f8c8022ddf5c2afba12b8f0bb22d`.

# Part 1. What the code shows today

1. **The identity decision is the last refusal of the open.** `open_inner` in `engine/src/dataset.rs` calls `admit_identity` after the partitioned-source, metadata, encoding, CRS, name-alignment, geometry, covering and coordinate checks.
2. **The file's own names are already in hand there.** `read_file_names` has run its one `parquet_schema` statement and returned `file_names: NameNode`, the names before DuckDB renames any. Passing it to `admit_identity` adds no read and no statement, so ruling 6 holds.
3. **The compare already exists.** `case_matches` (same file) compares a list of `NameNode` with a name, ignoring ASCII case.
4. **The session tier is admitted at two places only:** the no-field arm of `admit_identity`, after its `Mapped` refusal, and the `IdentityUnusable` arm of `set_aside_outcome`. Neither looks at the file's own names.
5. **Which column wins.** On the session tier the engine reads `IdSource::source_column`, which is `file_row_number`. By the tester's run, a file's own column of that name is returned in its place, in other letter case too. Text, negative and null values open, and every stream then fails.
6. **Untrue refusal 1:** the `Mapped` no-field arm always says "the file has no such column" (verbatim). It is untrue when the file holds the declared name and DuckDB reads it under another (consult N6-b: `Key`, read as `Key_1`).
7. **Untrue refusal 2:** arm (b) of the set-aside branch says "the file has no column named `id` to set aside" (verbatim). It is untrue for a file with `ID` then `id`, where `id` is read as `id_1` (N5-b).
8. **The tier builder.** `identity_file_index` in `engine/src/lod.rs` refuses a session ordinal as `Source`, with the text "the dataset's identity is the session ordinal; no column of the file holds it" (verbatim). If that refusal is deleted and the file has no such column, its last arm still refuses, also as `Source`. So the existing test needs to read the words to keep its mutation.
9. **The wire.** `error_of` in `kernel/src/skp.rs` sends `IdentityUnusable` as `engine.identity_unusable` with `column`, `detail`, `candidate_columns` and `identity_source`, and passes the last through. No kernel product line has to change.
10. **The shell, direct open.** In `frontends/shell/src/admission/AdmissionPanel.tsx`:
    - `formFamilyForCode` opens the declaration form on that code alone, with the refusal's candidates and a typed name. So the way to declare a column is there today.
    - `rowPositionOffer` offers row position only when `column` is `id` and `identity_source` is `file:id`. The new refusal has neither, so nothing is offered where it must not be.
11. **The shell, reopen.** A reopen's refusal opens no form (`runAdmitPath` sets `formFamily` to `null` when `options.reopen` is set). With no row-position offer either, that refusal has no control beside it.

**What differs from my consult, or was not in it**
- **D-1. The message prefix would be untrue.** The `Display` of `IdentityUnusable` begins "refused: `{column}` cannot serve as stable feature identity". A unique `file_row_number` column can serve once it is declared. The form gives the new case a `Display` of its own.
- **D-2. The `column` field.** The consult's default was the constant `file_row_number`. The form gives the file's own spelling, which is the name the user can declare.
- **D-3. The row-position offer can be untrue.** For a file with an unusable `id` and this column, the shell still offers row position after the first refusal, and its words (`ROW_POSITION_EXPLANATION` in `RowPositionChoice.tsx`) say the file can be opened that way. After this piece the choice is refused. On a direct open the declaration form is then on screen. Open point 3.
- **D-4. The size.** The consult estimated about 250 lines in 6 or 7 files. The form's ceiling is 980 in 15, of which product code is about 240.

# Part 2. The form

FORM BEGINS
# The identity at the open: a file's own `file_row_number` column: preregistration, full form

- **Title and authority.** The PLAN node for piece 1 of the names consult, placed by ADV-2026-12-22-15 and graded S1 by ADV-2026-12-22-18.
- **Governed by:** ADR-016 (Amendments 1, 2 and 3); ADR-010 rule 2; `governance/AUTONOMY.md` §21a and §21c; `docs/PREREGISTRATION-TEMPLATE.md`.
- **Grounds** (ADV-2026-11-18-02 item 2): architecture.
- **Drafted by** lead-data, by reading only. It decides nothing that a gate, the advisor or the human decides.
- **Base:** main at `b6050e8a4a40f8c8022ddf5c2afba12b8f0bb22d`. The build is cut from main after the form gates.
- **Committed before any code.** Append-only once committed.
- **Prior art.** The reuse lookup printed: `No prior art recorded for "feature identity id column row number". Research it before planning an implementation.` That research is the consult `state/consults/2026-12-22-the-open-chooses-among-a-files-declarations-and-names-the-file-does-not-hold-lead-data-consult.md` and the two runs in `state/consults/2026-12-22-a-files-own-row-number-column-the-engine-probe-and-one-run-of-the-app-tester-report.md`.

## §0. Disclosure

**Facts from the tester's runs**
- Files with no `id` and a column of their own named `file_row_number` opened as `session-ordinal:file_row_number`. This held for ten sevens, for 9 down to 0, for a column named `FILE_ROW_NUMBER`, and for text, negative and null values.
- Text, negative and null values then failed every stream. The other files streamed the column's values as ids.
- DuckDB's own row-number option refuses a file that holds such a column. That way is closed (ADV-2026-12-22-18).
- In the app, one such file drew 537 features of 4096 with the whole grid in view.

**Facts from the code:** `admit_identity` runs last among the open's refusals, and the file's own names are in hand there.

**Hypotheses this form does not hide**
- H1. DuckDB binds the name ignoring ASCII case only. The run covers one upper-case spelling. O2 covers a second.
- H2. Of two columns that differ only in case, the first in file order keeps its name and the later one gains a suffix. The consult's probe shows this for `key` and `Key`. O4 tests it for this name.

## §1. Claims

May claim, once the tests pass:
- **C1.** No open ends on the session tier when the file's top level holds a column named `file_row_number` in any ASCII letter case.
- **C2.** That holds whatever the column's type or values. In so many words: **a text, a negative and a null value in that column are refused at the open**, where today the open succeeds and every stream fails.
- **C3.** It holds for a plain open and for an open that sets aside the file's `id`.
- **C4.** The refusal reads no value and issues no statement.
- **C5.** A file with a usable `id`, or with a declared column that passes its checks, opens as before. The declared column may be this very column.
- **C6.** A declared name that the file holds but that is read under another name is refused with that other name. So is a set-aside of such an `id`.
- **C7.** The refusal reaches the wire as `engine.identity_unusable` with `identity_source` `session-ordinal:file_row_number`. The shell then shows the declaration form and offers no row position.

May not claim: anything about speed; anything about a file whose `id` was chosen among case twins; anything about the release branch.

**Falsifier, one no ordinary use meets:** a file whose top level holds such a column by the names `parquet_schema` lists, and that this build opens as `session-ordinal:file_row_number`. One such file falsifies C1.

## §2. The change

### §2.1 `engine/src/dataset.rs`

- **One new private function, `own_row_number_column(file: &NameNode) -> Option<&str>`.** It returns the file's own spelling of the first entry of `case_matches(&file.children, identity::FILE_ROW_NUMBER_COLUMN)`.
  - It reads the file's own names, before any renaming.
  - It reads top-level names only. A name inside a struct is not a column DuckDB binds here.
- **One new private function, `row_position_not_readable(own: &str, candidates: Vec<String>) -> EngineError`.** It is the one builder of the new refusal: `IdentityUnusable` with
  - `column`: the file's own spelling;
  - `detail`: S-1;
  - `candidate_columns`: as given;
  - `identity_source`: `IdSource::SessionOrdinal.as_envelope_value()`.
- **`admit_identity` takes `file: &NameNode`** after `schema`. Its one product call site passes `&file_names`.
- **The no-field arm:** after the `Mapped` refusal and before `Ok(new_session_ordinal(..))`, it returns the new refusal when `own_row_number_column` gives a name. The candidates are `candidate_identity_columns(schema)`.
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. Otherwise the detail stays as it is.
- **Set-aside arm (b):** when the file's own top level holds `id` byte for byte but no resident field is named `id`, the detail is S-3. Otherwise it stays as it is.
- **`set_aside_outcome` takes `file: &NameNode`.** In its `IdentityUnusable` arm, after it builds the candidate list without `id`, it returns the new refusal when `own_row_number_column` gives a name.
- **Doc comments:** `admit_identity` and `set_aside_outcome` say the above.

### §2.2 `engine/src/error.rs`

- The `Display` of `IdentityUnusable` gets a second form. When `identity_source` equals `IdSource::SessionOrdinal.as_envelope_value()` it writes `refused: {detail}`. Every other value keeps today's text byte for byte.
- Reason: today's prefix says the named column cannot serve as identity, and a unique column of that name can serve once declared.
- The variant's doc comment gains the seventh cause and the third value. The doc comment of `IdentitySetAsideRefused` gains the S-3 case.
- No new variant.

### §2.3 Comments and documents

- `engine/src/identity.rs`: one sentence on `FILE_ROW_NUMBER_COLUMN`. The name is the row position only in a file with no column of that name, and the open checks it.
- `kernel/src/skp.rs`: the comment beside `identity_source` in `error_of` names the third value. No product line changes.
- `engine/README.md`: the Identity bullet (S-6) and the owner's index pointers.
- `docs/adr/ADR-016…`: the note, in the advisor's words, appended at the end.
- `KNOWN-LIMITATIONS.md` item 3, its paragraph "On `main`": S-4, in the advisor's words.

### §2.4 The order against the other refusals

1. Every refusal of `open_inner` before `admit_identity` comes first, unchanged.
2. In a set-aside open: a declaration beside the choice, then no `id` (or S-3), then the native check with its scan. A serving `id` gives today's refusal. `Cancelled` and `Query` pass through. The new refusal comes last.
3. In a plain open: the lookup of `id` comes first. A file with a usable or unusable `id` never reaches the new refusal.
4. In a declared open: the lookup of the declared name comes first. The new refusal is never reached.

### §2.5 What is refused and what opens

"The column" is a top-level column named `file_row_number` in any ASCII letter case.

| The file and the open | Today | After |
|---|---|---|
| No `id`, no column, no declaration | session tier | the same |
| No `id`, the column, integer: repeated, permuted, or equal to the row positions | session tier, the column's values as ids | **refused, S-1** |
| No `id`, the column, text | opens; every stream fails | **refused, S-1** |
| No `id`, the column, a negative value | opens; every stream fails | **refused, S-1** |
| No `id`, the column, a null value | opens; every stream fails | **refused, S-1** |
| No `id`, the column as `FILE_ROW_NUMBER` | as the first spelling | **refused, S-1, naming that spelling** |
| No `id`, two columns that differ only in case | session tier, the first one's values | **refused, S-1, naming the first** |
| The name only inside a struct, or as part of a longer name | session tier | the same |
| A usable `id` beside the column | `file:id` | the same |
| An unusable `id` beside the column, no choice | refused, `file:id` | the same |
| The same, set aside | session tier, the column's values | **refused, S-1, candidates without `id`** |
| A usable `id` beside the column, set aside | refused: the `id` serves | the same |
| Another column declared, and it passes | `mapped:<column>` | the same |
| The column itself declared, unique, no negative, no null | `mapped:file_row_number` | the same |
| The column itself declared; text, negative, null or repeated | refused by today's checks | the same |
| `file_row_number` declared; the file holds only `FILE_ROW_NUMBER` | refused, "no such column" | the same; true, because names match byte for byte |
| A declared name the file holds but reads under another name | refused, untrue detail | **refused, S-2** |
| Set-aside of an `id` read under another name | refused, untrue detail | **refused, S-3** |

A column whose values equal the row positions is refused too. Telling it apart would need a read of the whole column (ADV-2026-12-22-15 item 3).

### §2.6 The wire, both answers ready

Whether a third value of `identity_source` is a new literal is the architect's to say in the form gate.

**In both cases:**
- `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json` is new. It is exactly what the host answers for K1's file.
- `protocol/skp/tests/fixtures.rs` gains P1.
- The shell's `src/skp/__tests__/fixtures.test.ts` gains W1.
- No request, reply, code or field is added.

**If it is not a literal:**
- `protocol/skp/SKP-V0.md`: S-5 as a dated note after the last entry of §8. Its precedent is the §8 note on a `relink` after a refused locator.
- `protocol/skp/src/v0/mod.rs`: one doc sentence.
- `SKP_VERSION` stays.

**If it is a literal,** it is the next one free after the one piece P-A takes. In addition to the above:
- `SKP-V0.md`: S-5 as a version entry in place of the note, and the literal wherever the document gives the current one.
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs`: its three mentions, where they mean the current version.
- `protocol/skp/tests/fixtures.rs`: its literals, the version test and the next-version check.
- The twelve request fixtures of `protocol/skp/tests/data/` that carry `skp`: cancel, close_dataset, describe, open_dataset (three), record_step (three), viewport_query (three).
- The conformance fixtures `refusals-any-layer.json`, `refusals-at-deserialize.json` and `requests-accept.json`, and the conformance README. The fixture that names an unsupported future version moves on by one.
- The shell's literal and its mentions: `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts`, `src-tauri/src/commands.rs`.
- The shell's tests that carry it: `client.test.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`, `saveProject.test.ts`.
- All in one commit.

### §2.7 What the user sees, by reading the shell

**Direct open, no usable `id`:**
1. The engine refuses. The kernel sends `engine.identity_unusable`.
2. `RefusalBlock` shows the message, `refused: ` and S-1, and the fields.
3. `IdentityDeclarationForm` shows the file's integer columns, none preselected, and a field for a typed name. When this column holds integers it is in the list.
4. No row-position choice is shown.
5. A declared column that passes opens the file.

**Direct open, unusable `id`:**
1. Today's refusal, with the form and the row-position choice.
2. If the choice is taken, the refusal above follows. The form stays, now without `id`. The choice is not offered again.

**Reopen of a project saved over such a file, with no declared column:**
1. The refusal shows with the shell's line for an engine refusal at a reopen.
2. No form and no choice is shown. The user opens the file itself, declares a column and saves again.

**No shell product code changes.** In the literal case the literal constant and its comments change, nothing else.

## §3. Files the tests open

- **Engine tests:** a local writer in the new test file, in the style of `engine/tests/covering_case_collision.rs`: `ArrowWriter`, the column `geometry` as WKB polygons, EPSG:2056 from `fixture::LV95_PROJJSON`, ten rows. Columns are given as name and array, so names, types and nulls are free.
- **Kernel tests:** `fixture::write_hostile_names`, which takes the name of the identity-shaped column and further columns.
- **Tier test:** its own `identity_source`.
- No fixture function is added to `engine/src/fixture.rs`.

## §4. Tests

Each test carries its mutation in its doc comment.

**`engine/tests/own_row_number_column.rs` (new)**

| Id | Test | File and assertion | On the base |
|---|---|---|---|
| O1 | `a_file_with_its_own_row_number_column_and_no_id_is_refused_on_the_session_tier` | Ten sevens. The whole variant: `column` `file_row_number`, S-1, candidates `[file_row_number]`, the session value; and the exact message | red: it opens |
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling | red: it opens |
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Six files: text, one negative, one null, doubles, 9 down to 0, and 0 to 9. Same detail in all; candidates empty for text and doubles | red: the text file opens |
| O4 | `two_columns_differing_only_in_case_are_refused_and_each_is_declared_by_the_name_it_is_read_under` | `file_row_number` (100 on) and `FILE_ROW_NUMBER` (200 on). Refused, naming the first; candidates `[file_row_number, FILE_ROW_NUMBER_1]`; declaring the second opens and streams ids 200 to 209 | red: it opens |
| O5 | `a_usable_id_or_another_declared_column_beside_it_opens_as_before` | `id` (1000 on), sevens, `parcel_key`. Plain gives `file:id` and ids 1000 to 1009; `parcel_key` declared gives `mapped:parcel_key` | green |
| O6 | `the_column_itself_can_be_declared_and_its_own_values_are_the_ids` | Values 500 on: declared, opens, streams 500 to 509. Sevens: declared, refused as repeated with `mapped:file_row_number` | green |
| O7 | `a_longer_name_or_a_name_inside_a_struct_is_not_the_column` | (a) `file_row_number_1` and `my_file_row_number`; (b) a struct `props` with a child `file_row_number`. Both open on the session tier and stream ids 0 to 9 | green |
| O8 | `setting_aside_the_id_of_such_a_file_is_refused_too` | An integer `id` that repeats, sevens, `parcel_key`. Plain: refused, `file:id`. Set aside: S-1, the session value, candidates `[file_row_number, parcel_key]` | red: the choice opens it |
| O9 | `setting_aside_an_id_that_serves_is_still_refused_as_serving` | A unique `id` and sevens, set aside. Today's words | green |
| O10 | `a_declared_name_read_under_another_name_is_refused_with_that_name` | `key` and `Key`. `Key` declared: S-2 with `Key_1`. `KEY` and `absent` declared: "the file has no such column" | red at S-2 |
| O11 | `setting_aside_an_id_read_under_another_name_is_refused_with_that_name` | `ID` then `id`: S-3 with `id_1`. A file with neither: today's words | red at S-3 |

**`engine/src/dataset.rs`, in-file**

| U1 | `the_row_number_refusal_issues_no_statement` | `admit_identity` with a schema and a `NameNode` holding the column and a path that does not exist. It returns `IdentityUnusable`; a statement would have returned `Query` | does not compile |
|---|---|---|---|

**`kernel/tests/own_row_number_column_skp.rs` (new), through `SkpHost::open_dataset`**

| Id | Test | File and assertion | On the base |
|---|---|---|---|
| K1 | `the_row_number_refusal_reaches_the_wire_as_the_fixture_and_a_declared_column_opens` | `file_row_number` and `parcel_key`. The `SkpError` equals the new fixture, member for member; `parcel_key` declared opens as `mapped:parcel_key` | red: it opens |
| K2 | `the_row_number_refusal_of_a_set_aside_open_reaches_the_wire` | `file_row_number` and a text `id`. Plain: `file:id`. Set aside: `engine.identity_unusable`, the session value, candidates `file_row_number` | red: the choice opens it |

**Protocol and shell**

| Id | Test | Assertion | On the base |
|---|---|---|---|
| P1 | `the_row_number_refusal_fixture_carries_the_session_value` (`protocol/skp/tests/fixtures.rs`) | The fixture reads as `SkpError`, round-trips, has exactly the four fields, and `identity_source` is the session value | no fixture |
| W1 | `the_row_number_refusal_opens_the_declaration_form_and_offers_no_row_position` (`fixtures.test.ts`) | The same fixture through `formatRefusal`: `formFamilyForCode` gives `identity`, `rowPositionOffer` gives `null`, `splitCandidateColumns` gives the two names | no fixture |

**The seam.** K1 holds the fixture to what the host really answers, and W1 runs the shell's functions on that same fixture. So the shell is tested on the real shape.

### Existing tests that change

1. **`an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`** (`engine/tests/lod_tier_builder.rs`).
   - Why: its file C holds `file_row_number` and no `id`, and will no longer open.
   - Change: the column becomes `parcel_key` with the same offset. The `Source` arm also asserts that the text says the identity is the session ordinal.
   - Its mutation stays "delete the refusal of a session-ordinal identity". The build would then be refused by the last arm of `identity_file_index`, also as `Source`, so the kind alone would not turn the test red. The new words do. Its mutation comment says so.
2. **`a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`** (`engine/src/dataset.rs`): the new argument only.
3. **The unit test of `set_aside_outcome`** in the same file, with its `Cancelled` and `Query` cases: the new argument only.

No other test in the engine or the kernel opens a file with its own such column (by search). `engine/tests/session_identity.rs` is not touched, because a doc comment in `engine/src/identity.rs` cites it by line.

### Mutations

| Id | The line changed | Turns red |
|---|---|---|
| M1 | The check in the no-field arm deleted | O1 at "the open is refused"; O2, O3, O4, K1, U1 |
| M2 | `case_matches` in `own_row_number_column` replaced by a byte-equal search | O2 at its first file |
| M3 | The check in `set_aside_outcome` deleted | O8 at the set-aside open; K2 |
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6 |
| M5 | At the head, a refusal when the declared name is this column | O6 at its first open |
| M6 | The compare made "contains" | O7 (a) |
| M7 | The compare also walks `children` | O7 (b) |
| M8 | In the set-aside branch, the check moved before the native call | O9 at the variant |
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1 |
| M10 | The set-aside candidates given without the filter on `id` | O8 at the candidates |
| M11 | The second form of `Display` deleted | O1 at the message; K1 |
| M12 | The S-2 branch deleted | O10 at `Key` |
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY` |
| M14 | The S-3 branch deleted | O11 at its first file |
| M15 | `run_identity_scan` called before the check in the no-field arm | U1, with `Query` |
| M16 | `first` replaced by `last` in `own_row_number_column` | O4 at `column` |
| M17 | The check made only when the matched field is an integer | O3 at the text file |
| M18 | `lod.rs`: the session refusal deleted | the changed tier test, at the words |
| M19 | The fixture's `identity_source` set to `file:id` | P1; K1 |
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer |

The report gives each changed line. A record that a mutation was seen red names its run.

## §5. Predictions, invalidators, gaps

**Predictions**
- P-1. Nine tests are red on the base for the reasons above. O5, O6, O7 and O9 are green on the base and after.
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit. The literal case edits only the literals.
- P-3. K1's error equals the fixture with no edit to `error_of`.

**Declared unchanged:** every message of `IdentityUnusable` other than the new case and S-2; every message of `IdentitySetAsideRefused` other than S-3; the native scan and its counter; `candidate_identity_columns`; every stream, filter and projection path; the data plane.

**Invalidators, each stops the build and goes to the advisor**
- I-1. A base run in which O1's file does not open.
- I-2. O4's second column read under a name other than `FILE_ROW_NUMBER_1`.
- I-3. An existing test that must change and is not in §4.
- I-4. Any need for a statement or a read at the open.

**Declared limits**
- L1. For an unusable `id` beside the column, the shell still offers row position, and the choice is then refused. The offer's words are not true of that file.
- L2. A project saved over such a file on the session tier is refused at its reopen, with no control beside the refusal.
- L3. A file with `ID` then `id` still opens on the session tier. Which name is the identity is not this piece's.
- L4. A declared name that names one column of the file and is read as another still opens on the column it is read as. That is the yardstick the tier builder's piece followed.
- L5. A column whose values are exactly the row positions is refused although nothing would go wrong.
- L6. Letter case outside ASCII, and a name that holds U+0000, are not tested. By the code neither equals the name.
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.

**No added read.** `open_inner` issues the same statements in the same order. The new code compares names already in memory. U1 shows it for the refusal, and the gates read it for the open. **No speed claim is made, in either direction.**

## §6. Runs

| Run | What | Stop at |
|---|---|---|
| R1 | The new engine and kernel tests on the base, U1 left out, as not compiling there | 60 minutes, or a log over 20 MB |
| R2 | The engine's and the kernel's whole test runs at the head | 120 minutes, or 50 MB |
| R3 | M1 to M20, one at a time, each with the narrow test it names | 180 minutes in all, or 20 MB each |
| R4 | The protocol crate's tests; the shell's unit tests and type check | 60 minutes, or 20 MB |

These are stops, not estimates. A run that reaches one is reported, not repeated. No measured run and no launch of the app is part of the piece. No retry, sleep, longer timeout or skip is added. The changed tier test keeps its present off-Windows attribute word for word.

## §7. Ceilings

Insertions plus deletions, comments and tests counted, by `git diff --numstat origin/main...HEAD`. This form is not counted.

| File | Ceiling |
|---|---|
| `engine/src/dataset.rs` | 190 |
| `engine/src/error.rs` | 40 |
| `engine/src/identity.rs` (doc comment) | 10 |
| `engine/tests/own_row_number_column.rs` (new) | 420 |
| `engine/tests/lod_tier_builder.rs` | 30 |
| `engine/README.md` | 14 |
| `kernel/src/skp.rs` (comment) | 8 |
| `kernel/tests/own_row_number_column_skp.rs` (new) | 180 |
| `protocol/skp/SKP-V0.md` | 24 |
| `protocol/skp/src/v0/mod.rs` (doc comment) | 4 |
| `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json` (new) | 10 |
| `protocol/skp/tests/fixtures.rs` | 14 |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 14 |
| `docs/adr/ADR-016…` (the note) | 16 |
| `KNOWN-LIMITATIONS.md` | 6 |
| **Total, not a literal** | **980 over 15 files** |

**If it is a literal, added:**

| Files | Lines |
|---|---|
| Three conformance fixtures and their README (4 files) | 140 |
| Twelve request fixtures | 24 |
| `protocol/skp/src/v0/commands.rs` | 6 |
| The eight shell files of §2.6 | 52 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **280 over 25 files** |
| **Total, a literal** | **1,260 over 40 files** |

An overrun is class 8, and this section is not edited to match.

## §8. Block on sight

1. A change on the release branch, in a `Cargo.toml`, a lockfile or a CI workflow.
2. A new statement, read or connection at the open.
3. DuckDB's row-number option asked for anywhere.
4. The column's values or type read to decide the refusal.
5. The check reached by an open with a usable `id` or a declared column.
6. The compare made on names after renaming.
7. The new refusal carrying `file:id`.
8. A new `EngineError` variant, wire code, field or `pub` item.
9. A changed word in any refusal §5 declares unchanged.
10. A string other than the advisor's ruled one.
11. A change to shell product code, other than the literal in the literal case.
12. A changed assertion in an existing test not listed in §4.
13. An edit above the end of ADR-016, or an edit of `engine/tests/session_identity.rs`.
14. A claim about speed.
15. A literal changed without every fixture in the same commit.

## §9. Gates, posture, the three rules

- **Form gates:** the architect and the reviewer. The architect's says whether the third value is a literal. The advisor then rules the strings and the note.
- **Build gates:** the reviewer and the architect, after R1 to R4.

**Posture,** the drafter's reading; each gate says its own:
- (a) **docs/09: changes nothing.** The predicate's admission, the bundled engine and the extension settings are untouched. No caller text newly reaches SQL.
- (b) **How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No ticket, frame, origin or field of it.
- (c) **What the page may call, its commands and `capabilities/`: changes nothing.** `open_dataset` keeps its members. Fewer files open.

**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.

**Drafter's checks**
- ADR-006: an open is not an undoable operation, and no class changes.
- docs/02: the decision is the engine's, the kernel passes it on, the shell reads it.
- Engine messages state engine facts (round 7): S-1 to S-3 give no advice.
- Every new function has a product caller, `open_inner` through `admit_identity`.

## §10. Order and the records

- Not built beside `engine-open-neighbour-reads-unbound-to-cancel`, nor beside pieces 2 and 3 of the same consult (ADV-2026-12-22-15).
- Not built beside piece P-A of the covering fix: both change `protocol/`.
- The PLAN node is kept on main by the custodian. The branch carries no PLAN file and no generated file.
- `KNOWN-LIMITATIONS.md`: item 3's paragraph only. No other item is promised.

## §11. Amendments

None.
FORM ENDS

# Part 3. The strings and the note, as drafts

Each is a proposal. The advisor rules them after the gates.

**S-1.** The new refusal's `detail`. Place: `row_position_not_readable`, `engine/src/dataset.rs`. Purpose: say why this file has no readable row position.

> the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column's values and not the row position, so the file cannot be identified by row position

The whole message is `refused: ` and this.
- "holds a column of its own named `{own}`": `own_row_number_column` found it among the names `parquet_schema` listed, in the file's own spelling.
- "a read of `file_row_number` returns that column's values": the tester's streams, and the upper-case file for the other spelling.
- "and not the row position": the same runs. The ids delivered were the column's.
- "cannot be identified by row position": the session tier's one source column is `file_row_number` (`IdSource::source_column`), and DuckDB's option refuses such a file.
- It is also true of a set-aside open, because it does not say the file has no `id`.

**S-2.** Declared column. Place: the `Mapped` no-field arm of `admit_identity`.

> the file holds `{declared}`, but that column is read under the name {read names}, so the declared name does not read it

- "the file holds": the byte-equal match among the file's own names.
- "is read under the name": the resident field at the same position.
- "does not read it": the arm is reached only when no resident field has the declared name.
- When the file holds the name twice, both read names are listed, each in backticks, and "that column is" becomes "those columns are".
- The shape is that of the present message on `geo.primary_column` in `check_geometry_column`.

**S-3.** Set-aside. Place: arm (b) of `admit_identity`.

> the file holds `id`, but that column is read under the name {read names}, so there is no column read as `id` to set aside

The clauses are checked as for S-2. "to set aside" keeps the present refusal's words.

**S-4.** `KNOWN-LIMITATIONS.md` item 3, "On `main`" paragraph, inserted after its first sentence.

> One kind of such file is still refused: a file with a column of its own named `file_row_number`, in capitals or not, because the app reads the row position under that name. The app then asks you to declare an identity column, which may be that column. A project saved earlier over such a file, with no declared column, is refused when it is opened, and no form is shown there; open the file itself and declare a column.

- **Whose words.** By the item's own comment, the paragraph's first sentence is the human's and untouched. The three on the row-position choice were replaced as the human approved on 2026-11-26. The sentences on the offer are the advisor's under the delegation of 2026-11-13. S-4 changes no sentence. Its words would be the advisor's, and the comment would say so.
- "still refused": O1, O2. "may be that column": O6. "asks you to declare": `formFamilyForCode`, W1. "no form is shown there": `runAdmitPath` sets no form family for a reopen.
- After the insertion the first sentence reads with its exception directly after it. If the advisor holds that the first sentence itself must change, that is the human's.
- "Chosen, it opens as a file without an `id` column does" stays true: such a file without an `id` is refused as well.

**S-5.** `protocol/skp/SKP-V0.md` §8. As a note if not a literal; under a version heading if one.

> `engine.identity_unusable`'s field `identity_source` has a third value, `session-ordinal:file_row_number`. The engine found no usable `id` and no declaration, so it would have used the row position, and it refused because the file has a column of its own named `file_row_number`, in any letter case. `column` gives that column's name as the file spells it. The value is one of those `describe.identity.source` already has (§1). No field, code, request or reply changes. A client offers the row-position choice beside `file:id` only, as before, so it does not offer it here.

- "one of those `describe.identity.source` already has": §1's `identity` block lists it.
- "as before": the skp/0.17 entry already says a refusal with another value is not offered the choice.
- "found no usable `id`" covers both the plain and the set-aside open.

**S-6.** `engine/README.md`, the Identity bullet, after its second sentence.

> Such a source with a column of its own named `file_row_number`, in any letter case, is refused by name instead, because that column takes the place of the row number.

**The note for ADR-016,** appended at its end:

> ## Note <date>: a file with a `file_row_number` column of its own
>
> *The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed.*
>
> Amendment 1, item 1 identifies a feature of a single file with no identity column by its row position, read under the name `file_row_number`. When the file has a column of its own with that name, in any letter case, a read of the name returns that column and not the position. The row position of such a file cannot be read, so the session tier does not serve it. The open is refused, whatever the column's type or values, and the user can declare a column of the file as its identity, that column included.
>
> The same holds for an open that sets aside the file's own `id` (Amendment 3). The candidate list is as each amendment gives it. No other tier changes.

- "read under the name": Amendment 1 items 1 and 5; `IdSource::source_column`.
- "in any letter case": the tester's upper-case file; O2.
- "whatever the column's type or values": O3.
- "that column included": O6.
- "as each amendment gives it": `candidate_identity_columns`, less `id` on the set-aside path; O1, O8.

# Part 4. Open points

1. **A literal, and the order with P-A.** If the third value is a literal, ruling 5 puts piece 1 behind P-A, and P-A waits for the human's word. Default: if the architect says "literal" and P-A has not merged when piece 1 is ready, the advisor is asked to let piece 1 take the next free literal and P-A the one after.
2. **The literal itself, the facts for the architect.**
   - For a literal: the skp/0.17 entry lists two values, and a client written to that list meets a third.
   - Against: no type, field, code or member changes; §1 already lists the value; and the skp/0.17 entry already says what a client does with another value.
   - Default: none, it is the architect's.
3. **The row-position offer where it will be refused (L1).** Default: leave it, declared. Correcting it means either the shell's words, which are the advisor's, or a new fact on the first refusal, which is a wire change.
4. **A project over such a file (L2).** Default: leave it, and say it in S-4. A form at a reopen is a decision of its own.
5. **`column` as the file's own spelling, not the constant (D-2).** Default: the file's spelling.
6. **The second form of `Display` (D-1).** Default: as drafted. The alternative is a new variant with the same wire code, which touches `error_of`.
7. **No e2e case.** Default: none. K1 and W1 share one fixture that is the host's real answer. If a gate wants the app's own run, it is one case in `frontends/shell/e2e/admission-remediation.mjs`, one generator in `kernel/tests/manual_walkthrough_fixtures.rs` and a line in the e2e README, and §7 grows before any code.
8. **If piece 1 is not merged within the week.** ADV-2026-12-22-15 item 3 has the advisor word a KNOWN-LIMITATIONS item for the fault as it stands. Default: S-4 then replaces that item at the merge.

# Part 5. Order and neighbours

| Neighbour | Shared | Beside it? |
|---|---|---|
| P-A | `protocol/skp/SKP-V0.md`, `mod.rs`, `fixtures.rs`; `kernel/src/skp.rs` in other functions; in the literal case every literal file as well. In the engine P-A changes `stream.rs`, `wkb.rs` and `lib.rs`, which piece 1 does not | No. Either order if not a literal; see point 1 if it is |
| P-B | `KNOWN-LIMITATIONS.md`, by its file table. No engine or protocol file | Yes; the second takes main in |
| `engine-open-neighbour-reads-unbound-to-cancel` | `engine/src/dataset.rs`: `open_inner`, `read_kv_metadata`, `probe_schema` | No, as ruled |
| Piece 2, the geometry metadata | `engine/src/dataset.rs`, `engine/README.md` | No; one at a time, as ruled |
| Piece 3, the file's own name beside the shown one | `engine/src/dataset.rs`, the names `NameNode` holds, `protocol/`. S-2 and S-3 already give both names in a message, and piece 3 should reuse the same positional lookup | No; one at a time, as ruled |
| The repairs of leads A, B and C | None found; they are shell files | Yes |

Each statement about P-A and P-B is from the drafts at this base.

# Part 6. What I read

All under `D:/wt/read-main-b6050e8a` unless said.

**Whole**
- `D:/wt-data/p1-form-1222/adv-15.md` and `D:/wt-data/p1-form-1222/adv-18.md`
- the names consult; the tester report; the probe file
- `docs/PREREGISTRATION-TEMPLATE.md`; `docs/adr/ADR-016…`; `.claude/agents/architect.md`
- `engine/src/identity.rs`
- `governance/forms/engine/LOD-TIER-IDENTITY-BINDS-FILE-NAME-PREREGISTRATION.md`
- the shell's `AdmissionPanel.tsx`, `IdentityDeclarationForm.tsx`, `RowPositionChoice.tsx` and `formatRefusal.ts`

**In part**
- `engine/src/`: `dataset.rs`, `error.rs`, `lod.rs`, `fixture.rs`, `addressability.rs`; `engine/README.md`
- `engine/tests/`: `lod_tier_builder.rs`, `session_identity.rs`, `text_id_set_aside_session_tier.rs`, `covering_case_collision.rs`
- `kernel/src/skp.rs`; `kernel/tests/skp_admission_remediation.rs`
- `protocol/skp/SKP-V0.md`; `protocol/skp/tests/fixtures.rs`; the first `identity_unusable` fixture
- `KNOWN-LIMITATIONS.md` items 2 to 4; `governance/AUTONOMY.md` §21
- `governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, §6 to §11 and its headings

**By search only**
- `engine/src/predicate.rs`, `stream.rs` and `attributes.rs`; `kernel/src/publish/mod.rs`; `kernel/Cargo.toml`; other tests of the engine and the kernel
- the `skp/0.18` literals; the shell's other files, its tests and `e2e/admission-remediation.mjs`
- `governance/PLAN.yaml`, the neighbour node; `docs/09_Security_and_Privacy.md`; the P-A and P-B drafts

**Not read**
- the run-lines file of the two runs
- ADR-019 and ADR-020: posture (b) rests on the piece touching no data-plane file
- `frontends/shell/src-tauri/capabilities/default.json`: listed, not opened
- the drafts for leads A, B and C: their row in Part 5 rests on P-B's own table of neighbours
- the kernel's project code for L2: that such a project can exist rests on item 3 of `KNOWN-LIMITATIONS.md` and on the shell's reopen path
- `protocol/skp/tests/conformance/README.md`: its place in the literal case is from the P-A draft

Departures from the brief:
1. The posture's grounds for ADR-019, ADR-020 and `capabilities/` are by the piece's file list, not by reading those files.
2. The run-lines file was named to be read and was not. The tester report was used.
3. The form's line total is well above the consult's estimate (D-4).
4. Three searches printed more than the tool shows. Two were run again in parts and one was narrowed. No saved copy was opened. Later searches cut some long single lines, and nothing here rests on a cut line.

REPORT PATH: state/drafts/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-full-form-lead-data-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): lead-data's draft of the full form for the first piece of the names group, ordered by ADV-2026-12-22-15 and widened by ADV-2026-12-22-18, as it arrived, its lines without the two-space indent the message frame adds (43748 bytes, sha256 1ef84d6d866e57b4664ed612835ad6afd9a4579c95c35309265b1f2d5369a843). A draft: it goes to the advisor first, then to its two form gates, and is committed as a form once, corrected, before any code. The strings and the note for ADR-016 in it are proposals.*
