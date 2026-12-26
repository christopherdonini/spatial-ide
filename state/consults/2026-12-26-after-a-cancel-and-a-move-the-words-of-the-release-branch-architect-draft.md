DRAFT: after a Cancel and a move, the words of release/v0.2 at 18036c1ea: new item 29 clauses; what brings the view back: Apply again (sure by reading, run on main), zoom in (sometimes, run on the branch); row L3 pointer; item 97 pointer; item 7 pointer; QUICKSTART pointer; clauses by reading alone 13; a run needed on the branch Apply again; main's one statement would do on the branch yes

By reading only. I ran nothing and changed nothing. Every run named here is the tester's.

## 1. The new item

It is written in the form of items 97 and 98. The status sentence is copied from item 98 and matches `residencyStatusText` with `<N>` for the number.

> NN. **After a Cancel, moving the map can leave part of the view unfilled, while the status line names the render budget though it is not the reason.**
>     If you press **Cancel** in the Filter section while areas of the map are loading, what is drawn stays and the loading stops. If an area stopped that way had already brought some of its features, and you then pan or zoom with that area still in view, the map asks for at most three areas of the new view at that move and leaves the others waiting. The status line then says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling, though the render budget need not be the reason. The **Cancel** button can stay on the screen while nothing loads. Waiting does not fill the view. Zooming out, or moving the map further while such an area is in view, can leave it as it is. Zooming in can fill the view you then see, when no such area is in it; zooming out again can bring the unfilled view and the line back. To load the view again, press **Apply** in the Filter section with the filter you want in its box; an empty box applies no filter. The map is then loaded from the start and fits itself to the first features that arrive, so you may have to move back to where you were. A view that needs more than the render budget shows the same line after that too (item 7). Met on a test build of this release's branch in 5 of 6 tries of a script that pressed Cancel while the map loaded and then dragged it, with one test file and one filter; in the sixth try the view filled. The script chose the moment of the Cancel, so how often a user meets this is not known.

**Its source comment:**

> `<!-- [The advisor's | The human's] wording, ruled in ________ (item __), on the architect's draft (state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-architect-draft.md, on main), signed clause by clause by the reviewer against release/v0.2 at ________. Where the code does this, by symbol: relinquishFill in frontends/shell/src/residency/candidateArmSession.ts marks each stopped tile that holds rows (markTilePartial in frontends/shell/src/canvas/tileResidentSet.ts, which does nothing for a tile that has brought none); at the next plan applyTileViewportContext in frontends/shell/src/canvas/WorkingCanvas.tsx finds the mark in view (anyPartialInView, isTileCutShort), handleViewportChange sets the manager's overBudget flag, and drainQueueIfRoom in frontends/shell/src/streaming/tileViewportStreamManager.ts then starts no waiting tile. The mark goes only when that tile is loaded again to a clean end, and that load waits in the same queue. Apply: submit in frontends/shell/src/filter/FilterPanel.tsx, applyFilter in frontends/shell/src/App.tsx, reissueUnrestricted. Runs: on a build of this branch, step 6a of the fourth v0.2 twin's tester report (________, on main); on main, state/consults/2026-12-25-after-a-cancel-and-a-move-what-brings-the-view-back-tester-report.md. Apply pressed again was run on main; on this branch: ________. The cause: state/consults/2026-12-25-after-a-cancel-and-a-move-the-release-branch-and-the-note-for-adr-028-architect-read.md. By reading, not run: when at most three areas are missing after the move, the line adds that filling has finished and that the render budget is full, and the next pan or zoom fills the view. Whether v0.1.0 holds this was not read. -->`

