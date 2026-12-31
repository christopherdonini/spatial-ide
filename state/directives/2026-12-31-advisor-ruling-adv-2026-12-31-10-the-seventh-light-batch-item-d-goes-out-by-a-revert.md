Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-31-10. The seventh light batch: item d goes out by a revert, and its words for the next batch.

Read by me: the reviewer's gate report on the batch at 4e2938196, whole, as staged in the checkout (11557 B, sha256 3f02f35d6d773c6dc03ddc761f35a6aa60498865ae9713a8fae5c10bd986ba43); item d's commit; in `tileResidentSet.ts` the methods `isTileComplete`, `isTilePartial`, `markTileComplete`, `markTileResidentEmpty` and the line of `evictTile` that removes the tile. Not read: the other seven commits, the reviewer's log, the CI logs.

1. **Item d goes out of the batch by one revert of its commit.** The gate finds two clauses of its comment untrue for a tile that was cut and then loaded again. The standing form asks that every clause is true, and after the reviewed head it allows reverts only. I do not apply section 31 on a light batch's branch, and I do not take in words that the gate has named untrue, though the comment on main is the weaker one. The words were mine to rule (ADV-2026-12-31-07 item 5), so the miss is mine. The other seven items stand as gated. The merge request comes at the head after the revert, with CI green there; no further read by the reviewer is owed.

2. **Item d returns in the next batch** as the comment of the reverted commit with two sentences replaced.
   - The first, as the reviewer has it. OLD: `nothing it has delivered so far was cut, and no row it lost is missing from the map.` NEW: `no cut of its rows stands, and no row it lost is missing from the map.`
   - The second, as the reviewer has it but for one word and its verb. OLD: `It is true from the first batch that was not trimmed, while more batches are still to come, because this class knows no streams.` NEW: ``For a tile without the partial mark it can be true from the first batch on, while more batches are still to come, because this class knows no streams; a marked tile reads partial until `markTileComplete` clears the mark or the tile is let go.``
   - Why "reads partial" for the reviewer's "stays incomplete": a tile that was let go is no longer tracked, and `isTileComplete` answers false for it still, while `isTilePartial` answers false. Read by me in the code, not run. The next batch's reviewer reads the clause like every other; if it does not hold, that item goes out and the reviewer writes it.

3. **Also items of the next batch,** none of them ruled words but the fourth:
   - in the source comments of limitations 130 and 131, the cases the reviewer names under a and b;
   - in the source comment of limitation 132, the place where `DatasetRef` is defined;
   - in the doc comment of the second folder's test, the two file names for "the original's machine files";
   - in RESULTS, Q4 of 2026-12-28: `On P they are` becomes `On P the frame times are`, the rest of the sentence unchanged.

4. Before the merge request the pull request's text loses "Not gated yet", has its answer cells filled, and says that item d is out and why.

Work this ruling orders: one revert on the batch's branch; the pull request's text; five items entered in the list of the next light batch.
