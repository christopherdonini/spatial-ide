# v0.2 twin 6: after a Cancel, a move fills the view (full form, node `twin-v0-2-after-a-cancel-a-move-fills-the-view`)

**What a user sees first.** Today on `release/v0.2`: a file is open and the map is loading areas. The person presses **Cancel** in the Filter section, then moves the map. At most three more areas come. The rest of the view stays empty, the Cancel button stays with nothing running, and the line under the map names the render budget although the view is within it. After this twin the view fills as if nobody had pressed Cancel, the button goes, and the line speaks of the view that is there.

**What it does not do.**
- An area that the render budget itself has cut is still not reliably asked for again while it stays in view.
- A move made after a Cancel, before the first load of an open has ended, is still not filled if its short wait ends before that load does.
- A Cancel pressed inside the short wait after a move, or after the map has fitted itself, still does not stop the plan that waits (§1.3).

- **The piece:** pull request 496 on main, node `over-budget-sentence-stays-up-through-a-fill`, form `governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md` ("the piece's form"), read at head 76b7c9c414a7f561d6c95e7605d457fb3ebdba99. Merged on main as 875eae48301cd4057a6c2ba728810f48991da146. Its build gates read f51c9b690bf04032436bff8ceafb9f30a7e52d86; after them came 8851351fa (one comment) and 76b7c9c41 (the ADR-028 note). The amendment that names the base lists all its commits and says whether a later commit on main changed the same lines.
- **Authority:** ADV-2026-12-26-10 item 2, approved by the human; ADV-2026-12-24-21 items 5 to 11; ADV-2026-12-26-28 item 1; ADV-2026-12-26-29; ADV-2026-12-26-32; ADV-2026-12-26-34.
- **Earlier twins:** 1 to 5, all on the branch. The shape and the standing rules are those of `governance/forms/frontends/V0-2-TWIN-THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md` ("the last twin's form").
- **Grounds for Opus (ADV-2026-11-18-02 item 2):** concurrency: the order of a Cancel, a stream's end, a plan and a first look.
- **Drafted by:** an architect agent, by reading alone. The architect who gates did not draft it.
- **Gates and ruling:** both form gates of 2026-12-26 read the second draft and end PASS WITH NOTES; ADV-2026-12-26-34 ruled what they left. This text is that draft with the pairs as ruled.
- **Base:** 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec, the tip of `release/v0.2` with the words piece on it, named by ADV-2026-12-26-34 item 1, so no amendment names it. The branch's code was read at 5269d9a982acefc4f533d79a2d8d5b84c9928d62; between the two only `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `README.md` and `frontends/shell/MANUAL-WALKTHROUGH.md` changed, so §2.2 holds as read. The seven places of §2.5 stand at the base, by a search of the custodian's. The piece on main has four commits: 8e26f8cbf, f51c9b690, 8851351fa and 76b7c9c41; the merge took them unchanged, and no later commit on main up to 6994ff5cb has changed one of their files.
- **Not before:** the form gates start after pull request 496 has merged on main.
- **v0.2.0 is neither tagged nor released.** No word of this piece says that v0.2.0 as released has the fault, or that a later build repairs it.
- Append-only once committed.

Words used: "press" is a Cancel. "Record" is `tilesEndedShort`. "Mark" is `TileEntry.partial`. "Latch" is the manager's over-budget flag. "Plan" is one run of `handleViewportChange`. "Wait" is the 120 ms debounce before it.

## §0 Facts of the branch

The eight facts of the piece's form, §0, were compared with the branch's code, by symbol. The mechanism is the same: the press marks a stopped tile that has rows; the next plan finds the mark (`anyPartialInView`, `isTileCutShort`) and sets the latch; `drainQueueIfRoom` returns; the reload that would clear the mark waits in the queue that is held.

Not on the branch, and staying off it:
1. **Pull request 492:** `relinquishFill` has no `cancelViewportDebounce()`, and ADR-028 lacks its note.
2. **The repair that tells a failed load in Problems:** no `toldLoadFailures`.
3. **The second plan after the latch clears** (branch item 97), and **the count of new rows only** (branch item 98: a batch is counted whole, rows already held included).
4. **The limit of the over-budget event to rows cut in view:** any trimmed batch sets the latch, one of the first look too.
5. **The repair of a move after a Cancel during the first load,** which is not built anywhere.

