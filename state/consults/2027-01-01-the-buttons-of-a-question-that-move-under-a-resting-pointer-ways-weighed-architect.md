WAYS WEIGHED: recommended 5, a button of the question answers the pointer only if the pointer came onto it; it cures 7 of 8 cases; not cured a button of the list that the block uncovers when it changes ends; a new word on the screen no; it reaches the list's own buttons no

I ran nothing. "Code" is what the code says; "expected" is not tried. "The form" is question-form.md, built first.

## The ways

**1. Buttons turned off after a move.** Cures most, with three weak points, by the code:
- *Wrong spot.* `offSpot` is the box of the button that answered. Here it must be the present box of the button that came under the pointer. With 20 px lower, Keep's old box ends inside Discard: one small move leaves the old spot while still on Discard.
- *Wrong end.* Any key ends the off state. A key step of the panel's width is itself the cause of one case, and the next key would make Discard live under the same pointer.
- *It must hear of every move.* `read` runs before the new layout, so boxes must be compared after it. The block itself is not observed. Text that breaks anew, a font or a zoom can go unheard.

Cost: middling. The user sees grey buttons before the click, which is its merit.

**2. Buttons kept in place.** Discard ends about 9 px above the panel's foot. At the bottom end, any larger lowering must move it or cut it off. It works only with the buttons above the text and the block's top edge fixed. Then the choice comes before what it costs, the end no longer changes when it should, and all three questions change. Width, font and zoom stay open. Cost: high.

**3. Press and release.** The first half cures nothing: with a resting pointer, both press and release come after the move, on Discard. The second half ("moved since") cures, but a shake of 1 px makes Discard live, and it too must hear of every move.

**4. Never one above the other.** No distance or order helps: each distance has its own amount of lowering, and Keep below only turns the fault to a higher window. Side by side does help, since the block's left edge is fixed.
- The choices already wrap (`flex-wrap`), so short final labels may bring Keep and Discard into one row. Expected.
- The export's second label is long and will not fit at 200 px.
- A narrower panel or larger text breaks the row again. So it is a help that comes by itself, and no guard.

**5. The pointer must have come onto the button.** Way 3 turned round, so that nothing has to hear of a move:
- At each pointer move or press, the page looks at the button of the question under it. If the point seen before lies *outside that button's present box*, the pointer came onto it, and it may answer.
- At a click by pointer on a button that it did not come onto, while the last seen point lies in that button's present box, nothing is answered. Both buttons turn grey by today's `off`, with that present box as its spot, until the pointer leaves it.
- A new question starts with no button come onto. A pointer that leaves the window counts as outside.

Boxes are read at the click, so the cause of the move does not matter. A shake inside Discard does not arm it. A click with no pointer before it passes, as today.

Cost: about 25 lines in `PanelQuestion.tsx`, no style, no string; five or six tests, about 110 lines. Both are estimates. By reading, no standing test turns red.

## Cases

Yes = cured, no = not cured, part = in some of it, F = the form's piece already cures what the runs saw.

| Case | 1 | 2 | 3, second half | 4, side by side | 5 |
|---|---|---|---|---|---|
| ordinary window lower | yes | part | yes, not with a shake | yes while in one row | yes |
| low window after a scroll (F) | yes | yes | same | same | yes |
| the panel's width | part: keys | part | same | part: wraps | yes |
| the block changes ends | question only | no | question only | question only | question only |
| window higher, second click where the list was pressed (F) | yes | yes | same | no | yes |
| question before an open | yes | part | same | part | yes |
| question on an export | yes | part | same | no | yes |
| list moved first and brought the block (F) | yes | yes | same | yes | yes |

- **Neither run tried the export's question.** By the code it stands in the same block.
- **The low window before an open** is F too, by the placing rule.
- **The width is not ended by the form, and may reach the ordinary window.** At 200 px, one key step wider took the block from 323 to 290 px. Old code then changed ends. After the form's piece the block stays at the top, so its buttons rise 33 px and Discard should lie under a pointer in Keep's middle. Worked out from keep-run.md and keep-run-2.md, not seen. The form's table names the width in general.

