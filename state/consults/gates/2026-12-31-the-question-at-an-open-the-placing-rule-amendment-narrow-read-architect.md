VERDICT: FAIL — amendment 2 of the question at an open, bytes not counted (no tool for it), architect: ruling's items met 8 of 8; cases the rule leaves open 1; sentences of 2.1 untrue and not named 1; claims without a test 1; turn 2 bound by it no; blocking findings 3, of them wording alone 2; posture changes nothing thrice

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-the-placing-rule-amendment-narrow-read-architect.md

Code read at 46ce22a26 (D:/wt/gate-ask1-a). All by reading; I ran nothing. **The rule is sound and I would not change it.** The three blocking findings are gaps in what the amendment says and tests. Each has its text below, and none needs a new design.

**1. The ruling's items**
1. Redesigned, not split: met (first line).
2. The rule, `kept` gone, the limit as arithmetic, the unit cases with mutations, the steps, 900 lines in 18 files: met. The rule's words match the ruling.
3. Two reads now, two narrow reads at one new head: met (items 6, 10).
4. The count: met (item 10).
5. Words, both owed tests, class 8, the lost reference: met (items 4, 7, 8).
6. The limitations sentence is left to the reviewer: met (item 3).
7. Turn 2 by its own amendment: met. That it waits for turn 1's merge is not repeated; no harm.
8. "Not shown by a run": met (item 1).

Nothing beyond the ruling and the page is ordered.

**2. The rule, case by case**

| User does | Question afterwards | Both buttons above the limit |
|---|---|---|
| Presses ground, text or field | same place | yes |
| Presses another button in Layers | stays, placed from its own button; the new press counts for the next question | yes |
| Scrolls Layers | stays; the button can pass under it | yes |
| Closes and opens Layers | hidden, then worked out anew | yes |
| Changes the width of Layers | worked out anew, **can change ends** | yes |
| Changes the window's size | worked out anew, can change ends | yes |
| Presses a key | stays | yes |
| Presses the same button again | answered no, asked anew from that button | yes |

The two sides and the button add up to the panel. The larger side is therefore at least half of what the button leaves, also with an old box.

**Left open: a scroll bar comes or goes in the panel.** An example is opening "declare identity" (a `details` in `AdmissionPanel`) under a standing question. The `ResizeObserver` reads the content box, so it fires, and the question can change ends. The amendment does not say whether that is a change of size, and stop 9 depends on it (F2).

**3. Worked out anew**
- A button can come to lie under a resting pointer, for instance when the window is snapped by keyboard. It takes a further click to press it. The amendment does not say so (F2).
- An answered block still covers the spot: once it is answered there is no `id`, so nothing is read again.
- What is given up is told only for the window. Dragging the Layers splitter does the same in ordinary use: by the form's figures, the first Recover gives the bottom at 260 px and the top at 200 px.

**4. The limit**
- The arithmetic agrees with `look.css`, and `tauri.conf.json` sets no least size. It is in the right place.
- "Escape still keeps" is too wide. The handler is on the block, so it works only while the focus is in it. One click elsewhere ends that (F1).
- Just above the limit the buttons show with hardly any text. That is not said (F1).
- Section 1's "the question stands inside the visible Layers panel" is wider than the limit (F5).

**5. Section 2.1.** The table rows, `placeQuestion(panel, pressed)`, the measured table, the answered block, focus, styles and slot stay true or are named. One is not named: a standing question "never covers the pressed control", with the sentence after it on the second click. It is untrue once the user scrolls. It does not block, because item 2 says the opposite and the amendment holds where it differs (F5).

**6. Tests and steps**
- I worked out the figures of P7, P9 and P10 again, old and new: all right. P8's mutation shows the block, as said.
- P1 to P6 keep their results without `kept`.
- E9a and E9b would be red on the old code for the stated reasons.
- **Without a test:** "or panel change size". P9 and E9a both send a window `resize`. If the observer were deleted, every test would stay green (F3).
- The old runs may stand. The reason given is loose, since the changed lines do run in E1 and E2. The true reason is that a press on a button with no change of size gives the same place in both versions.

