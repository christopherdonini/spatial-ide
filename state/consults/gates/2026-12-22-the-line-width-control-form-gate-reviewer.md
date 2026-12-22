VERDICT: PASS WITH NOTES — line width control, form gate, reviewer: blocking 6; corrections 22; facts holding 14 of 15; a silent loss of a width in the model 0; crash record safe; tests as predicted 29 of 31; mutation rows right 28 of 29; existing tests missed 2; literal files 28; amendment clauses untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: form-width.md (sha256 9d4bee611c4133131ff7f69f94956b83d5bcf427c2f2abafd84fefec14219f1f, 45123 bytes, both equal) at main bdda7907416ef8874230cef80e1da09614a70425. The form is on no branch yet.

**Every test or mutation outcome below is a PREDICTION.** Nothing was built or run but my own scripts.
REPORT PATH: state/consults/gates/2026-12-22-the-line-width-control-form-gate-reviewer.md

## What blocks (six matters, all closed by the pairs)

**Correctness**
1. **Two files that must change are in no table** (R12, R18, R19).
   - `frontends/shell/e2e/recording.mjs:253` throws unless the history's `actions` is 2, and section 6.2 runs that suite.
   - `canvas/recentreBudget.property.test.ts:49` is a full `ResolvedDrawParams` literal, so the type check fails.
   - Three rows of 5.3 are also too narrow: `WorkingCanvas.test.ts` (two expected objects), `buildLayers.test.ts` (one expected object and the calls), `document.test.ts` (the calls of `readStyleDocument`) (R12, R13).
   - As written, the worker meets stop S-3 on all of them.
2. **"An unknown key at each level" cannot be refused on both sides** (R5, R6). Inside a shared value, a match or a case, `Style.parse` admits what Rust refuses. With such a row, `LW-D2` is red against the design itself.
3. **The raised header "changes nothing" on refusal: not true where section 2.3 puts it** (R7). It stands after `cut`, which has already dropped an unread tail, and after a project's twins are removed. The checks belong before both.

**Evidence**

4. **Test 9 does not prove its claim** (R9). A record whose header was never raised is offered again too, so the test as worded is green on the base and under mutation R-7. It must assert the header's value on disk.
5. **The point branch has no required hand-made document in the kernel or the reopen** (R4, R10, R11; adv-39 item 2, point 7).
6. **E8's second half is not observable as written** (R15). A running app holds the history locked, so the history must be read after the stop.

**Documentation** (fix in the one commit): R1, R2, R3, R8, R14, R16, R17, R20, R21, R22.

## 2. The rulings
- adv-06 item 5 (choices 7 to 10), adv-22 items 1 to 9 and adv-29 item 2 are followed.
- adv-39 has no authority row. Points 3, 6 and 7 rest on it (R1, R21).
- The form does no more than ruled.

## 3. The facts
- D-1 to D-3 and D-5 to D-15 hold.
- D-4 is not whole: `style/matchKeyRule.test.ts` also reads that vector. No effect on the piece (R2).
- Draft part 1.1 agrees with the code as read. Pull request 466 and several-features I know only from the draft and from a search in form-sf.md.

## 4. The change
- Every named symbol exists in the shape given, or is new with a product caller. The point form is the ruled exception.
- `S::Num` in the registry has an upper bound only, so the width's lower bound needs a new shape there.
- Left out of the table: `project/reopenNotices.ts`, the home of every reopen notice, and the comment in `canvas/pickResolution.ts:180` that names `LINE_WIDTH_PX` (R8).
- `src-tauri/src/publish.rs`, `style_attributes`, also parses a style. It needs no change: `compile` refuses after it.
- I found no other match on a step intent, style-state producer or version reader.
- For the worker, comments that go stale: the head of `style/document.ts` (the only function that builds a document; changed only through `style.set`), and `App.tsx` near `handleStyleCommit` and `handleRecovered`.

## 5. The format (my model, 83 documents)
- The Rust and TypeScript readers differ on 11. Seven are version 1 rows with an extra size key, which is today's looser reader. Four are version 2 rows: an unknown key in a shared value, in a match, in a case, and an opacity of 1.5.
- No such project reaches the shell, because the kernel parses first.
- Writer, save and reopen over 3 kinds, 67 widths and 2 fills:

