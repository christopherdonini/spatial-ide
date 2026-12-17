C-3 FIX AMENDMENT 1: entered; read at 9c918fcaeb76930d555980e45f62a2d43e191f26; changes 23; points opened 2; size tileIngest.test.ts 129 lines, four files 414 lines past 405

The total passes 405, so under ADV-2026-12-17-03 item 7 this draft goes to the advisor before any commit (point 1). It also opens a second point (point 2).

````text
### Amendment 1 (2026-12-17, the architect's, under ADV-2026-12-17-03)

Post-result amendment (class 1), written after the two form gates' attempt 1 (both FAIL), whose findings are that round's results. Items 4, 5, 8 and 9 also correct the mutation records and their procedure after a gate finding (class 4).

Entered under ADV-2026-12-17-03 items 2 to 9, read at main 9c918fcaeb76930d555980e45f62a2d43e191f26. The sources are the two form gates' reports at attempt 1, `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect.md` (the architect gate) and `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer.md` (the reviewer gate), and the ruling, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-03-c-3s-form-gates-the-architect-writes-amendment-1-from-both-reports-option-b-then-attempt-2.md`. Each Old is byte-copied from this form's body above §10, and a search found each there exactly once. A New marked verbatim is byte-copied from the source named, its quote marks removed. A New marked composed, or the architect's own, is not a byte copy, and its item says what it is made of. None of these words is the human's.

1. **§3, the session test's routing sentence** (ADV-2026-12-17-03 item 2). Old, verbatim, once:
```text
A tile whose query box meets the row's box receives those same bytes.
```
New, verbatim, byte-copied from the reviewer gate's E1, Option A, its §3 New:
```text
A tile whose key is in `tilesCoveringBbox(manager.gridFrame, manager.activeLevel, { xmin: 0, ymin: 0, xmax: 1, ymax: 1 })`, the row's box, receives those same bytes.
```

2. **§4.3, after the Assertions list: the mount, the reading of the frame and the order of the assertions** (ADV-2026-12-17-03 item 2). Old, verbatim, once:
```text
  - every tile that received the row reads complete (`isTileCompleteInCandidateSet`).
```
New, composed. It is the Old, then one bullet holding the reviewer gate's E1, Option A, §4.3 sentences, rewritten for the default level. The architect made these changes; the rest is byte-copied:
- "The session is started with `tileGridLevel: "coarse"`, and" becomes "The session is started at the default level (`DEFAULT_TILE_GRID_LEVEL`, medium), and".
- "at coarse a cell is 0.25" becomes "at medium a cell is 0.125".
- "whose cover is 8 × 6 = 48 tiles, 16 of which receive the row" becomes "whose cover is 14 × 10 = 140 tiles (`tileCoverForBbox`), 8 × 8 = 64 of which receive the row".
- The sentence giving the default level's 140 tiles is dropped, because the reading is now of that level.
- "The stop stands." is dropped, because item 3 changes the stop.
```text
  - every tile that received the row reads complete (`isTileCompleteInCandidateSet`).
- The session is started at the default level (`DEFAULT_TILE_GRID_LEVEL`, medium), and the canvas is mounted at 400 × 300 CSS pixels as `WorkingCanvas.wiring.test.tsx` mounts it. By reading: the first look's extent (0, 0)–(1, 1) gives a frame of base span 2 at origin (−0.5, −0.5) (`deriveTileGridFrame`, metre); at medium a cell is 0.125; the auto-fit shows x −1/3 to 4/3 and y −0.125 to 1.125 (`fitViewStateForBbox`, margin 0.1), whose cover is 14 × 10 = 140 tiles (`tileCoverForBbox`), 8 × 8 = 64 of which receive the row. The four assertions are made in the order listed; at the base the first two hold and the run fails at the third.
```

