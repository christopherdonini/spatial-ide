VERDICT: PASS WITH NOTES — the line reads the view shown, form gate, architect: blocking 2; corrections 9; keeping the area across a refill not sound; the second cost: orders 1 (one family), one pass at rest makes it true, recommended accept; false complete at rest found 0; ADR-028 note right; note clauses untrue 3; limitation clauses untrue 3; item 39's sentence true (it must stand directly after the exception's sentence, not last); posture (a) docs/09: changes nothing (b) data-plane admission: changes nothing (c) what the page may call: changes nothing

Reviewed: form-v1.md, the code at a7fdebe7b, documents at main 2245ef6b

Every outcome below is a PREDICTION. I read only; nothing was run.

REPORT PATH: state/consults/gates/2026-12-23-a-larger-window-the-line-reads-the-view-shown-form-gate-architect.md

# What blocks

Two texts, by their words only. The design, the code plan and the tests stand. Neither text is the human's wording: both are drafts for the advisor's fence. The exact words are in the pairs.

- **B1, the ADR-028 note (§2.8), pair A4.** Three clauses are not true in every case.
- **B2, the limitation (§2.9), pair A5.** Three clauses are not true in every case, and ordinary use reaches them.

With the pairs made, the form can be committed. No redesign and no second full gate is needed.

# 1. The rulings

**ADV-2026-12-23-33**

| Item | Read |
|---|---|
| 1, grade | Met. The figures in §0 and in R6's table (54, 38370, 31428, 38374, 72593, 34219) equal both run reports. The driver's sha256 equals the base report's. |
| 2, repair A | Met: no request, an existing sentence. |
| 3, no string changed, words judged | Met. §2.7 owes one plainer row (A9). |
| 4, exemption and declared cost | Met. The limitation's clause on the exemption claims too much (A5). |
| 5, five ways in, each with a test; display scale by observation | Met. The observation lacks a precondition (A8). |
| 6, item 39 and the refill | Met: not sound, so no code. |
| 7, what the form names | Met. The house heading is announced but not given (A3). |
| 8, order; 9, release branch | Met; the form leaves the branch alone. |

**ADV-2026-12-23-38**

- Items 1, 2, 5, 6 and 7 are met, by V7 with M7, A4 with M5, V18 with M19, and V6 with M12.
- Item 3: the form gives the second cost in the note and in the limitation's source comment, not in the limitation's text. A5 puts it there.
- Item 4: no code. The proposed sentence is outside the form, which is right.

**More than the rulings:** nothing beyond the points the second ruling already takes.

# 2. The constitution

- **docs/01 principle 7 and "Never block the canvas."** Kept. A resize costs range arithmetic. The one loop, over the last cover, runs at an inward crossing only, as every plan already does.
- **docs/01 principle 8 (no black boxes).** This is what the piece repairs.
- **docs/02.** The change stays in `frontends`. No wire, engine or renderer change.
- **ADR-006.** Class 1: nothing is written.
- **ADR-010 rule 5 (caches are derived state; staleness is signalled).** Served: the line stops claiming what was not asked for.
- **ADR-028.** A **note** is right, not an amendment or a new decision. The piece tightens what Amendment 2 (c) already promises, after its reopen condition (2) was met. It takes back no rule on the latch, the protection, the cover or eviction. The two notes of 2026-12-22 and the one of 2026-12-23 are the precedent.
- One fact is missing from the note: Amendment 3 says which set the completeness check reads. That check now reads the view shown as well. A4 adds it.
- **No decision is missing** from the form's list.

# 3. The design

- **Owner.** The session is right. It alone knows the last plan and what the first look delivered. The canvas stays unchanged and `App.tsx` stays between them, on two callbacks that already exist.
- **One place for the exemption.** Right. I checked each clause against its source:
  - *Clean and current:* a Cancel clears the look's handle, so its terminal is not current. Sound.
  - *Its rows are whole:* a look trimmed at the budget keeps an entry marked partial, even when every row was trimmed, because `addBatch` always creates the entry. A look evicted after it delivered has `untiledRowsSeen` above 0 and no complete entry. No exemption in either case. Sound.
  - *No row at all:* reached only when nothing was seen and nothing is held. Sound.
  - *Asked for no area:* needed. A refused Apply re-issues with the last viewport box (`applyFilter`).
