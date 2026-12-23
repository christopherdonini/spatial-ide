THE RELEASE ARMS THE SETTLE: pairs 8; test SF30; custodian's four places right 4 of 4; lines made untrue 7
REPORT PATH: state/consults/gates/2026-12-23-several-features-amendment-3-the-release-arms-the-settle-reviewer.md
`cut/several-features-under-the-pointer @ 16a68645f1093fa3bac778fc93a03264796e2878` (the piece's code), and the uncommitted text of Amendment 3 after ADV-2026-12-23-12.

Every outcome of a test or a mutation is a PREDICTION from reading. I ran no test and no app. No claim of speed is made.

**In short**
- The release of a click can arm the settle, and R1 to R8 write it in.
- There is a case that must not arm: the release after a drag. An existing regression step rests on it, by a ruling of the human.
- So the sentence "A hover answers when the pointer rests." in Amendment 5 of ADR-028 becomes true after a click, but not after a drag. That needs the advisor's word (V1).
- With V1 answered and the architect's line in, I see nothing more that blocks the commit.

## The text and the custodian's four places
The text given is 55095 bytes, sha256 4fce1c1fcc0cf1fcb5b639fcff282301354f9f4b0ae87a212c43d3ef76cf0913. It differs from my earlier text in four lines, and only by D1 to D4.

| Place | Finding |
|---|---|
| D1, item 5, the standing refusal clears | right. It stands before the item's last sentence and not at its end; the meaning is the same |
| D2, SF27's third mutation | right. It makes the test assert the clearing |
| D3, the polygon places of F4 | right, and it says that a declared place moves |
| D4, the bound of 255 in G2 | right |

## The rule for the release
**Which event.** `pointerup`, in the existing `onPointerRelease` listener on the window.

**When it arms.** All three must hold:
1. the press began on the canvas;
2. it was released on the canvas;
3. the camera did not change while the button was down. The existing "cancel" branch of `scheduleHoverRepick` already sees such a change.

deck treats a move of more than 1 px as a pan, and then sends no click. So this rule and deck's own agree on what a click is.

**Which pixel.** The `pointerup`'s own, through `tapPixel`. The click picks at that same pixel, so hover and click cannot contradict each other there.

**Each case asked about**

| Case | What happens |
|---|---|
| A click | the settle makes one look at the release's pixel |
| The pointer left the canvas with the button down | the stored pixel is dropped and nothing is armed. The readout stays empty, as today |
| After a drag | nothing is armed; it answers once the pointer moves again, as on main |
| The list is open after the click | the release came first, so the settle runs with the list open. It only gives the readout its answer. It does not close the list, move the focus or emit a click. If the list lies under the pointer near an edge, the browser is expected to report that the pointer left, and the readout clears |
| After a choice in the list by mouse | the press began on the list, so nothing is armed. The pointer was over the list, not the map |
| After a choice by key | no release at all; the answer standing stays |
| A double click | the second press cancels, its release arms, and each camera change restarts the timer: one look at the final camera |
| `pointercancel` | nothing is armed |

**The case in which the settle must NOT be armed: the release after a drag.** Case (v) of step K6 in `e2e/regression.mjs` asserts that after a drag and one wheel notch the readout is no id, and that no `camera-settle-repick` line appears. Its comments record that the assertion follows a ruling of the human. If a drag's release stored its pixel, that wheel notch could arm and answer there.

A press that began elsewhere is the second such case. The listener is on the window, so it also hears the release of a choice in the list or of any button of the app. Armed there, the hover could name a feature that lies under the list.

## The test
`SF30: the release of a click arms one look at its own pixel, and no other release arms one`, in `WorkingCanvas.wiring.test.tsx`, on fake timers.

**It asserts**
- After a move, a press within the settle time and a release one pixel away, over two features:
  - the click emits once and the list opens;
  - after the settle there is exactly one more pick, of depth 2, at the release's pixel;
  - the readout says several, and the list is still open.
- No such pick and no new readout after each of these: a drag, a release off the canvas, a press on another element released over the canvas, a `pointercancel`.
- A refusal stands, a drag, then a camera change: no pick.

**Its mutation:** drop the arming at the release. It turns the first part red, because no pick follows the click.

**What it does not prove.** Its events are made by the test. The order of real events is read, not run. Any step of `several-features.mjs` that clicks soon after a move could show it once, if the advisor wants that.

## Lines of the form the change makes untrue
Seven, each with its pair:
1. Item 6: a release is neither a pointer move nor a camera change (R2).
2. Part B, on when the hover answers (R3).
3. F5: a look now follows each click and could be counted in the click's time (R5).
4. Part H, sight 10, which names only the pointer move (R6).
5. Part H says nothing of `HOVER-REPICK-PREREGISTRATION.md` section 12 Amendment 3, by which every release drops the stored pixel (R6).
6. Part I, the product lines (R7).
7. Part I, the test lines (R7).

Not changed: the 22 step runs (SF30 is a unit test), C14, SF24, part K and every value of part C.

**One more finding, not caused by the release (R8, Evidence, not blocking).** K6 case (v) starts from a standing refusal. `doPan` moves the pointer to its starting pixel before the press. By item 5 that move now clears the refusal, so the wheel notch later arms nothing. The case still passes, but its registered mutation can no longer turn it red. SF30 takes that edge over.

## The pairs
By script each OLD stands once in the text given, inside Amendment 3, and nothing above Amendment 3 changes. Each OLD is a whole line, or the exact NEW text of my earlier N6 or N8. **The text after all eight is 56625 bytes, sha256 86b44e6d24df23c01d64f79893df6081b0bda6421be3884a7b09f425fa597756.** R1 to R7 carry the ruling and what follows from it. R8 is not blocking.

**R1.** OLD
~~~
8. The measuring call `deck.pickObject` in `onHover` goes. The development hook reports, for the last look, its passes and the layers drawn, and can let every layer through.
~~~
NEW
~~~
8. The measuring call `deck.pickObject` in `onHover` goes. The development hook reports, for the last look, its passes and the layers drawn, and can let every layer through.
9. `WorkingCanvas.tsx`, the release of a button. A press is a click when it began on the canvas, was released on it by `pointerup`, and saw no camera change while the button was down. The release of a click stores the pixel of that `pointerup`, as `tapPixel` gives it, and arms the settle as a pointer's rest. It makes no pick and clears no answer. After every other release the stored pixel is dropped, as before, and nothing is armed: a drag, a release off the canvas or on something that lies over it, a press that began elsewhere, a choice in the list among them, and a `pointercancel`.
~~~
**R2.** OLD
~~~
If both armed it, the camera's rule holds. The trace line of a settle says `camera-settle-repick` only when a camera change armed it.
~~~
NEW
~~~
If both armed it, the camera's rule holds. The release of a click counts as a pointer's move here. The trace line of a settle says `camera-settle-repick` only when a camera change armed it.
~~~
**R3.** OLD
~~~
**B. What the user sees.** The hover answers when the pointer rests. While it moves, the last answer stands only with the marker. No string of section 2.9 changes. The marker is the human's wording and is now also shown while the pointer moves, so section 9's wait for their word covers this too. The advisor puts it to them in one draft, in place of ADV-2026-12-22-28, once both build gates have read the built behaviour (ADV-2026-12-23-10 item 2).
~~~
NEW
~~~
**B. What the user sees.** The hover answers when the pointer rests, also after a click. After a drag of the map it answers once the pointer has moved again, as before. While it moves, the last answer stands only with the marker. No string of section 2.9 changes. The marker is the human's wording and is now also shown while the pointer moves, so section 9's wait for their word covers this too. The advisor puts it to them in one draft, in place of ADV-2026-12-22-28, once both build gates have read the built behaviour (ADV-2026-12-23-10 item 2).
~~~
**R4.** OLD
~~~
| `SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out` | `pickedHere.test.ts` | ask at the depth given |
~~~
NEW
~~~
| `SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out` | `pickedHere.test.ts` | ask at the depth given |
| `SF30: the release of a click arms one look at its own pixel, and no other release arms one` | `WorkingCanvas.wiring.test.tsx` | drop the arming at the release |
~~~
**R5.** OLD
~~~
5. At each place: the answer with the filter and with every layer drawn; a path of 200 moves; 10 to warm up and 100 rests; 10 to warm up and 100 clicks.
~~~
NEW
~~~
5. At each place: the answer with the filter and with every layer drawn; a path of 200 moves; 10 to warm up and 100 rests; 10 to warm up and 100 clicks. The time of a click ends when its answer is shown; the look that its release arms comes after it and is not part of it.
~~~
**R6.** OLD
~~~
Sight 10: the one settle timer is now armed by a pointer move as well. C7 and sight 9 hold for the answer a polygon open gives; that the hover gives it at rest is this amendment's change. The cases of `WorkingCanvas.test.ts` that say a real `onHover` cancels the pending pick are reworded: it arms the settle anew.
~~~
NEW
~~~
Sight 10: the one settle timer is now armed by a pointer move and by the release of a click as well. `HOVER-REPICK-PREREGISTRATION.md` section 12 Amendment 3, by which a release drops the stored pixel, holds for every release but a click's. C7 and sight 9 hold for the answer a polygon open gives; that the hover gives it at rest is this amendment's change. The cases of `WorkingCanvas.test.ts` that say a real `onHover` cancels the pending pick are reworded: it arms the settle anew.
~~~
**R7.** OLD
~~~
**I. Lines.** About 160 product lines and about 410 test lines more. At the head of the build gate the sums were 740 and 1,678 against 640 and 1,530, so about 900 and 2,090 are expected. That is over section 7. The final count is a class 8 row in the closing amendment, and section 7 is not edited.
~~~
NEW
~~~
**I. Lines.** About 175 product lines and about 460 test lines more. At the head of the build gate the sums were 740 and 1,678 against 640 and 1,530, so about 915 and 2,140 are expected. That is over section 7. The final count is a class 8 row in the closing amendment, and section 7 is not edited.
~~~
**R8.** OLD
~~~
**L. Gates.** Both build gates read the piece at its new head, with this amendment. The suites of section 9 run again, with `e2e:table`, `e2e:command-bar`, `e2e:wide-decimal` and `e2e:source-changed` added. If a script has another name, the worker names it in the report.
~~~
NEW
~~~
**L. Gates.** Both build gates read the piece at its new head, with this amendment. The suites of section 9 run again, with `e2e:table`, `e2e:command-bar`, `e2e:wide-decimal` and `e2e:source-changed` added. If a script has another name, the worker names it in the report. Case (v) of K6 in `e2e/regression.mjs` can still pass, but the move that starts its drag now clears the refusal it needs, so its mutation is no longer seen there. SF30 takes that edge over: a refusal stands, a drag, a camera change, no look; and the mutation of case (v), keep the stored pixel after a drag, is seen red on SF30.
~~~

## The count of passes
No count of passes in Amendment 3 is untrue by the worker's reading (3), so no pair: "up to 23 passes" is 2 for the first look that finds one id twice plus up to 21 for the second, and a pass that finds nothing only ends a look sooner.

## For the advisor
**V1, before the commit. The fence of Amendment 5 after a drag.** Item 3 of ADV-2026-12-23-12 takes the sentence "A hover answers when the pointer rests." to stay true once the release arms. After a click it does. After a drag of the map the pointer rests and the readout stays empty until it moves again. Main does the same, by reading, and it is ordinary use. Three ways:
- (a) The words change. Offered for that sentence: "A hover answers when the pointer rests; after the map was dragged it answers once the pointer has moved again, as before." The fence then gets a new size and hash, and part J names them. I would take this one.
- (b) The release after a drag arms too, at its own pixel. The sentence is then true as it stands, but K6 case (v) must be re-aimed, and that case rests on a ruling of the human.
- (c) The sentence stands, read as speaking of a pointer that moves with no button down. Then the ruling should say so, or a build gate can find it untrue.

`PICKING.md`, `QUICKSTART.md`, the walkthrough part and the limitation text need the same half sentence under (a). R3 already says it in part B; under (b) R1, R3, R4, R6 and R8 change.

## Files read
- In `D:/wt-data/sf-am3-1223/`: `ruling-12.md`, `custodians-pairs-2.md` and `first-step-report.md`, whole; `form-with-amendment-3-after-12.md`, by its differences from my earlier text and by a search for release, button, drag and settle.
- Of the piece at the commit above:
  - `WorkingCanvas.tsx`: the listeners, the scheduler, the hover, click and camera handlers;
  - `PickList.tsx`, and `tapPixel` in `clickPick.ts`;
  - `WorkingCanvas.wiring.test.tsx`: the harness and SF14 to SF17;
  - `e2e/regression.mjs`: K6 case (v) and `doPan`.
- deck.gl's event and picking code and its gesture settings; the pointer, tap and pan code of mjolnir.js.

## Not read
- `HOVER-REPICK-PREREGISTRATION.md` itself. Its section 12 is cited as the code's comments give it.
- The human's ruling on K6 case (v). It is known only from the comment in `regression.mjs`.
- What a real browser sends when the list opens under a resting pointer. The table's line on it is an expectation.
- The worker's probe, its log and its throwaway edit.

## Files written
Only in `D:/wt-data/sf-am3-1223/w`: `release-edits.mjs` (builds and checks the pairs), `release-pairs.md`, `release-after.md` and a copy of `regression.mjs` in `src/`. No script gave a FAIL. I did not time the work against the 25 minutes.

Refusals: none.

---

*Custodian's filing note (2026-12-23): the reviewer's answer on item 3 of ADV-2026-12-23-12, as it arrived (14809 bytes, sha256 4910d19e2361b3fdf44cbb5f11e07cf27bc4f5ea1199ec9ee9b0a23473247ab3). The draft it read is on no branch. It adds to the narrow read of Amendment 3 filed the same day and takes no row of its own in the gate log. Its matter V1 went to the advisor.*
