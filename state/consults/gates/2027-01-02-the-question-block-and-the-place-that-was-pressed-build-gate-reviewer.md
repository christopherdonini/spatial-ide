VERDICT: PASS WITH NOTES - the question block and the place that was pressed, build gate, reviewer: the block over the pressed place never, but for the rows left; the button read again no; tests green 11 of 11, red under their change 11 of 11 made; run in the app holds; lines 277 of 330, files 5 of 6; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

"Seen" is my own run at 7c003311e with given boxes, or the run's facts worked out again. My block heights are a model.

## ANSWERS

**1. The guarantee holds. Seen.**
- 6,840 cases, list moved before or after the question: 0 nearer than 8 px, 0 changes of end or height, 0 times Keep lost. 72 more were too low for the buttons.
- 4,673 questions in random order: each placed from the press that section 2.1 names.
- Rows left: window height, key, replaced question, later press and low panel do what the table says, seen. Picker, touch and zoom by reading.
- No row names a click sent with neither pointer nor key, as by an assistive tool. It is placed from the press before it, as on the base. Harmless.

**2. The button is not read again.** Its box is read once, in `onPointerDown`, and copied. `control`, `used` and the two reading lines are gone, and no ref or comment of them is left.

**3. Orders of events. Seen.**

| Order | What the code does |
|---|---|
| report before the first placing | nothing: the observer is set after the block is placed |
| two reports, same box | same place |
| resize and report in one turn, either order | same place, from the new panel |
| replaced from a new press | placed from the new press, live at once |
| by key | bottom, and stays there |
| closed, list moved, opened | same place |

**4. The tests.**
- I made every change of T-1 to T-11, and L2. Each test was red by its own assertion, with the recorded reading.
- L: 12 red, 44 green. T-7 alone red under no shift; T-11 alone red without the observer.
- No older expectation changed but P9's last.
- My own: a press in the block not passed over, P11 red; the spot still off not looked at, both Q24 red; the button read again at any resize, only Q23 red, by its button that is gone.
- **A fourth stayed green, 56 of 56:** the button read again at the window's `resize` while it is in view (F1).

**5. The run.** Worked out again from the facts, all nine trials: same end and greatest height before and after, both as the press gives, a report in each. All count.
- **R2:** the old code gives 167 px, block 40 to 207, and its second button under the pointer. Strong.
- **R4:** the old code gives 240 px, block 40 to 280, and its second button on the place. Strong.
- **R1, R3, R5:** the old code goes to the other end, so the form's rule is met. Their unchanged end is what proves. The second click of R3 and R5 is weak (F2).

**Your first lead, R4.** The click met the Recover of **the same entry** whose Discard was pressed; the list had gone down 40 px.
- It opens that entry's data and brings its changes back. Nothing is deleted; the Discard's question is answered no.
- If the view may hold unsaved changes, the app asks first. Otherwise the open data is replaced with no question. After a normal close the recovered changes are not offered again.
- The base did worse: in the tester's first run, the same click answered Discard and the changes were gone.
- The form says it in 2.4. The list does not (pair P4).

**Your second lead, R6.**
- A person sees two buttons and no text: the text has no height left. The second button crosses the block's lower frame by 6 px and lies over the list.
- No style rule cuts it, so it is whole and can be pressed in all its height. It ends 2 px above the place.
- The base is the same by reading: same box, same rule. Item 134 already tells that text and buttons may not all show.

**6. The comments.** C1 to C7, C3a, C3b, the header, `placeQuestion.ts` and the one in `App.tsx`: true, clause by clause.

**7. The limitations.**
- What a reader sees in 76, 134 and 136 is true at this head. The piece has not changed the list yet. Three source comments need P1 and P2.
- **The two sentences of pull request 569 hold.** Seen here: 29 px lower puts the second button under a pointer on Keep, in a window of 768 with Layers at 260, and in windows of 828 and 868 at 200.
- Their clause "or where you pressed in the list" now needs a very low window. Worked out at 200 px: panel 140 px high, press at 110 to 146, second button at 86 to 122. The app sets no least window height, so it can happen. Nothing is to be taken out. Its comment needs P5.

**8. A Recover in the start's list.** Yes, a little worse: the button used to stay in sight, and now the block can lie over it, as R5's boxes show. The list owes a sentence: P3. Tried clause by clause:
- neither question names an entry;
- R5's block covers the pressed Recover;
- the keeping button drops the open and leaves the entry;
- a new press asks again.

**9. Elsewhere.** Nothing becomes untrue in QUICKSTART.md, the walkthrough (AR1, AS1), the suites' README, `look.css` or other comments. The suite `open-over-changes.mjs` reads the button's box before the click, so its 8 px check still means the same. Form O and Form D are covered by section 2.3. The pull request's text has one outdated sentence: P6.

