VERDICT: PASS WITH NOTES — piece 1, a file's own row-number column, form gate, reviewer: blocking 12; corrections 29; a new protocol literal cannot say; strings true 5 of 6; the note true no; rows of the table that hold 17 of 18; KNOWN-LIMITATIONS item 3's touched words are the human's (the sentence S-4 would follow) and the advisor's (the sentence on the offer); posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: form-p1.md (sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35) at main 21cc26f3
(main @ 21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941)

REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-form-gate-reviewer.md

**Every test and mutation outcome below is a PREDICTION.** Nothing was built, run or started. The model is my own script written from reading the code; it is not the engine.

"PASS WITH NOTES" means: commit with my pairs, no redesign. The design holds: one check, late in `admit_identity`, over names already in hand.

# 1. What blocks

The 12 blocking pairs carry seven findings.

**Correctness**
- **B1 (R1, R2). C6 and the table's S-2 row are false as worded.** They say every declared name that the file holds but reads under another name is refused. Take a file `id`, `ID`, `ID_1` with `ID_1` declared. The file holds `ID_1`, read as `ID_1_1`, but the file's `ID` is read as `ID_1`, so the open succeeds on `ID`. The existing test `a_declared_identity_read_under_a_changed_name_is_tiered_from_the_column_duckdb_bound` opens such a file, and the form's own L4 says so.
- **B2 (R3). S-2 puts a caller's text and a file's names into a message raw.** `check_geometry_column` passes such names through `render_visible_escape`, and `b1_projection_hostile_names.rs` asserts no raw NUL in engine messages. The form does not ask for it. S-3 needs nothing: its name is `id` with a suffix.
- **B3 (R10, R11). §2.7 and L2 are untrue for one kind of project.**
  - They say no choice is shown at a reopen. A project saved after a set-aside open is first refused with `file:id`, and the row-position choice is shown. The new refusal follows only if it is taken. `kernel/tests/text_id_set_aside_not_saved_or_published.rs` covers such projects.
  - Recover is not named at all. `adopt_new` sends the record's own identity and `set_aside_file_id: false`. A session left over such a file with no `id` and no declaration opens today and would then be refused.

**Evidence**
- **B4 (R4, R5, R6). One table row has no test, and a wrong build passes every test.** The row is `file_row_number` declared over a file that holds only `FILE_ROW_NUMBER`. If the new check stands before the `Mapped` refusal instead of after it, my model finds all 16 tests green. One more open in O2 and mutation M21 close it.

**Against a ruling**
- **B5 (R7). ADV-2026-12-22-29 item 2:** line 123 ties this piece's protocol number to piece P-A.
- **B6 (R8, R9). ADV-2026-12-22-29 item 5:** S-4 must be an item of its own, not text in item 3.
- **B7 (R12). The ceilings must carry R8.** Two test rows are also too small for what P1 and W1 assert.

# 2. Topics

**1. Hash and size.** 26967 bytes, 357 lines, the hash above. The text between the draft's markers gives the same hash. PASS.

**2. Rulings**

| Ruling | Form |
|---|---|
| adv-15 item 3 | Met: refused whatever the values; text, negative and null named; a declared column still opens. **Not carried:** the KNOWN-LIMITATIONS item for the fault if the piece is not merged within a week. It stands in the draft's Part 4 only (advisor, section 5) |
| adv-18 | Met: names compared ignoring case; the DuckDB option closed |
| adv-29 item 2 | **Less** at line 123 (R7). Lines 119 to 129 name no number |
| adv-29 item 3 | **More** at line 351: "Not built beside piece P-A" can be read as a wait (R29) |
| adv-29 item 4 | Met (L1); the source of the words is added (R11) |
| adv-29 item 5 | **Not met** at lines 72, 295, 353 (R8, R9, R12) |
| adv-29 item 6 | Met: no end-to-end case |

**3. The code.** Every symbol the form names exists with the stated shape. Between the form's base b6050e8a and 21cc26f3 nothing changed in engine, kernel, protocol, frontends, renderer or docs. Only two product places build the session tier, the no-field arm and `set_aside_outcome`. Both are covered.

Other readers of `FILE_ROW_NUMBER_COLUMN` or the name:

| Reader | Effect |
|---|---|
| `identity.rs` (`source_column`, `as_envelope_value`); `lib.rs` re-export | none |
| `predicate.rs` `identity_alias_ambiguity`, session arm | none; such a file no longer gets there |
| `lod.rs` `identity_file_index` | its session refusal stays; the changed test reaches it through a hidden constructor |
| `kernel/src/publish/mod.rs` (session refusal), `skp.rs` (describe) | none |
| `kernel/src/bin/publish-bundle.rs` (`Dataset::open`) | refused at the open instead of at the later session refusal; no bundle in either case. The form does not name it |
| Existing engine and kernel tests with the name | none except the tier test the form changes |

Readers of `identity_source`:

| Reader | Effect |
|---|---|
| kernel `error_of` | passes it through |
| shell `rowPositionOffer` | gives null for the new value and for the column's name |
| shell `formFamilyForCode` | reads the code only |
| shell `RefusalBlock` | prints every field |
| shell `types.ts` | does not type the value |

**4. The table as a model.** My script ran 496 cases: four ids, four choices, six name forms, six value kinds. Against the form: **0 differ, 161 stand in no row.**

| `id` | Choice | The column | Form | Mine |
|---|---|---|---|---|
| none | plain | absent, in a struct, or in a longer name | session | session |
| none | plain | plain, upper case or twins; all six values | S-1 | S-1 |
| none | set aside | any | **no row** | refused: no `id` to set aside |
| usable | plain | present | `file:id` | `file:id` |
| usable | set aside | present | refused, serves | the same |
| text or repeating | plain | present | today's refusal | the same |
| text or repeating | set aside | present; all six values | S-1 | S-1 |
| text or repeating | set aside | absent, struct, longer name | **no row** | session |
| any | another column declared | any | mapped | mapped |
| any | this declared | plain or twins; equal, permuted | mapped | mapped |
| any | this declared | plain or twins; repeated, text, negative, null | today's refusal | the same |
| any | this declared | upper case only | "no such column" | the same |
| any | this declared | absent, struct, longer name | **no row** | "no such column" |

The other unnamed cases have an `id` and no such column; the piece does not touch them. Special cases:

| File and open | Mine | Form |
|---|---|---|
| `key`, `Key`; `Key` declared | S-2, `Key_1` | agrees |
| `id`, `ID`, `ID_1`; `ID_1` declared | **opens** | **line 103 says refused** (R2) |
| `KEY`, `key`, `key`; `key` declared | S-2 with two names | agrees |
| `ID`, `id`, the column; plain | S-1 | no row (R2) |
| `ID`, `id`, the column; set aside | S-3 | no row for the column (R2) |
| the name twice, byte for byte | S-1 | row 93 says only "differ only in case" |
| the geometry column has the name | S-1 | no row |

Line 101 holds through the wire. The engine's own `skip_uniqueness_check` still passes over the values, and SKP has no field for it (R28).

**5. Tests and mutations.** Counted by script: 16 new, 9 red on the base, 4 green, 3 not there or not compiling, 20 mutations: all as the form says. The 3 changed tests I counted by hand.
- The real engine: O1 to O11. The host: K1 and K2. The set-aside refusal: O8 and K2. A good file still opens: O5, O6, O7.
- **No test has a file of several row groups.** Add one to O3 (R20).
- The changed tests: two take the new argument only. The tier test asserts more than before, because it now asserts the refusal's words. None is weakened. The tier test is green on the base with its edit; the form could say so.

Mutations against my model, 15 engine and kernel ones:

| Mutation | Form | Model |
|---|---|---|
| M1, M2, M3, M6, M7, M8, M10, M11, M12, M14, M15, M16, M17 | as written | the same |
| M4 | O5, O6 | also O2 (new open), O4, O8, O9, K1, K2 (R21) |
| M5 | O6 | also O2 (new open) (R21) |
| M9 | O1, K1 | also O8, K2 (R22) |
| M13 | O10 | also O2 (new open) (R23) |
| M21 (mine) | absent | only the new open in O2 (R5) |

(That table lists 17 rows of the form, M1 to M17.) M18, M19 and M20 I judged by reading. M18 and M19 are right. M20 also reds two existing tests of the offer (R5). M15 must name its statement, because one that reads `id` would red many tests (R24).

