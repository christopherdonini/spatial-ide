VERDICT: PASS WITH NOTES — amendment 2 of the question at an open, 9430 bytes, reviewer: ruling's items met 8 of 8; F1 cured yes, R1 yes, R2 yes; cases left open 0; probes as the table says 4 of 4; E9a and E9b red on today's code by reading yes; old texts found once 7 of 7; blocking findings 0, of them wording alone 0; posture changes nothing anywhere

Correctness: pass. Evidence: pass. Documentation: three small word fixes, N1 to N3 in shape F1 to F3 below, to enter before the commit. None needs a new read.
Read at cut/… detached head 46ce22a26 (code) and 0832f1d21 (form). Both hashes given for the order and the amendment matched.

**1. The ruling, item by item**
1. Redesigned, one rule: met (class line, item 2).
2. The rule: the quoted block is byte-equal to the ruling's, by script. The limit is named as arithmetic, the four unit cases have their mutations, the app steps are there, and the stop is 900 lines in the same 18 files: met. More than the page: each new app step also runs once on today's code. That strengthens the evidence.
3. Two reads now, two at the one new head, CI green with its commit: met (items 6 and 10).
4. The next gate without a pass goes to the human: met (item 10).
5. The words, both owed tests (P7, P8), the class 8 record and the comment that lost its reference: met. I checked that last one against main's text: the hook before it was, and is, "B2 piece 1c, Amendment 54 item 7 (a)".
6. The limitations sentence is left to the build read, and its words go to the advisor first: met (item 3).
7. Turn 2: its follower rule is left to its own amendment. That turn 2 waits for turn 1's merge is not repeated here; the ruling holds it.
8. "Not shown" on the click under the picker: met (item 1).

**2. The rule against every press.** I built item 2 as a probe: four changed places in `PanelQuestion.tsx` and `placeQuestion.ts`. The type check gave exit 0, and the three layout test files passed 24 of 24: P1 to P6 and the rest unchanged, P7 to P10, and one extra case of mine.
- **F1 cured:** a ground press after the button at 576 gives top, 528 px.
- **R1 cured:** bottom 354 px becomes top 285 px when the panel ends at 432.
- **R2 cured,** also through the whole component: a button at 576, panel lowered to 432, gives top 384 px, and top 528 px when it is raised again.
- **Other presses, by reading:** gap, text, heading, field, `summary` and scrollbar change nothing. A key or a press outside gives the bottom with the whole panel. A button gone or out of view uses its old box, held to the panel's height. A splitter drag or a press on the Layers toggle does not touch the press that a standing question was placed from.
- **Above the limit nothing is left open.** I ran the formula over every window height from 200 to 900 px and every place of the pressed button. See check 5 for the results.

**3. P7 to P10, as probes**

| Test | Today's code | Its mutation on the changed code |
|---|---|---|
| P7 | red: bottom, 0 | any element: bottom, 0. Forgets: bottom, 672 px |
| P8 | green, as the amendment says | `hidden={false}`: red, the block is not hidden |
| P9 | red: bottom, 66 px | end kept: bottom, 66 px |
| P10 | red: 528 px | no cap: 528 px |

Every value is the table's, and each mutation turned only its own test red; without the cap my extra case went red too. No case is missing that would block. P10 tests the pure function and P9 the wiring, so together they hold R2.

**4. E9a and E9b on today's code, by reading the styles**
- **E9a: red.** At 480 the panel ends at 432. Recover (349 to 370) leaves 54 px at the kept bottom. The block runs from 378 to 432. The buttons do not shrink and the block does not clip: Keep lies at about 395 to 416, Cancel at about 424 to 445. Cancel is outside the block but still inside the window, so "inside the block" is the clause that must be read. `read` in the suite does not read it today; item 5 defines it. After the cure: top, about 301 px, enough for the measured 256 px.
- **E9b: red.** The ground press gives a greatest height of 0, against about 374 px at the first press.
- **A wrong pass?** I found none. If the ground press were taken for "no press", the height would be about 704 px and E9b would be red. If E9a read too early, the block would still be at the bottom, and "at the top" fails.
- **For the builder:** wait for the new place before reading E9a. Look for the ground point only after the answered block has gone. Start `openPath` without awaiting it, since it ends only after the answer.

