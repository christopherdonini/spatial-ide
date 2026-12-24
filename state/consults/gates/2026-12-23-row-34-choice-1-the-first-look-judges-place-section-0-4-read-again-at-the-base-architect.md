VERDICT: GO WITH AN AMENDMENT — row 34 choice 1, section 0.4 read again at e9d80ef05: facts that hold 7 of 9, in other words 2, no longer 0; symbols of §2 changed by lead A 0; base predictions stand; mutations without their line 0; stops 2

Everything below is by reading; nothing was run. "The session" is `frontends/shell/src/residency/candidateArmSession.ts`. "The canvas" is `frontends/shell/src/canvas/WorkingCanvas.tsx`. "The fitted-view piece" is the merge e9d80ef0580261bbd34d91743aa4e7101c7869ca. "The half" is the second half of the guard. "The wait" is the session's ordinary wait before a plan.

**The two stops, both for the advisor before the first commit of code:**
1. Keep or drop the half (part 6). My advice is to **keep it** until the larger-window node is repaired.
2. By its letter, the last stop of §5 is met: the fitted-view piece changed three symbols that §2 edits. Amendment 2 already names them, and §2 still says the right thing about each (part 3). I ask only that it be recorded as closed.

## 1. F1 to F9

- **F1: holds.** `ingestTileBatch`, `trimBatchToVertexBudget`.
- **F2: holds.** `ingestAndMaybeEstablishFrame`.
- **F3: holds.** `handleViewportChange`, `applyTileViewportContext`, `anyPartialInView`. Neither the covering set nor the membership names `INITIAL_TILE_KEY`. The predicate the latch reads is another one now (part 2).
- **F4: in other words** (the untiled `onTerminal` in `issueUntiledQuery`). Its first sentence holds. Line to enter: "The flag then stands until the next plan: that of the next camera change, or that of a fitted view still in the wait when the look ends."
- **F5: holds.** `pushTileBatch`. The outcome now also says when that fit ran (`cameraFitted`).
- **F6: holds.** `resetFitForNewGeneration`.
- **F7: holds.** `shownViewportBbox`. It answers null with no camera or at a zero size.
- **F8: holds.** `emitResidencyStatus`, `settledState`, `isFillComplete`. "No look running" is read as no look handle, which is also the state between a reissue and its mint.
- **F9: in other words** (`reissueUnrestricted`, `applyFilter`, `endCandidateSession`). All of it holds but the end of its fourth sentence. Line to enter: "and its plan still runs, unless the first batch that fits the map comes inside the wait on a map with a size: the fitted view then takes the move's place in the wait."

No fact fails, so the piece does not stop on §0.4.

## 2. The seven things beside them

1. **The block of F2.** Unchanged in what it does. The fitted-view block now stands after it, outside its `if`. A batch can therefore raise the flag and put the fitted view in the wait. That view's plan then sets the flag again.
2. **The predicate the latch reads.** `TileResidentSet.isTileCutShort`: trimmed at the budget, or stopped before its end. A lost row does not count, and neither does a failure by itself.
3. **The look's terminal.** After a plan it emits and does not plan. With no plan, no pending change and no Cancel, a clean end plans the shown view.
4. **`isFillComplete` and the residency accessor.** Both read `isTileWhole`: complete on the canvas, and not in `tilesEndedShort`. `isFillComplete` still loops over each covering tile, so M9 has its line.
5. **Where the failed-load sentence is cleared.** In `emitResidencyStatus`, by its existing send of `candidate-fill-progress` when a plan leaves tiles to fetch. For a first look that failed before any plan, `handleViewportChange` clears it through `firstLookFailureStanding`. S8 makes no plan after the failure, so its final sentence stands.
6. **`relinquishFill`.** It marks a stopped tile partial only when its key is not in `tilesEndedShort`. It sets `hasPlanned` false and stops the look only when a frame exists. It does not cancel the wait. §2 does not touch it.
7. **Lead A's note on ADR-028 against §2.7.** No conflict. The note speaks of tiles and of the latch, and the look is neither a covering tile nor counted there. The fitted-view note does not conflict either: it says the latch, the protection and the cover are unchanged. §2.7's "no note" stands.

