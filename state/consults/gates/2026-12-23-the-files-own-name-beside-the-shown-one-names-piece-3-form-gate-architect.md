VERDICT: PASS WITH NOTES — piece 3, the file's own name beside the shown one, form gate, architect: blocking 0; corrections 21; places that keep the ruling of 2026-10-23 7 of 7; places left out where a user can be misled 9 (of 12); strings true 5 of 5; an ADR needs the note only; readable as one gate yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-n3.md (24993 bytes, sha256 11ea45d590f35888cf6c9af3b28e0c678967b88deb7ac640c7b95645dc108021, both as given in the brief; I computed neither) at main 1d1ebfe8 (`main @ 1d1ebfe8abbda246a3ded48834efd8a6de872271`).

REPORT PATH: state/consults/gates/2026-12-23-the-files-own-name-beside-the-shown-one-names-piece-3-form-gate-architect.md

Every outcome of a test or a mutation in this report is a PREDICTION. I read only and ran nothing.

# What blocks

Nothing. The design holds against the code I read:

- `open_inner` has both lists in hand after `check_names_align`, and `record_declared_decimals` already pairs by position.
- `describe_dataset` maps `file_schema().fields()` in order, so an accessor by index fits.
- A geometry column that would be renamed is refused in `check_geometry_column`.

Three notes matter most, because a worker following the form to the letter could draw something false or build in the wrong order:

- **A8:** the lookup must be a `Map`.
- **A10:** the form beside a refused open must get no lookup.
- **A19 and A20:** P-A comes first.

# 1. The rulings, item by item

| Ruling | Form | Pair |
|---|---|---|
| 02 item 2, posture with the list first | Three lines; no list, no comparison with ADV-13 | A17 |
| 02 item 3, one piece, cut ready | Done, section 7 | none |
| 02 item 4, note with a clause table | Note named, no clause table | A12 |
| 02 item 5, nothing shared | Still argued as open, with options | A7, A21 |
| 02 item 6, limits a user can be misled by | Listed, not judged | section 6 below |
| 02 item 7, the human's ruling from the record | Only the advisor's reading is cited | A2, A3 |
| 02 item 8, strings with a clause table | Done; whose words the neighbours are is said only in part | section 7 below |
| 02 item 9, behind piece 1 and P-A | P-A is missing from the order, or "the same" | A1, A18, A20 |
| -51 item 5, compare with the later piece | Done, now ruled | A7 |
| -32 item 5, first run on letters outside A to Z | Done, section 6 | none |
| -39 item 4, the three rules | Done, section 9 | none |

The form does nothing beyond what was ruled.

# 2. Whose name is it

The human, in the 2026-10-23 file: "OPEN-4 split: the file's names for names the file supplies, the app's names for names the operator supplies." It was given for the covering-case route. ADV-2026-12-16-19 item 3 carries it to what the app shows. The form must keep those two apart (A3).

| Place | Keeps it | Why |
|---|---|---|
| 1. Feature tab, a field's name | yes | The file's name is said; the lookup stays on the shown name |
| 2. Fields not shown | yes | Same, for each name listed |
| 3. Table heads | yes | Same; `title` holds the whole |
| 4. `@` list | yes | The file's name is said; what is inserted is the user's name, so the app's |
| 5. Colour by list | yes | Same; the value is the shown name |
| 6. Identity choice | yes | Same; the declaration sends the shown name |
| 7. Schema row | yes, up to 20 | S-5 says how many more, without naming them |

**The filter.** A typed name is one the user supplies, so matching the app's name is what the ruling says. `namespace_admit` in `engine/src/predicate.rs` compares with `f.name() == name`, exactly and with letter case. Two consequences:

- `name_1`, typed by a user who knows the file, reads the file's second `name`. The user is told in places 1 to 5 and 7, but not in the filter bar or on the card.
- `CELL`, in a file shown as `cell` and `CELL_1`, is refused as an unknown column although the file holds it. No wrong value follows.

The new KNOWN-LIMITATIONS item must say both.

# 3. The module map (docs/02)

