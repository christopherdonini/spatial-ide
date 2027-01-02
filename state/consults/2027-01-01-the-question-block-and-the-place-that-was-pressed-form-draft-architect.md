DRAFT READY

REPORT PATH: state/consults/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-draft-architect.md

FOR THE CUSTODIAN
1. I ran nothing. I read main at 4799a5df and the seven files of the sketch's folder, no other place.
2. **The sheet hides a weak test.** T-1's first assertion cannot fail: it presses at y 220, and the faulty block ends at 213. Only its second assertion turned red. The form moves the press to 205. That red is a prediction.
3. **One run of the sketch would help before the gates.** It would turn five predictions into facts: T-1 with the press at 205, at the base and under change L; T-4 and T-5 under change L2; Q14 and Q23 under their new changes. The form gives each text.
4. The sheet ran each change against its own test alone. It does not say what else turns red under L. By reading, P9 and Q23 do.
5. P9's last message became untrue with its new expectation, and the sketch left it. The form gives new words.
6. The worker and your order name "the panel's top moving". By reading, today's layout cannot do that: the top bar has a fixed height, and Layers begins directly under it. What can move the block is the window's size or the width of Layers.
7. The field `used` in `placedRef` becomes redundant, by arithmetic. The form leaves it, since no run has seen it gone. It could go into a later light batch.
8. **Question for the advisor.** The tester's run may put a sentence on the Keep fault into item 136, and this cure would make that sentence untrue. The form has the build remove it, by a pair from the build gate. Is that right?
9. The source comment that pull request 566 brings (D1 of its build gate) says that the question comes clear of the pressed Discard. After this cure that is the place of the press. I added it to the pairs for the build gate. I did not read that pull request's head.
10. An open's question names neither the file nor the button that was pressed. Where the block covers that button, nothing on the screen names it. This goes to the human's sight; I propose no new words.
11. T-6, T-8 and T-9 could go without loss. The form says so and keeps them.
12. Not checked: the tester's run on Keep (not in my places), a screen reader, touch, macOS, Linux.
13. One search result was too long and was saved under a profile folder. I did not open the copy; I searched again in parts.

# The question block keeps clear of the place that was pressed: full preregistration

**Path when filed:** `governance/forms/frontends/THE-QUESTION-BLOCK-AND-THE-PLACE-THAT-WAS-PRESSED-FULL-PREREGISTRATION.md`
**A sketch stood before this form. No line of the build did.** This is the second of the five pieces of the sketch-first trial.
**Node:** `the-question-in-the-panel-can-grow-over-the-pressed-point-in-a-very-small-window`.
**Authority:** ADV-2027-01-01-91; ADV-2027-01-01-90 items 4 to 6; ADV-2027-01-01-84 items 5 and 6.
**Drafted by** an architect, by reading, at main 4799a5dfd1d3620cb03f10d29c1a136ee3220922. Another architect and the reviewer gate it. Append-only once committed. An amendment made after a result has been seen says so in its first line.
**Built after** pull request 566 has merged. The worker reads every fact here again at the real base before the build. The build's worker is not given the sketch.

"Form O" is `AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md`. "Form D" is `A-DISCARD-ASKS-FIRST-FULL-PREREGISTRATION.md`. Both lie in the same folder.

## 0. Disclosure

- **The try came first.** A reviewer tried three cures through the real `App` with given boxes, at a2550246c (`state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-two-cures-tried-reviewer.md`). The advisor chose one.
- **Then the sketch.** Its base is 4799a5dfd1d3620cb03f10d29c1a136ee3220922. Its diff has the sha256 a08b2619fa76b140be6bae96da2701bfdb08046686861db9089b5c1585fe4435: 3 files, 204 lines, 7 of them in product code. A plain run of its question suites gave 250 of 250 green, and the type check ended with 0. That holds with one edit of a standing test in it (P9, section 4.3). The whole unit run was not made.
- **Nothing of this was seen in the app's window.** All boxes were given by a test.
- **Two faults today,** seen in the try:
  1. The list moves, the block is placed from the button as it is now, and it comes over the place of the press. A second click then lands on a button of the question: in 112 and 154 of 1272 cases in a small panel (260 and 200 px wide), in 70 and 87 of 2277 in an ordinary one.
  2. The pointer rests on Keep, the list moves up, the block gets lower, and the click answers Discard. Seen in the small panel.
- **The grade is S3** until a tester has tried the second fault in the app's window (ADV-2027-01-01-91 item 3). That run does not hold this form. The advisor rules the grade after it:

