C-3 SEAM TEST: PUBLISHED 03c161829167a97cf94c8aabcc0992a00d2dd507; base 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1; +31/-0 over 1 file; observation red as predicted; printed 4, true, true; head run exit 0; mutation as predicted; vitest exit 0; tsc exit 0; cites exit 0

**Base check:** `git diff --quiet 65b83a1b… <base> -- <5 files>` printed rc=0. origin/main was 5c01a53a8 at the start.

**F1 to F9 (read at the base):**
- F1 confirmed: `ingestTileBatch` in tileIngest.ts has the `projected` line and `incomingVertices: batch.totalVertices`.
- F2 confirmed: the `trimmed` computation and the `trimBatchToVertexBudget` call are in `ingestTileBatch`.
- F3 confirmed: `TileResidentSet.addBatch` and `markTileResidentEmpty` in tileResidentSet.ts. The `duplicatesDropped` loop is there; `markTileResidentEmpty(tileKey, partial)` runs before the early return.
- F4 confirmed: `planTileEviction` in tileResidentSet.ts. It returns `evict: []` when the sum is at or under the cap. The unreserved list is distance-sorted, reserved tiles come last, and `overBudget` is `projected > cap`.
- F5 confirmed by reading: WorkingCanvas.tsx `pushTileBatch` has `overBudget: outcome.overBudget`. candidateArmSession.ts `ingestAndMaybeEstablishFrame` has `manager.setOverBudget(true, …)`. `applyTileViewportContext` has `return !plan.overBudget && !anyPartialInViewNow`. I did not open `emitResidencyStatus`; this part rests on the form.
- F6 and F7 confirmed by the observation run: `[ '9:9' ]` evicted, and the printed values below.
- F8 confirmed: `batch(...)` and `baseParams(...)` exist in the test file, and no existing test covers this case.
- F9 confirmed by reading: this test calls only `ingestTileBatch`. I did not open E-1's test body.

**Changed hunk:** one new describe block appended after the last block, with one blank line before it. It holds the comment block, the `it(` with `{ fails: true }`, and the body as in form §2.
- The comment has: RECORDED EXPECTED FAILURE (F1 to F3); OBSERVED AT the base, FAILED, `AssertionError: no tile is let go while the distinct data fits: expected [ '9:9' ] to deeply equal []`; the fix piece removes the mark; RECORDED MUTATION; OBSERVED AT the base: `the marked test FAILED, Error: Expect test to fail. Reverted after observing.`
- Numstat: `31 0 frontends/shell/src/canvas/tileIngest.test.ts`. That is within the 70 budget.
- The describe name and `it` name were byte-copied from the form by script (w-02-append.mjs). No import changes.

**Observation run** (w-05-obs.log, 17:27:43 to 17:27:49 UTC): the script's vitest exit was 1; the hold wrapper's exit was 0.
- The failing test is the new one. It failed at the "no tile is let go…" assertion, at test-file line 674 in the run's temporary copy (the observation line was inserted above it), with `expected [ '9:9' ] to deeply equal []`. 25 passed, 1 failed (26).
- Printed line: `C3OBS 4 true true`.
- sha256 of the test file before and after: `6131c69e02e5ebc28665b7596dff6af960ce9a5bb34d1a2a79056c7be94674d9`, identical.

**Head runs:**
- Before the comment fill (w-06-head.log, 17:28:00 to 17:28:03): exit 0, 25 passed | 1 expected fail (26).
- After the comment fill (w-09-head2.log, 17:28:44 to 17:28:46): exit 0, 25 passed | 1 expected fail (26).
- The locked Vitest 5.0.1 takes the `fails` option.