## §1 Claims

### §1.1 May be said when §4 and §5 hold
- **C1.** As C1 of the piece's form, §1. A tile whose new stream the budget trims counts as cut by the budget, also where the rows that filled the count were already on the map (item 98).
- **C2.** As C2 there: no `candidate-over-budget` event comes after a press in a run in which no batch was trimmed and the count stayed under the cap.
- **C3, C4.** As there.
- **C5, in the branch's words.** After a press and a move that has filled, the Cancel button in the Filter section is gone. *False if* it stands while nothing runs or waits. The Jobs row of the piece's form is not claimed: the branch's `App.tsx` does not have the word.

### §1.2 May not be said
As the piece's form, §1, and: that a Cancel pressed just after a move holds; that the line on the render budget is always right; that every fault after a Cancel is gone.

### §1.3 What stays, plainly
- **An area the budget cut** sets the latch again at each plan while it is in view, also for a view that needs less. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` on main holds it. Not touched.
- **A move after a press while no tile frame exists.** `onCameraChange` answers `no-frame`, so the move plans nothing, and the first look's end plans nothing after a press (`relinquishClearPending`). The stopped sentence stands until the next move. As today.
- **A press inside the wait.** The plan that waits still runs. Today, where a stopped tile with rows is in its view, that plan asks for at most three areas and holds the rest under the untrue line. After the twin it fills the whole view, as it does today where no stopped tile had rows. **So on this branch a press that falls inside the wait does not hold, and the twin makes that complete.** On main pull request 492 drops the waiting view. The source comment of item 64 on the branch and the ADR-028 note of 2026-12-23 already say that such a press does not stop the plan; no reader is shown either. A reader is told in the words piece after this twin (§2.5). Read, not run.

## §2 The change

### §2.1 Product code
The one statement of the piece's form, §2.1, in the same loop of `relinquishFill`: `tilesEndedShort.add(tileKey);` in place of the conditional `markTilePartial`. The branch needs no other product statement.

Comments: the places of the piece's form, §2.2, with the words of pull request 496's head, `isTileCutShort`'s as ADV-2026-12-26-29 ruled it. Each was read against the branch and is true there. One differs in its surroundings: at `tilesEndedShort.clear()` in `reissueUnrestricted`, main has `toldLoadFailures.clear();` on the line before. The twin takes the changed comment alone and not that line.

### §2.2 What differs on the branch

| # | Place | The branch | The change there | Differs |
|---|---|---|---|---|
| 1 | `relinquishFill`, a stopped tile with rows | same loop, same statement; no `cancelViewportDebounce()` before it | holds; see row 12 | yes |
| 2 | who fills the record | `onTerminal`, at any end but `Completed`; now also the press | holds | no |
| 3 | who clears it | a clean end; `reissueUnrestricted`, without main's neighbour line | holds; the comment alone (§2.1) | yes |
| 4 | who reads it | `isTileWhole`, for `isFillComplete` and for planning | holds | no |
| 5 | twin 1, a tile that lost a row | `isTilePartial` counts it, `isTileCutShort` does not | holds; order 19 as on main | no |
| 6 | twin 2, a failed tile | the press's exception for it goes, as on main; the comments over F12 stand in the other order | holds; F12's comment lines are written by hand | yes |
| 7 | twin 4, the view the fit places | goes into the wait; its comment says that a Cancel does not stop it | holds; the comment stays true; that plan now fills whole | yes |
| 8 | twin 5, the view shown | `viewShown` sends only after a plan, and a press sets `hasPlanned` to false | holds: no sentence comes from a change of size after a press | no |
| 9 | the latch at a batch | any trimmed batch sets it; held rows count again (item 98) | holds for the press alone; C1, C2 and order 9 carry the limit | yes |
| 10 | the latch at a plan, `anyPartialInView` | same code | holds, untouched | no |
| 11 | callers of the mark after the change | the session's stop for the budget, and the first look at its row limit, whose key no cover names | the new doc of `isTileCutShort` is true | no |
| 12 | a press inside the wait | the plan is not dropped | holds, and says nothing untrue if §1.3 is told | yes |
| 13 | after the latch clears | no second plan (item 97) | holds: a press alone no longer sets the latch | yes |
| 14 | a stopped tile's new stream fails | the cause is in the session log alone | holds; order 10 in other words | yes |
| 15 | a new first look; **Apply** after a Cancel | clears record, marks, queue and latch; in the run there (one valid start of four) the view came whole and the map fitted itself again | holds; Apply is no longer needed for this | no |
| 16 | the tests' cap | 24 in the failed-tile file, 20 in F7, since held rows count again | K4 needs its own cap line and the file's header a changed clause (§4.1) | yes |
| 17 | ADR-028 | lacks four notes of main, 492's among them | two passages of the ruled note would be untrue or point at nothing (§2.5) | yes |

**The five places that need other lines than main's:** row 3's surroundings; F12's comments; K4's cap with the header; K5's line (§4.1); ADR-028's note. The limitation words exist on the branch alone.

### §2.3 Orders
Orders 1 to 8, 11, 13 to 19 and 21 of the piece's form, §2.3, come out the same, by reading. Where they speak of repair B or the Cancel piece, that part falls away. Order 20 is given below: the piece's form says that the added ground is not asked for, and the code asks for it.

| # | Order | What follows on the branch | The line; is it true |
|---|---|---|---|
| 9 | the view after the move is over the budget | as on main, but the cap is met sooner, since rows already held count again | the budget line when a batch is trimmed; where only held rows filled the count it is untrue, as item 98 says |
| 10 | the stopped tile's new ask fails | the failed-part sentence in place of the budget line | true; the cause is not told in the app |
| 12 | press, then Apply, Clear, a card change or Colour by | a new load empties record and marks; here a new Colour by column also fits the map again; as today | true |
| 20 | press, a move that fills, then the map is made larger past the area last asked for | the larger view is planned after the wait, as without a press (`onResize`, `viewportAfterResize`) | empty while it fills, then the view's own; true |
| 22 | press inside the wait after a move or a fit, or while the map still moves, a tile frame existing | today: three areas, then held, where a stopped tile with rows is in view. After: the view fills whole. A map still moving reports later views, and those are planned on main too | the stopped sentence until the wait ends, then empty, then complete; each true when shown, though the press did not hold |
| 23 | press before the frame exists, then a move whose wait ends before the first look does | nothing is planned; as today | the stopped sentence; true |
| 24 | a stopped tile's new stream near the cap is trimmed because its held rows count again | the tile is marked by the budget and the latch set; as today for any tile asked for again | the budget line; can be untrue (item 98) |

**An order that reads complete with rows missing:** none found, for the reason the piece's form gives after its table. The branch adds the check of twin 5, which can only withhold the sentence.

### §2.4 Sentences
No string is changed. The table of the piece's form, §2.4, holds with these changes; the marks of the human's sentences stand as there.

| Sentence | No longer shown | Shown newly, or sooner |
|---|---|---|
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.", alone or with either ending | also order 22 | order 9, sooner than on main; order 24 as today |
| "Showing all features in view. N features loaded, including any outside the view." | nowhere | also order 22 |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | nowhere | order 10; no cause is told above the map |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." | at a press with nothing running, since no button stands there | nowhere; in order 22 it goes when the wait ends, as today |
| the empty line | nowhere | also while order 22 fills |

This table goes on the human's sight list, as ADV-2026-12-26-29 item 8 has it for main.

### §2.5 Words, as proposals; the advisor rules them after both build gates

**Item 115 of `KNOWN-LIMITATIONS.md` comes out whole:** its line at column 0, title, paragraph and source comment. Every clause describes the fault or the way round it. Of the four cases in the comment, 1 to 3 end with the twin. Case 4, a press inside the wait, keeps its place in item 64's comment. The number 115 is not given again. **Item 116 stays untouched, with its own line at column 0,** which it needs after item 110; it belongs to the seventh twin.

**Each pointer comes out,** by its place. Each was added after the text before it, so no sentence of the human's changes. Where a whole paragraph goes (items 7 and 39), the empty line before it goes too:
1. **Item 7:** the paragraph that begins "**In v0.2.0.** After a Cancel and then a pan or a zoom", and the comment line under it.
2. **Item 39:** the paragraph "**In v0.2.0.** After a Cancel, a larger map can ask for only a few areas of that part (item 115).", and the comment line under it. The item's own paragraph stays: a larger map still asks for nothing by itself after an automatic fit.
3. **Item 68:** the sentence "After a Cancel, a pan or a zoom can leave tiles of its view waiting instead (item 115).", and its comment line.
4. **Item 97:** the same sentence, last in its paragraph, and its comment line.
5. **`QUICKSTART.md`,** the paragraph on the status bar: the sentence that begins "One case is a fault and not such a limit:" and ends "(item 115, which also says how to load the view again)."
6. **`frontends/shell/MANUAL-WALKTHROUGH.md`, row L3:** from "**[NOTED, from a script's run" to "(`KNOWN-LIMITATIONS.md`, item 115).". The row's own expectation is true again. The verdict of 2026-09-06 stands as given.

**The words on two cases that stay come after this twin,** by ADV-2026-12-26-34 item 4: a Cancel pressed while a view still waits (order 22), and a Cancel during a first load with a move before that load has ended (order 23). They are item 118 of `KNOWN-LIMITATIONS.md`, in the words piece that follows (node `words-of-v0-2-0-on-an-area-cut-at-the-render-budget`). This twin adds neither.

`README.md` has nothing for this fault. No item is added. No walkthrough row is added: main's piece added none.

**ADR-028, a dated note at the end,** with the heading ADV-2026-12-26-29 ruled and, in it, the words "on release/v0.2" (ADV-2026-12-26-34 item 7); the advisor fences note and heading after the build gates. The ruled note, clause by clause on the branch:

| Clause | On the branch |
|---|---|
| Trigger | true; the runs there show it |
| What changes, up to the latch | true |
| Amendment 2 (a)'s sentence now holds of how a plan asks | true |
| "; which views are planned after a Cancel stays as the note of 2026-12-26 says" | points at a note that is not there: other words |
| the latch paragraphs of the two notes of 2026-12-22 | both notes are there; true |
| "The first look's rows are still marked …, and the latch still does not count them" | true of the count at a plan |
| "And, in the note on a Cancel that drops a waiting view, …" | that note is not there: out |
| What does not change | true |
| What is left, a tile the budget cut | true; the node stands in main's plan |
| Consequences, Reopen | true |
| not in main's note | a press inside the wait; a move with no frame; held rows counted again: added. In the first of them the words "that plan now asks for every tile its view lacks, as any plan does" are too wide, since a plan is bounded by its cover, the queue and a tile the budget cut; the note as committed reads "that plan now asks for its tiles as any other plan does" |

Proposed for the branch, whole:

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; this note does not change which views are planned after a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` in main's plan holds it. On this branch rows the map already holds are counted again when their tile is loaded again, so near the budget the new stream of a stopped tile can itself be cut. A Cancel pressed while a view waits to be planned, a move's or a fitted view's, still does not stop that plan if a tile frame exists when the wait ends, as the note of 2026-12-23 says; that plan now asks for every tile its view lacks, as any plan does. A move made after a Cancel while no tile frame exists is not planned if its wait ends before the first look does. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.

