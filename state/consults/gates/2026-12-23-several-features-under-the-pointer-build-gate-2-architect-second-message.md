VERDICT: PASS WITH NOTES — several features at 2fe546498, second message; F3 closed; F5 closed; cost limits missed at 1; moving pointer against main not slower; Amendment 5 8 of 8 clauses hold; Part AM rows true 8 of 8; limitations sentences 25 of 29 hold; open for the closing amendment 7
Reviewed: cut/several-features-under-the-pointer @ 2fe54649896ad26a4d18b0f813111ca0a40fb762

I read only. I ran nothing. Every run figure below is one I read in the results file or in a report. This verdict lifts no stop. Part G item 4 stands, and the merge waits for the human's word on the miss (ADV-2026-12-23-30 item 5).

**Open findings, none of which blocks**

| # | Class | What |
|---|---|---|
| N1 | Correctness, words only | `RESULTS.md` calls two answers "(declared)" that were only recorded. Words in part 7. |
| N2 | Documentation, must-fix | `RESULTS.md`: three things a reader needs are missing or loose. Words in part 7. |
| N3 | Correctness, words only (was F1) | Items 36, 38 and 52 of KNOWN-LIMITATIONS: four sentences untrue. They wait for the advisor's fence. Words in part 4. |
| N4 | Documentation, must-fix | `pickResolution.ts`, module head: its list of callers is incomplete. Words in part 1. |
| N5 | Documentation (F8, F9) | Part 6. |

None of these sentences is the human's wording. No re-gate is needed for the words.

## 1. The round

| Finding | State | What I read |
|---|---|---|
| F2 | closed | Consequence 5 of Amendment 5 and the introduction of Part AM carry my W4 as given. A proposed node is owed (part 6). |
| F3 | closed | `scheduleHoverRepick`, `createHoverRepickScheduler`, the new mounted SF28 case and its red record on 09bf4cf14 |
| F4 | closed | `PICKING.md` carries my D6 as given |
| F5 | closed | The worker's report: the registered mutation was red at both sizes at f3697528c, with a bare id 12, and green after the revert. The suite's comment records it in place of the old one. |
| F7 | D5, D7 and D8 closed; D1 to D4 open by design | The diff of the round. D1 to D4 wait for the advisor's fence. |

**Does the F3 line do what the ruling says? Yes.** `schedule` gets "camera" only when `hoverRepickActionForCameraChange` answers "arm".

**Does it leave a path on which a camera's settle is judged by the pointer's rule? No.**
- The camera armed it first, then a move or a second camera change came: `armedByCamera` is set and is never unset by "pointer". The camera's rule holds.
- Only the pointer armed it, then a camera change found nothing standing: the pointer's rule holds, over the new camera. That is right, because the camera armed nothing.
- Nothing armed it: `mayRepickAtSettle` refuses, and no pick is made.
- `cancel` and every settle clear the mark.

**Are any of my words applied otherwise than given? None found.** The worker asked whether the words that touch rows of Part AM should have gone to the advisor before the commit (ADV-2026-12-23-24 part B item 6). They are in this message for the fence, so nothing is lost.

**N4.** In the module head of `pickResolution.ts`, "calls it from the settle after a camera change and from the camera-change decision" becomes:
> calls it from the settle after a camera change, from the camera-change decision, and through `readPick` in every look and click

Check: `readPick` and `look` in `pickedHere.ts` both read `belowPickResolutionNow`.

## 2. The cost run against parts C, D, F and G (F6 closes)

**Was what was timed what the parts say? Yes, with two differences that can only raise a click's figure** (part 7, "Click timing:").
- The aim, the camera, the waits, the 22 places, 200 moves, and 10 and 100 trials are part F's, by symbol in `runCost` and `measurePlace`.
- Every row was held at every place.

**Did main and the piece meet in one hold? For the comparison, yes.**
- The run took two holds on one day, because another hold of this project was queued. Part F item 8 allows that.
- Main's moving series was repeated in hold two, before the piece. Only that series is compared.
- Main's rests and clicks are from hold one and are not compared.

**Is met or missed printed from its comparison? Yes,** by the tester's report and by the form of the lines. Each line shows both numbers and the limit. I did not read the script.