3. **§4.3, the stop** (ADV-2026-12-17-03 item 2). Old, verbatim, once:
```text
**Stop:** if the plan issues more than 64 tile queries, the work stops and goes to the advisor.
```
New, composed of two verbatim spans joined by one space: the reviewer gate's E1, Option B, New; then the sentence of ADV-2026-12-17-03 item 2 on a count other than 140:
```text
**Stop:** if the plan issues more than 160 tile queries, the work stops and goes to the advisor. By reading, at the default level and a 400 × 300 mount, it issues 140, and 64 receive the row. If the worker's count is not the 140 the reading gives, that is a recorded deviation, and past 160 it is the stop.
```

4. **§4.4, its head: the restore check** (ADV-2026-12-17-03 item 3). Old, verbatim, once:
```text
the restore checked by `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts`
```
New, verbatim, byte-copied from the architect gate's amendment text, item 1:
```text
applied after R1 and R2 have run and the fix and its tests are committed; each mutation is run on both test files of §7, and each restore is checked by `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts` at that commit; the gate checks the same at the head it reads
```

5. **§5, after "The tree": the order of the runs and the two commits** (ADV-2026-12-17-03 item 3). Old, verbatim, once:
```text
- **The tree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell`.
```
New, composed of three parts:
- the Old;
- the Order line: the reviewer gate's E4 Order sentence, with a bullet and a bold label added and with the one change ADV-2026-12-17-03 item 3 orders. Its "then the product change and its commit; then R1, R3," becomes "then R1, with the product change applied, `tileIngest.test.ts` at `<base>` and nothing committed; then the first commit (the next bullet); then R3,";
- the commits bullet, in the architect's own words on the model of E-1's fix form, Amendment 2, item 3.
```text
- **The tree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell`.
- **Order:** the tree first (`npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then `npm run build` in `frontends/shell`); then R2, with the test changes alone on the tree and nothing committed; then R1, with the product change applied, `tileIngest.test.ts` at `<base>` and nothing committed; then the first commit (the next bullet); then R3, M1 to M3, the whole shell and the repository's checks.
- **The commits.** The product change and the test changes of §4, all but the OBSERVED AT lines of the mutation records (§4.4), are committed after R1 and R2 and before the first mutation is applied; that commit is the one each OBSERVED AT line names. The OBSERVED AT lines follow in a second commit.
```

6. **§5, Falsification** (ADV-2026-12-17-03 item 3). Old, verbatim, once:
```text
- **Falsification.** If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit.
```
New, verbatim, byte-copied from the architect gate's amendment text, item 2:
```text
- **Falsification.** R1 and R2 run before any commit of the piece. If R2's seam test passes, the account in §2.1 is wrong. The work stops before any commit.
```

7. **§5, the invalidators** (ADV-2026-12-17-03 item 3). Old, verbatim, once:
```text
  - an unhandled rejection in the head run.
```
New, the same words as the reviewer gate's E4 invalidators: the Old with its full stop made a semicolon, then E4's three invalidators, their words byte-copied, one per bullet, each ended as the list's other bullets are:
```text
  - an unhandled rejection in the head run;
  - a mutation whose run fails, or passes, other than as §4.4 predicts;
  - R3 failing any test;
  - `npx tsc --noEmit` not exiting 0.
