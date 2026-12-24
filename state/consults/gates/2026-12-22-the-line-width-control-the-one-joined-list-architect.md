VERDICT: ONE LIST — line width control: pairs 45, blocking 14; from the architect's 25: used 11, merged 10, left out 4; from the reviewer's 22: used 12, merged 10, left out 0; places where a fact gave way 5; tests 31; mutations 30; product files 20, lines 522; test files 26, lines 1,428; ruled strings found true no: S9, its second sentence, in one case (S1, S2, S3 yes); strings proposed 14; amendment clauses found true yes; points for the advisor 6

REPORT PATH: state/consults/gates/2026-12-22-the-line-width-control-the-one-joined-list-architect.md

Every OLD block is against form-width.md (45123 bytes, sha256 9d4bee611c4133131ff7f69f94956b83d5bcf427c2f2abafd84fefec14219f1f; the hash is the custodian's, I cannot hash). Code was read in D:/wt/read-main-bdda7907. **I ran nothing. Every outcome of a test, a mutation or a step is a PREDICTION.** No choice of the brief was impossible to carry out.

# Places where a fact gave way

1. **Which messages of version 0 change** (J9, J39). The architect's A3 and A17 say every such message that a version 2 document can reach. The reviewer's R3 and R20 say eight, of which six can be reached. By `renderer/src/style.rs` the reviewer is right, and the ruling takes all eight.
2. **The whole result of `readStyleDocument`** (J25). R12 says every expected value stays. The one whole expected result in `style/document.test.ts` gains the "left out" member (A13). R12's sentence now covers every other value.
3. **Counts and lines of files** (J33 to J35, J37). A19 and A20 (19 and 50 files; 2, 1 and 2 lines) give way to R16 to R19 (20 and 51 files; 4, 2 and 4 lines), by choice 5. A20's 55 lines for `project_reopen.rs` stand over the form's 40, which the reviewer left.
4. **The sum of the tests** (J36). R18 states 1,413 and A20 states 1,425. With both lists together it is 1,428.
5. **Step E8, "reopens"** (J31). The form and R15 say it. A project reopened in a later run and then changed counts as a session that never saved (KNOWN-LIMITATIONS item 76, fourth bullet). Its changes are offered at the start, and Recover there opens the data file, not the project. The step now says so.

# The forty-seven blocks

| Block | Became | Block | Became |
|---|---|---|---|
| A1 | merged, J4 | A14 | used, J30 |
| A2 | used, J3 | A15, first | used, J27 |
| A3 | merged, J9 | A15, second | used, J28 |
| A4 | used, J12 | A16 | used, J40 |
| A5 | merged, J13 | A17, first (S7) | merged, J39 |
| A6 | used, J6 | A17, second (S17) | merged, J39 |
| A7 | merged, J15 | A18 | merged, J45 |
| A8 | used, J16 | A19, first | left out: 20 files, not 19 |
| A9 | used, J18 | A19, second | left out: the larger lines and both files, J34 |
| A10 | used, J19 | A20, first | used, J35 |
| A11 | merged, J22 | A20, second | left out: the larger lines, J36 |
| A12 | merged, J24 and J25 | A20, third | left out: 51 files, not 50, J37 |
| A13 | merged, J25 | | |

| Block | Became | Block | Became |
|---|---|---|---|
| R1 | merged, J4 | R12 | merged, J25 |
| R2 | used, J5 | R13 | used, J26 |
| R3 | merged, J9 | R14 | used, J29 |
| R4 | used, J10 | R15 | merged, J31 |
| R5 | used, J11 | R16 | used, J33 |
| R6 | used, J17 | R17 | used, J34 |
| R7 | merged, J13 | R18 | merged (sum corrected), J36 |
| R8 | merged, J15 | R19 | used, J37 |
| R9 | used, J21 | R20 | merged, J39 |
| R10 | merged, J22 | R21 | used, J42 |
| R11 | used, J23 | R22 | merged, J45 |

J1, J2, J7, J8, J14, J20, J32, J38, J41, J43 and J44 come from no gate's pair. Each names its source.

# The pairs

**J1** — line 3, Status; from the ruling, item 1 and item 6. NOT BLOCKING

OLD
````
**Status:** draft for the advisor. No code before both form gates, the strings and the amendments' texts are ruled.
````
NEW
````
**Status:** both form gates passed with notes. Corrected once, by ADV-2026-12-22-41 and the one list joined from both gates. No code before this form is committed. Where the words of a string are not yet ruled, the code holds a marked placeholder (section 8.2). The merge request waits for those words; this form's commit and the worker do not.
````

**J2** — the authority table, ADV-2026-12-22-22 item 4; from the ruling, item 6 (S15). NOT BLOCKING

OLD
````
| the same, item 4 | What an older build no longer opens, and that nothing is lost | String S15 |
````
NEW
````
| the same, item 4 | What an older build no longer opens, and that nothing is lost | String S15, as ADV-2026-12-22-41, item 6, changes it: S15 does not say that nothing is lost |
````

**J3** — the authority table, item 7; from architect A2. NOT BLOCKING

OLD
````
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2 |
````
NEW
````
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2. A style file given by hand to `publish-bundle --style` can also meet the changed words of S4 to S7; nothing the app sends can |
````

**J4** — the authority table, the row of item 9; from architect A1, reviewer R1. NOT BLOCKING

OLD
````
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
````
NEW
````
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
| ADV-2026-12-22-39, item 2 | The draft's twelve open points at their defaults: the reader refuses an action above the file's own count (point 3); the three amendments are accepted by the advisor's ruling under the delegation, resting on T4 (point 6); the point form is read though nothing writes one, an exception to the rule that every function has a caller (point 7) | Sections 2.3, 3.1, 9.1 and 10.1 |
| the same, items 3 and 4 | What each gate says in so many words. The seventeen strings are the advisor's | Sections 8 and 9.2 |
| ADV-2026-12-22-41, item 2 | The header is checked before the record is changed and written after the cut; its value on disk is tested; how strict the TypeScript reader is; the hand-made point document; the files are both gates' lists together | Sections 2.1, 2.3, 3.1, 5 and 7 |
| the same, item 3 | Posture: nothing changes, and nothing goes to the human before the code | Section 9.2 |
| the same, item 4 | The texts of the three amendments | Section 10.1 |
| the same, items 5 and 6 | The words of S1, S2, S3 and S9; the facts of every other string | Section 8 |
| the same, item 7 | Two limits, each on a node; a source comment for one rare case | Sections 1.1 and 2.3 |
| the same, item 8 | The day's entry shows the human S13 and S14 | Section 8.2 |
| the same, item 9 | The order stands: the branch is cut after 466 and several-features | "Written on" above; section 10.4 |
````

**J5** — section 0.1, D-4; from reviewer R2. NOT BLOCKING

OLD
````
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and the shell's `document.test.ts`. |
````
NEW
````
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and two shell tests, `style/document.test.ts` and `style/matchKeyRule.test.ts`. |
````

**J6** — section 0.2, H-3; from architect A6. NOT BLOCKING

OLD
````
| H-3 | One write of one digit at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a killed process. A power cut is not claimed |
````
NEW
````
| H-3 | One write of the header line, equal to the old one but for one digit, at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a process killed after the write. A kill before or during it is argued by reading, not run. A power cut is not claimed |
````

**J7** — section 0.4, a row for `canvas/pickResolution.ts`; from neither gate. It follows from A7 and R8, since form-sf.md lists that file among its own. NOT BLOCKING

OLD
````
| `canvas/highlightLayers.ts`, `canvas/buildLayers.ts` | several-features | Not in its file list. If its merge changed them, stop S-1 |
````
NEW
````
| `canvas/highlightLayers.ts`, `canvas/buildLayers.ts` | several-features | Not in its file list. If its merge changed them, stop S-1 |
| `canvas/pickResolution.ts` | several-features | In its file list. Here only the comment of `LINE_PICK_RADIUS_PX` changes, on the file as that piece left it |
````

**J8** — the end of section 1, a new section 1.1; from the ruling, item 7. NOT BLOCKING

OLD
````
- anything about macOS or Linux.
````
NEW
````
- anything about macOS or Linux.

### 1.1 Two limits the piece leaves

- **A width carried onto another line file is not recorded as a step.** A crash before the next commit of the width loses it. The other four style values behave the same way today. Node `a-line-width-carried-onto-another-line-file-is-not-recorded-as-a-step`.
- **A highlight on a very wide line hides the line's colour.** The highlight is drawn 1 pixel wider than the line and over it. A walkthrough row looks at it (S16). Node `a-highlight-on-a-very-wide-line-hides-the-lines-colour`.
````

**J9** — section 2.1, the texts that name version 0; from architect A3, reviewer R3. NOT BLOCKING

OLD
````
- The two sentences that say "style v0" and the version refusal change their words: S4 to S7.
````
NEW
````
- The version refusal changes its words (S4), and so does every refusal text of this file that names version 0 (S7). S5 and S6 are the texts of faults that are new with version 2. The texts that name version 0 are eight, by reading, and this is the one list of them:
  1. `UnknownKey` with an excluded construct: says "style v0";
  2. `UnknownKey` without one: says "style v0";
  3. `MatchColumnTypeInadmissible`: says "style v0";
  4. the geometry mismatch of `parse`: says "style v0";
  5. the `when` mismatch of `parse_match`: says "style v0";
  6. `MissingKey`: says "v0";
  7. `BadColor`: says "v0";
  8. `MoreThanOneMatch`: says "v0".

  Texts 3 and 4 stay version 1's alone: the match column's type is judged in `compiled.rs`, and version 2 has a geometry text of its own (S5). The other six can be reached from a document of either version. The worker searches the file again before the strings are placed; a ninth text goes to the advisor.
````

**J10** — section 2.1, the vector's admitted rows; from reviewer R4. BLOCKING

OLD
````
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes);
````
NEW
````
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes). At least two rows are lines and two are hand-made points, each with its size at 1 and at 64;
````

