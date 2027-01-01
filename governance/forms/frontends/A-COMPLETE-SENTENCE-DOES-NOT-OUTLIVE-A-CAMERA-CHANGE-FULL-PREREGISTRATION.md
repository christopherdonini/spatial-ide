# A COMPLETE SENTENCE DOES NOT OUTLIVE A CAMERA CHANGE: FULL PREREGISTRATION

- **Path when filed:** governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md
- **Node:** `complete-sentence-does-not-outlive-an-accepted-camera-change`. Grade S3, full form, not built beside another piece on the status path. Built after the empty map's piece has merged. The three comments in `App.tsx` go in only after the open piece on a question before an open has merged; if it is still open when this build starts, the advisor says where they go, and this piece does not change `App.tsx`.
- **Drafted by:** the architect. Another architect and a reviewer gate the form and the build.
- **Authority:** ADV-2026-12-12-13 item 3; ADV-2026-12-31-49; ADV-2026-12-22-36; ADV-2026-12-22-04 item 6; ADV-2027-01-01-25 item 12; ADV-2027-01-01-36, which answers questions A, B and C of the draft; ADV-2027-01-01-38, which rules what both form gates brought.
- **Read at:** code at 7593fcc07 (not on main, so cited by symbol); records at main 7c23e5d35.
- Committed before any code. Changed only by amendments at the end.
- Paths without a folder are under `frontends/shell/src`. "The session" is `residency/candidateArmSession.ts`. "The wait" is its debounce, `VIEWPORT_QUERY_MIN_INTERVAL_MS`, 120 ms after the last change.

## 0. Disclosure

For the draft nothing was run; the reviewer's form gate then tried the change and took it back. The facts were read at the head of the empty map's piece, which is not merged yet. **They are read again at the real base before the build.** A fact that has changed is an amendment before code.

The defect is known and declared in the comment above `residencyStatusText` (`residency/residencyStatus.ts`) and in the comment of limitation 130. `onViewportChanged` in the session marks the change as waiting, forgets `shownBox`, restarts the wait and sends no status. The sentence "Showing all features in view." therefore stands over new ground until the plan. Since the three looks it also has the plain look, which means that everything is shown.

## 1. What may and may not be claimed

**May:** once a reported view reaches beyond ground that the session knows to be whole, the session withdraws the complete sentence in the same call that reports that view, and the line goes at the page's next render.

**May not:**
- that features are missing there; before the request nobody knows;
- that no frame of the new view is painted beside the old sentence; the order of the map's and the page's painting is not shown;
- anything about a feature whose stored box does not enclose it (limitation 90, path (b) of finding F1);
- anything about speed, screen readers, macOS or Linux, or the baseline arm, which never sends this sentence.

## 2. The facts

### 2.1 Every way the view changes

`reportViewport` in `canvas/WorkingCanvas.tsx` is the only caller of `onViewportChanged`. App passes each report on at once (`makeCandidateViewportDispatcher` in `App.tsx`). "Stands" means the complete sentence stands from the first frame to the plan, if it stood before.

