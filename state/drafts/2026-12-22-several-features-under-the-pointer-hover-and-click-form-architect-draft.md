SEVERAL FEATURES FORM DRAFTED AT eb2f17cd: the consult's Part A holds in the code no: A1 to A3 hold; A4 leaves out the last-click line, and its "known trap" was the test harness, not the app (item 1); the run changes the design yes: one feature can be returned several times under one id, so the hover needs a second look, and "there are more" needs a pick one past the list; files 34; product lines about 640; test lines about 1,530; claims 12; tests 31 (22 unit, 9 end-to-end steps); mutations 31; new strings 15; limits declared: hover depth 2, click depth 21 (20 listed), hover cost 16.7 ms at p95; ADR-028 item 4 amendment drafted yes; gates 4; split proposed no; posture (a) nothing (b) nothing (c) nothing (d) product no, one kernel test file yes; open points 14

Everything below comes from reading. Nothing was run, nothing was changed. The one run cited is the tester's pick run.

---

# 1. The reading

## 1.1 Where the consult's Part A differs from the code or the run

1. **The "known trap" is not in the app.** The consult says the hover's own pick and a separate pick have disagreed before. `state/consults/2026-10-08-shell-pick-paths-disagree-at-1280x801-diagnosis-report.md` found no product disagreement: the harness read an old `.hover-readout` (0 mismatches in 918). One shared pick is still kept, for a better reason: agreement then holds by construction.
2. **Reaching the limit exactly does not show there are more.** Twenty objects at depth 20 may be all of them. The pick must ask for one more than the list shows, so the depth is 21 for a list of 20.
3. **One feature can come back several times.** In the run, one feature with two overlapping parts came back twice under one id. Counting objects would call it "several". The design counts distinct ids. When the hover's two objects carry one id, the hover looks again at the click's depth.
4. **At a coarse zoom, "refuse when the limit is reached" cannot be the hover's rule at depth 2.** Every pile of two would be refused, which is what the human objected to. Two distinct ids are enough for the hover to say "several", at any zoom.
5. **A4 leaves out the last-click line.** `FeatureTab.tsx` (`LastClick`, `lastClickLine`) has no state for "several there, none chosen". Without one, the line would keep describing the click before.
6. **A double-click cannot open a list under its second tap.** deck's recognizers make `click` wait for `dblclick` to fail (`RECOGNIZERS` in deck's `constants.js`, consumed in `deck.js`), so a double-click delivers only `dblclick`, which `onClick` already ignores.
7. **Our hover pick comes on top of deck's own.** deck runs a pick for each pointer move (`_pickAndCallback`) before it calls `onHover`. The cost measurement counts both.
8. **After a repeated pick, deck uploads each touched layer's picking colours again** (`restorePickingColors`). The cost therefore depends on batch size as well as pile depth.
9. **The existing pile fixture is not at identical coordinates.** `generate_the_point_pile_fixture` spreads its points over centimetres. New fixtures are needed.
10. **Texts that become false:** the last sentence of KNOWN-LIMITATIONS item 60 (the human's wording), and walkthrough rows P2 (c), P2 (d), T2 (d) and T2 (e).
11. **A small drawing buffer loses objects.** In the run, a 300 x 150 buffer behind an 800 x 600 canvas gave one object at a line crossing. This goes into the declared limits.

## 1.2 Every caller that takes one picked feature today

| Symbol | Today | In the new state |
|---|---|---|
| `WorkingCanvas.tsx`, Deck `onHover` | reads deck's `info.layer` and `info.index`, gives one id | reads only the pixel, asks the shared pick |
| `WorkingCanvas.tsx`, `pickCandidateAt` | `deck.pickObject`, one candidate | replaced by `pickPassAt(x, y, depth)` |
| `createHoverRepickScheduler` | one candidate, then one id | the same shared pick |
| `reevaluateHoverForZoom`, through `reevaluateStandingHoverOnCameraChange` | refuses or labels one id | labels any answer; refuses by the average on a polygon open only |
| `decideHoverReadoutAtSettle` | outcome is one pick or null | outcome is any hover answer |
| `emitHoverReadout`, `hoverReadoutTraceLabel` | four states | three states more |
| `clickPick.ts`, `resolveClickPick`, `createTapHandler` | one feature, refusal or nothing | also several, and too many |
| `pick.ts`, `HoverReadout`, `PickConfirming`, `latchedHoverReadout` | the marker stands on one id | the marker stands on any answer |
| `HoverReadoutView` | one id line | also three sentences without an id |
| `clickEffect` | one feature, refusal or nothing | also several and too many; neither changes anything |
| `FeatureTab.tsx`, `lastClickLine` | four kinds | six kinds |
| `App.tsx`, `handleClickPick` | dispatches one effect | the same body; called at opening and again at the choice |
| `App.tsx`, map slot | passes `tool`, `onClickPick`, `onHover` | passes one prop more, `choiceLine` |

`highlightLayers.ts` and the casing and outline layers in `buildLayers.ts` are `pickable: false`, so a highlighted feature is not counted twice.

## 1.3 Every test that takes one picked feature

| Test file | What it gets |
|---|---|
| `clickPick.test.ts` | the dependency object changes. "with a readout standing on A and the candidate on B, the result is B, and the deps have no readout member" changes its expected key list. Expected results unchanged |
| `WorkingCanvas.test.ts` (scheduler) | the harness supplies `pickPassAt`; call assertions gain the depth. Expected readouts unchanged for polygons |
| `WorkingCanvas.wiring.test.tsx` | the fake Deck gains `pickMultipleObjects`. "picks afresh at the tap's own pixel and emits the feature with its bounds, whatever deck's own info says", "a tap on nothing emits nothing-kind, and a tap without a pixel emits no result" and "on a line open the tap's pick carries the line open's radius, as the settle re-pick's does" keep their claims and read the new call |
| `pickResolution.test.ts` | unedited: they state the polygon rule, which stays |
| `pick.test.ts`, `HoverReadoutView.test.tsx`, `FeatureTab.test.tsx`, `clickEffect.test.ts` | cases added, none changed |
| `App.selection.test.tsx` | RB1, RB2, RB5, RB11, RB13 and RB15 stay as they are; one test added |
| `App.attributes.test.tsx`, `App.table.test.tsx` | each builds the click's dependencies once; that line changes |
| `e2e/selection.mjs`, `e2e/regression.mjs`, `e2e/lib.mjs` | no edit expected: they accept only a confirmed id, and the new states carry none. By reading; the runs prove it. Lines 642 to 916 of `selection.mjs` were not read |

---

# 2. The behaviour

## 2.1 The rule

A pick at a pixel asks deck for at most `depth` objects. It has **ended** when deck returned fewer. **n** is the number of distinct ids among them.

| Pick | Hover | Click |
|---|---|---|
| n = 0 | nothing | nothing |
| polygon open, below the pixel rule, n of 1 or more | today's refusal | today's refusal |
| ended, n = 1 | that id | that feature, as today |
| ended, n of 2 to 20 | several, no id | a list of all n, with the number |
| not ended, n of 2 or more, above the rule | several, no id | a list of up to 20; there are more (21 distinct ids), or there may be more (fewer) |
| not ended, n = 1, above the rule | there may be several, no id | a list of the one found; there may be more |
| not ended, n of 2 or more, points or lines below the rule | several, no id | refused: more than can be listed |
| not ended, n = 1, points or lines below the rule | refused: more than can be listed | the same refusal |

**A bare id is shown, or acted on, only when the pick ended.**

**One feature with several parts** has one id, so n = 1. When the hover's two objects share an id, the hover picks again at depth 21 before it answers.

**Hover and click cannot disagree at one pixel.** Both use one function over one deck call with the same radius. deck returns the same first objects at depth 2 and at depth 21 (seen in the run). An id on hover therefore means that feature on click, and nothing means nothing. "Several" means the list or the "more than can be listed" refusal, never one feature acted on. SF3 tries every stack of up to 25 objects.

## 2.2 By kind and zoom

| Kind | Above the pixel rule | Below it |
|---|---|---|
| Points: none / one / 2 to 20 / more | nothing / id / several, then list / several, then list and "more" | nothing / id / several, then list / several, then refusal |
| Lines | the same, within 4 px of the pointer | the same |
| Polygons | the same | nothing / today's refusal in every other case |

Where every point shares one place, the average spacing is 0 and the view is always "below the rule". Today that is always refused. In the new state it is answered, up to 20 features.

## 2.3 By tool, mode and pin

Opening the list changes neither the selection nor the inspected feature and writes no `gui-action` row. Only the last-click line changes. A choice then does exactly what a click on that feature alone does today:

| State | A choice |
|---|---|
| Navigate, nothing pinned | inspects it |
| Navigate, a feature pinned | the pinned feature stays inspected; the last-click line names the chosen one |
| Select, Add / remove | adds it, or removes it if selected |
| Select, Replace | makes it the whole selection |
| Select, Add only | adds it |
| Select, Remove only | removes it |

## 2.4 While other things happen

| State | What the user sees |
|---|---|
| The view is filling, or partial | the answer covers the features drawn at that moment; the list does not change as more arrive |
| The camera moves with a readout standing | points and lines: the standing answer with the "confirming" marker. Polygons: as today |
| The camera settles | the pick's fresh answer. Points and lines with nothing there: the readout clears, where today it would refuse |
| The session has ended | today's session-ended text; no list opens |
| The pointer is over the list | the map's readout clears |

## 2.5 What closes the list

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

A list therefore never outlives the open, the filter or the camera it was made under.

## 2.6 Keyboard

**Can do:** once the list is open it has the focus. Arrow keys and Tab move, Enter chooses, Escape closes and gives the focus back.

**Stays undone:** no key opens the list, because no key can point at a place on the map today. The declared-limits item says so.

## 2.7 Declared limits (docs/02 module boundary; ADR-010 rule 6)

| Limit | Value | Reason |
|---|---|---|
| `HOVER_PICK_DEPTH` | 2 | the smallest number that tells one from several |
| `PICK_LIST_MAX` | 20 | declared, not measured: a list a person can read at one place |
| `CLICK_PICK_DEPTH` | 21 | one past the list, so "there are more" is known |
| Hover cost | 16.7 ms at p95 | one refresh at 60 Hz, docs/08's frame budget |
| Click cost | 100 ms at p95 | this form's own value; docs/08 has none for it |

---

# 3. The form

**Path:** `governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`

````markdown
# Several features under the pointer: hover and click — preregistration

**Node:** `p2-t2-several-features-under-the-pointer-hover-and-click`. **Drafted by** the architect by reading at eb2f17cd5c595584d1b97c6c27020380070e0ea2, 2026-12-22. **Committed before any code.** Sections 0 to 9 are not edited after the commit; changes go to section 10.

**Class: full form, both gates.** It amends ADR-028. It changes a stated rule under test (item 4 of that ADR). It changes what the user is told. It crosses the canvas and App seam. It is over the size threshold of `governance/AUTONOMY.md` §21c.

**Grounds** (ADV-2026-11-18-02 item 2): architecture.

**Base.** The branch is cut from main after pull request 466 is merged. Every symbol below is read again there before the first line of code. A symbol that changed is recorded in section 10 before the code that depends on it.

## 0. Disclosure

### 0.1 Authority
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- The human's answers at P2 and T2, in `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md`.
- The human's three design rules, in the directive of 2026-12-17.

### 0.2 Facts, read
- deck's `pickMultipleObjects` draws one picking pass per object found, hides what it found, and restores it afterwards.
- deck runs its own pick for every pointer move, before `onHover`.
- deck listens on the canvas element: `WorkingCanvas` passes `canvas` and no `parent`.
- deck's `click` waits for `dblclick` to fail.
- These were read in deck 9.3.9's installed files, which are not tracked: evidence, not authority.

### 0.3 Facts, from the tester's pick run
- Every id came back in every case, twice in a row; an ordinary pick afterwards was the same; the picture was unchanged.
- One feature with two overlapping parts came back twice under one id.
- With a drawing buffer smaller than the canvas, a line crossing gave one object.
- **Not shown by that run:** a pick through `WorkingCanvas`'s own handlers; decoded files; other window sizes or pixel ratios; any timing.

### 0.4 Hypotheses, not facts
- H1. A repeated pick inside deck's own hover callback behaves as it did outside it.
- H2. The hover's cost stays within section 7's limit.
- H3. A wheel over the list never reaches deck.
- H4. No existing end-to-end suite needs an edit.

### 0.5 Reuse index
To be pasted by the custodian from `reuse.mjs`, byte for byte, before the commit.

## 1. What this piece may and may not claim

**May claim:** the hover says when several features are drawn at the pointer. A click lets the user inspect or select any of up to 20 of them, also where they share the same coordinates and also at a coarse zoom for points and lines.

**May not claim:**
- that every feature of the file at that place is listed: only features drawn now can be;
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
- `PickPass { candidates, ended }`.
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds one id only, it picks again at the click's depth.
- `hoverAnswer` and `clickAnswer` apply the rule table of section 2.4.

### 2.3 By file
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
- `canvas/PickList.tsx`, new: a header, the consequence line, one button per feature.
- `clickPick.ts`: `ClickPick` gains `several` and `too-many`. Each listed feature carries the same pick, bounds, row and filter that a click on it alone gives, built by the same function at the click.
- `pick.ts`: `HoverReadout` gains `several`, `maybe-several` and `too-many`. `PickConfirming.standing` holds any answer.
- `pickResolution.ts`: `answersBelowPickResolution(kind)` is true for points and lines. The camera-change decision takes it as an input. For a polygon open every existing result stands.
- `HoverReadoutView.tsx`: the new sentences. The refusal that says to zoom in is reachable on a polygon open only.
- `clickEffect.ts`: `several` and `too-many` change nothing. `choiceConsequence(view, endedBy)` gives the consequence line, or null once the session ended.
- `FeatureTab.tsx`: two last-click lines more.
- `App.tsx`: the map slot passes `choiceLine`. `handleClickPick` keeps its body.
- `styles.css`: the list is absolutely positioned inside the map, scrolls inside itself and contains its overscroll.

### 2.4 The rule table
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit.

### 2.5 The list's life
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list.

### 2.6 What changes against earlier forms
- `HOVER-REPICK-PREREGISTRATION.md` D6 and its section 5: on a point or line open the average no longer decides before the pick. On a polygon open it still does.
- `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`: the marker may stand beside a sentence without an id. It still never outlives a settle.

### 2.7 The three design rules
| Rule | How it is kept | Test |
|---|---|---|
| An operation says which records it uses, and how many when known | the header gives the number when the pick ended; each button names its one feature; the line above the buttons says what a choice does | SF12, E-SF-SAME-PLACE |
| Scrolling never changes a control that is not open | a wheel over the list scrolls the list only | E-SF-WHEEL |
| Opening a tool never moves the map | the list lies over the map and no camera is written | SF15, E-SF-STILL |

### 2.8 Portability
The code is the same on every platform. The proof is on Windows with WebView2 only.

## 3. Fixtures

New ignored generators in `kernel/tests/manual_walkthrough_fixtures.rs`, in the pattern of `generate_the_point_pile_fixture`, written to the same generated folder. All coordinates are synthetic, in EPSG:2056.

| File | Contents | Declared outcome |
|---|---|---|
| `points-same-place.parquet` | 6 spread points; ids 11 and 12 at one identical place; 25 points at another identical place | 2 listed; 20 listed and more |
| `points-all-same-place.parquet` | 3 points, all at one place | average spacing 0; 3 listed at every zoom |
| `polygons-overlap.parquet` | two overlapping polygons, one apart, and one feature with two overlapping parts | 2 listed; the last is one feature |
| `line-l1.parquet` (exists) | rows 1 and 3 cross | 2 listed at the crossing |
| three cost files | 1,000,000 points; 100,000 lines of 10 vertices; 100,000 polygons of 10 vertices; each with piles of 1, 2, 5, 20 and 25, and one feature of two overlapping parts | measured only |

The generators encode the identical points from one constant, and assert that the written coordinates are bit-equal.

## 4. Claims, tests and mutations

### 4.1 Claims, each with what falsifies it

| # | Claim | Falsified when |
|---|---|---|
| C1 | A bare id appears, or is acted on, only when the pick ended | an id shows, or a feature is acted on, after a pick at its limit |
| C2 | Hover and click agree at one pixel | an id on hover and another answer on click with the same camera and data |
| C3 | One feature with several parts is one feature | it is called several, or listed twice |
| C4 | Up to 20 features at identical coordinates can each be inspected | one cannot be reached |
| C5 | The app gives a number only when the pick ended | a number shows after a pick at its limit |
| C6 | Points and lines answer at a coarse zoom unless the pick reached its limit | a refusal with 20 or fewer there |
| C7 | A polygon open below the rule behaves as today | any existing polygon test changes its expected result |
| C8 | A choice does what a click on that feature alone does | the view, the last-click line or the recorded row differs |
| C9 | The list never outlives its open, filter or camera | it stands after any event of section 2.5 |
| C10 | The three design rules hold | a test of section 2.7 is red |
| C11 | No text tells the user to zoom in where zooming cannot help | the zoom-in refusal appears on a point or line open |
| C12 | The hover's cost is within section 7's limit | a p95 above it |

### 4.2 Unit tests

Every mutation is applied once, seen red, and reverted. A `verify-mutation` run is not an observation. Beside each test, within 500 characters of its name, the worker writes the comment that `scripts/plan/verify-mutation.mjs` looks for:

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
| `SF5: below the pixel rule a point or line pile whose pick ended is answered, and one that did not end is refused` | same | 20 and 21 objects | refuse by the average for every kind |
| `SF6: above the pixel rule a pick at its limit lists what it found and never says how many there are` | same | 21 ids; 21 objects of 1 id | set `complete` to true |
| `SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended` | same | one of two layers not resident | keep `ended` as deck gave it |
| `SF8: each listed feature carries the pick, bounds, row and filter that a click on it alone gives` | `clickPick.test.ts` | two features, compared with two single clicks | give every item the first item's bounds |
| `SF9: on a point or line open a camera change labels any standing answer and never refuses by the average` | `pickResolution.test.ts` | id, several, too many; both sides of the rule | ignore the kind input |
| `SF10: every new readout state becomes the session-ended refusal while latched` | `pick.test.ts` | three new states | return the readout unlatched for `several` |
| `SF11: a readout of several features names no id, and the marker stands beside it when labelled` | `HoverReadoutView.test.tsx` | three states, bare and labelled | append the first id |
| `SF12: the list says how many features were found only when the pick ended, names one feature on each button, and says what a choice does` | `PickList.test.tsx` | complete, more, may be more | always print the number |
| `SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window` | same | a window listener counts keys | drop `stopPropagation` |
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks | read deck's own `info.index` |
| `SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen` | same | click, then choose the second | call `fitToExtent` on opening |
| `SF16: the list closes on each event that ends it, and a list closed by one emits nothing` | same | one case per event of section 2.5 that the canvas sees | remove the close in `clearAllTiles` |
| `SF17: a double click on a pile opens no list` | same | `dblclick` event | drop the `dblclick` return in `onClick` |
| `SF18: several features there, or too many, changes nothing in either tool, in any mode, pinned or not, and records no row` | `clickEffect.test.ts` | all combinations | let `several` fall through to `nothing` |
| `SF19: the consequence line says what the next choice does for each tool, mode and pin, and is absent once the session ended` | same | six states, and ended | return the Navigate line for Select |
| `SF20: choosing a listed feature does exactly what a click on it alone does, in Navigate, pinned, and in each Select mode` | `App.selection.test.tsx` | the same view, both ways, compared | emit without `bounds` |
| `SF21: the last-click line for several features and for too many, word for word` | `FeatureTab.test.tsx` | two kinds | return the zoom-in refusal for `too-many` |
| `SF22: a settle over two features emits several, and over none on a point open below the pixel rule clears` | `WorkingCanvas.test.ts` | scheduler harness | test the average before the pick |

SF8, SF14 and SF20 use decoded batches from `loadBatchFixture`, not hand-made shapes.

### 4.3 End-to-end: `frontends/shell/e2e/several-features.mjs`, script `e2e:several-features`

Each step runs at two window sizes, 1280 x 801 and 1600 x 900, and waits until the drawing buffer equals the canvas's CSS size times the device pixel ratio. Each hovers through `hoverIdAfterBarrier`'s leave-and-return pattern, then clicks at the same place without moving.

| Step | Case and assertion | Mutation |
|---|---|---|
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | hover depth 1 |
| E-SF-CROSSING | `line-l1.parquet`: ids 1 and 3 at the crossing | drop the radius in `pickPassAt` |
| E-SF-POLYGONS | two overlapping polygons listed; the two-part feature gives one id and no list | count objects, not ids |
| E-SF-COARSE | zoomed out below the rule: points and lines still answer; a polygon gives today's refusal | refuse by the average for every kind |
| E-SF-ALL-SAME | the three-point file: listed at the fit view, and after zooming in and out; no text of the page says to zoom in | as E-SF-COARSE |
| E-SF-MORE | 25 in one place, above the rule: 20 listed, "more" said, no number; below the rule: refused | set `complete` to true |
| E-SF-WHEEL | a wheel over the list of 20: the list's scroll position changes; the camera, the scale bar and every control's value do not | set `pointer-events: none` on the list |
| E-SF-STILL | opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | remove the close in `clearAllTiles` |

If E-SF-CROSSING stays green under its mutation because the pointer is exactly on both lines, the step moves the pointer 3 px off and the change is recorded in section 10.

## 5. Predictions, and what stays unchanged

**Predicted:** every existing unit test passes with only the edits named in section 0's companion table (the draft's 1.3). `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.

**Declared unchanged:** the 9 px threshold; both averages; the 4 px line radius; symbol sizes; polygon behaviour below the rule; the session-ended latch; the settle time; the selection's maximum; the picture drawn; every request the page sends.

**Invalidators:** a base where `pickCandidateAt`, `onHover` or `handleClickPick` no longer has the shape read here; a different deck version.

**The piece stops and goes to the advisor when:** H1 is false; a repeated pick changes the picture or a later pick; hover and click disagree in the app; the hover's cost misses its limit.

## 6. Instruments

**Assertions:** sections 4.2 and 4.3.

**Measurement: the hover's cost.** `node e2e/several-features.mjs --cost`, on the development build (`tauri dev`), which the result names. It is not a figure for the installed app.
- **Timed:** (a) our work in `onHover`, from its entry to the readout's emission; (b) one `deck.pickObject` at the same pixel, standing for deck's own pick. The figure is a + b. The times are recorded only under `import.meta.env.DEV` and read through one hook registered with `registerE2eHook`.
- **Data:** the three cost files of section 3, all rows resident and in view, with the resident count and the batch count reported. The classes are docs/08's Points, Lines and Polygons. The files are smaller than docs/08's target scales, because the app holds at most 2,000,000 vertices. No docs/08 budget is claimed as met.
- **Places:** piles of 1, 2, 5, 20 and 25; the two-part feature; an empty place.
- **Trials:** 20 to warm up, then 200 per place and file.
- **Reported:** p50, p95 and max of a + b, and of b alone. The click's own time at depth 21 likewise.
- **Where:** a new section of `frontends/shell/RESULTS.md`, written by the tester.

**On a miss:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.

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

**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.

**Out of scope:** the line width control; a click in Navigate that shows nothing readable while the Inspector is closed; polygons below the pixel rule; opening the list by keyboard; the exported viewer; a change to deck, the wire, the kernel's code or `capabilities/`.

### 7.1 Documents this piece changes or owes
- KNOWN-LIMITATIONS items **36**, **38**, **52** and **60**, and one new item at the next free number for the limits, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above. Item 60 is the human's wording.
- Walkthrough rows **P2** and **T2** get dated notes. A new **Part AM**, or the next free letter at the base, covers: hover on a pile, the list, each choice, the wheel, a coarse zoom, identical coordinates, more than 20.
- Row T3 (one feature, two parts) must stay true.
- Items 35 and 37 are read and stay.

## 8. Block on sight
1. A bare id after a pick that did not end.
2. The hover reading deck's own `info.index` or `info.layer`.
3. A second way to pick, beside `pickPassAt`.
4. A number of features stated after a pick at its limit.
5. A screen pixel passed to App.
6. Text in a canvas file that says what a choice does; that sentence is App's.
7. A list standing after a camera change, a refill or an open.
8. A choice handled by anything but `handleClickPick`.
9. An existing polygon expectation changed.
10. A pick on a timer, or on every frame of a pan.
11. A speed claim outside section 6.
12. A new prop, export or hook without a product caller, the one measuring hook excepted.
13. A string that differs from the ruled table.

## 9. Gates, runs and closing

**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings.

**Before the worker's commit:** `npm run typecheck`; `npm test`; the three fixture generators (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture <names>`); every mutation seen red; `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation`.