At the later merge of `release/v0.2` into main, main's text stands for ADR-028, for the tests and for the limitation items; items 115 and 116 do not go to main.

### §2.6 The human's three rules (2026-12-17)
- "Opening a tool never moves the map.": not touched; no line writes the camera.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": a press uses no records; the stopped sentence gives the count kept, as today.

### §2.7 Reopen conditions of ADR-028
As the piece's form, §2.7, without its last clause on the Cancel piece's note.

## §3 Fixtures
- **Tests:** the branch's own rig in `candidateArmSession.failedTile.test.tsx`. Every helper the new tests call is there under main's name: `openRig`, `makeScene`, `planOne`, `upToTheMove`, `smallMove`, `showExactly`, `drain`, `overBudgetEvents`, `tilesCoveringBbox`, `tileBbox`. The four added helpers come with the piece.
- **App:** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, filter `k = 1`; not in the repository. Missing or another hash: stop.
- **Portability:** no branch by system. macOS and Linux are not run in the app.

## §4 Tests and mutations

### §4.1 Tests
K1, K2 and K3, and the renamed test in `candidateArmSession.test.ts` with its helper's `view` parameter: name, steps and assertions as pull request 496 has them. With the cap of 24, the most any of them counts is 20.

- **K4 has one line more:** `cap.value = 20;` as its first statement, as F7. With 24 the batch it needs cut comes to exactly 24 and is not cut, so main's text would fail at its set-up line here. The header of the file says that the cap is 20 "in F7 alone": that clause names K4 too.
- **K5 has one line more,** after the first small move and before the line on T's stream: `expect(rig.queries(T), "the move after the first Cancel asks for T again: two queries").toBe(2);`. On main KB turned K5 red at a set-up line and it was not counted (ADV-2026-12-26-29 item 4). This line states C1 and is no set-up, so here KB's red counts.
- **F12:** name and steps stay. The text of M12 becomes main's, and its observed line is made afresh on the branch, in the order the file uses.
- **The test that begins "relinquished is never settled":** main's one comment, no assertion.

