VERDICT: PASS WITH NOTES — a Cancel inside the wait holds at c7ad69ef7, architect: beyond the approved piece nothing; orders as the table 23 of 24; order 17's second half true yes; orders that fill with no act of the user, or swallow a move 0 new (2 as before the piece, both named below); one rule of a Cancel yes; untrue clauses: item 64 0 (1 too wide), the note 6; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/a-cancel-inside-the-wait @ c7ad69ef74df30353077de9fe800177eb17d77eb`, base 57f01c4c4e883b4a7debac10c01b276e309581b8

I read and searched; I ran nothing. What tests and runs showed is the worker's report, not my observation. "Session" is `frontends/shell/src/residency/candidateArmSession.ts` in D:/wt/cancel-build-1224. "Canvas" is `canvas/WorkingCanvas.tsx`, "manager" is `streaming/tileViewportStreamManager.ts`, "status" is `residency/residencyStatus.ts`, all under the same `src`.

REPORT PATH: state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-architect.md

## 1. What the range changes

Nothing beyond the approved piece. Two files, two commits.

- **Session, 7 lines (+4 −3).** One line of code, `cancelViewportDebounce();`, the first statement of `relinquishFill`, as section 2.1 says. Three comments: the interface doc of `relinquishFill`, the fit in `ingestAndMaybeEstablishFrame`, the doc of `pendingViewportChange`. They carry the words of section 2.2.
- **Test file, 106 lines (+102 −4).** H1 to H4; P8 changed as section 4.2 orders, its name kept.
- No string, command, field, permission or wire. No second product file. Both files are under their ceilings.

## 2. The orders

**Orders 1 to 23 are as the table says. Order 24 is not.** Its cell says the failure is not told. Since pull request 489, which is in the base, the look's end calls `tellLoadFailure` when `wasCurrent`. After a press with no frame the look is still current, so the strip or Problems tells the cause. The status sentence is as the table says and is true. The code is right and the table is overtaken (F1).

**Order 17, second half: TRUE.** By reading, with these symbols:

| Clause | Why |
|---|---|
| that load is not stopped | `reissueUnrestricted` raises `untiledLookGeneration` before the mint, while `untiledStreamHandle` still holds the earlier look. The press's `cancelUntiledStream` takes that one. The new ticket then passes the generation check in `issueUntiledQuery` and starts |
| no plan follows its end | the look's end needs `!relinquishClearPending`. The press set it after the reissue had cleared it |
| a waiting move is dropped too; before the piece it was planned | `cancelViewportDebounce` in `relinquishFill` |
| "stopped" with the count of the press, until the next act | with a frame the handle is null when `emitResidencyRelinquished` runs. So `lastEmittedRelinquishedUntiled` is false and nothing is sent again with a new count |

- **One exception to "until the next act".** If the new load fails before any row, `candidate-first-look-failed` replaces the stopped sentence. What then shows is true.
- **One mitigation the table leaves out.** Once the new ticket is minted, `syncScanLiveness` brings the Cancel button back, and a second press stops that load.
- The press must fall inside one round trip. The session's comment and item 68's source comment name the case. It does not block.

**My own orders**

| Order | By the code |
|---|---|
| the wait ends in the turn of the press | separate tasks. A due timer that has not run is cleared; one that has run is order 4 |
| a fit whose rows come in that turn | rows first: the fit's wait is dropped. Press first, with a frame: late rows fail the handle check. Without a frame: both terms of the fit are false |
| two moves around one press | the first is dropped, the second is planned once (H3) |
| a press, then an Apply the kernel refuses | the Apply clears the stopped sentence. `applyFilter` then asks again for the last reported view under the old filter, and that look plans at its end. The Apply is the user's act |
| **a press while an Apply is on its way, and the kernel refuses that Apply** | **filling starts again with no later act.** The recovery in `applyFilter` calls `reissueUnrestricted`, which clears the Cancel. It needs an earlier load still running and a press inside the round trip. Same on the base |
| a saved view after a press | `applyView` has product callers only at an open. It reports no view, and `viewShown` never plans |
| the covering request | not in the base: a search of the shell's source for `cancelUnplacedRows`, unplaced and `coveringRequest` found no file |
| pull request 489 | a press raises no report: a tile it cancelled ends before the manager's `onTerminal` option, and a look it cancelled is no longer current |
| pan, press in the wait, map made smaller and back | nothing is asked, as the area was reported. The stopped sentence stands and is true |

**The three questions**
- **Filling with no act after a Cancel:** none new. One as before, the refused Apply above. A map still moving at the press (order 21) reports further views; the form names it.
- **A later move swallowed:** none new. One as before, order 8.
- **Complete with rows missing:** none. After a press `hasPlanned` is false until a plan runs, and `isFillComplete` tests it first.

