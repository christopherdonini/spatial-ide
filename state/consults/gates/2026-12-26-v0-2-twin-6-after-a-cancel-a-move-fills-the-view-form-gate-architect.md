VERDICT: PASS WITH NOTES — v0.2 twin 6, form gate, architect: blocking 1; corrections 16; rows of 2.2 right 17 of 17; orders that end in an untrue line 2; clauses of the note untrue on the branch 1; sentences made untrue elsewhere 0; a Cancel inside the wait met in ordinary use yes, the sentence under item 64 in; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: form-draft-2.md against release/v0.2 with the words piece

Everything below is by reading. No check, test or app was run. "Pair" means a correction at the end.

## What blocks

**One finding, words only: the proposed sentence under item 64 and the line on its later merge.** Two clauses of the sentence state more than the code does ("or has fitted itself", "the areas of the view it then shows are asked for all the same"), and the "Press Cancel again" clause omits that the button is gone until the waiting plan has run. The line under it says pull request 492 ends the case on main; for a map still moving at the press it does not. Pairs A6, A7 and A8 repair it. The words are the custodian's, not the human's. No redesign, and no re-gate from me.

## 1. The rulings
- **ADV-2026-12-24-21:** items 5, 6, 8, 9, 10 and 11 are done. Item 7 is done except for its first point: the form names the piece's head, but neither its merge on main nor its later commits (A1).
- **ADV-2026-12-26-28 item 1:** done; item 115 and its six pointers are named by place.
- **ADV-2026-12-26-29:** followed. **ADV-2026-12-26-10 item 2:** followed (main first, own gates, the untrue words of item 1 come out).
- **Beyond main's repair:** no product code. K4's cap line, K5's new line and the changed note clauses are corrections the branch owes: it counts held rows again, KB must redden K5 at a claim line, and the note on pull request 492 is not there. None is a widening.
- No word of the form says that v0.2.0 is tagged or released.

## 2. Section 1.3 and orders 22 to 24
- **Leaving the behaviour is right.** ADV-2026-12-24-67 item 9 keeps pull request 492 off `release/v0.2`.
- **Saying it only in a note, a source comment and the PR body is not enough.** ADV-2026-12-17-05 item 2, approved by the human, has `KNOWN-LIMITATIONS.md` say each fault the branch is known to hold and does not fix. One visible sentence is owed.
- **The human's words on Cancel**, as the doc of `relinquishFill` quotes them: "32a — Cancel becomes the scoped relief, permanent kill leaves the UI". That comment's own reading is that tiling resumes on the next camera change. So a map still moving at the press resumes by design. A move already ended at the press is the fault.
- **Order 23 has the same gap.** ADV-2026-12-24-67 item 5 calls a move after a Cancel before the first load ends a node of its own, S3, met with no timing. On the branch no visible text says it. This goes to the advisor (below).
- **Order 24** is covered by item 98.

## 3. The 17 rows
All 17 are right by reading both sides. The layer is right: `tilesEndedShort` has both readers on the branch (`isTileWhole` for planning and for `isFillComplete`) and both ways out (a clean end, `reissueUnrestricted`).

**Harm the repair could do there and not on main:** only through item 98. `ingestTileBatch` adds the whole batch to what is resident before duplicates are dropped. So near the budget a stopped tile's new stream can be cut, and tiles out of view can be let go sooner. Tiles in view stay protected. The same holds for any tile asked for again today.

**Orders**
- Untrue line at the end: 9 and 24, both item 98's.
- **Order 20 of the piece's form does not come out as written.** It says a map made larger after the press and the move is not asked for. After a move `reportViewport` has set `lastQueriedRef`, so `viewportAfterResize` answers `query` and `onResize` reports the larger view. Item 115's own comment, case 1, says so too (A2, A3).
- **An order is missing:** a press while the map still moves. Its later views are planned as further moves. It belongs with order 22 (A4).

## 4. Sentences, in my own words
No string changes.

