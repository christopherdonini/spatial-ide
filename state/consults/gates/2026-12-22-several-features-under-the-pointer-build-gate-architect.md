VERDICT: PASS WITH NOTES — several features at 16a68645f; the human's request in part; constitution kept; ADR-028 kept; Amendment 5 all 8 of 8 clauses hold, 0 untrue, 1 consequence (cost) cannot say until the cost run; strings 15 of 15 hold; sights clear; §2 holds; limitations sentences 24 of 28 hold; a sentence of the human's changed none; the zoom-in node closes yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none.
cut/several-features-under-the-pointer @ 16a68645f1093fa3bac778fc93a03264796e2878
REPORT PATH: state/consults/gates/2026-12-22-several-features-under-the-pointer-build-gate-architect.md

**What the verdict means.** I found no fault in the code.

Four new sentences of `KNOWN-LIMITATIONS.md` are untrue as written. They are statements of a limit, so they are Correctness findings about words. None is the human's wording. My exact replacement words are in part 7. The worker applies them before the merge with no re-gate, and the PR body lists them (`governance/AUTONOMY.md` §31, paraphrase). If the advisor's ruling on those drafts uses other words for the same place, the difference goes to the advisor first.

**The merge also waits for:**
1. The cost run inside its limit, its commit, and the reviewer's read of both.
2. The human's word on draft 28 (item 60's last sentence, and the marker after N1 to N3).
3. The main-in, with the order of the ADR-028 appends.
4. The class 8 row in the closing amendment.

I ran nothing. Every test outcome below is as I read it in a filed report or in the tester's first part, unless I call it a prediction.

## 1. The human's request, rows P2 and T2 (clauses in paraphrase)

| Clause | Result | What a user now sees |
|---|---|---|
| Naming only the topmost is not acceptable | met | No path names one feature after a pick that did not end. |
| The hover says when several are there | met | N1. N2 when only one was found and the pick did not end. Also for polygons above the rule. |
| A click lets any of them be inspected | met up to 20, in part above | Up to 20 are listed and each can be chosen. With more than 20 above the rule, 20 are listed and N5 says there are more. With 21 or more objects on a point or line open below the rule, the click is refused with N3. |
| Zooming is not required | met up to 20, in part above | Two points or 20 points at one place are listed at any zoom. A pile of 21 or more must be zoomed until the average passes the rule. At identical coordinates the features past the 20th cannot be reached by a click at all. |
| Identical coordinates | met | E-SF-SAME-PLACE and E-SF-ALL-SAME. |
| A crossing of lines, in the same way (T2) | met | E-SF-CROSSING, with the pointer beside the crossing and on neither line. |

"In part" is only the declared limit of 20. The form's §1 states it, and so does the new item 106. The line width (T4) is another piece.

## 2. The constitution

**docs/01**
- **Principle 7 and "Never block the canvas".**
  - A hover makes one repeated pick of depth 2. When that reaches its limit with fewer than two ids, it makes one more of depth 21 (`readPick`).
  - Both are synchronous on the main thread, bounded by declared constants, and wait on no stream, file or kernel call. There is no pick per frame of a pan and none on a timer except the existing settle.
  - The design keeps the rule. Whether the cost keeps it is for the cost run (16.7 ms at p95 for a + b), so that is a merge condition. The form's stop rule and prepared fallback cover a miss.
- **Principle 8.** Kept. The app now says what it did not find (N2, N5, N6, N3) where it once named the topmost as if alone.
- **Principle 4.** Neither better nor worse. A choice is emitted as the same `ClickPick` of kind `feature` as a click.
- **Principle 6, and docs/02 "Clients only — no logic".** Kept. This is view state in the shell. There is no new kernel or engine logic, only ignored fixture generators under `kernel/tests`.
- **"CRS is a type".** Kept. No coordinate is unprojected, and an item's bounds and row come from resident batches by ordinal lookup.
- **Perf claims.** None is made.

**ADR-006.** No operation class is touched. A choice changes view state or the session's selection, as today, and nothing is called undoable.