## 3. The rule of a Cancel

**Kept.** Amendment 2 (a) lists what the lever does not break: no permanent stop, no reset of the frame. A view reported after the press is planned exactly as before. Principle 7 (docs/01) is better served: a fill that starts again unasked was not cancelled.

**`relinquishFill` is still the one place** for the shipped arm. Both buttons reach it through `handleCancelScan`. The new line adds no state and no second test. The baseline arm has its own path and only a dev-only switch selects it.

**What the piece on the larger map must hold to**
1. Its ask goes through the session's one wait, `debounced` with `pendingViewportChange`. The press then drops it with no further line.
2. It keeps no memory of "ground owed" outside that wait. If it needs one, `relinquishFill` clears it.
3. It never tests `relinquishClearPending`, neither in `onViewportChanged` nor at the wait's end.
4. Whether a larger map asks after a Cancel must not depend on how the view came to be. Today it depends on `lastQueriedRef`: after a pan it asks, after a fit it does not. An ask that is gated on `hasPlanned` would keep two rules.

**The one rule I recommend:** a Cancel drops what was waiting when it was pressed; any later change of the view that shows new ground asks, a larger map included. This is also what ADV-2026-12-25-09 says of that piece.

## 4. Clause tables

### 4.1 Item 64's source comment

The words section 2.6 quotes as untrue stand there, once. They are untrue with the piece.

| Clause of the proposed words | |
|---|---|
| "a view that waits to be planned when Cancel is pressed is dropped with its wait" | true: `cancelViewportDebounce`; H1, H2, P8 |
| "a move made after the press is not planned either, if its wait ends before the first look does" | true for an open's first look, where no tile frame exists. **Too wide** as it reads: with a frame, as after an Apply, the later move is planned (H3, order 9) |

Words that are true everywhere:

```
(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press, while no tile frame exists, is not planned if its wait ends before the first look does)
```

### 4.2 ADR-028

**The sentence section 2.6 calls no longer true** stands in the note of 2026-12-23, byte for byte. It is untrue with the piece, in both halves.

**The base text of the new note, sentence by sentence**

| # | Sentence (paraphrase) | |
|---|---|---|
| 1 | that note left one case | **untrue**: its "What is left" names three. "This case" is right |
| 2 | that plan was not stopped, and filling started again | true where a tile frame existed when the wait ended; say so (R1 of the third start) |
| 3 | the piece is the answer | true |
| 4 | a Cancel drops the waiting view; a later fit starts no plan unless a later move was planned or waits | true: `relinquishFill`, the two terms at the fit. "Later view" is more exact, since a larger map can be reported too |
| 5 | the stopped sentence stands until a later change is planned or a new first look begins | true: `nextResidencyStatus` refuses the budget events; `candidate-fill-progress` and `query-issued` clear it. The failing look of order 17 is the exception |
| 6 | Amendment 2 (a) says future planning is unaffected | true quote |
| 7 | "a later change of the view and a new look still are" planned | **untrue as wide as it stands**: a smaller map, or a larger one after a fit, is never planned (`onResize`) |
| 8 | "only the plan of a view reported before the Cancel is dropped" | **untrue**: a fitted view is not reported, and its plan is dropped too |
| 9 | it does not say that a later plan fills its view | true |
| 10 | what does not change | true: none of it is in the range |
| 11 | a move with no frame whose wait ends before the look | true: `onCameraChange` gives "no-frame"; then `!relinquishClearPending` |
| 12 | "a move made after that look has ended is" | **untrue** where the look left no tile frame (it brought no geometry, or failed before any row) |
| 13 | a stopped tile that had rows: a later plan over it, before it is whole, sets the latch | true while the map still holds the tile: `markTilePartial`, `isTileCutShort`, `anyPartialInView`. A tile whose latest stream had failed is not marked (`tilesEndedShort`) |
| 14 | "Some of that plan's tiles are asked for; the others stay queued" | **untrue** where no more are missing than may load at once: nothing then queues |
| 15 | not asked for while the latch stands; the budget is given as the reason, also within it | true: `drainQueueIfRoom`; run OB |
| 16 | stood before, not repaired; the run shows the outcome; the node holds it | true; the node is on main |
| 17 | a view already whole | true: order 22 |
| 18 | Consequences | true |
| 19 | Reopen | true as a rule. The refused Apply's recovery is a new look, so it does not trip it |
| 20 | (missing) a map still moving at the press | **an omission**: order 21 plans the last view it reports |

