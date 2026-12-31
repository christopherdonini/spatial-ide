AFTER A CANCEL A MOVE FILLS THE VIEW, BUILD: STOPPED at step 8: the start on Part L's file at the head ended with tiles queued, nothing in flight and the render-budget line (a stop of §5, on one of two readings, below); and R3 cannot be run by the driver as the form allows it.

Head f51c9b690bf04032436bff8ceafb9f30a7e52d86, base ca8eb1a99cf1e200b8c2d6fb422405036f04186a, commits 2, **not pushed** (ls-remote of the branch printed nothing). Files 6; lines added plus removed session 31, of them code 2, other docs 6, tests 162. Tests red on the base as named: yes. Mutations red as named: 4 of 4, with F9 also red under KC. vitest exit 0, tsc 0, verify 0. Part L's file at the base: reached. R2 valid 1 of 3, filled 1. R3 valid 0 of 3, filled 0. R4 not run. Cites, quotes, test-claims and verify-mutation not run.

Model observed running: Claude Sonnet 5.6 (claude-sonnet-5-6). No override, no handoff to another agent; my context was compacted once.

## What needs a ruling

**1. The stop.** Start `L-s01` at the head (press, small drag, `polygons-100k.parquet`, candidate, fine), at the state the driver reads after the drag:
- Sentence: "Showing 19110 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- In flight 0, queued 115, drawn 39 of 160, Cancel button and Jobs row standing.
- Three `tile-ingest` lines after the press have `overBudget` true (tiles 18:11, 18:12, 18:13; rows admitted 20, 0, 0; none evicted).
- Sentences since the press: "Filling stopped — showing 10160 features already loaded; the rest of this view was not loaded.", then the empty line, then the sentence above.
- The §5 line names 15:17 and 15:18.

Two readings:
- **It is a stop.** Your step 8 puts this start beside R2 and says "§5's stops are stops"; §5 lists a start that ends with tiles queued and nothing in flight.
- **It is not.** The form's R2 and R3 are on `H.parquet`. §2.4 lists this very sentence as true in order 9, where the resumed fill meets the cap with tiles still queued. The batches were in fact cut, so it is not "the budget line where nothing was trimmed".

I held the stop because R4 is a once-only run.

At the base the same start read "Showing 10160 features — ..." with queued 193 and drawn 26 of 160, and no `overBudget` line after the press. At the head the fill resumed and then met the budget.

**2. R3.** The driver (`drive-back.mjs`) runs the acts B2, B3 and B6 only after `reach()` finds the fault state (nothing in flight, tiles queued, budget line). At the head that state does not come on `H.parquet` (4 starts, all queued 0), so no act can run. §5 allows the driver "one printed line and no other change". I did not change its gate or write another instrument. What would unblock it, if ruled: the act gate takes §5's validity line in place of the fault state.

**For the walkthrough's rows** (ADV-2026-12-25-09 item 4). On Part L's file a press and a move still end with the budget line at the head, so a row written on that file would not show "no budget line". At the base the stopped sentence showed 10160, the same as at rest, and the rows admitted at the press were 0, so a "number above 10000" step needs fitting.

## Left to do
R2's two more valid starts (4 of at most 8 used), R3, R4, step 10, step 12.

## Commits
- `8e26f8cbf093d14932ca3086f717f74cab260d83` fix: shell: after a Cancel, a move fills the view
- `f51c9b690bf04032436bff8ceafb9f30a7e52d86` docs: shell: the recorded mutations of the tests on a tile stopped by a Cancel

## Numstat against §7 (added plus removed, from the base)

| File, under `frontends/shell/src/` | +/- | Total | Ceiling |
|---|---|---|---|
| `residency/candidateArmSession.ts` | 11/20 | 31 (code 2) | 36 (code 2) |
| `canvas/tileResidentSet.ts` | 1/1 | 2 | the three together 10: 6 |
| `canvas/WorkingCanvas.tsx` | 1/1 | 2 | |
| `streaming/tileViewportStreamManager.ts` | 1/1 | 2 | |
| `residency/candidateArmSession.failedTile.test.tsx` | 125/2 | 127 | 200 |
| `residency/candidateArmSession.test.ts` | 24/11 | 35 | 50 |

