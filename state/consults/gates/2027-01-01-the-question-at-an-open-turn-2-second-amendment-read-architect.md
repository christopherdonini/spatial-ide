VERDICT: PASS WITH NOTES - the question at an open, turn 2, its next amendment before the commit, architect: one rule yes; cases left open 0; the stop on the document right yes; given up and not told 2; a change lost unasked no; a document or ADR owed none; blocking findings 0, of them wording alone 0; posture (a) nothing (b) nothing (c) nothing

Branch and commit: the amendment is uncommitted. I read it against turn 2 at 58114a101 and main at e65fe7d8. All of this is by reading. I ran nothing.

**1. The rule.** It is one rule. A question stands on the larger side beside the box it is placed from, and a follower inherits that box. The off state is a hold on top of this and not a second placing rule. This is the page's first change with one right correction: the page carries the press, and a press read again can change the end (Q14 as built). The box has one owner, `placedRef.current.used`, written only in `read`. A follower's own `press` stays as it came, so repeated size changes do not drift. A box out of view still gives about half the panel or more, never less.

**2. The table, every row as corrected.**
- *Another button pressed, or ground, text or scroll bar; a press outside or a key while the first stands; the button moved or gone:* same place. They hold.
- *No press held:* `used` is null, so the bottom for both. Holds.
- *Observer's first report, scroll bar:* same place, and the least height is drawn from `off`. Holds.
- *Window lower or higher:* worked out anew and capped; a click on the open spot is stopped. Holds.
- *Splitter or key:* live. Holds.
- *Pointer leaves the spot, or a key, while off:* live, no button moves. Holds.
- *Spot left before the follower comes:* live at once. Holds.
- *Block left, or answered by keyboard:* an ordinary new question. Holds.
- *Pointer never leaves:* off; Tab and Escape work. Holds.
- *Several in a row:* the box is handed on. Changed by 2 (f): a question that follows no answer, while the spot is still held, now takes it too. Holds.

Rows the table does not have:
- *Two size changes in a row:* Q22 is this case. I worked it out again: 377, then 177, then 597. Right.
- *Panel closed:* by pointer or key the answered block has gone, so an ordinary question comes and `StudioLayout` opens Layers. By a bare scripted click the hold lives on; the follower opens Layers and is placed once it is visible, off. Holds.
- *Another surface over it:* a click inside the spot is stopped there too. Nothing is pressed.
- *Keyboard answer, then the pointer onto the spot:* no answer is kept, so no hold, and the buttons are live. Right: no second click is under way.
- *Press begun on the spot, ended outside:* the move ends the hold before the release. It answers only if both ends lie in one follower's button that is larger than the spot. The pointer has then left, so the rule is kept.

**3. The two steps.**
- *The stop on the document* is right. It is one listener in an effect that already exists, it covers one box, and any move or key ends it. The other way would be to move or stretch the question, which the placing rule forbids. No principle of docs/01 is against it. It outlives its question only while the page has seen no leaving and no key.
- *The content at the lower edge* keeps the reach. In `look.css` the inner box may shrink, the text scrolls and the row of buttons does not shrink. At the greatest height the property therefore has no free room to act on. Below the known low-window limit it makes nothing worse.

**4. 2 (f).** The spot is the right owner: the danger is the place under the pointer, not a question's number. It can outlive its use in the cases you name, always towards "nothing is pressed".

| Given up | State |
|---|---|
| Spot open after a size change | cured by the stop |
| Script or assistive click | named in 2 (g) |
| Second tap of a finger | named in 2 (g) |
| Pointer goes straight out of the window, or a picker comes up under it, and it returns to the spot unseen | neither: F1 |
| Escape gives the focus to the map | neither: F2 |

I looked for a cure of the fourth row and advise against it. Ending the hold when the pointer leaves the page would also end it when a finger lifts, or when a picker opens under a still pointer. The second tap or click would then press.
None of these needs a sentence in the limitations list: nothing is lost, and a small move ends it.

**5. The trials.**
- Difference 1 is in Q23, 2 and 3 in 2 (f) and Q24, 5 in items 3 and 7. All rightly.
- Difference 4, the size, is taken in, but the second trial's figure is not: F3.
- Q24 shows the note's case by a stand-in: F4. The note itself was read only in the tester's case g, which is thrown away.
- Nothing is explained away. Case o (the Layers toggle swallowed) rests on mocked boxes. Its explanation is right: the toggle lies outside the grid area of Layers.
- One remark of the first trial is not in the amendment: a swallowed press is still remembered as the last pressed button. It only decides the end of a later question. Harmless.

