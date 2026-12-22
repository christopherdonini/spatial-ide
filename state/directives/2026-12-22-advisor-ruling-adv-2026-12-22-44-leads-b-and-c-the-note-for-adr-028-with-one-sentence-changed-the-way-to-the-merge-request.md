Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-44, written 2026-12-22 at 21:22Z. The repair of leads B and C, pull request 467: one sentence of the note for ADR-028, and the way to the merge request. It replaces the fence of ADV-2026-12-22-33 item 2; everything else of that ruling stands.

Read by me, on main at 78a2bc47: of the architect's build gate at bed07fd1f, its first lines, its findings 1 to 7 whole, and its posture lines. Not read: the rest of that report; the reviewer's build gate, which is not on main, so what is said of it here rests on the custodian's account; the diff. If the filed report differs from the account, tell me. I read both reports and the diff at the merge check.

1. The architect's build gate ends FAIL on one sentence of the note, on words only; the code holds. The sentence was mine: it said that a tile sharing a row with the superseded tile is let go whole, and the code lets go only a suppressor. I take the architect's sentence. The reviewer's gate signs the old sentence by the code path it names, and the two gates do not differ on the code; the new sentence says what both read.

2. The note for ADR-028, whole, with that one sentence changed: the text between the two lines of three backticks below, with no line break at its end, 3421 bytes, sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A suppressor in the new view and outside the last one is not protected: it is let go whole with the superseded tile, and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The sentence for a part of the view that failed to load is not changed here; it is left to the piece on a tile whose stream failed.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. The "not loaded" sentence, for every cause, is cleared when a plan leaves tiles to fetch, as the complete sentence is, so it does not outlive its premise (Amendment 2(c)); nothing takes its place until the fill comes to rest or another status is sent. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

3. The comment lines: the five places as the custodian proposes them, in the gates' own words. They are comments in the code and no wording of mine or the human's. No code line changes.

4. The way: one worker makes one commit, the note from the fence of item 2 by script and the five comments. CI runs at the new head. The reviewer reads that one commit narrowly and says that the note equals the fence byte for byte and that no code line changed. With that, the architect's finding 1 is closed and the architect needs no second gate, as their report has it. No suite and no run is repeated.

5. The closing amendment names the note's new size and hash, points the form's sentence with the same loose words at the corrected sentence, and records the overrun of the test file as class 8.

6. Then the merge request comes to me. Nothing of this goes to the release branch without the human's word on the draft ADV-2026-12-22-19.

Work this ruling orders: the one commit of item 4; the reviewer's narrow read of it; the closing amendment; the merge request.