**ADR-010**
- Rule 1: the pixel stays in `WorkingCanvas.tsx`. `ClickPick`, `HoverReadout` and `choiceLine` carry none.
- Rule 2: ordinal, then id, then row, unchanged.
- Rule 5: a standing answer is labelled on a camera change. A list whose tile was dropped acts on what was copied at the click. The file has not changed, so this is not a stale serve. The form says so in §2.5.
- Rule 6: 2, 20 and 21 are declared in `pickedHere.ts` and in Amendment 5 clause 8.

**The seams of §2.1, each against the real other side**

| Seam | Interface on the other side | Product caller | End-to-end from the real shape |
|---|---|---|---|
| deck and canvas | `pickMultipleObjects({x, y, depth, radius?})`, an array of `{layer, index}` | `pickPassAt`, the only call | all nine E-SF steps |
| canvas and App | `onClickPick`, `onHover` with the widened unions | `handleClickPick`; the map slot of `App.tsx` | E-SF-SAME-PLACE and others |
| App and canvas, new | `choiceLine: string \| null` | the map slot, from `choiceConsequence` | E-SF-SAME-PLACE; the modes by SF19 and SF20 |
| click and view | `clickEffect(view, click, endedBy)` | `handleClickPick` | the same |

No seam is written to an imagined interface. Exports without an outside product caller are types, `PICK_LIST_MAX` and `featureClick`. None acts by itself, and each is used inside its own module. The measuring hook is DEV only and is the one the form excepts. The N strings state canvas facts, and what a choice does is App's sentence, passed in.

## 3. ADR-028, clause by clause

| Text | At HEAD |
|---|---|
| Items 1 to 3 (tile residency, single origin, de-duplication by id) | kept, not touched |
| Item 4, polygon open below the rule | kept: hover, click and settle give the old refusal |
| Item 4, point or line open | changed by Amendment 5 |
| Item 5 (partial view labelled) | kept |
| Resolved input 24(c) | narrowed for points and lines, named in Amendment 5's first consequence |
| Amendments 1 to 4 | kept, not touched |
| The note on lost rows (appended on main, 2026-12-22) | no contradiction: a pick answers for what is drawn |
| The 9 px value and both averages | unchanged |

Nothing is changed without words.

**The append order.** Main has its own append at the end of the same file. This branch's append has no newline at the end of the file, so the main-in must keep both texts whole with a blank line between them. The reviewer's narrow read should check the amendment's bytes again after it.

## 4. Amendment 5, clause by clause

| Clause | Answer | Under it |
|---|---|---|
| 1 depth, limit, ended | holds | `pickPassAt` (limit taken from the number returned, before the guard), `readPick`; SF6, SF7 |
| 2 ended is answered at any zoom | holds | `hoverAnswer`, `clickAnswer`, `answersBelowPickResolution`; SF1, SF5, E-SF-COARSE |
| 3 two ids are several; second look; polygon exception | holds | `readPick`; SF2, SF3, SF4 |
| 4 refused at the limit below the rule | holds | `clickAnswer`; `hoverAnswer` with one id on the second look; SF5, SF21, E-SF-MORE |
| 5 every other unended case; no total; nothing where none was found | holds | `clickAnswer` sets `complete` only when ended; SF6, SF7, SF12 |
| 6 one alone only when ended | holds | the same functions; SF3, SF14 |
| 7 polygons | holds | `readPick` refuses before resolving; the settle refuses before any pick; SF4, SF22, E-SF-POLYGONS, E-SF-COARSE |
| 8 the depths and the 20 | holds | the three constants in `pickedHere.ts` |
| Consequences 1 to 4 and 6 | hold | 24(c); values unchanged; drawn only; the drawing buffer (form §0.3); nothing opened for ADR-011 |
| Consequence 5: "Its cost is measured against a limit declared beforehand" | the limit is declared; "is measured" cannot be said until the cost run's figures are committed | form §6 and §7 |

- **Nothing here goes to the advisor as unsignable**, provided the cost figures land before the merge. If the run misses its limit, reopen condition 3 is already met and the piece stops by the form's own rule.
- **The bytes.** By my reading the words equal the fence of ADV-2026-12-22-34. The hash is the worker's own recomputation, and I did not recompute it.
- **The status line** rests on the two rulings and the delegation of 2026-11-13 they name. I was not given that delegation to read.