## 3. §2, member by member

| §2 | Can it be made as written, at the place named? |
|---|---|
| 2.1 `bboxesIntersect` to `extent.ts` | Yes. Its one product use is in `handleViewportChange`. |
| 2.2 `viewBox`, `cutOnlyOutsideView` | Yes. The place is after the trim and before `tileSet.addBatch`. `extentOfBatch` can take one row's parts, and `tileSet.ownerOf` answers whether a row is held. A row that was lost is not held, so it rightly counts as cut. |
| 2.3 `viewBox` for the look only; one local function for the shown box | Yes. `shownViewportBbox` now has two session callers. Its answer stays the same. |
| 2.3 the three-valued ref | Yes. `reportViewport` is the one place that reports. The fit in `pushTileBatch` and `clearAllTiles` are as the form describes. |
| 2.3 `TileBatchIngestOutcome.cutOnlyOutsideView` | Yes, beside the new `cameraFitted`. |
| 2.4 the condition on the over-budget block | Yes. Only that `if` changes. The fitted-view block below it must stay outside it. |

- **Lead A** changed no symbol that §2 edits. It changed the manager's `onTerminal`, `isFillComplete`, the residency accessor, `emitResidencyStatus`, `relinquishFill`, `reissueUnrestricted` and the look's terminal, and added `isTileWhole` and `tilesEndedShort`.
- **Leads B and C** changed `clearTile`, the predicate in `applyTileViewportContext`, and the resident set. §2 edits none of these.
- **The fitted-view piece** changed `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`, and the doc comment of `shownViewportBbox`. The judgement in §2.2 comes before the fit, and the fitted-view block comes after the flag, so the two changes do not cross.
- **Words of §2 that are no longer whole:** the two "until the next camera change" entries of §2.6, its entry "An auto-fit after a plan", and §2.3's "Why the second half of the guard". All are in the block of part 5.
- **§2.5:** its four moments stay the whole list only if the half is kept (part 6).

## 4. §4

**The base predictions of §4.3 stand.**
- **S1, S2, S4** fail only at the no-over-budget assertion. The plan at the look's end sets the flag again. In S2 the look's protected extent is that of its admitted rows, so the look can be let go for row 2.
- **S7, S8** fail at both assertions. No plan follows the flag, and `keepCamera` means no fit, so no fitted view waits.
- **S3, S5, S6, S10** pass. No fitted view is planned before their assertions.
- **S9** passes when read directly after the look's batch. A tile's batch makes the fit and the fitted view waits. The look's [1, 2] finds row 1 held and cuts row 2, and the flag goes up. The fitted view's plan can clear it one wait later.
- **U1 to U4** fail because the field does not exist.

**The mutations.** Every line named in §4.5 is on main or is made by §2. M9's line is the loop in `isFillComplete`. M10 is still predicted to fail S9.

## 5. The text to enter

