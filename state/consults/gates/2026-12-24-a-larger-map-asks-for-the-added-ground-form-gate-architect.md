VERDICT: PASS WITH NOTES — a larger map asks, form gate, architect: blocking 4; corrections 17; orders right 18 of 19, an order missed 2; clauses of item 39 true 14 of 15, of item 110 7 of 8, of the note 11 of 14; the three rules kept yes; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against main at 03a8f45d

Everything here is by reading. Nothing was run.

## What blocks

The design is right and the code of §2.1 stands as drafted. Four texts are untrue or leave a hole. The pairs close them.

- **A1:** §0 says nothing is asked after a first load that failed. If a plan had already run, the map does ask.
- **A3:** claim C3 is falsified by the form's own order 7 and its test V15.
- **A8:** the ADR-028 note.
  - It promises a plan after a Cancel and where every row is held. The code gives none.
  - It says nothing is asked after every failed first look. That is not so.
  - §2.5 says the two old sentences are named in it. They are not.
- **A9:** repair A merges first and adds test L7 to the same test file. L7 ends on the not-loaded sentence after the map grows. This piece turns it red, and §4.3 calls an unlisted red test a stop.

## 1. The mandate

The form does what was approved, no more and no less.
- Item 2 of the approved draft ADV-2026-12-24-02 says: "The advisor may have a piece prepared that makes a larger map ask for the added ground by itself", and "Its new words for item 39 come to me before any code of it is written." §0, §8 and §9 hold to both.
- **The human's beside item 39's words:** one thing. The question put to them should say plainly that the second half of their OPEN-2 (A) ends (a size change asks for nothing before the first reported view). The draft's question implies it and does not name it.
- The advisor's, under the delegation: item 110, the ADR note, row V6.

## 2. The human's three rules

- "Opening a tool never moves the map." **Kept.** `viewShown` writes no camera; a plan writes none. The one way a request can move the map is a batch that meets an unspent automatic fit.
- "Scrolling never changes a control that is not open." **Not touched.**
- "An operation says which records it will use, and how many when that is known, beside its button." **Kept.** There is no operation and no button here.

**The draft's finding is true of the code.** After a refused filter, the reload carries an area. If it finds no row, `hasPlanned` is true and `hasAutoFitRef` is still false. A new tile's first batch with an extent would then fit the camera.

**Does the condition close it?** In every order an operator can make at will, yes. The batch that sets `latestUnionedExtent` also spends the fit. One hole is left:
- `applyFilter` calls `resetFitForNewGeneration` a second time after the request is issued.
- A tile batch from a move made inside that round trip leaves the extent set and the fit owed.
- This is timing inside one request round trip, and the look's next batch refits today anyway. It does not block; A2 and A7 name it.

I found no other way. `pendingViewportChange ||` adds no new risk, because a plan was already coming.

## 3. The constitution

- **docs/01, "Never block the canvas" and principle 7:** kept. A size step costs range arithmetic and one timer. A Cancel within 120 ms of the change does not stop the plan, as after a pan today; order 10 declares it.
- **Principle 8:** improved. The line is silent during the fill and speaks of the whole view after.
- **ADR-010 rule 5:** kept. Known-missing ground never reads complete.
- **ADR-006 class 1:** right. Derived state only.
- **ADR-028:** a note is needed. The protection, the latch and the cover are untouched.
- **§0's table of reasons:** each is answered and none is missing.
- **OPEN-2 (A), first half:** truly kept. The first look is neither stopped nor sent again; nothing on this route calls `reissueUnrestricted` or cancels the look. The old form's §8 item 4, a block on sight, is superseded and should be named as such (see the advisor's list).

## 4. The route (§2.1)

**Right.** The canvas reports a view. The session owns planning and decides. App only passes the call on.

Reporting from the canvas instead would write `lastQueriedRef` and `lastViewportBboxRef` and restart the load on the other arm.

