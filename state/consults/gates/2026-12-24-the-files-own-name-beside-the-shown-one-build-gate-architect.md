VERDICT: PASS WITH NOTES — the file's own name at f764e991d, architect: constitution kept; the seam whole; the pairing right; clauses untrue: strings 0, note 0, limitation 1, others 3; a place that can draw another dataset's names none; the ruling of 2026-10-23 kept; the sentence on fields not shown unchanged; rules one, two, three kept; sights clear; blocking findings 1 (words of the limitation only; it holds the merge, not the gate); posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/the-files-own-name-beside-the-shown-one @ f764e991d5f0b57b1b9d76547162db90453a6bc6`, base c404ae812b8042bcc3ae33245c4949116c408906.

**How to read the verdict.** The code's Correctness and Evidence are closed in this read. One clause of the new limitation item is untrue (F1). That is an untrue claim of a limit, so it is Correctness and must be right before the merge. The words are the advisor's, not the human's. ADV-2026-12-24-03 item 4 already reserves the fence. By `governance/AUTONOMY.md` §31 the fenced words are applied with no re-gate. Three Documentation findings (F2 to F4) and the closing amendment (F5) are must-fix before the merge.

This gate read only. I ran no test, mutation or script. Test outcomes come from the workers' reports and are for the reviewer to confirm.

# 1. The constitution

- **docs/01 principle 4 (scriptable):** kept. The fact is in the `describe` reply (`FieldInfo::name_in_file`), so any client gets what the window gets. No action exists in the GUI alone.
- **docs/01 principle 7 (async):** kept. `names_in_file` in `engine/src/dataset.rs` compares two lists already in memory. It adds no statement and nothing to cancel. The shell's lookup is one `useMemo` per open.
- **docs/01 principle 8 (no black boxes):** kept, and served. The rename by the SQL layer was silent and is now said.
- **docs/02, module map:** kept.
  - The engine finds the name: `names_in_file`, `Dataset::name_in_file`.
  - The kernel hands it on unchanged: `describe_dataset` in `kernel/src/skp.rs`.
  - The shell words it: `frontends/shell/src/attributes/fileName.ts`.
  - No engine or kernel message states a consequence for the shell.
- **docs/02, control and data plane:** kept. The member travels on one control-plane reply. The diff has no file under `protocol/data-plane/`.
- **ADR-006:** kept. `describe` stays pure. Nothing is recorded, undoable or a side effect.
- **docs/08:** no speed is claimed, so no measurement is owed.

# 2. The seam, on both sides

**Producer.** `Dataset::name_in_file(column) -> Option<&str>` reads the private field `names_in_file`. Its one product caller is `describe_dataset`, which passes the row's own index from `.enumerate()`. An index out of range gives `None`; `describe_dataset` cannot make one, because it counts the same schema.

**Consumer.** `skp/types.ts` has `name_in_file?: string | null`, read by `fileNamesOf`.

| Value | Kernel | Shell |
|---|---|---|
| null | the key is written as `null`; nothing is skipped when serializing | not put in the map; no note |
| absent | cannot come from this kernel | read as null, by the test for `undefined` |
| `""` | `Some("")` | S-2; `fileNameNote` compares with `""` and is never a falsy test |
| a name with U+0000 | carried whole (E1, row 13) | S-1 draws it raw, as the shown name beside it is drawn |

- **K1 is a test from the real shape.** It writes a real file, opens it through `SkpHost::open_dataset`, calls `describe`, and compares `schema` with the wire fixture. W2 to W5 run the real `App` on that same fixture. That is the end-to-end proof the seam rule asks for.
- **Product callers.** Every new public item that ships has one: `name_in_file` as above; `fileNamesOf`, `noteOf` and `renamedColumnsLine` from the six places; `fileNameNote` from those two. `RENAMED_LINE_MAX` is exported and its product use is inside its own module. That is a remark, not a finding.

# 3. The pairing

Right. Zero ways found in which it fails.

- It is by position (`zip` of the footer's top-level children with the resident fields), over top-level columns only, byte for byte.
- **Length:** `check_names_align` runs first and refuses the open as `InternalInconsistency` where the counts differ. So `zip` never cuts a list short.
- **Order:** no check compares the order of the two lists. Both are read from one file by the same literal path, and both follow the footer's column order. I know of no cause for them to differ. If one existed, the covering and geometry checks, which pair by the same position, would fail in the same way, so this piece adds no new exposure.
- `record_declared_decimals` runs after the pairing and keeps names and positions.

# 4. ADR-023, SKP-V0.md and the literal

**The note, clause by clause**

| Clause | True | Symbol |
|---|---|---|
| 1. Each row carries `name_in_file`, a text or `null`, always present | yes | `FieldInfo::name_in_file`, with no skip; K2, P1 |
| 1. `null` where the two are equal byte for byte; otherwise the file's own; an empty text for an empty name | yes | `names_in_file` |
| 2. `name` stays the bound name, and is the only one a projection, a filter, a style or an identity declaration uses | yes | `admit_projection`; `namespace_admit`; `admit_identity`; the style's `match` column |
| 2. No request takes `name_in_file` | yes | the member stands on `FieldInfo` alone, a reply type |
| 3. Paired by position when the file is opened, top level only; a renamed field inside a struct is not reported | yes | `open_inner`; E4 |
| 4. The admission function, `projectable`, every refusal code and the data plane are unchanged | yes | `engine/src/attributes.rs`, the error mapping and `protocol/data-plane/` are not changed by the diff |

**Is a note still enough? Yes.** ADR-023 is Proposed, the note appends, and no rule of its Decision or its amendments changes.

**SKP-V0.md.** Section 1's `schema` line, the paragraph on the member and section 4 item 3 are complete and true. The dated note of `skp/0.7` that section 8 points to exists in section 1. One sentence of section 8 claims too much (F3).

**The literal.** Main's `SKP_VERSION` is `skp/0.19`, so `skp/0.20` is the next free one. It is written in `SKP_VERSION` of `protocol/skp/src/v0/mod.rs`, in the shell's `skp/types.ts`, in SKP-V0.md sections 4 and 8, and in the fixtures and tests. My search found no current place left at 0.19.

# 5. Section 2.5, place by place

| Place | Lookup and columns come from | Same dataset |
|---|---|---|
| 1. Feature tab | `fileNames` and `inspected.row`; `admit` in `workspaceState.ts` ends the inspected feature on a rebind | yes |
| 2. Line on fields not shown | no lookup | not applicable |
| 3. Table heads | `fileNames` and `projection`, both memoised on the one `admitted` | yes |
| 4. The `@` list | `filterFields`, built from one `admitted` | yes |
| 5. Colour by | `fileNames` and `colourColumns`, both from the one `admitted` | yes |
| 6. Identity choice | `state.admitted.describe`; the candidates come from the same object | yes |
| 7. Schema row | its own `describe` prop, `admitted.describe` | yes |

**Orders of events**
- **Second open that succeeds:** `resource.admitted` replaces the one `admitted`. Columns and names change in the same render.
- **Refused open:** App's `admitted` stays, so places 1, 3 to 5 and 7 go on showing the dataset on the map with its own names. The refused file's identity form gets `null` (W9).
- **Reopen:** `handleReopened` calls `handleAdmitted` first, so it is as a second open. `identityDeclarationOffer` gives no offer for a reopen.
- **Recover:** `handleRecovered` with a new open goes through `handleAdmitted`. `AdmissionPanel` may still hold the older admission; its offer then ends, because `state.admitted.dataset` is not `datasetOnMap`. With `null` the dataset is unchanged.
- **Filter:** it changes no describe.
- **Session's end:** `admitted` stands and the names stay those of the dataset drawn; `endGeneration` ends the inspected feature.
- **`tableSource`** is replaced in an effect, one commit after `admitted`. It gives no heads and no names, so nothing mixes.

**No order found draws one dataset's names beside another's columns.**

# 6. Every clause against the code

**Strings**
- S-1: true; `fileNameNote`.
- S-2: true, and only for a name of length 0; `fileNameNote`.
- S-3: true; `renamedColumnsLine` where the size is 1.
- S-4: true; the count is of top-level renamed columns.
- S-5: true; `names.size` less `RENAMED_LINE_MAX`, only above 20.

**The limitation item (109)**

| Clause | True |
|---|---|
| names that all differ, the case of A to Z ignored | true of a file that opens |
| two equal names, two that differ in case, **or an empty name: the app reads one or more under another name** | **not true of every such file (F1)** |
| the example `name`, `name`, `name_1` | true (E1, K1) |
| the own name, or that it is empty, in the six places; the head cut, its tooltip whole; at most 20 and how many more | true |
| the shown name alone in each other place named | true, by the symbols of the form's section 2.6 |
| the Columns published line; the bundle | true |
| fields inside a struct | true (E4) |
| a filter, a style, a declaration and a saved project go by the shown name | true |
| a condition with the file's own name can be refused, or can read another column | true; `namespace_admit` (`FilterError::UnknownColumn`), and row 3 |
| a rewritten file; `ID` before `id` | true |

The item's comment, on E2's first run over three files, is true to the workers' account.

**Row 14, two empty names.** The app shows `C2` and `_1`. The item is true of it. The two shown names differ, both columns are read under another name, and beside each the app says that the name in the file is empty. The item predicts no shown name, so `_1` in place of `C3` touches no clause.

**The walkthrough row AM1.** True, but for one clause on wrapping (F4). Five renamed columns of ten is right: `name_1`, `name_1_1`, `C5`, `CELL_1`, `S_1`. `quoteName` puts `"name_1"` in the bar. Colour by offers text columns only.

**Owners' indexes.** The rows in `engine/README.md` and `kernel/README.md` are true: the accessor, its pairing and the two pins exist as named.

**ADV-2026-12-24-03, question (a).** `write_names_seam_file` is **not compiled into any shipped binary**, and **item 10 of section 8 is clear on that ground**.
- `engine/src/lib.rs` compiles the module only under `#[cfg(feature = "fixture")]`, and that feature is not a default.
- Three Cargo files turn it on, each under `[dev-dependencies]`: the engine's own, `kernel/Cargo.toml` and `frontends/shell/src-tauri/Cargo.toml`. The plain dependency beside each of the last two does not name it.
- The root workspace sets `resolver = "2"`. The shell's crate is its own workspace of edition 2021, whose default is the same resolver. So a feature of a test dependency does not reach a normal build.
- The diff changes no Cargo file. The function's callers are two kernel test files.
- This is from reading the Cargo files, not from inspecting a built binary.

