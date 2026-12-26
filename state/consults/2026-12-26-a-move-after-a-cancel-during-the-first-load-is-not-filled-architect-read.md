READ: a move after a Cancel during the first load: untrue sentence today none new (the one on the careful side that the ADR note already names); variants 9; the repair recommended the move ends the standing Cancel also while no tile frame exists, product lines 8; inside the design yes; ADR a note; new string no; orders 24, reads complete with a view unfilled 0; tests 7; form full; open points 9; posture changes nothing yes

Everything here is read, nothing was run. Every outcome of a test or a run is a PREDICTION. "Session" is frontends/shell/src/residency/candidateArmSession.ts at bc11dfd9; "the look" is the untiled first load; "the frame" is the tile grid; "the wait" is the session's debounce of 120 ms.

## 1. What happens today

1. **Press, no frame.** `handleCancelScan` (App.tsx) calls `relinquishFill`. It drops the wait and does not stop the look, because `manager.gridFrame` is null. It sets `relinquishClearPending`. `emitResidencyRelinquished` sets `lastEmittedRelinquishedUntiled` and sends "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it."
2. **Move.** `onViewportChanged` starts the wait. At its end `handleViewportChange` calls `manager.onCameraChange`, which answers `no-frame`. The line `if (outcome.kind !== "planned") return;` leaves, and **nothing remembers the move**. This is the fault.
3. **The look ends** (`onTerminal` in `issueUntiledQuery`). The frame is made. The stopped sentence is sent again with a fresh count: "Filling stopped — showing N features already loaded; the rest of this view was not loaded." The block that plans the shown view is refused by term (iii) `!relinquishedReEmitted` and term (vii) `!relinquishClearPending`.
4. **The next move** plans, because a frame now exists.

| # | Variant | On the screen after the look's end | Sentence | True |
|---|---|---|---|---|
| a | Press and move before the first batch | The automatic fit replaced the moved view; the look's rows only | Filling stopped | yes |
| b | Press after the first batch (or before it, with the move after the fit) | The moved view; the look's rows only | Filling stopped | yes |
| c | Press or move after the look has ended, at the row limit or below it | A frame exists: the move is planned and filled | as after any move | yes; not this fault |
| d | Several moves | As one. A move whose wait is still open at the look's end is planned | Filling stopped, or the fill's own | yes |
| e | A zoom | As a move | Filling stopped | yes |
| f | Zoom to layer or to selection | As a move once rows have come; Zoom to layer before that does nothing | Filling stopped | yes |
| g | No move, or only the automatic fit | Nothing is asked for, which is right | Filling stopped | yes |
| h | The map made larger | If the canvas reports the view, swallowed as a move; right after an automatic fit nothing is reported | Filling stopped | yes |
| i | A project with a saved view | No fit follows, so as b from the start | Filling stopped | yes |

One careful-side case: where the look brought the whole file, "the rest of this view was not loaded" is said though nothing is missing. The ADR-028 note of 2026-12-26 already names that kind. While the look runs, the N in "Tile filling stopped" is the count at the press and does not grow.

## 2. What should happen

**The rule holds without exception.** A Cancel ends the filling of the view on the screen when it is pressed. A later move is a new look and is asked for, at the look's end if no frame exists before.

- It agrees with the rule I recommended for the larger map. The frame's absence delays the answer; it is no reason to lose the question.
- In variant a the view asked for is the fitted one, since that is what is shown. This matches orders 9 and 23 of the form on a Cancel inside the wait.
- With no move, nothing is asked for. That form's H2 and claim C4 stay.

**The look going on after a Cancel is not this piece's matter.** It is the human's ruling (entry 35), written into ADR-028 Amendment 2 (a): the frame is anchored on that look, so stopping it early would fix the grid on a cut-off extent. The sentence says so. A change there is another node and the human's.

## 3. The ways to repair it

**B, recommended: the move ends the standing Cancel, also while no frame exists.** In `handleViewportChange`, the one early return becomes:

```ts
if (outcome.kind !== "planned") {
  if (outcome.kind === "no-frame" && lastEmittedRelinquishedUntiled) {
    relinquishClearPending = false;
    lastEmittedRelinquishedUntiled = false;
    deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
  }
  return;
}
```

- **Lines:** 7 added, 1 removed. One file, no new state, no new event kind.
- **Effect:** from the end of the move's wait the open is as if nobody had pressed. The status line is empty while the look runs, and the existing block at the look's end plans the shown view.
- **A press after the move** sets both flags again. Nothing is asked for at the look's end, and the stopped sentence stands.
- **Why this guard.** `lastEmittedRelinquishedUntiled` means that the still-running sentence stands and that look has not ended. With `relinquishClearPending` alone, a move made after a look that failed or brought no geometry would empty the line with nothing running and nothing asked for.
- **Not a breach of an earlier condition.** I asked that no code refuse a view at the wait's end because a Cancel stands. This does the reverse: the view consumes the Cancel. The form should say so.
- **Not to move:** the `firstLookFailureStanding` block. Its sentence must stay until a real plan.
- **Case for the source comment (AUTONOMY §31):** a press while no look holds a handle, inside the ticket's round trip, sets the latch but not the flag, so a later move is still lost. On an open the button is not drawn then, so I find no route in the shipped app. A test reaches it by calling the session directly.