```

8. **§4.2, the seam test's existing comment** (ADV-2026-12-17-03 item 4). Old, verbatim, once:
```text
its RECORDED MUTATION line is replaced by M1 below;
```
New, verbatim, byte-copied from the reviewer gate's D1:
```text
its RECORDED MUTATION line and both OBSERVED lines stay as history with the RECORDED EXPECTED FAILURE line; M1 is written as a new RECORDED MUTATION line after them;
```

9. **§4.4, after its last line: the recorded mutations** (ADV-2026-12-17-03 item 4). Old, verbatim, once:
```text
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.
```
New, composed: the Old, then the architect gate's "Recorded mutations" paragraph. The paragraph is byte-copied from its amendment text, item 3: the text after "§4.4 gains, after its last line:". That item's first sentence, on §4.2, is not entered (ADV-2026-12-17-03 item 4).
```text
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.
- **Recorded mutations.** The seam test, 2b, 2c, N2 and R (`tileIngest.test.ts`) and the session test (`candidateArmSession.realIngest.test.tsx`) each carry a comment ending on the line directly above the test's `it(`. It holds a RECORDED MUTATION line naming each mutation predicted to fail the test (the seam test, 2c, R and the session test: M1; 2b: M2; N2: M1 and M3). For each mutation it holds one OBSERVED AT line giving the 40-hex id of the commit the mutation was applied to and the first failing assertion's message as vitest printed it, then "Reverted after observing." The word MUTATION stands within 500 characters of the test's name, as `scripts/plan/verify-mutation.mjs` at `<base>` reads it.
```

10. **§2.5, the prescribed comment: what the trim cuts** (ADV-2026-12-17-03 item 5). Old, verbatim, once:
```text
The trim gives a held row no cost, so a trim cuts only rows that would be admitted, and `overBudget` is true only when such a row is cut.
```
New, verbatim, byte-copied from the architect gate's amendment text, item 4:
```text
The trim gives a held row no cost, so the prefix breaks only at a row this set does not hold that does not fit; the rows after it, held or not, are cut, and `overBudget` is true only when a row this set does not hold is cut.
```

11. **§2.5, the prescribed comment: the verdict after eviction** (ADV-2026-12-17-03 item 5). Old, verbatim, once:
```text
After eviction the verdict is taken again on the rows still held, so the ceiling rests on the admission's own arithmetic.
```
New, verbatim, byte-copied from the reviewer gate's C1, its first pair:
```text
After eviction the verdict is taken again on the rows with no owner, each owner read afresh, so the ceiling rests on the admission's own arithmetic.
```

12. **§2.1, why held rows are kept in the batch** (ADV-2026-12-17-03 item 5). Old, verbatim, once:
```text
A trim that cut held rows would lose their suppressor records, so held rows are kept in the batch, not filtered out before it.
```
New, verbatim, byte-copied from the reviewer gate's C1, its third pair:
```text
Held rows are kept in the batch, not filtered out before it, because `addBatch` records a suppressor only for a held row it sees; a held row after the trim's cut is cut with it, as today, and its tile is then marked partial.
```

13. **§9, the operator row's bound** (ADV-2026-12-17-03 item 6). Old, verbatim, once:
```text
open a file of 10,000 rows or fewer whose vertices are over half the render budget.
```
New, verbatim, byte-copied from the architect gate's amendment text, item 8:
```text
open a file of 10,000 rows or fewer whose vertices are over half the render budget and at most the whole budget (`MAX_RESIDENT_VERTICES`, 2,000,000).
```

14. **§2.6, the list of strings** (ADV-2026-12-17-03 item 7). Old, verbatim, once:
```text
  - the within-budget complete sentence (case `candidate-within-budget`), which can now show where the over-budget sentence showed, and only when it is true.
```
New, the Old, then the architect's own words, from the account in the architect gate's Check 4:
```text
  - the within-budget complete sentence (case `candidate-within-budget`), which can now show where the over-budget sentence showed, and only when it is true.
  - `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` (case `candidate-within-budget`, settled partial): it shows less often, since in test 2c's case a batch of held rows that fits no longer lets a tile go, so the cascade no longer marks a protected suppressor partial with no flag raised; and it can show where the over-budget sentence with `SETTLED_PARTIAL_SUFFIX` showed, when the fill settles incomplete for a cause other than the budget (a covering tile not complete, or a truncated cover), no failure is recorded, and the flag is no longer raised.
  - `SETTLED_PARTIAL_FAILURE_TEXT` (case `candidate-within-budget`, settled partial-failure): it can show where the over-budget sentence with `SETTLED_PARTIAL_SUFFIX` showed, when a covering failure is recorded and the flag is no longer raised.
  - Each of these two shows only when what it says is so. ADV-2026-12-17-03 item 7 applies ADV-2026-12-16-39 item 2's three conditions to them as to the four above, and §5's stop on strings stands for all six.