**ADV-2026-12-24-03, question (b).** For the file with an empty third name and a fourth column called `C2`, the open is refused and `RefusalBlock` draws two things. First the code, `engine.source`. Under it stands the whole message, unchanged by `formatRefusal`:

```
source: schema probe: Binder Error: table "read_parquet" has duplicate column name "C2"

LINE 1: SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0
                      ^
```

- These words are the worker's log of the engine's error. That they reach the screen I read in `error_of`, `formatRefusal` and `RefusalBlock`. The app was not run on such a file.
- The paragraph has no rule that keeps line breaks, so on screen the lines run together.
- `refusalGuidance` has nothing for this code, no field is listed, and no form is offered.
- **So the user is shown a database's raw text, and nothing names the cause:** an empty column name. By ADV-2026-12-24-03 item 4 the proposed node is therefore graded again. That is the advisor's to do.
- The words by which the clause becomes true are in W-1 below.

# 7. The human's words

- **The ruling of 2026-10-23: kept.** Section 2.1 quotes its sentence as it stands in the human's message, and says that it was given for the covering-case route. The code follows it. What the file supplies is now said by the file's name. What the user types or picks stays the app's name: the typed condition, the inserted text, the option's value, the declaration sent.
- **The sentence on fields not shown: unchanged, and so is every entry in it.** `unprojectedLine` and `projectionSummary` are not changed. W2 asserts the line with `s` and `S_1` and no note.
- **Rule one, on an operation's records beside its button: kept.** No operation is added and no button's text changes.
- **Rule two, on scrolling: kept.** The added text is fixed for the open, and no scroll handler is added.
- **Rule three, on opening a tool: kept.** No new code reaches the camera.

