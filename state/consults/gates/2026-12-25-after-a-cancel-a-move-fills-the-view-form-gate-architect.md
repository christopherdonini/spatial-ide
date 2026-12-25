VERDICT: PASS WITH NOTES — after a Cancel a move fills the view, form gate, architect: blocking 9; corrections 21; the right repair yes; the note's clauses true 14 of 17; a new ADR needed no; status sentences whose showing changes 6, of them the human's 4, differences from section 2.4 8; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-1.md against main at 567b716d1e42a0eae5cfd848e08960c242847abb

REPORT PATH: state/consults/gates/2026-12-25-after-a-cancel-a-move-fills-the-view-form-gate-architect.md

Every outcome below is a PREDICTION from reading. Only the outcomes of the two runs of record were seen; where I use one I say "the run".

## What blocks

Nine pairs, no redesign.

1. **K3 is red on the base, not green** (A15, A17, A21). On the base the press marks T, the next plan sets the latch, and the budget line shows before T ends and after.
2. **K3 as written does not catch KC** (A15). `failedCoveringTerminals.clear()` runs after `manager.onCameraChange(...)`, so the plan has read the record before a clear beside it. T is asked for all the same. Only a move away and back shows the loss.
3. **S5 cannot be built** (A13, A14). The canvas of the rig is 400 by 300, so a shown box is 4 to 3. Five tiles in one row need more than three cells of width, so more than 2.25 of height: at least three rows. S6, three by two, can be shown.
4. **The red lists of KA and KB are short** (A19). KA also reddens K3. KB also reddens K1 and K5, which count the queries for T.
5. **R3 allows an outcome that cannot occur** (A20). `ingestTileBatch` trims to the cap, so no vertex count stands over it. The proof of a real cut is a `tile-ingest` line with `overBudget` true.
6. **§2.4 is incomplete** (A7, A8), while §8 item 10 blocks on every unlisted change to a human's sentence. Two of those come newly in cases where the form says "nowhere".

## 1. The right repair, the right level

Yes. The session owns the streams and knows how each ended; the canvas has no notion of a stream. The record already has the two readers and the two exits.

The four not chosen are rightly refused:
- Clearing the latch at the press: the next plan reads the mark again.
- Draining while there is room: the queue moves, and the line stays untrue.
- A latch that ignores marks hides a real cut.
- A second kind of mark doubles the record.

I prefer none other. `markTilePartial` keeps two product callers, the budget's own stop and the first look's row limit.

The cause is the one in my consult. Differences:
- **Fact 4** states as read that the new stream waits in the queue. My consult calls that inferred. If the stopped tile is among the three asked for, its mark goes, and the rest waits for one more plan (A1).
- **Fact 4** leaves out that a mark also goes when the canvas lets the tile go (A1).
- **Fact 5** leaves out that a trimmed batch raises the latch too (A2). Order 9 has the same slip (A6).

Facts 7 and 8 hold by my search. The table of §0 matches both runs.

## 2. ADR-028

| Text | What is so | Does §2.7 say it |
|---|---|---|
| Amendment 2 (a) | "future planning is unaffected" becomes true of the plans after a press, read together with the Cancel piece's note | yes |
| Amendment 2 (b) | both definitions unchanged | no (A10) |
| Amendment 2 (c) | kept: "A user-stopped fill can never read complete until a fresh plan runs." `hasPlanned` still falls at the press; the record holds the tile past that plan | no (A10) |
| Amendment 2, its reopen conditions | none met | not said; nothing needed |
| Amendment 3, first reopen condition | met, by the advisor's reading and the run | yes |
| Note of 2026-12-22, lost row | its latch paragraph counts tiles "stopped before their end". The piece **changes** that rule | says "adds the third of the kind": too little (A10) |
| Note of 2026-12-22, failure | its exception for a failed tile becomes the rule for every tile a user stops | the same (A10) |

**No new ADR.** This narrows what a derived class 1 state counts, as those two notes did. A dated note is enough.

**The proposed note, clause by clause:**

