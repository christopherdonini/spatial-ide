# The identity at the open: a file's own `file_row_number` column: preregistration, full form

- **Title and authority.** The PLAN node `file-column-named-as-the-engines-row-number-column`, piece 1 of the names consult, placed by ADV-2026-12-22-15, graded S1 by ADV-2026-12-22-18, sent to its gates by ADV-2026-12-22-29.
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
- H3. A read of `file_row_number` gives the row position when the name stands only inside a struct. No run this form cites shows it. O7 tests it.

## §1. Claims

May claim, once the tests pass:
- **C1.** No open ends on the session tier when the file's top level holds a column named `file_row_number` in any ASCII letter case.
- **C2.** That holds whatever the column's type or values. In so many words: **a text, a negative and a null value in that column are refused at the open**, where today the open succeeds and every stream fails.
- **C3.** It holds for a plain open and for an open that sets aside the file's `id`.
- **C4.** The refusal reads no value and issues no statement.
- **C5.** A file with a usable `id`, or with a declared column that passes its checks, opens as before. The declared column may be this very column.
- **C6.** A declared name that the file holds, and that no column is read under, is refused with the name or names its columns are read under. So is a set-aside of such an `id`. A declared name that another column is read under is judged on that other column, as today (L4).
- **C7.** The refusal reaches the wire as `engine.identity_unusable` with `identity_source` `session-ordinal:file_row_number`. Beside it the shell offers no row position. At a direct open it shows the declaration form; at a reopen and at Recover it shows no form (§2.7).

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
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. The declared name and every read name go into the detail through `render_visible_escape`, as `check_geometry_column` does it, so no raw U+0000 of a name reaches the message. Several names are written by `ticked`. Otherwise the detail stays as it is.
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
- `KNOWN-LIMITATIONS.md`: S-4 as an item of its own, in the advisor's words, at the end of the list "On main since v0.1.0", at the next number free on main when the piece last takes main in. Item 3 is not edited: its touched sentences are the human's or were approved by the human (ADV-2026-12-22-29 item 5). If an item for the fault as it stands is on main by then (ADV-2026-12-22-15 item 3, point 12), S-4 replaces it.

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
| The column itself declared; text, negative, null or repeated | refused by today's checks (the engine's own `skip_uniqueness_check`, which the wire cannot send, still passes over the values) | the same |
| `file_row_number` declared; the file holds only `FILE_ROW_NUMBER` | refused, "no such column" | the same; true, because names match byte for byte |
| A declared name the file holds, and no column is read under it | refused, untrue detail | **refused, S-2** |
| A declared name the file holds, and another column is read under it (`ID_1` in a file with `id`, `ID`, `ID_1`) | judged on that other column; opens when it passes (L4) | the same |
| Set-aside of an `id` read under another name, with or without the column | refused, untrue detail | **refused, S-3** |
| An `id` read under another name (`ID`, then `id`) beside the column, no choice | session tier, the column's values | **refused, S-1** |
| No `id`, the column, set aside | refused: no `id` to set aside | the same |

A column whose values equal the row positions is refused too. Telling it apart would need a read of the whole column (ADV-2026-12-22-15 item 3).

### §2.6 The wire

The third value of `identity_source` needs a new protocol literal: the architect's form gate says so. This form names no number. The piece takes the next literal free on main when it last takes main in before its merge (ADV-2026-12-22-29 item 2). Below, "the literal" is that one.

**The new case:**
- `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json` is new. It is exactly what the host answers for K1's file.
- `protocol/skp/tests/fixtures.rs` gains P1.
- The shell's `src/skp/__tests__/fixtures.test.ts` gains W1.
- `protocol/skp/SKP-V0.md` §1, the paragraph on `set_aside_file_id`, and the doc comment on that member in `protocol/skp/src/v0/commands.rs`: one sentence each, the advisor's, that over a file with a column of its own named `file_row_number`, in any ASCII letter case, the choice is refused as `engine.identity_unusable` once the file's own `id` has been refused.
- No request, reply, code or field is added. Two codes gain a detail: `engine.identity_unusable` (S-1, S-2) and `engine.identity_set_aside_refused` (S-3).