- **A simpler shape exists; I do not ask for it.** The reader could call the canvas's existing `shownViewportBbox` live and store no `shownBox`. App's call would stay as the trigger. That would drop M12, M13 and the rule on who clears the box. The stored box is correct as drafted, and V6 and V17 hold it.

# 4. Is keeping the area last asked for across a refill sound?

**NOT SOUND.** I answered from the code before I opened the form. The breaking order:

1. The user moves a large map. The area last asked for is L.
2. The map is made smaller. L stays, since the smaller view lies inside it.
3. A new Colour by column refills. The tiles and `hasPlanned` are cleared. The clean end of the look plans only the small view.
4. The map grows back inside L. `viewportAfterResize` answers `within` and nothing is asked, though this generation never asked for the rest of L.

Shrinking the map during the refill's look gives the same. §2.6 finds the same order; we agree. A sound variant would keep the box this generation planned. It needs a canvas edit and adds requests, so it would be a piece of its own.

# 5. The second cost

**The orders: one family.** It needs a tile frame from before, so a file's first open never shows it.

1. With a file open, the user presses Apply or Clear or changes a filter card.
2. Before the first batch, the user pans or zooms out and waits about a tenth of a second. The wide view is planned.
3. The first batch fits the map. The fitted view is planned after its wait. Wide tiles that had already ended stay held; those still loading are cancelled.
4. At rest, the user enlarges the map a little, so that every added cell is one of the held tiles.

The sentence then says that some areas were not loaded, and none is missing. It needs a look that reached 10,000 rows, or another reason for no exemption. If even one added cell is not held, the sentence is true.

**How the user leaves it:** any small pan or zoom, or Zoom to layer. The plan covers the shown view, finds the tiles held, and the complete sentence comes. Making the map smaller again also does it.

**One pass over the tiles at rest would make the sentence true.**

| Question | Answer |
|---|---|
| Where it lives | In the session, in the branch of `shownViewIsPlanned` that answers no |
| What it reads | The cover of the shown box (`tileCoverForBbox`) and `isTileWhole` for each cell. A truncated cover answers no |
| What tells it the size is at rest | Nothing today. It needs a second `debounce` instance, cancelled at a stop, a reissue and an end of session |
| An existing wait | Not usable: its body plans, and it marks a change as pending |
| docs/01 principle 7 or a decision against it | None, for one bounded pass. §8 item 5 of the form would need rewording |
| Are the wide plan's tiles protected | No. Protection is the last plan's. At rest they leave only at a batch over the budget, a plan, a cascade or a reissue, and each of these sends a status again |
| The line between the resize and the pass | Either the cautious sentence, which then flips, or silence |
| A new false complete | None, if the pass is computed at each status and never stored. If its answer were stored, yes |
| Size, estimated | 10 to 20 product lines, 45 to 80 test lines, one mutation |

**Recommendation: ACCEPT, with the limitation's words.** The order is rare, it errs on the cautious side, and one small move leaves it. The pass would add a timer and a second reading of "whole" to a first-grade repair.

The condition is that the limitation's **text** says it, not only its source comment, because ordinary use can reach it. A5 does this.

# 6. The orders in time

| Order | Against the code | Result |
|---|---|---|
| A resize inside the fitted view's wait | The larger box is stored; the plan of the fitted box runs; the line is judged by both | Right (V6) |
| A drag | Each report clears the stored box; nothing is sent | Right |
| A resize inside a drag or its wait | Outside the area last asked for: reported. Inside it, passing the cover's edge: a waiting change, so a standing sentence is withdrawn | Right in §2.4. The note says otherwise (A4) |
| A Colour-by refill | `hasPlanned` is false, silent; then the next plan is judged by the newest box | Right |
| Apply with an area, after a refusal | No exemption, by `bbox === null` | Right (V7) |
| A Cancel | `hasPlanned` is false; the stopped sentence stands | Right (V12, V19) |
| A map with no size | Zero tells nothing. A fit at that moment gives a box of one pixel's shape | Cautious or silent |
| End of session | `viewShown` returns at once | Right (V14) |
| Growth while the first look runs | Stored; the clean end plans the live box | Right |