```

15. **§2.7, the first-look route** (ADV-2026-12-17-03 item 7). Old, verbatim, once:
```text
E-1's re-plan clears it at the terminal and issues the covering tiles.
```
New, verbatim, byte-copied from the architect gate's amendment text, item 5:
```text
At the terminal, `handleViewportChange`'s `manager.setOverBudget(!fits, …)` clears it, and E-1's re-plan then issues the covering tiles.
```

16. **§0.4, F6** (ADV-2026-12-17-03 item 7). Old, verbatim, once:
```text
As listed in this draft's facts:
```
New, verbatim, byte-copied from the architect gate's amendment text, item 6:
```text
By symbol:
```

17. **§2.3, the trimmed batch's total** (ADV-2026-12-17-03 item 7). Old, verbatim, once:
```text
- The admitted vertices are at most `remainingVertices`, so the ceiling holds structurally (C4).
```
New, verbatim, byte-copied from the architect gate's amendment text, item 7:
```text
- The admitted vertices are at most `remainingVertices`, so the ceiling holds structurally (C4). The trimmed batch's `totalVertices` stays the sum of its kept rows' ring lengths, held rows included, not the prefix's cost.
```

18. **§7, the size of `tileIngest.test.ts`** (ADV-2026-12-17-03 item 7). This is the architect's count.
- By items 8 and 9, the mutation records add 11 lines to `tileIngest.test.ts`. Each is one physical line, as the seam test's own record lines are.
  - A RECORDED MUTATION line for each of the seam test, 2b, 2c, N2 and R: 5 lines.
  - An OBSERVED AT line for each predicted mutation (the seam test M1; 2b M2; 2c M1; N2 M1 and M3; R M1): 6 lines.
- §7's 120 counted §4.2's replaced line as 2 (one deleted, one added). Under item 8 nothing is deleted, and the added line is one of the 11.
- The file's figure is therefore 120 − 2 + 11 = 129, and the four files' total is 405 − 2 + 11 = 414, which is past 405.
- The session test's record adds 2 lines (M1's RECORDED MUTATION and OBSERVED AT) inside its declared 200, which is not changed here.
- The stop past 450 stands.

Old, verbatim, once:
```text
  - `tileIngest.test.ts`: at most 120 (§4.1 with test R, and §4.2);