| # | Clause (paraphrase) | True of the code to be |
|---|---|---|
| 1 | a move filled three tiles and held the rest | **no**: up to three were asked for; in the run no row came |
| 2 | the status named the budget over a view within it | yes, the run |
| 3 | that met the first reopen condition | yes, by the advisor's reading |
| 4 | kept in the record beside failed tiles | yes |
| 5 | no longer marked on the canvas | yes |
| 6 | asked for again by the next plan that covers it | **no, too wide**: a latch from a real cut, or a full queue, holds it back |
| 7 | not complete before a clean end | yes |
| 8 | a Cancel alone does not set the latch | yes |
| 9 | (a) holds of the plans that follow | yes |
| 10 | the latch still counts a budget cut | yes |
| 11 | what a Cancel stops, protection, cover, drain rule unchanged | yes |
| 12 | every sentence unchanged | **no**: the words are, the moments are not |
| 13 | what is left | yes, but under-told (answer 5) |
| 14 | class 1, no wire change, no claim | yes |
| 15 | later comparisons declare it | yes |
| 16, 17 | the two reopen conditions | yes; the first is made sharper |

It does not yet stand beside the Cancel piece's note. That note says (my consult, §3) that a stopped tile sets the latch, and that its change does not repair this. The new note must supersede that passage by name, and the two latch paragraphs. A11 has the whole note.

## 3. The other documents

- **ADR-006:** kept. Derived state of class 1; nothing is called undoable.
- **docs/01 principle 7:** better kept. Filling resumes, and Cancel no longer stands with nothing running.
- **docs/01 principle 8:** better kept. The line stops giving a reason that is not the reason.
- **docs/02:** kept. Client code only, one module, no protocol change.
- **docs/08:** kept. No figure and no claim; the cancel request itself is untouched.

## 4. What a Cancel means after both pieces

One rule: a Cancel stops filling for the view on the screen, and drops a view that was waiting. What has arrived stays. The next change of the view, or a new look, fills what it then shows as if nobody had pressed. Two edges stay, and neither is a second rule. While the first load of an open runs and no tile frame exists, a move made after the press may not be planned until that load ends. And an area the budget really cut still holds its queue.

**The larger map's form must say:** after a press, an enlargement that asks for the larger view fills it, the stopped areas included, and no budget line comes from the press alone. That holds only with this piece merged before it. Where it asks for nothing (after a fit and a Cancel, as the plan's node has it), the stopped sentence stands and stays true.

## 5. What is left

Named, but not whole. The reading holds and the case is worse than §2.5 says. After a real cut the canvas frees nothing at a plan (it plans eviction with zero incoming vertices), so the total stays near the cap. A zoom in that keeps the cut tile in view then has no headroom, and **nothing** is asked for. Only with headroom are up to three asked for and the rest held. The line's own advice, "Zoom in to see more detail.", then does not help until the view leaves the cut tile.

By my reading it is a fault of its own. It wants a node, one run of the app first, and a grade: I propose S2. It touches the same first reopen condition of Amendment 3. It is no reason to hold this piece.

**One wrong reference.** Main's `KNOWN-LIMITATIONS.md` has no items 97 and 98. Its numbers go from 90 to 104. Both are items of the release branch, as ADV-2026-12-25-06 item 7 has it for 97. On main the nearest words are in the source comment of item 107 (A9, A12).

## 6. Documents

| Place on main | After the piece |
|---|---|
| Row L3 | true again |
| `KNOWN-LIMITATIONS.md` item 7 | true after a press; still untrue as a rule in the case of answer 5 |
| Items 97, 98 | not on main |
| Item 56 ("while the view is within its render budget, the map asks again once") | untrue today after such a press; true after |
| Item 107 ("A later pan or zoom over that area asks for it again.") | the same |
| Item 64 | unaffected |
| `QUICKSTART.md`, the status line | its rule is true again after a press. It quotes the words of v0.1.0, which is not this piece's matter |
| Doc of `fillActivity` | true of a press; untrue where a real cut stays in view with headroom, as the form says |
| Row L5 (the paused ending cannot appear within the budget) | true again of a press |

