# The question block keeps clear of the place that was pressed: full preregistration

**Path when filed:** `governance/forms/frontends/THE-QUESTION-BLOCK-AND-THE-PLACE-THAT-WAS-PRESSED-FULL-PREREGISTRATION.md`
**A sketch stood before this form. No line of the build did.** This is the second of the five pieces of the sketch-first trial.
**Node:** `the-question-in-the-panel-can-grow-over-the-pressed-point-in-a-very-small-window`.
**Authority:** ADV-2027-01-01-91; ADV-2027-01-01-94 item 1; ADV-2027-01-01-95; ADV-2027-01-01-93 items 7 to 9; ADV-2027-01-01-90 items 4 to 6; ADV-2027-01-01-84 items 5 and 6.
**Drafted by** an architect, by reading, at main 4799a5dfd1d3620cb03f10d29c1a136ee3220922. Another architect and the reviewer gate it. Append-only once committed. An amendment made after a result has been seen says so in its first line.
**Pull request 566 has merged.** What it left in item 136 was read for this form at main b3abb2063cb7c2e7201fff3d9c847973191ae99b. By the custodian's comparison nothing else in code or public documents had changed since the sketch's base. The worker reads every fact here again at the real base before the build. The build's worker is not given the sketch.

"Form O" is `AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md`. "Form D" is `A-DISCARD-ASKS-FIRST-FULL-PREREGISTRATION.md`. Both lie in the same folder.

## 0. Disclosure

- **The try came first.** A reviewer tried three cures through the real `App` with given boxes, at a2550246c (`state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-two-cures-tried-reviewer.md`). The advisor chose one.
- **Then the sketch.** Its base is 4799a5dfd1d3620cb03f10d29c1a136ee3220922. Its diff has the sha256 a08b2619fa76b140be6bae96da2701bfdb08046686861db9089b5c1585fe4435: 3 files, 204 lines, 7 of them in product code. A plain run of its question suites gave 250 of 250 green, and the type check ended with 0. That holds with one edit of a standing test in it (P9, section 4.4). The whole unit run was not made.
- **Then one more run of the unchanged sketch,** for five predictions of this form's first draft. Three were borne out. Two were not: change L turns T-7 red as well, and in Q14 the first case turns red and not the second. Section 4 tells what was seen.
- **Then a third run, without the field `used`** (ADV-2027-01-01-95 item 3). Same base; head 7d1250a867ba84e9e798c3a86b15dc8b6f85c094; its diff has the sha256 50641c6347d105b261ba18227ce04aa7a543aedb3ee03d29d0a62033ec5958e4, 3 files, 221 lines, 14 of them in product code. 250 of 250 green, type check 0. T-1 to T-11 read as before. Sections 2.2 and 7 tell this run. L2, and P9 and Q23 under L, were not run again in it.
- **Both form gates have read this form.** The architect: PASS WITH NOTES, seven findings. The reviewer: FAIL, three blocking and seven others. It is the first FAIL on this piece and stands open until the reviewer's second read. No build starts before that.
- **The cure was not seen in the app's window.** In the try and the sketch all boxes were given by a test. Both faults of today were seen there after this form was drafted. A click on Keep answered Discard in 15 of 15 trials, 6 with Layers 260 px wide and 9 at 200, in a panel 260 px high: the user scrolls the list by wheel, goes back to Keep, and the window becomes 1 px higher. A second click at the place of the press answered Discard in 2 of 5, both in that panel with the window 40 px higher. No event without the user's act was found to do the first.
- **Two faults today,** seen in the try:
  1. The list moves, the block is placed from the button as it is now, and it comes over the place of the press. A second click then lands on a button of the question: in 112 and 154 of 1272 cases in a small panel (260 and 200 px wide), in 70 and 87 of 2277 in an ordinary one.
  2. The pointer rests on Keep, the list moves up, the block gets lower, and the click answers Discard. Seen in the small panel.
- **The grade is S3.** It waited for the tester's run (ADV-2027-01-01-91 item 3). The run showed the second row, and the grade stays S3 (ADV-2027-01-01-94 item 1):

| What the run shows | Grade | What changes here |
|---|---|---|
| an event without the user's act does it | S2; the piece goes before the other work of its lane | section 6 uses that event; the build changes the sentence that item 136 then has on it, as section 2.6 says |
| only an act of the user does it: **this row applies** | S3, as ruled | section 6 uses those acts where they did the fault, and the test tool in the ordinary window; item 136 as in the first row |
| it is not shown | S3 | section 6 uses the test tool's event; what is said of Keep rests on the page test alone |

