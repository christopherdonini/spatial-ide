ROW 34 FORM DRAFTED AT c425292e: case 1 still met yes; case 2 still met yes; choices 6, recommended 2; files 10; lines about 760; tests 12; mutations 9; gates 4; timed series owed yes; shares a file with pull request 466 no; posture (a) nothing (b) nothing (c) nothing (d) reaches none; open points 11

Everything here comes from reading D:/wt/read-main-c425292e at c425292e456321f01b2fa315949cc513830c4157. Nothing was run, so every outcome is a prediction. All sentences are paraphrase unless marked verbatim. `S/` below means `D:/wt/read-main-c425292e/frontends/shell/src/`.

**Two things to know first.**
- **Choice 2 conflicts with an accepted ADR as it is worded.** ADR-028, "Architect-gate clarifications to the candidate Decision", clarification 2, says (verbatim, part of the sentence, line break removed) "no completeness claim ("Showing all N…") may be emitted while any covering tile is partial or unfilled". Choice 2 would send the complete sentence while a covering tile is partial outside the view. It needs an appended note the human approves, before any code (item 5, point 2).
- **Choice 1 needs no such note.** It fixes case 1 alone and can land first if the note waits.

---

# 1. Does main still meet both cases?

## Case 1, the first look's own trim: YES

**Trace**
1. `pushTileBatch` (`S/canvas/WorkingCanvas.tsx`) calls `ingestTileBatch` (`S/canvas/tileIngest.ts`) under `INITIAL_TILE_KEY`.
2. On a first open `grid` is null. Once the not-yet-held rows do not fit, `overBudget` is true and `trimBatchToVertexBudget` keeps a prefix in feature order. On a reissue a grid exists, and the verdict after eviction decides instead.
3. `addBatch(..., trimmed)` sets `TileEntry.partial`.
4. `ingestAndMaybeEstablishFrame` (`S/residency/candidateArmSession.ts`) reads `outcome.overBudget` and calls `manager.setOverBudget(true, …)`. No line asks where the cut rows lie.
5. `emitResidencyStatus` sends `candidate-over-budget` in the same call.
6. `residencyStatusText` (`S/residency/residencyStatus.ts`) gives the no-total over-budget sentence.

**What the user is told.** The render budget is full and parts of the view are not drawn. This stands until the look's `Completed` terminal. That terminal calls `handleViewportChange(shownViewportBbox())`, whose `fits` never names `INITIAL_TILE_KEY`, so the flag clears there.

**What is true of the view.** When the cut rows all lie outside it, the budget left nothing of it out. The view may still be loading, because the first look is bounded at `UNTILED_FIRST_LOOK_ROW_LIMIT` rows. The true state is "still loading", not "complete".

**How an ordinary person reaches it**
- Open a file whose first 10,000 rows carry more vertices than the budget. The one-shot auto-fit frames the first batch only, so later batches can lie wholly outside the view.
- Zoom in while that first look is still arriving.
- Change Colour-by while zoomed in. The camera is kept and the reissued look is unrestricted.

## Case 2, a trim whose cut rows lie only outside the view: YES

**Trace**
1. A covering tile overhangs the view, or is larger than it. Its batch reaches the budget and the prefix breaks at a row outside the view.
2. The tile is marked partial and the flag is raised, as in case 1.
3. Because the key is not `INITIAL_TILE_KEY`, the session also calls `manager.cancelTile`. `onTileSuperseded` then calls `markTilePartial`.
4. The sentence is sent.
5. At every later camera change, `applyTileViewportContext` returns `!plan.overBudget && !anyPartialInViewNow`. `anyPartialInView` tests the tile's key and its partial mark, never a row. `fits` stays false for every view that covers that tile.
6. While the flag stands and `hasHeadroom` is false, the manager skips new candidates and `drainQueueIfRoom` returns at once.

**What the user is told.** The same sentence, for as long as the tile is in the cover. It can gain the stalled or settled suffix.

**What is true of the view.** The cut rows known at that moment are all outside it. The rest of the tile's rows are unknown, because the session cancelled the stream. Other covering tiles still queued are not fetched, so the false sentence can become true through its own effect.