**7. Turn 2.** Not bound. Its call with a third argument, its follower and `minHeight` are all left to its own amendment. That amendment must also except the follower from stop 9: when `minHeight` ends, the block changes size with no panel changing.

**8. Class, stops, size.** Class 1 is right, and class 8 waits for the final commit. 900 and 18 are the ruling's. The estimate is 894, or 899 with F3. That leaves one line, so the advisor should know before the build.

**9. The human's rules and posture**
- Records beside the button: the question uses none and shows no count.
- Scrolling: the scrolling text holds no control.
- The map: nothing sets its centre or scale.
- (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**Findings**

**F1. item 3: Escape keeps only while the block has the focus; the text goes before the buttons do** Blocks, wording alone. The same words go into the source comment. Check: `onKeyDown` is on the block's `div`; the text has `min-height: 0`, the choices `flex: none`.
OLD:
```
Escape still keeps, and a higher window brings the buttons back.
```
NEW:
```
Escape still keeps while the focus is in the block; after a press elsewhere it does not. A higher window brings the buttons back. A little above the limit the buttons show with few or no lines of the text.
```

**F2. item 2: what is given up is wider than the window, and the scroll bar is left open** Blocks, wording alone. Check: `read` hangs on the window's `resize` and on a `ResizeObserver` of the panel.
OLD:
```
**Given up:** the question may change ends while the user changes the window's size.
```
NEW:
```
**Given up:** the question may change ends while the user changes the size of the window or the width of Layers, and when a scroll bar comes or goes in the panel, which counts here as a change of its size. A button of the question can then come to lie under a pointer that rests in Layers; only a further click presses it.
```

**F3. item 4: no test holds "or panel change size"** Blocks; not wording alone, since it adds a test case. On the old code the second case gives the bottom, 291 px, so it is red there too.
OLD:
```
| P9 same | a press on a button at 333: bottom, 354 px; the panel then ends at 432 and the window says `resize`: top, 285 px | the end is kept: bottom, 66 px |
```
NEW:
```
| P9 same | a press on a button at 333: bottom, 354 px; the panel then ends at 432 and the window says `resize`: top, 285 px; second case: the panel ends at 720 again and the window says `resize`: bottom, 354 px; then the button stands at 396, as in a narrower Layers, and only a stand-in for the panel's `ResizeObserver` reports it: top, 348 px | the end is kept: bottom, 66 px; second: the panel is not observed: bottom, 354 px |
```

**F4. item 7: the estimate with F3** Does not block.
OLD:
```
the two test files about 42
```
NEW:
```
the two test files about 47
```

**F5. item 1: two sentences that are too wide, not named** Does not block.
OLD:
```
Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0.
```
NEW:
```
Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0. Too wide are "never covers the pressed control" in section 2.1, with the sentence after it, which end when the user scrolls the panel (item 2), and "the question stands inside the visible Layers panel" in section 1, which holds only above the limit of item 3.
```

**F6. item 9: the test of being wrong leaves out the width of Layers** Does not block.
OLD:
```
a press that item 2 names or a change of the window's size
```
NEW:
```
a press that item 2 names or a change of the size of the window or of Layers
```

**F7. item 5: E9b could hit the scroll bar, scroll the panel and fail falsely** Does not block.
OLD:
```
Then a press at a point where the panel itself is the topmost element; if there is none, the step fails and says so.
```
NEW:
```
Then a press at a point where the panel itself is the topmost element and which does not scroll it; if there is none, the step fails and says so.
```

**Not checked**
- The amendment's size in bytes, and anything in the running app.
- Whether the window takes a click under the picker.
- The figures 814 and 280, taken from the reviewer's report.
- AR1's second OLD text, seen only in part; the other OLD texts of item 8 that I read stand in the code.
- Item 8's reference for `e2e-test-surface.ts`, checked only against that file's own earlier comment. The B2 form was not opened.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
