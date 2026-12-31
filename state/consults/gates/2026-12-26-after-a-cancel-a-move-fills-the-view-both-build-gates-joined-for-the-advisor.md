AFTER A CANCEL, A MOVE FILLS THE VIEW: both build gates joined

REPORT PATH: state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-both-build-gates-joined-for-the-advisor.md

Both build gates end PASS WITH NOTES at f51c9b690bf04032436bff8ceafb9f30a7e52d86, blocking findings 0, on the range from ca8eb1a99cf1e200b8c2d6fb422405036f04186a. By both: one statement of product code; the 21 orders come out as the form's table; no order ends stuck or reads complete with rows missing; no sentence is shown where it is untrue, no change is outside section 2.4, and no word of the human's has to change; row L3 is true again and no row is edited; Amendment 3 of the form is true; posture (a), (b) and (c) change nothing. The reviewer's own runs: the tests red on the base as named, four of four mutations as named and two of its own red.

The reports, in state/consults/gates: 2026-12-26-after-a-cancel-a-move-fills-the-view-build-gate-architect.md, -build-gate-reviewer.md, -build-worker-report.md and -build-second-part-worker-report.md.

**The four questions of ADV-2026-12-26-15 item 1,** on the one start on the walkthrough's file: both answer yes, yes, yes, and that the Cancel standing there at rest is not new: it stands at the base, and before any press at the head. **Your two questions on the gates (ADV-2026-12-25-09 items 2 and 6):** both made the columns of the sentences again and got the form's table, and both name the two callers of the mark that are left.

## 1. For your ruling: the note at the end of ADR-028

Both find the proposed "What is left" untrue as an absolute: a new stream of the cut tile that ends clean takes the mark away, and the next plan lowers the latch with the tile still in view. Both add that the first look's own mark stays and is not counted. The reviewer alone finds two more places too wide:
- "the view does not read complete before a stream of it has ended clean": a view that does not cover the tile does read complete, and K3's set-up shows it;
- the first reopen condition: a budget line that outlasts a real cut, a leftover the form names, would meet it too.

**Advice: the reviewer's note, with the architect's one sentence that names the node.** The architect signs those two places, and by my reading the reviewer's narrower words say nothing the architect holds for untrue. Put together by script, whole, 2552 bytes, sha256 56655e8b173d678e7e2f6d940f28cda72642d6188e5cf56edb9207eeacb8bedd:

```
**Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; which views are planned after a Cancel stays as the note of 2026-12-26 says. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. And, in the note on a Cancel that drops a waiting view, its passage on a tile that had delivered rows when a Cancel stopped it, with the words that point to that passage. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` holds it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.
```

The two as given, for comparison: the architect's 2384 bytes, sha256 fc7e99ac276265f411cfd74fe6384aa8f3794617bd2731accc88aa058a59f54b; the reviewer's 2452 bytes, sha256 95b6a04f59568bd57eb6e13452d028b12ea7495da27ac376211595d3432f8867. The heading and date would follow the last note of the file.

## 2. For your ruling: the comment of isTileCutShort in tileResidentSet.ts

Both say that it leaves out the first look at its row limit. The line changes in place, so the file's count stays 2 and nothing passes section 7. It is a comment alone.

The architect's, 357 bytes, sha256 8576ead512731d65b4acc3a05beebe122c990b9b16e603600eaa48faac409253:

```
  /** True for the partial mark alone: a trimmed batch, a stream the session stopped for the budget before its end, or the first look at its row limit (kept under its own key, which no view's cover names, so the latch never counts it). A row lost with its owner does not count here. Its one product caller is the over-budget latch (`WorkingCanvas.tsx`). */
```

The reviewer's, 286 bytes, sha256 25cbaa0886544f7f3cb2b10fe3b14892d14f846c7cac52dfb02ec8b614a4d3ba:

```
  /** True for the partial mark alone: a trimmed batch, or a stream the session stopped for the budget before its end, or the first look that reached its row limit. A row lost with its owner does not count here. Its one product caller is the over-budget latch (`WorkingCanvas.tsx`). */
```

**Advice: the architect's.** It also says why the latch does not count that mark, which a reader of this one line would otherwise have to look for.

## 3. For your word: the label of one line in test K5

Under mutation KB the test K5 goes red on a line whose message begins "setup:". The form does not count a red on a set-up line. Both hold the claim for covered: K1, K2, K3 and the renamed test go red under KB on ordinary assertions. The reviewer would take the word away and observe the line again; the architect would say it in the closing amendment. **Advice: the closing amendment,** so that no line of a test changes after the gates.

## 4. For the closing amendment, unless you say otherwise

- K5's red under KB stands at a line labelled as set-up and is not counted; K1, K2, K3 and the renamed test carry KB.
- The helper armSessionWithOutstandingTileWork takes an optional view, its default the old one. Mutation KC also reddens F9, which section 4.3 did not predict.
- Section 2.4, the row of the stopped sentence: over a view that the budget truly cut, the button still stands with nothing running, as before the piece.
- What the runs do not show: in the valid starts of the zoom and of the large move, the small drag before them had already filled the view. A zoom or a large move straight after a press rests on K3 and on reading. In both valid starts of the second press, that press named no tile with rows; K5 carries that case. Three void starts of the zoom were read while the view was still filling, so their ends were not seen. The pull request's body says no more than this.

## 5. For the larger map's form (ADV-2026-12-25-09 item 5)

Both give the same sentence in their own words. The architect's: "with this piece, an enlargement after a press and a move meets no latch that a press alone set; only a tile the budget cut can set it." I take it into the draft of that form, which waits for the human.

## 6. The time-out in a notices test

One whole run of the shell's suite ended with one test past its own time limit, noticeDeterminism.test.ts; no assertion failed. It went to you at once by message, by ADV-2026-12-25-15 item 3. The piece touches no file there.

## What follows your ruling

One commit with the comment, one with the note at the end of ADR-028; no file of the piece has changed on main since its base, so main is not taken in. Then the checks at the new head, the closing amendment on main, the body, and the merge request. Beside it the form of the sixth twin for release/v0.2 is drafted, since main's repair is then ready to merge.

---

**The custodian's paper for the advisor's ruling on the note at ADR-028, one comment and one label. It decides nothing.**
