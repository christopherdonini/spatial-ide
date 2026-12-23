VERDICT: PASS WITH NOTES — a click in Navigate answers where the user looks, form gate, reviewer: blocking 7; corrections 21; cells silent today 24 by my count; facts of section 0.2 untrue 0; orders in which the bar is untrue or stale 2; the human's words kept 4 of 4; places that claim rule three 1; items the new line can move or cut 7; tests that cannot fail 0; documents that become untrue 1; posture (a) docs/09 changes nothing (b) data plane admission changes nothing (c) what the page may call changes nothing

REPORT PATH: state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-form-gate-reviewer.md

Reviewed: form-ca.md (18233 bytes, sha256 be36007170484899b5b3b3fa119138a05bdd14550d3ca5dde8a20351a51ba82d) at main d1ea8d1b04d78b2fdb9ac2024cea44d7e4db2b13, code at 16a68645f

Every test or mutation outcome below is a PREDICTION. I ran no build, test or app. Widths are a model with estimated character widths, not a measurement.

## First, for the advisor before the commit (ruling item 5)

The form puts the answer FIRST in the bar. Every item the bar shows today then moves right or down, and some go to a third line, out of sight in a 48 px bar. Sentences of the human's, or approved or sat by them, that this can push down:
- the attributes line (`ATTRIBUTES_NOT_HELD_TEXT` in `App.tsx`), the human's own wording;
- the ended-selection notice, which the human sat;
- the fill sentences of `residencyStatus.ts`: the within-budget and over-budget ones are the advisor's words that went in on the human's approval; the stalled, partial and relinquished ones are the human's or ruled by them.

At 1280 wide, by the model:

| State of the bar | What is pushed to line 3, answer first |
|---|---|
| over budget with the attributes line | the attributes line, by S2 or a refusal |
| ended notice standing | the notice, by S2 or a refusal |

R7 puts the answer LAST. Then no item goes to a lower line, at any width I modelled (640 to 1600).
- **What it costs:** in a crowded bar the answer itself lands on line 3 and that click is silent to the eye again. This happens at 1280 with the attributes line or an ended notice standing, and after a plain open at 880 for S2 and the refusals.
- **What still moves:** when a second line appears, the items of line 1 shift up a little, as they do today when a notice comes.

## What blocks (all closed by the pairs, no redesign)

1. **Correctness.** Section 2.3 claims rule three for the button; the ruling forbids it. R9, R21.
2. **Correctness.** The human's sentence for a click on nothing is shown in a new place (ruling item 3). R5, R6, R12, R13.
3. **Correctness.** Answer first in the bar, as above (ruling item 5). R3, R4, R7.
4. **Correctness.** S2's purpose says the pinned feature is "still inspected". After an unpin the line is untrue. R10.
5. **Correctness.** The two refusal texts are in the present and say "here". After a zoom in, the line describes a map that is gone. R11.
6. **Evidence.** "All eight are red on the base" is false for `CA5`: an unknown prop is ignored and the sizes do not change, so it is green there. R14, R15.
7. **Evidence.** "No gap while empty" is most easily built by hiding the element, which takes the live region out of the accessibility tree. `CA4` runs without the stylesheet and would stay green. R8.

## 1. The text
Size and hash as named. It is the paper's text: lines 105 to 341 of the paper, between its fences, give the same hash.

## 2. Today's cells
I count 24 of 42 silent, as the paper does, in the sense that the click changes no readable text. Read otherwise:
- The paper says 12 of the 24 "have no words at all". I find 4 (nothing clicked, both tools). In the 8 cells with one feature, the hover readout normally already names the id. It stands before the click, so it is not an answer to it.
- With Activity open on Console, a click that inspects, clears or selects adds a row. Section 0.3 is true only with Activity closed. R2.
- A Select click after an ended selection removes the notice from the bar, so a text does change there. R2.
- The attention strip answers in no cell. In the session-ended cells it already says so, so null is right there.
- The list answers the "several" cells, and the paper counts them so.

