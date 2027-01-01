VERDICT: PASS WITH NOTES - the question block and the place that was pressed, corrected form, second read, reviewer: the guarantee's sentence true; the third finding closed; T-9 under L red; the figures right, but for the count beside R2; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: the form at sha256 19703d88…, the sketch at 7d1250a867ba84e9e798c3a86b15dc8b6f85c094. "Seen" means I ran it with given boxes; block and button heights are my model, taken from the app's runs.

## ANSWERS

**1. The guarantee's sentence: true, each clause. Seen.**
- From which press: 1,500 random walks over the real `StudioLayout` and `PanelQuestion` placed 4,673 questions. Each was compared with what the sentence says.

| Case | Questions |
|---|---|
| an answered block still stood | 371 |
| the buttons were still off | 111 |
| neither | 4,191 |
| placed otherwise than the sentence | 0 |
| nearer than 8 px | 0 |

- In 2,528 of them no press was held. The table's second row covers that.
- At least 8 px, same end, same greatest height, however the list moves: 6,840 cases in panels 155, 185, 260 and 680 px high, at widths 200, 260 and 360. 0 nearer, 0 changed, 0 hits, 0 times Keep lost. Not counted: 72 at 155 px high and 200 wide, where the buttons do not fit.
- C3b says the same as the sentence, and the code does it.

**2. The table: no case of mine or the architect's is missing.**
- Later press, zoom, change of ends: true, seen. Picker, touch, Recover: true by reading.
- The older row on a question that replaces an unanswered one is too wide (N3).
- In the height row, "as today" is not exact (N4).

**Your addition, a window made 29 px lower: the form's row covers it. Seen at the sketch** with a 680 px panel, which is the window of 768, the question at the bottom and no scroll. At 40 px lower the pointer meets the text, as the tester saw. With the question at the top, Keep stayed.

What the cure does to it, seen at the base file and at the sketch. Layers 260 px wide, window changed by 1 to 60 px either way. Cells count how often the other button came under a pointer on Keep:

| List moved | 680 panel, of 704: base, cure | 260 panel, of 464: base, cure |
|---|---|---|
| not at all | 84, 84 | 53, 53 |
| up 29 px | 88, 84 | 242, 53 |
| up 86 px | 88, 84 | 56, 53 |
| down 29 px | 76, 84 | 38, 53 |
| down 86 px | 60, 84 | 10, 53 |

- So the cure **leaves it as it is** where the list has not moved, which is the case you describe. It makes it **rarer** after a move up and **more frequent** after a move down.
- Keep stays under the pointer at least as often in every cell: 435 against 353 to 435, and 279 against 56 to 279.
- These counts compare the two codes over my grid. They are no rate of use.

**3. The trials.**
- The author's reason holds. In keep-run.md the refused open in the ordinary window, at 200 px, moved the list 257 px and left the block and Keep. The old code would pass.
- My third finding: closed. The architect's F2: met. Its stop now also catches a red R2.
- R1, R3 and R5 can be made, by reading. At 200 px the tester's question changed ends between panels of 680 and 720 px. By my reading those cells had the second entry pressed. So the first entry lies above the middle, and an element of a good 110 px brings the scroll bar and carries it past. Not tried in the app.
- The rule for when such a trial counts is right. The end must stay, so the old code fails wherever the rule counts a trial, even where only the block's text would cover the place.

**4. The figures of pair 2, against the tester's tables.** All right:
- 15 of 15; 6 at 260 px (20 and 29 px, three each); 9 at 200 px (20, 29 and 40 px, three each).
- Panel 260 px high; window 1 px higher.
- 2 of 5, both in the small panel with the window 40 px higher.
- No event without the user's act for the first fault.

Pair 26 repeats "15 of 15" beside R2's own 29 px at 200 px wide, where the count is 3 of 3 (N1).

**5. T-9 under L: red, seen,** bottom 607 px for top 528 px. Both files whole under L: **12 red, 44 green, as predicted.** Red: T-1 to T-7, T-9, P8, P9, Q14 first case, Q23.
- Also seen: with the base's file 8 red, T-1 to T-6, P8 and P9. With `lastPressRef.current` for a follower 4 red: Q14 second case, Q24, Q24 second case, T-9.
- Plain: 56 of 56 green; type check 0.