**J11** — section 2.1, the vector's refused rows; from reviewer R5. BLOCKING

OLD
````
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at each level; version 3;
````
NEW
````
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at the root, in the layer and in the size's value; version 3. No row has a fault inside one of the four shared members: there the TypeScript reader admits what its version 1 reader admits, and Rust refuses more (an unknown key in a value, a match or a case; an opacity above 1). That difference exists today and belongs to the looser reader's own node;
````

**J12** — section 2.3, `prepare`; from architect A4. NOT BLOCKING

OLD
````
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
````
NEW
````
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`; this check comes before the value's. The refusal's `property` is `lineWidth` in both cases. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
````

**J13** — section 2.3, the raise of the header; from architect A5, reviewer R7. BLOCKING. Reviewer's words, with the architect's condition; what the failed second half leaves of the twins is stated.

OLD
````
- A new step after `cut` and before `push`, in both `adopt_new` and `adopt_bound`. It reads the header line through the locked handle. If `actions` is below `ACTIONS`, it writes the header again at offset 0 with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, and has **the same byte length**; otherwise it refuses with `skp.session_history_unwritable` and changes nothing. Then it flushes and seeks to the end. The text of a failure is S12, because the present text speaks of the cut.
````
NEW
````
- A new step in both `adopt_new` and `adopt_bound`, in two halves. **Before the twins are removed and before `cut`** it reads the header line through the locked handle and, if `actions` is below `ACTIONS`, makes the new header line with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, has **the same byte length**, and differs from the old one in the `actions` value only; otherwise it refuses with `skp.session_history_unwritable`, and nothing of the record or its twins has changed. **After `cut` and before `push`** it writes the new line at offset 0, flushes and seeks to the end. If that write, flush or seek fails, the call refuses with the same code: the history is then cut to its kept steps, its header may have either value, a project's record has lost its twins, and this build offers it again. When `push` finds that the open can no longer be bound, the refusal is today's and the record is left in the same way, its header raised. The text of a failure of either half is S12, because the present text speaks of the cut. The doc comment of `recover_session` names what each refusal leaves.
````

**J14** — section 2.3, `differs`; from the ruling, item 7, and the architect's point 8. NOT BLOCKING

OLD
````
**`kernel/src/project/mod.rs`**, `differs`: a reached line width is compared with the document's `line_width()`, so a document without one counts as 2. `file.rs` needs no change.
````
NEW
````
**`kernel/src/project/mod.rs`**, `differs`: a reached line width is compared with the document's `line_width()`, so a document without one counts as 2. `file.rs` needs no change. A source comment there names one rare case, and no code is added for it: a recovered width other than 2, on data since replaced by a polygon or a point file, withholds the saved-here mark (ADV-2026-12-22-41, item 7).
````

**J15** — section 2.5, two files the table leaves out; from architect A7, reviewer R8. NOT BLOCKING

OLD
````
| `project/openProject.ts`, `reopenApply` | The kind; the notice S9 when a size was left out |
````
NEW
````
| `project/openProject.ts`, `reopenApply` | The kind; the notice S9 when a size was left out |
| `project/reopenNotices.ts` | The notice S9, beside the other reopen notices, and whose words it is in the file's own comment |
| `canvas/pickResolution.ts` | The doc comment of `LINE_PICK_RADIUS_PX` only, which says that a line is 2 CSS pixels wide and names `LINE_WIDTH_PX`. The radius stays 4 |
````

**J16** — section 2.5, Carry-over; from architect A8. NOT BLOCKING

OLD
````
**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document.
````
NEW
````
**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document. Where the saved width is left out, or the saved style cannot be displayed, the held width becomes the default, never the width held before.
````

**J17** — section 3.1, unknown keys; from reviewer R6. BLOCKING

OLD
````
Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused.
````
NEW
````
Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused. Rust holds the whole rule. TypeScript holds it for the root, the layer and the size's value; inside the four shared members it is as loose as its version 1 reader. The kernel reads a project's style first, so no document that Rust refuses reaches the shell from a project.
````

**J18** — section 3.1, the point form; from architect A9. NOT BLOCKING

OLD
````
No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version.
````
NEW
````
No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version. ADV-2026-12-22-39, item 2, point 7, makes it the exception to the caller rule (paraphrase): a project a later build saves with a point's radius opens in this build with a notice and is not refused whole.
````

**J19** — section 3.3, version 2 point; from architect A10. NOT BLOCKING

OLD
````
| version 2 point | any | Written by hand only. The existing "saved style cannot be displayed" path, nothing applied |
````
NEW
````
| version 2 point | any | Written by hand, or by a later build. The project opens. The existing "saved style cannot be displayed" path: the saved style is not applied, the default style is. A later save by this build writes that style as version 1, so the radius is then gone from the file |
````

**J20** — section 5.1, test 5; from the reviewer's part 8, no pair of theirs. NOT BLOCKING

OLD
````
| 5 | `a_line_width_outside_one_to_sixty_four_is_refused_and_no_line_is_written`, same file | 0.5, 64.5, 0, -1 refused; 1 and 64 recorded | red |
````
NEW
````
| 5 | `a_line_width_outside_one_to_sixty_four_is_refused_and_no_line_is_written`, same file | 0.5, 64.5, 0, -1 refused, each with the code `skp.style_value_not_admitted`; 1 and 64 recorded | red |
````

**J21** — section 5.1, test 9; from reviewer R9, which holds the last sentence of architect A5. BLOCKING

OLD
````
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and is killed before a step | red |
````
NEW
````
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and ends by an abort before a step. On disk the header has `actions` 3 and every other byte is the one it had; then a new run offers the record and recovers the same steps | red (by the header's value; the offer alone is green on the base) |
````

**J22** — section 5.1, test 12; from architect A11, reviewer R10. BLOCKING

OLD
````
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member | red |
````
NEW
````
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member. A second case: a project file of a point dataset whose style is replaced by hand with a version 2 point document reopens, the reply's style member is that document, and the file's bytes do not change | red |
````

**J23** — section 5.2, `LW-O1`; from reviewer R11. BLOCKING

OLD
````
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it | red |
````
NEW
````
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it, its style taken from the vector's admitted rows: a line on a line layer, a line on a polygon layer, and a hand-made point, which gives the default style and the existing notice | red |
````

**J24** — section 5.3, the kernel's second unit test; from architect A12. BLOCKING

OLD
````
| "an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise", `kernel/src/session_history.rs` | `actions` 3 becomes 4 |
````
NEW
````
| "an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise", `kernel/src/session_history.rs` | `actions` 3 becomes 4 |
| "recover_refuses_a_line_out_of_declared_order_or_off_canonical_spelling", same file | Its `header(3)` becomes `header(4)` |
````

**J25** — section 5.3, the shell's literals and what stands beside them; from architect A12 and A13, reviewer R12. BLOCKING

OLD
````
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
````
NEW
````
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `canvas/WorkingCanvas.test.ts`: the two expected objects of `setDrawParams` | `lineWidth: 2` added. Every expected number stays |
| `style/document.test.ts`: the calls of `readStyleDocument`, and the one whole result expected of it | The layer's kind, a polygon, in the calls; the new "left out" member, saying no, in the whole result. Every other expected value stays |
| `canvas/recentreBudget.property.test.ts`: the `ResolvedDrawParams` literal `DRAW` | `lineWidth: 2` added |
| `frontends/shell/e2e/recording.mjs`: the check of the history's header | `actions` 2 becomes 3, in the check and in its message |
````

**J26** — section 5.3, `buildLayers.test.ts`; from reviewer R13. BLOCKING

OLD
````
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX` and `ResolvedDrawParams` literals | The constant's new home; `lineWidth` added. Every expected number stays |
````
NEW
````
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX`, `ResolvedDrawParams` literals, the calls of `toResolvedDrawParams` and the one whole object expected of it | The constant's new home; `lineWidth: 2` added to the literals and to the expected object; the width given to the calls, if the function takes it. Every expected number stays |
````

**J27** — section 5.4, one mutation more; from architect A15, first block. NOT BLOCKING

OLD
````
| R-12 | The wire name is `style.set_line_width` | 14 |
````
NEW
````
| R-12 | The wire name is `style.set_line_width` | 14 |
| R-13 | `parse` refuses `"point"` under version 2 | 1, 12 |
````

**J28** — section 5.4, what is declared; from architect A15, second block. NOT BLOCKING

OLD
````
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name.
````
NEW
````
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name. **Declared without a test:** the refusal S12, in both its halves, since no input a user can make reaches the first and the second needs a failing disk; both are read by the merge gates.
````

**J29** — section 6.1, the fixture and the region; from reviewer R14. NOT BLOCKING

OLD
````
Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. Counts are compared as ratios. **They are no measure of speed.**
````
NEW
````
`line-l1.parquet` is made by `generate_the_line_l1_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`; the suite stops by name when it is missing.

Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. The region is taller than 24 device pixels, so that the line at 10 with its casing at 16 lies inside it, and it holds neither end of the line. Counts are compared as ratios. **They are no measure of speed.**
````

**J30** — section 6.1, step E5; from architect A14. NOT BLOCKING

OLD
````
| E5 | Turns the wheel over the closed control, over the panel, up and down | The width, the outline width and the view unchanged |
````
NEW
````
| E5 | Turns the wheel up and down over the control, first without focus and then with it, and over the panel | The width, the outline width and the view unchanged |
````

**J31** — section 6.1, step E8; from reviewer R15, with where the offer stands. BLOCKING

OLD
````
| E8 | Commits 6, ends the app without saving, starts again, reopens, takes Recover | Control 6. No second step for the same change |
````
NEW
````
| E8 | Commits 6, kills the app's processes without saving, starts again and takes Recover in the offer shown at the start, which opens the data file; then stops the app, by a kill again, and reads the history | Control 6. The history holds one `style.set-line-width` step with 6. It is read after the stop, because a running app holds it locked. The stop is a kill, because a normal close removes the history. The offer is the start's, because a project changed in a later run and not saved counts as a session that never saved (KNOWN-LIMITATIONS item 76) |
````

**J32** — section 6.1, step E9; from neither gate. J31 ends E8 with no app running and no project open, so E9 could not run as written. BLOCKING

OLD
````
| E9 | Commits 2, saves | The style is version 1, `"polygon"` |
````
NEW
````
| E9 | Starts the app again, reopens the project of E6, commits 2, saves | The style is version 1, `"polygon"` |
````

**J33** — section 7.1, the heading; from reviewer R16. NOT BLOCKING

OLD
````
### 7.1 Product, 18 files
````
NEW
````
### 7.1 Product, 20 files
````

**J34** — section 7.1, two rows and the sum; from reviewer R17. NOT BLOCKING

OLD
````
| `…/canvas/WorkingCanvas.tsx` | 10 |
| **Sum** | **513. Ceiling 620** |
````
NEW
````
| `…/canvas/WorkingCanvas.tsx` | 10 |
| `…/project/reopenNotices.ts` | 5 |
| `…/canvas/pickResolution.ts` | 4 |
| **Sum** | **522. Ceiling 620** |
````

**J35** — section 7.2, the kernel's tests; from architect A20, first block. NOT BLOCKING

OLD
````
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 40, `tests/publish.rs` 40, and unit tests 32 in product files | 387 |
````
NEW
````
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 55, `tests/publish.rs` 40, and unit tests 32 in product files | 402 |
````

**J36** — section 7.2, two files and the sums; from reviewer R18, the sum counted again. BLOCKING

OLD
````
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 486 |
| `e2e/line-width.mjs` 260, `package.json` 1, `e2e/README.md` 10 | 271 |
| **Sum of tests** | **1,407. Ceiling 1,700** |
````
NEW
````
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `recentreBudget.property` 2, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 488 |
| `e2e/line-width.mjs` 260, `e2e/recording.mjs` 4, `package.json` 1, `e2e/README.md` 10 | 275 |
| **Sum of tests** | **1,428. Ceiling 1,700** |
````

**J37** — section 7.2, the count of files; from reviewer R19. BLOCKING

OLD
````
**47 files:** 18 product, 24 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only.
````
NEW
````
**51 files:** 20 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only, and so are the four test files that carry it: the protocol's three and `saveProject.test.ts`.
````

**J38** — section 7.3, the heading; from the reviewer's part 10, no pair of theirs. NOT BLOCKING

OLD
````
### 7.3 The literal's files, by search at 21cc26f3: 28, with 139 occurrences
````
NEW
````
### 7.3 The literal's files, by search at 21cc26f3: 28, with 139 lines (147 occurrences, by the reviewer's count at bdda7907)
````

**J39** — section 8, the strings; from architect A17 (both blocks), reviewer R20, and the ruling's items 5 and 6. NOT BLOCKING

OLD
````
The words are the advisor's, in one fence after the form gates. Until then the code holds a marked placeholder. **None is written by the worker.**

| | Place | Purpose |
|---|---|---|
| S1 | Style tab | The control's label and unit |
| S2 | Style tab, when a colour by category is on | That the width holds for the whole layer |
| S3 | Style tab, optional | How the line's width and the outline's differ |
| S4 | Kernel and renderer refusal | An unknown style version, now that two are known |
| S5 | the same | A geometry version 2 does not admit |
| S6 | the same | A size outside its range, or not a plain number |
| S7 | the same | The two present sentences that say "style v0" |
| S8 | Publish refusal | A version 2 style cannot be published |
| S9 | Reopen notice | The saved line width was left out because the layer is not a line |
| S10 | `record_step` refusal | A width out of range |
| S11 | `record_step` refusal | A width on a layer that is not a line |
| S12 | Recover refusal | The record's header could not be raised, so it was not recovered |
| S13 | `KNOWN-LIMITATIONS.md` item 37 | Lines are no longer a fixed width. Title and text |
| S14 | the same, item 35 | What it says of the style document's place for a radius |
| S15 | the same, a new item | Which projects an older build no longer opens, that nothing is lost, and that it offers only Discard for a crash record |
| S16 | Walkthrough | The rows of the new Part |
| S17 | Walkthrough | A dated note at T1 and T4: true at the default width |
````
NEW
````
Every word is the advisor's. **None is written by the worker.** The rest of this form names each string by its label.

### 8.1 Ruled: S1, S2, S3 and S9

By ADV-2026-12-22-41, item 5. Each fence is the text between its two lines of three backticks, with no line break at its end. Names in braces are filled by the code.

S1, the label of the control in the Style tab, 10 bytes, sha256 9df01aeb5263e945a4052a77c18021dac373db404dc42530744d46c42767c53a:

```
Line width
```

S1, the value shown beside the control, 10 bytes, sha256 e78d00790b002498d5e77d11521274d626d01a434c54ebfc27db3b58f1804acf:

```
{width} px
```

S2, in the Style tab under the control, on a line layer and only while a colour by category is on, 63 bytes, sha256 42e9b61179aee334510aede79459eb8171c9784491b29a98069650ef368b377a:

```
The line width applies to the whole layer, not to one category.
```

S3, in the Style tab under the control, on a line layer, 94 bytes, sha256 bd40e253fff49bce137337d39bd7be89f0490037ee88b47342006ff359b2bf55:

```
Line width sets the line itself. Outline width sets how much outline shows on each side of it.
```

S9, the reopen notice when the saved width was left out, 180 bytes, sha256 e0515da63af27741233bdcea747257aef7733042224b692321f6cb1bf0c9358a:

```
The saved line width was not applied because this layer is not a line layer. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.
```

### 8.2 To come by fence: the facts of each

By ADV-2026-12-22-41, item 6. The words of each row are the advisor's by a fence that comes before the merge request. Until then the place holds a marked placeholder. No test rests on the words: a test that meets one of these strings names its label. The merge request waits for the fences; this form's commit and the worker do not.

| | Place | Facts it states |
|---|---|---|
| S4 | `renderer/src/style.rs`, the version refusal | The version found; versions 1 and 2 are known |
| S5 | the same file, the geometry under version 2 | Version 2 is for `line` and `point`; a polygon is version 1's |
| S6 | the same file, a size | The member named; a plain number from 1 to 64; no match |
| S7 | the same file, the eight texts listed in section 2.1 | Each keeps what it says today and names no version wrongly |
| S8 | Publish refusal | The engine's fact only: the version found, and that a bundle carries version 1 |
| S10 | `record_step` refusal, the detail | The value and the range |
| S11 | `record_step` refusal, the detail; the frame is not reworded | A line width is recorded only for a line layer; the layer's geometry |
| S12 | Recover refusal | The record's header could not be updated; the record was not recovered and is offered again; which call failed. It does not say that nothing changed |
| S13 | `KNOWN-LIMITATIONS.md` item 37, whole | A width from 1 to 64 pixels, 2 by default, the same at every zoom; not carried by a bundle; the document the Style tab shows for a line of another width cannot be given to the publish command; what the item says of casings is kept |
| S14 | the same, item 35 | The radius is still fixed and has no control; the format has a place for it that the app does not write |
| S15 | the same, a new item | Which projects an older build no longer opens, and that it leaves the file unchanged; that saving again at the default width makes the project open there again; that an older build offers only Discard for any crash record this build leaves, whatever the record holds, and that Discard there removes the record. It does not say that nothing is lost |
| Item 65 | the same, its last two sentences | The line width is named among what is kept when another file is opened |
| S16 | Walkthrough | The rows of the new Part (section 10.2), one of them on a selected and inspected wide line |
| S17 | Walkthrough, a dated note | What T1 and T4 observe is true at the default width; the reason T4 gives, that the style document has no line geometry yet, no longer holds |
````

**J40** — section 8, whose wording; from architect A16. NOT BLOCKING

OLD
````
| 35 | A draft for the human's sight, not the human's words | S14 |
| 37 | A draft for the human's sight, not the human's words | S13, whole |
````
NEW
````
| 35 | A draft for the human's sight, not the human's words. The human read it at the sitting (2026-12-06, block vi) and judged it honest | S14 |
| 37 | The same | S13, whole |
| 65 | Its last two sentences are the advisor's, by its comment | It lists what is kept when another file is opened, and the line width is kept too. The advisor gives the words in the same fence as S13 to S15 |
````

**J41** — section 8, what the human sees; from the ruling, item 8. NOT BLOCKING

OLD
````
S8 is an engine message and says only what the engine found. S9 is the shell's own.
````
NEW
````
S8 is an engine message and says only what the engine found. S9 is the shell's own. S13 and S14 change texts the human read at the sitting and judged honest; they are not the human's words. Once they are fenced, the day's entry shows the human the new texts (ADV-2026-12-22-41, item 8).
````

**J42** — section 9.1, the exception; from reviewer R21. NOT BLOCKING

OLD
````
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1.
````
NEW
````
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1, by ADV-2026-12-22-39, item 2, point 7. The exception covers reading it. Nothing in the app writes one.
````

**J43** — section 9.2, the posture lines; from the ruling, item 3, in the words of the architect's section "The three matters of posture". NOT BLOCKING

OLD
````
**The author's view, for each gate to confirm or deny in so many words:** a third action does not change what the page may call. The page may already record a style change and save a style. The new action records one more number of the same kind, in the same store, under the same class, and the reply holds nothing. **How it differs from piece P-A's new member:** that member makes `viewport_query` start a kind of read it did not do before, and the end of the read carries facts it did not carry. The new action reads no data and returns none.

If a gate finds a change, or cannot say there is none, the piece goes to the human before any code.
````
NEW
````
**The three matters, with the table above as the list of changed values and shapes.** Both form gates said so in so many words, and ADV-2026-12-22-41, item 3, rules so for this form:

- (a) anything `docs/09` covers: **changes nothing**;
- (b) how the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**;
- (c) what the page may call, its commands or `capabilities/`: **changes nothing**.

**How the third action differs from piece P-A's new member:** P-A's member makes an existing command, `viewport_query`, do a kind of read it did not do, and the end of that read returns facts it did not return. The third action makes an existing command store one more number the user chose, beside the four values it already stores, under the same class. It reads no data, and its reply is the same empty object. `recover_session` later returns only what the page itself recorded.

Nothing goes to the human before the code. Both build gates say the three sentences again of the code. If a build gate finds a change, or cannot say there is none, the piece goes to the human before the merge.
````

**J44** — section 10.1, the decisions; from the ruling, item 4. NOT BLOCKING

OLD
````
ADR-017 Amendment 1, ADR-022 Amendment 3, ADR-036 Amendment 5, each appended at the end of its file from the advisor's fence. If another piece took one of these numbers first, the next free one. No existing line of the three is touched.
````
NEW
````
The texts are the three fences of ADV-2026-12-22-41, item 4, each with its size and hash there. This form holds no text of them.

| Amendment | Appended at the end of |
|---|---|
| ADR-017, Amendment 1 | `docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md` |
| ADR-022, Amendment 3 | the file of ADR-022 in `docs/adr/` |
| ADR-036, Amendment 5 | the file of ADR-036 in `docs/adr/` |

All three are appended in commit 1 of section 10.3 and land with the piece's merge. Both build gates check each clause against the code; a clause found untrue goes back to the advisor before the merge. If another piece took one of these numbers first, the worker stops there and the advisor gives the next free one, because the texts name each other by number. No existing line of the three is touched.
````

**J45** — section 10.2, the other documents; from architect A18, reviewer R22. NOT BLOCKING

OLD
````
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check; 10.4, the row of `skp.style_value_not_admitted`; 11.2 and 12.2, the style member; 14.2, the steps; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part: the control and the default; a wide line; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: they stay true at 2 px. The note S17 goes under the result log.
````
NEW
````
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check and its place in the order; 10.4, the rows of `skp.style_value_not_admitted` and `skp.session_history_unwritable`; 11.2 and 12.2, the style member; 14.2, the steps; 14.3, the raised header beside the cut, when it is checked, when it is written and what each refusal leaves; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; the last two sentences of item 65; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part (S16): the control and the default; a wide line; a wide line that is selected and inspected; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: what they observe stays true at 2 px. The note S17 goes under Part T's result log.
````

# The sums, counted again from the joined text

| | Sum | Count |
|---|---|---|
| Tests | 31 | 14 Rust, 17 shell |
| Mutations | 30 | R-1 to R-13, S-m1 to S-m17 |
| Product | 20 files, 522 lines, ceiling 620 | 513 + 5 + 4 |
| Tests, lines | 1,428, ceiling 1,700 | 180 + 402 + 83 + 488 + 275 |
| Tests, files | 26 | 30 files named in 7.2, less the four of J37 |
| Documents | 5, about 190 lines, no ceiling | `SKP-V0.md`, about 45 more, with the literal's files |
| All files | 51 | 20 + 26 + 5 |
| End-to-end | 10 steps | E1 to E10 |

No protocol number is named by the form, by either gate's pairs or by these.

# The ruled strings and the amendments

| String | True of the joined form | Why |
|---|---|---|
| S1 | Yes | 2.5, `StylePanel.tsx`; `LW-P1` |
| S2 | Yes | A size is a literal only (3.1), one per layer |
| S3 | Yes | The casing is the line plus twice the outline width (2.5); `LW-B1` |
| S9 | First and third sentence yes; second no, in one case | See point 1 for the advisor. The ruled words stand in J39 |

**Amendments, clause by clause.** All six pairs are in the ruling's fences: W1 in ADR-017 item 6; W2 in ADR-022 item 1; the reviewer's W1 in ADR-022 item 2; W3 in ADR-022's Consequences; W4 in ADR-036 item 4; W5 in ADR-036 item 3. Against the joined form, by reading:

- ADR-017 items 1 to 5: section 3.1 and 2.5; item 6: 3.2, 3.3; item 7: 2.1, `compile`, test 13. True.
- ADR-022 item 1: 3.2; item 2: 2.1 and J17; item 3: 2.1's vector; items 4 and 5: 2.5, 3.3, J16; item 6: tests 3 and 11; item 7: `LW-P3`. True.
- ADR-036 item 1: 2.2, 2.3; item 2: tests 3 and 6; item 3: J13; item 4: 3.3; item 5: tests 10 and 11. True.

# PROPOSED STRINGS

Proposed by me; the advisor rules. In each table: the clause, the ruling's fact it carries, the place that makes it true, the test.

**S4**

```
style: `style_version` is {found}; this build implements versions 1 and 2, and refuses any other rather than reading it best-effort
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| is {found} | the version found | 2.1, `parse` | the renamed-input unit test of 5.3 |
| implements versions 1 and 2 | both known | 2.1 | the same; tests 1, 2 |
| refuses any other | kept from today | 3.3, last row | 2 |

