VERDICT: ONE LIST — piece 1, a file's own row-number column, both form gates joined: pairs 35; blocking 19; new to the reviewer 20; places where the gates differed in substance 10; tests 16; mutations 21; files 37; lines 1,322; strings changed from the draft 5 of 6.

On form-p1.md (sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35, as given; I have no shell and did not recompute it), code at main @ 21cc26f3. Every test or mutation outcome is a PREDICTION; I ran nothing. Tests: 16 new, and 3 existing ones change.

REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-the-one-joined-list-architect.md

# 1. Where the gates differed in substance

| # | Place | What settles it | Right |
|---|---|---|---|
| 1 | The literal | The reviewer left it to me. It is needed: SKP-V0 §8's Entry-30 addendum lets a value ride only while no external reader exists | architect |
| 2 | `commands.rs` | Both pairs left the file alone; the reviewer's topic 6 says the doc of `set_aside_file_id` should follow. That doc lists every refusal of the choice and would be incomplete. The three version mentions stay | reviewer's topic 6 |
| 3 | Names in messages | S-1's and S-3's names need no escape, so A7 asked too much. But `render_visible_escape` replaces U+0000 only, so R3's "no control character" is untrue | each in part |
| 4 | A name another column is read under | R2 says it opens. `admit_identity` still runs the type check and the scan on that other column, so it is judged and may be refused | architect |
| 5 | Reopen | `rowPositionOffer` offers the choice at a reopen too, and `runAdmitPath` gives a reopen no form. R10 is complete. A10 adds the shell's other line after the choice (`SET_ASIDE_REFUSAL_NOTICE`) | reviewer, with that line |
| 6 | Recover | `adopt_new` sends the record's identity and `set_aside_file_id: false`; `RecoveryOffer` drops an entry only when it is admitted or discarded. R11 is fuller than my A13 | reviewer |
| 7 | KNOWN-LIMITATIONS item 3 | The two sentences that become untrue are the first (the human's) and "Chosen, it opens as a file without an `id` column does…" (approved by the human). Both gates' tables say so. The reviewer's first line also names the advisor's sentences on the declaration offer; those stay true | the tables |
| 8 | S-1 | Both find the draft true. With values equal to the positions it reads as false, so I keep the tighter form | architect |
| 9 | The note | The reviewer: "cannot be read" says more than the runs show. That also hits my own draft. Mine: "as each amendment gives it" fits no list of this refusal | both |
| 10 | Sizes | The shell's five files 40 and the last row 58, the reviewer's figures; my own count stays under both. My 68 was too high | reviewer |

**No difference after all:** `file_row_number` declared. With only `FILE_ROW_NUMBER` in the file, no name is byte-equal, so the answer is "the file has no such column" (O2's new open). With both names in the file, the declared one is held and read as `file_row_number_1`, so S-2 (my edge case). Both gates are right, on different files.

# 2. The pairs

**J1** — the head (from A21) — NOT BLOCKING — NEW TO THE REVIEWER
OLD
```
- **Title and authority.** The PLAN node for piece 1 of the names consult, placed by ADV-2026-12-22-15 and graded S1 by ADV-2026-12-22-18.
```
NEW
```
- **Title and authority.** The PLAN node `file-column-named-as-the-engines-row-number-column`, piece 1 of the names consult, placed by ADV-2026-12-22-15, graded S1 by ADV-2026-12-22-18, sent to its gates by ADV-2026-12-22-29.
```

**J2** — §0, the hypotheses (from R25) — NOT BLOCKING
OLD
```
- H2. Of two columns that differ only in case, the first in file order keeps its name and the later one gains a suffix. The consult's probe shows this for `key` and `Key`. O4 tests it for this name.
```
NEW
```
- H2. Of two columns that differ only in case, the first in file order keeps its name and the later one gains a suffix. The consult's probe shows this for `key` and `Key`. O4 tests it for this name.
- H3. A read of `file_row_number` gives the row position when the name stands only inside a struct. No run this form cites shows it. O7 tests it.
```

**J3** — §1, C6 (from A5, R1) — BLOCKING — NEW TO THE REVIEWER ("judged")
OLD
```
- **C6.** A declared name that the file holds but that is read under another name is refused with that other name. So is a set-aside of such an `id`.
```
NEW
```
- **C6.** A declared name that the file holds, and that no column is read under, is refused with the name or names its columns are read under. So is a set-aside of such an `id`. A declared name that another column is read under is judged on that other column, as today (L4).
```

**J4** — §2.1, the `Mapped` refusal (from A7, R3) — BLOCKING — NEW TO THE REVIEWER (the escape's reach)
OLD
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. Otherwise the detail stays as it is.
```
NEW
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. The declared name and every read name go into the detail through `render_visible_escape`, as `check_geometry_column` does it, so no raw U+0000 of a name reaches the message. Several names are written by `ticked`. Otherwise the detail stays as it is.
```

**J5** — §2.3, KNOWN-LIMITATIONS (from A8, R8) — BLOCKING — NEW TO THE REVIEWER (its place; the replaced item)
OLD
```
- `KNOWN-LIMITATIONS.md` item 3, its paragraph "On `main`": S-4, in the advisor's words.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: S-4 as an item of its own, in the advisor's words, at the end of the list "On main since v0.1.0", at the next number free on main when the piece last takes main in. Item 3 is not edited: its touched sentences are the human's or were approved by the human (ADV-2026-12-22-29 item 5). If an item for the fault as it stands is on main by then (ADV-2026-12-22-15 item 3, point 12), S-4 replaces it.
```

**J6** — §2.5, the declared column refused (from R28) — NOT BLOCKING
OLD
```
| The column itself declared; text, negative, null or repeated | refused by today's checks | the same |
```
NEW
```
| The column itself declared; text, negative, null or repeated | refused by today's checks (the engine's own `skip_uniqueness_check`, which the wire cannot send, still passes over the values) | the same |
```

**J7** — §2.5, the last two rows (from A6, R2) — BLOCKING — NEW TO THE REVIEWER ("judged")
OLD
```
| A declared name the file holds but reads under another name | refused, untrue detail | **refused, S-2** |
| Set-aside of an `id` read under another name | refused, untrue detail | **refused, S-3** |
```
NEW
```
| A declared name the file holds, and no column is read under it | refused, untrue detail | **refused, S-2** |
| A declared name the file holds, and another column is read under it (`ID_1` in a file with `id`, `ID`, `ID_1`) | judged on that other column; opens when it passes (L4) | the same |
| Set-aside of an `id` read under another name, with or without the column | refused, untrue detail | **refused, S-3** |
| An `id` read under another name (`ID`, then `id`) beside the column, no choice | session tier, the column's values | **refused, S-1** |
| No `id`, the column, set aside | refused: no `id` to set aside | the same |
```

**J8** — §2.6, the head (from A1) — BLOCKING — NEW TO THE REVIEWER
OLD
```
### §2.6 The wire, both answers ready

Whether a third value of `identity_source` is a new literal is the architect's to say in the form gate.

**In both cases:**
```
NEW
```
### §2.6 The wire

The third value of `identity_source` needs a new protocol literal: the architect's form gate says so. This form names no number. The piece takes the next literal free on main when it last takes main in before its merge (ADV-2026-12-22-29 item 2). Below, "the literal" is that one.

**The new case:**
```

**J9** — §2.6, what is added (from A2, R19) — NOT BLOCKING
OLD
```
- No request, reply, code or field is added.
```
NEW
```
- `protocol/skp/SKP-V0.md` §1, the paragraph on `set_aside_file_id`, and the doc comment on that member in `protocol/skp/src/v0/commands.rs`: one sentence each, that such an open is refused as `engine.identity_unusable` too when the file has a column of its own named `file_row_number`, in any ASCII letter case.
- No request, reply, code or field is added. Two codes gain a detail: `engine.identity_unusable` (S-1, S-2) and `engine.identity_set_aside_refused` (S-3).
```

**J10** — §2.6, the two branches (from A2, R7, R18) — BLOCKING — NEW TO THE REVIEWER. R18 falls away, since S-5 is no note.
OLD
```
**If it is not a literal:**
- `protocol/skp/SKP-V0.md`: S-5 as a dated note after the last entry of §8. Its precedent is the §8 note on a `relink` after a refused locator.
- `protocol/skp/src/v0/mod.rs`: one doc sentence.
- `SKP_VERSION` stays.

**If it is a literal,** it is the next one free after the one piece P-A takes. In addition to the above:
- `SKP-V0.md`: S-5 as a version entry in place of the note, and the literal wherever the document gives the current one.
```
NEW
```
**The literal, on both sides:**
- `protocol/skp/SKP-V0.md`: S-5 as the version's entry in §8, and the literal wherever the document gives the current one. The precedents are the two entries of §8 that added only values to `geometry.encoding`.
```

**J11** — §2.6, `mod.rs` and `commands.rs` (from A3, R15) — BLOCKING — NEW TO THE REVIEWER
OLD
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs`: its three mentions, where they mean the current version.
```
NEW
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. In `protocol/skp/src/v0/commands.rs` the three mentions stay, because they name the version that brought three commands; only the doc sentence above is added there.
```

**J12** — §2.6, the shell's literal (from A4, R16) — BLOCKING
OLD
```
- The shell's literal and its mentions: `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts`, `src-tauri/src/commands.rs`.
```
NEW
```
- The shell's literal: the constant `SKP_VERSION` in `src/skp/types.ts`, that line alone. Every other mention in `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts` and `src-tauri/src/commands.rs` names the version that brought the recovery commands, and stays.
```

**J13** — §2.7, the reopen and Recover (from A10, A13, R10) — BLOCKING — NEW TO THE REVIEWER (the line after the choice)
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
2. An unusable `id` beside the column: today's refusal shows with that line and the row-position choice, alone. If the choice is taken, the new refusal follows, with the shell's line for a reopen that carried the choice, and with no form and no choice.
3. In both, the user opens the file itself, declares a column and saves a project again.

**Recover of a session an earlier build left over such a file, opened with no declaration:** Recover sends the declaration the record holds, here none, and never the row-position choice. It is refused: by the new refusal when the file has no `id`, by today's when its `id` is unusable. No form and no choice is shown.
```

**J14** — §2.7, the last line (from A11, R17, and the reviewer's topic 3) — NOT BLOCKING
OLD
```
**No shell product code changes.** In the literal case the literal constant and its comments change, nothing else.
```
NEW
```
**No shell product code changes** but the one line of the protocol literal.

**The command line, by reading:** `publish-bundle` opens through `Dataset::open`, so it refuses such a file at the open, where today it refuses later because the identity is the session tier. No bundle is written in either case.
```

**J15** — §4, O2 (from R4) — BLOCKING
OLD
```
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling | red: it opens |
```
NEW
```
| O2 | `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling` | `FILE_ROW_NUMBER`, then `File_Row_Number`. Refused; `column` and S-1 carry that spelling. On the first file `file_row_number` declared: "the file has no such column", `identity_source` `mapped:file_row_number`, not S-1 | red: it opens |
```

**J16** — §4, O3 (from R20) — NOT BLOCKING
OLD
```
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Six files: text, one negative, one null, doubles, 9 down to 0, and 0 to 9. Same detail in all; candidates empty for text and doubles | red: the text file opens |
```
NEW
```
| O3 | `every_type_and_value_in_that_column_is_refused_alike` | Seven files: text, one negative, one null, doubles, 9 down to 0, 0 to 9, and 9 down to 0 in two row groups. Same detail in all; candidates empty for text and doubles | red: the text file opens |
```

**J17** — §4, M4 and M5 (from R21) — NOT BLOCKING — NEW TO THE REVIEWER. M5 reds O2 only if its compare ignores case, so it now says so.
OLD
```
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6 |
| M5 | At the head, a refusal when the declared name is this column | O6 at its first open |
```
NEW
```
| M4 | The check moved to the head of `admit_identity`, for every open | O5 at its plain open; O6; also O2, O4 and K1 at their declared open, O8 and K2 at their plain open, O9 |
| M5 | At the head, a refusal when the file has the column and the declared name equals `file_row_number` ignoring ASCII case | O6 at its first open; O2 at the declared open |
```

**J18** — §4, M9 (from R22) — NOT BLOCKING
OLD
```
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1 |
```
NEW
```
| M9 | `identity_source` built from `IdSource::File` | O1 at that member; K1; O8 and K2 at the set-aside open |
```

**J19** — §4, M13 (from R23) — NOT BLOCKING
OLD
```
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY` |
```
NEW
```
| M13 | S-2's byte-equal test made to ignore case | O10 at `KEY`; O2 at the declared open |
```

**J20** — §4, M15 (from R24) — NOT BLOCKING
OLD
```
| M15 | `run_identity_scan` called before the check in the no-field arm | U1, with `Query` |
```
NEW
```
| M15 | `run_identity_scan` called before the check in the no-field arm, its statement five times `count(*)` from the open's path | U1, with `Query` |
```

**J21** — §4, M20 and M21 (from R5) — BLOCKING
OLD
```
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer |
```
NEW
```
| M20 | In `rowPositionOffer`, the lines on `column` and on `identity_source` both deleted | W1 at the `null` offer; and the existing tests of the offer in `fixtures.test.ts` and `AdmissionPanel.test.ts` |
| M21 | In the no-field arm, the check moved before the `Mapped` refusal | O2 at the declared open |
```

**J22** — §5, P-2 (from A14) — NOT BLOCKING — NEW TO THE REVIEWER
OLD
```
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit. The literal case edits only the literals.
```
NEW
```
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit, but that a test or a fixture that carries the current literal has the literal changed, and the next-version check moves on by one.
```

**J23** — §5, the invalidators (from R26) — NOT BLOCKING
OLD
```
- I-4. Any need for a statement or a read at the open.
```
NEW
```
- I-4. Any need for a statement or a read at the open.
- I-5. A base run in which O5, O6, O7 or O9 is red.
```

**J24** — §5, L1 and L2 (from A12, R11) — BLOCKING — NEW TO THE REVIEWER (the node)
OLD
```
- L1. For an unusable `id` beside the column, the shell still offers row position, and the choice is then refused. The offer's words are not true of that file.
- L2. A project saved over such a file on the session tier is refused at its reopen, with no control beside the refusal.
```
NEW
```
- L1. For an unusable `id` beside the column, the shell still offers row position, at a direct open and at a reopen, and the choice is then refused. The second sentence of `ROW_POSITION_EXPLANATION` is untrue of that file: "You can open it as a file with no id column opens: features are identified by their position in the file, for this session only." The words are the advisor's (ADV-2026-11-23-36 item 3). They stay here and have the node `row-position-offered-where-the-file-has-its-own-column-of-that-name` (ADV-2026-12-22-29 item 4).
- L2. A project saved over such a file on the session tier is refused at its reopen: at once and with no control when the file has no `id`; after the row-position choice when its `id` is unusable. A session an earlier build left over such a file with no `id`, opened with no declaration, is now refused at Recover. Its entry stays listed until it is discarded.
```

**J25** — §5, after L7 (from A13, R27) — NOT BLOCKING — NEW TO THE REVIEWER (L9). My first L8, on Recover, is in L2.
OLD
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
```
NEW
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
- L8. No test covers: S-2 or S-3 for a name the file holds twice; a name that holds U+0000 in S-2; the panel's two refusals one after the other; a reopen or a Recover over such a file; `publish-bundle` on such a file; the app's own run (ADV-2026-12-22-29 item 6). The gates read them.
- L9. If the user picks an integer `id` in the form's list and then takes the row-position choice, the form keeps `id` as its picked value although the new list leaves it out. Declaring it is refused again. By reading.
```

**J26** — §6, R3 (from R6) — BLOCKING
OLD
```
| R3 | M1 to M20, one at a time, each with the narrow test it names | 180 minutes in all, or 20 MB each |
```
NEW
```
| R3 | M1 to M21, one at a time, each with the narrow tests it names | 180 minutes in all, or 20 MB each |
```

**J27** — §7, `dataset.rs` (from R13) — BLOCKING (the total counts it)
OLD
```
| `engine/src/dataset.rs` | 190 |
```
NEW
```
| `engine/src/dataset.rs` | 220 |
```

**J28** — §7, the row for `commands.rs` (from A16, R14, R19) — BLOCKING — NEW TO THE REVIEWER
OLD
```
| `protocol/skp/src/v0/mod.rs` (doc comment) | 4 |
```
NEW
```
| `protocol/skp/src/v0/mod.rs` (doc comment) | 4 |
| `protocol/skp/src/v0/commands.rs` (doc comment) | 6 |
```

**J29** — §7, five rows (from A15, R12) — BLOCKING — NEW TO THE REVIEWER (the sum)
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
| **Total before the literal's own edits** | **1,050 over 16 files** |
```

**J30** — §7, the literal's table (from A16, R14) — BLOCKING — NEW TO THE REVIEWER (the sum)
OLD
```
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
```
NEW
```
**The literal, added:**

| Files | Lines |
|---|---|
| Three conformance fixtures and their README (4 files) | 150 |
| Twelve request fixtures | 24 |
| The shell's `types.ts` and its four tests of §2.6 (5 files) | 40 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **272 over 21 files** |
| **Total** | **1,322 over 37 files** |
```

**J31** — §8, item 11 (from A17) — NOT BLOCKING — NEW TO THE REVIEWER
OLD
```
11. A change to shell product code, other than the literal in the literal case.
```
NEW
```
11. A change to shell product code, other than the one line of the protocol literal; or an edit of a mention that names the version that brought a command.
```

**J32** — §9, the form gates (from A18) — NOT BLOCKING — NEW TO THE REVIEWER
OLD
```
- **Form gates:** the architect and the reviewer. The architect's says whether the third value is a literal. The advisor then rules the strings and the note.
```
NEW
```
- **Form gates:** the architect and the reviewer. The architect's says that the third value needs a new literal. The advisor then rules the strings and the note.
```

**J33** — §9, the three rules (from A19) — NOT BLOCKING — NEW TO THE REVIEWER
OLD
```
**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.
```
NEW
```
**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes but the protocol literal, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.
```

**J34** — §10, the order (from A20, R29) — BLOCKING — NEW TO THE REVIEWER
OLD
```
- Not built beside `engine-open-neighbour-reads-unbound-to-cancel`, nor beside pieces 2 and 3 of the same consult (ADV-2026-12-22-15).
- Not built beside piece P-A of the covering fix: both change `protocol/`.
```
NEW
```
- This piece waits for no other piece and for no word of the human's (ADV-2026-12-22-29 item 3).
- `engine-open-neighbour-reads-unbound-to-cancel` and pieces 2 and 3 of the same consult do not run beside it (ADV-2026-12-22-15).
- Piece P-A of the covering fix is not in build at the same time, because both change `protocol/`. Neither piece holds a protocol number for the other.
```

**J35** — §10, KNOWN-LIMITATIONS (from A9, R9) — BLOCKING
OLD
```
- `KNOWN-LIMITATIONS.md`: item 3's paragraph only. No other item is promised.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: one new item, S-4. No existing item changes, but for the one §2.3 names if it is there, and no other is promised.
```

**One-gate pairs against the other gate.** None contradicts the other gate. J17 needed the change it names. J22 and J31 to J33 follow from the literal.

# 3. The strings and the note

None is the human's wording. All are for the advisor to rule.

**S-1** — the advisor's words. Mine; the reviewer found the draft true.
```
the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position
```
- "holds a column of its own": `own_row_number_column`, in the file's spelling.
- "returns that column in place of the row position": the tester's streams, both spellings; true also when the values equal the positions.
- "cannot be identified by row position": `IdSource::source_column` is the tier's one source, and DuckDB's option refuses such a file.

**S-2** — the advisor's words. One column: the draft's. Several: the reviewer's words, the names listed as `ticked` writes them.
```
the file holds `{declared}`, but that column is read under the name `{read}`, so the declared name does not read it
the file holds `{declared}`, but those columns are read under the names `{read 1}`, `{read 2}`, so the declared name does not read them
```
- "holds": the byte-equal match. "read under": the resident field at that position.
- "does not read": the arm is reached only when no field has the declared name.

**S-3** — the advisor's words. Taken as S-2 was.
```
the file holds `id`, but that column is read under the name `{read}`, so there is no column read as `id` to set aside
the file holds `id`, but those columns are read under the names `{read 1}`, `{read 2}`, so there is no column read as `id` to set aside
```
- Clauses as S-2; arm (b) is reached only when no field is named `id`.

**S-4, an item of its own** — the advisor's words. From the reviewer: the link to item 3, the offer, Recover. From me: the exception, the exact condition.
```
**A file with a column of its own named `file_row_number` does not open by row position.**
Item 3 says that a single file with no `id` column opens with its features identified by their position in the file, and that a file whose own `id` column cannot serve can be opened that way by choice. A file that also has a column named `file_row_number`, in capitals or not, is an exception to both: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If the file has an `id` column that cannot serve, the app still offers to open it by row position, and then refuses that open. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project again. Unsaved changes that an earlier version left over such a file, opened with no declared column, cannot be recovered.
```
- "exception to both": the no-field arm and `set_aside_outcome`; O1, O8. "capitals or not": O2. "whatever that column holds": O3.
- "asks you to declare": `formFamilyForCode`; W1. "that column too, if…": `admit_column_type` and the scan's checks; O6.
- "still offers… then refuses": `rowPositionOffer`; K2. "no declaration form": `runAdmitPath`.
- "cannot be recovered": `adopt_new` sends the record's identity and no choice.

**S-5, the version's entry** — the advisor's words. The entry is mine; the reviewer's sentence on the changed messages is in it. `<literal>` is filled at the last main-in.
```
### <literal> — a file's own `file_row_number` column (ADR-016, its note on such a file)

**The version's full field set: one new value and three message changes. No command, no request member, no reply member, no error code and no field.**

- **`engine.identity_unusable`'s field `identity_source` gains a third value, `session-ordinal:file_row_number`,** beside `file:id` and `mapped:<column>`. The engine had no identity from the file's own `id` and no declaration, so it would have used the row position, and it refused because the file has a column of its own named `file_row_number`, in any letter case (A to Z). `column` gives that column's name as the file spells it. On an open with `set_aside_file_id`, `candidate_columns` leaves out `id`. The value is one `describe.identity.source` already has (§1).
- **With that value the message is `refused: ` and the detail,** without the words on stable feature identity that the other causes have. With either other value the form is unchanged.
- **A declared name that the file holds, and that no column is read under,** is refused with the name its column is read under, where the message said the file has no such column.
- **`engine.identity_set_aside_refused` can state a fourth fact:** the file holds `id`, but that column is read under another name.
- **For a client.** As before, the row-position choice is offered beside `file:id` only, so it is not offered beside the new value.

`protocol/data-plane/` has an empty diff.
```
- The value and `column`: `row_position_not_readable`; O1, O2, K1. Candidates: O8.
- The messages: §2.2, S-2, S-3; O1, O10, O11. The client: `rowPositionOffer`; W1.

After it, the usual sentence on fixtures and the unsupported future version.

**The sentence for SKP-V0 §1 and `commands.rs` (J9)** — the advisor's words. Asked for by both gates; worded here.
```
Over a file with a top-level column of its own named `file_row_number`, in any ASCII letter case, the choice is refused as `engine.identity_unusable` once the file's own `id` has been refused, because a read of that name returns the column and not the row position.
```
- "once… refused": `set_aside_outcome` runs after the native check; O8, O9.

**S-6** — the advisor's words. The draft's; both gates found it true.
```
Such a source with a column of its own named `file_row_number`, in any letter case, is refused by name instead, because that column takes the place of the row number.
```
- "such a source": a single file with neither an identity nor a declaration; O1. "takes the place": the tester's runs.

**The note for ADR-016** — the advisor's words. From the reviewer: DuckDB's option in place of "cannot be read", and the checks. From me: the bound on which opens, and the second paragraph.
```
## Note <date>: a file with a `file_row_number` column of its own

*The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed.*

Amendment 1, item 1 identifies a feature of a single file with no admissible identity and no declaration by its physical row position, read under the name `file_row_number`. When such a file has a column of its own with that name, in any letter case (A to Z), a read of the name returns that column and not the position, and DuckDB's own row-number option refuses such a file. So the session tier does not serve it. The open is refused, whatever the column's type or values. The user can declare a column of the file as its identity, that column included, if it passes the checks every declared column passes.

The same holds for an open that sets aside the file's own `id` (Amendment 3): once the checks of its Decision 2 have refused the `id`, the open is refused for this reason too. The refusal carries the candidate list of the Note 2026-11-26, less the column set aside when that choice was made. A file whose own `id` serves, or whose declared column passes, opens as before.
```
- "physical row position": Amendment 1 item 1. "returns that column", "option refuses": the tester's runs.
- "whatever the column's type or values": O3. "if it passes the checks": O6.
- "once the checks… have refused": O8, O9. "less the column set aside": the filter on `id`; O8, M10. "opens as before": O5, O6.

# 4. The form's numbers after the list

| | |
|---|---|
| New tests | 16: O1 to O11, U1, K1, K2, P1, W1; 9 red on the base, 4 green, 3 not there or not compiling |
| Existing tests that change | 3 |
| Mutations | 21, M1 to M21; run R3 names all |
| Hypotheses; invalidators; limits | H1 to H3; I-1 to I-5; L1 to L9 |
| Rows of the table in §2.5 | 21 (18 less 2, plus 5) |
| Before the literal's own edits | 220+40+10+420+30+14+8+180+24+4+6+10+30+24+16+14 = 1,050 over 16 files |
| The literal | 150+24+40+58 = 272 over 21 more files |
| Total | 1,322 over 37 files |

The sums are mine by hand. The custodian's script should check them, and that every OLD block stands once.

# 5. What the reviewer should read narrowly

1. J4 and L8: `render_visible_escape` covers U+0000 only.
2. J3 and J7: "judged on that other column".
3. J17: M5's reworded change reds O6 and O2.
4. J9, J11, J28: the doc sentence in `commands.rs` and its row.
5. J13: the line shown after the choice at a reopen.
6. J25, L9: `IdentityDeclarationForm` keeps the picked `id`.
7. J29, J30: the sums.
8. S-1, S-4, S-5, the §1 sentence and the note as joined.

The other marked pairs (J1, J5, J8, J10, J22, J24, J31 to J34) carry the literal's answer, a ruling or a node's name.

# 6. To the advisor

1. The strings, the §1 sentence and the note, as fenced above. The reviewer asks you to confirm that the delegation covers an ADR note.
2. The literal is needed; its number is taken at the last main-in.
3. The KNOWN-LIMITATIONS item for the fault as it stands, if the piece is not merged within the week. J5 says S-4 then replaces it.
4. Recover: some unsaved sessions over such files become unrecoverable. Both gates accept it, since those sessions were bound to untrue ids. It should be your known choice.
5. L9: whether it joins the node on the offer.
6. This piece and P-A are not in build together. Which goes first is yours or the custodian's to order.

# 7. To the human

Nothing, unless the advisor holds that item 3's own sentences must change or that the ADR note needs the human's typed words.

# 8. Files read

**In D:/wt-data/p1-fgate-1222/a/:** gate-reviewer.md whole. form-p1.md, adv-15.md, adv-18.md and adv-29.md whole, and draft-p1.md's Parts 3 to 5, all earlier in this same session; gate-architect.md is my own report and I worked from its text as I delivered it, without opening the filed copy.

**Under D:/wt/read-main-21cc26f3/, for this list:**
- engine/src/dataset.rs (`admit_identity` to `check_geometry_column`), engine/src/identity.rs whole; engine/src/error.rs, engine/src/addressability.rs, engine/tests/b1_projection_hostile_names.rs by search
- kernel/src/recovery.rs, kernel/src/skp.rs, kernel/src/bin/publish-bundle.rs by search
- protocol/skp/src/v0/commands.rs, protocol/skp/src/v0/mod.rs, protocol/skp/SKP-V0.md by search
- frontends/shell/src/: project/reopenNotices.ts, project/RecoveryOffer.tsx, admission/IdentityDeclarationForm.tsx, admission/identityDeclarationState.ts whole; admission/AdmissionPanel.tsx in part; skp/types.ts by search
- KNOWN-LIMITATIONS.md item 3

# 9. Departures

- gate-architect.md was not reopened, as said above.
- That `publish-bundle` refuses the session tier later today is the reviewer's reading; I confirmed only that it opens through `Dataset::open`.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's one joined list for the first piece of the names group, the way ADV-2026-12-22-27 item 4 and ADV-2026-12-22-33 item 6 set for two other forms, told to the advisor beforehand, as it arrived, its lines without the two-space indent the message frame adds (34813 bytes, sha256 debaf52517917fe0853a22c4a33b7c8305e8bf6113529b4fe4e9805b13adc2af). The custodian checked by script that each of the thirty-five old blocks stands once in the form text both gates read (26967 bytes, sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35), that no two pairs name one line, and applied them: 32051 bytes, sha256 eb3166844119a230de7cd9eeb66b310246869286e45c033c5f216a6cb0fb4e85. The strings and the note in its section 3 are proposals; their words are the advisor's to rule.*