Six to correct: 1, 7, 8, 12, 14 and 20. Rows 2, 4 and 13 are made more exact.

**The whole note as I would write it**

```
## Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): a Cancel also drops the view that waits to be planned

> **Trigger.** The note of 2026-12-23 on the automatic fit left this case: a Cancel pressed while a view waited to be planned did not stop that plan, and where a tile frame existed when the wait ended, filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later view was planned or waits. The stopped sentence then stands until a later view is planned or a new first look begins. Amendment 2 (a) says that future planning is unaffected. This note reads that as saying which views are planned: a view that the map reports after the Cancel, and a first look asked for after it, are planned as they were before; what is dropped is the plan of a view that was waiting when Cancel was pressed. It does not say that such a later plan fills its view; one case where it does not stands below. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A first look that still runs after the Cancel plans nothing at its end, as before. A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is, if the look left a tile frame. A map that is still moving when Cancel is pressed reports further views, and the last of them is planned as a later move is. After a Cancel stopped a tile that had delivered rows, and whose latest stream had not failed, a later plan whose view covers that tile, while the map still holds it and before it has been loaded whole, sets the over-budget latch, because the latch counts a tile stopped before its end. At most as many of that plan's tiles as may load at once are asked for; any others stay queued and are not asked for while the latch stands, and the status line gives the render budget as the reason, also where the view lies within it. This stood before this change, which does not repair it. The run in `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md` shows the outcome; the cause is read from the code; the node `over-budget-sentence-stays-up-through-a-fill` holds it. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```

None of these words, nor item 64's, is the human's.

### 4.3 The other items and rows

| Text | |
|---|---|
| Item 39 | true. `lastQueriedRef` is not touched by a press |
| Item 68 and its comment | true. Its clause on a Cancel between a reissue and its mint is order 17's first half |
| Item 110 and its comment | true. Its cases with a Cancel have the press before the move |
| Item 113 | true. Its bullet on Cancel states what order 24 does now |
| L2, L4 | true |
| L3 | true where no tile that Cancel stopped had brought rows, or none stays in view; **untrue otherwise, as before this piece**. The next piece (ADV-2026-12-25-09) repairs it. Not changed here |
| AF4 | true, from the part of the row the search showed |

### 4.4 "What a Cancel means, for the user" (section 1, italic; not a string of the app)

| Clause | |
|---|---|
| Cancel stops filling the map for the view on the screen | true, but a running first load of an opened file goes on (C4). The exception leaves this out |
| filling starts again when you move or zoom | true with its exception |
| when you make the map larger after a move or a zoom | true: `lastQueriedRef` is set by a report and cleared by a fit |
| when you apply or clear a filter, or open a file | true |
| when you "colour by another column" | **untrue in the ordinary case.** The effect in `App.tsx` asks again only when the map does not hold the column values (`attributesNotHeld`). Otherwise Colour by asks nothing |
| the next move after that load has ended is | true only if the load left a tile frame |

True words, if the closing amendment or a later text uses the sentence:

```
Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, when you make the map larger after a move or a zoom, when you apply or clear a filter, when a new Colour by column makes the map load its features again, or when you open a file. One exception, as before: Cancel does not stop the first load of an opened file. While that load runs, a move made after Cancel may not be filled; the next move after it has ended is, if the load brought features to the map.
```

### 4.5 Any other text made untrue

**None found.** Searches, each case as written:
- `KNOWN-LIMITATIONS.md`: "Cancel" or "cancel" (the tool cut that output, so I narrowed it), then "pressed while a view", "leaves that wait", "while a view waits", "after a Cancel", "After a Cancel", "a Cancel ".
- `MANUAL-WALKTHROUGH.md`: "Filling stopped", "illing starts", "illing resumes", "illing stops", "Cancel**".
- `docs/`, all Markdown: "Filling stopped", "stop filling", "stops filling", `relinquishFill`, and "ancel" within 60 characters of fill, wait, plan, debounce or settle, both ways.
- `QUICKSTART.md`, the root README, and the shell's README and end-to-end README: "Filling stopped", "stops filling", `relinquishFill`, "ancel"; in QUICKSTART also "pan or zoom" and "next move".
- Session, manager, canvas, status, `debounce.ts`, `App.tsx`: Cancel, relinquish or press near wait, debounce, settle, pending or plan.

The comment at the Cancel handler in `App.tsx`, on tiling that resumes at the next camera change, is now true where a frame exists.

## 5. Section 8 and section 1