**6. The pairs.** By script, the gated form with the 34 pairs is this form byte for byte.
- 1, 3, 4, 5: true; close R-9 and F3 with 2.
- 2: true (answer 4).
- 6, 25: true; close R-2 with 8.
- 7: true in what it says of the new code; closes R-1 and F1's first part; N4.
- 8: true; closes F1 and R-2.
- 9, 10, 16, 21: true; close F5.
- 11: true; closes R-6 and F4.
- 12: true; closes F7.
- 13: true; closes R-8. 14: true; closes R-7. 15: true; closes R-5.
- 17: true; closes R-4.
- 18: true; its prediction is now seen (N2).
- 19, 22: true, seen; close R-10.
- 20: true, seen; meets the architect's step for P8.
- 23, 24: true; close F6.
- 26, 27, 32: true but for N1; close R-3 and F2.
- 28 to 31: true; the sums are 221 and 282.
- 33: true.
- 34: points at the wrong row (N5).

**My findings 1 to 10: all closed. The architect's F1 to F7: all closed.**

**7. Without `used`: true in all the places you name.**
- The diff has the hash told, with five lines added and nine removed, two of each being comments.
- A following question stood where it stood before in every case I had tried: top 528 px after a later press, also with Layers closed and opened. Seen.

**8. Contradictions left:** N2, N3 and N5. I found no other place that a pair should have reached.

**9. Posture.**
(a) docs/09: changes nothing. Only the place of a box changes; no grant, check or log entry.
(b) How the data plane admits a consumer: changes nothing. No stream is touched.
(c) What the page may call: changes nothing. No command is added and no permission is asked for.

## FINDINGS (none blocks; all are wording alone; none is the human's wording)
Each OLD stands once in form.md, counted by script.

**N1. Evidence: the count beside R2.** keep-run.md, step B: 29 px at 200 px wide has three trials. The 15 also hold 20 and 40 px, and the width of 260. It does not block: the sentence's point, that the old code was seen to fail R2, is borne out by those three, and section 0 gives the split by width.
OLD: `The old code was seen to fail it: Discard in 15 of 15.`
NEW: `The old code was seen to fail it: Discard in 3 of 3 at these 29 px and this width, and in 15 of 15 over the run's wheel steps of 20 to 40 px and both widths.`

**N2. Documentation: T-9 under L.** Section 4.2 names only T-7 as red under L beside the six, while 4.3 names T-9 too. The prediction is now seen.
OLD: `T-7 is red under L too, for another reason (section 4.3); its own change is the one in the table.`
NEW: `T-7 and T-9 are red under L too (section 4.3), T-7 for another reason; the change of each is the one in the table.`
OLD: `and T-9, by reading, since its question now keeps the press itself. **Prediction** for both files whole: 12 red and 44 green.`
NEW: `and T-9, since its question now keeps the press itself: bottom, 607 px for top, 528. Seen at the second read of this form, both files whole: 12 red and 44 green.`

**N3. Documentation: the row on a replaced question.** While the buttons are still off after an answer, a third question takes the earlier press and is not live. Evidence: `off` in `PanelQuestion.tsx`, Q24, and my 111 cases. The guarantee's sentence has it right; the row contradicts it.
OLD: `It is placed from the last press and is live at once.`
NEW: `Unless the buttons are still off after an earlier answer, it is placed from the last press and is live at once.`

**N4. Documentation: "as today" in the height row.** Today's code works end and height out from the button as it then stands (`pressedSpan` at the base), not from the same place. The table under answer 2 shows the difference.
OLD: `End and height are worked out anew from the same place, as today.`
NEW: `End and height are worked out anew from the same place; today it is from the button as it then stands.`

**N5. Documentation: section 9 points at the wrong row.** The last row of 2.1's table is the one on the panel's top, which by the form cannot happen. The case new with this piece is the Recover row, the one before it.
OLD: `each as today but the last. That one is new with this piece`
NEW: `each as today but the one on Recover in the start's list. That one is new with this piece`

## FOR THE ADVISOR
1. The pairs N1 to N5.
2. The fact under answer 2: with a question at the bottom and a window made lower, the cure makes the fault somewhat more frequent after the list has moved down, and rarer after it has moved up. The form claims nothing against it. It matters for the sentence owed on Keep in item 136, whose remaining case is this one.

## NOT ESTABLISHED
- Anything in the app. R1, R3 and R5 with a real element, and that its scroll bar brings a report each time.
- Which entry was pressed in the tester's ordinary-window cells at 200 px: I take it to be the second, by the row names.
- Real heights of an open's question; touch, zoom, a screen reader, macOS, Linux; the whole unit run.
- L2, T-10's and T-11's own changes at this head: not run by me in this read.
- I needed no place beyond those named.

**The sketch:** at 7d1250a867ba84e9e798c3a86b15dc8b6f85c094, status empty. Every change was put back and my test file is removed. Scripts and results are in D:/wt-data/sketch-question-0101/read2/r. One departure: my script put each changed file back by writing its original text, not by `git checkout`; the empty status shows that it is whole. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-gate-second-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