| Change | Reaches `onViewportChanged`? | Line today until the plan | Ground really not asked for? |
|---|---|---|---|
| Drag | Yes, at every view-state tick (`onViewStateChange`) | Stands, for the whole drag and the wait | Yes, beyond the planned tiles |
| Wheel | Yes, same handler | Stands | Outwards yes; inwards no |
| Double click | Yes, same handler. The map's controller zooms (comment at `onClick`). Ticks for one click: not shown | Stands | Inwards no |
| Keys | The canvas has no key code of its own; it sets `controller: true`. If the controller moves the view, same handler. Not shown | Stands, if so | As drag or wheel |
| Zoom to layer (`fitToBounds`), the one fit to all there is | Yes, once, in `fitToExtent` | Stands | Yes, if not all was asked for |
| Zoom to selection (`fitToBbox`, one or more features) | Yes, once, same place | Stands | Yes, if outside |
| Automatic fit of a first look | No: `onViewShown`. `ingestAndMaybeEstablishFrame` starts the wait itself | No complete sentence can stand: its batch belongs to a running load | Not applicable |
| Window or panel made larger, after a report | Yes, if the new view leaves the box last reported (`viewportAfterResize`) | Stands | Yes, beyond the planned tiles |
| The same, inside that box | No: `viewShown` | Goes at once to the not-loaded sentence when past the plan | Yes; already told |
| Larger, when nothing was reported | No: `onViewShown`, then `viewShown` | As the row above | Yes; already told |
| Window or panel made smaller | No, or `viewShown` | Stands and is true | No |
| A reopen's or a Recover's camera (`applyView`) | No: `onViewShown`, in the turn of the open | Nothing complete stands: a new first look has just begun | Not applicable |
| The test hook `e2eSetViewState` (development only) | Yes, once | Stands | As a fit |
| A recording | No camera write of its own found. The comment at `cameraRef` names three writers: the handler, `fitToExtent`, the hook | Not applicable | Not applicable |

ADV-2026-12-24-35 item 6 wants a change of size to count as a camera change. A growth that is reported then falls under this piece. One that is not reported is already judged by `viewShown`. What a larger map then asks for stays with its own piece.

### 2.2 Sentences the move makes untrue

- The complete sentence.
- Its form with counted rows, `settled: "complete"` with `unplaced` facts. It says that filling has finished for this view. Its count is still true, but it is one sentence and goes whole, as it does at the plan today.

### 2.3 Sentences that stay, and what keeps them

None of these claims that all is shown.

