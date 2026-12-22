VERDICT: FAIL — the form for several features under the pointer before its commit, architect: ruling items entered 3 of 7; facts hold 10 of 13; the rule table not whole; hover and click agree; ADR-028 changed and said; ADR-010 kept; docs/01 7 and 8 kept; Amendment 5's words not; item 60 its last sentence, "Items 36 and 38 state the same rule for points and for lines."; other texts of the human's touched 2; the list outlives nothing yes; three rules kept; claims reached 12 of 12; corrections proposed 35; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: detached (main) @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, with the form text form-sf.md (sha256 da5d1ad71e61927ce73a6cbb96b6ae78f1c264077df46fe778b94c3a165f8026, the custodian's check).

**What the FAIL means.** The behaviour and the architecture are sound. The text as cut breaks on six points, F1 to F6 below, all Correctness or Evidence. The 35 corrections close them. Applied byte for byte, they need no second read by the architect.

**By reading only.** I ran nothing. Every test outcome below is a prediction. deck is not installed in the checkout. What I say of deck rests on the tester's report and on comments in the repository.

# The eleven answers

## 1. ADV-2026-12-22-12, items 1 to 7
1. **Entered.** The behaviour is the draft's part 2. Two companions are missing: §0.1 does not cite this ruling, and §5 names a companion table in section 0 that the form does not have (K1, K23).
2. **Entered otherwise.** Points 1 to 7, 9, 10, 13 and 14 are in. Point 8 is not: §6 stops the piece on any miss, while the ruling sends a miss of the click's limit to the advisor and stops nothing (K24).
3. **Entered.** §9: no code before the advisor has ruled Amendment 5. The form never names 24(c); K2 adds it.
4. **Not entered.** §7.1 still lists item 60 among the items the piece changes. The places that must change:
   - §7.1, first bullet (K26)
   - §8, a new block-on-sight item (K28)
   - §9, the four-gates line, where the merge must wait (K29)
   - §0.1, the authority (K1)
5. **Entered in part.** §8 item 13 and §9 wait for the ruled strings. Missing: a string of the human's shown differently goes to them before the merge (K26, K28, K29).
6. **Entered.** The Base line.
7. **Entered in part.** The run is filed, and §0.3 states the drawing-buffer caution. §4.3 only waits for the buffer; it does not say what happens if the buffer never matches (K15). The limit is also owed in KNOWN-LIMITATIONS (K26).

## 2. Facts and interfaces
**§0.2**
- One pass per object found, hidden and then restored: **holds**, by the tester's report. When the pick ends early, one more pass is drawn that finds nothing.
- deck's own pick runs before `onHover`: **cannot say** from the checkout. `onHover` does receive a filled info today, which fits.
- `canvas` passed and no `parent`: **holds** for the repository half (`WorkingCanvas.tsx`). That deck then listens on that element: cannot say.
- deck's `click` waits for `dblclick` to fail: **cannot say**. The repository's comments say only that they arrive as separate events.
- Read in untracked files, evidence and not authority: **holds**.

**§0.3**
- Every id in every case: **untrue as worded**. The pile of 20 at depth 10 gave 10. True is: every id, up to the depth asked. Only depths 10 and 30 were run, never 2 or 21 (K3, K4).
- One feature with two parts came back twice under one id: **holds**.
- A smaller drawing buffer gave one object at a crossing: **holds**.
- Not shown by that run: **holds**.

**§2.1**
- deck and canvas: **holds**, by the tester's run.
- `onClickPick` and `onHover`: **holds**.
- `choiceLine`, new: **holds**. It has a product caller.
- `clickEffect(view, click, endedBy)`: **holds**.

## 3. The rule table
**Not whole**, for three reasons.
- **A left-out object.** §2.4 defines ended by deck's count alone. §2.3 and SF7 also say that an object with no resident batch means not ended. Below the pixel rule on points or lines, two objects of which one is left out would then be refused as more than can be listed. That is false, and it breaks C6 (K9 to K13).
- **The second look.** §2.2 looks again only when one id was found. If both objects at depth 2 are left out, the hover finds nothing while the click at depth 21 may find a feature below them. That breaks C2 (K6).
- **The settle on a polygon open below the rule, with nothing under the pointer.** The table says nothing. Today the settle gives the refusal, before any pick (`WorkingCanvas.tsx`; HOVER-REPICK D6). C7 needs that kept (K13).

With K9 to K13 each case has exactly one row. The three cases you named:
- **One feature with many parts.** Up to 20 objects: n is 1 and it is that id. From 21 overlapping parts on it says that there may be several, which is true.
- **A layer with no resident batch.** Settled by the corrections. n = 0 stays nothing, as today.
- **A pick cut short by deck.** A pass made while the drawing buffer is too small looks as if it ended, and can name one feature. No code can tell this apart, so it is a limit to declare (K26) and a named failure in the test (K15).

**Hover and click agree:** yes by the table, on one hypothesis: depth 2 returns the first objects of depth 21. The draft's part 2.1 calls this seen in the run. It was seen for 10 and 30 only (K4).

## 4. The constitution
- **ADR-028 item 4:** changed and said (§0, §2.6, Amendment 5).
- **24(c):** changed. It is said in the draft amendment and not in the form (K2).
- **ADR-010 rule 1:** kept. The pixel and the open list stay in the canvas module, and App receives ids and data.
- **ADR-010 rule 5:** kept. The list is derived view state.
- **ADR-010 rule 6:** kept. The depths are declared in §7 and refused by name.
- **ADR-006:** kept. Inspecting and selecting stay view changes and are not steps.
- **docs/01, principle 7: kept, on §7's condition.** Is a second pick inside deck's hover callback a forbidden wait? No. It is synchronous drawing work of the same kind as today's hover pick, bounded by the declared depth, with no wait on a stream, a file or the kernel. How long it takes is H2. A miss stops the piece, and a fallback is prepared. The figure a + b leaves out the frame's own drawing, and the form rightly claims no docs/08 budget.
- **docs/01, principle 8:** kept. Too many is refused by name, and no number is given unless the pick ended.
- **docs/02:** kept. Only `frontends/shell` and one ignored fixture file change. `renderer/`, the protocol and the kernel's code are untouched.
- **Other ADRs:** none changed. No ADR-019 or ADR-020 path is reached, and ADR-011 is claimed by nothing.

## 5. Amendment 5 as drafted: not true and not complete
- **Clause 1** leaves out the hover that finds two ids at depth 2. It answers at any zoom without having ended.
- **Clause 3** is untrue of the hover, which shows nothing it found and only says that there are several.
- **Clause 5** gives the hover depth 2 and omits its second look at 21.
- **The left-out object** is not covered.
- **24(c)** is named, but not the record of the human's answers. A reader of the ADR cannot find them.
- **No reopen condition.**
- **Width:** no wider than the piece.

My words are under "Proposed words" below. **For the advisor to answer:** my definition lists ADR amendments among the texts that keep the human's typed words. ADV-2026-12-22-06 item 4 and ADV-2026-12-22-12 item 3 place this one under the delegation of 2026-11-13. I did not find that delegation's own text in the checkout, so I cannot say whether it reaches an ADR amendment.

## 6. The human's own texts
**Item 60.** The sentence that becomes untrue is its last one, verbatim:

> Items 36 and 38 state the same rule for points and for lines.

After the piece, points and lines are no longer refused because an average is under 9 pixels. They are refused only when the pick reached its limit. The rest of item 60 speaks of polygon files and stays true. The item's own source comment says the wording is the human's, approved in Amendment 2 of `governance/forms/root/KNOWN-LIMITATIONS-UNDECLARED-BEHAVIOURS-AND-GRADED-ITEMS-PREREGISTRATION.md`. I propose no words for it, as ruled.

**Other texts of the human's that the piece touches: 2.**
1. **The marker " · confirming…"** (`HoverReadoutView.tsx`). Its comment records it as the human's final wording of 2026-09-15, row 6 (a). It stays true. It would now also stand after the new sentences that name no id, so it is shown differently. Their word is owed before the merge.
2. **Resolution 24(c) in ADR-028**, the human's of 2026-08-30. Its text is not edited. Amendment 5 narrows it for points and lines.

**The human's, and unchanged:** the coverage-lost sentence; "Last click: no feature there." (unmarked under ADV-2026-12-06-10 item 1); the 9 pixel value, which keeps its number and is used more narrowly.

**Cannot say whose:**
- `HOVER_BELOW_RESOLUTION_TEXT`. It stops showing on points and lines and stays true on polygons. I found no record that makes it the human's.
- `QUICKSTART.md`, "Look at it". It says that a hovered feature gives its id, and that zooming out replaces the readout with the zoom-in refusal. After the piece that is untrue for points and lines. The form does not list this file (K25, K27). The custodian checks whose words these are before the worker touches them.

**Not the human's:** KNOWN-LIMITATIONS items 35 to 38 and 52, whose comments mark them as drafts; walkthrough rows P2, T2 and T3.

## 7. The list's life
- **Another open, filter, camera or session:** no path found where the list stands over one. The canvas is remounted per open (`key={admitted.dataset}`). A refill calls `clearAllTiles` or `resetFitForNewGeneration`. The three camera writers are all named. `choiceLine` is null once the session ended, and `clickEffect` reads `endedBy` again at the choice.
- **A choice on a feature no longer resident: possible.** `pushTileBatch`, `applyTileViewportContext` or `clearTile` can evict while the list stands. It is harmless: the pick, bounds, row and filter were copied at the click, so the choice equals a click made just before. The form must say so (K14).
- **Unsaid:** how the canvas learns of a change of tool, mode or pin; and whether a click is emitted when the list may not open. It must be, or the session-ended answer to a click is lost (K14).

## 8. The three design rules
Said in §2.7, each with a test, and kept. Rule 3 has two gaps. Taking the focus can scroll an ancestor, and the list's place near the map's edge is not stated (K8, K20).

## 9. Tests and mutations
**All of C1 to C12 are reached.** C4 is reached weakly, since only two features of a pile are ever chosen (K19).

**Mutations predicted to stay green:**
- **E-SF-SAME-PLACE, hover depth 1.** The second look rescues it (K17).
- **E-SF-CLOSE, no close in `clearAllTiles`.** The press on Apply, the moved focus and `resetFitForNewGeneration` close the list anyway (K21).
- **E-SF-CROSSING, no radius.** The tester's run gave the same answer with radius 0 and 4 exactly on the crossing. Start beside it (K18, K22).

The other mutations are predicted red.

**Planned behaviour reached by no test and not declared:**
- **The pointer leaving the map.** deck then calls `onHover` with a position off the canvas. Today deck's own empty info makes that harmless. With our own pick, the 4 pixel radius on a line open could reach a line in the map's corner (K7, K16).
- **The left-out object below the rule** (K12).

**H1** is tried early enough. §9 names the whole step, which needs the list; only its hover half can come first (K31).

## 10. Later pieces
Nothing is made wrong. Wider lines overlap more, so lists and limits come sooner; the depths are named constants. The selection and table work receives the same `feature` through `handleClickPick`. With the Inspector closed, a too-many click shows nothing readable. That is the separate node, and §7 says it is out of scope.

## 11. Posture
(a) docs/09: changes nothing.
(b) Data-plane admission, ADR-019 and ADR-020: changes nothing.
(c) What the page may call, commands and `capabilities/`: changes nothing.

# Findings

| # | Class | Place | Finding | Blocks | Closed by |
|---|---|---|---|---|---|
| F1 | Correctness | §7.1, §8, §9 | The form has the piece change item 60, against ADV-2026-12-22-12 item 4 | yes | K1, K26, K28, K29 |
| F2 | Correctness | §2.2, §2.4, SF7 | Rule table: a false refusal with a left-out object; a hover and click difference; the polygon settle unstated | yes | K5, K6, K9 to K13 |
| F3 | Correctness | §6, On a miss | Stops the piece on a click-limit miss, against ADV-2026-12-22-12 item 2 | yes | K24 |
| F4 | Correctness | §2.3, §4.2 | `onHover` may pick when the pointer has left the map; no test | yes | K7, K16 |
| F5 | Evidence | §4.3 | Three mutations predicted green | yes | K17, K18, K21, K22 |
| F6 | Evidence | §0.3, §0.4 | A fact wider than the run; the depth 2 and 21 hypothesis unsaid | yes | K3, K4 |
| F7 | Correctness | Amendment 5 draft | Clauses 1, 3 and 5 not true as written; no reopen condition | not the form's commit; the append | proposed words |
| F8 | Architecture | §2.5 | Eviction under a standing list, the `choiceLine` signal and the emitted click unsaid | no, before the commit | K14 |
| F9 | Architecture | §2.3 | List near the map's edge; focus without scrolling | no, before the commit | K8, K20 |
| F10 | Documentation | §0, §0.1, §2.3, §4.2, §5, §7, §9 | Missing cites, a table that does not exist, a wrong count of sentences, QUICKSTART unlisted, the generators miscounted | no, before the commit | K1, K2, K15, K19, K23, K25, K27, K30 to K35 |

# Corrections
Each OLD is one whole line of the form, found once.

**K1** — §0.1
OLD
```
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
```
NEW
```
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- ADV-2026-12-22-12: the behaviour as ruled, the open points, who words Amendment 5 and the strings, and KNOWN-LIMITATIONS item 60, which waits for the human's word.
```

**K2** — the class line
OLD
```
**Class: full form, both gates.** It amends ADR-028. It changes a stated rule under test (item 4 of that ADR). It changes what the user is told. It crosses the canvas and App seam. It is over the size threshold of `governance/AUTONOMY.md` §21c.
```
NEW
```
**Class: full form, both gates.** It amends ADR-028. It changes a stated rule under test (item 4 of that ADR) and narrows, for points and lines, resolution 24(c) of the same ADR, which is the human's of 2026-08-30. It changes what the user is told. It crosses the canvas and App seam. It is over the size threshold of `governance/AUTONOMY.md` §21c.
```

**K3** — §0.3
OLD
```
- Every id came back in every case, twice in a row; an ordinary pick afterwards was the same; the picture was unchanged.
```
NEW
```
- Every id came back, up to the depth asked, twice in a row; an ordinary pick afterwards was the same; the picture was unchanged. Depths 10 and 30 were run. Depths 2 and 21, which this piece uses, were not.
```

**K4** — §0.4
OLD
```
- H4. No existing end-to-end suite needs an edit.
```
NEW
```
- H4. No existing end-to-end suite needs an edit.
- H5. A pick at depth 2 returns the first objects that a pick at depth 21 returns at the same place. The run showed this for depths 10 and 30 only. The agreement of hover and click rests on it.
```

**K5** — §2.2
OLD
```
- `PickPass { candidates, ended }`.
```
NEW
```
- `PickPass { candidates, atLimit, leftOut }`. `atLimit`: deck returned as many objects as were asked for. `leftOut`: an object belonged to a layer with no resident batch. The pick ended when neither holds.
```

**K6** — §2.2
OLD
```
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds one id only, it picks again at the click's depth.
```
NEW
```
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended, reached its limit or left something out. When a pass at the hover's depth reached its limit and holds fewer than two ids, it picks again at the click's depth, and that second look is the one the hover answers from.
```

**K7** — §2.3
OLD
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```
NEW
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When the pointer is not on the canvas (`isPointerOnCanvas`), `onHover` clears the readout and runs no pick. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```

**K8** — §2.3
OLD
```
- `styles.css`: the list is absolutely positioned inside the map, scrolls inside itself and contains its overscroll.
```
NEW
```
- `styles.css`: the list is absolutely positioned, lies whole inside the map at every edge and corner, scrolls inside itself and contains its overscroll. `PickList` takes the focus without scrolling anything outside the list.
```

**K9** — §2.4
OLD
```
A pick at a pixel asks deck for at most `depth` objects. It has **ended** when deck returned fewer. **n** is the number of distinct ids among them.
```
NEW
```
A pick at a pixel asks deck for at most `depth` objects. It **reached its limit** when deck returned that many. It **left something out** when an object belongs to a layer with no resident batch. It has **ended** when it did neither. **n** is the number of distinct ids among the objects that belong to a resident batch. The hover's column is read on its last look. The first row that fits applies.
```

**K10** — §2.4
OLD
```
| not ended, n of 2 or more, above the rule | several, no id | a list of up to 20; there are more (21 distinct ids), or there may be more (fewer) |
```
NEW
```
| not ended, n of 2 or more, above the rule; also points or lines below the rule when the limit was not reached | several, no id | a list of up to 20; there are more (21 distinct ids), or there may be more (fewer) |
```

**K11** — §2.4
OLD
```
| not ended, n = 1, above the rule | there may be several, no id | a list of the one found; there may be more |
```
NEW
```
| not ended, n = 1, above the rule; also points or lines below the rule when the limit was not reached | there may be several, no id | a list of the one found; there may be more |
```

**K12** — §4.2, SF7
OLD
```
| `SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended` | same | one of two layers not resident | keep `ended` as deck gave it |
```
NEW
```
| `SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended` | same | one of two layers not resident, above the pixel rule and below it on points and lines: there may be more, never the refusal; and two left-out objects over a resident one: hover and click alike | count the pick as ended by deck's number alone |
```

**K13** — §2.4, the two last rows
OLD
```
| not ended, n of 2 or more, points or lines below the rule | several, no id | refused: more than can be listed |
```
NEW
```
| limit reached, n of 2 or more, points or lines below the rule | several, no id | refused: more than can be listed |
```
OLD
```
| not ended, n = 1, points or lines below the rule | refused: more than can be listed | the same refusal |
```
NEW
```
| limit reached, n = 1, points or lines below the rule | refused: more than can be listed | the same refusal |

The re-pick after the camera settles reads the hover's column, with one exception. On a polygon open below the rule it gives today's refusal before any pick, also where nothing lies under the pointer, as today.
```

**K14** — §2.5
OLD
```
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list.
```
NEW
```
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. The click's answer is emitted once whether or not the list opens, so a click after the session ended still gets the session-ended answer. A choice emits one `feature` and closes the list. The canvas learns of a change of tool, mode or pin by a changed `choiceLine`. A change that leaves that line the same changes nothing a choice does; the press or the moved focus that made it closes the list.

Data may leave the map while the list stands. A choice then does what a click made just before would have done, because each item's pick, bounds, row and filter were copied at the click.

It closes on each of these events, copied by script from section 2.5 of the draft:
```

**K15** — §4.3
OLD
```
Each step runs at two window sizes, 1280 x 801 and 1600 x 900, and waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio. Each hovers through `hoverIdAfterBarrier`'s leave-and-return pattern, then clicks at the same place without moving.
```
NEW
```
Each step runs at two window sizes, 1280 x 801 and 1600 x 900, and waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio. A step whose buffer does not reach that size within its time limit fails by that name and picks nothing. Each hovers through `hoverIdAfterBarrier`'s leave-and-return pattern, then clicks at the same place without moving.
```

**K16** — §4.2, a new row after SF22
OLD
```
| `SF22: a settle over two features emits several, and over none on a point open below the pixel rule clears` | `WorkingCanvas.test.ts` | scheduler harness | test the average before the pick |
```
NEW
```
| `SF22: a settle over two features emits several, and over none on a point open below the pixel rule clears` | `WorkingCanvas.test.ts` | scheduler harness; and over none on a polygon open below the rule, which stays refused | test the average before the pick for points |
| `SF23: the pointer leaving the map clears the readout and runs no pick` | `WorkingCanvas.wiring.test.tsx` | a line open, a fake Deck that would return a line, a position off the canvas | drop the on-canvas test in `onHover` |
```

**K17** — E-SF-SAME-PLACE
OLD
```
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | hover depth 1 |
```
NEW
```
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | keep only the first candidate in `readPick` |
```

**K18** — E-SF-CROSSING
OLD
```
| E-SF-CROSSING | `line-l1.parquet`: ids 1 and 3 at the crossing | drop the radius in `pickPassAt` |
```
NEW
```
| E-SF-CROSSING | `line-l1.parquet`: ids 1 and 3, with the pointer about 3 px from both lines, on neither | drop the radius in `pickPassAt` |
```

**K19** — E-SF-MORE
OLD
```
| E-SF-MORE | 25 in one place, above the rule: 20 listed, "more" said, no number; below the rule: refused | set `complete` to true |
```
NEW
```
| E-SF-MORE | 25 in one place, above the rule: 20 listed, "more" said, no number; choosing the last of the 20 inspects that id; below the rule: refused | treat the pick as ended |
```

**K20** — E-SF-STILL
OLD
```
| E-SF-STILL | opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
```
NEW
```
| E-SF-STILL | opening the list, in the middle of the map and near its lower right corner: the canvas rectangle, the camera and the scroll position of every panel are unchanged, and the list lies whole inside the map | call `fitToExtent` on opening |
```

**K21** — E-SF-CLOSE
OLD
```
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | remove the close in `clearAllTiles` |
```
NEW
```
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | ignore Escape in `PickList` |
```

**K22** — §4.3
OLD
```
If E-SF-CROSSING stays green under its mutation because the pointer is exactly on both lines, the step moves the pointer 3 px off and the change is recorded in section 10.
```
NEW
```
E-SF-CROSSING does not start on the crossing itself: in the tester's run a pick there gave the same answer with and without the radius.
```

**K23** — §5
OLD
```
**Predicted:** every existing unit test passes with only the edits named in section 0's companion table (the draft's 1.3). `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
```
NEW
```
**Predicted:** every existing unit test passes with only the edits named in part 1.3 of `state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md`. `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
```

**K24** — §6
OLD
```
**On a miss:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.
```
NEW
```
**On a miss of the hover's limit:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.

**On a miss of the click's limit:** the figures are recorded and go to the advisor. By itself it stops nothing (ADV-2026-12-22-12 item 2).
```

**K25** — §7
OLD
```
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
```
NEW
```
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
```

**K26** — §7.1
OLD
```
- KNOWN-LIMITATIONS items **36**, **38**, **52** and **60**, and one new item at the next free number for the limits, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above. Item 60 is the human's wording.
```
NEW
```
- KNOWN-LIMITATIONS items **36**, **38** and **52**, and one new item at the next free number for the limits, the features that are not drawn, the keyboard, and a pick made while the drawing buffer is smaller than the map, which can miss a feature. Each changed sentence is in the scope above.
- KNOWN-LIMITATIONS item **60** is the human's wording. The build does not touch it. Its last sentence, on items 36 and 38, becomes untrue with this piece. The advisor drafts the replacement, and the merge waits for the human's word on it (ADV-2026-12-22-12 item 4).
- The "confirming" marker is the human's wording. This piece shows it after sentences that name no id. That goes to the human before the merge (ADV-2026-12-22-12 item 5).
```

**K27** — §7.1
OLD
```
- Items 35 and 37 are read and stay.
```
NEW
```
- Items 35 and 37 are read and stay.
- `QUICKSTART.md`, "Look at it": the sentence on hovering and zooming out becomes untrue for points and lines. The custodian finds whose wording it is before the worker changes it. If it is the human's, it waits for their word.
```

**K28** — §8
OLD
```
13. A string that differs from the ruled table.
```
NEW
```
13. A string that differs from the ruled table.
14. A change to KNOWN-LIMITATIONS item 60, or to any other text that is the human's wording, without their word.
```

**K29** — §9
OLD
```
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings.
```
NEW
```
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings. The merge waits for the human's word on KNOWN-LIMITATIONS item 60 and on every text of theirs that this piece changes or shows differently.
```

**K30** — §9
OLD
```
**Before the worker's commit:** `npm run typecheck`; `npm test`; the three fixture generators (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture <names>`); every mutation seen red; `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation`.
```
NEW
```
**Before the worker's commit:** `npm run typecheck`; `npm test`; every new fixture generator of section 3, the three cost files included (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture <names>`); every mutation seen red; `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation`.
```

**K31** — §9
OLD
```
**First of all, before the rest of the code:** H1, by E-SF-SAME-PLACE through the real `onHover`.
```
NEW
```
**First of all, before the rest of the code:** H1 and H5, by the hover half of E-SF-SAME-PLACE through the real `onHover`, with the ids of a pick at depth 2 compared with the first two of a pick at depth 21. The list half follows when the list exists.
```

**K32** — §2.3
OLD
```
- `FeatureTab.tsx`: two last-click lines more.
```
NEW
```
- `FeatureTab.tsx`: three last-click sentences more, for two kinds: `several` with two or more found, `several` with one found, and `too-many`.
```

**K33** — SF21
OLD
```
| `SF21: the last-click line for several features and for too many, word for word` | `FeatureTab.test.tsx` | two kinds | return the zoom-in refusal for `too-many` |
```
NEW
```
| `SF21: the last-click line for several features and for too many, word for word` | `FeatureTab.test.tsx` | two kinds, three sentences | return the zoom-in refusal for `too-many` |
```

**K34** — §4.2
OLD
```
All fail on main today because what they test does not exist, except SF17, which passes there because no list exists.
```
NEW
```
All fail on main today because what they test does not exist, except two. SF17 passes there because no list exists. SF23 passes there because the hover reads deck's own answer, which is empty off the map.
```

**K35** — §2.4
OLD
```
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit.
```
NEW
```
The table "The rule" of the draft this form is cut from (its section 2.1), with the corrections of the architect's form gate.
```

**One note for whoever applies them:** SF6's mutation still says to set `complete` to true, and no section defines that word. It reads as "the pick ended". The worker names the real symbol in the recorded mutation.

# Proposed words for Amendment 5 (for the advisor to rule on)
`<date>` and `<status>` are the advisor's.

```markdown
## Amendment 5 — item 4 on a point or a line open: a pick answers when it ended (<date>, appended — <status>)

