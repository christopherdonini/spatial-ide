TRIED - the question block and the place that was pressed: fault seen also ordinary; CAP shrinks to a strip yes; PLACE keeps the second click off the question's buttons no, not in a panel too low for the buttons, nor once the pointer slipped 1 px out of the box; an open's question placed otherwise in 12 cases; tests red under PLACE 0; the better way another

The better way, FIX: always place from the box of the press, as long as the question stands. It removes two code lines.

"Seen" is the real `App` with given boxes, at a2550246c. The question is 254 px high at 260 px and 323 at 200, buttons as in the app's run; I gave an open's question the same. Boxes have no left or right, which is the worst case. "Report" is the panel's size observer. Panels are 260 px high ("small"), 680 ("ordinary") and 120 ("tiny").

**1. The fault today.** Seen, moved before or after the placing alike.

| Panel | Second click lands on a question's button | Least move down that does it |
|---|---|---|
| small, 260 px wide | 112 of 1272 | 20 |
| small, 200 px wide | 154 of 1272 | 20 |
| ordinary, 260 px wide | 70 of 2277 | 86 |
| ordinary, 200 px wide | 87 of 2277 | 18 |

- A button covers up to all 21 px of the place.
- In the ordinary window the block changes its end. At 200 px, 18 px is enough, less than the 21 px that F2 tells. The draft names the small window first; this is as real.
- **A second fault today:** the pointer rests on Keep, the list moves up 29 px with a report, the block gets lower, and the click on Keep answers Discard. Seen in the small panel. CAP and PLACE leave it; FIX ends it.

**2. CAP.** Seen.
- Press at 640, list scrolled to 100, ordinary window: 51 px high, buttons outside. Press at 90, scrolled to 600: 42 px, Discard over the place of the press. Lowest in the sweep: 0.
- The second click still met a button in 56 and 84 of 1272 (small), 34 and 51 of 2277 (ordinary).
- I stored the room at the press, so a later window changes nothing: 51 px with the panel to 900 or to 680. Taken from the later panel it would be 231 or 11, by arithmetic.

**3. PLACE, the harm.**
- Small and ordinary, list unmoved, up or down, before the placing or after a report: 0 hits. Seen.
- Button gone: by reading, the box of the press too.
- **Tiny, list unmoved: it lands on Discard,** as today. Seen with my model of the style sheet: the text can shrink, the buttons cannot, so they run out of the block. By arithmetic this needs a panel under about 155 px, or 185 at 200 px wide.
- Pointer 1 px above the box, list down 30, a report: Discard lies under it. Seen. A margin of 8 px cures that; seen.

**4. PLACE, its own faults.**
- **Worse than today: the block jumps later.** The list moves while the pointer rests, and the block stays. The pointer goes to Keep, and the next report places from the button as it is now. Small panel, list up 29: Discard came under the pointer, the click removed the record. Ordinary, 200 px, list down 40: the block left for the other end, and the click fell on the list. Today neither happens in that order. Seen.
- Smallest block: 112 px in the small panel, the same as today. No strip.
- Over the moved button: 468 of 1272 and 445 or 577 of 2277; today never. Harmless, since the question names its entry.
- Left and come back: placed from the press again at the next report. The draft lists this as open; it is so only until that report.
- Window lower or higher, pointer unmoved: clear of the place. A key after the press: the same. A press by key: as today.
- Touch, by reading: the last tap counts as resting, so the place holds until the next tap. Not worse.
- After an answered question, or the note: stands where that one stood, with both codes. Seen.
- Layers closed and opened without the pointer: clear of the place, today 3 px over it. With the pointer on the toggle: as today.

**5. An open's question.** Otherwise than today in three situations, each for both kinds and from both places, so 12 cases. Seen.
- The button moved before the question came.
- The list moved down while it stood, with a report.
- The list moved up while it stood, with a report.

As today: list unmoved; moved with no report; pointer gone before the first report. The first situation is ordinary, by reading: `confirmOpen` takes away the late-cancel statement below the list at the press itself, so a scrolled panel can shift before the placing. **By the ruling: the full form, and the architect.** Turn 2's accepted form also says that a question never covers the pressed control. FIX takes the full form too.

