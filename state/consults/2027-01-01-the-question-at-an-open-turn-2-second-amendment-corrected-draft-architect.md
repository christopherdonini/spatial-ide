CHANGED
- Item 1: the spot stays dead when the follower goes, and a question that takes its place stands there with its buttons off. Trial differences 2 and 3, decided (a), one change for both.
- Item 2 (f), new: the lines of that change. 2 (g), new: difference 6 and case e, third, decided (b), a limit.
- Item 3: Q24 new; Q23 says that the removed button's box is empty; two mutations named with two places each; readings from the trial.
- Item 5: why the note's case is not left as a limit. Item 7: P9's first mutation at its new place.
- Item 8: counts from the trial. Item 9: 1,790 is ruled. Item 10: says from when it holds, and covers the note.

Why (a), by reading at f23143c40:
- **A follower can be replaced with no press and no key that the page sees.** `handlePick`, `handleProjectPick` and `handleRelink` call `confirmOpen` after a picker returns. `binding_pick_file` and `binding_pick_project_folder` give the picker no parent window, so the page stays usable beside it. A picker that comes up over the spot and is answered with Enter sends the page nothing. `confirmOpen` then answers the standing question no and asks anew. A list's Recover cannot do it: it asks at its own press.
- **What the click can do.** On the new question it can be "Open anyway", and the filter is gone. Under the note it can be Discard: it stays enabled while a run of the panel holds the place, and `discard` removes the record with no question.
- **Age.** The replaced question is older than this amendment: turn 1's `PanelQuestion.tsx`, on main, has no off state, so every following question there is live at once. The note is turn 2's own; main has no S6.

AMENDMENT

### Amendment 4 (turn 2), 2027-01-01: where a following question stands, and how high, under turn 1's placing rule

*Class 1, post-result: written after both builds of turn 2 and all results of turn 1 were seen, and corrected once from a trial, `state/consults/2027-01-01-the-question-at-an-open-turn-2-second-amendment-trial-tester.md`; it invalidates no prediction of section 3. Not class 9: `state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-84-the-question-at-an-open-its-placing-rule-redesigned.md`, item 7, which orders it, rules on this piece and is no standing rule. Item 8 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. Written before any code of it on the branch. No word that the user reads in the app changes.

**1. The rule** (section 2.1).
OLD: "**A question that follows while an answered block stands** (turn 2) takes its place: the same end, at least the same height, so that the pressed spot stays covered. Its buttons are off until the pointer has left the box of the pressed button or a key is pressed."
NEW: "**A question that follows while an answered block stands** (turn 2) stands where that one stood. It is placed from the same box, that of the button pressed before the answered question, as it was last read there, whatever has been pressed, scrolled or taken away since. Until its buttons are live it is also at least as high as the answered block was, within its greatest height. Its buttons are off until the pointer has left the box of the button that answered, or a key is pressed; until then a click on that spot presses nothing, whatever lies there, also when that question has gone. A question that comes before then stands where that one stood, under the same rule. The note S6 counts as a question here. When window or panel change size, end and height are worked out anew from the same box."

Section 8, item 7.
OLD: "a following question that is live, or uncovers the pressed spot, before the pointer has left it."
NEW: "a following question that is live before the pointer has left the pressed spot (or a key is pressed), or that uncovers it before then with no change of the size of window or panel; a click on that spot that presses anything before then."

**2. The code, in `PanelQuestion.tsx` alone.** (a) to (d) answer the four points of the turn 1 build read.
- (a) *Third argument.* It goes; main's `placeQuestion` with two arguments stays. `placedRef` also keeps the box last used, with the panel's top then. A follower takes that box with no element, so `pressedSpan` answers by its last two lines.
- (b) *Least height.* It is kept in `off`, beside the spot, and drawn only while `off` is not null, as the lesser of it and `place.maxHeight`. It is not kept in `place`, which `read` replaces at the observer's first report.
- (c) *Size change while the buttons are off.* End and height are worked out anew, and the spot can then lie open. So the effect that turns the buttons off also stops, on the document, every click inside the spot; the block's own stop stays.
- (d) *A pressed button that is gone.* A follower asks nothing of the button. The first question uses main's rule: the old box under the panel's top.
- (e) *Going live moves no button.* At the bottom end the block shrinks from above, so its content lies at its lower edge (`justifyContent: "flex-end"`, inline); at the top end nothing is set.
- (f) *The off state belongs to the spot, not to one question.* `off` carries no question's number. It ends only when the page sees the pointer outside the spot, or a key:
```
const [off, setOff] = useState<Answer | null>(null);
const offSpot = off?.spot ?? null;
// a new question, in the placing effect
placedRef.current = { id, press: followed === null && off === null ? lastPressRef.current : (placedRef.current?.used ?? null), used: null };
read();
if (followed !== null) setOff(within(followed.spot, pointerRef.current) ? followed : null);
// the off effect: again for each question, since its buttons can be new elements
}, [offSpot, id]);
```
- (g) *Limit.* A click that a script or an assistive tool sends, with no pointer and no key before it, does not end the off state. So if Layers is closed that way, or such a click carries a position in the spot, a click on the spot still does nothing. The same holds for a second tap of a finger on the same spot. The user loses nothing by it: nothing is pressed, and a move or a tap outside the spot, or any key, ends it.

