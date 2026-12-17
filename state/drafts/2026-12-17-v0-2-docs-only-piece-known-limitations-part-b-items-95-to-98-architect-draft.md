KNOWN-LIMITATIONS PART B DRAFTED AT 8a3f6cf1: items 4 of 4; clauses 49 (true 46, not written 3); item 4 sentence written; v0.1.0 holds the fault yes; main paragraph clauses 8; row 34 cases met on the branch 2 of 2 (cannot say 0); item 73 true
release/v0.2 @ 8a3f6cf1487fb15b2f986e407f90f062eea76091. Verdict: none. This is a draft for the advisor to rule, not a gate.

Every clause below was read in the branch's code by symbol unless a row says otherwise. I ran nothing. Where an item ends "Found by reading the code; not run in the app", that sentence is true of this draft.

## 1. Items 95 to 98

### Item 95

```text
95. **After Open project, the Filter section can say "Applied:" over an empty map, when the data no longer has a column that the saved filter names.**
    Open project puts the saved filter and its cards in place before the map asks for any data. If the project's data file has been replaced by one that lacks a column the saved filter names, the map's first request for data is refused and the map stays empty. A refusal with the code `skp.filter_unknown_column`, whose message names the column, is shown with a Dismiss button. The Filter section still shows `Applied:` followed by the filter that was refused, and the cards stay as saved. A pan or a zoom loads nothing. Clear in the Filter section asks for the data with no filter and, when that is accepted, removes the filter and its cards; applying a filter the data can take loads the map under it. Found by reading the code; not run in the app.
```

| # | Clause | Symbol or record (branch) | |
|---|---|---|---|
| 1 | Bold line: "Applied:" over an empty map on this route | rows 2 to 7 together | true |
| 2 | The saved filter and cards are put in place before any data request | `handleReopened` (App.tsx) sets `activeFilterRef` and dispatches `filter.clauses.set` or `filter.apply` in the same turn as `handleAdmitted`. The `[admitted]` effect's first look is `session.reissueUnrestricted(null, activeFilterRef.current)` | true |
| 3 | On a file lacking the column, the first request is refused | The kernel does not check the filter at a reopen: `opened_of` (kernel/src/project/mod.rs) passes it as read, and `reopenApply` (openProject.ts) applies it whole. `viewport_query` admits the predicate synchronously: `FilterError::UnknownColumn` (engine/src/predicate.rs), then `predicate_admit_error_of` and `filter_error_of` (kernel/src/skp.rs) give `skp.filter_unknown_column` | true |
| 4 | The map stays empty | `reissueUnrestricted` calls `canvas.clearAllTiles()` before `issueUntiledQuery`, which throws at `viewportQuery` before any stream or frame exists | true |
| 5 | A refusal with that code, its message naming the column, and a Dismiss button | `reportViewportOutcome`'s rejected arm calls `setViewportRefusal(formatRefusal(...))`. The slot `attention.viewportRefusal` (App.tsx) renders the code, the message and a button reading "Dismiss" (no mark). The message is the `UnknownColumn` Display text, which names the column (no mark) | true |
| 6 | `Applied:` followed by the refused filter | `FilterPanel` renders `Applied: {appliedFilter.predicate}` from `activeFilter = view.filter` (no mark). Nothing on the refusal path changes `view.filter` | true |
| 7 | The cards stay as saved | `ClauseCards` shows `viewClauses(view)`, which nothing on this path changes | true |
| 8 | A pan or a zoom loads nothing | `handleViewportChange` calls `manager.onCameraChange`, which returns `"no-frame"` (tileViewportStreamManager.ts) because the frame is set only at a first look's terminal (`establishFrameFromExtent`). The candidate arm is the default (`shouldConstructCandidateSession`) | true |
| 9 | Clear sends no filter, and once accepted removes the filter and cards | `handleClearClick` calls `submit("")`. `predicateTextToFilter("")` is null. `applyFilter` calls `commitActiveFilter(null)` on an issued outcome, and `filter.apply` with null (viewTransitions.ts) gives `filter: null, clauses: NO_CLAUSES` | true |
| 10 | Applying a filter the data can take loads the map under it | `applyFilter` issues a first look through `reissueUnrestricted` with the new filter and commits it on `issued` | true |
| 11 | Found by reading; not run | This draft; the audit of 2026-12-05 row 4 also says the route was not run | true |

