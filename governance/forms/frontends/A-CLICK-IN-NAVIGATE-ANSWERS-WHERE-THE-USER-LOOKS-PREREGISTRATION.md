# A click is answered in the status bar while the Feature tab is out of sight: preregistration

**Node:** click-in-navigate-shows-nothing-when-the-inspector-is-closed. **Drafted by** the architect, by reading at 16a68645f1093fa3bac778fc93a03264796e2878, 2026-12-23. **Committed before any code.** Sections 0 to 9 are not edited after the commit; changes go to section 10.

**Class: full form, both gates.** New user-visible behaviour, and over the size threshold of `governance/AUTONOMY.md` §21c. No ADR, wire, security or guarantee text changes.

**Grounds** (ADV-2026-11-18-02 item 2): architecture.

**Base.** The branch is cut from main after the piece for several features under the pointer is merged. Every symbol in section 0.2 is read again at the base before the first line of code. A symbol that changed is recorded in section 10 before the code that depends on it. These parts rest on what a click answers, and are corrected before this form's commit if a ruling changes that answer: `clickAnswerOf` in section 2.1; S1, S2, S3a, S3b and S6; the coarse zoom in section 3; C1 and C7; `CA1`, `CA6` and `CA7`; E-CA-CLOSED.

## 0. Disclosure

### 0.1 Authority

- ADV-2026-12-22-06 item 6: the node, S3, and its place in the order.
- ADV-2026-12-23-09: way (e), Select included; the nine points; what this form may say of the button and the third rule (item 2, point 4); the sentence for a click on nothing (item 3); the other items of the bar (item 5).
- ADV-2026-12-23-14: the one ruling on the two form gates: the answer last in the bar, the two refusals in the reviewer's way, the six strings, the button made exact (item 6).
- The human's ruling of 2026-10-09, `state/directives/2026-10-09-rulings-on-the-eight-forms.md`, item 4, OPEN-2: a Navigate click does not switch the Inspector's tab and does not open a closed Inspector (paraphrase). This piece keeps it.
- The human's direction of 2026-09-23, `state/directives/2026-09-23-entry-119-and-map-studio.md`, item (d), and the migration plan's section 2, rule 11: no new permanent element over the map; a new thing goes into an existing component and is listed in the ledger (paraphrase).
- The human's three rules of 2026-12-17, item 5 of that day's message; ADV-2026-12-17-39 item 4.
- docs/01 principles 4 and 8; docs/02 (the shell is a client); ADR-010 rules 1, 2 and 5. None is amended.

### 0.2 Facts, by file and symbol, under `frontends/shell/src`

- `layout/layoutState.ts`, `initialLayoutState`: the Inspector is open on Layer at the first layout.
- `layout/layoutState.ts`, `effectiveSizes`: opening or closing the Inspector changes the map's width; a tab switch changes no size.
- `layout/StudioLayout.tsx`: owns the layout state. App cannot change it, and is told only whether the Table tab shows (`onTableShownChange`). `revealProblems` is a button in the frame that opens a region and selects a tab through `apply`. `attentionOthers` is the App fact that shows it.
- `canvas/pickedHere.ts` exports a function `clickAnswer`, the click's column of the pick rules. The prop of the same name in section 2.1 is another thing.
- `layout/StudioLayout.tsx`, `apply` and `recordLayoutAction`: each step writes one class-C row, `layout.toggleInspector` or `layout.selectInspectorTab`. Both rows are in `console/surfaceRegistry.ts`.
- `layout/regionParts.tsx`, `TabList`: the Feature tab's head is the button with id inspector-tab-feature.
- `layout/layoutConstants.ts`, `STATUS_BAR_HEIGHT_PX`: 48, two lines, then the bar scrolls inside. `styles.css`, `.status-bar`: flex, wrapping, that fixed height.
- `feature/FeatureTab.tsx`: the type `LastClick`; `lastClickLine`, which is not exported; `FeatureTab` shows the line in every kind.
- `App.tsx`: `handleClickPick` sets `lastClick`; a new open sets it to null; `sessionEnded` is null until the session ends.
- `App.selection.test.tsx`, RB14: holds the ruling of 2026-10-09. It is not edited.
- `layout/layoutBoundary.test.ts`: a file under `layout/` imports nothing from `skp/`, `streaming/`, `residency/` or `canvas/`. It does not cover `feature/`; that the layout imports nothing from there is read by both gates.
- `e2e/selection.mjs`, E-STATUS-HEIGHT: reads the status bar's first child. `e2e/layout.mjs`, E-FOCUS: expects no focus stop in the status bar, with nothing clicked.