| What the run shows | Grade | What changes here |
|---|---|---|
| an event without the user's act does it | S2; the piece goes before the other work of its lane | section 6 uses that event; the build removes the sentence that item 136 then has on it |
| only an act of the user does it | the advisor's to rule | the same two things |
| it is not shown | S3 | section 6 uses the test tool's event; what is said of Keep rests on the page test alone |

The design changes in none of the three.
- **Prior art:** none recorded in the project's reuse record.

## 1. Claims

**May claim, once built and run:** the guarantee of section 2.1, on Windows, in the windows that were run.

**May not claim:** that the question never covers the pressed button; that no click made without reading can answer a question; anything for touch, a screen reader, macOS or Linux; any speed.

## 2. The change

### 2.1 The guarantee

**After a press by pointer on a button in Layers, the question's block lies at least 8 px clear of the place where that button stood at the press, from the first drawing of the question until it is answered or goes, however the list moves, in every window in which its two buttons fit beside that place.**

With it: while the window keeps its size and Layers its width, the block changes neither its end nor its greatest height. So no button of it moves under a resting pointer.

**It does not hold, or says nothing, here:**

| Case | What happens |
|---|---|
| a panel too low for the two buttons | They run out of the block and can lie over the place, as today. By the try's arithmetic this is under about 155 px of panel, or 185 at 200 px wide. Not seen in the app |
| a press by key, or a key or a press outside Layers after the press | No place is held. The block stands at the bottom and can come under a resting pointer, as today |
| a question that replaces an unanswered one | It is placed from the last press and is live at once. A click aimed at a button of the earlier question can answer it, as today |
| the window changes its height | A question at the bottom end goes with that end, and another of its buttons can come under a pointer that rests on the block. It stays clear of the place of the press |
| the window or Layers changes its width | The text breaks anew and the buttons can move inside the block |
| touch | The last tap counts as the press. By reading, not tried |
| the panel's top moves | The block would go with it. By reading this cannot happen today: the top bar above it has a fixed height (`StudioLayout.tsx`) |

### 2.2 The code: `frontends/shell/src/layout/PanelQuestion.tsx` alone

1. `Press` loses its field `control`. It keeps `box` and `panelTop`.
2. `pressedSpan` loses the two lines that read the button as it is now. It gives the box of the press, shifted by how far the panel's top has moved since.
3. `onPointerDown` stores the button's box and the panel's top at the press. `getBoundingClientRect` gives a copy, so the stored box does not move.
4. `read` writes `placed.used` without `control`.

Two lines are added and five removed. `placeQuestion`, the two listeners, the rule for a question that follows, and the off state do not change. No text that the user reads changes.

### 2.3 A claim of an accepted form changes

**Form O, section 2.1, says that a standing question "never covers the pressed control". That is no longer so.** The question keeps clear of the place of the press, and where the list has moved it can cover the button.

The reason: to keep clear of a button that moves, the block must follow it. Following it is what brought the block over the resting pointer, and what moved Keep away under it. The pointer rests at the place and not at the button. Amendment 2 of that form already calls the claim too wide, for a list that is scrolled.

The same holds for Form O, Amendment 2, item 2, the row "What moves", and its P9; and for Form D, section 2.6, and Amendment 1, item 4. Neither form is edited.

### 2.4 The price: the block over the moved button

- **A Discard's question** still tells what was pressed. It gives the entry's own words; its place, when the start's list holds more than one; and for a project's entry, that it is the project's (`DiscardAsk.tsx`). Its text and its second button name Discard.
- **An open's question does not.** Neither the text about changes nor the one about an export names the file, the entry or the button. Today the button stays in sight beside the block. After this piece it can be hidden. The user loses that sight and no data: Keep sends nothing.
- **The second click of a double click** meets what the list has at that place by then: nothing; a Discard, which asks anew; or a Recover, which acts as a Recover. That is so today wherever the block leaves the place free. No question is answered by it.
- **Keyboard:** the focus goes to the block, and Escape keeps, as today. If the user presses by pointer, the list moves, and they then go back to the list with the keyboard, the focused button can lie under the block. After a press by key that is so today.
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
| C2 | same header, "when a picker returns" | "when a picker returns or a Discard of the recovery list is pressed" |
| C3 | at `Press` | "A press of a button in the panel: its box then, and where the panel began then. Also the box a question was last placed from, for the one that follows it." |
| C4 | at `pressedSpan` | "The box of the press, under the panel's top as it is now. The button itself is not read again." |
| C5 | `placeQuestion.ts`, at `CLEAR_PX` | "The form's one constant: what the block leaves free between itself and the box of the press." |
| C6 | same file, at `placeQuestion`, in the first sentence | "on the side of the box of the press" in place of the words on the pressed button. The rest stays |
| C7 | `App.tsx`, at `discardQuestion`, from "Nor is a change of" to the end | "Nor is a window so low that the question's two buttons have no room beside the place of the press: they can then lie over it. Nor is a change of the window's size or of the width of Layers: the buttons can then move, and another one can come under a pointer that rests on the block. When the list moves, the block keeps clear of the place of the press and can lie over the Discard that was pressed; the question names its entry." |

