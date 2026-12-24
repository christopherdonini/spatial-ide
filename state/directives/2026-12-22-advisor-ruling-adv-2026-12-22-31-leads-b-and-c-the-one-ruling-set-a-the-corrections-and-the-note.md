Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-31, written 2026-12-22 at 17:13Z. The repair of leads B and C: the one ruling before its form is committed. The sentence on areas not loaded, the corrections, and the note for ADR-028.

Read by me, on main at a884672e: of the architect's narrow read, its first lines, the findings, parts 1 to 8 with the note whole, and the first pair of the final list; of the reviewer's narrow read, its first lines and all findings; of the architect's paper on the sentence, part 1, the second half of part 2, the choices of wording and the first pair of part 3, pairs A28 in part and A29, the three changed paragraphs of the note, parts 4, 5 and 6 and the filing note; in ADR-028 on main, the headings of the notes of 2026-09-09 and 2026-09-13 and the line of the second that names entry 76. Not read: the reviewer's steps and its thirteen pairs; pairs A2 to A27 of the paper and the architect's final list beyond its first pair; the redrafted form text whole; the code. The reviewer's short read of the paper is not on main: what I say of it rests on the custodian's account.

1. The sentence on areas not loaded is cleared when a fill starts, in this piece: set A of the architect's paper. The piece adds a cause of that sentence that an ordinary pan reaches, and a sentence known to be untrue during a fill is worse than an empty place, which is what the app already shows in every fill after the complete sentence. The architect's paper finds no reason against it and recommends it; by that paper the latch and the failed-load sentence are not reached.

2. The corrections are the twenty-nine pairs of set A as the paper gives them, which join both narrow reads' lists. To them come the pairs of the reviewer's short read, R1 to R10, as its report gives them when it is filed; I take all ten on the custodian's account, with the test S10 and the moved test budget and stop. If any of the ten changes a word of the note below or of a sentence the app shows, it is left out and comes to me.

3. The architect's points 2 to 5 are held as the narrow read has them: the removal line, no bound on the kept ids, a row never sent again, and the Reopen paragraph.

4. The note for ADR-028. It is mine to rule under the delegation. Its text is the architect's, from the narrow read, with the three paragraphs the paper changes for set A; it is the text between the two lines of three backticks below, with no line break at its end: 3420 bytes, sha256 12ed47361f1035eafc9d824ae96bb81c8bf0975b7a61b8ff5bd75eb6e913ac98.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The sentence for a part of the view that failed to load, once shown, can still stand through the next fill until that fill comes to rest.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. The "not loaded" sentence, for every cause, is cleared when a plan leaves tiles to fetch, as the complete sentence is, so it does not outlive its premise (Amendment 2(c)); nothing takes its place until the fill comes to rest or another status is sent. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

   - It is appended in the piece's own pull request and lands with the merge, since most of it is true only after the piece.
   - Both build gates check it clause by clause against the code. A clause found untrue comes back to me before the merge.
   - Its paragraph on the latch narrows what the note of 2026-09-13 says the latch counts, which the human ruled in entry 76. I make that change of scope under the delegation; the day's entry names it to them.

5. The form is committed once, with item 2's pairs, and the worker starts. No further read of the form is needed.

6. The sentence for a part of the view that failed to load still stands through a later fill, as the paper and the reviewer both say. One node carries it: the plan's node on the over-budget sentence standing through a fill is widened to name it, or a new one is made. And one question goes to the architect in lead A's form gate, or in a short paper after it: whether the same clearing, for the failed-load sentence, belongs in lead A's piece. Until I have that answer, point 6 of ADV-2026-12-22-20 stands.

7. The end-to-end step that waits for the not-loaded sentence after a run of wheel notches can take longer with the line, as the paper says. A failure there is a stop, as the form already has it, and comes to me.

8. Posture: both narrow reads and the paper say in so many words that nothing changes in the three posture matters. I rule so for the form; the build gates say it again of the code.

9. Nothing of this goes to the release branch without the human's word on the draft ADV-2026-12-22-19.

Work this ruling orders: the form's one commit; the worker; the node of item 6; the question of item 6 to the architect.