### 0.3 The defect as read

With the Inspector closed, or open on Layer or Style, and Activity closed, a click on one feature, on a feature while another is pinned, or on nothing changes no text the user can read. The hover readout, where it already names the feature under the pointer, stays as it was. Two cases change a text: with Activity open on Console, a click that inspects, clears or selects adds a row there; and a Select click takes away a standing ended-selection notice. The Feature tab's own text changes out of sight. Nobody has run it.

### 0.4 Hypotheses

- **H1.** At 1280 x 801 and 1600 x 900, after an open of the fixtures of section 3, the answer and its button lie whole inside the status bar, and every status item that was whole before the click is whole after it. Settled by E-CA-CLOSED and E-CA-TAB. If false: stop 2.
- **H2.** The answer stands last in the status bar, so the bar's first child is what it is today and E-STATUS-HEIGHT reads what it reads today. Settled by the selection suite at the head. If false: stop 3.
- **H3.** The live region is spoken by a screen reader. Not settled here: walkthrough only.

### 0.5 Reuse index

Pasted by the custodian from `reuse.mjs`, byte for byte, on 2026-12-23:

```
$ node tools/reuse.mjs "status bar"
No prior art recorded for "status bar". Research it before planning an implementation.
$ node tools/reuse.mjs "live region"
No prior art recorded for "live region". Research it before planning an implementation.
$ node tools/reuse.mjs "feature identify click"
No prior art recorded for "feature identify click". Research it before planning an implementation.
```

## 1. May and may not claim

May claim: the claims of section 4, on Windows with WebView2.

May not claim:
- any speed;
- macOS or Linux;
- that a screen reader speaks the line;
- that the values are readable without a press;
- that the answer is always in sight: where the status items leave no room for the answer in the bar's two lines, it comes below them and is seen only when the bar is scrolled. By reading, and by the reviewer's model of the widths, at 1280 that is so when the view is over the render budget and filling has finished, and when the attributes-not-held text or an ended-selection notice stands;
- that pressing the button leaves the map's width as it was;
- anything of the human's third rule for the button: section 2.3 says what is ruled of it;
- that the Feature tab shows the clicked feature after a click in Select or while another feature is pinned;
- that the answer still holds after a pan, a zoom, a filter, a Clear, a tool switch or an unpin: it tells of the last click and stays until the next click, a new open or the end of the session;
- that a second click with the same answer is seen or spoken: it changes no text;
- that the keyboard focus is kept when the button leaves the page for another reason than its own press.

## 2. The change

### 2.1 By file and symbol

| File | Symbol | Change |
|---|---|---|
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true; when the kept feature is the one clicked, S1. Nothing: S6, `more` false. Several: the tab's own two sentences, `more` false. Below the pixel rule: S3a; too many: S3b; both `more` false. Session ended: null. No coordinate in any of them |
| `feature/FeatureTab.tsx` | `lastClickLine` | The two sentences for several are held once and read by both functions. The sentence for nothing stays the tab's alone. What the tab renders is unchanged, byte for byte |
| `layout/StudioLayout.tsx` | prop `clickAnswer?: { readonly text: string; readonly more: boolean } \| null` | New. The type is written in place; the layout imports nothing from `feature/` |
| `layout/StudioLayout.tsx` | `featureShown` | `state.inspector.open && state.inspector.tab === "feature"` |
| `layout/StudioLayout.tsx` | the footer | Last in the bar, after every status item: one group, always mounted. In it, an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise. After that element, only while a text shows and `more` is true, the button with S4. The button is outside the live region |
| `layout/StudioLayout.tsx` | `revealFeature` | The two steps of `revealProblems`, for the Inspector and its Feature tab. After the frame has shown the tab, the focus goes to the tab's head, since the pressed button leaves the page |
| `App.tsx` | the `StudioLayout` call | `clickAnswer` is `clickAnswerOf(lastClick)` while a dataset is on the map, a last click stands and `sessionEnded` is null; else null |
| `styles.css` | the group of the answer and its button | Text and button within one line of the bar, the group not wrapping inside; no colour of an alert. While empty the group takes no width and no gap and starts no line, and the live region stays in the accessibility tree: no `display: none`, no `visibility: hidden`, no `hidden` attribute |

