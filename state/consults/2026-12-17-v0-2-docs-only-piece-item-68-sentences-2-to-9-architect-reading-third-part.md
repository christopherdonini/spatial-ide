V0.2 DOCS-ONLY READING, THIRD PART, AT fb6e881f: fence sentences 10; ends match s02 yes; sentences 2 to 9 clauses 10 (true 9, untrue 0, cannot say 1); in the branch's item 68 already no; all ten clauses 13 (true 12, untrue 0, cannot say 1)

Reviewed: `release/v0.2 @ fb6e881fc569f60b1c003ea44154e457545531e6`, the detached worktree D:/wt/read-docs-v02-1217. The commit is taken from the brief; I have no shell to confirm it. This is a reading, not a gate, so it has no verdict. Nothing was built or run, and no file was written.

## Task 1. The fence

This is t02's second code fence under "Words", whole and verbatim. I copied it from the read tool's output, not by script. It has no hash because I have no shell.

```text
The grid the map's tiles are cut from is set only when a first data load ends. A change can start a new first data load before any has ended since the file was opened. If the previous load then ends before the new one does, the grid can be set at that end. It is then set from only the part of the data that has arrived since the change. It is kept until the file is opened again. The grid itself is not shown, but its cells can be smaller than they would otherwise be. Then, at a view much wider than that part of the data, the map can ask for fewer tiles than the view needs, and part of the view is left unfilled. No feature is drawn wrongly because of the grid. When part of the view is left unfilled in this way, the status line does not say that all features in view are shown. Opening the file again sets the grid afresh, when that open's first data load ends.
```

- **Ends match s02: yes.** The fence's first and last sentences are the same bytes as the two quotes in s02 item 1. They are also the same bytes as my second part's two sub-line spans. I compared the read tool's outputs by eye; no script was run.
- **Ten sentences: yes.** The fence holds ten sentences, each ending in a full stop. Numbered 1 to 10 below.

## Task 2. Sentences 2 to 9

All paths are under D:/wt/read-docs-v02-1217. `cas` means frontends/shell/src/residency/candidateArmSession.ts, and `tvsm` means frontends/shell/src/streaming/tileViewportStreamManager.ts.