**One more sentence becomes untrue:** a comment in `candidateArmSession.test.ts`, in the test that begins "relinquished is never settled", calls the stopped tile "durably partial" (A18). The comment beside the planning accessor in the session names only failed tiles (A5).

The Part is right, with both rows. Its rows must say how the operator knows that an area had brought rows; A12 has words.

**Search,** at the commit reviewed: "durably partial", "user-stopped", "stopped before its/their end", "trimmed or stopped", "relinquish-cancelled", "latest stream", `tilesEndedShort`, `markTilePartial`, `isTilePartial` in `frontends/shell`; the first group and "after a Cancel" in `docs`; "render budget" and "asked for again" in `KNOWN-LIMITATIONS.md`; "Cancel" in `QUICKSTART.md` and `e2e/README.md`. The old test name stands in one record by my search; the form says two.

## 7. Claims

- **C1, C2, C3** hold by K1 to K3, K5, R2 and R3 as corrected.
- **C4** needs "at the next plan whose view holds it" (A3).
- **C5** rests on R2 and R3 alone. The rig has no button; K1 shows only that nothing runs or waits.
- **May not be said** lacks the move made while no tile frame exists (A4).

## 8. Order, shared paths, the release branch

The order is right: after the Cancel piece, and never beside another piece on the session file. The two meet in `relinquishFill` and need no line of each other.

The same statement would do on the branch, by my consult: the same loop, the same exemption of failed tiles, so the same record. That the branch lacks main's second plan after the latch falls does not matter to this fault. Nothing here reopens the branch.

## 9. The human's three rules

- **A tool that opens leaves the map where it is:** not touched. No line moves the camera.
- **Scrolling leaves closed controls alone:** not touched. No control changes.
- **An operation names its records beside its button:** not touched. Cancel takes no records, and the count in the stopped sentence is as before.

## 10. Posture

- (a) docs/09, opened: **changes nothing.** No grant, socket, credential or outside effect.
- (b) ADR-019 (its status is Proposed) and ADR-020, opened: **changes nothing.** The same tickets over the same channel, at most three streams at once.
- (c) `capabilities/default.json`, opened: **changes nothing.** The same calls.

## The two columns

Made before I read §2.4. N stands for the count. "P+M" is a press that stopped a tile with rows, then a plan whose view holds that tile.

| # | Sentence | No longer shown | Newly or sooner |
|---|---|---|---|
| 1 | "`N of ${status.datasetRowCount} features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)`" (the old arm) | no change | no change |
| 2 | "Showing all features in view. N features loaded, including any outside the view." | nowhere | after P+M, once filled |
| 3 | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." **HUMAN** | nowhere | after P+M, when a tile of the later plan fails |
| 4 | "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." **HUMAN** | nowhere | after P+M at rest: an ask refused; the cover cut at its limit; the map enlarged past the last plan |
| 5 | "Showing N of ~`${status.viewportTotal}` features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them." (never reached) | no change | no change |
| 6 | "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | after P+M where the budget cut nothing | nowhere; in a view truly over the budget it comes at the cut, later than today |
| 7 | 6 with " Filling is paused until the next pan or zoom." **HUMAN** (the ending) | after P+M without headroom | after P+M, when the resumed fill meets the cap with tiles queued; true then |
| 8 | 6 with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." **HUMAN** (the ending) | order 5; orders 10 and 11 with nothing queued | after P+M, when the resumed fill ends at the cap with nothing queued; true then |
| 9 | "Filling stopped — showing N features already loaded; the rest of this view was not loaded." **HUMAN** | only because no idle button stands to be pressed | nowhere |
| 10 | "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it." **HUMAN** | no change | no change |
| 11 | "The map couldn’t load data from this file. Reopen the file to try again." **HUMAN** | no change | no change |
| 12 | "The map couldn’t load data for this view. Pan or zoom to try again." **HUMAN** | no change | no change |
| 13 | "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." **HUMAN** (first sentence) | no change | no change |
| 14 | the empty line | nowhere | while the view fills after P+M |