**Context.** Item 4 refuses a pick below a declared pixel size. The shell decides that by an average over the data the map holds: the average on-screen size of polygons and lines, the average spacing of points. That average does not describe the place under the pointer. Where the map holds several points and all lie at the same coordinates, the spacing is 0: every hover and click on them is refused with a text that says to zoom in, and no zoom helps. Above the threshold the topmost feature of a pile or a crossing is named as if it were the only one. The human answered both on 2026-12-06, at rows P2 and T2 (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md`). In paraphrase: naming only the topmost is not acceptable, the hover is to say when several features are there, a click is to let any of them be inspected, zooming is not to be required, and a crossing of lines is to be thought through in the same way.

**Decision.**
1. A pick asks the renderer for objects up to a declared depth. It reached its limit when the renderer returned that many. It ended when it did not reach its limit and every object returned belongs to data the map holds.
2. On a point or a line open, a pick that ended is answered at any zoom. One feature is named by the hover and acted on by the click. Of several, the hover says that they are there and names none, and the click lists them all.
3. A hover that finds two different features says that several are there, whether or not its pick ended. A hover that reaches its limit with fewer than two looks again at the click's depth and answers from that second look. On a polygon open below the threshold clause 7 applies instead.
4. On a point or a line open below the threshold, a click whose pick reached its limit is refused by name, and so is a hover whose second look reached its limit with one feature.
5. In every other case where the pick did not end, the click lists what it found and says that there are, or may be, more, and a hover that found one feature says that there may be several. No total is stated.
6. One feature is named alone, or acted on without a choice, only when the pick ended.
7. On a polygon open below the threshold item 4 stands as written, for the hover, the click and the re-pick after the camera settles. Above the threshold a polygon open follows clause 2's answers and clauses 3, 5 and 6.
8. The depths are declared limits under ADR-010 rule 6: 2 for the hover, 21 for the click and for the hover's second look. At most 20 features are listed.

**Consequences.**
- "Resolved inputs" 24(c), the human's of 2026-08-30, had every hover below the threshold refuse by name. For points and lines this is narrowed, on the human's answers named above: below the threshold only a pick that reached its limit refuses. For polygons 24(c) stands.
- The 9 pixel threshold and both averages keep their values.
- An answer covers the features drawn at that moment and is no statement about the file. Item 5 is untouched.
- A pick made while the drawing buffer is smaller than the map can miss a feature and still look ended. One test run saw this at a crossing of two lines.
- A hover makes more picking passes than before. Its cost is measured against a limit declared beforehand; no speed is claimed here.
- Nothing is opened for tiling, level of detail or ADR-011.

**Reopen conditions.** (1) A hover or a click names or acts on one feature alone where more than one was drawn under the pointer, outside the drawing-buffer case above. (2) A hover and a click at one pixel, with the same camera and data, contradict each other. (3) The hover's cost misses its declared limit. (4) A new version of the renderer changes what a repeated pick returns.
```

**Clause check, against the corrected form:** 1 to K5 and K9; 2 to rows 3 and 4 of §2.4; 3 to K6 and the hover's column; 4 to K13; 5 to K10 and K11; 6 to C1 and SF3; 7 to row 2, K13, SF4 and SF22; 8 to §7. The feature code does not exist yet, so the build gates check these words against it before the merge.

# Files read
**From my folder, whole:** `form-sf.md`, `adv-12.md`.

**From the checkout, whole:**
- the architect's draft of this form, in `state/drafts/`
- in `state/directives/`: ADV-2026-12-22-06; the human's answers of 2026-12-06, block iv; the design direction of 2026-12-17
- the tester's report on the repeated pick, in `state/consults/`
- `docs/01_Principles.md`, `docs/09_Security_and_Privacy.md`, `docs/adr/ADR-010-render-frames-origins-boundaries.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`
- under `frontends/shell/src/`: `canvas/clickPick.ts`, `canvas/pick.ts`, `canvas/pickResolution.ts`, `canvas/HoverReadoutView.tsx`, `canvas/PICKING.md`, `feature/clickEffect.ts`, `feature/FeatureTab.tsx`
- `frontends/shell/src-tauri/capabilities/default.json`

**In part or by search:** `canvas/WorkingCanvas.tsx`, `canvas/extent.ts`, `canvas/HoverReadoutView.test.tsx`, `App.tsx`, `styles.css`, `workspace/viewTransitions.ts`, `residency/candidateArmSession.ts`, two suites under `frontends/shell/e2e/`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `governance/AUTONOMY.md`, `governance/PLAN.yaml`, `governance/RELEASE-0.1.md`, `docs/02_Architecture.md`, `docs/PREREGISTRATION-TEMPLATE.md`, `docs/adr/ADR-006-lineage-undo-side-effects.md`, `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md`, the amendment headings of ADR-022 and ADR-037, `HOVER-REPICK-PREREGISTRATION.md` and two string forms in `governance/forms/frontends/`, two string consults in `state/consults/`, and file names in `state/directives/`.

**Not read:** deck's installed files, which are not in the checkout; ADR-008, ADR-019 and ADR-020 beyond their mention in docs/02, docs/09 and the draft.

REPORT PATH: state/consults/gates/2026-12-22-several-features-under-the-pointer-form-gate-architect.md

No call was refused. Two calls failed for other reasons: one read of `KNOWN-LIMITATIONS.md` was over the tool's size limit and I read it in parts, and one search named a file that does not exist.

---

*Custodian's filing note (2026-12-22): the architect's form gate for several features under the pointer, whole as it arrived, its lines without the two-space indent the message frame adds (38011 bytes, sha256 4afaff35bac53280d93fbea3362cfc5a1ba917cea274ba9afc0eb7253deb6aee). The form text it read is filed as a draft in ledger 1222g, byte for byte. The custodian checked by script that each place its thirty-six pairs name is found once in that text. Its corrections and its whole text of Amendment 5 are proposals: the advisor rules them with the reviewer's.*