**A seventh way in: none found. False complete at rest: 0 found.** One row of §2.5 is broader than its label: A4's order also comes when a move's wait ends with no tile frame. The form says so in the text below the table.

# 7. The first-look guard, second half

Order by order without that half, the drafter is right: it is no longer needed for the truth of the complete sentence.

- **Move, fit, plan, a row cut outside, larger map.** Past the cover, the look's entry is partial, so there is no exemption. Inside the cover, the tile that owns the row brings it or is itself not whole. The reviewer's model of the first-look piece gives a variant in which a tile's batch fits the map. It ends the same way.
- **No size at the fit; inside the wait; a Cancel or a failed look.** As §2.11 says.

What else the half does: it raises the over-budget flag. That brings the over-budget sentence (S9), and it also holds back queued tiles while there is no headroom. So removing it changes more than a sentence. Nothing is removed here, and the form is right to leave it.

# 8. The other forms under way

- **The covering form of piece P-B, with Amendment 2.** The new cause falls in row 6 of its §2.6, whose sentence is the same constant. Its count and its limit fact may follow that sentence, as for any other cause in that row. A cut statement (row 4) and a failure (row 5) still come first.
  - Amendment 2's giving way is tied to a tile being asked for. A change of size asks for none, so a running statement is not cancelled by it and none is asked for.
  - The two do not contradict each other.
  - §2.10 omits three meeting points: that form also edits `App.tsx` by one member, adds its own ADR-028 note and adds its own known limitation (A7).
- **Several features under the pointer.** No string or status row is shared. The account is enough.
- **The click's answer.** §2.10 does not name it. It changes `App.tsx` at the `StudioLayout` call only. No status row is shared (A7).

# 9. The seams

- **Canvas to App to session:** A1 to A4 mount the real App, canvas and session, with streams scripted. M4 and M5 break each handler alone. R6 is the app itself. This is a test from the real shape.
- **Consumers in the piece:** `coverContains` is called by the session; `viewShown` is called by the two handlers in `App.tsx`. No member lands without a product caller.
- **Existing stand-ins.** Three App test files replace the session with an object that has no `viewShown` (`App.lateResult.test.tsx`, `App.recover.test.tsx`, `App.reopenNotApplied.test.tsx`). By search, none of them calls either canvas callback, and their factories are not checked against the session's type. So I predict no edit. The stop on an edited test covers it if I am wrong.

# 10. The words

**(a) The existing sentence in the new case (§2.7)**

| Words | |
|---|---|
| "Filling has finished" | True |
| "for this view" | True, and loose, as the form says |
| "some areas were not loaded" | True, except in the second cost, where it is untrue. The form says weakest; it should say untrue (A9) |
| "pan or zoom to load them" | True, except in the second cost, where nothing is left to load |

**(b) The ADR-028 note.** Its place, the end of the file, is right. The heading's text is missing (A3).

| Clause | |
|---|---|
| Trigger: two runs, the piece | True |
| At rest and within the budget, every cell in the last cover | True |
| The exemption | True |
| Where the need is not met, the "not loaded" sentence stands | **Untrue** where a load failed: that sentence stands (`emitResidencyStatus`; V10) |
| The complete sentence comes back when the view is inside again and is whole | **Untrue** as worded: the whole cover must be whole, not the shown part alone (`isFillComplete`) |
| No request; latch, protection, cover, fit and order unchanged | True |
| The added ground is not asked for until the next move | True |
| It can stand past the data's edge, or over held tiles | True |
| During a move and the wait after it, the sentence stays | **Untrue** when the map's size changes in that time and crosses the cover's edge (§2.4) |
| Class 1, no wire change, no performance claim, comparison of arms | True |
| Reopen | True, and it can be falsified |

**(c) The limitation**