## 3. The human's words
- **2026-10-09, item 4, OPEN-2:** kept. No click switches or opens the Inspector. RB14 unedited.
- **2026-09-23, item (d):** kept. The status bar is an existing component, outside the map, and section 7.1 lists the ledger item. The human named the canvas status stack and the map. A line in the status bar is neither.
- **W3 of block VI:** kept, not answered. The bar says "last click" and does not blur selected with inspected.
- **2026-12-17, item 5:** rules one and two kept. Rule three kept for the click and the answer. For the button I say nothing, per the ruling.

## 4. The code by symbol
- All facts of section 0.2 are true. `revealProblems` is the handler behind the strip's button and not itself a button: loose wording, no pair.
- **Callers.** `lastClickLine`: `FeatureTab` alone. `LastClick`: `App.tsx`, `clickEffect.ts`, `FeatureTab.tsx`, `FeatureTab.test.tsx`.
- **Readers of the bar.** `e2e/selection.mjs` E-STATUS-HEIGHT (first child); `e2e/layout.mjs` E-FLOOR, E-SCALE and E-FOCUS; `StudioLayout.test.tsx` and `App.layout.test.tsx` (the footer). None looks for a bare status role. None breaks.
- **Props of `StudioLayout`.** Five renders in two test files, plus App. The new prop is optional, so none is edited.
- **How a click is resolved.** No fact of 0.2 depends on it. All rest on `LastClick` as handed to App. Only the e2e steps depend on the hover, the list and the refusals.

## 5. States of the answer
My model walked 670,109 orders of up to five actions.

| Order (shortest) | The bar |
|---|---|
| click A, pin, click A or B, unpin | UNTRUE with a present-tense S2. R10 |
| refusal, zoom in | STALE with the reused texts. R11 |
| click A, pin, click A | true, but names one id twice. R5 uses S1 |
| click A, click A | true; nothing changes and nothing is spoken: the second click is silent. R4 says so |
| click A, a filter hides A | true of the click. Sentence stands |
| click A, Feature tab, close the Inspector | true; the old answer appears with no click. Point 7 of the ruling takes this |

Clear, tool switch, a deleted selection, the list closed by Escape or by a choice, session end, reopen and a refused reopen: fine.

## 6. Strings
Purposes S1, S4 and S5 hold. S2 and S3 do not (blocking 4 and 5). S4 may say only that it opens the tab: in Select, or under a pin, the tab does not show the clicked feature's attributes.

The two sentences for several (N13 and N14 of the several-features form) are true in every state. I found no filed record of the human sitting them, and take them as the advisor's.

## 7. Tests, steps, mutations
- **Can `CA5` fail?** Yes, by M5. It sees the declared size variables only; the real size is held by the e2e steps. R15 says so.
- **M10 with RB14 unedited:** honest. It is RB14's own recorded mutation. `CA6` and `E-CA-TAB` go red by it. E-CA-CLOSED does not, and the row does not claim it.
- **M1 to M9 and M11:** red as named and by that change.
- **Gaps:** M8 covers only the session half of C6, and M2 only half of C5. M12 and M13 close both. R18.
- **Stop 5** contradicts "Goes red is the least set": an extra red test would stop the worker. R19.
- **The steps:** the layout stands from step to step and the suite's open selects the Feature tab. A step that closes the Inspector "by its key" would open it at the second size. The suite has no timer for a step. R16.
- **Do the two sizes prove stop 2?** Only for what stands after an open of this four-feature file. They prove nothing for the over-budget, attributes or notice sentences.
- **Weakened tests:** none.
- **Claims with no test:** the unpin order, the repeated answer, and the button outside the live region. All three are closed by words or design, not by a test. `CA3` can carry the last one if the worker has room.