| Limit of part C | Result |
|---|---|
| Moving pointer against main | met at 22 of 22: the piece p50 16.7 and p95 16.8 ms; main p50 33.4 to 83.3, p95 50.0 to 116.6 ms |
| Rest, first look, 50 ms at p95 | met at all 19 places that have one; highest 17.8 ms |
| Rest, second look, 100 ms at p95 | met at all 3 places that have one; highest 50.1 ms |
| Click, 100 ms at p95 | met at 21; missed at the lines file, whole, centre of the grid: 83.3 / 100.1 / 116.7 ms |

**What I left open**
- **C12a:** falsified at one row of 22.
- **"are measured":** holds now. They were measured; one was missed.
- **Reopen condition 3:** met by its own words.
- **Principle 7:** the design stands as I said in my first message. A look is synchronous, bounded by declared depths, and never made while the pointer moves. The cost of the hover is inside its limits. One refused click holds the page for five to seven refreshes. That is over this form's own limit; docs/08 has none for a pick. I find no violation beyond the recorded miss.
- **Part G:** item 2, no difference at 22 places, no stop. Item 3, no stop. **Item 4, met: stop, and the piece is not merged.** Item 5, no case. Item 6, no case.

**Does the section claim more than such a run can show? Not on speed.** It says development build, names what it does not show, and claims no docs/08 budget. N1 is its one over-claim, and it is about two answers, not a figure.

## 3. Amendment 5 at this head

| Text | Answer |
|---|---|
| Clauses 1 to 8 | hold, by the same symbols as in my first message. The round changed no code of `pickedHere.ts` other than comments. |
| Consequences 1 to 4 and 6 | hold |
| Consequence 5, "A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag" and so on | holds |
| **New sentence 1**, "While the pointer moves with no button held no look is made; the answer given last may stand, marked as not confirmed." | **holds:** `onHover` makes no pick; `standingAfterMove` keeps an answer only under the marker |
| **New sentence 2**, "While a button is held an answer already confirmed can stand unmarked." | **holds:** `onPointerDown` clears only a labelled answer; deck gives no `onHover` meanwhile |
| Consequence 5, "A look makes more picking passes than before." | loose. At 6 of 22 places the run shows a look of one pass. "can make" is exact. |
| Consequence 5, the cost sentence | holds; it does not yet say what was measured |
| Reopen conditions 1, 2 and 4 | stand, none met |
| Reopen condition 3 | met |

What I would change is in part 7 under "C12a:". The text of ADV-2026-12-23-24 is not the last, and I read it as such.

## 4. For the advisor's fences

**(a) KNOWN-LIMITATIONS.** The file did not change in the round. All others of the 29 sentences hold as they stand; these differ.

Item 36, first paragraph, last sentence. **Untrue** (a refusal exists). Sign:
```
This holds at any zoom, also when every point lies at one place, except where the next paragraph says that a click is refused.
```
Item 36, second paragraph, first sentence. Holds as code, but its hover case cannot happen for points (one point is one object). Sign:
```
At a coarse zoom, with the average on-screen spacing of the resident points under the 9 pixel threshold (the average does not look at each point's own neighbours), a click that finds 21 or more points is refused by name instead, while the hover still says that several are there.
```
Item 38, first paragraph, last sentence. **Untrue.** Sign:
```
This holds at any zoom, except where the next paragraph says that a click or a hover is refused.
```
Item 38, second paragraph, first sentence. **Untrue:** a hover that finds two lines is not refused. Sign:
```
At a coarse zoom, with the average line's on-screen extent (the larger side of its bounding box, over all its parts) under the 9 pixel threshold, a click that finds 21 or more lines or parts of lines is refused by name instead, in the words item 36 gives, and so is a hover over one line that has 21 or more parts there.
```
Item 52, last sentence. **Untrue:** a choice in Select does not inspect. Sign:
```
The Feature tab shows a feature's attribute values, or says why it shows none, when, with the Navigate tool and no other feature pinned, you click the feature or choose it from the list that a click on several features opens.
```
Item 106, all sentences hold. Four changes. After its first sentence add:
```
A polygon file answers the same way where item 60 does not refuse.
```
Its sentence on parts becomes:
```
A feature drawn with several parts counts once for each part drawn there toward that limit, while the list shows it once, so 25 parts of one feature, like 25 features at one place, reach the limit.
```
For F2 (ADV-2026-12-23-24 part B item 2 leaves it to this fence), I would say it, after the sentence on when a hover answers:
```
While a mouse button is held, an id already shown can stay although the pointer has left the feature.
```
- Check: the second new sentence of consequence 5; `clearStandingLabelledState`.