**How an ordinary person reaches it.** Open a file near or over the budget, then zoom or pan so that a tile hangs over the view's edge or is larger than the view.

---

# 2. The choices

**Which facts exist today**
- **A stored box is not available on the canvas.** `ResidentBatch` (`S/canvas/decodeBatch.ts`) holds ids, parts and the projected columns. An unexpected column is refused.
- **Decoded geometry is available,** as f64 authoritative coordinates in `parts`. `extentOfBatch` gives a row's box from it.

### Choice 1: judge place at the ingest, keep the immediate cancel
- **Code:** a cut row's box is compared with the shown view. For the first look, the flag is raised only when a cut row meets the view. Tile streams stay as they are.
- **Fact used:** decoded geometry.
- **Cost, as a reading:** one min/max pass over the cut rows of a trimmed batch. Nothing is stored.
- **Case 1:** no over-budget sentence; the fill goes on.
- **Case 2:** unchanged. The stream is cancelled, so the remainder's place can never be known.
- **Rows inside the view cut:** the sentence shows, as today.
- **False "nothing missing":** none found. The first look's key never enters the completeness check, which rests on the covering tiles.
- **Leaves:** case 2 whole.

### Choice 2 (RECOMMENDED): judge place, and let a tile's stream run while no cut row meets the view
- **Code:**
  - Each cut row's box is kept on its tile, up to a declared ceiling.
  - The flag is raised and the stream cancelled only when a cut row meets the view, or its place is unknown.
  - A tile counts as complete for a view when its delivery ended in `Completed` and no kept box meets that view.
  - A new camera view is asked against the kept boxes.
- **Fact used:** decoded geometry.
- **Cost, as a reading:**
  - Time: the min/max pass over cut rows. Streams that are cancelled today are decoded to their end on the page's thread while the budget is full. Queued tiles that are held today are issued.
  - Memory: four numbers per kept box, up to the ceiling per tile.
  - The measurement that would show it is item 3's timed series.