The design changes in none of the three.
- **Prior art:** none recorded in the project's reuse record.

## 1. Claims

**May claim, once built and run:** the guarantee of section 2.1, on Windows, in the windows that were run.

**May not claim:** that the question never covers the pressed button; that no click made without reading can answer a question; anything for touch, a screen reader, macOS or Linux; any speed.

## 2. The change

### 2.1 The guarantee

**A question is placed from the last press by pointer on a button in Layers, or, while an answered question's block still stands or the buttons are still off after that answer, from the press of the answered one. Its block then lies at least 8 px clear of the place where that button stood at the press, from the first drawing of the question until it is answered or goes, however the list moves, in every window in which its two buttons fit beside that place.**

With it: while the window keeps its size and Layers its width, the block changes neither its end nor its greatest height. So no button of it moves under a resting pointer.

**It does not hold, or says nothing, here:**

| Case | What happens |
|---|---|
| a panel too low for the two buttons | They run out of the block and can lie over the place, as today. By the try's arithmetic this is under about 155 px of panel, or 185 at 200 px wide. Not seen in the app |
| a press by key, or a key or a press outside Layers after the press | No place is held. The block stands at the bottom and can come under a resting pointer, as today |
| a question that replaces an unanswered one | Unless the buttons are still off after an earlier answer, it is placed from the last press and is live at once. A click aimed at a button of the earlier question can answer it, as today |
| the window changes its height | End and height are worked out anew from the same place; today it is from the button as it then stands. The question can change ends, and one at the bottom end goes with that end. Another of its buttons, or a button of the list, can then come under a resting pointer. **So a click on Keep can still answer Discard,** with the question at the bottom and the window made lower: in a page test at this form's gate, 20 or 29 px lower brought the second button under a pointer on Keep. The block stays clear of the place of the press |
| the window or Layers changes its width | The text breaks anew and the buttons can move inside the block |
| touch | The last tap counts as the press. By reading, not tried |
| a button pressed in Layers while a question stands, when that press brings no question | Nothing is placed from it. A question that follows an answer by pointer stands where the answered one stood (T-9) and can cover the place of the later press. Its buttons are off while the pointer is still on the button that answered, as today |
| a question that comes after a picker | It is placed from the press before the picker. Where the pointer is by then is not looked at, so a button of the question can come under it, as today. By reading |
| a page zoom, or another scale of the screen | The place is kept in page pixels and is then another one. Not covered, and not tried in the app |
| Recover in the start's list, when the list has moved and the block lies over that button | The place stays clear, but an open's question does not tell what was pressed: no word of either kind says recover, entry or record. It has a node and a form of its own (ADV-2027-01-01-95 item 2) |
| the panel's top moves | The block would go with it. By reading this cannot happen today: the top bar above it has a fixed height (`StudioLayout.tsx`) |

### 2.2 The code: `frontends/shell/src/layout/PanelQuestion.tsx` alone

1. `Press` loses its field `control`. It keeps `box` and `panelTop`.
2. `pressedSpan` loses the two lines that read the button as it is now. It gives the box of the press, shifted by how far the panel's top has moved since.
3. `onPointerDown` stores the button's box and the panel's top at the press. `getBoundingClientRect` gives a copy, so the stored box does not move.
4. `placedRef` loses its field `used`. It holds the question's number and the press it was placed from. `read` stores nothing, and a question that follows takes that press.

Five lines are added and nine removed, two of each being comments. `placeQuestion`, the two listeners and the off state do not change. Nor does the place of a question that follows: with the button not read again, the box last used was always the box of the press under the panel's top. No text that the user reads changes.

### 2.3 A claim of an accepted form changes

**Form O, section 2.1, says that a standing question "never covers the pressed control". That is no longer so.** The question keeps clear of the place of the press, and where the list has moved it can cover the button.

The reason: to keep clear of a button that moves, the block must follow it. Following it is what brought the block over the resting pointer, and what moved Keep away under it. The pointer rests at the place and not at the button. Amendment 2 of that form already calls the claim too wide, for a list that is scrolled.

