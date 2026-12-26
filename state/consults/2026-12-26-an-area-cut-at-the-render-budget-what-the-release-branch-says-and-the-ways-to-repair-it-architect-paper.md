AN AREA CUT AT THE RENDER BUDGET, PAPER: the release branch says the case whole in part; words owed there 4, on main 0; the stale line its own; ways compared 3, recommended the latch reads what the view needs, not what is held; class (b), grade S2; an amendment of ADR-028 needed (a dated appended note, no numbered amendment); questions for the advisor 8

By reading alone; nothing was run or changed. Main is D:/wt/read-main-5e327a02, the branch's code is D:/wt/read-v02-5269d9a9, its words are D:/wt-data/words-try2-1226. Everything not marked verbatim is paraphrase.

**The fault, by symbol (the same on main and on the branch)**
1. A batch passes the budget. `ingestTileBatch` lets every tile outside the view go, then takes a prefix. The tile is marked (`isTileCutShort`) and the flag goes up (`setOverBudget`).
2. A zoom in changes what the view needs, not what is held. Tiles leave only when a batch arrives, so the total stays near the maximum.
3. `onCameraChange` runs under the flag. `hasHeadroom` reads the total, finds nine tenths or more, and every candidate is skipped.
4. `applyTileViewportContext` finds the marked tile in view and answers "does not fit". The flag goes up again and `drainQueueIfRoom` starts nothing.
5. The loop ends only when the tile is wholly out of view.

ADR-028 Amendment 3, reopen condition 1, verbatim: "Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect." The run meets it.

---

## 1. Does the release branch say the case whole?

**In part.** The nearest sentence is the last of item 107: the line can go on naming the budget while that area is in view. It is true, but it speaks only of a file with an unreadable row, and it points to item 98, which does not say it.

| Where | What it promises | What the run or the branch's code shows | Verdict | Whose |
|---|---|---|---|---|
| Item 7, the over-budget sentence it quotes | zoom in to see more detail | zooming in with the cut area in view asked for it in 0 of 3 tries | untrue as advice in this case | the item is the human's; this quoted sentence is the advisor's (ADV-2026-12-06-08), put in by the human's approved ADV-2026-12-06-14 |
| Item 7, "declared-partial-view contract" | the cut is a limit | here the view would fit and is not asked for | silent | human's |
| Item 7, "In v0.2.0" line | after a Cancel the line can be wrong | true, that case only | silent | advisor's, ADV-2026-12-26-09 |
| Item 97, bold line and body | the first move that brings the map back within the budget can leave the view unfilled; the next move fills it | true once the flag is down; with the cut area in view no move brings it down | true, silent here | advisor's, ADV-2026-12-17-48 |
| Item 98, held rows counted again | the map can cut an area that would fit | true; it says the area is marked, not that it stays so | silent | advisor's, same ruling, with four of the architect's sentences |
| Item 98, "can leave new parts of the map unfilled (item 97)" | item 97 explains the rest | item 97 gives the next move as the way out | true, sends the reader to the wrong way out | same |
| Item 107, last two sentences | the line can stay while the area is in view | true | true, narrow | advisor's |
| Item 110, a small pan or zoom loads what is missing, as far as the budget lets it | a way out, with a condition | in this state it loads nothing; the condition covers it | true | advisor's |
| Item 115 | the same picture after a Cancel; Apply loads the view again | true for its case | silent on a cut with no Cancel | advisor's |
| Item 15's notes (three spans naming the budget) | over budget, the status names the budget | true | true | human's; two sentences the advisor's |
| Item 101 | a pan or zoom loads nothing though the line says so | another cause | not concerned | advisor's |
| QUICKSTART, section 3 | the budget line is a declared limit; "One case is a fault" is the Cancel | there is a second fault | untrue by omission | the file names nobody |
| README | names neither the budget nor zooming in | – | silent, nothing owed | – |
| Walkthrough K3 | zoom in until the text turns to the complete sentence | it can stay at every notch while the cut area is in view | untrue in this case | not stated |
| Walkthrough K2, K4 to K7, L1 to L8, M7, M15 | sight rows on what appears | not contradicted | true or silent | – |