**Yes: the piece changes when sentences of the human's are shown.** They are four: 3, 4, 7 and 8. Two of them, 7 and 8, also come newly in cases where they are true.

**Differences from §2.4:**
1. The paused ending: "nowhere" newly is wrong.
2. The "render budget is full" ending: "nowhere" newly is wrong.
3. That ending is also gone in orders 10 and 11 with nothing queued.
4. "Some areas were not loaded" also comes for a cut cover and an enlarged map.
5. One sentence is marked the human's; the paused ending, 3, 4 and the stopped ones are too.
6. Sentences 1, 5, 11, 12 and 13 have no row.
7. The stopped sentence after a press on an idle button is not named.
8. The plain budget line comes later than today in a view truly over the budget.

## The pairs

**A1.** §0 fact 4, line 38. NOT BLOCKING
OLD
```
4. A mark goes only when a new stream of that tile ends clean and untrimmed. That stream waits in the held queue. This is the deadlock.
```
NEW
```
4. A mark goes only when a new stream of that tile ends clean and untrimmed, or when the canvas lets the tile go. By inference (the runs do not print which tiles were asked for) that stream waits in the held queue. This is the deadlock. Where the stopped tile is among the three asked for, its mark goes at its clean end, and the rest still waits until one more plan lowers the latch.
```

**A2.** §0 fact 5, line 39. NOT BLOCKING
OLD
```
5. The latch is worked out again only by a plan. So where three tiles or fewer are missing, all end clean, the marks go, and the latch still stands: the line then adds that filling has finished and the render budget is full.
```
NEW
```
5. A trimmed batch raises the latch and a plan sets it anew; only a plan or a new load lowers it. So where three tiles or fewer are missing, all end clean, the marks go, and the latch still stands: the line then adds that filling has finished and the render budget is full.
```

**A3.** §1 C4, line 54. NOT BLOCKING
OLD
```
- **C4.** A tile that the budget had cut keeps its mark through a press, and the line still names the budget then. *False if* it does not.
```
NEW
```
- **C4.** A tile that the budget had cut keeps its mark through a press, and the line names the budget again at the next plan whose view holds that tile. *False if* it does not.
```

**A4.** §1, line 57. NOT BLOCKING
OLD
```
May not be said: anything about speed; macOS or Linux; that the line about the render budget is always right (§2.5, what is left); that a press stops the first load of an open.
```
NEW
```
May not be said: anything about speed; macOS or Linux; that the line about the render budget is always right (§2.5, what is left); that a press stops the first load of an open; that a move made after a press, while no tile frame exists, is planned before that load ends.
```

**A5.** §2.2 item 3, line 91. NOT BLOCKING
OLD
```
3. Session, the doc of `tilesEndedShort`: "Tiles whose latest stream to end did not end `Completed`, written by `manager`'s `onTerminal`" gains the tiles a press stopped, written by `relinquishFill`.
```
NEW
```
3. Session, the doc of `tilesEndedShort`: "Tiles whose latest stream to end did not end `Completed`, written by `manager`'s `onTerminal`" gains the tiles a press stopped, written by `relinquishFill`; and the comment beside `isTileResident: isTileWhole`, which names only a tile whose stream failed.
```

**A6.** §2.3 order 9, line 110. NOT BLOCKING
OLD
```
| 9 | the view after the move is truly over the budget | the vertex count sets the latch; as today | the budget line; true |
```
NEW
```
| 9 | the view after the move is truly over the budget | the resumed fill runs until a batch is trimmed at the cap; that sets the latch, and later plans keep it by that tile's mark | empty while it fills, then the budget line; true |
```