Not changed: `layoutState.ts`, `contributions.ts`, `actionRegistry.ts`, `surfaceRegistry.ts`, `clickEffect.ts`, `handleClickPick`, everything under `canvas/`, the hover readout, the list, the kernel, the wire, `src-tauri` and its `capabilities/`.

### 2.2 The seams

| Seam | The interface as it is | Product caller | End-to-end test |
|---|---|---|---|
| App to `StudioLayout`, `clickAnswer` | App already gives it facts such as `attentionOthers` | `App.tsx` | E-CA-CLOSED |
| `clickAnswerOf` | takes `LastClick`, which `clickEffect` makes | `App.tsx` | E-CA-CLOSED |
| the button to the layout state | `apply`, inside `StudioLayout` | the button itself | E-CA-OPEN |

### 2.3 The human's three rules

| Rule | Touched | How it is kept | Test that holds it |
|---|---|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | Yes: a new button | The button opens a tab; it uses and changes no record. The text beside it names the feature clicked and, where another is pinned, that one too. The button's words do not say which feature the tab shows | `CA1`, `CA2` |
| "Scrolling never changes a control that is not open." | No | No wheel or scroll handler and no field is added; the answer lies outside the map | read by both gates |
| "Opening a tool never moves the map." | Yes | For the click and the answer: a click opens nothing, and the answer coming or going changes no size of the frame and no camera. For the button nothing is claimed of this rule. It opens the Inspector if it is closed, selects the Feature tab and takes the focus to its head; in how an opening Inspector treats the map it does what the Inspector's own control does today and nothing more, and the piece changes nothing in how an opening Inspector treats the map (ADV-2026-12-23-09 item 2, point 4; ADV-2026-12-23-14 item 6). Whether that meets the rule of 2026-12-17 stays with the question on the pin of the same day, which ADV-2026-12-17-39 item 5 brings to the human when the side panels are next changed | For the click and the answer: `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited. For the button: none |

### 2.4 Strings, by place and purpose; the words are the advisor's (ADV-2026-12-23-14 item 4)

| Id | Place | Purpose |
|---|---|---|
| S1 | the status bar | the last click was on one feature, named by its id. No coordinate |
| S2 | the status bar | the same, and that the feature named by the second id was pinned at the click, so the click left it inspected. In the past, since a later unpin does not change the line |
| S3a, S3b | the status bar | the two refusals, each led by "Last click:" and in the past, since a later zoom does not change the line |
| S4 | the button beside S1 or S2 | opens the Feature tab |
| S5 | the new walkthrough Part | the rows of section 7.1 |
| S6 | the status bar | the last click found no drawn feature at that place; the bar's own words and no statement about the file |

Reused byte for byte: the tab's two sentences for several, which are the advisor's. Not reused: the tab's sentence for nothing and HOVER_BELOW_RESOLUTION_TEXT, which the human has sat or approved for the places where they stand, and HOVER_TOO_MANY_TEXT, which speaks in the present and of "here" (ADV-2026-12-23-14 items 2 and 3). The two "Last click" lines of the tab that carry the placeholder mark keep it.

The six strings, one line each in the order S1, S2, S3a, S3b, S4, S6; 408 bytes with the five line breaks between them, sha256 da742109d501e3962d79827f2a0db16b677eede9d3a54e840ccb084785583f6c. The words in braces are filled by the code. A clause a build gate finds untrue goes back to the advisor before the merge.

```
Last click: id {id}.
Last click: id {id}. Id {kept} was pinned and stayed inspected.
Last click: nothing was picked. At that zoom the features the map holds were, on average, too small on the screen. Zooming in helps.
Last click: too many features or parts were drawn there for the app to list them. Zooming in can help where they lie apart.
Open the Feature tab
Last click: no drawn feature was found there.
```

### 2.5 Portability

No shortcut, path or platform branch is added.

## 3. Fixtures

No new fixture. The e2e steps use polygons-overlap.parquet: its row 3 for one feature, the overlap of rows 0 and 1 for several, a place 10 m west of row 0 for nothing, and the coarse zoom of E-SF-COARSE for the refusal. The kernel's generator is run first.

## 4. Claims, tests and mutations

### 4.1 Claims

