C-3 FACTS AT THE E-1 MERGE: facts 10 (hold 9, hold with a difference 1, do not hold 0, cannot say 0); E-1 symbols the form touches 3 (hold 3, do not hold 0, cannot say 0); base commands can exit 0; findings for the advisor 0 — main (detached) @ 22df9c59011d2ab7101ae5b07237f556e763c5ed

**Verdict:** pass. This is a reading, not a gate. I found no Correctness, Evidence or Documentation finding. No decision is missing.

## Check 1: the facts at the checkout

All of these are paraphrase, read at 22df9c59.

| Fact | Result | What it rests on | Difference, and whether E-1 made it |
|---|---|---|---|
| F1, the count | holds | `frontends/shell/src/canvas/tileIngest.ts`, `ingestTileBatch`: `projected` uses `batch.totalVertices`, duplicates included, and the same value is the plan's `incomingVertices`. The "Ordering note, disclosed" paragraph is still there. | none |
| F2, the held rows | holds | `frontends/shell/src/canvas/tileResidentSet.ts`, `TileResidentSet`: `knownIds` and `idOwner` are private and kept in step. `addBatch` counts a held row, records a suppressor unless `idOwner` names the delivering tile, calls `markTileResidentEmpty(tileKey, partial)` whatever it keeps, and adds the kept rows' ring lengths. | none |
| F3, the plan | holds | the same file, `planTileEviction`: the early `{ evict: [], overBudget: false }`, the non-protected and non-reserved tiles sorted farthest first, the reserved keys last (only those the view does not hold), and `overBudget` set as `projected > max` | none |
| F4, the cascade | holds | the same file, `TileResidentSet.evictTile`: it cascades to the owned ids' unprotected suppressors and calls `markTilePartial` on a protected one | none |
| F5, the trim | holds | `tileIngest.ts`, `trimBatchToVertexBudget`: the largest whole-feature prefix. By Grep, its only code callers are `tileIngest.ts` and `tileIngest.test.ts`. `frontends/shell/RESULTS.md` mentions it as text and does not call it. | none |
| F6, the flag at the session | holds with a difference | `frontends/shell/src/residency/candidateArmSession.ts`: `ingestAndMaybeEstablishFrame` sets the flag on any over-budget outcome. `emitResidencyStatus` sends `candidate-over-budget` while the flag is set. `handleViewportChange` calls `manager.setOverBudget(!fits, …)`. In `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `onCameraChange` still has the skip line on `overBudgetFlag && !headroomDespiteOverBudget`, and `drainQueueIfRoom` returns while the flag is set. `onTerminal` calls `markTileComplete` after an untrimmed refetch. | E-1 made it. `handleViewportChange` now reads `plannedUnderFlag = manager.overBudget` before the guarded plan. After `setOverBudget`, when `plannedUnderFlag` and `fits` both hold, it plans once more inside the `suppressNestedSupersededEmit` try/finally, counts what that plan issues, and sends `candidate-fill-progress` once if `manager.trackedTileCount > 0`. Where the flag is set and cleared does not change. C-3's §2.7 already states this route (Amendment 1 item 15). |
| F7, the first-look route | holds | `candidateArmSession.ts`, the untiled sink's `onTerminal`: the block guarded by terms (i) to (viii) calls `handleViewportChange(box)` when `!hasPlanned` and the terminal is Completed. `handleViewportChange` passes `FIRST_LOOK_PROTECTED_KEYS` as `extraProtectedKeys` while `firstLookRunningExtent` meets the view, and `protectionSetFor` (`WorkingCanvas.tsx`) adds them to the protected set. `anyPartialInView` (`WorkingCanvas.tsx`) reads only membership or covering, and neither ever holds `INITIAL_TILE_KEY`. | E-1 changed none of the three as worded. The function the terminal calls now carries E-1's block (see F6). |
| F8, the canvas under test | holds | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`: it mocks `@deck.gl/core` with `Deck` replaced, mocks `./limits` through `importOriginal`, imports `attributeBatchIpc`, and calls `pushTileBatch(INITIAL_TILE_KEY, …)`. E-1 did not touch the file. | none |
| F9, the seam test | holds | `frontends/shell/src/canvas/tileIngest.test.ts`: the test of that name still carries `{ fails: true }` | none |
| F10, the refetch's completion | holds | `candidateArmSession.ts`: `ingestAndMaybeEstablishFrame` folds `!outcome.overBudget` into `tileGenerationUntrimmed` for tiles other than `INITIAL_TILE_KEY`. The manager's `onTerminal` calls `markTileComplete` on Completed when the handle matches and `allUntrimmed` holds. `hasHeadroom` compares against `HEADROOM_REFETCH_FRACTION` (0.9) times `MAX_RESIDENT_VERTICES`. The test "the sticky-partial exit: …" in `candidateArmSession.test.ts` is still there, with `pushTileBatch` stubbed. | none to the fact. In that test the step-3 camera change now also runs E-1's block: the stub reads a fit, so the block re-plans (adding nothing, since the tile is already tracked) and sends `candidate-fill-progress`. The test asserts on neither of those. It passed at 958db778 (the reviewer's second read: 113 of 113 in the two files). E-1's re-plan cannot refetch a partial resident tile, because such a tile in the cover makes `fits` false through `anyPartialInView`. |

## Check 2: what E-1 changed that the form touches

