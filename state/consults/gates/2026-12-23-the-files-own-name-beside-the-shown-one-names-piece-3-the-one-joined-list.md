NAMES PIECE 3, THE TWO FORM GATES: THE ONE JOINED LIST

The custodian's paper, 2026-12-23. The form is the filed draft's fixed text (24993 bytes, sha256 11ea45d590f35888cf6c9af3b28e0c678967b88deb7ac640c7b95645dc108021). Both gates: PASS WITH NOTES. The architect gave 21 pairs, none blocking; the reviewer 26, six blocking. This list joins them. It changes no words of either report.

REPORT PATH: state/consults/gates/2026-12-23-the-files-own-name-beside-the-shown-one-names-piece-3-the-one-joined-list.md

## 1. What both gates say

- The design stands. The posture lines (a), (b) and (c) are "changes nothing" in both. By ADV-2026-12-23-02 item 2 the new member is then the advisor's to rule.
- A dated note on ADR-023 is enough. No other ADR changes.
- S-1 to S-5 are true in every state both could read. Neither proposes a change to a string.
- The whole can be read as one gate. The cut of section 7 is sound if the build overruns.
- Nothing goes to the human from either gate.

## 2. What blocks

Both are the reviewer's, both are in the pairs below, and neither needs a redesign.

1. The identity list of a refused open could be given the names of another file, the one still on the map. The architect found the same place and did not call it blocking (its A10 and A15).
2. The test for an ordinary file compares two states with each other, and not with today's markup.

## 3. The pairs that are taken as they stand

- Architect: A6, A7, A9, A10, A12, A13, A14, A21.
- Reviewer: R3, R5, R7, R8, R9, R10, R12, R13, R16, R18, R19, R20, R21, R25, R26. R25 is the same as A20.

## 4. The pairs that are joined

Where both gates changed one place, or where one gate's pair changes what the other's says, the joined text is here. J1 to J13 replace A1 to A5, A8, A11, A15 to A20 and R1, R2, R4, R6, R11, R14, R15, R17, R22, R23, R24. Three of them hold words of the custodian's:

- J4 and J5 name the two rows R5 adds.
- J10 adds the mutation M19, for the clause A14 adds to W1.
- J9 takes the reviewer's words for M2, which say what a name that is not found gives. The architect kept the old words.

**J1** — section head, the order; in place of A1 and R1
OLD
```
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 merge first; section 2 is read again against main before the build starts.
```
NEW
```
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 of the names group and piece P-A of the covering fix merge first (ADV-2026-12-23-02 item 9 names piece 1 and P-A; piece 2 is ahead in the queue); section 2 is read again against main before the build starts. `read_under` and `own_row_number_column`, named in 2.3, are piece 1's and are not on main at the draft.
```

**J2** — section head, the rulings; in place of A2 and R2
OLD
```
**Rulings it carries:** ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4.
```
NEW
```
**Rulings it carries:** the human's ruling of 2026-10-23 on OPEN-4 (2.1 quotes it and names its file); ADV-2026-12-23-02; ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4.
```

**J3** — section 2.1, the yardstick; in place of A3 and R4
OLD
```
By the yardstick of ADV-2026-12-16-19 item 3 (paraphrase): a name the file supplies is judged by the file's names, and a name the user supplies by the names the app shows. Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ.
```
NEW
```
The yardstick is the human's ruling of 2026-10-23, in the paragraph on the covering-case route read of `state/directives/2026-10-23-clicks-245-246-247-sort-window-fix-before-port-2-covering-case-route-1-244-c1-milestone-4-and-1c-open-items-ruled.md`: "OPEN-4 split: the file's names for names the file supplies, the app's names for names the operator supplies." It was given for the covering-case route. ADV-2026-12-16-19 item 3, the advisor's, applies it to what the app shows of a file's columns (paraphrase). Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ. A name the user types or chooses stays the app's name.
```