## 8. Accessibility
- The button must stay outside the live region. R7 says so.
- The same answer twice is not spoken. R4.
- Focus can go to the tab's head only after the frame has rendered it. The form has this.
- The button is the last Tab stop, and only beside S1 or S2. E-FOCUS clicks nothing first, so it stays green.
- Page zoom acts as a narrower bar. At 200 percent and 1280 wide (the 640 row) the answer is on line 3 after a plain open.

## 9. Documents
- `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `README.md`: no sentence becomes untrue. Item 77 (Problems does not list the status bar's items) stays true.
- `frontends/shell/MANUAL-WALKTHROUGH.md`, Part W, row W7, "Nothing changes, and the state is shown.": untrue with the Feature tab out of sight, since the bar changes. R20 adds a dated note.

## 10. Ceilings, stops, block on sight
- Eight files and 430 lines are reachable. The ceiling of 495 is tight with thirteen mutation records and R16; an overrun is class 8, as the form says.
- Every stop is reachable except stop 5 as worded.
- Every block-on-sight item can be read off the diff.

## Item 11b, in so many words

**Ruling item 1, what rests on what a click answers:**
- rows: `clickAnswerOf` in 2.1; S1, S2, S3a, S3b, S6 and the reuse paragraph; the fixtures of section 3;
- claims: C1 and C7;
- tests: `CA1`, `CA6`, `CA7`; steps: all three; mutation: M1.

Not resting on it: the prop, the footer, `featureShown`, `revealFeature`, `CA2` to `CA5`, `CA8`, M2 to M5, M9, M11 to M13.

**Item 2, point 4.** One place claims more than the ruling allows: the third row of section 2.3. R9 puts the ruling's words there; my script found both spans in the ruling and in the pair. Section 9 item 5 asks the gates for a verdict the ruling reserves; R21.

**Item 3.** "Last click: no feature there." was drafted for milestone 2 and is row 170 of block (v). The human moved rows 170 to 180 to Set A at the sitting: `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-v-step-358-and-step-68.md`. ADV-2026-12-06-06 item 3 reads that move as their yes to each as it stands. So they have sat it, for the Feature tab, and it counts as theirs. The bar needs its own words: S6.

HOVER_BELOW_RESOLUTION_TEXT is in the same position. `governance/forms/frontends/RESIDENCY-PREREGISTRATION.md` records that the human approved the four user-facing strings ("wording approved") and that the 24(b)/24(c) sight condition is discharged. The ruling took the two refusals "with the lead", but its reason in item 3 reaches this text too. S3a gives the bar its own words.

**Item 4, changed values and shapes:**
- new export `clickAnswerOf`;
- new optional prop `clickAnswer` of text and flag, or null;
- one wrapper, one live region and one button in the footer, with their classes;
- new visible strings S1, S2, S3a, S3b, S4 and S6;
- no change to the wire, a store, a console row, an action id, a command, a file format, a saved value or a capability.

Posture after that list: docs/09 changes nothing. Admission (ADR-019, ADR-020) changes nothing. What the page may call changes nothing. The text holds only ids the tab already shows.

**Item 5, the seven items of today, as the form stands:**

| Item | Answer first (the form) | Answer last (R7) |
|---|---|---|
| fill sentence | moves right; to line 2 at 880, and at 1280 by S2 or a refusal; at 640 by two lines | same line |
| attributes line | to line 3 at 1024 and below by any answer, at 1280 and 1600 by S2 or a refusal | same line |
| scan liveness, with its Cancel | moves right or down. Not modelled; it stands before the watcher | same line, by the order |
| scan incomplete | the same | same line, by the order |
| source watch | to line 2 at 880 and 1024; at 1280 by S2 or a refusal | same line |
| ended notice | to line 3 at 880 and 1280, at 1024 by S2 or a refusal; to line 2 at 1600 | same line |
| scale | to line 2 at 1024 and 1280, at 1600 by S2 or a refusal; to line 3 at 880 | same line |

Nothing is cut within a line. An item is lost to sight only by going to line 3.

## The pairs

My script's output: each OLD is taken from the form as a whole line, and none overlaps.

```text
R1 to R21: each "stands 1 overlap false changed true OK"
pairs 21 failed 0
```

**R1** — section 0.1, the second-last bullet. NOT BLOCKING

````text
OLD
- The human's three rules of 2026-12-17, item 5 of that day's message; ADV-2026-12-17-39 item 4.
NEW
- The human's three rules of 2026-12-17, item 5 of that day's message; ADV-2026-12-17-39 item 4.
- ADV-2026-12-23-09: way (e), Select included, and what this form may say of the button and the third rule (its item 2, point 4).
````

**R2** — section 0.3. NOT BLOCKING

````text
OLD
With the Inspector closed, or open on Layer or Style, a click on one feature, on a feature while another is pinned, or on nothing changes no text on the page. Nobody has run it.
NEW
With the Inspector closed, or open on Layer or Style, and Activity closed, a click on one feature, on a feature while another is pinned, or on nothing changes no text the user can read. The hover readout, where it already names the feature under the pointer, stays as it was. Two cases change a text: with Activity open on Console, a click that inspects, clears or selects adds a row there; and a Select click takes away a standing ended-selection notice. Nobody has run it.
````

**R3** — section 0.4, H2. BLOCKING with R7

````text
OLD
- **H2.** The first child of the status bar being the empty answer leaves E-STATUS-HEIGHT able to tell the notice's second line. Settled by the selection suite at the head. If false: stop 3.
NEW
- **H2.** The answer stands last in the status bar, so the bar's first child is what it is today and E-STATUS-HEIGHT reads what it reads today. Settled by the selection suite at the head. If false: stop 3.
````

**R4** — section 1, the bullet on more than two lines. BLOCKING with R7

````text
OLD
- that the bar never hides another item when it holds more than two lines;
NEW
- that the answer is in sight when the bar's other items already fill its two lines: it stands last, and the bar then scrolls inside;
- that a second click with the same answer shows or says anything new: the text is the same and a live region is not spoken again;
````

**R5** — section 2.1, `clickAnswerOf`. BLOCKING

````text
OLD
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true. Nothing and several: the tab's own words, `more` false. The two refusals: S3 and the text of HOVER_BELOW_RESOLUTION_TEXT or HOVER_TOO_MANY_TEXT, `more` false. Session ended: null. No coordinate in any of them |
NEW
| `feature/FeatureTab.tsx` | `clickAnswerOf(click: LastClick)`, new, exported | Returns `{ text, more }` or null. One feature: S1 with the id, `more` true. One feature while another is kept: S2 with both ids, `more` true; when the kept feature is the one clicked, S1. Nothing: S6, `more` false. Several: the tab's own two sentences, `more` false. Below the pixel rule: S3a; too many: S3b; both `more` false. Session ended: null. No coordinate in any of them |
````

**R6** — section 2.1, `lastClickLine`. BLOCKING with R5

````text
OLD
| `feature/FeatureTab.tsx` | `lastClickLine` | The words for nothing and several are held once and read by both functions. What the tab renders is unchanged, byte for byte |
NEW
| `feature/FeatureTab.tsx` | `lastClickLine` | The two sentences for several are held once and read by both functions. The sentence for nothing stays the tab's alone. What the tab renders is unchanged, byte for byte |
````

**R7** — section 2.1, the footer. BLOCKING

````text
OLD
| `layout/StudioLayout.tsx` | the footer | First in the bar: an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise. After it, only while a text shows and `more` is true, the button with S4 |
NEW
| `layout/StudioLayout.tsx` | the footer | Last in the bar, after every status item: one wrapper with, first, an element with class click-answer and `role="status"`, always mounted, whose text is the answer's while `featureShown` is false and empty otherwise; and second, outside that element, only while a text shows and `more` is true, the button with S4 |
````

**R8** — section 2.1, the styles. BLOCKING

````text
OLD
| `styles.css` | the answer and its button | Text and button within one line of the bar; no colour of an alert; no gap while empty |
NEW
| `styles.css` | the wrapper, the answer and its button | Text and button within one line of the bar; no colour of an alert. While empty the wrapper is out of the bar's flow, so it makes no gap and no line, and it stays in the accessibility tree: no `display: none`, no `visibility: hidden`, no `hidden` attribute |
````

**R9** — section 2.3, the third rule. BLOCKING

````text
OLD
| "Opening a tool never moves the map." | Yes | A click opens nothing. The answer coming or going changes no size of the frame and no camera. The button opens the Inspector at the user's own press, as Ctrl+I does today; the map then narrows and no camera is written | `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited |
NEW
| "Opening a tool never moves the map." | Yes | A click opens nothing. The answer coming or going changes no size of the frame and no camera. Of the button this form claims nothing under this rule. The button does what the Inspector's own control does today and nothing more, and the piece changes nothing in how an opening Inspector treats the map. Whether that meets the rule of 2026-12-17 stays with the question on the pin of the same day, which ADV-2026-12-17-39 item 5 brings to the human when the side panels are next changed | for the click and the answer only: `CA5`, `CA6`, E-CA-CLOSED, E-CA-TAB; RB14 unedited |
````

