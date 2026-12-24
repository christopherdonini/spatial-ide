# Several features under the pointer: hover and click — preregistration

**Node:** `p2-t2-several-features-under-the-pointer-hover-and-click`. **Drafted by** the architect by reading at eb2f17cd5c595584d1b97c6c27020380070e0ea2, 2026-12-22. **Committed before any code.** Sections 0 to 9 are not edited after the commit; changes go to section 10.

**Class: full form, both gates.** It amends ADR-028. It changes a stated rule under test (item 4 of that ADR) and narrows, for points and lines, resolution 24(c) of the same ADR, which is the human's of 2026-08-30. It changes what the user is told. It crosses the canvas and App seam. It is over the size threshold of `governance/AUTONOMY.md` §21c.

**Grounds** (ADV-2026-11-18-02 item 2): architecture.

**Base.** The branch is cut from main after pull request 466 is merged. If 466 is not merged when this form is committed, the branch is cut from main then, and takes main in once after 466 is merged, with the narrow read a main-in needs (ADV-2026-12-22-27 item 8). Every symbol below is read again at the base before the first line of code, and again after that main-in. A symbol that changed is recorded in section 10 before the code that depends on it.

## 0. Disclosure

### 0.1 Authority
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- ADV-2026-12-22-12: the behaviour as ruled, the draft's fourteen open points, who words Amendment 5 and the strings, and KNOWN-LIMITATIONS item 60, which waits for the human's word.
- ADV-2026-12-22-27, in `state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-27-several-features-both-form-gates-taken-the-strings-and-amendment-5.md`: the choices between the two form gates' corrections, the fifteen strings, Amendment 5, the texts of the human's, and the branch.
- The human's answers at P2 and T2, in `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md`.
- The human's three design rules, in the directive of 2026-12-17.

### 0.2 Facts, read
- deck's `pickMultipleObjects` draws one picking pass per object found, hides what it found, and restores it afterwards.
- deck runs its own pick for every pointer move, before `onHover`.
- deck listens on the canvas element: `WorkingCanvas` passes `canvas` and no `parent`.
- deck's `click` waits for `dblclick` to fail.
- These were read in deck 9.3.9's installed files, which are not tracked: evidence, not authority.

### 0.3 Facts, from the tester's two pick runs
Evidence, not authority. First run: `state/consults/2026-12-22-the-renderers-repeated-pick-with-the-projects-layers-one-run-tester-report.md`. Second run: `state/consults/2026-12-22-the-renderers-repeated-pick-inside-the-hover-callback-one-run-tester-report.md`.

- First run: every id came back, up to the depth asked, twice in a row; an ordinary pick afterwards was the same; the picture was unchanged. Its depths were 10 and 30.
- One feature with two overlapping parts came back twice under one id.
- With a drawing buffer smaller than the canvas, a line crossing gave one object.
- Second run, inside deck's own hover callback, by real mouse events, with the project's layers: the pick equalled one made outside the callback at 112 of 112 stops, and `onHover` did not fire again because of it. Depth 2 gave the first two objects of depth 21 at 36 of 36 visits.
- Of 25 points at one place, and of 25 parts of one feature, a pick at depth 21 returned 21. That is how more than 20 is told.
- Beside a crossing, at six places 1 to 4 px to its right and 1 to 4 px below it, radius 4 found both lines. Radius 0 found neither. No other side was tried.
- Over an empty place the repeated pick gave an empty list. deck's own hover info there was sometimes a layer with index -1.
- When the pointer left the canvas, `onHover` came once with the position -1, -1. A pick there found nothing.
- deck's own info was filled before `onHover` ran. A double click gave `onClick` one event, of type `dblclick`, with deck's double-click zoom off.
- **Not shown by either run:** a pick through `WorkingCanvas`'s own handlers; decoded files; a moving camera; other window sizes or pixel ratios; a radius other than 0 and 4; any timing.

### 0.4 Hypotheses, not facts
- H1. In the app, through `WorkingCanvas`'s own `onHover` and on decoded files, a repeated pick behaves as in the second run: the same inside deck's hover callback as outside it, and at depth 2 the first two objects of depth 21. The agreement of hover and click rests on it.
- H2. The hover's cost stays within section 7's limit.
- H3. A wheel over the list never reaches deck.
- H4. No existing end-to-end suite needs an edit.

### 0.5 Reuse index
Pasted by the custodian from `reuse.mjs`, byte for byte:

```
$ node tools/reuse.mjs pick multiple objects
No prior art recorded for "pick multiple objects". Research it before planning an implementation.
exit 1
$ node tools/reuse.mjs hover
No prior art recorded for "hover". Research it before planning an implementation.
exit 1
$ node tools/reuse.mjs click menu
No prior art recorded for "click menu". Research it before planning an implementation.
exit 1
$ node tools/reuse.mjs select features
capability: selection-scope-table → QGIS [CONCEPTUAL]   (open, P0)
exit 0
$ node tools/reuse.mjs picking
capability: spatial-index → geo-index [WATCH], rstar [WATCH], FlatGeobuf packed Hilbert R-tree [CONCEPTUAL], static_aabb2d_index [WATCH]   (open, WATCH, closed by measurement)
exit 0
```

## 1. What this piece may and may not claim

**May claim:** the hover says when several features are drawn at the pointer. A click lets the user inspect or select any of up to 20 of them, also where they share the same coordinates and also at a coarse zoom for points and lines.

**May not claim:**
- that every feature of the file at that place is listed: only features drawn now can be;
- that 20 features can always be listed: the limit counts what is drawn, and a feature with several parts drawn there counts once for each;
- anything about speed beyond the figures of section 6;
- anything about macOS or Linux;
- that the keyboard can open the list.

## 2. The change

### 2.1 Interfaces read first, and each seam's product caller

| Seam | Interface the other side has | Product caller |
|---|---|---|
| deck and canvas | `Deck.pickMultipleObjects({x, y, depth, radius?})`, an array of `{layer, index}` | `pickPassAt` in `WorkingCanvas.tsx` |
| canvas and App | `onClickPick(ClickPick)`, `onHover(HoverReadout)` | `handleClickPick`; the map slot of `App.tsx` |
| App and canvas, new | prop `choiceLine: string \| null` | the map slot of `App.tsx`, from `choiceConsequence` |
| click and view | `clickEffect(view, click, endedBy)` | `handleClickPick` |

End-to-end proof from the real shape: `e2e/several-features.mjs`.

### 2.2 New module `canvas/pickedHere.ts`, pure
- `HOVER_PICK_DEPTH = 2`, `PICK_LIST_MAX = 20`, `CLICK_PICK_DEPTH = 21`.
- `PickPass { candidates, atLimit, leftOut }`. `atLimit`: deck returned as many objects as were asked for. `leftOut`: an object belonged to a layer with no resident batch. The pick ended when neither holds.
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended, reached its limit or left something out. When a pass at the hover's depth reached its limit and holds fewer than two ids, it picks again at the click's depth, and that second look is the one the hover answers from. On a polygon open below the pixel rule one object with a resident batch is enough for the refusal: then no ordinal is resolved and no second look is taken. When the limit was reached there and no object had a resident batch, the second look runs there too.
- `hoverAnswer` and `clickAnswer` apply the rule table of section 2.4. The click's `several` carries `complete`, which is true exactly when the pass has neither `atLimit` nor `leftOut`. It is worked out in `clickAnswer` and nowhere else.

### 2.3 By file
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object with a negative index or without a layer is no object, as in today's guard: it is dropped, and it is neither a candidate nor left out. `atLimit` goes by the number of objects deck returned, taken before that drop. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When deck reports the pointer off the canvas (`isPointerOnCanvas` is false), `onHover` runs no pick and the readout clears. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
- `canvas/PickList.tsx`, new: a header, the consequence line, one button per feature.
- `clickPick.ts`: `ClickPick` gains `several` and `too-many`. `several` carries the listed features, `complete` as section 2.2 defines it, and whether 21 distinct ids were found. Each listed feature carries the same pick, bounds, row and filter that a click on it alone gives, built by the same function at the click.
- `pick.ts`: `HoverReadout` gains `several`, `maybe-several` and `too-many`. `PickConfirming.standing` holds any answer.
- `pickResolution.ts`: `answersBelowPickResolution(kind)` is true for points and lines. The camera-change decision takes it as an input. For a polygon open every existing result stands.
- `HoverReadoutView.tsx`: the new sentences. The refusal that says to zoom in is reachable on a polygon open only.
- `clickEffect.ts`: `several` and `too-many` change nothing. `choiceConsequence(view, endedBy)` gives the consequence line, or null once the session ended.
- `FeatureTab.tsx`: three last-click sentences more, for two kinds: `several` with two or more found, `several` with one found, and `too-many`.
- `App.tsx`: the map slot passes `choiceLine`. `handleClickPick` keeps its body.
- `styles.css`: the list is absolutely positioned, lies whole inside the map at every edge and corner, scrolls inside itself and contains its overscroll. `PickList` takes the focus without scrolling anything outside the list.

### 2.4 The rule table
The table "The rule" of the draft this form is cut from (its section 2.1), with the corrections of the two form gates. The rows are read from the top: the first that fits answers.

