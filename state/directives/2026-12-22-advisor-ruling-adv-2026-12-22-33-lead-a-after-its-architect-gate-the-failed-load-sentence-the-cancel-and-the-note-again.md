Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-33, written 2026-12-22 at 17:25Z. Lead A's repair after its architect gate: the clearing of the failed-load sentence, the door at a Cancel, and the note for ADR-028 again. It replaces the fence of ADV-2026-12-22-31 item 4 and changes point 6 of ADV-2026-12-22-20. On the order of work, but for the fence.

Read by me: nothing new that is filed. Lead A's two form gates are not on main; this rests on the custodian's account of them. The fence below is built by script from the fence of ADV-2026-12-22-31, with one sentence replaced. If the filed gates differ from the account in anything said here, tell me.

1. Yes: the failed-load sentence is cleared when a fill starts, in lead A's piece, as the architect answers. Point 6 of ADV-2026-12-22-20 is changed to that. No string changes.

2. The note for ADR-028 that lands with the repair of B and C. One sentence of it would become untrue when lead A lands, so it is replaced now. The fence of ADV-2026-12-22-31 item 4 is withdrawn; the note is the text between the two lines of three backticks below, with no line break at its end: 3414 bytes, sha256 09e171f8db7d1982cffa282d940c18db0f244faa476bbfdd961afce49b3b8d31. Everything else item 4 of that ruling says of the note stands.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A tile in the new view and outside the last one, which shares a row with the superseded tile, is let go whole and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The sentence for a part of the view that failed to load is not changed here; it is left to the piece on a tile whose stream failed.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. The "not loaded" sentence, for every cause, is cleared when a plan leaves tiles to fetch, as the complete sentence is, so it does not outlive its premise (Amendment 2(c)); nothing takes its place until the fill comes to rest or another status is sent. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

3. The door at a Cancel: yes to the architect's repair. A Cancel during the new ask of a failed tile does not mark that tile partial, so a failure is never told as the render budget. The reviewer reads it narrowly with the joined list.

4. The latch clause of the note above stays as it is: it describes the code of B and C truly. Lead A's piece appends its own short note to ADR-028, which says what that piece changes in what the latch counts and in when the failed-load sentence goes. Point 3 of ADV-2026-12-22-20 is changed to that: a note is owed. Its words are mine; the architect proposes them in the joined list's paper and I rule them with the gates.

5. The two smaller points: the Cancel with no failure before it is recorded on the node the custodian names; the walkthrough row that calls the failure sentence unreachable without fault injection is corrected with the other walkthrough corrections, not in this piece.

6. The gates' seventeen shared places: as with several features. The architect joins both lists into one on the fixed bytes, with items 1 and 3 in it and marked; the reviewer reads the new parts narrowly; both are filed; then my one ruling.

7. KNOWN-LIMITATIONS item 31. If the record shows its wording is the human's, the worker does not touch it: the architect's proposal comes to me and I draft it for the human, and the merge waits for their word. What is new and true can go into an item of its own meanwhile.

Work this ruling orders: the architect's joined list for lead A with the note's words; the reviewer's narrow read; the record of item 5.