- **Case 1:** as choice 1.
- **Case 2:** no over-budget sentence. When every covering tile is delivered and none has a cut row in the view, the complete-in-view sentence shows.
- **Rows inside the view cut:** the over-budget sentence, at the first such batch, and that stream is cancelled, as today.
- **False "nothing missing":** possible unless these are closed. The form closes each:
  - (a) Held rows after the prefix's break get no suppressor record today. If their owner is evicted later, a row in view would vanish unmarked. The fix records the suppressor for every held cut row.
  - (b) A remainder not yet delivered. The tile is complete for a view only after its own stream's `Completed`.
  - (c) `markTilePartial` (budget cancel, the user's Cancel, protected-suppressor diversion) makes the place unknown, which counts as in every view.
  - (d) Boxes from an earlier stream are replaced at the new stream's first cut.
- **Leaves:**
  - After a cut inside the view, the remainder's place is unknown, so the sentence stays for every view that covers that tile. This is the safe side.
  - A row whose box meets the view but whose outline does not still raises the sentence. This is the safe side.
  - A symbol or stroke wider than its geometry can reach into the view from a cut row just outside it. The tile queries already have the same limit, since they ask by box and not by drawn width.

### Choice 3: admit by place, rows in the view first
- **Code:** the trim picks rows that meet the view before the rest, instead of a prefix.
- **Fact used:** decoded geometry of every row in the batch, not only the cut ones.
- **Cost, as a reading:** a box per row of every trimmed batch. A row map through the attribute block, which today refuses a second map.
- **Case 1:** the flag is raised less often. **Case 2:** it still needs choice 2's proof of delivery.
- **Rows inside the view cut:** fewer.
- **False "nothing missing":** the same hazards as choice 2, plus a break of the prefix pairing of `ids`, `parts` and `partToRow` (ADR-010 rule 2's reason).
- **Leaves:** case 2, unless joined to choice 2. A possible later piece.

### Choice 4: ask the kernel again for the partial tile, clipped to the view
- **Code:** a second query for the part of the tile inside the view.
- **Fact used:** none of a cut row. The answer itself is the proof.
- **Cost, as a reading:** one more query and stream per partial covering tile per view, at a full budget.
- **Case 1:** unchanged unless joined to choice 1. **Case 2:** cleared after the extra stream ends; the sentence still flashes first.
- **Rows inside the view cut:** as today.
- **False "nothing missing":** no, if the clipped answer arrives whole.
- **Leaves:** case 1, and more traffic.

### Choice 5: change only the words
- **Code:** none in the ingest path. The string is the human's, and a new one would be needed.
- **Fact used:** none. **Cost:** none.
- **Both cases:** a vaguer sentence. The queue still stops, so covering tiles still go unfetched.
- **False "nothing missing":** no.
- **Leaves:** the fault in the fact itself.

### Choice 6: carry the stored box on the wire
- **Code:** the engine adds a box to each row, and the envelope and decoder accept it.
- **Fact used:** the stored box.
- **Cost, as a reading:** four numbers per row on every batch, trimmed or not. A data-plane change (docs/10).
- **Both cases:** as choice 2, if choice 2's delivery rule is also built.
- **False "nothing missing":** yes, where a file's stored box is wrong. KNOWN-LIMITATIONS item 90 is about such boxes.
- **Leaves:** choice 2's work. It buys nothing the decoded geometry does not give.

**Why choice 2.**
- It is the only one that ends both cases with a fact the canvas already holds.
- It stops the false flag from freezing the fill.
- It is closer to ADR-028 Decision item 2, which says over-budget is not a cancelled stream.
- **Against it:** docs/01 principle 7's stop-decoding-to-discard reading. The extra decode is what finds rows inside the view, and every stream stays cancellable.

**If the ADR note waits,** build choice 1 first: by reading, about 40 product lines in `tileIngest.ts`, `WorkingCanvas.tsx` and `candidateArmSession.ts`, with tests T1, T2, T3 and S1.

---

# 3. The form, as a draft (for choice 2)

**Path:** `governance/forms/frontends/C-3-ROW-34-THE-PARTIAL-FLAG-KNOWS-PLACE-PREREGISTRATION.md`

**If another choice is taken:**
- Choice 1 drops C2, C3, §2.2, §2.4's planned box and delivery mark, T4 to T8, S2 to S4, M4 to M9 and the timed series.
- Choices 3, 4 and 6 need a new §2.
- Choice 5 needs no form of this kind.

```text
# frontends/shell: C-3's row 34 — the partial flag knows place (c3-row-34-the-partial-flag-does-not-know-place) — full form, all four gates

Drafted by the architect by reading only, at main c425292e456321f01b2fa315949cc513830c4157. Nothing was run; every outcome is a prediction.
Committed before any code. Append-only once committed. Self-references are by section, amendment and item. §10 opens empty.
Every sentence about a ruling is a paraphrase.

## §0 Disclosure

0.1 Authority.
- ADV-2026-12-17-48 item 7: S2, full form, and the reading first.
- ADV-2026-12-22-01 item 4: the order of free places.
- ADV-2026-12-16-39 item 3.1: this node's origin.
- ADR-028: Decision items 2 and 3; clarifications 2 and 3; Amendments 2 and 3; the appended note of 2026-09-13.
- The appended ADR-028 note this piece needs (§5, base condition 2).

0.2 Evidence, not Authority. The C-3 fix form's §2.4; the two C-3 build gates; the architect's draft this form is cut from.

0.3 Facts to confirm at the base, by symbol.
- F1. ingestAndMaybeEstablishFrame raises the flag on outcome.overBudget alone, and cancels a tile's stream in the same call.
- F2. anyPartialInView tests keys and the partial mark, never a row, and never names INITIAL_TILE_KEY.
- F3. addBatch records a suppressor only for a held row it is given; rows after the trim's break are not given to it.
- F4. A self-cancelled stream's terminal never reaches the session's onTerminal.
- F5. shownViewportBbox answers the f64 box of the last camera written, or null. It is an optional member of WorkingCanvasHandle.
- F6. bboxesIntersect counts a touching edge as meeting.
- F7. markTilePartial has three callers in the session: the budget cancel, the first look at its row limit, and relinquishFill. evictTile calls the set's own method for a protected suppressor.
- F8. ResidentBatch holds no stored box; parts holds authoritative f64 coordinates.

## §1 Claims, and what falsifies each

- C1, case 1. When every row the first look's trim cuts lies outside the shown view, no candidate-over-budget status is sent for that trim. Falsified by S1.
- C2, case 2. When every row a covering tile's trims cut lies outside the view, no candidate-over-budget status is sent, the stream runs to its end, and the fill settles complete for that view. Falsified by S2.
- C3, no false completeness. A tile is complete for a view only when its delivery ended in Completed and no cut row's box meets the view. Unknown place counts as in the view. Falsified by T3, T4, T5, T6 or T8.
- C4, rows inside the view. When a cut row meets the view, the status is sent and the stream cancelled as today; when a later view meets a kept box, the status is sent for that view. Falsified by S3 or S4.
- C5, the ceiling. The resident total stays at or under MAX_RESIDENT_VERTICES. Falsified by any test's total.
- Not claimed: any measurement; a shipped-cap or end-to-end observation of either case; anything about release/v0.2; a drawn symbol or stroke that reaches into the view from a row outside it.

## §2 The change

2.1 tileIngest.ts, ingestTileBatch.
- New optional parameter viewBox: () => AuthoritativeBbox | null. It is called only when a trim cut something.
- After the trim, for each cut row:
  - held by another tile: its suppressor is recorded (§2.2);
  - held by this tile: nothing;
  - not held: its box is extentOfBatch({ parts: [parts[i]] }). A row with no geometry has no box and draws nothing.
- New optional result field cutOnlyOutsideView, set to true only when the trim cut a row, the view box is known, and no cut row not held meets it. Absent means in the view or not known. Existing stubs that return overBudget: true therefore keep today's meaning.
- overBudget keeps its meaning (C-3's fix).

2.2 tileResidentSet.ts.
- TileEntry keeps partial and gains: the kept boxes, or "unknown"; the stream handle they came from; whether that stream was delivered whole.
- addBatch's suppressor record becomes one private helper, used also for held cut rows.
- recordCuts(tileKey, streamHandle, heldIds, boxes): a new stream's first cuts replace the old boxes and clear the delivered mark. "Unknown" is never replaced here.
- markTilePartial sets "unknown".
- markTileCutsDelivered(tileKey, streamHandle): sets the delivered mark when the handle is the one recorded.
- isTilePartialInView(tileKey, viewBox): partial, and the place is unknown or a kept box meets the view.
- isTileCompleteForView(tileKey, viewBox): not partial, or delivered and not partial in that view.
- markTileComplete clears all of it.
- The boxes are bounded by MAX_CUT_BOXES_PER_TILE. When the list is full, neighbours in arrival order are joined in pairs, which halves the list. No cut box is ever dropped.

2.3 WorkingCanvas.tsx.
- pushTileBatch passes viewBox: () => this canvas's shownViewportBbox answer, and hands cutOnlyOutsideView on.
- isTileCompleteInCandidateSet(tileKey, viewBox?): with a box it asks isTileCompleteForView; without one it is unchanged.
- applyTileViewportContext gains a fifth optional parameter, the planned box, and gives anyPartialInView the view-aware test. anyPartialInView itself is unchanged.
- markTileCutsDelivered?(tileKey, streamHandle): a thin delegation, optional in the interface as shownViewportBbox is, so that existing fakes compile. Absent means never delivered, the safe side.

2.4 candidateArmSession.ts.
- The session holds the box of the current plan. handleViewportChange sets it before manager.onCameraChange; reissueUnrestricted clears it.
- The residency accessor's isTileResident and isFillComplete pass that box.
- ingestAndMaybeEstablishFrame raises the flag and cancels only when overBudget holds and cutOnlyOutsideView is not true. allUntrimmed still folds !overBudget.
- onTerminal: a Completed terminal of the tile's current stream, with allUntrimmed false, calls markTileCutsDelivered.
- applyTileViewportContext receives the box.

2.5 extent.ts, limits.ts.
- bboxesIntersect moves to extent.ts, because the canvas may not import from the session. The session imports it and exports it again, so its test is unchanged.
- MAX_CUT_BOXES_PER_TILE is declared in limits.ts (ADR-010 rule 6).

2.6 What the user is told.
- No word of any string changes. residencyStatus.ts and App.tsx are not in the diff.
- What changes is when these show: the over-budget sentence and its two suffixes (less often), and the complete-in-view sentence (now also when a covering tile is partial only outside the view).

2.7 Out of scope.
- residencyStatus.ts, App.tsx, tileViewportStreamManager.ts, tileGrid.ts, decodeBatch.ts, the engine, the kernel, the protocol, KNOWN-LIMITATIONS.md, release/v0.2.
- The order in which rows are admitted.
- The nodes over-budget-sentence-stays-up-through-a-fill and complete-sentence-does-not-outlive-an-accepted-camera-change.

## §3 Fixtures

- Unit tests use the files' own batch helpers and small caps through maxResidentVertices.
- Session tests use the C-3 harness of candidateArmSession.realIngest.test.tsx, with its cap of 7.
- attributeBatchIpc gains one optional argument that places each feature's ring. Its default is unchanged.
- By reading, the 400 x 300 mount fitted on row 1 at (0..1, 0..1) shows x -1/3 to 4/3 and y -0.125 to 1.125, with medium cells of 0.125 (the C-3 fix form, Amendment 1 item 2). The column of cells x -0.375 to -0.25 overhangs the view's left edge.
  - Outside row: x -0.365 to -0.345, y 0.50 to 0.51. It lies in that column and outside the view.
  - Inside row: x -0.30 to -0.29, same y. It lies in that column and inside the view.

## §4 Tests, and the mutation per test

4.1 tileIngest.test.ts, "C-3 row 34: the partial flag knows place"
- T1 "C-3 row 34, T1: a cut whose rows all lie outside the view is said to be outside it" (both cases, at the ingest).
- T2 "C-3 row 34, T2: a cut with one row meeting the view is not said to be outside it" (a cut inside the view).
- T3 "C-3 row 34, T3: a cut with no view known is not said to be outside it" (unknown place).
- T4 "C-3 row 34, T4: a held row cut after the break leaves its record, so its owner's eviction marks the tile partial in every view" (hazard a).

4.2 tileResidentSet.test.ts, same describe
- T5 "C-3 row 34, T5: a tile cut outside a view is complete for it only once delivered, and never for a view that meets a cut box" (hazard b).
- T6 "C-3 row 34, T6: markTilePartial makes the place unknown for every view, and delivery does not undo it" (hazard c).
- T7 "C-3 row 34, T7: a new stream's cuts replace the old ones, and markTileComplete clears them" (hazard d).
- T8 "C-3 row 34, T8: past the ceiling the boxes are joined and every cut row still lies in a kept box" (the bound).

4.3 candidateArmSession.realIngest.test.tsx: the real session, manager, canvas, decode, ingest and set.
- S1 "C-3 row 34, case 1: a first look whose cut rows lie outside the shown view sends no over-budget status" (FAILS TODAY).
  - The first look delivers row 1, then a second batch attributeBatchIpc([1n, 2n], []), whose second row lies at x 10 to 11.
  - Asserted in order: row 2 is not resident; no candidate-over-budget event over the whole run; the last status is complete.
- S2 "C-3 row 34, case 2: a covering tile cut only outside the view sends no over-budget status and the fill settles complete" (FAILS TODAY).
  - The first look delivers row 1. The one tile whose box meets the outside row answers with it, then Completed.
  - Asserted in order: the outside row is not resident; no candidate-over-budget event; that stream is not cancelled; the last status is complete.
- S3 "C-3 row 34: a covering tile cut inside the view sends the over-budget status and its stream is cancelled" (inside the view).
- S4 "C-3 row 34: a pan that brings a cut row into view sends the over-budget status before any tile answers" (a later view).
  - It starts as S2 ends, then moves the view left through the canvas and the session's own debounce, on fake timers.
  - Asserted: the first settled status after the pan is candidate-over-budget, and no complete status follows it.

4.4 Mutations, each applied alone, run on the three test files, and restored; the restore is checked by git diff --exit-code HEAD -- the product file.
- M1: every cut row counts as in the view. Red: T1, S1, S2, S4.
- M2: no cut row counts as in the view. Red: T2, S3.
- M3: an unknown view box counts as outside. Red: T3.
- M4: the suppressor of a held cut row is not recorded. Red: T4.
- M5: isTileCompleteForView does not ask for delivery. Red: T5.
- M6: markTilePartial keeps the boxes. Red: T6, T4.
- M7: a new stream's cuts are added to the old ones. Red: T7.
- M8: a box past the ceiling is dropped. Red: T8.
- M9: applyTileViewportContext gives anyPartialInView a test that ignores the boxes and answers false. Red: S4.

4.5 Recorded mutations.
- Each test carries, on the lines directly above its it(, "RECORDED MUTATION (Mn, this form's section 4.4): ..." within 500 characters of the test's name, as scripts/plan/verify-mutation.mjs reads it.
- A second commit adds "OBSERVED AT <40-hex commit> (mutation Mn): <the first failing assertion as printed>. Reverted after observing."
- A verify-mutation run checks names and is not an observation of a mutation.

4.6 Existing tests. None is changed or removed. The C-3 session test stays green: nothing is cut in it.

## §5 Runs, predictions, invalidators

- Base conditions, both before the first edit; if either fails, the work stops and goes to the advisor:
  1. git diff --quiet c425292e456321f01b2fa315949cc513830c4157 <base> over the six product files, the three test files, attributeBatchIpc.ts, residencyStatus.ts and tileViewportStreamManager.ts exits 0.
  2. The appended ADR-028 note, approved by the human, is on main at or before <base>.
- Before the first commit:
  - The tree: npm ci in renderer/bundle-viewer and in frontends/shell, then npm run build in frontends/shell.
  - R1, red on the base: all test changes, product files at <base>. Red: T1, T4 to T8, S1, S2, S4. Green: T2, T3 and S3, which guard today's behaviour. Everything else green.
    - S1 and S2 must fail at their no-over-budget assertion. If either passes, the account of its case is wrong and the work stops.
- First commit: the product and test changes, without the OBSERVED AT lines.
- After it:
  - R2, the head: the three test files pass in full. Then M1 to M9 as §4.4 predicts.
  - The whole shell: npx vitest run and npx tsc --noEmit exit 0.
  - From the root: verify-cites, verify-mutation --base <base> --head HEAD, and verify-test-claims exit 0.
  - Second commit: the OBSERVED AT lines.
  - End to end at the head, one run each: npm run e2e:regression and npm run e2e:selection on the dev port 5180 (frontends/shell/vite.config.ts); npm run e2e:open-fills-fit-view -- --measure-build <exe>, which launches its own build. They guard the ordinary path. None is claimed to reach the budget.
  - The timed series (§6).
- Invalidators, each a stop to the advisor: R1 or a mutation failing any other set of tests; an existing test failing; a total over the cap; a complete status sent while a cut row meets the view.

## §6 Instruments

- Assertions for §4: return values, the set's readers, the session's received events.
- One timed series, owed because streams that are cancelled today would be decoded to their end at a full budget, and tiles held today would be issued.
  - e2e/residency-harness.mjs, --arm candidate --tile-size medium, on the Polygons fixture its own comments describe as five times the vertex cap.
  - A paired series, <base> and head, in alternating order, on the same machine. The trial count is the advisor's.
  - Recorded: the harness's own per-step figures, p50 and p95, and streams issued and ended, in a results file the closing amendment names.
  - No threshold is set here and no performance claim is made (docs/08).

## §7 Declared values and size

- MAX_CUT_BOXES_PER_TILE = 4,096: a declared choice, neither derived nor measured.
- Size, insertions plus deletions:
  tileIngest.ts 45; tileResidentSet.ts 85; WorkingCanvas.tsx 45; candidateArmSession.ts 60; extent.ts 10; limits.ts 8: product 253.
  tileIngest.test.ts 110; tileResidentSet.test.ts 110; candidateArmSession.realIngest.test.tsx 280; testUtils/attributeBatchIpc.ts 8: tests 508.
  In all about 761 over 10 files. Past 900 the work stops and goes to the advisor. An overrun of a file's figure is class 8, and this section is not edited.
- Minutes: entered by the custodian; the node carries 0.

## §8 Block on sight

1. A path where unknown place, an undelivered remainder or a missing view box reads as complete.
2. A cut box dropped, or a held cut row with no suppressor record.
3. A file of §2.7 in the diff, or a word of a string changed.
4. Any admission past MAX_RESIDENT_VERTICES, or a change to which rows the trim keeps.
5. An existing test changed, removed, skipped or marked to fail.
6. A new export, parameter or method with no product caller.
7. A box compared in any frame but the authoritative f64 one (ADR-010 rules 1 and 3).
8. Code landed before the ADR-028 note is on main.

## §9 Gates

- Four: the architect's and the reviewer's form gates; the architect's and the reviewer's build gates.
- The architect's gates check ADR-028 clause by clause, ADR-010 rules 1, 2, 3, 5 and 6, docs/01 principles 7 and 8, and §8.
- The reviewer's build gate repeats R1, R2, M1, M2, M4 and M5.
- The three rules (the human's message of 2026-12-17, item 5):
  - "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation or button is touched.
  - "Scrolling never changes a control that is not open." Kept: no scrolling or control is touched.
  - "Opening a tool never moves the map." Kept: the camera is read and never written.
- Posture:
  (a) docs/09: this piece changes nothing.
  (b) The data plane's admission of a consumer under ADR-019 and ADR-020: this piece changes nothing.
  (c) The page's calls, its commands and capabilities/: this piece changes nothing. The same commands are called; how many tile queries and cancels are sent can differ.
  (d) The change reaches no integration binary: it is TypeScript in frontends/shell only.
- Operator: one walkthrough row, its fixture named by the custodian or sent to the advisor.

## §10 Amendments

Opens empty; append-only.
```

**KNOWN-LIMITATIONS, named and not worded**
- **Item 7** becomes inexact. It ties the partial sentence to being past the budget, and after the fix a full budget with cuts only outside the view does not show it.
- **Item 98** is on `release/v0.2` only. When it reaches main, the part of it that describes these two cases goes with this fix.
- **Owed for what stays:** after a cut inside the view, the sentence stays while that tile is in the cover, even in a view where nothing is missing.
- None is in this diff. If the words were put in the same pull request, it would share `KNOWN-LIMITATIONS.md` with pull request 466. A later step of its own avoids that.

---

# 4. What a reading cannot settle

1. **How often either case is met on real files.** A run of the instrumented build on dense files would show it, comparing `traceTileIngest` lines that report over budget with the boxes of the cut rows.
2. **The batch boundaries and row order the engine sends,** and so whether a first look's later batches lie outside the first one's frame. The always-on `batch` trace on a real file shows the boundaries, not the places.
3. **What decoding to the end at a full budget costs the page's thread.** The timed series.
4. **Whether the joined boxes stay tight.** They do if arrival order follows place. A count of joined boxes that meet the view when no cut row does, on a real file with more than 4,096 cut rows in one tile.
5. **Whether an end-to-end suite reaches the budget.** By its comments the residency harness does, with the Polygons fixture. I found none in the suites named in §5, and did not read all of their fixtures.
6. **Whether S4's debounce can be driven in the mounted harness.** Its first run settles it.
7. **How long the false sentence stands in case 1 at real speed.** One operator look at a file that meets it.

---

# 5. Open points for the advisor

1. **The choice.** I recommend 2. If the ADR note will take time, take choice 1 first as its own small piece.
2. **ADR-028 needs an appended note, which is red-line text and the human's.** A question to the human is needed; I write no words for it. The substance it must settle:
   - **Context:** clarification 2 speaks of any partial covering tile. A tile can be partial only outside the view.
   - **Decision to take:** whether completeness is a claim about the view, so that a delivered covering tile with every cut row known and outside the view does not bar it.
   - **Consequences if yes:** partiality stays durable and refetchable; unknown place always bars the claim; the note of 2026-09-13 on `fits` is read with it.
   - **If no:** case 2 cannot end in the complete sentence. A string would then be needed for that state, because the settled-partial one would be untrue there.
3. **The bound per tile and what happens past it.** Default: 4,096, then joining in pairs. The alternative, "unknown" past the bound, is simpler but leaves the fault for dense tiles.
4. **Principle 7.** Is running a stream to its end at a full budget acceptable as the price of knowing? I judge yes: each stream stays cancellable and stops at the first cut inside the view.
5. **A refetch when a pan brings a cut row into view.** By reading, the plan runs before `fits` is taken, so that tile is asked for once more. It can help, because far tiles may be evicted for it. Panning back and forth repeats it. Default: accept it, and count it in the series.
6. **The timed series:** whether it is owed before the merge or after it, and its trial count. I say before.
7. **Item 7's words** are the human's. When are they asked for, and does the fix wait for them?
8. **Order.** Pull request 466 shares no file. Two proposed nodes concern the same status path and probably `candidateArmSession.ts`: `over-budget-sentence-stays-up-through-a-fill` and `complete-sentence-does-not-outlive-an-accepted-camera-change`. One at a time.
9. **No end-to-end test of either case is in the form.** The seam is proven in one process through the real session, manager, canvas, decode and ingest, with rows in the wire's shape and a lowered cap. Is that enough, or is a fixture over the shipped cap wanted?
10. **Lead A, beside this node, by reading and not run; it is a possible false "nothing missing".** A tile stream that delivers some untrimmed batches and then fails is not marked partial. `failedCoveringTerminals` holds the failure only until the next plan. After that the tile reads complete, is not asked for again, and the complete sentence can show.
11. **Lead B, the same kind, also by reading and not run.** A protected tile still streaming can be marked partial because the owner of a row it gave up was evicted. If its stream then ends `Completed` with nothing trimmed, `markTileComplete` clears that mark and the row stays missing. Both leads need a grade; neither is in this form.

---

# Files read, under D:/wt/read-main-c425292e

**Whole**
- `S/canvas/`: `tileIngest.ts`, `tileResidentSet.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `extent.ts`, `limits.ts`, `viewportBbox.ts`, `decodeBatch.ts`
- `S/streaming/tileViewportStreamManager.ts`
- `S/residency/`: `candidateArmSession.ts`, `residencyStatus.ts`, `candidateArmSession.realIngest.test.tsx`
- `S/testUtils/attributeBatchIpc.ts`
- `frontends/shell/e2e/open-fills-fit-view.mjs`
- `scripts/plan/verify-mutation.mjs`
- `docs/01_Principles.md`, `docs/PREREGISTRATION-TEMPLATE.md`, `docs/adr/ADR-010-render-frames-origins-boundaries.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`
- the C-3 seam test form; the C-3 fix architect draft of 2026-12-16; the two C-3 fix build gates
- the directives ADV-2026-12-16-39 and ADV-2026-12-17-48

**In part**
- `S/canvas/WorkingCanvas.tsx`: the handle interface, the pure seams, the refs, and `fitToBbox` to `applyTileViewportContext`
- `S/canvas/tileIngest.test.ts`: the helpers and the over-budget and partial tests; test names by search
- `S/canvas/tileResidentSet.test.ts`, `S/canvas/WorkingCanvas.test.ts`, `S/residency/candidateArmSession.test.ts`, its `mintWindow`, `refillKeepsView` and `refusal` siblings, and the `App.*` tests: by search only
- the C-3 fix form: from the top into Amendment 1 item 18
- `governance/PLAN.yaml`: this node, the C-3 fix node, the recentre stall node, and the two nodes of point 8
- `governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md`: by search
- `KNOWN-LIMITATIONS.md`: item 7, the filter paragraph and the headings
- the human's message of 2026-12-17 on Map Studio's design direction: item 5
- `docs/08_Testing.md`, `frontends/shell/vite.config.ts`, `frontends/shell/package.json`, `frontends/shell/e2e/README.md`, `residency-harness.mjs`, `selection.mjs`: by search

**Not read:** `docs/09_Security_and_Privacy.md`, ADR-019 and ADR-020 beyond their file names, and pull request 466's diff. Postures (a) and (b) rest on the scope touching no file of those surfaces. The "no" for pull request 466 rests on the file list in the brief.

REPORT PATH: state/drafts/2026-12-22-c3-row-34-the-partial-flag-does-not-know-place-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's reading and form draft for row 34, whole as it arrived, its lines without the two-space indent the message frame adds (34394 bytes, sha256 810a4761b810a185ef530fb92e1bef1fe8883fc6bd0316d0df7532acf6ec72bf). A draft: no form is committed from it before the advisor's ruling.*
