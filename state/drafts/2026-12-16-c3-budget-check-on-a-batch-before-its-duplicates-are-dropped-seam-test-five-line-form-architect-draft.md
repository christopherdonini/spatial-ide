C-3 SEAM FORM: drafted; FILE frontends/shell/src/canvas/tileIngest.test.ts; OVERLAPS PR 426 no; PREDICTED RED "no tile is let go while the distinct data fits": [ '9:9' ] received, [] expected; STATUS-LINE C-3 PARAGRAPH not true; V0.2 SAME CHECK yes; OPEN POINTS 6; BUDGET 70 lines

Read at: detached @ 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094 (D:/wt/read-cov-1216r). Also read: E-1's test block at 54584812d3faadb6cda3c32c0481ade9899527ab (D:/wt/e1seam), and release/v0.2 at 25ab5a28f87d6a529e30da18e5347ed38aad0066 (D:/wt/read-v02-1216r). This is a draft, not a gate, and it gives no grade. Nothing was run.

**1. The facts the test rests on** (by reading main at 65b83a1b)
- **The check counts the batch before its duplicates are dropped.** In `ingestTileBatch` (frontends/shell/src/canvas/tileIngest.ts):
  - `projected` is `tileSet.totalResidentVertices + batch.totalVertices`.
  - `batch` is the decoded batch. `WorkingCanvas.tsx` `pushTileBatch` passes it in after `decodeBatch`/`withinAttributes`.
  - The same `batch.totalVertices` goes to `planTileEviction` as `incomingVertices`.
  - When `overBudget` is set, `trimBatchToVertexBudget(batch, max - resident)` keeps a prefix in feature order and counts every row.
  - `trimmed` is `overBudget && toAdmit.ids.length < batch.ids.length`.
- **The drop comes afterwards.** In frontends/shell/src/canvas/tileResidentSet.ts, `TileResidentSet.addBatch`:
  - drops each id already in `knownIds` and counts it in `duplicatesDropped`;
  - adds only the kept rows' vertices to `totalVertices`;
  - calls `markTileResidentEmpty(tileKey, partial)` first, so a trimmed batch marks its tile partial even when every row is dropped.
- **The plan.** `planTileEviction` evicts nothing when current + incoming is at or under the cap. Otherwise it lists unprotected, unreserved tiles farthest first, then reserved tiles last, unless they are protected. A resident tile holding 0 vertices still enters the list. `overBudget` is true when the total is still over the cap after every listed eviction.
- **What follows for the user** (the seam to the session, by reading):
  - `WorkingCanvas.tsx` `pushTileBatch` returns `overBudget: outcome.overBudget` unchanged.
  - `candidateArmSession.ts` `ingestAndMaybeEstablishFrame` then calls `manager.setOverBudget(true, …)` and, for a tile other than `INITIAL_TILE_KEY`, cancels that tile's stream.
  - `emitResidencyStatus` then sends `candidate-over-budget`.
  - At later camera changes, `WorkingCanvas.tsx` `applyTileViewportContext` returns `!plan.overBudget && !anyPartialInViewNow`, so the partial mark keeps the flag set.
  - So a batch made only of rows the map already holds can evict tiles, be trimmed and mark its tile partial while the distinct data fits. The status line then says parts of the view are not drawn (your reading, 2a and 5).
- **The two expected failures cannot be confused.** E-1's test drives the session against `fakeCanvas`, whose `pushTileBatch` is a stub, so it runs no ingest code. This test runs `ingestTileBatch` and `TileResidentSet` alone, with no session or manager. The two fail in different files, under different test names and different messages, and neither fix can turn the other test green.

**2. The form, whole**

````
# frontends/shell: C-3, the budget check on a batch before its duplicates are dropped, one seam test at the ingest (c3-budget-check-on-a-batch-before-its-duplicates-are-dropped) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code; append-only once committed. The PLAN node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped` carries out ADV-2026-12-16-16 item 3. That ruling is the advisor's under the delegation of 2026-11-13, not the human's words; every sentence about it here is a paraphrase. Drafted by the architect from the code at main 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094; the facts are by that reading and the gate checks them. Text marked verbatim is byte-copied from the file named. Every outcome of a run below is a prediction; none has run.

