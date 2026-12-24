NARROW READ: PASS WITH NOTES

REPORT PATH: state/consults/gates/2026-12-23-the-files-own-name-beside-the-shown-one-names-piece-3-narrow-read-reviewer.md

Reviewed: n3-form-ruled.md (32414 bytes, sha256 e16977d762800a4132bc0fe0537f6bf43ebcb9f92360db6565b5814cc96ade51), against `main @ d1ea8d1b04d78b2fdb9ac2024cea44d7e4db2b13`.

Every outcome of a test or a mutation below is a PREDICTION. Nothing was built and no test was run; I ran only small scripts of my own.

Blocking: 0. Corrections: 10, all Documentation, to be put in before the form's one commit.

# 1. Hashes and the pairs

- The ruling, the joined text and the ruled text have the bytes and hashes the brief gives. `n3-k-pairs.md` has 5954 bytes, sha256 33b77085f3d55332a993a2e20bff8c178f237c2738811ef86373c638ece2b4ac.
- K1 to K25: each OLD stands once in the joined text. Applied in order, they give the ruled text byte for byte.
- No other line differs. Compared by position, 23 lines are changed and one is new (2.6 item 14). K7 only adds that line. K14 and K15 share one line.

# 2. J4, J5, J9 and J10

| Joined pair | Result |
|---|---|
| J4 | Right. Rows 5, 11 and 12 show the file's own name. Rows 9 and 10 are in neither group, and each says its own case in the table |
| J5 | Right for row 7 and for rows 1, 2, 4, 6, 8 and 14. **Wrong for row 13** (N1) |
| J9 | Right, all four |
| J10 | M16 and M17 right. M18 and M19 need a word more (N8, N9) |

**J5, row 13.** A name that holds U+0000 is refused for a projection. `check_geometry_and_identity` in `engine/src/attributes.rs` returns `ColumnNameNotAddressable`, and `describe_dataset` then gives `projectable` as false. So the app shows no value of `ZONE\0x_1`, and "show right values" is untrue of it. My form gate added row 13 without saying this.

**The mutations**

| # | Would the tests named beside it turn red | One more |
|---|---|---|
| M1 | yes: E1, E2, E4, K1, K2 | E3 too, if it asserts that `ID` has no member |
| M2 | yes. In row 3 `name_1` is held by the file, so it gives `None` where the file's name is `name`: E1 and K1 are red. `id_1` is not held, so it gives `id`: E3 stays green | no; E2, E4 and K2 stay green |
| M3 | yes: E1 by rows 6, 7 and 14, K1 by `C5` | no |
| M4 | yes: P1, K1, K2, and `describe_fixtures_round_trip`, `describe_response_with_a_caller_asserted_crs_round_trips` and `describe_response_for_a_session_ordinal_dataset_round_trips_and_carries_no_generation` | `describe_fixtures_carry_projectable_on_every_schema_row`, which compares the whole reply as well |
| M16 | yes: E5's projection half. Its filter half stays green, as `namespace_admit` is not changed | **yes:** the existing `hostile_names_colliding_after_case_folding_bind_one_column_each` in `engine/tests/b1_projection_hostile_names.rs` projects `Zone_1` in a file with `zone`, `Zone`, `Zone_1` (N7) |
| M17 | yes: W9 | no |
| M18 | yes: W8, for each of the six places. "Each place" now reads as seven, and nothing mutates a `title` (N8) | no |
| M19 | only in one of its two readings (N9) | no |

- **M16's claim holds.** `kernel/src/skp.rs` calls `Dataset::admit_projection`, and `resolve_projection` calls it too.
- **M19.** A small script modelled both readings.
  - If the object holds the renamed columns only, `constructor` gives "function Object() { [native code] }" and `__proto__` gives "[object Object]" as the file's name. W1 is red.
  - If the object holds a row for every column, with null where the names are equal, both give no wording. W1 stays green.

# 3. K1 to K25