```
New, the architect's own:
```text
  - `tileIngest.test.ts`: at most 129 (§4.1 with test R, §4.2, and §4.4's recorded mutations);
```

19. **§7, the total** (ADV-2026-12-17-03 item 7; the count is in item 18). Old, verbatim, once:
```text
  - in all, at most 405 over 4 files.
```
New, the architect's own:
```text
  - in all, at most 414 over 4 files.
```

20. **§4.1, 2c's delivery** (ADV-2026-12-17-03 item 8). Old, verbatim, once:
```text
Then `0:0` delivers ids 1 to 3 at cap 900
```
New, verbatim, byte-copied from the reviewer gate's E3:
```text
Then `0:0` delivers ids 1 to 3 at 100 at cap 900
```

21. **§4.1, N2's delivery** (ADV-2026-12-17-03 item 8). Old, verbatim, once:
```text
Then `0:1` delivers ids 1, 2, 3 and 50 at cap 900
```
New, verbatim, byte-copied from the reviewer gate's E3:
```text
Then `0:1` delivers ids 1, 2, 3 and 50 at 100 at cap 900
```

22. **§4.3, the stand-in canvas** (ADV-2026-12-17-03 item 8). Old, verbatim, once:
```text
  - The canvas is then a fake typed as `WorkingCanvasHandle` (`WorkingCanvas.tsx`). Its `pushTileBatch` calls the real `ingestTileBatch` on a real `TileResidentSet`, and its `applyTileViewportContext` does what the canvas's own body does, with the real `planTileEviction` and `anyPartialInView`.
```
New, the same words as the reviewer gate's D4: the Old, then D4's two points. Their text is byte-copied and indented as sub-bullets of the Old.
```text
  - The canvas is then a fake typed as `WorkingCanvasHandle` (`WorkingCanvas.tsx`). Its `pushTileBatch` calls the real `ingestTileBatch` on a real `TileResidentSet`, and its `applyTileViewportContext` does what the canvas's own body does, with the real `planTileEviction` and `anyPartialInView`.
    - its `pushTileBatch` decodes with the real `decodeBatch`, or else names what builds the batch;
    - its `getResidentCounts`, `isTileCompleteInCandidateSet`, `isTilePartial` and mark methods read the same `TileResidentSet`.
```

23. **§1, after "Not claimed"** (ADV-2026-12-17-03 item 8, the reviewer gate's D3). Old, verbatim, once:
```text
  - anything on `release/v0.2`.
```
New, the Old, then the architect's own sentence:
```text
  - anything on `release/v0.2`.
- No ADR is amended: ADR-028 is cited (§0.1) and kept, and nothing on the wire changes.
```
````

**1. Clause checks** (each New that states a fact about the code, checked at 9c918fca)
- **Item 1.** `tilesCoveringBbox(frame, level, bbox)` exists in `frontends/shell/src/canvas/tileGrid.ts`. The session handle has `manager: TileViewportStreamManager` (`candidateArmSession.ts`). `TileViewportStreamManager` has the getters `gridFrame` (typed `TileGridFrame | null`) and `activeLevel`. Code needs a non-null assertion on `gridFrame`; `candidateArmSession.refillKeepsView.test.ts` already writes it that way (`p.session.manager.gridFrame!`). The words hold as prose.
- **Item 2.**
  - The default level is medium. `DEFAULT_TILE_GRID_LEVEL` is `"medium"` (`tileGridConstants.ts`), and the session passes `deps.tileGridLevel ?? undefined`.
  - The cell is 0.125. `TILE_GRID_DIMENSIONS.medium` is 16, and `cellSizeForLevel` gives 2/16.
  - The frame has base span 2 at origin (−0.5, −0.5). In `deriveTileGridFrame`, `MIN_ANCHOR_SPAN.metre` is 1 and `PAD_FACTOR` is 2. The refillKeepsView mock gives `crsUnit: "metre"`.
  - The mount is 400 by 300: `WorkingCanvas.wiring.test.tsx`'s `size = { w: 400, h: 300 }` through `clientWidth` and `clientHeight`.
  - The fit gives 240 px/m. `fitViewStateForBbox` with margin 0.1 leaves a usable 320 by 240, so 240 is the smaller fit. That gives a span of 5/3 by 1.25 about the centre (0.5, 0.5).
  - The shown box's exact derivation (`computeAuthoritativeViewportBbox`) is the reviewer's reading; I did not read `viewportBbox.ts`.
  - The cover is 140 tiles. The half-open `coveringIndexRange` gives columns 1 to 14 and rows 3 to 12, so 14 × 10 = 140.
  - 64 tiles receive the row. For the row's box (0,0) to (1,1), columns and rows run 4 to 11 (the end index is an integer, so 1 is taken off it), so 8 × 8 = 64.
  - Nothing is truncated: `MAX_QUEUED_TILES` is 512.
  - At the base, the run fails at the third assertion. The first look's 4 vertices fit within 7. A covering tile's row projects 8 > 7, and INITIAL is protected, so nothing is evicted. `remaining` is 3, so the 4-vertex row is trimmed away, and `trimmed` marks the tile partial. The total stays 4, so assertions 1 and 2 hold. The session then raises the flag, and `emitResidencyStatus` sends `candidate-over-budget`, so assertion 3 fails.
- **Item 3.** Holds by item 2's arithmetic.
- **Item 4.** After a correct restore, `git diff --exit-code HEAD -- <path>` compares the working tree with the first commit, which holds the fix. It therefore exits 0, which is the reviewer's E2 reading.
- **Item 8.** The describe block "C-3: the budget check on a batch of rows the map already holds" in `tileIngest.test.ts` holds one RECORDED EXPECTED FAILURE line, two OBSERVED lines and one RECORDED MUTATION line, as D1 names them.
- **Item 9.** I read `scripts/plan/verify-mutation.mjs` at 9c918fca.
  - `MUTATION_WINDOW` is 500.
  - `hasMutationMention` tests `/mutation/i` within 500 characters on either side of the name, in the changed test file.
  - A test counts as new when its `it(` line falls in an added range of `base...head`. The seam test's `it(` line changes when its mark is removed, so it counts as new too.
  - The paragraph names the tool at `<base>`, the worker's merge base. That commit is resolved at the work.
- **Item 10.** `trimBatchToVertexBudget` breaks when `vertices + featureVertices > remainingVertices` and returns `ids.slice(0, count)`. Under §2.3 a held row costs 0, so the prefix never breaks at a held row. Under §2.2, the verdict is true exactly when the new rows exceed what remains, which is exactly when the prefix breaks at such a row.
- **Item 11.** This rests on the code the form specifies. §2.2's verdict counts rows with no owner after eviction, and §2.3 reads `ownerOf` after eviction. `ownerOf` does not exist yet; §2.1 adds it.
- **Item 12.**
  - `addBatch` records suppressors only inside its `knownIds.has(id)` branch, and only under `idOwner.get(id) !== tileKey`.
  - The trim runs only when `overBudget` is true (`ingestTileBatch`). When a held row after the break is cut, `trimmed` is true, so `addBatch(tileKey, toAdmit, true)` runs `markTileResidentEmpty(tileKey, true)`.
- **Item 13.** `MAX_RESIDENT_VERTICES = 2_000_000` (`limits.ts`).
- **Item 14.**
  - `emitResidencyStatus`: when `manager.overBudget` is true, it sends `candidate-over-budget` with `settled: "partial"` for both settled-partial and settled-partial-failure, so the text is the base sentence plus `SETTLED_PARTIAL_SUFFIX`. Otherwise settled-partial-failure gives `SETTLED_PARTIAL_FAILURE_TEXT`, and settled-partial gives `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` (`residencyStatusText`).
  - The settled-incomplete causes are those `isFillComplete` checks: `lastCoveringTruncated`, `failedCoveringTerminals`, and `isTileCompleteInCandidateSet` over the covering keys.
  - The cascade mark is `evictTile`'s, through `markTilePartial` on a protected suppressor.
- **Item 15.** `handleViewportChange` calls `manager.setOverBudget(!fits, …)`, with `fits` from `applyTileViewportContext`, which:
  - returns true when there is no grid;
  - otherwise plans with `incomingVertices: 0`, and is partial-aware through `anyPartialInView`, which never names `INITIAL_TILE_KEY`.
  At the first-look terminal, after a trim at the budget, the total is at or under the cap and no covering tile is resident yet. So `fits` is true and the flag clears.
- **Item 17.** The trim today returns `totalVertices: vertices`, the ring-length sum of the kept rows. `addBatch` adds `trimmed.totalVertices`: it uses the batch as it is when `duplicatesDropped === 0`, and otherwise recomputes the ring sum.
- **Items 20 and 21.** `batch(…)` defaults `verticesPerFeature = 1` (`tileIngest.test.ts`). The 100-vertex arithmetic is the reviewer's Check 2, which I re-derived for 2c.
- **Item 22.**
  - `decodeBatch` is exported from `canvas/decodeBatch.ts`.
  - `WorkingCanvasHandle` has `getResidentCounts`, `isTileCompleteInCandidateSet`, `markTilePartial`, `markTileComplete` and `markTileResidentEmpty`.
  - It has no `isTilePartial` (point 2).
- **Item 23.**
  - §8 item 3 bounds the product files to `tileIngest.ts` and `tileResidentSet.ts`.
  - Their imports are canvas-local only: `decodeBatch` types, `tileResidentSet`, `tileGrid`, `tileGridConstants` and `viewportBbox` types. No protocol module is imported.
  - ADR-028 is cited in §0.1 and kept, as the architect gate's Check 2 found.

**2. Other sentences of the form that a change would make untrue**
- **§0.1, the ADV-2026-12-16-39 bullet,** its item 5 ("the ceiling of 405 lines over four files with its stop (§2.7, §7)"), and **the header line placing item 5 "in §2.7 and §7".** Both stay true as an account of that ruling. But if the advisor takes items 18 and 19, §7 no longer reads 405 (point 1).
- **§4.2's bullet on the RECORDED EXPECTED FAILURE and OBSERVED lines staying as history:** not made untrue. It overlaps item 8's New.
- Otherwise none.

**3. Points opened**
1. **The size is past 405.** By the declared figures, `tileIngest.test.ts` goes to 129 and the total to 414, with the stop past 450 unchanged. Under ADV-2026-12-17-03 item 7 the draft comes to the advisor before any commit. Related facts for the advisor:
   - (a) The reviewer gate's place-by-place estimate, plus these 13 record lines, gives about 330 to 390. That is inside 405, so keeping 120 and 405 as ceilings with slack is open to the advisor; I do not choose.
   - (b) The ruling counts only the unit test file. Whether the session test's 200 takes its 2 record lines is not settled. Item 18 keeps it at 200.
   - (c) Items 18 and 19 change declared values before any code and any result. This is not class 8, which records an overrun with §7 not edited, and the ruling names no class for it.
   - (d) If 414 is taken, the §0.1 and header pointers named in section 2 may want a cite fix.
2. **D4's second point, entered as given (item 22), names `isTilePartial` among the stand-in canvas's methods.** `WorkingCanvasHandle` has no such method. `isTilePartial` belongs to `TileResidentSet`, and the canvas's `applyTileViewportContext` passes it to `anyPartialInView` as a callback (`WorkingCanvas.tsx`). This is a Documentation finding on the fallback path only. Words, if the advisor wants them: "its `getResidentCounts`, `isTileResidentInCandidateSet`, `isTileCompleteInCandidateSet` and mark methods, and the `isTilePartial` its `applyTileViewportContext` passes to `anyPartialInView`, read the same `TileResidentSet`."

**4. Files read** (all under D:/wt/read-c3am1-1217)
- **Whole:**
  - `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-03-c-3s-form-gates-the-architect-writes-amendment-1-from-both-reports-option-b-then-attempt-2.md`
  - `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect.md`
  - `state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer.md` (with the custodian's withheld span)
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`
  - `frontends/shell/src/canvas/tileIngest.ts`
- **In part:**
  - `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md` (Amendment 1's head and items 1 to 4, Amendment 2 whole, headings by grep)
  - `frontends/shell/src/canvas/tileIngest.test.ts` (head and helpers, the last two describe blocks, test names and record lines by grep)
  - `frontends/shell/src/canvas/tileResidentSet.ts` (`addBatch`, imports, private fields by grep)
  - `frontends/shell/src/canvas/tileGrid.ts` (`MIN_ANCHOR_SPAN`, `deriveTileGridFrame`, `cellSizeForLevel`, `coveringIndexRange`, `coveringIndexRanges`, `tilesCoveringBbox`, `tileCoverForBbox`)
  - `frontends/shell/src/canvas/tileGridConstants.ts` (by grep)
  - `frontends/shell/src/canvas/extent.ts` (`fitViewStateForBbox`)
  - `frontends/shell/src/canvas/limits.ts` (by grep)
  - `frontends/shell/src/canvas/WorkingCanvas.tsx` (handle methods by grep, the start of `applyTileViewportContext`'s body, `isTilePartial` by grep)
  - `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` (by grep)
  - `frontends/shell/src/residency/residencyStatus.ts` (the strings and `residencyStatusText`)
  - `frontends/shell/src/residency/candidateArmSession.ts` (`isFillComplete`, `currentSettledState`, `emitResidencyStatus`, part of `handleViewportChange`, greps)
  - `frontends/shell/src/residency/candidateArmSession.refillKeepsView.test.ts` (by grep)
  - `scripts/plan/verify-mutation.mjs` (header, `hasMutationMention`, `runVerifyMutation`, `parseArgs`)
  - `docs/PREREGISTRATION-TEMPLATE.md` (amendment classes 1 to 9)
- **Not opened:** the tool saved one Grep's output under <profile>; I did not open it.

REPORT PATH: state/drafts/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-amendment-1-architect.md
No call was refused.