The others:

| Way | Lines (estimate) | Why not |
|---|---|---|
| A. A new flag "moved since the press", read at the look's end | 10 to 12 | Works, but is new state to clear in three places, and "Tile filling stopped" stays up after the move |
| C. Compare the shown view with the view at the press | 10 | The automatic fit alone would count as a move; breaks H2 and C4 |
| D. Keep the wait open until a frame exists | 10 to 15 | Changes opens where nobody pressed, and the meaning of term (viii) |
| E. Let Cancel stop the look, or make the frame early | large | The human's ruling and the grid's anchor; not this piece |

**Design and ADR.** B is inside the present design. ADR-028 needs a **dated note, not an amendment**: Amendment 2 (a) says "future planning is unaffected", and B makes that truer. The note supersedes by name:
- in the note of 2026-12-26, "What is left": "A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does";
- in the note of 2026-12-23, the clause "unless a Cancel came first", which must become: unless a Cancel came after the last move (paraphrase).

It should also say that the stopped sentence now has one more clearing transition, a move with no frame. ADR-006: derived state only, class 1; no wire change.

**Strings.** No new string; only the moments of existing ones change. If one is wanted after all, it is the human's or the advisor's to word. I word none.

**Two texts of KNOWN-LIMITATIONS.md become untrue or incomplete, and the form must carry both:**
- **Item 64, source comment:** the clause on a move made after the press while no frame exists.
- **Item 113.** The bullet "If you press Cancel during the first load after an open, …" says the bar tells of the stop and not of the failure. After B, if a move follows the press and the load then fails, the bar does say that it failed. Its source comment says a pan or zoom during the first load after an open "does not change what the status bar says of that load"; after a Cancel it now does. The words are the advisor's.

Items 7, 56, 68, 107 and 110 stay true as I read them.

## 4. The orders of events

"Plan" means tiles asked for at the look's end, of the view then shown.

| # | Order | Asked for (after B) | Sentence at rest | True |
|---|---|---|---|---|
| 1 | Press, move on the empty map, fit, end | the fitted view, once | the fill's own | yes |
| 2 | Press after the first batch, move, end | the moved view, once | the fill's own | yes |
| 3 | As 2, the wait still open at the end | the moved view, at the wait's end (as today) | stopped until then, then the fill's own | yes |
| 4 | Press, several moves | the last view, once | the fill's own | yes |
| 5 | Press, zoom or Zoom to layer or selection, with rows | that view, once | the fill's own | yes |
| 6 | Press, no move | nothing | Filling stopped | yes |
| 7 | Press, move, wait over, second press | nothing | Filling stopped, fresh count | yes |
| 8 | Press, move, second press inside the wait | nothing | Filling stopped | yes |
| 9 | Press, move, press, move | the last view, once | the fill's own | yes |
| 10 | Then an Apply | the new look's end plans | the fill's own | yes |
| 11 | Then a Clear | as 10 | the fill's own | yes |
| 12 | Then a new Colour by, attributes not held | as 10, view kept; a waiting move is dropped and the shown view planned | the fill's own | yes |
| 13 | Then a new Colour by, attributes held | nothing of its own; as 2 | the fill's own | yes |
| 14 | Then a refused Apply | a new look over the last reported view; its end plans | the fill's own | yes |
| 15 | Press, move, the look fails before any row | nothing; no frame | the failed-load sentence, not "Filling stopped" | yes |
| 16 | Press, move, the look fails after rows | nothing until the next move | part of the view failed to load | yes; unfilled, and said |
| 17 | Press, the look fails, then a move | nothing | Filling stopped (the guard keeps it) | yes |
| 18 | Press, move, the look ends clean with no geometry | nothing; no frame | none, as in an open with no Cancel | nothing is claimed; named |
| 19 | Press, map enlarged | a reported view: as 2. After a fit, none reported: nothing | the fill's own, or stopped | yes |
| 20 | Press, move, map enlarged or made smaller | the size shown at the end | the fill's own | yes |
| 21 | Press, move, the file changes or another is opened | nothing; the session ends | none; the strip speaks | yes |
| 22 | Project with a saved view: press, move, end | the moved view, once | the fill's own | yes |
| 23 | Press, move, the look brought the whole file | the shown view, once | complete, once every tile is whole; today "the rest … was not loaded" | yes |
| 24 | Press, move, the look goes over the render budget | as in an ordinary open | the budget sentence, which the stopped one hides today | yes |

**No order gives a complete sentence over a view that was not filled.** `isFillComplete` needs `hasPlanned`, which only a real plan sets, and B does not touch it. Amendment 2 (c) holds: a stopped fill cannot read complete until a fresh plan runs.

Also left as they are: a map with no size at the look's end gives no view to plan, and the line stays empty.

## 5. The tests

