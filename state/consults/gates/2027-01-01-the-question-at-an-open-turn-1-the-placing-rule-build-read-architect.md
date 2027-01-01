VERDICT: PASS WITH NOTES — the question at an open, turn 1, at 28c2e314e, narrow read, architect: rule built as written yes; cases left open 0; claims shown by nothing and not named 0; turn 2 bound by it no; stops met 0; a sentence owed on the limit yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-read-architect.md

I only read files and ran nothing. Of the repeated runs I read the E9a and E9b logs whole, and only the result lines of E1, E2 and `selection.mjs`.

**1. The rule as built**

| Clause of item 2 | Held by |
|---|---|
| The last button pressed counts | `onPointerDown`: `closest("button")` |
| Any other press in the panel changes nothing | its early return |
| A key or an outside press forgets it; one inside the block does not | `onKeyDown`; the two checks at the top of `onPointerDown` |
| The side with more room; equal or no press gives the bottom | `placeQuestion`, `above > below` |
| Never higher than the panel, less 8 px | `Math.min(whole, …)`, `CLEAR_PX` |
| Worked out anew at a change of size | `read`, on the window's `resize` and a `ResizeObserver` |
| From the button it was placed from: its box now, or the old one | `placedRef`, `pressedSpan` |

- No less and no more. `placeQuestion` has one product caller.
- One small remainder: only `kept` needed separate calls for a new and a standing question. Both now compute the same, so a new question could set `placedRef` and call `read`. It is harmless and may stay.

**2. The cases, on the code**

| User does | Question | Both buttons above the limit |
|---|---|---|
| Presses ground, text or field | stays | yes |
| Presses another button in Layers | stays; that press places the next question | yes |
| Scrolls Layers | stays; the button can pass under it | yes |
| Closes and opens Layers | hidden, then worked out anew | yes |
| Changes the width of Layers, or the window | worked out anew, may change ends | yes |
| Presses a key | stays | yes |
| Presses the same button again | answered no, asked anew from it | yes |
| Presses a button that then goes | placed from its old box, held to the panel | yes |

The larger side is always at least half of what the button leaves, so no position takes the buttons away above the limit. No case is open. Content that grows above the button can push it under the question without scrolling. I named that in my second read; the rule answers it, and the question stays.

**3. Worked out anew**
- **Listening:** it starts when a question stands and Layers is open. It stops when the question is answered or replaced, or Layers closes.
- **Answered block:** nothing is computed again, so it goes on covering its spot. If the window's height changes at that moment, a block at the bottom moves with the panel's edge, as before. Its buttons are off.
- **The scroll bar:**
  - `observe(panel)` has no option, so it watches the content box. A scroll bar that comes or goes calls `read`.
  - That can move the question to the other end, if the button has moved or been scrolled past the middle.
  - It cannot take a button out of sight above the limit, by the half-panel argument.
  - It does not meet item 9's stop, because item 2 counts a scroll bar as a change of the panel's size.
- **What is given up** is still told fully.

**4. The limit**
- The comment stands on `placeQuestion`, which is the right place, and what it says is true. It is shorter than item 3: it leaves out that Escape stops after a press elsewhere, and that the text goes before the buttons (F1).
- **A sentence in the limitations list: yes, in my view.**
  - The app sets no least size.
  - By arithmetic, not measured: a window snapped to a quarter of a 1080-line screen at 150% scaling has roughly 305 px inside. That is ordinary use.
  - By the reviewer's earlier table the buttons mostly still show there at 260 px. The words of the question may not.
  - The sentence should therefore speak of the text as well as the buttons, and say that a higher window helps.

**5. Claims and proofs**

| Claim | Shown by |
|---|---|
| Side, tie, no press | P1, P6 |
| Ground press changes nothing | P7, E9b |
| Press inside the block changes nothing | E9b: Keep is pressed, and the next question has the same 374 px |
| Key or outside press forgets | P6 |
| Never higher than the panel | P10 |
| Window size | P9, E9a |
| Panel size | P9's second case, with a stand-in |
| Layers closed and opened | P8 |
| Escape keeps with the focus inside | P2 |