| Claim | Falsified by |
|---|---|
| C1. With the Feature tab out of sight, a click on one feature, on one while another is pinned, on nothing, on several, on too many, or refused by the pixel rule puts a sentence about it in the status bar | `CA1`, `CA2`, `CA6`, E-CA-CLOSED, E-CA-TAB |
| C2. No click switches the Inspector's tab or opens it | `CA6`, RB14, E-CA-TAB |
| C3. The answer coming or going changes neither the map's size nor its camera | `CA5`, E-CA-CLOSED, E-CA-TAB |
| C4. The button opens the Inspector if it is closed, selects Feature, takes the focus to the tab's head and writes only the layout's own rows | `CA3`, E-CA-OPEN |
| C5. With the Feature tab in sight the bar shows no answer and no button | `CA2`, E-CA-OPEN |
| C6. A new open and the end of the session take the answer away | `CA8` |
| C7. A Select click is answered in the same way, and what it does is unchanged | `CA7` |

### 4.2 Unit and render tests

All eight are red on the base: the function, the prop or the answer is not there. `CA5` is red there only because it first asserts that the answer is on the page. RB14 is green on the base and stays green unedited.

| Test, exact name | File | Case |
|---|---|---|
| `CA1: the click's answer names the feature by id and no coordinate, says every other kind in words, and is none once the session ended` | `feature/FeatureTab.test.tsx` | a pick with an anchor; one kept by a pin; the kept one clicked itself; nothing; several with 1 and with 2 found; the two refusals; both session-end reasons. Every text is compared whole, those of section 2.4 with the words there |
| `CA2: the status bar shows the click's answer while the Feature tab is out of sight, and neither answer nor button while it shows` | `layout/StudioLayout.test.tsx` | open on Layer; on Style; closed on Layer; closed with Feature selected; open on Feature; `more` false gives no button |
| `CA3: the answer's button opens a closed Inspector, selects the Feature tab, records the layout rows and takes the focus to the tab` | `layout/StudioLayout.test.tsx` | closed: two rows; open on Style: one row; the focus is on the Feature tab's head |
| `CA4: the answer's live region is on the page before the first answer, empty, and is the same element when the answer comes` | `layout/StudioLayout.test.tsx` | no answer, then an answer, then none; each time its group is the last element of the status bar, and the button is outside the live region |
| `CA5: the answer coming and going changes none of the frame's sizes` | `layout/StudioLayout.test.tsx` | every size variable on the frame, before, during and after; during, the answer's text is on the page. The variables only: this test has no layout, and the real sizes are held by E-CA-CLOSED and E-CA-TAB |
| `CA6: a Navigate click is answered in the status bar on the Layer tab and with the Inspector closed, and neither changes` | `App.selection.test.tsx` | through the real App: one; one with a pin; nothing; several; too many; below the pixel rule |
| `CA7: a Select click is answered in the status bar and leaves the inspected feature as it was` | `App.selection.test.tsx` | one, then nothing |
| `CA8: a new open and the end of the session each take the click's answer out of the status bar` | `App.selection.test.tsx` | an answer stands, then a reopen; an answer stands, then the real session-ended route; a click after it |

### 4.3 Steps in the real app

In `e2e/several-features.mjs`, whose helpers they use, after E-SF-CLOSE, each at 1280 x 801 and 1600 x 900, by the suite's own launch. The layout stands from step to step and the suite's open selects the Feature tab, so each step first reads the Inspector's state and sets the one its case names, and at its end, also after a failure, puts back the state it found. Every wait has the suite's own bounds. Each step has 60 seconds, by a timer the steps bring, since the suite has none for a step.

| Step | Case |
|---|---|
| `E-CA-CLOSED` | The Inspector is closed by its key, then the camera is set. One feature, then nothing, then several (Escape closes the list), then the refusal at the coarse zoom. After each: the answer's text; its rectangle, and the button's where there is one, whole inside the status bar's; every status item whose rectangle was whole inside the bar before the click still whole inside it; the Inspector still closed; the canvas rectangle and the scale's text as before the click; no camera motion in the render trace. After the click on one feature the hover at the same pixel still names it |
| `E-CA-TAB` | The Inspector is open on Style. One feature is clicked. The same checks, and Style is still the selected tab |
| `E-CA-OPEN` | In Navigate with nothing pinned, from a closed Inspector and one feature clicked: the button is focused and pressed with Enter. The Inspector is open, the Feature tab is selected and holds the focus, its id is the one the bar named, the bar's answer and button are gone, and the scale's text is as before. Recorded, not asserted: the canvas width before and after, and where the clicked feature then lies |

All three are red on the base: no answer is in the bar.

### 4.4 Mutations

Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M16 only where the table names one.