**R10** — section 2.4, S2. BLOCKING

````text
OLD
| S2 | the status bar | the same, with the pinned feature named by its id as the one still inspected |
NEW
| S2 | the status bar | the same, and that the feature named by the second id was pinned at the click, so the click left it inspected. In the past, since a later unpin does not change the line |
````

**R11** — section 2.4, S3. BLOCKING

````text
OLD
| S3 | the status bar, before each of the two refusal texts | that the text tells of the last click and not of the pointer now |
NEW
| S3a, S3b | the status bar | the two refusals, each led by "Last click:" and in the past, since a later zoom does not change the line |
````

**R12** — section 2.4, S5. BLOCKING with R5

````text
OLD
| S5 | the new walkthrough Part | the rows of section 7.1 |
NEW
| S5 | the new walkthrough Part | the rows of section 7.1 |
| S6 | the status bar | the last click was where no feature was drawn. Words of the bar's own |
````

**R13** — section 2.4, the paragraph on reuse. BLOCKING

````text
OLD
Reused byte for byte: the tab's words for nothing and for several, and the two refusal texts. Until S1 to S4 are ruled they carry the placeholder mark. The two "Last click" lines of the tab that carry the mark keep it.
NEW
Reused byte for byte: the tab's two sentences for several, which are the advisor's. Not reused: the tab's sentence for nothing and HOVER_BELOW_RESOLUTION_TEXT, which the human has sat or approved for the places where they stand. Until S1 to S4 and S6 are ruled they carry the placeholder mark. The two "Last click" lines of the tab that carry the mark keep it.
````