**S5**

```
style: the value at {at} must be "line" or "point" in style version 2; polygons are styled by version 1
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| "line" or "point" | what version 2 admits | 3.1 | 2 |
| polygons by version 1 | polygon is version 1's | 3.1, 3.2 | 2, `LW-D1` |

**S6**

```
style: the value at {at} must be one plain number from 1 to 64; a size takes no match
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| at {at} | the member named | 2.1 | 2 |
| plain number from 1 to 64 | range and kind | 3.1, `size` | 2 (0.5, 64.5, text) |
| takes no match | no match | 3.1. A `match` itself meets an S7 text, as an unknown key | 2 |

**S7**, the eight texts, in the order of section 2.1

```
1. style: `{key}` at {at} names {c}, which a style deliberately does not have. Refused rather than ignored, so a style is never silently half-applied
2. style: `{key}` at {at} is not part of the style format for this version and geometry
3. style: match column `{column}` is {found}; a style matches on text columns only. Matching on a float would decide equality on a value that rarely compares equal, and would be wrong in a way nobody sees
4. the string "polygon" — style version 1 is polygons only
5. a string — a style matches on text columns only
6. style: `{key}` is required at {at} and is absent. A style has no defaults for missing keys — a fallback nobody declared is a decision nobody can see
7. style: `{found}` at {at} is not a colour; a style spells colours `#rrggbb`
8. style: a style admits literals plus **one** categorical match; there is one at {first_at} and another at {second_at}
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| 1, 2, 5 to 8: no version named | none named wrongly | each is reached from either version (J9); 3.1 | 2 holds the refusals for 2 and 6; the rest by version 1's existing tests; no test holds words |
| 2: this version and geometry | the other geometry's size is an unknown key | 3.1 | 2 |
| 3: text columns only | kept | `compiled.rs`, version 1 only | existing |
| 4: version 1 | true of version 1 only | `parse` | existing |
| 6: no defaults for missing keys | kept; the 2 px is a meaning of version 1, not a default for an absent key | 3.1, 3.2 | 2 (size missing) |