## What way 5 breaks or repeats

- **The form's guarantee:** untouched. Nothing is placed otherwise.
- **Keyboard:** untouched. Enter, Space and Escape answer; `detail` is 0.
- **Screen reader:** the grey state is today's `aria-disabled`. A click sent with no pointer passes, unless it reports itself as a pointer's and the real pointer was last seen in that box.
- **Touch:** a tap on a new place passes. A second tap on the same spot stays dead until a tap elsewhere, today's standing limit. A finger that lands just after a move is not guarded: nothing rested there.
- **A script's click:** expected to carry `detail` 0 and to pass.
- **Today's `off`:** its rules stay. A key ends the grey, but the click is still stopped and turns it grey again.
- **The three rules:** no record is chosen otherwise, nothing listens to scrolling, no region changes size.
- **ADR-006:** the answer is the approval of an act without undo. A click on a button that slid under the pointer is none. No class changes.

**The dead click.** It occurs only where today the wrong button would answer. The buttons turn grey at that click, and moving off and back makes them live. I hold that acceptable without a word. Turning them grey already at the move, where the block hears of it, can be added later; the guard must not rest on it.

**More than the block?** No.
- *Left:* a Recover or Discard of the list that comes under a resting pointer. Discard asks first, Recover acts. The same rule could serve there; that is another piece.
- *Gained inside the block:* a question that comes under a resting pointer after a key, after a picker, or in place of an unanswered one is stopped too. Words of item 136, its comment, and the comment at `discardQuestion` in `App.tsx` would then need pairs. If the advisor does not want that gain here, the rule must be narrowed on purpose.

## Recommendation: way 5

**Grounds.** It is the only way that needs no list of causes, and both runs kept finding new ones. It stands at the click, where the harm is done. It changes one file, no word and no place.

**Certain by the code:** one block serves all three questions; every pointer answer passes `onClickCapture`; the last pointer place is already kept; `off` already greys and ends on leaving.

**Expected only:** how WebView2 reports the pointer when the page moves under it. A report at the same point arms nothing. If the window's *top* edge moves, a still pointer gets a new place in the page. So the point before must be worked out from screen coordinates.

**What would change my mind:**
- WebView2 sends moves of its own that arm the button even so: then way 1, with the two corrections named above.
- People meet the dead click in ordinary use, without a move of the block.
- The human does not want a click that does nothing: then way 2 with the buttons first is the honest alternative.

## What a sketch must show first

1. **In the app, 260 px, 768 high, pointer on Keep, 29 px lower, one click:** no answer, the folder stays, both buttons grey. Off and back: the button answers. Once with the real window made lower, by its bottom and by its top edge, with every pointer event written down. This proves the way wrong soonest.
2. **The same with a shake of 1 or 2 px** before the click: still no answer.
3. **200 px, ordinary window, one key step wider,** on the form's code: first without the guard, to see whether my worked-out case is real, then with it.
4. **The ordinary answer:** mouse straight to each button, one fast jump from Keep to Discard, out of the window and back, by key. Each answers at the first click. Then both question suites whole.

**Changes that must turn a test red:**
- the guard taken out (resting pointer);
- any move arms (the shake);
- the box kept from the arrival instead of the present one (text that breaks anew, with no report);
- no fresh start at a new question of the same kind, whose buttons can be the same elements (a second entry's Discard);
- the guard also at `detail` 0 (the key);
- no grey at the stopped click.

## Not established

- Anything in the app under way 5; the behaviour at a page zoom or another screen scale.
- Whether the final labels fit in one row at 200 and 260 px: they need the human's words and a measurement.
- How the app's suites press the question's buttons: I did not look at `e2e`. It decides whether a suite needs an edit.
- I needed no place beyond those named.

REPORT PATH: state/consults/2027-01-01-the-buttons-of-a-question-that-move-under-a-resting-pointer-ways-weighed-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
