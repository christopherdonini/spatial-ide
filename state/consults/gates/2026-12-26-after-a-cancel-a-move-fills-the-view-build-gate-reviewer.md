VERDICT: PASS WITH NOTES — after a Cancel a move fills the view at f51c9b690, reviewer: own bounds check OK; one statement of product code yes; tests on the base as named yes; mutations 4 of 4 as named; whole suite exit 1; orders as the table 21 of 21; orders that end stuck, or complete with rows missing 0; sentences shown where untrue 0, changes section 2.4 does not list 0, words to change 0; R2 valid starts 3, as predicted 3; R3 3 of 3; windows that stayed 12 of 12; untrue clauses of the note 2; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
`cut/after-a-cancel-a-move-fills-the-view @ f51c9b690bf04032436bff8ceafb9f30a7e52d86`

Three points to read beside that line:
- **Suite exit 1** is one time-out in a notices test. The diff touches no notices file (check 5, finding E1).
- **The two untrue clauses** are in the PROPOSED note for ADR-028, which is not in the range. Replacement words are in check 8.
- **Sight 8** is clear for the range only, because the note is not in it yet.

"By reading" means I read the code and ran nothing for that point.

## 1. Bounds
`node D:/wt-data/ob-bgate-1226/r/r-01-bounds.mjs`: exit 0, `BOUNDS-OK`.

| File or group | Lines | Ceiling |
|---|---|---|
| Session | 31 | 36 |
| Three doc files | 6 | 10 |
| `candidateArmSession.failedTile.test.tsx` | 127 | 200 |
| `candidateArmSession.test.ts` | 35 | 50 |
| Test lines in all | 162 | stop at 280 |

- Six files, all in section 7. Code apart from comments is one statement: one raw line out, one in. The other three product files have no code change.
- String literals are equal in all four product files. No skip, todo or only was added.
- Tests: 13 to 18 (K1 to K5 are new), and 88 to 88 (one renamed). No kept test's code changed.
- No lockfile, workflow, Rust or capabilities file is touched. `diff --check` is clean.
- The helper `armSessionWithOutstandingTileWork` gained an optional `view` parameter whose default is the old value. It is a helper, not a test that section 4.2 leaves out.
- Caller grep: no new export, callback or option.

## 2. The statement
It is as section 2.1 gives it: in `relinquishFill`, in the loop over `summary.cancelledInFlight`, `tilesEndedShort.add(tileKey);`.
- **Order.** It runs after `manager.relinquishOutstanding()` and before the sweep and `hasPlanned = false`. A late terminal of a stopped stream returns before `opts.onTerminal` (`selfCancelledHandles`), so it cannot take the tile out of the record.
- **Why no exception is needed for a tile that had failed before.** `add` is idempotent and that tile is already in the record. Nothing is marked on the canvas, so its failure can no longer be told as the budget.
- **Facts 1 to 8 of section 0 at HEAD.** All hold as facts of the base code. Fact 1's marking call is what the piece replaces. Fact 5 has one nuance: a first look whose cut rows all lie outside the view (`cutOnlyOutsideView`) raises no latch.

## 3. Orders
**Orders 1 to 21: 21 of 21 as the table says,** by reading.

| Orders | Symbols |
|---|---|
| 1 to 6, 21 | `isTileWhole`, `onCameraChange`, `relinquishFill`; run in K1, K2, K3, K5 |
| 7 | `tilesEndedShort`; F12 |
| 8, 18 | `isTileCutShort`, `anyPartialInView`; order 8 run in K4 |
| 9 | `ingestAndMaybeEstablishFrame` and `setOverBudget(true)`; seen in L-s01 |
| 10, 11 | `failedCoveringTerminals`; the drop after `requeuedTiles` |
| 12 | `reissueUnrestricted` clears the record and the tiles |
| 13, 14 | frame-gated `cancelUntiledStream` |
| 15, 16 | `clearTile` leaves the record alone; the manager drops batches of an old handle |
| 17, 20 | `coveringTruncated`, `shownViewIsPlanned` |
| 19 | `isTilePartial` through `lostIds`; the record |