```text
### Amendment 3, 2026-12-23 (class 3, lines of record and words, before any code; the re-read of §0.4 that §0.3 and Amendment 2 order)

No claim, test, mutation, ceiling or shown string changes here. Everything is by reading, at main e9d80ef0580261bbd34d91743aa4e7101c7869ca.

- **The merges beneath this branch (§0.3).**
  - The repair of leads B and C: cb949856091a0d3374d894c5a0d9bda27dc46135 (pull request 467).
  - The repair of lead A: cf85993b26586b15e91ab1a8b8c4c597e649f537 (pull request 470).
  - The fit after a move is planned: e9d80ef0580261bbd34d91743aa4e7101c7869ca (pull request 472). It is the latest, and the later merge of §5's base check.
- **F1, F2, F3, F5, F6, F7 and F8 hold as written.** Beside F3: the latch reads `isTileCutShort`, a tile trimmed or stopped before its end. Beside F8: `isFillComplete` and the residency accessor read each tile through `isTileWhole`.
- **F4, last sentence, holds in these words:** the flag then stands until the next plan: that of the next camera change, or that of a fitted view still in the wait when the look ends.
- **F9, the end of its fourth sentence, holds in these words:** and its plan still runs, unless the first batch that fits the map comes inside the wait on a map with a size: the fitted view then takes the move's place in the wait.
- **§0.5.** The hypothesis stands. The fitted view's plan is one more way for the flag to be set again on a reissue. It is no way for the false sentence to outlast the look on a first open, where no plan runs before the look ends.
- **§2.3, "Why the second half of the guard", and Amendment 1's word on it.** The fitted view is now planned when the wait ends, on a map that had a size at the fit. In most orders the second half is stricter than needed. In one it is what keeps the over-budget sentence up: a map made larger after such a fit, and a row cut after the fitted view's plan, outside the area then shown.
- **§2.6, two entries.** A look's cut inside the view on a reissue after a plan, and a cut judged while the view is not known: where the cut comes before the plan of a fitted view in the wait, the flag stands until that plan. Otherwise it stands until the next camera change, as written.
- **§2.6, "An auto-fit after a plan".** The third merge answers it for a map that has a size at the fit. What is left has its own node: a map with no size at the fit, and a map made larger after it. This piece repairs neither.
- **§5.** R2 runs, of the three pieces beneath, `candidateArmSession.lostRows.test.tsx`, `candidateArmSession.failedTile.test.tsx` and `candidateArmSession.fitAfterMove.test.tsx`. Lead A and the repair of leads B and C changed no symbol that §2 edits. The third merge changed `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`; §2 holds for each of them as written.
- **§4.3 and §4.5.** The base predictions stand. Each mutation has its line.
```

The block does not carry the advisor's ruling on the half. If the half is dropped, §1 C4, §2.3, §2.5, S9, M10 and §5 need an amendment of their own.

## 6. The second half of the guard

**What it can do.** It acts only on a cut by the look, after a fit that replaced a reported view and before the next reported view. The flag it raises lasts until the next plan. So it keeps a line true at rest only for a cut that comes after the fitted view's plan, or where no such plan comes.

| Order in which shown area stays unplanned | The line there | Is the half what keeps it true? |
|---|---|---|
| **a.** Cancel between a reissue and its mint, after the move was planned | The stopped sentence. `hasPlanned` is false, and `nextResidencyStatus` keeps that sentence against both budget events. | **No.** If the move was still waiting at the Cancel, or came after it, the fitted view is planned where a frame exists. |
| **b.** A first look that fails, with no frame before its end | The failure sentence. Nothing was planned, so complete cannot come. | **No.** On a reissue the old frame stands, and the fitted view is planned even if the look fails. |
| **c.** No size at the fit | While the size is zero, a cut is judged unknown by the first half. Once the size is back, nothing is reported. | **Almost never.** The fit was made for one pixel, so the later view is far wider than the data and a cut row would nearly always meet it. With no cut, the complete sentence can stand with or without the half. |
| **d.** Map made larger after the fit, inside the wait or later | The added area is not asked for. | **Yes, in one case:** a move came before the fit, and the look cuts a row after the fitted view's plan, outside the enlarged view. The half keeps the over-budget sentence, as on main. Without it the complete sentence can show with rows missing in the added area. With no move, no cut, or only a cut before the plan, the half does not help. |
| **e.** Cancel with no tile frame when the wait ends (architect's gate) | The stopped sentence. | **No.** |
| **f.** A Cancel inside the wait, with a frame (both gates) | The view is planned when the wait ends. | **No.** The look was stopped, so it cuts nothing more. |
| **g.** A later move, Apply, Clear or Colour-by inside the wait (both gates) | The newer view or the new look is planned in its place. | **No.** |
| **h.** A tile's batch fits after a look that ended with no rows, with no move (reviewer's gate) | Now planned. With no size it is order c. | **No.** That look has ended, and nothing was reported. |
| **i.** A saved view; a session that ended | A saved view is no automatic fit, and the look's end plans it. After an end nothing is claimed. | **No.** |