On the ground: K1, K2, K3, K5 and the renamed test red; K4 and F12 green. Every other test of the shell stays green unedited, those of twins 4 and 5 that press Cancel included. One that turns red is a stop, not an edit.

### §4.2 Mutations
As defined in the piece's form, §4.3. Which test turns red, by a walk through the branch's code:

| Mutation | Red | Where |
|---|---|---|
| **KA**, the mark in place of the record | K1, K5: an over-budget event; K2: the complete sentence; K3: an over-budget event on the way back; F12: the failure sentence; the renamed test: the mark was put | all at claim lines |
| **KB**, the statement deleted | K1: the queries for T; K2, K3: two queries for T; **K5: the new line**; the renamed test: the plan asks for nothing | all at claim lines. F12 stays green: the failure had recorded T |
| **KC**, the record cleared by a plan | K3 and F8: two queries for T; F9: some areas were not loaded | K1, K2, K4, K5, F12 and the renamed test stay green |
| **KD**, the press also clears the mark | K4: no over-budget event after the move | claim line |

Each is made, run, seen red at a claim line, recorded with message and commit, and taken back; the report gives each changed line. A test red that this table does not name is reported. One that stays green where the table says red stops the piece. No observed line is copied from main. A `verify-mutation` run is not an observation.

## §5 Runs, predictions, stops
Machine, hold, floor, times, ports, preparation (R0), the whole shell and the checks from the root: as the last twin's form, §5, R0, R4 and R5. By script: the changed lines of the four product files equal those of pull request 496's head, the surroundings of row 3 aside.

