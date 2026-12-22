VERDICT: PASS WITH NOTES — line width control, narrow read of the one joined list: pairs accepted 45 of 45, changed 0, refused 0; own corrections 8, blocking 0; facts lost 0; ruled strings equal byte for byte 4 of 4; proposed strings true as worded 11 of 14; amendment clauses true 36 of 39; a width lost in the model 0; sums right yes; contradictions left 2 (closed by N1 and N3); points for the advisor 4; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: D:/wt-data/width-join-1222/r/joined-form.md with joined-list.md. The form is on no branch. Code was read in D:/wt/read-main-bdda7907, main @ bdda7907416ef8874230cef80e1da09614a70425.

I ran no build and no test. Every outcome of a test or a mutation below is a PREDICTION. What I ran are three scripts of mine, in D:/wt-data/width-join-1222/r/w: model.mjs, facts.mjs and check.mjs.

**Sorted by class**
- Correctness, blocking: none.
- Evidence, blocking: none.
- Documentation, must be fixed before the merge: N1 to N8. The three amendment clauses of topic 3 and the words of S15, S16 and S17 must be ruled before the worker copies any of them. None of those words stands in the form.

## 1. The pairs

By script, the 45 pairs applied to form-width.md give joined-form.md byte for byte.

| Pair | Say | Reason |
|---|---|---|
| J1 | accepted | Status follows ADV-41 items 1 and 6 |
| J2 | accepted | S15 is ordered by item 6 |
| J3 | accepted | Names the source of item 7 rightly |
| J4 | accepted | Both gates ask it |
| J5 | accepted | D-4 now matches the code |
| J6 | accepted | H-3 now matches the code |
| J7 | accepted | form-sf.md does list `canvas/pickResolution.ts` |
| J8 | accepted | Both node ids of section 1.1 are in the plan at df1c06ded |
| J9 | accepted | Exactly eight texts in `renderer/src/style.rs` name version 0 |
| J10 | accepted | Lines and points at 1 and 64, admitted by both readers in the model |
| J11 | accepted | No refused row lies inside a shared member; the readers agree on all of them |
| J12 | accepted | The refusal needs the open's geometry, and `prepare` can reach it |
| J13 | accepted | The check stands before `remove_twins` and `cut`, the write after `cut` and before `push`; the code allows this order |
| J14 | accepted | `differs` needs the width, and 2 where the document has none |
| J15 | accepted | Both files hold width text or a width constant |
| J16 | accepted | `handleReopened` moves from the prior style to the applied one, so a held width becomes the default |
| J17 | accepted | States where the two readers differ, which the model confirms |
| J18 | accepted | The point form is defined and the app does not write it |
| J19 | accepted | The point document gets the default style and the existing notice |
| J20 | accepted | Test 5 is makeable and closes a gap |
| J21 | accepted | Test 9 now covers both adoption paths |
| J22 | accepted | Test 12 is makeable as written |
| J23 | accepted | `LW-O1` states an observable result |
| J24 | accepted | That unit test holds the old count |
| J25 | accepted | The one whole expected result gains the new member; the others stay |
| J26 | accepted | The literal would otherwise fail |
| J27 | accepted | A new, distinct mutation |
| J28 | accepted | S12 is honestly declared without a test; see N2 |
| J29 | accepted | Fixture and region are named |
| J30 | accepted | The wheel step can now fail |
| J31 | accepted | KNOWN-LIMITATIONS item 76: the offer is the start's, and Recover opens the data file |
| J32 | accepted | E8 ends with no app running, so E9 needs a start |
| J33 | accepted | 20 rows by script; N5 makes it 21 |
| J34 | accepted | Sum right by script |
| J35 | accepted | Kernel 402 by script |
| J36 | accepted | 1,428 by script |
| J37 | accepted | 51 by script; N8 makes it 52 |
| J38 | accepted | 28 files and 139 lines, recounted at bdda7907 |
| J39 | accepted | Ruled strings byte-equal; no proposed word stands in the form |
| J40 | accepted | Whose wording is said for each string |
| J41 | accepted | Item 8 carried |
| J42 | accepted | The exception is bounded to the one member |
| J43 | accepted | The posture lines agree with topic 12 |
| J44 | accepted | Stopping is right; see the architect's point 4 |
| J45 | accepted | The other documents are complete |