**10. The picture.** The question stands at the foot of Layers, over nearly all of the recovery list. Above it only the top of the list's heading shows, cut through. The question says entry 1 of 2, the file, its last change, and that Discard cannot be undone; Keep and Discard are below. The Discard that was pressed cannot be seen. The large empty space above is the tester's own box and not the product's. The pointer is not drawn.

**11. Stops and bounds.** No stop of the worker or the tester is met. By git: 253 added and 24 removed, 5 files.

| File | Lines | Expected |
|---|---|---|
| `PanelQuestion.tsx` | 25 | 24 |
| `placeQuestion.ts` | 4 | 4 |
| `App.tsx` | 2 | 2 |
| `PanelQuestion.test.tsx` | 181 | 170 |
| `App.recover.test.tsx` | 65 | 76 |
| `KNOWN-LIMITATIONS.md` | 0 | 6 |

Two rows are over their estimate, by 1 and 11; the ceiling holds. With F1's line and all pairs of the list: 286 lines, 6 files.

**12. CI.** I rest on it for the whole unit run alone: the job with vitest exists at 7c003311e and ended in success. My type check: 0.

**13. The three rules.**
- Records: no word changes; the Recover's gap is answer 8.
- Scrolling: kept, and better, since a scroll followed by a report no longer moves the block.
- Opening a tool never moves the map: kept.

**14. Posture.**
(a) docs/09: changes nothing. Only the place of a box changes; no grant, check or log entry.
(b) How the data plane admits a consumer: changes nothing. No stream is touched.
(c) What the page may call: changes nothing. No command and no permission is added.

## FINDINGS (none blocks)

**F1. Evidence: no unit test sees the button read again at the window's `resize`.** The code does not do it, and R2 held it in the app. But someone could bring it back with all tests green. One line in T-3 closes it. Tried: 25 of 25 green as built, and T-3 red under that change, block 113 to 720. In `PanelQuestion.test.tsx`:
OLD: `      uncovered(588);`
NEW:
```
      windowResized();
      uncovered(588);
```

**F2. Evidence: the second click of R3 and R5 would have passed on the old code too.** R3 clicked at y 366, and the old block would have ended at 363. In R5 it would have met text. The form's rule asks only that the block cover the place, so both trials count. The closing record should rest the second click on R4, and R3 and R5 on the unchanged end. No new run is needed.

**F3. Documentation, wording alone: the pairs.** None is the human's wording; they go to the advisor. In `KNOWN-LIMITATIONS.md`:

**P1.** Last sentence of the comments of 76 and 136. It stands twice, once in each; the same NEW in both.
OLD: `In a window so small that the question's text is cut, a list that moves down as its scroll bar comes can let the block grow over the pressed point (placeQuestion in frontends/shell/src/layout/placeQuestion.ts).`
NEW: `When the list moves, the block keeps clear of the place of the press and can lie over the button; only in a panel so low that the question's two buttons have no room beside that place can they lie over it (placeQuestion in frontends/shell/src/layout/placeQuestion.ts).`

**P2.** Comment of 136.
OLD: `the question comes clear of the pressed Discard, and the click made without reading`
NEW: `the question comes clear of the place of the press, and the click made without reading`

**P3.** Item 136, answer 8.
OLD: `After a Recover from the list shown at a start, the app asks until a project is saved`
NEW: `The question at a Recover from the list shown at a start does not say which entry you pressed, and it can cover that entry, for example when the list has moved: if you are not sure, choose the button that keeps and press Recover again. After a Recover from the list shown at a start, the app asks until a project is saved`

**P4.** Item 76, the R4 lead. The advisor says whether it is wanted.
OLD: `A second press at the same place can then recover an entry that was not meant.`
NEW: `A second press at the same place can then recover an entry that was not meant. The same can happen when the window's height changes while the question before a Discard stands: in a low window, a second press where an entry's Discard had been met that entry's Recover, and it ran.`

**P5.** Comment of 136, only once pull request 569 is in.
OLD: `and Discard where it was pressed in the list, in a low window made higher`
NEW: `and, before the question was placed from the box of the press, Discard where it was pressed in the list, in a low window made higher`

**P6.** The pull request's text.
OLD: `The run in the app's window and both build gates follow.`
NEW: `The run in the app's window is made, each trial once or three times, and both suites passed; both build gates follow.`

Each OLD of P2 to P4 and P6 stands once at this head, and P5's once in the list of pull request 569, counted by script.

## NOT ESTABLISHED
- Anything in the app by my own run; the old code failing R1, R3 and R5, which is worked out and not seen.
- Touch, zoom, a screen reader, macOS, Linux, a release build.
- R4 with data already open.
- I needed no place beyond yours and would ask for no further run.

The checkout is at its head, status empty; my test file is removed. Nothing of mine runs, and I took no hold. One output was cut by the tool, so I ran those changes again with logs of my own. Scripts and logs: D:/wt-data/question-build-0101/gate/r.

REPORT PATH: state/consults/gates/2027-01-02-the-question-block-and-the-place-that-was-pressed-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