All go in candidateArmSession.fitAfterMove.test.tsx, in a new `describe`, over the real canvas and session. `plans()` in that rig also counts `no-frame` calls, so tests count from the look's end. All colours are predictions.

| Test | Steps | Assertion | On the base | Mutation that turns it red |
|---|---|---|---|---|
| N1 | Batch, press, move to V, wait over, look ends | One plan, of V; filled; complete sentence | red | NA: delete the new inner block |
| N2 | Press, move on the empty map, wait over, first batch fits, look ends | One plan, of the fitted view; complete | red | NA |
| N3 | As N1, second press after the wait | No plan, no tile request, stopped with a fresh count | green | NB: drop terms (iii) and (vii) together (H2 falls too) |
| N4 | As N1, reading the words | No sentence from the wait's end to the look's end; no "Filling stopped" at it; complete at rest | red | NC: delete the new block's `candidate-fill-progress` line |
| N5 | Press, move, wait over, look fails before any row | The failed-load sentence | red | NA |
| N6 | Press, look fails before any row, move, wait over | The stopped sentence stands; no event sent | green | ND: guard on `relinquishClearPending` instead |
| E2 | Frame exists; move; inside the wait `reissueUnrestricted(null, filter, { keepCamera: true })`; look ends | No plan from the old wait; one plan at the look's end; filled | green | NE1: delete `cancelViewportDebounce();` in `reissueUnrestricted`. NE2: put `debounced.cancel();` there alone |

- E2 is the one ADV-2026-12-26-01 item 6 orders. The rig's `reissue` has no `keepCamera` argument; call the session directly or add one.
- P1 to P8 and H1 to H4 stay green unedited; H2 guards "no move". By a search of call order in candidateArmSession.test.ts I found no test there that presses with no frame and then moves.
- **One run of the app** at base and at head, with the real button, on a file whose first load lasts long enough to press and move by hand. That proves the seam from the button to the tiles.

## 6. What meets it

- **After a Cancel a move fills the view:** touches the loop in `relinquishFill`, where no tile exists without a frame. A clean merge could leave two notes at the end of ADR-028, or two edits of one doc comment, that contradict each other.
- **A larger map asks:** safe only if its ask goes through the one wait. A clean merge could still lose it where the ask is conditional on `hasPlanned` or is sent only as `viewShown`: with no frame, nothing would then end the Cancel.
- **The covering piece:** the plan at the look's end after a Cancel is a new occasion for it. A clean merge could miss it if that piece assumes that no plan follows a press with no frame.
- **Several features:** cannot say; its code was not read. I know of no shared line in the session.
- **The release branch:** takes nothing of it. Whether the fault stands there was not read; a later copy without `cancelViewportDebounce()` in `relinquishFill` would fail order 8.

## 7. Size

- **Product:** 8 code lines in the session, and about 15 to 20 comment lines: `relinquishFill`'s interface doc ("Known and left …"), term (vii)'s comment, the docs of the two flags, and the doc of `candidate-fill-progress` in residencyStatus.ts.
- **Tests:** about 150 lines; I would set the ceiling at 230.
- **Files:** 5, beside the form: the session, residencyStatus.ts, the test file, ADR-028, KNOWN-LIMITATIONS.md.
- **The full form is owed.** AUTONOMY §21a names a "cancellation guarantee (ADR-018)" and any property currently under test. §21c also closes the short form for new user-visible behaviour and for more than 150 changed lines, tests counted.

## 8. Posture

- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; the same requests on the same channel.
- What the page may call, or capabilities/: changes nothing.
- "Opening a tool never moves the map.": not touched.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": not touched.

## 9. Open points for the advisor

1. **Base.** Build only after both Cancel pieces have merged, and never beside another piece on the session. The node's `depends_on` is empty today. Default: yes, and add both.
2. **Note or amendment.** Default: a note that names the two passages of part 3.
3. **The empty line after the move**, while the look runs. Default: yes, as in an open with no Cancel; the scan's own progress text still shows.
4. **No draft to the human**, since no word changes and each sentence that newly shows is true. Default: yes; both gates get a table of the sentences before and after.
5. **Item 113's bullet and comment, and item 64's comment.** Default: in this piece, worded by the advisor after the build gates.
6. **The count in "Tile filling stopped"** does not grow while rows arrive. Default: leave and name.
7. **A clean look with no geometry, or a map with no size,** leaves an empty line. Default: leave and name.
8. **One app run** at base and at head. Default: yes.
9. **E2 in the same test file** as the rest. Default: yes.

**Not read:** ADV-2026-12-26-02 (it was not in the tree I was given); the form and rulings of the larger map; the code of the covering piece and of several features; the release branch; App.tsx's tests; the walkthrough. Of the PLAN node I read its title and fields, and of AUTONOMY only §21; both, outside the brief's reading list, were read in the main checkout. ADR-028 was read in Amendment 2 and the notes from 2026-12-23 on, not in Amendments 1, 3 and 4 this time.

REPORT PATH: state/consults/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-not-filled-architect-read.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. It is the ground for the form of the node; nothing in it is ruled.**