## 2. The strings

**Ruled strings.** S1 (two fences, 10 and 10 bytes), S2 (63), S3 (94) and S9 (180) equal the ruling's fences byte for byte, and each hash is the ruled one.
- Each stands in exactly one fence of the form.
- `{width} px`, S2, S3 and S9 occur nowhere else.
- "Line width" also occurs in the form's prose as the control's name, which is no second fence.

**Proposed strings.** The 14 proposed fences have no line of theirs in the form, by script.

| String | Clauses | True of the design | Test | Every fact carried, nothing beyond | My words |
|---|---|---|---|---|---|
| S4 | version found; versions 1 and 2; any other refused | yes | renamed-input unit test; 1, 2 | yes | none |
| S5 | "line" or "point"; polygons by version 1 | yes | 2, `LW-D1` | yes | none |
| S6 | at {at}; one plain number 1 to 64; no match | yes; a `match` itself meets S7 text 2 | 2 | yes | none |
| S7 | the eight texts | yes; text 2's "for this version" is loose only for a hand-made version 3 file with an unknown root key, since the root keys are checked first | 2 and existing tests for the refusals; no test for the words | yes | optional, text 2: "style: `{key}` is not a key this build admits at {at}" |
| S8 | version found; a bundle carries version 1 only | yes | 13 | yes | none |
| S10 | {value}; 1 to 64 pixels | yes | 5 | yes | none |
| S11 | only for a line layer; {geometry} | yes | 4 for the refusal; no test for the name | yes | none |
| S12 | not updated; not recovered; offered again; {detail} | yes; the entry stays in the offer after a refusal | no test, declared | yes | optional and clearer: "These unsaved changes were not recovered, because the header of their record could not be updated. They are offered again. {detail}" |
| S13 | item 37 whole | yes | `LW-P1`, `LW-D1`, `LW-D3`, `LW-S1`, `LW-A3`, `LW-B1`, 13, E7; same at every zoom: no test | yes; the sentences said to be kept are kept | none |
| S14 | item 35 whole | yes | 1, `LW-P1`, `LW-D1`, existing | yes | none |
| S15 | refuses, does not save over, unchanged | yes, for a build that opens projects | run R1; main by reading | yes | see below |
| S15 | "Projects of polygons, of points, and of lines at 2 pixels still open there" | **no**, for v0.1.0: it is from before Line width and opens no project | no test | — | "Here an older version is one that can open projects, from before Line width was added to the Style tab." in place of its second sentence |
| S15 | set to 2 and save again; only Discard; Discard removes | yes | 11, E9; by reading; existing | yes | none |
| Item 65 | first sentence kept; the line width is kept | yes | on a polygon `LW-A4` in part; onto another line file no test (N2) | yes | none |
| S16 | rows 1, 3 to 9 | yes | as in the architect's table; the look is by eye | yes | none |
| S16 | row 2, the text at the bottom | **no, in its spelling**: the panel prints with an indent of 2, so a space follows the colon | `LW-D1` for the value | — | "The text at the bottom of the panel now says `"geometry": "line"`." |
| S17 | T1 and T4 true at 2 px; another width; the reason no longer holds | yes, but the same spelling fault twice | `LW-B1`, `LW-D1` | yes | write `"geometry": "polygon"` and `"geometry": "line"` |

True as worded: S4, S5, S6, S7, S8, S10, S11, S12, S13, S14 and item 65, which is 11 of 14. None of the 14 is the human's wording as proposed. Item 35's kept sentences were read by the human at the sitting, as the form's table says.