**A7.** §2.4, lines 127 to 129. BLOCKING
OLD
```
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | after a press that stopped a tile with rows, at each later plan that keeps that tile in view, where the budget cut nothing (orders 2 to 6, 10, 11) | nowhere |
| the same with " Filling is paused until the next pan or zoom." | in the same orders, where the vertex count is near the cap and the plan still fits | nowhere |
| the same with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (**the human's**) | order 5 | nowhere |
```
NEW
```
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | after a press that stopped a tile with rows, at each later plan that keeps that tile in view, where the budget cut nothing (orders 2 to 6, 10, 11) | nowhere; in order 9 it comes when a batch is cut, later than today |
| the same with " Filling is paused until the next pan or zoom." (**the human's**) | in the same orders, where the vertex count is near the cap | order 9, when the resumed fill meets the cap with tiles still queued; true then |
| the same with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (**the human's**) | order 5; orders 10 and 11 with nothing queued | order 9, when the resumed fill ends at the cap with nothing queued; true then |
```

**A8.** §2.4, lines 131 to 134. BLOCKING
OLD
```
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | nowhere | order 11, in place of the budget line |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." and what repair B shows in its place | nowhere | order 10, in place of the budget line |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." and the one for a first load still running | nowhere | nowhere |
| the empty line | nowhere | while the view fills after a press and a move |
```
NEW
```
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (**the human's**) | nowhere | in place of the budget line: order 11; also where the plan's cover was cut at its limit, or the map was made larger than the last plan's cover |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." (**the human's**) and what repair B shows in its place | nowhere | order 10, in place of the budget line |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." and the one for a first load still running (**both the human's**) | nowhere at a press while areas load; today the button also stands with nothing running, and a press there shows the first of them; after the piece no button stands there | nowhere |
| the empty line | nowhere | while the view fills after a press and a move |
| the sentence of the old arm, the budget line with a total (never reached), the two on a map that could not load data, and the one for a project's file | no change | no change |
```

**A9.** §2.5, line 137. NOT BLOCKING (a wrong reference; in before the commit)
OLD
```
- **A tile that the budget did cut** still sets the latch while it is in view, also in a later view that has room. The queue is then held in the same way, until a move leaves the tile behind or its new ask ends clean and a move follows. Item 98 of `KNOWN-LIMITATIONS.md` says so for the second ask of a failed tile. By reading, a zoom in after a real cut can meet it too, and "Zoom in to see more detail" is the line's own advice. This piece does not touch it. It goes to the advisor as a lead, with both gates' word on whether the reading holds.
```
NEW
```
- **A tile that the budget did cut** still sets the latch while it is in view, also in a later view that needs less. A plan frees nothing by itself, so the vertex count mostly stays near the cap: then nothing is asked for. With headroom three areas are asked for and the rest is held. It ends when a move leaves the tile behind, or when its new ask ends clean and a move follows. By reading, a zoom in after a real cut meets it where the cut tile stays in view, and "Zoom in to see more detail" is the line's own advice. On main the source comment of item 107 of `KNOWN-LIMITATIONS.md` says it for a failed area; items 97 and 98 are the release branch's. This piece does not touch it. It goes to the advisor as a lead of its own, with both gates' word on whether the reading holds.
```

**A10.** §2.7, lines 148 and 149. NOT BLOCKING
OLD
```
- **Amendment 2 (a)** says that future planning is unaffected by a Cancel. This piece makes that true of the case the runs show.
- **The two notes of 2026-12-22** (a lost row alone, a failure alone, raise no budget line): the note adds the third of the kind, a press alone.
```
NEW
```
- **Amendment 2 (a)** says that future planning is unaffected by a Cancel. This piece makes that true of the case the runs show. **(b)** Both definitions stay. **(c)** Kept: the press still ends the standing of the last plan, and the record holds the stopped tile past the next one.
- **The two notes of 2026-12-22** (a lost row alone, a failure alone, raise no budget line): the note adds the third of the kind, a press alone. It changes the latch paragraph of both, which count a tile stopped before its end, and it supersedes them by name, as it does the passage of the Cancel piece's note on a stopped tile that had delivered rows.
```

