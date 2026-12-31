THE WORDS OF BULLET 13, limitation 76: clauses untrue 2, clauses that say less than was measured 3; new bullet 880 characters; other bullets with an untrue clause 0; other places 0

By reading, at 910528854. The list, the panel and `recovery.rs` are unchanged there since the measured commit 088745ee7.

**1. Bullet 13 today**
- "falls on the instant another open ends": says less. A Recover's end does it too (A1), and presses up to half a second later.
- "the lines above the list change at that instant": says less. In D4 at 200 px the list moves again when the project's own offer arrives.
- "By calculation from measured boxes, not by a measured press": untrue now.
- Aimed at a Recover, meets a Discard: holds (D1 to D3); says less, Cancel is missing (A1).
- Removes for good, does not ask: holds.
- "wait until an open has ended before pressing": untrue as advice. The 0 to 400 ms presses all came after the end.

**2. The new bullet**
```
OLD:
    - A press on a button of the recovery list that falls on the instant another open ends can meet a different button, because the lines above the list change at that instant. By calculation from measured boxes, not by a measured press, a press aimed at an entry's Recover can then meet a Discard, which removes the changes of the entry it belongs to for good and does not ask. To be sure, wait until an open has ended before pressing a button of the list.
NEW:
    - A press on a button of the recovery list just as an open or a Recover ends, or shortly after, can meet another button, because the list moves then. This was measured with presses timed to that moment, in a window of 1366 x 768 with the Layers panel 260 px and 200 px wide; other sizes were not measured. A press aimed at an entry's Recover met a Discard at both widths. One aimed at the Cancel of a running Recover met another entry's Discard at 200 px and another entry's Recover at 260 px. One aimed at a Discard can meet the same entry's Recover (read from the boxes, not pressed). A Discard met in this way removes its entry's changes for good, whichever entry you aimed at, and does not ask. While an open or a Recover runs, press no button of the list, its Cancel included. When it has ended, wait until the list stands still, then find your button again before you press.
```
**The advice, tried:** D1 to D3, A2, A3: no press while the open runs, a new aim after it. D4: "stands still" covers the late offer. A1: no press on Cancel. The price: a Recover is then not cancelled by mouse. No milder advice is safe, since its end is not announced.

**3. Bullets 11, 12, 14:** none untrue, none said twice. Bullet 12's "in no measured case did a Discard" is about a press above the list or in another list; A1's Cancel is the list's own.

**4. The source comment.** Bullet 12's sentence says "there", so it changes too.
```
OLD:
Bullet 13 is the advisor's wording under the same delegation with the reviewer's corrections, ruled in ADV-2026-12-30-37 item 4 and ADV-2026-12-31-01 item 3; its clause on whose changes a Discard removes is the reviewer's (state/consults/gates/2026-12-31-light-lane-batch-6-three-places-of-words-reviewer.md). Bullet 12 was read again there against the boxes after pull request 528, by calculation, and stands unchanged.
NEW:
Bullet 13 is the reviewer's wording, ruled by the advisor under the same delegation in <RULING>, as ADV-2026-12-31-19 item 4 ordered; measured at 088745ee7 (state/consults/gates/2026-12-31-a-press-timed-on-the-end-of-an-open-in-the-recovery-list-tester-report.md). What moves the list: the renders of AdmissionPanel and RecoveryOffer, and save-project in App.tsx. What removes: discard and discardEntry in RecoveryOffer.tsx, with no question, and StepRecorder::discard_recoverable. Bullet 12 was read again against the boxes after pull request 528, by calculation (state/consults/gates/2026-12-31-light-lane-batch-6-three-places-of-words-reviewer.md), and stands unchanged.
```

**5. Other places:** none repeats the claim in the walkthrough, the suites' README, the sources or docs. The header of `RecoveryOffer.tsx` ("still can bring another button under the pointer") is true.

**6. What carries NEW**
- Just as, or shortly after: part 2, -40 to 400 ms.
- The list moves: part 1, before and after.
- Window, widths: the report's second line, part 1.
- Recover met a Discard: D1, D2 at both; D3 at 200.
- Cancel: A1 at 200, b discarded; at 260, b recovered.
- Aimed at a Discard: A2, A3; "NOT DONE".
- For good, whichever entry: D1 (aimed b, lost a), D2; `discard_recoverable`.
- Does not ask: `discard`.
- Advice: answer 2.

**Not established:** other sizes; a press on an open's own Cancel, above the list; whether the keyboard is safe.

REPORT PATH: state/consults/gates/2026-12-31-limitation-76-a-press-on-the-instant-an-open-ends-words-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