A pick at a pixel asks deck for at most `depth` objects. It **reached its limit** when deck returned that many. It **left something out** when an object belongs to a layer with no resident batch. It has **ended** when it did neither. **n** is the number of distinct ids among the objects that belong to a resident batch. The hover's column is read on its last look.

| Pick | Hover | Click |
|---|---|---|
| n = 0 | nothing | nothing |
| polygon open, below the pixel rule, n of 1 or more | today's refusal | today's refusal |
| ended, n = 1 | that id | that feature, as today |
| ended, n of 2 to 20 | several, no id | a list of all n, with the number |
| not ended, n of 2 or more, above the rule; also points or lines below the rule when the limit was not reached | several, no id | a list of up to 20; there are more (21 distinct ids), or there may be more (fewer) |
| not ended, n = 1, above the rule; also points or lines below the rule when the limit was not reached | there may be several, no id | a list of the one found; there may be more |
| limit reached, n of 2 or more, points or lines below the rule | several, no id | refused: more than can be listed |
| limit reached, n = 1, points or lines below the rule | refused: more than can be listed | the same refusal |

The re-pick after the camera settles reads the hover's column, with one exception. On a polygon open below the rule it gives today's refusal before any pick, also where nothing lies under the pointer, as today.

One instant is recorded here, and by the worker in the source comment beside the rule. Between a batch leaving the map and the next draw, every object a pick returns can belong to a layer with no resident batch. Then n is 0, and the hover and the click say nothing, as today, also where the limit was reached. Clauses 4 and 5 of Amendment 5 do not name this instant.

### 2.5 The list's life
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. The click's answer is emitted once whether or not the list opens, so a click after the session ended still gets the session-ended answer. A choice emits one `feature` and closes the list. The canvas learns of a change of tool, mode or pin by a changed `choiceLine`. A change that leaves that line the same changes nothing a choice does; the press or the moved focus that made it closes the list. A change of device pixel ratio is seen by a listener of the component's own, not by deck's `onResize`.

Data may leave the map while the list stands. A tile that is dropped or replaced does not close the list. A choice then does what a click made just before would have done, because each item's pick, bounds, row and filter were copied at the click.

It closes on each of these events, copied by script from section 2.5 of the draft:

- a choice;
- Escape;
- a press anywhere outside it. If the press is on the map, the click that follows is a new click;
- focus moving to another control;
- any camera change (`fitToExtent`, Deck's `onViewStateChange`, the deterministic test camera);
- a resize or a change of device pixel ratio;
- a refill or a filter change (`clearAllTiles`, `clearStream`, `resetFitForNewGeneration`);
- a change of tool, mode or pin;
- the end of the session;
- another open, or the map leaving the page.

### 2.6 What changes against earlier forms
- `HOVER-REPICK-PREREGISTRATION.md` D6 and its section 5: on a point or line open the average no longer decides before the pick. On a polygon open it still does: a settle below the rule gives today's refusal also where nothing lies under the pointer, and the first row of section 2.4 does not apply to that settle.
- `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`: the marker may stand beside a sentence without an id. It still never outlives a settle.

### 2.7 The three design rules
| Rule | How it is kept | Test |
|---|---|---|
| An operation says which records it uses, and how many when known | the header gives the number when the pick ended; each button names its one feature; the line above the buttons says what a choice does | SF12, E-SF-SAME-PLACE |
| Scrolling never changes a control that is not open | a wheel over the list scrolls the list only | E-SF-WHEEL |
| Opening a tool never moves the map | the list lies over the map and no camera is written | SF15, E-SF-STILL |

### 2.8 Portability
The code is the same on every platform. The proof is on Windows with WebView2 only.

### 2.9 The strings
The fifteen ruled by ADV-2026-12-22-27 item 5. `<n>` stands for the number of distinct features found.

| # | Where | When | Words |
|---|---|---|---|
| N1 | hover readout | several, no id | Several features are here. |
| N2 | hover readout | there may be several, no id | There may be several features here. |
| N3 | hover readout and last-click line | refused: more than can be listed | Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart. |
| N4 | list header | the pick ended | `<n>` features found here |
| N5 | list header | 21 distinct ids | There are more features here than this list shows. |
| N6 | list header | the pick did not end, fewer than 21 distinct ids | There may be more features here than this list shows. |
| N7 | above the buttons | Navigate, nothing pinned | Choose one to inspect it. |
| N8 | above the buttons | Navigate, pinned | Choose one to show it as the last click. The pinned feature stays inspected. |
| N9 | above the buttons | Select, Add / remove | Choose one to add it to the selection, or to remove it if it is selected. |
| N10 | above the buttons | Select, Replace | Choose one to make it the whole selection. |
| N11 | above the buttons | Select, Add only | Choose one to add it to the selection. |
| N12 | above the buttons | Select, Remove only | Choose one to remove it from the selection. |
| N13 | last-click line | a list of two or more | Last click: several features there. |
| N14 | last-click line | a list of the one found | Last click: there may be several features there. |
| N15 | the list's name for a screen reader | always | Features at this place |

Each button shows the existing `idLine` text, unchanged. The "confirming" marker stands after N1, N2 and N3 as it stands after an id.

Two records are written in the source comment beside the words:
- beside N9 and N11: with a full selection the add is refused by today's notice, so the sentence is then not what happens;
- beside N3: an object whose batch has just left the map still counts toward the 21 until the next draw, so for that instant the refusal can stand where fewer than 21 objects of resident batches are drawn.

## 3. Fixtures

New ignored generators in `kernel/tests/manual_walkthrough_fixtures.rs`, in the pattern of `generate_the_point_pile_fixture`, written to the same generated folder. All coordinates are synthetic, in EPSG:2056.

| File | Contents | Declared outcome |
|---|---|---|
| `points-same-place.parquet` | 6 spread points; ids 11 and 12 at one identical place; 25 points at another identical place | 2 listed; 20 listed and more |
| `points-all-same-place.parquet` | 3 points, all at one place | average spacing 0; 3 listed at every zoom |
| `polygons-overlap.parquet` | two overlapping polygons, one apart, and one feature with two overlapping parts | 2 listed; the last is one feature |
| `line-l1.parquet` (exists) | rows 1 and 3 cross | 2 listed at the crossing |
| three cost files | 1,000,000 points; 100,000 lines of 10 vertices; 100,000 polygons of 10 vertices; each with piles of 1, 2, 5, 20 and 25; the line file (MultiLineString) and the polygon file (MultiPolygon) also with one feature of two overlapping parts and one of 25 | measured only |

The generators encode the identical points from one constant, and assert that the written coordinates are bit-equal.

## 4. Claims, tests and mutations

### 4.1 Claims, each with what falsifies it

| # | Claim | Falsified when |
|---|---|---|
| C1 | A bare id appears, or is acted on without a choice, only when the pick ended | an id shows, or a feature is acted on without a choice, after a pick that did not end |
| C2 | Hover and click agree at one pixel | an id on hover and another answer on click with the same camera and data |
| C3 | One feature with several parts is one feature | it is called several, or listed twice |
| C4 | Up to 20 features at identical coordinates can each be inspected | one cannot be reached |
| C5 | The app gives a number only when the pick ended | a number shows after a pick that did not end |
| C6 | Points and lines answer at a coarse zoom unless the pick reached its limit | a refusal where 20 or fewer objects are drawn there, each from a resident batch |
| C7 | A polygon open below the rule behaves as today | any existing polygon test changes its expected result |
| C8 | A choice does what a click on that feature alone does | the view, the last-click line or the recorded row differs |
| C9 | The list never outlives its open, filter or camera | it stands after any event of section 2.5 |
| C10 | The three design rules hold | a test of section 2.7 is red |
| C11 | No text tells the user to zoom in where zooming cannot help | the zoom-in refusal appears on a point or line open |
| C12 | The hover's cost is within section 7's limit | a p95 above it |

### 4.2 Unit tests

Every mutation is applied once, seen red, and reverted. A `verify-mutation` run is not an observation. The tool also reads this form, so its pass does not show that the comments below exist: the build gate reads them. Beside each test, within 500 characters of its name, the worker writes the comment that `scripts/plan/verify-mutation.mjs` looks for:

```
// RECORDED MUTATION for "<the test's exact name>": <the change, by symbol>.
// OBSERVED AT <commit>: FAILED -- <the assertion's own message>. Reverted after observing.
```

All fail on main today because what they test does not exist, except SF17, which passes there because no list exists.

| Test | File | Case | Mutation that turns it red |
|---|---|---|---|
| `SF1: two features whose pick ended are several, in the pick's own order, and one is one` | `pickedHere.test.ts` | stacks of 1 and 2 | return the first candidate only |
| `SF2: one feature picked twice is one feature, read again at the click's depth before the hover answers` | same | two objects, one id | count objects, not ids |
| `SF3: the hover and the click answer alike at one pixel over every stack of up to 25 objects, on both sides of the pixel rule and for all three kinds` | same | generated stacks, with and without repeated ids | skip the second look |
| `SF4: a polygon open below the pixel rule is the refusal, and no ordinal is resolved` | same | polygon, below, stack of 2 | let polygons answer below the rule |
| `SF5: below the pixel rule a point or line pile whose pick ended is answered, and a click whose pick reached its limit is refused` | same | 20 and 21 objects | refuse by the average for every kind |
| `SF6: above the pixel rule a pick at its limit lists what it found and never says how many there are` | same | 21 ids; 21 objects of 1 id | set `complete` to true |
| `SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended` | same | one of two layers not resident, above the pixel rule and below it on points and lines: there may be more, never the refusal; and, for all three kinds, two left-out objects over a resident one: hover and click alike | count the pick as ended by deck's number alone |
| `SF8: each listed feature carries the pick, bounds, row and filter that a click on it alone gives` | `clickPick.test.ts` | two features whose bounds differ, compared with two single clicks | give every item the first item's bounds |
| `SF9: on a point or line open a camera change labels any standing answer and never refuses by the average` | `pickResolution.test.ts` | id, several, too many; both sides of the rule | ignore the kind input |
| `SF10: every new readout state becomes the session-ended refusal while latched` | `pick.test.ts` | three new states | return the readout unlatched for `several` |
| `SF11: a readout of several features names no id, and the marker stands beside it when labelled` | `HoverReadoutView.test.tsx` | three states, bare and labelled | render `idLine` of a fixed pick after the sentence |
| `SF12: the list says how many features were found only when the pick ended, names one feature on each button, and says what a choice does` | `PickList.test.tsx` | complete, more, may be more, and the list's name N15 in each | always print the number |
| `SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window` | same | a window listener counts keys; Tab is moved by the component's own key handler and goes round the buttons, so a dispatched key shows it | drop `stopPropagation` |
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks; a hover at a negative pixel over a stack calls no pick and emits null; an answer whose only object has index -1 emits null; and an object of index -1 on top of two features still emits several | read deck's own `info.index`; and, applied apart, drop the on-canvas test in `onHover` |
| `SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen` | same | click, then choose the second: the `feature` emitted deep-equals the one a click on it alone emits | call `fitToExtent` on opening; and, applied apart, emit the choice without `bounds` |
| `SF16: the list closes on each event that ends it, and a list closed by one emits nothing` | same | one case per event of section 2.5 but the choice, which SF15 covers; a changed `choiceLine`, the change of device pixel ratio and the unmount included | remove the close in `clearAllTiles` |
| `SF17: a double click on a pile opens no list` | same | `dblclick` event | drop the `dblclick` return in `onClick` |
| `SF18: several features there, or too many, changes nothing in either tool, in any mode, pinned or not, and records no row` | `clickEffect.test.ts` | all combinations | let `several` fall through to `nothing` |
| `SF19: the consequence line says what the next choice does for each tool, mode and pin, and is absent once the session ended` | same | six states, and ended | return the Navigate line for Select |
| `SF20: choosing a listed feature does exactly what a click on it alone does, in Navigate, pinned, and in each Select mode` | `App.selection.test.tsx` | the same view, both ways, compared: `several` and then the `feature`, against the `feature` alone (the file's canvas is a stand-in; SF15 proves what the real one emits) | in `handleClickPick`, return early for the `feature` that follows a `several` |
| `SF21: the last-click line for several features and for too many, word for word` | `FeatureTab.test.tsx` | two kinds, three sentences | return the zoom-in refusal for `too-many` |
| `SF22: a settle over two features emits several, and over none on a point open below the pixel rule clears` | `WorkingCanvas.test.ts` | scheduler harness; and over none on a polygon open below the rule, which gives the refusal as today | test the average before the pick on a point open |

SF8, SF14 and SF15 use decoded batches from `loadBatchFixture`, not hand-made shapes. SF20 does not: its file replaces the canvas by a stand-in.

### 4.3 End-to-end: `frontends/shell/e2e/several-features.mjs`, script `e2e:several-features`

Each step runs at two window sizes, 1280 x 801 and 1600 x 900, and waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio. A step whose buffer does not reach that size within its time limit fails by that name and picks nothing. Each hovers through `hoverIdAfterBarrier`'s leave-and-return pattern, then clicks at the same place without moving.

| Step | Case and assertion | Mutation |
|---|---|---|
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | read deck's own `info.index` in `onHover` |
| E-SF-CROSSING | `line-l1.parquet`: ids 1 and 3, with the pointer about 3 px from both lines, on neither | drop the radius in `pickPassAt` |
| E-SF-POLYGONS | two overlapping polygons listed; the two-part feature gives one id and no list | count objects, not ids |
| E-SF-COARSE | zoomed out below the rule: points and lines still answer; a polygon gives today's refusal | refuse by the average for every kind |
| E-SF-ALL-SAME | the three-point file: listed at the fit view, and after zooming in and out; no text of the page says to zoom in | as E-SF-COARSE |
| E-SF-MORE | 25 in one place, above the rule: 20 listed, "more" said, no number; choosing the last of the 20 inspects that id; below the rule: refused | set `complete` to true |
| E-SF-WHEEL | a wheel over the list of 20: the list's scroll position changes; the camera, the scale bar and every control's value do not | set `pointer-events: none` on the list |
| E-SF-STILL | after a pan and a zoom away from the fitted view, opening the list, in the middle of the map and near its lower right corner: the canvas rectangle, the camera and the scroll position of every panel are unchanged, and the list lies whole inside the map | call `fitToExtent` on opening |
| E-SF-CLOSE | Escape; a press elsewhere; a wheel notch on the map beside the list, with no press; a pan; an applied filter; another open: no list afterwards | remove the close in `onViewStateChange` (seen at the wheel notch) |

E-SF-CROSSING does not start on the crossing itself: in the tester's first run a pick there gave the same answer with and without the radius. In the second run, beside the crossing, only the pick with the radius found the lines.

## 5. Predictions, and what stays unchanged

**Predicted:** every existing unit test passes with only the edits named in part 1.3 of `state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md`. `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.

**Declared unchanged:** the 9 px threshold; both averages; the 4 px line radius; symbol sizes; polygon behaviour below the rule; the session-ended latch; the settle time; the selection's maximum; the picture drawn; every request the page sends.

**Invalidators:** a base, or a main-in, where `pickCandidateAt`, `onHover` or `handleClickPick` no longer has the shape read here; a different deck version.

**The piece stops and goes to the advisor when:** H1 is false; a repeated pick changes the picture or a later pick; hover and click disagree in the app; the hover's cost misses its limit.

## 6. Instruments

**Assertions:** sections 4.2 and 4.3.

**Measurement: the hover's cost.** `node e2e/several-features.mjs --cost`, on the development build (`tauri dev`), which the result names. It is not a figure for the installed app.
- **Timed:** (a) our work in `onHover`, from its entry to the readout's emission; (b) one `deck.pickObject` at the same pixel with the same radius, from its call to its return, made straight after (a) ends and standing for deck's own pick; (c) the click, from the entry of deck's `onClick` to the emission of the `ClickPick`. The hover's figure is a + b. (b) is made only while a cost run asks for it. The times are recorded only under `import.meta.env.DEV` and read through one hook registered with `registerE2eHook`.
- **Data:** the three cost files of section 3, all rows resident and in view, with the resident count and the batch count reported. A polygon file whose view shows every row is below the pixel rule and is refused early, so the polygon file is measured there and again at a camera above the rule, all rows resident and not all in view. The answer each place gave is reported beside its figure. The classes are docs/08's Points, Lines and Polygons. The files are smaller than docs/08's target scales, because the app holds at most 2,000,000 vertices. No docs/08 budget is claimed as met.
- **Places:** piles of 1, 2, 5, 20 and 25; in the line and polygon files the two-part feature, and the feature of 25 parts, where the hover's second look runs to the click's depth; an empty place.
- **Trials:** 20 to warm up, then 200 per place and file, and for the polygon file at each of its two cameras.
- **Reported:** p50, p95 and max of a + b, of b alone, and of c.
- **Where:** a new section of `frontends/shell/RESULTS.md`, written by the tester.

**On a miss of the hover's limit:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.

**On a miss of the click's limit:** the figures are recorded and go to the advisor. By itself it stops nothing (ADV-2026-12-22-12 item 2).

## 7. Declared values and ceilings

| Value | Declared | Reason |
|---|---|---|
| `HOVER_PICK_DEPTH` | 2 | tells one from several |
| `PICK_LIST_MAX` | 20 | readable at one place; not measured |
| `CLICK_PICK_DEPTH` | 21 | one past the list |
| Hover cost, a + b | 16.7 ms at p95, every file and place | one refresh at 60 Hz (docs/08's frame budget) |
| Click cost | 100 ms at p95 | this form's own; docs/08 has no figure |

**Budget, changed lines (insertions plus deletions)**

| Product file | Lines | Test file | Lines |
|---|---|---|---|
| `canvas/pickedHere.ts` | 120 | `canvas/pickedHere.test.ts` | 170 |
| `canvas/PickList.tsx` | 130 | `canvas/PickList.test.tsx` | 130 |
| `canvas/WorkingCanvas.tsx` | 130 | `canvas/WorkingCanvas.wiring.test.tsx` | 190 |
| `feature/clickEffect.ts` | 45 | `canvas/WorkingCanvas.test.ts` | 65 |
| `canvas/pickResolution.ts` | 45 | `canvas/clickPick.test.ts` | 90 |
| `styles.css` | 40 | `canvas/pickResolution.test.ts` | 45 |
| `canvas/pick.ts` | 35 | `canvas/HoverReadoutView.test.tsx` | 40 |
| `canvas/clickPick.ts` | 35 | `canvas/pick.test.ts` | 20 |
| `canvas/HoverReadoutView.tsx` | 35 | `feature/clickEffect.test.ts` | 70 |
| `App.tsx` | 13 | `feature/FeatureTab.test.tsx` | 20 |
| `feature/FeatureTab.tsx` | 12 | `App.selection.test.tsx` | 90 |
| | | `App.attributes.test.tsx`, `App.table.test.tsx` | 10 |
| | | `e2e/several-features.mjs`, `package.json`, `e2e/README.md` | 450 |
| | | `kernel/tests/manual_walkthrough_fixtures.rs` | 140 |
| **Sum** | **640** | **Sum** | **1,530** |

An overrun of more than 15 per cent on either sum is a class 8 row in section 10. This section is not edited.

**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.

**Out of scope:** the line width control; a click in Navigate that shows nothing readable while the Inspector is closed; polygons below the pixel rule; opening the list by keyboard; the exported viewer; a change to deck, the wire, the kernel's code or `capabilities/`.

### 7.1 Documents this piece changes or owes
- KNOWN-LIMITATIONS items **36**, **38** and **52**, and one new item at the next free number for the limits, what they count, the features that are not drawn, the keyboard, and a pick made while the drawing buffer is smaller than the map, which can miss a feature. Each changed sentence is in the scope above.
- KNOWN-LIMITATIONS item **60** is the human's wording. The worker does not touch it. Its last sentence, on items 36 and 38, becomes untrue with this piece. The replacement is the draft ADV-2026-12-22-28 for the human, and the merge waits for their word on it (ADV-2026-12-22-27 item 7).
- The "confirming" marker is the human's wording. This piece shows it after N1, N2 and N3, which name no id, and the worker builds it so. That is in the same draft, and the merge waits for the human's word on it. If they refuse it, the marker is taken off those three sentences by a small change before the merge.
- ADR-028 takes **Amendment 5**. Its text is ruled by ADV-2026-12-22-27 item 6: the text between the fence lines under "Proposed words for Amendment 5" in `state/consults/gates/2026-12-22-several-features-under-the-pointer-form-gate-architect.md`, 3851 bytes, sha256 82bcd73ebe3e188faf0e6251e2666ffb26e700120fa914a965af00ba4e042e9a. In its heading the date is 2026-12-22 and the status is: Accepted by the advisor's ruling ADV-2026-12-22-27 under the delegation of 2026-11-13. It is appended in this piece's own pull request. The build gates check each clause against the code, and a clause found untrue goes to the advisor before the merge.
- Walkthrough rows **P2** and **T2** get dated notes. A new **Part AM**, or the next free letter at the base, covers: hover on a pile, the list, each choice, the wheel, a coarse zoom, identical coordinates, more than 20.
- Row T3 (one feature, two parts) must stay true.
- Items 35 and 37 are read and stay.
- `QUICKSTART.md`, "Look at it": the sentence on hovering and zooming out becomes untrue for points and lines. It is a document sentence, and the worker corrects it for points and lines (ADV-2026-12-22-27 item 2).

## 8. Block on sight
1. A bare id after a pick that did not end.
2. The hover reading deck's own `info.index` or `info.layer`.
3. A second way to pick, beside `pickPassAt`, the one measuring call of section 6 excepted.
4. A number of features stated after a pick that did not end.
5. A screen pixel passed to App.
6. Text in a canvas file that says what a choice does; that sentence is App's.
7. A list standing after a camera change, a refill or an open.
8. A choice handled by anything but `handleClickPick`.
9. An existing polygon expectation changed.
10. A pick on a timer, the settle re-pick excepted, or on every frame of a pan.
11. A speed claim outside section 6.
12. A new prop, export or hook without a product caller, the one measuring hook excepted.
13. A string that differs from the table of section 2.9.
14. A change to KNOWN-LIMITATIONS item 60, or to any other text that is the human's wording, without their word.

## 9. Gates, runs and closing

**Four gates.** Before code: reviewer and architect on this form, closed by the reviewer's narrow read of their joined corrections (ADV-2026-12-22-27 item 4). After code: reviewer and architect on the build. No code before that narrow read passes. The advisor has ruled ADR-028 Amendment 5 and the strings. The merge waits for the human's word on KNOWN-LIMITATIONS item 60 and on every text of theirs that this piece changes or shows differently (the draft ADV-2026-12-22-28).

**Before the worker's commit:** `npm run typecheck`; `npm test`; every new fixture generator of section 3, the three cost files included (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture <names>`); every mutation seen red; `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation`.

**First of all, before the rest of the code:** H1, by the hover half of E-SF-SAME-PLACE through the real `onHover`. The list half follows when the list exists.

**After the commit, by the tester, at port 5180 with CDP port 9223, nothing else on either:** `e2e:several-features` twice; `e2e:selection`; `e2e:regression`; `e2e:attributes`; then the cost run, alone on the machine. The audit log goes under the run folder.

**The node `zoom-in-refusal-where-every-point-lies-at-the-same-coordinates` closes with this piece when both build gates see:** E-SF-ALL-SAME green at both window sizes; SF5 green; SF21's wording for too many without a bare instruction to zoom in; and no path from a point or line open to `HOVER_BELOW_RESOLUTION_TEXT`.

## 10. Amendments
None yet.

### Amendment 1, 2026-12-22 (words only, written before any outcome of the build was reported)

- **What it corrects.** ADV-2026-12-22-34 (`state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-34-several-features-amendment-5-of-adr-028-with-the-reviewers-clauses-4-and-5.md`) gives Amendment 5 of ADR-028 again, with clauses 4 and 5 in the reviewer's words and with the date and the status written in. It replaces the text and the status that §7.1 pins.
- **What holds now.** The amendment this piece appends is the fence of ADV-2026-12-22-34 item 2: 4074 bytes, sha256 2e8af781d150e4d413dc1ec9330de00e1e663786603817de33b9e6c2455e0751, with the heading and the status inside it. The rest of that line of §7.1 stands: it is appended in this piece's own pull request, and both build gates check each clause against the code.
- **One sentence goes.** In §2.4, the paragraph on the instant between a batch leaving the map and the next draw: its last sentence, that clauses 4 and 5 do not name this instant. With the new words they cover it. The rest of the paragraph stands, and so does the record the worker makes of the instant in the source comment beside the rule.
- **What does not change.** No claim, no rule of the table, no string, no test, no mutation and no budget. No gate reads this again (item 3 of the ruling).

### Amendment 2, 2026-12-22 (class 1, made after a result was seen)

- **The result.** Stage B's worker ran the new suite at both window sizes. The step E-SF-WHEEL as registered stopped at its own precondition at both: the list of twenty is lower than the map there, so it has nothing to scroll. Sixteen of the eighteen step runs passed (`state/consults/gates/2026-12-22-several-features-build-stage-b-worker-report.md`). The fault is in the row's sizes and not in the product.
- **The ruling.** ADV-2026-12-22-43 (`state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-43-several-features-stage-b-the-wheel-step-at-three-sizes.md`). The registered row of §4.3 stands unedited; what follows stands beside it and holds for the build.
- **The step runs at three sizes:** 1280 x 801 and 1600 x 900 as before, and 1280 x 600, where the map is lower than the list.
  - At 1280 x 600 the row's words as registered hold: the list's scroll position changes; the camera, the scale bar and every control's value do not. The step fails by name if the list does not scroll there.
  - At 1280 x 801 and 1600 x 900: a wheel over a list with nothing to scroll leaves the camera, the scale bar and every control's value as they are.
- **Its mutation,** `pointer-events: none` on the list, turns the step red at all three sizes.
- **Nineteen step runs, not eighteen.** No other row, no product line, no string, no claim and no budget changes.
- **The gates.** Both build gates read this amendment and say whether the three-size step holds the human's second rule of 2026-12-17 at least as well as the registered row did. They also say whether any line over a row of §7 is outside what this form describes; the overrun is recorded as class 8 in the closing amendment.

### Amendment 3, 2026-12-23 (class 1, made after a result was seen)

- **The result.** The cost run of section 6 stopped after nine of its 22 places. At all nine the hover's a + b and the click missed their limits, and b alone was over the hover's limit: `state/consults/gates/2026-12-22-several-features-the-suites-and-the-cost-run-tester-report.md`. **Hypothesis H2 is shown false.**
- **What the rows are.** `runCost` aimed every place of the camera "all in view" at the centre of the file, by a wrong argument to `cameraAt`. The nine rows are nine readings of one dense place. They go into `frontends/shell/RESULTS.md` as nine readings of one dense place, their place names marked void, the six that did not hold every row marked so, with one sentence on why. That H2 is false stands on the three that held every row.
- **The rulings.** ADV-2026-12-23-05, and ADV-2026-12-23-10 on the paper `state/consults/gates/2026-12-23-several-features-after-the-cost-run-the-paper-on-the-pick-and-the-forms-amendment-architect.md`. No code of this amendment is written before that second ruling. ADV-2026-12-23-12 and ADV-2026-12-23-15 settle what the narrow read of this text and the two answers on the release of a click left open. Sections 0 to 9 are not edited; where this amendment differs, it holds.

**A. The change**
1. `canvas/pickReach.ts`, new, pure. `drawnReachPx` gives how far a kind is drawn from its coordinates, taking the outline width of a point and the width of a line as arguments, plus the pick radius and a margin of 2 px. `mayLieAt` says whether a batch's box, widened by that reach at the current zoom, holds a place.
2. `WorkingCanvas.tsx`, the prop `layerFilter`, given once at construction. When the map is drawn, every layer passes. In a picking pass a layer passes when `mayLieAt` holds for its batch, or when it has no resident batch. The place is, in a pick of ours, the pixel `pickPassAt` was asked for, and in deck's own pick the pixel of item 3. While a button is down, a pick that `pickPassAt` did not ask for draws no layer. A batch's box is `extentOfBatch`, kept per batch.
3. `WorkingCanvas.tsx`, a passive `pointermove` listener on the canvas, beside the `pointerdown` one. It keeps the pointer's screen pixel and nothing else.
4. `WorkingCanvas.tsx`, `onHover` makes no pick. It captures the pixel, keeps or clears the standing answer by item 5, and arms the existing settle timer. The settle makes the one look, through `pickPassAt`, `readPick` and `hoverAnswer`, unchanged. The value of `HOVER_REPICK_SETTLE_MS` does not change; its comment says that it now also bounds pointer moves.
5. `pickResolution.ts`, `standingAfterMove`, pure. While the pointer moves, a standing id stays, with the "confirming" marker, when deck's own pick still finds that id on top. A standing sentence without an id stays, with the marker, when deck's own pick finds anything. Otherwise the readout clears. A standing refusal of a polygon open below the pixel rule clears. It never makes an answer.
6. The settle scheduler is told whether a pointer move or a camera change armed it. After a pointer move the first row of section 2.4 applies to a polygon open too: nothing under the pointer says nothing. The exception of section 2.4 stays for a camera change. If both armed it, the camera's rule holds. The release of a click counts as a pointer's move here. The trace line of a settle says `camera-settle-repick` only when a camera change armed it.
7. `pickedHere.ts`, `readPick`: on a polygon open below the pixel rule the first look asks for one object. If that object is left out, it looks again at the click's depth.
8. The measuring call `deck.pickObject` in `onHover` goes. The development hook reports, for the last look, its passes and the layers drawn, and can let every layer through.
9. `WorkingCanvas.tsx`, the release of a button. A press counts here as a click when it began on the canvas, was released on it by `pointerup`, and saw no camera change while the button was down. That is wider than the renderer's click: a long press, and a drag with the right button or a modifier key, which does not move the map, count too. The release of such a press stores the pixel of that `pointerup`, as `tapPixel` gives it, and arms the settle as a pointer's rest. It makes no pick and clears no answer. After every other release the stored pixel is dropped, as before, and nothing is armed: a drag that moved the map, a release off the canvas or on something that lies over it, a press that began elsewhere, a choice in the list among them, and a `pointercancel`. The source comment says that a click made while the map still moves, as in the zoom of a double click, arms nothing.

**B. What the user sees.** The hover answers when the pointer rests, also after a click. After a drag of the map it answers once the pointer has moved again, as before. While it moves, the last answer stands only with the marker. No string of section 2.9 changes. The marker is the human's wording and is now also shown while the pointer moves, so section 9's wait for their word covers this too. The advisor puts it to them in one draft, in place of ADV-2026-12-22-28, once both build gates have read the built behaviour (ADV-2026-12-23-10 item 2).

**C. Declared values, in place of the last two rows of section 7's table**

| Value | Declared | Reason |
|---|---|---|
| A moving pointer: gaps between frames | p50 at most half a refresh above main's, p95 at most one refresh above main's, at the same place in the same turn | not slower than main; gaps come in whole refreshes |
| A look at rest answered by its first look | 50 ms at p95 | this form's own, three refreshes at 60 Hz |
| A look at rest that needs the second look | 100 ms at p95 | up to 23 passes, only where one id reaches the limit |
| A click, every answer | 100 ms at p95 | as declared before |

Each is the longest gap between two frames of the page, taken by the harness. What main costs is measured first, by the same file, and recorded as main's. The limit of 16.7 ms goes with hypothesis H2, as a recorded result and not as a tuning: it was declared without knowing what main costs. No docs/08 budget is claimed as met.

**D. Claims.** C12 is withdrawn. Added:

| # | Claim | Falsified when |
|---|---|---|
| C12a | Every limit of part C is held | a figure over its limit, on a row with every row held |
| C13 | Drawing only the batches at the pointer changes no answer | a place where the answer differs with every layer drawn |
| C14 | While the pointer moves the canvas makes no pick of its own and shows no bare id | a call of `pickPassAt`, or an id without the marker, between a move and its settle |

**E. Tests.** SF14 changes: each answer is read after the settle, and before it `pickMultipleObjects` was not called and nothing but an empty readout was given. Its two mutations become: `onHover` gives the id of deck's own `info`; applied apart, drop every on-canvas test between `onHover` and the pick. The mutation of E-SF-SAME-PLACE becomes: the settle gives the first feature its look read, in place of `hoverAnswer`. Each is seen red again. SF4 also asserts that one object was asked for. Added, each with its mutation, recorded as section 4.2 has it:

| Test | File | Mutation that turns it red |
|---|---|---|
| `SF23: a look draws only the batches whose widened box holds the pointer, and every layer with no resident batch` | `WorkingCanvas.wiring.test.tsx` | let every layer through; applied apart, drop a layer with no resident batch; applied apart, give the reach an outline width of 0; applied apart, judge a pick of ours at the last `pointermove` pixel |
| `SF24: drawing the map lets every layer through, and a pick that is not ours draws none while a button is down` | same | drop the test for a picking pass; applied apart, drop the test for the button |
| `SF25: the widened box never leaves out a batch drawn at the pointer, for points with an outline, for lines and for polygons, at a coarse and a fine zoom` | `pickReach.test.ts` | take the reach as 0 |
| `SF26: a moving pointer makes no pick of ours, and one settle after it stops answers once` | `WorkingCanvas.wiring.test.tsx` | make the look in `onHover` |
| `SF27: while the pointer moves an answer stands only with the marker, and only while what it named is still on top` | `pickResolution.test.ts` | return the standing answer without the marker; applied apart, keep it whatever is on top; applied apart, keep a standing refusal |
| `SF28: a pointer that rests over nothing on a polygon open below the pixel rule says nothing, and a camera that settles there refuses as before` | `WorkingCanvas.test.ts`, and the mounted canvas in `WorkingCanvas.wiring.test.tsx`, with the case where both armed it | treat the rest as a camera's settle; applied apart, arm in `onHover` as a camera change does |
| `SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out` | `pickedHere.test.ts` | ask at the depth given |
| `SF30: the release of a click arms one look at its own pixel, and no other release arms one`; the renderer's click is called after the settle, the real order, and once before it | `WorkingCanvas.wiring.test.tsx` | drop the arming at the release |

End to end, in `e2e/several-features.mjs`: E-SF-MOVE at 1280 x 801 and 1600 x 900: on a large polygon the id stays with the marker during small moves, is bare at rest, and is gone once the pointer has moved off (mutation: return the standing answer without the marker). The moves come closer together than the settle time, and the page itself records each state of the readout between them. E-SF-DRAWN at 1280 x 801, on `points-cost-1m.parquet`: at the pile of 2 and at the centre of the grid a look draws fewer layers than the map holds, and gives the same answer as with every layer drawn (mutation: let every layer through). Twenty-two step runs, not nineteen.

**F. The next run, in place of section 6's measurement**
1. The cost files are unchanged. `runCost` aims at the pile.
2. One camera that holds the whole file, its zoom worked out from the canvas; the pointer moves, the camera does not. Polygons also at zoom 1, centred on each place. The run stops if a pile lies less than 20 px from the grid.
3. A row is timed only when the features held equal the rows of the file, within 120 s, and only when the place gives its declared answer. Otherwise it is printed as not measured, with the reason, and the run ends red. The answers are those of section 6 of the paper. On main the answer is recorded and not checked.
4. Places: points and lines, the piles of 1, 2, 20 and 25, an empty place and the centre of the grid; lines also the features of two and of 25 parts; polygons whole, the pile of 20, the centre of the grid and an empty place; polygons at zoom 1, the piles of 1, 20 and 25, the feature of 25 parts and an empty place. The pile of 5 is dropped. On polygons whole, the camera is moved by less than one pixel so that the pile of 20 lies on a pixel's centre, and the centre of the grid is the polygon nearest to it that covers a pixel's centre; the harness works both out from the coordinates of the file. This moves a declared place by a few pixels (ADV-2026-12-23-12 item 2); it was written before any figure of the new run.
5. At each place: the answer with the filter and with every layer drawn; a path of 200 moves; 10 to warm up and 100 rests; 10 to warm up and 100 clicks. The look that a click's release arms runs before the click's answer, because the renderer waits for a second press before it reports a click. The click's longest gap is taken from the end of that look, which the development hook shows, to the frame that shows the answer.
6. Reported for each place: p50, p95 and max of each figure; the passes; the layers drawn against the batches held; the rows held.
7. A wait of 30 s for one rest or click; two hours for each build; a log of at most 20 MB. The run stops if 60 idle frames show a p95 over two refreshes.
8. Main first, at the commit the piece was last merged with, with this one e2e file and the three cost files copied in and no product file changed. Main has no `severalFeaturesCost`: there the passes, the layers and the answer with every layer drawn are printed as not reported. Then the piece. Both development builds, in one hold where nothing else waits for the machine in that time; otherwise in two holds on one day, with main's moving series repeated at the start of the second. The comparison with main is made only within one hold.

**G. Stops, each to the advisor, with nothing tuned**
1. Before the rest of the code: the worker reads deck's picking pass and shows by a run that `layerFilter` is asked in it and that a layer it refuses is not drawn. If not, the piece stops.
2. The answer differs with every layer drawn: stop. The comparison is made only while at most 255 batches are held, the most deck tells apart in one pass; above that it is printed as not made.
3. A moving pointer over its limit, or a look at rest over its limit: stop.
4. A click over its limit where the answer is nothing, one feature or a refusal: stop, and the piece is not merged. Prepared for that case and not built: a count, before any pick, of the objects certain to be drawn at the place.
5. A click over its limit only where a list opens: recorded, to the advisor, and by itself it stops nothing.
6. A row not measured: no figure of it is used. The run is not repeated without the advisor's word.

**H. Section 8, three exceptions.** Sight 2: `standingAfterMove` may read what deck's own pick found, to keep or clear a labelled answer and never to make one. Sight 3: the exception for the measuring call is gone. Sight 10: the one settle timer is now armed by a pointer move and by the release of a click as well. `HOVER-REPICK-PREREGISTRATION.md` section 12 Amendment 3, by which a release drops the stored pixel, holds for every release but a click's. C7 and sight 9 hold for the answer a polygon open gives; that the hover gives it at rest is this amendment's change. The cases of `WorkingCanvas.test.ts` that say a real `onHover` cancels the pending pick are reworded: it arms the settle anew.

**I. Lines.** About 175 product lines and about 460 test lines more. At the head of the build gate the sums were 740 and 1,678 against 640 and 1,530, so about 915 and 2,140 are expected. That is over section 7. The final count is a class 8 row in the closing amendment, and section 7 is not edited.

**J. Documents.** Amendment 5 of ADR-028 is now the fence of ADV-2026-12-23-15 item 3: 4574 bytes, sha256 7b2826caf2f094ca7f8e55b42b6d9f9ad7cc4c1fe59fa826c248acd70b042931. It replaces the text that Amendment 1 names. The piece's own item of KNOWN-LIMITATIONS, which takes the next free number when the branch last takes main in, `PICKING.md`, `QUICKSTART.md` and the walkthrough part say that a hover answers when the pointer rests and after a click, and after a drag of the map once the pointer has moved again. The advisor fences the limitation texts after the build gates (ADV-2026-12-23-10 item 8).

**K. Not changed.** The rule table's answers, the depths 2 and 21, the list of 20, the 9 px threshold, both averages, the 4 px radius, the settle time, the fifteen strings, the list and its life, what a choice does, the fixtures, the picture drawn, every request the page sends.

**L. Gates.** Both build gates read the piece at its new head, with this amendment. The suites of section 9 run again, with `e2e:table`, `e2e:command-bar`, `e2e:wide-decimal` and `e2e:source-changed` added. If a script has another name, the worker names it in the report. Case (v) of K6 in `e2e/regression.mjs` can still pass, but the move that starts its drag now clears the refusal it needs, so its mutation is no longer seen there. SF30 takes that edge over: a refusal stands, a drag, a camera change, no look; and the mutation of case (v), keep the stored pixel after a drag, is seen red on SF30.

### Amendment 4, 2026-12-23 (class 1, made after a result was seen; section B is written before any figure of its cells exists)

- **The rulings.** ADV-2026-12-23-30 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-30-several-features-the-stop-of-the-second-cost-run.md`) and ADV-2026-12-23-34 (`state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-34-several-features-the-fenced-words-and-one-more-timed-run.md`), each the advisor's under the delegation of 2026-11-13. Sections 0 to 9 and Amendments 1 to 3 are not edited; where this amendment differs, it holds.

**A. The stop met, and what follows**
1. The second cost run, on the piece at 310d1cf22a5f310fcb3bf29e8b4c45ac91c18957, measured all 22 places. At one of them the click missed its limit: `lines-cost-100k.parquet`, the whole file in view, the centre of the grid, p95 100.1 ms against 100 ms, with the refusal for too many as its answer. That is part G item 4. The record: `state/consults/gates/2026-12-23-several-features-the-second-cost-run-main-and-the-piece-tester-report.md`.
2. **Claim C12a is falsified, at one row of 22.** Every other limit of part C held at every place, and no row is unmeasured. The figure stays; no run replaces it; no limit changes.
3. **The count before a pick is not built.** At the centre of the grid only about 9 lines are certain to be drawn at the place, so the full depth would still be paid there, and the row that missed is that row. It stays prepared and unbuilt.
4. **The merge waits for the human's word on the miss,** put to them once, in the draft that takes the place of ADV-2026-12-22-28.
5. Both build gates ended PASS WITH NOTES at 2fe54649896ad26a4d18b0f813111ca0a40fb762. Neither lifts item 1.

**B. One more timed run, before the human is asked**
1. **Why.** The architect predicts, by reading, that three kinds of place cost more than any place measured: a file whose rows lie in no order of place, a file of long lines, and dense points where many boxes meet. The three cost files are the best case, since their rows lie in the order of their place. No figure is predicted, only that they cost more.
2. **Three files,** each from an ignored generator beside the others in `kernel/tests/manual_walkthrough_fixtures.rs`. Each order and each place comes from a generator of numbers with a seed written in the code.
   - `lines-cost-shuffled-100k.parquet`: the rows of `lines-cost-100k.parquet`, all of them and no other, in one random order.
   - `points-cost-shuffled-1m.parquet`: the rows of `points-cost-1m.parquet`, the same way.
   - `lines-long-20k.parquet`: 20,000 lines of 50 vertices. The extent is a square of 9,000 m from the same corner as the others. Each line runs over 900 m, its middle at a random place and its course in a random direction, so that it lies whole inside the extent. The rows are written in the order in which they are made.
3. **Seven places,** each with the whole file in view. The declared answers are those of the same places in the ordered files.

| File | Place | Hover | Click |
|---|---|---|---|
| `lines-cost-shuffled-100k.parquet` | the pile of 25 | several | too many |
| the same | an empty place | nothing | nothing |
| the same | the centre of the grid | several | recorded, not declared |
| `points-cost-shuffled-1m.parquet` | the pile of 25 | several | too many |
| the same | an empty place | nothing | nothing |
| the same | the centre of the grid | several | too many |
| `lines-long-20k.parquet` | the centre of the extent | recorded, not declared | recorded, not declared |

4. **At each place** the run is part F item 5's, with part F items 3, 6 and 7 as they stand. The answer with every layer drawn is compared only while at most 255 batches are held (part G item 2). Main runs first, at b5c0c7c9dab386e415b81835494516b2bfee50f4, the commit of the second cost run, and then the piece; in one hold if the machine allows it, and otherwise as part F item 8 says.
5. **The limits of part C are printed as marks and not as stops.** C12a is not widened to these cells. Part G items 1, 2 and 6 hold for them: a different answer with every layer drawn is still a stop, and a row that is not measured has no outcome and goes to the advisor.
6. **Decided now, before any figure.** If on the piece a click's p95 is above 200 ms at any of the seven places, or a look at rest is over its limit of part C, or the moving pointer is over its limit against main, the human is not asked about the miss: the architect first names a repair, by a probe, and it goes to the advisor. Otherwise the draft goes to the human with these figures beside the miss.
7. **The record** goes into `frontends/shell/RESULTS.md`, in a part of its own beside the second run, with the limit lines as marks.

**C. Words.** The advisor fences in ADV-2026-12-23-34 the sentences of items 36, 38 and 52, those of the piece's own item but one, the QUICKSTART clause, the sentence of the picking note, Part AM and its two dated notes, and nine additions or corrections to the results section, with no figure changed. Part J of Amendment 3 gives way to that ruling where it says when a hover answers. Two source comments are corrected without a fence. Amendment 5 of ADR-028, the sentence on what a refused click can cost and item 60 wait for the run of section B and one later ruling.

**D. What does not change.** No product line but the two comments; no rule, no string, no claim but C12a's outcome, no limit, no mutation.

**E. Lines and gates.** The generators and the harness's places come on top of the count of Amendment 3 part I and are in the class 8 row of the closing amendment; section 7 is not edited. After the run and the later ruling the branch takes main in, and both gates read the final head narrowly, each with a verdict at that head.

### Amendment 5, 2026-12-24 (class 1, made after a result was seen; part H is written before any figure of its file exists)

- **The rulings.** ADV-2026-12-24-04 and ADV-2026-12-24-12, the advisor's under the delegation of 2026-11-13. Sections 0 to 9 and Amendments 1 to 4 are not edited; where this amendment differs, it holds. No code of it is written before it is committed.

**A. What was seen, and what it decides**
1. The probe at a484029dbf00d54b7d7d52f82f40ec031638aec3: `state/consults/2026-12-24-several-features-the-parts-at-the-pointer-a-probe-tester-report.md`. At the seven places of Amendment 4 a look drew either whole batches or only the parts at the pointer. The answers were equal at all 14 comparisons. The click's p95 with parts was at most 33.5 ms at every place; with batches it was 249.9, 383.2 and 849.9 ms at the three dense line places.
2. **No place was made worse.** The six cells of the two empty places and of the pile of points differ by at most 0.3 ms at p95, now to one side and now to the other, where one frame is 16.7 ms. It is not claimed that every place is better.
3. **The look at rest at the long lines is recorded at p95 50.1 ms against the declared 50.** The limit does not move and the figure is not called met. The probe's hypothesis H3 is falsified there.
4. Decided: the probe's line 6, the repair is built. **The figures of record are the rerun's (part I), not the probe's.**

**B. The change**
1. `canvas/pickParts.ts`, new, pure: `partsAt(batch, kind, reachPx, pixelsPerWorldUnit, x, y)` gives, rising, the ordinals of the batch's parts whose box, widened by the reach, holds the place, by `mayLieAt`. A part counts as `partToRow` counts it: one per point, per LineString row, and per linestring of a MultiLineString row. A point's box is its coordinate. A line's box is that of all its vertices, in f64 from the authoritative coordinates, worked out at the first look that needs the batch and kept per batch in a `WeakMap`.
2. The reach is `drawnReachPx`, unchanged: half a line's width or a point's radius, a point's whole outline width, the pick radius, the margin. The four widths come from one function in `WorkingCanvas.tsx`, `drawnWidthsNow`, which `layerMayDrawAt` and `pickPassAt` both call. The casing of a line is not pickable and not counted.
3. `buildLayers.ts`: `PICK_PARTS_ID` is `pick-parts`. `pickPartsLayer(kind, data, draw, onError)` gives one `PathLayer` or `ScatterplotLayer`. Width, radius, outline, units and rounding come from one function per kind, spread into this layer and into the pickable layer of `buildLayers`; no such value is written twice. Its colour is the constant `draw.fillColor`, which carries the style's one opacity, as every category's colour does. Its data are the very positions of `pathsForBatch` and `pointsForBatch`, which are exported (ADR-010 rule 3).
4. `WorkingCanvas.tsx`, `pickPassAt`, on points and lines, unless the development hook lets every layer through, in this order:
   a. Read `needsUpdate` and `updateLayers` on deck's `layerManager`. One missing or not a function: whole batches (**third fallback**).
   b. `needsUpdate()` is truthy, or the camera or the canvas is missing: whole batches (**first fallback**). A map still being filled can meet this; the answer is then as slow as before, and right.
   c. Read whether a redraw is due: `deck.needsRedraw({ clearRedrawFlags: false })`.
   d. Go through `deck.props.layers` in its order. For each layer with a resident batch for which `layerMayDrawAt` holds, take `partsAt`; each ordinal gives a row `{ batch, gpuOrdinal }` of the table and its position data. The table is therefore in the order the map draws.
   e. `checkPickCeiling(table.length)`.
   f. `deck.setProps({ layers })` with the present layers less any `pick-parts`, then the new small layer; then `updateLayers()`.
   g. The small layer's `onError` was called, or `needsUpdate()` is still truthy: whole batches (**second fallback**). That `onError` writes `deckgl-error` to the session log and returns true, so the look goes on. If it is called while deck picks, which is where deck reports a layer it could not draw, that pick's answer is thrown away, the table is dropped, and the pick is made once more with whole batches.
   h. Otherwise the table is set and deck's pick made. An object of `pick-parts` is `table[info.index]`; every other object is treated as before. The table is dropped in the same `finally` as the pixel. On every way out after (f), the second fallback among them: if no redraw was due at (c), `deck.needsRedraw({ clearRedrawFlags: true })` clears the flags this look set; if one was due, nothing is cleared.
5. `layerFilter`: `pick-parts` passes only in a pick of ours with a table, and otherwise is refused before the counters. The map's own drawing lets every other layer through. In a pick of ours with a table, beside the small layer only layers with no resident batch pass. Every other case is as today, but for part E.
6. `leftOut` keeps its meaning: an object of a layer with no resident batch. The passes are counted as before, one for each object found and one that finds none; the layers drawn are now one in each pass, plus any left-out layer. Such a layer is held only between the loss of its batch and the next drawing. It then lies under the small layer, so which objects come first can differ for that moment; the pass still does not count as ended.
7. **An empty place:** an empty table, one pass, nothing. **Parts of several streams' or tiles' layers:** one table over all of them; a canvas shows one file and one kind. **A file replaced or a tile let go:** the table is made, used and dropped inside one synchronous call, so nothing can change between the look and its result. A change already given to deck and not yet taken up is the first fallback. The entries of an open list are copies, as section 2.5 has it.
8. **Polygons keep today's path whole.**

**C. The library's internal**
1. Read in `@deck.gl/core` 9.3.9: `Deck.layerManager` (`dist/lib/deck.js`), and `LayerManager.needsUpdate` and `updateLayers` (`dist/lib/layer-manager.js`). Version and names stand in the source at the one place of use, `pickPassAt`. The product uses no other internal. The development-only `capturePixels` already calls `updateLayers`; it stays, and its comment is corrected (part K).
2. **What it does to the drawn layers.** `updateLayers` hands the new list to `setLayers`, which matches layers by id. A drawn layer is in both lists as the same object: `Layer._transferState` returns at once, and `Layer._update` does nothing when the layer has no change of its own. Nothing of it is uploaded again. Only the small layer is started or takes new data.
3. **Why no redraw follows.** The update marks the map as due for a redraw. The look clears that mark, and only when none stood before it. The probe counted no map redraw over 4,242 pick records. If a redraw comes for another reason, the filter keeps the small layer out of the picture.
4. The five terms of ADV-2026-12-24-04 item 3 hold. SF35 is its third. A changed version, dependency or lockfile is the human's.

**D. The probe's lines (section 11 of its report)**

| Departure | In the repair |
|---|---|
| 1, types and casts | one typed cast, at the place of use |
| 2, constant colour, same widths | kept; both layers now take the widths from one function |
| 3, redraw flag read before, cleared after | kept; its timing goes |
| 4, fallback conditions | kept; "the layer is held" becomes B.4 (g), because the library also holds a layer that failed to start |
| 5, redraws counted in `layerFilter`; `pick-parts` tested first | the count goes; the test first is kept |
| 6, 7, 8, 12: accounting per pick, hook commands, redraw count, its reset | measuring only, go |
| 9, harness arms and per-pick records | measuring only, go |
| 10, 11, 13 to 17, how the run was made | no line of the product |

**E. The look at the long lines**
1. **Where the time goes.** Not in the look: preparing it took 1.5 ms at the median and 2.2 at p95, its two passes 4.9 and 5.6. The figure runs from the pointer's arrival, and on arrival deck makes a pick of its own, which still draws the whole batches at the place, 538,800 vertices in one pass. In the other arm two such passes took 88.9 ms at the median and twenty-one took 707.0, so one is between about 34 and 44 ms, by calculation; it was not measured alone. That is consistent with the three frames of 50.0 and 50.1, and with the moving pointer's 33.3 ms in both arms.
2. **The change, part of the repair.** In `layerFilter`, after the development hook's every-layer case and beside the test for a button, on points and lines, a pick that `pickPassAt` did not ask for draws no layer while no hover answer stands (`lastHoverReadoutRef.current === null`). Its result is read only to keep or clear a standing answer (`onTopOf`, `standingAfterMove`), so with none standing nothing is lost, and deck still calls `onHover`. Test SF39. Expected, and for the rerun to show: at most two frames.
3. **What it does not reach.** While an answer stands and the pointer moves on, deck's pick still draws whole batches. The harness's path starts with a rest, so on a dense place its moving figure is not expected to change.

**F. Exceptions to earlier parts,** each only as far as said
1. Section 2.3, first item: an object of the small layer takes its batch from the table, not from its layer's id.
2. Amendment 3 part A item 2: the map refuses `pick-parts`; a pick of ours on points and lines draws the small layer and the layers with no resident batch; deck's own pick draws none there while no answer stands. On polygons and in the three fallbacks the item stands.
3. Amendment 3 part A item 8: the layers drawn are the small layer and any left-out one. "Every layer" never includes `pick-parts`.
4. Amendment 3 part D, C13 reads: drawing only the parts, or the batches, at the pointer changes no answer.
5. Amendment 3 part E, E-SF-DRAWN: as part G below has it.
6. Amendment 3 part F items 4, 5, 7 and 8: the places, main's part and the holds are those of part I.
7. Amendment 3 part G item 4 and Amendment 4 part A item 3: the count before a pick is no longer the prepared remedy; part H names the next step.
8. Amendment 4 part B items 4, 5 and 6, for the seven places: part I items 3 and 5.

No row of the rule table changes. Section 8 stands whole: sight 3 holds because `pickPassAt` stays the one way to pick.

**G. Tests and mutations.** Each mutation is applied, run, recorded by name with its commit, and reverted.

| Test | File | Mutations, each apart |
|---|---|---|
| `SF31: the parts chosen hold every part a pick can find, for points with an outline and for lines at their drawn width`, at a coarse and a fine zoom, against a distance worked out part by part | `pickParts.test.ts`, new | reach 0; a line's box from its first vertex |
| `SF32: a chosen part's ordinal is its place among all parts of its batch, also behind a row of several parts` | same | count rows |
| `SF33: a look finds the batch and ordinal of each part across batches and rows of several parts, and its table is checked against the pick ceiling` | `WorkingCanvas.wiring.test.tsx` | return the small layer's index as the ordinal; drop `checkPickCeiling` |
| `SF34: the small layer is drawn in a look of ours and nowhere else, and a polygon open makes none` | same | pass it in the map; pass it in deck's own pick; pass it with every layer let through; refuse a layer with no resident batch beside it |
| `SF35: the installed library has layerManager, updateLayers and needsUpdate`, on the real `LayerManager` class and on the text of `deck.js`, since a `Deck` needs a graphics context | same | give the check a class without `updateLayers`; a class without `needsUpdate`; a text that sets no `layerManager` |
| `SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start or to draw, when an update still stands after it was made, and when the internal is missing`, and gives their answer; a whole-batch look made after a look with parts gives it too | same | drop each of the five conditions of B.4 (a), (b) and (g); keep the first answer when the failure comes while deck picks; keep the table after the look |
| `SF37: a look leaves the redraw flag as it found it` | same | clear it always; never clear it |
| `SF38: the small layer holds its parts in the order the map draws them` | same | reverse the batches |
| `SF39: on points and lines deck's own pick draws no layer while no answer stands, and draws as before while one stands or on polygons` | same | drop the condition; apply it also while an answer stands; apply it to polygons |
| `SF40: the small layer has the widths, outline and opacity of the drawn one` | `buildLayers.test.ts` | another line width |
| `generate_the_nested_lines_fixture`, ignored | `manual_walkthrough_fixtures.rs` | one line's radius set to its neighbour's |

**E-SF-DRAWN changes.** Every look with the filter drew exactly one layer in each pass, which is red in the app if the small layer is not used: at the centre of the grid, where whole batches drew four layers a pass in the run on file. At the pile of 2 whole batches drew one as well, so that place cannot show it. It gains the pile of 20 of `lines-cost-shuffled-100k.parquet`: hover several, click a list of 20, the ids in the same order as with every layer drawn. Its new mutations: never set the table; reverse the table and its data. It asks more than before, and none of its assertions goes.

`FakeDeck` gains a stand-in for the internal and for `needsRedraw`, set only by the tests that name it. No present unit test changes: without the stand-in they run the third fallback, today's path, which must stay right.

**H. The file of long nested lines**
1. `lines-nested-2k.parquet`, by an ignored generator beside the others, with `NESTED_LINES_SEED` in the code. 2,000 closed lines, each one MultiLineString part of 500 vertices, the last equal to the first, 1,000,000 vertices, around the centre of the square of 9,000 m from (`E_LO`, `N_LO`). The other 499 stand at the same equal angles in every line. The radii rise in equal steps from 300 m to 4,350 m. One waviness, the radius times 1 + 0.03 sin(8 x angle + phase), its phase from the seed, is the same for all, so that no two lines meet. The rows stand in one random order from the seed. The generator asserts the count, that each line is closed, that all lie in the extent, that each lies outside the one before at every angle, and that every row is written once.
2. **Two places,** the whole file in view: half way out, 2,325 m east of the centre, where about half the boxes hold the pointer; and the centre, where all of them hold it and no line is drawn near. **The answers are recorded, not declared,** and compared with every layer drawn.
3. **The limits of Amendment 3 part C are marks here and not stops,** as Amendment 4 part B item 5 has it. If a click's p95 is above 200 ms, or a look at rest is over its limit, the figures go to the advisor with the architect's word on the next step, and the advisor rules whether it is built before the merge. A merge with a limit missed stays the human's.
4. **The next step, not built:** draw only the run of a line's segments near the place. Its cost, an estimate: 40 to 70 product lines and about 80 test lines.

**I. The runs after the build,** in this order
1. The suites of Amendment 3 part L. A red suite ends the round.
2. **First hold:** main, only the answer and the moving pointer, at the 22 places of Amendment 3 part F item 4; then the piece, everything, at the same places.
3. **Second hold:** the same at the seven places and the two of part H. Main is the commit the piece was last merged with. Main's rests and clicks are not timed again: their limits are absolute and main's figures are on file. The whole-batch path is not timed: its figures are on file, and timing it would need a switch in the product. At most two hours for each hold's part of a build.
4. Amendment 3 part F items 3, 5, 6 and 7 hold otherwise. Every timed figure prints its longest trial and that trial's number. A hold's timing starts only after the machine's status reads quiet by its own rule; the report gives the status before and after. Until it ends no build, test, app or records gate of this project runs; agents that only read may go on, and the report says so.
5. **What the runs decide.** C12a is judged anew on the 22 places, C13 on all 31. On the 22, Amendment 3 part G items 2 to 6 hold. On the seven and the two of part H, a different answer is a stop, and a row not measured goes to the advisor. On the seven, a limit of part C missed is called a limit missed and stops no run. The look at rest over 50 ms at the long lines goes into the one draft to the human, with the figure and what it means at the screen; so does a click's p95 from 100 to 200 ms. A click's p95 above 200 ms, any other look at rest over its limit, or a moving pointer over its limit against main goes to the advisor first, as Amendment 4 part B item 6 has it. A merge with a limit missed stays the human's. On the two of part H, item 3 there.
6. No figure on record is replaced. The figures on file stay as the record of the old path. The repair is one worker commit, and nothing is committed from the probe's checkout. After the runs both build gates read the new head narrowly, the library's code of part C with it.

**J. Files and size,** estimates in changed lines

| File | Product | Test, harness, generator | Row of section 7 |
|---|---|---|---|
| `canvas/pickParts.ts`, new | 60 | | none; class 8 |
| `canvas/pickParts.test.ts`, new | | 75 | none; class 8 |
| `canvas/buildLayers.ts` | 50 | | none; class 8 |
| `canvas/buildLayers.test.ts` | | 25 | none; class 8 |
| `canvas/WorkingCanvas.tsx` | 90 | | its own |
| `canvas/WorkingCanvas.wiring.test.tsx` | | 220 | its own |
| `canvas/pickReach.ts` | 5 | | none, as Amendment 3 part I |
| `e2e/several-features.mjs`, `e2e/README.md` | | 80 | the harness's |
| `kernel/tests/manual_walkthrough_fixtures.rs` | | 70 | its own |
| **Sum** | **205** | **470** | |

Documents, about 15 lines, are not counted. **The worker stops above 270 product lines or 620 of the others.** The closing amendment's row begins: class 8, budget overrun, §7 not edited. It gives the counted sums against 640 and 1,530.

**K. Documents and comments**
1. `PICKING.md`, two sentences, for the advisor's last fence.
   Old: "A look draws only the batches that lie at the pixel (`pickReach.ts`, asked through the canvas's
`layerFilter` while deck picks)."
   New: On points and lines a look draws only the parts whose box, widened by how far a part is drawn and picked, holds the pixel, in one small layer made for the look and never shown (`pickParts.ts`). On polygons, and when that layer cannot be used, it draws the whole batches that lie there (`pickReach.ts`, asked through the canvas's `layerFilter` while deck picks).
   Old: "Each object is resolved through `resolvePick` (`pick.ts`) instead: **GPU ordinal → part → row → stable feature id → authoritative f64**, looked
up from the exact same `ids`/`parts`/`partToRow` a layer was built from (`buildLayers.ts`), never
through unprojection."
   New: the same sentence, and after it: An ordinal of a look's small layer is first turned into its batch and that batch's own part ordinal, by the table made with the layer (`pickPassAt`).
2. Source comments corrected with the code: `pickPassAt`, `layerMayDrawAt`, `layerFilter` and the line above it in `new Deck`, `lastMovePxRef`, `SeveralFeaturesLook`, `SeveralFeaturesCost`, `severalFeaturesCost`, `costRef`, the head of `pickReach.ts`, `buildLayers` (its rule on one layer for everything is about the drawn map), and `capturePixels`, which says `updateLayers` is called nowhere in product code. Two comments are new, where the small layer is made: its vertices stay with deck until the canvas next hands deck its layers, and `limits.ts` does not count them; and a layer with no resident batch is also drawn in a look of ours, until the next drawing.
3. The titles of SF23, SF24 and SF25 stay, since earlier parts name them. A comment at SF23 says that it proves the whole-batch path.
4. Amendment 5 of ADR-028 waits whole for the advisor's last fence, with the cost sentence of the piece's own item.

**L. For the pieces behind this one.** The line width piece adds a test with a wide line and takes the width of the drawn layer, the reach and the small layer from the one source of B.2 and B.3. The click's piece takes this repaired head in before its suites run at its final head.

**M. Block on sight, new**
1. An internal of the library beyond the three names, or any of them in the product outside `pickPassAt`.
2. A look that throws, or answers nothing, because the internal is missing.
3. A width, a radius, an outline or a reach written a second time.
4. `pick-parts` drawn in the map, in deck's own pick or with every layer let through.
5. The table or a place kept after the pick returns.
6. A line of the probe that only measures.
7. A polygon open that reaches the small layer or the filter of part E.
8. A changed dependency, version or lockfile, or a branch on a file's name or size.