**S8**

```
style: `style_version` is {found}; a bundle carries style version 1 only
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| is {found} | the version found | 2.1, `compile` | 13 |
| version 1 only | what a bundle carries | the same; ADR-017 Amendment 1 item 7 | 13 |

**S10**, the detail in the unchanged frame

```
a line width of {value} is outside the range 1 to 64 pixels
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| {value} | the value | 2.3, `prepare` | 5 |
| 1 to 64 pixels | the range | 3.1 | 5 |

**S11**, the detail in the unchanged frame

```
a line width is recorded only for a line layer, and this layer's geometry is {geometry}
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| only for a line layer | as ruled | J12 | 4 |
| {geometry} | the layer's geometry | `Dataset::geometry_encoding()` | 4 for the refusal; no test for the name |

**S12**

```
The header of these unsaved changes could not be updated, so they were not recovered. They are offered again. {detail}
```

`{detail}` names the check or the call that failed.

| Clause | Fact | Place | Test |
|---|---|---|---|
| could not be updated | as ruled | J13, both halves | no test (J28) |
| not recovered | as ruled | J13 | no test |
| offered again | as ruled | J13; the entry stays in the offer after a refusal, `RecoveryOffer.tsx`, `recover` | no test |
| {detail} | which call failed | J13 | no test |

**S13**, item 37 whole

```
37. **A line layer has one width, in pixels, and a published bundle does not carry it.**
    A line is drawn 2 CSS pixels wide unless another width, from 1 to 64, is set with Line width in the Style tab. The width is the same at every zoom and for the whole layer. Lines have rounded joins and caps and take the style's fill colour and opacity. The width is saved with a project. No bundle carries it, because a line layer cannot be published. The Style tab shows the style as text; for a line at a width other than 2 pixels, that text is refused if you give it to `publish-bundle`. A style outline width above 0 draws a casing beneath the line, in the style's outline colour, as wide as the line plus twice the outline width. With a fill opacity below 1 the casing shows through the line, and where lines cross they are drawn darker. Each batch's casing is drawn beneath that batch's lines, so where lines from two batches cross, a later batch's casing can draw over an earlier batch's line. The style text says polygon for a line at 2 pixels and line at any other width.