**J4** — section 2.1, "Today"; A4 with the two new rows of R5
OLD
```
"Today" is the same for rows 1 to 7: the shown name, and nothing says it is not the file's.
```
NEW
```
"Today" is the same for rows 1 to 4, 6 to 8, 13 and 14: the shown name, and nothing says it is not the file's. In rows 5, 11 and 12 the shown name is the file's.
```

**J5** — section 2.1, the S2 case; A5 with the two new rows of R5
OLD
```
In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Rows 1, 2, 4, 6 and 8 show right values under a name the file does not hold (S3).
```
NEW
```
In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Row 7 can be the same case for `C2`; no run has shown which column gets that name. Rows 1, 2, 4, 6, 8, 13 and 14 show right values under a name the file does not hold (S3).
```

**J6** — section 2.5, the lookup; in place of A8 and R6
OLD
```
One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Every place uses it. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows. `App.tsx` builds the lookup once per admitted dataset.
```
NEW
```
One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Every place uses it. The lookup is a `Map`, never a plain object: a file's column may be named `constructor` or `__proto__`. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows.

A lookup is always built from the `describe` of the dataset whose columns are drawn. `App.tsx` builds one per admitted dataset for places 1 to 5. Place 6 builds its own from the describe of the admission that carries the offer (`state.admitted.describe` in `AdmissionPanel.tsx`), and place 7 from the describe it is given. The identity form of a refused open gets no lookup: an earlier dataset can still be on the map then, and its names are not the refused file's. W9 holds this.
```

**J7** — section 2.7, the filter; A11's first line, its second being R9's limit
OLD
```
- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1 to 5 and 7 now show which column that is.
```
NEW
```
- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1 to 5 and 7 now show which column that is; the filter bar and the cards do not.
```

**J8** — section 4, W6 and the new W9; R11, which holds what A15 adds to W6
OLD
```
| W6 | identity choice | the label for `CELL_1`; the declaration sends `CELL_1` | red |
```
NEW
```
| W6 | identity choice after a session-tier open | the label for `CELL_1`; the declaration sends `CELL_1` | red |
| W9 | identity choice of a refused open | with the seam fixture's dataset on the map, a second open is refused with `name_1` and `CELL_1` among its candidates: each label is the shown name alone | green, a pin |
```

**J9** — section 4, M1 to M4; in place of A16, R14 and R15
OLD
```
| M1 | the engine gives the file's name also where it is equal | E1, E2, E4, K2 |
| M2 | paired by a lookup of the name, not by position | E1, E3, K1 |
| M3 | an empty name is given as `None` | E1, K1 |
| M4 | the key is skipped when null | P1, K2 |
```
NEW
```
| M1 | the engine gives the file's name also where it is equal | E1, E2, E4, K1, K2 |
| M2 | paired by a lookup of the name: a shown name that the file holds anywhere gives `None`, any other gives the name at its position | E1, K1 (row 3); E3 stays green |
| M3 | an empty name is given as `None` | E1, K1 |
| M4 | the key is skipped when null | P1, K1, K2, and the existing round-trip tests over the describe replies |
```

**J10** — section 4, M16 and the new mutations; R17 with one more, for the clause A14 adds to W1
OLD
```
| M16 | `resolve_projection` matches the file's own name first | E5 |
```
NEW
```
| M16 | `Dataset::admit_projection` (`engine/src/stream.rs`), which both the live read and `resolve_projection` go through, matches the file's own name first | E5 |
| M17 | the panel gives the refused open's identity form the lookup of the dataset on the map | W9 |
| M18 | one place draws its note's element empty when nothing was renamed; applied to each place in turn | W8 |
| M19 | the lookup is a plain object, not a `Map` | W1 |
```