**3. Tests, written before the code.** "Merged" is main's `onPointerDown`, `pressedSpan`, `read` and `placeQuestion`, with turn 2's follower lines less the third argument. Readings are end, greatest height, least height. All but Q24 were read as named in the trial.

| Test | Holds | Merged | Mutation and its reading |
|---|---|---|---|
| Q14 as built, no assertion changed | the button has moved to 300 to 320 meanwhile: top | **red**: bottom | the follower reads the button's box now: bottom |
| Q14, second case: another button pressed while the first question stands | `low`, question, press `high`, answer, follower: top, 528 | **red**: bottom, 597 | placed from the last press: bottom, 597 |
| Q14, third case: least height only while off | 212; 212 after a `resize` that changes nothing; none once the pointer has left the spot | **red**: none after the `resize` | two places each: (a) kept in `place`: none after the `resize`; (b) kept when live: 212 at the end |
| Q22: size change while off | panel 40 to 500, button 90 to 115, block 242 high, spot 440 to 460: bottom, 377, 242, content at the lower edge. Panel to 300: 177, 177. Panel to 720: 597, 242; a click at 450 on a panel button does nothing, buttons off. Pointer leaves: live, no least height | **red**: no least height after the first change | (a) not capped: 242 at 300; (b) no stop on the document: pressed once; (c) no `justifyContent`: empty |
| Q23: the button is gone | `low` removed under the first question and its box empty, `resize`: top, 528; follower: top, 528; panel ends at 432: top, 384 | green, closes a gap | `pressedSpan` always reads the box now: bottom, 672 |
| Q24: a follower is replaced, then goes, the pointer unmoved | third question: top, 528, 212, buttons off, a click on the spot answers nothing. It goes: a click on the spot presses no panel button. After the pointer has left: pressed once | **red**: bottom, 597, none, live | (a) `off` cleared by a question that follows no answer: no least height, live; (b) that question placed from the last press: bottom, 597; (c) the off effect not run again: live; (d) the spot held only while a question stands: pressed once too early |
| P11: a press inside the block changes nothing (from turn 1) | `low`, question, press in the block, Keep, pointer leaves, new question: top, 528 | green, closes a gap | the early return for the block in `onPointerDown` gone: bottom, 672 |
| Q21, `App.openOverChanges.test.tsx`: S6 beside a standing question | a panel run cancelled but not settled; the list's Recover asks; the panel's second pick returns: the question stands, no note, no further open | green, closes a gap | the note is set whatever stands: the question is gone |

Q14's two new cases are tests of their own.

**4. Amendment 2's stop** on size and end. One thing is excepted: a follower's height may fall, once, when its buttons come alive. Its end and its greatest height do not change then, and no button of it moves. A follower is a new question, so its own height at its coming is no change in the sense of the stop. The rest holds, for a follower too.

**5. Owed cases.** The dismissed re-link picker: Q20, second half, covers it. S6 beside a standing question: Q21. S6 after an answer, and a follower replaced: Q24. These two are not left as limits, since a click there could open over changes or discard a record.