# 8. Sections 2.6 and 2.7

**The fourteen places** are unchanged in what they draw. The diff touches the drawing code of none of them. The Coloured by line, the style document and the carried declaration stand in files the diff does touch, and are not changed there.

**No fifteenth place found.** I searched the shell for every reader of `describe.schema`, of `projection` and of a column's `name`. Three near cases are no fifteenth:
- The Geometry row draws a column's name, but a renamed geometry column is refused at the open (`check_geometry_column`).
- The Problems tab repeats refusals and notices, which are items 6 and 9.
- `RowPositionChoice` and the sentence on a set-aside `id` name `id` as the file does.

**Section 2.7**
- A filter typed with `name_1` reads the column shown as `name_1`: still true.
- No value changes: still true.
- The file's own spelling is refused: still true.
- The saved project after a rewrite: still true.
- A name made to look like the wording, or with direction marks: still true.

# 9. Section 8, sight by sight

1. Clear. The keys, option values, inserted text and submitted names are the shown name.
2. Clear. By position.
3. Clear. Tests for `null` and `undefined` only.
4. Clear. No member is skipped, and the form names no number.
5. Clear by the code: each place draws its note only where one exists. W8 holds it.
6. Clear. No statement is added, and `admit_identity` is untouched.
7. Clear. Nothing goes into Arrow metadata.
8. Clear. See 7.
9. Clear. No engine message changes. Every new sentence the window can draw is S-1 to S-5.
10. Clear, on the ground of question (a).
11. Clear. The refused open's form gets `null`, and place 6 is tied to the dataset on the map.

