VERDICT: FAIL - the question block's place, form gate, reviewer: the guarantee of 2.1 broken outside its table where a second button is pressed while a question stands and another question follows the answer; an exception missing that one, and the change of ends at a new window height; the recorded changes fair yes; an open's question names what was pressed not for Recover in the start's list, either kind; blocking findings 3, of them wording alone 2; posture (a) changes nothing (b) changes nothing (c) changes nothing
Read at 93725078d (the sketch), on base 4799a5dfd; form.md and the order had the hashes told.

The cure itself held in everything I ran. What fails is what the form says of it in two table rows, and a trial order that cannot be followed. Exact words for all three stand below. None is the human's wording.

**1. The guarantee.** Seen, by my own test over the real `StudioLayout` and `PanelQuestion`, boxes given: 15,984 cases. Panels 155 to 900 px high; widths 200, 260, 360; presses from half above the panel to its foot; the button moved 0 to 400 px up or down, before the question or after it, then report, `resize`, report. Nearer than 8 px: 0. End or greatest height changed: 0. A button over the press: 0. Keep lost under the pointer: 0. Not counted: 72 at 155 px high and 200 wide, where the buttons do not fit. The same test under L, in six panels (4,320 cases): 1,460 nearer than 8 px, 218 hits, 568 times Keep lost. So it can fail. Block and button heights are my model, from the app's runs.
Outside that sweep: findings 1 and 2.

**2. The table of exceptions.** Not whole.
- Missing, seen: the later press (finding 2); the change of ends (finding 1).
- Half out of sight, head or foot: holds, seen.
- Right or middle button: counts as the press; harmless. Right seen, middle by reading.
- Begun on a button and let go elsewhere: the place is held; seen, harmless.
- Layers closed and opened, and a key after: same place, seen.
- Pen: as a mouse where it hovers, else as touch. By reading.
- Page zoom or another screen scale: the stored box is then at the wrong place; my 125 % model covered it. The window settings ask for no zoom. Not tried in the app. In the pair of finding 1.
- A click with neither pointer nor key (an assistive tool): placed from the press before it, seen. As today, outside the guarantee.

**3. The stale press.** Not worse than today where it can occur, by reading. Each question comes from a press in Layers, which renews the place, from a key or a press elsewhere, which forgets it, or from a picker's return. There the place is that of the button that led to the picker.

**4. The recorded changes.** Each anchor I used stands once. Seen by me: T-8, T-9 and T-11 red for the reason told; the first case of Q14 red at the same end; P9 and Q23 red with the readings told; T-2, T-3, T-4 and T-6 red with the readings told, under L with the Q14 change beside it. From the sheet and the five alone: T-1 at 205, T-5, T-7 under its own change, T-10, L2. L is a fair stand-in for T-1 to T-6: the button stays on the page and in view, and the panel's top does not move.

**5. Predictions.** All short ones run.
- The second case of Q14 when placed from the last press: bottom, 597 px. Borne out; Q24 and its second case turn red too.
- P6 is red under the change of T-8, and the second case of Q14 under that of T-9. Borne out.
- P9's first recorded change: red at the lower window, bottom 66 px for top 285. Borne out.
- P9 no longer holds the observer: green under that change; T-11 alone is red. Borne out.

**6. A click by key.** Untouched: Enter or Space answers the focused button. By reading. The form does not say so (finding 7).

**7. An open's question.** By reading each string.

| Pressed | About changes | About an export |
|---|---|---|
| Open, Open project | yes: an open, new data | yes: this open |
| choice of a data file; the two answers on a copied project; declaration of CRS or identity; row position | an open, not which step | the same |
| Recover in the start's list | **no** | **no** |

For Recover, no word says recover, entry or record. The second button says "Open anyway", or that the export is cancelled. **This goes to the advisor before the build, by ADV-2027-01-01-93 item 8.** It does not block the form, which says it openly: the strings are today's, and both kinds tell what is lost. The Discard's question names its entry.

**8. The price.** No harm of weight is missing. The second click can also meet another control of the panel: the tester's step C met the admission panel (finding 8).

**9. Comments.** C1, C3 to C7 are true at the sketch. C2 is too narrow (finding 5). The two pairs for items 76 and 136 are rightly named. What a user reads in 76, 134 and 136 stays true. The removal of a coming sentence on Keep goes too far (finding 4).

**10. Accepted forms.** The list misses Form D, section 2.9, item 5 (finding 6).

**11. The trials.** R1 to R5 cannot be made as told (finding 3); R6 can. An element put in by the test tool proves that the block stays under a real layout and a real report. It does not prove that the product moves the list so, and the form says that.

**12. Sizes, stops, block on sight.** The sum and the ceiling are believable: seven lines of code, six files. Each stop and line can be met.

**13. Standing tests.** Seen: `src/layout`, 9 files, 107 of 107 green. `PanelQuestion`, `App.recover`, `App.openOverChanges` and `RecoveryOffer` tests: 89 of 89. Type check 0. Only P9 needed its edit. L turns nothing red in `App.openOverChanges` and `RecoveryOffer`.

**14. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

**15. For the trial of sketches.** Three blocking findings. The sheet had shown one, unread: T-9's own set-up is finding 2. The run of five had shown none. Finding 1 was in the standing test P9 and in the suite's E9a, and no sheet says so. Finding 3 needed a reading beside the tester's run. What a run could still show: after the cure, a window 20 or 29 px lower puts Discard under a pointer on Keep.

## Blocking

