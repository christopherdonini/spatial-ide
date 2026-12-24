Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-38. The first twin on `release/v0.2`, after both build gates: the words for limitation item 98, for row L5 of the walkthrough and for the header of the new test file.

Read by me, on main at a11f0c0cc89eac228ab5840f6aba8b37f5aec7a8: both build gates in their verdicts, their clause tables for the note, for item 98 and for row L5, their findings and their corrected words; the architect's section on case C4; the form's section 2.4; item 98, row L5 and the test file's header as the branch holds them at 3f61158eeb835db821d16206af1f80a1315cf0b2. Not read: the gates' other checks, which the merge check reads.

Both gates ended PASS WITH NOTES with nothing blocking. Both find every clause of ADR-028's note true, row L5's clause true, and the second of item 98's three proposed sentences untrue in the two cases I asked about. Posture (a), (b) and (c): changes nothing, by both.

1. ADR-028's note stands as it is in the range.

2. Item 98 gains the architect's three sentences W1, 621 bytes, put after the sentence that ends "(item 97)." and before "Applying or clearing a filter". Each clause has the architect's check; the reviewer's own words for the second and third say the same in substance. The item's comment gains two sentences of mine. Item 98 with its comment, 2348 bytes on the branch, is then 3363 bytes, sha256 dc7411f62f415e0c608e9c14214cf5f4644a587fa2aeabe9ef7c9ee462b5b792; without the comment 2465 bytes, sha256 a219fc085c927221aab7448e7167386419c77d9d86c823ed296258dd7667a5e9:

```
98. **The map counts against its render budget rows it already holds, so it can let parts of the map go, leave features out of the view, or say that parts of the view are not drawn, when what it holds would fit.**
    When a tile's data arrives, the map counts every row the tile carries against the render budget, including rows it already holds, though it keeps one copy of each row and drops the others. Rows come again, for example, when the tiles of the view carry rows of the first data load after an open or a filter change, which reads up to 10,000 rows from anywhere in the file. When the count goes past the budget, the map lets go of tiles outside the view, farthest first. If that is not enough, it takes only as many of the arriving tile's first rows as the count lets in, marks that tile as not wholly loaded, and the status line says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling. This can happen while every feature in the view is drawn, and it can leave out of the view features that would have fitted. A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too. While the status line says so, a pan or a zoom can leave new parts of the map unfilled (item 97). When a feature goes from the view in this way and no tile in the view brings it back, the status line does not say that all features in view are shown. Once the tile that lost it is no longer loading, the next pan or zoom that still shows that tile's area asks for it again, unless the map has stopped asking for tiles (item 97). When the view needs more tiles than the map can ask for at once, it asks for those nearest the centre of the view, and that tile may have to wait for a later pan or zoom. Near the budget that tile can be taken only in part, and the status line then says that parts of the view are not drawn. Applying or clearing a filter, or opening the file again, loads the view from the start, and the same can happen again. The map also does not look at where the rows it leaves out lie, so the status line can say that parts of the view are not drawn when every row left out lies outside the view. v0.1.0 holds the same fault of the count: its map, too, counts every row a tile carries against the render budget, including rows it already holds. Found by reading the code; not run in the app.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-17-48 item 2 on the architect's draft, with two sentences of the advisor's. Each clause was checked against release/v0.2 at 8a3f6cf1 in the architect's draft (state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md, on main). The sentence on where the rows left out lie was read by the reviewer of the piece that entered these words. The three sentences that begin "When a feature goes from the view in this way" came with the twin of a-tile-that-loses-rows-reads-incomplete on this branch. They are the architect's words of its build gate, ruled in ADV-2026-12-24-38 (state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-gate-architect.md and the reviewer's gate beside it, both on main). -->
```

3. Row L5 of the walkthrough. The twin takes it. One pair, found once in the file. Old, 56 bytes:

```
while the complete status it sent last is still standing
```

New, 86 bytes:

```
while the complete status or the partial one (string 6) it sent last is still standing
```

The row is then 3295 bytes, sha256 659cb0562d2dfa0af12a7f72fadc63b2fc099df50dfbd2cb29bf2613335ee52f. Main's row takes the same pair in the node that ADV-2026-12-24-27 names.

4. The header of the new test file. The reviewer's words, which its mutation K0 stands behind, in place of the header's text from "It is 24 where a second" to "which fits at 24.". The words are fenced; the worker breaks the lines as the comment has them. 326 bytes:

```
It is 24 where the scene tests a camera change and must not meet the budget: on this branch the budget check counts a whole batch on top of what is resident, rows it already holds included (limitation item 98), so T's first batch of 8 on 12 counts 20, and T's second fetch of rows 2, 3 and 4 counts 12 on 12, which fits at 24.
```

No assertion and no cap value changes. The closing amendment records it, since the comment lies outside the form's list of lines that differ.

5. These go in as one commit of words. The reviewer's narrow read at that head says of each clause of item 98's three sentences and of the comment's two: true, untrue, or cannot be said; that the three texts equal these fences; and the three posture sentences.

6. Case C4. The architect's account from the code is taken: one event for each camera change while a tile cut short is in view, and the form counted one for each case. It is the form's miscount, as Amendment 1 records it.

7. The pull request's body is the custodian's. It takes the architect's W3 in substance, with the reviewer's two additions.

Work this ruling orders: the one commit of words; the reviewer's narrow read; the closing amendment; then the merge request against `release/v0.2` with the shell workflow's own run at that head.
