DRAFT of amendment 4 (turn 2): 7 tests, 4 of them red before the code; stop proposed 1,790 lines, 37 files; open questions for the advisor: 2.
REPORT PATH: state/consults/2027-01-01-the-question-at-an-open-turn-2-second-amendment-draft-architect.md

### Amendment 4 (turn 2), 2027-01-01: where a following question stands, and how high, under turn 1's placing rule

*Class 1, post-result: written after both builds of turn 2 and all results of turn 1 were seen; it invalidates no prediction of section 3. Not class 9: `state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-84-the-question-at-an-open-its-placing-rule-redesigned.md`, item 7, which orders it, rules on this piece and is no standing rule. Item 8 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. Written before any code of it. No word that the user reads in the app changes.

**1. The rule** (section 2.1).
OLD: "**A question that follows while an answered block stands** (turn 2) takes its place: the same end, at least the same height, so that the pressed spot stays covered. Its buttons are off until the pointer has left the box of the pressed button or a key is pressed."
NEW: "**A question that follows while an answered block stands** (turn 2) stands where that one stood. It is placed from the same box, that of the button pressed before the answered question, as it was last read there, whatever has been pressed, scrolled or taken away since. Until its buttons are live it is also at least as high as the answered block was, within its greatest height. Its buttons are off until the pointer has left the box of the button that answered, or a key is pressed; until then a click on that spot presses nothing, whatever lies there. When window or panel change size, end and height are worked out anew from the same box."

Section 8, item 7.
OLD: "a following question that is live, or uncovers the pressed spot, before the pointer has left it."
NEW: "a following question that is live before the pointer has left the pressed spot (or a key is pressed), or that uncovers it before then with no change of the size of window or panel; a click on that spot that presses anything before then."

**2. The code, in `PanelQuestion.tsx` alone; the four points of the turn 1 build read.**
- (a) *Third argument.* It goes; main's `placeQuestion` with two arguments stays. `placedRef` also keeps the box last used, with the panel's top then. A follower takes that box with no element, so `pressedSpan` answers by its last two lines.
- (b) *Least height.* It is kept in `off`, beside the spot, and drawn only while `offSpot` is not null, as the lesser of it and `place.maxHeight`. It is not kept in `place`: `read` replaces that at the observer's first report.
- (c) *Size change while the buttons are off.* End and height are worked out anew. The spot can then lie open (a block at the bottom in a higher window, or another end). So the effect that turns the buttons off also stops, on the document, every click inside the spot; the block's own stop stays.
- (d) *A pressed button that is gone.* A follower asks nothing of the button. The first question uses main's rule: the old box under the panel's top.
- (e) *Going live moves no button.* At the bottom end the block shrinks from above, and its content would drop while the pointer is on its way. There the content lies at the block's lower edge (`justifyContent: "flex-end"`, inline); at the top end nothing is set.

**3. Tests, written before the code.** "Merged" is main's `onPointerDown`, `pressedSpan`, `read` and `placeQuestion`, with turn 2's follower lines less the third argument. Readings are end, greatest height, least height.

| Test | Holds | Merged | Mutation and its reading |
|---|---|---|---|
| Q14 as built, no assertion changed | the button has moved to 300 to 320 meanwhile: top | **red**: bottom | the follower reads the button's box now: bottom |
| Q14, second case: another button pressed while the first question stands | `low`, question, press `high`, answer, follower: top, 528 | **red**: bottom, 597 | placed from the last press: bottom, 597 |
| Q14, third case: least height only while off | 212; 212 after a `resize` that changes nothing; none once the pointer has left the spot | **red**: none after the `resize` | (a) kept in `place`: none after the `resize`; (b) kept when live: 212 at the end |
| Q22: size change while off | panel 40 to 500, button 90 to 115, block 242 high, spot 440 to 460: bottom, 377, 242, content at the lower edge. Panel to 300: 177, 177. Panel to 720: 597, 242; a click at 450 on a panel button does nothing, buttons off. Pointer leaves: live, no least height | **red**: no least height after the first change | (a) not capped: 242 at 300; (b) no stop on the document: the panel button is pressed once; (c) no `justifyContent`: empty |
| Q23: the button is gone | `low` removed under the first question, `resize`: top, 528; follower: top, 528; panel ends at 432: top, 384 | green, closes a gap | `pressedSpan` always reads the box now: bottom, 672 |
| P11: a press inside the block changes nothing (from turn 1) | `low`, question, press in the block, Keep, pointer leaves, new question: top, 528 | green, closes a gap | the early return for the block in `onPointerDown` gone: bottom, 672 |
| Q21, `App.openOverChanges.test.tsx`: S6 beside a standing question | a panel run cancelled but not settled; the list's Recover asks; the panel's second pick returns: the question stands, no note, no further open | green, closes a gap | the note is set whatever stands: the question is gone |

