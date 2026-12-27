VERDICT: PASS WITH NOTES — a move after a Cancel during the first load is filled, form gate, architect: blocking 6; corrections 20; the right repair yes; one rule for a Cancel yes; the note's clauses true 6 of 10 as drafted, 10 of 10 with A4; an amendment or a new ADR needed no; the empty line goes to the human first no; status sentences whose showing changes 10, of them the human's or approved by the human 10, untrue where newly shown 0, differences from section 2.5 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form.md against bc11dfd9c62dd7eab3c5211b8327e80c3175b089 and main at 190e72e11678a451d8f509ee60548b51155b8af1

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-form-gate-architect.md

Every outcome below is a PREDICTION from reading. I ran nothing. Commit with my pairs; no redesign.

## What blocks (six pairs, all words or figures of the form)

- **A1, claim C1** is too wide. It is false where the look ends clean but leaves no grid (order 18), where the map has no size, and where a further press came (orders 7 and 8).
- **A2, claim C5** is false in order 17, and in order 3 up to the end of the wait: a stopped sentence stands there.
- **A3, the rule of a Cancel** breaks on orders 6 and 19 unless it says that the map must report the change, and on order 18 unless the load leaves a grid.
- **A4, the clauses for the ADR-028 note** repeat C1's fault. The reopen condition would be met by orders 7, 8 and 18 as designed.
- **A5 and A6, section 7:** the block is 8 lines added and 1 removed. The heading counts both, so it is 9, and the One stop would fire on the piece's own change.

## Answers

**1. Right repair, right level: yes.**
- The fault is that `handleViewportChange` leaves on `no-frame` with the Cancel still standing. The repair is there, in the session that owns both flags. It adds no state and reuses the planning block at the look's end.
- *The four ways not chosen* are rightly refused:
  - A new flag is a second record of one fact.
  - Comparing boxes counts the automatic fit as a move.
  - Holding the wait open changes opens in which nobody pressed.
  - Stopping the look goes against the human's ruling, entry 35.
- I prefer no other way.
- *The guard is right.*
  - A press drops any waiting view. With the flag set, the function is therefore reached only by a view reported after the press, or by a fit that replaced such a view.
  - The automatic fit alone, or a move made before the press, cannot consume it.
  - The manager answers stopped and session-ended before no-frame, so an ended session sends nothing.
- *Section 2.2 item 5 may be left.* On an open, no look holds a handle and no tile is tracked before the mint. No Cancel button is drawn then, and `handleCancelScan` returns. After an Apply with no frame while the old look still runs, the old handle is held, so the flag is set and the repair works. AUTONOMY section 31 item c covers what remains.

**2. ADR-028: a dated note is enough. No amendment and no new ADR.**
- Amendment 2 (a), "future planning is unaffected": kept, and better met.
- Amendment 2 (b): untouched. `hasPlanned` stays false, so nothing reads as settled.
- Amendment 2 (c): "sticky until a genuine clearing transition" and "a claim never outlives its premise". A move that will be filled ends the premise of "Tile filling stopped", so the event is a genuine clearing. "A user-stopped fill can never read complete until a fresh plan runs" holds by `hasPlanned`.
- *The notes from 2026-12-22 on:* what the form says of the notes of 2026-12-23 and 2026-12-26 is so, and its quotations match.
- *Two passages it does not name* (A14):
  - Amendment 2 (c): the live-tense variant "retires itself at that stream's own terminal". It can now go earlier.
  - The note of 2026-12-24 on a failed first look: "Once a plan has run, or after a Cancel, a failed first look is told only in the session log". The note of 2026-12-25 already changed this for the strip. After a Cancel and a move the status line now tells it too.
- The clause of 2026-12-26 that a fit after the Cancel "starts no plan unless a later view was planned or waits" stays true to the letter. In order 1 the look's end starts the plan, not the fit.
- That note's clause on a map still moving at the press is not true today where no frame exists and the last wait ends before the look. This piece makes it true there.

