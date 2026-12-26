VERDICT: PASS WITH NOTES — an area cut at the render budget is asked for again, form gate, architect: blocking 3; corrections 15; the right repair yes; way 3 and nothing more yes; the note's clauses true 12 of 13; an amendment or a new ADR needed no; gate line G right yes; status sentences whose showing changes 7, of them the human's or approved by the human 7, untrue where newly shown 0, differences from section 2.5 4; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form.md against cf2a042b12f83ab0e0451447d1a0c2bc918fc54d and main at 93f455e856158e74e0cdda20e9d774d822be1b13

REPORT PATH: state/consults/gates/2026-12-26-an-area-cut-at-the-render-budget-is-asked-for-again-form-gate-architect.md

**Every outcome below is a PREDICTION from reading.** The exceptions are what the run of record saw at the base (steps b, c, d) and what the probe saw in five test files. I ran nothing.

## What blocks
All three are repaired by a pair; none needs a redesign.
1. **C5 claims more than the code gives (A1).** A view whose tiles all end clean can settle on the "some areas were not loaded" sentence. It does so when a row was lost with a tile let go, when the bounds on tiles left areas out, or when the map shows ground past the cover.
2. **Section 2.5 leaves out places where that sentence is newly shown (A2).**
3. **Section 2.5 says the "Filling stopped" sentence is unchanged (A3).** It is newly shown when Cancel is pressed in a fill that does not run today.

Points 2 and 3 block because section 8 item 8 stops the build on any newly shown sentence that 2.5 does not list, and because that table goes to the human. The sentences themselves are true in those places.

## Answers

**1. The repair and its level.** Right. The fault is one answer: `applyTileViewportContext` says "does not fit" on the mark alone. The repair changes that answer and nothing after it. The second plan, already on main, then does the asking.
- The same fraction serves both tests. The total is never below the protected sum, so a plan that keeps the flag up for a cut tile has no headroom either. C2 rests on that.
- Letting outside tiles go first empties the surroundings at once and still needs this test.
- Counting only protected tiles in `hasHeadroom` leaves the flag up: waiting tiles never start and the line stays stale.
- Judging again at a clean end was ruled out by ADV-2026-12-26-33 item 3. It would close the band, and I would look there first if the band is met.
- Way 3 and nothing more: yes. The trace line serves item 5 of that ruling. I prefer no other way.

**2. ADR-028.**

| Passage | Is the form right about it |
|---|---|
| Amendment 3, first reopen condition | Yes, met. In the run of record the zoom in, the small pan and the zoom out and in did not bring the area back. Leaving wholly and returning did |
| Amendment 3, consequence 1 | Yes, its exits hold again, within what is left |
| Amendment 2 | The form does not name it, and need not. (b) and (c) keep their rules; no complete sentence stands over a missing row, so its second reopen condition is not met |
| 2026-12-22, a row lost with its owner | Yes, narrowed |
| 2026-12-22, a tile whose stream failed | Yes, narrowed |
| 2026-12-23, 2026-12-24 (two), 2026-12-25, 2026-12-26 on a Cancel that drops the waiting view | Not named, rightly. Where they call the latch unchanged, they speak of their own piece |
| 2026-12-26, a tile stopped by a Cancel | Named, but one more sentence is narrowed (below) |
| 2026-12-26, a move after a Cancel (pull request 502) | Yes. It says the latch is unchanged; that is true of its piece |

**One passage is missed.** The note on a tile stopped by a Cancel says: "The first look's rows are still marked when that look reached its row limit, and the latch still does not count them." The look still never counts as a cut tile. Its vertices now count in the sum the latch is judged by. A13 adds it.

**A dated note is enough.** Protection, the cover and the declared partial view stand. The repair restores what clarification 2 says of a partial tile ("re-requestable when headroom returns"). The notes since 2026-12-22 answered reopen conditions the same way.

**3. The rules.**
- ADR-010 rule 5: kept. A stale line becomes rarer; the band is what remains, and it is declared.
- ADR-010 rule 6: kept. The fraction stays one declared constant.
- ADR-006: kept. Class 1, derived state; no mutation of data and no side effect.
- docs/01 principle 7: kept. Asking stays bounded at three streams and stays cancellable.
- docs/01 principle 8: kept, better than today, with the band as a named strain.
- docs/02: kept. Client code only; no tile key crosses a module.
- docs/08: kept. No measured claim, and duration is excluded.