Not written:
- "The project opens with a line that the data differs" (`changedFileNotice`). I cannot say it is true for every replacement. `differing_components` (engine/src/descriptor.rs) compares size, mtime, footer length and footer hash, and the hash is optional. It would be settled by showing that a file without the column always differs in one of these.

### Item 96

```text
96. **Enter pressed again after a `/filter` condition is applied, before the command bar is drawn again, can put the condition back in the bar with a line that says a filter change is still being applied.**
    While a `/filter` condition is being applied, the bar keeps it and holds a filter change as pending; when it is applied, the bar empties. If Enter is pressed again after the condition is applied but before the bar is drawn again, the bar acts on that earlier state. It sends nothing, puts the condition back in the bar and shows the line *"[P6 placeholder] A filter change is still being applied."*, though no change is pending then. The card that the first Enter added stays, once. Enter pressed after that takes the condition as a new one, to be added beside that card. Found by reading the code; it has not been run, and whether a held or a double press of Enter can come in between is not known.
```

| # | Clause | Symbol (branch) | |
|---|---|---|---|
| 1 | Bold line | rows 4 to 7 | true |
| 2 | While the condition is being applied, the bar keeps it and holds a change as pending | `changeClauses` (App.tsx) calls `setClausePending(true)` before its first await, inside the keydown. `StudioLayout` passes `filterPending={clausePending}` to `CommandBar`. The draft is cleared only on `applied` | true |
| 3 | On applied, the bar empties | `sendCondition`: `setPos(typeDraft(""))` and `setNote(null)` | true |
| 4 | A press between the answer and the redraw acts on the earlier state | `onKeyDown` is the closure of the last render. The answer's updates (`setPos`, `setClausePending(false)` in `changeClauses`' finally) come after an await, and React 18 under `createRoot` (bootstrap.tsx; react ^18.3.1) batches them for a later render | true |
| 5 | It sends nothing | `sendCondition` returns at `if (filterPending) return setNote(CLAUSE_BUSY_LINE)` before `run` | true |
| 6 | It puts the condition back | `commandBarKey`'s Enter returns `pos` unchanged. `onKeyDown` calls `setPos(step.pos)` with the old draft, queued after the answer's `setPos(typeDraft(""))`. React applies one hook's updates in order | true |
| 7 | The line shown | `CLAUSE_BUSY_LINE` (ClauseCards.tsx), which carries the `[P6 placeholder]` mark | true |
| 8 | No change is pending then | `clausePendingRef.current = false` in `changeClauses`' finally, before the result returns | true |
| 9 | The first card stays, once | The first answer's commit `filter.clauses.set` via `commitFilterChange`; the second press sends nothing | true |
| 10 | Enter after that takes the condition as a new one beside the card | `sendCondition` calls `run`, which calls `onAddClause`, which calls `changeClauses({kind:"add"})` and then `proposeClauseChange`'s `add` | true |
| 11 | Found by reading; not run; whether it can happen is not known | This draft; the audit row 5 says "not run" | true |

The window between the answer and the redraw is timing inside one request round trip, in the sense of AUTONOMY §31. It is named in the item for that reason.

### Item 97

```text
97. **After the map has stopped asking for tiles to stay within its render budget, the first pan or zoom that brings it back within the budget can leave the new view unfilled until the next pan or zoom.**
    While the map is over its render budget and what it holds fills nine tenths of the budget or more, a pan or a zoom asks for none of the new view's tiles that the map does not hold or have waiting. At a pan or a zoom the map decides which tiles to ask for before it checks whether it is back within the budget, so at the first pan or zoom after which it is, it still asks for none of them; the check then ends the pause, and only tiles that were already waiting are asked for. Parts of the new view that only those tiles would fill stay unfilled, and once nothing is left loading the status line can say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The next pan or zoom asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does. Found by reading the code; not run in the app.
```

