RECOMMENDATION: none of the three — keep the piece, put section 2.1's placing rule right by one amendment, make one small correction, and have it read narrowly; F1 is a fault of the code; more cases with too little room 3 (all when the window is made lower: two in turn 1, one in turn 2); turn 2 changes: the follower's place and its least height, in `PanelQuestion.tsx` alone

All by reading; nothing was run. **No run has shown whether the window takes a click while the picker stands.**

**1. Why the three failed**
- Form gate, architect: missing cases in turn 2 (a carried style lost unsaid; the place held by a side, not a run).
- Form gate, reviewer: missing cases (those two, and a second question under a double click) and tests that could not be built or proved too little.
- Build gate, reviewer: code (F1), with no test for the case.

One cause: the rules follow the straight path. What a user does between the press and the answer was left open. Section 0 says "The rules hold either way", and no test tried it.

**2. What F1 is (and point A)**
A slip of the code. The form says "control"; `onPointerDown` takes any element (`?? target`). The form never says what a press on no control does, so it needs the sentence below.

The reviewer's line is the whole cure of F1, not of the rule. Under it:

| Press in Layers | Today | With the line |
|---|---|---|
| Button | counts | counts; the larger side is always nearly half the panel |
| Ground, scrollbar (both the `aside`) | room 0 | changes nothing |
| Gap in a tall block (`.admission-panel`, `.recovery-offer`, an open `details`) | can be too little | changes nothing |
| Text, heading, field, `summary` | mostly enough | changes nothing; the block may cover it, but none of these opens data by a press |
| Disabled button | not established | harmless either way |
| Button since gone, hidden or resized | enough | enough: its old box, or its new one |
| Two presses while the picker stands | the last counts | the last button counts |
| Inside the question | nothing | nothing |

A key, or a press outside the panel (splitter and map included), forgets the press: bottom.

**Cases left after the line,** by arithmetic. The block needs about 91 px for its buttons alone.
- **R1, `read()` with `kept`:** the end is kept when the window is made lower. First Recover at 260 px wide, question at the bottom, window lowered to about 480 px: some 50 px are left below, about 300 are free above. The buttons leave the window.
- **R2, `placeQuestion`:** no cap at the panel's height. Pressed low, question at the top, window lowered past the button: the block may be higher than the panel.
- **R3, turn 2, `minHeight`:** it stays after the buttons are live, and in CSS it wins over the greatest height. At the top end a lowered window loses the buttons.

Nothing is lost in any of them: Escape keeps, and a higher window brings the buttons back. But "the buttons are always shown" is untrue. Neither build gate named them, mine included. `kept` has no test.

**3. A simpler rule**
- **Fixed end:** least code, but it covers a Recover low in the list. A double press then meets live buttons, in turn 2 "Open anyway". No.
- **Least height, else the whole panel:** a constant to measure, and the same covering in low windows. No.
- **Recommended: always the larger side, worked out anew at each reading, never more than the panel.** `kept` goes, so the code gets shorter. Cost: two unit cases and one app-window step. Loss: the block may change ends while the user resizes the window.

Its limit: below a window height of about 330 px neither side may hold the buttons, and the app sets no least size. That goes in the source comment; Escape still keeps.

Words for section 2.1:
> The last pressed control is the last button pressed in the panel. A press on anything else in it changes nothing. The question stands on the side of that button with more room, worked out anew when window or panel change size, and is never higher than the panel.

**4. Split, redesigned or dropped (and point B)**
None fits. The turns are already split, the design holds, and dropping leaves two S2 open.

Is a fault still open after the reviewer's line alone? **Yes:** R1 and R2, of design and code. After the recommended rule: **no**, none that I know of, but for the 330 px limit.

I take both owed tests now: F1's, and Layers closed and opened under a question. I had put the second with turn 2; the reviewer is right.

**5. Turn 2**
What is built stands: the comparison, one open at a time, the loop and the words are untouched. After turn 1 is taken in, two changes:
- The follower is placed from the answered question's press (`placedRef`), not from `followed?.side`. The end is then the same without `kept`.
- `minHeight` holds only while the follower's buttons are off (`offSpot`).

Q14 gets a case for each. The form's follower paragraph gets "until its buttons are live". It stands at 1,586 of 1,660 lines; my estimate is about 30 more.

**6. What must be shown again,** at one new head
- Unit tests: a ground press after a button; Layers closed and opened; window lowered (R1, R2); each with its mutation seen red.
- App window: E1 and E2 whole, once. One new step: lower the window under a standing question, both buttons inside. One cell: press a button, press the ground, open through the hook. Then `selection.mjs` once, since it answers this question.
- The two old mutated runs, recover and reopen stand by their logs.
- CI green, with the commit named.
- Gates: the reviewer reads the changed lines, tests and words; the architect reads the amendment and `placeQuestion`. Neither reads the rest again.
- Size: 814 of 820 is not enough. I propose a stop of 900, same 18 files (an estimate). The suite's class 8 record stays owed.

**7. The words**
I take W1, W2 and W3 over mine, with small changes. None is the human's wording.
- **Item 133, last sentence (W1):** `The question itself stands at the top or the bottom of the visible Layers panel.`
- **AR1, do:** in place of "try to click in the app's window": `click once on the map; then do the row again and click once on the empty part of the Layers panel instead.`
- **AR1, watch (W2):** `the question stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered.` True for both clicks: the map gives the bottom, and the ground leaves Open as the last button. "Click anywhere" would not do: a button low in Layers gives the top.
- **W3:** as written, but in `PanelQuestion.tsx` say "the last button pressed in it" for "the last pressed control".

**8. If it is dropped,** main stays as it is:
- `an-open-over-changes-not-saved-in-a-project-does-not-ask`, **S2:** any open replaces unsaved filter and style changes unasked.
- `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked`, **S2:** the first recovered changes are gone after a normal end.
- `the-question-asked-at-an-open-during-an-export-can-lie-below-the-window`, **S3:** with three entries and a narrow Layers panel, a press seems to do nothing; the question is below the window.

A version request would go on waiting for the two S2.

REPORT PATH: state/consults/2026-12-31-the-stopped-piece-the-question-at-an-open-one-page-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