**Mutation run** (w-07-mut.log, 17:28:11 to 17:28:17): exit 1 from vitest; the hold wrapper's rc was 0.
- tileIngest.ts sha256 before and after: `c3e2b74fbf8c724848e6fc9235ea245017868543909dd88a733a83e5001ce8d8`, identical.
- `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts` printed rc=0.
- The new test's message: `Expect test to fail`.
- Other tests that failed (11), all recorded by name:
  - item D eviction at the budget boundary, 6 tests: "evicts the farthest non-viewport tile to make room, admits the incoming batch whole"; "never evicts a tile intersecting the current viewport, even to make room"; "F1/entry-44 pin: an over-budget admission whose only distance-ordered candidate is an in-viewport PARTIAL tile evicts nothing and stays over budget"; "when full eviction of everything evictable still cannot make room, truncates the incoming batch at the boundary"; "with no grid context yet, degrades to truncate-at-budget rather than exceeding the ceiling"; "never throws, even at zero remaining budget with nothing evictable -- returns overBudget: true, not a baseline-style refusal".
  - Defect A durable partiality, 2 tests: "a batch trimmed at the budget boundary marks its own tile partial, not merely resident"; "B1: evictedTileKeys is the TRUE list -- a protected suppressor survives eviction of the id's owner, marked partial".
  - T-D, 2 tests: "is null when trimmed to zero admitted rows at the budget boundary"; "fitAnchor (unionedExtent) is unchanged by this fix -- it still reflects the FULL pre-trim batch, while batchExtent reflects only the admitted prefix".
  - geometric protection past the enumeration bound, 1 test: "test 2: the same fixture DOES evict a resident tile the viewport genuinely does not cover".
- Totals: 12 failed | 14 passed (26).

**Step 8:**
- Whole vitest run (`npx vitest run`, w-11-vitest.log, 17:28:57 to 17:44:56): exit 0, 141 files passed, Tests 1767 passed | 2 expected fail (1769).
- `npx tsc --noEmit` (w-12-tsc.log, 17:45:02 to 17:59:09): exit 0.

**Step 9:**
- `verify-cites.mjs`: `verify:cites PASS — every rooted (in-tree) path:line reference across 5528 file(s) resolves. (307 loose reference(s) advised above.)` rc=0.
- `verify-mutation.mjs --base <base> --head HEAD`: `ok … js test "C-3: a batch of rows…"`, `verify:mutation PASS — all 1 new test(s) have a recorded mutation naming them.` rc=0. This is a self-check of the name, not an observation of a mutation.
- `verify-test-claims.mjs`: `verify:test-claims PASS — all 1291 claimed test(s) across 363 file(s) exist or are planned, superseded or withdrawn (…, advisory).` rc=0.
- verify-cites ran in the foreground, passed the tool's 120 s limit and was moved to the background. It finished with rc=0, and the other two checks ran after it.

**Installs and build:** `npm ci` in `renderer/bundle-viewer` (w-01) and in `frontends/shell` (w-03) both ended rc=0. `npm run build` (w-04) ended rc=0. Porcelain after them showed only the test file.

**After publish:** `git status --porcelain` is empty. ls-remote prints `03c161829167a97cf94c8aabcc0992a00d2dd507 refs/heads/cut/c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`.

**df (MB free, D: / C:):** before the installs 198410 / 40663; after the checks 197064 / 40611. Both are above the floors.

**Files read:**
- The form, in full.
- tileIngest.ts, tileResidentSet.ts (`planTileEviction`), tileIngest.test.ts, and candidateArmSession.test.ts (the E-1 comment shape).
- Excerpts of WorkingCanvas.tsx and candidateArmSession.ts.
- My own logs in w.

**Paths needed and not given:** none.

**Departures from the brief or form:**
- The hold script for the head runs is a small `sh` wrapper (w-06-run.sh) that prints `date -u` at start and end, so each hold line stays a single command.
- The observation and mutation node scripts launch vitest themselves through `spawnSync`; each is one hold command. Node printed a DEP0190 deprecation warning for the shell option. It does not affect the results.
- The step-8 test run took about 16 minutes and the tsc run about 14, inside their 20 and 10-minute estimates (tsc ran past its 10-minute estimate and was not cut off).
- The brief asked to wait only by background call plus notice. My `verify-cites` call timed out into the background; I waited for its notice and ran nothing meanwhile.
- The `RECORDED EXPECTED FAILURE` comment line is long (one line), as the E-1 comment is.
- Steps 4 and 6 ran in a different order from the brief. I wrote the comment placeholders and the test first, ran the observation, head and mutation runs, then filled the placeholders by script and re-ran the head run before committing.
- The "mutation" word is within 500 characters of the `it(`. The mutation lines are directly above it.

REPORT PATH: state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-worker-report.md

No call was refused.