**3. What a Cancel means after all three pieces: one rule.**
- A Cancel stops the filling of the view on the screen, a waiting view included. It does not stop the first load of an open while no grid exists. The next view the map reports is a new request: it ends the Cancel and is asked for, after the ordinary wait where a grid exists, else when the first load has ended clean and left one. A press after that is a new Cancel.
- *Order 6 and the automatic fit:* the fit is the app's act, is not reported, and never ends a Cancel. One rule holds.
- *Order 19:* an enlargement is reported after a reported view, and not right after a fit. That split comes from the canvas, not from the rule. The word "reports" makes it honest for now (A3).
- *What the larger-map form must say:*
  - whether an enlargement is the user's act and ends a Cancel in both cases. I advise yes;
  - that its ask goes through the one wait and does not need `hasPlanned`;
  - that the automatic fit still never counts;
  - that it turns round the second half of order 19 and the last sentence of A3.

  ADV-2026-12-24-67 item 7 leaves that ruling to that form.

**4. The empty line: honest, and it need not go to the human before the build. No.**
- The user loses the words that the first load still runs. They are words an open with no press never shows.
- The Filter section's Cancel, the Jobs row and the loading text of the scan still stand, because the look is still in flight.
- The empty line claims nothing (docs/01 principle 8). "Tile filling stopped" would mislead once the view is going to be asked for.
- No string changes, and a second press brings the sentence back. Tell the human in the digest.

**5. Kept, one line each.**
- ADR-006: class 1, derived state only. Nothing is called undoable.
- docs/01 principle 7: kept. A press after the move still holds (N3).
- docs/01 principle 8: kept. No completeness is claimed without a plan.
- docs/02: kept. One module, no protocol change.
- docs/08: kept. No figure is claimed or measured.

**6. Section 2.6: fair, not whole.** Three things are missing (A10):
- a map still moving at the press, whose later views now end the Cancel also with no grid;
- a look already past the render budget, where the line stays empty until the next batch or plan;
- an enlargement right after a fit.

None wants a node of its own. The third belongs to the larger-map node.

**7. The note's clauses, one by one.**

| Clause | True as drafted |
|---|---|
| the trigger | no: if the wait was still open at the end, the move was planned (order 3) |
| the move ends the Cancel, view planned once | no: needs a grid, a size and no further press |
| cleared before a plan, no completeness claimed | yes |
| holds with no later change | no: needs "that the map reports" |
| what is left, class 1, no wire, no performance, consequence 5 | yes |
| the reopen condition | no: too wide |
| supersedes 2026-12-23 | yes |
| supersedes 2026-12-26, first sentence | yes |
| the same, second sentence | yes |
| the same, how long the stopped sentence stands | yes |

*Items 64 and 113:* named whole. Items 7, 56, 68, 107 and 110 stay true.

*Search for other sentences:* I searched for relinquish, filling stopped, no-frame, frameless, next camera change, next pan or zoom, first load and Cancel. Places: KNOWN-LIMITATIONS, QUICKSTART, the walkthrough, the e2e README and `jobs.mjs`, RESULTS, ADR-028, and the shell's sources. Two more comments go stale (A7, A8):
- the comment inside `relinquishFill` above `relinquishClearPending = true`;
- the clause in the doc of `residencyStatusText` that says when `handleViewportChange` sends `candidate-fill-progress`.

Walkthrough L4's "sticky until the state resolves" stays true.

**8. Section 1.**
- C2 and C3 hold as written. C1 and C5 need A1 and A2.
- C4's falsifier needs one exemption (A18). Where the first load brought the whole file, an accepted rule lets the complete sentence stand over cells no plan asked for.
- The list of what may not be said is complete.