**6. The wire.** The third value breaks nothing in the shell. **Whether it is a new literal: cannot say; the architect says it.** The facts:
- The entry-30 addendum in `protocol/skp/SKP-V0.md` §8 lets "a new value in an EXISTING key's domain" ride the current version, but only while no external reader exists.
- That basis included that nothing branches on the value. Here `rowPositionOffer` branches on it, safely. The repository is public.
- The form's precedent, the note on a `relink`, adds no value. It fits only the note's shape (R18).

Both variants against a search for the literal: every place is in the form's list, and none is missing. **The list says too much for the shell.** Only the constant in `src/skp/types.ts` and four tests carry the current version. The other shell mentions, and all three in `protocol/skp/src/v0/commands.rs`, say when commands arrived. Moving them would make them untrue (R15 to R17). Both variants also miss §1's paragraph on `set_aside_file_id` (R19); the doc comment of that member in `commands.rs` names the same refusals and should follow.

**7. Strings and documents.** Section 4 has the strings.
- The offer's second sentence, "You can open it as a file with no id column opens: features are identified by their position in the file, for this session only.", is untrue of such a file. Its words are the advisor's (ADV-2026-11-23-36 item 3).
- KNOWN-LIMITATIONS item 3, sentence by sentence:

| Sentence | Whose | After the piece |
|---|---|---|
| the first ("A single file that has no `id` column … opens instead of being refused.") | the human's | untrue of such a file, unless the new item carries the exception |
| the two after it, on that identity | the human's | true |
| "This and the choice below are the only cases…" | approved by the human | true |
| the sentences on the declaration offer, and the last | the advisor's | true |
| "…and the app then offers a second choice" | approved by the human | true: offered, then refused |
| "Chosen, it opens as a file without an `id` column does…" | approved by the human | untrue of such a file, unless the new item carries it |
| "Nothing of the choice is saved or published…" | approved by the human | true |

- With S-4 as an item of its own, no human sentence needs an edit.
- Walkthrough rows C2, N3, AG1 and AH2 stay true; their files lack the column. `engine/README.md` with S-6 is true. The top README stays.

**8. Predictions, runs, ceilings, block on sight.**
- One hypothesis is hidden: that a struct's inner name does not take the row number's place (R25). An invalidator for a red "green" test is missing (R26).
- Ceilings: 980, 280 and 1,260 as the form says, by script. After my pairs: 1,044 over 15 files; 272 over 21 more; 1,316 over 36. The new row figures are my estimates.
- Owed items present: the ADR-016 note and the owner's index. `docs/14` has no identity locator, so nothing is owed there.
- What no test covers is in R27.

**9. Posture**
- (a) `docs/09`: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing. No command, no permission; one more value in an existing field.

**Documentation findings, must-fix before the merge:** the pairs marked NOT BLOCKING, S-4, S-5 and the note.

# 3. The pairs

R12 counts R13, so take both. R14 to R17 matter only if the value is a literal.

**R1** — §1, claim C6. BLOCKING
OLD
```
- **C6.** A declared name that the file holds but that is read under another name is refused with that other name. So is a set-aside of such an `id`.
```
NEW
```
- **C6.** A declared name that the file holds, and that no column is read under, is refused with the name the file's column is read under. So is a set-aside of such an `id`. A declared name that another column is read under still opens on that other column (L4).
```

**R2** — §2.5, the table's last two rows. BLOCKING
OLD
```
| A declared name the file holds but reads under another name | refused, untrue detail | **refused, S-2** |
| Set-aside of an `id` read under another name | refused, untrue detail | **refused, S-3** |
```
NEW
```
| A declared name the file holds, and no column is read under | refused, untrue detail | **refused, S-2** |
| A declared name the file holds and another column is read under (`ID_1` in a file with `id`, `ID`, `ID_1`) | opens on that other column | the same (L4) |
| Set-aside of an `id` read under another name, with or without the column | refused, untrue detail | **refused, S-3** |
| An `id` read under another name (`ID`, then `id`) beside the column, no choice | session tier, the column's values | **refused, S-1** |
| No `id`, the column, set aside | refused: no `id` to set aside | the same |
```

**R3** — §2.1, the `Mapped` refusal. BLOCKING
OLD
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. Otherwise the detail stays as it is.
```
NEW
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. The declared name and every read name go into the detail through `render_visible_escape`, as `check_geometry_column` does it, so no control character or U+0000 of a file's name reaches a message. Otherwise the detail stays as it is.
```