**By reading the code alone:**
- a press on a gap, text, heading, field or scroll bar (the same line as the ground);
- a real scroll bar or a real narrowing of Layers;
- Escape after a press elsewhere;
- few or no lines of text just above the limit;
- the old box of a button that is gone or out of view.

I do not count these as shown by nothing. Each follows from one plain line of code or style, and none can hide a button above the limit. The last is the weakest: no kept test reaches that branch of `pressedSpan`. The reviewer's earlier probe with a lowered panel went through it, but the old and the new box were equal there.

About 91 and 330 px are arithmetic, and the form says so.

**Class 8 material:** the figures are complete. I added up the 18 files: 934. Only the suite is past its line by more than a third (335 of 170). Two things are still needed:
- the reason in words; the report gives only figures. It is the two steps with their printed readings and named conditions.
- the count again after main is taken in, since the form counts against main.

**6. Turn 2.** Not bound. For its own amendment:
- Its third argument to `placeQuestion` no longer compiles, which is as intended.
- `read` now sets the whole place. A least height kept in that state would be lost at the observer's first report, directly after the question comes. It should be taken from `offSpot` when drawing.
- It must say what happens if the size changes while the follower's buttons are off, because the block could then leave the spot.
- It should test a pressed button that is gone. There the old box matters more, because the follower is placed from an older press.

**7. The stops**

| Section 5 | Met? By what |
|---|---|
| 1 | no: E1, 26 cells, fewest lines 5 (the builder's figure) |
| 2 | no: E2 |
| 3 | no: E1's check; in E9 the block ends at 252 and the map begins at 266 |
| 4 | no: turn 2's matter |
| 5 | no: no open path is in the diff |
| 6 | no sign of it; the six suites are turn 2's and were not run |
| 7 | no: no old assertion is changed in the diff |
| 8 | no: not touched |
| 9 | no: no such file in the diff |

| Item 9 | Met? By what |
|---|---|
| A button not shown in E9a or E9b at the head | no: both logs |
| A first run not red | no: both red as foretold, by the builder's report |
| Past 940 lines or 18 files | no: 934 and 18 |
| Size or end changes by itself | no: `read` has only the two triggers, besides a new question or a reopened Layers |

The amendment's own test of being wrong is not met either.

**8. The human's rules and posture**
- **Records beside the button:** the question uses none and shows no count.
- **Scrolling:** the scrolling text holds no control.
- **The map:** nothing here sets its centre or scale.
- **(a) docs/09:** changes nothing; no new surface, and nothing leaves the page.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing; no stream, ticket or consumer is touched.
- **(c) What the page may call:** changes nothing; no command or capability is added.

**Findings**

**F1. frontends/shell/src/layout/placeQuestion.ts: the comment leaves out two parts of item 3** Does not block: nothing in it is untrue. To be entered before the merge. It is one comment line for another, so the size stays and no run is owed. Check: `onKeyDown` is on the block only; the text may shrink to nothing, the buttons may not (`look.css`).
OLD:
```
 * shown inside it (Amendment 2, item 3): Escape still keeps while the focus is in the block, and a higher window brings the buttons back.
```
NEW:
```
 * shown inside it (Amendment 2, item 3), and a little above that few or no lines of its text show. Escape keeps while the focus is in the block, not after a press elsewhere; a higher window brings the buttons back.
```

**Not checked**
- Anything in the running app; panic lines, which these logs cannot show; any window below 480 px high.
- The first runs on the old code, the mutations and the cite checks: taken from the builder's reports. I did not open those logs.
- CI: read from `ci.txt` only. It names this head and three successful checks.
- AR1, the native picker, macOS and Linux.
- The number 133, as ordered.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