## 3. The amendments, clause by clause

By script the three fences in the ruling are 2954, 2726 and 2548 bytes with the ruled hashes, and none stands in the form. ADR-017 has no amendment on main, ADR-022 has two and ADR-036 has four, so the numbers 1, 3 and 5 are free.

**ADR-017, Amendment 1**

| Clause | True | Place in the form | Test |
|---|---|---|---|
| Context: version 1 has no place for either size | yes | 3 | 1 |
| Context: the human asked for a width "that is set per layer, saved, and independent of" the outline width (T4) | **no**: T4 does not ask that it be saved | authority table | none |
| Context: evolution by the version | yes | 3 | none needed |
| 1. Version 2 for lines and points; polygon refused under it | yes | 3.1 | 1, 2 |
| 2. Order; all required; unknown keys refused | yes, for the format; the TypeScript reader is looser inside the shared members, which ADR-022 item 2 says | 3.1 | 1, 2 |
| 3. [1, 64], a literal only | yes | 3.1 | 1, 2 |
| 4. The four shared members unchanged; one match | yes | 3.1 | 1 |
| 5. Meaning, line and point | yes | 2.5 | `LW-B1`; point: existing |
| 6. Version 1 on a line is 2 px | yes | 3.2 | `LW-D3` |
| 7. A bundle carries version 1 only | yes | 2.1 | 13 |
| Consequence: a version 1 reader refuses by the version | yes; root keys pass first | 4 | run R1 |
| Consequence: a match on a size needs a further version | yes | 3.1 | 2 |
| Consequence: 2 px in either version | yes | 3.2 | 11 |
| Consequence: no bundle, manifest, hash or viewer changes | yes | D-14 | existing |
| What it does not decide | yes | 1 | none needed |

My words for the untrue clause: "The human asked for a line width that is set per layer, seen on the map at once, and independent of the outline width (T4). ADV-2026-12-22-06, item 5, has it saved with the project."

**ADR-022, Amendment 3**

| Clause | True | Place in the form | Test |
|---|---|---|---|
| Context | yes | 1 | none needed |
| 1. Which version a project writes | yes | 3.2 | `LW-D1`, `LW-S1` |
| 2. Two implementations; TypeScript no stricter | yes, by the model | 2.1, 3.1 | 1, 2; the difference itself: no test, and the form says so |
| 3. Own vector; the default stated once each | yes | 2.1 | 1, `LW-D3` |
| 4. The canvas takes the width from the style | yes | 2.5 | `LW-B1` |
| 5. Version 1 is drawn at the default, whatever was held | yes | 2.5 | `LW-A3` |
| 6. One step per committed change; two stores only | yes | 2.3, 2.5 | `LW-A1`, E7 |
| 7. Reset | yes | 2.5 | `LW-P3` |
| Consequence: the guarantee holds for version 1 | yes | D-14 | existing |
| Consequence: version 2 "is refused at a publish by name, whatever the data" | **no**: `kernel/src/publish/mod.rs` compares the geometry encoding before it compiles the style, so with a line or point file the version is never read | D-14 | 13, for a polygon file |
| Consequence: an older build refuses, file unchanged | yes | 4 | run R1; main by reading |
| Consequence (a) stands | yes | 1 | none needed |
| What it does not decide | yes | 1 | none needed |

My words: "A style of version 2 is never published: with a polygon file it is refused by name; a line or a point file is refused there before its style is read, by its geometry."

**ADR-036, Amendment 5**