**4. Section 2.6.** Fair, with one addition (A9): a boundary row lost with its owner also ends the fill on the "some areas were not loaded" sentence. That is true there, and the next move asks again.
- **The band.** The line then says that parts of a whole view are not drawn. That is untrue, but it errs on the safe side: it never claims completeness, and the next move ends it. The base already shows the same false line on returning to a tile, in two tries of three, with about 1.22 million vertices held. The piece narrows it to views at the fraction or above. It may be left, as ruled.
- **Nodes.** The band wants a node of its own. `over-budget-sentence-stays-up-through-a-fill` is done and cannot hold it. The look's whole protection (point 2) wants one too, since it can keep this fault alive in ordinary use. The other four points do not.

**5. Gate line G.** Right as worded. **It does not bind the covering form yet:** a line in this form binds only this form. In the part of the covering form I read, and by search of the rest, no such line stands. Its own amendment (class 9), made before either piece merges, must:
1. carry G's words and name this form;
2. say that its key is protected at every plan, up to 1,000,000 vertices, never counts as a cut tile, and would count in the protected sum;
3. correct its section 2.7, which lists the over-budget latch as unchanged;
4. choose one of the three settlements. If its rows do not count, it must say that they still take room, so a tile can be asked for and cut once at each move;
5. read its rule for asking again (after a budget cut, only while the flag is down) against the new latch;
6. say that the second piece does not merge without it.

**6. Section 2.8, clause by clause.**

| # | Clause (paraphrase) | True |
|---|---|---|
| 1 | Context: what the run showed | yes |
| 2 | the first reopen condition is met | yes |
| 3 | a cut tile raises the latch at a plan only at the fraction or above | yes; "protects" should say it includes the look |
| 4 | a cut at an ingest raises it as before | yes |
| 5 | "Protection, cover and planning are unchanged." | **no**: what a plan asks for changes with the latch |
| 6 | the three notes narrowed in what the latch counts | yes |
| 7 | the note on a tile stopped by a Cancel, narrowed | yes, but one sentence is missed |
| 8 | the sentence on a plan that begins with the latch down | yes |
| 9 | the exits hold again, within what is left | yes |
| 10 | a later comparison of arms declares it | yes |
| 11 | ADR-006 class 1; no wire change; no speed claim | yes |
| 12 | what is left | yes; the lost boundary row is missing |
| 13 | the reopen conditions | yes; the last needs "at rest" |

**The ordered sentence (clause 8) is true.** With the flag down, the plan starts up to three tiles before the canvas is asked, and headroom is not consulted. The rest wait, and stay waiting if the plan then sets the latch. ADV-2026-12-26-46 item 4 also asks for titles: "that last note" should name its note (A13).

**Documents.** No sentence of `KNOWN-LIMITATIONS.md`, `QUICKSTART.md` or the walkthrough becomes untrue. K3 becomes true in this case. AK1's third recorded case is needed less.

**Comments the form's table misses:** five, in A10. The canvas doc's last sentence of "Defect A" is a sixth place, but the table's row on that paragraph covers it.

**The search.** Patterns: `over-budget latch`, `latch`, `cut short`, `isTileCutShort`, `HEADROOM_REFETCH_FRACTION`, `hasHeadroom`, `fits`, `render budget`, `over-budget`, `overBudget`, `channel 1`. Places: `frontends/shell/src` and `e2e`, the shell's markdown files, `docs`, `governance`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`. `RESIDENCY-DEBT-1B.md` describes the old latch as the record of a finished piece; it needs no edit.

**7. Section 1.** C1 to C4 hold as worded. C5 does not (A1). C1's exceptions are complete. "May not be said" is complete for the claims made; one thing a user does lose is not told in "What a user meets": tiles beside the view can be let go to make room (A11).

**8. Section 5.** Three and three are enough for b and e, since the run of record already showed the fault in three tries of three. Two limits:
- At the head c1 to c3 are skipped where b fills the tile. So "Leave the area and come back" rests on T6 alone, and the head report must not claim it was seen in the app.
- Step b's "complete" must allow the "not loaded" sentence (A12). A tile may also be asked for again at a later notch, if it was cut again just below the fraction. That is one ask a move, not a stop.