| # | Clause | Symbol (branch) | |
|---|---|---|---|
| 1 | Bold line | rows 2 to 6 | true |
| 2 | Over budget and at nine tenths or more, no new tiles | `onCameraChange` skip line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. `hasHeadroom` (candidateArmSession.ts) is `HEADROOM_REFETCH_FRACTION` (0.9) times `MAX_RESIDENT_VERTICES`. Tracked (waiting) tiles are excluded by `tileState.has` | true |
| 3 | The map decides before it checks | `handleViewportChange` calls `manager.onCameraChange`, then `canvas.applyTileViewportContext` (`fits`), then `manager.setOverBudget(!fits, …)`. There is no re-plan on the branch | true |
| 4 | The first pan or zoom back within the budget asks for none of them | rows 2 and 3 | true |
| 5 | The check ends the pause; only waiting tiles are asked for | `setOverBudget(false)` calls `drainQueueIfRoom()`, which mints queued tiles and does not plan | true |
| 6 | Those parts stay unfilled | No plan runs until the next `onViewportChanged` | true |
| 7 | The status line can say the sentence | `emitResidencyStatus`, within budget and `settled-partial`, sends `candidate-within-budget` `partial`. `residencyStatusText` renders `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` (no mark) | true |
| 8 | The next pan or zoom asks for them | With the flag false, `onCameraChange` issues new candidates up to `MAX_IN_FLIGHT_TILE_STREAMS` plus `MAX_QUEUED_TILES`, nearest first | true |
| 9 | Found by reading; not run | This draft | true |

Not written:
- A clause that a unit test on main, before main's fix, showed this. E-1's form §0.4 F9 and F11 record the seam test as `{ fails: true }` and quote the seam worker's status line. I did not read the seam build report that observed the red, so I cannot say it. It would be settled by reading that report under state/consults/gates/, whose path the brief does not give.

### Item 98

```text
98. **The map counts against its render budget rows it already holds, so it can let parts of the map go, leave features out of the view, or say that parts of the view are not drawn, when what it holds would fit.**
    When a tile's data arrives, the map counts every row the tile carries against the render budget, including rows it already holds, though it keeps one copy of each row and drops the others. Rows come again, for example, when the tiles of the view carry rows of the first data load after an open or a filter change, which reads up to 10,000 rows from anywhere in the file. When the count goes past the budget, the map lets go of tiles outside the view, farthest first. If that is not enough, it takes only as many of the arriving tile's first rows as the count lets in, marks that tile as not wholly loaded, and the status line says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling. This can happen while every feature in the view is drawn, and it can leave out of the view features that would have fitted. A feature can also go from the view when a tile that was let go held it and a tile in the view carried it too. While the status line says so, a pan or a zoom can leave new parts of the map unfilled (item 97). Applying or clearing a filter, or opening the file again, loads the view from the start, and the same can happen again. Found by reading the code; not run in the app.
```

| # | Clause | Symbol (branch) | |
|---|---|---|---|
| 1 | Bold line | rows 2 to 12 | true |
| 2 | It counts every row, held rows included | `ingestTileBatch` (tileIngest.ts): `projected = totalResidentVertices + batch.totalVertices`, and `incomingVertices: batch.totalVertices` | true |
| 3 | It keeps one copy and drops the others | `TileResidentSet.addBatch` drops ids in `knownIds` (`duplicatesDropped`) | true |
| 4 | Rows come again from the first load | The first look plans its shown view at its terminal (item 64 on the branch). Each tile's query carries the tile's area (`mintAndStart`) | true |
| 5 | Up to 10,000 rows from anywhere | `issueUntiledQuery` with `UNTILED_FIRST_LOOK_ROW_LIMIT` = 10_000 and `bbox` null, from the open and from `applyFilter` | true |
| 6 | Tiles outside the view go, farthest first | `planTileEviction` sorts by distance, descending. Viewport tiles are protected, and `INITIAL_TILE_KEY` is protected while its extent meets the view (`protectionSetFor`). Applied by `evictTile` | true |
| 7 | It takes only the first rows the count lets in | `trimBatchToVertexBudget(batch, remaining)` gives a prefix in which held rows cost their vertices | true |
| 8 | It marks the tile not wholly loaded | `trimmed = overBudget && cut`, then `addBatch(tileKey, toAdmit, trimmed)` and `markTileResidentEmpty(…, partial)` | true |
| 9 | The status line says the sentence, at times with a suffix | `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true)` on `outcome.overBudget`. `emitResidencyStatus` sends `candidate-over-budget` with `viewportTotal: null`. `residencyStatusText` gives the no-total sentence, plus `STALLED_SUFFIX` or `SETTLED_PARTIAL_SUFFIX`; none carries a mark | true |
| 10 | It can happen while every feature in view is drawn | The case of a tile whose rows are all held: the cut rows are all held, and `addBatch` would drop them anyway | true |
| 11 | Features that would have fitted can be left out | Held rows spend `remaining` in the prefix, so rows not held that would fit at zero cost for held rows are cut | true |
| 12 | A feature can go via a let-go tile | `evictTile` step (2) deletes the owned ids. A protected suppressor gets `markTilePartial` and never stored the id | true |
| 13 | Under the sentence, a pan or zoom can leave parts unfilled | Item 97's row 2 | true |
| 14 | A filter change or reopening loads from the start; it can recur | `reissueUnrestricted` calls `manager.clearAll()` and `canvas.clearAllTiles()`; an open starts a new session. The count is unchanged | true |
| 15 | Found by reading; not run | This draft | true |