**9. Section 5.**
- One run at base and one at head do show the seam: real button, real canvas report, session, request.
- *The base's validity rule has no margin.* A timer can fire late, so a look that ends just past 120 ms can be order 3 and give a false stop. I propose 250 ms (A16, A20).
- *The `view-state` line carries no mark of its writer.* The fit and the wheel print the same shape, so the driver must say how it tells them apart (A19).
- *"No walkthrough row" stands, but not for the reason given.* ADV-2026-12-24-67 item 5 says the case "is met with no timing", and section 5 itself says no record tells how long the first load lasts. AUTONOMY section 31 item c excuses only a case inside one request round trip, which this is not. No string is new, so I do not hold the piece for a row (A17).

**10. Section 9: right.** Both Cancel pieces first, because the session file is shared; the orders here need only the first. What each later piece must read is right.

**11. The three rules of 2026-12-17:** none is touched.
- No tool is opened, and nothing writes the camera.
- No control reacts to scrolling.
- Cancel works on no records, so no count is due.

**12. Posture, each text opened.**
- (a) docs/09: changes nothing. No grant, socket, credential or telemetry is touched.
- (b) Admission of a consumer: changes nothing. The added requests redeem tickets as those of an open with no press do. ADR-020 is accepted. ADR-019 is Proposed and binds nothing.
- (c) `capabilities/default.json`: changes nothing. Its three permissions stay, and no command is added.

**13. Open points.**
- O1: default accepted.
- O2: name all three, and the two of A14.
- O3: the advisor sets the order; I prefer this piece first.
- O4: none is right; the added code runs only after a press.

