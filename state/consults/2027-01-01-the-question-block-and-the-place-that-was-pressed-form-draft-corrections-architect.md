CORRECTIONS: 19 pairs; the recorded change for T-1 to T-6 L; Q14 the first case under L with the following question taken from `press`, the second case under its old change (placed from the last press), a prediction; an open's question names what was pressed for no kind (both kinds tell that an open was asked for, neither tells which button); the ceiling unchanged.

Pair 1
OLD
````
**Authority:** ADV-2027-01-01-91; ADV-2027-01-01-90 items 4 to 6; ADV-2027-01-01-84 items 5 and 6.
````
NEW
````
**Authority:** ADV-2027-01-01-91; ADV-2027-01-01-93 items 7 to 9; ADV-2027-01-01-90 items 4 to 6; ADV-2027-01-01-84 items 5 and 6.
````

Pair 2
OLD
````
**Built after** pull request 566 has merged. The worker reads
````
NEW
````
**Pull request 566 has merged.** What it left in item 136 was read for this form at main b3abb2063cb7c2e7201fff3d9c847973191ae99b. By the custodian's comparison nothing else in code or public documents had changed since the sketch's base. The worker reads
````

Pair 3
OLD
````
(P9, section 4.3). The whole unit run was not made.
````
NEW
````
(P9, section 4.4). The whole unit run was not made.
- **Then one more run of the unchanged sketch,** for five predictions of this form's first draft. Three were borne out. Two were not: change L turns T-7 red as well, and in Q14 the first case turns red and not the second. Section 4 tells what was seen.
````

Pair 4
OLD
````
- **An open's question does not.** Neither the text about changes nor the one about an export names the file, the entry or the button. Today the button stays in sight beside the block. After this piece it can be hidden. The user loses that sight and no data: Keep sends nothing.
````
NEW
````
- **An open's question tells that an open was asked for, and not which one.** There are two kinds (`confirmOpen` in `App.tsx`):
  - *About changes* (`OpenOverChangesAsk.tsx`): its text says "If the new data opens"; its buttons are "Keep this view" and "Open anyway".
  - *About an export* (`OpenDuringExportAsk.tsx`): its text says "when this open was asked for" and "the new dataset"; its buttons are "Keep exporting" and "Cancel the export and go on".
  - Neither names a file, an entry or a button, and neither says Recover. When both are asked, the one about changes comes first, and the other takes its place.
  - The same words come after each of these presses: Open; Open project; the choice of a data file for a project; the two answers that go on at the question about a copied project; the button that sends a declaration of CRS or of identity; the choice to open by row position; Recover in the start's list. A project's own Recover brings neither question.
  - Open and Open project stand first in the panel. By reading, they move only when the panel is scrolled. A Recover moves with the list.
  - The note that an open was dropped asks nothing and has no button.

  Today the button stays in sight beside the block. After this piece it can be hidden. The user loses that sight and no data: Keep sends nothing.
````

Pair 5
OLD
````
the one of pull request 566 among them: its two cases, a question that stands and a key, are left as they are.
````
NEW
````
the one that pull request 566 has put into item 136 among them. It stands directly after the clause that the app asks before a Discard removes anything. Its two cases, another question that stands and a press by key, stay as they are. So does what item 136 says of a second question after an answer.
````

Pair 6
OLD
````
- in item 136's comment, the words of pull request 566 that say from what the question comes clear;
````
NEW
````
- in item 136's comment, the words of pull request 566 that after a press with the pointer the question "comes clear of the pressed Discard": after this piece it comes clear of the place of the press;
````

Pair 7
OLD
````
- if the tester's run has brought a sentence on the Keep fault into item 136, that sentence and its comment go.
````
NEW
````
- item 136 holds no sentence on the Keep fault at b3abb206. If the tester's run has brought one by the time of the build, the build takes out that sentence and the words on it in the comment, by a pair from the build gate that goes to the advisor (ADV-2027-01-01-93 item 7).
````

Pair 8
OLD
````
**Order:** pull request 566 first, then that sentence if there is one, then this piece.
````
NEW
````
**Order:** that sentence first, if there is one, then this piece.
````

Pair 9
OLD
````
T-7 to T-11 were green at the base and hold what stays.
````
NEW
````
T-7 to T-11 were green at the base and hold what stays. T-7 is red under L too, for another reason (section 4.3); its own change is the one in the table.
````

Pair 10
OLD
````
`low` 200 to 221, pressed; `low` to 221 to 242; question: the place uncovered; top, 152 px | top, 173 |
````
NEW
````
`low` 200 to 221, pressed at 205; `low` to 221 to 242; question: 205 uncovered; top, 152 px | block 40 to 213 |
````

Pair 11
OLD
````
The build presses at 205. **Prediction:** red at the base and under L by that first assertion, block 40 to 213.
````
NEW
````
The build presses at 205 and looks at 205. Seen in the later run: red at the base and under L by that first assertion, block 40 to 213, and green with the cure.
````

Pair 12
OLD
````
Where the button has gone, L reads an empty box and the old code did not.
````
NEW
````

**L is not the old code whole.** It differs in two places, and neither plays in the six:
- *The panel's top moves.* The old code took the button's box as it was then. Under L, `pressedSpan` still adds the shift of the panel's top, so the shift counts twice. That is why T-7 is red under L (top, 588) and was green at the base.
- *The button has gone or is out of view.* The old code went back to the box of the press. L reads the box as it is, which is empty for a button that has gone.

**L stays the recorded change for T-1 to T-6.** The old fault whole is the base itself, and all six were seen red there. L is the short form of it, one text in one line, with the same readings. A store that also reads the panel's top anew each time would end the first difference, by reading. It is not taken: it was not run, and it would show nothing more for these six. L is no recorded change for T-7.

