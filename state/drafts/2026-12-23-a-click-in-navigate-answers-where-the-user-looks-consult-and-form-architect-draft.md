CLICK ANSWER DRAFTED AT 16a68645f: silent cells today 24; way e; third rule kept; the human's to decide none; form full; claims 7; tests 11; mutations 11; files 8; product lines about 80; test lines about 350; strings owed 5; a run before the gates no; posture docs/09 changes nothing, admission changes nothing, page calls changes nothing; open points 9

REPORT PATH: state/drafts/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-consult-and-form-architect-draft.md

By reading alone. Nothing was changed or run. Code: `D:/wt/sf-build-1222` at 16a68645f1093fa3bac778fc93a03264796e2878. Records: `D:/wt/read-main-1d1ebfe8` at 1d1ebfe8abbda246a3ded48834efd8a6de872271. Shell paths below are under `frontends/shell/`. "Verbatim" means copied from the named file; everything else is paraphrase.

**The finding that decides the consult.** The human has already ruled on ways (a) and (b), in `state/directives/2026-10-09-rulings-on-the-eight-forms.md`, item 4, OPEN-2 (verbatim): "In Navigate, a click on a feature inspects only. It does not switch the Inspector's tab and does not open a closed Inspector. Row V3 also asks me whether I expected the Feature tab to come forward."
- Test RB14 in `src/App.selection.test.tsx` holds this. Its recorded mutation is exactly way (a).
- The row was asked as W3. The human answered in `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md` (verbatim): "W3: I mean, I didn't know what to expect, but there's not much difference in the tab between inspection and selection, it should be thought out better, it's useful for sure but we need to better differentiate". That does not overturn the ruling.
- The 2026-12-22 consult did not name either.

# 1. What happens today

The first layout is `initialLayoutState`: the Inspector is open on its Layer tab. So the silence is on the default layout, not only after closing something.

"SILENT" means no readable text changes. "Standing" means a sentence for that state was normally already on the screen before the click (the hover readout, `HoverReadoutView`), and the click changes nothing.

| Tool | Click's answer | Inspector closed | Open on Layer or Style | Open on Feature |
|---|---|---|---|---|
| Navigate | one feature | SILENT. The amber outline moves (`highlight` in `App.tsx`) | SILENT, the same | `.feature-id`, attributes, last-click line |
| Navigate | one, another pinned | SILENT. Not even the outline changes | SILENT, the same | last-click line names both |
| Navigate | none | SILENT. An unpinned outline goes | SILENT, the same | the inspected block clears; last-click line |
| Navigate | several | the list opens over the map (`PickList`): readable | the same | the list and the last-click line |
| Navigate | too many | SILENT, standing | SILENT, standing | last-click line |
| Navigate | zoom-in refusal | SILENT, standing | SILENT, standing | last-click line |
| Navigate | session ended | SILENT, standing (readout and attention strip) | the same | last-click line |
| Select | one feature | SILENT. The blue outline changes; the count is only in the tab | SILENT, the same | count and last-click line |
| Select | one, another pinned | SILENT, as the row above (`clickEffect` ignores the pin in Select) | the same | count and last-click line |
| Select | none | SILENT. Nothing at all changes | SILENT, the same | last-click line |
| Select | several | the list opens: readable | the same | the list and the last-click line |
| Select | too many | SILENT, standing | SILENT, standing | last-click line |
| Select | zoom-in refusal | SILENT, standing | SILENT, standing | last-click line |
| Select | session ended | SILENT, standing | the same | last-click line |

- **The count.** 24 of 42 cells are silent, 12 in each tool. In 12 of the 24 a sentence was already standing. The other 12 (one feature, one with a pin, none) have no words at all.
- **Two side facts in Select.**
  - A click refused because the selection is full says so in the Feature tab only (`noticeText`, kind "refused").
  - A Select click after an ended selection removes the status bar's notice, so there the page does change.
- **What already opens the Inspector or switches a tab by itself**, all in `StudioLayout`:
  - `runAction`: `layer.revealStyle`, `layer.revealExport` and `layer.revealTable`.
  - `revealProblems`, the attention strip's button.
  - Each is a command or a button the user pressed. No click on the map does it.