**R14** — section 4.2, the first line. BLOCKING

````text
OLD
All eight are red on the base: the function or the prop is not there. RB14 is green on the base and stays green unedited.
NEW
All eight are red on the base: the function, the prop or the answer is not there. `CA5` is red there only because it first asserts that the answer is on the page. RB14 is green on the base and stays green unedited.
````

**R15** — section 4.2, `CA5`. BLOCKING

````text
OLD
| `CA5: the answer coming and going changes none of the frame's sizes` | `layout/StudioLayout.test.tsx` | every size variable on the frame, before, during and after |
NEW
| `CA5: the answer coming and going changes none of the frame's sizes` | `layout/StudioLayout.test.tsx` | every size variable on the frame, before, during and after; during, the answer's text is on the page. The variables only: this test has no layout, and the real sizes are held by E-CA-CLOSED and E-CA-TAB |
````

**R16** — section 4.3, the introduction. NOT BLOCKING

````text
OLD
In `e2e/several-features.mjs`, whose helpers they use, each at 1280 x 801 and 1600 x 900, by the suite's own launch. Every wait has the suite's own bounds, and each step has 60 seconds.
NEW
In `e2e/several-features.mjs`, whose helpers they use, after E-SF-CLOSE, each at 1280 x 801 and 1600 x 900, by the suite's own launch. The layout stands from step to step and the suite's open selects the Feature tab, so each step first reads the Inspector's state and sets the one its case names, and at its end, also after a failure, puts back the state it found. Every wait has the suite's own bounds. Each step has 60 seconds, by a timer the steps bring, since the suite has none for a step.
````