Test lines 162 (stop at 280). No file outside the table. `git diff --check` exit 0. Status empty.

## Step 1
Start: HEAD was the base, status empty, floor held, `clang-cl` on PATH, both hashes matched. `npm ci` twice and `npm run build` rc=0, no lockfile changed. Debug `cargo build` rc=0.

## Step 2: facts of §0 at the base, all eight hold
1. `relinquishFill` stops running and drops queued, and marks the stopped, not failed, tiles through `markTilePartial`, a no-op for a tile the canvas does not hold.
2. `applyTileViewportContext` and `anyPartialInView` lead to `manager.setOverBudget(!fits)`.
3. `drainQueueIfRoom` returns under the latch; `onCameraChange` begins at most three and queues the rest.
4. The mark is cleared only by `markTileComplete` (clean, untrimmed end) or `clearTile`.
5. A trimmed batch raises the latch, a plan sets it anew, a new load or `clearAll` lowers it. Nuance: the raise is skipped where `cutOnlyOutsideView` is true; that was so at the form's draft commit too.
6. `tilesEndedShort` is as described.
7. `entry.partial` is read only by `isTilePartial` and `isTileCutShort`.
8. Eviction planning never reads it.

## Step 3: the start on Part L's file at the base
One warm-up launch. Start 1 (`w-12`) void: no press registered, because the Jobs row's Cancel moved under the real mouse click. Start 2 (`w-19`, locator click): **reached**.
- At rest "Showing all features in view. 10160 features loaded, including any outside the view."
- At the press: in flight 1, queued 163, tiles 15:10 to 15:17 with ingests (rows admitted 0).
- After the drag: in flight 0, queued 193, drawn 26 of 160, Cancel and Jobs row standing, "Showing 10160 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."

## Step 4: red on the base's product code (`w-22`, rc=1; 5 failed, 111 passed; K4 green)
Copied from the log:
- K1: `AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) } ] to deeply equal []`
- K2: `AssertionError: the status line says the view is complete: expected 'Showing 3 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/`
- K3: `AssertionError: no over-budget status on the way back: expected [ { …(5) } ] to deeply equal []`
- K5: `AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) }, { …(5) }, …(1) ] to deeply equal []`
- renamed test: `AssertionError: expected "vi.fn()" to not be called at all, but actually been called 3 times`

With the change (`w-23`, rc=0): 116 of 116.

## Step 6: mutations, each at head 8e26f8cbf093d14932ca3086f717f74cab260d83 (`w-26`, `w-27-mut-*`)
The status was empty after each restore. The OBSERVED lines, F12's fresh one among them, are in commit 2.

| Mutation, changed line | Red, with the assertion's message |
|---|---|
| KA: `canvas?.markTilePartial(tileKey);` in place of `tilesEndedShort.add(tileKey);` | 6: F12 (`the failure sentence: expected 'Showing 3 features — parts of this vi…' to be 'Filling has finished for this view, b…'`), K1, K2, K3, K5 and the renamed test (messages as on the base) |
| KB: `tilesEndedShort.add(tileKey);` removed | 5: K1 (`the queries for T: expected 1 to be 2`), K2 (`two queries for T after the move, before it is answered: expected 1 to be 2`), K3 (`two queries for T: expected 1 to be 2`), K5 (`setup: T's new stream is in flight: expected undefined to be defined`), renamed (`the plan asks for the stopped tiles and for no other: expected [] to deeply equal [ '0:0', '0:1', '0:2' ]`) |
| KC: `tilesEndedShort.clear();` after `failedCoveringTerminals.clear();` in `handleViewportChange` | 3: K3 (`two queries for T: expected 1 to be 2`), F8 (`the return to S asks for T again: two queries: expected 1 to be 2`), F9 (`the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …'`) |
| KD: `canvas?.markTileComplete(tileKey);` after the new statement | 1: K4 (`an over-budget event after the move: expected 0 to be greater than 0`) |

