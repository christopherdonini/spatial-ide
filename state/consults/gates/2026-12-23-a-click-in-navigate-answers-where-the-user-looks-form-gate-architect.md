VERDICT: PASS WITH NOTES — a click in Navigate answers where the user looks, form gate, architect: blocking 3 (carried by 10 pairs); corrections 25; the way e stands; rules one and two kept 2 of 2; places that claim rule three 2; items the new line can move or cut 7 as drafted (after the pairs: none cut, line one can rise); the human's to decide none; open points the form follows as ruled 8 of 9; sections untrue after a coming piece 7; posture (a) docs/09 changes nothing (b) data-plane admission changes nothing (c) what the page may call changes nothing

REPORT PATH: state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-form-gate-architect.md

Reviewed: form-ca.md at main d1ea8d1b04d78b2fdb9ac2024cea44d7e4db2b13, code at 16a68645f

Every test or mutation outcome below is a PREDICTION from reading; nothing was run. Pixel widths are arithmetic from the filed 7.04 px per character of `SHELL-STATUS-BAR-ONE-HEIGHT-PREREGISTRATION.md` Amendment 3, not measured. No claim about speed is made.

## Named first (ruling item 5): a sentence of the human's that the drafted line would cut

As drafted the answer stands FIRST in the bar, so every click pushes the residency sentence right.

- **The sentence:** `SETTLED_PARTIAL_SUFFIX` in `residency/residencyStatus.ts`, the human's own wording of 2026-09-05: " Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
- **When:** over budget and settled, at 1280. Base plus suffix is about 217 characters, about 1544 px. The bar gives its items 1256 px, so the sentence already takes both lines. With an answer before it, its second text line falls below the 48 px and is cut; the file-watch item and the scale go out whole.
- **Correction:** the answer goes LAST, as one group (A6, A11, A12, A18). No item is then cut or pushed sideways.
- **Price:** where the items already fill two lines, the answer itself is out of sight until the bar is scrolled, and that click stays silent as today. This is for the advisor (see "To the advisor", 1).

## What blocks

1. **Placement (Correctness).** Above. Section 1's bullet that the bar may hide another item covers only a bar of more than two lines and names no sentence. A6, A8, A11, A12, A18.
2. **Rule three claimed for the button (Correctness; ruling item 2 point 4).** Section 2.3, third row, and section 9 item 5. A8, A14, A25.
3. **The human's sentence in a new place (ruling item 3).** The reused words for a click on nothing. A9, A15, A16.

All three are closed by words of the form. No redesign and no second full gate.

## 1. The way

- **The human's words.** 2026-10-09 item 4, OPEN-2: "In Navigate, a click on a feature inspects only. It does not switch the Inspector's tab and does not open a closed Inspector." (e) keeps both halves. 2026-09-23 item (d): "If a piece needs to show something new, put it in an existing component and list it in the ledger as a migration-inventory item." The bar is an existing component; section 7.1 lists the item.
- **Ways (a) to (c)** each go against one of those sentences or need the human; not taken, as ruled. **(d)** does not end the silence. **(e)** does.
- **docs/01 principles 4 and 8:** the button is the frame's own action, in the console by its existing rows; the answer hides no refusal. **docs/02:** the shell stays "Clients only — no logic". **Migration plan rule 11:** kept, nothing over the map.
- **Smallest?** Not strictly.
- **Ways the paper left out, three:**
  - (f) the line without the button. It ends the silence and is smaller. The ruling takes line and button, so I do not reopen it.
  - (g) the line in the top bar. That bar is 40 px and clips.
  - (h) the hover readout. It lies over the map and follows the pointer.
  - None is better than (e).
- One loose remark in the paper: over one feature the hover readout already shows an id before the click. What is missing is a reaction to the click.

## 2. The three rules