**"No walkthrough row" is right.** AUTONOMY section 31 rules how a wording block ends and asks for no row. Its section 21c uses "new user-visible behaviour" to choose the gate route, and this form already takes the full one. The template asks for rows for the operator, and one exists: K3 is this very case. O5 should name it and queue it (A14).

**9. Section 9.** The order and the shared paths are right. Two readings to add:
- **The larger map.** Its draft asks through the session's waiting call and so through a plan. Its line is enough with two additions (A15): orders 21 and 22 are read again, and so is order 15 of that draft, which says what stands over the budget.
- **Several features under the pointer.** It changes `canvas/WorkingCanvas.tsx`. Comparing by path at the main-in is enough.

**10. The human's three rules.** The form's three quotations match the directive word for word.
- The map staying put when a tool opens: not touched; nothing here writes the camera.
- Scrolling leaving closed controls alone: not touched; the wheel only decides which tiles are asked for.
- An operation naming its records beside its button: not touched; there is no operation and no button.

**11. Posture.**
- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing. The same consumer sends the same request, for more tiles.
- (c) what the page may call, and `capabilities/`: changes nothing.

**12. Pull request 502 since eb4491574.** Nothing changes a line of the form. The filed reads at eb4491574 found no product code changed there. At cf2a042b1 the block still stands in the branch that leaves when no tile frame exists, before the canvas is asked. The call, the flag, the second plan and the status after it are as section 0 says, and the note's "latch … unchanged" stands. I compared the tree with the form, not the commit's diff.

## The two columns

The sentences, from `residencyStatus.ts`; N, M stand for the numbers.

| Sentence | Whose | No longer shown | Shown newly or sooner; true there |
|---|---|---|---|
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | advisor's words, in the human's approved message | after a plan below the fraction: orders 3 to 6, 8, 11, 12, 17, 19, 21, 23 | nowhere |
| ending " Filling is paused until the next pan or zoom." | approved by the human | the same | in place of the other ending, when a tile is cut again in a fill that did not run before; true |
| ending " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." | the human's own | the same | as the row above; true |
| "Showing all features in view. N features loaded, including any outside the view." | advisor's words, same message | later than today on a pan back to tiles let go | at the rest of orders 3 to 6, 8, 11, 12, 19, 21; true |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | approved, one phrase the human's | nowhere | order 17; true |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | approved by the human as shipped | nowhere | order 23; a row lost with a tile let go; areas left out by the bounds; ground shown past the cover; true |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." | approved; "not loaded" is the human's | nowhere | Cancel pressed in a fill that did not run before; true |

**Not touched (six):**
- "N of M features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)": the other arm; no mark of the human's.
- "Showing N of ~M features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.": never reached, because the total is always null; shipped for the human's sight.
- "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it.": the human's trim.
- "The map couldn’t load data from this file. Reopen the file to try again.": the human's.
- "The map couldn’t load data for this view. Pan or zoom to try again.": the human's.
- "The map couldn’t load data from this file. To try again, open another file or project, then open this project again.": first sentence the human's, second the advisor's.

**Differences from section 2.5:**
1. The budget line and its endings: orders 4, 8, 12, 21 and 23 are missing, and one ending can stand in the other's place.
2. "Some areas were not loaded": three more places.
3. "Filling stopped": not unchanged.
4. Who worded it: two words of "Filling stopped" are the human's own.

## The pairs

**A1. Section 1, C5. BLOCKING**

OLD
```text
- **C5.** After C1, where every tile of the view ends clean and none is cut again, the complete sentence stands with no further move, unless a plan raised the flag in between. *False if* the budget line stands there.
```
NEW
```text
- **C5.** After C1, where every tile of the view ends clean, none is cut again, no row of them was lost with a tile that was let go, the bounds on tiles left no area out and the view shown lies inside the plan's cover, the complete sentence stands with no further move, unless a plan raised the flag in between. *False if* another sentence stands there.
```

**A2. Section 2.5, the "not loaded" row. BLOCKING**

OLD
```text
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | order 23 |
```
NEW
```text
| "Filling has finished for this view - some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | order 23; and after a plan below the fraction where a row was lost with a tile let go, the bounds on tiles left areas out, or the map shows ground past the plan's cover (order 22 after 3). True in each |
```

