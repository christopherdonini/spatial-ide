VERDICT: PASS WITH NOTES - the question block and the place that was pressed, build gate, architect: one rule for the place yes; the price told where it is needed yes; in the way of the next piece nothing; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

cut branch of pull request 571 @ 7c003311ed143ef548ea0c11c316880e36268519 (the branch's name is not in my files). I read; I ran nothing.

**ANSWERS**

1. **Yes, one rule.** `placedRef` holds the press, `pressedSpan` shifts it by the panel's top, `placeQuestion` gives end and greatest height. The field `used` is gone, and no later reading of the button is left. `lastPressRef` beside `placedRef.press` is no second truth: one is the newest press, the other the press of the standing question. `off.height` is a least height, held under the greatest. One comment still speaks of the button where only its place is kept (D1).

2. **Told where the next builder looks:** the header of `PanelQuestion.tsx`, the comment at `discardQuestion`, form 2.1 and 2.4. **A fair price.** What it ends removed a record for good, in 15 of 15 and 2 of 2 trials. What it costs is the sight of a button whose question stands there, and Keep sends nothing.

3. **Orders the form did not name, by reading:**
   - *A report before the first place:* cannot come. The listeners are added after the first `read`, in the same layout effect, and a null `placedRef` returns. The observer's own first report reads the same press again.
   - *A change of size while an answered block stands:* `id` is then undefined, so nothing listens and the block keeps its old end and height. Its buttons are off. A follower is placed anew. Harmless, and as before.
   - *A report between press and release on a button of the question:* the window's size must have changed; form 2.1 has that row.
   - *A question replaced by another:* a new number, so the last press; but while the spot is off, the press of the one before (Q24).
   - *A key after the question is placed:* it forgets `lastPressRef` and not the standing question's press. The place stays. Right.

4. **Recorded in the new form's 2.3 and the code header, not where Form O's or Form D's reader would look.** That was decided, and is sound for append-only records. Two more places of Form O still say the old rule (D2). I found none in `docs`. Rows AR1 and AS1 stay true.

5. **It helps.** One press, nothing read later, and the last pointer place already kept. For its builder:
   - `onPointer` overwrites `pointerRef` in the capture phase, so the comparison with the point before belongs inside it.
   - `Answer` and its `spot` are named for the button that answered. The fifth way would put another button's box there.
   - T-5's rig fixes the panel's foot at 300, so it cannot show a lower panel.
   - That piece makes three texts untrue: the header's "live at once", the comment at `discardQuestion`, and item 136.

6. **No visible sentence of 76, 134 or 136 at this head says too much.** Two source comments do (D3).
   - The two sentences of pull request 569: the case of Keep stays true whole. "Where you pressed in the list" becomes too wide: after a press by pointer it is left only in a very low window (D4).

7. **A little worse after a press by pointer, the same after a key.** I hold no sentence owed now. The entry that opens is the one pressed, Keep loses nothing, and the node is placed. The form gives this to the reviewer.

8. **No claim says more than was shown.** No trial was inconclusive, and no prediction is told as seen. R1, R3 and R5 say that the move is no event of the product and that the old code's failure is worked out. The pull request's text is behind the facts and leaves out the second fault (D5).

9. **By the run's account:** the question lies at the bottom of Layers, over the entry whose Discard was pressed, and that button is not to be seen. The question still says which entry it means, above Keep and Discard. The empty space above the list is the test's own box, and the pointer is not drawn. The human should be told both with the picture.

10. **Stops.**
    - *Worker:* 1 met (5 files, 277 lines; 6 files with the limitations). 2 met. 3 met: P9's last alone; P8 gains a step. 4 met by the worker's table. 5 met.
    - *Tester:* none came. End and height are equal before and after in R1 to R5.
    - *On sight:* none of the five.
    - `verify-cites`, which section 6 orders, was not run (E1).

11. Posture:
(a) docs/09: changes nothing. An approval is asked as before; only its place on the page differs.
(b) How the data plane admits a consumer: changes nothing. No stream, ticket or origin is touched.
(c) What the page may call: changes nothing. No command, permission or new call.

**THE TWO LEADS**
- **R4, the second entry's Recover.** The design names it: form 2.4 says a second click meets what the list has there, a Recover among it. The row's claim holds, since no button of the question was met. It is better than before: the same click used to answer Discard. The user changed the window's size himself, the button was in plain sight, and a Recover over changes asks first. No document owes a word. The closing amendment should name it, since "no answer" alone hides that something acted.
- **R6.** Form 2.1's first row says it: the buttons run out of the block. Item 134 says that the buttons may not all be visible, and to make the window higher. By `look.css` nothing cuts the overhang, so a person sees Discard hang a little below the box, still a live button. It was 2 px from the place, so the 8 px do not hold there, as the row says. With a press nearer the middle of such a panel it would lie over the place: worked out from R6's boxes, not seen.

**FINDINGS** (none blocks; no wording here is the human's)

**E1. Evidence.** Form section 6 lists `verify-cites`. The worker says it was not run, and no job in ci.txt bears its name. Run it after the limitations pairs, before the merge.

**D1. Documentation, wording alone.** `PanelQuestion.tsx`, above the first effect.
OLD: `// The last pressed button: read on the panel, forgotten at a key or a press outside it.`
NEW: `// The place of the last press of a button in the panel: its box is read at the press alone, and forgotten at a key or a press outside the panel.`

**D2. Documentation.** Form O, Amendment 4, item 1 ("as it was last read there") and item 2 (a) and (d) tell the box last used and the button asked again. Point 4 of form 2.2 ended both, and 2.3 does not list them. Described change: the closing amendment names these places by item.

**D3. Documentation, wording alone: `KNOWN-LIMITATIONS.md`, source comments.** Evidence: `pressedSpan`, `placeQuestion`, T-1, R6.
Item 76, OLD: `DiscardAsk in frontends/shell/src/project/DiscardAsk.tsx. In a window so small that the question's text is cut, a list that moves down as its scroll bar comes can let the block grow over the pressed point (placeQuestion in frontends/shell/src/layout/placeQuestion.ts).`
NEW: `DiscardAsk in frontends/shell/src/project/DiscardAsk.tsx. In a window so low that the question's two buttons have no room beside the place of the press, they run out of the block and can lie over that place, whether the list moves or not; worked out from the boxes, not seen (placeQuestion in frontends/shell/src/layout/placeQuestion.ts).`
Item 136, OLD: `after a press with the pointer the question comes clear of the pressed Discard, and the click`
NEW: `after a press with the pointer the question comes clear of the place of that press, where its two buttons have room beside it, and can lie over the Discard itself if the list has moved, and the click`
Item 136, last sentence, OLD: `at a button of the question it replaced. In a window so small that the question's text is cut, a list that moves down as its scroll bar comes can let the block grow over the pressed point`
NEW: `at a button of the question it replaced. In a window so low that the question's two buttons have no room beside the place of the press, they run out of the block and can lie over that place, whether the list moves or not; worked out from the boxes, not seen`
If 569 is in first, its text stands between these two sentences. The anchor's first words are then `do not fit in one row.` in both OLD and NEW.

**D4. Correctness, wording alone: the sentence of pull request 569, once both are on main.** Not at this head, so it does not block here. Whichever goes second carries it. Checked against the report filed in the head and ADV-2027-01-02-05 item 4. It takes nothing from the case that ADV-2027-01-02-02 item 4 protects.
Visible, OLD: `can then lie where the button that keeps was, or where you pressed in the list.`
NEW: `can then lie where the button that keeps was, or, in a very low window, where you pressed in the list.`
- "Where the button that keeps was": a block at the bottom goes with the panel's edge. Seen before; `read` still does it.
- "In a very low window": only there do the buttons run out of the block. R6's boxes; over the place by arithmetic.

Comment, OLD: `and Discard where it was pressed in the list, in a low window made higher`
NEW: `and Discard where it was pressed in the list, in a low window made higher, which pull request 571 has ended: the block is placed from the press, and what is left of it is a window too low for the two buttons`

**D5. Documentation: the pull request's text, before it is marked ready.**
- "The run in the app's window and both build gates follow" is out of date.
- The first paragraph tells one fault. Add the second: `The second fault went with it: when the list had been scrolled and the window then changed its size, the block got lower under a pointer that rested on Keep, and the click answered Discard.`
- Say beside the picture that the test moved that list.

**WHAT I DID NOT ESTABLISH**
- Any test, change or trial: I read the worker's and the tester's accounts alone.
- The picture: it lies in the run's folder, beyond my order. Place needed: `run/shots`.
- Pull request 569's present text, and whether it has merged. I used the reviewer's pair and the ruling as filed in the head. Place needed: that branch.
- The human's own word on this price: not searched for.
- That the overhanging part of Discard is drawn and takes a click: by the style sheet, not seen.

REPORT PATH: state/consults/gates/2027-01-02-the-question-block-and-the-place-that-was-pressed-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
