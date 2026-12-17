V0.2 DOCS-ONLY READING, SECOND PART, AT fb6e881f: item 68 line clauses 15 (true 3, untrue 3, cannot say 9); in the branch's item 68 already no; closing sentence words proposed; pan or zoom sentence proposed; Set B strings 15 (at the tip 15, marked 14); item 85 tells of Applied yes

Reviewed: `release/v0.2 @ fb6e881fc569f60b1c003ea44154e457545531e6`, the detached worktree D:/wt/read-docs-v02-1217. I took the commit from the brief. I have no shell, so I could not check it. This is a reading only: nothing was built or run, and I wrote no file.

## Task 1. Item 68's approved sentences

**A gap in the refs comes first.** s02 does not hold the ten sentences. Its item 1 names them as the draft's second code fence, "from" the first sentence "to" the last, and quotes only those two. The draft itself (`state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md`, blob 8d93f0c3) is not in either ref folder. I searched both ref folders and the branch's KNOWN-LIMITATIONS.md for the sentences' wording ("tiles are cut from", "afresh", "second effect", "unfilled part"). The only hits are s02 line 11 and main's item 68 (r18), which carries none of the ten. So sentences 2 to 9 cannot be copied or checked from what I may open. The worker who enters the words needs the draft's fence.

**What s02 carries, verbatim.** Copied from the read tool's output, not by script, with no hash because I have no shell. Sub-line spans of s02 line 11 (the two ends of the ten):
```text
The grid the map's tiles are cut from is set only when a first data load ends.
```
```text
Opening the file again sets the grid afresh, when that open's first data load ends.
```
The closing sentence, s02 line 18, whole:
```text
This second effect is read from the code: a test shows the grid set in this way, and the unfilled part of a view has not been run or seen in the running app.
```

| # | Clause | At the tip | Rests on |
|---|---|---|---|
| S1 | "The grid the map's tiles are cut from is set only when a first data load ends." | true | `establishFrameFromExtent` (frontends/shell/src/residency/candidateArmSession.ts) is called at only one place: the untiled sink's `onTerminal` in `issueUntiledQuery`. It calls `TileViewportStreamManager.establishGridFrame` (frontends/shell/src/streaming/tileViewportStreamManager.ts), which does nothing after its first call. |
| S2–S9 | eight sentences, not in s02 | cannot say (×8) | The text is not in the refs (see above). |
| S10a | "Opening the file again sets the grid afresh" | true | Each new `admitted` re-runs App.tsx's session effect (deps `[admitted]`). That calls `startCandidateArmSession`, which builds `new TileViewportStreamManager` with `frame = null`. Not traced: `WorkingCanvas`'s `establishTileGridContext` also does nothing after its first call, and is reset only by the `key={admitted.dataset}` remount. I did not trace whether a reopen of the same file gets a new dataset handle (`GenerationRegistry::mint_for_open`, kernel/src/skp.rs). That ref sets the canvas's eviction order, not the grid the tiles are cut from. |
| S10b | "when that open's first data load ends" | true | The same `onTerminal` call site as S1. The new session's first look is `reissueUnrestricted(null, …)` in App.tsx. |
| C1 | "This second effect is read from the code" | cannot say | This is a statement about where the sentences came from, not about the code. s02 item 1 says they were checked against main's code at 834943aa, not against the branch. |
| C2 | "a test shows the grid set in this way" | untrue of the branch | s02 rests this on FE1(a), which is in candidateArmSession.mintWindow.test.ts. That file is absent from the branch, and Grep finds no `FE1` or `mintWindow` in frontends/shell/src. No `gridFrame` assertion in candidateArmSession.test.ts shows the grid set by an earlier look's terminal after a reissue: the orphan test "…never triggers the M-1 re-emit…" asserts a null frame only before the orphan terminal. I searched test names and those assertions; I did not read every test body. |
| C3 | "the unfilled part of a view has not been run" | untrue (by s05, a record; the code cannot say) | s05 §1 and §5: met once in 20 tries. |
| C4 | "or seen in the running app" | untrue (by s05) | s05 §5: two screenshots, and the status line read after Zoom to layer. |

Tally: 15 clauses, of which 3 are true (S1, S10a, S10b), 3 untrue (C2, C3, C4) and 9 cannot say (S2 to S9, and C1).

**In the branch's item 68 already: no.** None of the three sentences above is in it (Grep). The branch's item 68, at lines 540-541 of KNOWN-LIMITATIONS.md at fb6e881f, describes only the first effect.

### (a) The closing sentence: proposed words, resting on s05 alone