| Id | Mutation | Goes red |
|---|---|---|
| M1 | `clickAnswerOf` uses `idLine` in place of the id | `CA1` |
| M2 | `featureShown` reads the tab alone and not whether the Inspector is open | `CA2` |
| M3 | the focus step after the button is removed | `CA3`, `E-CA-OPEN` |
| M4 | the live region is rendered only while it has a text | `CA4` |
| M5 | the status height variable is 72 px while an answer shows | `CA5`, `E-CA-CLOSED`, `E-CA-TAB` |
| M6 | App passes null for `clickAnswer` | `CA6`, `CA7`, `CA8`, the three steps |
| M7 | App passes the answer only while the tool is Navigate | `CA7` |
| M8 | App's condition on `sessionEnded` is dropped | `CA8` |
| M9 | in `styles.css` the answer gets a top margin of 48 px, so it lies outside the bar | `E-CA-CLOSED`, `E-CA-TAB` |
| M10 | `handleClickPick` clicks the Feature tab's head after an inspection (RB14's own mutation) | RB14, `CA6`, `E-CA-TAB` |
| M11 | `revealFeature` leaves out opening the region | `CA3`, `E-CA-OPEN` |
| M12 | the group is rendered first in the bar | `CA4` |
| M13 | `featureShown` is always false | `CA2`, `E-CA-OPEN` |
| M14 | a new open no longer sets `lastClick` to null | `CA8` |
| M15 | `clickAnswerOf` answers a click on nothing with the tab's sentence in place of S6 | `CA1` |
| M16 | `clickAnswerOf` exchanges S3a and S3b | `CA1` |

## 5. Stops

The worker stops and reports, and changes nothing more, if:

1. a symbol of section 0.2 is not as stated at the base and the change depends on it;
2. the answer or its button does not lie whole inside the status bar at one of the two sizes, or a status item that was whole before a click is not whole after it (H1);
3. an existing test or suite step must be edited for the piece to pass; RB14, E-STATUS-HEIGHT, E-FOCUS and E-SCALE by name;
4. a file outside section 7 must change;
5. a mutation does not go red, or a test its row names stays green;
6. a click changes the canvas rectangle or the camera;
7. the change needs a new action id, a new console row, a new layout field or a new page command.

A refused command stops the work and is quoted whole.

## 6. Instruments

No timed run, no cost series and no change to the development hooks.

## 7. Files and ceilings

| File | Product | Test |
|---|---|---|
| `frontends/shell/src/feature/FeatureTab.tsx` | 28 | |
| `frontends/shell/src/layout/StudioLayout.tsx` | 34 | |
| `frontends/shell/src/App.tsx` | 4 | |
| `frontends/shell/src/styles.css` | 14 | |
| `frontends/shell/src/feature/FeatureTab.test.tsx` | | 40 |
| `frontends/shell/src/layout/StudioLayout.test.tsx` | | 110 |
| `frontends/shell/src/App.selection.test.tsx` | | 90 |
| `frontends/shell/e2e/several-features.mjs` | | 110 |
| Sum | 80 | 350 |

Eight files, 430 lines. Ceiling: 495 lines, insertions and deletions together. Over it, the overrun is recorded as class 8 and this section is not edited.

### 7.1 Documents

- `frontends/shell/MANUAL-WALKTHROUGH.md`: one new Part at the next free letter, with a blank result log and three rows: Inspector closed, Style open, and the button. The first two ask whether the user saw the answer and where they looked first; the third asks whether they saw the button and, if a screen reader is at hand, whether the answer was spoken. Their words are the architect's (S5 in `state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-form-gate-architect.md`), with the file to open named before the first; both build gates read them against the built app and the advisor fences them then, with the note. No existing row is edited. A dated note goes under Part W's result log: from this piece's merge, at row W7, with the Feature tab out of sight, the click's answer comes in the status bar, and the selection does not change.
- `frontends/shell/e2e/README.md`: the three steps, in the entry of the several-features suite.
- `KNOWN-LIMITATIONS.md`: one new item at the next free number (ADV-2026-12-23-14 item 1). Its purpose: where the status items leave no room for the answer in the bar's two lines, the answer is out of sight and that click stays silent to the eye. Its draft words, with a clause table, are in the reviewer's narrow read of this form; both build gates say of each clause true or not against the built app, and the advisor fences them before the merge.
- `QUICKSTART.md`: no edit; no sentence becomes untrue.
- The ledger: the new status bar text is listed as a migration-inventory item, by the custodian.