---

## 1. Facts to confirm

- **F1, the check.** In `frontends/shell/src/canvas/tileIngest.ts`, `ingestTileBatch` computes, verbatim, `const projected = tileSet.totalResidentVertices + batch.totalVertices;`, and passes `incomingVertices: batch.totalVertices` to `planTileEviction`. `batch` is the batch as decoded (`WorkingCanvas.tsx` `pushTileBatch`), duplicates included.
- **F2, the trim.** When `overBudget` is true, `trimBatchToVertexBudget(batch, remaining)` keeps the largest prefix, in feature order, that fits `maxResidentVertices - tileSet.totalResidentVertices`, counting every row. `trimmed` is true when any row is cut, a duplicate included.
- **F3, the drop.** In `frontends/shell/src/canvas/tileResidentSet.ts`, `TileResidentSet.addBatch` drops each row whose id is already in `knownIds`, counts it in `duplicatesDropped`, and adds only the kept rows' vertices to `totalVertices`. It calls `markTileResidentEmpty(tileKey, partial)` before the drop, so a trimmed batch marks its tile partial even when every row is dropped.
- **F4, the plan.** `planTileEviction` evicts nothing when current + incoming is at or under the cap. Otherwise it lists unprotected, unreserved tiles farthest first, then reserved tiles last unless protected. A resident tile holding 0 vertices still enters the list. `overBudget` is true when the projected total stays over the cap after the list.
- **F5, the seam to the session (by reading; not asserted here).** `WorkingCanvas.tsx` `pushTileBatch` returns `overBudget: outcome.overBudget` unchanged. `candidateArmSession.ts` `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` on it and cancels a non-initial tile's stream. `emitResidencyStatus` then sends `candidate-over-budget`. At later camera changes, `WorkingCanvas.tsx` `applyTileViewportContext` returns `!plan.overBudget && !anyPartialInViewNow`, so the partial mark of F3 holds the flag.
- **F6, the case** (ADV-2026-12-16-16 item 3, the reading's plain example, scaled to the function's own `maxResidentVertices` parameter as this file's other tests are):
  - the first look holds every row: ids 1 to 5 at 100 vertices each, 500 distinct vertices under `INITIAL_TILE_KEY`;
  - an out-of-view tile `9:9` from an earlier view delivered id 5 and holds 0 vertices of its own;
  - the covering tile `0:0` delivers ids 1 to 5 again, protected with `INITIAL_TILE_KEY`, against a cap of 900.
  As the check counts it, 500 + 500 = 1000 is over 900; the distinct data stays at 500.
- **F7, what main does with it, by F1 to F4:**
  - the plan evicts `9:9` and still reads over budget;
  - the trim keeps ids 1 to 4 and cuts id 5;
  - `addBatch` drops all four as duplicates and marks `0:0` partial.
  The result is `evictedTileKeys` `["9:9"]`, `duplicatesDropped` 4, `overBudget` true, `rowsAdmitted` 0, and `isTilePartial("0:0")` true.
- **F8, the existing tests.** `frontends/shell/src/canvas/tileIngest.test.ts` has `batch(streamHandle, batchSeq, ids, verticesPerFeature)` (one ring per feature) and `baseParams(overrides)` (the `GRID` frame, a 2,000,000 cap by default). No test in it gives a batch made only of rows the map already holds while the cap is passed.
- **F9, the two expected failures stay apart.** E-1's marked test (`frontends/shell/src/residency/candidateArmSession.test.ts`) stubs `pushTileBatch` through `fakeCanvas` and runs no ingest code. This test runs no session or manager code. Neither fix turns the other test green.

## 2. The change

- **One file:** `frontends/shell/src/canvas/tileIngest.test.ts`. No product line is committed. No import changes: `INITIAL_TILE_KEY`, `TileResidentSet` and `ingestTileBatch` are already imported.
- **A new describe block, appended after the file's last block** with one blank line before it: "C-3: the budget check on a batch of rows the map already holds".
- **The test.** Its name: "C-3: a batch of rows the map already holds, while the distinct data fits, lets no tile go, trims no row, marks no tile partial and is not over budget". It is an `it` call with that name, `{ fails: true }` as its second argument and a synchronous body.
  - **Steps:**
    1. `const tileSet = new TileResidentSet();`
    2. The first look: `ingestTileBatch(baseParams({ tileSet, tileKey: INITIAL_TILE_KEY, batch: batch("sh_first", 0, [1, 2, 3, 4, 5], 100), maxResidentVertices: 900 }))`.
    3. The earlier tile: `ingestTileBatch(baseParams({ tileSet, tileKey: "9:9", batch: batch("sh_far", 0, [5], 100), maxResidentVertices: 900 }))`.
    4. Preconditions, each with a message:
       - `tileSet.totalResidentVertices` is 500 ("the first look holds every row: 500 distinct vertices");
       - `tileSet.isTileResident("9:9")` is true ("the out-of-view tile is resident").
    5. The ingest under test: `const result = ingestTileBatch(baseParams({ tileSet, tileKey: "0:0", batch: batch("sh_cover", 0, [1, 2, 3, 4, 5], 100), maxResidentVertices: 900, viewportTileKeys: new Set(["0:0", INITIAL_TILE_KEY]) }))`.
    6. Assertions, in this order, at the ingest's level:
       - `result.rowsAdmitted` is 0 ("every row of the batch is one the map already holds"), which passes on main;
       - **`result.evictedTileKeys` equals `[]` ("no tile is let go while the distinct data fits")**;
       - `result.duplicatesDropped` is 5 ("no row of the batch is trimmed before the dedupe"), which is the batch not marked trimmed;
       - `tileSet.isTilePartial("0:0")` is false ("the covering tile is not marked partial");
       - `result.overBudget` is false ("the batch is not over budget while the distinct data fits"), which is the session's input to its over-budget status (F5);
       - `tileSet.isTileResident("9:9")` is true ("the out-of-view tile stays resident");
       - `tileSet.totalResidentVertices` is 500 ("the distinct data is unchanged").
  - **Which level asserts what** (ADV-2026-12-16-16 item 3):
    - At the ingest's level: no tile let go, not trimmed, not partial, and not over budget.
    - The session's over-budget status is not asserted. It follows from `overBudget` and the partial mark by F5, by reading. The session's harness stubs `pushTileBatch`, so a test there would observe a stub and not this check.
  - **The comment directly above the `it(`** records:
    - RECORDED EXPECTED FAILURE with the reason (F1 to F3);
    - OBSERVED AT `<base>`, run without the mark: FAILED, with the message and `<the error as printed>`;
    - that the fix piece removes the mark;
    - RECORDED MUTATION (section 3), with OBSERVED AT `<base>` and vitest's message as printed;
    - that it was reverted after observing.

    The word "mutation" stays within 500 characters of the `it(`.
- **Why the `fails` option and not `it.fails`:** for the same reason as E-1's form, §2. The test-claim and mutation checks find a JS test only by `it(` or `test(` followed by its name.
- **What does not change:** no product file and no other test. No string. No sleep or retry. No word of duration, rate or performance.
- **The cases this test leaves out,** which the fix's form records (ADV-2026-12-16-16 items 3 and 4):
  - 2b, a trim that cuts distinct rows that would have fitted;
  - 2c, eviction with no flag, the protected-suppressor cascade included;
  - row 34's first-look trim, with no grid frame or over `INITIAL_TILE_KEY`;
  - row 34's overhang trim outside the view;
  - the flag held through later camera changes (F5, session level).

## 3. Prediction and mutation

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, `git diff --quiet 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094 <base> -- frontends/shell/src/canvas/tileIngest.ts frontends/shell/src/canvas/tileResidentSet.ts frontends/shell/src/canvas/tileIngest.test.ts frontends/shell/src/canvas/WorkingCanvas.tsx frontends/shell/src/residency/candidateArmSession.ts` must exit 0. If it does not, the work stops and goes to the advisor.
- **The observation run** (red on main if the reading is right) is made at the head with the `fails` option removed, in the worker's tree only and never committed.
  - The new test fails at "no tile is let go while the distinct data fits", with `[ '9:9' ]` received against `[]` expected.
  - The two preconditions and the first assertion pass, and every other test in the file passes.
  - The worker records the failure line as printed into the comment.
  - For the report alone, one line added in the worker's tree for that run, never committed, prints `result.duplicatesDropped`, `result.overBudget` and `tileSet.isTilePartial("0:0")` before the assertions. Predicted: 4, true, true (F7).
- **If that run passes** (green on main), the prediction failed. The work stops before any commit of the test, and the reading goes back to the architect with the run (ADV-2026-12-16-16 item 3). No expectation is changed to fit.
- **Any other outcome stops the work** and goes to the advisor: a failure at another assertion or message, another test failing, or the file not loading.
- **The head run, with the mark:** the file passes whole, the new test included.
- **The mutation** is made in the worker's tree only. In `ingestTileBatch`, the line `const projected = tileSet.totalResidentVertices + batch.totalVertices;` becomes `const projected = tileSet.totalResidentVertices;`.
  - Prediction: no plan or trim runs for the case, and every assertion of the body holds (5 dropped, nothing evicted, not partial, not over budget). So the marked test fails with vitest's expected-to-fail message, which the worker records as printed.
  - Other tests of the file that need the check to fire will fail as well. Each is recorded by name, and that is not a stop. The new test not failing is a stop.
  - **The restore:** `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts` exits 0.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the name and nothing more.

## 4. The runs

- **The tree:**
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - then `npm run build` once in `frontends/shell`, which writes the ignored `src/generated/NOTICE.txt`.

  These run inside a shared hold. A failed step stops the work and goes to the advisor.
- **From `frontends/shell`:**
  - the file runs of section 3: `npx vitest run src/canvas/tileIngest.test.ts --reporter=verbose`;
  - the shell's whole vitest run, `npx vitest run`, predicted exit 0;
  - `npx tsc --noEmit`, predicted exit 0.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, predicted exit 0.
- Each run is inside a shared hold with a ten-minute bound, with its start and end by `date -u` and its exit code recorded. The gate repeats the observation run, the head run and the mutation run. No port, no e2e, no sleep.

## 5. The form

- **The node:** `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`, S2 by reading (ADV-2026-12-16-16 item 2). The grade is read again on this test's outcome.
- **Its class:** the five-line form and the reviewer alone (ADV-2026-12-16-16 item 3). It is test code in one file. It touches no ADR, wire, CRS, persistence or seam contract, and nothing that ADR-020, ADR-009 or ADR-021 governs. It changes no product line, no guarantee and no existing test.
- **The five lines:**
  - Authority: PLAN node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`; ADV-2026-12-16-16 item 3.
  - Scope: `frontends/shell/src/canvas/tileIngest.test.ts` alone, 1 file; declared line budget 70.
  - Change: one new ingest-level test, marked as an expected failure, ingests a covering tile's batch of rows the first look already holds past the cap as the check counts it, and asserts that no tile is let go, no row is trimmed, the tile is not marked partial and the batch is not over budget.
  - Tests+mutation: the new test "C-3: a batch of rows the map already holds, while the distinct data fits, lets no tile go, trims no row, marks no tile partial and is not over budget"; its mutation removes `+ batch.totalVertices` from `projected` in `ingestTileBatch`, and the marked test fails by vitest's expected-to-fail message.
  - Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee or invariant.
- **Size:** about 45 changed lines by the drafter's count, all insertions. The declared budget is 70, against §21c's 150 lines and 8 files. Past 70 it is a class 6 amendment with the Scope not edited. Past 150 the work stops and goes to the advisor.
- **Budget:** 90 minutes (the node carries 0).
- **The posture,** given by the reviewer; predicted:
  - (a) docs/09: changes nothing;
  - (b) ADR-019 and ADR-020: change nothing;
  - (c) the page's calls: change nothing.
- **If red as predicted,** the advisor places the fix's full form (ADV-2026-12-16-16 item 3). The fix removes this test's mark. Its form takes the reading's notes 2 and 4, and corrects the ordering note in `ingestTileBatch`'s doc comment (item 5).
- **May claim:**
  - that an ingest-level unit test, with the function's own parameters, observes `ingestTileBatch` evict, trim, mark partial and report over budget, or not, for a batch of rows the map already holds while the distinct data fits;
  - the observation, head and mutation runs on Windows, by the worker and the gate;
  - the shell CI job's run id.
- **May not claim:**
  - any session-level, status-line, operator-visible or e2e behaviour (F5 is by reading);
  - the cases of §2 left out;
  - that the plain example's file or `MAX_RESIDENT_VERTICES` was reached (the cap here is 900);
  - that a test passed before its run is filed;
  - any duration, rate or performance.
````

**3. The test file and the overlap**
The test goes in frontends/shell/src/canvas/tileIngest.test.ts, at the end of the file after the "PC-U8" filter block, in its own describe block. It uses the file's existing `batch` and `baseParams` helpers, and needs no import change.

Pull request 426 does not change that file. Its build reviewer's gate (state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-reviewer.md) records its numstat as one file, frontends/shell/src/residency/candidateArmSession.test.ts, and E-1's form's Scope names that file alone. So the rule of 2026-11-23 item 5 does not apply: this piece is built from main, not on PR 426's branch.

**4. The status-line form's C-3 paragraph:** not true. D-8 in governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md still calls C-3 a lead, while ADV-2026-12-16-16 item 1 says it is no longer a lead but a fault by reading, not yet observed. Its other clauses still hold: the case can show the over-budget sentence while the distinct data fits, and it is not established by observation. D-3's "joins C-3's proposed node" agrees with item 4, and §1's "may not claim that C-3 is fixed or measured" still holds. Proposed words are open point 4.

**5. release/v0.2, by reading** (Grep of the symbol lines at 25ab5a28): yes, the same check in the same order.
- `ingestTileBatch` (frontends/shell/src/canvas/tileIngest.ts) has the same `projected = tileSet.totalResidentVertices + batch.totalVertices`, `incomingVertices: batch.totalVertices`, then `trimBatchToVertexBudget(batch, remaining)` and `tileSet.addBatch(tileKey, toAdmit, trimmed)`, with the same ordering-note doc comment.
- `TileResidentSet.addBatch` (tileResidentSet.ts) has the same `knownIds` drop and `this.totalVertices += trimmed.totalVertices`.
- `planTileEviction` has the same `projectedNoEviction`.
- Nothing goes into that branch.

**6. Open points** (each with the draft's default)
1. **Which level asserts what.** Default: ingest level only. The session's over-budget status is by reading (F5) and not asserted, for two reasons: the session harness's `fakeCanvas` stubs `pushTileBatch`, so it cannot observe this check; and candidateArmSession.test.ts is PR 426's file. If the advisor wants a session-level assertion, it is a second piece, built on PR 426's branch.
2. **The observation run's extra values** (`duplicatesDropped`, `overBudget`, partial), printed by a line added in the worker's tree only and never committed, as E-1's Amendment 1 item 3 has it. Default: yes.
3. **Budget minutes.** The node carries 0. Default: 90.
4. **The D-8 words, for the advisor under ADV-2026-12-16-16 item 6, as one appended amendment to the status-line form.** These are not the human's wording. Proposed: "D-8. C-3 is declared as ADV-2026-12-06-08 item 5 has it and graded S2 by reading in ADV-2026-12-16-16 items 1 and 2: the budget check counts a tile batch before the rows the map already holds are dropped, so the over-budget sentence can show while the distinct data would fit. It is a fault by reading, not yet observed; its seam test is in the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`." Each clause checked against the code:
   - "counts … before … dropped": `ingestTileBatch`'s `projected` against `TileResidentSet.addBatch`'s drop.
   - "the over-budget sentence can show": F5's chain to `candidate-over-budget`.
   - "while the distinct data would fit": F7's arithmetic.
5. **A cap of 900 through the function's parameter, not `MAX_RESIDENT_VERTICES`.** This is the file's existing convention; a fixture of 2,000,000 vertices is heavy. Default: 900, with "May not claim" saying so.
6. **The mutation is blunt:** it drops the batch from the check, so other tests in the file go red. Default: keep it, and record those other tests by name. A finer mutation that counts only rows not yet held needs `knownIds`, which is private; that is for the fix's form.

**7. Every file read**
- D:/wt/read-cov-1216r/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-16-c3-s2-by-reading-a-seam-test-first-a-five-line-form-by-the-architect.md (whole)
- D:/wt/read-cov-1216r/state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md (whole)
- D:/wt/read-cov-1216r/governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md (whole)
- D:/wt/read-cov-1216r/governance/AUTONOMY.md (§21b to §22)
- D:/wt/read-cov-1216r/governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md (§1 and §5's declared gaps; Grep for C-3)
- D:/wt/read-cov-1216r/governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md and EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md (Grep for C-3 only; their hits are DOC-3 and D-3, not C-3)
- D:/wt/read-cov-1216r/state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-02-read-1s-findings-graded-in-shape-the-humans-block-iv-answers-placed-your-two-matters-after-the-sittings-close.md (Grep, items 4 and 5)
- D:/wt/read-cov-1216r/state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-08-read-1-as-filed-the-grades-of-adv-2026-12-06-02-stand-and-the-words-for-c-1-and-c-2-are-ruled-here-for-the-pieces-form.md (Grep, item 5)
- D:/wt/read-cov-1216r/frontends/shell/src/canvas/tileIngest.ts (whole)
- D:/wt/read-cov-1216r/frontends/shell/src/canvas/tileResidentSet.ts (whole)
- D:/wt/read-cov-1216r/frontends/shell/src/canvas/tileIngest.test.ts (whole)
- D:/wt/read-cov-1216r/frontends/shell/src/canvas/decodeBatch.ts (Grep: `ResidentBatch`, the ring and vertex count)
- D:/wt/read-cov-1216r/frontends/shell/src/canvas/WorkingCanvas.tsx (`TileBatchIngestOutcome`, `pushTileBatch`, `applyTileViewportContext`; Grep for protection keys)
- D:/wt/read-cov-1216r/frontends/shell/src/residency/candidateArmSession.ts (`ingestAndMaybeEstablishFrame`, the `candidate-over-budget` branch of `emitResidencyStatus`; Grep for `setOverBudget`)
- D:/wt/read-cov-1216r/frontends/shell/src/ (Grep for `expect.soft`: none)
- D:/wt/read-cov-1216r/frontends/shell/package.json (Grep: vitest)
- D:/wt/read-cov-1216r/governance/PLAN.yaml (Grep: the node)
- D:/wt/read-cov-1216r/state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-reviewer.md (Grep: numstat)
- D:/wt/e1seam/frontends/shell/src/residency/candidateArmSession.test.ts (E-1's describe block and the comment above its `it(`; the read began some lines above it, in the end of the previous block)
- D:/wt/read-v02-1216r/frontends/shell/src/canvas/tileIngest.ts and tileResidentSet.ts (Grep only)

REPORT PATH: state/drafts/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-seam-test-five-line-form-architect-draft.md
No call was refused.