`{"saves":402,"wrongV2":0,"wrongV1":0,"notCanon":0,"unstable":0,"lostInSilence":0,"differsWhenEqual":0,"equalWhenDifferent":0}`

- A version 2 line at 2.0 opens at 2 and the next save writes version 1. A width of 5 on a polygon is left out and flagged.

## 6. The crash record
- **No bad instant for a killed process.** The handle is locked and writable. The new line differs in one digit, so any part of the write is the old or the new header, and both are readable.
- After the raise, a failed flush or an open that can no longer be bound leaves a record this build offers again.
- **An older build keeps it byte for byte.** It judges the record a later version, never clears it, and offers Discard only.
- **Main before this piece does the same when nothing in the record is about a width,** because the header alone decides. The user cannot recover there. S15 must say so.
- A power cut is not claimed, rightly.

## 7. The seams
| Seam | Proof | Does it |
|---|---|---|
| Style document to `parse` | Vector shell rows (test 1, `LW-D1`), E6 | Yes |
| Step to `StepIntent` | One wire fixture (test 14, `LW-A1`), E7 | Yes |
| Reply to reopen and recover | `LW-O1`, `LW-A2` by hand-shaped replies; E7, E8 | Yes, by E7 and E8 |
| Project file to saved-here mark | Tests 10, 11 | Yes |

## 8. The tests
- 29 of 31 as predicted. The exceptions are test 9 (R9) and `LW-D2` (R5). All scenes can be built; the App rigs' fixed polygon reply needs a line variant.
- Test 5 must assert the code `skp.style_value_not_admitted`. The registry could refuse the same width later under another code.
- Mutations: 28 of 29. R-7 reddens test 8, and test 9 only after R9.
- The form's sums are right: 513, 1,407, 387, 486, and 14 with 17 tests, 12 with 17 mutations.

## 9. The end-to-end suite and the runs
- Reckoned ratios: E3 about 3.7 to 5.5 (bound 3 to 7); E4 about 1.45 to 1.7 (bound 1.3 to 1.9). Unchanged code gives about 1 in both, so neither is met by chance. The region's height must be fixed (R14).
- E7 within a fifth tells 10 with a casing from the default. All waits are bounded.
- **R1:** `release/v0.2` at 514f9e11 has the project code and the version refusal, so an uncommitted kernel test settles the project half without touching the branch. It has no recovery commands, so the history half rightly stays expected.
- **R2:** repeatable on one machine. The viewer's build script holds nothing I found that varies.

## 10. Stops, sizes, coverage
- All stops are reachable. S-3 would fire at once without R12 and R13.
- The literal: 28 files, the form's list. The 139 are lines, holding 147 occurrences. The new wire fixture adds one file on the day.
- **No test covers, and the form does not say:** that a width carried onto another line file is not recorded, so a crash before the next commit of it loses it. The other four values behave the same way today.
- **No test compares whole saved project files** (P1, P2). See the heading on the default width below.

## 11. The strings
See the table under its own heading below.

## 12. The amendments' texts
Clause by clause, all hold against the change as the form describes it with these pairs. One pair is owed for honesty about the TypeScript reader.

**W1** — ADR-022, Amendment 3, item 2. NOT BLOCKING

OLD
```
2. The two implementations stay two. Version 2 in TypeScript lives in the same package,
   `renderer/style-ts`, as a module of its own that reads the size and hands the shared members to
   the version-1 reader. The bundle viewer does not import it.
```
NEW
```
2. The two implementations stay two. Version 2 in TypeScript lives in the same package,
   `renderer/style-ts`, as a module of its own that reads the size and hands the shared members to
   the version-1 reader, so inside those four members it is as strict as that reader is and no
   stricter. The Rust reader holds the whole rule. The bundle viewer does not import it.
```
By script: W1 stands once, at line 734 of draft-width.md.

