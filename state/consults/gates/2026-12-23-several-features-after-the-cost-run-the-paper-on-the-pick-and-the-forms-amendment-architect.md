SEVERAL FEATURES, THE PAPER AFTER THE COST RUN, AT 16a68645f: deck's time follows the passes made times the layers and rows the map holds, not what lies under the pointer, read in part; passes on a move, main 1, piece 3 (up to 24), proposed 1; at rest, main 0, piece 0 (its answer is paid on the last move), proposed 2 (1 for nothing, up to 23); a click on one feature, main 2, piece 3, proposed 3; a refusal, piece 22 (a polygon's up to 22), proposed 22 over few batches (a polygon's 2); a way for the click found; Amendment 5 of ADR-028 3 clauses change; strings changed 0; product lines about 160; test lines about 410; the human's to decide one thing, before the merge and not before the build: what the readout shows while the pointer moves; open points 9
REPORT PATH: state/consults/gates/2026-12-23-several-features-after-the-cost-run-the-paper-on-the-pick-and-the-forms-amendment-architect.md

Read: cut/several-features-under-the-pointer @ 16a68645f1093fa3bac778fc93a03264796e2878; main @ 1d1ebfe8abbda246a3ded48834efd8a6de872271.

**Verdict on the piece as it stands: block, on Evidence and Correctness.** It is the stop the form already has. docs/01 principle 7 and its derived rule on the canvas are missed: a click holds the map for about a second. Reopen condition (3) of Amendment 5 is met before that amendment has landed. This paper proposes the way back.

## 0. Read this first: all nine measured rows are one place

**READ, by arithmetic, in `runCost` and `cameraAt` of `frontends/shell/e2e/several-features.mjs`.** `cameraAt(page, ch, place, zoom, {dx, dy})` puts `place` under the pixel it returns. For "all in view", `runCost` passes the file's *centre* as the place, with an offset worked out for the pile. The camera target is then twice the centre minus the pile's site, and the point under the pointer is always the centre: easting +4,500 m, northing +4,200 m, inside the dense grid. The repair is one argument: pass `site`, not `centre`.

What this explains and what it changes:
- "Several" on every hover and "too many" on every click, the empty place included. At zoom -4 about 159 points of the grid lie within 4 px of any pixel there.
- The counts that differ: the view was pushed off the file by a different amount for each pile.
- **The names of the nine rows (pile of 1, empty place and so on) are void, not only the six rows that lack part of the file.** The tester's prose says five such rows. Its own limit lines, and cost.log, show six: points piles 1, 2 and 5, and lines piles 1, 2 and 5.
- **What still stands.** At an ordinary dense place, `b` alone is over 16.7 ms and a refused click takes about a second. H2 is false. The three points rows named pile of 20, pile of 25 and empty place held every row, and are three readings of the same place.
- The camera "above the rule" is aimed correctly. The run did not reach it.

No ruling of ADV-2026-12-23-05 depends on the names of the rows.

## 1. What deck does at each look

deck.gl 9.3.9 as installed for the piece: evidence, not authority. A **pass** is one drawing into the picking buffer and one reading back of it.

| Statement | Mark |
|---|---|
| `pickObject` and `pickMultipleObjects` both reach `DeckPicker._pickClosestObject`, with depth 1 and with the depth asked for. | READ (deck.ts `_pick`; deck-picker.ts) |
| Each round of its loop calls `_drawAndSample` with **every** pickable layer from `_getPickable`. No step there leaves a layer out by its place. | READ |
| The picking buffer has the size of the drawing buffer. The area handed to the pass and read back is only (2r + 1) px square. | READ (`_resizeBuffer`, `_getPickingRect`, `_drawAndSample`) |
| The pass clips the drawing to that small area and applies `layerFilter`. | HYPOTHESIS: the pass is in `core/src/passes`, outside my reading list. `_drawAndSample` hands it `layerFilter` and `isPicking: true`, and deck.ts documents the prop as called before a layer is drawn. Settled by the worker's first step, section 8. |
| The pixels come back through luma's `readPixelsToArray`, a `gl.readPixels` into an array of the page. The call returns when the graphics card has finished, so **the main thread waits**. | READ |
| deck's asynchronous path gives no relief here: `WEBGLBuffer.readAsync` returns `readSyncWebGL`. | READ |
| At each further depth the found object's picking colour is taken out and the whole pass is repeated, over the same layers. It stops when a round finds nothing. | READ (`disablePickingIndex`, the loop) |
| So nothing costs 1 pass; n found below the depth costs n + 1; the depth reached costs the depth. | READ |
| Points are drawn as one instance each, lines as one instance per segment, polygons as their triangles. Every pass works through all of them in every layer held. | READ (the three layers' models) |

**What the time follows.**
- *The depth:* READ in the code, and borne by cost.log. At the first points row `a + b` is 3.0 times `b` and `c` is 20.9 times `b`, at p50. Those are the passes the code gives: 2 + 1, and 21.
- *The layers and rows held, not the rows under the pointer:* READ as mechanism.
- *How it splits between layers and rows:* HYPOTHESIS. Lines at 177 to 185 layers took more per pass (`b` p50 62.0 to 65.7 ms) than points at 197 to 209 layers (42.0 to 43.2 ms), at a like count of vertices, so the number of layers alone does not explain it. Settled by the next run's rows with the filter on and off.

**deck's own pick on a move.** `_onPointerMove` only stores the last position. `_pickAndCallback` runs from `_onRenderFrame`, so it is made at most once a frame. It is not made while a button is down, nor for a still pointer. When the pointer leaves the canvas the position is -1, -1: nothing is drawn, and `onHover` still fires. deck also makes one pick at pointer down (`_onPointerDown`). All READ.

## 2. Passes, main and the piece

"deck" is a pick deck makes by itself; "ours" is one the canvas asks for. All READ.

| | Main | Piece at HEAD |
|---|---|---|
| A frame in which the pointer moved | deck 1, ours 0 (`onHover` reads `info`) | deck 1, plus ours: nothing 1, one feature 2, several 2, polygon below the rule 2 (1 where one object lies there), one id at the limit 2 + up to 21 |
| Pointer at rest, no camera change | 0 | 0 |
| After a camera settles (`createHoverRepickScheduler`) | ours 1 | ours as on a move; a polygon below the rule 0 |
| Click, one feature | deck 1 + ours 1 = 2 | 1 + 2 = 3 |
| Click, nothing | 2 | 1 + 1 = 2 |
| Click, n of 2 to 20 | 2 (names the topmost) | 1 + (n + 1) |
| Click, more than 20 | 2 | 1 + 21 = 22 |
| Click refused, points or lines | 2 (by the average) | 22 |
| Click refused, polygon below the rule | 2 | 1 + (n + 1), up to 22 |

The last row is waste. `look` in `pickedHere.ts` refuses on one object, but asks for up to 21 first.

## 3. The fallbacks

**What on main depends on deck's own pick on the move**
- `onHover`'s `info.index` and `info.layer`: yes, on main. The piece reads neither.
- `info.x` and `info.y`: yes, in both, for the captured pixel. They arrive also when nothing is drawn.
- The cursor: no (`getCursor` takes `isDragging` and the tool). The highlight: no (`buildHighlightLayers`, not pickable, no automatic highlight). deck's own coordinate: never read, by rule 1 of ADR-010.
- The "confirming" marker: only through the capture. It is set by a camera change.
- Tests: `WorkingCanvas.wiring.test.tsx` (SF14 calls `onHover` and reads the answer at once) and the scheduler cases of `WorkingCanvas.test.ts`. The App tests use a stand-in for the canvas.
- Suites that take an id through `hoverIdAfterBarrier`: regression, selection, attributes, table, command-bar, wide-decimal. That helper leaves the canvas, comes back and polls for up to 5 s, so a short wait before the answer is predicted to pass unedited. residency-harness and source-changed move the mouse themselves: not read in full, to be run.

**How deck's own pick is switched off, by its own means.** Not by `pickable: false` on the layers, which ends our look too. Not by `_pickable`, which does the same. There is no prop that stops only the pick on a move. The prop `layerFilter` can let no layer through for it. One clear and one small readback then remain, and `onHover` still fires.

| | A: the form's fallback | B: no layer drawn on a move | **C: proposed** |
|---|---|---|---|
| On a move | deck 1, every batch | deck 1, no batch | deck 1, only the batches whose box holds the pointer |
| Against main on a move | the same | never more drawing | never more drawing: always a part of main's layers, one readback as today |
| The user while moving | nothing shown | nothing shown | the last answer stays **with the marker** while the same feature is still on top there; otherwise it clears |
| The user at rest | the answer after `HOVER_REPICK_SETTLE_MS` | the same | the same |
| Lost against main | the id that follows the pointer | the same | an id for each new feature passed over while moving |

**Why C and not A or B.**
1. A cannot meet the direction for the look at rest: that look would still draw every batch, twice.
2. A and B make the id go out and come back at each small move inside one large feature. That runs against the human's recorded words of 2026-09-07 in `HOVER-REPICK-PREREGISTRATION.md` section 2b, verbatim: "as long as I can tell on which feature I'm hovering, there's no reasono to remove the id." Section 9 of the same form names a readout that blanks and comes back as what would falsify its choice.
3. C never makes an answer from the topmost object. deck's info is used only to keep, labelled, an answer that an ended look already gave, or to drop it. ADR-010 rule 5 holds: what may be stale is marked.

**How C works, by symbol**
- **The filter.** One `layerFilter` is given to `new Deck(...)` once and reads refs, so no `setProps` is made. In an ordinary drawing it lets every layer through. In a picking pass it lets a layer through when its batch's box, widened by what is drawn and by the pick radius, holds the pointer's place, **or when the layer has no resident batch**, so `leftOut` keeps its meaning. The box is `extentOfBatch`, kept per batch. While a button is down, a pick not asked for by us draws no layer.
- **The pointer's place** for deck's own pick comes from a passive `pointermove` listener on the canvas, beside the `pointerdown` one, because deck does not hand the filter a pixel. If it were a frame behind, the only result would be a labelled answer that clears early.
- **The look.** `onHover` captures the pixel, keeps or drops the standing answer, and arms the **existing** settle timer. The settle makes the one look, through the same `pickPassAt`, and the piece's rule table answers as before.
- **One trap.** The settle after a camera change refuses a coarse polygon open also where nothing lies under the pointer. A rest after a pointer move must not: today's hover says nothing there. The scheduler must know which of the two armed it.
- **A side effect to state.** A press soon after a move cancels the pending look, as today. The readout then stays empty until the pointer moves again.

**How many batches hold the pointer** is a prediction: a few, since a tile's batches lie inside their tile. A first look over a file whose rows are in no order can be one more. If every box held the pointer, a look would cost what it costs at HEAD, and a move what it costs on main. The next run reports the number at each place.

## 4. The click

**A way is found, in two parts.** The number of passes stays for most answers. What each pass draws falls from every batch held to the few at the pointer.

| Answer | Piece at HEAD | Proposed | Each of our passes draws |
|---|---|---|---|
| nothing | 1 + 1 | 1 + 1 | the batches at the pointer |
| one feature | 1 + 2 | 1 + 2 | the same |
| several, n of 2 to 20 | 1 + (n + 1) | 1 + (n + 1) | the same |
| more than 20, listed | 1 + 21 | 1 + 21 | the same |
| refused for too many, points and lines | 1 + 21 | 1 + 21 | the same |
| polygon below the rule | 1 + up to 21 | **1 + 1** | the same |

The first 1 is deck's at pointer down, over few batches or none. For the last row the click asks for **one** object first. An object of a resident batch refuses at once; if the one found is left out, it looks on at 21, as the form has it now.

**Is the second a click held gone?** HYPOTHESIS, not claimed. At these places the work of 177 to 209 layers falls to that of a few, 21 times. What is left is 21 readbacks, whose own cost nobody has measured. The next run settles it.

**Can a refusal be known before the full depth?** For a polygon, yes: above. For points and lines, in part. The page could count the objects of the boxes at the pointer that are certain to be drawn within 3 px, and refuse at 21 with no pass. I worked it out and **do not propose it now**:
- it does not cover the case. At the measured centre of the grid about 89 points lie within 3 px, which is certain. Of the lines only about 9 do, and there the full depth would still be paid;
- it would be a second way to know what is drawn at a place, which sight 3 of section 8 forbids;
- it would need a further sentence in clause 4 of Amendment 5. No string would change.

It is held as the prepared next step, for the advisor's word, if the refusal alone misses its limit.

**Can the passes be spread over frames?** I found no way that I would propose. deck's loop runs to its end in one call (READ). To spread it we would make one pick per frame and hide what was found ourselves, and the hidden picking colours would then stand between frames. In between, deck's own pick would miss those objects, a camera change would make the first answers and the later ones belong to different views, a tile that arrives or leaves would change what is drawn, and a second click would meet a half-hidden map. Each would have to abandon the look and put the colours back. With few batches a pass it should not be needed.

## 5. The figures to hold the piece to

None is claimed as met. What is held, not what one function takes, is what the user feels. So each figure is the **longest gap between two frames of the page**, taken by a `requestAnimationFrame` recorder that the harness installs. It needs no line in the app, so **main can be measured by the same instrument, unchanged**.

| Figure | Limit | Reason |
|---|---|---|
| A moving pointer: frame gaps along a path of 200 moves across the place | p50 not above main's by more than half a refresh; p95 not above main's by more than one refresh; same place, same turn | the direction of ADV-2026-12-23-05 item 3 (d). Gaps come in whole refreshes, so a smaller allowance would measure noise. |
| The same path, counted | no pick of ours; the layers drawn never more than the batches at the pointer, plus layers with no resident batch | the structure that makes the first line hold, checked apart from the clock |
| The look at rest, answered by its first look | 50 ms at p95 | the form's own: three refreshes at 60 Hz. A user who stops and then pans meets it often. docs/08 has no picking figure. |
| The look at rest that needs the second look | 100 ms at p95 | up to 23 passes, only where one id reaches the limit |
| The click, every answer | 100 ms at p95 | the form's figure, kept. docs/08 has no figure. It covers deck's own pass at the press. |

**Main's own cost** is measured first, by the same file at the same places, and recorded in its own table headed as main's: the frame gaps on the move, and the click. It is no limit for main. The 16.7 ms of the form goes: it was declared without knowing main, and `b` alone, standing for main's pick, was over it.

## 6. The next run

**One camera for the whole file.** The harness works out the zoom from the canvas so that the extent, 9,000 m by 9,600 m, fits with a margin. It sets that camera once and then moves only the pointer. With `s` CSS px per metre:
- a pile lies 600 · s px from the grid and 1,000 · s px from the next pile. At zoom -4 that is 37.5 px and 62.5 px;
- a point reaches 4 px, a line about 5 px. **The existing cost files are enough once the harness aims at the pile. No fixture changes.**
- how it is known: the harness fails, by name, if 600 · s is under 20 px, four times the longest reach.

**Every row held.** The harness waits up to 120 s for the count of held features to equal the file's rows. HYPOTHESIS that it gets there: the last run reached every point only after several cameras. **A row where not every row is held is not timed.** It prints held and expected, the run goes on, and the run ends red. No figure of it is recorded as the piece's. Polygons above the rule are measured at zoom 1 after the whole view has held every row, and the count must still be equal.

**The answer first, then the clock.** Each place has a declared answer. If the app answers otherwise, the row fails by name and is not timed. This check alone would have stopped the last run at its first place.

| File, camera | Places and declared answers |
|---|---|
| Points, whole | pile of 1: its id. 2: several, 2 listed. 20: several, 20 listed. 25: several, refused. Empty: nothing. The grid's centre: several, refused. |
| Lines, whole | the same six, but at the grid's centre the click's answer is recorded and not declared, since about 21 lie near the reach. The two-part feature: its id. The 25-part feature: refused on both. |
| Polygons, whole (below the rule) | pile of 20 and the grid's centre: today's refusal. Empty: nothing. |
| Polygons, zoom 1 (above the rule) | pile of 1: its id. 20: 20 listed. 25: 20 and more. The 25-part feature: there may be several; one listed. Empty: nothing. |

Twenty-two places. The pile of 5 is dropped: 2 and 20 bound it.

**Main** gives other answers at a pile, since it names the topmost or refuses by the average. On main the answer is recorded and not checked.

**The filter's own check, on the piece.** At each place the answer is taken once with the filter and once with every layer drawn. They must be equal: the same ids in the same order, or the same sentence. A difference is a stop.

**Trials.** One path of 200 moves; then 10 to warm up and 100 rests; then 10 and 100 clicks.

**Waits and limits.** 30 s for one click or one rest, so that a slow answer is recorded and not lost: 21 passes at the worst single pass seen (256.8 ms) is about 5.4 s. Two hours for each build. Its basis: the last run took one hour for nine places at 220 trials each. The log is bounded at 20 MB.

**A check of the instrument.** Before each file 60 idle frames are taken. If their p95 is over two refreshes, for example because the window is covered, the run stops there.

**Order.** Main at its commit first, in its own worktree with this one e2e file copied in and no product file changed, which the report says. Then the piece. Both development builds, one after the other in one hold.

## 7. What else it touches

**ADR-028 Amendment 5.** It is not on main yet, so its text can change before it lands, by the advisor's fence (ADV-2026-12-22-34 item 1).

| Part | Under the proposal |
|---|---|
| Context; clauses 1 to 7 | stay true as written |
| Clause 8 | one sentence more: "On a polygon open below the threshold the first look asks for one." |
| The consequence on a hover's passes | replaced: "A hover answers when the pointer rests. While the pointer moves no look is made; the answer given last may stand, marked as not confirmed. A look makes more picking passes than before. Its cost, and that a moving pointer is not slower than before, are measured against limits declared beforehand; no speed is claimed here." |
| Reopen condition (3) | replaced: "(3) A look at rest or a click misses its declared limit, or a moving pointer is found slower than before this amendment." As it stands it is **already met** by the run. |
| The rest | stays |

ADR-010: rule 1 holds, since the pointer's place in the data's own coordinates is worked out in the canvas from the canvas's own camera and never leaves it. Rule 2 holds: ids come only from the ordinal. Rule 5 holds by the marker. Rule 6 holds if the new values are declared. ADR-006: display state only.

**Strings of section 2.9:** none changes. The marker, whose wording is the human's, is seen more often: also while the pointer moves.

**Claims.** C1 to C11 stay. C12 is replaced, and two are added (section 8).

**Tests.** SF14 changes: the answer comes after the settle. SF4 gains the depth asked for. SF22 stays. Seven are new.

**Suites.** All of section 9 of the form again, with table, command-bar, wide-decimal and source-changed added, because they hover.

**KNOWN-LIMITATIONS.**
- Items **36** and **38** stay true.
- Item **106** gains two sentences, not the human's wording: "A hover answers once the pointer rests, not while it moves. While it moves, the last answer stays, marked as confirming, as long as the feature it named, or for a sentence without a name anything at all, is still on top at the pointer; otherwise it clears." Clause check: "once the pointer rests" is the armed settle; "marked as confirming" is `confirmingReadout`; "the feature it named ... on top" is the rule of SF27. The gate checks them against the built code.
- Items 35, 37 and 60: untouched by this proposal.
- `PICKING.md`, `QUICKSTART.md` ("Look at it") and the walkthrough part take the same fact.

**Pieces behind.**
- **The line width control first.** A line's reach is half its width plus the radius. The width goes into the new reach function as an argument, so that piece changes one call. If it is not passed, a wide line at the edge of its batch would be missed. Whichever lands second adds a wide line to SF25.
- Piece P-B and leads A, B and C: only the shared end of ADR-028 and the item numbers, as the build gate said. The click in Navigate: it reads the same `ClickPick`, unchanged.

## 8. THE AMENDMENT

**Class.** I searched `governance/AUTONOMY.md` for "class 1", "class 8" and "post-result": no match. The classes are in `docs/PREREGISTRATION-TEMPLATE.md`, "Pre-declared amendment classes", where class 1 is the post-result amendment whose first line says so, and class 8 is in its Round 25 additions. The heading follows Amendment 2 of the form.

````
### Amendment 3, 2026-12-23 (class 1, made after a result was seen)

- **The result.** The cost run of section 6 stopped after nine of its 22 places. At all nine the hover's a + b and the click missed their limits, and b alone was over the hover's limit: `state/consults/gates/2026-12-22-several-features-the-suites-and-the-cost-run-tester-report.md`. **Hypothesis H2 is shown false.**
- **What the rows are.** `runCost` aimed every place of the camera "all in view" at the centre of the file, by a wrong argument to `cameraAt`. The nine rows are nine readings of one dense place. Their place names are void, and six of them are void also because not every row was held. That H2 is false stands on the three that held every row.
- **The rulings.** ADV-2026-12-23-05, and the advisor's ruling on the paper `state/consults/gates/2026-12-23-several-features-after-the-cost-run-the-paper-on-the-pick-and-the-forms-amendment-architect.md`. No code of this amendment is written before that second ruling. Sections 0 to 9 are not edited; where this amendment differs, it holds.

**A. The change**
1. `canvas/pickReach.ts`, new, pure. `drawnReachPx` gives how far a kind is drawn from its coordinates, taking the outline width of a point and the width of a line as arguments, plus the pick radius and a margin of 2 px. `mayLieAt` says whether a batch's box, widened by that reach at the current zoom, holds a place.
2. `WorkingCanvas.tsx`, the prop `layerFilter`, given once at construction. When the map is drawn, every layer passes. In a picking pass a layer passes when `mayLieAt` holds for its batch, or when it has no resident batch. While a button is down, a pick that `pickPassAt` did not ask for draws no layer. A batch's box is `extentOfBatch`, kept per batch.
3. `WorkingCanvas.tsx`, a passive `pointermove` listener on the canvas, beside the `pointerdown` one. It keeps the pointer's screen pixel and nothing else.
4. `WorkingCanvas.tsx`, `onHover` makes no pick. It captures the pixel, keeps or clears the standing answer by item 5, and arms the existing settle timer. The settle makes the one look, through `pickPassAt`, `readPick` and `hoverAnswer`, unchanged. The value of `HOVER_REPICK_SETTLE_MS` does not change; its comment says that it now also bounds pointer moves.
5. `pickResolution.ts`, `standingAfterMove`, pure. While the pointer moves, a standing id stays, with the "confirming" marker, when deck's own pick still finds that id on top. A standing sentence without an id stays, with the marker, when deck's own pick finds anything. Otherwise the readout clears. It never makes an answer.
6. The settle scheduler is told whether a pointer move or a camera change armed it. After a pointer move the first row of section 2.4 applies to a polygon open too: nothing under the pointer says nothing. The exception of section 2.4 stays for a camera change. If both happened, the camera's rule holds.
7. `pickedHere.ts`, `readPick`: on a polygon open below the pixel rule the first look asks for one object. If that object is left out, it looks again at the click's depth.
8. The measuring call `deck.pickObject` in `onHover` goes. The development hook reports, for the last look, its passes and the layers drawn, and can let every layer through.

**B. What the user sees.** The hover answers when the pointer rests. While it moves, the last answer stands only with the marker. No string of section 2.9 changes. The marker is the human's wording and is now also shown while the pointer moves, so section 9's wait for their word covers this too.

**C. Declared values, in place of the last two rows of section 7's table**

| Value | Declared | Reason |
|---|---|---|
| A moving pointer: gaps between frames | p50 at most half a refresh above main's, p95 at most one refresh above main's, at the same place in the same turn | not slower than main; gaps come in whole refreshes |
| A look at rest answered by its first look | 50 ms at p95 | this form's own, three refreshes at 60 Hz |
| A look at rest that needs the second look | 100 ms at p95 | up to 23 passes, only where one id reaches the limit |
| A click, every answer | 100 ms at p95 | as declared before |

Each is the longest gap between two frames of the page, taken by the harness. What main costs is measured first, by the same file, and recorded as main's. No docs/08 budget is claimed as met.

**D. Claims.** C12 is withdrawn. Added:

| # | Claim | Falsified when |
|---|---|---|
| C12a | Every limit of part C is held | a figure over its limit, on a row with every row held |
| C13 | Drawing only the batches at the pointer changes no answer | a place where the answer differs with every layer drawn |
| C14 | While the pointer moves the canvas makes no pick of its own and shows no bare id | a call of `pickPassAt`, or an id without the marker, between a move and its settle |

**E. Tests.** SF14 changes: each answer is read after the settle, and before it `pickMultipleObjects` was not called. SF4 also asserts that one object was asked for. Added, each with its mutation, recorded as section 4.2 has it:

| Test | File | Mutation that turns it red |
|---|---|---|
| `SF23: a look draws only the batches whose widened box holds the pointer, and every layer with no resident batch` | `WorkingCanvas.wiring.test.tsx` | let every layer through; applied apart, drop a layer with no resident batch |
| `SF24: drawing the map lets every layer through, and a pick that is not ours draws none while a button is down` | same | drop the test for a picking pass; applied apart, drop the test for the button |
| `SF25: the widened box never leaves out a batch drawn at the pointer, for points with an outline, for lines and for polygons, at a coarse and a fine zoom` | `pickReach.test.ts` | take the reach as 0 |
| `SF26: a moving pointer makes no pick of ours, and one settle after it stops answers once` | `WorkingCanvas.test.ts` | make the look in `onHover` |
| `SF27: while the pointer moves an answer stands only with the marker, and only while what it named is still on top` | `pickResolution.test.ts` | return the standing answer without the marker; applied apart, keep it whatever is on top |
| `SF28: a pointer that rests over nothing on a polygon open below the pixel rule says nothing, and a camera that settles there refuses as before` | `WorkingCanvas.test.ts` | treat the rest as a camera's settle |
| `SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out` | `pickedHere.test.ts` | ask at the depth given |

End to end, in `e2e/several-features.mjs`: E-SF-MOVE at 1280 x 801 and 1600 x 900: on a large polygon the id stays with the marker during small moves, is bare at rest, and is gone once the pointer has moved off (mutation: return the standing answer without the marker). E-SF-DRAWN at 1280 x 801, on `points-cost-1m.parquet`: at the pile of 2 and at the centre of the grid a look draws fewer layers than the map holds, and gives the same answer as with every layer drawn (mutation: let every layer through). Twenty-two step runs, not nineteen.

**F. The next run, in place of section 6's measurement**
1. The cost files are unchanged. `runCost` aims at the pile.
2. One camera that holds the whole file, its zoom worked out from the canvas; the pointer moves, the camera does not. Polygons also at zoom 1, centred on each place. The run stops if a pile lies less than 20 px from the grid.
3. A row is timed only when the features held equal the rows of the file, within 120 s, and only when the place gives its declared answer. Otherwise it is printed as not measured, with the reason, and the run ends red. The answers are those of section 6 of the paper. On main the answer is recorded and not checked.
4. Places: points and lines, the piles of 1, 2, 20 and 25, an empty place and the centre of the grid; lines also the features of two and of 25 parts; polygons whole, the pile of 20, the centre of the grid and an empty place; polygons at zoom 1, the piles of 1, 20 and 25, the feature of 25 parts and an empty place. The pile of 5 is dropped.
5. At each place: the answer with the filter and with every layer drawn; a path of 200 moves; 10 to warm up and 100 rests; 10 to warm up and 100 clicks.
6. Reported for each place: p50, p95 and max of each figure; the passes; the layers drawn against the batches held; the rows held.
7. A wait of 30 s for one rest or click; two hours for each build; a log of at most 20 MB. The run stops if 60 idle frames show a p95 over two refreshes.
8. Main first, at the commit the piece was last merged with, with this one e2e file copied in and no product file changed. Then the piece. Both development builds, in one hold.

**G. Stops, each to the advisor, with nothing tuned**
1. Before the rest of the code: the worker reads deck's picking pass and shows by a run that `layerFilter` is asked in it and that a layer it refuses is not drawn. If not, the piece stops.
2. The answer differs with every layer drawn: stop.
3. A moving pointer over its limit, or a look at rest over its limit: stop.
4. A click over its limit where the answer is nothing, one feature or a refusal: stop, and the piece is not merged. Prepared for that case and not built: a count, before any pick, of the objects certain to be drawn at the place.
5. A click over its limit only where a list opens: recorded, to the advisor, and by itself it stops nothing.
6. A row not measured: no figure of it is used. The run is not repeated without the advisor's word.

**H. Section 8, three exceptions.** Sight 2: `standingAfterMove` may read what deck's own pick found, to keep or clear a labelled answer and never to make one. Sight 3: the exception for the measuring call is gone. Sight 10: the one settle timer is now armed by a pointer move as well.

**I. Lines.** About 160 product lines and about 410 test lines more. At the head of the build gate the sums were 740 and 1,678 against 640 and 1,530, so about 900 and 2,090 are expected. That is over section 7. The final count is a class 8 row in the closing amendment, and section 7 is not edited.

**J. Documents.** Amendment 5 of ADR-028 takes the advisor's new fence. KNOWN-LIMITATIONS item 106, `PICKING.md`, `QUICKSTART.md` and the walkthrough part say that a hover answers when the pointer rests.

**K. Not changed.** The rule table's answers, the depths 2 and 21, the list of 20, the 9 px threshold, both averages, the 4 px radius, the settle time, the fifteen strings, the list and its life, what a choice does, the fixtures, the picture drawn, every request the page sends.

**L. Gates.** Both build gates read the piece at its new head, with this amendment. The suites of section 9 run again, with `e2e:table`, `e2e:command-bar`, `e2e:wide-decimal` and `e2e:source-changed` added. If a script has another name, the worker names it in the report.
````

## 9. The proposed node of item 5

**Title:** What a hover costs on main while a large file is on the map

**Summary:** On each frame in which the pointer moves, the map's renderer draws every part of the file it holds once more to find what lies under the pointer, and the page waits for the result. A run of the development build suggests that this takes longer than one frame when a large file is held. It has not been measured on the built app. The built app is to be run at the places of the next cost run, and the figure recorded as main's. The node is not graded before that, and it closes without work of its own if the piece on several features lands first and is measured there as cheaper.

## 10. Open points for the advisor

1. **What shows while the pointer moves:** C, the last answer with the marker while it still holds, or B, nothing. *Default: C.* B saves about 40 product lines.
2. **The human's word on point 1.** By the record it is needed before the merge, not before the build: sections 7.1 and 9 of the form make the merge wait for every text of theirs that is shown differently, and the marker is one. It can join the draft that already asks about the marker beside N1 to N3. *Default: ask there, and name that an id no longer follows the pointer without a stop.*
3. **The limits of 50 and 100 ms** are this form's own. docs/08 gives none. *Default: as in part C.*
4. **The allowance on "not slower than main".** *Default: half a refresh at p50, one at p95.*
5. **The count before a refusal.** *Default: prepared, not built.*
6. **Amendment 5's three passages** need the advisor's fence before the branch carries them. *Default: the words of section 7.*
7. **The nine rows.** *Default: not entered in `frontends/shell/RESULTS.md` under their place names. If they are entered, then as nine readings of the grid's centre.*
8. **The time of the next run:** up to four hours in one hold. *Default: one hold, main first. If that is too long, two holds on one day with main's moving series repeated at the start of the second.*
9. **Size.** The piece grows to about 900 product lines. *Default: keep it one piece. The part on main is not mergeable without the filter, and the filter alone would touch the same lines twice.*

**The human's to decide by the record:** point 2 only. KNOWN-LIMITATIONS item 60 and the marker beside N1 to N3 already wait for them. No ADR status, licence or security matter is in it.

**Findings on Documentation, to be fixed in the same pull request:** the comment above `createHoverRepickScheduler` still says `deck.pickObject` and describes `onHover` as making a pick. In `several-features.mjs`, the comment on the camera "all in view" says it is centred on the file, which it was not.

## Files read

**Whole**
- In D:/wt-data/sf-costpaper-1223/a: adv-05.md, tester-report.md, cost.log, architect-build-gate.md. **diff.txt was not opened;** I read the files it changes at HEAD instead.
- On main: the form SEVERAL-FEATURES-UNDER-THE-POINTER; ADV-2026-12-22-12, -34 and -43; the two pick runs' reports; ADR-028; docs/01; HOVER-REPICK-PREREGISTRATION.md.
- In the piece: canvas/WorkingCanvas.tsx, pickedHere.ts, clickPick.ts, pick.ts, hoverRepickConstants.ts, buildLayers.ts, extent.ts, tileGridConstants.ts, WorkingCanvas.wiring.test.tsx; e2e/several-features.mjs.

**In part**
- On main: WorkingCanvas.tsx and clickPick.ts (hover, settle, click); docs/08 (budgets, matrix); ADR-010 rules 1, 2 and 5 to 7, by search; the human's rows P1, P2, T2 and T4; docs/PREREGISTRATION-TEMPLATE.md (classes, Round 25 additions); governance/AUTONOMY.md, governance/PLAN.yaml and HOVER-CONFIRMING-MARKER-PREREGISTRATION.md, by search. The line width form: its name only.
- In the piece: pickResolution.ts; tileGrid.ts by search; e2e/lib.mjs (`hoverIdAfterBarrier`); KNOWN-LIMITATIONS items 35 to 38, 60 and 106; QUICKSTART.md by search; kernel/tests/manual_walkthrough_fixtures.rs (the cost generators); the other suites by search for the hover.
- In deck 9.3.9: core/src/lib deck.ts, deck-picker.ts, layer.ts, deck-renderer.ts, the folder picking; layers/src for points, lines and solid polygons. In luma.gl: the reading back of pixels and buffers. **core/src/passes was not read.**

I ran nothing. "Seen in a run" above always means the tester's run.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's bounded paper of ADV-2026-12-23-05 item 3, as it arrived (37390 bytes, sha256 02f6e2aa3a251aecc698839d1b4dc2f11e25ba4de9a1357d59698bdea2fae8b5). It is no gate and gets no row in the gate log. Two of its statements were checked by the custodian before the filing. Section 0 holds by the code: `runCost` hands `cameraAt` the centre of the file as the place, `cameraAt` puts the place it is given under the pixel it returns, so each row of the camera with the whole file in view was taken at the centre of the grid. The hypothesis of section 1 on `layerFilter` is borne by deck's own source: `layers-pass.ts` asks the filter once in each pass for each root layer and leaves a refused one out, and `pick-layers-pass.ts` hands the filter on. The amendment in section 8 is a proposal and is not on the form; no code follows before the advisor's ruling on it.*