# 2. The ways

The third rule needs one fact first. `effectiveSizes` gives an open Inspector its width plus `SPLITTER_PX`, by default 340 + 6 px, and takes it from the map.
- `WorkingCanvas` then runs `onResize`. It writes no camera, and the view keeps its target at the canvas centre.
- So by reading, the drawn features slide left by half the lost width, about 173 px, although the camera's own numbers stay. A tab switch alone changes no size.

| Way | What the user sees | Keyboard, screen reader | Rule 1 (records) | Rule 2 (scrolling) | Rule 3 (map) |
|---|---|---|---|---|---|
| (a) switch an open Inspector to Feature; nothing when closed | The values at once if it is open. Still silent when closed | Focus stays; nothing is announced | not touched | kept | kept |
| (b) also open a closed Inspector | The values always | the same | not touched | kept | **Broken.** The map narrows and the clicked feature slides from under the pointer |
| (c) a line and a button over the map | The answer near the pointer | A live region and a button are possible | kept | Needs its own care: a wheel over the line | kept |
| (d) a mark on the tab's head or the closed edge | That something is new, not what. When closed there is no tab head, only the top bar's button | The mark needs a spoken form | not touched | kept | kept |
| **(e) the line and the button in the status bar, outside the map** | "Last click: ..." in the bar under the map, and a button to the Feature tab | A live region announces it; the button is a normal Tab stop; focus follows a press | kept: it names the one record | kept: no wheel handler, no field | kept: the bar has one fixed height |

**Someone who had Style open on purpose.**
- Under (a) and (b) they lose it at every click. A person checking values while colouring a layer clicks Style again each time.
- Under (c), (d) and (e) they lose nothing until they press the button. After that, one click on the Style tab brings them back.

**Why (e) and not (c).** (c) meets a rule of the human's.
- The direction of 2026-09-23, item (d), in `state/directives/2026-09-23-entry-119-and-map-studio.md` (verbatim): "Add no new permanent elements to the canvas status stack or over the map. If a piece needs to show something new, put it in an existing component and list it in the ledger as a migration-inventory item."
- The migration plan's rule 11 adds (verbatim): "Messages and status have homes outside it from milestone 1."
- The choice list passed because it is temporary and takes the focus. A line that stands until the next click is not temporary. A line on a timer goes before a slow reader or a screen reader is done.
- The status bar is one of the homes the rule names. It is fixed at 48 px (`STATUS_BAR_HEIGHT_PX`), so nothing in it can resize the map. With Activity closed it lies directly under the hover readout.

**The attention strip is not a candidate.** Its row grows with its content, so it would resize the map.

# 3. Recommendation

**Way (e).** While the Feature tab is out of sight, the status bar says in one line what the last click found. For a click on a feature it also has a button that opens the Feature tab.
- It ends the silence on the default layout. It keeps the human's ruling and RB14 unedited. It adds nothing over the map, no layout state, no action and no command word.
- It follows a pattern already in the code: `attentionOthers` and `revealProblems`. App gives a fact, and the layout draws it with a button.

**What it leaves.**
- The bar names the feature by id only. The values still need one press.
- The bar is further from the pointer than a line over the map.
- The four session-ended cells stay as they are, on purpose: the attention strip already says it.
- In Select the bar says what was clicked, not the new count.
- Pressing the button with the Inspector closed narrows the map, as Ctrl+I, `/colour` and `/export` do today.

**The human's requests it comes near.** None is done, and none is made harder.
- **AC1** (a separate readout of the place clicked): the bar shows no coordinates.
- **AC2** (why a value is NULL or not shown): untouched.
- **AC8** (what a Cancel stopped): untouched.
- **AC9** (hover fields for each layer): untouched; the hover readout is not edited.
- **AB7** (what the step does beyond moving the focus): untouched.
- **W3** (inspecting against selecting): untouched. The bar says "last click", not which of the two.

# 4. Is any part the human's to decide