| Clause | True | Place in the form | Test |
|---|---|---|---|
| Context: "The human asked for a line width that is saved and recorded (T4)" | **no**: T4 asks for neither | authority table | none |
| Context: closed set; an action raises `actions`, a shape raises `version` | yes | 3 | none needed |
| 1. The action and its shape; line only; no field | yes | 2.2, 2.3 | 3, 4, 5 |
| 1. The two collapse columns | yes as ADR text; no code uses them | not named | no test |
| 2. `version` 1; `actions` 3; a number above the file's is refused | yes | 2.3 | 6, 7 |
| 3. Raised before a further step; checked first; not continued on a failure | yes | 2.3 | 8, 9; a write that fails: no test, declared |
| 4. The style member; the exception to section 3 | yes | 9.1 | 10, 12 |
| 5. The saved-here mark compares the width | yes | 2.3, `differs` | 11 |
| Consequence: a two-action build keeps the file and does not offer to recover it | yes | 4 | by reading; no test |
| Consequence: an older build refuses the whole file | yes | 4 | run R1; main by reading |
| What it does not decide | yes | 1 | none needed |

My words: "The human asked for a line width control (T4). ADV-2026-12-22-06, item 5, has the width saved with the project, and a committed change of it is recorded as the other style values are."

**Count:** 15, 13 and 11 clauses, 39 in all, of which 36 are true. If any of my words are taken, the size and the hash of that fence change, and the form's three size and hash lines must follow.

## 4. The 47 blocks

25 from the architect and 22 from the reviewer. Four are left out (A19 first and second, A20 second and third), all rightly: R16 to R19 hold the true counts and the larger lines. Facts lost: 0.

Notes of the gates that no pair ever carried, for the worker's brief:
- the stale comments at the head of `style/document.ts` and near `handleStyleCommit` and `handleRecovered` in `App.tsx`;
- the App test rigs need a line variant of their reply;
- the index lines of docs/02;
- one line of `renderer/README.md`.

## 5. The five places where a fact gave way

1. Eight texts: untrue on the architect's side, by search of `renderer/src/style.rs`.
2. The whole result of `readStyleDocument`: the one exception is real, and J25 states it.
3. Files and lines: held elsewhere, in J33 to J37.
4. The sum: 1,428 is right by script; 1,413 and 1,425 each lacked the other's rows.
5. E8: untrue as it stood; KNOWN-LIMITATIONS item 76 confirms the new step.

## 6. The crash record

| Instant or refusal | On disk |
|---|---|
| The first half refuses | record, header and twins as they were; offered again |
| `cut` fails | the twins may be gone; the history is whole or already cut; `actions` 2; today's text |
| Ended between `cut` and the write | cut; `actions` 2; every kept step; offered again |
| Ended during the write | one digit, old or new, at the same byte length; readable either way |
| The write, the flush or the seek fails | cut; the header with either value; the twins gone, best effort; not recovered; offered again |
| `push` answers no | the header raised; today's refusal |
| After the raise | `actions` 3; this version offers it; an older one shows a later version, with Discard only |

No row loses a kept step. The form's sections 2.3, 4, 5.1, 5.4, 8.2 and 10.2 and the proposed S12 and S15 say the same.

## 7. The format, by my model changed to the joined text

- 83 documents: the readers differ on 11, all with a fault inside a shared member, as section 3.1 now says.
- The vector as joined (6 admitted rows, 18 refused): the readers differ on 0.
- 402 saves, each reopened on three kinds of layer: a width lost without a word 0; version written wrongly 0; not canonical 0; not stable on a second save 0.
- `differs`: wrong in neither direction.
- A default line, and any width held on a polygon or point layer: 0 differ from today's bytes.
- A width left out on another kind of layer: always with the flag, and the held width always the default.

The model is mine, written from the form. It is not the code.

## 8. The sums, by script from joined-form.md

- Product: 20 files, 522 lines, ceiling 620.
- Tests: 180, 402, 83, 488 and 275 make 1,428, ceiling 1,700; 26 files (30 less the 4 counted with the literal).
- 51 files in all; 31 tests (14 and 17); 30 mutations (13 and 17).
- After my pairs: 21 files, 523 lines, 52 files in all. Both ceilings are kept.

## 9. Tests and mutations