## 5. The fifteen strings

All fifteen match §2.9 character for character, and each is shown only where its row says.

- **N1, N2, N3 (hover):** true. The instant in which left-out objects count toward N3 is in the source comment.
- **N4:** only when the pick ended. It never stands with 1, because one feature after an ended pick is a plain `feature`.
- **N5, N6:** only when the pick did not end, split at 21 distinct ids. True.
- **N7, N10, N12:** true.
- **N8:** true. A pinned click changes the last click and leaves the inspected feature (`clickEffect`).
- **N9, N11:** true, except with a full selection, where today's notice refuses the add. This is in the source comment.
- **N13, N14, N15:** true.

**Pairs that can stand together**
- A header (N4, N5 or N6) with one of N7 to N12: no contradiction in any pair.
- N1 in the readout with an open list: they agree.
- N2 with N6 and N14: they agree.
- N1 in the readout with N3 as the last-click line (21 or more objects below the rule): both are true. The hover says several, and the click says too many to list.
- N3 in both places: the same words.

**The marker** stands after N1, N2 and N3 through `PickConfirming.standing` and never outlives a settle. It is the human's wording in a new place, so it waits for their word (draft 28).

## 6. §2 against the code, and the fourteen sights

§2 holds by symbol: `readPick`, `hoverAnswer`, `clickAnswer`, `pickPassAt`, `choiceConsequence`, `answersBelowPickResolution`, `PickList`, and the list's life.

**The closing events**
- Camera: `fitToExtent`, `onViewStateChange`, the test camera.
- Data: `clearStream`, `resetFitForNewGeneration`, `clearAllTiles`.
- Window: `onResize` and the device-pixel-ratio listener.
- App: the `choiceLine` effect.
- User: Escape, an outside press, the focus leaving, a choice.
- The map leaving the page.

`clearTile` and an eviction do not close it, as §2.5 states.

| Sight | Result |
|---|---|
| 1 bare id after an unended pick | clear |
| 2 deck's own info read | clear: `onHover` reads the position only |
| 3 a second way to pick | clear: one `pickMultipleObjects`; the only `pickObject` is the measuring call |
| 4 a number after an unended pick | clear |
| 5 a pixel to App | clear |
| 6 consequence text in a canvas file | clear |
| 7 a list after a camera change, refill or open | clear |
| 8 a choice handled elsewhere | clear |
| 9 a polygon expectation changed | clear |
| 10 timer or per-frame pick | clear |
| 11 a speed claim | clear |
| 12 export or prop without a caller | clear (part 2) |
| 13 a string that differs | clear |
| 14 item 60 or other human wording | clear: item 60 is not in the diff |

**The three questions**
- Is there an answer that names a feature after a pick that did not end? No.
- Is there a list that outlives its camera, filter or open? No.
- Is there a click that acts without a choice? Only the single feature of an ended pick.

One note outside the form: after a choice the focus falls to the page body. The form asks for the focus back only after Escape.

## 7. The documents

### Whose wording
- **Items 36, 38 and 52:** on main each carries the comment that its words are a draft and not the human's own. Both form gates read it the same way. No sentence of the human's was changed.
- **Item 60:** the human's wording. It is untouched. The piece makes its last sentence untrue: "Items 36 and 38 state the same rule for points and for lines." Its other sentences stay true. The replacement is in draft 28.

### Sentence by sentence

| Item | Changed or new | Hold | Untrue |
|---|---|---|---|
| 36 | 8, the heading included | 7 | "This holds at any zoom, also when every point lies at one place." |
| 38 | 8, the heading included | 6 | "This holds at any zoom."; and the first sentence of the second paragraph |
| 52 | 2 | 1 | the last sentence |
| 106 | 10, the heading included | 10 | none |

### Words to apply (Correctness of words; none is the human's; no re-gate)

**W1. Item 38, second paragraph, first sentence.** As written, any pick at its limit is refused. A user who hovers a dense crossing at a coarse zoom sees N1 instead. Replace with:

> At a coarse zoom, with the average line's on-screen extent (the larger side of its bounding box, over all its parts) under the 9 pixel threshold, a click that finds 21 or more lines or parts of lines is refused by name instead, in the words item 36 gives, and so is a hover over one line that has 21 or more parts there.

- The click clause: `clickAnswer`, limit reached below the rule on a line open, gives `too-many`.
- "In the words item 36 gives": N3, one constant.
- The hover clause: `hoverAnswer` with one id and the limit reached on the second look gives `too-many`. With two or more ids it gives `several`.

**W2. Item 52, last sentence.** As written, a choice from the list shows attributes also in Select, or with another feature pinned. It does not. Replace with:

> The Feature tab shows a feature's attribute values, or says why it shows none, when, with the Navigate tool and no other feature pinned, you click the feature or choose it from the list that a click on several features opens.

- `clickEffect`: Select leaves the inspected feature alone, and a pin keeps the pinned one.
- In Navigate with nothing pinned, a choice emits the same `feature` as a click alone (SF15, SF20).

**W3. Items 36 and 38, the sentence "This holds at any zoom".** The next paragraph states an exception.

For item 36:

> This holds at any zoom, also when every point lies at one place, except where the next paragraph says that a click is refused.

For item 38:

> This holds at any zoom, except where the next paragraph says that a click or a hover is refused.

- Points: one point is one object, so a hover at the limit has two ids and is never refused.
- Lines: as W1.

### Documentation, must-fix before the merge

**D1. Item 36, second paragraph, first sentence.** Its hover case cannot happen for points. Replace with:

> At a coarse zoom, with the average on-screen spacing of the resident points under the 9 pixel threshold (the average does not look at each point's own neighbours), a click that finds 21 or more points is refused by name instead, while the hover still says that several are there.

**D2. Item 106.** Two changes.
- "A feature drawn with several parts counts once for each part toward that limit" becomes "A feature with several parts counts once for each part drawn there toward that limit".
- Items 36 and 38 leave polygons unsaid. Add after the second sentence: "A polygon file answers the same way where item 60 does not refuse." (Amendment 5 clause 7; E-SF-POLYGONS.)

**D3. The new comments of items 36, 38 and 52.** "The sentence these words replace was itself a DRAFT wording for the human's sight, kept in the comments below" is inexact, because the old sentences are not kept. Write: "The words these replace were themselves a DRAFT wording for the human's sight, as the comments below say." In item 52's comment, "two sentences are added" becomes "one sentence is added and one is extended".

**D4. `QUICKSTART.md`, "Look at it".** True, but narrower than the code. Write:

> where several features are drawn under the pointer it reads *"Several features are here."* instead, and a click lists up to 20 of them.

The sentence on polygons and the one that points and lines are not refused for being small hold.

**D5. Walkthrough, Part AM.**
- **AM4.** "The list scrolls inside itself." is not what an ordinary window shows: the list of 20 fits in the map. In the step, add: "Do it once in a window low enough that the map is lower than the list, and once in a larger one." The expected outcome begins: "In the low window the list scrolls inside itself; in the larger one all its buttons show and nothing scrolls."
- **AM5.** "a few pixels apart" can bring the pile of 25 over the pair, since symbols have a radius of 4 pixels. Write "about 10 pixels apart". This is by reading and was not run.
- **AM3.** A change of mode closes the list. Write: "in each of its four modes, open the list again, read the line under its first line, and choose one button."
- **The dated note under P2.** Drop its hover case, for D1's reason. The note under T2 and T3 holds. Row T3 stays true.

**D6. `canvas/PICKING.md`.** "2 for the hover, 21 for a click" leaves out the second look. Write: "2 for the hover, 21 for a click and for the hover's second look, which it takes when the first pick reached its limit with fewer than two features".

**D7. Source comments that still tell the old order.** Each is a comment only.

| File and place | What is stale | What it should say |
|---|---|---|
| `WorkingCanvas.tsx`, doc comment of `createHoverRepickScheduler` | `deck.pickObject`, then one resolve | `pickPassAt` through `readPick`; the average decides first on a polygon open only |
| `WorkingCanvas.tsx`, comment where the scheduler is built | the same | the same |
| `clickPick.ts`, head comment of the click's dependencies | `pickCandidateAt`, `pickObject`, the threshold refusing by name | `pickPassAt`, `readPick`, `clickAnswer` |
| `pickResolution.ts`, `averagePointSpacing` | coincident points refused; a hover names the topmost | the average decides alone on no point open; see `pickedHere.ts` |
| `pickResolution.ts`, `pickResolutionExtentFor` | a hover names the topmost line; one refusal for all kinds | the zoom-in refusal is for polygons only |
| `pickResolution.ts`, `LINE_PICK_RADIUS_PX` and `pickingRadiusFor` | the settle's `pickObject` radius | the radius of every pass of `pickPassAt` |
| `pickResolution.ts`, `decideHoverReadoutAtSettle` and the mid-gesture doc | the threshold decides first, always | true on a polygon open only |
| `pick.ts`, doc list of `HoverReadout` | three new kinds missing | name `several`, `maybe-several`, `too-many` |

### The earlier forms §2.6 names
- **`HOVER-REPICK-PREREGISTRATION.md` D6 and its section 5.** This form's §2.6 tells the change truly. A reader of the code would look at the comments in D7, which still tell D6 as it was. D7 closes that.
- **`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`.** M2's type rule and M4's clear stand. M1's "a standing refusal gains no marker" (paraphrase) is changed for N3 on a point or line open. §2.6 covers it in general words ("a sentence without an id"), and draft 28 puts the marker's new place to the human.

## 8. The tests

| Claim | Goes red if untrue |
|---|---|
| C1 | SF3, SF5 to SF7, SF14 |
| C2 | SF3; the steps, which hover and click at one place |
| C3 | SF2, E-SF-POLYGONS |
| C4 | SF15; E-SF-SAME-PLACE and E-SF-ALL-SAME; the last of 20 in E-SF-MORE |
| C5 | SF6, SF12, E-SF-MORE |
| C6 | SF5, SF9, E-SF-COARSE |
| C7 | SF4, SF22, the unedited polygon tests, E-SF-COARSE |
| C8 | SF8, SF15, SF20 |
| C9 | SF16, E-SF-CLOSE |
| C10 | SF12, SF15, E-SF-WHEEL, E-SF-STILL |
| C11 | SF5, SF9, SF21, E-SF-ALL-SAME |
| C12 | the cost run only; pending |

**Reported results.** 24 unit mutations were seen red in stage A and nine suite mutations in stage B. The tester ran the suite 19 of 19 twice, and selection, regression and attributes passed. The worker's own unit run ended with exit code 1 twice, on one timed-out notice test. The tester's later run at HEAD was green.

**What no test holds**
- SF3 accepts a click answer of `several` without asking for two items when the hover says several.
- SF16 has no case for the test camera, which is DEV only.
- In E-SF-CLOSE the pan's own press closes the list first. The camera close is held by the wheel notch and SF16.
- Four suite mutations go red at "no list opened", ahead of the assertion they aim at. The unit tests hold those points more closely.
- No real tile eviction while a list stands. The form states the behaviour in §2.5.
- The keys on real WebView2 (the e2e README says so) and the small drawing buffer (item 106 says so).

None of these blocks.

**The cost run.** The code times what §6 says.
- (a) runs from the entry of `onHover` to just before the emission.
- (b) is one `pickObject` straight after, at the same pixel and radius, only while a cost run is on.
- (c) runs from `onClick`, after the double-click return, to just before the emission. That return is one branch, so the difference from §6 is nil in practice.

No text claims more than such a run can show. It is a development build, on files smaller than docs/08's scales, with no docs/08 budget claimed. The results section must keep those three statements.

## 9. The pieces behind this one
- **Line width control:** it must reach `LINE_PICK_RADIUS_PX`, `pickingRadiusFor`, deck's construction-time `pickingRadius`, `pickPassAt` and the cost hook's `pickObject` together. Wider lines reach lists and the limit sooner.
- **Piece P-B:** `clearTile` and eviction leave a list standing, and its items keep copied values. A piece that changes what a row or a filter means must keep that copy whole.
- **Leads A, B and C:** a collision over item number 106 and the end of ADR-028. Take the next free number at the main-in.
- **Row 34, choice 1:** I see no shape here that makes it harder.
- **Any new geometry kind** must answer `answersBelowPickResolution`.

## 10. The node `zoom-in-refusal-where-every-point-lies-at-the-same-coordinates`

| Condition of §9 | Seen |
|---|---|
| E-SF-ALL-SAME green at both sizes | seen, in the worker's and the tester's reports |
| SF5 green | seen, the same |
| SF21's wording without a bare instruction to zoom in | seen: N3 says zooming "can help where they lie apart" |
| No path from a point or line open to `HOVER_BELOW_RESOLUTION_TEXT` | seen in the code: `readPick`, the settle and the camera change all ask `answersBelowPickResolution` |

It closes, with the merge.

## 11. Posture and the form's statements

Posture (a): changes nothing. No network access, grant, credential or file access is added (docs/09).

Posture (b): changes nothing. No data-plane, ticket, origin or stream file is in the diff. I judged ADR-019 and ADR-020 by docs/02's summaries and did not open them.

Posture (c): changes nothing. No command, no `capabilities/` file and no request of the page is added or altered.

Posture (d): the change reaches one integration test binary, `kernel/tests/manual_walkthrough_fixtures.rs`, with ignored generators only. It reaches no product binary of the kernel.

ADRs: no note, amendment or new ADR beyond Amendment 5.

Three rules:
- **An operation says which records it uses:** kept. The count stands in the header when it is known, each button names its one feature, and the consequence line stands above the buttons.
- **"Scrolling never changes a control that is not open.":** kept. The list is open when the wheel is over it, and its overscroll is contained.
- **"Opening a tool never moves the map.":** kept. The list lies over the map and no camera is written (SF15, E-SF-STILL).

## 12. Amendment 2 of the form and ADV-2026-12-22-43

**(a) The wheel step at three sizes: yes, at least as well as the registered row.**
- At 1280 x 600 the registered words run as written, and the step fails by name if the list does not scroll. The report shows it scrolled its whole range.
- At the other two sizes it adds the case the registered row could not reach: a wheel over a list with nothing to scroll, where a leak to the map is most likely.
- Its mutation was seen red at all three.

**(b) Lines over §7: none is outside what the form describes.** Insertions plus deletions, from numstat:

| Product | Lines / row | Tests | Lines / row |
|---|---|---|---|
| `pickedHere.ts` | 122 / 120 | `pickedHere.test.ts` | 197 / 170 |
| `PickList.tsx` | 148 / 130 | `PickList.test.tsx` | 119 / 130 |
| `WorkingCanvas.tsx` | 240 / 130 | `WorkingCanvas.wiring.test.tsx` | 207 / 190 |
| `clickEffect.ts` | 31 / 45 | `WorkingCanvas.test.ts` | 62 / 65 |
| `pickResolution.ts` | 18 / 45 | `clickPick.test.ts` | 40 / 90 |
| `styles.css` | 55 / 40 | `pickResolution.test.ts` | 23 / 45 |
| `pick.ts` | 40 / 35 | `HoverReadoutView.test.tsx` | 41 / 40 |
| `clickPick.ts` | 46 / 35 | `pick.test.ts` | 15 / 20 |
| `HoverReadoutView.tsx` | 28 / 35 | `clickEffect.test.ts` | 46 / 70 |
| `App.tsx` | 4 / 13 | `FeatureTab.test.tsx` | 14 / 20 |
| `FeatureTab.tsx` | 8 / 12 | `App.selection.test.tsx` | 43 / 90 |
| | | attributes and table tests | 4 / 10 |
| | | the suite, `package.json`, e2e README | 601 / 450 |
| | | kernel fixtures | 266 / 140 |
| **Sum** | **740 / 640** | **Sum** | **1,678 / 1,530** |

- **Product:** 15.6 per cent over, above the 15 per cent line, so class 8 is owed in the closing amendment.
- **Tests:** 9.7 per cent over, within it. The worker counted 1,676. Use one count, made by the form's command, at the closing amendment.
- **`WorkingCanvas.tsx`:** its excess is the list's closing events, the measuring hook that §6 asks for and §7 did not price, and comments.
- **The kernel row:** the three cost files with their piles.
- **The suite row:** the cost run and the third wheel size.

**(c) `e2eSetViewState`: not a product fault.**
- deck ignores an initial view equal to the last one it was given.
- The product writes a camera at two places. One is construction. The other is `fitToExtent`, through `nextFitCameraViewState`, which carries a counter, so it is never equal to the last.
- Only the DEV-only test camera hands over a bare constant shape. The suite opens the file again instead, and its README says so.

## 13. Findings

| # | Class | Place | Finding | Blocks |
|---|---|---|---|---|
| F1 | Correctness (words) | `KNOWN-LIMITATIONS.md`, item 38, second paragraph | untrue for the hover over several lines; W1 | not the gate; must be applied before the merge |
| F2 | Correctness (words) | the same, item 52, last sentence | untrue in Select or with a pin; W2 | the same |
| F3 | Correctness (words) | the same, items 36 and 38, "at any zoom" | contradicted by the next paragraph; W3 | the same |
| F4 | Evidence | form §6, C12, Amendment 5's fifth consequence | the cost figures are not in yet | the merge, until they land inside the limit |
| F5 | Documentation | ADR-028, end of file | no final newline, and an append on main at the same place; keep both whole and check the bytes after the main-in | no |
| F6 | Documentation | items 36 and 106, and the three comments | D1, D2, D3 | no; must-fix |
| F7 | Documentation | `QUICKSTART.md`, Part AM, `PICKING.md` | D4, D5, D6 | no; must-fix |
| F8 | Documentation | source comments in four canvas files | D7 | no; must-fix |
| F9 | Documentation | form, closing amendment | the class 8 row, 740 against 640 | no; owed before the merge |
| F10 | Evidence, note | SF3, SF16, four suite mutations | the weak spots of part 8 | no |
| F11 | Architecture, note | `PickList.tsx` | focus falls to the page body after a choice | no |

No other finding of architecture: no missing decision, and no ADR skeleton is needed.

## Files read

**Whole**
- `D:/wt-data/sf-gate-1222/a/`: diff.txt, numstat.txt, log.txt, suites-first-part.md.
- In `D:/wt/sf-build-1222/frontends/shell/src/canvas/`: pickedHere.ts, pickResolution.ts, buildLayers.ts, pick.ts, clickPick.ts, PICKING.md. In `src/feature/`: clickEffect.ts.
- On main (`D:/wt/read-main-1d1ebfe8`):
  - the form with both amendments; docs/adr/ADR-028, ADR-010, ADR-006; docs/01, 02, 08, 09;
  - rulings ADV-2026-12-22-12, -27, -34 and -43; draft ADV-2026-12-22-28;
  - the human's answers of block (iv) and the message of 2026-12-17;
  - in `state/consults/gates/`: the two form gates, the reviewer's narrow read of the joined list, the stage A report, and the two stage B reports.

**In part**
- `WorkingCanvas.tsx`, line 780 to the end; the rest by search.
- App.tsx, FeatureTab.tsx, HoverReadoutView.tsx and StudioLayout.tsx by search. PickList.tsx through the diff.
- KNOWN-LIMITATIONS.md: items 34 to 38, 52, 60, 90 and 105, and the headings.
- HOVER-REPICK-PREREGISTRATION.md, sections 3 to 5; HOVER-CONFIRMING-MARKER-PREREGISTRATION.md, sections 3 to 5; the rest of both by search.

**Not read:** ADR-019 and ADR-020 themselves; the architect's one joined list of corrections; the raw logs in `D:/wt-data/sf-build-1222/`.

Some reads were declined by the Read tool for size (`KNOWN-LIMITATIONS.md`, diff.txt). I read them in narrower parts.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's build gate of several features under the pointer, as it arrived (28812 bytes, sha256 235b4fd57b402e3b0336e23a8cb5c32a0d7e3efb102e07d7eaf3f8d24abe4d49). It read the head before the commit with the figures of the cost run; that commit and the run are the reviewer's to read. The four sentences it finds untrue are drafts of the branch, so its words for them go to the advisor, who rules that text before the merge request.*
