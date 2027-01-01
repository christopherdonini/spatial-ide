VERDICT: PASS WITH NOTES — the question at an open, turn 1, at 28c2e314e, narrow read, reviewer: rule built as written yes; F1 cured yes, R1 yes, R2 yes; mutations red 6 of 6; E9a and E9b red on the old code as foretold yes and green here yes; evidence whole yes; lines 934 of 940, files 18 of 18; a sentence owed on the limit yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Correctness: pass. Evidence: pass. Documentation: one comment to put right before the merge (F1 below), and one sentence for the advisor (answer 8).
The order's size and hash matched. The floor check exited 0.

**1. The rule as built is the rule as written: yes**

| Clause | In the code |
|---|---|
| Nearest button | `target.closest("button")` in `onPointerDown` |
| Anything else in the panel changes nothing | returns when there is none, before `lastPressRef` is written |
| A key, or a press outside, forgets | both set `lastPressRef` to null, as before |
| A press inside the block changes nothing | the first return, as before |
| The side with more room, else the bottom | `above > below` in `placeQuestion` |
| Worked out again at a change of size | `read` calls `placeQuestion` afresh; it runs at `resize` and from the panel's observer |
| Never higher than the panel | `Math.min(whole, …)` on both sides |
| `kept` is gone | no argument, no use and no comment is left |

In product code, only comments changed beside this.

**2. F1, R1 and R2 are cured: yes, by my own probes**
- **F1:** ground, text, heading, field and `summary`, each pressed after the button at 576, give top, 528 px. Ground alone gives the bottom with the whole panel. A press on a part of a button counts as the button.
- **R1:** P9's readings, seen again. Keeping the end turns it red.
- **R2, through the component:** the panel lowered to 432 gives top, 384 px; raised again, top, 528 px.
- **Search for one more case:** I ran the built `placeQuestion` over every window height from 150 to 900 px. The pressed button stood at every place, also far below the panel, and was one, two or three lines high. The block is never higher than the panel. From 480 px up the least room is 163 px, and the buttons need about 91. I found no case above the limit.

**The scrollbar case, from the code and a probe**
- **Can it move the question?** Yes, but only if the button has moved or been scrolled since. In my probe an unmoved button kept top, 528 px. Scrolled up to 60, it gave bottom, 627 px. Scrolled out of view, it was placed from its old box again.
- **Can it take a button out of sight above the limit?** No. Each reading takes the larger side at that moment, and the sweep covers every place.
- **Can it feed itself?** No. The block lies outside the panel, so its place changes nothing in the panel.
- **Does it meet the stop of item 9?** No. Item 2 counts a scroll bar that comes or goes as a change of the panel's size, and names the change of ends as given up.

**3. P7 to P10 and the six mutations, each alone.** At the head: `PanelQuestion.test.tsx` 7 of 7, `placeQuestion.test.ts` 2 of 2, `StudioLayout.test.tsx` 14 of 14. Each mutation turned only its named test red. The tree was clean after each.

| Changed line | Test | Reading |
|---|---|---|
| `closest("button") ?? target`, no return | P7 | bottom, 0 |
| no button sets `lastPressRef.current` to null | P7 | bottom, 672 px |
| `hidden={false}` in `StudioLayout.tsx` | P8 | not hidden, 0 answers |
| `read` keeps `now.side` | P9, window lower | bottom, 66 px |
| `observer?.observe(panel)` taken out | P9, observer alone | bottom, 354 px |
| both `Math.min(whole, …)` taken out | P10 | top, 528 px |

P1 to P6 are unchanged against 46ce22a26: the only lines taken from the test files are two header comments. All six are green.

**4. E9a and E9b**
- **The old runs stood on the old code.** They ran at 24b2c8621. The run's script compared the product code with 46ce22a26 and would have stopped at a difference.
- **E9a, old: red as foretold.** At 480 the block runs from 378 to 432, and the second button ends at 445, outside the block. The end is wrong too, which belongs to the same fault.
- **E9b, old: red as foretold.** The greatest height is 374 px, then 0. The second button is outside the window.
- **Here, in the repeated runs: both green.** E9a: bottom 374, top 301, bottom 374 px. E9b: 374 px both times.
- **A wrong pass?** I found none. E9a waits for a new greatest height before it reads, and checks the end. In E9b a forgotten press would read about 704 px, and the old red run proves that the ground press arrives.
- **An export that ended too early:** every reading checks for it after the boxes are read and throws as inconclusive. If it ends just before `openPath` in E9b, no question comes and the step fails on its wait. That failure does not say "inconclusive", but it is never a pass.

