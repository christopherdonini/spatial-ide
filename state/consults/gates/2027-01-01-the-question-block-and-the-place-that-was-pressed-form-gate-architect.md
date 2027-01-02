VERDICT: PASS WITH NOTES - the question block's place, form gate, architect: the rule right; a case in which an unread click still answers which more: a question that comes after a picker; an open's question names what was pressed not for Recover in the start's list; the approval of ADR-006 firmer; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: the form at sha256 7e1453ca3ce25fdb76d57dc7c68294d8b8d58d19f02f2f7d505e0f684bffcdab; main at b3abb206. I ran nothing.

**ANSWERS**

1. **The rule is right.** The second click falls at the place, not at the button, so the place is what must stay clear.
   - Always at one end: covers every press made at that end.
   - A row of its own: moves the list.
   - Over the map: breaks Form O 2.1.
   - In the list's place: puts its buttons under the pointer and hides the entries.
   - Freezing end and height at the first drawing: also needs the press, and fails when the window changes.
   - No simpler rule without a held press holds. One nobody named: when no press is held, place the block from where the pointer was last seen (`pointerRef` exists). It would help the key case. It adds to the rule and does not replace it: a later piece.

2. **It is what a person needs for the double click and for resting on Keep.** It is not all they need, and section 1 says so. One case is missing from the table: after a picker the press is old and the pointer is elsewhere, so a button of the question can come under it. That is today's behaviour. Two rows are incomplete (F1).

3. **Right: firmer, and no class changes.** A click aimed at Keep no longer becomes Discard by a move of the list, and the question names its entry. Two limits:
   - a change of the window's height can still bring Discard under the pointer, as today;
   - for entries with equal words the user counts "Entry n of count", and the block can hide part of what he counts.

4. **The reason is sound, and editing neither form is right.** The list of places is short by four (F4). None is the human's wording: Form O 2.1 is the architect's, and the rule of its Amendment 2 is the advisor's (ADV-2026-12-31-84 item 2).

5. **By the form's quotes neither kind names the button or the entry.**
   - Open, Open project, a data file for a project: the user has just chosen it in a picker. Enough.
   - The copied project's answers, the declarations, the choice by row position: one open is under way. Enough.
   - **Recover in the start's list with more than one entry: not enough,** in both kinds. Once the block covers the entry, nothing says which session "go on" will open. **This goes to the advisor before the build.**
   - A word should carry it, not the design: the entry's place and own words, as `DiscardAsk` has them. `confirmOpen` gets only a token and a side, so that is another piece. I would not hold this build for it: after a press by key it is so today.

6. **As today after a key; a little more often after a pointer press.** A covered Discard asks anew and a covered Recover goes through `confirmOpen`, so nothing is lost unasked. docs/09 says nothing on it. I found no rule on keyboard or access in `docs`. Nothing is owed.

7. **`PanelQuestion` owns it:** `lastPressRef`, then `placedRef`. It ends at any key, at a press outside Layers, or at the next button pressed in Layers. It has no age limit. An old one only chooses end and height; it answers nothing. No rule is missing for safety; the case needs its row (F1).

8. **Yes, two truths, and it should go now** (F5).

9. Opening a tool: kept. Scrolling: kept, and better than today. Which records: kept for a Discard; for an open's question the form is silent on what it loses (F6). Two of the three rules are not in the human's words (F6).

10. **Each claim has a test that can fail, but for one:** Layers closed and opened again after the list has moved. P8 moves nothing. Add one step to it: move `low` while closed, same place on reopening; it is red under L, by reading. The 8 px are held by the exact heights. T-6, T-8 and T-9 may stay.

11. **Partly.** R2 and R4 can use acts that were red in the app on the old code: strong. R1's stated pass holds on the old code too (F2). A move by the tool proves the rule with real boxes and a real report, not that the product makes such a move. The form says so.

12. **Yes, in all three.** keep-run.md is the second row: only acts of the user. The grade is the advisor's. One sentence is now untrue (F3).

13. C1 to C7 are true against the code by reading, C3 subject to F5. No further sentence of items 76, 134 or 136 becomes untrue. Missing: the places of F4.

14. Ceiling: can be met, F1 to F7 included. One stop misses the very fault (F2). The block-on-sight lines can all be met.

15. Posture:
(a) docs/09: changes nothing. A box is placed otherwise; no grant, check or log changes.
(b) How the data plane admits a consumer: changes nothing. No stream or consumer is touched.
(c) What the page may call: changes nothing. No command and no permission is added.

16. **The sheet or the run of five had shown:** P9's changed expectation, T-7 red under L, Q14's first case, T-1's press point. All are in the form; none is a finding of mine. **keep-run.md showed** F3 and the change of end in F1. **Only a reading could find:** the other rows of F1, R1's weak pass and the stop's gap (F2), F4, F5, F6, F7, and answer 5.

**FINDINGS** (none blocks)

**F1. Correctness, wording alone: three cases of 2.1's table.** Evidence: the effect with `read` and `followed` in `PanelQuestion.tsx`; `placeQuestion`; `confirmOpen`; keep-run.md, window 40 taller at 200 px, top to bottom. It does not block: the guarantee speaks of the press a question is placed from, T-9 and 2.2 tell the follower's rule, and section 1 disclaims unread clicks.
OLD: `A question at the bottom end goes with that end, and another of its buttons can come under a pointer that rests on the block. It stays clear of the place of the press`
NEW: `End and height are worked out anew from the same place, as today. A question at the bottom end goes with that end, and a question can go to the other end. Another of its buttons, or a button of the list, can then come under a resting pointer. It stays clear of the place of the press`
OLD: `| touch | The last tap counts as the press. By reading, not tried |`
NEW: the same row, then these two:
`| a question that follows an answered one | It is placed from the press before the answered question, also when another button was pressed since, and can lie over that later place. Its buttons are off while the pointer is still on the button that answered, as today |`
`| a question that comes after a picker | It is placed from the press before the picker. Where the pointer is by then is not looked at, so a button of the question can come under it, as today. By reading |`