The limitation of ADV-2026-12-23-30 item 7:
```
On a line or point file zoomed far out, a click where 21 or more features or parts are drawn at the pointer can hold the map for about a tenth of a second, and at times longer, before it is refused. This was timed on a development build, on made files whose rows lie in the order of their place.
```
- "zoomed far out": the refusal exists only below the 9 pixel rule (`belowAnswered` in `clickAnswer`).
- "21 or more": `CLICK_PICK_DEPTH`.
- "about a tenth of a second, and at times longer": lines 83.3 / 100.1 / 116.7 ms; points 65.5 / 83.4 / 133.4 ms, at the centre of each grid.
- "in the order of their place": `write_cost_file` writes the grid row by row.

The comments of items 36 and 38: the last sentence becomes "The words these replace were themselves a DRAFT wording for the human's sight, as the comments below say." In item 52's comment: "one sentence is added and one is extended".

**(b) The walkthrough**

| Text | Answer | By symbol |
|---|---|---|
| Introduction of Part AM | true | consequence 5's two sentences, word for word |
| AM1 | true | `readPick`, `hoverAnswer`; the 4 px radius of `pickingRadiusFor`; two parts of one id end as one feature |
| AM2 | true | `PickList` (N4, N7), `openList`, `closeList`; no camera is written |
| AM3 | true | `choiceConsequence`, `clickEffect`, `handleClickPick` |
| AM4 | true | `.pick-list` in `styles.css`; `onViewStateChange` closes the list |
| AM5 | true | `answersBelowPickResolution`; `clickAnswer` gives `too-many`; `readPick` refuses a polygon |
| AM6 | true | an average spacing of 0 no longer refuses; three objects end the pick |
| AM7 | true | `moreThanListed`, `PICK_LIST_MAX`; the refusal below the rule |
| AM8 | true | `standingAfterMove`; the release arms a look; a drag of the map drops the pixel |
| Dated note under P2 | true | the hover case is gone |

I offer no other words for these.

**QUICKSTART.md, "Look at it".** True but narrower than the code: polygons above the rule do the same, and the list has a limit. The last new sentences hold. Sign, in place of "where several points or lines lie under the pointer it reads" and the rest of that clause:
```
where several features are drawn under the pointer it reads *"Several features are here."* instead, and a click lists up to 20 of them.
```

## 5. What a user now sees

1. New: while the pointer moves, no new id appears. Main names the topmost at each move.
2. New: the id of the feature the pointer is still on stays, followed by " · confirming…". Off it, the readout clears.
3. New: at rest, one feature gives its id. Several give "Several features are here." or "There may be several features here."
4. New: a click on several opens a list of up to 20. Main acted on the topmost.
5. New: points and lines are no longer refused for being small.
6. **Asked on 2026-12-06 and given:** the hover says when several are there; a click lets any of up to 20 be inspected; no zoom is needed for that; crossing lines work the same way.
7. **Asked and not given:** past 20 not every one can be chosen. Zoomed in, the list says there are more. Zoomed far out on points or lines, the click is refused by name.
8. The moving pointer was not slower than on main at any of 22 places in a development build. One refused click on a line file missed the declared 100 ms by 0.1 ms.
9. The human's own wording with a new fact: " · confirming…". It now also stands after the sentences that name no id, and while the pointer moves.
10. "Features here are below pick resolution — zoom in to inspect them." is now given on polygon files only, at rest. What I read does not settle whose words these are, so name it in the draft.

## 6. What is still owed

**At the main-in**
- [ ] ADR-028: keep every text at the file's end whole, one blank line between texts, one newline at the end; check the amendment's bytes and sha256 again, with the new fence's values.
- [ ] The new limitation's number: the next free one, changed also in items 36 and 38, `PICKING.md` and the source comments.
- [ ] The advisor's fences: items 36, 38, 52, 106, `QUICKSTART.md`, Amendment 5.
- [ ] The words of N1, N2 and N4.
- [ ] A narrow read of the main-in, if main has touched the piece's files.

