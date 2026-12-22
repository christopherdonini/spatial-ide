VERDICT: PASS WITH NOTES — line width control, form gate, architect: blocking 4; corrections 25 (20 A, 5 W); constitution kept; ADR clauses changed without an amendment 0; amendment clauses untrue 1; crash record safe; claims without a test 0; a new ADR none; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-width.md, 45123 bytes, sha256 9d4bee61... (I cannot hash; I took the custodian's word for it), against `main` @ bdda7907416ef8874230cef80e1da09614a70425, read in D:/wt/read-main-bdda7907. All code paths below are under that root.

**Every test or mutation outcome in this report is a PREDICTION. I ran nothing; everything is by reading.**

REPORT PATH: state/consults/gates/2026-12-22-the-line-width-control-form-gate-architect.md

# What blocks

All four are carried by pairs. None needs a redesign.

1. **Correctness, A5.** Section 2.3 says a failed header check "changes nothing". It stands after `cut`, which has already shortened the file, and in `adopt_bound` after `remove_twins`. The check must come first and the write after.
2. **Evidence, A11.** The one reason the point branch exists (ADV-2026-12-22-39 item 2, point 7) is that a project with a point's radius opens here with a notice instead of being refused whole. No test opens such a project file at the kernel.
3. **Evidence, A12.** Two existing checks must change and section 5.3 does not allow it, so stop S-3 would fire:
   - `kernel/src/session_history.rs`, unit test `recover_refuses_a_line_out_of_declared_order_or_off_canonical_spelling`: it builds `header(3)` with an unregistered action and expects it kept.
   - `frontends/shell/e2e/recording.mjs`: it throws unless the header's `actions` is 2. The form runs this suite as an unchanged regression.
4. **Evidence, A13.** The same gap in the shell. `canvas/recentreBudget.property.test.ts` has a typed `ResolvedDrawParams` literal; `canvas/WorkingCanvas.test.ts` expects whole `ResolvedDrawParams` objects; the `readStyleDocument` tests in `style/document.test.ts` need the kind and the new "left out" member.

# The parts

**1. The constitution.** Kept.
- docs/01 principle 1 (typed artifacts), 3 and "Plain text everywhere": the width is in the diffable style document and the step record. Kept.
- Principle 4: the edit is a `record_step` the action console shows. Kept.
- Principle 7 and "Never block the canvas": a rebuild from held batches, no query. The form makes no speed claim. Kept.
- "Auditable beyond revertible" and ADR-006: a workspace mutation, never called undoable. Kept.
- docs/02: the format and its default are the renderer's; the record, header, mark and project file are the kernel's; the control is the shell's. The shell choosing between version 1 and 2 is a project writer's rule stated by ADR-022, not a second format rule. The vector's shell rows hold it. No part decides for another module.
- docs/06 and docs/08: nothing contradicted. ADR-011 binds nothing and is not cited by the form.

**2. The three decisions.**

| Clause | State |
|---|---|
| ADR-017 section 3 (a reader refuses a version it does not implement) | kept |
| ADR-017 section 5a (version 1 document) | document kept; version 2 added by Amendment 1 |
| ADR-017 sections 2, 5, 14, 15 (numbers, manifest, reader, publish) | kept: `compile` admits version 1 only, so the constant in the manifest stays right |
| ADR-022 decision 1 (the single model) | changed by proposed Amendment 3 item 1 |
| ADR-022 decision 2 (exactly two implementations) | kept: the new module is in the same package |
| ADR-022 decision 3 (one canonicalizer) and 4 (frontends hold plumbing) | kept |
| ADR-022 Amendments 1 and 2 (the persistence grants) | extended by Amendment 3 item 6 |
| ADR-036 section 3 (versions, `actions`) | a new action raises `actions` alone: kept. The project file's `version` staying 1 departs from its general rule: changed by Amendment 5 item 4, which should say so (W4) |
| ADR-036 section 6 (steps, registry) | extended by items 1 and 2 |
| ADR-036 section 9 (session history) and Amendment 1 item 5 | extended by item 3 |
| ADR-036 Amendments 2 to 4 and the note of 2026-12-10 | kept: twins, clearing and binding do not read the raised value |

Changed without an amendment: none.

**3. The amendments' texts.** One clause is untrue: ADR-022 Amendment 3's Consequences say of a version 2 style that "its geometry is refused there already". A polygon file with a hand-given version 2 style is not refused by its geometry; test 13 is that case (W3).

True, but reaching further than needed:
- ADR-017 item 6 joins two things: what version 1 means, and what a new line starts with (W1).
- ADR-022 item 1 would bind a later bundle's writer to version 1 for a 2 px line. B3 should be free (W2).

Two further limits are acceptable and should be known. Refusing `"polygon"` under version 2 means a later polygon feature needs version 3. Item 7 ties `bundle_version` 1 to style version 1, so B3 needs an amendment, which it needs for its geometry anyway. Item 5's casing formula and the point meaning are true of `canvas/buildLayers.ts`.

**4. 2 pixels as a meaning.** Right. Every line project already saved holds version 1 and was drawn at 2 px, so any other reading would change saved pictures. If the app's default changed later, old files owe nothing. A new line at the new width would be written as version 2, and the one constant would have to be split: "what version 1 means" stays 2, "what a new line starts with" moves. Held once per language: `style.rs` in Rust, `style-sized.ts` in TypeScript, pinned by the vector. `LINE_WIDTH_PX` goes, but the doc comment of `LINE_PICK_RADIUS_PX` in `canvas/pickResolution.ts` still names it and the file is in no list (A7).

**5. A version that depends on a value.** No fault found. Nothing compares or hashes a project's style version. `differs` compares meanings. A save reads the existing file only for its identity and its lineage. The one visible effect is that an older build opens the same project after one save and not after another; S15 must say this.

**6. The crash record.** Safe by reading, and allowed. ADR-036 section 9 has the history appended as the user works and forbids no header change; Amendment 1 item 5 is a precedent; Amendment 5 item 3 states this one.
- Killed before `cut`: as today.
- Killed between `cut` and the raise: `actions` 2, kept steps whole, offered again.
- Killed during the raise: every byte written equals the old one but one digit, so the file holds the old or the new header. Both are readable.
- Killed after it: `actions` 3, offered by this build. If `push` refuses after the raise, the same.
- `judge` and `clearable` compare with this build's `ACTIONS`, so at no instant is the record offered wrongly or removed.
- An older build keeps it, offers Discard only, and never clears it unasked.

A power cut is not claimed, rightly. Test 9 should assert the header value 3 itself; otherwise R-7 may not redden it (A5's last sentence).

**7. docs/04 and the protocol.** The action is one more value of a tagged, closed set. Bounds and unit are checked in the kernel. docs/04 has no numbered rule 3; I judged by its Rule zero and guardrails, and both are kept: one API, logged, the same transactional path. Two gaps: the refusal's `property` value for the new action is not named (A4), and SKP-V0 14.3 describes the cut's failure states and is missing from the list (A18). The reply can hold six steps; `client.ts` validates no count, so nothing breaks. The number's lateness is no risk beyond another piece moving it first, which section 7.3 covers.

**8. The seams.**

| Seam | Interface on the other side | Held |
|---|---|---|
| Shell document and kernel | `style::parse` through `style_document`, canonical form | test 1, `LW-D1`, E6 |
| Shell step and kernel | `StepIntent`, tagged by `action`, unknown fields denied | test 14, `LW-A1`, E7 |
| Reply and shell | `RecoverSessionResponse.steps`; `handleRecovered` reduces by action name | `LW-A2`, E8 |
| Project file and mark | `Reached` and `differs` | tests 10, 11 |
| Reopen reply and shell | `reopenApply(reopened, columns)`; the kind comes from the open's description | `LW-O1`, `LW-A3`, E7 |

No seam is written to an imagined interface. Meeting places with pull request 466 and several-features are as section 0.4 tells them, by the papers; neither is in this checkout. Several-features names this control only as out of scope. Wider lines put more features under one pointer, but no limit of that piece changes. One consumer is missing from D-2: `style_attributes` in `frontends/shell/src-tauri/src/publish.rs` also calls `parse`. It would now read a version 2 document, and `compile` refuses it afterwards, so nothing is written.

**9. The tests.** C1 to C9 each have a test predicted to go red. What no test holds:
- S12's failure path (A15 declares it).
- A kill between `cut` and the raise: by reading only.
- The point document at the kernel, until A11.

Section 5.3 leaves no guard weaker: each change moves an "unknown" value up by one and keeps the assertion.

**10. What it leaves behind.**
- B3 lifts `compile`'s refusal, and must take the manifest's style version from the document, not from `STYLE_VERSION`.
- A radius control needs a fourth action and a stated meaning (4 px) of version 1 on a point. The grammar is ready.
- A width by category needs version 3: a size is a literal only.
- Several layers: the document has one `layer`. This piece makes that neither better nor worse.
- A lineage writer must write `actions` at or above every action it holds.
- At ten actions the equal-length rule fails; the compile-time assertion says so in time.
- No shape here is wrong for any of these.

**11. The strings.** See the table below. One place is missing: KNOWN-LIMITATIONS item 65 lists what is kept when another file opens and omits the line width (A16). None must be the human's before the merge. S13 and S14 change drafts the human read at the sitting and judged honest, so the day's entry should show them.

**12. The three rules of 2026-12-17.** Rule 1: not touched. Rule 2: kept by design; no wheel handler is added and a range control changes by drag or key. Since a range has no closed state, the step should also turn the wheel with the control focused (A14). Rule 3: kept by design; the tab touches no camera.

**13. Posture.** Below.

**14. ADRs.** No new ADR. No other decision's text becomes untrue: ADR-028's only mention is of outline width, and ADR-010 is not touched. docs/02's index lines for the three decisions list their amendments and will be behind; a dated line there is documentation. `renderer/README.md` describes style v0 only and could take one line.

# In so many words

## The three matters of posture

What changes in value or shape: `record_step`'s `intent` gains one action with one number from 1 to 64; `recover_session`'s `steps` may hold six kept values, not five; the project file's `workspace.style` may be version 1 or 2; the session history's header has `actions` 3 and may hold lines of the new action. No command, member, code, stream or `capabilities/` file is added.

- (a) Anything docs/09 covers: **changes nothing.**
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- (c) What the page may call, its commands or capabilities/: **changes nothing.**

How the action differs from P-A's member: P-A's makes an existing command do a new kind of read and return new facts. The new action makes an existing command store one more number the user chose, beside the four it already stores, under the same class. It reads no data, and its reply is the same empty object. In form both widen what a request may hold; in effect only P-A's widens what the page can learn.

## A line left at the default width

It is saved as a version 1 document, byte for byte as today. `LW-D1` holds it (deep-equal to `toStyleDocument`'s result), with `LW-S1` for the save, test 11 for the kernel and E9 in the app. Existing version 1 canonical tests hold the bytes. Prediction P2 states it for the whole project file.

## Which saved projects an older build no longer opens

Only a project of a line layer saved with a width other than 2 px. The older build refuses the whole project and will not save over it; the file is unchanged. Polygon and point projects, and lines at 2 px, still open there. Separately, no crash record this build leaves can be recovered there, whatever its steps are. S15's purpose covers both. It must also carry two facts: saving again at 2 px makes the project openable there again, and pressing Discard there does lose the crash record. "Nothing is lost" without the second would be untrue.

## The seventeen strings

| | Place | Purpose and facts it may state | Whose words now |
|---|---|---|---|
| S1 | Style tab | Label; unit is screen pixels | new |
| S2 | Style tab, colour by category on | One width for the whole layer | new |
| S3 | Style tab | Line width is the line; outline width is what shows on each side of it | new |
| S4 | `style.rs`, version refusal | The version found; versions 1 and 2 are known | code text, no wording record |
| S5 | `style.rs`, geometry | Version 2 is for `line` and `point`; `polygon` is version 1's | code text, no wording record |
| S6 | `style.rs`, size | The member, 1 to 64, a plain number, no match | new |
| S7 | `style.rs`, every "v0" sentence version 2 can reach | The construct is not in the format; no version named wrongly | code text, no wording record |
| S8 | Publish refusal | The document's version; a bundle carries version 1. An engine fact only | new |
| S9 | Reopen notice | The saved width was not applied, since the layer is not a line; the other four were | new |
| S10 | `record_step` | The value and the range | new |
| S11 | `record_step` | The dataset's geometry is not a line | new |
| S12 | Recover refusal | The record's header could not be updated; it was not recovered; which call failed. Not that nothing changed | new; the present cut text is a marked placeholder |
| S13 | KNOWN-LIMITATIONS 37 | 1 to 64, 2 by default, same at every zoom; not in a bundle. Keep: casings show through and overlap across batches | a draft, read by the human and judged honest; not the human's words |
| S14 | KNOWN-LIMITATIONS 35 | Radius still fixed at 4 px, no control; the format has a place for it that the app does not write | the same as S13 |
| S15 | KNOWN-LIMITATIONS, new item | As the section above | new |
| S16 | Walkthrough, new Part | Rows and expected outcomes; one row looks at a selected and inspected wide line | new |
| S17 | Walkthrough, note on T1 and T4 | True at the default; T4's stated reason, that the style document has no line geometry yet, no longer holds | the note is new; the rows stay |

Item 65 (missing from the form): its last two sentences are the advisor's words, by its own comment. Item 4: main paragraph the human's; unchanged and still true. Item 76: the advisor's; text still true.

## Publish and export

Nothing a publish or an export from the app sends, writes or says changes: the panel builds its style with `toStyleDocument`, and no such document reaches a changed sentence. The one new refusal is S8's. To be exact: a style file given by hand to `publish-bundle --style` can also reach the reworded sentences S4 to S7. So "but the one refusal's words" is true for the app and not quite for the hand-given file (A2). An ordinary way to such a file exists: the Style tab shows the document as text, and a comment in `StylePanel.tsx` names copying it to that command.

## The point branch

At the reader it is held from a hand-made document: the vector's admitted point row (tests 1, 2, `LW-D2`) and `LW-D4`. At the project file it is not held until A11. Nothing in the app writes a point document: `LW-D1` holds that every kind but a line writes version 1.

# The pairs against form-width.md

**A1** — Authority, after the row for item 9. NOT BLOCKING
OLD
```
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
```
NEW
```
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
| ADV-2026-12-22-39, item 2 | The three amendments are accepted by the advisor's ruling under the delegation, resting on T4 (point 6). The reader refuses an action above the file's own count (point 3). The point form is read though nothing writes it (point 7) | Sections 10.1, 2.3 and 3.1 |
| the same, items 3 and 4 | What each gate says in so many words. The seventeen strings are the advisor's | Sections 8 and 9.2 |
```

**A2** — Authority, item 7. NOT BLOCKING
OLD
```
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2 |
```
NEW
```
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2. A style file given by hand to `publish-bundle --style` can also meet the changed words of S4 to S7; nothing the app sends can |
```

**A3** — 2.1, the sentences. NOT BLOCKING
OLD
```
- The two sentences that say "style v0" and the version refusal change their words: S4 to S7.
```
NEW
```
- The version refusal and every message that names v0 and that a version 2 document can reach change their words: S4 to S7. By reading, v0 is named in `UnknownKey` (two forms), `MatchColumnTypeInadmissible`, the geometry mismatch of `parse`, the `when` mismatch of `parse_match`, `MissingKey`, `BadColor` and `MoreThanOneMatch`. The worker lists them again before the strings are placed.
```

**A4** — 2.3, `prepare`. NOT BLOCKING
OLD
```
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
```
NEW
```
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`; this check comes before the value's. The refusal's `property` is `lineWidth` in both cases. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
```

**A5** — 2.3, the header. BLOCKING
OLD
```
- A new step after `cut` and before `push`, in both `adopt_new` and `adopt_bound`. It reads the header line through the locked handle. If `actions` is below `ACTIONS`, it writes the header again at offset 0 with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, and has **the same byte length**; otherwise it refuses with `skp.session_history_unwritable` and changes nothing. Then it flushes and seeks to the end. The text of a failure is S12, because the present text speaks of the cut.
```
NEW
```
- A new step in both `adopt_new` and `adopt_bound`, in two halves. **Before `cut`, and in `adopt_bound` before `remove_twins`:** it reads the header line through the locked handle and, if `actions` is below `ACTIONS`, makes the new line. It requires that the new line is canonical, is accepted by the reader, has **the same byte length**, and differs from the old one in the `actions` value only; otherwise it refuses with `skp.session_history_unwritable`, and the history's bytes and its twins are as they were. **After `cut` and before `push`:** it writes that line at offset 0, flushes and seeks to the end. If this fails, the record is not recovered, the history is already cut to its kept steps, and its header is the old or the new one; either is offered again. The text of both failures is S12, because the present text speaks of the cut. The doc comments that say what a recovery changes are corrected. Test 9 asserts that the header it finds has `actions` 3.
```

**A6** — 0.2, H-3. NOT BLOCKING
OLD
```
| H-3 | One write of one digit at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a killed process. A power cut is not claimed |
```
NEW
```
| H-3 | One write of the header line, equal to the old one but for one digit, at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a process killed after the write. A kill before or during it is argued by reading, not run. A power cut is not claimed |
```

**A7** — 2.5, the last row of the table. NOT BLOCKING
OLD
```
| `canvas/WorkingCanvas.tsx` | `drawParamsFor` carries the width; the highlight call is given it |
```
NEW
```
| `canvas/WorkingCanvas.tsx` | `drawParamsFor` carries the width; the highlight call is given it |
| `canvas/pickResolution.ts` | The doc comment of `LINE_PICK_RADIUS_PX` only: it names `LINE_WIDTH_PX` and a line of 2 pixels. The radius does not change |
```

**A8** — 2.5, Carry-over. NOT BLOCKING
OLD
```
**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document.
```
NEW
```
**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document. Where the saved width is left out, or the saved style cannot be displayed, the held width becomes the default, never the width held before.
```

**A9** — 3.1, the point form. NOT BLOCKING
OLD
```
No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version.
```
NEW
```
No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version. ADV-2026-12-22-39, item 2, point 7, makes it the exception to the caller rule (paraphrase): a project a later build saves with a point's radius opens in this build with a notice and is not refused whole.
```

**A10** — 3.3, version 2 point. NOT BLOCKING
OLD
```
| version 2 point | any | Written by hand only. The existing "saved style cannot be displayed" path, nothing applied |
```
NEW
```
| version 2 point | any | Written by hand, or by a later build. The project opens. The existing "saved style cannot be displayed" path: the saved style is not applied, the default style is. A later save by this build writes that style as version 1, so the radius is then gone from the file |
```

**A11** — 5.1, test 12. BLOCKING
OLD
```
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member | red |
```
NEW
```
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member. Then a project file of a point dataset holding a hand-made version 2 point document: it opens, the reply's style member is that document, and the file's bytes do not change | red |
```

**A12** — 5.3, the unit test. BLOCKING
OLD
```
| "an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise", `kernel/src/session_history.rs` | `actions` 3 becomes 4 |
```
NEW
```
| "an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise", `kernel/src/session_history.rs` | `actions` 3 becomes 4 |
| "recover_refuses_a_line_out_of_declared_order_or_off_canonical_spelling", same file | Its `header(3)` becomes `header(4)` |
| `frontends/shell/e2e/recording.mjs`: the check of the header and its message | `actions` 2 becomes 3, in both |
```

**A13** — 5.3, the shell's literals. BLOCKING
OLD
```
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX` and `ResolvedDrawParams` literals | The constant's new home; `lineWidth` added. Every expected number stays |
```
NEW
```
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `style/document.test.ts`: calls of `readStyleDocument` and their whole results | The layer's kind, a polygon; the new "left out" member, saying no |
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX` and `ResolvedDrawParams` literals | The constant's new home; `lineWidth` added. Every expected number stays |
| Whole `ResolvedDrawParams` objects, given or expected: `canvas/WorkingCanvas.test.ts`, `canvas/recentreBudget.property.test.ts`, `canvas/buildLayers.test.ts` | `lineWidth: 2` added |
```

**A14** — 6.1, step E5. NOT BLOCKING
OLD
```
| E5 | Turns the wheel over the closed control, over the panel, up and down | The width, the outline width and the view unchanged |
```
NEW
```
| E5 | Turns the wheel up and down over the control, first without focus and then with it, and over the panel | The width, the outline width and the view unchanged |
```

**A15** — 5.4, the last Rust mutation and the declared ones. NOT BLOCKING
OLD
```
| R-12 | The wire name is `style.set_line_width` | 14 |
```
NEW
```
| R-12 | The wire name is `style.set_line_width` | 14 |
| R-13 | `parse` refuses `"point"` under version 2 | 1, 12 |
```
OLD
```
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name.
```
NEW
```
**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name. **Declared without a test:** the refusal S12, in both its halves, since no input a user can make reaches the first and the second needs a failing disk; both are read by the merge gates.
```

**A16** — 8, whose wording. NOT BLOCKING
OLD
```
| 35 | A draft for the human's sight, not the human's words | S14 |
| 37 | A draft for the human's sight, not the human's words | S13, whole |
```
NEW
```
| 35 | A draft for the human's sight, not the human's words. The human read it at the sitting (2026-12-06, block vi) and judged it honest | S14 |
| 37 | The same | S13, whole |
| 65 | Its last two sentences are the advisor's, by its comment | It lists what is kept when another file is opened, and the line width is kept too. The advisor gives the words in the same fence as S13 to S15 |
```

**A17** — 8, S7 and S17. NOT BLOCKING
OLD
```
| S7 | the same | The two present sentences that say "style v0" |
```
NEW
```
| S7 | the same | Every present sentence that names v0 and that a version 2 document can reach (section 2.1) |
```
OLD
```
| S17 | Walkthrough | A dated note at T1 and T4: true at the default width |
```
NEW
```
| S17 | Walkthrough | A dated note on T1 and T4: what they observe is true at the default width; the reason T4 gives, that the style document has no line geometry yet, no longer holds |
```

**A18** — 10.2, the three documents. NOT BLOCKING
OLD
```
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check; 10.4, the row of `skp.style_value_not_admitted`; 11.2 and 12.2, the style member; 14.2, the steps; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part: the control and the default; a wide line; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: they stay true at 2 px. The note S17 goes under the result log.
```
NEW
```
- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check and its place in the order; 10.4, the rows of `skp.style_value_not_admitted` and `skp.session_history_unwritable`; 11.2 and 12.2, the style member; 14.2, the steps; 14.3, the header's change, when it is made and what a failure leaves; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; item 65; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part: the control and the default; a wide line; a wide line that is selected and inspected; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: what they observe stays true at 2 px. The note S17 goes under the result log.
```

**A19** — 7.1, for A7. NOT BLOCKING
OLD
```
### 7.1 Product, 18 files
```
NEW
```
### 7.1 Product, 19 files
```
OLD
```
| `…/canvas/WorkingCanvas.tsx` | 10 |
| **Sum** | **513. Ceiling 620** |
```
NEW
```
| `…/canvas/WorkingCanvas.tsx` | 10 |
| `…/canvas/pickResolution.ts` | 2 |
| **Sum** | **515. Ceiling 620** |
```

**A20** — 7.2, for A11 to A13. NOT BLOCKING
OLD
```
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 40, `tests/publish.rs` 40, and unit tests 32 in product files | 387 |
```
NEW
```
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 55, `tests/publish.rs` 40, and unit tests 32 in product files | 402 |
```
OLD
```
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 486 |
| `e2e/line-width.mjs` 260, `package.json` 1, `e2e/README.md` 10 | 271 |
| **Sum of tests** | **1,407. Ceiling 1,700** |
```
NEW
```
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `recentreBudget.property` 1, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 487 |
| `e2e/line-width.mjs` 260, `e2e/recording.mjs` 2, `package.json` 1, `e2e/README.md` 10 | 273 |
| **Sum of tests** | **1,425. Ceiling 1,700** |
```
OLD
```
**47 files:** 18 product, 24 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only.
```
NEW
```
**50 files:** 19 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only.
```

# The pairs against draft-width.md

**W1** — ADR-017, item 6. NOT BLOCKING
OLD
```
6. Where a project applies a version-1 document to a line layer (ADR-022 Amendment 3), the line is
   2 CSS pixels wide. This is a meaning of the format. A change of it needs a new version.
```
NEW
```
6. Where a project applies a version-1 document to a line layer (ADR-022 Amendment 3), the line is
   2 CSS pixels wide. This is a meaning of version 1, and a change of it needs a new version. It
   does not fix the width an app gives a new line layer: a line of any other width is written with
   version 2.
```

**W2** — ADR-022, item 1. NOT BLOCKING
OLD
```
   1 and 2. A line layer whose width is not 2 CSS pixels is written with version 2. Every other
   layer is written with version 1: a polygon layer, a line layer at 2 pixels, and a point layer
   until a point radius can be set in the app.
```
NEW
```
   1 and 2. In the project file, a line layer whose width is not 2 CSS pixels is written with
   version 2. Every other layer is written there with version 1: a polygon layer, a line layer at
   2 pixels, and a point layer until a point radius can be set in the app. Which version a later
   bundle carries for a line is not decided here.
```

**W3** — ADR-022, the Consequences (the untrue clause). BLOCKING for that text, not for the form
OLD
```
2 is refused at a publish by name; its geometry is refused there already. An older build refuses a
```
NEW
```
2 is refused at a publish by name, whatever the data; a line or a point file is refused there
already, by its geometry. An older build refuses a
```

**W4** — ADR-036, item 4. NOT BLOCKING
OLD
```
   ADR-022 Amendment 3 item 1 says. The project file stays at `version` 1: the style document
   carries its own version, and a reader refuses one it does not implement.
```
NEW
```
   ADR-022 Amendment 3 item 1 says. The project file stays at `version` 1. This is an exception to
   section 3's general rule, for this member only: the style document carries its own version, and
   a reader refuses the project file when it does not implement that version.
```

**W5** — ADR-036, item 3, to agree with A5. NOT BLOCKING
OLD
```
   none of its step lines, is changed. If that cannot be done, the record is not continued.
```
NEW
```
   none of its step lines, is changed. Whether the new header can be written in the old one's place
   is checked before the record is changed at all. If it cannot, or if the write fails, the record
   is not continued.
```

# To the advisor

1. The four blocking pairs, and W3.
2. S7 covers about eight messages, not two (A3). The worker's list should be before you when you write it.
3. KNOWN-LIMITATIONS item 65 needs words beside S13 to S15.
4. S13 and S14 change drafts the human read and judged honest on 2026-12-06. I suggest the day's entry shows the new texts.
5. S15 must not say flatly that nothing is lost: Discard in the older build removes the crash record.
6. S8 or its document could say that the text shown in the Style tab for a line at another width cannot be given to `publish-bundle`.
7. A highlight on a very wide line is a solid band over the line and hides its colour. It is today's rule at a larger size; the added walkthrough row looks at it.
8. Rare and on the safe side: a recovered width step on data since replaced by a polygon withholds the saved-here mark. I suggest a source comment, no code.
9. On the open points I hold no other default otherwise than you ruled.

# To the human

Nothing before the code. All three posture matters are "changes nothing", so stop S-6 does not fire. After the merge: the walkthrough rows, R5 among them.

# Files read

In D:/wt-data/width-fgate-1222/a, whole: form-width.md, draft-width.md, adv-39.md, adv-22.md, adv-06.md, adv-29.md, form-sf.md, reuse.txt.

In D:/wt/read-main-bdda7907, whole: docs/01, 02, 04, 06, 09; ADR-006, 017, 022, 036; `renderer/src/style.rs`; `renderer/style-ts/src/style.ts`; in `frontends/shell/src`: `style/document.ts`, `style/StylePanel.tsx`, `workspace/viewTransitions.ts`, `canvas/buildLayers.ts`, `canvas/highlightLayers.ts`, `project/openProject.ts`, `project/saveProject.ts`; the human's answers of 2026-12-06, blocks iv and vi.

In part, by symbol or search: `kernel/src/recovery.rs`, `kernel/src/session_history.rs`, `kernel/src/project/mod.rs`, `kernel/src/project/file.rs`, `kernel/src/publish/`, `renderer/src/compiled.rs`, `protocol/skp/src/v0/commands.rs`, `protocol/skp/SKP-V0.md`, `frontends/shell/src-tauri/src/publish.rs`, `App.tsx`, `canvas/WorkingCanvas.tsx`, `canvas/pickResolution.ts`, `skp/client.ts`, `skp/types.ts`, `publish/PublishPanel.tsx`, `e2e/recording.mjs`, the tests section 5.3 names, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md Part T, QUICKSTART section 5, `renderer/README.md`, the directive of 2026-12-17.

# What I did not read

Pull request 466 and the merged several-features code (not in the checkout); the release branch; ADR-019, ADR-020 and ADR-028 beyond headings and searched lines, and ADR-011 beyond its status line; the content of `capabilities/default.json` (listed only); most kernel tests beyond searches; deck.gl's source, so the point stroke's exact placement is taken from its usual behaviour. I did not look for the reviewer's report.

# Departures from the brief

- docs/04 has no numbered rule 3; I judged by its Rule zero and guardrails.
- docs/06's file is named 06_Rendering.md.
- A15, A17, A19 and A20 each hold more than one OLD and NEW block under one number, because they change one matter in several places. Each OLD block is whole lines, and no line is in two pairs.
- W3 is marked blocking for the amendment's text only. The verdict's count of 4 is the form's: A5, A11, A12, A13.
- That each OLD stands exactly once is by my reading, not by a script. The custodian's script should check it, and the sums in A19 and A20.

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived, its lines without the two-space indent the message frame adds (36672 bytes, sha256 0e88104c23ca130608d79e91a4131c1ee5e0f7acc2912e7d5fc4aae429a438eb). The architect wrote no file. The twenty-five old and new blocks against the form, under twenty headings, and the five against the draft of the amendments apply to the gated bytes, each old text once, by the custodian's script; the sums they state are right by the same means.*