**The literal, on both sides:**
- `protocol/skp/SKP-V0.md`: S-5 as the version's entry in §8, and the literal wherever the document gives the current one. The precedents are the two entries of §8 that added only values to `geometry.encoding`.
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. In `protocol/skp/src/v0/commands.rs` the three mentions stay, because they name the version that brought three commands; only the doc sentence above is added there.
- `protocol/skp/tests/fixtures.rs`: its literals, the version test and the next-version check.
- The twelve request fixtures of `protocol/skp/tests/data/` that carry `skp`: cancel, close_dataset, describe, open_dataset (three), record_step (three), viewport_query (three).
- The conformance fixtures `refusals-any-layer.json`, `refusals-at-deserialize.json` and `requests-accept.json`, and the conformance README. The fixture that names an unsupported future version moves on by one.
- The shell's literal: the constant `SKP_VERSION` in `src/skp/types.ts`, that line alone. Every other mention in `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts` and `src-tauri/src/commands.rs` names the version that brought the recovery commands, and stays.
- The shell's tests that carry it: `client.test.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`, `saveProject.test.ts`.
- All in one commit.

### §2.7 What the user sees, by reading the shell

**Direct open, no column read as `id`:**
1. The engine refuses. The kernel sends `engine.identity_unusable`.
2. `RefusalBlock` shows the message, `refused: ` and S-1, and the fields.
3. `IdentityDeclarationForm` shows the file's integer columns, none preselected, and a field for a typed name. When this column holds integers it is in the list.
4. No row-position choice is shown.
5. A declared column that passes opens the file.

**Direct open, unusable `id`:**
1. Today's refusal, with the form and the row-position choice.
2. If the choice is taken, the refusal above follows. The form stays, now without `id`. The choice is not offered again.

**Reopen of a project saved over such a file, with no declared column:**
1. No `id` in the file: the new refusal shows with the shell's line for an engine refusal at a reopen. No form and no choice is shown.
2. An unusable `id` beside the column: today's refusal shows with that line and the row-position choice, alone. If the choice is taken, the new refusal follows, with the shell's line for a reopen that carried the choice, and with no form and no choice.
3. In both, the user opens the file itself, declares a column and saves a project again.

**Recover of a session an earlier build left over such a file, opened with no declaration:** Recover sends the declaration the record holds, here none, and never the row-position choice. It is refused: by the new refusal when the file has no `id`, by today's when its `id` is unusable. No form and no choice is shown.

**No shell product code changes** but the one line of the protocol literal.