**R17** — section 4.4, the introduction. NOT BLOCKING

````text
OLD
Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M11 only where the table names one.
NEW
Each is applied alone, seen red, and reverted. Each is recorded beside its test in the house form, with the commit it was observed at. "Goes red" is the least set; the e2e steps are run for M1 to M13 only where the table names one.
````

**R18** — section 4.4, after M11. NOT BLOCKING

````text
OLD
| M11 | `revealFeature` leaves out opening the region | `CA3`, `E-CA-OPEN` |
NEW
| M11 | `revealFeature` leaves out opening the region | `CA3`, `E-CA-OPEN` |
| M12 | a new open no longer sets `lastClick` to null | `CA8` |
| M13 | `featureShown` is always false | `CA2`, `E-CA-OPEN` |
````

**R19** — section 5, stop 5. NOT BLOCKING

````text
OLD
5. a mutation does not go red, or a set differs from its row;
NEW
5. a mutation does not go red, or a test its row names stays green;
````

**R20** — section 7.1, the walkthrough. NOT BLOCKING

````text
OLD
- `frontends/shell/MANUAL-WALKTHROUGH.md`: one new Part at the next free letter, with a blank result log and three rows: Inspector closed, Style open, and the button. Each asks whether the user saw the answer and where they looked. One row asks for a screen reader if one is at hand. No existing row is edited.
NEW
- `frontends/shell/MANUAL-WALKTHROUGH.md`: one new Part at the next free letter, with a blank result log and three rows: Inspector closed, Style open, and the button. Each asks whether the user saw the answer and where they looked. One row asks for a screen reader if one is at hand. No existing row is edited. A dated note goes under Part W's result log: from this piece's merge, at row W7, with the Feature tab out of sight, the click's answer comes in the status bar, and the selection does not change.
````

**R21** — section 9, item 5. BLOCKING with R9

````text
OLD
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of each rule kept or not. Each checks every clause of S1 to S5 against the code.
NEW
5. Both build gates, reviewer and architect, each to a PASS at the head. Each reads section 2.3 and says of each rule kept or not, except of the third rule for the button, of which it says only what that row says. Each checks every clause of S1 to S6 against the code.
````

## The words, proposed (the advisor's words)

```text
S1   Last click: the feature with id {id}.
S2   Last click: the feature with id {id}. The feature with id {kept} was pinned, so it stayed inspected.
S3a  Last click: nothing was picked. At that zoom the features the map holds were, on average, too small on the screen. Zooming in helps.
S3b  Last click: too many features or parts were drawn there for the app to list them. Zooming in can help where they lie apart.
S4   Open the Feature tab
S6   Last click: no feature was drawn there.
```

| Clause | Checked against |
|---|---|
| S1 "the feature with id" | `LastClick` kind feature, `pick.id`. A choice in the list arrives as the same kind, so it too is told as the last click |
| S2 "was pinned" | `clickEffect` sets `keptPinned` in Navigate only, from the pin at the click |
| S2 "so it stayed inspected" | with a pin, a Navigate click leaves `inspected` as it was. True of the click after any unpin |
| S3a "nothing was picked" | `clickAnswer` in `pickedHere.ts` returns the refusal before it builds any feature |
| S3a "on average", "the map holds" | known limitation 60: the average is over every polygon the map holds, off the screen too |
| S3a "Zooming in helps" | the same item: zooming in clears the refusal |
| S3b, first sentence | the kind too-many: the pick reached its limit. The past form of the advisor's own text |
| S3b, second sentence | byte for byte the advisor's |
| S4 | `revealFeature` opens the region and selects the tab. It promises no values |
| S6 "drawn" | the pick found no feature with a resident batch at that place. It does not say that the file has none |