## 13. The human's three design rules
The three quotes in 9.3 equal the record of 2026-12-17 word for word. The first is not touched. The second is kept (E5), the third is kept (E1).

## 14. Posture, in so many words
**Changed values and shapes:**
- the request `record_step` may hold a third action with one number from 1 to 64;
- the reply of `recover_session` may hold six kept values, not five;
- `workspace.style` may be version 1 or 2;
- the history's `actions` is 3.

No command, request member, stream, path or file under `capabilities/` changes.

(a) What `docs/09` covers: **changes nothing**.
(b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**.
(c) What the page may call, its commands or `capabilities/`: **changes nothing**.

**How a third action differs from P-A's new member.** P-A's member makes `viewport_query` do a kind of read it did not do, and the end of that read returns facts it did not return. The third action goes through a command the page already calls, for a change of the kind it already records. It stores one number the user set, reads no data and gets an empty reply. `recover_session` later returns only what the page itself recorded.

## A line left at the default width is saved as version 1
- **Yes.** The producer returns the unchanged result of `toStyleDocument`, and the kernel writes it as today.
- **Held by** `LW-D1` (deep-equal to that result) and `LW-S1` (version 1 at 2). E9 shows it in the app, and test 11 after 5 then 2.
- No test compares the whole project file's bytes. That rests on P1 and P2, and on the kernel's writer being unchanged for version 1.

## Which saved projects an older build no longer opens
- Only a project of a line layer whose width is not 2 pixels.
- The older build refuses it whole, does not write over it and leaves the file unchanged.
- S15's purpose says which projects, that nothing is lost, and Discard only for a crash record. It should also say that the record rule holds whatever the record contains.

## The seventeen strings
| | Place | Purpose and the facts it may state | Existing sentence: whose |
|---|---|---|---|
| S1 | Style tab, label | The line's width; CSS pixels; 1 to 64 | New |
| S2 | Style tab, colour by category on | One width for the whole layer | New |
| S3 | Style tab, optional | The outline is a casing outside the line and does not move with it | New |
| S4 | `style.rs` | Unknown version; 1 and 2 are known | Engine text; no record found that it is the human's |
| S5 | `style.rs` | Version 2 admits line and point only | As S4 |
| S6 | `style.rs` | Size outside 1 to 64, or not a plain number | New |
| S7 | `style.rs` | Eight texts name version 0, not two (R3, R20) | As S4 |
| S8 | `compile`'s refusal | Found version 2; a bundle carries version 1 | New case |
| S9 | `reopenNotices.ts` | The saved width was not applied, the rest was; a save now drops it | New; the other notices there are partly the human's, partly the advisor's |
| S10 | `record_step` | Width out of range | New detail in an existing frame |
| S11 | `record_step` | The layer is not a line | See the advisor's list |
| S12 | `recover_session` | The header could not be raised; what is left on disk (R7) | New; the present text speaks of the cut |
| S13 | Item 37 | Width settable; still in pixels; no line geometry in a bundle | A draft for the human's sight, not the human's words |
| S14 | Item 35 | The format holds a place for a radius; no control; still drawn at 4 | A draft for the human's sight, not the human's words |
| S15 | New item | As the heading above | New |
| S16 | Walkthrough, new Part | The rows of 10.2 | New |
| S17 | Under Part T's result log | T1 and T4 stay true at the default | New note |

Whether each item holds a sentence of the human's own, by its comment:
- **Item 4: yes** (its first part, and by approval the second sentence of its `main` paragraph). No change is needed there.
- **Items 32, 35, 37: no.** Drafts for the human's sight.
- **Item 76: no.** The advisor's. Only its comment changes, four values to five.

No other place that shows words is missing from the list.

## Publish and export
- **Nothing they send, write or say changes but the one refusal's words.** Publish and Legend keep `toStyleDocument`, and an export carries no style.
- A version 2 style file handed to the publish command is refused today as an unknown version, and afterwards by S8. Same code, nothing written.
- S4 and S7 also change the detail a hand-made bad style file gets at that command. The app never sends one.

## The reader's point branch
- As written it is held only by `LW-D4` and by whatever rows the vector happens to hold.
- With R4, R10 and R11 it is held from a hand-made document in Rust, in the kernel's reopen and in the shell.
- **Nothing in the app writes one.** The writer gives version 1 for every point layer, at every width in the model.

## The pairs

**R1** — the authority table, a row for ADV-2026-12-22-39. NOT BLOCKING

OLD
```
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
```
NEW
```
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
| ADV-2026-12-22-39, item 2 | The draft's twelve open points at their defaults: the reader refuses an action above the file's own count (point 3); the three amendments accepted by the advisor's ruling, their texts ruled after the form gates (point 6); the point form is read though nothing writes one, an exception to the rule that every function has a caller (point 7) | Sections 2.3, 3.1, 9.1 and 10.1 |
```

**R2** — section 0.1, D-4. NOT BLOCKING

OLD
```
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and the shell's `document.test.ts`. |
```
NEW
```
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and two shell tests, `style/document.test.ts` and `style/matchKeyRule.test.ts`. |
```

**R3** — section 2.1, the texts that name version 0. NOT BLOCKING

OLD
```
- The two sentences that say "style v0" and the version refusal change their words: S4 to S7.
```
NEW
```
- The version refusal changes its words, and so does every refusal text of this file that names version 0: five that say "style v0" (an excluded construct, the document's shape, a match on a column that is not text, a geometry other than a polygon, a `when` that is not a string) and three that say "v0" (a missing member, a colour's spelling, a second match). Two of them stay version 1's alone: the geometry one, and the match column's type, which is judged in `compiled.rs`. The other six can also be reached from a version 2 document: S4 to S7.
```

**R4** — section 2.1, the vector's admitted rows. BLOCKING

OLD
```
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes);
```
NEW
```
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes). At least two rows are lines and two are hand-made points, each with its size at 1 and at 64;
```

**R5** — section 2.1, the vector's refused rows. BLOCKING

OLD
```
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at each level; version 3;
```
NEW
```
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at the root, in the layer and in the size's value; version 3. No row has a fault inside one of the four shared members: there the TypeScript reader admits what its version 1 reader admits, and Rust refuses more (an unknown key in a value, a match or a case; an opacity above 1). That difference exists today and belongs to the looser reader's own node;
```

**R6** — section 3.1, the rule on unknown keys. BLOCKING

OLD
```
Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused.
```
NEW
```
Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused. Rust holds the whole rule. TypeScript holds it for the root, the layer and the size's value; inside the four shared members it is as loose as its version 1 reader. The kernel reads a project's style first, so no document that Rust refuses reaches the shell from a project.
```

**R7** — section 2.3, the raise. BLOCKING

OLD
```
- A new step after `cut` and before `push`, in both `adopt_new` and `adopt_bound`. It reads the header line through the locked handle. If `actions` is below `ACTIONS`, it writes the header again at offset 0 with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, and has **the same byte length**; otherwise it refuses with `skp.session_history_unwritable` and changes nothing. Then it flushes and seeks to the end. The text of a failure is S12, because the present text speaks of the cut.
```
NEW
```
- A new step in both `adopt_new` and `adopt_bound`, in two halves. **Before the twins are removed and before `cut`** it reads the header line through the locked handle and, if `actions` is below `ACTIONS`, makes the new header line with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, and has **the same byte length**; otherwise it refuses with `skp.session_history_unwritable`, and nothing of the record or its twins has changed. **After `cut` and before `push`** it writes the new line at offset 0, flushes and seeks to the end. If that write, flush or seek fails, the call refuses with the same code: the history is then cut to its kept steps, its header may have either value, and this build offers it again. When `push` finds that the open can no longer be bound, the refusal is today's and the record is left in the same way, its header raised. The text of a failure is S12, because the present text speaks of the cut. The doc comment of `recover_session` names what each refusal leaves.
```

**R8** — section 2.5, two files the table leaves out. NOT BLOCKING

OLD
```
| `project/openProject.ts`, `reopenApply` | The kind; the notice S9 when a size was left out |
```
NEW
```
| `project/openProject.ts`, `reopenApply` | The kind; the notice S9 when a size was left out |
| `project/reopenNotices.ts` | The notice S9, beside the other reopen notices, and whose words it is in the file's own comment |
| `canvas/pickResolution.ts` | The comment of `LINE_PICK_RADIUS_PX`, which says that a line is 2 CSS pixels wide and names `LINE_WIDTH_PX`. The radius stays 4 |
```

**R9** — section 5.1, test 9. BLOCKING

OLD
```
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and is killed before a step | red |
```
NEW
```
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and ends by an abort before a step. On disk the header has `actions` 3 and every other byte is the one it had; then a new run offers the record and recovers the same steps | red (by the header's value; the offer alone is green on the base) |
```

**R10** — section 5.1, test 12. BLOCKING

OLD
```
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member | red |
```
NEW
```
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member. A second case: a project file whose style is replaced by hand with a version 2 point document reopens, and the reply's style member is that document | red |
```

**R11** — section 5.2, `LW-O1`. BLOCKING

OLD
```
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it | red |
```
NEW
```
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it, its style taken from the vector's admitted rows: a line on a line layer, a line on a polygon layer, and a hand-made point, which gives the default style and the existing notice | red |
```

**R12** — section 5.3, the state literals and what stands beside them. BLOCKING

OLD
```
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
```
NEW
```
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `canvas/WorkingCanvas.test.ts`: the two expected objects of `setDrawParams` | `lineWidth: 2` added. Every expected number stays |
| `style/document.test.ts`: the calls of `readStyleDocument` | The layer's kind, a polygon. Every expected value stays |
| `canvas/recentreBudget.property.test.ts`: the `ResolvedDrawParams` literal `DRAW` | `lineWidth: 2` added |
| `frontends/shell/e2e/recording.mjs`: the check of the history's header | `actions` 2 becomes 3, in the check and in its message |
```

**R13** — section 5.3, `buildLayers.test.ts`. BLOCKING

OLD
```
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX` and `ResolvedDrawParams` literals | The constant's new home; `lineWidth` added. Every expected number stays |
```
NEW
```
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX`, `ResolvedDrawParams` literals, the calls of `toResolvedDrawParams` and the one whole object expected of it | The constant's new home; `lineWidth: 2` added to the literals and to the expected object; the width given to the calls, if the function takes it. Every expected number stays |
```

**R14** — section 6.1, the fixture. NOT BLOCKING

OLD
```
Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. Counts are compared as ratios. **They are no measure of speed.**
```
NEW
```
`line-l1.parquet` is made by `generate_the_line_l1_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`; the suite stops by name when it is missing.

Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. The region is taller than 24 device pixels, so that the line at 10 with its casing at 16 lies inside it, and it holds neither end of the line. Counts are compared as ratios. **They are no measure of speed.**
```

**R15** — section 6.1, E8. BLOCKING

OLD
```
| E8 | Commits 6, ends the app without saving, starts again, reopens, takes Recover | Control 6. No second step for the same change |
```
NEW
```
| E8 | Commits 6, kills the app's processes without saving, starts again, reopens, takes Recover; then stops the app and reads the history | Control 6. The history holds one `style.set-line-width` step with 6. It is read after the stop, because a running app holds it locked |
```

**R16** — section 7.1, heading. NOT BLOCKING

OLD
```
### 7.1 Product, 18 files
```
NEW
```
### 7.1 Product, 20 files
```

**R17** — section 7.1, two rows and the sum. NOT BLOCKING

OLD
```
| `…/canvas/WorkingCanvas.tsx` | 10 |
| **Sum** | **513. Ceiling 620** |
```
NEW
```
| `…/canvas/WorkingCanvas.tsx` | 10 |
| `…/project/reopenNotices.ts` | 5 |
| `…/canvas/pickResolution.ts` | 4 |
| **Sum** | **522. Ceiling 620** |
```

**R18** — section 7.2, two files and the sums. BLOCKING

OLD
```
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 486 |
| `e2e/line-width.mjs` 260, `package.json` 1, `e2e/README.md` 10 | 271 |
| **Sum of tests** | **1,407. Ceiling 1,700** |
```
NEW
```
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `recentreBudget.property` 2, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 488 |
| `e2e/line-width.mjs` 260, `e2e/recording.mjs` 4, `package.json` 1, `e2e/README.md` 10 | 275 |
| **Sum of tests** | **1,413. Ceiling 1,700** |
```

**R19** — section 7.2, the count of files. BLOCKING

OLD
```
**47 files:** 18 product, 24 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only.
```
NEW
```
**51 files:** 20 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only, and so are the four test files that carry it: the protocol's three and `saveProject.test.ts`.
```

**R20** — section 8, S7. NOT BLOCKING

OLD
```
| S7 | the same | The two present sentences that say "style v0" |
```
NEW
```
| S7 | the same | The eight present texts of `renderer/src/style.rs` that name version 0 (section 2.1). Six of them can be reached from a document of either version |
```

**R21** — section 9.1, the exception. NOT BLOCKING

OLD
```
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1.
```
NEW
```
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1, by ADV-2026-12-22-39, item 2, point 7. The exception covers reading it. Nothing in the app writes one.
```

**R22** — section 10.2, the protocol text. NOT BLOCKING

OLD
```
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check; 10.4, the row of `skp.style_value_not_admitted`; 11.2 and 12.2, the style member; 14.2, the steps; and the literal where it stands.
```
NEW
```
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check; 10.4, the row of `skp.style_value_not_admitted`; 11.2 and 12.2, the style member; 14.2, the steps; 14.3, the raised header beside the cut and what each refusal leaves; and the literal where it stands.
```

**The pair check, its closing lines (exit 0; each pair's own line said ok, once, no overlap):**
```
pairs 22 headings 22 blocking 12 bad 0 protocol number false
7.1 after: files 20 sum 522
shell sum 488; tests 1413
```

## To the advisor
1. S7 covers eight texts, not two.
2. S11: the fixed frame of `skp.style_value_not_admitted` says the style model does not admit the value. For a width on a polygon the layer is the fault, not the value. Either S11's detail carries that, or the frame is reworded.
3. S15 should say that an older build offers only Discard for any record of this build, a width in it or not.
4. W1, with the three fences.

## To the human
Nothing. No posture change was found, and no sentence of theirs changes.

## Files read
- **Inputs:** the form whole; the draft's parts 1, 2 and 4 to 9; the four rulings; reuse.txt.
- **Renderer:** `style.rs`, `style.ts`, part of `compiled.rs`.
- **Kernel:** `session_history.rs` and `recovery.rs` (most), parts of `project/`, `publish/` and the tests.
- **Protocol:** parts of `commands.rs`, `error.rs`, `SKP-V0.md`.
- **Shell:** the style, project, canvas and workspace files the form names, parts of `App.tsx`, their tests, `recording.mjs`, `recover.mjs`.
- **Documents:** ADR-017, ADR-022 and ADR-036 (the sections concerned), docs/09 lines 1 to 62, `KNOWN-LIMITATIONS.md` items 4, 32, 35, 37 and 76, walkthrough Part T, the directives of 2026-12-06 and 2026-12-17.
- **Other:** `release/v0.2` by git show.

## Not read
form-sf.md and P-A's form beyond searches; pull request 466's code; ADR-019 and ADR-020 whole; part of `recovery.rs`'s unit tests; most App tests; the draft's part 3 as a second copy.

## Departures
- Two early commands held a `cd`, against the brief.
- Several reads printed more than about 200 lines. One print was cut by the tool; its saved copy was not opened and a shorter search was run.
- I corrected the words of my own pair file twice after its check had passed, then ran the check again. No script gave a FAIL.
- I wrote only in D:/wt-data/width-fgate-1222/r/w.

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived, its lines without the two-space indent the message frame adds (29195 bytes, sha256 59b67c495691fe7d0f3dc377d97a5ba55a06dab31e0bd37cbc59848b00337bfe). The reviewer wrote no file in the repository. The twenty-two old and new blocks against the form and the one against the draft of the amendments apply to the gated bytes, each old text once, by the custodian's script; the sums they state are right by the same means.*