**My own orders**
- **Press in the turn of a stopped tile's last batch.** Before its terminal, the tile is recorded and asked for once more. After it, the tile is not in flight and nothing is recorded. Both are right.
- **Press, then a batch of the look that reached its row limit.** `INITIAL_TILE_KEY` is no grid cell (`parseTileKeyOrNull` gives null), so neither the membership nor the latch counts it.
- **Stopped, evicted, brought back.** The record holds the tile and it is asked for. A clean end removes it.
- **A cut tile and a stopped one both in view.** The latch comes from the cut tile alone, as order 8.
- **Opened again after a press.** A new session has a new record.

**Answer:** no order reads complete with rows missing. No order leaves tiles waiting with nothing in flight and room under the budget where the budget cut no tile. No tile the budget cut loses its mark through a press: nothing in `relinquishFill` clears a mark, and KD turns K4 red.

## 4. Runs
`r-02-base-head.sh` (hold m-01), exit 0:
- **BASE's session under HEAD's tests:** 116 tests, 5 red: K1, K2, K3, K5 and the renamed test. K4 is green. This is the form's "Base" column, and no red is on a setup line.
- **HEAD:** 116 of 116 green.

`r-03-mutations.sh` (hold m-02), exit 0. Each mutation was restored: diff exit 0, porcelain empty.

| Mutation | Changed line | Red |
|---|---|---|
| KA | `canvas?.markTilePartial(tileKey);` in place of the statement | F12, K1, K2, K3, K5, renamed test |
| KB | statement deleted | K1, K2, K3, K5, renamed test |
| KC | `tilesEndedShort.clear();` after `failedCoveringTerminals.clear();` | K3, F8, and F9 |
| KD | `canvas?.markTileComplete(tileKey);` added | K4 only |
| MA (mine) | `if (tilesEndedShort.size === 0) tilesEndedShort.add(tileKey);` | renamed test only |
| MB (mine) | also records `summary.droppedQueued` | renamed test only |

- **K5 under KB** goes red on "setup: T's new stream is in flight: expected undefined to be defined". That line states the behaviour itself: T is asked for again. The other four die on ordinary assertions, so the kill stands. Only the label is wrong (finding D2).
- **F9 under KC** is one kill more than section 4.3 predicts. With the record emptied by the plan, a refused new ask then reads complete. It strengthens the kill, and the test file's recorded line already names F8 and F9.

## 5. Whole suite and types
`r-04-suite.sh` (hold m-03), exit 1:
- **`npx vitest run`: exit 1.** 156 files, 1933 tests, 1932 passed, 1 failed, not run again.
- **The failed test:** `src/notices/noticeDeterminism.test.ts`, "packaged NOTICE.txt generation is deterministic (RELEASE-0.1 item 9 / ADR-030 (a)) > produces byte-identical output across two independent runs, including two real cargo calls".
- **Its message:** `Error: Test timed out in 30000ms.` No assertion failed. The worker's run passed 1933 of 1933.
- **`npx tsc --noEmit`: exit 0,** no output.

## 6. Runs in the app
`node D:/wt-data/ob-bgate-1226/r/r-06-app.mjs`: exit 0, output in `r-06-app.log`. Valid means the driver's line names a tile that had an ingest line before the press and again after the drag.