**R1, the ground:** §4.1's red and green, with the four product files at the base. **R2, the head:** both changed test files in full, and those of twins 1, 4 and 5. **R3:** the four mutations.

**R6, the app.** Main's driver in its last form, sha256 ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f, changed in four places and no other: where the branch's page or its paths differ; for R6c and R6d the act takes the place of the small drag, which main's driver makes first; the line that names the tiles is printed after that act; and the end is read by the rule below. The changed lines and the new hash are recorded before the first start.

*Valid* at the head is as on main: the driver's line names a tile that had a `tile-ingest` line before the press and has one again after the act. *Valid* on the ground is the state itself, as main's driver has it for its control act: areas queued, none in flight, and the budget line at rest. There the stopped tile can wait in the held queue, and then the line names none although the fault stands. **Straight after** means that nothing moves the map between the press and the act. On main a small drag had filled the view before the zoom and the large move, so those starts did not show the act filling it.

| Run | Where | Act after the press | Valid starts | At most | Prediction |
|---|---|---|---|---|---|
| R6a | the ground | a small drag | 1 | 6 | areas queued, none in flight, the budget line with no trimmed batch, the Cancel button there |
| R6b | the head | a small drag | 2 | 8 | the whole view drawn, nothing queued, no sentence with "render budget" after the press, the complete sentence at rest, the Cancel button gone |
| R6c | the head | straight after: a zoom out | 1 | 8 | as R6b; or the sentence on areas not loaded, where the view has more areas than one plan can ask for |
| R6d | the head | straight after: a move of 60 in 100 | 1 | 8 | as R6b |

