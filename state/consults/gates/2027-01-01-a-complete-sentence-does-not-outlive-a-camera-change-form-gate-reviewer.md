VERDICT: PASS WITH NOTES — the change of section 3 does what the form says when tried, no present test goes red, and no finding blocks; seven rows of section 4, two rules of the suite and three sentences need the words below.

Head read: detached @ 7593fcc07 (D:/wt/gate-log4-r). Form: 21133 bytes, sha256 begins 87c4e7e024452e76.
REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-form-gate-reviewer.md

**ANSWERS**

1. Every row of 2.1 holds. All routes that report pass through `reportViewport` to `onViewportChanged`; the others come by `viewShown`, which judges at once. No way of moving the view is missing. The release of the button reports once more and prints one more view-state line (finding 6).

2. None found that calls ground whole that is not.
   - Evicted or replaced: test 3 reads the live marks, and an eviction happens only at an ingest or a plan, each followed by a judgement.
   - Cut by the budget, or ended short: not whole.
   - Level: fixed for the session, so a zoom does not change it.
   - Empty tile: marked when it ends, whole, rightly.
   - No box column: the complete sentence never stands there.
   - First look beside tiles of a plan: test 2 asks that the look delivered everything and no row was let go.
   - View past the tile bound: not whole, but only because the kind of the list is asked. Absurdly far out the list is empty, and "every tile of it is whole" is then true. No row tests that (finding 5).
   - The other way: the line can blink over ground that holds no feature but was never asked for. That is right: nobody knows yet.

3. No missed withdrawal found. The new record does go stale: after `relinquishFill`, `reissueUnrestricted` and a refused or failed first look it stays true while another sentence, or none, stands. Only `standingWithinBudgetComplete`, false by then, keeps that sentence. I saw it: with that second condition left out, a move took away "Filling stopped" and W2. So the pair is right, and the last sentence of 2.3 is not (finding 7).

4. Only the clearing branch of `emitResidencyStatus` reads it afterwards. Whole ground: the plan sends the complete sentence again. Ground to fill: the plan no longer sends its clearing event, for the line is already empty. Not-loaded, failed and over-budget sentences are sent as before.

5. No ordinary way found. A plan always ends in a judgement; a stop or a session's end removes the line; a change of filter cancels the wait and starts a new look in the same turn; a refused tile settles as not loaded. An exception thrown inside the plan would leave the line empty until the next move. I found nothing that throws there; today the untrue sentence would stay instead.

6. Tried, then taken back.
   - Base: C1, C5, C7 (growth), C9, C10, C12 red by assertion; C2, C3, C4, C6, C8, C11 green.
   - With the change: all of these green. C10 is green only when the first look reaches its row limit (finding 4).
   - Zoom to a far box: red at the base, green with the change.
   - The six files of 2.7: 209 tests pass. Ten more test files of `residency/`: 140 pass. None red.
   - What was tried is not the build. Afterwards HEAD is 7593fcc07e03fa0e1bab2a40ed28c79609f18630 and the status is empty.

7. Seen red: M1 (C1, C5, C7, C9, C12), M2 (C1, and C9 with two reports outside), M3 (C2, C3, C4), M4 (C3), M5 (C4), M6 (C5), M7 (C6), M8 (C8), M9 (C10), M10 (C1, C6, C9, C11). M2 is red only when neither record is cleared: with one of the two cleared every test stays green, rightly, since the other still holds. The 37 present tests of the refusal file stay green under M10, so C11 is needed. Rows to correct: findings 1 to 5.

8. Step A can be seen by order. Its VOID rule is right but not enough, and step D has none (finding 6). The parcel file holds 100,000 parcels and the first look takes at most 10,000, from a band in the south, so parcels lie outside the first view to the north. No run is missing, none is too many.

9. First clause true: a growth that is not reported is judged at once by `viewShown`. Second clause true with a limit: where features are too small on screen, a click is answered by a text and finds nothing, although all is loaded (finding 8). The visible words of items 7, 90, 126, 127 and 130 stay true.

10. Yes. ADV-2026-12-06-14 item 5 takes in the two status sentences of ADV-2026-12-06-08, and the first of them is the complete sentence. Item 6 sends a changed string to the human before the merge. ADV-2026-12-22-21 item 4 treated a piece that shows this sentence less often in the same way. The form with counted rows is later: not in those lists, but approved by the human through ADV-2026-12-28-13 item 1. So this piece goes to the human before its merge (finding 9).
   Read: ADV-2026-12-06-14 and its approval, -08, the message on string 15, the AC12 line of block iii, ADV-2026-12-22-21, -12-28-13, -12-31-81. Not found in the places I may read: the draft of Part AD. Not read whole: blocks ii and v, and the nineteen strings of AC10.

11. Enough. I count 12 files. My throwaway tests took about 150 lines, and the nearest suite, `unplaced-rows.mjs`, has about 230. No stop is missing. The stop on step D could stop the piece for nothing (finding 6).

12. (a) docs/09: `changes nothing`. (b) How the data plane admits a consumer, ADR-019 and ADR-020: `changes nothing`. (c) What the page may call: `changes nothing`.

**FINDINGS** (none blocks; all to be entered before the build)

**1. C1, C2, C3: what is counted.** Does not block. The plan at the end of each wait sends one complete event, so "one event in all" and "no event" cannot hold.