> This second effect was met once in a running app: on 2026-11-23 a script made 20 tries in a debug build made from `main` at commit ec9097e4, without PR 358. In the try that met it, the session log shows the grid set from part of the data when the first of the two data loads ended, and not set again when the filter's load ended; after Zoom to layer, only a thin line of data showed at the top of the map, with nothing above it, and the status line read *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*; three wheel notches on that line then filled the band across the view. The script opened the file through a test hook, not the file picker, and sent the keys itself, so how often a user meets this is not known.

| Clause | Its place in s05 |
|---|---|
| met once; a script made 20 tries | §1 headline ("met once in 20 counted tries"); §4 "Met in how many tries … Overall 1 of 20" |
| on 2026-11-23 | the filing note at the head of s05 (dispatched 2026-11-23T07:50:52Z) |
| a debug build made from `main` at ec9097e4, without PR 358 | §6 third bullet; §2 item 1 (HEAD ec9097e4); §7 third bullet |
| grid set from part of the data when the first of the two loads ended | §4 "What the met try shows in the log" ("at the first stream's terminal … a union of only part of the data"). Which load is first is the tester's reading by order (§4, event names). |
| not set again when the filter's load ended | §4, same paragraph ("re-established no frame (`framesInWindow` = 1)") |
| only a thin line at the top, nothing above it | §1 item 6; §5 (screenshot `met-zoom-to-layer.png`) |
| the status line's words | §5 "Status line after"; §1 item 5 |
| three wheel notches filled the band across the view | §1 item 7; §5 "Zoom in" ("The band filled across the full width of the canvas") |
| a test hook, not the file picker; the script sent the keys | §6 bullets 1 and 2; §3 Method |
| how often a user meets this is not known | §6 bullet 4 |

Notes on (a):
- The words drop "read from the code" and "a test shows". Both rest on records other than s05, and C2 is untrue of the branch.
- s05's build is main at ec9097e4, not the branch. The words name that build and do not claim the branch behaves the same.

### (b) A pan or a zoom loads the unfilled part: proposed words

> A pan or a zoom asks again for the tiles of the new view that are not loaded, unless the render budget is full; when there are more than the app can wait for at once, it keeps those nearest the centre of the view. So zooming in on the unfilled part, or panning it towards the middle of the map, loads it there, and a view as wide as before can leave its far part unfilled again.