**6. Main is taken in** by a merge, before any code of this amendment.
- In `PanelQuestion.tsx`, `placeQuestion.ts`, their tests and this form, main's lines stand where both changed them.
- Limitations: the branch's copy of turn 1's item goes. S10 takes the next free number at the merge, and both references to it (S7 in item 76, S8 in item 113) follow it. In item 76, S7 replaces main's bullet whose sentence ends "and does not ask about them."; main's later bullets stay. S9 goes into item 89.
- Walkthrough: turn 2's part takes the next free letter at the merge. Its row takes AR1's words, ruled by ADV-2026-12-31-84 item 5, for where the question stands and for what is done in the window.
- Files of both turns: `App.tsx`, `AdmissionPanel.tsx`, `PanelQuestion.tsx` and its test, `surfaceRegistry.ts`, `App.selection.test.tsx`, `open-over-changes.mjs`, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`. No change of main's outside a conflict is dropped.
- The suite: E9a and E9b run first, since they need exactly one entry. `withApp` waits for at least its count of entries; E1 checks its own count. E8 gets two cells: Open (bottom end; the follower's buttons stand at the same place before and after they go live), and the first Recover at 200 px (top end; the least height covers the spot).

**7. Evidence, at one new head.** `npm run typecheck`; the whole unit run; `verify-cites`; the mutations of item 3, and again every recorded mutation in `PanelQuestion.tsx` or `placeQuestion.ts` (P3, P5 to P9, Q14, Q19 among them). P9's first mutation is written anew at the two listeners, since `read` now also places a new question. Other mutation logs stand unless the merge changed their line. `open-over-changes.mjs` whole, with the mutated runs of section 4 for E3 to E8; every suite in the app's window once (section 9). E1, E2, E9a and E9b run again: the placing, the click and the leaving of the block in `PanelQuestion.tsx`, and `confirmOpen` in `App.tsx`, all change. CI green, its commit named. T-R6: if it is red at the usual limit in the full run on the final candidate, turn 2 goes to no gate and the matter goes to the advisor (ADV-2026-12-31-48 item 2); neither limit nor test is changed.

**8. Size.** Section 7 is not edited. 1,586 lines and 37 files stand. By section 7's count, against main, the trial's code adds 29 in `PanelQuestion.tsx` (55 lines of its own diff), and its tests add 112. With 2 (f), Q24 and the mutation comments this is about 28 and 137; the suite adds about 17 and its README 3: about 1,771, no new file. The merge itself can move the 1,586. Stop: **1,790 lines added plus removed, 37 files**, ruled by ADV-2027-01-01-21 item 1 in place of 1,660. A class 8 record gives the final figure.

**9. Gates and stops.** The reviewer and an architect who did not write this read it narrowly; then the build; then both build gates, each asked in so many words what ADV-2026-12-31-43 item 4 and ADV-2026-12-31-48 items 3 and 4 order. Four gates of this piece ended FAIL; by ADV-2026-12-31-87 one more without a pass, in this turn too, stops it and it goes to the human. The stops of section 5 and of amendments 1 and 2 stand, the last as item 4 says. Added: a test of item 3 that is not red, or not green, on the merged code as named; a line past the stop or a 38th file; E8's Recover cell leaves the spot open.

**10. Wrong if**, once a question or the note has followed an answered block and with no change of the size of window or panel, it stands at another end than the question it follows, or if any click on the pressed spot presses something before the pointer has left it or a key is pressed.
The human's three rules (the question shows no count; no control lies in the scrolling text; nothing sets the map's centre or scale): changes nothing. docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing. No dependency, no ADR, no line of `styles.css`, `look.css`, kernel, engine or `protocol/`.

TO TRY AGAIN
1. In `PanelQuestion.tsx`, the lines of 2 (f) in place of: the `off` state; `offNow` and `offSpot`; the `placedRef.current = { id, press: …` line and the `setOff(followed …` line; `}, [offSpot]);`. In the style, `off === null ? undefined : Math.min(off.height, place.maxHeight)`.
2. In the test file's `Host`, `<OpenDuringExportAsk key={id} …`, so that each question's buttons are new elements, as in the app between its two kinds. Then Q24, on the merged code, with the lines, and under (a) to (d):
```
it("Q24: a follower replaced, then gone, before it is answered: the spot presses nothing until the pointer has left it", () => boxed(ANSWERED, () => {
  press(".low");
  ask(1);
  press(".high");
  at("click", ".open-during-export-keep", 650);
  ask(2);
  ask(3);
  expect([...placed(), least(), ...off()]).toEqual(["top", "528px", "212px", "true", "true"]);
  at("click", ".open-during-export-keep", 650);
  expect(keeps, "answers nothing").toBe(1);
  at("pointerdown", ".panel-question", 650);
  ask(null); // as S6 goes at a press
  let pressed = 0;
  q(".low").addEventListener("click", () => (pressed += 1));
  at("click", ".low", 650);
  expect(pressed, "the spot, the pointer unmoved").toBe(0);
  at("pointermove", ".low", 600);
  at("click", ".low", 650);
  expect(pressed, "the pointer had left").toBe(1);
}));
```
Mutations: (a) `setOff(followed !== null && within(followed.spot, pointerRef.current) ? followed : null);` with no `if`; (b) the press without `&& off === null`; (c) `[offSpot]` alone; (d) `const offSpot = question === null ? null : (off?.spot ?? null);`.
3. The cases by hand g and h. Expected: g 0 presses; h replaced 1 keep, buttons off; **h withdrawn 0, where the trial read 1**, and 1 after a move to 600; h closed by pointer or key 1; h closed by a bare click 0.
4. All tests under `layout/` and `App.openOverChanges.test.tsx`, the type check, and again the mutations of Q14 (all), Q22, P5, P9 and Q19 (a), whose lines or neighbours changed.

Not run by me: everything above is by reading, the picker case included. No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
