A SETTLE ARMED AT A RELEASE: harms the open list no; a drag, a box or a lasso no; a choice in the list or the click's answer no
REPORT PATH: state/consults/gates/2026-12-23-several-features-amendment-3-a-settle-armed-at-a-release-architect.md
`cut/several-features-under-the-pointer @ 16a68645f1093fa3bac778fc93a03264796e2878` and the uncommitted Amendment 3. By reading only; every outcome is a prediction.

**Verdict: the rule is safe and the code need not change. Two pairs need new words before the commit: R1, and R5 (Evidence).**

**What the reviewer's report has the wrong way round.** The settle runs before the click's answer, not after it. In deck's `RECOGNIZERS`, `click` waits for `dblclick` to fail. `TapRecognizer.process` therefore emits it 300 ms after the release (`interval`), while `HOVER_REPICK_SETTLE_MS` is 120. This makes the list safer, but it makes R5 untrue.

**1. The open list.** In ordinary use the look is over before `openList` runs. If it did come later, the settle only calls `emit` and `trace`. It calls no `closeList` and moves no focus. App's `setHover` renders again, but `choiceLine` is the same string, so the effect that closes the list does not run.

**2. A drag, a box, a lasso.** deck's `_onPanStart` already reports a view state, so `scheduleHoverRepick` takes its "cancel" branch. The press has then seen a camera change, and its release arms nothing. The tick deck sends at the end of the drag finds the stored pixel dropped.
- The shell has no box or lasso: a search of `src` finds none, and Select works by click.
- What exists today is a drag with the right button or a modifier key. The orthographic controller's `rotateStart` returns the same state, so the camera stays still and R1's three conditions arm.
- One look then follows at the release's pixel, where the pointer does rest, so the answer is true. A future box would end the same way, and its form must decide whether it wants that.

**3. A choice, or the click's answer.** A press on the list does not begin on the canvas, so it arms nothing. Enter has no release. `handleClickPick` never reads the hover. The click picks afresh in `resolveClickPick`, at the same `tapPixel`.

| Order of events | Result |
|---|---|
| move, press, release, settle, click, list | one look, then the list: right |
| click handled before the settle (tests only) | the readout changes, the list stays |
| release, new press within the settle time | `onPointerDown` cancels: right |
| release, wheel notch within the settle time | the timer restarts, one look at the last camera |
| double click | a look before the zoom and one after it, not one as reported; harmless |
| map dragged, release, last tick, wheel | nothing stored, no look: K6 case (v) holds |
| right-button or modifier drag, release | one look at the release's pixel, true |
| long press without a move | one look; deck sends no click |
| list open, press on the map | the list closes, then as a new click |
| session ended, release | `latchedHoverReadout` keeps the refusal |

**The wider rule, every release arms, would harm more:** the release of a choice in the list, or of any control over the map, would name a feature hidden beneath it. `isPointerOnCanvas` rejects only negative pixels, so a release past the right or bottom edge would also pass. After a drag its answer would be true, but K6 case (v) forbids it.

**R1 does not hold as worded.** Its conditions arm after a drag that leaves the camera still, while its list says that after "a drag" nothing is armed. Its "click" is also wider than deck's. Words for item 9:

~~~
9. `WorkingCanvas.tsx`, the release of a button. A press counts here as a click when it began on the canvas, was released on it by `pointerup`, and saw no camera change while the button was down. That is wider than the renderer's click: a long press, and a drag with the right button or a modifier key, which does not move the map, count too. The release of such a press stores the pixel of that `pointerup`, as `tapPixel` gives it, and arms the settle as a pointer's rest. It makes no pick and clears no answer. After every other release the stored pixel is dropped, as before, and nothing is armed: a drag that moved the map, a release off the canvas or on something that lies over it, a press that began elsewhere, a choice in the list among them, and a `pointercancel`.
~~~

**R5 (Evidence).** It says the look comes after the click's answer. The look falls inside the click's time, so its frame gap could be counted as the click's and trip stop G4. Words for the sentences R5 adds:

~~~
The look that a click's release arms runs before the click's answer, because the renderer waits for a second press before it reports a click. The click's longest gap is taken from the end of that look, which the development hook shows, to the frame that shows the answer.
~~~

**SF30** should call the renderer's click after the settle, which is the real order, and once before it. R2, R3, R4, R6, R7 and R8 stand.

**The clause "A hover answers when the pointer rests."** After a click it is true. After a drag of the map it is not, and that is ordinary use. A click made while the map is still moving (the zoom of a double click) also arms nothing; that belongs in the source comment.

**V1: I would take (a), the words change.** Way (b) reopens a case that rests on a ruling of the human for a gap main also has, and (c) leaves a sentence ordinary use shows untrue. Words, for the advisor to fence (not the human's wording):

~~~
A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag of the map it answers once the pointer has moved again.
~~~

Clause by clause: `onHover` arms (item 4); the release arms (item 9); the stored pixel is dropped until `onHover` captures again.

**Files read.** The release report, ruling 12 and the narrow read, whole; the form's Amendment 3. In the piece: `WorkingCanvas.tsx` and `App.tsx` in part; `PickList.tsx`, `clickPick.ts` and `pickResolution.ts`, whole; `pick.ts`, `styles.css`, `hoverRepickConstants.ts`, `e2e/regression.mjs` and `e2e/several-features.mjs` by search; ADR-028 Amendment 5. Also deck.gl's `deck.js`, `constants.js` and controllers, and mjolnir.js's pointer, move, tap and recogniser code.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's answer on item 3 of ADV-2026-12-23-12, as it arrived (6314 bytes, sha256 ec913e809f4ed986caacab9b3c74d337073ab5003adb36fbd0e85c606b518a98). The draft it read is on no branch. A consult by reading: it takes no row in the gate log. Its words for item 9 and for part F item 5 differ from the reviewer's and went to the advisor with the sentence of the fence.*
