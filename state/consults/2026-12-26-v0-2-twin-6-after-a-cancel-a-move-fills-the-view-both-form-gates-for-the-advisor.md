THE SIXTH v0.2 TWIN, BOTH FORM GATES SIDE BY SIDE: for the advisor

REPORT PATH: state/consults/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-both-form-gates-for-the-advisor.md

Both gates read the second draft of the form (sha256 963c123510a0aace7d84db843887ec622a69357228b65fdb033f6ac45fdb5a15) against `release/v0.2` with the words piece at 27f244633c8349dea0f64b4e2a5e2dcbac36fc1e. Each ends PASS WITH NOTES. Neither asks for a redesign or a second reading. The reports are state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-form-gate-architect.md and state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-form-gate-reviewer.md. Each of the 24 pairs (A1 to A16, R1 to R8) stands once in the draft, by a script of mine.

**Both say the same on:** all 17 rows of section 2.2; no product code beyond main's statement; no string changed; posture, changes nothing three times; the six pointers and item 115 out whole; the author's questions 1, 3, 4 and 5 as recommended; the note's one wide clause and the words for it, "that plan now asks for its tiles as any other plan does".

## 1. The sentence on a Cancel pressed inside the wait: in or out (ADV-2026-12-26-32 item 4)

The gates agree on what the code does and on every way it can be met. They differ on whether those ways are ordinary use.

- **The reviewer: no, and out.** What remains needs two inputs at once or a chance hit within 120 ms. The source comment of item 64 names the case.
- **The architect: yes, rarely, and in.** A zoom that glides on after a double click or a key keeps the wait open while the pointer can already rest on Cancel, and the map's own fit comes unannounced. The human's approval of ADV-2026-12-17-05 (item 2) has `KNOWN-LIMITATIONS.md` say each fault the branch is known to hold and does not fix, and a source comment is not seen by a reader.

Both find the sentence as I proposed it too wide in the same two clauses: the fit (only after a move made while the data loaded) and "are asked for all the same".

**Advice: in, in the architect's words (A7).** The rule the human approved asks whether the fault is known and left, not how often it is met. The reviewer's words (R2) are true too, but they leave out the fit and that the button must first come back.

## 2. A second case that no reader is told of (new, the architect's)

Order 23: a Cancel during an opened file's first load, then a move before that load has ended. When the load ends the view stays unfilled until the next move. Main's node for it is graded S3 "because it is met with no timing" (ADV-2026-12-24-67 item 5), and its repair is not among the seven for this branch. The reviewer reads the code the same way. A search of mine finds no shown sentence on it in the branch's `KNOWN-LIMITATIONS.md` or `QUICKSTART.md`. The architect's words:

```
**In v0.2.0.** If you press **Cancel** while an opened file's first load is still running, and then move the map before that load has ended, the view can stay unfilled when it ends. Move the map again to fill it.
```

**Advice: in, by the same rule.** Only the architect has read these words. Both build gates would sign each clause.

## 3. Where the two stand

Both gates remark that item 64 is the wrong neighbour: its title begins "Retired", and it is about the first load of an open.

**Advice: one item of its own for both cases,** in this twin, behind a line at column 0. Its number is yours: the paper on an area cut at the render budget proposes 117 for this branch. Item 115's number stays unused, as the form has it.

With it the line of section 7 for `KNOWN-LIMITATIONS.md` changes. The reviewer counts 17 lines for the words that come out, by the words piece's own diff. The item adds about 8. **Advice: 25, ceiling 30,** in place of A12, with the sums of A13 and A14 made from it.

## 4. Four places changed by both

| Place | Pairs | Advice |
|---|---|---|
| the sentence itself | A7, R2 | A7, if it goes in |
| what the later merge does with it | A8, R1 | A8. Both correct the same untrue clause: pull request 492 does not end the case of a map still moving at the press. R1 would have it read again at the merge; A8 leaves it out, because a map that moves on is a change of view and a Cancel holds until then |
| what a failure of the app run is | A10, R5 | R5. It counts only lines from after the press, since the whole file opened first is over the budget by itself, and has the gap read by eye, since the data does not fill the view |
| the ground without a valid start | A11, R6 | neither whole; the text below |

R6 would stop at a view on the ground that fills although a tile had been stopped. A11 shows that this can happen with at most three areas missing, still under the budget line, and is the fault's second shape. Both together:

```
- **R6a with no valid start in six:** the runs of record on the branch speak for the ground (6 of 10 tries), and the report says so. A start on the ground whose line names a tile and which ends under the complete sentence is a stop. One in which at most three areas were missing can fill and still end under the budget line: that is the fault too, it is reported, and it is no stop.
```

All other pairs go in as they stand. A6 is made to fit item 3 above.

## 5. Three smaller points

- **The note's heading:** the architect suggests adding "on release/v0.2", so that the two notes can be told apart at the later merge. **Advice: yes.**
- **Order 20 in the form of main's piece** says that a map made larger after the press and the move is not asked for. The code asks for it, by the architect's reading and by item 115's own source comment. **Advice:** one dated line at the end of that form, by me; no code and no test rests on it.
- **On main** a Cancel pressed while the map still moves does not hold either, by ADR-028's note on pull request 492, and nothing shown says so. The reviewer raises it. **Advice: nothing for main.** The view changes after the press, and that is what ends a Cancel.

## What follows your ruling

The form is committed with the pairs as you rule them. Its base is named by an amendment once the words piece is on the branch, and the build starts then.

---

**The custodian's paper for the advisor's ruling on the form of the sixth v0.2 twin. It decides nothing.**