**6. Item 4.** It is as narrow as it can be: one fall, at one moment, with end, greatest height and buttons held. The stop keeps its worth for a follower. A changed end, a second fall or a moved button still stops the build, and E8 looks at the buttons in the app.

**7. Merge and evidence.** The order is right: main, the tests, then the code. The third argument must already go in the merge commit, or it does not compile; item 3's "Merged" says so. One head is enough for both gates, since every run that rests on a changed line is made again. `KNOWN-LIMITATIONS.md` and the walkthrough lie outside docs/. No document of docs/ and no ADR is touched or owed.

**8. A change lost unasked: no.** A hidden question leaves the open waiting. A covered or held one answers nothing. The second click of a double click cannot reach "Open anyway". `confirmOpen` still reads the view again after each yes.
One case beside this amendment, older than it: a live question that nobody has answered is replaced when a picker returns, and the new one is live at once. To lose a change, a click already on its way would have to land in that moment, while the same user answers the picker. That is a matter of timing, for the source comment under AUTONOMY section 31. It does not block.

**9. For the question at a Discard.** It must know that:
- it uses the one `question` slot, with a new number for each question;
- after an answered question it inherits box, least height and dead spot, and sets no height of its own;
- its answers must act on `click`, since the stop hears nothing else;
- the case in 8 weighs more there, because a discarded record does not come back. Its form must say what happens when its question replaces a live one, or is replaced;
- F2 holds for it as well.

**10. The human's three rules and the posture.**
- No count in the question: changes nothing.
- No control in the scrolling text: changes nothing; the buttons stay in their own row.
- Nothing sets the map's centre or scale: changes nothing; F2 gives the map the focus only.
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

**FINDINGS.** None blocks. F3 should go to the advisor before the commit.

**F1. Item 2 (g): a leaving that the page does not see is not named, nor that a dead spot shows no sign once its question has gone.** Does not block: 2 (f) already says that the page must see it, and the error is always towards pressing nothing.
OLD:
```
The same holds for a second tap of a finger on the same spot.
```
NEW:
```
The same holds for a second tap of a finger on the same spot, and when the pointer goes from the spot straight out of the window, or a picker comes up under it, and it returns to the spot with no move seen outside it. Once the question has gone, nothing shows that the spot is still dead; the source comment says so.
```

**F2. Item 2: the focus after Escape at a follower is not told.** Does not block: nothing is lost. When the follower's buttons are new elements, the focused button is gone, `heldRef` takes the page's body, and `giveBack` falls to the map.
OLD:
```
nothing is pressed, and a move or a tap outside the spot, or any key, ends it.
```
NEW:
```
nothing is pressed, and a move or a tap outside the spot, or any key, ends it.
- (h) *Focus, left as it is.* After an answer by pointer, a follower of the other kind has new buttons, so the focus held before is no longer known: Escape there gives it to the map.
```

**F3. Item 8: the estimate counts the mutation comments, and the second trial shows that they are not in it.** Does not block: a passed stop goes to the advisor, not to a gate. The trial measured 28 and 135 with no such comment written. The test file gives each test two comment lines, so eight tests need about 16 more. 1,586 + 28 + 135 + 16 + 17 + 3 = 1,785, which leaves 5 lines before the merge moves anything. I advise asking for a higher stop now.
OLD:
```
With 2 (f), Q24 and the mutation comments this is about 28 and 137; the suite adds about 17 and its README 3: about 1,771, no new file.
```
NEW:
```
With 2 (f) and Q24 the second trial measured 28 and 135, with no mutation comments; these add about 16, two lines for each of eight tests. The suite adds about 17 and its README 3: about 1,785, no new file.
```

**F4. Item 5: Q24 shows the note's case by a stand-in.** Does not block: the note takes the same lines but for the focus.
OLD:
```
S6 after an answer, and a follower replaced: Q24.
```
NEW:
```
S6 after an answer, and a follower replaced: Q24, in which a question that goes stands for the note; but for the focus both take the same lines.
```

**NOT CHECKED**
- No test, build or app was run; the trials' readings are the tester's. Of these I worked out again only the numbers of Q14's second case, Q22, Q23 and Q24.
- The real order of events in the app's window, a finger, a picker over a still pointer, and real layout.
- The merge itself, and the 1,586 lines.
- Item 6's numbers of limitations and letters of the walkthrough.
- The cause of T-R6's time.
- The reviewer's checkout was not opened.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-second-amendment-read-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