**Under L alone, in both test files, nine tests were red and 47 green:** T-1 to T-7, P9 and Q23.
````

Pair 13
OLD
````
**A second change for T-4 and T-5, L2:** the stored box gives the box of the press while `pointerRef.current` lies inside it, and the button's box now otherwise. **Prediction:** T-4 red (top, 592), T-5 red, T-1 to T-3 and T-6 green.
````
NEW
````
**A second change for T-4 and T-5, L2:** the stored box gives the box of the press while the pointer lies inside it, and the button's box now otherwise. It stands in `onPointerDown` in place of the one line that stores the press:
```
const pressed = control.getBoundingClientRect();
lastPressRef.current = { box: { get top() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).top; }, get bottom() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).bottom; } }, panelTop: panel.getBoundingClientRect().top };
```
Seen: T-4 red (top, 592), T-5 red (the other button lay under the pointer after the report), T-1 to T-3 and T-6 green. It was run on these six alone.
````

Pair 14
OLD
````
T-11 holds it, and P9's second recorded change moves there.
````
NEW
````
T-11 holds it, and P9's second recorded change moves there. In its place P9 takes L. Seen: red at that last expectation, top, 348 px.
````

Pair 15
OLD
````
- **Q14,** the recorded change on the button's box as it is now: it can no longer be made as written. New: L, and a following question takes `placedRef.current?.press` in place of `used`. **Prediction:** the other end, bottom.
````
NEW
````
- **Q14, first case:** the button moves before the following question comes. The recorded change on the button's box as it is now belongs to this case and can no longer be made as written. New: L, and a following question takes `placedRef.current?.press` in place of `placedRef.current?.used`. Seen: red at "the same end", bottom for top. The comment that records it stands above the second case today and moves above the first. The first case's other recorded change, buttons live at once, stays.
- **Q14, second case:** no button moves in it, so that change cannot show there; it stayed green. It keeps its own recorded change, a following question placed from the last press, which can be made as written. **Prediction:** bottom, 597 px, as its comment says. T-9 was seen red under the same text. The third and the fourth case keep theirs.
````

Pair 16
OLD
````
- **Q23:** new: L. **Prediction:** bottom, 672 px, as before.
````
NEW
````
- **Q23:** new: L. Seen: red, bottom, 672 px, the reading that its comment names today.
````

Pair 17
OLD
````
5. pull request 566 has not merged, or a fact of this form is not so at the real base.
````
NEW
````
5. a fact of this form is not so at the real base. A sentence on the Keep fault in item 136 is foreseen in section 2.6 and is no stop.
````

Pair 18
OLD
````
The build gate gives the pairs of section 2.6.
````
NEW
````
The build gate gives the pairs of section 2.6.

**Both form gates are asked:** where the block lies over the moved button, do the question's own words still tell the user what they pressed, for each kind of an open's question in section 2.4? A gate that finds they do not brings it to the advisor before the build (ADV-2027-01-01-93 item 8).
````

Pair 19
OLD
````
For an open's question, nothing on the screen then names that button.
````
NEW
````
An open's question then tells that an open was asked for, and not which button was pressed.
````

THE PAIRS, one line each
1. Points 5 and 6: the ruling that orders them; `ruling-93.md`.
2. Point 4: item 136 and its comment, read at b3abb206. The comparison with the base is yours; I did not make it.
3. Point 1: `five.md`. It also puts right a wrong section number of mine: P9 stands in 4.4.
4. Point 6: `confirmOpen` and the `question` prop in `App.tsx`; `OpenOverChangesAsk.tsx`; `OpenDuringExportAsk.tsx`; the buttons of `AdmissionPanel.tsx`; `recover` in `RecoveryOffer.tsx`.
5. Point 4: item 136's text at b3abb206.
6. Point 4: item 136's comment there; the quoted words stand in it.
7. Point 5: ruling item 7; no such sentence stands in item 136 at b3abb206.
8. Points 4 and 5: follows from pairs 2 and 7.
9. Point 2: T-7 in `five.md`.
10. Point 1: T-1's row, with the reading seen at 205.
11. Point 1: the first three rows of `five.md`.
12. Point 2: `pressedSpan` and `onPointerDown` in `PanelQuestion.tsx`; the worker's report, whose base is the two old lines put back; `five.md`, nine red and 47 green.
13. Point 1: L2's text, copied from `five.md`.
14. Points 1 and 2: P9 under L in `five.md`. P9 would otherwise have no recorded change for its new last expectation.
15. Point 3: the recorded changes above the Q14 cases in `PanelQuestion.test.tsx`; `five.md`. The 597 is also by arithmetic from `placeQuestion`.
16. Points 1 and 3: Q23 in `five.md`, and its comment.
17. Point 4: section 8.
18. Point 6: ruling item 8.
19. Point 6: says exactly what pair 4 lists.

NOT ESTABLISHED
- **My reading of the question of point 6 is no, for both kinds.** The words tell that an open was asked for, and never which button, file or entry. The case that matters is a Recover, since it moves with the list and the words never say Recover. I propose no new words; a gate decides whether this goes to the advisor.
- Q14's second case was not run on the sketch under its own change. It stands as a prediction.
- L with the panel's top read anew as well: by reading only, and the form says so.
- That Open and Open project move only when the panel is scrolled: by reading the order in `App.tsx` and `AdmissionPanel.tsx`, not seen.
- Nothing in the app's window. The tester's run on Keep is not in my places.
- I ran nothing, and I counted by reading that each OLD stands once. I needed no place beyond those named.

REPORT PATH: state/consults/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-draft-corrections-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