**First of all, before the rest of the code:** H1, by E-SF-SAME-PLACE through the real `onHover`.

**After the commit, by the tester, at port 5180 with CDP port 9223, nothing else on either:** `e2e:several-features` twice; `e2e:selection`; `e2e:regression`; `e2e:attributes`; then the cost run, alone on the machine. The audit log goes under the run folder.

**The node `zoom-in-refusal-where-every-point-lies-at-the-same-coordinates` closes with this piece when both build gates see:** E-SF-ALL-SAME green at both window sizes; SF5 green; SF21's wording for too many without a bare instruction to zoom in; and no path from a point or line open to `HOVER_BELOW_RESOLUTION_TEXT`.

## 10. Amendments
None yet.
````

Two sentences in the form say "copied here by script": the rule table (2.1) and the closing events (2.5) are in this report, and the commit script places them.

---

# 4. ADR-028, the amendment as a draft

The file already holds Amendments 1 to 4. This is the fifth. It is appended only after the advisor has ruled its words.

```markdown
## Amendment 5 — item 4 on a point or a line open: the pick answers when it ended (2026-12-22, appended — Draft)

**Context.** Item 4 refuses a pick by the average on-screen size or spacing of the resident features. For points and lines that average says nothing about the place under the pointer. Where every point lies at the same coordinates the spacing is 0, so every hover is refused and told to zoom in, and no zoom helps. Above the threshold the topmost of a pile is named as if it were the only one. The human asked on 2026-12-06 to be told when several features are under the pointer and to be able to inspect any of them, without having to zoom.

**Decision.**
1. On a point or a line open, a pick asks for features up to a declared depth. It is answered at any zoom when it ended before that depth. (SF5; E-SF-COARSE)
2. Below the threshold, a click whose pick reached its depth is refused by name, and so is a hover that found one feature only at the click's depth. (SF5; E-SF-MORE)
3. Above the threshold, a pick that reached its depth shows what it found and says there are, or may be, more. It never states a total. (SF6; SF12)
4. One feature is named alone, or acted on, only when the pick ended. (SF3)
5. The depths are declared limits under ADR-010 rule 6: 2 for the hover, 21 for the click, of which 20 are listed. (`HOVER_PICK_DEPTH`, `CLICK_PICK_DEPTH`, `PICK_LIST_MAX` in `pickedHere.ts`)
6. On a polygon open item 4 stands as written. Above the threshold clauses 3 and 4 apply to it too. (SF4; E-SF-POLYGONS)

**Consequences.**
- The 9 px threshold and both averages are unchanged. For points and lines the threshold now decides only what happens at the depth limit.
- An answer covers the features drawn at that moment. It is not a statement about the file; item 5 is untouched.
- A hover costs more picking passes than before. The cost is measured against a limit declared beforehand; no speed is claimed here.
- "Resolved inputs" 24(c) described a refusal for every hover below the threshold. It is narrowed for points and lines on the human's answers of 2026-12-06.
- Nothing is opened for tiling, level of detail or ADR-011.
```