Q14's two new cases are tests of their own.

**4. Amendment 2's stop** on size and end. One thing is excepted: a follower's height may fall, once, when its buttons come alive. Its end and its greatest height do not change then, and no button of it moves. A follower is a new question, so its own height at its coming is no change in the sense of the stop. The rest holds, for a follower too.

**5. Two owed cases.** The dismissed re-link picker: Q20, second half, covers it. S6 beside a standing question: nothing covered it; Q21 does.

**6. Main is taken in** by a merge, before any code of this amendment.
- In `PanelQuestion.tsx`, `placeQuestion.ts`, their tests and this form, main's lines stand where both changed them.
- Limitations: the branch's copy of turn 1's item goes. S10 takes the next free number at the merge, and both references to it (S7 in item 76, S8 in item 113) follow it. In item 76, S7 replaces main's bullet whose sentence ends "and does not ask about them."; main's later bullets stay. S9 goes into item 89.
- Walkthrough: turn 2's part takes the next free letter at the merge. Its row takes AR1's words, ruled by ADV-2026-12-31-84 item 5, for where the question stands and for what is done in the window.
- Files of both turns: `App.tsx`, `AdmissionPanel.tsx`, `PanelQuestion.tsx` and its test, `surfaceRegistry.ts`, `App.selection.test.tsx`, `open-over-changes.mjs`, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`.
- The suite: E9a and E9b run first, since they need exactly one entry. `withApp` waits for at least its count of entries; E1 checks its own count. E8 gets two cells: Open (bottom end; the follower's buttons stand at the same place before and after they go live), and the first Recover at 200 px (top end; the least height covers the spot).

**7. Evidence, at one new head.** `npm run typecheck`; the whole unit run; `verify-cites`; the mutations of item 3, and again every recorded mutation in `PanelQuestion.tsx` or `placeQuestion.ts` (P3, P5 to P9, Q14, Q19 among them). Other mutation logs stand unless the merge changed their line. `open-over-changes.mjs` whole, with the mutated runs of section 4 for E3 to E8; every suite in the app's window once (section 9). E1, E2, E9a and E9b run again: the placing, the click and the leaving of the block in `PanelQuestion.tsx`, and `confirmOpen` in `App.tsx`, all change. CI green, its commit named. T-R6: if it is red at the usual limit in the full run on the final candidate, turn 2 goes to no gate and the matter goes to the advisor (ADV-2026-12-31-48 item 2); neither limit nor test is changed.

**8. Size.** Section 7 is not edited. 1,586 lines and 37 files stand. This adds about 18 in `PanelQuestion.tsx`, 88 in its test, 22 in `App.openOverChanges.test.tsx`, 17 in the suite and 3 in its README: about 1,734, no new file. 1,660 cannot hold it. Stop: **1,790 lines added plus removed, 37 files**, ruled before any code. A class 8 record gives the final figure.

**9. Gates and stops.** The reviewer and an architect who did not write this read it narrowly; then the build; then both build gates, each asked in so many words what ADV-2026-12-31-43 item 4 and ADV-2026-12-31-48 items 3 and 4 order. Four gates of this piece ended FAIL; by ADV-2026-12-31-87 one more without a pass, in this turn too, stops it and it goes to the human. The stops of section 5 and of amendments 1 and 2 stand, the last as item 4 says. Added: a test of item 3 that is not red, or not green, on the merged code as named; a line past the stop or a 38th file; E8's Recover cell leaves the spot open.

**10. Wrong if**, with no change of the size of window or panel, a follower stands at another end than the question it follows, or if any click on the pressed spot presses something before the pointer has left it or a key is pressed.
The human's three rules (the question shows no count; no control lies in the scrolling text; nothing sets the map's centre or scale): changes nothing. docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing. No dependency, no ADR, no line of `styles.css`, `look.css`, kernel, engine or `protocol/`.

---

**FINDINGS** (all by reading)
1. **The page is wrong in one case.** It says the end stays the same when the follower is placed from the answered question's press. That fails if the button's box is read again after the panel was scrolled or its content moved. Q14 as built shows it. Cure: carry the box, not the button.
2. **The page's second change has a side effect it does not name.** At the bottom end, dropping the least height moves a shorter follower's buttons down just as the pointer leaves the spot. A tap with no move before it could miss its button. Item 2 (e) cures it.
3. **The suite would fail in a whole run.** `withApp` waits for an exact count of enabled Recovers, and earlier cells leave more entries than E8 expects.
4. **Two references would go wrong without a conflict.** The branch's two "item 131" would point to another item of main's list.
5. **Focus, left as it is.** After an answer by pointer, `heldRef` becomes the page's body when the follower comes, so Escape there gives the focus to the map. Both gates should know it.
6. **Touch.** A second tap on the same spot presses nothing until a tap elsewhere or a key. A tap on the other button works: its `pointerdown` ends the off state first.
7. **S1 to S10:** none found untrue. S10's "after the open has begun" stays for the gates (ADV-2026-12-31-48 item 3).

**The rule, case by case.** "New" marks a line of this amendment; the others stand in main or turn 2 today.

| Case | The follower | Decided by |
|---|---|---|
| another panel button pressed while the first question stands | same place | new: the box in `placedRef`, not `lastPressRef.current` |
| press on ground, text or scroll bar | same place | `if (control === null) return;` and the box in `placedRef` |
| press outside the panel, or a key, while the first question stands | same place | both clear only `lastPressRef.current` |
| panel scrolled, button moved, out of view or gone | same place | new: no element; `pressedSpan`'s last two lines |
| no press held | bottom, whole panel, for both | `placeQuestion` with `pressed === null` |
| observer's first report; a scroll bar comes or goes | same place, least height kept | `read`; new: least height drawn from `offSpot` |
| window lower while off | worked out anew, least height capped | `read`; new: the lesser of the two |
| window higher while off | a bottom block moves down; a click on the open spot presses nothing | `read`; new: click stop on the document |
| Layers made narrower by splitter or key | live; end and greatest height unchanged | `left` or `key` ends it; `placeQuestion` reads no width |
| pointer leaves the spot, still in the block | live; end kept, least height gone, buttons unmoved | `if (!within(offSpot, event)) setOff(null)`; new: `justifyContent` |
| key while off | the same | `key` in the same effect |
| pointer leaves the spot, not the block, before the follower comes | same place, live at once, no least height | `within(followed.spot, pointerRef.current)` |
| pointer leaves the block before the follower comes | no follower: a new question from the last press | `away`, then `gone` sets `answeredRef.current = null` |
| answered by keyboard | the same | `byPointer` is false, `answeredRef.current` null |
| pointer never leaves | buttons stay off; Tab or Escape works | `within`; `key`; the block's `onKeyDown` |
| second and third question in a row | same box handed on; the spot is the newest answering button's | `placedRef`; `onClickCapture` |

**QUESTIONS FOR THE ADVISOR**
1. Is the stop 1,790 lines and 37 files? It is needed before any code. Turn 1's estimates ran about 40 % short, hence the margin.
2. Are the two steps beyond the page taken: the click stop on the document (2 (c)) and the content at the lower edge (2 (e))? I recommend both. Without the first, a window made higher while the buttons are off lets a second click reach a panel button. Without the second, finding 2 stands. If either is refused, its assertion and mutation in Q22 go with it, and for the first also the words "whatever lies there" and the last clause of the new section 8 item 7.

**NOT CHECKED**
- Nothing was run. Every reading in the test table is arithmetic from the boxes, and the line figures are estimates.
- The merge was not made; its conflicts are read from both checkouts. The other open branch was not read.
- The app itself, macOS and Linux.
- The S6 note when it follows an answer and the user clicks the same spot again and again. The note goes at the first `pointerdown`, and the off state with it, so a later click may reach what lies under it. The rule is written for questions, not for the note.
- Whether the cause of T-R6's time is known by now.
- The amendment is longer than the 7,000 characters aimed at, and the part beside it than 2,500: the test table and the case table make the difference.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