**R4** — §4, O2. BLOCKING
OLD
```
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling | red: it opens |
```
NEW
```
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling. On the first file `file_row_number` declared: "the file has no such column", `identity_source` `mapped:file_row_number`, not S-1 | red: it opens |
```

**R5** — §4, M20, and a new M21. BLOCKING
OLD
```
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer |
```
NEW
```
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer; and the existing tests of the offer in `fixtures.test.ts` and `AdmissionPanel.test.ts` |
| M21 | In the no-field arm, the check moved before the `Mapped` refusal | O2 at the declared open |
```

**R6** — §6, run R3. BLOCKING (goes with R5)
OLD
```
| R3 | M1 to M20, one at a time, each with the narrow test it names | 180 minutes in all, or 20 MB each |
```
NEW
```
| R3 | M1 to M21, one at a time, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
```

**R7** — §2.6, the literal's number. BLOCKING (ADV-2026-12-22-29 item 2)
OLD
```
**If it is a literal,** it is the next one free after the one piece P-A takes. In addition to the above:
```
NEW
```
**If it is a literal,** no number is named here. The piece takes the next one free on main when it last takes main in before its merge (ADV-2026-12-22-29 item 2). In addition to what both cases need:
```

**R8** — §2.3, KNOWN-LIMITATIONS. BLOCKING (ADV-2026-12-22-29 item 5)
OLD
```
- `KNOWN-LIMITATIONS.md` item 3, its paragraph "On `main`": S-4, in the advisor's words.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: S-4 as an item of its own, in the advisor's words, at the next number free on main when the piece last takes main in. Item 3 is not touched: the sentence S-4 would follow there is the human's (ADV-2026-12-22-29 item 5).
```

**R9** — §10, KNOWN-LIMITATIONS. BLOCKING (goes with R8)
OLD
```
- `KNOWN-LIMITATIONS.md`: item 3's paragraph only. No other item is promised.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: one new item, S-4. No existing item changes and no other is promised.
```

**R10** — §2.7, the reopen. BLOCKING
OLD
```
**Reopen of a project saved over such a file, with no declared column:**
1. The refusal shows with the shell's line for an engine refusal at a reopen.
2. No form and no choice is shown. The user opens the file itself, declares a column and saves again.
```
NEW
```
**Reopen of a project saved over such a file, with no declared column:**
1. No `id` in the file: the new refusal shows with the shell's line for an engine refusal at a reopen. No form and no choice is shown.
2. An unusable `id` beside the column: today's refusal shows with that line and the row-position choice, alone. If the choice is taken, the new refusal follows, with no form and no choice.
3. In both, the user opens the file itself, declares a column and saves again.

**Recover of a session an earlier build left over such a file, opened with no declaration:** Recover sends the declaration the record holds, here none, and never the row-position choice. It is refused: by the new refusal when the file has no `id`, by today's when its `id` is unusable. No form and no choice is shown.
```

**R11** — §5, L1 and L2. BLOCKING
OLD
```
- L1. For an unusable `id` beside the column, the shell still offers row position, and the choice is then refused. The offer's words are not true of that file.
- L2. A project saved over such a file on the session tier is refused at its reopen, with no control beside the refusal.
```
NEW
```
- L1. For an unusable `id` beside the column, the shell still offers row position, at a direct open and at a reopen, and the choice is then refused. The second sentence of `ROW_POSITION_EXPLANATION` is not true of that file; its words are the advisor's (ADV-2026-11-23-36 item 3). It stays, by ADV-2026-12-22-29 item 4.
- L2. A project saved over such a file on the session tier is refused at its reopen: at once and with no control when the file has no `id`; after the row-position choice when its `id` is unusable. A session an earlier build left over such a file with no `id`, opened with no declaration, is now refused at Recover. Its entry stays listed until it is discarded.
```

**R12** — §7, five rows. BLOCKING (goes with R8; the first three figures are corrected for size)
OLD
```
| `protocol/skp/tests/fixtures.rs` | 14 |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 14 |
| `docs/adr/ADR-016…` (the note) | 16 |
| `KNOWN-LIMITATIONS.md` | 6 |
| **Total, not a literal** | **980 over 15 files** |
```
NEW
```
| `protocol/skp/tests/fixtures.rs` | 30 |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 24 |
| `docs/adr/ADR-016…` (the note) | 16 |
| `KNOWN-LIMITATIONS.md` | 14 |
| **Total, not a literal** | **1,044 over 15 files** |
```

