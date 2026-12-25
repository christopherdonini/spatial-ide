VERDICT: PASS WITH NOTES — v0.2 twin 4 at 18036c1ea, architect: beyond the approved piece nothing; rows of 2.2 right 16 of 16; orders walked 18, complete said wrongly in 2; untrue clauses: the note 0, the two comments 0, item 64 0, item 68 0; other items made untrue 0; sights clear; blocking findings 0; posture (a) nothing (b) nothing (c) nothing

Reviewed: cut/v0-2-the-fit-after-a-move-is-planned @ 18036c1ea63847358e701efe11908581c5249877, against 319db2a22f071ae56935af4712faaacaab6e36de.

By reading only; I ran nothing. Three things to read with the first line:
- The two orders where the line says complete wrongly are not caused by this twin. They stand on the base, and ADR-028's note names both.
- "Untrue 0" for items 64 and 68 is about the **proposed** words. Item 68 as it stands on the branch today is untrue with this code and must change before the merge (topic 5).
- **R6 and R7 were not in the evidence given to me.** No report of a run of the app was in the folder at my last listing. This PASS is for the code and the texts. The merge waits for that report (E1).

## 1. What the human approved
- **Beyond the fourth piece:** nothing. ADV-2026-12-23-37 item 1 names five repairs; this is the fourth. Item 4 (nothing else of main) is kept.
- **Product lines:** 37 changed lines in three files.
  - `WorkingCanvas.tsx` equals the piece's (blob 7a8f40740, as §2.1 foresaw).
  - `candidateArmSession.ts` equals the piece's but for the first comment of §2.1.
  - `residencyStatus.ts` changes one comment line, the second comment of §2.1.
- **§0.3's commits:** none is carried. `untiledLookGeneration`, `keepCamera`, `shownViewIsPlanned`, the second plan, the budget count and the NaN setting are all absent from the diff.
- **P9 and the third step of U1** are the form's §4.2. They bring no product line.

## 2. The repair on this branch

| Row | Holds at HEAD | Why, by symbol |
|---|---|---|
| D1 | yes | `pushTileBatch` answers `cameraFitted` from `renderedByAutoFit` |
| D2 | yes | the block stands before the last `emitResidencyStatus()` of `ingestAndMaybeEstablishFrame`, for the look and for tiles |
| D3 | yes | one `debounced`, last box wins; `handleViewportChange` clears `pendingViewportChange` first |
| D4 | yes | one plan is all the repair needs; after item 97's pause the line is never the complete one |
| D5 | yes | an earlier look's end plans and sets `hasPlanned`; the later fit then passes the block's condition |
| D6 | yes | `shownViewportBbox` answers null with no camera or no size, and the block then does nothing |
| D7 | yes | the stopped sentence stands until a plan sends `candidate-fill-progress` |
| D8 | yes | the block reads no count |
| D9 | yes | the added plan asks for a failed tile again, once per plan |
| D10 | yes | the product does not call `resetFitForNewGeneration` with an option; U1 is changed for it |
| D11 | yes | a Colour by refill fits again, so an early move before its data is answered too |
| D12 | yes | `shownViewIsPlanned` is absent |
| D13 | yes | the wiring test gains the one describe and one import, nothing beside |
| D14 | yes | no engine file in the diff |
| D15 | yes | both items need the words of §2.4 |
| D16 | yes | after the notes of twins 1 and 2 the file ends where the form says |

**It stands without the pieces of main it was built beside.**

**Harm main does not have:** none found.
- **Fit, plan, fit again.** It can happen here: an earlier look's end plans, a tile of that plan fits the map, `applyFilter` resets the fit again, and the new look fits once more. The block acts each time and the last box wins. `hasAutoFitRef` lets each reset give one fit, so there is no cycle.
- **A plan with no move and no fit.** None. The block needs `cameraFitted` true (P7). With no move the look's end plans, as before (P6).
- **A wait never answered.** None. The wait ends in `handleViewportChange`, or is cancelled by a reissue, a stop or a replaced dataset. With `no-frame` at its end, the look's clean end plans.
- **A view left unasked under "complete".** Only the two orders of topic 3.
- **A second ask of a failed tile, brought by a fit.** Yes, D9. It is right: the tile is not whole, the ask is one per plan, and there is no loop.