**A3. Section 2.5, the "Filling stopped" row. BLOCKING**

OLD
```text
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human | unchanged | unchanged |
```
NEW
```text
| "Filling stopped - showing N features already loaded; the rest of this view was not loaded." | approved by the human, the words "not loaded" the human's | nowhere | where Cancel is pressed during a fill that did not run before (order 10 after 3). True there |
```

**A4. Section 2.5, the budget line's row. NOT BLOCKING**

OLD
```text
| "Showing N features - parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor, in the human's approved ADV-2026-12-06-14 | after a plan below the fraction (orders 3, 5, 6, 11, 17, 19) | nowhere |
```
NEW
```text
| "Showing N features - parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor, in the human's approved ADV-2026-12-06-14 | after a plan below the fraction (orders 3 to 6, 8, 11, 12, 17, 19, 21 and 23) | nowhere |
```

**A5. Section 2.5, the two endings. NOT BLOCKING**

OLD
```text
| its ending "Filling is paused until the next pan or zoom." | approved by the human | the same orders | nowhere |
| its ending "Filling has finished for this view - the render budget is full; pan or zoom to see other areas." | the human | the same orders | nowhere |
```
NEW
```text
| its ending "Filling is paused until the next pan or zoom." | approved by the human | the same orders | in place of the other ending, where a tile is cut again in a fill that did not run before. True there |
| its ending "Filling has finished for this view - the render budget is full; pan or zoom to see other areas." | the human | the same orders | the same, in place of the ending above. True there |
```

**A6. Section 2.4, order 13. NOT BLOCKING.** The mechanism is wrong: the total is trimmed at every ingest and is never above the maximum, so `plan.overBudget` is never true at a plan.

OLD
```text
| 13 | The look alone over the budget, in view | as today; the look is no cut tile, `plan.overBudget` decides | budget line | yes |
```
NEW
```text
| 13 | The look alone over the budget, in view | as today: the look is no cut tile and the total is never above the maximum, so the plan clears the flag and asks for the view's tiles | budget line where one of them is cut, else as today | yes |
```

**A7. Section 2.4, order 3. NOT BLOCKING**

OLD
```text
| 3 | b1 to b6: the first notch below | the waiting tiles of the view and the cut tile, once each | complete | yes |
```
NEW
```text
| 3 | b1 to b6: the first notch below | the waiting tiles of the view and the cut tile, once each | complete; "... some areas were not loaded ..." where a row was lost with a tile let go (point 5 of §2.6) | yes |
```

**A8. Section 2.4, order 24. NOT BLOCKING**

OLD
```text
| 24 | The same view planned again at the cut | nothing | budget line | yes |
```
NEW
```text
| 24 | The same view planned again at the cut | nothing, but for order 20 | budget line | yes |
```

**A9. Section 2.6, point 5. NOT BLOCKING**

OLD
```text
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. It exists today and may happen somewhat more often.
```
NEW
```text
5. **A feature on a boundary** whose owning tile is let go can leave the view until the next move. It exists today and may happen somewhat more often. The line then says that some areas were not loaded, which is true, and the next move asks for the tile again.
```

**A10. Section 2.2, five places more. NOT BLOCKING**

OLD
```text
| Session, comment in the `hasHeadroom` accessor | "(below)" becomes the new place |
```
NEW
```text
| Session, comment in the `hasHeadroom` accessor | "(below)" becomes the new place |
| Canvas, doc of `currentViewportTileKeysRef`, both paragraphs that say the latch does not read it | its keys never count as cut tiles, but the latch now reads it for the sum |
| Canvas, doc of `coveringTileKeysRef` | one clause: the sum reads the protection set, not this one |
| Session, doc of `isTileWhole` | a partial mark reads as the render budget only where the view fills it |
| Session, comment at `extraProtectedKeys` in `handleViewportChange` | "channel 1, eviction protection ONLY": the look's vertices now also count in the sum |
```

**A11. "What a user meets", one row more. NOT BLOCKING**