**6. The tests that stand** (91, in the three question files and the three beside them). Seen.
- PLACE: none red, as the draft says, but only because their presses carry no coordinates. P9 with the pointer on the button goes red.
- CAP: P9. FIX: P9, its last expectation only.

**7. The draft's tests.** Seen.
- S1 to S3 are red today and green under PLACE. They read heights only; in their boxes no button lies over the press.
- S2's second half demands the jump of answer 4. Turn it round.
- Better boxes: panel 40 to 300, button 200 to 221, moved to 221: today the block may end at 213, over the place. Panel 40 to 720, button 352 to 373, moved to 373: today the end flips. Both red today, green under PLACE and FIX.
- Add Keep: panel 40 to 300, press at 200, pointer on Keep, list up 29, a report.
- E1: green today, red under its mutation, at "the question still stands".

**8. Words made untrue by PLACE** (and by FIX). By reading.
- `PanelQuestion.tsx`: the header's first sentence, and the comment at `pressedSpan`.
- `placeQuestion.ts`: the comments at `CLEAR_PX` and at the function. The draft puts this file out of scope.
- `App.tsx`: the comment at `discardQuestion`.
- KNOWN-LIMITATIONS.md: the last sentence of the comments of items 76 and 136. In a tiny window something of it stays true.
- The walkthrough: none. The suites: none, since they ask for 8 px with the list unmoved.
- A sentence that a user reads: none.

**9. For the form.**
1. Full form; the architect reads it.
2. The fault is in any window, with today's numbers of answer 1, and has a second half: Keep becomes Discard.
3. Cure: the block is placed from the box of the press, under the panel's top, until the question ends. The button is not read again.
4. Not taken: CAP, strips; PLACE, a later jump.
5. P9's last expectation changes, with its reason; no other.
6. Tests: the two better boxes, S3, S2 turned round, Keep, E1. Mutation: read the button as it is now.
7. Price: the block can cover the moved button.
8. It stays open in a panel too low for two buttons, for a key, and for a question that replaces another.
9. `placeQuestion.ts` in scope, comments only.

FIX, seen: 0 hits in small and ordinary, no jump, Keep stays Keep, the 1 px slip harmless; tiny as PLACE. A fourth way, which leaves the place as today and stops a click on the question inside the box of the press, also gave 0 hits, tiny included. But the button looks live and is dead, and the Keep fault stays.

**What I kept,** in D:/wt-data/small-0101/try/r
- cap.diff, 1879 bytes, 0eb69dc17b375277f42ff19f67003d21f373a02aeafa9150722254d038b8bcab
- place.diff, 2554 bytes, 8a023b6c37f2a6ccb3f3c5f6b2d4cf34e2bc2715ebd58fe35796094ec174a3cf
- fix.diff, 901 bytes, 44bb94d9ff0add6367fecb244c362c996febe117421032b0629dbf41ebd36e77
- spot.diff, 2393 bytes, 9fc424cadb2d1c4e174571480050c0ba6ae9161a5af315b856b70a4f13ba430b (the fourth way)
- built/zzKeep.test.tsx, 34628 bytes, 146874ced8f90c57ccf2b76f9dc4fd0024d9c789cc16aa0191a218ec3e934149 (the page test, newest)
- built/zzDraft.test.tsx, 7673 bytes, a4c29438244548996838749628d9e1dd4fe18d1eff323252ab67094c23db86a6
- built/zzE1.test.tsx, 59790 bytes, 5cb6a8c0acb0d13fc7b6908fcceb343b7e0d5d0cb018daf26490123b942c0894

The page test took each cure from a copy of the block's file; the standing tests ran with the cure in the file itself, put back each time. Two series met a time limit, and I ran their missing parts again.

**NOT ESTABLISHED**
- Anything in the app: real boxes of an open's question, how often a list moves with a report, whether buttons truly run out of a tiny block.
- Touch, macOS, Linux; the suites under any cure.

The checkout is at the head and clean; nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-two-cures-tried-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