---

# 5. Every new string

Existing strings use typographic apostrophes and dashes; these follow that. `<n>` is the number of distinct features found.

| # | Where | When | Proposed words | True only if | Replaces |
|---|---|---|---|---|---|
| N1 | hover readout | n of 2 or more | Several features are here. | two distinct ids were picked | the topmost id line |
| N2 | hover readout | n = 1, not ended, above the rule | There may be several features here. | the pick reached its limit | the topmost id line |
| N3 | hover readout and last-click line | points or lines, below the rule, at the limit | More is drawn here than the app can list. Zooming in separates only features that lie apart. | 21 objects were found | `HOVER_BELOW_RESOLUTION_TEXT`, for points and lines |
| N4 | list header | ended | `<n>` features found here | the pick ended | — |
| N5 | list header | 21 distinct ids | There are more features here than this list shows. | 21 distinct ids were found | — |
| N6 | list header | not ended, fewer ids | There may be more features here than this list shows. | the pick reached its limit | — |
| N7 | above the buttons | Navigate, nothing pinned | Choose one to inspect it. | `choiceConsequence` | — |
| N8 | above the buttons | Navigate, pinned | Choose one to see its id. The pinned feature stays inspected. | the last-click line names it | — |
| N9 | above the buttons | Select, Add / remove | Choose one to add it to the selection, or to remove it if it is selected. | mode `toggle` | — |
| N10 | above the buttons | Select, Replace | Choose one to make it the whole selection. | mode `replace` | — |
| N11 | above the buttons | Select, Add only | Choose one to add it to the selection. | mode `add`; a full selection still gives today's notice | — |
| N12 | above the buttons | Select, Remove only | Choose one to remove it from the selection. | mode `remove` | — |
| N13 | last-click line | the list opened | Last click: several features there. | the click's answer was `several` with two or more | — |
| N14 | last-click line | a list with one found | Last click: there may be several features there. | the pick reached its limit | — |
| N15 | the list's name for a screen reader | always | Features at this place | — | — |

