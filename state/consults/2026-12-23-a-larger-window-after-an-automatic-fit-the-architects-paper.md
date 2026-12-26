THE LARGER WINDOW, THE PAPER: the sentence can be false yes; path the first look stops at its row limit, the plan covers only the view shown at the fit, and a later growth of the canvas is neither planned nor told to the status line; repair recommended A, "the line reads the view shown"; item 39 stays true under it yes; shown on the base by `100k-happy-path.parquet` with no filter, or after an Apply of `id < 90000` (both predicted by reading, not run)

Read at main 91cdaa202aa20b41a3713394054d83abff2cf905. Nothing was run. Text marked verbatim is byte-copied; the rest is paraphrase. Shell paths are under `frontends/shell/src/`.

## 1. Can it be false? Yes

**The path**

1. **What the statement asked for.** `issueUntiledQuery` (`residency/candidateArmSession.ts`) sends the first look with no area and the limit `UNTILED_FIRST_LOOK_ROW_LIMIT` (`canvas/tileGridConstants.ts`), 10,000 rows. The engine adds no order for a viewport query (`RowOrdering::Unordered`, `engine/src/stream.rs`). The rows that come are the first 10,000 that pass, in file order. That order rests on DuckDB's default, which the repo states only in `engine/tests/first_batch_and_pruning.rs` (`ids_in_file_order`).
2. **What the first batch holds.** Only the first rows of the look, cut at `FIRST_TARGET_BATCH_BYTES`.
3. **The fit.** `pushTileBatch` (`canvas/WorkingCanvas.tsx`) fits once, to the extent of that one batch, by `fitToExtent(…, false)`. This write is unreported: `lastQueriedRef` becomes null and only `onViewShown` is called.
4. **The end of the look.** At the row limit the session marks `INITIAL_TILE_KEY` partial. `isFillComplete` never reads that mark.
5. **What is asked for next.** The clean end of the look calls `handleViewportChange(shownViewportBbox())`. The tiles covering the view shown at that moment are asked for, with no row limit.
6. **What was delivered in all, and what is resident.** The look's 10,000 rows, plus every passing row in those tiles. Nothing else.
7. **What the sentence is decided from.** `isFillComplete` loops over `lastCoveringTileKeys`, the cover of the *planned* view. All are whole, so `settledState` gives settled-complete and `emitResidencyStatus` gives the complete sentence. It is true at this size.
8. **The canvas grows.** `onResize` calls `viewportAfterResize` (`canvas/viewportBbox.ts`) with a null last-asked box. The answer is `none`, so only `onViewShown` runs. `App.tsx` wires that to `showBox`, which only stores the box. No plan is made, and the session is told nothing.
9. **The result.** The complete sentence stands. A passing feature past the look's 10,000 rows, outside the planned cover and inside the larger view, was never asked for and is not drawn. If the session emitted again it would still say complete, because step 7 does not read the view now shown.

**When it needs all of these**
- 10,000 or more rows pass the filter.
- Some of them lie beyond the planned cover. The cover snaps outward to whole cells, so a small growth can stay inside it.
- The vertices stay under the render budget. Otherwise the over-budget sentence stands, which is not false here.

**What closes the path.** If fewer than 10,000 rows pass, the look delivered them all, the margin holds nothing undrawn, and the sentence is true. The row limit in step 1 opens the path; the `none` branch in step 8 keeps it open.

Spatial order: yes. A file in spatial order can stand under the complete sentence, after such a fit and then a larger window, with features in the added area never asked for. It is the natural case: the first batch is a small place, the fit goes there, and the rest of the file lies around it.

**The other ways the canvas changes**
- **Closed Inspector.** The same `onResize` branch and the same result, where the growth passes the snapped cover.
- **Restored window.** Restored to the size it had at the fit, it shows no new ground. Restored to a larger size, it is the same path.
- **Changed display scale.** The code works in the canvas's CSS client size. If that size does not change, no new ground is shown. If it grows, it is the same path. The code cannot say which one Windows gives. The one observation that settles it: the canvas's client size before and after a scale change on a maximised window.

**Two more ways in, found while reading**
- **A saved project's view.** `applyView` is also an unreported write. Zoomed in, with 10,000 or more passing rows, a later growth gives the same false sentence, whatever the row order.
- **The Colour-by refill.** It reissues with `keepCamera: true`; `resetFitForNewGeneration` sets `lastQueriedRef` to null, and no fit follows. A later growth asks for nothing. Item 39 does not name this case (see section 4).

**The constitution.** ADR-028 Amendment 2, reopen condition (2), names this: verbatim, "any "Showing all N" while a covering tile is absent, partial, or failed" (its line break removed). So does its 2(c): verbatim, "a claim never outlives its premise". docs/01 principle 8 and ADR-010 rule 5 ask for a visible signal. The ADR-028 note of 2026-12-23 already declares that the area is not asked for. It does not permit the complete sentence over that area.