**None under way (e)**, by the record.
- Ways (a) and (b) would be theirs: they reverse item 4 of 2026-10-09.
- Way (c) would be theirs, or needs a reading of item (d) of 2026-09-23 that I would not make for them.
- **Two sentences are avoided on purpose.** The tab's two "Last click" lines for a feature keep their placeholder mark until their wording tells the feature's coordinates from the pointer's (rows 168 and 169, ADV-2026-12-06-06). The bar uses its own words, with the id and no coordinate, so it neither uses nor settles them.
- **One sentence is reused as it stands:** "Last click: no feature there." It is unmarked and read as the human's yes.
- **KNOWN-LIMITATIONS items that speak of the click or the tab:** 36, 38 and 52 are the worker's draft wording. 40 and 41 are drafts for the human's sight. 51 is the advisor's. 58 and 60 are the human's. None becomes untrue, so none is edited.

# 5. Which form

**Full form, both gates.** `governance/AUTONOMY.md` §21c allows the short form only with no new user-visible behaviour, and this is one. The changed lines with tests are also over 150. No ADR, wire, security or guarantee text changes. Path: `governance/forms/frontends/A-CLICK-ANSWERS-WITH-THE-FEATURE-TAB-OUT-OF-SIGHT-PREREGISTRATION.md`

````markdown
# A click is answered in the status bar while the Feature tab is out of sight: preregistration

**Node:** click-in-navigate-shows-nothing-when-the-inspector-is-closed. **Drafted by** the architect, by reading at 16a68645f1093fa3bac778fc93a03264796e2878, 2026-12-23. **Committed before any code.** Sections 0 to 9 are not edited after the commit; changes go to section 10.

**Class: full form, both gates.** New user-visible behaviour, and over the size threshold of `governance/AUTONOMY.md` §21c. No ADR, wire, security or guarantee text changes.

**Grounds** (ADV-2026-11-18-02 item 2): architecture.

**Base.** The branch is cut from main after the piece for several features under the pointer is merged. Every symbol in section 0.2 is read again at the base before the first line of code. A symbol that changed is recorded in section 10 before the code that depends on it.

## 0. Disclosure

### 0.1 Authority

- ADV-2026-12-22-06 item 6: the node, S3, and its place in the order.
- The human's ruling of 2026-10-09, `state/directives/2026-10-09-rulings-on-the-eight-forms.md`, item 4, OPEN-2: a Navigate click does not switch the Inspector's tab and does not open a closed Inspector (paraphrase). This piece keeps it.
- The human's direction of 2026-09-23, `state/directives/2026-09-23-entry-119-and-map-studio.md`, item (d), and the migration plan's section 2, rule 11: no new permanent element over the map; a new thing goes into an existing component and is listed in the ledger (paraphrase).
- The human's three rules of 2026-12-17, item 5 of that day's message; ADV-2026-12-17-39 item 4.
- docs/01 principles 4 and 8; docs/02 (the shell is a client); ADR-010 rules 1, 2 and 5. None is amended.

### 0.2 Facts, by file and symbol, under `frontends/shell/src`

- `layout/layoutState.ts`, `initialLayoutState`: the Inspector is open on Layer at the first layout.
- `layout/layoutState.ts`, `effectiveSizes`: opening or closing the Inspector changes the map's width; a tab switch changes no size.
- `layout/StudioLayout.tsx`: owns the layout state. App has no handle to it. `revealProblems` is a button in the frame that opens a region and selects a tab through `apply`. `attentionOthers` is the App fact that shows it.
- `layout/StudioLayout.tsx`, `apply` and `recordLayoutAction`: each step writes one class-C row, `layout.toggleInspector` or `layout.selectInspectorTab`. Both rows are in `console/surfaceRegistry.ts`.
- `layout/regionParts.tsx`, `TabList`: the Feature tab's head is the button with id inspector-tab-feature.
- `layout/layoutConstants.ts`, `STATUS_BAR_HEIGHT_PX`: 48, two lines, then the bar scrolls inside. `styles.css`, `.status-bar`: flex, wrapping, that fixed height.
- `feature/FeatureTab.tsx`: the type `LastClick`; `lastClickLine`, which is not exported; `FeatureTab` shows the line in every kind.
- `App.tsx`: `handleClickPick` sets `lastClick`; a new open sets it to null; `sessionEnded` is null until the session ends.
- `App.selection.test.tsx`, RB14: holds the ruling of 2026-10-09. It is not edited.
- `layout/layoutBoundary.test.ts`: a file under `layout/` imports nothing from `skp/`, `streaming/`, `residency/` or `canvas/`.
- `e2e/selection.mjs`, E-STATUS-HEIGHT: reads the status bar's first child. `e2e/layout.mjs`, E-FOCUS: expects no focus stop in the status bar, with nothing clicked.

