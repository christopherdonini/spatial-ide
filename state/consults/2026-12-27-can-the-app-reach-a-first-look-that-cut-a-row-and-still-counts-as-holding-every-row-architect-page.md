CAN THE APP REACH IT: NO in ordinary use, on main at 677b4485c; links that hold 4 of 5; the link that decides `ingestTileBatch` (its `netVertices` filter, with the look's lasting partial mark); steps of a user none; a run of the app needed no; grade advised S3.

All of this is by reading; nothing was run.

**1. NO.** At rest, the app cannot let go a look's entry emptied by a cut without either counting its rows or leaving the entry marked partial, and in both cases the exemption is refused.

**2. The links**

| Link | By itself? | When, and what bounds it |
|---|---|---|
| (a) a feature cut whole | Yes | `trimBatchToVertexBudget` keeps whole features only. The cut comes when the map would pass `MAX_RESIDENT_VERTICES` (2,000,000). The look asks for at most `UNTILED_FIRST_LOOK_ROW_LIMIT` (10,000) rows. So it takes a file averaging over 200 vertices a feature at 10,000 rows, more with fewer rows, or one feature above 2,000,000. After the first row that does not fit, the rest of that batch goes too. Outside the view (`cutOnlyOutsideView`) no over-budget flag is raised; inside, it is. |
| (b) the entry gone, or whole, with nothing recorded | **No** | See below. |
| (c) a clean end, count below the limit | Yes | `untiledRowsSeen` leaves cut rows out, so a look that did reach 10,000 rows can count fewer. `lookDeliveredAll` then becomes true. The worker's reading is right here. |
| (d) the complete sentence at the first size | Yes | A cut outside the view raises no flag. For a cut inside, the look's end plans the view, and `setOverBudget(!fits)` in `handleViewportChange` takes the flag down. The sentence then needs every planned tile whole, so the cut feature must lie outside the planned cells. |
| (e) a view that holds it, no plan | Yes | After an automatic fit or a saved view, `lastQueriedRef` is null. A larger window or a closed panel then reaches `onResize`, `onViewShown` and `viewShown`: no request, and no plan until the next move, however long. After a reported view, growth past the area last asked for is reported and planned 120 ms later. A pan or zoom is always reported. Page zoom: only as a change of the canvas's CSS size; not traced further. |

**Link (b), every way out for the look's entry**
- **`clearTile`:** its one product caller is `onTileSuperseded`, which gets grid tile keys only. The test's direct call on the look's key has no counterpart in the app.
- **`ingestTileBatch`:** offers for eviction only what this line lets through, byte-copied from `canvas/tileIngest.ts`: `residentTileKeys: tileSet.residentTileKeys().filter((k) => netVertices(k) > 0),`. An emptied entry has no vertices and is never offered. An entry with vertices had rows admitted, so they were counted.
- **The cascade in `evictTile`:** reaches the look's entry only if it gave up a row as a duplicate. `duplicatesDropped` is in `untiledRowsSeen`, so that is counted too.
- **`applyTileViewportContext`:** evicts only when the total is above the cap. Every admission ends at or below it, and the cap is a constant. The test lowers it; the app never does.
- **`clearAllTiles`:** only a reissue, which resets all three flags, or the session's end.

What follows from that:
- **The entry stays:** `addBatch` marked it partial at the cut. Later batches do not clear that, and `markTileComplete` is called with grid keys only. `isTileCompleteInCandidateSet` stays false.
- **It goes, and another batch of the look comes:** the count is above zero, so `lookRowsLetGo` is set.
- **It goes, and none comes:** it is absent with a count above zero, and both halves of the last test in `shownViewIsPlanned` are false.

In each case the larger view gets "some areas were not loaded".

**3. No steps. The orders tried**
1. *First open, a cut outside the fitted view, larger window.* No tile runs before the look ends (`onCameraChange` answers `no-frame`) and nothing is evicted without a grid. The entry stays partial.
2. *The same with a saved view on reopening.* The same.
3. *An Apply or Clear, then a pan while the look runs.* This is the nearest to the test. Tiles fill the budget, the look's first batch is cut whole, and its entry is empty and unprotected (`firstLookRunningExtent` is null). More tile batches come, but the entry is not offered. The look's next rows join a partial entry.
4. *The same, with some of the look's rows held first.* The entry can be let go; the next batch sets `lookRowsLetGo`.
5. *The entry let go after the look's end.* Absent with a count above zero.
6. *One first feature above 2,000,000 vertices, nothing else.* The count is zero, but the entry is there and partial.
7. *A batch that cannot be read.* The stream ends `SinkPoisoned`, not `Completed`.
8. *The larger view inside the planned cells.* The tiles there must be whole; one that lost a row is not (`lostIds`).

**One reachable neighbour, already declared.** During a drag and for 120 ms after it, a standing complete sentence stays up over newly shown ground, a cut feature included. The comment above `residencyStatusText` calls it a "Declared gap", and the view-shown form lists it under "Not claimed". It needs no cut, this repair would not change it, and it is not the order ruled on.

**4. How long.** At rest in the app: never, by this route. If link (b) ever broke, it would stand until the next pan or zoom (120 ms, then the plan), a new first look, or the map made small again.

**5. The cut-area repair.** It does not change the answer.
- At 1966876b the filter, `clearTile`, the three flags and `shownViewIsPlanned` are the same in what they decide.
- It lets `fits` be true with a cut tile in view while the protected tiles hold less than `HEADROOM_REFETCH_FRACTION` of the budget. The over-budget flag then falls sooner and the cut tile is asked for again. A tile still cut is not whole, so no complete sentence follows from that.
- It may make link (d) somewhat more common. It does not touch (b).

**6. The repair**
- **Right and enough:** the branch's term, `outcome.overBudget` on a batch of the look, sets the flag at the cut itself, whatever happens to the entry later. On main `overBudget` is true only when a row not already held was cut.
- **Cost in honest cases:** none by reading. Wherever the app can cut a row of the look, the exemption is already refused. A look cut only outside the view already gives "not loaded" at a larger size, and still would.
- **Why still do it:** on main the sentence rests on a filter written for another purpose (C-3's count). `release/v0.2` has no such filter: its `ingestTileBatch` offers every resident tile, so an emptied, unprotected look entry can be let go there. That is why the term was needed there. A later change to the filter would open the fault on main without a sign.
- **Tests:** only the two V21 variants, on their own branch, hold the term. V11 and V18 on main would stay green without it, by reading. V2 and V9 guard against refusing too much.
- **Words for the form:** V21's `clearTile` and lowered cap stand for an order the app cannot make on main today, so the piece is a second guard, not the repair of a fault users meet. The comments on `lookRowsLetGo` and `lookDeliveredAll` need the cut named, as on the branch. I advise one small test in `tileIngest.test.ts` that an emptied look entry is not offered for eviction. I saw none among its test titles, by a search of the titles only.

**7. A run of the app:** none needed. The answer rests on which calls exist and what they pass, not on timing.

**On the grade.** ADV-2026-12-27-12 item 1 set S2 "for now", because no reading or run showed the app reaching the order. This reading shows that it does not, so S3: a missing guard. The reopen condition of ADR-028's note of 2026-12-24 on the view shown is not met by this order. The order of work in item 3 of the ruling can stand. A limitation item for this (item 5) would describe something users cannot meet; I advise against one.

**Not read:** `TileViewportStreamManager` beyond its callbacks and `onCameraChange`'s first returns; the baseline arm; the layout's own code for panels; `KNOWN-LIMITATIONS.md`; the body of `tileIngest.test.ts`. The cut-area tree was compared by symbol, not by a full diff.

REPORT PATH: state/consults/2026-12-27-can-the-app-reach-a-first-look-that-cut-a-row-and-still-counts-as-holding-every-row-architect-page.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. The custodian checked its deciding link in the code by a search: main offers for eviction only the entries that hold vertices, the release branch offers every entry, and the one product caller of `clearTile` is the path of a superseded grid tile.**