## 3. The order of things

| # | Order | Complete said wrongly |
|---|---|---|
| 1 | planned move; the look's batch fits; the look ends in the wait; the wait ends | no |
| 2 | move still waiting; the batch fits; the shown box replaces the move's | no |
| 3 | no move; the batch fits; the look's end plans | no |
| 4 | fit, plan, fit again around the new stream | no |
| 5 | the look fails after the fit | no |
| 6 | Cancel in the wait, frame there: the plan still comes; the stopped line until then | no |
| 7 | Cancel in the wait, no frame: nothing is planned; the stopped line stands | no |
| 8 | Cancel before the fit: with no view waiting the block is passed over and the stopped line stands; with one waiting it is planned | no |
| 9 | a second Apply in the wait: the wait is cancelled, a new look begins | no |
| 10 | a move or Zoom to layer in the wait: it takes the place | no |
| 11 | the window made larger in or after the wait, no move | **yes** (on the base too; in the note and item 39; twin 5) |
| 12 | a map of no size at the fit, given a size later | **yes** (on the base too; in the note) |
| 13 | item 68's moment: the earlier look ends, then the new data fits (P9) | no between fit and plan; before the fit the line speaks truly of the earlier view |
| 14 | item 97's pause at the fitted view's plan | no: over-budget or not-loaded line |
| 15 | a tile's batch fits after a Cancel and a new move (P4) | no |
| 16 | first open, the wait ends with no frame, then the look's clean end plans | no |
| 17 | the batch that fits is itself over the budget | no: over-budget line |
| 18 | a tile of the fitted view failed earlier | no: asked again; failed-load line if it fails again |

Why no false complete comes between fit and plan: a batch arrives only while its own stream runs, so nothing is settled at that instant. The block then sets `pendingViewportChange` before the status is sent, and `settledState` answers nothing settled until the plan. The older gap between a drag and the next status, declared in `residencyStatus.ts`, is unchanged.

## 4. ADR-028's note

| Clause (paraphrase) | On this code | Symbol |
|---|---|---|
| Trigger: reopen condition (2) met in a run of the app | true, as a pointer to main's record | Amendment 2 stands on the branch |
| The named piece is the answer | true | the range is that piece |
| The fitted view takes the replaced view's place in the ordinary wait | true | the block; `debounced` |
| Planned when the wait ends, as a move is | true | `handleViewportChange` |
| A later move or a new look takes its place | true | `onViewportChanged`; `reissueUnrestricted` |
| No frame at the wait's end: the look's clean end plans, unless a Cancel came first | true | guards (i) to (viii) of the untiled terminal |
| No completeness claim while it waits | true | `settledState` |
| Latch, protection and cover unchanged | true | not in the diff |
| The fit unchanged, still replaces the move | true | `fitToExtent` not in the diff |
| An enlarged window can show ground not asked for until the next move | true | `lastQueriedRef` is null after the fit; `viewportAfterResize` |
| A Cancel in the wait does not stop the plan if a frame exists | true | `relinquishFill` leaves the wait alone |
| A map of no size: not planned | true | `shownViewportBbox` null |
| ADR-006 class 1 | true | display state only |
| No wire change | true | no protocol file |
| No performance claim | true | none in the diff |
| A later comparison of arms declares it | true | Amendment 3, consequence 5, stands on the branch |
| Reopen clause | true as a rule; none of the 18 orders meets it | the note excludes a map of no size, and speaks of the area shown **at the fit**, so order 11 does not meet it |

**I sign the note on this code.** Its 1793 and 156 bytes and their hashes are for a script; I computed none.

