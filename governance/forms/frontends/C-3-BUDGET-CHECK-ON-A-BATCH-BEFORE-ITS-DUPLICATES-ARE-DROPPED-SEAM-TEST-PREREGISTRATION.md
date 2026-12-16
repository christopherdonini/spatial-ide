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

## Amendment 1 — 2026-12-16 — the custodian's, in the form's own commit, under ADV-2026-12-16-24: the draft taken with its six defaults; the outcome

*The ruling is filed at `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-24-c3-seam-form-the-six-defaults-and-d8s-words-taken.md`. The form above is byte-copied by script from the architect's draft (`state/drafts/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-seam-test-five-line-form-architect-draft.md`), between its two four-backtick fences. The two items below are the ruling's items 2 and 4, byte-copied by script from its file. They are the advisor's words under the delegation of 2026-11-13, not the human's. Point 4's item 3 is D-8's words: they go into the status-line form (`governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md`) as its Amendment 5, in this same commit. The worker and the reviewer wait on C: (ADV-2026-12-16-21 item 3), and start in the order of ADV-2026-12-16-27 item 6.*

2. **The six open points: each default is taken.**
   - Point 1: the test asserts at the ingest's level only. That the session then sends the over-budget status stays by reading, and the form says so, as it does. The fix's form carries that link at the session's level, by a test that runs the real ingest behind the session, or says why it cannot.
   - Point 2: yes, the three extra values are printed in the observation run from a line that is never committed, and they go into the report.
   - Point 3: 90 minutes.
   - Point 4: item 3 below.
   - Point 5: the cap of 900 through the function's own parameter. The form may not claim the constant's cap or the plain example's file, as it says.
   - Point 6: the mutation stays as drafted. Each other test of the file that goes red under it is recorded by name. The marked test not failing under it is a stop.

4. **The outcome comes to me** as item 3 of ADV-2026-12-16-16 has it: red as predicted, with the first failing assertion and the three printed values; or green, and then nothing of the test is committed and the reading goes back to the architect with the run.