OLD:
```
before the wait ends; one event in all; complete again at rest | M1: the send is removed. M2: the record is not cleared, so each tick sends
```
NEW:
```
before the wait ends; one withdrawal in all; complete again at rest | M1: the send is removed. M2: neither record is cleared, so each tick sends
```
OLD:
```
Zoom in and a small pan inside the plan: no event, line stands throughout
```
NEW:
```
Zoom in and a small pan inside the plan: no event before the wait ends, no withdrawal at all, line stands throughout
```
OLD:
```
outside the last plan: no event |
```
NEW:
```
outside the last plan: no event before the wait ends, no withdrawal at all |
```

**2. C5 and C7: set-ups that can pass or fail for another reason.** Does not block. In C5 another tile that is not whole keeps the test green under M6. In C7 Zoom to layer goes back to the ground of the first look: in my trial all its tiles were still whole, and the line rightly stayed.

OLD:
```
Ground with a tile stopped by Cancel, which holds a row: the line goes |
```
NEW:
```
Ground with a tile stopped by Cancel, which holds a row, every other tile of that view being whole: the line goes |
```
OLD:
```
A reported growth and Zoom to layer, each beyond the plan: the line goes at once |
```
NEW:
```
A reported growth, and a fit that reports (Zoom to layer, or to a box), each onto ground of which a tile is not whole; the set-up asserts that its plan asks for a tile: the line goes at once |
```

**3. C9: one report outside proves nothing about M2, and the base does send an event.** Does not block.

OLD:
```
Out and back within one wait: one withdrawal, one complete at the plan, no request | M2 | Red: no event |
```
NEW:
```
Out, with at least two reports outside, and back within one wait: one withdrawal, one complete at the plan, no request | M2 | Red: the complete event alone, no withdrawal |
```

**4. C10 and C11: set-ups.** Does not block. With that file's usual look of two rows, test 2 rightly calls all ground whole and C10 is red at the head. C11 guards something only if a complete sentence stood before W2.

OLD:
```
The form with counted rows goes too |
```
NEW:
```
The form with counted rows goes too; the first look reaches its row limit, so that test 2 does not hold |
```
OLD:
```
W2 stands through the wait, the mark holds, the move asks again | M10: any standing sentence is taken away |
```
NEW:
```
After a complete sentence an Apply is refused: W2 stands through the wait, the mark holds, a move beyond the last plan asks again | M10: any standing sentence is taken away. M11: `standingWithinBudgetComplete` is not asked |
```

**5. The bound in test 3 has no test.** Does not block. In my trial it was red at the base, green with the change, and red when the kind of the list was not asked.

OLD:
```
| C12 | `App.viewShown.test.tsx` |
```
NEW:
```
| C13 | `candidateArmSession.viewShown.test.tsx` | A view past the tile bound, and one so far out that the list of tiles is empty: the line goes | M12: test 3 does not ask whether the list is complete | Red: the line stands |
| C12 | `App.viewShown.test.tsx` |
```
OLD:
```
- At the base C1, C5, C7, C9, C10 and C12 fail by assertion.
```
NEW:
```
- At the base C1, C5, C7, C9, C10, C12 and C13 fail by assertion.
```

**6. The suite: steps A and D.** Does not block. A button held for a picture ends the wait before the release, so A would always be VOID. A slow run of D changes its count without any fault.

OLD:
```
Step A is VOID if a tile request comes before the drag's last view-state line: the wait then ended inside the drag. Step C is VOID if its plan asks for a tile. One picture of A during the drag goes to the human.
```
NEW:
```
Step A starts with the complete sentence on the line and drags the map downwards, onto parcels in the north. The button is let go at once after the tenth step; that prints one more view-state line. Step A is VOID if a tile request comes before the drag's last view-state line (the wait then ended inside the drag), or if its plan asks for no tile. Step C is VOID if its plan asks for a tile. Step D is VOID if a tile request comes before its last view-state line. The picture for the human is taken in a drag of its own, which is not judged.
```
OLD:
```
- the head shows more changes of the line than the base in step D;
```
NEW:
```
- the head shows more changes of the line than the base in step D, where D is VOID in neither;
```

**7. Section 2.3, last sentence, is untrue at the design** (answer 3). Does not block: section 3 asks both records. A builder who trusts the sentence could drop one.

OLD:
```
What keeps them in the code is the new record of section 3: it is true only while a complete sentence stands.
```
NEW:
```
What keeps them in the code is both records together. The new record alone is not enough: after a Cancel, a new first look or a refused one it can still be true from the sentence before, and then `standingWithinBudgetComplete` is false. The comment at the new record says so.
```

**8. The proposed comment of item 130** (answer 9). Does not block. The words are the advisor's to rule.

OLD:
```
while it stands, a click finds what is loaded, save for what item 90 says.
```
NEW:
```
while it stands, a click does not miss a feature for not being loaded yet, save for what item 90 says.
```

**9. The sitting** (answer 10). Does not block.

OLD:
```
- Whether an empty line in that moment is good, or words are wanted.
```
NEW:
```
- Whether an empty line in that moment is good, or words are wanted.

The piece goes to the human before its merge: the complete sentence is one of the strings of the sitting (ADV-2026-12-06-14 items 5 and 6), and it now shows less often.
```

**NOT CHECKED**
The app itself, the suites, a build, the shell's whole test suite, and what a screen reader says. C6 was tried for the not-loaded, failed and stopped sentences, not for the over-budget one. In C7 no fit by Zoom to layer onto ground that is not whole was tried; a fit to a far box was, by the same function.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