**Each button** shows the existing `idLine` text, unchanged. Points at one place show the same coordinates, so the id tells them apart.

**Kept as they are:** `HOVER_BELOW_RESOLUTION_TEXT`, for polygons only; both session-ended texts; the "confirming" marker, which stands after N1 to N3 too; "Last click: no feature there."; and the line that names a chosen feature.

No string gives the 20. No string gives a number unless the pick ended.

---

# 6. The posture

- **(a) docs/09: changes nothing.** No network, no grant, no file access, no new socket. Ids and coordinates in the list are drawn as text, as they are today. A choice is recorded through the same row as a click.
- **(b) The data plane's admission under ADR-019 and ADR-020: changes nothing.** No stream, no consumer, no ticket, no origin. The list reads batches the map already holds. (ADR-019 is still "Proposed" and binds nothing.)
- **(c) The page's calls, commands and `capabilities/`: changes nothing.** No new `invoke`, no changed argument, no file under `capabilities/`.
- **(d) Integration binaries: the product code does not reach one.** It is TypeScript in the shell. The fixture generators do change `kernel/tests/manual_walkthrough_fixtures.rs`, which compiles into an integration-test binary of `spatial-kernel`. They are ignored tests, so the default suite runs nothing more.

Undo (ADR-006): inspecting and selecting stay view changes and are not steps (ADR-036, section 6).