# 10. What the next pieces will meet

- **Two geo keys that differ.** Not harder. That fact is one of the file and stands beside `schema`, as the form keeps it. It takes the next literal, `skp/0.21`, and must renumber the fixture that names `skp/0.21` as an unknown future version. There are now five describe fixtures to touch, not four.
- **Covering piece P-A.** One trap. It was drafted when `skp/0.20` was free. If its branch also moved the literal from 0.19 to 0.20, both sides hold the same new line. Git then merges those lines with no conflict, and P-A's request member would ride on a number that already means something else. **A clean merge is no proof here.** At its main-in the worker sets the literal to the next free one in every place, and P-B's gates read it. I did not read P-A's branch, so whether this applies is for its worker to say.
- **The reworded refusal of a missing reference system.** Nothing here touches it. `formatRefusal`, `RefusalBlock` and every engine message stand as they were.

# 11. Posture

Posture (a): changes nothing. A file's own name is untrusted text (docs/09). It is drawn as a React text node in the Feature tab, the Table head, the `@` list, the identity label and the Schema row, as option text in the Colour by list, and as a string attribute in the head's `title`. None of these reads markup, and nothing runs from it.

Posture (b): changes nothing. No ticket, token, origin or stream is touched (ADR-019, ADR-020).

Posture (c): changes nothing. No command, request member or file under `capabilities/` changes. One existing reply says more.

# Findings

**F1. Correctness, words only. Holds the merge; no re-gate.** KNOWN-LIMITATIONS item 109, second sentence.
- For a file with an empty name beside its own `C2`, the app reads no column, because the open is refused (E1, row 7).
- By reading, there is a second such file: one where the geometry column's name also names another column, the case of A to Z ignored. `check_geometry_column` refuses it.
- The words "In a file that opens" make the clause true for both. W-1 adds the first case as a sentence, because its message does not name the cause.
- Ordinary use can reach it, so it is not a matter for a comment alone.
- Not the human's wording: the advisor fences.

**F2. Documentation, must-fix.** `protocol/skp/tests/conformance/README.md`, the new paragraph, says that `describe` has no row there. The conformance fixtures hold twelve `describe` request rows. Only the reply has none. Words: W-2.

**F3. Documentation, must-fix.** SKP-V0.md section 8, the `skp/0.20` entry, says the new fixture holds what the host answers. Only its `schema` does; its other blocks are copied from `v0-describe-response.json` (the form, section 3), and K1 compares `schema` alone. Words: W-3.

**F4. Documentation, must-fix.** `frontends/shell/MANUAL-WALKTHROUGH.md`, row AM1, says the second long name wraps in the Feature tab. In `styles.css` only the note's span may break anywhere. The shown name joins its words with underscores and has no rule that lets it break, so by reading it runs past its column, as it did before the piece. A person at the row would record a false finding. Words: W-4. Read from the styles, not rendered.

**F5. Documentation, must-fix.** The closing amendment is owed and is not on the branch. It must carry:
- E2's printed names, and the literal taken, `skp/0.20`;
- the hypotheses that proved wrong: row 7 (refused) and row 14 (`_1`, not `C3`);
- the class 2 departure for `engine/src/fixture.rs`, with the function, its lines, the reason and ADV-2026-12-24-03;
- the class 8 overrun of section 7. By worker B's count: product 229 lines against 216; tests 1452 in 9 files against 700; the literal 25 files against 21; documents 6 files against 5; in all 57 files and 1967 lines against 56 and about 1,265. The reviewer's count decides;
- two walkthrough files where the form says one;
- that W8's reference strings are a reconstruction, since stage A's probe was lost, and that they were green on stage A's head before the shell was changed. That order is what makes them evidence.

**For the reviewer to confirm.** Worker B reports `verify-quotes` at exit 1 with 20 failures, all said to stand in older walkthrough lines. If one stands in a line this piece adds, it is a finding.

No decision is missing, so no ADR is drafted.

# Corrected words

**W-1**, KNOWN-LIMITATIONS item 109, whole; for the advisor to fence. Two changes: the first two sentences now speak of a file that opens, and three sentences are added after the example. Everything else is meant to stand as it is; check that by script.