**In the form's next amendment, class 1 (ADV-2026-12-23-30 item 7)**
- [ ] The stop met and its row; C12a falsified at one row; the count not built and why; that ruling; the merge waits for the human's word on the miss.
- [ ] The new bytes and sha256 of Amendment 5. Part J still names those of ADV-2026-12-23-15.

**The human's word, in the one draft that replaces ADV-2026-12-22-28**
- [ ] Item 60's last sentence.
- [ ] The marker: after the sentences without an id, and while the pointer moves.
- [ ] The miss.

**In the closing amendment: every promise I know of**
1. [ ] The size as class 8, both sums, by the form's own counting command at the final head (form Amendment 2 and part I; ADV-2026-12-22-43 item 4; ADV-2026-12-23-10 item 9). The worker counts 1,150 product lines against 640 and 2,705 test lines against 1,530 at 310d1cf22. The section in `RESULTS.md` is a document and is not counted.
2. [ ] In the same place, the files over their row, and those with no row: `pickReach.ts`, its test and `hoverRepickConstants.ts`. My table in the first message was made at 09bf4cf14 and must be counted again.
3. [ ] What both build gates say on Amendment 2: the wheel step at three sizes, and whether a line lies outside the form. Mine: at least as well as the registered row, and none, the round's lines included.
4. [ ] F3 as a finding of the build gate, repaired in the piece (ADV-2026-12-23-24 part B item 1).
5. [ ] References to both gates' reports, the two cost runs, the suites and CI at the final head.
6. [ ] The node `zoom-in-refusal-where-every-point-lies-at-the-same-coordinates` closes with the merge (form section 9).
7. [ ] The proposed nodes, by name: an id unmarked while a button is held (S3, ruled); the refused click (part 7); the focus after a choice (my F10, if the advisor takes it).

## 7. The questions of ADV-2026-12-23-30

**Results:** the miss is told truly and whole. The rest says a little more in one place and a little less in four.
- **More (N1).** The answers table marks every answer "(declared)". `costPlaces` declares no click for lines at the centre of the grid (`click: null`), and no hover for polygons, zoom 1, feature of 25 parts (`hover: null`). The first is the row of the miss. Replace "(declared)" in those two cells with:
  > (hover declared; click recorded, not declared)

  > (click declared; hover recorded, not declared)
- **Less (N2 a).** The columns "passes" and "layers drawn/asked" come from the rests. No pass of a click was counted. Add under the table heads:
  > The columns on passes and layers are those of the look at rest; the passes of a click were not counted.

  Check: `measurePlace` fills both from `rests`; the click's path calls no `beginLook`.
- **Loose (N2 b).** "each figure is the longest gap between two frames" is not true of the moving pointer. Its figures are taken over all gaps of one path. Add:
  > For the moving pointer the figures are taken over every gap along one path, not over the longest of each trial. A click's figure takes in the frame gap in which the look ended, and its window ends one second after the look, not at the frame that shows the answer.

  Check: `pathGaps`; `frameGaps`; `CLICK_WINDOW_MS`.
- **Less (N2 c), the first run.** It names no commit and does not say what a, b and c are. Add:
  > The run was at commit 16a68645f1093fa3bac778fc93a03264796e2878. Here a is the piece's own work in the hover, b one pick by the renderer at the same pixel, and c the click from its event to its answer. They are times of code and not gaps between frames, so they are not to be set beside the figures of the second run.

  Check: form section 6; the first run's report.
- **Less, the first run.** "One dense place" is the centre of the grid in each of two files. And the sentence on why rows were missing gives no reason. My paper gives one, by reading. Replace the words after "the reason, in one sentence:" with:
  > the wrong aim also pushed the view off the file, by a different amount for each place, so part of the file was not asked for (by reading of the harness; the report gives no cause).
- The rows, the limits, the H2 statement and "What it does not show" are right.