| Sentence | Whose | After the twin |
|---|---|---|
| Budget line | the human's | No longer after a press alone. Still where a batch was cut; untrue in orders 9 and 24 where only held rows filled the count |
| All features in view | the human's | Newly after a press and a move, or a plan that waited. True: the record withholds it until a clean end |
| Part failed to load | approved by the human | Newly in order 10. True; no cause is told in the app |
| Some areas not loaded | approved by the human | Newly in orders 11 and 17, as on main. True |
| Filling stopped | approved by the human | No longer at a press with nothing running, since no button stands there. The exception is a view the budget truly cut |
| Empty line | none | While the view fills |

Each is newly shown only where it is true, those two orders aside. Nothing goes back to the human beyond the sight list of ADV-2026-12-26-29 item 8.

## 5. Words
- **Item 115 out whole:** right, and the number stays unused. A search of the tree finds the six pointers and no seventh. Each document reads whole and true afterwards. The empty line before the paragraphs in items 7 and 39 must go with them (A5).
- **Item 116** has its own line at column 0 and stays.
- **Line counts:** 115 takes 5, items 7, 39, 68 and 97 take 3 each, and the paragraph under item 64 takes 3 or 4. That is about 21, against a limit of 22 (A12 to A14).
- **The ADR note may differ from main's.** It has to: the note it would point to is not on the branch. The last twin did the same.
- **Clause untrue on the branch:** "that plan now asks for every tile its view lacks, as any plan does". A plan is bounded by the cover, the queue and a tile the budget cut. My words: "that plan now asks for its tiles as any other plan does" (A9; the note's paragraph takes the same words). Every other clause is true.
- **Two notes under one heading at the later merge:** git conflicts at the end of the file, a person resolves it, and main's text stands, as the form says. I would add "on release/v0.2" to the branch's heading. That is a suggestion, not a condition.

## 6. Section 5, the runs
- **One valid start on the ground and four at the head are enough.** The statement is main's, the mutations run on the branch, and the runs only have to show that nothing of the branch stands in the way.
- **"Straight after" is what the reviewer's finding E2 asks for.** There the small drag had already filled the view before the zoom and the large move. The new rule on when the end is read answers the three void starts with no observed end.
- **What a failure is:** too wide. Queued areas with none in flight, and a standing button, are also what a true budget cut leaves (order 9) (A10).
- **The ground's stop is too wide.** With at most three areas missing the view fills there under the budget line. That is the fault's second shape and not a contradiction (A11).
- **macOS:** treated rightly. No Rust file changes and nothing is claimed.
- **Tests:** I walked K1 to K5 at the branch's counts. K1 reaches 16, K3 and K5 reach 20, all under 24. K4 needs 24 for its cut, so the cap of 20 is right and leaves rows 1, 2, 3 and 5, as its set-up line expects. K5's new line stands before "setup: T's new stream is in flight", so KB reddens it at a claim line.

## 7. Section 9
The order is right. The PR body lacks three things: the map still moving at the press; that the fit case needs a move before the fit; and that near the budget the line can still be untrue (A15, A16).

## 8. The human's three rules
Kept, and section 2.6 says how for each.

## 9. The question of ADV-2026-12-26-32
**Yes, a person can meet it in ordinary use. Rarely, and mostly by keyboard or by chance.**

**The wait.** It starts at each `onViewportChanged` (from `reportViewport`) and restarts at each further one. It also starts in `ingestAndMaybeEstablishFrame` when the map has fitted itself and `hasPlanned || pendingViewportChange` is true. It ends 120 ms after the last call, when `debounced` runs `handleViewportChange`. `relinquishFill` does not end it. Without a tile frame the plan answers `no-frame` and asks for nothing.

| Way | Starts the wait | Ends it | Met? |
|---|---|---|---|
| A drag let go | the last step, at the release (no glide, by the canvas's comment on deck's code) | 120 ms later | Hardly by one hand, which must travel to the button. With Cancel focused and pressed by key, or a second pointer, yes |
| A zoom that glides on (double click, or the map's keys) | each step of the glide | 120 ms after the last step | Yes: the window is the glide and 120 ms. With the pointer resting on Cancel, a key and then a click fall inside it |
| A wheel notch | the notch | 120 ms after the last one | As a drag: by key or second hand |
| The map has fitted itself | the first rows, only if a move was planned or waiting since the load began | 120 ms later | By chance: the fit comes unannounced while Cancel stands. After a plain open with no move, no wait starts |
| Zoom to layer, or a larger map after a move | `fitToExtent` with its report; `onResize` | 120 ms later | As a drag |

I did not read deck's own code (it is absent from both checkouts). That double-click and key zooms glide rests on the canvas's comments on transitions. The keyboard and second-pointer answer agrees with the form of pull request 492.

This is not timing inside one request round trip, so the exception of `governance/AUTONOMY.md` §31 does not cover it.

**The proposed sentence, clause by clause**

| Clause | Result | Symbol |
|---|---|---|
| pressed while the map is still moving | true, on main too | `onViewportChanged` |
| or in the instant after it has moved | true where a tile frame exists | `debounced`, `relinquishFill` |
| or has fitted itself | untrue as it stands: only after a move made while the data loaded | `hasPlanned`, `pendingViewportChange` |
| the areas of the view are asked for all the same | too wide: only missing ones, within the queue and the budget | `onCameraChange` |
| Press Cancel again to stop them | true only once the button is back | `syncScanLiveness` |

**My words** (A7):

> **In v0.2.0.** If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved, the map can still ask for areas of the view it then shows. The same can happen just after new data has made the map fit itself, if you had moved the map while that data was loading. The **Cancel** button then comes back; press it again to stop them.

| Clause of mine | Symbol |
|---|---|
| still moving, or the instant after: can still ask | a later step calls `onViewportChanged`; the wait outlives `relinquishFill`; "can", since a frame and a missing tile are needed |
| after a fit, if moved while the data loaded | the condition at `outcome.cameraFitted` |
| the button comes back | `syncScanLiveness` after a plan that issued or queued a tile |
| press it again to stop them | `relinquishOutstanding`, with no wait left |

**I would have it go in, under item 64.** Its comment already names the case. One remark: the item's title begins "Retired", so a reader may pass over it.

## 10. The author's questions 1, 3, 4, 5
No objection to any recommendation.

## 11. Posture
- (a) docs/09: changes nothing.
- (b) ADR-019, ADR-020: changes nothing.
- (c) what the page may call, `capabilities/`: changes nothing.

## Pairs against form-draft-2.md

**A1** — head, "The piece". NOT BLOCKING. The custodian confirms the ids by git.
OLD
```
- **The piece:** pull request 496 on main, node `over-budget-sentence-stays-up-through-a-fill`, form `governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md` ("the piece's form"), read at head 76b7c9c414a7f561d6c95e7605d457fb3ebdba99.
```
NEW
```
- **The piece:** pull request 496 on main, node `over-budget-sentence-stays-up-through-a-fill`, form `governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md` ("the piece's form"), read at head 76b7c9c414a7f561d6c95e7605d457fb3ebdba99. Merged on main as 875eae48301cd4057a6c2ba728810f48991da146. Its build gates read f51c9b690bf04032436bff8ceafb9f30a7e52d86; after them came 8851351fa (one comment) and 76b7c9c41 (the ADR-028 note). The amendment that names the base lists all its commits and says whether a later commit on main changed the same lines.
```

**A2** — §2.3, first line. NOT BLOCKING.
OLD
```
Orders 1 to 8, 11 and 13 to 21 of the piece's form, §2.3, come out the same, by reading. Where they speak of repair B or the Cancel piece, that part falls away.
```
NEW
```
Orders 1 to 8, 11, 13 to 19 and 21 of the piece's form, §2.3, come out the same, by reading. Where they speak of repair B or the Cancel piece, that part falls away. Order 20 is given below: the piece's form says that the added ground is not asked for, and the code asks for it.
```

**A3** — §2.3, row 12, a row added. NOT BLOCKING.
OLD
```
| 12 | press, then Apply, Clear, a card change or Colour by | a new load empties record and marks; here a new Colour by column also fits the map again; as today | true |
```
NEW
```
| 12 | press, then Apply, Clear, a card change or Colour by | a new load empties record and marks; here a new Colour by column also fits the map again; as today | true |
| 20 | press, a move that fills, then the map is made larger past the area last asked for | the larger view is planned after the wait, as without a press (`onResize`, `viewportAfterResize`) | empty while it fills, then the view's own; true |
```

**A4** — §2.3, row 22. NOT BLOCKING.
OLD
```
| 22 | press inside the wait after a move or a fit, a tile frame existing | today: three areas, then held, where a stopped tile with rows is in view. After: the view fills whole | the stopped sentence until the wait ends, then empty, then complete; each true when shown, though the press did not hold |
```
NEW
```
| 22 | press inside the wait after a move or a fit, or while the map still moves, a tile frame existing | today: three areas, then held, where a stopped tile with rows is in view. After: the view fills whole. A map still moving reports later views, and those are planned on main too | the stopped sentence until the wait ends, then empty, then complete; each true when shown, though the press did not hold |
```

**A5** — §2.5, the pointers. NOT BLOCKING.
OLD
```
**Each pointer comes out,** by its place. Each was added after the text before it, so no sentence of the human's changes:
```
NEW
```
**Each pointer comes out,** by its place. Each was added after the text before it, so no sentence of the human's changes. Where a whole paragraph goes (items 7 and 39), the empty line before it goes too:
```

**A6** — §2.5, the introduction of the sentence. BLOCKING.
OLD
```
**One sentence that a reader sees, on a Cancel inside the wait** (ADV-2026-12-26-32 item 3; whether it goes in is ruled after both form gates). Proposed by the custodian, 251 bytes, as a paragraph of its own under item 64, after its one paragraph and before its source comment, which already names the case:
```
NEW
```
**One paragraph that a reader sees, on a Cancel inside the wait** (ADV-2026-12-26-32 item 3; whether it goes in is ruled after both form gates). Proposed by the custodian and corrected at the architect's form gate, as a paragraph of its own under item 64, with an empty line before it, after the item's one paragraph and before its source comment, which already names the case:
```

**A7** — §2.5, the sentence. BLOCKING.
OLD
```
> **In v0.2.0.** If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved or has fitted itself, the areas of the view it then shows are asked for all the same. Press **Cancel** again to stop them.
```
NEW
```
> **In v0.2.0.** If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved, the map can still ask for areas of the view it then shows. The same can happen just after new data has made the map fit itself, if you had moved the map while that data was loading. The **Cancel** button then comes back; press it again to stop them.
```

**A8** — §2.5, the line under the sentence. BLOCKING.
OLD
```
Its own comment line under it: whose words they are and the ruling's number. The later merge of `release/v0.2` into main leaves it out: main's pull request 492 ends the case there.
```
NEW
```
Its own comment line under it: whose words they are and the ruling's number. The later merge of `release/v0.2` into main leaves it out: main's pull request 492 ends the case there after a move and after a fit. A map still moving at the press asks for its later views on main too, by design, since a Cancel holds until the view changes.
```

**A9** — §2.5, clause table, last row. NOT BLOCKING.
OLD
```
| not in main's note | a press inside the wait; a move with no frame; held rows counted again: added |
```
NEW
```
| not in main's note | a press inside the wait; a move with no frame; held rows counted again: added. In the first of them the words "that plan now asks for every tile its view lacks, as any plan does" are too wide, since a plan is bounded by its cover, the queue and a tile the budget cut; the note as committed reads "that plan now asks for its tiles as any other plan does" |
```

**A10** — §5, what a failure is. NOT BLOCKING.
OLD
```
- **A failure at the head, in any start, valid or void:** rest with areas queued and none in flight; the budget line with no `tile-ingest` line whose `overBudget` is true; the complete sentence with cells of the view not drawn; the Cancel button at rest.
```
NEW
```
- **A failure at the head, in any start, valid or void:** the complete sentence with cells of the view not drawn; and, in a start with no `tile-ingest` line whose `overBudget` is true, any of these: rest with areas queued and none in flight, the budget line, the Cancel button at rest. Where such a line exists, the budget cut a batch, and all three can follow as today (order 9): the start is reported and does not count towards the prediction.
```

**A11** — §5, R6a. NOT BLOCKING.
OLD
```
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A valid start on the ground that fills is a stop.
```
NEW
```
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A valid start on the ground that ends under the complete sentence is a stop. One in which at most three areas were missing can fill and still end under the budget line: that is the fault too, it is reported, and it is no stop.
```

**A12** — §7. NOT BLOCKING.
OLD
```
| `KNOWN-LIMITATIONS.md` | 19, of them 4 for the sentence under item 64 if it goes in | 22 | **yes**, item 116 |
```
NEW
```
| `KNOWN-LIMITATIONS.md` | 21, of them 4 for the paragraph under item 64 if it goes in | 26 | **yes**, item 116 |
```

**A13** — §7. NOT BLOCKING.
OLD
```
| **Words** | **31** | **44** | |
```
NEW
```
| **Words** | **33** | **48** | |
```

**A14** — §7. NOT BLOCKING.
OLD
```
| **In all, 10 files** | **234** | **294** | |
```
NEW
```
| **In all, 10 files** | **236** | **298** | |
```

**A15** — §9 step 8. NOT BLOCKING.
OLD
```
   - that a Cancel pressed just after a move, or just after the map has fitted itself, still does not stop the load that follows, and that this load now fills the whole view;
```
NEW
```
   - that a Cancel pressed while the map still moves, just after a move, or just after the map has fitted itself following a move made while the data loaded, still does not stop the load that follows, and that this load now fills the view as any other does;
```

**A16** — §9 step 8. NOT BLOCKING.
OLD
```
   - that an area the budget cut is still not reliably asked for again while it stays in view;
```
NEW
```
   - that an area the budget cut is still not reliably asked for again while it stays in view, and that near the budget features already on the map are counted again, so the line on the render budget can still be untrue there (item 98);
```

## To the advisor
1. **The paragraph under item 64:** I say in, with A7's words. Is a retired item the right place?
2. **Order 23** has no visible sentence on the branch, and ADV-2026-12-17-05 item 2 asks for one as much as for the wait. Proposal, same place: "**In v0.2.0.** If you press **Cancel** while an opened file's first load is still running, and then move the map before that load has ended, the view can stay unfilled when it ends. Move the map again to fill it." By symbol: `onCameraChange` answers `no-frame`; the look's end plans nothing while `relinquishClearPending` stands; the next move plans. It would add about 4 lines to §7.
3. **The note's clause** in A9, for the ruling on the note.
4. **The heading** of the branch's note: add "on release/v0.2"?
5. **Order 20 in the piece's form on main** is untrue there for the same reason. A record matter, no code.

## Files read
- `D:/wt-data/twin6-1226`: form-draft-2.md, a/ruling-26-32.md, a/piece-496.diff; a/twin-6-as-git-makes-it.diff in part.
- `D:/wt/read-main-875eae48`: the piece's form; the last twin's form; the form of pull request 492 in part; ADV-2026-12-24-21, -24-67, -26-28, -26-29, -26-30; the draft ADV-2026-12-26-10 and its approval; ADV-2026-12-17-05 item 2 by search; the end of the architect's draft; main's build gates by search; the headings of ADR-028.
- `D:/wt/words-v02-1226`: `candidateArmSession.ts` and `WorkingCanvas.tsx` in the parts concerned; `App.tsx` and `FilterPanel.tsx` in part; `tileViewportStreamManager.ts` in part; `tileIngest.ts`; `viewportBbox.ts`; `debounce.ts`; the head of `candidateArmSession.failedTile.test.tsx`; the shell's `package.json` scripts; `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `MANUAL-WALKTHROUGH.md` and ADR-028 in the places the form names.

## Not read
deck.gl's own code; the driver of R6; the rest of `candidateArmSession.test.ts`; `tileResidentSet.ts` beyond search lines; the tests of twins 1, 4 and 5; the reviewer's report on this form.

## Departures
Two searches printed more than the tool shows. I opened neither saved copy, and got what I needed from narrower searches. The note's long paragraph has no pair of its own: A9 carries its replacement words.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-form-gate-architect.md
No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