The same holds for Form O, Amendment 2, item 2, the row "What moves", and its P9; and for Form D, sections 2.6 and 2.9, item 5, and Amendment 1, item 4. It holds too for the sentence after that claim in Form O, section 2.1, on what a second click meets; for the rule at the head of its Amendment 2, item 2; and for the rulings these rest on, ADV-2026-12-31-84 item 2 and ADV-2026-12-31-15 item 3. None of these is the human's wording. Neither form is edited.

### 2.4 The price: the block over the moved button

- **A Discard's question** still tells what was pressed. It gives the entry's own words; its place, when the start's list holds more than one; and for a project's entry, that it is the project's (`DiscardAsk.tsx`). Its text and its second button name Discard.
- **An open's question tells that an open was asked for, and not which one.** There are two kinds (`confirmOpen` in `App.tsx`):
  - *About changes* (`OpenOverChangesAsk.tsx`): its text says "If the new data opens"; its buttons are "Keep this view" and "Open anyway".
  - *About an export* (`OpenDuringExportAsk.tsx`): its text says "when this open was asked for" and "the new dataset"; its buttons are "Keep exporting" and "Cancel the export and go on".
  - Neither names a file, an entry or a button, and neither says Recover. When both are asked, the one about changes comes first, and the other takes its place.
  - The same words come after each of these presses: Open; Open project; the choice of a data file for a project; the two answers that go on at the question about a copied project; the button that sends a declaration of CRS or of identity; the choice to open by row position; Recover in the start's list. A project's own Recover brings neither question.
  - Open and Open project stand first in the panel. By reading, they move only when the panel is scrolled. A Recover moves with the list.
  - The note that an open was dropped asks nothing and has no button.

  Today the button stays in sight beside the block. After this piece it can be hidden. The user loses that sight and no data by it: Keep sends nothing. A user who goes on after a Recover has not been told by the question which entry opens.
- **The second click of a double click** meets what the list has at that place by then: nothing; a Discard, which asks anew; a Recover, which acts as a Recover; or another control of the panel. That is so today wherever the block leaves the place free. No question is answered by it.
- **Keyboard:** the focus goes to the block, and Escape keeps, as today. Enter or Space on a focused button of the question answers it; this piece changes nothing of that. If the user presses by pointer, the list moves, and they then go back to the list with the keyboard, the focused button can lie under the block. After a press by key that is so today.
- **Screen reader:** the order, names and roles of the elements do not change. Not tried.

### 2.5 Ways not taken, with the try's report as the reason