- The end is read only when nothing is queued and nothing is in flight, or when neither count has changed for 90 seconds.
- **Only `tile-ingest` lines from after the press count here.** The whole file, which is opened first, is over the budget by itself, so lines whose `overBudget` is true can stand before the press in any start.
- **A failure at the head, in any start, valid or void:** the complete sentence with a gap in the drawn data, read by eye in the picture taken at the end, the count of drawn cells beside it. And, where no line after the press has `overBudget` true: rest with areas queued or in flight; the budget line; the Cancel button at rest.
- **A start in which a line after the press has `overBudget` true** is order 9 or 24. It is no pass and, the gap aside, no failure. It does not count towards the prediction and goes to the advisor with its log.
- **Void:** the line names no tile. It does not count towards the prediction, and it is reported.
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A start on the ground whose line names a tile and which ends under the complete sentence is a stop. One in which at most three areas were missing can fill and still end under the budget line: that is the fault too, it is reported, and it is no stop.
- **R6b, c or d without its valid starts:** to the advisor with what was reached; no further start.
- **The file of the walkthrough is not used:** on main eight starts there never reached the state.
- **Not run:** a second press (K5 holds it; main ran it twice), a press inside the wait, macOS.

**Why fewer starts than on main are enough.** The statement is main's, main's runs showed it in the app, and the mutations here show that the tests catch its loss. What the runs add for this branch is that nothing of its own stands in the way, above all the count of held rows, and that a zoom and a large move fill the view by themselves.

**R7, the suites beside,** once each at the head, unedited, for pass or fail: `e2e:regression`; `e2e:open-fills-fit-view`, with its measure build; `e2e:filter-panel`, since the Cancel button stands in that section. None of the three presses that button; the press in the app rests on R6 alone. They read their fixtures from the fixed folder their files name; the files are checked to be there first. `e2e:jobs` is not on the branch.

**No Rust file changes.** The workflow with the macOS job starts on the engine's, the kernel's, the renderer's, the protocol's and the Cargo files, and this twin touches none. So it does not start, nothing is waited for, and nothing says that macOS was green. If it starts, that is a stop: a file is in the range that should not be.

**A notices test past its limit** (ADV-2026-12-25-14 items 1 to 4). Known on this branch for five files under `frontends/shell/src/notices/`: `duckdbAmalgamation.test.ts`, `noticeByteIdentity.test.ts`, `noticeDeterminism.test.ts`, `portedNotices.test.ts` and `spdxTokenisation.test.ts`. If one passes its limit with no assertion failed, the agent does not stop. It reports test, time and what else ran, and runs the later steps of `verify` one by one. Each case is a finding and goes to the advisor. No limit is raised, and nobody runs the suite again to have a green run. An assertion that fails, or a time-out of any other test, is a stop. At the head that merges, the shell workflow's own run is green.

**Stops, to the advisor:** a failure above; a failed suite; the need for a second product statement, for another change of main or for a string.

## §6 Instruments
vitest, the driver of R6, the four checks from the root. No dev-only hook is added.

## §7 Sizes, added plus removed, from the base