**R13** — §7, `dataset.rs`. NOT BLOCKING (R12's total counts it)
OLD
```
| `engine/src/dataset.rs` | 190 |
```
NEW
```
| `engine/src/dataset.rs` | 220 |
```

**R14** — §7, the literal's table. NOT BLOCKING (needed in the literal case)
OLD
```
| Three conformance fixtures and their README (4 files) | 140 |
| Twelve request fixtures | 24 |
| `protocol/skp/src/v0/commands.rs` | 6 |
| The eight shell files of §2.6 | 52 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **280 over 25 files** |
| **Total, a literal** | **1,260 over 40 files** |
```
NEW
```
| Three conformance fixtures and their README (4 files) | 150 |
| Twelve request fixtures | 24 |
| The five shell files of §2.6 | 40 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **272 over 21 files** |
| **Total, a literal** | **1,316 over 36 files** |
```

**R15** — §2.6, `mod.rs` and `commands.rs` in the literal case. NOT BLOCKING
OLD
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs`: its three mentions, where they mean the current version.
```
NEW
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs` stays: its three mentions name the version that brought three commands.
```

**R16** — §2.6, the shell in the literal case. NOT BLOCKING
OLD
```
- The shell's literal and its mentions: `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts`, `src-tauri/src/commands.rs`.
```
NEW
```
- The shell's literal: the constant in `src/skp/types.ts`. Every other mention in `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts` and `src-tauri/src/commands.rs` names the version that brought the recovery commands, and stays.
```

**R17** — §2.7, last line. NOT BLOCKING (goes with R16)
OLD
```
**No shell product code changes.** In the literal case the literal constant and its comments change, nothing else.
```
NEW
```
**No shell product code changes.** In the literal case the literal constant changes, nothing else.
```

**R18** — §2.6, the precedent of the note. NOT BLOCKING
OLD
```
- `protocol/skp/SKP-V0.md`: S-5 as a dated note after the last entry of §8. Its precedent is the §8 note on a `relink` after a refused locator.
```
NEW
```
- `protocol/skp/SKP-V0.md`: S-5 as a dated note after the last entry of §8. Its basis is the entry-30 addendum of §8 on a new value in an existing key's domain, with that addendum's own expiry clause, which the architect judges. The §8 note on a `relink` is a precedent for the note's shape only: it adds no value.
```

**R19** — §2.6, what both cases need. NOT BLOCKING
OLD
```
- No request, reply, code or field is added.
```
NEW
```
- `protocol/skp/SKP-V0.md` §1, the paragraph on `set_aside_file_id`: one sentence, that such an open is also refused as `engine.identity_unusable` when the file has a column of its own named `file_row_number`.
- No request, reply, code or field is added. Two codes gain a detail: `engine.identity_unusable` (S-1, S-2) and `engine.identity_set_aside_refused` (S-3).
```

**R20** — §4, O3. NOT BLOCKING
OLD
```
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Six files: text, one negative, one null, doubles, 9 down to 0, and 0 to 9. Same detail in all; candidates empty for text and doubles | red: the text file opens |
```
NEW
```
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Seven files: text, one negative, one null, doubles, 9 down to 0, 0 to 9, and 9 down to 0 in two row groups. Same detail in all; candidates empty for text and doubles | red: the text file opens |
```

**R21** — §4, M4 and M5. NOT BLOCKING
OLD
```
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6 |
| M5 | At the head, a refusal when the declared name is this column | O6 at its first open |
```
NEW
```
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6; also O2, O4 and K1 at their declared open, O8 and K2 at their plain open, O9 |
| M5 | At the head, a refusal when the declared name is this column | O6 at its first open; O2 at the declared open |
```

**R22** — §4, M9. NOT BLOCKING
OLD
```
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1 |
```
NEW
```
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1; O8 and K2 at the set-aside open |
```

**R23** — §4, M13. NOT BLOCKING (goes with R4)
OLD
```
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY` |
```
NEW
```
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY`; O2 at the declared open |
```

**R24** — §4, M15. NOT BLOCKING
OLD
```
| M15 | `run_identity_scan` called before the check in the no-field arm | U1, with `Query` |
```
NEW
```
| M15 | `run_identity_scan` called before the check in the no-field arm, its statement five times `count(*)` from the open's path | U1, with `Query` |
```

**R25** — §0, the hypotheses. NOT BLOCKING
OLD
```
- H2. Of two columns that differ only in case, the first in file order keeps its name and the later one gains a suffix. The consult's probe shows this for `key` and `Key`. O4 tests it for this name.
```
NEW
```
- H2. Of two columns that differ only in case, the first in file order keeps its name and the later one gains a suffix. The consult's probe shows this for `key` and `Key`. O4 tests it for this name.
- H3. A read of `file_row_number` gives the row position when the name stands only inside a struct. No run this form cites shows it. O7 tests it.
```

**R26** — §5, the invalidators. NOT BLOCKING (goes with R25)
OLD
```
- I-4. Any need for a statement or a read at the open.
```
NEW
```
- I-4. Any need for a statement or a read at the open.
- I-5. A base run in which O5, O6, O7 or O9 is red.
```

**R27** — §5, what no test covers. NOT BLOCKING
OLD
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
```
NEW
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
- L8. No test covers: S-2 or S-3 for a name the file holds twice; a name with a control character in S-2; the panel's two refusals one after the other; a reopen or a Recover over such a file; the app's own run (ADV-2026-12-22-29 item 6). The gates read them.
```

**R28** — §2.5, the row of the declared column refused. NOT BLOCKING
OLD
```
| The column itself declared; text, negative, null or repeated | refused by today's checks | the same |
```
NEW
```
| The column itself declared; text, negative, null or repeated | refused by today's checks (the engine's own `skip_uniqueness_check`, which the wire cannot send, still passes over the values) | the same |
```

**R29** — §10, piece P-A. NOT BLOCKING (ADV-2026-12-22-29 item 3)
OLD
```
- Not built beside piece P-A of the covering fix: both change `protocol/`.
```
NEW
```
- Not built beside piece P-A of the covering fix, because both change `protocol/`. Piece 1 waits for no other piece (ADV-2026-12-22-29 item 3), and neither piece holds a protocol number for the other.
```

**The pair check, its output (each line shortened, same results):**
```
R1 33 ok | R2 103-104 ok | R3 54 ok | R4 168 ok | R5 234 ok | R6 270 ok | R7 123 ok | R8 72 ok | R9 353 ok | R10 146-148 ok
R11 254-255 ok | R12 292-296 ok | R13 281 ok | R14 302-308 ok | R15 125 ok | R16 129 ok | R17 150 ok | R18 119 ok | R19 116 ok | R20 169 ok
R21 218-219 ok | R22 223 ok | R23 227 ok | R24 229 ok | R25 23 ok | R26 251 ok | R27 260 ok | R28 101 ok | R29 351 ok
each found 1, each line once true, no overlap
headings 29, pairs 29, blocking 12, all good true
after the pairs: first table 15 rows sum 1044 ; literal table sum 272 ; both 1316
mutations 21
```

# 4. The strings and the note

| String | True? |
|---|---|
| S-1 | TRUE in every state checked: plain, set aside, upper case, twins |
| S-2, S-3 | TRUE for one column. The plural is described, not written out; given whole below |
| S-4 | NOT as it stands: it sits inside the human's paragraph, leaves out the row-position choice, and "which may be that column" lacks its condition |
| S-5 | TRUE, but it leaves out the changed messages |
| S-6 | TRUE |

None of these is the human's wording.

**S-2 and S-3, the plural forms** — the advisor's words
```
the file holds `{declared}`, but those columns are read under the names `{read 1}` and `{read 2}`, so the declared name does not read them
the file holds `id`, but those columns are read under the names `{read 1}` and `{read 2}`, so there is no column read as `id` to set aside
```
Check: both arms are reached only when no column is read under the name; the read names come from the same positions.

**S-4, an item of its own** — the advisor's words
```
**On `main`: a file with a column of its own named `file_row_number` does not open by row position.** Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column with that name, in capitals or not, is refused instead, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if its values can serve. If such a file has an `id` column that cannot serve, the app still offers to open it by row position, and then refuses that open for the same reason. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save again. Unsaved changes that an earlier version left over such a file, opened with no declared column, cannot be recovered.
```
Check:
- Refused, in capitals or not: O1, O2.
- Asks for a declaration: `formFamilyForCode`, W1.
- That column too, if it can serve: O6.
- Offered, then refused: `rowPositionOffer` on `file:id`; O8, K2.
- Reopen without a form: `runAdmitPath` sets no form family there.
- Recover: `adopt_new` sends the record's identity and no choice.

**S-5, one sentence to add at its end** — the advisor's words
```
The message of this refusal is `refused: ` and its `detail`, without the words on stable feature identity that the other causes have. Two details also change: a declared column, and an `id` to set aside, that the file holds but that is read under another name are now refused with that name, where the message said the file has no such column.
```
Check: the second `Display` form is §2.2 of the form; the details are S-2 and S-3.

**The note for ADR-016: not true in one clause.** "The row position of such a file cannot be read" says more than the runs show: they show it for that name and for DuckDB's option. "can declare a column" also leaves out the checks. The note's second paragraph, whole — the advisor's words
```
Amendment 1, item 1 identifies a feature of a single file with no identity column by its row position, read under the name `file_row_number`. When the file has a column of its own with that name, in any letter case, a read of the name returns that column and not the position, and DuckDB's own row-number option refuses such a file. So the session tier does not serve it. The open is refused, whatever the column's type or values, and the user can declare a column of the file as its identity, that column included, if it passes the checks every declared column passes.
```
The note's other paragraph is true. An ADR note is red-line text: the advisor confirms that the delegation the note cites covers it.

# 5. For the advisor
1. The literal, if the architect leaves it open (topic 6 has the facts).
2. The words above: S-2 and S-3 plural, S-4, S-5, the note.
3. The KNOWN-LIMITATIONS item for the fault as it stands, if the piece is not merged within a week (adv-15 item 3). The form does not carry it.
4. A place for the offer's untrue sentence after this piece (L1).
5. Recover: this piece makes some unsaved sessions unrecoverable. I hold it acceptable, because such a session was bound to untrue ids. It should be a known choice.

# 6. For the human
Nothing, unless the advisor holds that item 3's first sentence must itself change, or that the ADR note needs the human's typed words.

# 7. Files read
In D:/wt-data/p1-fgate-1222/r/: form-p1.md, draft-p1.md, adv-15.md, adv-18.md, adv-29.md.

Under D:/wt/read-main-21cc26f3/, in whole or in the parts that matter:
- `engine/src/`: dataset.rs, identity.rs, error.rs, lod.rs, stream.rs, predicate.rs
- `engine/tests/`: lod_tier_builder.rs, b1_projection_hostile_names.rs, session_identity.rs and others by search
- `kernel/src/`: skp.rs, recovery.rs, project/mod.rs, publish/mod.rs, bin/publish-bundle.rs
- `kernel/tests/text_id_set_aside_not_saved_or_published.rs`
- `protocol/skp/`: SKP-V0.md, src/v0/, tests/
- `frontends/shell/src/`: admission/, skp/, project/RecoveryOffer.tsx
- KNOWN-LIMITATIONS.md, README.md, engine/README.md
- `docs/adr/`: ADR-016 (its amendments and notes); the heads of ADR-019 and ADR-020
- `governance/AUTONOMY.md` §21

# 8. What I did not read
- The names consult beyond its headings, and the tester's probe file. The tester's facts in the form's §0 are taken from the form.
- ADR-016 §§1 to 7 in full; some long lines of its amendments were cut in the print.
- `docs/09`, ADR-019 and ADR-020 in full, and the content of `capabilities/`. The posture lines rest on the form's file list and the code.
- The preregistration template beyond its headings.
- The architect's report; I did not look for it.

# 9. Departures from the brief
- Several read commands printed more than about 200 lines. One print passed the tool's limit; I reran it in parts and did not open the saved copy.
- The model's 496 cases are given above in groups, not one by one.
- I corrected three of my own replacement texts (R10, R11, R25) after the first pair check, which had passed, and ran it again. No script that gave a FAIL was edited.
- My scripts are in D:/wt-data/p1-fgate-1222/r/w. Nothing in any repository was changed.

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate for the first piece of the names group, ordered by ADV-2026-12-22-29 item 1, as it arrived, its lines without the two-space indent the message frame adds (33753 bytes, sha256 dd22d9708a5b5462506e021c8c9012c60708e511ff9d94354c96dab1cc5fc25e). The text it read is the form inside lead-data's filed draft (26967 bytes, sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35). The custodian checked by script that each of the twenty-nine old places stands once and that no two pairs name one line.*