**A11.** §2.8 item 1, line 155. NOT BLOCKING
OLD
```
> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a move or a zoom that kept that tile in view filled three tiles and held the rest, and the status named the render budget over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and is no longer marked as cut short on the canvas. It is asked for again by the next plan that covers it, and the view does not read complete before a stream of it has ended clean. A Cancel alone therefore no longer sets the over-budget latch, and Amendment 2 (a)'s sentence that future planning is unaffected holds of the plans that follow a Cancel. **What does not.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and every sentence are unchanged. **What is left.** A tile that the budget cut holds the queue while it is in view, also where the view now has room. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** An over-budget status after a Cancel in a view in which no batch was trimmed and the vertex count is under the cap, or a complete status over a tile that a Cancel stopped and no later stream finished, reopens this as a defect.
```
NEW
```
> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a move or a zoom that kept that tile in view asked for at most three tiles and held the rest, and the status named the render budget over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and is no longer marked as cut short on the canvas. It is asked for again as any incomplete tile is, and the view does not read complete before a stream of it has ended clean. A Cancel alone therefore no longer sets the over-budget latch, and Amendment 2 (a)'s sentence that future planning is unaffected holds of the plans that follow a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, and no tile for a user's stop alone. And, in the note on a Cancel that drops a waiting view, what it says of a tile that had delivered rows when a Cancel stopped it. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut keeps the latch set while it is in view, also in a later view that needs less: without headroom nothing is asked for, with headroom at most three tiles are, and the rest waits. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** An over-budget status after a Cancel over a view in which the budget cut no tile, or a complete status over a tile that a Cancel stopped and no later stream finished, reopens this as a defect.
```

**A12.** §2.8 items 2 and 3, lines 157 and 158; both blanks filled. NOT BLOCKING
OLD
```
2. **`MANUAL-WALKTHROUGH.md`, row L3** ("Filling resumes for the newly exposed area"): untrue today after a press that stopped a tile with rows; **true again with this piece**, and not edited. A new Part, letters at the last main-in, two rows: CB1, the file of the runs, Apply, Cancel while areas load, one small drag: the view fills whole and the complete sentence comes; CB2, the same with a zoom out. ____ (the words at the gates).
3. **`KNOWN-LIMITATIONS.md`:** items 7, 97 and 98 stay as they are. ____ (the gates say of each whether it is true after the piece).
```
NEW
```
2. **`MANUAL-WALKTHROUGH.md`, row L3** ("Filling resumes for the newly exposed area"): untrue today after a press that stopped a tile with rows; **true again with this piece**, and not edited. A new Part, letters at the last main-in, two rows. CB1: "Open `H.parquet` (not in the repository), apply `k = 1`, and click Cancel while areas are still arriving. The line says that filling stopped. Its number must be above 10000: at 10000 no area had brought rows, so apply again and repeat. Then drag the map a little. The line goes empty, the whole view fills, and the line then says that all features in view are shown; no line names the render budget, and Cancel is gone." CB2: "The same, with one notch of zoom out in place of the drag."
3. **`KNOWN-LIMITATIONS.md`:** no item is edited. Item 7 is true after a press with this piece; it stays untrue as a rule in the first case of §2.5. Items 56 and 107 (an area is asked for again within the budget) are true after a press again. Items 97 and 98 are the release branch's and not on main.
```

**A13.** §3, line 161. BLOCKING
OLD
```
- **Tests:** the rig of `residency/candidateArmSession.failedTile.test.tsx` (`openRig`, `makeScene`, `planOne`, `smallMove`, `overBudgetEvents`), unchanged. The new tests stand at the end of that file in a second `describe`, "a tile stopped by a Cancel". One view is added in it: `S5`, a box that meets five tiles, so that two wait in the queue behind three running ones; a set-up line asserts the cover.
```
NEW
```
- **Tests:** the rig of `residency/candidateArmSession.failedTile.test.tsx` (`openRig`, `makeScene`, `planOne`, `smallMove`, `overBudgetEvents`), unchanged. The new tests stand at the end of that file in a second `describe`, "a tile stopped by a Cancel". One view is added in it: `S6`, 1.2 cells wide and 0.9 high (the shown box is 4 to 3), over the columns of A, T and V and the rows 7 and 8: six tiles. A, T and V are held from the first plan, so the three of row 8 wait behind them; set-up lines assert the cover and the queue. `smallMove` stays inside T, so a small move over S6 is that view a little shrunk.
```