**1. Correctness, wording alone: the row on the window's height.** It tells only that a bottom question goes with its end. Seen: the question changes ends, top to bottom in a higher window and bottom to top in a lower one (P9, and the tester's run at 200 px). Seen in my test, panels 260 and 680 high, bottom end: 20 and 29 px lower put the other button under a pointer on Keep; at the top end, up to 60 px either way, Keep stayed.
OLD: `| the window changes its height | A question at the bottom end goes with that end, and another of its buttons can come under a pointer that rests on the block. It stays clear of the place of the press |`
NEW: `| the window changes its height | The question can change ends, and one at the bottom end goes with that end. Another of its buttons can then come under a pointer that rests on the block: in a page test at this form's gate, a window 20 or 29 px lower brought the second button under a pointer on Keep. It stays clear of the place of the press. A page zoom or another scale of the screen moves that place itself: not covered, and not tried in the app |`
Clauses: ends and height, `placeQuestion` called by `read` at `resize`; bottom end, `align-self: end`; zoom, `box` is kept in page pixels.

**2. Correctness, wording alone: a case in which the guarantee is untrue.** Press a button, a question stands; press another button that brings none; answer by pointer; the next question is placed from the first press. Seen: it covered the later press whole. T-9 asserts this placing. Ordinary use reaches it (changes, then export; by reading). It is harmless and as today, but the sentence of 2.1 is then false and no row says so.
OLD: `| a question that replaces an unanswered one |`
NEW, two lines:
`| a button pressed in Layers while a question stands, when that press brings no question | Nothing is placed from it. A question that follows an answer by pointer stands where the answered one stood (T-9) and can cover the later press. Its buttons are off while the pointer rests on the button that answered, as today |`
`| a question that replaces an unanswered one |`
Clauses: `placedRef.current?.used` for a follower; `off` and `offSpot` for the buttons.

**3. Evidence: R1 to R5 name an event that the run did not find in that form.** No event by itself did the Keep fault, so the order falls between its two cases. The acts that did it take the pointer off Keep and change the window's height, which 2.1 excepts. In the ordinary window the wheel moved nothing, so R1 would not count. R5 cannot use an open in flight: `panelHolds` disables Recover.
OLD: `The list is moved by the event that the tester's earlier run found. If it found none, the test tool puts an element above the list, high enough to bring its scroll bar, and the report says that this is no event of the product.`
NEW: `The list is moved as the tester's run of the click on Keep moved it. R1 and R3: an open begun before the press is refused while the question stands. R2: the wheel over the part of the list still in sight, 29 px, the pointer back on Keep, then the window 1 px higher. R4: the window 40 px higher. R5: the test tool puts an element above the list, high enough to bring its scroll bar, since Recover is disabled while an open of the panel runs; the report says that this is no event of the product. R2 and R4 change the window's height: they count when the question stands at the top end, and its end and greatest height must then stay.`
OLD: `press a Discard, pointer to Keep, the list moves, click without moving: both record folders stand`
NEW: `press a Discard, the pointer rests on Keep when the report comes, click without moving: both record folders stand`
R2's case ran in my model: press at the foot of a 260 px panel, list up 29, window 1 higher: top, 203 px before and after, Keep still under the pointer.

## Not blocking, to fix before the merge (Documentation)

**4. The sentence on Keep in item 136.** The fault stays in one case after the cure: a bottom question and a lower window (finding 1). Taking the whole sentence out would hide it. The advisor says whether item 136 keeps a clause on it.
OLD: `the build takes out that sentence and the words on it in the comment, by a pair`
NEW: `the build takes out what this piece makes untrue in that sentence and in the words on it in the comment, by a pair`

**5. C2.** A Recover of the start's list and a declaration replace a question with no picker (`confirmOpen`).
OLD: `"when a picker returns or a Discard of the recovery list is pressed"`
NEW: `"when another open is asked for or a Discard of the recovery list is pressed"`

**6. Section 2.3.**
OLD: `and for Form D, section 2.6, and Amendment 1, item 4.`
NEW: `and for Form D, sections 2.6 and 2.9, item 5, and Amendment 1, item 4.`

**7. Keys.**
OLD: `and Escape keeps, as today.`
NEW: `and Escape keeps, as today. Enter or Space on a focused button of the question answers it; this piece changes nothing of that.`

**8. The second click.**
OLD: `or a Recover, which acts as a Recover. That is so today`
NEW: `a Recover, which acts as a Recover; or another control of the panel. That is so today`

**9. Section 0 beside the tester's run.** The grade's second row now applies, and the advisor rules it.
OLD: `**Nothing of this was seen in the app's window.** All boxes were given by a test.`
NEW: `**Nothing of the cure was seen in the app's window.** All boxes were given by a test. Both faults of today were seen there after this form was drafted, in a panel 260 px high: a click on Keep answered Discard in 15 of 15 trials, after the user's own wheel and a change of the window's height; a second click answered Discard in 2 of 5, three in that panel and two in the ordinary window. No event without the user's act was found to do the first.`

**10. Two predictions are now seen.**
OLD: `**Prediction:** bottom, 597 px, as its comment says.`
NEW: `Seen at this form's gate: bottom, 597 px, as its comment says.`
OLD: `turn red under the same changes, by reading.`
NEW: `turn red under the same changes, seen at this form's gate.`

Each OLD stands once in form.md, counted by script.

**Not established:** anything in the app; real boxes of an open's question; whether the window lets a user zoom; touch, pen, a screen reader, macOS, Linux; the whole unit run; what answer 4 takes from the sheet alone. I needed no place beyond those named.

The sketch is at its head, status empty; my test file is out of it. A copy of its first version, the scripts and the result files lie in D:/wt-data/sketch-question-0101/gate/r. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