| Clause | |
|---|---|
| Title | True and understandable |
| Item 39 names the cases | **Untrue as it stands:** a new Colour by column is not named there, nor is the sixth way in |
| The line then says the sentence | True at rest, within the budget, with no failed load |
| The app has not asked for the added ground | **Untrue** in the second cost |
| It also shows past the edge of the data | True |
| It does not show when the first load, up to 10,000, brought them all | **Untrue** at exactly 10,000. Also untrue after a refused filter, whose re-issue asks for one area; and where rows were let go again |
| A small pan or zoom | True |
| Making the map smaller again | True |

The second cost is not said in the text, and should be.

**(d) Item 39's proposed sentence.** The fact is **true** in the app: that refill clears the area last asked for, and a change of size then answers `none`. But item 39 now ends on the sentence about the number being kept. Placed after that, "The same" points at the wrong thing. Two ways:

- Preferred: the same words, placed directly after the sentence that ends "until the next pan or zoom." and before "Zoom to layer counts as a zoom". There every word is true.
- If it must stand last: "After a new Colour by column has made the map load its features again, a change of size also asks for nothing new until the next pan or zoom."

This is the human's item. It goes by the advisor's draft, and nothing here changes it.

# 11. The human's three rules of 2026-12-17

1. Records and count beside the button: **kept.** No operation or button changes.
2. Scrolling changes no control that is not open: **kept.** Only the status line's text changes.
3. Opening a tool never moves the map: **kept.** The camera is never written.

# 12. Posture

- (a) docs/09: **changes nothing.** No grant, credential, listening socket or predicate path is touched.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No ticket, origin or token code is in the file list. I read these two by their headings and by search.
- (c) What the page may call: **changes nothing.** The same commands with the same arguments, and none more.

# 13. Claims, tests, runs

- **Says too much:** C4, as in the note (A1). In §2.1 the rule for a box that is not finite holds for the shown box; U2 tests only that one (A2).
- **Cannot be falsified:** none found.
- **Mutations:** I followed M1 to M19 against the design and found no named failure that would not occur. M9 and M19 rightly take away two guards at once.
- **Stops:** each can be met. None is missing.
- **R6, display scale:** "past the cover, the line must read as in step 2" holds only after an open and its fit with no move since. After a move the growth is asked for and the line is rightly complete (A8).

# The pairs

**A1** — §1, C4. NOT BLOCKING
OLD
```
- **C4.** When the shown view lies inside the cover again and all of it is whole, the complete sentence comes back without a request. After a move it comes back when that view is filled. *Falsified by* V1, V15 or V17.
```
NEW
```
- **C4.** When the shown view lies inside the cover again and every tile of that cover is whole, the complete sentence comes back without a request. After a move it comes back when that view is filled. *Falsified by* V1, V15 or V17.
```

**A2** — §2.1. NOT BLOCKING
OLD
```
**2.1 `canvas/tileGrid.ts`.** A new function beside `coveringIndexRanges`: `coverContains(frame, level, planned, shown)`. It is true when every cell the box `shown` needs is among the cells the box `planned` needs. It compares two pairs of ranges and holds no loop. It is written as four "is inside" comparisons, so a box that is not finite answers false.
```
NEW
```
**2.1 `canvas/tileGrid.ts`.** A new function beside `coveringIndexRanges`: `coverContains(frame, level, planned, shown)`. It is true when every cell the box `shown` needs is among the cells the box `planned` needs. It compares two pairs of ranges and holds no loop. It is written as four "is inside" comparisons, so a `shown` box that is not finite answers false. Nothing is claimed for a `planned` box that is not finite: its cover is cut at the bound, and that alone keeps the complete sentence away.
```