```

Kept word for word: the sentence that begins "With a fill opacity below 1" and the one that begins "Each batch's casing". The heading and every other sentence change.

| Clause | Fact | Place | Test |
|---|---|---|---|
| 2 by default, 1 to 64 | as ruled | 2.1, 2.5 | `LW-P1`, `LW-D3` |
| same at every zoom, whole layer | as ruled | 2.5, pixel units; 3.1 | T1 by eye; no test |
| saved with a project | C3 | 3.2 | `LW-S1`, `LW-A3`, E7 |
| no bundle; a line cannot be published | as ruled | D-14 | existing; 13 |
| the text is refused by `publish-bundle` | S8's point | 2.1, `compile` | 13 |
| casing width | kept in meaning | 2.5 | `LW-B1` |
| polygon at 2, line otherwise | 3.2 | 3.2 | `LW-D1` |

**S14**, item 35 whole

```
35. **Points are drawn as fixed-radius symbols, styled with the polygon style's fill and outline.**
    A point is drawn as a circle with a radius of 4 CSS pixels at every zoom. The radius is a fixed constant of the shell: the style panel cannot change it. The style format has a place for a point's radius, but the app does not write it. The style's fill colour and opacity fill the circle, and a style outline width above 0 gives it an outline in the style's outline colour and width. The style the app writes for a point layer still says polygon.