Right as designed. The engine compares, the kernel carries, the shell words and draws. No engine message gains a consequence.

- `Dataset::name_in_file` is a fair part of the surface: read-only, with the product caller `describe_dataset`. It also answers `None` for an index out of range; its doc comment should say so.
- A member on the schema row is the right home. A separate list would have to be joined by index or by name, and a join by name fails on row 3. `projectable` is the precedent.

# 4. The wire

Sound: always present, one new literal, no number named, the TypeScript member optional.

`null` against `""` **is** a trap for another client, since a falsy test reads an empty name as "same". The form gives SKP-V0.md "one paragraph" and does not say what it holds, so the trap is not closed on paper. A6 closes it.

**Why a note is enough.** ADR-023 is Proposed. Its section 8 says "**`describe` is untouched.**" of the projection, and its 2026-09-29 amendment, item 4, says "`schema[].name` is the bound name." The member contradicts neither rule: `name` keeps its meaning, and admission does not change. ADR-016 is Accepted, and its settled block had fixed the envelope's fields and where the candidate list goes. That is why it needed Amendments 2 and 3. Nothing Accepted is changed here.

**Draft of the note, the advisor's words to rule:**

```
## Note <date> (Proposed; its words ruled by the advisor under the delegation of 2026-11-13) — `describe` also gives a column's own name in the file

1. Each row of `describe.schema` carries `name_in_file`, a text or `null`, always present. It is `null` where the file's own name for the column equals `name`, byte for byte. Otherwise it is the file's own name, and an empty text means that the column's name in the file is empty.
2. `name` stays the bound name (Amendment 2026-09-29, item 4). It is the only name a projection, a filter, a style or an identity declaration uses. No request takes `name_in_file`.
3. The engine pairs the two names by position when the file is opened, for top-level columns only. A renamed field inside a struct is not reported.
4. Unchanged: the admission function, `projectable`, every refusal code, and the data plane.
```

| Clause | Held by |
|---|---|
| 1, present, null, empty | form 2.3, 2.4; `FieldInfo`; to be pinned by E1, K1, K2, P1 |
| 2, `name` is the bound name | ADR-023, 2026-09-29 item 4; SKP-V0.md section 1, the `skp/0.7` note |
| 2, the only name used | `namespace_admit` in `engine/src/predicate.rs`; `resolve_projection`; `admit_identity`; E5 |
| 3, by position, top level | `open_inner`, `read_file_names`, `check_names_align`; E1, E4 |
| 4, unchanged | form section 5, "Unchanged" |

It names no protocol number, so it cannot go stale before the merge.

# 5. Against the other pieces

Nothing is made harder.

- **The two-`geo`-keys piece** states a fact of the file, this one a fact of a column. A shared number would bind the merges or put a member on main without a producer.
- **P-A** adds a member to `viewport_query` and says it leaves `describe` as it is. The overlap is the literal, its fixtures and `types.ts`.
- **The line width** shares only the literal round and shell files.

# 6. The twelve places left out, and the limits

| Place | Misled without a word | Case | New item must name it |
|---|---|---|---|
| 1. Identity row | no | The Schema row beside it says it; past 20 names it does not | in the group |
| 2. Coloured by line | no | The chooser above it says it | in the group |
| 3. Legend's accessible name | yes, small | A screen-reader user hears `name_1` alone | in the group |
| 4. Style document text | yes | It names `name_1`, which the file may hold as another column, and it is made to be copied out | yes |
| 5. Filter cards, typed conditions | yes | Section 2 above | yes |
| 6. Refusal texts | yes | A refusal names `CELL_1`; the file holds no such name | yes |
| 7. Identity list beside a refused open | yes | A user can declare `Key_1` thinking it is the file's own; the Schema row says it only once the file is open | yes |
| 8. Carried declaration line | yes, small | Repeats the shown name | in the group |
| 9. Colour by not restored | yes, small | Says a column "is no longer available", by its shown name | in the group |
| 10. Columns published line | yes | The user approves publishing `name_1` | yes, with the bundle |
| 11. Console rows | no | The exact request; it must show what was sent | no |
| 12. Struct fields | yes | `f_1` in the type text, and no place says it | yes |

