ONE SET: 34 pairs; findings answered 17 of 17; not taken as given R-3 (the event of R1 and R3) and A-F2 (which way the tool moves the list, and when such a trial counts); trials that the old code is seen to fail R2 and R4; the guarantee's sentence changed; the ceiling unchanged.

A-F1 to A-F7: the architect's findings. R-1 to R-10: the reviewer's. 95.n: the ruling's items.

**1** (95.1)
```
**Authority:** ADV-2027-01-01-91;
```
```
**Authority:** ADV-2027-01-01-91; ADV-2027-01-01-94 item 1; ADV-2027-01-01-95;
```
**2** (A-F3, R-9, 95.1, 95.3)
```
- **Nothing of this was seen in the app's window.** All boxes were given by a test.
```
```
- **Then a third run, without the field `used`** (ADV-2027-01-01-95 item 3). Same base; head 7d1250a867ba84e9e798c3a86b15dc8b6f85c094; its diff has the sha256 50641c6347d105b261ba18227ce04aa7a543aedb3ee03d29d0a62033ec5958e4, 3 files, 221 lines, 14 of them in product code. 250 of 250 green, type check 0. T-1 to T-11 read as before. Sections 2.2 and 7 tell this run. L2, and P9 and Q23 under L, were not run again in it.
- **Both form gates have read this form.** The architect: PASS WITH NOTES, seven findings. The reviewer: FAIL, three blocking and seven others. It is the first FAIL on this piece and stands open until the reviewer's second read. No build starts before that.
- **The cure was not seen in the app's window.** In the try and the sketch all boxes were given by a test. Both faults of today were seen there after this form was drafted. A click on Keep answered Discard in 15 of 15 trials, 6 with Layers 260 px wide and 9 at 200, in a panel 260 px high: the user scrolls the list by wheel, goes back to Keep, and the window becomes 1 px higher. A second click at the place of the press answered Discard in 2 of 5, both in that panel with the window 40 px higher. No event without the user's act was found to do the first.
```
**3** (A-F3, R-9)
```
**The grade is S3** until a tester has tried the second fault in the app's window (ADV-2027-01-01-91 item 3). That run does not hold this form. The advisor rules the grade after it:
```
```
**The grade is S3.** It waited for the tester's run (ADV-2027-01-01-91 item 3). The run showed the second row, and the grade stays S3 (ADV-2027-01-01-94 item 1):
```
**4** (95.4)
```
the build removes the sentence that item 136 then has on it
```
```
the build changes the sentence that item 136 then has on it, as section 2.6 says
```
**5** (A-F3, R-9)
```
| only an act of the user does it | the advisor's to rule | the same two things |
```
```
| only an act of the user does it: **this row applies** | S3, as ruled | section 6 uses those acts where they did the fault, and the test tool in the ordinary window; item 136 as in the first row |
```
**6** (R-2)
```
**After a press by pointer on a button in Layers, the question's block lies at least 8 px clear
```
```
**A question is placed from the last press by pointer on a button in Layers, or, while an answered question's block still stands or the buttons are still off after that answer, from the press of the answered one. Its block then lies at least 8 px clear
```
**7** (A-F1, R-1, 95.4)
```
A question at the bottom end goes with that end, and another of its buttons can come under a pointer that rests on the block. It stays clear of the place of the press |
```
```
End and height are worked out anew from the same place, as today. The question can change ends, and one at the bottom end goes with that end. Another of its buttons, or a button of the list, can then come under a resting pointer. **So a click on Keep can still answer Discard,** with the question at the bottom and the window made lower: in a page test at this form's gate, 20 or 29 px lower brought the second button under a pointer on Keep. The block stays clear of the place of the press |
```
**8** (A-F1, R-1, R-2, 95.2)
```
| touch | The last tap counts as the press. By reading, not tried |
```
```
| touch | The last tap counts as the press. By reading, not tried |
| a button pressed in Layers while a question stands, when that press brings no question | Nothing is placed from it. A question that follows an answer by pointer stands where the answered one stood (T-9) and can cover the place of the later press. Its buttons are off while the pointer is still on the button that answered, as today |
| a question that comes after a picker | It is placed from the press before the picker. Where the pointer is by then is not looked at, so a button of the question can come under it, as today. By reading |
| a page zoom, or another scale of the screen | The place is kept in page pixels and is then another one. Not covered, and not tried in the app |
| Recover in the start's list, when the list has moved and the block lies over that button | The place stays clear, but an open's question does not tell what was pressed: no word of either kind says recover, entry or record. It has a node and a form of its own (ADV-2027-01-01-95 item 2) |
```
**9** (A-F5, 95.3)
```
4. `read` writes `placed.used` without `control`.
```
```
4. `placedRef` loses its field `used`. It holds the question's number and the press it was placed from. `read` stores nothing, and a question that follows takes that press.
```
**10** (A-F5, 95.3)
```
Two lines are added and five removed. `placeQuestion`, the two listeners, the rule for a question that follows, and the off state do not change.
```
```
Five lines are added and nine removed, two of each being comments. `placeQuestion`, the two listeners and the off state do not change. Nor does the place of a question that follows: with the button not read again, the box last used was always the box of the press under the panel's top.
```
**11** (A-F4, R-6)
```
and for Form D, section 2.6, and Amendment 1, item 4. Neither form is edited.
```
```
and for Form D, sections 2.6 and 2.9, item 5, and Amendment 1, item 4. It holds too for the sentence after that claim in Form O, section 2.1, on what a second click meets; for the rule at the head of its Amendment 2, item 2; and for the rulings these rest on, ADV-2026-12-31-84 item 2 and ADV-2026-12-31-15 item 3. None of these is the human's wording. Neither form is edited.
```
**12** (A-F7)
```
The user loses that sight and no data: Keep sends nothing.
```
```
The user loses that sight and no data by it: Keep sends nothing. A user who goes on after a Recover has not been told by the question which entry opens.
```
**13** (R-8)
```
or a Recover, which acts as a Recover. That is so today
```
```
a Recover, which acts as a Recover; or another control of the panel. That is so today
```
**14** (R-7)
```
and Escape keeps, as today.
```
```
and Escape keeps, as today. Enter or Space on a focused button of the question answers it; this piece changes nothing of that.
```
**15** (R-5)
```
"when a picker returns or a Discard of the recovery list is pressed"
```
```
"when another open is asked for or a Discard of the recovery list is pressed"
```
**16** (A-F5, 95.3)
```
where the panel began then. Also the box a question was last placed from, for the one that follows it." |
```
```
where the panel began then." |
| C3a | at `placedRef` | "The question that is placed, and the press it was placed from." |
| C3b | where a new question takes its press | "One that follows an answered block, or comes while the spot is still off, takes the press that the one before it was placed from; any other, the last press." |
```
**17** (R-4, 95.2, 95.4)
```
the build takes out that sentence and the words on it in the comment, by a pair from the build gate that goes to the advisor (ADV-2027-01-01-93 item 7).
```
```
the build takes out of it, and of the words on it in the comment, only what this piece makes untrue, by pairs from the build gate that go to the advisor (ADV-2027-01-01-93 item 7; ADV-2027-01-01-95 item 4). One case stays true: a question at the bottom and a window made lower;
- the build gate's reviewer also says whether the list owes a sentence on the Recover of section 2.1's table (ADV-2027-01-01-95 item 2).
```
**18** (A-F5, 95.3)
```
T-1 to T-7, P9 and Q23.
```
```
T-1 to T-7, P9 and Q23. That was with the field `used`. Without it three more turn red under L: P8 with its new step and the first case of Q14, both seen in the third run, and T-9, by reading, since its question now keeps the press itself. **Prediction** for both files whole: 12 red and 44 green.
```
**19** (R-10)
```
turn red under the same changes, by reading.
```
```
turn red under the same changes, seen at this form's gate.
```
**20** (the architect's step for P8, 95.3)
```
- **P9.** Its last expectation changes
```
```
- **P8** gains a step: Layers is closed, `low` moves 40 px down, Layers is opened again, and the question stands at the same place. Seen in the third run: green in the sketch; red at the base and under L, top, 568 px for 528. L is its second recorded change; the first stays.
- **P9.** Its last expectation changes
```
**21** (A-F5, 95.3)
```
New: L, and a following question takes `placedRef.current?.press` in place of `placedRef.current?.used`. Seen: red
```
```
New: L alone. Seen in the third run: red
```
**22** (R-10, 95.3)
```
**Prediction:** bottom, 597 px, as its comment says. T-9 was seen red under the same text.
```
```
Its text is now: `(placedRef.current?.press ?? null)` becomes `lastPressRef.current`. Seen at this form's gate and in the third run: bottom, 597 px, as its comment says. T-9 and both cases of Q24 were seen red under the same text.
```
**23** (A-F6)
```
- *An operation says which records it will use:* no word changes, and a Discard's question names its entry beside its button.
```
```
- *An operation says which records it will use, and how many when that is known, beside its button:* no word changes. A Discard's question names its entry above its button. An open's question names none, and the block can now lie over the entry whose Recover was pressed (section 2.4).
```
**24** (A-F6)
```
*Scrolling changes no control that is not open:*
```
```
*Scrolling never changes a control that is not open:*
```
**25** (R-2)
```
in a window where both buttons fit beside the place of the press, the block
```
```
in a window where both buttons fit beside the place of the press that the question was placed from, the block
```
**26** (R-3, A-F2)
```
The list is moved by the event that the tester's earlier run found. If it found none, the test tool puts an element above the list, high enough to bring its scroll bar, and the report says that this is no event of the product.
```
```
How the list moves, and what the old code does then:
- **R2,** by the acts of the tester's earlier run: the first entry's Discard is pressed; the wheel, 29 px over the part of the list still in sight; the pointer back on Keep; the window 1 px higher. The old code was seen to fail it: Discard in 15 of 15.
- **R4,** by that run's act: the second entry's Discard is pressed, and the window becomes 40 px higher before the second click. The old code was seen to fail it: Discard in two of two.
- **R1, R3, R5,** by the test tool. That run found no event that does either fault in the ordinary window. An open that is refused moves the list there, but the old code kept the block and Keep, so a trial by it would pass on the old code too. For R5, Recover is disabled while an open of the panel runs. So the tool puts an element above the list while the question stands, or takes out one that it put there before the press: whichever carries the pressed button past the middle of the panel and leaves it in sight. The element is high enough for the scroll bar to come or go with it. **The report says that this is no event of the product.**

For R1, R3 and R5 the report works out, from the boxes read after the move, where `placeQuestion` puts the block for the button as it then stands. The trial counts only if that is the other end and, in R3 and R5, if the block at its own height would there cover the place. Otherwise the old code would pass it too. That the old code fails these three is so worked out, and not seen.

In R1 to R5 the end and the greatest height after the move must be those before it. R2 and R4 change the window's height, so they count only when the question stands at the top end. A pass of R2 and R4 shows the cure against the two faults seen in the app. A pass of R1, R3 and R5 shows the rule with real boxes and a real report, and not that the product makes such a move.
```
**27** (R-3, A-F2)
```
press a Discard, pointer to Keep, the list moves, click without moving: both record folders stand
```
```
press a Discard; the pointer rests on Keep when the report comes; click without moving: Keep is still under the pointer and is answered, and both record folders stand
```
**28** (95.3)
```
| File | Sketch | Expected |
```
```
| File | Sketch, third run | Expected |
```
**29** (95.3)
```
| `src/layout/PanelQuestion.tsx` | 7 | 17 |
```
```
| `src/layout/PanelQuestion.tsx` | 14 | 24 |
```
**30** (95.3)
```
| `src/layout/PanelQuestion.test.tsx` | 127 | 160 |
```
```
| `src/layout/PanelQuestion.test.tsx` | 137 | 170 |
```
**31** (95.3)
```
| **204** | **265** |
```
```
| **221** | **282** |
```
**32** (A-F2)
```
a record folder goes without a click on the question's Discard, or if R1 to R5 meet what section 5 calls wrong.
```
```
a trial of R1 to R5 that counts ends otherwise than its row says, if a record folder goes that the tester did not mean to discard, or if R1 to R5 meet what section 5 calls wrong.
```
**33** (95.2)
```
A gate that finds they do not brings it to the advisor before the build (ADV-2027-01-01-93 item 8).
```
```
A gate that finds they do not brings it to the advisor before the build (ADV-2027-01-01-93 item 8). **Both answered:** not for Recover in the start's list, in either kind. The advisor has ruled: a node and a form of its own, and this build goes on without it (ADV-2027-01-01-95 item 2).
```
**34** (95.2)
```
Left open, each as today: the cases of section 2.1's table.
```
```
Left open: the cases of section 2.1's table, each as today but the last. That one is new with this piece after a press by pointer; after a press by key it is so today.
```

| Finding | Pair |
|---|---|
| A-F1 | 7, 8; its row on a following question is one with R-2's |
| A-F2 | 26, 27, 32. Changed: an element put above a list whose question is at the top only gives the block more room, so the tool may also take one out; what counts is the other end, since another greatest height alone may move no button |
| A-F3 | 2, 3, 5 |
| A-F4 | 11 |
| A-F5 | 9, 10, 16, 18, 21 |
| A-F6 | 23, 24 |
| A-F7 | 12 |
| the step for P8 | 20 |
| R-1 | 7; zoom has its own row in 8 |
| R-2 | 6, 8, 25 |
| R-3 | 26, 27. Changed: R1 and R3 not by a refused open, which the old code passes in keep-run.md (200 px wide: list 257, same, Keep; second click on the admission panel) |
| R-4 | 17, with 4 |
| R-5 | 15 |
| R-6 | 11 |
| R-7 | 14 |
| R-8 | 13 |
| R-9 | 2, 3, 5 |
| R-10 | 19, 22 |

**The guarantee's sentence needed words.** As it stood, a second button pressed under a standing question made it untrue. It now says which press it speaks of; the row in 8 tells the rest.

**One thing neither gate nor the third run says:** without `used`, T-9 turns red under L too (pair 18). By reading.

NOT ESTABLISHED
- I ran nothing. That each OLD stands once is by reading and a few searches; the script decides.
- The 12 red and 44 green of pair 18.
- R1, R3, R5: whether an element can carry the button past the middle, in sight and with a report, at 1366 x 768 and 200 px. If not, the trial does not count and the tester says so.
- R4's second entry: inferred from whose folder went in the tester's run.
- The sizes expected in 29 to 31 are estimates: the third run plus the comment lines as before. A sentence owed on Recover would add to `KNOWN-LIMITATIONS.md`, inside the ceiling.
- The name of the new node for Recover: not in my places, so the form gives the ruling instead.
- Form O's rulings in pair 11: I read items 2 and 3 as far as a search showed them.

REPORT PATH: state/consults/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-pairs-after-the-gates-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