| Log | Start | Tiles named | Judged |
|---|---|---|---|
| w-34 R2 | s01 | 4:5, 4:4, 4:6 | valid, as predicted |
| w-34 R2 | s02, s03, s04 | none | void; ended complete |
| w-38 R2 | s01; s02 | 4:4; 4:5 | valid, as predicted |
| w-39 zoom out | s01 to s04 | none | void; s01 ended complete; s02 to s04 were read while filling |
| w-40 zoom out | s01; s02 | 4:6; 4:4 | valid, as predicted |
| w-41 move of 60 | s01, s02, s04 | none | void; ended complete |
| w-41 move of 60 | s03 | 4:5 | valid, as predicted |
| w-42 second press | s01 | none at the first press; 4:8 at the second | void by the rule; ended complete |
| w-42 second press | s02; s03 | 4:6; 4:4 | valid, as predicted |

- **Tally:** R2 3 valid of 6. R3: zoom out 2 of 6, move 1 of 4, second press 2 of 3. All 8 valid starts ended with nothing queued or in flight, the complete sentence, and no Cancel button or Jobs row.
- **Budget lines after a press in R2 and R3:** none, and no `overBudget` true line. No area failed in any start, so there is no text of repair B to quote.
- **w-39 s02, s03, s04** were read with 26, 30 and 2 queued and 0 in flight. The driver's check shows up to 2 in flight within the last 10 s, so they were filling between two asks. Their ends were not observed, so they show neither a stop nor a full view.
- **R4:** `e2e:jobs` 11 of 11 PASS, exit 0 (w-51). `e2e:regression` 17 PASS, 0 FAIL, exit 0 (w-52); NET' is INFO, not a check.
- **Windows:** ten driver launches (w-12, w-19, w-34, w-38 to w-42, w-47, w-50) and the two suites. Every start printed its RESULT, every driver log its tally, and none a closed page. By the logs every window stayed to the end, 12 of 12.

**What R3 does not show.** In the valid zoom-out and move starts, the small drag had already filled the view before the act: the text in force before the act is the complete sentence. So a zoom or a large move made straight after a press (order 3) rests on K3 and on reading. This is how section 5 designed it (finding E2).

**The start on the walkthrough's file at the head** (w-34, L-s01):
1. **Does it show order 9 as written? Yes.** After the press the sentence goes stopped, then empty at 17601.1, then the budget line at 27698 with the paused ending. The end reads `in flight=0 queued=115`. The stopped tiles 15:17 and 15:18 were asked for again, and the count rose from 10160 to 19110.
2. **Was each of the three batches cut at the cap? Yes,** by `"overBudget":true` on each. 18:11 admitted 20 rows, 18:12 none, and 18:13 none (20 duplicates), with `"evictedTileKeys":[]` on each. `ingestTileBatch` sets that flag only when the rows not yet held do not fit after every possible eviction.
3. **Is the sentence true? Yes.** Parts of the view are not drawn (39 of 160 regions are), the cause is the cut, and the queue is frozen until the next plan.
4. **Is the Cancel button there new with the piece? No.**
   - `syncScanLiveness` reads the manager's tracked tiles, and the diff does not touch it.
   - At the base the button stood in the same way (w-19: `in flight=0 queued=193`, `"jobsCancel":true`).
   - At the head it also stands before any press, under a real cut (w-34 s01, at rest before Apply).

**The driver.** Its sha256 before is `c51d701e2ecc772025319ca85e497698381f56b07769cf1748d1191a4764cbcb`, as Amendment 2 gives it; after, `ddd347a48f12cc1684f50e50db50eb3309fb62a17bcd38cc138226dfb893c92f`. The difference is the two places of Amendment 2, with their plumbing. Against the driver of the run of record (`f8fd6e0c14af060c7ab253e289ca221305aa0e4f1ae174de919955a09f8d8f4f`) it also has the paths, the branches for the walkthrough's file and the one printed line.

## 7. The status sentences, from the built code
Symbols: `emitResidencyStatus`, `fillActivity`, `settledState`, `nextResidencyStatus`, `residencyStatusText`.