Not written:
- How long the sentence stands. While the cut tile stays in the cover, `anyPartialInView` makes `fits` false. Whether a refetch with headroom completes it on the branch depends on the refetch's own held rows, which count again (`tileGenerationUntrimmed`, `markTileComplete`). It would be settled by tracing a refetch through `ingestTileBatch` on the branch.

## 2. Item 4's sentence

This goes after the sentence that ends "a line says so when the style, Colour by or the view is not restored." in item 4's v0.2 paragraph. Its neighbour sentence is the advisor's wording (ADV-2026-11-21-06 item 16), not the human's. This sentence is the architect's draft, not the human's.

```text
When the data no longer has a column that the saved filter names, the filter and its cards are put in place as saved, but the map's request for data under them is refused and the map stays empty (item 95).
```

| # | Clause | Symbol (branch) | |
|---|---|---|---|
| 1 | Put in place as saved | `handleReopened` | true |
| 2 | The request is refused | `viewport_query`, then `predicate_admit_error_of`, giving `skp.filter_unknown_column` | true |
| 3 | The map stays empty | `reissueUnrestricted` calls `clearAllTiles`; no stream | true |
| 4 | Item 95 | the item above | true |

## 3. Item 98: the two things of ADV-2026-12-17-46 item 3

(a) v0.1.0, read at b391e43622056324c56d35cc33065305140a8415:

```text
v0.1.0 holds the same fault: its map, too, counts every row a tile carries against the render budget, including rows it already holds.
```

It rests on these symbols at the tag:
- `ingestTileBatch` (tileIngest.ts): `projected = tileSet.totalResidentVertices + batch.totalVertices`, `incomingVertices: batch.totalVertices`, and `trimBatchToVertexBudget(batch, remaining)` with no held-row parameter.
- `TileResidentSet.addBatch`: the `knownIds` duplicate drop.
- `WorkingCanvas.tsx`'s `pushTileBatch`, which calls `ingestTileBatch`.
- `DEFAULT_RESIDENCY_ARM` = "candidate" (residencyArm.ts), and App.tsx's ungated `if (shouldConstructCandidateSession())`.
- `candidateArmSession.ts`, which calls `manager.setOverBudget(true, …)` on an over-budget outcome.

By -46 item 3, this means item 98 says so, and main gets the item earlier as a small piece of its own. The sentence can be appended to item 98's paragraph.

(b) The paragraph for main, read in main's merged code at a4215ef30721ed6ad0340bde33e128352a2d220b, C-3's fix as merged by 662b86bb1570976ac23b89f3c2812729d37d874e. The label is a proposal; the advisor gives labels.

```text
**On `main` after v0.2.0 (not in v0.2.0).** Fixed by C-3's fix (`c3-fix-the-budget-check-counts-what-a-batch-would-add`, pull request 436). When a tile's data arrives, the map counts against the render budget only the rows it does not already hold. It lets tiles go only when those rows do not fit, and it counts each tile it could let go at what that tile would free beyond the arriving tile's rows that it holds, passing over a tile that would free nothing. It cuts the arriving tile's rows only at a row it does not hold that does not fit, and only then does it mark that tile as not wholly loaded and, from that tile's arrival, show the status line's sentence that parts of the view are not drawn to stay within the render budget.
```