**Click timing:** in effect yes, by the letter no; both differences can only raise the figure.
- The start: `measurePlace`'s `click` takes `endedAt` of the last look. The hook sets it in `endLook` by `performance.now()`, right after the settle's `readPick`. `hook("on")` before the press empties the list, so that look is the release's.
- `frameGaps` keeps each gap that overlaps the window. So the gap in which the look ended counts in, with the look's own work.
- The end: a fixed `CLICK_WINDOW_MS` of 1,000 ms, not the frame that shows the answer. A longer gap after the answer would count.
- At this place the look at rest has p95 17.1 ms, so the look is not what makes 83 to 117 ms. By reading, the click's pick is. I cannot exclude that another cause made one or more of the longest gaps, since the run kept no trace of one.
- This is no ground to call the limit met.

**C12a:** no other claim of the form is falsified, and no clause 1 to 8 and no document sentence is made untrue. H2 was false before. What I would change in Amendment 5:
- **Clauses 1 to 8 and consequences 1 to 4 and 6:** nothing.
- **Consequence 5,** from "A look makes more picking passes than before" to its end:
```
A look can make more picking passes than before. What it costs was measured on 2026-12-23 in a development build, at 22 places of three made files, against limits declared beforehand. A moving pointer was not slower than before at any of them, and every look at rest held its limit. So did the click at 21 places. At one place of a line file a click refused for too many did not: 100.1 ms at the 95th percentile against 100. No speed is claimed here.
```
- **Reopen condition 3,** if the human accepts the miss:
```
(3) A look at rest or a click misses its declared limit at a place other than the one named above, or a moving pointer is found slower than before this amendment.
```
- If the human says no, condition 3 stays as it is and consequence 5 takes the figures of the repaired piece.
- **The heading:** the new ruling's number.

**Limitation:** true in substance, not quite as put.
- "Cross" is too narrow. At the measured place short lines lie close together, and they do not cross. The count also takes in parts of one line.
- It is true only below the 9 pixel rule. Above it a list opens and nothing is refused.
- **Points:** true for single clicks. The p95 held (83.4 ms), but the longest of the 100 at the centre of the grid took 133.4 ms, and the answer was the same refusal.
- **Polygons:** not true. Below the rule they are refused after one object (`readPick`), with 19.8 ms as the longest of the refused clicks.
- "The piece's declared limit" says nothing to a user. My words in part 4 say what they feel.

**Where the time goes:** mostly into drawing two well-filled batches 21 times, and less into the readbacks.
- `onClick` calls `createTapHandler`'s handler, then `resolveClickPick`, then `readPick` at `CLICK_PICK_DEPTH`. A line open is not refused early, so `pickPassAt` makes one `pickMultipleObjects` of depth 21. The answer "too-many" shows that it reached the limit. By the paper's reading of deck that is 21 passes, each with one drawing and one readback. No second look follows.
- Each pass asks `layerFilter` for all 195 layers and draws two. That is read from the look at rest at the same pixel: 4 drawn of 390 asked in 2 passes.
- deck's pick at the press draws no layer (`pointerButtonDownRef`) and lies before the window.
- **The comparison that tells it.** The pile of 25 lines also takes 21 passes and 21 readbacks and asks for as many layers, but draws one layer a pass. Its click is 33.2 / 33.4 / 50.1 ms, against 83.3 / 100.1 / 116.7. So 21 readbacks and 21 small drawings fit in about two refreshes. The other three or so come with what is drawn.
- HYPOTHESIS: the pile's batch holds few rows, since the piles are the file's last rows, while the two at the centre are full. On average a batch holds about 510 lines. The run did not report rows by batch.
- After the pick, `clickAnswer` builds all 21 features and then refuses. That is waste, and small by reading.

**A bounded change:** one would probably do it, and I do not recommend it. I know of no other that I can vouch for by reading.
- **A smaller depth for lines and points below the rule,** for example 17 in place of 21. Fewer passes in proportion: one refresh less is my prediction, so about 67 to 83 ms where it is 83 to 100. About 15 product lines and 40 test lines in `pickedHere.ts` and its test, plus items 36, 38 and 106 and rows AM5 and AM7. In Amendment 5 it changes clause 8. It takes from the human what they asked for: 17 to 20 features there would be refused where they are listed today.
- **Hide everything visible after each pass, not one object,** in one task. At the centre a few passes would do in place of 21; at a pile at one place, still 21. But the pick over a box gives no distance to the pointer, so the click could count a line that the hover's round reach does not. That risks reopen condition 2. It is also a second way to pick (sight 3), and it changes clause 1. About 80 product and 120 test lines in `WorkingCanvas.tsx` and `pickedHere.ts`, with a probe of deck first.
- **One box pass before the full depth, to refuse early:** it does not settle this row, like the count. About 21 lines lie near the reach there, so one pass would show fewer than 21.