**5. The limit.** At Layers 200 px: padding 16, edges 2, the text's margin 8, Keep 21, gap 8, Cancel 36, together 91 px. At 260 px it is 76 px, because Cancel then takes one line. The highest window that fails, over all places of the pressed button:

| Pressed button | Layers 200 px | Layers 260 px |
|---|---|---|
| one line, 21 px | 305 px | 275 px |
| two lines, 36 px | 320 px | 290 px |

"About 330 px" is therefore right and slightly on the safe side. A three-line button would give 335 px at 200 px wide. By a rough estimate of text width, no label I found in Layers needs three lines.

**6. The table of item 8.** Each OLD stands once in its file, by script. Each NEW is true after item 2:
- `KNOWN-LIMITATIONS.md`: the block has two ends only.
- AR1, the doing and the watching: a click on the map forgets the press, so the question comes at the bottom. A click on the ground leaves Open as the last button, near the top, so again the bottom. If the window takes no click under the picker, the result is the same.
- `PanelQuestion.tsx`: the larger side is the end away from the button; no press held gives the bottom.
- `OpenDuringExportAsk.tsx`, `look.css`, `e2e-test-surface.ts`: true.

None is the human's wording, as the amendment says.

**7. Items 6, 7 and 9**
- **Old runs may stand.** E1's mutation draws the question in the `region.layers` slot and E2's removes the block at the answer; item 2 touches neither line. In turn 1 `recover.mjs` and `reopen.mjs` meet no question, so its place cannot matter there.
- **Size:** 814 lines in 18 files, counted again. The estimates add up to 894. That leaves 6 lines, and the stop is a stop.
- **Stops:** right. Section 5's stop 7 is not used up: no assertion of P1 to P6 had to change in my probe.
- **Section 2.1 whole:** `placeQuestion(panel, pressed)` becomes true again, since `kept` goes. The table of measured boxes and the least room of about 310 px still hold. One sentence stays untrue and is not named as such: see F2. The substance is already in item 2 under "Unchanged", and the amendment holds where it differs, so this does not block.

**8. Posture**
- docs/09: changes nothing; no new surface, listener on the network or data leaving the page.
- How the data plane admits a consumer: changes nothing; no consumer, ticket or stream is touched.
- What the page may call: changes nothing; no command or capability, and both new steps use hooks that exist.

## Findings, none blocks

**F1. item 4: "each … seen red" contradicts P8, which the same item calls green on today's code**
OLD:
```
each written before the code and seen red on 46ce22a26's code, and each red again under its mutation at the new head.
```
NEW:
```
each written before the code; all but P8 seen red on 46ce22a26's code, and each of the four red under its mutation at the new head.
```

**F2. item 1: a third sentence of section 2.1 is untrue. After the user scrolls the panel, the pressed button can pass under the standing question, as item 2 itself says**
OLD:
```
Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0.
```
NEW:
```
Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0; and "never covers the pressed control" in section 2.1 holds only until the user scrolls the panel (item 2).
```
Clause check: the block lies outside the scroller, and `read` runs at `resize` and at a change of the panel's size, not at a scroll.

**F3. item 5: the suite's entry in `e2e/README.md` gives the usage as `[E1] [E2]` and describes only these two; no item orders its change**
OLD:
```
(E3 to E8 are turn 2's).
```
NEW:
```
(E3 to E8 are turn 2's); the suite's entry in `e2e/README.md` names both.
```
The file is one of the 18.

## Not checked, and what I did beside the order
- Nothing was run in the app; E9a and E9b are by reading and arithmetic only. The whole vitest was not run.
- I did not open the architect's build gate or look for the other read of this text. That the comment in `e2e-test-surface.ts` is "as the architect's gate has" it is therefore not confirmed; I checked it against main instead.
- Whether the window takes a click while the picker stands is still not shown.
- Beside the order: one extra probe case (R2 through the component) and the sweep of the limit by a script.
- The checkout is at 46ce22a26 with an empty status. The git-ignored one-line `NOTICE.txt` stand-in from my build gate is still there. Scripts, copies and logs are in D:/wt-data/ask-t1-1231/amend/r. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-the-placing-rule-amendment-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