| Pairs | Result |
|---|---|
| K1 to K4, K7 to K10, K12 to K17, K19 to K25 | right |
| K5 | right, but the sentence before it still says that every place uses the lookup (N2) |
| K6 | right, but place 3's row reads "the same in the head", and the row above it now says "not changed" (N3) |
| K11 | right for S-1. S-2's own check names row 6 only; rows 7 and 14 belong there (N4) |
| K18 | right. `innerHTML` of a head does not hold the head's own class or `title`, which 2.5 says are not added (N6) |

**a. The line on fields not shown.**
- `unprojectedLine` in `frontends/shell/src/feature/FeatureTab.tsx` joins `summary.notProjected` with a comma and a space. That list is made in `projectionSummary` (`attributes/projection.ts`) from each row's `name`. The line stays as it is if neither function is changed.
- In the seam file the line is predicted to hold `s` and `S_1`. `S_1` is renamed, so W2 holds "a renamed column among them", and M8 turns W2 red.
- W8 holds the line where nothing was renamed: `s` and `S` are not projectable, so the line is drawn.
- W2, W8 and M8 as they now read hold what ruling item 4 asks.

**b. The count.** Fourteen is right. Section 2.6 has fourteen numbered items: the session identity sentence is 13 and the line is 14. The ruling's "thirteenth" is the count before the session identity sentence was joined.

**c. The rest of the text.** No "seven", "thirteen" or "twelve" is left as a count of places. Two sentences still speak as if place 2 changed: "Every place uses it." (N2) and place 3's "the same" (N3).

**d. The two halves of section 7.** Each stands on its own as code. The first has place 7 as the member's product caller, and the second is shell only. The documents do not split by themselves. The new item names all six places, so after the first half alone it would be untrue. N10 says so.

**The walkthrough.** K20's row speaks of the line on fields not shown. The walkthrough file has only a pair of long names, so that line would have no renamed entry to look at (N5).

# 4. The new limitation item

**The export line, read first.**
- In the code: `compose_published_columns` in `frontends/shell/src-tauri/src/publish.rs` writes "Columns published: id, the geometry, and {}." and puts the names in unchanged. They come from `style_attributes`, which gives the style's match column, and that is the shown name. `PublishPanel.tsx` draws the line in the element `publish-columns`.
- In KNOWN-LIMITATIONS: item 66 says that the Columns published line "writes each name as it is, with no quotes".

**The item:** 2302 bytes without a final newline, sha256 6fbd9244b41a73767d469bf41137b972cd493a68108f92f5c5b229f77fd73322. Two lines, the second indented by four spaces, ASCII only. The words are the advisor's to rule.

```
**Some columns of a file are shown under a name that is not their own in the file.**
    The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition or a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```

"True" below means true once the piece is built as the form has it.