| Sentence | Why it stays |
|---|---|
| Some areas not loaded (`SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`) | Claims a gap. During the wait its words "for this view" mean the view before |
| Part failed to load (`SETTLED_PARTIAL_FAILURE_TEXT`) | The same |
| Over the render budget, all forms | The same. The next plan judges it |
| Filling stopped (`candidate-relinquished`) | Still true. Only a plan may end it |
| First load failed or refused (W1, W2, the project's sentence) | Still true until something loads |

What keeps them in the code is both records together. The new record alone is not enough: after a Cancel, a new first look or a refused one it can still be true from the sentence before, and then `standingWithinBudgetComplete` is false. The comment at the new record says so.

### 2.4 W2 and its mark

W2 stands only after `reissueUnrestricted` or `relinquishFill` has set `standingWithinBudgetComplete` to false and `hasPlanned` to false. No complete sentence can follow without a plan, and a plan ends the mark. So the new code does nothing while W2 stands. It never reads or writes `refusedLookStanding` or `firstLookFailureStanding`. The move still starts the wait, and `handleViewportChange` still asks again.

### 2.5 Can the session know before the plan?

Yes. Three tests, in this order:
1. The new view lies in the tiles of the last plan (`coverContains`, two index ranges, no loop). Each of those was whole when the sentence was sent, and no load has run since.
2. The first look held every row (`lookDeliveredAll`, as `shownViewIsPlanned` reads it).
3. Every tile of the new view is whole already (`tileCoverForBbox`, then `isTileWhole`). This is ground the user has visited before. The plan would ask for nothing there.

If one holds, the sentence is true and stays.

**The two ways:**

| | Always take it away | Only beyond what is whole (recommended) |
|---|---|---|
| Truth | Never too much, but removes a true sentence | Removes it only when the view holds ground not known to be whole |
| Flicker | Every zoom in and every small pan blinks | See 2.6 |
| Cost | One boolean | One boolean, one function. Test 3 lists the tiles of the view for each event, only while the sentence stands and the view has left the plan |
| Risk | A blinking line teaches people not to read it | A wrong test would leave the untrue sentence; tests C1, C3 and C5 guard it |

Test 3's list is bounded by `MAX_COVERING_TILES` (65,536 tiles). The plan makes that list once after each wait. Test 3 makes it at every report while the sentence stands and the view is outside the last plan, so a long drag inside whole ground makes it at every tick. The list is built whole before the first tile is checked; the check stops at the first tile that is not whole. For a tile, `isTileWhole` can also walk the ids it lost, which has no bound of its own. Past the bound the answer is "not whole". After the sentence is taken away, no later event of that wait makes the list. No claim is made on what it costs in time.

### 2.6 Flicker

The withdrawal sets both records to false, so later events of the same wait send nothing: **one emission for one wait, never one for each event.**

| Case | Changes today | Changes after |
|---|---|---|
| One drag onto new ground, no pause longer than the wait | Off at the plan, on at rest | The same two; off comes earlier |
| A drag or zoom inside whole ground | None | None |
| Ten wheel turns outwards, close together | Off once, on once | The same |
| Ten wheel turns outwards, each given time to fill | Off and on at each turn that needs tiles | The same number |
| Out and back to whole ground within one wait | None | **New:** off once, on at the plan |
| A move inside the wait that ends on new ground | Off at the plan | Off at the move |
| A change of size that is not reported, inside the wait after a move inside whole ground | Off if the shown view lies outside the last plan, on at the plan | The same |

**Screen reader.** App renders the line as an element with `role="status"` and removes it when there is no status. A removal and a new insertion happen today at every fill. What is spoken is not established (limitation 114) and not shown here. The one new insertion is the out-and-back case.

The status bar has a fixed height (`.status-bar` in `styles.css`), so the line's going does not change the map's size.

### 2.7 Who else reads this state

- `settledState` and `isFillComplete`: not changed. Their inputs are not changed.
- `residencyStatusLook`: the plain look goes with the sentence, because the element goes.
- `residencyStatus` is read in `App.tsx` alone. The export, the Table and the recording do not ask it (search of non-test sources). The render trace writes its line in `emitResidencyStatus`, which this piece does not call, so no trace line is added.
- `layout.mjs` (step FILL): drags, waits for quiet, reads once. Same end.
- `regression.mjs` (steps K7 and FIND): zooms out, waits for quiet, then polls for a final sentence. Same end.
- `unplaced-rows.mjs` (E1, E2, E3): moves by the hook, waits for quiet, then polls. Same end.
- `unplaced-rows-timing.mjs`: its Q2b takes the time of the last change of the line. That moment can now differ where a move passes over new ground and ends on whole ground. Old and new values are then not comparable. It is a measuring suite and is not run here.
- `broken-row.mjs`: the failed sentence stands at its drag and stays.
- `failed-first-look.mjs`, `open-fills-fit-view.mjs`: no move before the reading.
- `failed-connection.mjs`: its pan follows the failed-load sentence, which stays.

**Passing too early:** a suite that polls for the sentence straight after a move can today read the old one. After this piece it cannot when the move reaches new ground. It still can inside whole ground, where the sentence is true.

Unit tests that count status events after a move: `candidateArmSession.test.ts`, its siblings `.viewShown`, `.fitAfterMove`, `.unplacedRows`, `.refusal`, and `App.viewShown.test.tsx`. I found none that must go red. The suite decides.

### 2.8 A waiting change that is cancelled

`cancelViewportDebounce` sends nothing.

| Cause | Line afterwards | True? |
|---|---|---|
| Apply, Clear, a card change, Colour by, the second request after a refusal | `reissueUnrestricted` cancels and sends `query-issued` in one turn: empty | Yes |
| Cancel | The app draws no Cancel while nothing loads. If `relinquishFill` runs, it sends the stopped sentence | Yes |
| Stop, second open | The open goes; App drops late events by the dataset guard and clears the line | Yes |
| End of the session | App hides the line (`shownResidencyStatus`) | Yes |
| `cancelPendingViewportChange` with no reissue after it | Empty, if it was taken away. In `applyFilter` this needs a replaced dataset or an ended session, the two rows above | Yes |

### 2.9 The two lines of ADV-2026-12-22-36 item 2

1. *No line during a first open after a move onto rows already cut.* **Not touched.** No complete sentence stands there. It is a missing over-budget sentence. A piece of its own if wanted.
2. *The failed-load sentence though every part came.* **Not touched.** That sentence claims no completeness, and the cause is the look's terminal, not a move. A piece of its own if wanted.

## 3. The change

**`residency/candidateArmSession.ts`**
1. A record, `completeSentenceStands`. `emitResidencyStatus` sets it to false after its canvas check, and to true only at its complete end. `standingWithinBudgetComplete` cannot serve alone: it is also true for the not-loaded, the failed and the cut sentence.
2. `shownViewIsPlanned` takes the box it judges, with `shownBox` as the default. Its present callers do not change.
3. A small function for the three tests of 2.5.
4. `onViewportChanged`: as today, first the mark, `shownBox` and the wait. Then, if both records are true, the session is neither stopped nor ended, and the box is not whole: both records become false and `candidate-fill-progress` is sent once.

That event exists and reduces to no status (`nextResidencyStatus`). No new event, no new string, no timer, no request.

**No sentence that exists today is true in this moment.** The complete one is not. The not-loaded one says that filling has finished, and filling is about to start. The others name a failure, a stop or the budget. An empty line is what the app shows during every fill. It is ruled so (ADV-2027-01-01-36 item 1).

**`App.tsx`, comments only (finding D3).** The comments at `notAppliedMark`, at `endMarkIssued` and at the wiring of `onTileRequestIssued` also name a first look that the session asked for again (`askRefusedLookAgain`). The callback is not renamed.

**Comments that become untrue:** section 8.

**Portability:** no code that depends on the system.

**The human's three rules.** No operation is added, so none has records to name. A wheel turn over the map changes one line of text and no control. No tool is opened, and nothing here moves the map.

## 4. Tests

In the existing rigs, as additions. No present test, fixture or checking script is changed. Each red is seen once and recorded in the test's comment.

| Id | File | Shows | Mutation that turns it red | At the base |
|---|---|---|---|---|
| C1 | `candidateArmSession.viewShown.test.tsx` | Ten drag ticks beyond the plan: the line goes at the first, before the wait ends; one withdrawal in all; complete again at rest | M1: the send is removed. M2: neither record is cleared, so each tick sends | Red: the line stands |
| C2 | same | Zoom in and a small pan inside the plan: no event before the wait ends, no withdrawal at all, line stands throughout | M3: taken away at every change | Green; a guard |
| C3 | same | Back to ground loaded before, outside the last plan: no event before the wait ends, no withdrawal at all | M4: test 3 is left out | Green; a guard |
| C4 | same | First look held every row, move far away: the line stands until the plan | M5: test 2 is left out | Green; a guard |
| C5 | same | Ground with a tile stopped by Cancel, which holds a row, every other tile of that view being whole: the line goes | M6: test 3 asks "held" in place of "whole" | Red: the line stands |
| C6 | same | Not-loaded, failed, over-budget and stopped sentences: a move beyond sends nothing before the wait ends | M7: the new record is not asked | Green; a guard |
| C7 | same | A reported growth, and a fit that reports (Zoom to layer, or to a box), each onto ground of which a tile is not whole; the set-up asserts that its plan asks for a tile: the line goes at once | M1 | Red |
| C8 | same | After the session has ended a move sends nothing | M8: that condition is left out | Green; a guard |
| C9 | same | Out, with at least two reports outside, and back within one wait: one withdrawal, one complete at the plan, no request | M2 | Red: the complete event alone, no withdrawal |
| C10 | `candidateArmSession.unplacedRows.test.tsx` | The form with counted rows goes too; the first look reaches its row limit, so that test 2 does not hold | M9: the record is set only without such facts | Red |
| C11 | `candidateArmSession.refusal.test.ts` | After a complete sentence an Apply is refused: W2 stands through the wait, the mark holds, a move beyond the last plan asks again | M10: any standing sentence is taken away. M11: `standingWithinBudgetComplete` is not asked | Green; a guard |
| C13 | `candidateArmSession.viewShown.test.tsx` | A view past the tile bound, and one so far out that the list of tiles is empty: the line goes | M12: test 3 does not ask whether the list is complete | Red: the line stands |
| C12 | `App.viewShown.test.tsx` | The real App, canvas and session: one drag tick takes the element and its plain look away before the wait ends | M1 | Red |

C12 is the end-to-end test of the seam from the real shape: deck's callback, `reportViewport`, App, session, reducer, element. If a mutation leaves its test green, the build stops (section 7).

## 5. Predictions, and what would disprove them

- At the base C1, C5, C7, C9, C10, C12 and C13 fail by assertion. The six guards pass.
- At the head all pass, and the shell's whole suite passes with no present test changed.
- The requests sent for a given run of moves are the same at base and head.

**Disproved if:** a complete sentence stands after a report that none of the three tests calls whole; a drag sends more than one withdrawal in one wait; a request is added or lost; W2 or any sentence of 2.3 goes before the plan.

## 6. Evidence in the app's window

One new suite beside the others in `e2e/`, name complete-sentence-on-a-move.mjs (it does not exist yet), with a column for base and one for head. It opens the parcel file of `layout.mjs`'s FILL step. By that step's comments the first fitted view leaves parcels outside it. It records the order of the line's changes, the view-state lines and the tile requests. It judges order, never time.

| Step | Base | Head |
|---|---|---|
| A. A drag in ten steps onto new parcels, button held | The line goes after the drag's last view-state line | It goes before it |
| B. One wheel turn inwards, at rest | No change | No change |
| C. A drag back to ground already whole | No change | No change |
| D. Ten wheel turns outwards, close together | Count printed | Count printed; not larger than at the base |
| E. One double click; one arrow key with the map focused | Printed: did the view change, how many reports | The same |

Step A starts with the complete sentence on the line and drags the map downwards, onto parcels in the north. The button is let go at once after the tenth step; that prints one more view-state line. Step A is VOID if a tile request comes before the drag's last view-state line (the wait then ended inside the drag), or if its plan asks for no tile. Step C is VOID if its plan asks for a tile. Step D is VOID if a tile request comes before its last view-state line. The picture for the human is taken in a drag of its own, which is not judged.

**Runs:** the new suite once at the base and once at the head. Then, at the head, once each: `layout.mjs`, `unplaced-rows.mjs`, and `regression.mjs` with its FIND step. Six outcomes are enough: two of the new suite, three of the old, one picture. A VOID is run again once. A screen reader is not run.

## 7. Ceiling and stops

**Ceiling:** 13 files and 680 lines, added plus removed, this form and its plan lines not counted. Of these at most 45 lines of product code, 40 of comments, 330 of unit tests, 235 of the suite and its README line, 30 of documents (the limitation's comment, the walkthrough row, the note of ADR-028).

The build stops and comes back when:
- a present test, fixture or checking script would have to change;
- a request, a timer or a new event kind seems needed;
- `settledState`, `isFillComplete`, `handleViewportChange` or `reissueUnrestricted` would have to change;
- a base or mutation result differs from section 4;
- the head shows more changes of the line than the base in step D, where D is VOID in neither;
- a fact of section 2 no longer holds at the real base;
- a ceiling is passed.

## 8. Words that become untrue

| Place | What is untrue then | Whose words |
|---|---|---|
| `residencyStatus.ts`, the first declared gap above `residencyStatusText` | That the sentence stays up through a drag and the wait | The worker's comment; facts below |
| The same file, the comment of `candidate-fill-progress` | It names two senders; the move is one more | The worker's comment |
| The session, the comments of `standingWithinBudgetComplete` and `onViewportChanged`, and the count of places at the clearing send | They do not know the new sender | The worker's comment |
| KNOWN-LIMITATIONS item 130, **its comment** | That the sentence stands while the view moves and for the wait | The advisor's, as proposed below (ADV-2027-01-01-38 item 3) |
| `App.tsx`, three comments | Section 3, D3 | The worker's comment |
| ADR-028, the note of 2026-12-24 on the view shown, "What is left" | That the sentence that stood before stays during a move and the wait after it | The advisor's, in a new appended note; the proposal stands in the architect's form gate report; section 11 of this form gives the order |

The gap comment then says: the sentence goes at the first report beyond ground known to be whole; what stays is that the order of painting is not shown, and item 90.

**PROPOSED for the comment of item 130**, in place of its last case: "and the status bar's sentence is withdrawn when the map reports a view that reaches ground not known to be loaded, so a click made before the line is redrawn can still find nothing where features are not loaded yet; otherwise, while it stands, a click does not miss a feature for not being loaded yet, save for what item 90 says."

The visible words of items 7, 90, 126, 127 and 130 stay true as read. No item is added. Earlier forms that describe the gap are history and stay. MANUAL-WALKTHROUGH gets one new row for the sight of section 9.

## 9. For the human's sight

- The line goes when a drag reaches new ground and comes back at rest.
- It stays while zooming in.
- The plain look goes with it (ADV-2026-12-31-49 item 5).
- Whether an empty line in that moment is good, or words are wanted.

The piece goes to the human before its merge: the complete sentence is one of the strings of the sitting (ADV-2026-12-06-14 items 5 and 6), and it now shows less often.

## 10. Posture

The security posture of docs/09 does not change: nothing new is read, stored or sent. The data plane admits consumers as before (ADR-019, ADR-020): no new consumer, ticket or stream. What the page may call does not change: no command and no permission is added.

Constitution: docs/01 principle 8 and ADR-010 rule 5 want staleness told and not served; this piece ends one such case. docs/01 principle 7: no new wait on the map's path, one check for each report while the sentence stands; its list of tiles is bounded, and section 2.5 says what in it is not. ADR-006: a status is display state, no operation of any class. ADR-028 gets one appended note with this piece (section 8). Its Amendment 2, part (c), already asks that a stale completeness claim is cleared on the gesture that makes it stale. Its note of 2026-12-24 on the view shown says that the sentence stays during a move and the wait after it, which is then untrue. Nothing above the new note is edited.

## 11. Gates

Both form gates; the architect reads the entered form once more, with a verdict, before it is committed; then both build gates.

**The note of ADR-028** (ADV-2027-01-01-38 item 2): once the code is built, the reviewer tries every clause of the proposal at it, with no verdict; the advisor rules the words; the note is then appended, and both build gates read it. Under its heading it names that ruling and the delegation of 2026-11-13.

Block on sight:
- a complete sentence over ground that none of the three tests calls whole;
- more than one withdrawal in one wait;
- W2 hidden or its mark cleared;
- a new string that was not ruled;
- a claim about speed or about what a screen reader says;
- a red of section 4 that was not seen.

## 12. Amendments

(None. Appended below this line only.)

### Amendment 1, 2027-01-01: one test added after the build gates, with its mutation

*Class 4, a mutation added after a gate finding. It opens no gate route.* No sentence above is edited.

The reviewer's build gate at 4d371da64 (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-gate-reviewer.md`, finding 1) found a change of the session that no test saw: `isBoxWhole` asks only the first tile of the view. ADV-2027-01-01-75 item 5 orders the test (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-75-the-complete-sentence-after-both-build-gates-and-a-text-to-be-tried.md`).

The test is "move, C14: a view whose first tile is whole and a later one is not takes the line away at once, and it is complete again at rest", in `candidateArmSession.viewShown.test.tsx`. Its mutation: in `isBoxWhole` only the first tile of the view is asked. Observed at 7bb77434b, that mutation alone: C14 fails with "AssertionError: the line goes before the wait ends: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'", and no other of the 108 tests of the four files fails (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-test-and-the-words-narrow-read-reviewer.md`). Taken back after it was observed. Unit runs only.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 559 at ef6477fe3fef08074ad5a9316667edc6f0e2cad2

*Class 1, written after the results. It opens no gate route.* No sentence above is edited.

**1. Size.** 566 lines, 555 added and 11 removed, in 11 files, by `git diff --numstat` against ecb692a89, the commit of main that was taken in last. Section 7 allows 680 lines and 13 files. By its kinds: product code 22 of 45; comments 18 and one blank line of 40; unit tests 313 of 330; the suite and its README entry 194 of 235; documents 18 of 30. No dependency, no request, no timer, no new words on the screen.

**2. The gates.** One gate without a pass in all: the architect's form gate ended BLOCK (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-form-gate-architect.md`); the architect's read of the corrected form closed it (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-form-entry-read-architect.md`). The reviewer's form gate ended PASS WITH NOTES (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-form-gate-reviewer.md`), and so did both build gates at 4d371da64 (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-gate-architect.md`, `state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-gate-reviewer.md`). The reviewer then read what came after: PASS WITH NOTES at 7bb77434b (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-test-and-the-words-narrow-read-reviewer.md`), and PASS at ef6477fe3, the last words and main taken in (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-last-words-and-main-narrow-read-reviewer.md`). Since 4d371da64 no line of this piece's product code has changed; one comment of the session was corrected, three lines in and two out.

**3. The predictions of section 5.** None was disproved. At the base the seven named tests failed by assertion and the six guards passed (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-worker-report.md`). Requests: in the reviewer's sixty walks the whole list was equal at base and head; in the app the count was equal in each step, and which tiles they asked for was not compared.

**4. The runs of section 6,** at 4d371da64, on Windows (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-runs-tester-report.md`). The new suite at base and head: A, B and C pass on both, D counts 2 and 2, no VOID. `layout.mjs`, `unplaced-rows.mjs` (5 of 5) and `regression.mjs` with its FIND step pass. Step A by what the page printed: at the base the line goes at entry 15, after the last view-state line, entry 10; at the head it goes at entry 3, before the last view-state line, entry 11. **That order is the evidence. The picture is none:** it is the same on both builds, byte for byte, and shows only how the line looks without the sentence. A first try ended before any suite, when the drive of the builds went under its floor; its build was not used (`state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-runs-first-try-tester-report.md`).

**5. Not in this piece.** Section 3, finding D3, gives it three comments of App.tsx: at `notAppliedMark`, at `endMarkIssued` and at the wiring of `onTileRequestIssued`. By ADV-2027-01-01-54 they go into the first light batch after pull requests 555 and 559 have merged, in this form's words, each tried at the code by the reviewer of that batch (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-54-the-status-line-during-a-move-where-its-three-comments-go.md`).

**6. The words.** ADR-028 has its dated note, as ruled in ADV-2027-01-01-66 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-66-the-note-for-adr-028-its-consequences.md`), with the line that names its ruling. The human has approved that their sentence goes earlier, that nothing stands in for it meanwhile and that its neighbours in the bar move (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-78-68-and-55-approved.md`). Whether its place should be kept is a question of its own, on the plan.

**7. The holds of this piece.** Three: the builder's, 13:44:45Z to 13:47:06Z; the tester's first try, 14:20:04Z to 14:35:02Z, in which the floor of one drive was not held; the tester's second, 14:56:22Z to 15:24:17Z. In the first and the third the floor held at every reading.

**8. Checks.** At ef6477fe3 sixteen of sixteen rows ended with success; the head of each was read from the job itself on 2027-01-01. The workspace's tests: macOS 164641523377, Linux 164641524921, Windows 164641562968. The first attempt of the macOS job was cancelled before any step, with no machine; that run was started again once, and the second attempt ran and passed. The Linux and Windows jobs passed at the first attempt and carry new numbers since. The shell's type check, build, vitest and cargo test: 164633831679 and 164633820643. The installer's build: 164633832012 and 164633820928. The records' checks: 164633831994 and 164633820204. The boundary of the platform code: 164633832479 and 164633820540. Ported notices: 164633831274 and 164633819784. The Rust format: 164633820564. Every commit is signed off: 164633832286. No profile path in the range: 164633831697.

**9. Not shown.** The order of painting; how the move of the neighbours looks in motion, or in a narrow window; the plain look; a screen reader; the app on macOS or Linux; row AT1 of the walkthrough by a person. No claim is made about speed.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