Two strings of the app are also untrue in this state: "Filling is paused until the next pan or zoom." and the ending "pan or zoom to see other areas." They are the human's (approved, and own wording). They are not changed here; the repair makes them true.

**What the branch's differences mean for this fault**
- **No second plan after the flag clears.** The move that takes the area out of view asks for nothing in the new view (item 97). The move back does ask, so leaving and returning still works.
- **Held rows are counted again.** On the return, the cut tile's own rows count a second time while its batch is weighed. More outside the view is let go, and near the budget the tile can be cut again. The return "can" fill the area; it is not sure to.
- **On both branches.** Missing tiles are taken row by row, three at a time. If the cut tile is not among the first three on the return, the old mark raises the flag before it starts. It then waits, and the view is stuck again.

**Yes, a word is owed before the tag.** The line's own advice fails in ordinary use and no document says so. Four places, no existing sentence changed. Item number 117: 115 and 116 are taken on the branch, 114 is main's highest, and governance/ names no item 117.

**(a) KNOWN-LIMITATIONS.md, new item after 116**

> 117. **When the render budget cuts an area of the map short, that area can stay unfilled for as long as it is in view, even after you zoom in as the status line advises.**
> When what the map holds reaches its render budget, the map takes only part of the area that is then arriving. The status line says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling. If you then zoom in or pan with any of that area still in view, the map can go on asking for nothing, though the view you then see would fit within the budget. That area, and any other part of the view that is missing, then stays unfilled, and the map can be white there. What can fill it is to move the map until the whole area is out of view, and then to move back (item 97 says what the view in between can lack). Pressing **Apply** loads the map from the start, as item 115 says. When the area has come back whole, the line can go on naming the render budget until the next pan or zoom. A view that itself needs more than the render budget shows the same line; that is the limit of item 7, not this fault. Met in a run of the app built from `main`, in three tries of three on one area of one test file. This release's code does the same by reading; it has not been run there.

Clause check, against the branch's code or the run:

| Clause | Proof |
|---|---|
| takes only part | `trimBatchToVertexBudget` in `ingestTileBatch` |
| the line, and a sentence on filling at times | `emitResidencyStatus`; `fillActivity`; the run's lines |
| any of that area in view, asks for nothing | `anyPartialInView` in `applyTileViewportContext`; the skip in `onCameraChange`; `drainQueueIfRoom` |
| "can" | below nine tenths held, `hasHeadroom` lets it ask |
| would fit | `hasHeadroom` reads the total held, never the view; the run held 1,222,698 and 1,221,871 of 2,000,000 with the area whole |
| other missing parts too | the skip covers every candidate, and the queue waits |
| white | the run, sixth notch |
| wholly out, then back, "can" | the run, 3 of 3; the two branch cases above are why "can" |
| Apply | `reissueUnrestricted`: `clearAll`, `clearAllTiles`. By reading: the run's Apply took the camera elsewhere |
| line stays after the return | the run, two of three; `onTerminal` does not judge the flag again |

Source comment to go with it: whose words; the symbols above; the case of the cut tile that waits behind three others; a cut again on the return because held rows count twice; the run's report by name; not run on the branch.

**(b) Item 7, after the sentence that ends "(item 115)."**

> An area that the render budget has cut short can stay unfilled after you zoom in, for as long as any of it is in view (item 117).

**(c) QUICKSTART.md, end of the status bar paragraph in section 3**

> Another is that an area the render budget has cut short can stay unfilled after you zoom in, for as long as any of it is in view (item 117, which also says what can fill it).

It follows "One case is a fault", so that sentence stands.