| # | Clause | At the tip | Rests on |
|---|---|---|---|
| 2 | "A change can start a new first data load before any has ended since the file was opened." | true | A filter Apply, a Clear or a card change starts a new first look by this path: `applyFilter` (App.tsx), then `requestViewport`, then `issueQueryRef.current`, which the `[admitted]` effect sets to `session.reissueUnrestricted`, then `issueUntiledQuery` (`cas`). The Colour by effect in App.tsx (`previousColourColumn`) also reaches `issueQueryRef`. Nothing waits for the open's first look to end. The Apply button is disabled only by `FilterPanel`'s own `busy` flag, which covers its own Apply and nothing else. `changeClauses` refuses only while `clausePendingRef` is set. Each open builds a new session through `startCandidateArmSession`, and its manager starts with `frame = null` (`TileViewportStreamManager`). |
| 3 | "If the previous load then ends before the new one does, the grid can be set at that end." | true | `reissueUnrestricted` (`cas`) does not call `cancelUntiledStream` and does not clear `untiledStreamHandle`. It does set `frameEstablished = false`. `untiledStreamHandle` is set again only in `issueUntiledQuery`, after the awaits on `viewportQuery` and `dataPlaneAttach`. The earlier stream's `onTerminal` calls `establishFrameFromExtent(latestUnionedExtent)` unless it cancelled itself while a frame existed, and this holds for either value of `wasCurrent`. That call reaches `manager.establishGridFrame`, which writes the frame while it is null. Two things make this "can" rather than "will". `establishFrameFromExtent` returns on a null extent. And if the new load ends first, a later `establishGridFrame` returns at its own `this.frame !== null` check. The one frame-time cancel, in `relinquishFill` (`manager.gridFrame !== null && untiledStreamHandle !== null`), needs a frame that already exists. |
| 4 | "It is then set from only the part of the data that has arrived since the change." | true | `reissueUnrestricted` sets `latestUnionedExtent = null` and calls `canvas.resetFitForNewGeneration()`, which sets `fitAnchorRef.current = null` in `WorkingCanvas`. After that, `ingestAndMaybeEstablishFrame` sets `latestUnionedExtent = outcome.fitAnchor` on each batch. That value is `ingestTileBatch`'s `unionedExtent` over `priorExtent: fitAnchorRef.current`. Until the new mint, the sink's `onBatch` admits the earlier look's batches, because its only check is `untiledStreamHandle !== stream`. One more step applies to Apply, Clear and card changes: `applyFilter` resets the fit a second time after an `issued` outcome, through `deps.resetFitForNewGeneration`. The union is then counted from that second reset, which is still after the change. |
| 5 | "It is kept until the file is opened again." | true | `this.frame` is written only in the field initialiser and in `establishGridFrame`, and only while it is null (`tvsm`, Grep). `clearAll` and the reissue leave it alone. The session ends only when the `[admitted]` effect re-runs. `selectAdmitted` returns a new `Admitted` only after `resource.admitted` with a new key (`admit` in workspaceState.ts). Every open mints a fresh random handle: `open_under` (kernel/src/skp.rs) calls `DatasetHandle::mint()`, which uses `mint_hex_id` (protocol/skp/src/v0/handles.rs). A note, not a defect: opening a different file also ends this session, through the effect's cleanup and `session.stop()`. The sentence does not name that case, and an operator cannot observe any difference for this file because of it. |
| 6a | "The grid itself is not shown," | true | The frame reaches the cell maths (`tileBbox`, `cellSizeForLevel`, `coverMembershipFor` in tileGrid.ts), `establishTileGridContext` (WorkingCanvas.tsx), the session-log line `candidate-grid-frame-established`, and the `residencyGridFrame` e2e hook (App.tsx). No layer in buildLayers.ts draws cells (Grep). The `logSessionEvent` entry in the Console is name-only (`recordNamed("binding-command", "binding_log_session_event")` in diagnostics/log.ts). The frame's numbers go only to the session-log file. |
| 6b | "but its cells can be smaller than they would otherwise be." | true | `deriveTileGridFrame` sets `baseSpan = max side of the anchor × PAD_FACTOR (2)`, and `cellSizeForLevel` is `baseSpan / TILE_GRID_DIMENSIONS[level]`. `chooseFitTarget` (extent.ts) returns the anchor unchanged. So an anchor taken from part of the data has a smaller side, and gives smaller cells, than one taken from the whole first look. "can" holds. A part taken under an earlier, wider filter can also give larger cells. The sentence does not deny that. |
| 7a | "Then, at a view much wider than that part of the data, the map can ask for fewer tiles than the view needs," | true (arithmetic, not run) | In `onCameraChange` (`tvsm`), capacity is `freeSlots + availableQueueRoom`, at most `MAX_IN_FLIGHT_TILE_STREAMS` (3) plus `MAX_QUEUED_TILES` (512), both from tileGridConstants.ts. Beyond that, it keeps the candidates nearest the centre and sets `coveringTruncated`. `tileCoverForBbox` also windows the cover past `MAX_COVERING_TILES`. A dropped cell is not tracked, so only the next `onCameraChange` asks for it. By arithmetic: at the default level, `DEFAULT_TILE_GRID_LEVEL` = medium (16), the anchor spans 8 cells a side. A square view needs more than 515 cells once its side is about 2.84 times the anchor's span. |
| 7b | "and part of the view is left unfilled." | cannot say | This is what a user sees, and the code does not settle it. The code shows that cells were not asked for. It does not show that nothing is drawn there. The current look's untiled rows, up to `UNTILED_FIRST_LOOK_ROW_LIMIT` (10,000) under `INITIAL_TILE_KEY`, stay resident. They are protected from eviction while their extent meets the view (`firstLookRunningExtent`, `FIRST_LOOK_PROTECTED_KEYS` in `cas`). So a visible gap depends on where the data lies and how much of it matches the filter. s05 records a gap seen once, in a build of main at ec9097e4, not of this branch. |
| 8 | "No feature is drawn wrongly because of the grid." | true | `mintAndStart` (`tvsm`) asks for each cell's `tileBbox` under `currentFilter`, with a null row limit. tileGrid.ts's top doc comment and the cell arithmetic give the grid no boundary. engine/src has no clip or intersection of geometry: a Grep for ST_Intersection, ST_Intersects and clip finds only comments and clippy attributes. lod.rs says nothing in it is served to a shell. Cell size changes which boxes are asked for, not what a row holds. "because of the grid" sets the earlier filter's batches in the mint window outside this sentence (the comment words of t02's Comment section). |
| 9 | "When part of the view is left unfilled in this way, the status line does not say that all features in view are shown." | true | A truncated plan sets `lastCoveringTruncated` in `handleViewportChange` (`cas`). Only `reissueUnrestricted` resets it. While it is set, `isFillComplete` returns false. `emitResidencyStatus` then sends `settled: "partial"`, which `residencyStatusText` (residencyStatus.ts) renders as `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, or it sends the over-budget event, whose text never says all. It may also send nothing. "Showing all features in view." is reached only from `settled: "complete"`, which needs `settledState` to read settled-complete. |

**In the branch's item 68 already: no.** I searched KNOWN-LIMITATIONS.md at fb6e881f (Grep) for "tiles are cut from", "afresh", "left unfilled", "smaller than they would", "drawn wrongly" and "The grid itself". None of them is in item 68, which is lines 540 to 542 of KNOWN-LIMITATIONS.md at fb6e881f. Its paragraph, line 541, tells only of the first effect.

## Task 3. The tally

| Sentence | Clauses | Verdicts |
|---|---|---|
| 1 (from the second part, unchanged) | S1 | true |
| 2 to 9 (this part) | 2, 3, 4, 5, 6a, 6b, 7a, 7b, 8, 9 | 9 true; 7b cannot say |
| 10 (from the second part, unchanged) | S10a, S10b | true, true |

Together: 13 clauses, of which 12 are true, 0 untrue and 1 cannot say (7b).

- **Sentences 1 and 10 are carried over unchanged.** The fence shows them in the same bytes. One gap from the second part's S10a is now closed: it had not traced whether a reopen gets a new dataset handle. `open_under` mints one with `DatasetHandle::mint()` (`mint_hex_id`, random bytes) on every open. The verdict does not change.
- **The closing sentence is not one of the ten.** The second part's C1 to C4 stand as filed: C1 cannot say, C2 to C4 untrue. As the brief requires, no words are proposed in this part.

## Files read

- D:/wt-data/docs-v02-1217/ref3/SIZES.txt, t01-2026-12-17-advisor-ruling-adv-2026-12-17-28-a-third-part-the-architect-reads-sentences-2-to-9-set-b-counts-14-row-181-moved-item-85-taken.md, t02-2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md, t03-2026-12-17-v0-2-docs-only-piece-item-68-set-b-and-item-85-architect-reading-second-part.md: each whole
- D:/wt-data/docs-v02-1217/ref2/s02-2026-11-22-advisor-ruling-adv-2026-11-22-37-the-v0-2-line-for-item-68-approved-placed-after-its-last-sentence-with-one-closing-sentence.md: whole
- Globs over D:/wt-data/docs-v02-1217/ref3 and D:/wt-data/docs-v02-1217/ref2
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/candidateArmSession.ts: lines 670-869, 1120-1459, 1625-1704 and 1715-1804; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/streaming/tileViewportStreamManager.ts: lines 340-479, 505-684 and 915-964; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/tileGrid.ts: lines 1-180; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/tileGridConstants.ts: Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/extent.ts: Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/WorkingCanvas.tsx: lines 1655-1894; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/buildLayers.ts: Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/App.tsx: lines 358-417, 1095-1164, 1380-1409, 1640-1869 and 2120-2174; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/filter/FilterPanel.tsx: lines 40-119; Grep over D:/wt/read-docs-v02-1217/frontends/shell/src/filter
- D:/wt/read-docs-v02-1217/frontends/shell/src/workspace/workspaceState.ts: lines 110-228
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/residencyStatus.ts: lines 400-508; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/diagnostics/log.ts: Grep
- Grep over D:/wt/read-docs-v02-1217/frontends/shell/src for the grid frame, the layers, `selectAdmitted`, `resource.admitted`, `applyFilter` and the log event names
- D:/wt/read-docs-v02-1217/kernel/src/skp.rs: lines 1125-1164; Grep
- D:/wt/read-docs-v02-1217/kernel/src/dataset_ref.rs: lines 80-104
- D:/wt/read-docs-v02-1217/protocol/skp/src/v0/handles.rs: Grep
- Grep over D:/wt/read-docs-v02-1217 kernel, engine and protocol .rs files for `DatasetHandle`; over D:/wt/read-docs-v02-1217/engine/src for clipping; over D:/wt/read-docs-v02-1217/engine/src/lod.rs
- D:/wt/read-docs-v02-1217/KNOWN-LIMITATIONS.md: lines 536-543; Grep

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-item-68-sentences-2-to-9-architect-reading-third-part.md

No call was refused.
