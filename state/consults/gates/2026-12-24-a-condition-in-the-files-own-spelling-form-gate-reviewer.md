VERDICT: PASS WITH NOTES — a condition in the file's own spelling, form gate, reviewer: blocking 3 (carried by 7 of the pairs); corrections 11; model cases 11880, an admitted condition changes in 0, a wrong column named in 0; existing tests that change 4, the form's list complete yes; tests decidable 4 of 4, mutations sound 6 of 6 (the red list of M1 lacks T2); string clauses untrue 0; documents that become untrue 1; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-v1.md, the code at 4061fdb83, documents at main c0d22535
Branch and commit read: names piece 3's branch @ 4061fdb835e9cad79b1d62516af04e4937f52626. Form: 13250 bytes, sha256 as named in the brief; both checked.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-form-gate-reviewer.md

**Every test or mutation outcome below is a PREDICTION. Nothing was built or run except three small scripts of mine: a model of the renaming, the pair check, and a search count.**

## What blocks
All three are repaired by the pairs. No redesign, no second full gate.

- **B1, Correctness (R1).** The claim in section 1 is wider than the code gives. The refusal says nothing of the renaming when another fault is found first:
  - `A.B = 1` without quotes (the form's own row 3);
  - an unknown name that stands earlier in the condition;
  - the name as a pattern of `LIKE` or as a member of an `IN` list.
- **B2, Evidence (R4, R6, R7, R9, R10).** Section 5 declares the order of the checks unchanged, and no test covers the ambiguity rule.
  - In 147 model cases `id` is ambiguous while the file also holds a renamed `id`. There a lookup placed first would change the refusal.
  - An ordinary file with two columns `id` and a declared identity reaches it.
- **B3, Correctness, an untrue limit (R11).** "about 20 KiB at worst" is not a worst case. The suffix has no bound: a crafted chain of names lengthens it.

## 2. The ruling, item 6
- **Not less.** The untrue words go wherever the file holds the typed name, no column is shown under it, and no other fault comes first.
- **More, and reasonable:** the refusal also names what the column is read under, for several columns too. The item orders a node for untrue words and does not forbid this.
- The S2 case stays out, as ruled. No pair needed.

## 3. What happens today

| Symbol | As the form says |
|---|---|
| `walk_expr` | yes; one segment, the letters copied as parsed |
| `namespace_admit` | yes; ambiguity, geometry, then `f.name() == name` |
| `identity_alias_ambiguity` | yes; needs a column shown as `id`, or a set-aside |
| `type_of_value` | yes; the second maker, its comment calls it unreachable |
| `Dataset::name_in_file` | yes; `Some` only where the two names differ |
| `file_schema` | yes |
| `render_visible_escape` | exists, but changes only U+0000 (R3) |
| `MAX_PREDICATE_BYTES` | yes; 4,096 is itself allowed |
| `filter_error_of` | yes; the message is unedited `Display` |

**The drafter's table**

| Row | Finding |
|---|---|
| `ID`, `id`, all four typed names | true |
| `name`, `name`, `name_1`, all three | true |
| empty name, `C2` | true |
| `""` | by reading, a parse error: DuckDB's scanner raises `zero-length delimited identifier`; R1 confirms |
| `Ä`, `ä` | the engine's side true; the binder's side only a run |
| `Ä` alone, `ä` | true |
| `a.b`, `A.B`, unquoted | true |
| the same, quoted | `A.B_1` by the reader's loop; R1 confirms |

**Capitals of an unquoted name.** `json_serialize_sql` makes a default `Parser()`, and `preserve_identifier_case` is true there. So I-1 and I-2 are reachable stops that I expect not to fire.

**Pairing by position holds in every open.**
- There is one place that builds `Dataset`.
- `check_names_align` refuses unequal counts before `names_in_file` is made.
- `record_declared_decimals` keeps count, order and names.
- The declared identity, the set-aside and the covering are judged later and change neither list.

## 4. The model
It copies the renaming loop of DuckDB's `parquet_reader.cpp`, and `C<position>` for an empty name. It gives 9 of 9 rows that engine/tests/name_in_file.rs asserts.

- 1512 files, none refused at the open. 11880 cases, with and without an ambiguous `id`.
- Outcomes that change: 0. Cases with no outcome: 0. A list that is not the file's: 0. A user who follows the refusal reaches a wrong column: 0.

| Outcome | Cases |
|---|---|
| admitted | 3118 |
| ambiguous | 468 |
| unknown, today's words | 4516 |
| F-1 | 1572 |
| F-2 with two names | 216 |
| F-2 with three names | 10 |
| does not parse | 1980 |

- Admitted, but the file calls that column otherwise (S2, unchanged): 472.

**Two or more columns named, three-column files, without the ambiguity:**
- `id`, `ID`, `ID`: typed `ID` names `ID_1`, `ID_2`
- `id`, `Id`, `Id`: typed `Id` names `Id_1`, `Id_2`
- `ID`, `id`, `id`: typed `id` names `id_1`, `id_2`
- `ID`, `Id`, `Id`: typed `Id` names `Id_1`, `Id_2`
- `Id`, `id`, `id`: typed `id` names `id_1`, `id_2`
- `Id`, `ID`, `ID`: typed `ID` names `ID_1`, `ID_2`
- `id_1`, `ID_1`, `ID_1`: typed `ID_1` names `ID_1_1`, `ID_1_2`
- `ID_1`, `id_1`, `id_1`: typed `id_1` names `id_1_1`, `id_1_2`

In four columns there are 166 more of the same kinds.

**A suffix that itself collides.** There are 24 such cases in three columns and 312 in all. The two patterns:
- `id`, `id_1`, `ID`: typed `ID` names `ID_1_1`
- `id`, `ID`, `id_1`: typed `id_1` names `id_1_1`

I list the patterns, not each case. No wrong column in any.

**The form's hypotheses in the model:** `CELL_1`, `CELL_2`; five of `CELL` give `CELL_1` to `CELL_5`; `A.B_1`.

## 5. Which typed forms reach the check

| Form | Reaches `namespace_admit` with its letters |
|---|---|
| quoted, unquoted | yes |
| either side of a comparison | yes |
| all three parts of BETWEEN | yes |
| IN, left of it | yes; as a list member it is refused as a construct |
| LIKE, left of it | yes; as the pattern it is refused as a construct |
| IS NULL, IS NOT NULL | yes |
| nested OR, NOT, arithmetic | yes |
| the same name twice | yes; one refusal, at the first |

## 6. Other makers and readers
- **Makers:** `namespace_admit`, `type_of_value`, and one kernel unit test.
- **Product match:** `Display` and `filter_error_of`, both named by the form.
- **Tests without `..`:** exactly the form's four. The matches in admission_property_campaign.rs and filter_type_admission.rs, and one more in predicate_admission.rs, already have `..`.
- **By code only:** kernel/tests/skp_admission.rs and session_history.rs, with names the file lacks.
- **The shell:** no product code branches on the code or compares the words.
- **e2e:** filter.mjs and filter-panel.mjs compare the whole text, for `bogus_column_xyz`. command-bar.mjs (`"nope"`) and reopen.mjs compare the code. None changes.

## 7. Tests and mutations

| Item | Finding |
|---|---|
| T1, T2, K1 | decidable; red on the branch for their own reason, today's words |
| T3 | decidable; honestly marked a pin |
| T1 to T3 compile first | yes; `UnknownColumn { column, .. }` is valid with one member |
| M1 | sound; red at T1, K1 **and T2** (R5) |
| M2 | sound; red at T3 by `Id` |
| M3, M4 | sound; red at T2 only |
| M5 | sound; red at the named existing test |
| M6 | sound; red at K1 only |

- **Weakened tests:** none; the four edits add `..` or an empty list.
- **Uncovered clause:** the order before the ambiguity rule (B2). The geometry check needs no test: `check_geometry_column` refuses such a file.
- **Untestable clause:** the escape in F-1 and F-2 can never act (R3).
- **A shell test is not owed.** formatRefusal.test.ts pins that the message is carried verbatim, and filter-panel.mjs compares a whole message in the real app.
- **Seam:** K1 runs from a real file through `SkpHost` to the reply. That is the real shape.

## 8. The strings

| Clause | In every case |
|---|---|
| "the file holds" | true; byte-equal to the footer's name |
| "that column" / "those columns" | true; one, or two and more, positions |
| "is read under" / "are read under" | true; the shown name at that position |
| "does not read it" / "them" | true; the condition is refused |
| F-3 | true; m is at least 1 and exact |

- **A backtick, a control character, a right-to-left mark:** every clause stays true in bytes. The name is drawn raw, as today. A right-to-left override can turn the rest of the line, which now includes the shown name.
- **U+0000:** no typed name can hold it, since the parser reads the text as a C string.
- **An empty shown name:** cannot occur; the reader gives `C<position>` or `_1`.
- **Plainness:** understandable, but it does not say who reads the column under that name. See the advisor's list.

No correction to a string is needed.

## 9. The bound
- F-2 with F-3 has 142 bytes of its own text. With 4,096-byte names and two-byte suffixes: 142 + 5 × 4,096 + 6 = 20,628 bytes. F-1: 12,406. Today: 4,144.
- `render_visible_escape` adds nothing.
- A crafted chain of 2,049 names (4,198,401 bytes) gives a suffix of 4,098 bytes by the model.
- **No reader cuts this message.** `shownText` cuts at 1,024 units, but only for an `open_project` or recovery refusal. The first look after a reopen does not pass through it. The console's byte ceiling is on the request.

## 10. The documents

| Document | Finding |
|---|---|
| KNOWN-LIMITATIONS item 109 | untrue in the two places the form names |
| items 53, 85 | stay true |
| SKP-V0.md | nothing newly untrue. Section 7.5 says that errors map field for field; `by_row_position` already departs from that |
| engine/README.md | nothing untrue; the pin and its stamp are owed |
| kernel/README.md | nothing untrue; a pointer to K1 in the row of wire error codes would help |
| the walkthrough | nothing untrue |
| engine/src/dataset.rs, comments | one becomes untrue, not two (R2) |

**Draft for item 109, the advisor's words.** Each old text stands exactly once in the item.

Place 1, in place of "a message that refuses a condition or a field,":
```
a message that refuses a field, a message that refuses a condition (but for the one named below),
```
Place 2, in place of the sentence that begins "A condition that uses the file's own name can therefore be refused":
```
A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. It gives at most three names and says how many more there are. If another column is shown under that name, the condition is taken and no message says so. A column whose name in the file is empty cannot be named by that name in a condition.
```

| Clause | Checked against |
|---|---|
| refuses a field: shown or typed name alone | the piece leaves `resolve_projection` unchanged |
| refuses a condition, but for the one | the other variants and today's words name no second name |
| can be refused, or can read another | the exact compare in `namespace_admit` |
| no column shown so, no other fault | the `None` arm; an ambiguous `id` needs a shown `id` |
| at most three, and how many more | F-2, F-3, T2 |
| taken, and no message says so | the `Some` arm; the form's section 2.1 |
| an empty name cannot be named | DuckDB's scanner, read; R1 must confirm |

## 11. Predictions, stops, ceilings
- I-1 to I-4 are reachable. R1 is named as settling the shown names, yet its row did not print them (R8).
- **Product lines, 70:** enough. **Tests, 260:** fits the form's four tests, but not T4 with its recorded mutation, so 300.
- The eight items of "block on sight" are each checkable.
- I did not check the table of other pieces: those forms are outside my inputs.

## 12. Posture
- **(a) docs/09:** changes nothing. The allowlist is untouched, and `describe` already gives the page these names.
- **(b) The data plane:** changes nothing. The refusal comes before a lease or a ticket (SKP-V0 section 7.6). I did not open ADR-019 or ADR-020.
- **(c) What the page may call:** changes nothing. No command and no file of capabilities/ is in the form's scope.

## The pairs

**R1** — section 1, the claim. BLOCKING
OLD
```
**May claim, once green:** where a condition names a column by the file's own name, and that name is no shown name, the refusal says what the column is read under.
```
NEW
```
**May claim, once green:** where a condition names a column by the file's own name, that name is no shown name, and no other fault is found first, the refusal says what the column is read under. Found first are a fault of form (`A.B` without quotes, a name on the right of `LIKE` or inside the list of `IN`) and an unknown name that stands earlier in the condition. A column whose name in the file is empty cannot be named so: `""` is expected not to parse.
```

**R2** — section 2.2, the doc sentences. NOT BLOCKING
OLD
```
- Two doc sentences in engine/src/dataset.rs become untrue and are corrected: that `name_in_file` has the kernel's `describe_dataset` as its one product caller, and that no request's name meets the list. The name is compared for the refusal only and is never taken in place of a shown name.
```
NEW
```
- Two doc comments in engine/src/dataset.rs are corrected. The one on `name_in_file` says that the kernel's `describe_dataset` is its one product caller, which becomes untrue. The one on the field `names_in_file` says that it is never a name a request takes; that stays true, and it gains that a typed name is compared with it for the refusal only and is never taken in place of a shown name.
```

**R3** — section 2.4, under the table. NOT BLOCKING
OLD
```
They follow the pattern of `held_but_read_under`, which answers a declared identity column. They state engine facts and give no advice. That builder is not reused: its words speak of a declared name, and it has no bound.
```
NEW
```
They follow the pattern of `held_but_read_under`, which answers a declared identity column. They state engine facts and give no advice. That builder is not reused: its words speak of a declared name, and it has no bound. `render_visible_escape` changes only U+0000, which no typed name can hold, so here it changes nothing. A backtick, a line break or a direction mark in a name is drawn raw, as today's refusal draws it.
```

**R4** — section 3, the last row of the table. BLOCKING
OLD
```
| the seam file, through the host | `cell`, `CELL_1` | `CELL = 1`: F-1 |
```
NEW
```
| the seam file, through the host | `cell`, `CELL_1` | `CELL = 1`: F-1 |
| `id` first, then `id`, `fid`; opened with `fid` as the declared identity | `id`, `id_1`, `fid` | `id = 1`: refused as ambiguous, as today, and not F-1 |
```

**R5** — section 4, the row of T2. NOT BLOCKING
OLD
```
| T2 | `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names` | the same | rows 4 and 5, the whole texts | red | M3: only the first position taken. M4: the bound of three removed |
```
NEW
```
| T2 | `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names` | the same | rows 4 and 5, the whole texts | red | M3: only the first position taken. M4: the bound of three removed. Also M1 |
```

**R6** — section 4, the row of T3. BLOCKING
OLD
```
| T3 | `a_name_neither_shown_nor_the_files_is_refused_in_todays_words` | the same | row 6 and `Id` of row 1: today's text, byte for byte | green: a pin | M2: the file's name compared with case ignored; red at `Id` |
```
NEW
```
| T3 | `a_name_neither_shown_nor_the_files_is_refused_in_todays_words` | the same | row 6 and `Id` of row 1: today's text, byte for byte | green: a pin | M2: the file's name compared with case ignored; red at `Id` |
| T4 | `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id` | the same | the last row of section 3: the variant `IdentityAliasAmbiguous` and its text | green: a pin | M7: the file's own names looked up before the ambiguity rule, and so before the shown names; the test that M5 names goes red with it |
```

**R7** — section 4, after M5. BLOCKING
OLD
```
**M5:** the file's own names are looked up before the shown ones. Predicted red: the existing `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`, which pins that no condition changes.
```
NEW
```
**M5:** the file's own names are looked up before the shown ones. Predicted red: the existing `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter`, which pins that no condition changes. The geometry check needs no such test: `check_geometry_column` refuses a file in which a second column has the geometry column's name, capitals ignored, so no renamed column can have it.
```

**R8** — section 6, R1. NOT BLOCKING
OLD
```
| R1: print, for each typed text of section 3 and for `"" = 1`, the outcome and the refusal's text | on the base, before product code | I-1, I-2; 30 minutes or 10 MB of log |
```
NEW
```
| R1: a probe, not committed, prints the shown names of each file of section 3, and for each typed text of section 3 and for `"" = 1` the outcome and the refusal's text | on the base, before product code | I-1, I-2; 30 minutes or 10 MB of log |
```

**R9** — section 7, tests. BLOCKING
OLD
```
| Tests: name_in_file.rs, name_in_file_skp.rs, and three existing engine files | 5 | 260 |
```
NEW
```
| Tests: name_in_file.rs, name_in_file_skp.rs, and three existing engine files | 5 | 300 |
```

**R10** — section 7, total. BLOCKING
OLD
```
| **Total** | **10** | **345** |
```
NEW
```
| **Total** | **10** | **385** |
```

**R11** — section 7, the bound. BLOCKING
OLD
```
**Bound on the message.** At most three shown names. The typed name is under `MAX_PREDICATE_BYTES` (4,096), and F-1 and F-2 give it twice. A shown name here is the file's own name, equal to the typed one, with a suffix. So five names of about 4 KiB, about 20 KiB at worst, against about 4 KiB today. The bound of three is a private constant beside `MAX_PREDICATE_BYTES`.
```
NEW
```
**Bound on the message.** At most three shown names, and the typed name twice. The typed name is at most `MAX_PREDICATE_BYTES` (4,096). A shown name here is the typed one with a suffix, in an ordinary file a few bytes. So five names of about 4 KiB: by count 20,628 bytes with suffixes of two bytes, against 4,144 today. The length of the suffix is not bounded by this piece: in a file made with a chain of names, each the one before it with `_1` added, a later name gets a suffix as long as the chain (by a model, 2,049 such names, 4,198,401 bytes in all, give one of 4,098 bytes). The bound of three is a private constant beside `MAX_PREDICATE_BYTES`.
```

**The script's output**
```
CHECK R1 whole-line count 1, line 19 used once True
CHECK R2 whole-line count 1, line 48 used once True
CHECK R3 whole-line count 1, line 62 used once True
CHECK R4 whole-line count 1, line 80 used once True
CHECK R5 whole-line count 1, line 87 used once True
CHECK R6 whole-line count 1, line 88 used once True
CHECK R7 whole-line count 1, line 91 used once True
CHECK R8 whole-line count 1, line 124 used once True
CHECK R9 whole-line count 1, line 136 used once True
CHECK R10 whole-line count 1, line 138 used once True
CHECK R11 whole-line count 1, line 140 used once True
ALL PASS pairs 11 blocking 7
form after the pairs, bytes 14874
```

## What goes to the advisor
1. **F-1 to F-3.** Every clause is true; my default is as drafted. One choice: say who reads the column ("the app reads that column under the name"). Against it: the engine's messages state engine facts.
2. **Item 109:** the two drafts above, with the item's comment extended by the source of the new words.
3. **The operator row.** The form says none is owed. The string is new text the app shows, and the seam fixture already holds `cell` and `CELL`. One short row in the walkthrough's Part AM (`CELL = 1`) would show it. My default: add it; it is the advisor's to say.
4. **The unbounded suffix.** Declared by R11, not repaired. My default: leave it, since it takes a crafted file.
5. **For the custodian:** the node's gate line on main still reads `none`; the form's commit should carry it.

## Files read
- **Inputs:** form-v1.md and draft.md, whole.
- **engine/src, in part:** predicate.rs, dataset.rs, addressability.rs.
- **engine/src/fixture.rs:** `write_names_seam_file`, its first part.
- **engine/tests:** name_in_file.rs whole; parts of b1_projection_hostile_names.rs, predicate_admission.rs, text_id_set_aside_session_tier.rs.
- **kernel:** tests/name_in_file_skp.rs whole; parts of src/skp.rs and tests/skp_admission.rs.
- **protocol/skp:** src/v0/error.rs in part; SKP-V0.md section 7.5, part of 7.6, and the entry for skp/0.20.
- **The shell:** RefusalBlock.tsx, shownText.ts; parts of formatRefusal.ts, render.ts, reopen.mjs, command-bar.mjs.
- **Documents:** KNOWN-LIMITATIONS item 109 whole, items 53 and 85 in part; both READMEs and the walkthrough by search.
- **Main:** the PLAN node; ADV-2026-12-23-07 whole; AUTONOMY sections 21a to 21c, and 21d by its heading; the template's full form; names piece 3's form by search.
- **DuckDB's source, short parts:** the parquet reader's renaming, the scanner, the identifier case, the parser's setup.

## Not read
- The two build gates of names piece 3 and its form beyond a search; ADR-019, ADR-020 and docs/09.
- `App.tsx` and the panels beyond the lines that draw a refusal.
- The forms of the two-keys piece and the covering fix.
- The other tests of engine and kernel beyond a search, so M5 or M7 could redden one more test. R3 reports every red test.

## Departures from the brief
- One command began with a change to the root folder. It had no effect on any path; all paths were full.
- One print was longer than the tool shows. I cut and reran it and did not open the saved copy.
- I edited my own pair script once, to complete the wording of R6, and ran it again. It had not failed.
- The suffix collisions are given as counts and patterns, not one line for each of 312.

No call was refused.

---

**Filed by the custodian, whole, as it arrived (22021 bytes, sha256 810c13a5a6ffa573d40a9e87b7dc72cbddd257287909db98bb8ec0d12d193bad). Its words for the limitation item are proposals: they are the advisor's to rule.**