**The command line, by reading:** `publish-bundle` opens through `Dataset::open`, so it refuses such a file at the open, where today it refuses later because the identity is the session tier. No bundle is written in either case.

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
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling. On the first file `file_row_number` declared: "the file has no such column", `identity_source` `mapped:file_row_number`, not S-1 | red: it opens |
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Seven files: text, one negative, one null, doubles, 9 down to 0, 0 to 9, and 9 down to 0 in two row groups. Same detail in all; candidates empty for text and doubles | red: the text file opens |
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
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6; also O2, O4 and K1 at their declared open, O8 and K2 at their plain open, O9 |
| M5 | At the head, a refusal when the file has the column and the declared name equals `file_row_number` ignoring ASCII case | O6 at its first open; O2 at the declared open |
| M6 | The compare made "contains" | O7 (a) |
| M7 | The compare also walks `children` | O7 (b) |
| M8 | In the set-aside branch, the check moved before the native call | O9 at the variant |
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1; O8 and K2 at the set-aside open |
| M10 | The set-aside candidates given without the filter on `id` | O8 at the candidates |
| M11 | The second form of `Display` deleted | O1 at the message; K1 |
| M12 | The S-2 branch deleted | O10 at `Key` |
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY`; O2 at the declared open |
| M14 | The S-3 branch deleted | O11 at its first file |
| M15 | `run_identity_scan` called before the check in the no-field arm, its statement five times `count(*)` from the open's path | U1, with `Query` |
| M16 | `first` replaced by `last` in `own_row_number_column` | O4 at `column` |
| M17 | The check made only when the matched field is an integer | O3 at the text file |
| M18 | `lod.rs`: the session refusal deleted | the changed tier test, at the words |
| M19 | The fixture's `identity_source` set to `file:id` | P1; K1 |
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer; and the existing tests of the offer in `fixtures.test.ts` and `AdmissionPanel.test.ts` |
| M21 | In the no-field arm, the check moved before the `Mapped` refusal | O2 at the declared open |

The report gives each changed line. A record that a mutation was seen red names its run.

## §5. Predictions, invalidators, gaps

**Predictions**
- P-1. Nine tests are red on the base for the reasons above. O5, O6, O7 and O9 are green on the base and after.
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit, but that a test or a fixture that carries the current literal has the literal changed, and the next-version check moves on by one.
- P-3. K1's error equals the fixture with no edit to `error_of`.

**Declared unchanged:** every message of `IdentityUnusable` other than the new case and S-2; every message of `IdentitySetAsideRefused` other than S-3; the native scan and its counter; `candidate_identity_columns`; every stream, filter and projection path; the data plane.

**Invalidators, each stops the build and goes to the advisor**
- I-1. A base run in which O1's file does not open.
- I-2. O4's second column read under a name other than `FILE_ROW_NUMBER_1`.
- I-3. An existing test that must change and is not in §4, other than for the protocol literal and the next-version check, as P-2 has it.
- I-4. Any need for a statement or a read at the open.
- I-5. A base run in which O5, O6, O7 or O9 is red.

**Declared limits**
- L1. For an unusable `id` beside the column, the shell still offers row position, at a direct open and at a reopen, and the choice is then refused. The second sentence of `ROW_POSITION_EXPLANATION` is untrue of that file: "You can open it as a file with no id column opens: features are identified by their position in the file, for this session only." The words are the advisor's (ADV-2026-11-23-36 item 3). They stay here and have the node `row-position-offered-where-the-file-has-its-own-column-of-that-name` (ADV-2026-12-22-29 item 4).
- L2. A project saved over such a file on the session tier is refused at its reopen: at once and with no control when the file has no `id`; after the row-position choice when its `id` is unusable. A session an earlier build left over such a file with no `id`, opened with no declaration, is now refused at Recover. Its entry stays listed until it is discarded.
- L3. A file with `ID` then `id` still opens on the session tier. Which name is the identity is not this piece's.
- L4. A declared name that names one column of the file and is read as another is still judged on the column it is read as, and opens on it when it passes. That is the yardstick the tier builder's piece followed.
- L5. A column whose values are exactly the row positions is refused although nothing would go wrong.
- L6. Letter case outside ASCII, and a name that holds U+0000, are not tested. By the code neither equals the name.
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
- L8. No test covers: S-2 or S-3 for a name the file holds twice; a name that holds U+0000 in S-2; the panel's two refusals one after the other; a reopen or a Recover over such a file; `publish-bundle` on such a file; the app's own run (ADV-2026-12-22-29 item 6). The gates read them.
- L9. If the user picks an integer `id` in the form's list and then takes the row-position choice, the form keeps `id` as its picked value although the new list leaves it out. Declaring it is refused again. By reading.

**No added read.** `open_inner` issues the same statements in the same order. The new code compares names already in memory. U1 shows it for the refusal, and the gates read it for the open. **No speed claim is made, in either direction.**

## §6. Runs

| Run | What | Stop at |
|---|---|---|
| R1 | The new engine and kernel tests on the base, U1 left out, as not compiling there | 60 minutes, or a log over 20 MB |
| R2 | The engine's and the kernel's whole test runs at the head | 120 minutes, or 50 MB |
| R3 | M1 to M21, one at a time, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
| R4 | The protocol crate's tests; the shell's unit tests and type check | 60 minutes, or 20 MB |

These are stops, not estimates. A run that reaches one is reported, not repeated. No measured run and no launch of the app is part of the piece. No retry, sleep, longer timeout or skip is added. The changed tier test keeps its present off-Windows attribute word for word.

## §7. Ceilings

Insertions plus deletions, comments and tests counted, by `git diff --numstat origin/main...HEAD`. This form is not counted.

| File | Ceiling |
|---|---|
| `engine/src/dataset.rs` | 220 |
| `engine/src/error.rs` | 40 |
| `engine/src/identity.rs` (doc comment) | 10 |
| `engine/tests/own_row_number_column.rs` (new) | 420 |
| `engine/tests/lod_tier_builder.rs` | 30 |
| `engine/README.md` | 14 |
| `kernel/src/skp.rs` (comment) | 8 |
| `kernel/tests/own_row_number_column_skp.rs` (new) | 180 |
| `protocol/skp/SKP-V0.md` | 24 |
| `protocol/skp/src/v0/mod.rs` (doc comment) | 4 |
| `protocol/skp/src/v0/commands.rs` (doc comment) | 6 |
| `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json` (new) | 10 |
| `protocol/skp/tests/fixtures.rs` | 30 |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 24 |
| `docs/adr/ADR-016…` (the note) | 16 |
| `KNOWN-LIMITATIONS.md` | 14 |
| **Total before the literal's own edits** | **1,050 over 16 files** |

**The literal, added:**

| Files | Lines |
|---|---|
| Three conformance fixtures and their README (4 files) | 150 |
| Twelve request fixtures | 24 |
| The shell's `types.ts` and its four tests of §2.6 (5 files) | 40 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **272 over 21 files** |
| **Total** | **1,322 over 37 files** |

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
11. A change to shell product code, other than the one line of the protocol literal; or an edit of a mention that names the version that brought a command.
12. A changed assertion in an existing test not listed in §4, other than the protocol literal and the next-version check, as P-2 has it.
13. An edit above the end of ADR-016, or an edit of `engine/tests/session_identity.rs`.
14. A claim about speed.
15. A literal changed without every fixture in the same commit.

## §9. Gates, posture, the three rules

- **Form gates:** the architect and the reviewer. The architect's says that the third value needs a new literal. The advisor then rules the strings and the note.
- **Build gates:** the reviewer and the architect, after R1 to R4.

**Posture,** the drafter's reading; each gate says its own:
- (a) **docs/09: changes nothing.** The predicate's admission, the bundled engine and the extension settings are untouched. No caller text newly reaches SQL.
- (b) **How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No ticket, frame, origin or field of it.
- (c) **What the page may call, its commands and `capabilities/`: changes nothing.** `open_dataset` keeps its members. Fewer files open.

**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes but the protocol literal, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.

**Drafter's checks**
- ADR-006: an open is not an undoable operation, and no class changes.
- docs/02: the decision is the engine's, the kernel passes it on, the shell reads it.
- Engine messages state engine facts (round 7): S-1 to S-3 give no advice.
- Every new function has a product caller, `open_inner` through `admit_identity`.

## §10. Order and the records

- This piece waits for no other piece and for no word of the human's (ADV-2026-12-22-29 item 3).
- `engine-open-neighbour-reads-unbound-to-cancel` and pieces 2 and 3 of the same consult do not run beside it (ADV-2026-12-22-15).
- Piece P-A of the covering fix is not in build at the same time, because both change `protocol/`. Neither piece holds a protocol number for the other.
- The PLAN node is kept on main by the custodian. The branch carries no PLAN file and no generated file.
- `KNOWN-LIMITATIONS.md`: one new item, S-4. No existing item changes, but for the one §2.3 names if it is there, and no other is promised.

## §11. Amendments

None.

### Amendment 1, 2026-12-23 (the closing amendment, written after the results were seen)

- **Class 8, the size.** `engine/tests/own_row_number_column.rs` is 551 lines against §7's 420, over by 131, by `git diff --numstat`. The total is 1,291 of 1,322 lines over 37 of 37 files at da0951651. §7 is not edited.
- **Three mutations differ from §4's words.** Under M9, O1 fails at the message and not at the member, and O2, O3 and O4 are red too. Under M13, O10 fails at `Key` and not at `KEY`, and O11 is red too. Under M8, O9 fails as §4 says, and O8 is red too. Every test §4 names is red. The comments beside the tests record this.
- **Not covered by a test.** No test streams or filters a file's own `file_row_number` column as an ordinary attribute beside another identity, and L8 does not list it. The architect read that path at the build gate and the reviewer at the narrow read of da0951651; both found it right. No code on it changes. The one-column forms of S-2 and S-3 are asserted by O10 and O11. The forms for several columns were compared with the ruling by the reviewer and read by the architect, and no test asserts them (L8).
- **The words after the gates.** The commit da0951651 changes comments and documents only. The doc comment of `admit_identity` gets the reviewer's sentence, by the advisor's word. Six sentences of `protocol/skp/SKP-V0.md` name the `skp/0.19` entry too. The comment in `error_of` says from which literal the third value comes. No code line changed (`state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-words-commit-worker-report.md`).
- **The runs of §6.** R1 on the base: nine of the new tests failed and four passed, as predicted. R3: all 21 mutations turned the tests §4 names red. R2 and R4 ended with exit 0 at the build's last full run (`state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-worker-report.md`). After it came comments in the tests, one call in a test, whose file then passed again, and the words of da0951651, which are comments and one document.
- **The gates.** Reviewer at 020dacee3: PASS WITH NOTES (`state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-gate-reviewer.md`). Architect at 020dacee3: PASS WITH NOTES (`state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-gate-architect.md`). The reviewer's narrow read at da0951651: PASS WITH NOTES, its notes on this amendment's draft and taken into it (`state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-words-narrow-read-reviewer.md`). It also corrects check 8 of the reviewer's own build gate, which had said that the form leaves out no case.
- **The numbers taken.** The literal `skp/0.19` and item 106 of `KNOWN-LIMITATIONS.md` are still the next free ones on main at 1d1ebfe8a. No path of this piece has changed on main since its merge base c10de447, so the branch did not take main in.
- **The checks at da0951651:** all 20 pass, read 2026-12-23T03:02:12Z. The macOS job of the pull request's own Rust run passed at that run's third attempt, 02:52:38Z to 03:01:24Z; at the first two attempts it had been cancelled without a machine. The push run's macOS job at the same commit passed too, 00:20:55Z to 00:30:15Z.