| # | Clause | Symbol (main) | |
|---|---|---|---|
| M1 | C-3's fix, PR 436 | The merge commit 662b86bb; the form's PLAN node line | true |
| M2 | It counts only rows not held | `ingestTileBatch`: `incomingNew` over rows with `tileSet.ownerOf(id) === undefined`, and `projected = total + incomingNew` | true |
| M3 | Tiles go only when those rows do not fit | `planTileEviction` is reached only if `projected > maxResidentVertices`, with `incomingVertices: incomingNew` | true |
| M4 | Each tile is counted net | `netVertices` = `tileVertexCount(k)` minus `heldByOwner.get(k)` | true |
| M5 | A tile that frees nothing is passed over | `residentTileKeys` filtered to `netVertices(k) > 0` | true |
| M6 | Rows are cut only at an unheld row that does not fit | `overBudget` is taken again on the unowned rows after eviction. `trimBatchToVertexBudget(…, isHeld)` gives held rows zero cost | true |
| M7 | Only then is the tile marked | `trimmed = overBudget && cut`, then `addBatch(…, trimmed)` | true |
| M8 | Only then, from that arrival, the sentence | `candidateArmSession.ts` calls `manager.setOverBudget(true)` only on `outcome.overBudget`, then `emitResidencyStatus` | true |

## 4. Row 34 (ADV-2026-12-17-46 item 4; C-3 form §2.4)

- **Case 1, the first look's trim raises the flag whatever the place: can be met on the branch, true.**
  - During an open's first look `grid` is null, because the frame is set at the look's terminal (`establishFrameFromExtent`). So `ingestTileBatch` sets `overBudget = true` and trims by feature-order prefix (`trimBatchToVertexBudget`), which does not read place.
  - `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true)` for `INITIAL_TILE_KEY` too; only the cancel excludes it. `emitResidencyStatus` then sends the over-budget sentence.
  - It is met when the first look's up to 10,000 rows carry more vertices than `MAX_RESIDENT_VERTICES`.
- **Case 2, a tile's trim that falls only outside the view: can be met on the branch, true.**
  - A covering tile's query carries the tile's area (`mintAndStart`), which can reach past the view. The trim is a feature-order prefix.
  - `ingestTileBatch` returns `overBudget` and `addBatch` marks the tile partial, whatever the cut rows' place. `anyPartialInView` then tests the tile, not its rows.
  - On the branch the held-row count of item 98 adds to both cases.

## 5. Item 73 against the reopen notice's choice at the tip: true

- **"Refused when that file is missing."** `data_at` (kernel/src/project/mod.rs) takes the project-relative locator first, with no fall-through. `check_inside` gives `CheckRefused::Unresolvable` and `OpenFailure::TargetRefused`. `open_error_of` gives `project_target_segment_unresolvable`, code `project_target_unresolvable` with a `locator` field (protocol/skp/src/v0/error.rs).
- **"The line beside the refusal says …."** `reopenRefusalPlace` gives `REOPEN_LOCATOR_REFUSAL_NOTICE` for `skp.project_target_unresolvable` with `locator`. `RefusalBlock` shows `owner` inside the block. The text matches item 73's paraphrase.
- **"The app does not offer to choose the file again."** `AdmissionPanel`'s `refused` state renders `RefusalBlock`, and `formFamily` is null for a reopen; there is no relink button.
- **"Offered only for a project whose file records no such path …."** `RELINK_CHOICE` renders only in the `not_found` state. `Data::NotFound` arises only in `data_at`'s machine-location arm: `locations.json` absent, no entry, or the recorded path not found. `fileNotFoundNotice` gives S11 or S11-none.
- No corrected sentence is needed.

## 6. Commits read and fence line counts

- Branch: 8a3f6cf1487fb15b2f986e407f90f062eea76091.
- Record and main: a4215ef30721ed6ad0340bde33e128352a2d220b.
- Tag: b391e43622056324c56d35cc33065305140a8415.
- Fence line counts, by me: item 95, 2; item 4 sentence, 1; item 96, 2; item 97, 2; item 98, 2; 3(a), 1; 3(b), 1.