The other comments of these files stay true, by reading; so do those of `StudioLayout.tsx` and `look.css`, `e2e/README.md`, and the walkthrough's rows AR1 and AS1, where the list does not move.

**`KNOWN-LIMITATIONS.md`.** No sentence that a user reads in items 76, 134 and 136 becomes untrue or too strong, the one of pull request 566 among them: its two cases, a question that stands and a key, are left as they are. Source comments change, by pairs from the build gate that go to the advisor:
- the last sentence of the comments of items 76 and 136, on a list that moves down. Something of it stays true in a panel too low for the buttons;
- in item 136's comment, the words of pull request 566 that say from what the question comes clear;
- if the tester's run has brought a sentence on the Keep fault into item 136, that sentence and its comment go.

**Order:** pull request 566 first, then that sentence if there is one, then this piece.

## 3. Fixtures

None in the unit tests: the boxes are given. The app run uses `filter-zoned.parquet` and the suites' own files, unchanged.

## 4. Tests

### 4.1 Boxes

`PanelQuestion.test.tsx`, a new group "placed from the box of the press". The panel runs from 40 to 720, `low` from 576 to 601, `high` from 90 to 115, unless told otherwise. A press is a pointer move to y, `pointerdown` there, and the focus. "Report" calls a stand-in for the panel's `ResizeObserver` and nothing else. "Covers y" is worked out from the block's end and greatest height. Every box is put back after each test.

**Change L,** in `onPointerDown`: the stored box reads the button as it is at each reading,
`box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }`.

### 4.2 The eleven tests: what was seen in the sketch

T-1 to T-6 were red at the base and red under L, each with the same reading both times. T-7 to T-11 were green at the base and hold what stays.

| # | Name, after "press place" | Set-up, and what it holds | Seen |
|---|---|---|---|
| T-1 | small panel: a button that moved before the block was placed leaves the place of the press uncovered | panel 40 to 300, `low` 200 to 221, pressed; `low` to 221 to 242; question: the place uncovered; top, 152 px | top, 173 |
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

**One correction.** In the sketch T-1 pressed at 220, where the faulty block, 40 to 213, does not reach. Its first assertion could not fail. The build presses at 205. **Prediction:** red at the base and under L by that first assertion, block 40 to 213.

### 4.3 Six tests under one change

**L is a fair stand-in for the old fault in these six.** The old code read the button while it was on the page and in the panel's view, and in all six it is. The panel's top does not move in any. The readings at the base and under L are the same. Where the button has gone, L reads an empty box and the old code did not.

**But six reds from one text prove one fact: no later reading uses the button.** What each adds:

| Test | Adds |
|---|---|
| T-1 | the first placing, in a small panel |
| T-6 | the first placing, where the end itself was wrong. The block does not read which question it holds, so it proves nothing special to an open. Could go |
| T-2, T-3 | a report after a move down and after a move up; each changed the end |
| T-4 | the pointer has left: the way not taken that jumps |
| T-5 | the harm itself, through the real answer |

T-8 and T-9 could go too: P6 and the second case of Q14 turn red under the same changes, by reading. All three stay. They are short, they were seen, and they name cases of section 2.1.

**A second change for T-4 and T-5, L2:** the stored box gives the box of the press while `pointerRef.current` lies inside it, and the button's box now otherwise. **Prediction:** T-4 red (top, 592), T-5 red, T-1 to T-3 and T-6 green.

### 4.4 Standing tests

- **P9.** Its last expectation changes from top, 348 px to bottom, 354 px: the button has moved, and the report no longer reads it. Seen. Its message becomes "the button has moved and the panel's observer reports: nothing changes". With that P9 no longer holds the observer: in the sketch it passed with the panel not observed. T-11 holds it, and P9's second recorded change moves there. Nothing else is lost: that the end is worked out again is held by P9's two steps before, through the same function `read`.
- **Q14,** the recorded change on the button's box as it is now: it can no longer be made as written. New: L, and a following question takes `placedRef.current?.press` in place of `used`. **Prediction:** the other end, bottom.
- **Q23:** new: L. **Prediction:** bottom, 672 px, as before.
- No other expectation of a standing test changes.