| Sentence | No longer shown | Shown newly or sooner; true there? |
|---|---|---|
| Budget line, plain | plans after a press that keep a stopped tile with rows, where the budget cut nothing | nowhere; in order 9 later than before |
| with "Filling is paused …" | the same, without headroom | order 9 with tiles waiting: true (`stalled`, L-s01) |
| with "… the render budget is full …" | orders 5, 10, 11 with nothing queued | order 9 with nothing queued: true, a tile in view carries the budget's cut |
| "Showing all features in view. …" | nowhere | orders 2 to 6: true; `isFillComplete` needs every tile of the cover whole |
| "… some areas were not loaded …" | nowhere | orders 11, 17, 20: true |
| "… part of this view failed to load …" | nowhere | order 10: true (`failedCoveringTerminals`) |
| "Filling stopped …" | at a press while nothing runs, since no button stands there now | nowhere |
| "Tile filling stopped …" | nowhere | nowhere |
| Empty line | nowhere | while the view fills after a press and a move: true |
| Old arm's line, line with a total, the three for a first load that failed | no change | no change |

This is the form's table. **Sentences shown where untrue: 0. Changes section 2.4 does not list: 0. Words needing change: 0.**

## 8. Clause tables
### 8a. The proposed note for ADR-028

| Clause | Verdict |
|---|---|
| Trigger: at most three asked, the rest held, the budget named over a view within it | true (base red in K1; base runs) |
| It met Amendment 3's first reopen condition | the advisor's reading; the facts bear it |
| Kept in the record beside failed ones; no longer marked on the canvas | true |
| Asked for again as any incomplete tile is | true, by a plan whose cover holds it |
| "the view does not read complete before a stream of it has ended clean" | **untrue as written.** A view that does not cover the tile does read complete: K3's set-up shows it over SV. An Apply or Clear also ends the wait |
| A Cancel alone no longer sets the latch | true in effect; exactly, the later plan set it |
| Amendment 2 (a) "holds of the plans that follow a Cancel" | true of how a plan asks. Which views get a plan stays as the note of 2026-12-26 says; words narrowed below |
| The latch counts those cut at the budget, and none for a user's stop alone | true. The mark has two callers left: the budget's stop (`onTileSuperseded` under `budgetCancelledTileKeys`) and the first look's row limit (`markTilePartial(INITIAL_TILE_KEY)`). The latch never counts the second |
| What does not change, every clause | true (K4; strings equal) |
| "keeps the latch set while it is in view" | **untrue in one ordinary case.** A new stream of the tile that ends clean with no batch trimmed clears the mark (`markTileComplete`), and the next plan lowers the latch with the tile still in view |
| Without headroom nothing; with headroom at most three; the rest waits | true (`onCameraChange`, limit 3) |
| Consequences | true |
| Reopen, "an over-budget status after a Cancel over a view in which the budget cut no tile" | too wide: a budget line that outlasts a real cut, a named leftover of section 2.5, would also match. Narrowed below |

**Passages superseded: named rightly, with one addition.** In the note of 2026-12-26, "What changes" also points to the passage ("one case where it does not stands below"). In the second note of 2026-12-22, the sentence that a mark already carried stays and is counted remains true. I found no other sentence of ADR-028 left untrue.