| Clause | What holds it | True |
|---|---|---|
| names all differ, letters A to Z ignored | the probe's N3-a, N3-b, N5-b; `b1_projection_hostile_names.rs`; item 53 | yes |
| the three causes; one or more columns | form rows 1 to 4, 6 and 14; an empty name is OBSERVED at position 2 only | yes |
| `name`, `name`, `name_1` | the probe's N3-b | yes |
| the own name, or that it is empty | S-1, S-2 | yes |
| Feature tab; heads, cut, tooltip; `@` list; Colour by list | 2.5 places 1, 3, 4 and 5 | yes |
| the list under Declare an identity column | 2.5 place 6; `DECLARE_IDENTITY_LABEL`, `identityDeclarationOffer` | yes |
| the Schema row, 20, how many more | 2.5 place 7; S-3 to S-5 | yes |
| "or the name as it was typed" | a typed `CELL` stays `CELL` in the condition and in its refusal | yes |
| the line on fields not shown | `unprojectedLine`; 2.6 item 14 | yes |
| Identity row; Coloured by; legend | `identitySummaryLine`; the line in `StylePanel.tsx`; the `aria-label` in `Legend.tsx` | yes |
| the text of the style document | the `style-document` element in `StylePanel.tsx`, drawn from `toStyleDocument` | yes |
| typed conditions, filter cards | 2.6 item 5 | yes |
| a message that refuses a condition or a field | `FilterError`; `ProjectionError`; `canvas/decodeBatch.ts` | yes |
| the identity list of a refused file | 2.6 item 7; W9 | yes |
| the repeated declaration | `AdmissionPanel.tsx`, `admission-carried-option`: "This attempt will also include your identity declaration" | yes |
| Colour by not restored | `colourByNotRestoredNotice` in `reopenNotices.ts` | yes |
| the Columns published line, "as it is", the shown name | the two lines named above | yes |
| the bundle | 2.6, last paragraph; `style_attributes` | yes |
| fields inside a struct | form row 9; E4 | yes |
| a filter, a style, a declaration, a project go by the shown name | `namespace_admit`; `admit_projection`; `declarationOptions`; 2.4 and 2.7 | yes |
| refused as a column the dataset does not carry | `FilterError::UnknownColumn`, in `predicate.rs`: "is not a column this dataset carries" | yes |
| can read another column | form row 3; E5 | yes |
| the saved project | 2.7; a changed file opens with the notice `changedFileNotice` | yes |
| `ID` before `id` | the probe's N5-b; `SESSION_IDENTITY_STATEMENT`. "Can", because a declared identity gives no such sentence | yes |

- **For the item's comment, not its text:**
  - The keyboard cannot reach a head's tooltip.
  - Console rows show the request as it was sent, and neither gate counts them.
  - A refusal about a file's `covering.bbox` or `geo.primary_column` can give both names (item 53). That is why the item says "a condition or a field".
- The item names places and judges none, as ruling item 7 asks.

# 5. The strings and the note

- **S-1 to S-5:** a script took each text out of its table cell and compared it with the ruling's fence. All five are the same, character by character. The fence has 257 bytes, and its sha256 is the one the ruling gives.
- **The note for ADR-023:** the fence in the ruling has 858 bytes, sha256 3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0. The form gives the same bytes and the same hash.

# 6. What blocks the form's commit

Nothing.

# Corrections

A script found each OLD once in n3-form-ruled.md. The text after the ten pairs has 33311 bytes, sha256 6badc9a5ad574f3bd9380b82c8efcbdc7cbe04ff2242383a13492a63188ffb09.

**N1**, section 2.1, the S2 case (J5). Not blocking.
OLD
```
Rows 1, 2, 4, 6, 8, 13 and 14 show right values under a name the file does not hold (S3).
```
NEW
```
Rows 1, 2, 4, 6, 8 and 14 show right values under a name the file does not hold (S3). The renamed column of row 13 has such a name too, but none of its values is shown: the engine refuses to project a name that holds U+0000 (`check_geometry_and_identity` in `engine/src/attributes.rs`).
```

**N2**, section 2.5, who uses the lookup. Not blocking.
OLD
```
Every place uses it.
```
NEW
```
Each of the six places that change uses it.
```

**N3**, section 2.5, the table, place 3. Not blocking.
OLD
```
| the same in the head; the head's `title` holds the whole text |
```
NEW
```
| S-1 or S-2 in the head, after the shown name; the head's `title` holds the whole text |
```

**N4**, section 2.8, S-2's clause check. Not blocking.
OLD
```
| Row 6: the footer's name has length 0;
```
NEW
```
| True for rows 6, 7 and 14: the footer's name has length 0;
```

**N5**, section 3, the walkthrough file. Not blocking.
OLD
```
with a pair of long names.
```
NEW
```
with a pair of long names, and a pair of structs whose names differ only in case, so that the line on fields not shown has a renamed entry.
```

**N6**, section 4, W8. Not blocking.
OLD
```
the markup (`innerHTML`) of each of the six places
```
NEW
```
the markup (`outerHTML`, so that an element's own class and `title` are in it) of each of the six places
```