### 0.3 The defect as read

With the Inspector closed, or open on Layer or Style, a click on one feature, on a feature while another is pinned, or on nothing changes no text on the page. Nobody has run it.

### 0.4 Hypotheses

- **H1.** At 1280 x 801 and 1600 x 900 the answer and its button lie whole inside the status bar, beside the items that stand after an open. Settled by E-CA-CLOSED and E-CA-TAB. If false: stop 2.
- **H2.** The first child of the status bar being the empty answer leaves E-STATUS-HEIGHT able to tell the notice's second line. Settled by the selection suite at the head. If false: stop 3.
- **H3.** The live region is spoken by a screen reader. Not settled here: walkthrough only.

### 0.5 Reuse index

Pasted by the custodian from `reuse.mjs`, byte for byte, before the commit.

## 1. May and may not claim

May claim: the claims of section 4, on Windows with WebView2.

May not claim:
- any speed;
- macOS or Linux;
- that a screen reader speaks the line;
- that the values are readable without a press;
- that the bar never hides another item when it holds more than two lines;
- that pressing the button leaves the map's width as it was.

## 2. The change

### 2.1 By file and symbol

| File | Symbol | Change |
|---|---|---|
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true. Nothing and several: the tab's own words, `more` false. The two refusals: S3 and the text of HOVER_BELOW_RESOLUTION_TEXT or HOVER_TOO_MANY_TEXT, `more` false. Session ended: null. No coordinate in any of them |
| `feature/FeatureTab.tsx` | `lastClickLine` | The words for nothing and several are held once and read by both functions. What the tab renders is unchanged, byte for byte |
| `layout/StudioLayout.tsx` | prop `clickAnswer?: { readonly text: string; readonly more: boolean } \| null` | New. The type is written in place; the layout imports nothing from `feature/` |
| `layout/StudioLayout.tsx` | `featureShown` | `state.inspector.open && state.inspector.tab === "feature"` |
| `layout/StudioLayout.tsx` | the footer | First in the bar: an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise. After it, only while a text shows and `more` is true, the button with S4 |
| `layout/StudioLayout.tsx` | `revealFeature` | The two steps of `revealProblems`, for the Inspector and its Feature tab. After the frame has shown the tab, the focus goes to the tab's head, since the pressed button leaves the page |
| `App.tsx` | the `StudioLayout` call | `clickAnswer` is `clickAnswerOf(lastClick)` while a dataset is on the map, a last click stands and `sessionEnded` is null; else null |
| `styles.css` | the answer and its button | Text and button within one line of the bar; no colour of an alert; no gap while empty |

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
| "An operation says which records it will use, and how many when that is known, beside its button." | Yes: a new button | The text beside the button names the one feature clicked. The button opens a tab and changes no record | `CA1`, `CA2` |
| "Scrolling never changes a control that is not open." | No | No wheel or scroll handler and no field is added; the answer lies outside the map | read by both gates |
| "Opening a tool never moves the map." | Yes | A click opens nothing. The answer coming or going changes no size of the frame and no camera. The button opens the Inspector at the user's own press, as Ctrl+I does today; the map then narrows and no camera is written | `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited |

### 2.4 Strings, by place and purpose; the words are the advisor's after the gates