**The whole note as I would write it** (not the human's wording; the advisor fences it):

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; which views are planned after a Cancel stays as the note of 2026-12-26 says. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. And, in the note on a Cancel that drops a waiting view, its passage on a tile that had delivered rows when a Cancel stopped it, with the words that point to that passage. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.

### 8b. The walkthrough, Part L
- **Row L3 is true again.** At the base, after a press that stopped a tile with rows, filling did not resume beyond a few asks (w-19: the count stayed at 10160, 193 queued). At the head it resumes (w-34 L-s01). On that file it then stops at the render budget, which the row does not say but does not deny.
- **L1, L2 and L4 to L9 read no differently.** None has a move after a press.

**Draft Amendment 3: every sentence is true,** against w-47 and w-50:
- Eight starts, each with "no press; VOID".
- At the head, all four printed `"firstLookRows":10000`, `"areaRows":0`, and ended complete at 10000.
- The base printed no count under the filter.
- The numbers of its point 4 match my tally.

It says plainly enough that these starts show nothing about a press on that file. No change is needed.

### 8c. KNOWN-LIMITATIONS.md at HEAD

| Item | Verdict |
|---|---|
| 7 | true after a press again; still untrue as a rule in the first case of section 2.5, as before the piece |
| 56 | true |
| 64 | true, not touched |
| 68 | true; `reissueUnrestricted` also empties the record |
| 107 | true; "A later pan or zoom over that area asks for it again" also holds after a press |
| 113 | true, with its bullet on Cancel |

### 8d. Comments of section 2.2
Places 1, 2, 3, 5 and 6 say what the code does. **Place 4 is short in one doc:** `isTileCutShort` names a trimmed batch and the session's stop for the budget, and leaves out the first look at its row limit. It was so on the base too (finding D1). The other doc of place 4, `applyTileViewportContext`, speaks of covering tiles only and is true.

### 8e. Search for anything else made untrue
- `git grep -n -i -E` for `durably partial|user-stopped|user stopped|stopped before|relinquish-cancelled|partial mark|cut short`, over the shell's `src`, `e2e` and its notes, QUICKSTART, README and `docs`.
- For `relinquish|markTilePartial|after a Cancel`, over the tracked documents.
- For `over-budget latch|render budget`, over the same.
- For `Cancel` beside pan, zoom, fill, budget or tile, in the limitations, QUICKSTART, README and the e2e README.

Nothing further is made untrue. The doc of `fillActivity` still says that a held queue is provably frozen, which stays untrue only in section 2.5's case, as the form says.

## 9. What is left
**The first point of section 2.5 holds, by reading.** A tile the budget cut sets the latch at each plan that holds it: `TileEntry.partial`, `isTileCutShort`, `anyPartialInView`, a false return of `applyTileViewportContext`, then `manager.setOverBudget(!fits)`. For the node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view`, the piece changes one thing: a press alone no longer leads into that state, so only a real cut does.

**For the larger map's form:** an enlargement after a press and a move meets no latch that a press alone set; at most, a stopped tile whose new stream has not ended clean is still incomplete, and a plan that covers it asks for it.

## 10. Sights and claims

| Sight | Result |
|---|---|
| 1, 2 | clear (check 1) |
| 3 | clear (K1, K2; no such line in R2 and R3) |
| 4 | clear; in L-s01 tiles wait under a real cut |
| 5 | clear (K3) |
| 6 | clear (diff; K4) |
| 7 | clear (check 1) |
| 8 | clear for the range; the two clauses in 8a must be put right before the note goes in |
| 9 | clear |
| 10 | clear (check 7) |

| Claim | May it be said? |
|---|---|
| C1 | yes; "second press" rests on K5 and on w-42 (4:8 named in s01), "a zoom" straight after a press on reading and K3 |
| C2 | yes (K1, K2; R2 and R3 without a budget line) |
| C3 | yes, of a view that covers the tile (K3) |
| C4 | yes (K4) |
| C5 | yes (all 8 valid starts) |

## 11. The human's three rules of 2026-12-17
- **Opening a tool never moves the map:** not touched. No changed line writes the camera.
- **Scrolling never changes a control that is not open:** not touched. No input handler changes.
- **An operation says which records it will use:** not touched. A press uses no records, and its sentence still gives the count kept.

## 12. Posture
Posture (a) docs/09: changes nothing. One in-memory set of tile keys is written at one more place.
Posture (b) the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. Asks go through the same mint and start, at most three at once.
Posture (c) the page's calls, commands and `capabilities/`: changes nothing. No call, command or capability is added.

## Findings
**Correctness:** none. **Architecture:** none.
- **E1, Evidence, does not block the piece.** The whole suite is not green in my run: one time-out in `noticeDeterminism.test.ts` (check 5). The diff touches no notices file and no assertion failed. It still goes to the advisor, by ADV-2026-12-25-15 item 3.
- **E2, Evidence, does not block.** R3's zoom and move began from a view already filled, and three void starts of w-39 have no observed end. The PR body should not say that the app was seen to fill straight after a press and a zoom.
- **D1, Documentation, before the merge.** `tileResidentSet.ts`, doc of `isTileCutShort`: after "or a stream the session stopped for the budget before its end" add ", or the first look that reached its row limit". Checked against `markTilePartial(INITIAL_TILE_KEY)`. Not the human's wording.
- **D2, Documentation, before the merge.** K5's message "setup: T's new stream is in flight" should lose "setup: ", and so should the KB line recorded above it, observed again. Or the PR body says that this line is the assertion that dies under KB.
- **D3, Documentation, before the note lands.** The two clauses and the reopen sentence of 8a. Not the human's wording.

## To the advisor, in one place
1. E1: the notices time-out, which by that ruling reopens its closed node.
2. The note for ADR-028: two clauses untrue as proposed, one reopen condition too wide, and my whole text in 8a.
3. The lead of section 2.5 holds by reading. It has its own node.
4. E2: what R3 does and does not show.
5. The Cancel button in L-s01 is not new, so nothing is owed there.

## Files read
- The diff and the six files at HEAD, with `tileIngest.ts`, `tileGrid.ts` and `residencyStatus.ts`.
- The form with Amendments 1 and 2, and draft Amendment 3.
- ADR-028: Amendments 2 and 3 and the later notes, except Amendment 4. Part L; the named limitation items.
- ADV-2026-12-25-01, -06, -09 and ADV-2026-12-26-15; the closed notices node in PLAN.yaml.
- Both form gates and the two worker reports.
- Logs w-12, w-19, w-34, w-38 to w-42, w-47, w-50 to w-52, and the driver diffs.

**My scripts,** in `D:/wt-data/ob-bgate-1226/r`:

| Script | Bytes | sha256 |
|---|---|---|
| r-01-bounds.mjs | 5463 | 73d35b5b7d9efa43f89fdac4a5db6ea0a4c2300c088f6d470e07804da5db12c3 |
| r-02-base-head.sh | 1203 | fab9cca570e13a1b380d53caa9a2c94c565dc27749491df4739b3122274efaf5 |
| r-03-mutations.sh | 1871 | 8ae8ce5918aceb830f1c29ef8c9c57ecf324da0d7d54ab3aa502711f6a5d073b |
| r-04-suite.sh | 481 | e53d7b4aaf39f5b66477612a554f79707871bfa48759e832949e290c53ddd90e |
| r-05-failed.mjs | 1068 | 114999ee268becf11fcaf3f3accc9073edc28adc7e02b132667e3efe321fb3f5 |
| r-06-app.mjs | 4132 | 700a55e865184a061a16a47eff0926724197564bce283fc38b33548fa1268cb6 |

## Floor, tree, departures
- **Floor.** At the start (r-00) and in hold m-03: `/c above floor`, `/d above floor`. **At the end I did not run the brief's floor script:** my context was compacted and I no longer had its path. In its place, my own `r-99-floor-end.sh` compared each drive with 40 GiB: `/c above 40 GiB`, `/d above 40 GiB`, exit 0. No heavy run came after m-03.
- **Tree at the end.** HEAD `f51c9b690bf04032436bff8ceafb9f30a7e52d86`, branch right, porcelain 0 lines. Nothing of mine is running.
- **Departures.** Several read-only commands began with `cd` outside a hold line. `r-01-bounds.mjs` loaded the checkout's `typescript` package from node_modules to parse the files.

REPORT PATH: state/consults/gates/2026-12-26-after-a-cancel-a-move-fills-the-view-build-gate-reviewer.md
No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. Its exit 1 of the whole suite is one test past its own time limit, told to the advisor by message on the same day.**