| File | Expected | At most | Also the seventh twin's |
|---|---|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 31, of them 2 of code | 36, of them 2 of code | no |
| `frontends/shell/src/canvas/tileResidentSet.ts`, comment | 2 | 3 | no |
| `frontends/shell/src/canvas/WorkingCanvas.tsx`, comment | 2 | 3 | **yes** |
| `frontends/shell/src/streaming/tileViewportStreamManager.ts`, comment | 2 | 3 | no |
| **Product** | **37** | **45** | |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 131 | 160 | no |
| `frontends/shell/src/residency/candidateArmSession.test.ts` | 35 | 45 | no |
| **Tests** | **166** | **205** | |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 4 | 8 | no |
| `KNOWN-LIMITATIONS.md` | 17 | 22 | **yes**, item 116 |
| `QUICKSTART.md` | 6 | 10 | no |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 2 | 4 | no |
| **Words** | **29** | **44** | |
| **In all, 10 files** | **232** | **294** | |

An overrun is recorded as class 8 and this table is not edited. **Stop** at a second product statement, a line of code in a second product file, 230 test lines, or 320 in all. The seventh twin is not built beside this one.

## §8 Block on sight
Of the last twin's form, §8: 2 to 5, 11 to 13, and 15 to 17. Its 18 with this piece's words: "every fault after a Cancel is gone" or their like; a claim of speed. And:
1. Another change of main than the piece's, above all `cancelViewportDebounce()` in `relinquishFill`, `toldLoadFailures`, the second plan, the count of new rows only, or the repair of a move during the first load.
2. A product line that differs from pull request 496's head, the surroundings of row 3 aside; a second product statement.
3. A budget line, or a standing Cancel button, after a press alone, over a view within the budget at rest.
4. The complete sentence over a tile that a press stopped and no later stream finished.
5. The latch, the drain rule or `anyPartialInView` changed; a mark of the budget cleared by a press.
6. A test edited that §4.1 does not name; K4 without its cap line; K5's red under KB counted at a set-up line.
7. ADR-028's note with a pointer to a note the branch does not have, or a line above it edited.
8. A pointer to item 115 left anywhere; the number 115 given again; a word of item 116 changed.
9. The pull request's body without the paragraph on a press inside the wait.
10. A sentence of the human's shown or withdrawn in a case that §2.4 does not list.
11. A file outside §7's table.

## §9 Order and gates
1. After pull request 496 has merged: the custodian compares its merged head with 76b7c9c41 and names any difference in what this form takes.
2. **Form gates, narrow, both:** §1.3, §2.2 to §2.5, §4, §5 and §7. Each brings the sentence table in its own words. Done on 2026-12-26; ADV-2026-12-26-34 rules their one difference.
3. The form is committed on main before any code, with its base in it.
4. **One worker.** Commits: the statement, the comments and the tests; the observed lines; the words, once ruled. R0 to R5 before the gates.
5. **R6 and R7,** then **both build gates** over `origin/release/v0.2...HEAD`. Each says which product lines are not main's, and brings a clause table for §2.5.
6. The advisor rules the words. They go in as one commit of words only, which the reviewer reads narrowly.
7. A closing amendment on main: references and hashes.
8. **The pull request's body** says, near its top:
   - what a user sees now;
   - that a Cancel pressed while the map still moves, just after a move, or just after the map has fitted itself following a move made while the data loaded, still does not stop the load that follows, and that this load now fills the view as any other does;
   - that a move made after a Cancel before the first load has ended is still not filled if its wait ends first;
   - that an area the budget cut is still not reliably asked for again while it stays in view, and that near the budget features already on the map are counted again, so the line on the render budget can still be untrue there (item 98);
   - which sentences change where they are shown (§2.4);
   - that the app was run on Windows alone, and which orders were read and not run;
   - that K4 and K5 differ from main's by one line each, and why.
9. The merge is a merge commit into `release/v0.2`, on the advisor's check. Nothing is merged from main into the branch.

