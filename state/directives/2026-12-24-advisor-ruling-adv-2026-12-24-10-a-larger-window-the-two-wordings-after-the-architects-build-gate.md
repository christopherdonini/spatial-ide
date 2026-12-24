Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-10. A larger window: the two wordings after the architect's build gate (its findings F2 and F6).

Read by me, on main at 4f24ed37ca4a74235d27d33b4ed26ca811e73300: of the architect's build gate at 16237d748 the verdict, sections 3 to 9 and 12, the findings, the corrected words and its part to the advisor. On the piece's branch at 16237d748113a09d46638430b85f4e6b774b0293: the dated note at the end of ADR-028, and item 109 of the limitations file with its comment. Not read: sections 1, 2, 10 and 11 of the gate, and the diff beyond the lines named in ADV-2026-12-24-07.

The report is as the custodian's account gave it, and ADV-2026-12-24-07 stands as sent. By my script the note on the branch is the fence of ADV-2026-12-24-01 byte for byte.

1. The note's last sentence. The architect is right: in the fault of F1 the look did deliver every row, and the rows were let go afterwards, so the sentence as I ruled it would not reopen on that fault. The new sentence is the architect's, with its clause check, which holds once F1 is repaired. Nothing else in the note changes.

Old:
```
**Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```
199 bytes, sha256 0bcdaf3c1095f11738612cbcf51c791ee1a8247bb8c2f097939caafa0ceb38ff.

New:
```
**Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit, reopens this as a defect.
```
270 bytes, sha256 0742f009ab936e01a09b9ec51aa065c2bead3c62e6acdcec2607fa5b3fc9627f.

The note's text whole, after the mark of its quoted paragraph, for the merge check:
```
**Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit, reopens this as a defect.
```
2339 bytes, sha256 54c4d33861da6d9d01224e5acde9807cb7ad2c6b809d974a0b0ecc033cdd08f0.

2. The comment under the limitation item gains one sentence, the architect's, with its clause check. The item's own text does not change.

Old, the comment's end:
```
inside an area reported but never planned asks for nothing. Items 39 and 64 are not touched. -->
```
96 bytes, sha256 9d4747505c1118ddf0abd17d65f6c4636c9fc451b3c82e09e362c5b688e81313.

New:
```
inside an area reported but never planned asks for nothing. A third: where the first load's features were let go to make room, or with a tile that was stopped, and tiles have since brought every one of them back, the sentence can still show. Items 39 and 64 are not touched. -->
```
278 bytes, sha256 83b9ab7077c06b93f4872580e7987fa9f62b9c72b587a6fa93e2f70157401901.

3. Both go into the worker's words commit of ADV-2026-12-24-07 item 5, with F4 and F5. The clause checks behind them are made for the repaired code, so the reviewer's build gate and the architect's narrow read at the repaired head each say of every clause of item 1's New and of item 2's sentence whether it holds there. The exemption clause of the note keeps its words, as the gate says, once F1 is repaired.

4. F7 goes into the closing amendment: the session test file over its line as class 8, the strengthening of V6, and the one inexact sentence of a commit message, named and not amended.

Work this ruling orders: the two wordings in the words commit of the larger window's piece. No build of its own.
