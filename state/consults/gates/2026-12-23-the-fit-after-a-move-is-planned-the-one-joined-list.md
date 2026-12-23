THE FIT AFTER A MOVE IS PLANNED, THE TWO FORM GATES: THE ONE JOINED LIST

The custodian's paper, 2026-12-23. The form is the filed draft's fixed text (11764 bytes, sha256 11eee58417fb199ea41493b3b029f413c9c1e324d30132775ebbdd55a667e2aa). Both gates: PASS WITH NOTES. The reviewer gave 18 pairs, six of them blocking and all for one matter; the architect gave 15, three of them blocking. This list joins them. It changes no words of either report.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-the-one-joined-list.md

## 1. What both gates say

- The repair R-1 stands. No clause of ADR-028 or ADR-010 is made untrue, and the human's three rules and their items 7, 39 and 42 are kept. Neither gate asks for a redesign or a second full gate.
- The five facts of section 0 hold at main with lead A in it, two of them in other words.
- **The reviewer's blocking matter:** a build that asks for the data's extent, and not for the shown view, passes every drafted test, and it is the fault itself. An assertion on every tile of the shown view and the mutation M8 close it.
- **The architect's blocking matters:** two clauses of the note for ADR-028 are untrue as written, the table under them rests on the wrong code, and the form does not name a Cancel pressed inside the fitted view's wait.
- Limitation item 64 is untrue on main today in the narrow first-open case, by reading.
- Posture (a), (b) and (c): "changes nothing" in both. Nothing goes to the human from either gate.

## 2. The joined pairs

| No. | Place | Taken | Note |
|---|---|---|---|
| J1 | section 0, facts 3 and 4 | A4 | both gates say the two facts hold in other words; these are the architect's |
| J2 | section 0, last line | R1, with words of the custodian's | the other words now stand in the facts themselves (A4) |
| J3 | section 1, Not claimed | R2 and A12, with words of the custodian's | both lists in one |
| J4 | section 2, first line | R3, with words of the custodian's | R3 cut after its first sentence; A5 names the comments, one more than R3 |
| J5 | section 2, the canvas and the comments | A5 | R3 names three of its four comments |
| J6 | section 2, the note for ADR-028 | A1 (R4 differs), with words of the custodian's | R4 differs: see section 4. A1 whole, with the reviewer's Reopen paragraph (its topic 8) at the end |
| J7 | section 2, the clause table | A2 | R5 gives two of the same rows; A2 belongs to A1's words |
| J8 | section 2, the three rules | A6 |  |
| J9 | section 2, named and left | A3, with R6, with words of the custodian's | A3 whole, with the last clause of R6 |
| J10 | section 4, first lines | R7 | the blocking finding of the reviewer |
| J11 | section 4, P4 | A7 |  |
| J12 | section 4, P7 | R8 |  |
| J13 | section 4, On the base | R9 |  |
| J14 | section 4, the mutations' first line | A8 | R10's last sentence says the same and falls |
| J15 | section 4, M2 to M4 | A9 |  |
| J16 | section 4, M6 | A10 | the reviewer: may also fail P4 |
| J17 | section 4, M8 | R10, with words of the custodian's | without its last sentence, which A8 says |
| J18 | section 4, the recorded mutations | R11 |  |
| J19 | section 5, R3 | R12 |  |
| J20 | section 5, R6 | R13 |  |
| J21 | section 5, R7 | A11 | checked by the custodian in the suite's own file: it stops without the argument |
| J22 | section 5, what the gates repeat | R14 and A15, with words of the custodian's | both additions |
| J23 | section 5, Stops | R15 |  |
| J24 | section 7, the canvas and the session | A13 and R16, with words of the custodian's | the larger figure of the two gates for each file |
| J25 | section 7, the note and the sum | A14, with R17, with words of the custodian's | 16 + 26 + 420 + 35 + 20; the stop at 540 stays |
| J26 | section 8 | R18 |  |

The text after them: 16918 bytes, sha256 8c32a4e18cf96f14eef734c7f9496bc80992c733bc5d346ba0eef37a8297cd9e. A script applied them; each OLD stands once in the draft, and no two touch the same line. Every pair of both gates is taken or named in the notes.

## 3. The 9 places where words are the custodian's

J2, J3, J4, J6, J9, J17, J22, J24, J25. The rest are a gate's own words, byte for byte.

**J2**, section 0, last line. NEW:
~~~
A fact that no longer holds stops the piece.

Lead A's merge is cf85993b26586b15e91ab1a8b8c4c597e649f537. At it the five facts hold as written here; `isTileWhole` reads `tilesEndedShort` since that merge.
~~~