On the other arm `candidateSessionRef.current` is null, so the call does nothing there. A later comparison stays honest only if it declares this change. The note says so, and Amendment 3's fifth consequence exists.

**One correction.** The canvas's comments do not all stay true:
- At `onViewportWithinLastQuery`: "the caller issues no query for it".
- In `onResize`: "a change of size that asks for nothing because no area was last asked for".

A12, A13, A15, A16 and A17 make these comment-only edits.

## 5. The orders

- **8, 10, 11, 14, 15, 18:** right. In 14, a stop cancels the wait; after a source change the manager refuses the plan and no status follows.
- **2:** right only if no move was planned since the reissue (A5).
- **Missed:** 20 (first look failed after a plan) and 21 (a move planned while a second look runs, then a larger map). Both are in A6.
- **A chain of plans?** None found.
  - The form's reason is inexact. `.status-bar` has a fixed height (`--status-h`), so the status line never changes the map's height.
  - The attention strip does: its grid row is `auto`. On this arm a failed tile raises nothing there, because the session has no route to the condition store. So a fill cannot feed itself through it. Closing a notice does make the map larger, once. See A14.
- **A sentence at rest that is untrue:** none, in any of the 21.

## 6. The load (§2.7)

Bounded: `MAX_IN_FLIGHT_TILE_STREAMS` is 3 and `MAX_QUEUED_TILES` is 512, so 515. No speed is claimed. Two sentences are too wide (A10, A11).

The cut is easier to reach than "rare". The runs' 408 by 612 map had 54 tiles. On a large screen, maximising from such a window needs about 26 times the area, by arithmetic more than 515. Item 110 should name it.

## 7. The clause table