## Files read (all by symbol or region; no Glob)

Record checkout:
- The ADV-2026-12-17-36 ruling, whole; the ADV-2026-12-17-46 ruling, whole; the ADV-2026-12-17-41 ruling, item 6 (its items 7 and 8 came with it as Grep context).
- The audit of 2026-12-05: Part 1's table and evidence, and Part 2's findings.
- E-1's fix form: §0.4 to §2.8.
- C-3's fix form: the header, and §0 to §2.8.
- The C-3 architect draft of 2026-12-16: §4.
- Main's code, for 3(b) only: frontends/shell/src/canvas/tileIngest.ts (from `TileBatchIngestResult` to `trimBatchToVertexBudget`); tileResidentSet.ts `ownerOf`; candidateArmSession.ts, the over-budget call.

Branch, KNOWN-LIMITATIONS.md: the item headings, items 4 to 9, and items 67 to 77.

Branch, frontends/shell/src:
- App.tsx: `applyFilter` and its types, `applyFilterWith`, `handleAdmitted`, `handleReopened`, `reportViewportOutcome`, the `[admitted]` effect's candidate branch, `changeClauses`, `commitFilterChange`, `commitActiveFilter`, `workspaceRef`, the slots `attention.viewportRefusal` and `status.residency`, and the `FilterPanel` use.
- filter: FilterPanel.tsx, whole; predicateInput.ts; ClauseCards.tsx, the line constants.
- command and layout: CommandBar.tsx, whole; commandDraft.ts `commandBarKey`; StudioLayout.tsx `runAction` and the `CommandBar` props.
- workspace: viewTransitions.ts; filterClauses.ts; stepRecorder.ts, its first 87 lines.
- project: openProject.ts, whole; reopenNotices.ts, whole.
- admission: AdmissionPanel.tsx, the render and `formFamily`; RefusalBlock.tsx; formatRefusal.ts.
- residency/candidateArmSession.ts: `HEADROOM_REFETCH_FRACTION`, `isFillComplete`, `currentSettledState`, `emitResidencyStatus` (part), `hasHeadroom`, the over-budget block of `ingestAndMaybeEstablishFrame`, `issueUntiledQuery` (start), `handleViewportChange`, `reissueUnrestricted`.
- residency/residencyStatus.ts: the strings and `residencyStatusText`.
- streaming/tileViewportStreamManager.ts: `onCameraChange` and the tail of `setOverBudget`.
- canvas: tileIngest.ts, its first 235 lines; tileResidentSet.ts, from `addBatch` to `clear`, and `planTileEviction`'s head; WorkingCanvas.tsx, `protectionSetFor`, the ingest call and the fits check; limits.ts; tileGridConstants.ts.
- bootstrap.tsx and package.json (React).

Branch, outside the shell:
- kernel/src/skp.rs: `filter_error_of` and `predicate_admit_error_of`.
- kernel/src/project/mod.rs: `open_error_of` (part), `opened_of`, `data_at`.
- kernel/src/dataset_ref.rs: `RefCheck`.
- engine/src/predicate.rs: `UnknownColumn`.
- engine/src/descriptor.rs: `differing_components`.
- protocol/skp/src/v0/error.rs: the `project_target_*` constructors.

Tag: tileIngest.ts, tileResidentSet.ts `addBatch`, WorkingCanvas.tsx (the ingest call), residencyArm.ts, App.tsx (the candidate branch), candidateArmSession.ts (the over-budget call), all by Grep.

## Paths needed and not given

- The E-1 seam build worker's report under state/consults/gates/. It would settle item 97's not-written test clause.

## Departures

- The brief's first line is kept as given; the branch and commit sit on line 2, beside the verdict the standing format asks for.
- To check clauses I read branch code outside the shell: kernel, engine and protocol, as listed above.
- One Grep (`filter.apply` across workspace/) printed more than the tool shows. The tool saved the full output under the profile folder; I did not open it, and re-ran the search narrower, which gave what I needed.

REPORT PATH: state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md

No call was refused.