**No contradiction** with the Decision, Amendments 1 to 4 or the notes above. Amendment 2 (b) and (c) already refuse completeness while a re-plan is pending. Amendment 4 holds: a wait of an ended generation is cancelled. Twin 2's note says a failing tile is asked for at each camera change; the fit adds one plan of the same kind.

**After the later merge** main's text stands alone, with the same three notes in the same order and further ones below. When main's piece on a Cancel inside the wait (the node of ADV-2026-12-24-67) lands, the Cancel clause will need main's own later note. That is main's matter; the clause stays true of this branch.

## 5. The clause tables

**The two comments of §2.1** (neither is the human's wording)

| Clause | True | Symbol |
|---|---|---|
| A: that plan sets `hasPlanned`, so the new look's terminal plans nothing | yes | guard (iv) |
| A: the view its data then fits is asked for by the block | yes | `cameraFitted` and `hasPlanned` |
| A: unless a Cancel came first | yes | `relinquishFill` sets `hasPlanned` false; with a move waiting the block still acts |
| A: no complete sentence between that fit and that plan | yes | `pendingViewportChange` |
| B: read as current, can plan the view shown then | yes | `wasCurrent` |
| B: the fitted view is asked for in its turn, unless a Cancel came first | yes | as A |
| B: the first clause is not sent between that fit and that plan | yes | as A |

The comment above A, on the status reading settled in that moment, stays true.

**Item 64, main's bracket in the comment**

| Clause | True | Symbol |
|---|---|---|
| a Cancel while a view waits, a move's or the fitted one that replaced it, leaves the wait running | yes | `relinquishFill` |
| the view it then holds is planned at the end, if a frame exists | yes | `handleViewportChange`; `no-frame` |

Without the bracket the clause before it is not whole. The shown words and the timing case at the end stay true.

**Item 68**

| Clause | True | Symbol |
|---|---|---|
| Today's title: the new view unfilled until a pan, complete can be said | **no longer** | the block |
| Today: at the new load's end the map asks for nothing; it asks at the next pan or zoom | **no longer** | the block |
| Today: until then the line can say all are shown | **no longer** | `pendingViewportChange` |
| Proposed title: part of the new view can stay unfilled, and the line then does not say all | yes | grid from `latestUnionedExtent`; `lastCoveringTruncated` in `isFillComplete` |
| Kept: a new load starts at Apply, Clear, another filter change, Colour by | yes | `reissueUnrestricted` and its callers |
| Kept: the earlier load is treated as current for a moment | yes | `untiledStreamHandle` set after mint and attach |
| Proposed: tiles of the view at that instant, under the new filter | yes | `currentFilter` set before the ask |
| Proposed: when the new data makes the map fit itself, the tiles of that view are asked for, no pan | yes | the block; P9 |
| Kept: the grid sentences to the end | yes, unchanged | `establishFrameFromExtent` |
| Proposed: "This effect of the grid was met once" | yes | it names the only effect left |
| Comment today: the next plan is at a camera change | **no longer** | the block |

Two cases are left out of the item under §31: a Cancel before that fit, and item 97's pause. Both need the same moment inside one request round trip; the comment names them. All words are the architect's or the advisor's, none the human's. The words are at the end.

**Every other item and row**

| Place | After this twin |
|---|---|
| 7 | stays true |
| 39 | stays true: the block does not set `lastQueriedRef` |
| 51 | stays true: the refill still moves the view |
| 61 | stays true: the fit anchor is unchanged |
| 67 | stays true: tiles are asked for after a load "for example", and one plan more is of that kind |
| 97, 98 | stay true |
| 101, 102 | stay true |
| 107 (twin 2's) | stays true |
| AC12 | not made untrue by this twin. Its words on the first 10,000 rows were out of date before it, since the refill's look already plans at its end. ADV-2026-12-24-47 item 7 leaves it |
| L1 to L6, Y2, Y3 | stay true |
| QUICKSTART on the status bar and the fit; the e2e README | stay true |

## 6. The amendments
Amendment 1 is the only one.
1. **The base:** right. The range starts there, and the log is three single-parent commits with no merge of main.
2. **The ground:** right. The blobs before the change are the ones it names.
3. **The five facts:** right by my reading at HEAD of lines the diff does not touch.
4. **D1 to D6:** right; topic 2.
5. **R6's files:** a command's result, which I cannot repeat.

**Missing:** a second amendment for the overrun (N1).

## 7. Section 8, the sights
1. Another change of main: clear.
2. Merge of main or another base: clear.
3. Protocol literal: clear.
4. The human's words or a shown string: clear.
5. Dependency, lockfile, workflow, Rust: clear.
6. Product line beyond the piece's and the two comments; code in `residencyStatus.ts`: clear.
7. Camera write, `fitToExtent`, `lastQueriedRef`, the guards, a plan with nothing replaced, a speed claim: clear.
8. A file outside §7's table: clear, five files.
9. Names and assertions of P1 to P8: clear. I read both texts; names, order, set-up lines and assertions agree.
10. OBSERVED lines: clear. All name 6c7b8243d. The two later commits change comments and one type-only mark in P9, so they hold for HEAD. P6's message differs from main's, as a new observation may.
11. Conflict marker, driver, log, fixture: clear.
12. Words not ruled: clear, none is in the range yet.
13. Tag message, release notes: clear.
14. Words on v0.2.0 as released: clear.
15. "The false sentence is gone": clear.

**P8 and P9 can fail.** P8 fails when the wait gets the wrong box (M8) or the block is off (M1). P9 fails on the base and under M1, M3, M5, M6 and M8, at the resident row 3, the tiles not whole, the last sentence or the early complete event. P9 follows §4.2's seven steps, and its set-up lines prove the moment: the look is held, exactly one plan comes, and it asks for V.

**Seam** (the human's rule of 2026-09-16): `pushTileBatch` answers and `ingestAndMaybeEstablishFrame` consumes. I read both sides. `cameraFitted` has a product caller, and P1 goes through the real canvas and the real session.

## 8. The pull request's body
The points of §9 item 6 are true and plain on this code. It must also say:
- the sentence of ADV-2026-12-24-47 item 5, if twin 2's body did not;
- that a map with no size at the fit is not answered;
- the overrun of the test file (N1);
- the two notice tests that ran past their limit at 27658cb65, and that `npm run verify` passed at 18036c1ea.

It must not state R6's figures before that report is filed, nor say that macOS was green. Proposed words are at the end.

## 9. What twin 5 will meet
Its form is on main. Its row D9 reads this form's D11 rightly: on this branch a refill fits the map again.
- **Nothing is made wrong.** Its row D14 is true of this code. V6, V16, V18 and V19 find the block where they expect it. Its §2.1 (b) agrees with orders 6 and 13.
- **One order to look at.** The fit tells `onViewShown` inside `pushTileBatch`, before the block marks the change as pending. When twin 5 makes that call tell the session, a status can be sent there. By reading it cannot say complete, since the batch's own stream still runs. Twin 5's gate should confirm this.
- **Two orders of a refill.** Its D9 says the look's end plans the fitted view. That is so with no early move; with one, this twin's block does it. Its A3 moves before the refill and not after it, so A3 is right.
- **The base:** its §2.2 is to be read again at the merge of this twin, as it says.

## 10. The human's three rules
1. **No operation, count or button changes:** kept. The diff touches no control. One plan more after an early move is not a user operation.
2. **Scrolling changes no control that is not open:** kept. No control is touched; the wheel over the map is a map move.
3. **Opening a tool never moves the map:** kept. The block **only reads** the camera, through `shownViewportBbox`, and gives a box to the wait. It holds no camera write, and the fit is the one that was there before.

## 11. Posture
Posture (a): changes nothing. `docs/09` is untouched: no approval, permission or file access changes.
Posture (b): changes nothing. The same `viewport_query` and tickets go through the same admission (ADR-019, ADR-020), with at most one plan more per fit that replaced a move, inside the same limits on streams and queue.
Posture (c): changes nothing. No page call, no command and no `capabilities/` entry is in the diff.

Also: ADR-006 class 1 is right; no JSON or bulk data crosses a boundary (docs/02, docs/10); no speed is claimed (docs/08); docs/01 principles 7 and 8 are served. No ADR is missing.

## Findings
- **E1, Evidence. It does not block this verdict; the merge waits for it.** R6a, R6b and R7 were not in what I was given. §9 item 4 puts them before the build gates. The claim that the running app is repaired rests on them. The report must show the results §5 predicts, both the "planned" and the "waiting" case among the 24, and R7's three suites green. A failure there is §5's stop 4 or 6.
- **N1, Documentation, must be fixed before the merge.** `candidateArmSession.fitAfterMove.test.tsx` is 528 lines against at most 520. The tests in all are 555, at the ceiling, and code and tests together are 592, under the stop. It is to be recorded as class 8, with §7 unedited. Words below.
- **N2, Documentation, must be fixed before the merge.** Item 68 and its comment are untrue with this code; item 64's comment lacks its exception. §2.4 foresees both. Words below.
- **N3, known.** Two notice tests, in `duckdbAmalgamation.test.ts` and `noticeByteIdentity.test.ts`, ran past their own limit at 27658cb65 with no assertion failed (ADV-2026-12-25-14 item 4). The head's own shell workflow must be green at the merge.
- **N4, Evidence, closed.** `tsc` failed at 27658cb65 on one line of P9. 18036c1ea repairs it by one mark, and the worker reports `npm run verify` exit 0 there.
- **Correctness:** none. **Architecture:** none.

## Corrected words

**The class 8 record, for §10 of the form.** The worker writes it on main, with its date.
```
### Amendment 2, class 8 (an overrun of §7; that section is not edited)

At 18036c1ea63847358e701efe11908581c5249877 `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx` is 528 lines added, against at most 520. The tests in all are 555, against at most 555; the product is 37, against at most 54; code and tests together are 592.
```

**Item 64, its comment:** main's bracket as §2.4 has it (219 bytes, by script from main), after the words "after which no plan runs until the next pan or zoom". No change to propose.

**Item 68, the title:** as §2.4 proposes, no change.
```
**A filter change made while the previous data load is finishing can leave part of the new view unfilled, and the status line then does not say that all features in view are shown.**
```

**Item 68, the paragraph.** The first two sentences stay. The sentences from "When the previous load completes inside that moment" to "it has not been seen in the running app." become:
```
When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries. When the new load's data then makes the map fit itself, the map asks for the tiles of the view it then shows, with no pan or zoom.
```
From "The grid the map's tiles are cut from" on it stays, with "This second effect was met once" changed to:
```
This effect of the grid was met once
```

**Item 68, the comment, first change.** In place of "the next plan is handleViewportChange at a camera change (onViewportChanged).":
```
the next plan is the one the block in ingestAndMaybeEstablishFrame asks for when the new look's data makes the map fit itself (cameraFitted, answered by pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx): it marks a change pending and gives the shown box to the session's ordinary wait, so settledState answers no settled state between that fit and that plan; a pan or a zoom inside that wait takes its place.
```

**Item 68, the comment, second change.** Added at its end; the advisor adds the number of the ruling:
```
The title, the third and fourth sentences of the paragraph and the words "This effect of the grid" replace earlier words that the fit after a move made untrue (governance/forms/frontends/V0-2-TWIN-THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md, section 2.4, on main). The probe told under "What was seen" is of the code before that change. The order is shown repaired by test P9 of frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx, in one process, and not by a run of the app. Two cases need the same moment inside one request round trip, so they are named here under governance/AUTONOMY.md §31 and not in the item: a Cancel pressed before that fit with no view waiting, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and the pause of item 97, in which the fitted view's plan can ask for nothing and the line does not say that all features are shown.
```
Clause check: the block, `cameraFitted` and `settledState` as in topic 5; "third and fourth sentences" by count of the paragraph as it will stand; the two cases are orders 8 and 14.

**The pull request's body, the part on what is left:**
```
**What a user sees now.** After a filter is applied and the map is dragged or zoomed before the first data comes, the map still fits itself to that data. It now asks for the view it fitted itself to, with no further drag, and says that all features in view are shown only when that view is filled.

**What is left.**
- The line can still say that all features are shown over ground that was not asked for: after the window is made larger, and, by reading and not run, with a saved project's view or when the map had no size as it fitted itself. The fifth twin answers the first two, and says what is left after a new Colour by column, where the map fits itself again on this branch.
- A filter change made while the previous load is finishing no longer leaves the fitted view unasked. This answers the first half of KNOWN-LIMITATIONS item 68, by reading and by a test in one process, not by a run of the app. The grid can still be set from part of the data; part of the view then stays unfilled, under a line that does not say all.
- A Cancel pressed in the short wait after such a fit does not stop the filling; a second Cancel does.
- After a view that the render budget paused, the map can wait for one more pan (item 97), and near the render budget a tile can be cut short (item 98).
- Clear on a file larger than the render budget ends as before, with the line that says parts are not drawn.

**On record.** The new test file is 8 lines over its ceiling (class 8). At 27658cb65 two notice tests ran past their own time limit with no assertion failed; at 18036c1ea `npm run verify` passed.
```
On the first point: the fifth twin's form lists the larger window and the saved view among what it closes. It does not name a map of no size, so the body does not promise that.

## What goes to the advisor
1. Item 68's title, paragraph and comment, and item 64's bracket, for the fence. The words above are §2.4's, with the comment written out.
2. ADR-028's note: signed, 0 of 17 clauses untrue.
3. Whether the merge waits for a short read of the R6 and R7 report by one gate. I advise yes, since the report comes after or beside this gate.
4. AC12 stays on the advisor's own list.

## Files read
- **Evidence folder:** `numstat.txt`, `log.txt`, `diff.txt`, `worker-report.md`, whole; `piece-472.diff`, lines 1 to 628 (its product hunks and all its tests).
- **D:/wt/twin4-1224:**
  - the new test file from line 125 to its end, its head through the diff;
  - `candidateArmSession.ts` lines 395 to 1951; `residencyStatus.ts` lines 20 to 507; `tileViewportStreamManager.ts` lines 440 to 860; `App.tsx` in part;
  - ADR-028 whole;
  - `KNOWN-LIMITATIONS.md` items 7, 8, 39, 61, 62, 64 to 68, 97 to 103, 106, 107;
  - walkthrough L1 to L9 and AC12, the other rows by search; QUICKSTART and the e2e README by search.
- **D:/wt/read-v02-319db2a2:** `WorkingCanvas.tsx`, the fit, the handle, `pushTileBatch`, the resize.
- **D:/wt/read-main-07e96a76:** the twin's form, the piece's form and twin 5's form, whole; rulings ADV-2026-12-24-21, -34 and -47; the human's approval and the draft it approves; ADR-028's end; the architect's form gate whole, the reviewer's by search.

## What I did not read
- The runs' own logs, and any report of R6 or R7.
- `KNOWN-LIMITATIONS.md` items not listed; item 51 by its title and through the form gate's reading.
- The walkthrough whole; the existing test files line by line; the engine.
- No hash or byte count was computed by me.

## Departures from the brief
- My context was handed over once. The code walk before it comes from my own notes; the block, the look's terminal, the tests and item 68 were read again after it.
- A few searches gave one line of more than 200 columns or a file of more than 200 lines at once.
- Nothing was written or changed.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged. It was written before the report of the runs in the app was in, as its finding E1 says.**