**Item 39 as it would read** (the human's wording)

| Clause | Verdict | Where |
|---|---|---|
| grows, asks for the part outside, no pan or zoom | true | `viewShown`; `onResize` |
| the same after a file is opened | true | order 4 |
| after a filter Apply, Clear or card change | true | order 4; exception in item 110 |
| after a new Colour by | true | order 4 |
| after the map fits itself | true | orders 3, 4 |
| while the first load runs, asks when it ends, for the size it then has | **not always** | order 21: after a pan it asks sooner |
| shrinks, asks for nothing | true | order 6; a shrink inside a wait (order 7) goes to the source comment |
| because already inside that area | true | `coverContains` |
| holds every feature, can ask for nothing | true | the exemption |
| after Cancel, can | true | order 9 |
| after a first load that failed, can | true | orders 13, 20 |
| in the cases item 110 names, can | true | orders 16, 18 |
| Zoom to layer counts as a zoom | true, unchanged | |
| with none, does nothing | true, unchanged | |
| the number is kept | true | |

Words that would be true:
- For the sixth clause: "While the first load after one of these still runs, the map asks at the latest when that load ends, for the size it then has."
- If item 110 names the cut plan, the end of the "After Cancel" sentence should become: "a change of size can still leave ground that the app does not ask for until the next pan or zoom." This is true for Cancel, a failed load and each case of 110. "Ask for nothing" is not true of a cut plan, which asks for a part.

**Item 110 as proposed** (the advisor's wording)

| Clause | Verdict |
|---|---|
| title | true |
| asks by itself (item 39) | true |
| "It can fail to do so in two cases" | **untrue**: Cancel, a failed load and the cut plan are others |
| a refused filter whose reload finds nothing in its area | true (order 16) |
| the first load held all and the map later let some go | true (order 18) |
| the line then says the quoted sentence | true; it matches the constant |
| the app does not check for features there | true |
| a small pan or zoom loads what is missing | true for both cases; for a cut plan, part by part |

Proposed body: "A larger map asks for the added ground by itself (item 39). Beside the cases item 39 names, it can fail to do so after a filter was refused, when the load that brings the map back finds no feature in the area it asks for; and when the first load held every feature that passes the filter and the map later let some of them go to make room. And when a much larger map needs more new areas than the app asks for at once, it asks for those nearest the middle and leaves the rest. The line then says *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground. A small pan or zoom loads what is missing; where the app left the rest, it can take more than one."

Two more texts of item 110 become untrue, and the draft does not mention them:
- its found-line, "it adds no request";
- its source comment, which lists cases that end here.

**Agreement.**
- 39 and 110 agree once the count is gone.
- No conflict with 31.
- 107 stays true ("A later pan or zoom over that area asks for it again"), but a larger map past the cover now asks too (order 15).
- A user can follow them.

## 8. The ADR-028 note and row V6

**Both quoted sentences stand word for word** in the earlier notes: the first in the note of 2026-12-23, the second in that of 2026-12-24.

**The note, 11 of 14 true:**

| Clauses | Verdict |
|---|---|
| Trigger: piece prepared; it is the answer | true, 2 |
| Trigger: item 39's words approved | **not yet**; true only when that word is filed |
| What changes | **untrue as a rule** (Cancel; every row held) |
| What does not: the unchanged list; the first look | true, 2 |
| What is left: Cancel; a look for an area that found nothing | true, 2 |
| What is left: a first look that failed | **untrue** where a plan had run |
| Consequences: four | true, 4 |
| Reopen | sound |

A8 gives the replacement. The wording is the advisor's to fence.

**V6:** true, with one change. If Ctrl+B is pressed before the first features come, the open's own fit still moves the map. Replace "and the map does not move" by "and the map does not move when the strip fills". The result log already has a V6 line.

## 9. Runs, stops, order

- **Runs:** enough for what §1 claims. B1 is well chosen: it can falsify §0 before any code. App test A5 and H1 cover Apply, Clear and open; H2 covers Colour by.
- **H3:** `layout.mjs` counts requests only after Zoom to layer, a reported view. `export-view.mjs` shrinks the map. By reading, both stay green.
- **Order:** the docs piece (pull request 480) and repair A first. Right.
- **What each gate must confirm:**
  - **Repair A:** its L7 and its order 14 are rewritten here, not there.
  - **Covering:** every place that says a camera change plans also holds for a change of size, and `onBeforeTileIssue` runs for it. By its Amendment 2 it does. The merged view-shown form's sentence that a change of size neither stops nor starts the statement is superseded.
  - **Several features:** its list closes on "a resize or a change of device pixel ratio;", so this route adds no new way to close.

## 10. The six points

1. **Keep item 110, cut:** yes, but without the count, with the cut plan, and with a new found-line and source comment.
2. **After Cancel nothing is asked:** agree. The user stopped it and the line says so.
3. **Fence the note:** agree, with A8's words.
4. **Order:** agree. Repair A changes the same functions and is a fault.
5. **V6:** agree, with the change in topic 8.
6. **The other forms:** half right. Covering needs no code change. That repair A's cases have no plan is not so: its L7 and its order 14 have one.

## 11. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, `capabilities/`: changes nothing.

Ground: §2.1 is one function in the session that calls an existing wait.

## The pairs

**A1** — §0, "What a user sees". BLOCKING

OLD
```
| Cancel was pressed, or the first load failed | nothing asked | unchanged |
```
NEW
```
| Cancel was pressed, or the first load failed before any plan had run | nothing asked | unchanged |
| The first load failed after a plan had run | nothing asked | the ground fills by itself, as in the first row |
```

**A2** — §0, fact 7. NOT BLOCKING

OLD
```
7. The automatic fit runs once, at the first batch that leaves an extent, while `hasAutoFitRef` is false. A saved view sets that flag. After any batch with an extent it is true until the next reissue. `latestUnionedExtent` is that same extent.
```
NEW
```
7. The automatic fit runs once, at the first batch that leaves an extent, while `hasAutoFitRef` is false. A saved view sets that flag. After any batch with an extent it is true until the next reissue. `latestUnionedExtent` is that same extent. One exception: `applyFilter` resets the fit a second time once its request is issued, so a tile's batch that came between the reissue and that call leaves the extent set and the flag false (§2.4).
```

**A3** — §1, C3. BLOCKING

OLD
```
- **C3.** A map that shrinks, or grows inside the cover, asks for nothing. *False if* a plan runs.
```
NEW
```
- **C3.** While no change waits, a map that shrinks or grows inside the last plan's cover asks for nothing. *False if* a plan runs.
```

**A4** — §2.2, first item. NOT BLOCKING

OLD
```
- Session: the header paragraph "A third moment" gains a fourth; the doc of `pendingViewportChange` ("A second place sets it") gains a third place; the interface doc of `viewShown`.
```
NEW
```
- Session: the header paragraph "A third moment" gains a fourth; the doc of `pendingViewportChange` ("A second place sets it") gains a third place; the interface doc of `viewShown`; the doc of `relinquishFill`, which names a fitted view's plan as the one a Cancel inside the wait does not stop, gains the plan of a change of size.
```

**A5** — §2.3, order 2. NOT BLOCKING

OLD
```
| 2 | after the fit, while the look still runs | the same | silent; true |
```
NEW
```
| 2 | after the fit, while the look still runs, with no plan since the reissue | the same | silent; true |
```

**A6** — §2.3, after order 19. NOT BLOCKING

OLD
```
| 19 | past 515 new tiles, or from a size of zero | the plan is cut as today and not asked again; from zero it is order 4 | not loaded when cut; true |
```
NEW
```
| 19 | past 515 new tiles, or from a size of zero | the plan is cut as today and not asked again; from zero it is order 4 | not loaded when cut; true |
| 20 | after a first look that failed when a plan had already run, once a batch with an extent has come | one plan after the wait; a failed look gives no exemption | silent, then the plan's own result; true |
| 21 | after an Apply, a Clear, a card change or a Colour by, when a move was planned while the look still runs and a batch with an extent has come | one plan after the wait, not at the look's end | silent until the look has ended too; true |
```

**A7** — §2.4. NOT BLOCKING

OLD
```
Orders 9, 13, 16 and 18. One rare order more, by reading: after a Colour by, before its first batch, a pan, a shrink inside the wait and then a growth back. The last growth is not asked for and the line does not say complete.
```
NEW
```
Orders 9, 13, 16 and 18, and the cut plan of order 19. One rare order more, by reading: after a Colour by, before its first batch, a pan, a shrink inside the wait and then a growth back. The last growth is not asked for and the line does not say complete. And one inside a request's round trip, named in the source comment at `viewShown`: an Apply, a move whose tile arrives before the Apply's request is issued, then a larger map before the next batch. The canvas still owes a fit there, which the next batch makes today too.
```

**A8** — §2.5, the note. BLOCKING

OLD
```
> **Trigger.** The human approved on 2026-12-24 that this piece be prepared (ADV-2026-12-24-02), and approved item 39's words. The piece `a-larger-map-asks-for-the-added-ground-by-itself` is the answer to the remainder the notes of 2026-12-23 and 2026-12-24 name. **What changes.** When a change of size makes the view shown need a cell outside the cover of the last plan, and a batch with an extent has come in this generation, that view goes into the session's ordinary wait and is planned when the wait ends. **What does not.** The latch, the protection, the cover, the fit, the limits on requests and the sentences are unchanged. The first look is not stopped or sent again. **What is left.** After a Cancel, after a first look that failed, and after one that asked for an area and found nothing, a change of size alone asks for nothing. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A request of this route that moves the camera, or a chain of plans with no change of size, reopens this as a defect.
```
NEW
```
> **Trigger.** The human approved on 2026-12-24 that this piece be prepared (ADV-2026-12-24-02), and on ____ the words of item 39 of `KNOWN-LIMITATIONS.md`. The piece `a-larger-map-asks-for-the-added-ground-by-itself` is the answer to what two earlier notes left. Two of their sentences stop being true with it, but for the cases under "What is left": "A window enlarged after an automatic fit can show area that is not asked for until the next move." (2026-12-23) and "The added ground is still not asked for until the next move or the next first look." (2026-12-24). **What changes.** When a change of size makes the view shown need a cell outside the cover of the last plan, that view goes into the session's ordinary wait and is planned when the wait ends. This needs a plan in this generation with no Cancel since, and a batch with an extent in it; and it is not done where the exemption of the note of 2026-12-24 holds, because the map then holds every row that passes. Where a view already waits, the view of the new size takes its place. **What does not.** The latch, the protection, the cover, the fit, the limits on requests and the sentences are unchanged. The first look is not stopped or sent again. **What is left.** After a Cancel, after a first look that failed before any plan had run, and after one that asked for an area and found nothing, a change of size asks for nothing while no view waits. Where the exemption held at the change of size and the rows are let go later, nothing is asked for until the next change of size or move. A plan cut at the queue's limit is not asked for again by itself. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A request of this route that moves the camera, or a chain of plans with no change of size, reopens this as a defect.
```

**A9** — §4.3, last row. BLOCKING

OLD
```
| A4 | the same through the other call | L14 |
```
NEW
```
| A4 | the same through the other call | L14 |
| L7 of repair A (in the file of V1 to V20b: its look fails after the plan, then the map grows past it) | complete at the first size; then ends filled | its recorded M8 |
```

**A10** — §2.7. NOT BLOCKING

OLD
```
- A cell is asked for twice only if a smaller plan in between dropped it, or it was let go to make room.
```
NEW
```
- A cell is asked for twice only if a smaller plan in between dropped it, it was let go to make room, or its stream failed or was refused.
```

**A11** — §2.7. NOT BLOCKING

OLD
```
- A shrink alone adds none.
```
NEW
```
- A shrink inside the last plan's cover, while no change waits, adds none.
```

**A12** — §2.1. NOT BLOCKING

OLD
```
No change in the canvas, `viewportAfterResize`, the manager, `settledState`, the constants or any string. The canvas's comments say that the canvas asks nothing, which stays true; the file is not edited.
```
NEW
```
No change of code in the canvas, `viewportAfterResize`, the manager, `settledState`, the constants or any string. Two comments of the canvas become untrue and are changed (§2.2).
```

**A13** — §2.2, last item. NOT BLOCKING

OLD
```
- `App.tsx`: the comments at `onViewShown` and `onViewportWithinLastQuery` that say "no query" say that the session may plan.
```
NEW
```
- `App.tsx`: the comments at `onViewShown` and `onViewportWithinLastQuery` that say "no query" say that the session may plan.
- `canvas/WorkingCanvas.tsx`, comments only: the prop doc of `onViewportWithinLastQuery` ("the caller issues no query for it"), and the comment in `onResize` that calls this a change of size that asks for nothing. Each says that the canvas asks for nothing and that the session may plan.
```

**A14** — §2.3, the paragraph after the table. NOT BLOCKING

OLD
```
Fills do not feed themselves: a plan covers the size it was made for, and a map that then shrinks or returns to that size is inside the cover (orders 5 and 6). So a status line that changes the map's height by appearing cannot start a chain.
```
NEW
```
Fills do not feed themselves: a plan covers the size it was made for, and a map that then shrinks or returns to that size is inside the cover (orders 5 and 6). The status bar has a fixed height, so its line never changes the map's. The attention strip does change it, but on this arm a tile that fails or is refused raises nothing there. A notice that is closed makes the map larger once, and that is order 4.
```

**A15** — §5, stops. NOT BLOCKING

OLD
```
**Stops, to the advisor:** a try where the larger map is not filled, or complete stands with a feature in view undrawn; centre or zoom changed; more than one run of requests after one change of size; a suite of H3 that fails; any need to change the canvas, the manager or a string.
```
NEW
```
**Stops, to the advisor:** a try where the larger map is not filled, or complete stands with a feature in view undrawn; centre or zoom changed; more than one run of requests after one change of size; a suite of H3 that fails; any need to change a code line of the canvas, the manager or a string.
```

**A16** — §7. NOT BLOCKING

OLD
```
| `App.tsx`, `residencyStatus.ts` (comments) | 8 | 13 |
```
NEW
```
| `App.tsx`, `residencyStatus.ts`, `canvas/WorkingCanvas.tsx` (comments) | 8 | 13 |
```

**A17** — §7. NOT BLOCKING

OLD
```
Five code files. Words (KNOWN-LIMITATIONS.md, ADR-028, walkthrough) apart. Over a ceiling: class 8, §7 not edited. **Stop** past 110 product or 900 test lines.
```
NEW
```
Six code files. Words (KNOWN-LIMITATIONS.md, ADR-028, walkthrough) apart. Over a ceiling: class 8, §7 not edited. **Stop** past 110 product or 900 test lines.
```

## To the advisor, in one place

1. **Item 39, for the draft to the human:** the two replacement sentences of topic 7, and a question that names the end of OPEN-2 (A)'s second half. Its source comment also needs the inside-the-wait shrink and the smaller causes of growth, such as a closed notice.
2. **Item 110:** body without a count and with the cut plan; new found-line; new source comment.
3. **The ADR-028 note:** fence A8's words, with the date of the human's approval filled in.
4. **V6:** fence with the one change of topic 8.
5. **Item 107:** true as it stands. Decide whether it should also name a larger map.
6. **The refill-after-resize form's §8 item 4** (a query on a size change before the first reported view): superseded on the human's word. Record it once in this form's Authority or by your ruling.
7. **Covering's gate:** confirm "camera change" includes a change of size.

## Files read

- The two drafts, and repair A's form (draft whole; the filed form by search).
- On main at 03a8f45d:
  - `candidateArmSession.ts` and its view-shown test, whole; `App.viewShown.test.tsx`, whole.
  - `WorkingCanvas.tsx`, `App.tsx`, `tileViewportStreamManager.ts`, `tileGrid.ts`, `residencyStatus.ts`, `styles.css`: the parts concerned.
  - `viewportBbox.ts`, `debounce.ts`.
  - The merged view-shown form, whole. The refill, covering and several-features forms, in part.
  - ADR-028 (its notes from 2026-12-22 on and Amendment 3's consequences); ADR-010 rule 5; the status lines of ADR-019 and ADR-020; docs/01's principles by search.
  - Walkthrough Part V.
  - Rulings ADV-2026-12-24-01, -18, -21, -22; the draft -02 and its approval; the 2026-12-17 directive.
- `D:/wt/kl39-1224/KNOWN-LIMITATIONS.md`: items 31, 39, 107, 110.

## Not read

- docs/09, the bodies of ADR-019 and ADR-020, and `capabilities/default.json`. Posture rests on §2.1's change, which touches none of what they govern.
- The covering and several-features forms in full; the filed repair A form in full; the e2e suites beyond searches; the engine and the kernel.
- The custodian must check by script that each OLD stands once. I checked by eye.

## Departures

- One missed order (inside a request's round trip) is not in the count of 2; A7 records it.
- The count of the note's clauses takes the list of unchanged things as one clause.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-map-asks-for-the-added-ground-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (25460 bytes, sha256 d04b6e3e3a6fe2623436e190c5e0805e26ec7daf07aa40d1aa4fdf92b2eef1b2). The custodian's script finds each of the seventeen pairs once in the draft; six of them stand on the same place as a pair of the reviewer's: A3 and R7, A4 and R13, A5 and R9, A6 and R11, A7 and R12, A9 and R2.*