*Tests.*
- N1 to N6 and E2 are red or green on the base as stated, and the mutations turn the stated tests red.
- I found no existing test that presses with no frame and then moves. I read the frameless presses in `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, `candidateArmSession.loadFailed.test.ts` and `candidateArmSession.viewShown.test.tsx`.
- Order 16 shows an approved sentence newly and has no test. A15 puts it into N5.

## The two columns

From `residencyStatus.ts`. N and M stand for the counts.

| Sentence | No longer shown | Newly or sooner, and true there |
|---|---|---|
| "N of M features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)" (the comment names no author) | no change | no change |
| "Showing all features in view. N features loaded, including any outside the view." (advisor's, in the human's approved message) | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 13, 19 after a reported view, 20, 22, 23; true |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (ruled by the human) | nowhere | same orders, plan cut short; true |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." (approved, the human's phrase) | nowhere | order 16, or a tile of the plan fails; true |
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." (advisor's, same message) | nowhere | order 24, from the next batch of the look, and at rest; true |
| that sentence with " Filling is paused until the next pan or zoom." (approved by the human) | nowhere | tiles still wait; true |
| that sentence with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (the human's) | nowhere | none waits; true |
| "Showing N of ~M features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.", alone or with either ending (the human's sight) | no change | not reached |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." (approved by the human) | at and after the look's end, where a move followed the last press and its wait was over | nowhere |
| "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it." (the human's trim) | from the end of a later move's wait | nowhere |
| "The map couldn’t load data from this file. Reopen the file to try again." (the human's) | nowhere | order 15; true |
| "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." (first sentence the human's, second the advisor's; shown there by the human's approval) | nowhere | order 15 in a project; true |
| "The map couldn’t load data for this view. Pan or zoom to try again." (the human's) | no change | no change |

**Differences from section 2.5:**
1. The ceiling sentence of the other arm is not named (A13).
2. Orders 13 and 19 are missing from the complete sentence (A12).
3. The empty line can end at a budget sentence, before the fill rests (A11).

There is no difference in who worded a sentence.

## The pairs

**A1, section 1, C1. BLOCKING**

OLD
```
- **C1.** After a press with no frame, a later move makes the view shown at the look's clean end be asked for, once, with no further act. *False if* no plan or two plans follow that end (order 3: one, at the wait's end).
```
NEW
```
- **C1.** After the last press with no frame, a later move makes the view shown at the look's end be asked for, once, with no further act, where that look ends clean and leaves a frame, and the map has a size. *False if* no plan or two plans follow such an end (order 3: one, at the wait's end).
```

**A2, section 1, C5. BLOCKING**

OLD
```
- **C5.** From the end of the move's wait no stopped sentence stands, until a new press. *False if* one does.
```
NEW
```
- **C5.** Where the first look still runs at the end of the move's wait, no stopped sentence stands from then on, until a new press. *False if* one does.
```

**A3, section 1, the rule. BLOCKING**

OLD
```
**What a Cancel means, corrected for this piece:** *a Cancel ends the filling of the view that is on the screen when it is pressed. A later change of the view is a new request and is filled: at once where a tile grid exists, else when the first load has ended.* The exception in §1 of the form on a Cancel inside the wait falls away. This is the rule of the piece, not a string of the app.
```
NEW
```
**What a Cancel means, corrected for this piece:** *a Cancel ends the filling of the view that is on the screen when it is pressed. A later change of the view that the map reports is a new request and is asked for: after the ordinary wait where a tile grid exists, else when the first load has ended clean and left one.* The exception in §1 of the form on a Cancel inside the wait falls away. This is the rule of the piece, not a string of the app. The map does not report the automatic fit, nor an enlargement right after one (orders 6 and 19); whether that enlargement should count is for the form on a larger map.
```

**A4, section 2.8, the note's list. BLOCKING**

OLD
```
- the trigger: a move made after a Cancel, before the first look of an open had ended, was not planned;
- that such a move now ends the Cancel, and the view shown at that look's clean end is planned once;
- that the stopped sentence can therefore be cleared before a plan runs, and that no completeness is claimed by that (Amendment 2 (c) holds);
- that a Cancel with no later change of the view, and one pressed after it, hold as before;
- what is left (§2.6); ADR-006 class 1; no wire change; no performance claim; Amendment 3's consequence 5;
- a reopen condition: a later change of the view that is reported after a Cancel and is not asked for once the first look has ended clean.
```
NEW
```
- the trigger: a move made after a Cancel, whose wait ended before the first look of an open did, was not planned;
- that such a move now ends the Cancel, and the view shown at that look's end is planned once, where the look ends clean and leaves a tile frame, the map has a size, and no further Cancel came;
- that the stopped sentence can therefore be cleared before a plan runs, and that no completeness is claimed by that (Amendment 2 (c) holds);
- that a Cancel with no later change of the view that the map reports, and one pressed after such a change, hold as before;
- what is left (§2.6); ADR-006 class 1; no wire change; no performance claim; Amendment 3's consequence 5;
- a reopen condition: after the last Cancel the map, which has a size, reports a view, the first look then ends clean and leaves a tile frame, and no plan asks for the view shown.
```

**A5, section 7, the session's row. BLOCKING**

OLD
```
| `residency/candidateArmSession.ts` | 30, of them 8 of code | 44, of them 8 of code |
```
NEW
```
| `residency/candidateArmSession.ts` | 30, of them 9 of code (8 added, 1 removed) | 44, of them 9 of code |
```

**A6, section 7, the One stop. BLOCKING**

OLD
```
An overrun is class 8; this table is not edited. **One stop:** a ninth changed line of product code, a line of code in a second product file, or more than 300 test lines.
```
NEW
```
An overrun is class 8; this table is not edited. **One stop:** a tenth changed line of product code, a line of code in a second product file, or more than 300 test lines.
```

**A7, section 2.2 item 3. NOT BLOCKING**

OLD
```
3. The docs of `relinquishClearPending` and `lastEmittedRelinquishedUntiled`: each gains this second place where it is cleared, with no plan.
```
NEW
```
3. The docs of `relinquishClearPending` and `lastEmittedRelinquishedUntiled`, and the comment above `relinquishClearPending = true` in `relinquishFill`: each gains this further place where the flag is cleared, with no plan.
```

**A8, section 2.2 item 4. NOT BLOCKING**

OLD
```
4. `residency/residencyStatus.ts`, the docs of `candidate-fill-progress` and `nextResidencyStatus`: a move with no frame clears the stopped sentence too.
```
NEW
```
4. `residency/residencyStatus.ts`, the docs of `candidate-fill-progress` and `nextResidencyStatus`, and the clause in the doc of `residencyStatusText` on when `handleViewportChange` sends that event: a move with no frame clears the stopped sentence too.
```

**A9, section 2.4, order 17. NOT BLOCKING**

OLD
```
| 17 | press, the look fails, a move | nothing | "Filling stopped …"; as today | yes |
```
NEW
```
| 17 | press, the look fails before any row with a geometry, a move | nothing; no frame. After such rows a frame exists and the move is planned, as today | "Filling stopped …"; as today | yes |
```

**A10, section 2.6. NOT BLOCKING**

OLD
```
- The case of §2.2 item 5.
```
NEW
```
- The case of §2.2 item 5.
- A map still moving when Cancel is pressed: the views it reports after the press now end the Cancel also with no frame, as they already did with one.
- A look that had passed the render budget before the press: after the move the line is empty, and the budget sentence comes with the look's next batch or with the plan.
- A map made larger right after a fit: not reported, so it does not end the Cancel (order 19).
```

**A11, section 2.5, the empty line. NOT BLOCKING**

OLD
```
| the empty line | — | nowhere | from the end of that wait until the fill rests; in order 18, and where the map has no size, until a later act |
```
NEW
```
| the empty line | — | nowhere | from the end of that wait until the fill rests or, sooner, a budget sentence comes; in order 18, and where the map has no size, until a later act |
```

**A12, section 2.5, the complete sentence. NOT BLOCKING**

OLD
```
| "Showing all features in view. N features loaded, including any outside the view." | the advisor's, in the human's approved ADV-2026-12-06-14 | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 20, 22, 23 |
```
NEW
```
| "Showing all features in view. N features loaded, including any outside the view." | the advisor's, in the human's approved ADV-2026-12-06-14 | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 13, 19 (after a reported view), 20, 22, 23 |
```

**A13, section 2.5, the last row. NOT BLOCKING**

OLD
```
| "The map couldn’t load data for this view. Pan or zoom to try again."; the budget line with a total | the human; the human's sight | no change | no change |
```
NEW
```
| "The map couldn’t load data for this view. Pan or zoom to try again."; the budget line with a total; the ceiling line of the other arm, "N of M features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)" | the human; the human's sight; its comment names no author | no change | no change |
```

**A14, section 2.8, what the note supersedes. NOT BLOCKING**

OLD
```
It supersedes two passages by name:
```
NEW
```
It narrows two passages by name, the first two below, and supersedes those of the two notes after them:
- **Amendment 2 (c)**, on the live-tense variant of the stopped sentence: "retires itself at that stream's own terminal". It can now go earlier, at the end of a later move's wait.
- **The note of 2026-12-24** on a failed first look, in "What is left": "Once a plan has run, or after a Cancel, a failed first look is told only in the session log". The note of 2026-12-25 added the strip; after a Cancel and a later move the status line now tells it too.
```

**A15, section 4.1, N5. NOT BLOCKING**

OLD
```
| `move after a Cancel, N5: a first load that then fails is told as failed` | open; press; `moveTo(V)`; `afterWait`; `lookFail` | "The map couldn’t load data from this file. Reopen the file to try again."; no plan | red | NA |
```
NEW
```
| `move after a Cancel, N5: a first load that then fails is told as failed` | open; press; `moveTo(V)`; `afterWait`; `lookFail`. Then on a fresh rig (order 16): open; `lookBatch`; press; `moveTo(W)`; `afterWait`; `lookFail` | "The map couldn’t load data from this file. Reopen the file to try again."; no plan. Then "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."; no plan | red | NA, NC (its second half) |
```

**A16, section 5, a valid start at the base. NOT BLOCKING**

OLD
```
- *base:* "Filling stopped …" came 120 ms or more after the last such line; if it came earlier, the look ended inside the wait (order 3);
```
NEW
```
- *base:* "Filling stopped …" came 250 ms or more after the last such line. The wait is 120 ms and its timer can fire late; if the sentence came earlier, the look may have ended inside the wait (order 3) and the start is void;
```

**A17, section 5, the walkthrough. NOT BLOCKING**

OLD
```
**No walkthrough row is owed.** Row L4 already calls a press during the first load "a timing-tight window"; a hand cannot be asked to press and move inside it. The run and N1 to N6 carry the claim.
```
NEW
```
**No walkthrough row is added.** No string is new, and the run and N1 to N6 carry the claim. Row L4 already asks for the press in "a timing-tight window" and calls a miss no deviation. Where a first load is long, a hand can press and then move inside it; whether L4 gains that one step is the advisor's word.
```

**A18, section 1, C4. NOT BLOCKING**

OLD
```
- **C4.** No complete sentence stands over a view that was not filled. *False if* one comes while a tile of the shown view is not whole.
```
NEW
```
- **C4.** No complete sentence stands over a view that was not filled. *False if* one comes while a tile of the shown view is not whole, except where the first look brought the whole file and the map holds it (the accepted rule of ADR-028's note of 2026-12-24 on the view shown).
```

**A19, section 5, the move's line. NOT BLOCKING**

OLD
```
- "Tile filling stopped …" was seen after the press, and a `view-state` line that is not the fit's came after the press and before the look's end;
```
NEW
```
- "Tile filling stopped …" was seen after the press, and a `view-state` line that is not the fit's came after the press and before the look's end. The line carries no mark of its writer, so the driver's report says how it told the wheel's from the fit's; where it cannot tell, the start is void;
```

**A20, section 5, what cannot invalidate (goes with A16). NOT BLOCKING**

OLD
```
**What cannot invalidate:** any duration but the 120 ms order above.
```
NEW
```
**What cannot invalidate:** any duration but the 250 ms order above.
```

## To the advisor, in one place
1. Whether walkthrough row L4 gains one step, a move after the press (A17). It would add a shared file to the piece.
2. The order against the larger map (O3). I prefer this piece first.
3. For the larger-map form: whether an enlargement right after a fit ends a Cancel. I advise yes, and the automatic fit never.
4. For the digest to the human: after a Cancel and a move the line is empty until the fill or a budget sentence speaks, and a failed first load is then told as failed.
5. If the reviewer's words differ from mine at any place above, the two go to you before the form is committed.

## Files read
- **Whole:** the form; `candidateArmSession.ts`; `residencyStatus.ts`; `candidateArmSession.fitAfterMove.test.tsx`; both Cancel forms; ADV-2026-12-24-67 and ADV-2026-12-26-01; docs/01; docs/09; ADR-006; `capabilities/default.json`.
- **In part:**
  - ADR-028 (Amendments 2, 3 and 4, and the notes from 2026-12-22 on); ADR-019 and ADR-020 (decision and consequences); docs/02; docs/08, by search.
  - AUTONOMY sections 21 and 31; the preregistration template, sections 4 to 10; KNOWN-LIMITATIONS, the items named above; walkthrough rows L1 to L7.
  - `App.tsx`; `WorkingCanvas.tsx`; `tileViewportStreamManager.ts`; `renderTrace.ts`, by search; the e2e README on `jobs.mjs`; the four test files named under Tests, and `candidateArmSession.failedTile.test.tsx`.

## What I did not read
- The code of the second Cancel piece, which is not merged. Section 0 is to be read again on the real base.
- The driver of the run of record, and the release branch.
- Whether the first load of either file lasts long enough. No record I read says.
- deck's own source. That a wheel on an empty map reports a view is read from our handler alone.

## Departures
- I read the form whole. I built my list of sentences from `residencyStatus.ts`, but I cannot show that it was finished before I first saw section 2.5.
- My context was summarised once during the work. Some reads rest on my notes from before that; I read the form again whole before writing the pairs.
- I did not measure my time against the 60 minutes.
- Two searches failed on a wrong path or matched nothing, and I repeated them narrower. One search's output was saved by the tool; I did not open it.

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