```

Kept word for word: the heading, the first sentence, and the sentence that begins "The style's fill colour and opacity".

| Clause | Fact | Place | Test |
|---|---|---|---|
| fixed, no control | as ruled | 2.5, `POINT_RADIUS_PX` stays 4 | `LW-P1`; existing |
| a place the app does not write | as ruled | 3.1, J18 | 1, `LW-D1` |
| still says polygon | 3.2 | 3.2 | `LW-D1` |

**S15**, a new item at the next free number

```
**An older version of the app does not open a project whose line layer has a width other than 2 pixels, and it cannot recover changes this version leaves after a crash.**
    Here an older version is one from before Line width was added to the Style tab. It refuses to open such a project, does not save over it, and leaves its file unchanged. Projects of polygons, of points, and of lines at 2 pixels still open there. To open such a project there, open it in this version, set Line width to 2 and save it again. After a crash of this version, an older version that offers unsaved changes back offers only Discard for them, whatever the changes are. Discard removes them from this computer.
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| refuses, no save over, unchanged | as ruled | 4, "Main before", version 2 project | run R1, for the v0.2 candidate; by reading for main |
| the others still open | as ruled | 3.2; P1, P2 | `LW-D1`, E9 |
| set to 2 and save again | as ruled | 3.2 | 11, E9 |
| only Discard, whatever they are | as ruled | 4; the header alone decides | by reading; no test |
| Discard removes them | as ruled | `RecoveryOffer.tsx`, `discardEntry` | existing |