**A14.** §4.1 K1, line 171. BLOCKING
OLD
```
| `stopped tile, K1: after a Cancel, a small move fills the view and no over-budget status comes` | S5 planned; T runs and has delivered row 3; two tiles wait; press; a small move; every stream answered | no `candidate-over-budget` event over the run; nothing queued, nothing tracked; two queries for T; the complete sentence | red | KA |
```
NEW
```
| `stopped tile, K1: after a Cancel, a small move fills the view and no over-budget status comes` | S6 planned; T runs and has delivered row 3; three tiles wait; press; a small move; every stream answered | no `candidate-over-budget` event over the run; nothing queued, nothing tracked; two queries for T; the complete sentence | red | KA, KB |
```

**A15.** §4.1 K3, line 173. BLOCKING
OLD
```
| `stopped tile, K3: the view does not read complete before the stopped tile has ended clean` | S2 planned; T has delivered row 3, V has ended; press; a small move; V needs nothing; T's new stream held | before T ends: nothing shown, `isFillComplete()` false; after it: complete, rows 2, 3 and 4 there | green | KB, KC |
```
NEW
```
| `stopped tile, K3: the view does not read complete before the stopped tile has ended clean` | S2 planned; T has delivered row 3, V has ended with no rows; press; the view moves to SV, over V alone: complete; then back to S2; T's new stream held | two queries for T; before T ends: nothing shown, `isFillComplete()` false; after it: complete, rows 2, 3 and 4 there | red | KA, KB, KC |
```

**A16.** §4.1 K5, line 175. NOT BLOCKING
OLD
```
| `stopped tile, K5: a second Cancel and a move fill the view too` | as K1 to the move; press again with a tile that has rows; a small move; every stream answered | as K1; three queries for that tile at most | red | KA |
```
NEW
```
| `stopped tile, K5: a second Cancel and a move fill the view too` | as K1 to the move; T's new stream delivers row 3; press again; a small move; every stream answered | as K1, with exactly three queries for T | red | KA, KB |
```

**A17.** §4.1, line 177. BLOCKING
OLD
```
K3 and K4 are green on the base by reading; they guard against doing too much.
```
NEW
```
K4 is green on the base by reading; it guards against doing too much. K3 is red on the base because the mark brings the budget line; KB and KC show that it also guards the record.
```

**A18.** §4.2, line 184. NOT BLOCKING
OLD
```
| `candidateArmSession.failedTile.test.tsx`, F12 | name and steps stay. Its recorded mutation M12 is made again against the new line, as KA, and its line observed afresh |
```
NEW
```
| `candidateArmSession.failedTile.test.tsx`, F12 | name and steps stay. Its recorded mutation M12 is made again against the new line, as KA, and its line observed afresh |
| `candidateArmSession.test.ts`, the test that begins "relinquished is never settled" | one comment only: it calls the stopped tile "durably partial"; it is now not whole by the session's record. No assertion changes |
```

**A19.** §4.3, lines 191 to 193. BLOCKING
OLD
```
- **KA:** in `relinquishFill`, `canvas?.markTilePartial(tileKey);` in place of the new statement. Red: K1, K2, K5, F12, the renamed test.
- **KB:** there, the statement deleted. Red: K3, the renamed test.
- **KC:** in `handleViewportChange`, `tilesEndedShort.clear()` beside `failedCoveringTerminals.clear()`. Red: K3.
```
NEW
```
- **KA:** in `relinquishFill`, `canvas?.markTilePartial(tileKey);` in place of the new statement. Red: K1, K2, K3, K5, F12, the renamed test.
- **KB:** there, the statement deleted. Red: K1, K3, K5, the renamed test; K2 can stop at its step that answers T, which counts for nothing.
- **KC:** in `handleViewportChange`, `tilesEndedShort.clear()` beside `failedCoveringTerminals.clear()`. That line runs after the plan has read the record, so only a move away and back shows it. Red: K3, and F8, whose M1 is the same change.
```