**5. The evidence of item 6: whole, nothing missing**
- **Type check:** exit 0 in the builder's log, and exit 0 by me.
- **Whole vitest:** 164 files, 2036 of 2036, by the log. I did not repeat it.
- **`verify-cites`:** pass on `KNOWN-LIMITATIONS.md` and the walkthrough, by the log. I added `e2e/README.md`: pass.
- **E1:** 26 of 26. I recomputed all 26 readings: both buttons inside the window and the block, the block inside the panel, at least 5 lines of text, at least 8 px from the button.
- **E2, E9a, E9b:** pass. **`selection.mjs`:** 18 pass, 0 fail, and one skip that the suite states itself.
- **`ci.txt`:** names this head; three rows, all success.
- **Did the window stay?** E1 and E2: yes, in all ten measured sessions. E9a and E9b: yes. `selection.mjs` prints no such line; its app was still running when the suite ended.

**6. The repeated runs count**
- The program was written at 04:29:14Z, after the web build and inside the warm-up. Cargo's files from that time name only the shell's own crate.
- That time was the same before and after each of the four runs. The floor held at the begin, after the warm-up and at the end.
- `app.log` is empty in every run, so nothing can be said about panic lines.

**7. The words.** By script, all seven: each OLD 0 times, each NEW once. Each NEW is true of this code. The comment on the limit stands at `placeQuestion` and is true:
- too low on either side: the sweep shows it;
- Escape keeps while the focus is in the block: the handler sits on the block;
- a higher window brings the buttons back: the place is worked out again at each resize.

**8. Does the limit need a sentence in the list? Yes.** The app sets no least window size, so ordinary use can reach it. The user then sees a question without all its buttons and is not told the remedy. After a press elsewhere Escape no longer keeps. I found no item on low windows in the list. Words for the advisor, to follow the last sentence of the piece's new item:

`In a very low window its two buttons may not both be visible; make the window higher to see them.`

- "Very low": by arithmetic, up to a window of 320 px at Layers 200 px wide, and 335 px for a three-line button. That is no measurement, so the sentence gives no figure.
- "May not both": the block is cut to the room left, and its buttons do not shrink.
- "Make the window higher": E9a shows the place worked out again when the window grows.
- It is not the human's wording. On the same line it adds nothing to the count.

**9. Size:** 908 added and 26 removed, 934 of 940; 18 files of 18.

| File | Lines |
|---|---|
| `KNOWN-LIMITATIONS.md` | 7 |
| `MANUAL-WALKTHROUGH.md` | 10 |
| `e2e/README.md` | 8 |
| `e2e/open-over-changes.mjs` | 335 |
| `package.json` | 1 |
| `App.selection.test.tsx` | 6 |
| `App.tsx` | 12 |
| `AdmissionPanel.tsx` | 8 |
| `surfaceRegistry.ts` | 2 |
| `e2e-test-surface.ts` | 5 |
| `OpenDuringExportAsk.tsx` | 13 |
| `PanelQuestion.test.tsx` | 208 |
| `PanelQuestion.tsx` | 154 |
| `StudioLayout.test.tsx` | 18 |
| `StudioLayout.tsx` | 26 |
| `placeQuestion.test.ts` | 38 |
| `placeQuestion.ts` | 33 |
| `look.css` | 50 |

**10. What is not shown.** I found nothing else claimed without a run or a test. Not shown, and not claimed as shown: a click in the window while the picker stands; any window lower than 420 px in the app; the scrollbar case in the app; AR1 by hand.

**11. Posture**
- (a) docs/09: changes nothing; no data leaves the page and nothing listens on the network.
- (b) How the data plane admits a consumer: changes nothing; no ticket, stream or consumer is touched.
- (c) What the page may call: changes nothing; no command or capability is added.

**12. My four notes on rules without a test**

| Rule | At this head |
|---|---|
| Layers closed and opened under a question | paid by P8 |
| A press inside the block changes nothing | still owed, with turn 2 as ruled; by reading it holds |
| The dismissed re-link picker | turn 2's; not built here |
| S6 beside a standing question | turn 2's; not built here |

Nothing is owed for turn 1.

## Finding

**F1. KNOWN-LIMITATIONS.md: the source comment of the new item says the advisor has not ruled its words, but ADV-2026-12-31-84 item 5 ruled the last sentence.** Does not block; not the human's wording.
OLD:
```
A worker's wording, not the human's words and not yet ruled by the advisor, for the form
```
NEW:
```
A worker's wording, not the human's words and, but for its last sentence (ADV-2026-12-31-84, item 5), not yet ruled by the advisor, for the form
```

## Not checked
- I did not start the app; answers 4 and 5 rest on the builder's logs. I did not repeat the whole vitest.
- I did not open the architect's reports that lie in the same folder.
- macOS and Linux; main's later changes; the item's number, as the order says.
- The checkout is at 28c2e314e with an empty status; every probe and mutation is taken back. My git-ignored one-line `NOTICE.txt` stand-in from the build gate is still there. My scripts and logs are in D:/wt-data/ask-t1-1231/read/r. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