## 8. Block on sight

1. A map click that opens, closes or switches a panel.
2. An element of this piece over the map, or in the attention strip.
3. RB14 edited.
4. A coordinate in the bar's answer.
5. The hover readout, the list or the tab's own last-click line changed in what it shows.
6. A new action id, slash word or console row.
7. A timer that removes the answer.
8. A string of section 2.4, or the limitation item of section 7.1, merged in words the advisor has not ruled.
9. One of the human's requests AC1, AC2, AC8, AC9, AB7 or W3 done in passing.

## 9. Order, gates and closing

1. This form, committed with its node's gate line, after the reviewer's and the architect's form gates, the advisor's ruling and the reviewer's narrow read of the custodian's words.
2. Commit 1: the three product files with the six strings of section 2.4, and the unit and render tests. Commit 2: `styles.css` and the e2e steps. Commit 3: the mutations' records. Commit 4: the documents, with the walkthrough rows and the limitation item in their draft words. Commit 5, after the build gates: those words as the advisor fences them, and nothing else.
3. Checks before the gates: typecheck; the shell's whole unit suite; the governance checks, namely the cite check, the quote check, the test-name check and the mutation check.
4. Runs, each once, by the suites' own launch at port 5180 with CDP 9223, the audit log under the run's folder, each with a time limit and a log-size bound: several-features whole, selection, layout, command-bar.
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of rules one and two kept or not, of rule three the same for the click and the answer only, and of the button only whether it does what section 2.3 says of it. Each says of every clause of the six strings true or not against the code, and whether the bar's sentence for a click on nothing keeps clause 5 of Amendment 5 of ADR-028 as it then stands on main (ADV-2026-12-23-14 items 4 and 8).
6. The closing amendment: references and hashes only, with one line for each claim naming the test that proves it.

## 10. Amendments

None yet.


### Amendment 1 (2026-12-23, class 2, before any code): the base is the head of several features, and not main after its merge

**Authority:** ADV-2026-12-23-31. Written by the custodian. The merge of several features waits for the human; both of its build gates have passed at that head (reviewer: `state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-reviewer.md`; architect: `state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-architect-second-message.md`).

1. **The base** is 2fe54649896ad26a4d18b0f813111ca0a40fb762, the head of `cut/several-features-under-the-pointer` at which both of that piece's build gates passed. It takes the place of "main after the piece for several features under the pointer is merged" in the base paragraph. The branch is `cut/a-click-is-answered-in-the-status-bar`.
2. **Section 0.2 at the base.** The custodian read every symbol of it at that head on 2026-12-23, by name: each stands as section 0.2 states it. The type `LastClick` holds the six kinds section 2.1 speaks of: a feature, with the feature kept pinned beside it, nothing, below the pick resolution, several with their number, too many, and the session's end. The worker reads all of them again before the first line of code; a symbol that is not as stated is stop 1.
3. **The ceilings** of section 7 are counted against that base and not against main, `e2e/several-features.mjs` included: `git diff --numstat 2fe54649896ad26a4d18b0f813111ca0a40fb762...HEAD`.
4. **What a click answers can still change.** The parts the base paragraph names are read again, and done again where needed, if a change of the click is built in several features after this build starts, or if the human's word on that piece's draft changes an answer: `clickAnswerOf`; S1, S2, S3a, S3b and S6; the coarse zoom in section 3; C1 and C7; `CA1`, `CA6` and `CA7`; E-CA-CLOSED. That cost is taken knowingly (ADV-2026-12-23-31 item 2 (d)). What is found is recorded here.
5. **The pull request** is a draft until several features is on main. Then the branch takes main in once, by a merge commit, with the reviewer's narrow read. The walkthrough's Part letter and the number of the limitation item are taken at that main-in; until then both stand in the branch as the next free ones at the base, and the main-in changes them where they are taken.
6. **Section 9 item 5.** Both build gates read the bar's sentence for a click on nothing against clause 5 of Amendment 5 of ADR-028 as the base holds it, and say so. That one clause is signed only by a short second word of each gate, given after the advisor's last fence of that amendment is on main and this branch has taken main in. The merge check asks for both second words.
7. **Places:** this build takes no reading place from the build gates of P-A or of several features, nor from the narrow reads of P-B's Amendment 2.

Not changed: section 1, the strings, the seams, the tests, the mutations, the stops and the ceilings themselves.