| Sight | |
|---|---|
| 1 to 6 | clear, from the diff |
| 7 | clear for the range: ADR-028 is not in it. The note's base text has the six clauses above, which must not land as they are |
| 8 | clear. No claim of speed in the diff or the worker's report |
| 9 | clear by the record: Amendment 2 of the form, in the base commit, names R1's report, and the file is in the checkout |

| Claim | May it be said |
|---|---|
| C1 | yes, with its exception. The exception must cover a refused Apply too: "a press while an Apply's request is on its way excepted" |
| C2 | yes, the same press excepted |
| C3 | yes. "Where a frame exists" must stay |
| C4 | yes |

**Seam:** both Cancel buttons, `handleCancelScan`, `relinquishFill`: read on both sides. R2 is the end-to-end run from the real button. No new caller, option or export.

## 6. The human's three rules

- **Opening a tool never moves the map:** not touched. The line stops a timer and clears a flag; it writes no camera.
- **Scrolling never changes a control that is not open:** not touched. No control or scroll handler is in the range.
- **An operation says which records it will use, and how many, beside its button:** not touched. Cancel uses no records. The stopped sentence still gives the count kept.

## 7. Posture

Posture (a) docs/09: changes nothing. No grant, socket, predicate or approval is touched.
Posture (b) the data plane's admission of a consumer, ADR-019 (proposed, binds nothing) and ADR-020 (accepted): changes nothing. Tickets are minted and redeemed as before; fewer are asked for.
Posture (c) the page's calls, its commands and `capabilities/`: changes nothing. `default.json` is not in the range.

ADR-006: class 1, no undo claim. docs/08: no figure is claimed and none is owed.

## Findings

None blocks. The Documentation ones are closed before the merge.

- **F1, Documentation.** Order 24's cell is overtaken by pull request 489. For the closing amendment: "Order 24: since pull request 489 the attention strip or Problems tells the failure; the status sentence is as the table says."
- **F2, Documentation.** The six clauses of the note, and item 64's wide clause. Whole words are in 4.1 and 4.2.
- **F3, Documentation.** The italic sentence of section 1: Colour by, and the first load that goes on. Whole words are in 4.4. For the closing amendment: "Section 1's sentence is read as the build gate of the architect words it in its answer 4."
- **F4, Documentation.** Section 4.3 asks for each mutation "recorded with its message and the commit". The report gives four red tests for MD but no message, and the test file does not name MD. The closing amendment gives MD's four messages from the worker's `w-05-MD.log`. I did not open that log.
- **F5, Correctness, not blocking, as before the piece.** The refused Apply inside its round trip starts filling after a Cancel. AUTONOMY section 31 lets it be named and not repaired. Its place is item 68's source comment, after the clause on a Cancel between a reissue and its mint. Words:

```
and if the kernel then refuses that Apply, the request that applyFilter in frontends/shell/src/App.tsx sends to bring the last view back is a new look, so filling starts again although Cancel was pressed
```

- **F6, Architecture, no action here.** A larger map after a Cancel has two behaviours today. See answer 3.

The worker disclosed that its first MB and MD runs changed the wrong function and were run again. The second runs match the form's predictions, and the final diff carries no trace of either.

## For the advisor

1. Fence item 64's comment (4.1) and the ADR note (4.2).
2. F5: item 68's comment gets the clause, or the case stays in this record. The form says that item 68 is not touched, so this needs your word.
3. F1, F3 and F4 for the closing amendment.
4. The one rule for the larger map, with its four conditions (answer 3).
5. Row L3 stays untrue in one state until the next piece lands.

For the human: nothing.

## Files read

- **D:/wt-data/cancel-bgate-1224/a:** the diff, the numstat, the log and the worker's report, whole.
- **D:/wt/cancel-build-1224, code:** the session and the manager (most of each), status and `debounce.ts` (whole), the canvas, `canvas/tileResidentSet.ts` and `App.tsx` (parts and searches), the changed test file, `capabilities/default.json`.
- **D:/wt/cancel-build-1224, documents:** ADR-028 whole; ADR-006; status lines of ADR-019 and ADR-020; docs/01 principles 7 and 8; docs/09; items 39, 64, 68, 110 and 113; rows L1 to L9, and AF4 in part.
- **D:/wt/read-main-07e96a76:** the form with both amendments; ADV-2026-12-24-67, ADV-2026-12-25-06 and ADV-2026-12-25-09; the architect's read with the note's base; both form gates; the third-start report; the plan's node titles.

**Not read:** the worker's logs and pictures; the larger map's form as committed; the v0.2 code; the text of the derived rules of docs/01; items 31, 56 and 107 as documents; the other gate's report, which I did not look for.

**Departures:** two searches exceeded the tool's limit and were asked again in narrower form; the saved copies were not opened.

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged.**