For the gates: under KB, K5 goes red on a line whose message begins "setup:", though it is in fact the behaviour (T is asked for again). F9 is a red §4.3 did not predict.

## Step 7 (`w-30` to `w-33`, at the head)
`npx vitest run` rc=0 (156 files, 1933 tests); `npx tsc --noEmit` rc=0; `npm run verify` rc=0. Status empty after.

## Step 8: the starts at the head (`w-34`, rc=0, one app launch; the window stayed to the end of all five)

`H.parquet`. All four ended with: in flight 0, queued 0, drawn 110 of 160 (the run of record's filled figure), Cancel button and Jobs row gone, no `overBudget` line after the press, and "Showing all features in view. 25600 features loaded, including any outside the view." Each showed the stopped sentence at the press, then the empty line, then that one.

| Start | At the press: in flight, queued, tiles with rows | §5 line | Verdict |
|---|---|---|---|
| s01 (stopped at 10737) | 1, 120, 4:4 4:5 4:6 | 4:5 4:4 4:6 | valid, filled |
| s02 (10737) | 0, 117, 4:4 4:5 4:6 | none | void |
| s03 (10737) | 0, 117, 4:4 4:5 4:6 | none | void |
| s04 (10490) | 1, 119, 4:4 4:5 | none | void |

No void start met a stop. The identity of the tile in flight at a press is not printed. The driver prints "VOID: the state was not reached" for all four: that is its fault state, not the form's validity.

Before Apply, at the open of the unfiltered file, the line was the budget line with the paused ending (400000 features, queued 87 or 88). That is before any press.

`L-s01`: as in ruling 1 above.

**Driver.** `D:/wt-data/ob-build-1226/w/w-17-drive.mjs`, sha256 `c51d701e2ecc772025319ca85e497698381f56b07769cf1748d1191a4764cbcb`; 33 added, 17 removed against `in/drive-back.mjs`. The diff holds:
- the worktree's and run folder's paths, and `FILE_L`;
- for act `L`: arm candidate and level fine, Zoom to layer in place of Apply, a wait that also needs a queued tile, the press by Playwright locator click, a looser line test, one start;
- one printed line: §5's tiles, with the `overBudget` lines and the sentences since the press beside them.

For `L` its printed text "real mouse click at its centre" is wrong: it was the locator click. Compare the two files for the exact text.

## §8, item by item
1. Product code beside the one statement: **no**. `w-35` compares the four product files with comments removed: only the `if (...) canvas?.markTilePartial(tileKey);` statement out and `tilesEndedShort.add(tileKey);` in. So 2 changed code lines, one out and one in. Two other lines changed only their trailing comment.
2. A string changed: **no**. `w-35`: 0 gone, 0 new.
3. Budget line for a view within budget after a press alone: **not seen**. None on `H.parquet`; on Part L it came with cut batches.
4. Cancel or Jobs row standing while nothing runs or waits: **no**. Gone on `H`; on Part L 115 tiles wait.
5. Complete sentence over a stopped, unfinished tile: **no** (K3; runs complete only with queued 0).
6. Latch, drain rule or `anyPartialInView` changed, or a budget mark cleared by a press: **no** (the diff; K4, KD).
7. A test edited that §4.2 does not name: **no**. Edited: the renamed test, one comment in "relinquished is never settled", F12's two comment lines, K1 to K5 new. The helper `armSessionWithOutstandingTileWork` gained an optional `view` parameter, old value as default.
8. ADR-028 edited or a note clause unborne: no edit by me; clauses below.
9. A claim of speed: **no**.
10. A change of when a human's sentence shows that §2.4 does not list: **none seen** in tests or runs; not proven by me.

## The note of §2.8, clause by clause, at the head
- Trigger, "asked for at most three tiles and held the rest, and the status named the render budget": holds of the base by its code; seen on Part L's file at the base.
- "That met Amendment 3's first reopen condition": a judgment (that condition is "a stuck-partial state that a real pan or zoom cannot exit"); the head's code cannot show it.
- "kept in the session's record ... and is no longer marked as cut short": holds. A tile already cut keeps its earlier mark.
- "asked for again as any incomplete tile is": holds (`isTileWhole`, `isTileResident`).
- "does not read complete before a stream of it has ended clean": holds for a view that covers the tile (`isFillComplete`); a view that does not can read complete (K3).
- "A Cancel alone therefore no longer sets the over-budget latch": holds.
- Amendment 2 (a), "future planning is unaffected": holds of later plans; the waiting view that a Cancel drops is still dropped, as the 2026-12-26 note says.
- The latch paragraphs of 2026-12-22 superseded: holds. The two `markTilePartial` callers left are the budget's self-cancel (`onTileSuperseded`) and the first look's row limit; trimmed batches also mark. The latch never counts the first look's mark (neither the cover nor the membership names `INITIAL_TILE_KEY`).
- The 2026-12-26 note's words on a stopped tile with rows: superseded, holds.
- "The latch still counts a tile that the budget cut, also through a Cancel": holds (K4).
- "What a Cancel stops, the protection, the cover, the drain rule and the words ... are as before": holds (diff, `w-35`).
- "What is left": holds with one point to settle. A clean, untrimmed end of the cut tile's new stream clears its mark, so "while it is in view" means until such a stream ends.
- "no wire change; no performance claim": holds. "ADR-006 class 1" is a classification.
- "Reopen": a condition; neither case was seen.

**§2.5, first point:** holds. `relinquishFill` now touches no canvas mark, so the `partial` of a trimmed batch or of the budget self-cancel stays; `isTileCutShort`, then `anyPartialInView`, then `manager.setOverBudget(!fits)`; without headroom `onCameraChange` asks nothing, with headroom at most three, and `drainQueueIfRoom` returns. Cleared by `markTileComplete` or `clearTile`.

**Row L3:** true again by the code: a drag plans and filling resumes, with no latch from the press. It still meets the budget where the resumed fill reaches it, as on Part L's file. Its "Judge" is a person's.

**KNOWN-LIMITATIONS:**
- 7: true after a press alone; §2.5's first case remains, where the budget line can stand over a view that needs less.
- 56: its "within its render budget" case applies again after a press (read of the latch only, not of the retry code).
- 64: not touched.
- 68: not touched; a reissue clears the record.
- 107: true.
- 113: its Cancel sentence is not touched by the diff (not re-run in the app).

## Holds and floor checks
Holds `m-02`, `m-04`, `m-13`, `m-20`, `m-22`, `m-23`, `m-26`, `m-30`, `m-34`: each waited its turn, took `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` and ended `MACHINE_RELEASED`. Every floor check read above the floor on both drives, the last one after step 8 included (rc=0). App holds found the app free. After the app runs: 0 processes of mine that were not shells, 0 `spatial-ide-shell.exe`; I stopped nothing. No exit 94 to 99. No log near 50 MB.

## Departures and points readable another way
- One `echo waiting` call while a base launch ran in the background.
- One read for the `w-22` log before its completion notice.
- Hold `m-02` (install and npm build) did not run the floor script as its last command before release.
- The driver changes beyond "paths and one printed line" listed above, for act `L`.
- The `H` starts ran through the driver's `control` entry, which makes four starts and cannot stop at a count.
- The renamed test uses a smaller view (3 by 3 tiles): by my reading the helper's old box is a truncated cover, which would hold "not complete" by itself.
- The new loop comment also says that a tile the budget had cut keeps its mark.

Paths: worktree `D:/wt/ob-build-1226`; logs and scripts `D:/wt-data/ob-build-1226/w`.

REPORT PATH: state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the empty status, the sizes per file, the hash of the driver, that the branch is not published, and the lines of the five starts of the app at the head: each as the report says. The other runs are the worker's word until the gates.