| Id | Place | Purpose |
|---|---|---|
| S1 | the status bar | the last click was on one feature, named by its id. No coordinate |
| S2 | the status bar | the same, with the pinned feature named by its id as the one still inspected |
| S3 | the status bar, before each of the two refusal texts | that the text tells of the last click and not of the pointer now |
| S4 | the button beside S1 or S2 | opens the Feature tab |
| S5 | the new walkthrough Part | the rows of section 7.1 |

Reused byte for byte: the tab's words for nothing and for several, and the two refusal texts. Until S1 to S4 are ruled they carry the placeholder mark. The two "Last click" lines of the tab that carry the mark keep it.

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

All eight are red on the base: the function or the prop is not there. RB14 is green on the base and stays green unedited.

| Test, exact name | File | Case |
|---|---|---|
| `CA1: the click's answer names the feature by id and no coordinate, says every other kind in words, and is none once the session ended` | `feature/FeatureTab.test.tsx` | a pick with an anchor; one kept by a pin; nothing; several with 1 and with 2 found; the two refusals; both session-end reasons |
| `CA2: the status bar shows the click's answer while the Feature tab is out of sight, and neither answer nor button while it shows` | `layout/StudioLayout.test.tsx` | open on Layer; on Style; closed on Layer; closed with Feature selected; open on Feature; `more` false gives no button |
| `CA3: the answer's button opens a closed Inspector, selects the Feature tab, records the layout rows and takes the focus to the tab` | `layout/StudioLayout.test.tsx` | closed: two rows; open on Style: one row; the focus is on the Feature tab's head |
| `CA4: the answer's live region is on the page before the first answer, empty, and is the same element when the answer comes` | `layout/StudioLayout.test.tsx` | no answer, then an answer, then none |
| `CA5: the answer coming and going changes none of the frame's sizes` | `layout/StudioLayout.test.tsx` | every size variable on the frame, before, during and after |
| `CA6: a Navigate click is answered in the status bar on the Layer tab and with the Inspector closed, and neither changes` | `App.selection.test.tsx` | through the real App: one; one with a pin; nothing; several; too many; below the pixel rule |
| `CA7: a Select click is answered in the status bar and leaves the inspected feature as it was` | `App.selection.test.tsx` | one, then nothing |
| `CA8: a new open and the end of the session each take the click's answer out of the status bar` | `App.selection.test.tsx` | an answer stands, then a reopen; an answer stands, then the real session-ended route; a click after it |

### 4.3 Steps in the real app

In `e2e/several-features.mjs`, whose helpers they use, each at 1280 x 801 and 1600 x 900, by the suite's own launch. Every wait has the suite's own bounds, and each step has 60 seconds.

| Step | Case |
|---|---|
| `E-CA-CLOSED` | The Inspector is closed by its key, then the camera is set. One feature, then nothing, then several (Escape closes the list), then the refusal at the coarse zoom. After each: the answer's text; its rectangle, and the button's where there is one, whole inside the status bar's; the Inspector still closed; the canvas rectangle and the scale's text as before the click; no camera motion in the render trace. After the click on one feature the hover at the same pixel still names it |
| `E-CA-TAB` | The Inspector is open on Style. One feature is clicked. The same checks, and Style is still the selected tab |
| `E-CA-OPEN` | From a closed Inspector and one feature clicked: the button is focused and pressed with Enter. The Inspector is open, the Feature tab is selected and holds the focus, its id is the one the bar named, the bar's answer and button are gone, and the scale's text is as before. Recorded, not asserted: the canvas width before and after, and where the clicked feature then lies |

All three are red on the base: no answer is in the bar.

### 4.4 Mutations

Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M11 only where the table names one.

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

## 5. Stops

The worker stops and reports, and changes nothing more, if:

1. a symbol of section 0.2 is not as stated at the base and the change depends on it;
2. the answer or its button does not lie whole inside the status bar at one of the two sizes (H1);
3. an existing test or suite step must be edited for the piece to pass; RB14, E-STATUS-HEIGHT, E-FOCUS and E-SCALE by name;
4. a file outside section 7 must change;
5. a mutation does not go red, or a set differs from its row;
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