**N7**, section 4, M16. Not blocking.
OLD
```
matches the file's own name first | E5 |
```
NEW
```
matches the file's own name first | E5, and the existing `hostile_names_colliding_after_case_folding_bind_one_column_each` |
```

**N8**, section 4, M18. Not blocking.
OLD
```
| M18 | one place draws its note's element empty when nothing was renamed; applied to each place in turn | W8 |
```
NEW
```
| M18 | one place draws its note's element empty when nothing was renamed; applied to each of the six places in turn, and once more as a `title` on a Table head | W8 |
```

**N9**, section 4, M19. Not blocking.
OLD
```
| M19 | the lookup is a plain object, not a `Map` | W1 |
```
NEW
```
| M19 | the lookup is a plain object that holds the renamed columns only, not a `Map` | W1 |
```

**N10**, section 7, the cut. Not blocking.
OLD
```
For the user it puts the name where the column is read or chosen.
```
NEW
```
For the user it puts the name where the column is read or chosen.

If the piece is split, each half claims only its own places. `fileName.ts`, W1, W7 and W8 for place 7 go with the first half. The new limitation item is true as fenced only after the second half, so the first half waits for the advisor's words for an item that names the Schema row alone.
```

# What goes to the advisor

1. The words of the new item, to fence.
2. Whether the item says which version it is true of. The renaming is older than the piece, and the places that say it are new. My default: no such words, as in items 77 to 88.
3. For the record: the line on fields not shown is the fourteenth place in the form, not the thirteenth.
4. Only if the piece is split: words for an item that names the Schema row alone (N10).

# Files read

- **Whole:** the ruling; the ruled form; the 25 pairs; the three gate files of this piece. The joined form was read by script.
- **In part, on main at d1ea8d1b:**
  - engine: `attributes.rs`, `stream.rs`, `predicate.rs`, `dataset.rs`, `identity.rs`, `addressability.rs`, `b1_projection_hostile_names.rs`;
  - `kernel/src/skp.rs`; `protocol/skp/tests/fixtures.rs`;
  - the shell: `FeatureTab.tsx`, `projection.ts`, `DescribeSummary.tsx`, `describeSummaryText.ts`, `AdmissionPanel.tsx`, `IdentityDeclarationForm.tsx`, `StylePanel.tsx`, `Legend.tsx`, `style/document.ts`, `TableGrid.tsx`, `CommandBar.tsx`, `fieldCompletion.ts`, `FilterPanel.tsx`, `reopenNotices.ts`, `openProject.ts`, `decodeBatch.ts`, `PublishPanel.tsx`, `src-tauri/src/publish.rs`;
  - KNOWN-LIMITATIONS: its head and items 46, 53, 58, 59, 66 and 79 to 105; the probe's report by search.
- One search in the main checkout: the proposed node of ruling item 6 stands in its working files. It is not on main at d1ea8d1b.

# Not read

- ADR-023 and SKP-V0.md; the form and branch of piece 1; the probe's test file; the walkthrough; the bundle viewer.
- I did not check section 7's file counts again.

# Departures from this brief

- My first command held a `cd` into the inputs' folder, against the rule. No later command had one.
- One print, of KNOWN-LIMITATIONS lines with their comments, was longer than the tool shows. I cut it and ran it again, and did not open the saved copy.
- Some prints were longer than 200 lines: the inputs, and one round of code reading.
- The item's bytes and hash came from one short inline command, not a script file. The other checks were script files, and none gave a FAIL.
- My small working files are in the `n/w` folder of this gate. No repository was changed.

Refusals: none.

---

*Custodian's filing note (2026-12-23): the reviewer's one narrow read of the form of piece 3 of the names group, by ADV-2026-12-23-07 item 8, as it arrived (17085 bytes, sha256 f14f78024d8d5eaa78ffd84b13db092b0dfc1c446691b9bb4f7588d6bf4e4ded). It was read on the custodian's text with the ruling in it. All ten corrections are in the form's one commit, applied by a script that gives the size and the sha256 this report names. The words of the new limitation item are the advisor's to fence.*