---

# 7. What a reading cannot settle

| # | Question | Settled by | Before the code? |
|---|---|---|---|
| R1 | Does a repeated pick work inside deck's own hover callback? | E-SF-SAME-PLACE, hover half, as the worker's first step | first step of it |
| R2 | Do decoded files give every id, as the run's hand-made layers did? | E-SF-SAME-PLACE, E-SF-CROSSING, E-SF-POLYGONS | no |
| R3 | What does a hover cost? | the cost run | no; before the build gates |
| R4 | Does a wheel over the list stay out of the map in WebView2? | E-SF-WHEEL | no |
| R5 | Do other window sizes and a changed pixel ratio hold? | two sizes in every step; the ratio only by the human at the sitting | no |
| R6 | Does a repeated pick right after new data arrives show anything wrong? | E-SF-ALL-SAME, which picks again after zooming; SF7 for the missing batch | no |
| R7 | Do the existing suites need no edit? | `e2e:selection`, `e2e:regression`, `e2e:attributes` | no |
| R8 | Is a list of 20 readable, and is it well placed at the pointer? | the human, at the walkthrough's new part | no |
| R9 | What did N-1's fix change in `App.tsx`? | a reading at the branch's base | yes |

---

# 8. Open points for the advisor

1. **A pick at its limit with one id only, above the rule.** Default: do not show or act on the id as if alone; the hover says "may be several" and the click opens a list of one.
2. **Below the rule, 21 or more:** the hover says "several" while the click refuses. Both are true. Default: keep it.
3. **The list's length.** Default: 20, declared and not measured.
4. **The last-click line changes when a list opens,** though "the click does nothing until one is chosen". Default: change it, or the line would describe an older click.
5. **A change of tool, mode or pin closes the list.** Default: yes. The alternative is to let the consequence line change under the user's hand.
6. **Points and lines clear where nothing lies under the pointer at a settle,** where today the average refuses. Default: clear.
7. **The hover limit of 16.7 ms counts deck's own pick too.** Default: yes, since the user waits for both.
8. **The click limit of 100 ms is this form's own.** Default: keep it; a miss is reported to you and stops nothing by itself.
9. **The cost is measured on the development build,** because the measuring hook is not in the installed app. Default: accept, and claim nothing about the installed app.
10. **The cost files are smaller than docs/08's scales,** because the app holds at most 2,000,000 vertices. Default: accept and say so in the result.
11. **ADR-028 Amendment 5 narrows the human's own earlier resolution 24(c).** ADV-2026-12-22-06 item 4 gives you its words. Default: you rule it, and the day's entry names 24(c) to the human in so many words.
12. **KNOWN-LIMITATIONS item 60 is the human's wording and its last sentence becomes false.** Default: the build worker drafts, the build gate checks, and the human approves or replaces it there.
13. **The size: about 640 product lines against the consult's 350.** The list and its closing rules are most of the difference. Default: no split. If you want one:
    - **Part 1** is hover and list for all three kinds with the amendment. It already answers the human's words, identical coordinates included.
    - **Part 2** would be keyboard movement inside the list, the consequence lines and the cost run.
    - I advise against it: Part 1 would ship without its cost figure and without the first design rule.