**J11** — section 9, the posture; in place of A17 and R22
OLD
```
- docs/09: no new authority. A column's own name is untrusted text and is drawn as text, as the shown name is.
- ADR-019, ADR-020: unchanged; how the data plane admits a consumer is not touched.
- The page may call nothing new; one existing reply says more.
```
NEW
```
- Changed values and shapes: each row of the `describe` reply's `schema` gains one member; the protocol literal; the text of the seven places and one `title`, only for a renamed column.
- Not changed: every request, command and code; the data plane's frames, tickets and metadata; the project file, the session history, the console, the audit log, the bundle; what a filter, a projection or a declaration accepts; every file under `capabilities/`.
- (a) docs/09: changes nothing. A column's own name is untrusted text and is drawn as text, as the shown name is.
- (b) ADR-019, ADR-020: changes nothing. No ticket, origin or stream is touched.
- (c) What the page may call, and the capabilities: changes nothing. One existing reply says more.
- Against ADV-2026-12-22-13: that member of a request let the page ask for a read it could not ask for before. This member of a reply gives the page nothing to ask with, and no request takes it back.
```

**J12** — section 10, what merges first; in place of A18 and R23
OLD
```
**Must merge first:** pieces 1 and 2.
```
NEW
```
**Must merge first:** piece 1 of the names group and P-A of the covering fix, by the rule of one protocol piece at a time (ADV-2026-12-23-02 item 9). Piece 2 is ahead in the queue. The form's gates and its commit do not wait.
```

**J13** — section 10, piece 2's row; in place of A19 and R24
OLD
```
| Names piece 2 | `dataset.rs`, `engine/README.md`, KNOWN-LIMITATIONS | before |
```
NEW
```
| Names piece 2 | `engine/README.md`, KNOWN-LIMITATIONS; not `dataset.rs`, which its form leaves unchanged | before; none by content |
```

## 5. The check

A script applied the 36 pairs to the fixed text. Each OLD stands once as whole lines, no line is in two pairs, and each line a replaced pair named is named by the pair in its place. The corrected form text has 31165 bytes, sha256 48256247ca388d8eee6706ab784f040253f0ae9eb59d2b11c7ae7c74e4f13097, with 17 tests and 19 mutations.

## 6. For the advisor's one ruling

1. **Whose member it is.** Both posture reads say "changes nothing".
2. **S-1 to S-5** as fences. Both gates: true, no change. S-1's check line in the form names rows 1 to 4 and 8; both gates add row 7, and the reviewer row 13. That line is the form's, not the string's.
3. **The note for ADR-023.** The architect's draft is in section 4 of its report, with a clause table.
4. **The new limitation item.** The reviewer's draft is in topic 9 of its report, with a clause table. The architect asks that it name the ordinary causes, the style document and the filter cards, and the declaration that is repeated. The draft names the causes, says that a filter and a style go by the shown name, and does not name the style document, the cards or the repeated declaration.
5. **The sentence on fields not shown.** Its words are the human's, and they have sat it. Its words do not change; an entry in it can get longer. The architect reads that as leaving the human's words alone. The reviewer would show it to the human at the walkthrough with the other new texts. The two agree if the walkthrough row names it; the form's section on the walkthrough can say so.
6. **How a name with a backtick, a line break or U+0000 is drawn.** The reviewer's default: raw, as the shown name beside it.
7. **The session identity sentence** over a file with `ID` and `id`. The reviewer's default: it stays, named as a limit (R8).
8. **A filter typed with the file's own spelling is refused as naming no column the dataset carries.** The reviewer's default: outside this piece, named as a limit (R9). A node of its own would be proposed if the advisor wants one, with a grade.
9. **The places where a user can be misled.** The architect counts nine of twelve, the reviewer eight of thirteen. They differ on the style document and the typed conditions, which the architect counts and the reviewer does not, because the name there is the user's or the app's by design; and on the Coloured by line, which the reviewer counts as mild and the architect does not.

The form is committed once, with these pairs and what the ruling adds. Its build waits behind piece 1 and P-A.

---

*Custodian's filing note (2026-12-23): the custodian's own paper, filed as it went to the advisor (13384 bytes, sha256 9fa7bdd224bb41d8b72ad7651e6f45cc40d6237850cb966719743bf81a843b05). Its section 6, point 5, gives a default on the human's sentence on fields not shown that is not the custodian's to give: the advisor decides that point from these papers, and any longer entry in that sentence goes to the human before the merge.*
