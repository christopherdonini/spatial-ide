Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-05. The fourth twin on `release/v0.2`, the fit after a move is planned, at 18036c1ea63847358e701efe11908581c5249877: the words of items 64 and 68 after both build gates.

Read by me, on main at a1e45eb17: the custodian's joined paper, whole; of the architect's build gate its verdict line, its clause tables, its findings and its list for the advisor; of the reviewer's build gate its verdict line, its clause tables, its part on the amendments, the sights and the body, its findings and its list for the advisor; the twin's form in its sections 2.4, 7, 8 and 9; my rulings ADV-2026-12-24-47 and ADV-2026-12-25-14. At 18036c1ea, in `KNOWN-LIMITATIONS.md`, each of these is found once: the words after which the bracket goes, the old title's words "can leave the new view unfilled until you pan or zoom", the old paragraph's end "it has not been seen in the running app.", "This second effect was met once", and the comment's old clause. Not read: the tester's report, the reviewer's check of the runs in the app, the code. I read those at the merge check.

Both gates end PASS WITH NOTES with no blocking finding. Each says of posture (a), (b) and (c) that the twin changes nothing, and neither calls any word below the human's. No string the app shows changes; the form blocks that on sight.

1. Item 64, its source comment. After the words "after which no plan runs until the next pan or zoom", which stand once, the branch takes this bracket, 219 bytes, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b, counted on my own copy:

```
(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)
```

Both gates sign each clause on the branch's code. Main has since taken other words here with pull request 492; that piece is not on the branch, where a Cancel inside the wait still does not hold, so this is the true text there. The item's shown words stay.

2. Item 68, the title. Old, once: the title that ends "can still say that all features in view are shown.**". New, 182 bytes, sha256 ce02b31ab5ae208c805927d8da63f4425737f18ea597d76fd5aa45c6695d43c7:

```
**A filter change made while the previous data load is finishing can leave part of the new view unfilled, and the status line then does not say that all features in view are shown.**
```

3. Item 68, the paragraph. The sentences from "When the previous load completes inside that moment" to "it has not been seen in the running app." give way to this, 286 bytes, sha256 64218447855e9485bec0e1798e13b91e2dd9dea2508e8770d3c5c8c35cee1e57:

```
When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries. When the new load's data then makes the map fit itself, the map asks for the tiles of the view it then shows, with no pan or zoom.
```

And "This second effect was met once" becomes "This effect of the grid was met once". Both gates sign the title, the paragraph and these words, every clause.

4. Item 68, its source comment: the architect's two texts, as the custodian advises. They correct the untrue clause where it stands, and they are the more exact on the first case left out, a Cancel before that fit with no view waiting.

Old, once: "the next plan is handleViewportChange at a camera change (onViewportChanged)." New, 421 bytes, sha256 c6652331964792f5796ab552676ab929e541cae0ef8d9c546d0d70295f6a60d6:

```
the next plan is the one the block in ingestAndMaybeEstablishFrame asks for when the new look's data makes the map fit itself (cameraFitted, answered by pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx): it marks a change pending and gives the shown box to the session's ordinary wait, so settledState answers no settled state between that fit and that plan; a pan or a zoom inside that wait takes its place.
```

Added at the comment's end, with this ruling's number at the place the custodian proposes, 952 bytes, sha256 a4f9d3b8d6997ae64929fc514bdfe563621c4d84903fc4eaa5e9e71f2e856c51:

```
The title, the third and fourth sentences of the paragraph and the words "This effect of the grid" replace earlier words that the fit after a move made untrue, by ADV-2026-12-26-05 (governance/forms/frontends/V0-2-TWIN-THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md, section 2.4, on main). The probe told under "What was seen" is of the code before that change. The order is shown repaired by test P9 of frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx, in one process, and not by a run of the app. Two cases need the same moment inside one request round trip, so they are named here under governance/AUTONOMY.md §31 and not in the item: a Cancel pressed before that fit with no view waiting, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and the pause of item 97, in which the fitted view's plan can ask for nothing and the line does not say that all features are shown.
```

The reviewer has not signed the architect's words. Its narrow read of the words' commit signs every clause of both texts by the branch's code, and says that the paragraph's third and fourth sentences are the ones replaced. A clause it finds untrue comes to me before the merge request.

5. The note of ADR-028: as fenced in item 8 of ADV-2026-12-24-47, as its own commit after the words. Both gates sign it for this branch.

6. The pull request's body, the line on a second Cancel: the reviewer's words, "A Cancel pressed in the short wait after such a fit does not stop the filling; a Cancel pressed once that filling has begun does." The body also names the class 8 overrun and the two time-outs, as the reviewer asks.

7. The size: class 8 in the closing amendment for the new test file, 528 lines against at most 520. Section 7 is not edited. The words of this ruling change four lines of `KNOWN-LIMITATIONS.md`; the custodian counts them against the form's ten after the commit.

8. The two notice tests that ran past their limit at 27658cb65. This is the finding that ADV-2026-12-25-14 already rules: it stands as recorded there, no run closes it, and nobody ran the suite again to have a green run. Both gates name it as known. At the head that merges, the shell workflow's own run of the suite is green, or the piece holds and comes to me. I tell the human of it once, with my word on the branch.

9. The architect's finding E1, a read of the runs in the app by one gate: by the paper the reviewer read them with their logs in its check 7. That closes it; I read that check before I merge.

10. Row AC12 of the branch's walkthrough stays as it is and stays on my list for the human with the release texts. The point for the fifth twin, that the fit tells the canvas of the view shown before the block marks the change as pending, goes into both of that twin's gate briefs.

Work this ruling orders: the commit of words for items 64 and 68; the reviewer's narrow read of it; the note of ADR-028 as its own commit; the closing amendment with the class 8 line; the pull request into `release/v0.2` with the body's line of item 6.