```
**Some columns of a file are shown under a name that is not their own in the file.**
    In a file that opens, the app reads the top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So where two columns of such a file have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Some files with such names do not open. A file whose third column has an empty name and whose fourth is called `C2` is refused. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition or a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```

Clause check of what is new:

| Clause | Held by |
|---|---|
| in a file that opens, names that all differ | E1's opened rows; `probe_schema`, which refuses a duplicate bound name |
| some files with such names do not open | E1 row 7; `check_geometry_column` |
| third column empty, fourth `C2`, refused | E1 row 7: `id`, `geometry`, the empty name, `C2` |
| the database's own message, `C2` a duplicate, nothing on an empty name | the message in 6 (b); `error_of`; `formatRefusal`; `RefusalBlock` |

A sentence for the item's comment:

```
The refusal of the file with an empty third name and a fourth column called `C2` was seen in a run of the engine (engine/tests/name_in_file.rs, row 7); that the app shows its message whole was read in the code, and the app was not run on such a file. Another place than the third, and an own name that differs from the given one only in case, were not run.
```

**W-2**, the conformance README. Replace the words "and `describe` has no row here, so no row is added." with:

```
and the `describe` reply has no row here (only `describe` requests have), so no row is added.
```

**W-3**, SKP-V0.md section 8. Replace the words "is new and holds what the host answers for a file with renamed columns." with:

```
is new, and its `schema` is what the host answers for a file with renamed columns; its other blocks are copied from `v0-describe-response.json`.
```

**W-4**, walkthrough row AM1. Replace the sentence that begins "In the second file the second long name is" with:

```
In the second file the second long name is the long name with `_1` after it, and the text in brackets beside it gives the long name. In the Feature tab the text in brackets wraps; the shown name before it has no place to break and can run past its column, as a long name did before this Part. In the Table's head the whole is cut.
```

F2 to F4 are workers' wording, not the human's. The worker applies them with no re-gate, and the PR body lists them.

# What goes to the advisor

1. W-1 to fence, with its comment sentence (ADV-2026-12-24-03 item 4).
2. The node `a-file-with-an-empty-column-name-beside-a-column-called-c2-does-not-open`: the user sees the database's raw text and nothing that names the cause, so it is graded again.
3. Question (a): not compiled into a shipped binary; item 10 clear on that ground.
4. The trap at P-A's main-in, in topic 10.

Nothing goes to the human from this gate.

# Files read

- **Whole:** the form with both amendments; the rulings the brief lists; the human's messages of 2026-10-23, 2026-12-17 and 2026-12-22; the joined list and the narrow read; both workers' reports; ADR-023; docs/09; `RefusalBlock.tsx`, `formatRefusal.ts`, `DescribeSummary.tsx`, `RowPositionChoice.tsx`, `FeatureTab.tsx`, `projection.ts`; the row 7 log in D:/wt-data/names3-build-1224.
- **In part:** the diff, all but most of the mechanical conformance JSON and a few request fixtures; `App.tsx`, `AdmissionPanel.tsx`, `StylePanel.tsx`, `TableTab.tsx`, `workspaceState.ts`, `fieldCompletion.ts`, `styles.css`; `dataset.rs`, `attributes.rs`, `predicate.rs`, `stream.rs`, `error.rs`, `engine/src/lib.rs`; `kernel/src/skp.rs`; the root, engine, kernel and shell Cargo files; `name_in_file.rs`; `manual_walkthrough_fixtures.rs`; SKP-V0.md; docs/01, docs/02 and ADR-006 by search; KNOWN-LIMITATIONS and PLAN.yaml by search.
- **Folders listed:** `state/consults/gates`, `state/directives`, `docs` and `docs/adr`, all in D:/wt/read-main-90392cdf, by name pattern.

# Not read

- The other four gate reports of this piece: the two form gates and the two stage A worker reports on main. The brief lists them. Of the form gates I read the joined list and the narrow read only. The copy of worker A's report in the custodian's folder I read.
- ADR-019, ADR-020, docs/04 and docs/10: the diff touches no ticket, origin, stream or MCP path.
- The bundle viewer; P-A's branch and form; the form of the two geo keys.
- A built binary, and the app on a screen.

# Departures from this brief

- Some prints were longer than 200 lines.
- I read in the checkout a few engine and kernel files the diff touches, for functions it does not change. I judged what lands from the saved diff.
- A few searches named a file that does not exist, or matched a line too long to print. I looked again another way.

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-gate-architect.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (26471 bytes, sha256 1dcd279e2a714bd39393b5d56ad400f7b79626ae560c6eff1451b70e2c7881ac).*