- All 31 tests are makeable as written. Each fails on base or says why not.
- All 30 mutations are distinct. Each names a test that exists, and every test has at least one, by script. Each should redden its test, by reading: a PREDICTION.
- One gap the form does not declare: a width kept when another line file is opened. `PB-U14` in `workspace/workspaceState.test.ts`, changed as section 5.3 allows, holds the default and so cannot tell a kept width from a reset one. N2 declares it.

## 10. What the form promises others

Each is said once and contradicted nowhere: the branch after pull request 466 and the several-features piece; the literal at the last main-in, with no protocol number in the form (by script); the amendments in their own commit; the documents of section 10.2; what the human sees, in section 8.

## 11. Contradictions left

1. E7 stops the app without saying how, while E8 says a normal close removes the history. N1 closes it.
2. Section 0.3 says the paste comes before the form gates, which are past. N3 closes it.

One omission: the doc comment of `style_value_not_admitted` goes stale and its file is in no table. N4 to N8 close it.

## 12. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

## The architect's points 1 to 4

1. **True.** With a width and a Colour by both left out, both notices show, and each says that the rest was applied. An ordinary re-link reaches it. The architect's shorter words for S9 are true in every case I can construct.
2. **True.** `LW-P1` holds the kinds and the range only. N2 declares the gap; one more case in `LW-P1` would be better if the advisor wants it.
3. **True.** E8 ends stopped, so E9 needs J32; form-sf.md lists `canvas/pickResolution.ts`, so J7 is needed.
4. **True.** The fences name each other by number, so a number taken first changes their bytes, and stopping the worker is right.

## My pairs

Last line of my check script: "pairs 8 headings 8 bad 0; after them: product files 21, sum 523, files in all 52, protocol number false"

**N1** — section 6.1, step E7 — NOT BLOCKING

OLD
````
| E7 | Stops the app, reads the history, starts again, reopens the project | One `style.set-line-width` step with 10 for one edit, `actions` 3. After the reopen: control 10, count within a fifth of E4's |
````
NEW
````
| E7 | Stops the app by a kill, as in E8, reads the history, starts again, reopens the project | One `style.set-line-width` step with 10 for one edit, `actions` 3. After the reopen: control 10, count within a fifth of E4's |
````

**N2** — section 5.4, declared without a test — NOT BLOCKING

OLD
````
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name. **Declared without a test:** the refusal S12, in both its halves, since no input a user can make reaches the first and the second needs a failing disk; both are read by the merge gates.
````
NEW
````
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name. **Declared without a test:** the refusal S12, in both its halves, since no input a user can make reaches the first and the second needs a failing disk; both are read by the merge gates. Also declared without a test: that a line width is kept when another line file is opened (section 2.5, Carry-over); when S2 shows and where S3 stands (section 2.5). The merge gates read these three.
````

**N3** — section 0.3, the reuse index — NOT BLOCKING (the paste of reuse.txt follows this line)

OLD
````
To be pasted by the custodian from `tools/reuse.mjs`, byte for byte, before the form gates. Suggested queries: `line width`, `style`, `symbology`, `project file`, `layer style`.
````
NEW
````
Pasted by the custodian from `tools/reuse.mjs`, byte for byte, at this form's commit:
````

**N4** — section 2.2 — NOT BLOCKING

OLD
````
`protocol/skp/src/v0/commands.rs`: `StepIntent` gains `StyleSetLineWidth`, named `style.set-line-width` on the wire, with `{"width":{"value":<number>,"unit":"px"}}`. Unknown members are refused. `RecoverSessionResponse.steps` can now hold six keys. The doc comments that say "the same two actions" and five keys are corrected. **No command, no code and no other member is added.**
````
NEW
````
`protocol/skp/src/v0/commands.rs`: `StepIntent` gains `StyleSetLineWidth`, named `style.set-line-width` on the wire, with `{"width":{"value":<number>,"unit":"px"}}`. Unknown members are refused. `RecoverSessionResponse.steps` can now hold six keys. The doc comments that say "the same two actions" and five keys are corrected, and so is the one on `style_value_not_admitted` in `protocol/skp/src/v0/error.rs`, which names `style.set` only. **No command, no code and no other member is added.**
````