**Posture, expected; both gates confirm in their own words:** (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: change nothing; the same requests over the same channel, more of them after a press. (c) what the page may call and `capabilities/`: changes nothing.

## §10 Amendments
*Opens empty; append-only.*

### Amendment 1, 2026-12-26 (the closing amendment, class 1: references and figures only; pull request 501 at `ce3a44000aed7555f437e0eb203d878863297ae7`)

No code and no test changes with this amendment. No row of §7 is over its ceiling.

- **The commits,** on the base `6e7ac25eef387e93a68d60b56e4b2f43a6f565ec`: 6442eab6a the statement, its comments and its tests; bd8c9d906 the lines of the observed mutations; ce3a44000 the ruled words. Both build gates read the range up to bd8c9d906.
- **The size,** added plus removed: product 37 of 45, tests 166 of 205, words 27 of 44, in all 230 of 294, in 10 files.
- **The words.** ADV-2026-12-26-45 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-45-v0-2-twin-6-the-note-at-adr-028-and-the-words-after-both-build-gates.md`) fences the note at ADR-028 from the architect's build gate. Item 115 of `KNOWN-LIMITATIONS.md` and its six pointers came out by §2.5. `QUICKSTART.md` and `frontends/shell/MANUAL-WALKTHROUGH.md` have the blobs they had at the first parent of the base, 5269d9a98; `KNOWN-LIMITATIONS.md` differs from there by item 116 with its line, and by item 100's sentence with its comment.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-gate-reviewer.md`). No finding blocked. The reviewer's narrow read of the words at ce3a44000: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-narrow-read-reviewer.md`): 22 of 22 clauses of the note true, the clause under "What is left" signed in each of its three cases, no pointer to item 115 left. Its N1: by its bare letter the second half of the reopen condition is met for the moment of a move and the wait after it, which the note of 2026-12-24 already declares; no words are asked for. Its N2: item 68's general sentence has the same gap as item 97's last clause, and is read with it in the words piece. Its check script ended with two failing lines, both by its own patterns; it was not edited or run again, and two separate queries answered them.
- **The runs.** R0 to R5: the build worker's report (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-build-worker-report.md`). R6 and R7: the tester's report (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-the-app-tester-report.md`). R6c and R6d made two valid starts each where §5 orders one; both are inside the limit of eight and all agree. No start met a stop of §5, and the window stood to the end of each. After the words: the words worker's report (`state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-words-worker-report.md`). The app was not run again, since only words changed.
- **§0 lists what bears on this fault and is not a whole list of what the touched files lack of main.** The gates name more: the first look's generation mark, `untiledLookGeneration` in `issueUntiledQuery` and `reissueUnrestricted` (here only `untiledStreamHandle` is compared); a first look that failed is recorded in `failedCoveringTerminals` under `INITIAL_TILE_KEY`, which main no longer does, so a first look that fails after a move's plan still gives the failed-part sentence here; the camera kept on a Colour-by refill; `onTileRequestIssued`; the ceiling kinds; the manager's bookkeeping of issue numbers; and a metrics hook of instrumented builds. None touches the record, the mark, the latch or the drain rule.
- **Main's own note at ADR-028 from pull request 496** says of a tile the budget cut that without headroom nothing new is asked for. Both gates find that untrue where the latch is down when the plan runs: such a plan can start up to three areas. By ADV-2026-12-26-45 item 2 the repair of an area cut at the render budget says so on main; if that repair has not merged when `release/v0.2` is merged into main, the clause goes back to the advisor. The note on the branch does not have the fault.
- **Item 97's last clause** is untrue while an area cut at the budget is in view. The words piece for items 117 and 118 says what becomes of it (ADV-2026-12-26-45 item 5).
- **Not run in the app:** orders 9 and 24, a zoom past what one plan can ask for, a press inside the wait after a move, a move with no tile frame; macOS and Linux.
- **The five notice files of ADV-2026-12-25-14:** no time-out in any run of this twin on the laptop.
- **The checks at the head.** All 12 jobs are green, the shell workflow's own run among them; no macOS job is owed, since no Rust, Cargo or workflow file changes. The runs: DCO sign-off (pull_request) 51981882514; Exposure scan (pull_request) 51981882640; Governance CI — plan, queue, site (pull_request) 51981882594; Governance CI — plan, queue, site (push) 51981875593; Ported notices (pull_request) 51981882792; Ported notices (push) 51981875520; Product CI — shell (pull_request) 51981882709; Product CI — shell (push) 51981875490.