- `frontends/shell/MANUAL-WALKTHROUGH.md`: one new Part at the next free letter, with a blank result log and three rows: Inspector closed, Style open, and the button. Each asks whether the user saw the answer and where they looked. One row asks for a screen reader if one is at hand. No existing row is edited.
- `frontends/shell/e2e/README.md`: the three steps, in the entry of the several-features suite.
- `KNOWN-LIMITATIONS.md` and `QUICKSTART.md`: no edit; no sentence becomes untrue.
- The ledger: the new status bar text is listed as a migration-inventory item, by the custodian.

## 8. Block on sight

1. A map click that opens, closes or switches a panel.
2. An element of this piece over the map, or in the attention strip.
3. RB14 edited.
4. A coordinate in the bar's answer.
5. The hover readout, the list or the tab's own last-click line changed in what it shows.
6. A new action id, slash word or console row.
7. A timer that removes the answer.
8. A string of section 2.4 shipped in words the advisor has not ruled.
9. One of the human's requests AC1, AC2, AC8, AC9, AB7 or W3 done in passing.

## 9. Order, gates and closing

1. This form, committed with its node's gate line, after the reviewer's and the architect's form gates and the advisor's ruling.
2. Commit 1: the three product files and the unit and render tests, with placeholders for S1 to S4. Commit 2: `styles.css` and the e2e steps. Commit 3: the mutations' records. Commit 4: the words, after the advisor's ruling. Commit 5: the documents.
3. Checks before the gates: typecheck; the shell's whole unit suite; the governance checks, namely the cite check, the quote check, the test-name check and the mutation check.
4. Runs, each once, by the suites' own launch at port 5180 with CDP 9223, the audit log under the run's folder, each with a time limit and a log-size bound: several-features whole, selection, layout, command-bar.
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of each rule kept or not. Each checks every clause of S1 to S5 against the code.
6. The closing amendment: references and hashes only, with one line for each claim naming the test that proves it.

## 10. Amendments

None yet.
````

# 6. The posture

- **docs/09:** changes nothing. No new input, file, network or secret surface. The text shown holds ids the tab already shows.
- **The data plane's admission of a consumer (ADR-019, ADR-020):** changes nothing. No request, ticket or origin is touched.
- **What the page may call:** changes nothing. No new command, and `capabilities/` is not edited.

# 7. The order with the pieces behind it

- **Line width:** shares `App.tsx`, `styles.css` and the walkthrough, in other places; either order, the second takes main in.
- **The file's own name beside the shown one:** shares `FeatureTab.tsx` and `App.tsx`. This piece first, since it is far smaller; that one edits the attributes section, not the last-click line.
- **P-B:** shares one member in `App.tsx` and the walkthrough, and its count lengthens the status line in the same bar. The later of the two reads the bar's fit again.

# 8. What a reading cannot settle

| Question | The run that settles it |
|---|---|
| Whether the silence is as read, in the real app | E-CA-CLOSED and E-CA-TAB on the base, both red |
| Whether the answer and button fit in the bar beside the items after an open, at both sizes | E-CA-CLOSED, after the build |
| Which item leaves the bar's two lines when a third long one stands | a row in the new walkthrough Part; not asserted |
| How far the clicked feature slides when the button opens the Inspector | recorded by E-CA-OPEN |
| Whether a screen reader speaks the line, and whether the human sees it there | the walkthrough, at a sitting |

**A run before the form's gates: no.** The layout facts are plain in the code. The one doubt that could change the design, the fit in the bar, needs the build, and it is stop 2.

# 9. Open points for the advisor