**F2. Evidence: R1 to R5 and the tester's stop.**
- (a) keep-run.md found no event for the ordinary window, and for the low one two acts of the user, the second a change of the window's size.
- (b) An element put above the list moves it down. Keep's fault needs it to move up under a block whose height is cut. So in R1 both folders would stand on the old code too. The changed end or height that section 5 names is what can fail.
- (c) In Keep's fault the click does land on the question's Discard. So the stop on a record that goes without such a click misses it, and section 5 excludes it because the window changed. A red R2 would stop nobody.

It does not block: the readings ordered already hold what is needed.
OLD: `The list is moved by the event that the tester's earlier run found. If it found none, the test tool puts an element above the list, high enough to bring its scroll bar, and the report says that this is no event of the product.`
NEW: `R2: the list is scrolled by wheel, 20 to 40 px, over the part of it that shows, the pointer goes back to Keep, and the window becomes 1 px taller: the acts of the tester's earlier run, in which the old code answered Discard. R4: the window becomes 40 px taller, as in that run's second-click trials. R1, R3 and R5: that run found no event for an ordinary window, so the test tool puts an element above the list, high enough to bring its scroll bar, and the report says that this is no event of the product. For these three the report works out, from the boxes read after the move, what placeQuestion gives for the button as it then stands. If that is the same end and the same height as at the press, the trial does not count: the old code would pass it too.`
OLD: `a record folder goes without a click on the question's Discard, or if R1 to R5 meet what section 5 calls wrong.`
NEW: `a trial of R1 to R5 ends otherwise than its row says, if a record folder goes that the tester did not mean to discard, or if R1 to R5 meet what section 5 calls wrong.`

**F3. Correctness, wording alone: section 0 is out of date.**
OLD: `- **Nothing of this was seen in the app's window.** All boxes were given by a test.`
NEW: `- **The cure was not seen in the app's window.** In the try and the sketch all boxes were given by a test. After this form was drafted both faults were seen in the app, with a panel 260 px high and by acts of the user alone. The second: 15 of 15 trials (the list scrolled by wheel, the pointer back on Keep, the window 1 px taller). The first: two of two trials with the window 40 px taller. No event without the user's act was found.`

**F4. Documentation, wording alone: 2.3 is short.** Evidence: Form O 2.1, the sentence after the claim; its Amendment 2 item 2, the rule itself; ADV-2026-12-31-84 item 2; ADV-2026-12-31-15 item 3.
OLD: `Neither form is edited.`
NEW: `It holds too for the sentence after that claim in Form O, section 2.1, on what a second click meets; for the rule at the head of Amendment 2, item 2; and for the rulings these rest on, ADV-2026-12-31-84 item 2 and ADV-2026-12-31-15 item 3. None of these is the human's wording. Neither form is edited.`

**F5. Architecture: `used` goes now.** Once the button is not read again, `used` is always `press` shifted to the panel's present top, and `pressedSpan` gives the same span from either. Described change:
- `placedRef` holds `id` and `press`; `read` stores nothing; a following question takes `placedRef.current?.press`.
- The comment at `placedRef` loses the box last used, and C3 its last sentence.
- 2.2 loses its point 4 and gets new line counts. Its "the rule for a question that follows" stays true in effect.
- Q14's first case takes L alone. Prediction, not seen: red at "the same end", bottom for top. T-9's change stays as written.

The sketch did not run this. If the advisor prefers the code that was run, one sentence at `placedRef` and a plan node will do.

**F6. Documentation, wording alone: the human's rules, section 5.** Evidence: the filed message of 2026-12-17, item 5.
OLD: `- *An operation says which records it will use:* no word changes, and a Discard's question names its entry beside its button.`
NEW: `- *An operation says which records it will use, and how many when that is known, beside its button:* no word changes. A Discard's question names its entry above its button. An open's question names none, and the block can now lie over the entry whose Recover was pressed (section 2.4).`
OLD: `*Scrolling changes no control that is not open:*`
NEW: `*Scrolling never changes a control that is not open:*`

**F7. Documentation, wording alone: 2.4 names only the harmless answer.**
OLD: `The user loses that sight and no data: Keep sends nothing.`
NEW: `The user loses that sight and no data by it: Keep sends nothing. If he goes on after a Recover, the question has not told him which entry opens.`

**WHAT I DID NOT ESTABLISH**
- **I left the list of places three times, and should not have.** Each was one search that you had not allowed: one over the style sheets under `frontends/shell/src`, and one in each of `OpenOverChangesAsk.tsx` and `OpenDuringExportAsk.tsx` in `src/feature`. They returned single lines: style rules, and labels and button texts that agreed with the form as far as they showed. No answer rests on them; answer 5 rests on the form's quotes.
- So the whole text of both open's questions is not checked by me. Place needed: `src/feature`.
- The height at which the two buttons no longer fit, and the stacking of the grid: place needed, the style sheets.
- That every open named in 2.4 reaches `confirmOpen`, and what the pickers do: place needed, `src/admission`.
- Walkthrough rows AR1 and AS1, and `e2e/README.md`: not looked at.
- Whether the human's own messages speak of this claim beyond what my searches of `state/directives` showed: the long ledgers were not read.
- No red or green of the sketch is confirmed by me. The reviewer runs them.

REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