| Named limit | Misled without a word | New item must name it |
|---|---|---|
| Project saved with `name_1`, file rewritten since | yes: the filter or the style can mean another column | yes |
| Published bundle (`style.match_column`, the viewer's hover) | yes: a reader of the bundle has no Schema row | yes |
| A name made to look like the wording, direction marks, a backtick in a name | yes, needs a crafted file | one clause at most |
| More than 20 renamed columns | no: S-5 says it | no |

**One place missing from the list.** The shell's own error in `frontends/shell/src/canvas/decodeBatch.ts` ("Cannot read attribute field ...") names the shown name. It is the human's own wording, so it stays; the form should list it (A9). The hover readout shows no column name, and the console records no reply, only a request and its outcome.

# 7. What the user meets

**The strings.** All five are true in every state I could read.

| # | True | Note |
|---|---|---|
| S-1 | yes | Rows 1 to 4, 7 and 8. A name that itself holds a backtick has an unclear end |
| S-2 | yes | Row 6; row 7 where it applies |
| S-3 | yes | A geometry column can never be in the count (row 10) |
| S-4 | yes | Its `<n>` is the whole count |
| S-5 | yes | Its `<n>` is the rest, another number than S-4's; the table should not use one letter for both |

I propose no change to them. They are plain, but none says why a name differs, and a user who does not know will ask. I would answer in the KNOWN-LIMITATIONS item, not in the window: the ordinary causes are two equal names, two names that differ only in the case of a letter A to Z, and an empty name.

**Whose words the neighbours are, from the record**

| Sentence | Whose | Sat by the human |
|---|---|---|
| `Fields not shown in this view: ...` (`unprojectedLine`) | the human's own wording at their sitting | **yes** |
| Feature tab field names | the file's, no sentence | no |
| `<n> columns`, the Schema row | no author recorded in `DescribeSummary.tsx` | cannot say |
| Identity form's legend and hint | the advisor's | no |
| Colour by label and lines | `[P6 placeholder]` | no |
| Colour by not restored | author not recorded beside it in `reopenNotices.ts`; not changed | cannot say |
| "Cannot read attribute field ..." | the human's own wording; not changed | yes |

For place 2, the template of the human's sentence is unchanged. What grows is each name inside it, which was always the file's text. I read that as not touching the human's words. The advisor should say so, since the sentence as drawn is longer than the one that was sat.

**The three rules of 2026-12-17:** the first not touched, the other two kept, as the form says.

# 8. The constitution

- **docs/01:** principle 8 (a changed name becomes inspectable) and principle 5 (the fact is on the API, not only in the window) are served. "Plain text everywhere" is untouched.
- **docs/02:** section 3 above. **docs/10:** control plane only, no bulk data.
- **docs/05:** nothing is guessed or "restored"; the member is a fact read from the footer. **docs/06, docs/13:** not touched.
- **docs/08:** no speed claim, so no run is owed.
- **ADR-006:** `describe` is a read; nothing becomes undoable or recorded.
- **ADR-034** says nothing of what a style names. Its Decision 3 is a fair precedent: a source fact beside the engine's fact, each labelled as what it is. What a style names is in ADR-017 (`match`, `column`), and it stays the shown name.
- No ADR needs more than the note.

# 9. Scope, order, size

**I could read the whole as one gate: yes.** Of 53 files and 1,193 lines, about 270 are the mechanical literal, and the seven places are one lookup and one wording used seven times. Splitting would leave six silent places for a second round and gain little. If the build overruns section 7, the cut there is the right one: its first half stands alone, with place 7 as the member's product consumer.

# 10. The tests as evidence

- K1 (the host's answer equals the fixture) with W2 to W5 and W8 (the whole App on that fixture) is a seam proven from the real shape. It carries section 1's claim.
- No app run is owed for the claim. The walkthrough row covers wrapping, the cut head and the platform's list.
- Not covered, and said: W6 joins two fixtures.
- Not covered, and not said: a real session-tier reply with a renamed candidate through the kernel, since K1's file is on the native tier; and the form beside a refused open while another file is on the map (A10, A15).
- E5 is called green on the base, but its file does not compile there (A13).
- M1 and M4 should also turn K1 red (A16).

# 11. Posture

**Changed values and shapes**

- Wire: each row of the `describe` reply's `schema` gains `name_in_file`; the protocol literal; five describe fixtures.
- Page: text in seven places, only where a column was renamed; one `title` on a table head.
- Documents: SKP-V0.md, ADR-023's note, KNOWN-LIMITATIONS, two READMEs, the walkthrough.

**Not changed:** every request, command and code; engine messages; data-plane frames, tickets and Arrow metadata; the project file; the session history; the console; the bundle and its manifest; what a filter, projection or declaration accepts; any file under `capabilities/`. I found no log line that carries the reply, by a search of the shell's session-log calls, not a full read.

- **(a) docs/09:** changes nothing. A column's name is untrusted text and is drawn as text, as the shown name is.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing.
- **(c) What the page may call, its commands or `capabilities/`:** changes nothing.

**A reply member against the request member of ADV-2026-12-22-13.** That member let the page ask the kernel for something it could not ask before: a read that returns other rows. It widened what a caller can make the kernel do, on the plane that carries the data. This member gives the caller nothing to ask with. The page has already opened the file, already receives every column's shown name in the same reply, and now also receives the file's spelling, which the engine already reads at the open. Nothing accepts it back. `candidate_columns` was added to the same reply in the same way (ADR-016 Amendment 2). By ruling 02 item 2, if the reviewer also finds no change, the member is the advisor's to rule.

# The pairs

**A1** — line 5, the order. NOT BLOCKING
OLD
```
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 merge first; section 2 is read again against main before the build starts.
```
NEW
```
**Drafted at:** main 392023837de035d1ee624c60aa6d3040c4488d32. Pieces 1 and 2 of the group and the covering fix's P-A merge first (ADV-2026-12-23-02 item 9); section 2 is read again against main before the build starts.
```

**A2** — line 7, the rulings. NOT BLOCKING
OLD
```
**Rulings it carries:** ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4.
```
NEW
```
**Rulings it carries:** the human's ruling of 2026-10-23, OPEN-4 (`state/directives/2026-10-23-clicks-245-246-247-sort-window-fix-before-port-2-covering-case-route-1-244-c1-milestone-4-and-1c-open-items-ruled.md`); ADV-2026-12-22-05; -15 item 3 (points 9, 10, 11, 13); -29 item 2; -32 items 4 and 5; -51 item 5; ADV-2026-12-16-19 item 3; ADV-2026-12-17-39 item 4; ADV-2026-12-23-02.
```

**A3** — section 2.1, the rule. NOT BLOCKING
OLD
```
By the yardstick of ADV-2026-12-16-19 item 3 (paraphrase): a name the file supplies is judged by the file's names, and a name the user supplies by the names the app shows. Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ.
```
NEW
```
The human's ruling of 2026-10-23, in the file named at the top: "OPEN-4 split: the file's names for names the file supplies, the app's names for names the operator supplies." It was given for the covering-case route. ADV-2026-12-16-19 item 3, the advisor's, applies it to what the app shows of a file's columns. Every column name below is the file's. The shown name is chosen by the SQL layer. The app must therefore say where the two differ. A name the user types or chooses stays the app's name.
```

**A4** — section 2.1, "Today". NOT BLOCKING
OLD
```
"Today" is the same for rows 1 to 7: the shown name, and nothing says it is not the file's.
```
NEW
```
"Today" is the same for rows 1 to 4 and 6 to 8: the shown name, and nothing says it is not the file's. In rows 5, 11 and 12 the shown name is the file's.
```

**A5** — section 2.1, the S2 case. NOT BLOCKING
OLD
```
In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Rows 1, 2, 4, 6 and 8 show right values under a name the file does not hold (S3).
```
NEW
```
In row 3 the values under `name_1` belong to another column than the one the file calls `name_1`. That is the S2 case. Row 7 can be the same case for `C2`; no run has shown which column gets that name. Rows 1, 2, 4, 6 and 8 show right values under a name the file does not hold (S3).
```

**A6** — section 2.4, SKP-V0.md. NOT BLOCKING
OLD
```
- **SKP-V0.md:** section 1's `schema` line and one paragraph on the member; section 4 item 3; a section 8 entry.
```
NEW
```
- **SKP-V0.md:** section 1's `schema` line and one paragraph on the member; section 4 item 3; a section 8 entry. The paragraph says: the key is always present; `null` means that the file's own name equals `name`, byte for byte; an empty text means that the column's name in the file is empty, so a client tests for `null` and never for an empty or falsy value; top-level columns only; `name` stays the bound name and is the only name a request takes.
```

**A7** — section 2.4, the later piece, now ruled. NOT BLOCKING
OLD
```
**The later piece, a file with two differing `geo` keys (ADV-2026-12-22-51 item 5): should it share the literal and the shape?** Default: neither.
- *The shape* cannot be shared usefully. This member is a fact of one column and that one is a fact of the file.
- *The literal*, if shared, binds the two merges together, or puts a member on main with no producer. That piece waits behind the covering fix; this one need not.
- *This piece first, that one later* costs one more literal round: about 272 lines over 21 files, mechanical, by piece 1's count.
- *That piece first* costs the same round and delays this one behind the covering fix.
- *Both in one merge* saves that round and gives one gate two features to read.
```
NEW
```
**The later piece, a file with two differing `geo` keys (ADV-2026-12-22-51 item 5).** It shares neither the literal nor the shape (ADV-2026-12-23-02 item 5): this member is a fact of one column and that one a fact of the file, and a shared literal would bind the two merges or put a member on main with no producer. Each takes its own literal round; the first to merge takes the lower.
```

**A8** — section 2.5, the lookup. NOT BLOCKING
OLD
```
One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Every place uses it. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows. `App.tsx` builds the lookup once per admitted dataset.
```
NEW
```
One new file, `frontends/shell/src/attributes/fileName.ts`, holds the lookup from a shown name to the file's name and the wording. Every place uses it. The lookup is a `Map`, never a plain object: a file's column may be named `constructor` or `__proto__`. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows. `App.tsx` builds the lookup once per admitted dataset, and it is used only for that dataset's columns.
```

**A9** — section 2.6, item 6. NOT BLOCKING
OLD
```
6. Refusal texts, from the engine and the kernel.
```
NEW
```
6. Refusal texts, from the engine and the kernel, and the shell's own message for an attribute type the map does not support (`canvas/decodeBatch.ts`, the human's wording, unchanged).
```

**A10** — section 2.6, item 7. NOT BLOCKING
OLD
```
7. The identity list beside a refused open: no file name is on the wire there.
```
NEW
```
7. The identity list beside a refused open: no file name is on the wire there. `AdmissionPanel.tsx` draws the same form in both places and gives the lookup only to the one beside an admitted file. The refused file is another than the one on the map, whose lookup would say something false there.
```

**A11** — section 2.7, the filter. NOT BLOCKING
OLD
```
- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1 to 5 and 7 now show which column that is.
```
NEW
```
- A filter typed with `name_1` reads the column the app shows as `name_1`, also when the file holds its own `name_1`. Places 1 to 5 and 7 now show which column that is; the filter bar and the cards do not.
- A typed name is compared exactly, letter case included. In a file shown as `cell` and `CELL_1`, a filter on `CELL` is refused as an unknown column, as today.
```

**A12** — section 2.9, the note. NOT BLOCKING
OLD
```
- **ADR-023:** its 2026-09-29 amendment says `schema[].name` is the bound name. That stays true. Default: one dated Note there recording the member, words the advisor's (open point 2).
```
NEW
```
- **ADR-023:** its 2026-09-29 amendment says `schema[].name` is the bound name. That stays true. One dated Note is appended after its last block (ADV-2026-12-23-02 item 4), words the advisor's. A note is enough: ADR-023 is Proposed, and the member changes no rule it states. Its clauses:

  | Clause | Held by |
  |---|---|
  | each schema row carries the member, always present; null where the names are equal; an empty text for an empty name | 2.3, 2.4; E1, K1, K2, P1 |
  | `name` stays the bound name and the only one a request takes | ADR-023, Amendment 2026-09-29 item 4; `namespace_admit`, `resolve_projection`, `admit_identity`; E5 |
  | paired by position at the open, top-level columns only | 2.2; E1, E4 |
  | admission, `projectable`, refusal codes and the data plane unchanged | section 5 |
```

**A13** — E5 on the base. NOT BLOCKING
OLD
```
| E5 | `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` | Row 3: both reads of `name_1` give the second column's values | green, a pin |
```
NEW
```
| E5 | `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` | Row 3: both reads of `name_1` give the second column's values | a pin: it uses no new item, so it is green when run alone; the file as a whole does not compile |
```

**A14** — W1. NOT BLOCKING
OLD
```
| W1 | the wording for null, absent, empty and a name | exact strings | module absent |
```
NEW
```
| W1 | the wording for null, absent, empty and a name; the lookup for columns named `constructor` and `__proto__` that were not renamed | exact strings; no wording for those two | module absent |
```

**A15** — W6. NOT BLOCKING
OLD
```
| W6 | identity choice | the label for `CELL_1`; the declaration sends `CELL_1` | red |
```
NEW
```
| W6 | identity choice | the label for `CELL_1`; the declaration sends `CELL_1`; with that file on the map, a second open that is refused and lists `CELL_1` shows the shown name alone | red |
```

**A16** — M1 to M4, as one block. NOT BLOCKING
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
| M2 | paired by a lookup of the name, not by position | E1, E3, K1 |
| M3 | an empty name is given as `None` | E1, K1 |
| M4 | the key is skipped when null | P1, K1, K2 |
```

**A17** — section 9, posture. NOT BLOCKING
OLD
```
- docs/09: no new authority. A column's own name is untrusted text and is drawn as text, as the shown name is.
- ADR-019, ADR-020: unchanged; how the data plane admits a consumer is not touched.
- The page may call nothing new; one existing reply says more.
```
NEW
```
- Changed values and shapes: each row of the `describe` reply's `schema` gains one member; the protocol literal; the text of the seven places and one `title`, only for a renamed column.
- Not changed: every request, command and code; the data plane's frames, tickets and metadata; the project file, the session history, the console, the bundle; what a filter, a projection or a declaration accepts; every file under `capabilities/`.
- docs/09: no new authority. A column's own name is untrusted text and is drawn as text, as the shown name is.
- ADR-019, ADR-020: unchanged; how the data plane admits a consumer is not touched.
- The page may call nothing new; one existing reply says more.
- Against ADV-2026-12-22-13: that member of a request let the page ask for a read it could not ask for before. This member of a reply gives the page nothing to ask with, and no request takes it back.
```

**A18** — section 10, what merges first. NOT BLOCKING
OLD
```
**Must merge first:** pieces 1 and 2.
```
NEW
```
**Must merge first:** pieces 1 and 2 of the group, and P-A of the covering fix (ADV-2026-12-23-02 item 9: one protocol piece at a time). The form's gates and its commit do not wait.
```

**A19** — section 10, piece 2. NOT BLOCKING
OLD
```
| Names piece 2 | `dataset.rs`, `engine/README.md`, KNOWN-LIMITATIONS | before |
```
NEW
```
| Names piece 2 | `engine/README.md`, KNOWN-LIMITATIONS; since its cut it does not change `dataset.rs` | before |
```

**A20** — section 10, P-A. NOT BLOCKING
OLD
```
| Covering fix, P-A | `kernel/src/skp.rs`, `types.ts`, `commands.rs`, the literal's files, both READMEs | the same |
```
NEW
```
| Covering fix, P-A | `kernel/src/skp.rs`, `types.ts`, `commands.rs`, the literal's files, both READMEs | before |
```

**A21** — section 10, the two `geo` keys, and one missing row. NOT BLOCKING
OLD
```
| A file with two differing `geo` keys | the describe reply, the literal's files | after |
```
NEW
```
| A file with two differing `geo` keys | the describe reply, the literal's files | none by content; the first to merge takes the lower literal |
| `engine-open-neighbour-reads-unbound-to-cancel` (not placed) | `dataset.rs`, the open's reads | none by content; whichever is later takes main in |
```

# What goes to the advisor

1. The member itself, if the reviewer also finds no posture change.
2. The note for ADR-023 (section 4).
3. S-1 to S-5: true as drafted, no change proposed.
4. Place 2: whether the names inside the human's sat sentence may grow. I read it as yes.
5. The new KNOWN-LIMITATIONS item. It must name places 4, 5, 6, 7, 10 with the bundle, 12 and the saved project; group 1, 2, 3, 8 and 9; and give the ordinary causes. The reviewer drafts it.
6. Item 66 of KNOWN-LIMITATIONS says the line writes each name "as it is". That stays true of the shown name; the new item should make clear that this is not always the file's name.

# What goes to the human

Nothing, unless the reviewer finds a posture change or the advisor reads point 4 otherwise.

# Files read

- **The form:** `D:/wt-data/names3-fgate-1223/a/form-n3.md`, whole.
- Under `D:/wt/read-main-1d1ebfe8/`, whole:
  - the rulings named in the brief (ADV-2026-12-23-02; -22-05, -15, -29, -32, -51; -16-19), and ADV-2026-12-17-39;
  - the human's design message of 2026-12-17, their approval of ADV-13 with its draft, and the file of 2026-10-23;
  - lead-data's draft and consult; the engine probe's report; the forms of pieces 1 and 2;
  - docs/01, 02, 04, 05, 06, 09, 10, 13; ADR-016 and ADR-023;
  - `DescribeSummary.tsx`, `describeSummaryText.ts`, `IdentityDeclarationForm.tsx`, `FeatureTab.tsx`, `TableGrid.tsx`, `TableTab.tsx`, `fieldCompletion.ts`, `projection.ts`, `HoverReadoutView.tsx`.
- In part, or by search only:
  - `engine/src/dataset.rs`, `predicate.rs`, `stream.rs`; `kernel/src/skp.rs`; `protocol/skp/src/v0/commands.rs`; `SKP-V0.md`;
  - `AdmissionPanel.tsx`, `StylePanel.tsx`, `CommandBar.tsx`, `FilterPanel.tsx`, `App.tsx`, `Legend.tsx`, `reopenNotices.ts`, `decodeBatch.ts`, `surfaceRegistry.ts`, `recorder.ts`, `styles.css`, `fixtures.test.ts`;
  - `frontends/shell/src-tauri/src/lib.rs` and `publish.rs`;
  - `KNOWN-LIMITATIONS.md` items 46, 53, 59, 66;
  - ADR-006, ADR-017, ADR-022 (one search, no match), ADR-034; `governance/AUTONOMY.md`, `governance/CUSTODIAN-QUEUE.md`; P-A's form; the probe's run lines.

# What I did not read

- The probe's test file; ADR-019 and ADR-020 whole (my posture line (b) rests on the piece touching no data-plane file); docs/08 and docs/14; the line width's and P-B's forms; the bundle viewer.
- I did not recount the 18 files of the literal, nor the 22 test files with hand-built rows.

# Departures from the brief

- Lines are cited by section or table row; the few line numbers beside the pairs are those of form-n3.md.
- A16 is one pair of four lines, of which two change.
- Two of my searches named a file that does not exist, and one read was too large and was narrowed. None was a refusal.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's form gate of piece 3 of the names group, as it arrived (29883 bytes, sha256 4e6afb0c9f915f2ac80acfcdc8a1cdadf9404b38966ddbd44d1a5155ecba4570). It read only and ran nothing; every outcome of a test or a mutation in it is a prediction. A script found each of its twenty-one pairs once in the fixed text of the form.*