**(d) MANUAL-WALKTHROUGH.md, K3, end of the expected outcome (as L3's note was made)**

> **[NOTED, by reading and from a script's run on `main`; not sighted in a sitting.]** The text can stay as it is, and the view unfilled, for as long as an area that the render budget has cut short is in view (`KNOWN-LIMITATIONS.md`, item 117).

**Main:** no word now, if the repair is placed. Main has no items 97, 98 or 115; both were repaired there, or are being repaired, without one. Its item 7 quotes the same advice, so if the repair is put off, item 117 is owed on main too, with "this release's code" changed.

---

## 2. The stale line

- **What holds it:** `TileViewportStreamManager.overBudgetFlag`, read by `emitResidencyStatus`.
- **How it comes:** the flag goes down when the area leaves. On the return the tile is asked for. At the end of that same plan the latch still sees the old mark and raises the flag. The tile then ends clean and `markTileComplete` clears the mark, but nothing judges the flag again until the next camera change.
- **It is more than a wrong line:** while the flag stands, waiting tiles do not start.
- **The same fault or its own:** its own symptom, from the same root. The latch takes a mark of an earlier shortage for a shortage now.
- **Does the repair end it:** way 3 does, in the case the run showed. A band is left: where the tiles the view protects fill nine tenths or more and still fit, the old mark raises the flag as today and the line stands until the next move. Way 1 can end it only where the plan comes after the room is made. Way 2 does not end it.
- **Third try:** it made two requests and ended on the complete sentence, which fits this reading.

---

## 3. The ways to repair it on main

**The rules, each in one sentence**
- **Way 1, let go first:** when a cut area is in view, let go of tiles outside the view until there is room, then ask.
- **Way 2, ask by the view's need:** under the flag, `hasHeadroom` counts only the tiles the view protects, and the flag stays as it is.
- **Way 3, the latch by the view's need:** a cut area in view raises the flag only where the protected tiles alone fill nine tenths of the budget or more.

"Protected" is the set `protectionSetFor` already builds: the view's own tiles, and the first look while its extent meets the view.

| | Way 1 | Way 2 | Way 3 |
|---|---|---|---|
| Places | the plan's order in `handleViewportChange`; an eviction step in `applyTileViewportContext` | `hasHeadroom`, a new canvas read, the membership built before the plan; the drain and an order for the cut tile | the return of `applyTileViewportContext`; the constant moved to `limits.ts`; the second plan already there does the asking |
| A view that needs more than the budget | needs way 3's test first, or it empties the surroundings for nothing | asks at most once a move | after a real cut the protected tiles are near the maximum, so the flag stays and nothing is asked. In between, one round a move and none at rest |
| Flicker, areas lost | view kept; surroundings lost at once | view kept | view kept. Drawn rows stay during the new load. The line can go and come back once a move in the band between |
| Pan back | asks again for all let go | only what was needed is let go | the same as way 2 |
| Other missing tiles | asked, if the flag also goes down | queued and never drained, since the flag stands | drained: `setOverBudget(false)` does it |
| The count shown | falls sharply | falls as batches arrive | the same as way 2 |
| Cancel | no new path | no new path | no new path |
| Pull request 496 | fits | fits | fits. 496 removes the mark a Cancel leaves, so only real cuts reach the latch; the first look's own mark never does |
| Move after a Cancel in the first load | untouched: no frame, so no cut tile | the same | the same; its order 24 reads as an open with no press |
| A larger map that asks by itself | gains it, as it goes through `handleViewportChange` | the same | the same, one round a change of size |
| Covering piece | its always-protected share cannot be let go | the share counts | the share counts: see below |
| ADR-028 | changes when tiles leave (clarification 1, Amendment 3) | changes what headroom means in clarification 2 | changes the latch's clause in the two notes of 2026-12-22; protection, cover and planning stay |

**What way 3 leaves, to be named on its form**
1. **The first look.** While its extent meets the view it is protected whole. Walkthrough L1 records about 900,000 vertices for it on this file. A view whose tiles bring that sum to nine tenths stays stuck until the first look's extent is out of view.
2. **The covering piece.** Its rows are protected everywhere, up to 1,000,000 vertices. With such a first look that can pass nine tenths before the view's own tiles count, and this fault would return almost whole. Whichever piece merges second must settle it.
3. **A single feature larger than the room left** is asked for and cut again at each move, never at rest.
4. **A boundary feature owned by a tile that is let go** can leave the view until the next move. It exists today; it would happen somewhat more often.
5. **The band of answer 2.**

---

## 4. Recommendation: way 3

**The change.** `applyTileViewportContext` returns false when `plan.overBudget`, or when a cut tile is in view and the protected tiles hold at least `HEADROOM_REFETCH_FRACTION` of the maximum. Nothing else in the plan's order moves. The second plan after the flag clears, already on main, asks for the area.

**Why this one.** It corrects the statement that is false (the budget is the reason) and the rest follows from code already there. Way 2 leaves the queue stopped. Way 1 throws away what a pan back needs.

**Class and grade.** Class (b), full form. It is built behind the piece on a move after a Cancel (ADV-2026-12-25-09, item 3) and after pull request 496. **S2 confirmed:** the user is misled and stuck, the line says parts are missing, and no wrong value is shown. ADR-006 class 1. No wire change. No speed claim (docs/08).

**Size, estimated**

| File | Lines |
|---|---|
| canvas/limits.ts | 6 |
| canvas/WorkingCanvas.tsx (a pure sum over protected tiles, the return, the comments) | 25 |
| residency/candidateArmSession.ts (the constant's import, two comments) | 10 |
| tests: one new session file on the real session, manager and canvas; WorkingCanvas.test.ts; one case of failedTile.test.tsx | 240 to 300 |
| ADR-028 note | 25 |
| walkthrough row | 2 |
| end-to-end script and its README entry | about 150 |

**Tests, and the mutation each catches**

| Test | Mutation |
|---|---|
| T1. a zoom in with the cut tile in view asks for it once, and it ends whole under the complete sentence | the old return put back |
| T2. a view whose own tiles fill nine tenths asks for nothing at the next move and keeps the line | the room test dropped (a cut tile never counts) |
| T3. the first look counts while its extent meets the view | the sum taken over the cover alone |
| T4. a protected tile's rows stay drawn throughout the new load | the cut tile cleared before it is asked for |
| T5. one round of asks a move, none at rest, when the new load is cut again | the second plan called again from the ingest |
| T6. leave wholly and return: the complete sentence with no further move | the sum taken over all tiles held |
| T7. tiles waiting behind the cut tile start at the next zoom | the flag left up while the cut tile alone is let through (way 2) |
| T8. a pan back asks again for what was let go | tiles let go recorded as whole |

**One existing assertion probably changes meaning; the form must say so first.** "failed tile, F7" (a tile the budget had cut, whose next stream fails) expects the over-budget line. At its second view the cut tile alone is protected, so the flag would be down and the failure sentence would stand, which is the truer one. The cases of `candidateArmSession.firstLookPlace.test.tsx` that end over budget (S3, S5 among them) use a cap of 7 with rows of 4 vertices, so gap 3 applies. They must be run on the change before the form is closed.

**The run of the app.** The driver of the run of record, base and head, same file and steps (a, b1 to b6, c1 to c3), three valid tries each. On head: the cut tile is asked for at the first zoom that leaves room, the map is not white at b6, and the line ends complete. Two steps more: a view that really needs more than the budget, moved three times (requests counted, none at rest), and a pan back. The log should print the protected sum. The run of record did not, so it cannot say at which notch room begins.

**The human's sentences.** No word changes. The over-budget line and its two endings stand in fewer states. The complete sentence, the one on areas not loaded and the failure sentence stand in their place where they are true.

**ADR-028: a dated appended note, for approval.** Draft:
> **Note (date): what the over-budget latch counts.** *Context:* a run on main showed a cut tile that a zoom in, a small pan and a zoom out and in did not bring back; reopen condition 1 of Amendment 3 is met. *Decision:* a tile cut at the budget, in view, raises the latch only while the tiles this round protects hold at least the declared fraction of the ceiling. The latch clause of the two notes of 2026-12-22 is read with this one. Protection, cover and planning are unchanged. *Consequences:* the exits named in Amendment 3, consequence 1, are true again. Left: the first look's protection, a single feature larger than the room, the band above the fraction. By consequence 5, a later comparison of arms declares this change.

ADR-010 is met, not changed: rule 5 (staleness is signalled) and rule 6 (ceilings are declared, not discovered).

**Release branch as well, or main alone: the human's choice. What decides it:**
- Way 3 alone is not enough there. The flag would clear at one move and the area be asked for at the next, which is item 97's case. The second plan must come too, about 15 lines, and it would also end item 97.
- The count of held rows stays (item 98), so near the budget the area can be cut again.
- It is one more twin with its gates and app run before the tag, in a place the branch's latest twins also touched.
- Without it the user has a stated way out: leave and return, or Apply.
- With it, item 117 and most of item 97 go; items 98 and 115 stay.

---

## 5. The human's three rules

- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation and no button is added.
- "Scrolling never changes a control that is not open." Kept: the wheel over the map plans tiles, as now. No control is read or written. The Cancel button may show while tiles load, as in any fill.
- "Opening a tool never moves the map." Kept: no camera write. A tool that changes the map's size plans as today.

---

## 6. Questions for the advisor

1. **Are the four words entered before the tag?** Recommended: yes, as drafted, as the advisor's words, with the reviewer's read of the clauses.
2. **Is the case run on the branch first?** Recommended: no. The code is the same line for line in the places that matter, and item 117 says it was not run there. A run is needed only if the human wants the repair there.
3. **Way 3 for the form?** Recommended: yes.
4. **Is the flag also judged again when a tile ends clean?** It would close the band of answer 2, for about 10 lines and one more canvas read. It could also drop a line that the first look's own cut had raised. Recommended: no; name the band, and reopen it if the run meets it.
5. **Who settles the covering piece's share?** Recommended: the piece that merges second, as a gate line on both forms. If it is the covering piece, its rows give way to a cut area in view, or the gap is declared with figures.
6. **Is the first look's whole protection part of this repair?** Recommended: no. It is entry 48 (a)'s ruling. Name it, and let the app run print whether it is met.
7. **May F7's assertion change?** Recommended: yes, declared on the form before any code, with the old and the new sentence.
8. **Does main get item 117 meanwhile?** Recommended: no, if the form is placed; yes, if the repair is put off beyond the next pieces.

**Not read or not told**
- Not read: whether v0.1.0 holds the fault; the tests' set-ups beyond F7 and the lowered caps.
- Of the branch's own code I read the ingest, the latch, the plan and the manager's camera change. Its `onTerminal` and status code I saw only by search.
- The sum of protected tiles at each notch of the run is not known, so "would fit" at the first notch is by reading; at the sixth it is likely, not shown.
- One search over main's README and QUICKSTART was cut by the tool. I made it again for the README alone (no match) and did not open the saved copy. The part of main's QUICKSTART I saw describes the older packaged build.
- Line counts are estimates.

---

AN AREA CUT AT THE RENDER BUDGET, PAPER, ADDED PART 7: release/v0.2 shows the same three things, by reading: (1) the white map yes, the notch cannot say; (2) the paused sentence yes; (3) the budget line over a whole area yes; the four words owed stand unchanged; grade S2 stands

**This adds to my paper; it does not replace it.** The paper had already gone out when the advisor's request reached me. File this as part 7 of the same report. If the paper itself did not arrive, tell me and do not take this part for it.

The code read is D:/wt/read-v02-5269d9a9, the release reader the brief names, under frontends/shell/src. Nothing was run, so each "yes" means the branch's code leads to that state, not that it was seen there.

## 7. Does release/v0.2 show the same three things?

| | Answer | What decides it |
|---|---|---|
| **1. The white map at the sixth notch in** | **Yes for the white map. Cannot say for the sixth notch.** | `TileViewportStreamManager.onCameraChange` in streaming/tileViewportStreamManager.ts; `applyTileViewportContext` in canvas/WorkingCanvas.tsx; `hasHeadroom` in residency/candidateArmSession.ts |
| **2. The paused sentence that a zoom does not end** | **Yes**, while a waiting tile and part of the cut area are both in view | `fillActivity` in residency/residencyStatus.ts; `drainQueueIfRoom` in the stream manager; `emitResidencyStatus` in the session |
| **3. The budget line over a whole area after the return** | **Yes** | `onTerminal` and `emitResidencyStatus` in the session; `applyTileViewportContext`; `markTileComplete` in canvas/tileResidentSet.ts |

**1. The white map**
- `trimBatchToVertexBudget` (canvas/tileIngest.ts) keeps only the first rows of the batch, and the tile is marked as cut.
- At each zoom in, `onCameraChange` skips every candidate while the flag is up and `hasHeadroom` is false.
- `applyTileViewportContext` then finds the mark in view and answers "does not fit", so the flag stays up. Nothing brings the missing rows, so a view that lies wholly over them is white.
- **The notch cannot be told by reading.** It depends on which rows were kept. The branch counts held rows again, so the cut can fall on another tile or at another row than in the run on main.

**2. The paused sentence**
- `fillActivity` gives "stalled" when a tile waits, the flag is up and there is no headroom. `STALLED_SUFFIX` then adds "Filling is paused until the next pan or zoom."
- A zoom that keeps the waiting tile and part of the cut area in view changes none of the three, and `drainQueueIfRoom` returns at once under the flag.
- When a zoom takes the waiting tiles out of view, the ending changes to `SETTLED_PARTIAL_SUFFIX` ("… the render budget is full; pan or zoom to see other areas."), as the run showed from its second notch. The fill still does not go on, so the new ending is no truer.

**3. The line after the return**
- When the area leaves the view the flag goes down, so the return asks for the tile. At the end of that same plan the old mark raises the flag again.
- The tile ends clean and `onTerminal` calls `markTileComplete`. It then calls `emitResidencyStatus` without judging the flag again.
- `isFillComplete` is false while the flag is up, so the line reads over budget with its "finished" ending. The next pan or zoom clears it.

**One difference on the branch, new to this part**
- Because held rows are counted again, a cut there can leave the map holding less than nine tenths of the budget: the room is spent on rows it already had, and those are then dropped (`addBatch`).
- `hasHeadroom` is then true, and the next zoom does ask for the area. So on the branch the fault may not follow every cut.
- The same count can also cut the area again when it comes back. Then the line after the return is true, and the area is not whole.

**What it means for KNOWN-LIMITATIONS**
- Item 117 stands word for word. It says "can" for the unfilled area, the white map, the way out and the line after the return. The difference above therefore needs no change of words, only a sentence in the item's source comment.
- Its last sentence, that this release's code does the same by reading and has not been run, is borne out by this part.
- The grade stays S2 on the branch as on main: misled and stuck, no wrong value.
- One line of the paper's "Not read" list falls: I have now read the branch's `onTerminal` and its status code, not only searched them.
- To know the notch, or how often a cut on the branch leads to the fault, a run on the branch is needed. My recommendation stays: not before the words are entered, only if the human wants the repair there.

With these reads I made about 62 calls, slightly over the brief's 60.

REPORT PATH: state/consults/2026-12-26-an-area-cut-at-the-render-budget-what-the-release-branch-says-and-the-ways-to-repair-it-architect-paper.md

No call was refused.

---

**Filed by the custodian as the architect gave it. It came in two hand-backs: the paper, and the added part 7, which the advisor had asked for while the paper was written. They stand here one after the other, each whole; the line on refusals and the path, which both carried, stand once at the end.**