**The number.** Twin 5 brings item 110, so the next free number after it is 111. On main 111 already names another item (twin 5's form names 111 and 112 there). Which number the branch takes is the advisor's to say.

**Whose words.** These are mine until ruled. No sentence of the human's is in them.

## 2. What brings the view back

A "stopped area" is a tile that had brought rows when Cancel stopped it. "Plan" is `handleViewportChange`.

| Act | What the branch's code does | What stands behind it |
|---|---|---|
| Wait | Nothing. Only a plan or a new load clears the flag. | RUN ON THE BRANCH: control, 1 of 1, nothing changed. |
| Zoom in | Fills if no stopped area is left in view: the plan clears the flag and the queue starts. Otherwise it stays. | RUN ON THE BRANCH: B1, filled 2 of 2. The condition is READING. |
| Zoom out again after that | The stopped area is in view again, still marked, so the state is back. | RUN ON THE BRANCH: 2 of 2. |
| Zoom out | The stopped area stays in view, so the state stays. At most three more areas are asked for. | RUN ON THE BRANCH: B2, not filled 2 of 2 valid starts. Main: the same. |
| A further small move | The same, while a stopped area is in view. | READING for the branch. RUN ON MAIN covers a move of 60 in 100 of the canvas width (B3, no, 2 of 2). |
| A large move | Fills the new view only if every stopped area has left it. Moving back can bring the state back. | READING alone. |
| Apply again, same filter | Surely loads again. `submit` has no check for an unchanged filter; `reissueUnrestricted` clears every tile, mark, the queue and the flag, then starts a first load. | READING on the branch. RUN ON MAIN: B4, yes, 2 of 2. On the branch B4 had no valid start in 4. |
| Clear | The same path with no filter. It drops the filter and the cards. | READING alone. |
| Open the file again | A new session with nothing marked. The filter and cards are gone. | READING. RUN ON MAIN: B5, "in part": the whole test file is over the budget by itself, so it says nothing of this fault. |
| A second Cancel, then a move | Drops the queue but keeps the marks and the flag. The next plan finds the mark again. | READING. RUN ON MAIN: B6, no, 2 of 2. On the branch B6 had no valid start in 4. |

**Exception, by reading.** If the stopped area was itself one of the three asked for at the first move and ended cleanly, the next pan or zoom of any kind fills the view. This is why the item says "can" of the further move and of the zoom out.

**The act the item names as the remedy is Apply.** It is the only one that surely works and keeps the filter. Zoom in is named as "can" because the shown line itself advises it.

**The run needed on the branch:** the sentence "press **Apply** …" tells the user what to do and has run only on main, so B4, Apply again, is to be run on the branch by itself in a fresh start. A second Cancel is not needed; the item does not name it.

**For an Apply, not in the item.** The box holds only what was typed in it. A filter set by cards, by the command bar or by an opened project may not be there, and Apply with an empty box then drops it. The item's words "with the filter you want in its box; an empty box applies no filter" cover this. An Apply replaces all cards with one (item 45 says so).

## 3. The places untrue in this state

**Row L3 of the walkthrough: pointer.** Present text, verbatim, of its expected outcome before "Judge":

> Filling resumes for the newly exposed area — Cancel relieved the backlog without disabling tiling (the defect Item A existed to fix: the old lever was permanent).

- **Untrue in it:** "Filling resumes for the newly exposed area", when a stopped area is still in view. At most three areas are asked for.
- **Whose words:** nothing in the Part marks the row's text as the human's. The human's verdicts on L3 are theirs and are not touched. The first (2026-09-06) is recorded as VOID for this arm; the second is the pass *"l3 is fine"* (verbatim) in the post-fix re-run.
- **Words,** added after that sentence and before "**Judge:**":

> **[NOTED, from a script's run on a test build of the release's branch; not sighted in a sitting since the verdict of 2026-09-06, which stands as given.]** The pan can instead leave part of the view unfilled, while the status line names the render budget (`KNOWN-LIMITATIONS.md`, item NN).

**Item 97: pointer.** Present text, verbatim, of the sentence:

> The next pan or zoom asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does.

- **Untrue in it:** "as any pan or zoom within the budget does". After a Cancel the pan asks for at most three and leaves the rest waiting. The item's own case is not affected.
- **Whose words:** the advisor's, by its comment.
- **Words,** as the item's last sentence, after "not run in the app.":

> After a Cancel, a pan or a zoom can leave tiles of its view waiting instead (item NN).

**Item 7: pointer; its text is unchanged.** Present text, verbatim:

> Within the render budget the status
>    line reads *"Showing all features in view. `<N>` features loaded, including any outside the
>    view."*; past it, *"Showing `<N>` features — parts of this view are not drawn, to stay within the
>    render budget. Zoom in to see more detail."*

- **Untrue in it:** the rule. In this state the second sentence shows while the budget is kept.
- **Whose words:** the human's as approved, except the two quoted sentences, which are the advisor's. I do not reword them.
- **Form:** the file's opening says that where v0.2.0 differs from a line of the first part, a paragraph under it whose first words name v0.2.0 says how. The human's text can therefore stand.
- **Words,** as a paragraph of its own under the item's comment:

> **In v0.2.0.** After a Cancel and then a pan or a zoom, the sentence on the render budget can show though the budget is not the reason (item NN).

**QUICKSTART, the status bar paragraph: pointer.** Present text, verbatim, of the parts concerned:

> Within the render budget it reads *"Showing all features in
> view. `<N>` features loaded, including any outside the view."*; past it, *"Showing `<N>` features —
> parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*

> These are declared limits, not glitches
> (`KNOWN-LIMITATIONS.md`, item 7).

- **Untrue in it:** the same rule, and "declared limits, not glitches" for this one case, which is a fault.
- **Whose words:** the lines I read (1 to 95) mark none as the human's. The quoted status sentences are the advisor's.
- **Words,** after "item 7).":

> One case is a fault and not such a limit: if you press **Cancel** in the Filter section while the map loads and then move the map, the line on the render budget can show though the budget is not the reason (item NN, which also says how to load the view again).

**A fourth place, not in my read of 2026-12-25: item 68.** Verbatim: "A pan or a zoom asks again for the tiles of the new view that are not loaded, unless the render budget is full". In this state it is untrue in the same way as item 97. I propose to leave it: it stands inside a case with no Cancel, and the new item says what a Cancel does. The words are the advisor's, so this is for the advisor to rule.

## 4. The clause table

"Driver" is step-6a-driver.log; "table" is the table of "Step 6a" in the tester's report on the branch; "main report" is the report on main. Every clause is **true** as worded; none is "cannot be said".

| # | Clause | What shows it | Stands on |
|---|---|---|---|
| **Title** | | | |
| 1 | moving the map after a Cancel can leave part of the view unfilled | driver, "state reached?" of control-s01: in flight=0 queued=122 | RUN ON THE BRANCH |
| 2 | the status line names the render budget | the same driver line, its sentence | RUN ON THE BRANCH |
| 3 | though it is not the reason | B1-s01: the line stood at 10490 features; after the zoom in the map held 19426 with the complete sentence | RUN ON THE BRANCH |
| **Paragraph** | | | |
| 4 | what is drawn stays | `relinquishFill` clears no tile; `relinquishOutstanding` never calls `onTileSuperseded` | READING |
| 5 | the loading stops | `relinquishOutstanding` cancels what is in flight and empties the queue | READING |
| 6 | the condition: the stopped area had brought features and is still in view | `markTilePartial` does nothing for an unknown tile; `anyPartialInView` | READING |
| 7 | at most three areas are asked for at that move | `MAX_IN_FLIGHT_TILE_STREAMS` is 3; `onCameraChange` issues before `setOverBudget(true)` | READING |
| 8 | the others wait | driver: queued 122, 122, 122, 120, 121 in the five valid starts | RUN ON THE BRANCH |
| 9 | a zoom as the first move does the same | one plan for any camera change, `handleViewportChange` | READING |
| 10 | the quoted sentence | `residencyStatusText`; driver, "state reached?" | RUN ON THE BRANCH |
| 11 | at times followed by a sentence on filling | `STALLED_SUFFIX` without headroom; `SETTLED_PARTIAL_SUFFIX` when nothing waits | READING |
| 12 | the budget need not be the reason | as clause 3 | RUN ON THE BRANCH |
| 13 | the Cancel button can stay while nothing loads | driver, control-s01: "Cancel button stands=true", in flight 0 | RUN ON THE BRANCH |
| 14 | waiting does not fill the view | control, 1 of 1: 0 requests; `drainQueueIfRoom` returns while the flag is set | RUN ON THE BRANCH |
| 15 | zooming out can leave it as it is | table, B2, 2 of 2 valid | RUN ON THE BRANCH |
| 16 | moving further can leave it, such an area in view | main report, B3 (2 of 2) and B6 | RUN ON MAIN |
| 17 | zooming in can fill the view then seen | table, B1, 2 of 2 | RUN ON THE BRANCH |
| 18 | when no such area is in it | `anyPartialInView` over the plan's own membership | READING |
| 19 | zooming out again can bring view and line back | table, B1, "After the reverse" | RUN ON THE BRANCH |
| 20 | Apply loads the view again | main report, B4, 2 of 2; branch: `reissueUnrestricted` | RUN ON MAIN |
| 21 | an empty box applies no filter | `predicateTextToFilter` gives null for empty text | READING |
| 22 | the map is loaded from the start | main report, B4; branch: `clearAll`, `clearAllTiles` | RUN ON MAIN |
| 23 | it fits itself to the first features that arrive | main report, B4 (fitted again); branch: `resetFitForNewGeneration`, item 61 | RUN ON MAIN |
| 24 | you may have to move back | follows from clause 23 | READING |
| 25 | a view over the budget shows the same line after that too | the plan's `plan.overBudget`; a view of the whole test file showed it with no filter (driver, "at rest before Apply") | READING |
| 26 | 5 of 6 tries of the script, one file, one filter | table: control 1, B1 2, B2 3 made with 1 void; B4 and B6 never reached a Cancel | RUN ON THE BRANCH |
| 27 | in the sixth the view filled | table and the report's text on B2-s02 (VOID) | RUN ON THE BRANCH |
| 28 | the script chose the moment of the Cancel | driver, "condition when it held" before each press | RUN ON THE BRANCH |
| 29 | how often a user meets it is not known | follows from clause 28; no run by hand is in what I read | READING |
| **Pointers** | | | |
| 30 | L3: the pan can leave part of the view unfilled | as clause 1; the script's act was a drag | RUN ON THE BRANCH |
| 31 | L3: the line names the render budget | as clause 2 | RUN ON THE BRANCH |
| 32 | L3: not sighted in a sitting since 2026-09-06 | the Part L result logs; the block of 2026-12-06 holds L1, L2 and L5, not L3 | READING |
| 33 | item 97: a pan or zoom can leave tiles waiting | the drags; B2: 495 and 496 queued | RUN ON THE BRANCH |
| 34 | item 7: the sentence can show after a Cancel and a pan or zoom | as clause 2; B2 for a later zoom | RUN ON THE BRANCH |
| 35 | item 7: the budget is not the reason | as clause 3 | RUN ON THE BRANCH |
| 36 | QUICKSTART: the line can show after that Cancel and a move | as clause 2 | RUN ON THE BRANCH |
| 37 | QUICKSTART: the budget is not the reason | as clause 3 | RUN ON THE BRANCH |
| 38 | QUICKSTART: a fault, not a declared limit | the cause as read on 2026-12-25; main repairs it | READING |
| 39 | QUICKSTART: item NN says how to load again | clause 20 | RUN ON MAIN |

By reading alone: clauses 4, 5, 6, 7, 9, 11, 18, 21, 24, 25, 29, 32 and 38, which is 13 of 39.

**For the reviewer.** Clause 3 is the one to press. The run shows the map later held more features than when the line stood, and called the view complete. That the mark is the cause is by reading.

## 5. What twin 5 changes

By its form, twin 5 adds one condition to `isFillComplete`: the view shown must lie in what the last plan covered. It changes no string, no request, no mark, no flag and no rule of the queue.

- **No clause of the new item changes its truth.** The item does not quote the complete sentence. The budget sentence is decided before `isFillComplete` is read.
- **Read again after it:** clauses 3, 12, 35 and 37, because their proof is the complete sentence after a zoom in; clauses 17 and 20, because the fill is the same but when the complete sentence follows it is not; clauses 10, 11 and 14, because the twin edits the same session file.
- **Present text it touches:** the first half of the rule in item 7 and in QUICKSTART ("Within the render budget … Showing all features in view"), where the complete sentence is held back for a view not yet planned.
- **Numbers:** it adds item 110, so NN is set after it.
- **Line L3 and item 97:** not touched.

## 6. Three facts for the advisor's draft

**What happens.** If you press Cancel while the map is loading and then move the map, part of the view can stay empty, and the status line says this is to stay within the render budget, though that is not the reason. Nothing more loads by waiting; pressing Apply again in the Filter section loads the map from the start.

**How likely.** It needs a Cancel pressed while an area of the map is partly loaded, and then a pan or a zoom that keeps that area in view, which is an ordinary thing to do after a Cancel. A script that aimed for that moment met it in 5 of 6 tries on one test file; how often a person meets it is not known.

**What repairing it on the branch would take instead.** By reading, main's one statement would do on the branch too: in `relinquishFill`, a stopped area is recorded as "ended short" (`tilesEndedShort.add(tileKey)`), in place of the mark that is taken for a full budget. Around it a further twin is needed, with its tests, the comments that describe the mark, both build gates and a run in the app, and the words above would then not go in.

**Why the same statement does, by reading.** The branch has `tilesEndedShort` since twin 2, and `isTileWhole` reads it. A stopped area is therefore still asked for again and still keeps the view from reading as complete. A clean end removes it. The flag is then set only by the budget itself or by a tile that really was cut to fit it. This was not run on the branch.

## Files read

**MAIN** (D:/wt/read-main-221bf1b9):
- ADV-2026-12-25-06 and ADV-2026-12-25-01;
- my read of 2026-12-25 and the tester's report on what brings the view back;
- the form of main's repair;
- twin 5's form.

**D:/wt-data/ob-words-1226/a:** ADV-2026-12-25-21.md, tester-report.md, step-6a-driver.log.

**THE BRANCH** (D:/wt/read-twin4-18036c1e):
- `candidateArmSession.ts`, `residencyStatus.ts`, `tileResidentSet.ts` and `FilterPanel.tsx`, whole;
- `tileViewportStreamManager.ts`, up to the start of `mintAndStart`;
- `WorkingCanvas.tsx`: `anyPartialInView`, the tile methods and `applyTileViewportContext`;
- `App.tsx`: `applyFilter`, `applyFilterWith` and the Cancel handler;
- `viewTransitions.ts` (`filter.apply`) and `predicateInput.ts`;
- `KNOWN-LIMITATIONS.md`: the opening, items 1 to 8, 45, 56 to 68, 96 to 107;
- `QUICKSTART.md`, sections 1 to 4;
- `MANUAL-WALKTHROUGH.md`: Part L and its result logs, where they name L1 to L4.

## Not read

- The rest of the files named above, the tests, and the pictures of the runs.
- The other items of `KNOWN-LIMITATIONS.md`. I read their headings only, so a further sentence untrue in this state could stand in one of them.
- The v0.1.0 code. Whether that release holds this fault is not said anywhere above.

REPORT PATH: state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A draft: the reviewer signs it clause by clause, then the advisor brings one text to the human (ADV-2026-12-25-06 item 7). Nothing of it is on the release branch.**