## 2. The repairs

Item 39's sentences: **S0** "Retired by shell-map-refill-after-resize." **S1** the map grows, and the shell asks for the part outside. **S2** it shrinks, and nothing is asked. **S3** the exception, after an open, an Apply, a Clear, a card change or a fit. **S4** Zoom to layer counts as a zoom. **S5** the number is kept.

### A. The line reads the view shown (no new request)

**For the user.** After such a growth the line changes from the complete sentence to one the app already has, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` (`residency/residencyStatus.ts`), verbatim: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." Shrinking back to the planned view brings the complete sentence back.

**Every word, in this case**
- "Filling has finished": true. No stream runs and none is waiting.
- "for this view": true in that nothing more comes for the view without a move. The filling itself was of the smaller view; this is the loosest word.
- "some areas were not loaded": true. The added cells were never asked for. It speaks of areas, not of features.
- "pan or zoom to load them": true. `onViewStateChange` always reports, and the plan then covers the whole larger view. If the budget runs out, the over-budget sentence speaks.

**One cost.** The app cannot know that the added area is empty. A file of 10,000 or more passing rows, enlarged past the edge of its data, also gets this sentence until the next move. The words are still true there; they are cautious.

**Files and symbols**
- `residency/candidateArmSession.ts`: a method that takes the shown box; `isFillComplete` is false when the shown box needs a cell outside the planned cover; the status is emitted again when that answer changes. Each plan sets the shown box to its own. About 25 to 35 lines.
- `canvas/tileGrid.ts`: a helper beside `coveringIndexRanges` that compares two index ranges, by arithmetic only, so `onResize` stays free of loops over tiles (docs/01 principle 7). About 8 to 12 lines.
- `App.tsx`: the `onViewShown` handler also tells the session. About 3 lines.
- Tests: about 150 to 200 lines.

**It needs one exemption.** Where the look ended clean below its row limit and `INITIAL_TILE_KEY` is still whole, everything is drawn and the complete sentence stays. Without this, small files would wrongly say that areas were not loaded.

**The test that is red on the base.** In the harness of `candidateArmSession.fitAfterMove.test.tsx`: a look that reaches the limit, a fit, a settle under the complete sentence; then enlarge the canvas and call `onResize`. Expect the partial sentence and no new request, with a passing row in the margin not resident. The base keeps the complete sentence. A second case, below the limit, keeps the complete sentence on both.

**Item 39.** S0 holds. S1 holds, untouched. S2 holds; nothing is asked. S3 holds; nothing is asked until the next pan or zoom. S4 holds. S5 holds.

**The other pieces**
- Row 34, choice 1: its request guard is untouched, and the partial sentence is already among the endings its form allows. Its F8 should be read again if A lands first.
- The fit piece: its behaviour stays, and its ADR-028 note stays true.
- The clearing at the next move: independent, but in the same function, `emitResidencyStatus`. The partial sentence stays true through a drag.

### B. Ask for the margin on a change of size

**The human's word is needed first: this makes S3 of item 39 untrue.**

**For the user.** The added ground fills with no pan or zoom.

**Files and symbols.** The null branch of `viewportAfterResize` and its call in `onResize`, with the box shown at the fit kept for comparison. About 10 to 20 product lines, plus tests.

**The test that is red on the base.** The same case as A, expecting a request for the added cells and the missing row resident. The existing tests that hold that an unreported fit asks for nothing need reading again.

**Item 39.** S0 holds. S1 holds. S2 holds only if a shrink is compared with the box shown at the fit; if the branch simply always asks, S2 is untrue too. **S3 is untrue.** S4 holds. S5 holds.

**The other pieces**
- Row 34, choice 1: a growth after a fit becomes a reported view, so its form needs reading again.
- The fit piece: the note's sentence, verbatim, "A window enlarged after an automatic fit can show area that is not asked for until the next move." becomes untrue. An appended note would be owed.
- The clearing at the next move: B then depends on it, since the old complete sentence would stand while the new request waits.

### C. Take the line away

**For the user.** After such a growth the line shows nothing until the next move.

**Files and symbols.** The same shown-box call as A, but the session sends `candidate-fill-progress` when a complete sentence stands. About 15 to 25 lines.

**The test that is red on the base.** The same case as A, expecting no complete sentence.

**Item 39.** S0, S1, S2, S3, S4 and S5 all hold; nothing is asked and no request changes.

**The other pieces.** Row 34 and the fit piece are untouched. It uses the same clearing as the next-move piece.

**Against it.** Silence would stand for a state. ADR-028 Amendment 2(c) carries the rule, verbatim, "silence and staleness never represent state" (its line break removed).

### Recommendation: A

It makes the line true with no new request. It leaves every sentence of item 39 as the human wrote it, uses a sentence the app already has, and tells the user what to do next. It also covers the saved view and the Colour-by refill, because it reads the view shown and not the cause. B can follow later if the human wants the ground filled.

## 3. How the app shows it on the base

**The file.** `100k-happy-path.parquet`, made by `generate_the_100k_happy_path_fixture` (`kernel/tests/manual_walkthrough_fixtures.rs`). Its 100,000 features are written one grid row after another, 317 to a row (`parcel`, `engine/src/fixture.rs`), so it is in spatial order. It carries a covering box. Its vertices all fit the render budget, so the over-budget sentence cannot hide the fault.

**The filter.** None is needed: the first open shows it. For the Apply case use `id < 90000`, which keeps more than 10,000 rows and every early row.

**What should happen, by arithmetic, in grid cells**
- The first batch is roughly 170 features, a strip along the bottom grid row. The fit goes to that strip.
- At the canvas size of the run's smaller window, the fitted view reaches about column 189 and row 157. The planned cover reaches about column 198 and row 174.
- The look itself fills rows 0 to about 31, across all columns.
- At the canvas size of the run's larger window, the view reaches about column 312 and row 222.
- The features in columns 198 to 312 above row 31, and in rows 174 to 222, are then in the margin, never asked for, and not drawn. That is some 30,000 features under the complete sentence.

**The steps.** Smaller window; open the file, or Apply the filter; wait for the complete sentence with no pan or zoom; enlarge the window. The added ground at the right and top stays blank, and the sentence stands. To prove it, count the file's passing features inside the shown box against those resident.

**What cannot show it.** `filter-zoned.parquet` has 2,000 rows, under the look's limit. The file of the tester's one run did not show it, because its filtered features lay wholly inside the fitted view.

**If a new file is wanted, it must hold:**
- well over 10,000 rows, ordered by place;
- first rows, enough for one batch, in one small area;
- later rows beyond the planned cover and inside the larger view;
- total vertices under `MAX_RESIDENT_VERTICES`;
- a covering box;
- a column that names the place, for example `part`, for the filter to name.

## 4. Questions that are not mine

- **The advisor's:** the grade; whether the saved view and the Colour-by refill belong to this piece; and what item 39 owes for the Colour-by refill, where by reading S1 is untrue today, since S3 does not name it.
- **The human's:** whether a change of size after a fit should ask for the margin (repair B).

## Files read, under D:/wt/read-main-91cdaa20

**Whole:** `state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-24-the-larger-window-and-several-features-two-points-and-amendment-5.md`; `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-one-run-of-the-app-tester-report.md`; `governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md`; and under `frontends/shell/src/`: `canvas/viewportBbox.ts`, `canvas/extent.ts`, `canvas/tileGrid.ts`, `canvas/tileGridConstants.ts`, `residency/residencyStatus.ts`, `residency/candidateArmSession.ts`.

**In part:** `KNOWN-LIMITATIONS.md` (items 39 and 64 whole); `governance/PLAN.yaml` (the node); `governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md`; `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (Amendments 2 and 4 in part, the note of 2026-12-23; Amendment 3 by search only); `docs/adr/ADR-010-render-frames-origins-boundaries.md` (rules 2 to 7); `frontends/shell/src/App.tsx`; `frontends/shell/src/canvas/WorkingCanvas.tsx`; `frontends/shell/src/streaming/tileViewportStreamManager.ts`; `frontends/shell/e2e/open-fills-fit-view.mjs`; `engine/src/stream.rs`; `engine/src/fixture.rs`; `engine/tests/first_batch_and_pruning.rs`; `kernel/tests/manual_walkthrough_fixtures.rs`.

**By search only:** `docs/01_Principles.md` (principles 7 and 8 are cited as CLAUDE.md and the ADRs state them); `frontends/shell/src/canvas/tileResidentSet.ts`; `frontends/shell/e2e/layout.mjs`; `frontends/shell/src-tauri/tauri.conf.json`; `engine/tests/import_layout_fixtures.rs`.

One Read of `KNOWN-LIMITATIONS.md` returned the tool's size error and was read again in smaller ranges. One search result was too long, and the harness saved it under the profile folder; that copy was not opened.

REPORT PATH: state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-architects-paper.md

No call was refused.

---

*Filed by the custodian: the architect's paper on a larger window after an automatic fit, ordered by ADV-2026-12-23-24 part A, whole, as it arrived (15262 bytes, sha256 a909182a5ad9dce6b66c64537eee042bb24b060778633fab3d48af1d22c54342). It read and ran nothing. The grade is the advisor's and is asked for. Nothing in it is ordered work yet.*