| E-1 symbol | Where C-3 names or relies on it | C-3's change, predictions and bound |
|---|---|---|
| `handleViewportChange` (`plannedUnderFlag`, the re-plan block, the clearing event) | F6, F7, §2.7's first-look route (Amendment 1 item 15), §4.3 step 2, Amendment 2 item 2 | **Holds.** C-3's change is in `tileIngest.ts` and `tileResidentSet.ts` only. In §4.3's session test the first look (4 vertices under a cap of 7) fits, so the flag is clear at the terminal's plan and E-1's block does not run. At the head no tile batch raises the flag, so the block never runs. At the base (R2) and under M1, the first covering tile that receives the row is trimmed to 0 rows and marked partial in the view. Every later `fits` therefore reads false, the block cannot run, and `drainQueueIfRoom` mints nothing while the flag is set, as Amendment 2 item 2 predicts. The 140-tile cover is unchanged. The block's event is `candidate-fill-progress`, not `candidate-over-budget`, so C5 and the session test's no-over-budget assertion are not affected. R1, R2, M1 to M3 and §7 hold as written. |
| `residencyStatus.ts`, the second "Declared gap" line of `residencyStatusText`'s block comment (now carrying Amendment 5's clause; Grep finds it once) | §2.6's three conditions, §5's second base command, §8 item 5, §9 | **Holds.** It is a comment line only: no string's words and no code that builds a shown line changed (E-1's architect build gate §2; the reviewer's second read §3). C-3 still keeps the file out of its diff. |
| `candidateArmSession.test.ts` (E-1 edited the file; F10's test is not among E-1's changed tests) | F10, C6's second half | **Holds.** The test is unchanged in what it asserts and passes at E-1's head (see the F10 row). C-3 does not edit the file. |

E-1 did not change `ingestAndMaybeEstablishFrame`, `emitResidencyStatus` (M4 was applied and restored), `drainQueueIfRoom`, `markTileComplete`, `protectionSetFor`, `anyPartialInView` or the untiled sink. Its architect build gate §8 item 4 and its reviewer second read §1 confirm only `candidateArmSession.ts` and `residencyStatus.ts` among product files.

## Check 3: §5's base commands

**Both can exit 0, by what I can read.** I ran no git command, so I can prove neither.

- **First command** (7ccfab00 to `<base>`, six canvas and streaming files): E-1 touched none of the six. Its §2.7 says so, and its build gates confirm a four-file diff. C-3's reviewer form gate (attempt 1) recorded the six as unchanged from 7ccfab00 to 0455abfe. At the checkout, `tileIngest.ts` still holds the pre-fix check and the seam test still carries its mark. I cannot see whether any other merge between 0455abfe and 22df9c59 touched them. The worker's run of the command decides that, and its stop stands.
- **Second command** (`631693f7cb646574565695faaa4299a8011f4598` to `<base>`, `candidateArmSession.ts` and `residencyStatus.ts`): the commits on main after the merge that I can see, up to 22df9c59 (22df9c590, and 626e4cbf7 if it follows the merge), are both `docs:` records commits by their subjects. At the checkout, `candidateArmSession.ts` holds E-1's block as merged, and `residencyStatus.ts` holds Amendment 5's line exactly once. By reading, neither file changed after 631693f7. I cannot prove byte equality without git.

## Check 4: findings for the advisor

None.

Observation, not a finding: in §4.3's session test the cap of 7 puts the headroom line at 6.3, so a total of 4 leaves headroom at the base. That affects only a plan run under the flag. It does not affect the drain that Amendment 2 item 2 relies on, and it is not E-1's change.

## Files read (full paths)

- D:/wt/read-c3facts-1217/governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md (whole)
- D:/wt/read-c3facts-1217/governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md (whole)
- D:/wt/read-c3facts-1217/state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-architect.md (whole)
- D:/wt/read-c3facts-1217/state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-reviewer-second-read.md (whole)
- D:/wt/read-c3facts-1217/state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-reviewer.md: found by Glob, not opened. The second read covers what changed from K to N.
- D:/wt/read-c3facts-1217/state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-architect-attempt-2.md (its Check 4 and the start of its findings), plus Grep hits in the C-3 form gate reports for attempts 1 and 2
- D:/wt/read-c3facts-1217/frontends/shell/src/residency/candidateArmSession.ts (`handleViewportChange`, `emitResidencyStatus`'s over-budget branch, `tileGenerationUntrimmed`, `hasHeadroom`, the manager's `residency`, `onBatch`, `onTileSuperseded` and `onTerminal`, `ingestAndMaybeEstablishFrame` up to its budget cancel, the untiled sink's terminal blocks)
- D:/wt/read-c3facts-1217/frontends/shell/src/residency/residencyStatus.ts (Grep only, the gap line)
- D:/wt/read-c3facts-1217/frontends/shell/src/streaming/tileViewportStreamManager.ts (Grep: `setOverBudget`, the skip line, `drainQueueIfRoom`)
- D:/wt/read-c3facts-1217/frontends/shell/src/canvas/tileIngest.ts (`ingestTileBatch`, `trimBatchToVertexBudget`)
- D:/wt/read-c3facts-1217/frontends/shell/src/canvas/tileResidentSet.ts (the fields, `addBatch`, `evictTile`, `clear`, `planTileEviction`)
- D:/wt/read-c3facts-1217/frontends/shell/src/canvas/WorkingCanvas.tsx (`protectionSetFor`, `anyPartialInView`)
- D:/wt/read-c3facts-1217/frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx (Grep only)
- D:/wt/read-c3facts-1217/frontends/shell/src/canvas/tileIngest.test.ts (Grep only, the seam test)
- D:/wt/read-c3facts-1217/frontends/shell/src/residency/candidateArmSession.test.ts (the sticky-partial exit test)

Departures from the brief: the first line also names the branch and commit, as round 25 item 2 requires, and a Verdict line follows it.

REPORT PATH: state/consults/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-facts-read-again-at-the-e1-merge-architect.md

No call was refused.