- **A height that never passes the room of the press.** After a scroll the block shrank to 51 and 42 px, with the buttons outside. The second click still met a button in 56 and 84 of 1272 cases (small), 34 and 51 of 2277 (ordinary).
- **The box of the press only while the pointer is inside it** (the custodian's first proposal). The block jumps later: once the pointer had gone to Keep, the next report brought Discard under it, and the click removed the record.
- **A stop for clicks at the place.** The button looks live and is dead, and the second fault stays.
- **The cure taken** gave none of these hits in the small and the ordinary panel.

### 2.6 Comments and words

Product code. New words, each for the place named:

| # | Place | New words |
|---|---|---|
| C1 | `PanelQuestion.tsx`, header, first sentence | "A question that stands in the visible Layers panel, at the end away from the place of the last press of a button in it, or at the bottom when no press is held (Form O, section 2.1; this form, section 2.1). The button is not read again: when the list moves, the block can lie over it." Both forms by file name |
| C2 | same header, "when a picker returns" | "when another open is asked for or a Discard of the recovery list is pressed" |
| C3 | at `Press` | "A press of a button in the panel: its box then, and where the panel began then." |
| C3a | at `placedRef` | "The question that is placed, and the press it was placed from." |
| C3b | where a new question takes its press | "One that follows an answered block, or comes while the spot is still off, takes the press that the one before it was placed from; any other, the last press." |
| C4 | at `pressedSpan` | "The box of the press, under the panel's top as it is now. The button itself is not read again." |
| C5 | `placeQuestion.ts`, at `CLEAR_PX` | "The form's one constant: what the block leaves free between itself and the box of the press." |
| C6 | same file, at `placeQuestion`, in the first sentence | "on the side of the box of the press" in place of the words on the pressed button. The rest stays |
| C7 | `App.tsx`, at `discardQuestion`, from "Nor is a change of" to the end | "Nor is a window so low that the question's two buttons have no room beside the place of the press: they can then lie over it. Nor is a change of the window's size or of the width of Layers: the buttons can then move, and another one can come under a pointer that rests on the block. When the list moves, the block keeps clear of the place of the press and can lie over the Discard that was pressed; the question names its entry." |

The other comments of these files stay true, by reading; so do those of `StudioLayout.tsx` and `look.css`, `e2e/README.md`, and the walkthrough's rows AR1 and AS1, where the list does not move.

**`KNOWN-LIMITATIONS.md`.** No sentence that a user reads in items 76, 134 and 136 becomes untrue or too strong, the one that pull request 566 has put into item 136 among them. It stands directly after the clause that the app asks before a Discard removes anything. Its two cases, another question that stands and a press by key, stay as they are. So does what item 136 says of a second question after an answer. Source comments change, by pairs from the build gate that go to the advisor:
- the last sentence of the comments of items 76 and 136, on a list that moves down. Something of it stays true in a panel too low for the buttons;
- in item 136's comment, the words of pull request 566 that after a press with the pointer the question "comes clear of the pressed Discard": after this piece it comes clear of the place of the press;
- item 136 holds no sentence on the Keep fault at b3abb206. If the tester's run has brought one by the time of the build, the build takes out of it, and of the words on it in the comment, only what this piece makes untrue, by pairs from the build gate that go to the advisor (ADV-2027-01-01-93 item 7; ADV-2027-01-01-95 item 4). One case stays true: a question at the bottom and a window made lower;
- the build gate's reviewer also says whether the list owes a sentence on the Recover of section 2.1's table (ADV-2027-01-01-95 item 2).

**Order:** that sentence first, if there is one, then this piece.

## 3. Fixtures

None in the unit tests: the boxes are given. The app run uses `filter-zoned.parquet` and the suites' own files, unchanged.

## 4. Tests

### 4.1 Boxes

`PanelQuestion.test.tsx`, a new group "placed from the box of the press". The panel runs from 40 to 720, `low` from 576 to 601, `high` from 90 to 115, unless told otherwise. A press is a pointer move to y, `pointerdown` there, and the focus. "Report" calls a stand-in for the panel's `ResizeObserver` and nothing else. "Covers y" is worked out from the block's end and greatest height. Every box is put back after each test.

**Change L,** in `onPointerDown`: the stored box reads the button as it is at each reading,
`box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }`.

### 4.2 The eleven tests: what was seen in the sketch

T-1 to T-6 were red at the base and red under L, each with the same reading both times. T-7 to T-11 were green at the base and hold what stays. T-7 and T-9 are red under L too (section 4.3), T-7 for another reason; the change of each is the one in the table.

| # | Name, after "press place" | Set-up, and what it holds | Seen |
|---|---|---|---|
| T-1 | small panel: a button that moved before the block was placed leaves the place of the press uncovered | panel 40 to 300, `low` 200 to 221, pressed at 205; `low` to 221 to 242; question: 205 uncovered; top, 152 px | block 40 to 213 |
| T-2 | ordinary panel: a button that moved down under a standing question changes neither its end nor its height | `low` 352 to 373, pressed at 362; question: bottom, 339; `low` to 373 to 394, report: the same | top, 325 |
| T-3 | a button that moved up under a standing question leaves the place of the press uncovered | pressed at 588; question; `low` to 80 to 105, report: 588 uncovered; top, 528 | block 113 to 720 |
| T-4 | the block does not jump at a report after the pointer has left and the list has moved | pressed at 588; question; pointer to 300; `low` to 640 to 665, report: top, 528 | top, 592 |
| T-5 | the pointer rests on the Discard question's Keep, the list moves up, and the click still answers Keep | see below | the other button lay under the pointer |
| T-6 | a question about changes, with the list moved before it came, is placed from the press | `low` 352 to 373, pressed at 362; `low` to 432 to 453; question about changes: 362 uncovered; bottom, 339 | block 40 to 424 |
| T-7 | the block goes with the panel's own top when the window moves it | pressed at 588; question; panel 100 to 720, `low` 636 to 661, `resize`: top, 528 | `const shift = 0`: top, 468 |
| T-8 | a press by key still puts the question at the bottom, through a report | pressed at 588, then Enter; question: bottom, 672; `low` to 80 to 105, report: the same | no listener for `keydown`: top, 528 |
| T-9 | a question that follows an answered one stays put when the list then moves | pressed at 588; question; `high` pressed; Keep by pointer; next question: top, 528; `low` to 80 to 105, report: the same | placed from `lastPressRef.current`: bottom, 597 |
| T-10 | a project's Recover leaves the Discard question of the start's list standing | `App.recover.test.tsx`: both lists; the start's Discard asks; the project's Recover runs: the question stands, and its Discard removes the start's record | `drop` in `App.tsx` does not compare the list: the question was gone |
| T-11 | a lower panel reported by its observer alone gives the block a new height | pressed at 588; question; panel 40 to 500, report: top, 452 | the panel is not observed: top, 528 |

**T-5** stands in `App.recover.test.tsx` and goes through the real `App`. Panel 40 to 300; the entry's Discard 200 to 221, pressed at 210. The question's buttons lie above the block's foot, Keep from 58 to 37 px and Discard from 29 to 8. The pointer goes to 144, on Keep. The entry's Discard moves to 171, and the panel's observer reports. Keep must still lie at 144; the click there removes no record, and the question is gone.

**One correction.** In the sketch T-1 pressed at 220, where the faulty block, 40 to 213, does not reach. Its first assertion could not fail. The build presses at 205 and looks at 205. Seen in the later run: red at the base and under L by that first assertion, block 40 to 213, and green with the cure.

### 4.3 Six tests under one change

**L is a fair stand-in for the old fault in these six.** The old code read the button while it was on the page and in the panel's view, and in all six it is. The panel's top does not move in any. The readings at the base and under L are the same. 
**L is not the old code whole.** It differs in two places, and neither plays in the six:
- *The panel's top moves.* The old code took the button's box as it was then. Under L, `pressedSpan` still adds the shift of the panel's top, so the shift counts twice. That is why T-7 is red under L (top, 588) and was green at the base.
- *The button has gone or is out of view.* The old code went back to the box of the press. L reads the box as it is, which is empty for a button that has gone.

**L stays the recorded change for T-1 to T-6.** The old fault whole is the base itself, and all six were seen red there. L is the short form of it, one text in one line, with the same readings. A store that also reads the panel's top anew each time would end the first difference, by reading. It is not taken: it was not run, and it would show nothing more for these six. L is no recorded change for T-7.

**Under L alone, in both test files, nine tests were red and 47 green:** T-1 to T-7, P9 and Q23. That was with the field `used`. Without it three more turn red under L: P8 with its new step and the first case of Q14, both seen in the third run, and T-9, since its question now keeps the press itself: bottom, 607 px for top, 528. Seen at the second read of this form, both files whole: 12 red and 44 green.

**But six reds from one text prove one fact: no later reading uses the button.** What each adds:

| Test | Adds |
|---|---|
| T-1 | the first placing, in a small panel |
| T-6 | the first placing, where the end itself was wrong. The block does not read which question it holds, so it proves nothing special to an open. Could go |
| T-2, T-3 | a report after a move down and after a move up; each changed the end |
| T-4 | the pointer has left: the way not taken that jumps |
| T-5 | the harm itself, through the real answer |

T-8 and T-9 could go too: P6 and the second case of Q14 turn red under the same changes, seen at this form's gate. All three stay. They are short, they were seen, and they name cases of section 2.1.

**A second change for T-4 and T-5, L2:** the stored box gives the box of the press while the pointer lies inside it, and the button's box now otherwise. It stands in `onPointerDown` in place of the one line that stores the press:
```
const pressed = control.getBoundingClientRect();
lastPressRef.current = { box: { get top() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).top; }, get bottom() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).bottom; } }, panelTop: panel.getBoundingClientRect().top };
```
Seen: T-4 red (top, 592), T-5 red (the other button lay under the pointer after the report), T-1 to T-3 and T-6 green. It was run on these six alone.

### 4.4 Standing tests

- **P8** gains a step: Layers is closed, `low` moves 40 px down, Layers is opened again, and the question stands at the same place. Seen in the third run: green in the sketch; red at the base and under L, top, 568 px for 528. L is its second recorded change; the first stays.
- **P9.** Its last expectation changes from top, 348 px to bottom, 354 px: the button has moved, and the report no longer reads it. Seen. Its message becomes "the button has moved and the panel's observer reports: nothing changes". With that P9 no longer holds the observer: in the sketch it passed with the panel not observed. T-11 holds it, and P9's second recorded change moves there. In its place P9 takes L. Seen: red at that last expectation, top, 348 px. Nothing else is lost: that the end is worked out again is held by P9's two steps before, through the same function `read`.
- **Q14, first case:** the button moves before the following question comes. The recorded change on the button's box as it is now belongs to this case and can no longer be made as written. New: L alone. Seen in the third run: red at "the same end", bottom for top. The comment that records it stands above the second case today and moves above the first. The first case's other recorded change, buttons live at once, stays.
- **Q14, second case:** no button moves in it, so that change cannot show there; it stayed green. It keeps its own recorded change, a following question placed from the last press, which can be made as written. Its text is now: `(placedRef.current?.press ?? null)` becomes `lastPressRef.current`. Seen at this form's gate and in the third run: bottom, 597 px, as its comment says. T-9 and both cases of Q24 were seen red under the same text. The third and the fourth case keep theirs.
- **Q23:** new: L. Seen: red, bottom, 672 px, the reading that its comment names today.
- No other expectation of a standing test changes.

Each new test carries its recorded change, and the commit at which the red was seen, as the file's other tests do.

## 5. Unchanged, and what makes this form wrong

**Unchanged:** the kernel, the wire, every string, `styles.css`, `look.css`, `StudioLayout.tsx`, `placeQuestion`'s code, the off state, the focus, the lists, and every rule on when a question comes or goes.

**ADR-006:** the question is the explicit approval of an act that cannot be undone. A click aimed at Keep that answers Discard is no approval. This piece makes the approval firmer and changes no class. No ADR changes.

**The human's three rules:**
- *An operation says which records it will use, and how many when that is known, beside its button:* no word changes. A Discard's question names its entry above its button. An open's question names none, and the block can now lie over the entry whose Recover was pressed (section 2.4).
- *Scrolling never changes a control that is not open:* nothing listens to scrolling. Today a scroll followed by a report can move the block; after this piece it cannot.
- *Opening a tool never moves the map:* the block lies over Layers and changes no region's size.

**Posture:** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing.

**Portability:** page code only, the same on each system. macOS and Linux are not run.

**The design is wrong if,** in a window where both buttons fit beside the place of the press that the question was placed from, the block covers that place, or changes its end or its height while the window and the width of Layers stay.

## 6. Evidence

**Unit:** the type check; the whole unit run; every change of section 4, the new ones among them; P9's first recorded change again; `verify-cites`.

**In the app's window,** once, by a tester at the build head, for what given boxes cannot show: real heights, real buttons, a real report. Two entries in the start's list, Layers 200 px wide. How the list moves, and what the old code does then:
- **R2,** by the acts of the tester's earlier run: the first entry's Discard is pressed; the wheel, 29 px over the part of the list still in sight; the pointer back on Keep; the window 1 px higher. The old code was seen to fail it: Discard in 3 of 3 at these 29 px and this width, and in 15 of 15 over the run's wheel steps of 20 to 40 px and both widths.
- **R4,** by that run's act: the second entry's Discard is pressed, and the window becomes 40 px higher before the second click. The old code was seen to fail it: Discard in two of two.
- **R1, R3, R5,** by the test tool. That run found no event that does either fault in the ordinary window. An open that is refused moves the list there, but the old code kept the block and Keep, so a trial by it would pass on the old code too. For R5, Recover is disabled while an open of the panel runs. So the tool puts an element above the list while the question stands, or takes out one that it put there before the press: whichever carries the pressed button past the middle of the panel and leaves it in sight. The element is high enough for the scroll bar to come or go with it. **The report says that this is no event of the product.**

For R1, R3 and R5 the report works out, from the boxes read after the move, where `placeQuestion` puts the block for the button as it then stands. The trial counts only if that is the other end and, in R3 and R5, if the block at its own height would there cover the place. Otherwise the old code would pass it too. That the old code fails these three is so worked out, and not seen.

In R1 to R5 the end and the greatest height after the move must be those before it. R2 and R4 change the window's height, so they count only when the question stands at the top end. A pass of R2 and R4 shows the cure against the two faults seen in the app. A pass of R1, R3 and R5 shows the rule with real boxes and a real report, and not that the product makes such a move.

| # | Window | Trial |
|---|---|---|
| R1, R2 | 1366 x 768, and one whose panel is about 260 px high | press a Discard; the pointer rests on Keep when the report comes; click without moving: Keep is still under the pointer and is answered, and both record folders stand |
| R3, R4 | the same two | press a Discard, the list moves, second click at the place: no button of the question is met |
| R5 | 1366 x 768 | as R3, for a Recover over changes |
| R6 | a panel under 150 px | no trial: one reading of where the two buttons lie |

Before and after the move are read: the boxes of the block, its buttons and the pressed button, the end, the greatest height, the sizes of window and panel, and whether a report came. A trial in which the list did not move or no report came does not count. One picture shows the block over the moved button, for the human.

Then `open-over-changes.mjs` and `recover.mjs`, whole, once each. No time is measured.

## 7. Size

Counted by `git diff --numstat` against the merge base, added plus removed, without this form.

| File | Sketch, third run | Expected |
|---|---|---|
| `src/layout/PanelQuestion.tsx` | 14 | 24 |
| `src/layout/placeQuestion.ts`, comments alone | 0 | 4 |
| `src/App.tsx`, one comment | 0 | 2 |
| `src/layout/PanelQuestion.test.tsx` | 137 | 170 |
| `src/App.recover.test.tsx` | 70 | 76 |
| `KNOWN-LIMITATIONS.md` | 0 | 6 |
| **Sum** | **221** | **282** |

**Ceiling: 330 lines, 6 files.** No new dependency, constant, timer or listener.

## 8. Stops, and what a gate blocks on sight

**The worker stops if:**
1. a seventh file or a line past 330 is needed;
2. a line of code outside `PanelQuestion.tsx` must change, tests apart;
3. an expectation of a standing test must change, other than P9's last;
4. a test or a change of section 4 does not read as told there;
5. a fact of this form is not so at the real base. A sentence on the Keep fault in item 136 is foreseen in section 2.6 and is no stop.

**The tester stops if** a trial of R1 to R5 that counts ends otherwise than its row says, if a record folder goes that the tester did not mean to discard, or if R1 to R5 meet what section 5 calls wrong.

**A gate blocks on sight:**
1. a later reading of the pressed button, in any form;
2. a sentence that says the question never covers the button, or that no click can answer it unread;
3. a changed string that the user reads, outside the pairs of section 2.6;
4. a test that is green under its own change;
5. a prediction told as seen.

## 9. Gates, and the human's sight

Both form gates, and both build gates: architect and reviewer. **For both build gates: the cure came out of a reviewer's try, and the architect's read of the design is the one that took no part in it.** The build gate gives the pairs of section 2.6.

**Both form gates are asked:** where the block lies over the moved button, do the question's own words still tell the user what they pressed, for each kind of an open's question in section 2.4? A gate that finds they do not brings it to the advisor before the build (ADV-2027-01-01-93 item 8). **Both answered:** not for Recover in the start's list, in either kind. The advisor has ruled: a node and a form of its own, and this build goes on without it (ADV-2027-01-01-95 item 2).

**To the human's sight:** after this piece the question can lie over the button that was pressed, where the list has moved. An open's question then tells that an open was asked for, and not which button was pressed.

Left open: the cases of section 2.1's table, each as today but the one on Recover in the start's list. That one is new with this piece after a press by pointer; after a press by key it is so today.

## 10. Amendments

None. Append only.

### Amendment 1, 2027-01-02: the second read, the ruling and the run after them (class 3, references)

- **The second read.** The reviewer read the corrected form again: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-gate-second-reviewer.md`). With it the FAIL that section 0 calls open is closed. The six pairs of that read stand in the text above, by ADV-2027-01-02-02 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-02-the-question-blocks-form-after-the-second-read-the-build-may-start.md`).
- **A run after that read.** One short run of the app at ddbb59999 showed the case of the row on the window's height in section 2.1 in a window of ordinary height, with no scroll, for the question before a Discard and for the one before an open (`state/consults/gates/2027-01-01-a-click-on-keep-in-an-ordinary-window-one-short-run-tester-report.md`). This piece does not cure that case, as the row says. By ADV-2027-01-02-05 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-05-the-click-on-keep-that-answers-discard-s2-and-the-piece-that-cures-it.md`) its cure is a piece of its own after this one. Nothing in sections 2 to 9 changes for it.
- **The base of the build** is the main that holds this form. The worker reads every fact of it there before the first line.