**A3** — §2.8, the heading. NOT BLOCKING
OLD
```
**2.8 ADR-028: a note is needed,** since reopen condition (2) is met by the runs. Appended at the end of the ADR under the house heading, in words the advisor fences. Both build gates say of every clause true or not. Proposed:
```
NEW
```
**2.8 ADR-028: a note is needed,** since reopen condition (2) is met by the runs. Appended at the end of the ADR, in words the advisor fences, under the heading `## Appended note, <date> (the advisor's ruling under the delegation of 2026-11-13): the complete sentence also needs the view shown to lie inside the cover of the last plan`. Both build gates say of every clause true or not. Proposed:
```

**A4** — §2.8, the note. BLOCKING
OLD
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, and the complete sentence comes back when the view shown lies inside that cover again and is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data, or over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```
NEW
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```
Clause check of the new words:
- The failed-load sentence comes before the not-loaded one in `emitResidencyStatus`.
- "Every tile of the cover" is the loop of `isFillComplete`.
- "Withdrawn" is the `candidate-fill-progress` send, made while a change is waiting; it clears the complete, the not-loaded and the failed-load sentence.

**A5** — §2.9, the limitation's text. BLOCKING. Not the human's wording.
OLD
```
>     Item 39 names the cases in which a larger map asks for nothing new until the next pan or zoom. The line then says *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app has not asked for the added ground, so it does not know whether features lie there. The sentence therefore also shows when the map was enlarged past the edge of the data. It does not show when the first load, which takes up to 10,000 features that pass the filter, brought them all. A small pan or zoom loads the added ground, and the line then speaks of the whole view. Making the map smaller again brings the earlier sentence back.
```
NEW
```
>     In the cases item 39 names, and in a few others, such as after a new Colour by column has made the map load its features again, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed and the map was panned or zoomed before the new features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. A small pan or zoom loads what is missing, and the line then speaks of the whole view. Making the map smaller again brings the earlier sentence back.
```
Clause check of the new words:
- "In a few others": the refill clears the area last asked for; the sixth way in answers `within`.
- "Asked for last": the last plan's cover.
- "Can then say": at rest, within the budget, with no failed load.
- "In fact loaded": the family of topic 5.
- "Asked for the whole file ... still holds them all": the clauses of `shownViewIsPlanned`, one by one. "Fewer than 10,000" is the strict comparison with `UNTILED_FIRST_LOOK_ROW_LIMIT`.
- The last two sentences: a move plans the whole shown view; inside the cover the check passes again.

**A6** — §2.9, the source comment. NOT BLOCKING
OLD
```
Its source comment names this form, the ruling, and the second cost: after an automatic fit that replaced a wider planned view, a small growth can bring the sentence over tiles that are still held. Items 39 and 64 need no pointer, and no word of the human's in them changes.
```
NEW
```
Its source comment names this form and the ruling, and gives the case behind the sentence on ground that is in fact loaded: an automatic fit replaced a wider planned view, some tiles of that view are still held, and every added cell is one of them. It also names two cases the text leaves out: a first load that asked for one area, after a filter was refused, gives no exemption; and a map made smaller and then larger again inside an area reported but never planned asks for nothing. Items 39 and 64 need no pointer, and no word of the human's in them changes.
```

**A7** — §2.10, the other forms. NOT BLOCKING
OLD
```
- **Other forms under way.** The covering form (`COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`) changes `isFillComplete`, `emitResidencyStatus`, `reissueUnrestricted`, the look's terminal, the end of `handleViewportChange` and `residencyStatus.ts`. The new cause joins its row for a tile that is not whole. `SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` shares only the `<WorkingCanvas …>` element in `App.tsx`. Whichever merges later takes main in, with a narrow read.
```
NEW
```
- **Other forms under way.** The covering form (`COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`, with its Amendments 1 and 2) changes `isFillComplete`, `emitResidencyStatus`, `reissueUnrestricted`, the look's terminal, the end of `handleViewportChange`, `residencyStatus.ts` and one member in `App.tsx`; it also brings its own note to ADR-028 and its own known limitation. The new cause joins row 6 of its §2.6, for a tile that is not whole, and its count and limit fact may follow the sentence there. A change of size asks for no tile, so it neither stops nor starts its statement. `SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` shares only the `<WorkingCanvas …>` element in `App.tsx`, and `A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md` changes only the `StudioLayout` call there. Whichever merges later takes main in, with a narrow read.
```

**A8** — §5, R6, the display scale. NOT BLOCKING
OLD
```
- **R6, the display scale.** On a maximised window, before and after one change of the display scale: the canvas's client width and height, the device pixel ratio, and the line. If the client size grows past the cover, the line must read as in step 2; if it does not grow, nothing may change. The setting is put back. It is a setting of the whole machine, so it is changed only when the custodian says the machine is free for it; else it is recorded as not made and goes to the advisor.
```
NEW
```
- **R6, the display scale.** On a maximised window, after an open and its fit with no pan or zoom since, before and after one change of the display scale: the canvas's client width and height, the device pixel ratio, and the line. If the client size grows past the cover, the line must read as in step 2; if it does not grow, nothing may change. The setting is put back. It is a setting of the whole machine, so it is changed only when the custodian says the machine is free for it; else it is recorded as not made and goes to the advisor.
```

**A9** — §2.7, the third row. NOT BLOCKING
OLD
```
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. Weakest where an earlier, wider plan of the same generation still holds those tiles (§2.9) |
```
NEW
```
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. Not true, and the next row with it, where an earlier, wider plan of the same generation still holds every added tile: the declared cost, said in the limitation (§2.9) |
```

# What goes to the advisor

1. The second cost: I recommend accepting it, with A5's words in the limitation's text.
2. The fence of the ADR-028 note: the heading of A3 and the text of A4.
3. The fence of the limitation: A5, with the source comment of A6.
4. Item 39 for the human: the proposed sentence is true. Its place is directly after the exception's sentence, or use the other words of topic 10 (d).
5. The second half of the first-look guard: not needed for the complete sentence, by reading. Its removal would also change when queued tiles are held back, so the later small piece should say so.

# Files read

- **Whole, in the inputs folder:** the form, `ruling-24.md`, `ruling-25.md`, `ruling-33.md`, `ruling-38.md`, `paper.md`, `run-base.md`, `run-release.md`.
- **In part, in the inputs folder:** `draft.md`; `c1-gate-architect.md` (by search); `c1-gate-reviewer.md` (its passages on the guard, the moments and N1 to N3).
- **Code, whole:** `residency/residencyStatus.ts`, `canvas/viewportBbox.ts`, `canvas/tileGrid.ts`, `canvas/tileIngest.ts`, `streaming/debounce.ts`, `residency/candidateArmSession.fitAfterMove.test.tsx`.
- **Code, in part:** `residency/candidateArmSession.ts` (to `relinquishFill`), `canvas/WorkingCanvas.tsx`, `canvas/tileResidentSet.ts`, `streaming/tileViewportStreamManager.ts`, `App.tsx`, `App.colourRefill.test.tsx`, `App.recover.test.tsx`, `App.lateResult.test.tsx`, `App.reopenNotApplied.test.tsx`; the other App tests and `canvas/WorkingCanvas.wiring.test.tsx` by search.
- **Documents:** docs/09 whole; docs/01, docs/02, ADR-006, ADR-010, ADR-019 and ADR-020 by search; ADR-028 (Amendments 2 to 4 and every note); KNOWN-LIMITATIONS items 7, 38, 39, 64 and 105 to 108; the covering form (§2.5 to §2.10, and the opening of Amendment 2 to its pair Y6); the several-features form and the click form by search.
- **Folders listed:** `governance/forms`, `docs` and `docs/adr` in the documents checkout; `frontends/shell/src` and the shell's `tsconfig` files in the code checkout.

# What was not read

- The engine, the kernel, the fixture, the drivers and the end-to-end suites.
- The rest of the covering form's Amendment 2.
- The full text of ADR-010 rule 5: the search tool cut its line, so I rely on the digest of it in ADR-010's own closing part and in the code's comments.
- The development-only view-state seam of the canvas.
- The reviewer's report on this same form: I did not look for it.

# Departures from the brief

- Several reads printed more than about 200 lines: the form, the session, the status file, the grid file and one test file.
- One read of KNOWN-LIMITATIONS.md met the tool's size limit, and one search named a file that does not exist. Neither is a refusal; both were done again another way.
- I hashed nothing, having no shell. The form's sha256 is the custodian's.

No call was refused.

---

*Filed by the custodian: the form gate of an architect who did not draft the form, whole, as it arrived (32337 bytes, sha256 3807bb4bef73455ca4a138f26aef957add3ef8fc3b006e5d6335ffb5302211ee). It read; nothing was run. Each OLD of its nine pairs stands once in the draft, by the custodian's script.*