I found no other order.

**The cost of keeping it.** The fitted view's plan does not pass through `reportViewport`, so the view stays "replaced" after it was planned. After an Apply and a pan, a later cut outside the fitted view then raises the over-budget sentence, which stands until the next camera change although the tiles' own answer would be true. Main does the same. C4 excludes it from C1, and §2.6 names it. It is a caution too many, not a false claim of completeness.

**The cost of dropping it.**
- Order d would show the complete sentence where main shows the over-budget one. That is untrue and new there, which is a stop of §5. A window made larger during a load is within ordinary reach.
- In the wait after such a fit, a cut outside the view would show nothing where main shows the over-budget sentence. That would be a fifth moment for §2.5.
- No cut that meets the area then shown would be hidden.

**My advice: keep it now.** No text or test changes, and it errs on the cautious side. Its one real use ends when the larger-window node is repaired so that added area is asked for. Record on that node that the half, S9 and M10 can then be looked at again. The advisor rules.

**Amendment 2, entry by entry**
- **F4:** confirmed.
- **F9:** confirmed, with one addition: on a map with a size.
- **§2.6, a cut while the view is not known:** corrected. It is conditional only for a cut before the fitted view's plan. After that plan it stands until the next camera change. The same condition belongs to the entry on a cut inside the view, as the architect's build gate says.
- **§0.5:** confirmed; no third way was found. On a first open no plan runs before the look ends, and S7 has no fit.
- **§5:** confirmed. The three changed symbols are the ones named.
- **S9 and M10:** confirmed.
- **The second half:** answered above.

## 7. Stops

1. **The advisor's ruling on the half,** before the first commit of code, as Amendment 2 orders.
2. **The last stop of §5, by its letter,** as Amendment 2 widened it: the fitted-view piece changed `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`. By reading, §2 holds for each. The same ruling can close it.

Nothing else. No ADR is missing, and no note on ADR-028 is owed by this piece as written.

## Files read, all under D:/wt/read-main-e9d80ef0

**Whole:**
- governance/forms/frontends/: C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md; A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md; A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md; THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md
- state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-architect.md
- the ruling ADV-2026-12-23-16 in state/directives/
- frontends/shell/src/: canvas/tileIngest.ts; canvas/tileResidentSet.ts; residency/candidateArmSession.ts; residency/residencyStatus.ts; streaming/tileViewportStreamManager.ts

**In part:**
- docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md: its headings and its last three notes
- frontends/shell/src/canvas/WorkingCanvas.tsx: the handle's interface, the latch and protection functions, the fit and report functions, the tile methods, the resize and view-change handlers
- frontends/shell/src/App.tsx: `applyFilter`, the candidate session's construction, and lines found by search
- state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-reviewer.md: all its checks and findings, and its scripts up to the middle of the model

## Not read

- The rest of the reviewer's model script. Its results and findings were read.
- `tileGrid.ts`, `tileGridConstants.ts`, `extent.ts`, the test files, the engine and `release/v0.2`.
- The ruling and the tester's report on the larger window, both of 2026-12-23. They are not among the inputs. The advisor should set part 6, order d, beside them.

## Departures

- F3 and F8 are counted as holding, since their own words are still true; what is new beside them is in part 2 and in the amendment.
- The base check of §5 was not made, because it needs a command. The worker makes it.

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-section-0-4-read-again-at-the-base-architect.md

No call was refused.

---

*Filed by the custodian on 2026-12-23, whole, as it arrived (16971 bytes, sha256 616e3ab7cf981b07ce4746546c18dd973bbc6c693a5e27203a648924641603fe). The architect read only, at main e9d80ef05. Its two stops went to the advisor, who closed both by ADV-2026-12-23-25.*