**Another place:** yes, three, each a prediction. The time follows the rows in the batches whose box holds the pointer, and this run saw at most four such batches.
1. **A file whose rows lie in no order of place.** The first look over the whole view is not tiled, so each of its batches spans the view, and `layerMayDrawAt` lets all of them through. This is the likeliest and the costliest. As an upper bound, the first run drew every batch: a refused click took about 0.9 s on points and 1.4 s on lines at p50.
2. **A file of long lines,** such as contours, roads or rivers. A long line stretches the box of its batch over many others.
3. **Dense points where more than four boxes meet.** The centre of the points grid drew four batches a pass, and its longest click was 133.4 ms.

In the first two, a look at rest and a moving pointer cost more as well, not only the click. By reading, a moving pointer still never draws more than main does.

**Proposed node:**
1. Title: a click on a dense place can hold the map longer than a tenth of a second.
2. Lane: the shell's map, `frontends/shell`. No kernel, no protocol.
3. First it measures, on the built app and by the frame recorder alone, as `--main` does: the missed place; the same lines in shuffled order; a file of long lines; the centre of the points grid.
4. At each: the moving pointer, the look at rest and the click.
5. If a figure is over its limit there, it compares hiding all that is seen in a pass with making the batches' boxes tighter, by a probe before any product code.
6. It keeps the list of 20 and the rule that hover and click agree.
7. Settled by: every figure within its limit at those places and the same answers as with every layer drawn, or a limit declared anew by the advisor.
8. It is built in this piece only if the human's answer on the miss is no.

## 8. Posture and the three rules

The round is one code line, tests, comments and documents, and the cost run added one section to `RESULTS.md`. Nothing in my first answer changes. Posture (a), (b), (c) and (d): change nothing beyond what I said there. The human's three rules are kept.

## Files read

**D:/wt-data/sf-gate-1223/a:** round-worker-report.md, diff-round.txt, ruling-30.md, questions-30.md and cost2-tester-report.md whole; diff.txt in part.

**D:/wt/sf-build-1222:**
- `frontends/shell/src/canvas/pickedHere.ts` and `clickPick.ts` whole
- `WorkingCanvas.tsx`, `pickResolution.ts`, `tileGridConstants.ts`, `tileResidentSet.ts` in part
- `frontends/shell/e2e/several-features.mjs`, its cost option whole
- `frontends/shell/RESULTS.md`, the two sections; `MANUAL-WALKTHROUGH.md`, Part AM and the note under P2
- `KNOWN-LIMITATIONS.md` items 36, 38 and 106, and item 52 by search; `QUICKSTART.md`, "Look at it"
- ADR-028 by search; `kernel/tests/manual_walkthrough_fixtures.rs`, `write_cost_file`; `engine/src/stream.rs` by one search

**D:/wt/read-main-91cdaa20:** ADV-2026-12-23-24 whole; the form, sections 5 to 9 and its amendments; the architect's paper and my first message whole; the first cost run's report, ADV-2026-12-23-10 and the other rulings on several features by search.

One search under D:/wt-data/sf-build-1222/t for the piece's timed log found nothing. I did not read the raw logs of the second run. One read of a wrong file name was answered that the path does not exist; that is no refusal.

REPORT PATH: state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-architect-second-message.md

No call was refused.

---

*Filed by the custodian: the second message of the architect's build gate on several features under the pointer, at 2fe546498, whole, as it arrived (26637 bytes, sha256 8e88e5e8b75a634fbb235b3a1965551452532a624c7970facb62083fe899815e). It read by symbol and ran nothing. Its verdict lifts no stop: the merge waits for the human's word on the click that missed its limit (ADV-2026-12-23-30 item 5).*