- **One: kept.** The sentence stands beside the button. The form's reason is partly untrue: S2 names two features, and under a pin or in Select the Feature tab does not show the clicked one. The button uses and changes no record, which is the true ground (A13).
- **Two: kept.** Section 2.1 adds no wheel handler and no field.
- **Three:** for the click and the answer, kept: no size variable and no camera changes (`CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB). For the button nothing is judged here, as briefed.

## 3. Is any part the human's to decide, by the record?

- **The way:** no. OPEN-2 is kept, and item (d) names the home.
- **Select included:** no. OPEN-2 speaks of Navigate; what a Select click does is unchanged (C7).
- **The bar speaking after every click:** no. Item (d) allows it in an existing component if listed.
- **The button:** no, not in this piece. Its rule-three question goes to the human with the pin question (ADV-2026-12-17-39 item 5).

## 4. Boundaries

- **`layout/` imports nothing of `feature/`:** true of the design, but no test holds it. `layoutBoundary.test.ts` forbids `skp/`, `streaming/`, `residency/` and `canvas/` only. `FeatureTab.tsx` imports from `layout/`, so the reverse would be a cycle. Both gates read it (A4).
- **App gives a fact, the frame draws it:** yes, the same shape as `attentionOthers`.
- **New action, console row or layout state:** none. `layout.toggleInspector` and `layout.selectInspectorTab` both exist in `console/surfaceRegistry.ts`.
- **`featureShown` belongs in the frame:** yes. It is derived from the frame's own state, as `tableShown` is.
- **Two-way pull:** held at one source, `lastClick`. The words for several are held once. The words for one and for a pinned feature are two wordings of one fact, so `CA1` must hold them. After A9 the words for nothing also differ, on purpose.
- **Callers:** each seam in 2.2 has a product caller and an end-to-end step from the real shape. No imagined interface found.
- **Name:** `canvas/pickedHere.ts` already exports a function `clickAnswer`. The prop reuses the name for another thing; noted in A3, no rename asked.

## 5. ADR-010 and ADR-028 Amendment 5

- **Rule 1:** no coordinate in the bar. **Rule 2:** the id is the stable one from `resolvePick`, never the ordinal. **Rule 5:** staleness is not served silently if the words are in the past tense. S2 in the tab's present tense would become untrue in the bar after an unpin, so S2 below is in the past tense.
- **More than the click resolved?** S1, S2 and several: no. "Last click: no feature there.": yes, it can be read so. The pick covers drawn features only, and Amendment 5 says "An answer covers the features drawn at that moment and is no statement about the file."
- **Beside the status sentence:** next to an over-budget or incomplete-filter sentence, "no feature there" can be read as a statement about the file. S6 closes that. The other answers make no false pair.
- **Not a block (AUTONOMY §31):** the instant between a batch leaving the map and the next draw, which answers nothing. `hoverAnswer`'s comment already records it.

## 6. Coming pieces

| Coming piece | Sections of this form it would make untrue |
|---|---|
| Several features after ADV-2026-12-23-05 | 2.1 (`clickAnswerOf`), 2.4 (S1 to S3, S6), 3 (the coarse zoom), 4.1 (C1), 4.2 (`CA1`, `CA6`), 4.3 (E-CA-CLOSED) |
| Line width | none; shares `App.tsx` |
| Piece P-B's longer status line | 0.4 (H1), and the fit in E-CA-CLOSED if the fixtures' line grows |
| The file's own name | none; it edits other parts of `FeatureTab.tsx`, `App.tsx`, `styles.css` |

- If a click becomes two-step or gets a waiting state, the bar would show the previous click's answer meanwhile. The form then needs a row for that.
- **The order in part 7 is right.** Of this piece and P-B, whichever merges second reads the fit again.

**Symbols of 0.2, dependence on the click:**
- Only on what is handed to App, not on how: `LastClick`, `lastClickLine`, `FeatureTab`, `handleClickPick`, RB14.
- On neither: `initialLayoutState`, `effectiveSizes`, `StudioLayout`, `revealProblems`, `attentionOthers`, `apply`, `recordLayoutAction`, `TabList`, `STATUS_BAR_HEIGHT_PX`, `.status-bar`, `sessionEnded`, `layoutBoundary.test.ts`, E-STATUS-HEIGHT, E-FOCUS.
- On how a click is resolved: none.

## 7. The life of the answer

| State | The answer |
|---|---|
| Next click | replaced; the same answer again changes no text, so nothing is seen and probably nothing is spoken |
| Pan, zoom, filter, Clear, tool switch, unpin | stays, and tells of the past |
| Refused open; a recovery onto the open already on the map | stays |
| Admitted open or reopen | gone |
| End of session | gone |
| Feature tab brought into sight | hidden; back when the tab leaves sight |

It is stale only as a statement of now; past-tense words and S3's lead keep it true. **The form does not say this**, nor the repeated answer, nor that focus falls to the page when the button leaves while focused. A8 adds all three.

## 8. The nine open points

1 yes. 2 yes. 3 yes. **4 no: A8, A14, A25.** 5, 6, 7 and 8 yes. 9 yes: the form does nothing for the full-selection refusal. 8 of 9.

## 9. Section by section

- **0:** sound but for five facts: App does learn whether the Table tab shows; the boundary test's reach; 0.3 (the hidden tab's text does change); H1; H2. ADV-2026-12-23-09 is missing from the authority. A1 to A7.
- **1:** says too little (A8).
- **2:** the placement, the reused sentence and 2.3 are wrong (A9 to A16). 2.2 and 2.5 sound.
- **3:** sound.
- **4:** C1 to C7 sound. `CA4`, E-CA-CLOSED and E-CA-OPEN sharpened (A17 to A19). M1 to M11: predicted red as their rows say. Nothing covered the placement or C5's reverse; M12 and M13 do (A20, A21).
- **5:** stop 5 contradicts 4.4, where "Goes red" is the least set (A23); stop 2 widened (A22).
- **6:** sound.
- **7:** the sums are right (80, 350, 430) and the ceiling follows. Documents sound: no sentence I found in `KNOWN-LIMITATIONS.md` or `QUICKSTART.md` becomes untrue; long lines were seen by search only.
- **8:** sound.
- **9:** A24, A25.
- **Full form: right.** AUTONOMY §21c's short form allows at most 150 lines and no new user-visible behaviour; this has 430 and some.

## 10b. What the ruling asks besides

**Item 1: rests on what a click answers.** 2.1's `clickAnswerOf` row; 2.4 S1 to S3 and S6; section 3's coarse zoom; C1 and C7; `CA1`, `CA6`, `CA7`; E-CA-CLOSED (several, refusal); M1 by its test. The rest stands whatever the answer.

**Item 2 point 4.** Two places claim more: 2.3's third row and section 9 item 5. Section 1's last bullet is a disclaimer and stays.

**Item 3: "Last click: no feature there."**
- Not written by the human. It was a placeholder of the milestone 2 form: row 170 of `state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md`.
- The human moved rows 170 to 180, among others, to Set A in `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-v-step-358-and-step-68.md`. ADV-2026-12-06-06 item 3 reads that as a yes to each text as it stands, open to the human to overturn.
- **Sat on the screen:** no walkthrough row I found shows them this sentence. They accepted it from a list, for the Feature tab.
- I therefore treat it as theirs. The bar gets S6, a proposal.
- The words for several are the advisor's (ADV-2026-12-22-27). For the below-resolution text I found nothing that makes the words the human's; they judged the threshold, not the words.

**Item 5: the bar today.** Fixed 48 px, two lines, then it scrolls inside. Answer widths with the button: about 270 px for one feature, about 750 px for a refusal. Windows display scale acts as a narrower width; whether the page's own zoom is on I did not check.

| Item | As drafted (first) | Placed last |
|---|---|---|
| Residency sentence | moved right always; **cut at 1280 when over budget and settled** | not cut |
| Attributes not held | moved; at 1280 beside the all-in-view sentence it fills line two, so it is pushed toward the edge and can be cut | not cut |
| Scan liveness | moved; out when two lines are full | not cut |
| Scan incomplete | the same | not cut |
| Source watch | moved; out at 1280 when over budget and settled; to a third line at 1024 when over budget | not cut |
| Selection ended | moved; the answer is gone at session end, so not with it | not cut |
| Scale | moved; out at 1280 over budget and settled, or over budget with a refusal; to line two in the ordinary case | not cut |

Placed last, one move remains: when the group starts a second line, line one rises by about 10 px, since the lines stretch. At 1600 the over-budget-and-settled case leaves room for a short answer on line two.

## 10. Posture

**Changed values and shapes (item 4):** one new pure function returning `{ text, more }` or null; one optional prop of `StudioLayout`; one derived boolean; one DOM group (live region and button); CSS for it; five strings (S1 to S4, S6) and walkthrough rows; two existing console rows written from one new route. No wire shape, saved shape, layout field, action id, page command or capability.

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; no ticket, token or origin is touched.
- (c) What the page may call: changes nothing; `src-tauri` and `capabilities/` are out of the piece.

Ground: that list. docs/09 and the two ADRs were read by search only.

## Pairs

**A1** — 0.1, first bullet. NOT BLOCKING
OLD
```
- ADV-2026-12-22-06 item 6: the node, S3, and its place in the order.
```
NEW
```
- ADV-2026-12-22-06 item 6: the node, S3, and its place in the order.
- ADV-2026-12-23-09: the way, the nine points, the button (item 2, point 4), the sentence for a click on nothing (item 3) and the other items of the bar (item 5).
```

**A2** — Base. NOT BLOCKING
OLD
```
**Base.** The branch is cut from main after the piece for several features under the pointer is merged. Every symbol in section 0.2 is read again at the base before the first line of code. A symbol that changed is recorded in section 10 before the code that depends on it.
```
NEW
```
**Base.** The branch is cut from main after the piece for several features under the pointer is merged. Every symbol in section 0.2 is read again at the base before the first line of code. A symbol that changed is recorded in section 10 before the code that depends on it. These parts rest on what a click answers, and are corrected before this form's commit if a ruling changes that answer: `clickAnswerOf` in section 2.1; S1 to S3 and S6; the coarse zoom in section 3; C1 and C7; `CA1`, `CA6` and `CA7`; E-CA-CLOSED.
```

**A3** — 0.2, StudioLayout. NOT BLOCKING
OLD
```
- `layout/StudioLayout.tsx`: owns the layout state. App has no handle to it. `revealProblems` is a button in the frame that opens a region and selects a tab through `apply`. `attentionOthers` is the App fact that shows it.
```
NEW
```
- `layout/StudioLayout.tsx`: owns the layout state. App cannot change it, and is told only whether the Table tab shows (`onTableShownChange`). `revealProblems` is a button in the frame that opens a region and selects a tab through `apply`. `attentionOthers` is the App fact that shows it.
- `canvas/pickedHere.ts` exports a function `clickAnswer`, the click's column of the pick rules. The prop of the same name in section 2.1 is another thing.
```

**A4** — 0.2, layoutBoundary. NOT BLOCKING
OLD
```
- `layout/layoutBoundary.test.ts`: a file under `layout/` imports nothing from `skp/`, `streaming/`, `residency/` or `canvas/`.
```
NEW
```
- `layout/layoutBoundary.test.ts`: a file under `layout/` imports nothing from `skp/`, `streaming/`, `residency/` or `canvas/`. It does not cover `feature/`; that the layout imports nothing from there is read by both gates.
```

**A5** — 0.3. NOT BLOCKING
OLD
```
With the Inspector closed, or open on Layer or Style, a click on one feature, on a feature while another is pinned, or on nothing changes no text on the page. Nobody has run it.
```
NEW
```
With the Inspector closed, or open on Layer or Style, and Activity closed, a click in Navigate on one feature, on a feature while another is pinned, or on nothing changes no text the user can see. The Feature tab's own text changes out of sight. Nobody has run it.
```

**A6** — H1. BLOCKING
OLD
```
- **H1.** At 1280 x 801 and 1600 x 900 the answer and its button lie whole inside the status bar, beside the items that stand after an open. Settled by E-CA-CLOSED and E-CA-TAB. If false: stop 2.
```
NEW
```
- **H1.** At 1280 x 801 and 1600 x 900, after an open of the fixtures of section 3, the answer and its button lie whole inside the status bar, and every status item that was whole before the click is whole after it. Settled by E-CA-CLOSED and E-CA-TAB. If false: stop 2.
```

**A7** — H2. NOT BLOCKING
OLD
```
- **H2.** The first child of the status bar being the empty answer leaves E-STATUS-HEIGHT able to tell the notice's second line. Settled by the selection suite at the head. If false: stop 3.
```
NEW
```
- **H2.** The answer is the last element of the status bar, so the bar's first child is what it is today and E-STATUS-HEIGHT reads what it reads today. Settled by the selection suite at the head. If false: stop 3.
```

**A8** — section 1, last two bullets. BLOCKING
OLD
```
- that the bar never hides another item when it holds more than two lines;
- that pressing the button leaves the map's width as it was.
```
NEW
```
- that the answer is always in sight: where the status items already fill the bar's two lines, the answer comes after them and is seen only when the bar is scrolled. By reading, at 1280 that is so when the view is over the render budget and filling has finished, and when the attributes-not-held text stands;
- that pressing the button leaves the map's width as it was;
- anything of the human's third rule for the button: section 2.3 says what is ruled of it;
- that the Feature tab shows the clicked feature after a click in Select or while another feature is pinned;
- that the answer still holds after a pan, a zoom, a filter, a Clear, a tool switch or an unpin: it tells of the last click and stays until the next click, a new open or the end of the session;
- that a second click with the same answer is seen or spoken: it changes no text;
- that the keyboard focus is kept when the button leaves the page for another reason than its own press.
```

**A9** — 2.1, `clickAnswerOf`. BLOCKING
OLD
```
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true. Nothing and several: the tab's own words, `more` false. The two refusals: S3 and the text of HOVER_BELOW_RESOLUTION_TEXT or HOVER_TOO_MANY_TEXT, `more` false. Session ended: null. No coordinate in any of them |
```
NEW
```
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true. Nothing: S6, the bar's own words, `more` false. Several: the tab's own words, `more` false. The two refusals: S3 and the text of HOVER_BELOW_RESOLUTION_TEXT or HOVER_TOO_MANY_TEXT, `more` false. Session ended: null. No coordinate in any of them |
```

**A10** — 2.1, `lastClickLine`. NOT BLOCKING
OLD
```
| `feature/FeatureTab.tsx` | `lastClickLine` | The words for nothing and several are held once and read by both functions. What the tab renders is unchanged, byte for byte |
```
NEW
```
| `feature/FeatureTab.tsx` | `lastClickLine` | The words for several are held once and read by both functions. What the tab renders is unchanged, byte for byte |
```

**A11** — 2.1, the footer. BLOCKING
OLD
```
| `layout/StudioLayout.tsx` | the footer | First in the bar: an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise. After it, only while a text shows and `more` is true, the button with S4 |
```
NEW
```
| `layout/StudioLayout.tsx` | the footer | Last in the bar, after every status item: one group, always mounted. In it, an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise. After that element, only while a text shows and `more` is true, the button with S4. The button is outside the live region |
```

**A12** — 2.1, `styles.css`. BLOCKING
OLD
```
| `styles.css` | the answer and its button | Text and button within one line of the bar; no colour of an alert; no gap while empty |
```
NEW
```
| `styles.css` | the group of the answer and its button | Text and button within one line of the bar, the group not wrapping inside; no colour of an alert. While empty the group takes no width and no gap and starts no line, and it is not removed by `display: none`, so that the live region stays on the page |
```

**A13** — 2.3, rule one. NOT BLOCKING
OLD
```
| "An operation says which records it will use, and how many when that is known, beside its button." | Yes: a new button | The text beside the button names the one feature clicked. The button opens a tab and changes no record | `CA1`, `CA2` |
```
NEW
```
| "An operation says which records it will use, and how many when that is known, beside its button." | Yes: a new button | The button opens a tab; it uses and changes no record. The text beside it names the feature clicked and, where another is pinned, that one too. The button's words do not say which feature the tab shows | `CA1`, `CA2` |
```

**A14** — 2.3, rule three. BLOCKING
OLD
```
| "Opening a tool never moves the map." | Yes | A click opens nothing. The answer coming or going changes no size of the frame and no camera. The button opens the Inspector at the user's own press, as Ctrl+I does today; the map then narrows and no camera is written | `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited |
```
NEW
```
| "Opening a tool never moves the map." | Yes | For the click and the answer: a click opens nothing, and the answer coming or going changes no size of the frame and no camera. For the button nothing is claimed of this rule: the button does what the Inspector's own control does today and nothing more, and the piece changes nothing in how an opening Inspector treats the map. Whether that meets the rule of 2026-12-17 stays with the question on the pin of the same day, which ADV-2026-12-17-39 item 5 brings to the human when the side panels are next changed | For the click and the answer: `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited. For the button: none |
```

**A15** — 2.4, after S5. BLOCKING
OLD
```
| S5 | the new walkthrough Part | the rows of section 7.1 |
```
NEW
```
| S5 | the new walkthrough Part | the rows of section 7.1 |
| S6 | the status bar | the last click found no drawn feature at that place; the bar's own words and no statement about the file |
```

**A16** — 2.4, reused texts. BLOCKING
OLD
```
Reused byte for byte: the tab's words for nothing and for several, and the two refusal texts. Until S1 to S4 are ruled they carry the placeholder mark. The two "Last click" lines of the tab that carry the mark keep it.
```
NEW
```
Reused byte for byte: the tab's words for several, and the two refusal texts. The tab's sentence for a click on nothing is not shown in the bar (ADV-2026-12-23-09 item 3). Until S1 to S4 and S6 are ruled they carry the placeholder mark. The two "Last click" lines of the tab that carry the mark keep it.
```

**A17** — 4.2, `CA4`. NOT BLOCKING
OLD
```
| `CA4: the answer's live region is on the page before the first answer, empty, and is the same element when the answer comes` | `layout/StudioLayout.test.tsx` | no answer, then an answer, then none |
```
NEW
```
| `CA4: the answer's live region is on the page before the first answer, empty, and is the same element when the answer comes` | `layout/StudioLayout.test.tsx` | no answer, then an answer, then none; each time its group is the last element of the status bar, and the button is outside the live region |
```

**A18** — 4.3, E-CA-CLOSED. BLOCKING
OLD
```
| `E-CA-CLOSED` | The Inspector is closed by its key, then the camera is set. One feature, then nothing, then several (Escape closes the list), then the refusal at the coarse zoom. After each: the answer's text; its rectangle, and the button's where there is one, whole inside the status bar's; the Inspector still closed; the canvas rectangle and the scale's text as before the click; no camera motion in the render trace. After the click on one feature the hover at the same pixel still names it |
```
NEW
```
| `E-CA-CLOSED` | The Inspector is closed by its key, then the camera is set. One feature, then nothing, then several (Escape closes the list), then the refusal at the coarse zoom. After each: the answer's text; its rectangle, and the button's where there is one, whole inside the status bar's; every status item whose rectangle was whole inside the bar before the click still whole inside it; the Inspector still closed; the canvas rectangle and the scale's text as before the click; no camera motion in the render trace. After the click on one feature the hover at the same pixel still names it |
```

**A19** — 4.3, E-CA-OPEN. NOT BLOCKING
OLD
```
| `E-CA-OPEN` | From a closed Inspector and one feature clicked: the button is focused and pressed with Enter. The Inspector is open, the Feature tab is selected and holds the focus, its id is the one the bar named, the bar's answer and button are gone, and the scale's text is as before. Recorded, not asserted: the canvas width before and after, and where the clicked feature then lies |
```
NEW
```
| `E-CA-OPEN` | In Navigate with nothing pinned, from a closed Inspector and one feature clicked: the button is focused and pressed with Enter. The Inspector is open, the Feature tab is selected and holds the focus, its id is the one the bar named, the bar's answer and button are gone, and the scale's text is as before. Recorded, not asserted: the canvas width before and after, and where the clicked feature then lies |
```

**A20** — 4.4, lead. NOT BLOCKING
OLD
```
Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M11 only where the table names one.
```
NEW
```
Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M13 only where the table names one.
```

**A21** — 4.4, after M11. NOT BLOCKING
OLD
```
| M11 | `revealFeature` leaves out opening the region | `CA3`, `E-CA-OPEN` |
```
NEW
```
| M11 | `revealFeature` leaves out opening the region | `CA3`, `E-CA-OPEN` |
| M12 | the group is rendered first in the bar | `CA4` |
| M13 | `featureShown` is always false | `CA2`, `E-CA-OPEN` |
```

**A22** — stop 2. NOT BLOCKING
OLD
```
2. the answer or its button does not lie whole inside the status bar at one of the two sizes (H1);
```
NEW
```
2. the answer or its button does not lie whole inside the status bar at one of the two sizes, or a status item that was whole before a click is not whole after it (H1);
```

**A23** — stop 5. NOT BLOCKING
OLD
```
5. a mutation does not go red, or a set differs from its row;
```
NEW
```
5. a mutation does not go red, or a test its row names stays green;
```

**A24** — section 9, item 2. NOT BLOCKING
OLD
```
2. Commit 1: the three product files and the unit and render tests, with placeholders for S1 to S4. Commit 2: `styles.css` and the e2e steps. Commit 3: the mutations' records. Commit 4: the words, after the advisor's ruling. Commit 5: the documents.
```
NEW
```
2. Commit 1: the three product files and the unit and render tests, with placeholders for S1 to S4 and S6. Commit 2: `styles.css` and the e2e steps. Commit 3: the mutations' records. Commit 4: the words, after the advisor's ruling. Commit 5: the documents.
```

**A25** — section 9, item 5. BLOCKING
OLD
```
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of each rule kept or not. Each checks every clause of S1 to S5 against the code.
```
NEW
```
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of rules one and two kept or not, of rule three the same for the click and the answer only, and of the button only whether it does what section 2.3 says of it. Each checks every clause of S1 to S6 against the code.
```

## Words for S1 to S6: proposals, for the advisor to rule

None is the human's wording.

**S1** — the advisor's words
```
Last click: id <n>.
```
| Clause | Ground |
|---|---|
| Last click | `lastClick`, replaced by each click |
| id <n> | `pick.id`, by `resolvePick`; no coordinate |

**S2** — the advisor's words
```
Last click: id <n>. Id <p> was pinned and stayed inspected.
```
| Clause | Ground |
|---|---|
| Last click: id <n> | as S1 |
| Id <p> was pinned | `keptPinned` in `clickEffect.ts`, set only when another feature is kept |
| and stayed inspected | that branch makes no transition; past tense, so true after an unpin |

**S3** — the advisor's words; a lead, then one space, then the refusal text
```
The last click was answered:
```
| Clause | Ground |
|---|---|
| The last click | the kinds below-pick-resolution and too-many of `lastClick` |
| was answered: | the Feature tab shows the same text for that click; past tense, so it is not read as the pointer now |

**S4** — the advisor's words
```
Open the Feature tab
```
| Clause | Ground |
|---|---|
| Open | `revealFeature` opens the region if closed and selects the tab |
| the Feature tab | names no feature, so it is true in Select and under a pin |

**S5** — the advisor's words; three rows, the Part's letter and layout as the walkthrough has them
```
1. Do: in Navigate, with nothing pinned, close the Inspector (Ctrl+I) and click one feature. Expect: the status bar names the feature of the last click by its id, with a button beside it. The Inspector stays closed and the map stays where it was. Did you see the answer? Where did you look first?
2. Do: open the Inspector on Style. Click one feature, then an empty place. Expect: the status bar answers each click, and Style stays in front. Did you see each answer? Where did you look first?
3. Do: in Navigate, with nothing pinned, click one feature, then press the button beside the answer. Expect: the Inspector shows the Feature tab with that feature, and the answer leaves the status bar. If you have a screen reader at hand: was the answer spoken after the click? Did you see the button without looking for it?
```
| Clause | Ground |
|---|---|
| row 1: id, button, Inspector closed, map as it was | S1 with `more` true; C2; C3 |
| row 2: each click answered, Style in front | S1, S6; C2 |
| row 3: tab with that feature, answer gone | C4 with nothing pinned in Navigate; C5 |
| row 3: screen reader | asked, not claimed (H3) |

**S6** — the advisor's words; the bar's own sentence for a click on nothing
```
Last click: no drawn feature was found there.
```
| Clause | Ground |
|---|---|
| Last click | as S1 |
| no drawn feature | the pick reads drawn objects only (ADR-028 Amendment 5) |
| was found | the kind nothing in `clickAnswer`: no feature resolved; true also where a drawn one was missed |
| there | the clicked place |

## To the advisor

1. **The placement.** First in the bar: every click is seen, and at 1280 the human's sentence is cut when over budget and settled. Last: nothing of theirs is cut, and in that state, and beside the attributes-not-held text, the answer is out of sight until scrolled. The pairs take "last". P-B's longer line will make the second case more frequent.
2. **"Nothing more."** The Inspector's own control only opens or closes. The form's button also selects the tab and takes the focus to its head (C4). I read the ruling as covering how the Inspector treats the map, which is the same. Please confirm; A14 carries your words unchanged.
3. **S1 to S6** to rule, S6 instead of the accepted tab sentence.
4. **The below-resolution text in a new place.** No record found that its words are the human's; it goes in as you ruled in point 3.
5. **ADR-028 Amendment 5, clause 5:** "A pick that found no feature the map holds says nothing." The tab already says a sentence for that click. I read no conflict: S6 says only that none was found. No amendment proposed.

## To the human

Nothing.

## Files read

- **Inputs:** form-ca.md; ruling-09.md; the paper with the form as a draft.
- **Human's messages and rulings:** 2026-09-23, 2026-10-09, 2026-12-06 (blocks v and vi), 2026-12-17; the migration plan (by search); ADV-2026-11-21-16, -12-06-06, -12-06-10, -12-17-39, -12-22-06, -12-22-23, -12-22-27, -12-22-40, -12-23-05 (some by search).
- **Constitution and governance:** docs/01, docs/02 and docs/09 (by search), ADR-010, ADR-019 and ADR-020 (headings), ADR-028 (Amendment 5), `docs/PREREGISTRATION-TEMPLATE.md` (by search), `governance/AUTONOMY.md` §21 and §31, `governance/PLAN.yaml` (the node), `governance/RELEASE-0.1.md` (two places).
- **Forms, in part:** status bar one height; placeholder marks of the Feature tab; covering P-B; line width; several features; piece 3 of the names group.
- **Records:** the split worker report of 2026-11-21.
- **Code, whole:** `StudioLayout.tsx`, `FeatureTab.tsx`, `layoutState.ts`, `layoutConstants.ts`, `clickEffect.ts`, `contributions.ts`, `statusItems.ts`, `regionParts.tsx`, `layoutBoundary.test.ts`, `StudioLayout.words.test.tsx`, `residencyStatus.ts`, `pickedHere.ts`.
- **Code and documents, in part:** `App.tsx`, `styles.css`, `HoverReadoutView.tsx`, `App.selection.test.tsx`, `App.layout.test.tsx`, `scaleBar.ts`, `surfaceRegistry.ts`, `e2e/selection.mjs`, `e2e/layout.mjs`, `e2e/several-features.mjs`, `MANUAL-WALKTHROUGH.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`.

## Departures

- I computed no hash: I had no command. The form was read whole by its path.
- The other gate's report was not looked for. No file was changed.
- Two searches named a file that does not exist (a guessed name of docs/09 and of ADR-010); each was found by a listing and read.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's form gate of the full form for the click that shows nothing, on the fixed text of the filed draft, by ADV-2026-12-23-09, as it arrived (34540 bytes, sha256 9fa10e45938d6eca9ab24edbad10bbb7eb134fc058fd15dcded4be3c874ac78f). The reviewer's gate of the same text runs apart from it. Nothing of the form is committed before both are in and the advisor has ruled.*