Each new test carries its recorded change, and the commit at which the red was seen, as the file's other tests do.

## 5. Unchanged, and what makes this form wrong

**Unchanged:** the kernel, the wire, every string, `styles.css`, `look.css`, `StudioLayout.tsx`, `placeQuestion`'s code, the off state, the focus, the lists, and every rule on when a question comes or goes.

**ADR-006:** the question is the explicit approval of an act that cannot be undone. A click aimed at Keep that answers Discard is no approval. This piece makes the approval firmer and changes no class. No ADR changes.

**The human's three rules:**
- *An operation says which records it will use:* no word changes, and a Discard's question names its entry beside its button.
- *Scrolling changes no control that is not open:* nothing listens to scrolling. Today a scroll followed by a report can move the block; after this piece it cannot.
- *Opening a tool never moves the map:* the block lies over Layers and changes no region's size.

**Posture:** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing.

**Portability:** page code only, the same on each system. macOS and Linux are not run.

**The design is wrong if,** in a window where both buttons fit beside the place of the press, the block covers that place, or changes its end or its height while the window and the width of Layers stay.

## 6. Evidence

**Unit:** the type check; the whole unit run; every change of section 4, the new ones among them; P9's first recorded change again; `verify-cites`.

**In the app's window,** once, by a tester at the build head, for what given boxes cannot show: real heights, real buttons, a real report. Two entries in the start's list, Layers 200 px wide. The list is moved by the event that the tester's earlier run found. If it found none, the test tool puts an element above the list, high enough to bring its scroll bar, and the report says that this is no event of the product.

| # | Window | Trial |
|---|---|---|
| R1, R2 | 1366 x 768, and one whose panel is about 260 px high | press a Discard, pointer to Keep, the list moves, click without moving: both record folders stand |
| R3, R4 | the same two | press a Discard, the list moves, second click at the place: no button of the question is met |
| R5 | 1366 x 768 | as R3, for a Recover over changes |
| R6 | a panel under 150 px | no trial: one reading of where the two buttons lie |

Before and after the move are read: the boxes of the block, its buttons and the pressed button, the end, the greatest height, the sizes of window and panel, and whether a report came. A trial in which the list did not move or no report came does not count. One picture shows the block over the moved button, for the human.

Then `open-over-changes.mjs` and `recover.mjs`, whole, once each. No time is measured.

## 7. Size

Counted by `git diff --numstat` against the merge base, added plus removed, without this form.

| File | Sketch | Expected |
|---|---|---|
| `src/layout/PanelQuestion.tsx` | 7 | 17 |
| `src/layout/placeQuestion.ts`, comments alone | 0 | 4 |
| `src/App.tsx`, one comment | 0 | 2 |
| `src/layout/PanelQuestion.test.tsx` | 127 | 160 |
| `src/App.recover.test.tsx` | 70 | 76 |
| `KNOWN-LIMITATIONS.md` | 0 | 6 |
| **Sum** | **204** | **265** |

**Ceiling: 330 lines, 6 files.** No new dependency, constant, timer or listener.

## 8. Stops, and what a gate blocks on sight

**The worker stops if:**
1. a seventh file or a line past 330 is needed;
2. a line of code outside `PanelQuestion.tsx` must change, tests apart;
3. an expectation of a standing test must change, other than P9's last;
4. a test or a change of section 4 does not read as told there;
5. pull request 566 has not merged, or a fact of this form is not so at the real base.

**The tester stops if** a record folder goes without a click on the question's Discard, or if R1 to R5 meet what section 5 calls wrong.

**A gate blocks on sight:**
1. a later reading of the pressed button, in any form;
2. a sentence that says the question never covers the button, or that no click can answer it unread;
3. a changed string that the user reads, outside the pairs of section 2.6;
4. a test that is green under its own change;
5. a prediction told as seen.

## 9. Gates, and the human's sight

Both form gates, and both build gates: architect and reviewer. **For both build gates: the cure came out of a reviewer's try, and the architect's read of the design is the one that took no part in it.** The build gate gives the pairs of section 2.6.

**To the human's sight:** after this piece the question can lie over the button that was pressed, where the list has moved. For an open's question, nothing on the screen then names that button.

Left open, each as today: the cases of section 2.1's table.

## 10. Amendments

None. Append only.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