14. **The reuse index's output is missing from the form,** since I run nothing. Default: the custodian pastes it before the form gates.

---

# Files read

**In D:/wt/read-main-eb2f17cd**

Whole:
- `docs/adr/ADR-010-render-frames-origins-boundaries.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, `docs/09_Security_and_Privacy.md`, `docs/PREREGISTRATION-TEMPLATE.md`
- `state/consults/2026-12-22-several-features-under-the-pointer-and-the-line-width-control-architect-consult.md`
- `state/consults/2026-10-08-shell-pick-paths-disagree-at-1280x801-diagnosis-report.md`
- `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md` and the directive of 2026-12-17 on Map Studio's design direction
- `governance/forms/frontends/HOVER-REPICK-PREREGISTRATION.md`
- under `frontends/shell/src/`: `canvas/pick.ts`, `canvas/clickPick.ts`, `canvas/HoverReadoutView.tsx`, `canvas/buildLayers.ts`, `canvas/highlightLayers.ts`, `canvas/PICKING.md`, `canvas/WorkingCanvas.wiring.test.tsx`, `feature/clickEffect.ts`

In part:
- `docs/08_Testing.md` (budgets, matrix); headings of ADR-016, ADR-019, ADR-020 and ADR-036, and the selection lines of ADR-036
- `governance/AUTONOMY.md` (§21, start of §22); `governance/PLAN.yaml` (this node and its neighbours)
- `governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md` and `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` (first parts)
- `KNOWN-LIMITATIONS.md` (items 35 to 38, 52, 60); `frontends/shell/MANUAL-WALKTHROUGH.md` (part headings, points Part P, Part T)
- `scripts/plan/verify-mutation.mjs` (start); `kernel/tests/manual_walkthrough_fixtures.rs` (generators)
- `frontends/shell/src/`: `canvas/WorkingCanvas.tsx`, `canvas/pickResolution.ts`, `App.tsx`, `feature/FeatureTab.tsx`, `workspace/selection.ts`, `residency/candidateArmSession.ts`, `layout/StudioLayout.tsx`, `styles.css`, `canvas/WorkingCanvas.test.ts`, `canvas/pick.test.ts`
- `frontends/shell/e2e/selection.mjs` (lines 1 to 641 of 916), `frontends/shell/e2e/lib.mjs`
- by search only: `e2e/regression.mjs`, `e2e/README.md`, `package.json`, `layout/actionRegistry.ts`, `feature/ToolSwitch.tsx`, and the other test files named in 1.3

**Outside it**
- D:/wt-data/sevfeat-1222/ADV-2026-12-22-06.md and D:/wt-data/sevfeat-1222/pick-run-report.md, whole
- deck.gl's installed files in D:/wt/leads-ab-1222/frontends/shell/node_modules/@deck.gl/core/dist/lib/ (`constants.js`, `deck.js`, `deck-picker.js`, `layer.js`), in part. The reader worktree has none installed

**Not read:** the bodies of ADR-016, ADR-019 and ADR-020; the rest of `selection.mjs`; `clickEffect.test.ts`.

REPORT PATH: state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's full form for Part A, with the ADR-028 amendment and every new string as drafts, whole as it arrived, its lines without the two-space indent the message frame adds (47255 bytes, sha256 5847b721f023fa76b481efb998034f7d19ac630490aba80fe2481ecf482906ea). A draft for the advisor by ADV-2026-12-22-06 item 4: nothing of it is committed as a form, no string is approved, and no gate has read it. By reading alone, at eb2f17cd. The output of the reuse index that its §0.5 waits for is added by the custodian before the form's gates.*