For S6's source comment, a timing case that does not block: between a batch leaving the map and the next draw, a feature still on the screen can give this answer (`hoverAnswer`'s own comment records the instant).

S5, the rows, a draft:

```text
1. Open polygons-overlap.parquet. Close the Inspector with Ctrl+I. With Navigate, click one feature, then a place with no feature. | The status bar names the clicked feature by its id, then says that no feature was drawn there. The Inspector stays closed and the map does not move. Felt: did you see the answer, and where did you look first?
2. Open the Inspector on Style. Click one feature. If a screen reader is at hand, have it on. | The status bar names the feature. Style stays selected. Felt: did you see the answer? Record whether the screen reader spoke it.
3. Close the Inspector. Click one feature, then choose Open the Feature tab in the status bar. | The Inspector opens on Feature, which shows that id, and the status bar's answer goes. Record what the map did. Felt: did you find the button?
```

Clause check of S5: row 1 by R5, C2 and C3; row 2 by C1, C2 and H3; row 3 by C4 and C5. Row 3 asks only what the map did and claims nothing of it.

## To the advisor, in one place
1. Placement: last (R7) or first. The sentences affected are named at the top.
2. HOVER_BELOW_RESOLUTION_TEXT is also approved by the human. S3a avoids it. If you keep the reused text with a lead, R5, R11 and R13 change.
3. S1 to S6 as fences.
4. S2 names two ids and the Select case gives only the id. A Select click refused because the selection is full reads as S1, so the bar will not say that nothing was added. That is your point 9 node; its text should say that this piece makes the gap easier to misread.

## To the human
Nothing. The third rule and the button stay with ADV-2026-12-17-39 item 5.

## Files read
- The form, the ruling, and the paper on main.
- Under `D:/wt/sf-build-1222/frontends/shell/src`: `App.tsx`, `styles.css`; `layout/` (`layoutState.ts`, `StudioLayout.tsx`, `regionParts.tsx`, `layoutConstants.ts`, `layoutBoundary.test.ts`, `StudioLayout.test.tsx`, `StudioLayout.words.test.tsx`); `feature/` (`FeatureTab.tsx`, `clickEffect.ts`, `FeatureTab.test.tsx`); `workspace/` (`viewTransitions.ts`, `workspaceState.ts`); `canvas/` (`clickPick.ts`, `pickedHere.ts`, `HoverReadoutView.tsx`); `residency/residencyStatus.ts`; `console/surfaceRegistry.ts`; `App.selection.test.tsx`; `App.layout.test.tsx`. Several in part.
- `D:/wt/sf-build-1222/frontends/shell/e2e`: `several-features.mjs`, `selection.mjs`, `layout.mjs`, in part.
- On main: the four documents by search and by the lines found; the directives named above; the migration plan's rule 11; the residency and several-features forms, in part.

## Departures
- Searches that printed more than the tool shows were cut and rerun; no saved copy was opened.
- `D:/wt-data/ca-fgate-1223/r/w` holds my three scripts and two text files, well under the bound. No script gave a FAIL and none was edited after its run.
- The bar's widths are estimates. E-CA-CLOSED and E-CA-TAB settle H1.
- Whether the Table tab's text changes on a Select click was not read.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's form gate of the full form for the click that shows nothing, on the same fixed text as the architect's and apart from it, by ADV-2026-12-23-09, as it arrived (28709 bytes, sha256 6f125c1da5e767ef5ba66e80df5349d043e1d388a219bc66077e903268ac328f). The two gates differ in words in several places; the custodian joins them in one list, and the advisor rules before the form's one commit.*