**A20.** §5 R3, line 204. BLOCKING
OLD
```
| R3 | the head | 1 each, valid by the same rule: then a zoom out; a move of 60 in 100; a second press and a small drag | as R2 for the view then shown, or the budget line with a vertex count over the cap, which is said beside it |
```
NEW
```
| R3 | the head | 1 each, valid by the same rule: then a zoom out; a move of 60 in 100; a second press and a small drag | as R2 for the view then shown (the run of record filled this filter's whole file within the budget). A budget line counts as true only with a `tile-ingest` line after the press whose `overBudget` is true, printed beside it; without one it is a stop |
```

**A21.** §9, line 249. BLOCKING
OLD
```
**Steps.** 1. Two form gates, each with §2.4 as its own two columns. 2. The form to the advisor before it is committed, with that list. 3. The form committed, the base line filled. 4. The tests: K1, K2, K5 and the renamed test red, K3 and K4 green. 5. The statement and the comments; all green. 6. The mutations. 7. R2 to R4. 8. Two build gates. 9. The advisor fences the words of §2.8; they are committed. 10. Main taken in, a narrow read if a path was shared, a closing amendment of references.
```
NEW
```
**Steps.** 1. Two form gates, each with §2.4 as its own two columns. 2. The form to the advisor before it is committed, with that list. 3. The form committed, the base line filled. 4. The tests: K1, K2, K3, K5 and the renamed test red, K4 green. 5. The statement and the comments; all green. 6. The mutations. 7. R2 to R4. 8. Two build gates. 9. The advisor fences the words of §2.8; they are committed. 10. Main taken in, a narrow read if a path was shared, a closing amendment of references.
```

## For the advisor

1. Four of the human's sentences change when they are shown; two of them also come newly, and truly. Does a draft go to the human first (ADV-2026-12-25-06 item 6)?
2. The case after a real cut: its own node, one run, a grade; I propose S2 (answer 5).
3. The note as A11 has it, to fence after the build gates.
4. The two sentences for the larger map's form (answer 4).
5. `QUICKSTART.md` still quotes the status words of v0.1.0; not of this piece.

## Files read

- **Whole:** form-1.md; run-1.md; run-2.md; ADV-2026-12-25-01 and -06; my consult; the Cancel piece's form; `residencyStatus.ts`; `tileResidentSet.ts`; `tileIngest.ts`; `candidateArmSession.failedTile.test.tsx`; docs/09; ADR-006; `capabilities/default.json`.
- **In part:** `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `WorkingCanvas.tsx`, `candidateArmSession.test.ts`; ADR-028 (Amendments 2 and 3, the notes from 2026-12-22 on); ADR-019, ADR-020; docs/08; the template; `KNOWN-LIMITATIONS.md` (items 7, 56, 64, 107 and searches); `QUICKSTART.md`; the walkthrough, rows L1 to L9; the plan's two nodes.
- **By search:** docs/01 (the eight principles); docs/02; `e2e/README.md`; `renderTrace.ts`; the directive of 2026-12-17.

**Not read:** the runs' logs, pictures and drivers; the larger map's draft form; the release branch; the longest comment lines of `KNOWN-LIMITATIONS.md` whole; the rest of the shell's tests.

**Departures:** items 97 and 98, which the brief names, are not in main's file, so I read 56 and 107 instead. In the two columns the count is written N. A search of `state/directives` for the three rules and for items 97 and 98 went beyond the two rulings named there.

No call was refused.

---

*Filed by the custodian as it arrived, (36647 bytes, sha256 fcad25bd29834013782e49bd9819929bea3fa246539f5fd2eb8a82976d9f28f2). Checked by script: each of its 21 pairs stands once in the draft it read.*