**KNOWN-LIMITATIONS item 65**, its last two sentences

```
A feature in a batch the map keeps without the chosen column (item 51) draws as Other, whatever its value, until that batch is replaced. Opening a file ends Colour by: the map is drawn in the one fill colour again, and that colour, the fill opacity, the outline colour, the outline width and the line width are kept.
```

The first sentence is kept word for word, and so is all before it. The second gains the line width only.

| Clause | Fact | Place | Test |
|---|---|---|---|
| the line width is kept | as ruled | 2.5, Carry-over | `LW-A4` in part (the width is held, and not written, on a polygon) |

**S16**, the rows of the new Part; `{P}` is its letter. File: `line-l1.parquet` (Part T's L-1).

```
| # | Step | Expected outcome |
|---|---|---|
| {P}1 | Open L-1 and note the view. Open the Style tab and its Style disclosure. | Line width is shown, at 2 px. The map has not moved. |
| {P}2 | Drag Line width to 10 and let go. | The lines widen while you drag and stay at 10 px. The text at the bottom of the panel now says `"geometry":"line"`. |
| {P}3 | Set Line width to 20. Select a line, then inspect the same line. | The highlight is a band slightly wider than the line, and it covers the line's own colour. Record whether you can still tell the selected line from the others. |
| {P}4 | Clear the selection. Set Outline width to 3, then change Line width to 5 and back to 20. | An outline shows on both sides of each line. Outline width stays 3 while the line changes. |
| {P}5 | With Outline width at 3, set Line width to 1, 2, 5, 20 and 64 in turn. | Each line is drawn at that width with its outline. Record how the joins and the ends look at 1 and at 64, and whether the range suits you. |
| {P}6 | Set Line width to 10, save the project, close the app, start it and open the project. | Line width is 10 px, and the lines are drawn so. |
| {P}7 | Open L-1 again as a file, set Line width to 6, end the app as a crash as Part AI does, start it again and choose Recover. | L-1 opens with Line width at 6 px. |
| {P}8 | Choose Reset to default. | Line width is 2 px again, with the other values at their defaults. |
| {P}9 | Open a polygon file, then a point file. | Neither shows Line width. |
```

| Row | Place | Test |
|---|---|---|
| 1 | 2.5; 9.3 | `LW-P1`, E1 |
| 2 | 2.5; 3.2 | `LW-P2`, `LW-D1`, E3 |
| 3 | 1.1; 2.5, `highlightLayers.ts` | `LW-H1`; the look: no test |
| 4 | C2 | `LW-B1`, E4 |
| 5 | run R5 | by eye |
| 6, 7 | C3, C5 | E7, E8 |
| 8 | 2.5, `handleReset` | `LW-P3` |
| 9 | C6 | `LW-P1`, E10 |

**S17**, under Part T's result log

```
**Dated note, {date} (the Line width control; appended under this result log, not edited into T1 or T4).** What T1 and T4 observe is true while Line width is 2 px, its default. At another width the lines are drawn at that width, and the outline of T4 is the line's width plus twice the outline width. T4 gives as its reason that the style document has no line geometry yet. That no longer holds: the text at the bottom of the panel says `"geometry":"polygon"` for a line at 2 px and `"geometry":"line"` at any other width.
```

| Clause | Fact | Place | Test |
|---|---|---|---|
| true at 2 px | as ruled | 2.5, 3.2 | `LW-B1`, `LW-D1` |
| at another width | as ruled | 2.5 | `LW-B1` |
| the reason no longer holds | as ruled | 3.1, 3.2 | `LW-D1` |

# Contradictions, and what closes them

I read the joined form once from first line to last.

| Matter | State |
|---|---|
| What is on disk after a refused recovery (2.3, 4, 5.1, 8) | A failed check: the record and its twins as they were. A failed write: history cut, header old or new, twins gone, offered again. J13, J21, J28 and J39 agree. Section 4 needs no change |
| E8 ends with the app stopped; E9 went on in it | Closed by J32 |
| The authority row for S15 says nothing is lost; S15 may not say it | Closed by J2 |
| Tests each claim names | C4 still names E9, C5 E8, C8 tests 8 and 9: all hold after J21, J31, J32 |
| Tests each mutation names | R-7 reddens 8 and 9 (after J21); R-13 reddens 1 and 12 (after J10, J22). The rest are unchanged |
| Documents of 10.2 against section 8 | S13 to S17, item 65 and item 76's comment are in both (J39, J45) |
| Stop S-3 on tests that must change | Closed by J24 to J26 |
| Stop S-6 speaks of a form gate | It did not fire. J43 gives the rule for the build gates |
| `pickResolution.ts` is also several-features' | Closed by J7 |

None is left open in the form. The one left in a user's text is point 1 below.

# What the reviewer should read narrowly

- **J13**: the two halves and the clause on the twins.
- **J25**: the whole result of `readStyleDocument`.
- **J31 and J32**: that the offer at the start holds the change, that the record found holds the one step, and that E9 can follow.
- **J9**: the eight texts against `style.rs`.
- **J36, J37**: the sums.
- **J39**: the five fences against the ruling's hashes; no fact of item 6 dropped.
- **J43**: its last paragraph; its last sentence is mine, carried over from the form's own rule.
- **J44**: the rule for a number already taken; the stop is mine.
- **Proposed strings**: S7 texts 2 and 6, S12, S15.

# Points for the advisor

1. **S9 beside O-18.** A project with a line width and a Colour by can be re-linked to a polygon or point file without that column. Both notices then show. Each says "The rest of the saved style was applied." (`project/reopenNotices.ts` for O-18, the ruling for S9), and with two things left out neither is exact. Ordinary use reaches this. O-18's words are the human's by that file's comment. If S9 is to be exact alone, possible words are:
```
The saved line width was not applied because this layer is not a line layer. If you save now, the style shown will replace the saved style.
```
   O-18's sentence would still be inexact in that case. Whether the human is asked, or a comment names the case, is yours.
2. **No test holds S2's condition or S3's place.** One more case in `LW-P1` could hold both. I have not added it.
3. **J32 and J7 come from neither gate.** J32 is needed once E8 ends with a stop.
4. **The amendments name each other by number.** If a number is taken first, the fences' texts change. J44 therefore stops the worker instead of letting them renumber.
5. **The two limits of item 7 are in the form and on nodes, not in KNOWN-LIMITATIONS.** I propose no item, since the ruling orders none.
6. **S15 on main before.** Run R1 covers the v0.2 candidate only. What main does today rests on reading.

# Files read

In D:/wt-data/width-join-1222/a, whole: form-width.md, adv-41.md, gate-architect.md, gate-reviewer.md, side-by-side.md, adv-39.md, adv-22.md, adv-06.md, adv-29.md. By search only: form-sf.md.

In D:/wt/read-main-bdda7907, whole: `renderer/src/style.rs`; `kernel/src/recovery.rs`; `kernel/tests/recovery_crash.rs`; in `frontends/shell/src`: `style/document.ts`, `style/StylePanel.tsx`, `project/openProject.ts`, `project/reopenNotices.ts`, `project/RecoveryOffer.tsx`, `canvas/highlightLayers.ts`.

In part or by search: `kernel/src/session_history.rs`, `kernel/src/project/mod.rs`, `kernel/tests/recovery.rs`, `engine/src` (geometry encodings), `renderer/style-ts/src/style.ts`, `protocol/skp/src/v0/error.rs`, `protocol/skp/src/v0/mod.rs`, `App.tsx`, `canvas/buildLayers.ts`, `style/document.test.ts`, `workspace/workspaceState.test.ts`, `e2e/recording.mjs`, `e2e/recover.mjs`, KNOWN-LIMITATIONS.md (items 34 to 41, 43, 64 to 66, 70, 76, 88, 90 and 105 among them), MANUAL-WALKTHROUGH.md (Parts T and AI, headings).

# What I did not read

draft-width.md and reuse.txt; form-sf.md beyond searches; pull request 466 and the merged several-features code; the ADR files themselves (the amendments were checked against the joined form and the ruling, not against the rest of each ADR); docs/09; `SKP-V0.md`'s sections 10 to 14, whose section numbers in J45 are the gates'.

# Departures from the brief

- The two node ids of J8 were looked up in the main checkout's governance/PLAN.yaml and governance/CUSTODIAN-QUEUE.md, outside the named checkout.
- draft-width.md was given as an input and not opened: choice 9 compares fences and pairs, and both stand in adv-41.md and the gate reports.
- Eleven pairs answer to no gate's pair; each names its source.
- That each OLD stands once, that no line is in two pairs, and that the ruled strings are byte for byte are by my reading. The custodian's script should check all three.
- J44 names ADR-022's and ADR-036's files by their folder, because I did not look up the full names.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's joined list of both form gates' corrections, as it arrived, its lines without the two-space indent the message frame adds (59670 bytes, sha256 7cfa4d04a65477f3da851dd57a925c100ca38d189f569e368983ac0b81accb2c). The custodian's script applied its 45 pairs to the gated text: each old block stands there once, and no line is in two pairs. The joined text is 58326 bytes, sha256 ce55e1bd45abc438c9a95a266a775de25d79ecc6dabd7285401c77919d54bebf. S1, S2, S3 and S9 stand in it as the ruling's fences give them, by the same kind of script. The strings it proposes are proposals: the advisor fences them after the reviewer's narrow read.*