| Clause | Checked against the code at the tip |
|---|---|
| a pan or a zoom asks again for the tiles of the new view that are not loaded | Every pan or zoom tick reaches `reportViewport` in `WorkingCanvas` (the `onViewportChanged` prop's doc). The chain is: App.tsx's `onViewportChanged` JSX → `viewportDebounceRef` (`makeCandidateViewportDispatcher`) → the session's `onViewportChanged` → `handleViewportChange` → `manager.onCameraChange(bbox, currentFilter)`. Its new-candidate loop skips tiles in `tileState` and tiles where `residency.isTileResident` holds; the rest go to `beginIssue` or the queue. The frame exists in this case, because the grid was set. |
| unless the render budget is full | In `onCameraChange`: `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` |
| more than it can wait for at once → keeps those nearest the centre | `tileCoverForBbox` (frontends/shell/src/canvas/tileGrid.ts) keeps a centred window of `COVER_WINDOW_CELLS_PER_AXIS` = 256 cells per side once a view covers more than `MAX_COVERING_TILES` = 65,536 cells. `onCameraChange` also sorts candidates nearest-first by `tileDistanceToPoint` when they exceed `capacity` (free `MAX_IN_FLIGHT_TILE_STREAMS` slots, at most 3, plus free `MAX_QUEUED_TILES` room, at most 512). Dropped cells are asked for again only at the next `onCameraChange`. |
| zooming in on it, or panning it to the middle, loads it there | Follows from the three rows above: cells near the new centre fall inside the kept window and capacity. `drainQueueIfRoom` issues a queued tile while it is still in view (`latestMembership`). The code proves the request, not the arrival. A tile that fails is told by another sentence, `SETTLED_PARTIAL_FAILURE_TEXT` (residencyStatus.ts). s05 §5 saw it once, in main's build. |
| a view as wide as before can leave its far part unfilled again | The grid does not move: `establishGridFrame` does nothing after its first call, until a reopen. The same wide view's cover is cut again (`coveringTruncated`), and `isFillComplete` reads it as partial, giving `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. |

## Task 2. Set B

| Row (s06) | Symbol at the tip | In the code at the tip | Mark there |
|---|---|---|---|
| 153 | `surfaceRegistry` statement, Layers region toggle, frontends/shell/src/console/surfaceRegistry.ts | yes | yes |
| 154 | same file, Inspector region toggle | yes | yes |
| 155 | same file, Activity region toggle | yes | yes |
| 156 | same file, Inspector tabs | yes | yes |
| 157 | same file, Source or Filter section | yes | yes |
| 158 | same file, splitter resize | yes | yes |
| 159 | same file, Navigate or Select tool | yes | yes |
| 160 | same file, how a click changes the selection | yes | yes |
| 161 | same file, changing the selection with a click | yes | yes |
| 162 | same file, clearing the selection | yes | yes |
| 163 | same file, Zoom to selection | yes | yes |
| 164 | same file, pinning the inspected feature | yes | yes |
| 168 | `lastClickLine`, frontends/shell/src/feature/FeatureTab.tsx ("Last click: ${idLine(click.pick)}.") | yes | yes |
| 169 | `lastClickLine`, the same file (the variant with "The pinned feature, id …") | yes | yes |
| 181 | `ToolSwitch`, frontends/shell/src/feature/ToolSwitch.tsx (`${entry.label} (${entry.bareKey?.letter.toUpperCase()}): ${click}`) | yes | **no**: the mark is gone at the tip |

How I counted:
- s06's table has 35 rows marked B (rows 153 to 187).
- r13 (the human) and r12 item 3 move rows 165 to 167, 170 to 180 and 182 to 187 to set A. That leaves 15: rows 153 to 164, 168, 169 and 181.
- s08 confirms that row 185 is in set A and moves nothing else.
- No ref I read moves 168, 169 or 181. r12 item 5 says 181 moves when the piece carrying N3's words has merged, "I rule it then". r02 row 9 records that piece, PR 424 (N3 to N6), as merged into release/v0.2. That fits 181's missing mark, but no ruling in the refs moves 181. The advisor should rule whether 181 still counts. If the line counts strings that still carry the mark, the figure is 14.
- I matched the strings by their text against the table's first 80 characters. Text past those 80 characters was not compared.
- Refs that name a set: s01, s06, s07, r07, r12 and r13 say "set B" or "Set B", and s08 names "set A". None moves another string.

## Task 3. Item 85

Yes. Line 239 of KNOWN-LIMITATIONS.md at fb6e881f says it, verbatim (a sub-line span, copied from the read tool's output, no hash): "If a saved filter, or an enabled filter card, names that column, the project opens with no notice about the column and the filter panel shows the saved filter as *"Applied:"*, but the first request for data is refused, as `skp.filter_unknown_column`, and the map's refusal strip says *"refused: `<column>` is not a column this dataset carries"*." This covers only a project saved before the fix that names a folder-only column, not a data file replaced by one that lacks the column (s07, P1 row 4).

## Files read

- D:/wt-data/docs-v02-1217/ref2/SIZES.txt; s01, s02, s03, s04, s05, s07 and s08, each whole; s06, lines 1-62 and its Set B rows (Grep)
- D:/wt-data/docs-v02-1217/ref/SIZES.txt; r07, r12 and r13, whole; r02, lines 15-34; r18, lines 540-543
- Grep over both ref folders for the sentences' wording, "Set B" or "set B", 181, N3 and "Last click"
- D:/wt/read-docs-v02-1217/KNOWN-LIMITATIONS.md: lines 232-241; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/streaming/tileViewportStreamManager.ts: lines 180-709
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/tileGrid.ts: lines 290-381; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/tileGridConstants.ts (Grep)
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/candidateArmSession.ts: lines 1215-1444 and 1530-1739; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/residencyStatus.ts: lines 410-504; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/residency/candidateArmSession.test.ts: lines 3339-3378; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/App.tsx: lines 1720-1759, 1800-1862 and 2426-2439; Grep
- D:/wt/read-docs-v02-1217/frontends/shell/src/canvas/WorkingCanvas.tsx: lines 280-291, 570-581 and 1100-1134; Grep
- D:/wt/read-docs-v02-1217/kernel/src/skp.rs: lines 466-481; Grep
- Grep only: D:/wt/read-docs-v02-1217/frontends/shell/src/console/surfaceRegistry.ts, D:/wt/read-docs-v02-1217/frontends/shell/src/feature/FeatureTab.tsx, D:/wt/read-docs-v02-1217/frontends/shell/src/feature/ToolSwitch.tsx
- Glob: D:/wt/read-docs-v02-1217/frontends/shell/src/residency/candidateArmSession*.test.ts

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-item-68-set-b-and-item-85-architect-reading-second-part.md

No call was refused.