OLD
```text
| Leave the area and come back | It is asked for and comes whole, but the budget line can stay | The complete sentence, except in the band of §2.6 |
```
NEW
```text
| Leave the area and come back | It is asked for and comes whole, but the budget line can stay | The complete sentence, except in the band of §2.6 |
| After the area has filled, pan back to ground just outside that view | It is still on the map | It may have been let go to make room, and is then loaded again |
```

**A12. Section 5, step b. NOT BLOCKING**

OLD
```text
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; the chosen tile is whole; not white at b6; complete |
```
NEW
```text
| b | nothing asked at any notch; budget line; white at the last notch in at least one try | at the first notch with a sum below 1,800,000, probably b1, the chosen tile is asked for once and the waiting ones start; if it is cut again, once more at a later notch; the chosen tile is whole; not white at b6; complete, or "... some areas were not loaded ..." where a row was lost with a tile let go |
```

**A13. Section 2.8, what the note's fencing changes. NOT BLOCKING.** I place the changes above the proposal, so that its long line stays as both gates read it.

OLD
```text
**ADR-028, a dated note at its end** (proposal; nothing above it is edited):
```
NEW
```text
**ADR-028, a dated note at its end** (proposal; nothing above it is edited). The architect's form gate changes six places of the text below, for the fencing:
- "the tiles that plan protects" becomes "the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view)";
- "Protection, cover and planning are unchanged." becomes "Protection, the cover, the headroom rule and the drain rule are unchanged; what a plan asks for changes with the latch.";
- "What that last note left out:" becomes "What the note on a tile stopped by a Cancel left out:";
- before those words comes: "That note also says that the latch does not count the first look's rows: the look still never counts as a cut tile, but its vertices count in the sum.";
- "Left:" gains "a feature on a boundary that went with the tile that held it, until the next move,";
- "a budget sentence over a view that is whole" becomes "a budget sentence at rest over a view that is whole".

The text:
```

**A14. Section 9, O5. NOT BLOCKING**

OLD
```text
- **O5.** A walkthrough row for a hand. Default: none; if the head run shows steps a hand can follow, one joins by a class 9 amendment before the build gates.
```
NEW
```text
- **O5.** A walkthrough row for a hand. Default: no new one. Row K3 already shows this case and is queued for the next sitting. If the head run shows steps that K3 does not hold and a hand can follow, a row joins by a class 9 amendment before the build gates.
```

**A15. Section 9, the larger map's line. NOT BLOCKING**

OLD
```text
| a larger map asks by itself | session, ADR-028's end | its ask must go through a plan, so that the flag is judged |
```
NEW
```text
| a larger map asks by itself (`a-larger-map-asks-for-the-added-ground-by-itself`) | session, ADR-028's end | its ask must go through a plan, so that the flag is judged. It reads orders 21 and 22 here again, and its own order over the render budget |
```

## To the advisor
1. The six changes to the note (A13), for the fencing after the build gates.
2. Gate line G: the covering form's own amendment, with the six points of answer 5, before either piece merges.
3. A node each for the band and for the first look's whole protection.
4. The table of section 2.5 for the human's list should be the one after A2 to A5.

## Files read
- **In the worktree of pull request 502, in part unless said:** `candidateArmSession.ts`, `residencyStatus.ts`, `WorkingCanvas.tsx`, `tileGridConstants.ts`, ADR-028 (whole), `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`.
- **On main:** form.md (whole); ADV-2026-12-26-33, -45 and -46; the architect's paper; the tester's report; `tileIngest.ts`, `tileResidentSet.ts`, `renderTrace.ts`; docs/01, 02, 08 and 09; ADR-006, 010, 019 and 020; AUTONOMY sections 21 and 31; the preregistration template; the directive of 2026-12-17; the covering form; the larger map's draft to its order 7, with its order 15; the two narrow reads of pull request 502; `capabilities/default.json`; the nodes in `PLAN.yaml`.

**Not read:** the reviewer's gate of this form, which I did not look for; the last 278 lines of the covering form, except by search; the rest of the larger map's draft; the form on several features, except by search; ADR-019 and ADR-020 outside their decision parts; the diff of 502's last commit.

**Departures**
- I read form.md whole, section 2.5 included, before I made my own list of sentences. The list was then made from the source file, but it was not made blind.
- I recomputed no hash and no byte size; form.md's are as the brief states them.
- I did not measure my time against the 60 minutes.

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