1. **The way.** Default: (e). If (c) is wanted, it goes to the human first, under item (d) of 2026-09-23.
2. **Select included.** The node names Navigate only. Default: include it. One rule without a tool condition is smaller, and leaving Select out keeps 12 silent cells.
3. **The two refusals in the bar**, although the readout already says them. Default: yes, with a lead (S3), because after a zoom the bare sentence would read as if it spoke of now.
4. **The button's opening of a closed Inspector narrows the map.** Default: the third rule is kept. The user presses for it, no camera is written, and the human's item 2 of 2026-12-17 says of a pinned panel "the map resizes". The gates should see this reading ruled.
5. **The pin of 2026-12-17, item 2.** ADV-2026-12-17-39 item 5 brings it when side panels are next changed. Default: this piece changes no side panel, so not now.
6. **Id only, no value and no coordinate, in the bar.** Default: yes. It keeps clear of AC1 and of rows 168 and 169.
7. **The answer stands until the next click, the next open or the end of the session**, and comes back when the user leaves the Feature tab. Default: yes, no timer.
8. **The steps go into the several-features suite** and not a new one. Default: yes; its helpers are not exported, and a new suite would copy them.
9. **The full-selection refusal in Select is said in the Feature tab only.** Default: not in this piece; a proposed node if you want it.

# Files read

**Records, whole:**
- the consult `state/consults/2026-12-22-several-features-under-the-pointer-and-the-line-width-control-architect-consult.md`
- in `state/directives/`: ADV-2026-12-22-06; the human's message of 2026-12-17; ADV-2026-12-17-39; `2026-10-09-rulings-on-the-eight-forms.md`
- `governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`

**Records, in part or by search:**
- `governance/PLAN.yaml` (the named nodes); `governance/AUTONOMY.md` (§21)
- in `state/directives/`: the human's sitting answers of 2026-12-06 (four files); `SHELL-MIGRATION-PLAN-2026-10-07.md` (sections 2 to 5); `2026-09-23-entry-119-and-map-studio.md`; ADV-2026-12-06-06; ADV-2026-12-07-05; the December directives, by search
- in `governance/forms/frontends/`: `SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md` (Amendment 1, B6, section 8); `SHELL-STATUS-BAR-ONE-HEIGHT-PREREGISTRATION.md` (sections 0 and 1); `LINE-WIDTH-CONTROL-IN-THE-STYLE-TAB-PREREGISTRATION.md`; `COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`; the other forms, by search
- `state/drafts/2026-12-22-the-files-own-name-beside-the-shown-one-names-piece-3-full-form-lead-data-draft.md`
- `docs/01_Principles.md` (headings, principles, derived rules); `docs/adr/ADR-010-render-frames-origins-boundaries.md` (rules 1 to 7)
- **Not opened:** docs/02, docs/09, ADR-019 and ADR-020. Section 6 rests on the change touching no surface they govern.

**Code, whole:**
- `src/layout/`: `layoutState.ts`, `layoutConstants.ts`, `StudioLayout.tsx`, `contributions.ts`, `actionRegistry.ts`, `regionParts.tsx`, `layoutBoundary.test.ts`
- `src/feature/`: `clickEffect.ts`, `FeatureTab.tsx`, `ToolSwitch.tsx`
- `src/canvas/`: `HoverReadoutView.tsx`, `PickList.tsx`

**Code, in part or by search:**
- `src/`: `App.tsx`, `styles.css`, `App.selection.test.tsx`, `canvas/WorkingCanvas.tsx`, `layout/StudioLayout.test.tsx`, `layout/statusItems.ts`, `feature/FeatureTab.test.tsx`, `console/surfaceRegistry.ts`, `residency/residencyStatus.ts`; the other tests, by search
- `e2e/`: `several-features.mjs`, `selection.mjs`, `layout.mjs`, `lib.mjs`, `README.md`
- `package.json`, `MANUAL-WALKTHROUGH.md`, and at the repository's root `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `README.md` and `kernel/tests/manual_walkthrough_fixtures.rs`

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's consult and the draft of the full form, as it arrived (33988 bytes, sha256 74356c3aed59eb7aef8fe57c463395293e8c87c9400a2a9acd8f041ef171a78d). A draft: nothing is built on it, and the way is the advisor's to rule before the form gates. The custodian checked the human's words it quotes from the messages of 2026-09-23, 2026-10-09, 2026-12-06 and 2026-12-17 against the filed records: they stand there.*