**J3**, section 1, Not claimed. NEW:
~~~
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a window enlarged after a fit, inside the wait or later (its node is the first of ADV-2026-12-23-13 item 8); a map that has no size when the fit comes; that the fitted view is planned when a move or an Apply comes inside its wait; that a Cancel inside its wait stops its plan; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.
~~~

**J4**, section 2, first line. NEW:
~~~
**§2 The change.** Two blocks of code, the comments they make untrue, and the ADR-028 note.
~~~

**J6**, section 2, the note for ADR-028. NEW:
~~~
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan, as a Cancel pressed just after a move does not. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence over a view that an automatic fit placed and that no plan asked for, at the size the map had at the fit, reopens this as a defect.
~~~

**J9**, section 2, named and left. NEW:
~~~
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.
- Named and left: a Cancel pressed inside that wait does not stop the fitted view's plan, so the filling starts again by itself, and a second Cancel stops it. Today the same is so for a Cancel pressed just after a move. After a fit that replaced a view already planned it is new: on main such a Cancel holds until the next camera change. `relinquishFill` is not changed here, the comment at the block says so, and the advisor says whether this gets a node.
- Named and left: a move or an Apply inside that wait takes the fitted view's place, as it does for any waiting move. A canvas of no size gives no box, and the block then plans nothing; the source comment says so.
~~~

**J17**, section 4, M8. NEW:
~~~
| M7 | the canvas answers `cameraFitted: true` for every batch | U1, P7 |
| M8 | the wait is given `outcome.fitAnchor`, the data's extent, and not the shown box | P1 to P5, at the tiles of the shown view |
~~~

**J22**, section 5, what the gates repeat. NEW:
~~~
Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4, M6, M7 and M8, and read R6.
~~~

**J24**, section 7, the canvas and the session. NEW:
~~~
| `WorkingCanvas.tsx` | 16 |
| `candidateArmSession.ts` | 26 |
~~~

**J25**, section 7, the note and the sum. NEW:
~~~
| the ADR-028 note | 20 |
| **In all, 5 files** | **517** |
~~~

## 4. Where the two gates give different words for one place

**The note for ADR-028 (J6).** The reviewer's R4 and the architect's A1 correct the same two clauses. J6 proposes A1 with the reviewer's Reopen paragraph at its end: 1606 bytes with its quotation mark, sha256 89665fe77dad299eddd8aae25bc50a0dbd272ef1b2f72a69bb993542131f3bab. The reviewer's words for the change itself were:
~~~
When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes that view's place in the session's ordinary wait, unless a later move takes its place in turn. It is planned when the wait ends or, on a first open that has no tile grid yet, when the first look completes. No completeness claim is made before that plan has run. A window enlarged after the fit is not covered.
~~~
The custodian takes A1 for two reasons. Its sentence on the claim, while the fitted view waits, stays true when a later move takes the fitted view's place. It also names the run, the piece, a new Apply and the Cancel. The words are the advisor's to fence.

**The ceilings (J24, J25).** The two gates give 10 and 16 lines for the canvas, 26 and 24 for the session, 12 and 20 for the note. The list takes the larger of each; the sum is 517 and the stop at 540 stays.

## 5. What the advisor is asked

1. **The note for ADR-028:** its fence.
2. **A Cancel pressed inside the fitted view's wait** does not stop the waiting plan, so the filling starts again by itself. Both gates leave it. The default is a proposed node of its own; the other way, a wait that such a Cancel drops, changes the design and leaves the view unfilled.
3. **Item 64:** both gates propose words, for the case that the piece is not merged within the three days of ADV-2026-12-23-13 item 7. If it merges, the architect names one clause of the item's source comment as then too wide: does the piece correct it, or a later one.
4. **Row 34's choice 1,** built on this piece: the architect finds the paper's list of its touched places not whole and gives six more (its topic 8). The half of its guard that ADV-2026-12-22-36 item 3 ordered (the three-valued ref, S9 and M10) loses most of its ground once the fitted view is asked for. Is it kept or dropped at the re-read.
5. **A map with no size when the fit comes:** nothing is planned then. Does it join the proposed node on the larger window. The reviewer could not say whether a minimised window reaches it.
6. **R7's third suite** needs the measure build, so the worker makes that build too, in a hold. No word is asked unless the advisor wants it otherwise.

No call was refused.

---

*Custodian's filing note (2026-12-23): the custodian's own paper, as it went to the advisor (10873 bytes, sha256 c25434a0e0d73353ef94fa5e0eae39ed2aaa6e99d85ea45a0d09c88ab08fe924).*