**N5** — section 7.1, heading — NOT BLOCKING

OLD
````
### 7.1 Product, 20 files
````
NEW
````
### 7.1 Product, 21 files
````

**N6** — section 7.1, the protocol's row — NOT BLOCKING

OLD
````
| `protocol/skp/src/v0/commands.rs` | 22 |
````
NEW
````
| `protocol/skp/src/v0/commands.rs` | 22 |
| `protocol/skp/src/v0/error.rs` (a doc comment) | 1 |
````

**N7** — section 7.1, the sum — NOT BLOCKING

OLD
````
| **Sum** | **522. Ceiling 620** |
````
NEW
````
| **Sum** | **523. Ceiling 620** |
````

**N8** — section 7.2, the count of files — NOT BLOCKING

OLD
````
**51 files:** 20 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only, and so are the four test files that carry it: the protocol's three and `saveProject.test.ts`.
````
NEW
````
**52 files:** 21 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only, and so are the four test files that carry it: the protocol's three and `saveProject.test.ts`.
````

N4 to N8 stand or fall together. The pairs file is D:/wt-data/width-join-1222/r/w/pairs.md.

## Points for the advisor

1. Three clauses of the ruled amendment texts are not true (topic 3): two give T4 a wish it does not hold, and one says a publish refuses version 2 by name whatever the data. My words are there. Taking them changes the fences' sizes and hashes in the form.
2. S15 is untrue for v0.1.0, which opens no project. My sentence is in topic 2.
3. S16 row 2 and S17 need the spelling the panel shows, with a space after the colon.
4. S9 is not exact when a colour rule is left out too. The architect's shorter words would make S9 exact alone; O-18's own sentence stays inexact in that case.

## Files read

- In D:/wt-data/width-join-1222/r: joined-form.md, joined-list.md, form-width.md (by hash and by script), gate-architect.md, gate-reviewer.md, adv-41.md, adv-06.md, adv-22.md, adv-29.md, adv-39.md, reuse.txt; form-sf.md by search.
- In the read checkout, whole or in part:
  - kernel: `kernel/src/recovery.rs`, `kernel/src/session_history.rs`, `kernel/src/project/mod.rs`, `kernel/src/project/file.rs`, `kernel/src/publish/mod.rs`;
  - protocol: `protocol/skp/src/v0/commands.rs`, `protocol/skp/src/v0/error.rs`;
  - renderer: `renderer/src/style.rs`, `renderer/src/compiled.rs`;
  - the shell's style, project, canvas and workspace files that the form lists, `App.tsx`, and `frontends/shell/e2e/recording.mjs`;
  - documents: `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, ADR-017, ADR-022, ADR-036, and the human's answer T4 in state/directives.

## Not read

- draft-width.md and side-by-side.md.
- The whole of form-sf.md.
- The several-features code, which is not on main.
- The v0.1.0 tree: that it opens no project rests on the records, not on its code.

## Departures

- Several prints were longer than 200 lines: the inputs, and one or two command outputs. No saved copy was opened.
- Several commands held a `cd` into the read checkout or my folder.
- I used `git grep` and `git diff` through the read checkout, reads only, one of them at df1c06ded.
- My context was cut down once during the run. What I say of files read before that rests on my notes; the scripts, the format model and the pairs were all made and run after it.

REPORT PATH: state/consults/gates/2026-12-22-the-line-width-control-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one joined list, as it arrived, its lines without the two-space indent the message frame adds (23848 bytes, sha256 6e9e3220c0d80d6f25faf9c3fa60231711f075bda501a97172e35b3c5f1f8a2c). By the custodian's script its eight pairs apply to the joined text and give the same bytes as the reviewer's own pairs file. The committed form holds all eight. Its four points for the advisor went to the advisor on the same day.*
