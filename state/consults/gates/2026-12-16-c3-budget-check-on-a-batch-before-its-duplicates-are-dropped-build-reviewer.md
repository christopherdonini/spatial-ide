C-3 SEAM TEST AT 03c16182, REVIEWER: PASS WITH NOTES; observation red as predicted yes; head green with the mark yes; mutation as predicted yes; comment clauses signed 5 of 5; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches none; findings 1, of which before the merge 1

Reviewed: cut/c3-budget-check-on-a-batch-before-its-duplicates-are-dropped @ 03c161829167a97cf94c8aabcc0992a00d2dd507 (base 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1).

**Checks before starting**
- `git -C D:/wt/c3seam rev-parse HEAD` printed H. `status --porcelain` printed nothing. `ls-remote origin refs/heads/cut/c3-…` printed H. All rc=0.
- SIZES.txt check: one node script named D:/wt-data/c3seam-g1-1216/ref/worker-report.md by its full path. It matched: 8233 bytes, sha256 ab146d26aa27cb9013da5afe3dcd8c61ceb7ef3d0718a1cc6f0fd2783faf2406, rc=0.

## 1. The diff is the form's change: yes

- **Size and place:** `git -C D:/wt/c3seam diff --numstat BASE...H` printed `31	0	frontends/shell/src/canvas/tileIngest.test.ts` (rc=0). That is one file, 31 lines, within the budget of 70. The branch holds one commit, and the merge base is BASE.
- **What the diff touches:** it is one hunk at the end of the file. It adds one blank line, then the new `describe`, after the last block at BASE ("trimBatchToVertexBudget: the filter …", which ends with `});`). No import line changes: lines 4 to 17 are the same at BASE and H. No existing test changes.
- **Names and mutation lines, by script** (rv/n-04-names.js, log rv/n-05-names.log, rc=0, "ALL-EQUAL"). Each of these is equal byte for byte:
  - the describe name and the form's §2 name;
  - the `it` name and the form's §2 name;
  - the `it` name and the name on the form's "Tests+mutation" line;
  - the RECORDED MUTATION's before line and after line, and the backticked spans of the form's §3 mutation bullet.

## 2. The test is the form's §2: yes

- **Steps and assertions, by script** (rv/n-06-asserts.js, log rv/n-07-asserts.log, rc=0, "ALL-EQUAL"). There are 9 `expect` calls: the 2 preconditions, then the 7 assertions. Each matches the form's subject, message and value, in the form's order.
- **Steps 1, 2, 3 and 5** match the form's text, read by eye against the diff.
- **The cap:** 900 is given as `maxResidentVertices: 900` through `baseParams` on all three ingests.
- **What it calls:** `ingestTileBatch(baseParams({… batch(…) …}))`, three times. It also constructs `TileResidentSet` and reads `totalResidentVertices`, `isTileResident` and `isTilePartial` for the form's own assertions. It calls nothing of the session or the manager, and nothing asserts the session's status.
- **The messages:** none makes a claim the form does not make. Each is the form's message byte for byte.

## 3. The comment's account of the cause (RECORDED EXPECTED FAILURE), by symbol at BASE

All five clauses are signed. Product files are unchanged from BASE to H (`git diff --exit-code BASE H -- tileIngest.ts tileResidentSet.ts`, rc=0).

1. **"`ingestTileBatch` counts `batch.totalVertices` for every row of the batch as decoded, duplicates included": signed.**
   - `ingestTileBatch` computes `projected` from `tileSet.totalResidentVertices + batch.totalVertices` on its `batch` parameter, before `tileSet.addBatch`, the only place duplicates are dropped.
   - `WorkingCanvas.tsx` `pushTileBatch` passes `withinAttributes(decodeBatch(…), …)`. By its doc comment and body, `withinAttributes` marks attributes not held and drops no row. I did not open `withinAttributeCeiling`.
2. **"so rows the map already holds push the projected total past the cap": signed** for the case. 500 + 500 = 1000 > 900. The test's `batch` helper sets `totalVertices: ids.length * verticesPerFeature`.
3. **"the plan then lets a tile go": signed.**
   - `planTileEviction`: `projectedNoEviction` is 1000 > 900. "0:0" is not yet resident, and `INITIAL_TILE_KEY` is excluded as both viewport and reserved. So the only evictable key is "9:9", with 0 vertices.
   - The plan is `evict ["9:9"]`, and `overBudget` stays true (1000 > 900). `reservedEvictable` is empty because the viewport holds `INITIAL_TILE_KEY`.
   - `evictTile("9:9", viewport)` is not protected and returns `["9:9"]`.
   - My observation run shows `[ '9:9' ]`.
4. **"the trim cuts rows that `addBatch` would only drop as duplicates": signed.**
   - `remaining = 900 - 500 = 400`. `trimBatchToVertexBudget` keeps ids 1 to 4 and cuts id 5.
   - Id 5 is in `knownIds` (owned by `INITIAL_TILE_KEY`), so `addBatch` would drop it as a duplicate.
   - In this case the trim cuts one row; "rows" is the general wording.
5. **"and the tile is marked partial": signed.**
   - `trimmed = overBudget && toAdmit.ids.length < batch.ids.length` is true.
   - `addBatch("0:0", toAdmit, true)` calls `markTileResidentEmpty("0:0", true)` before its `keepIdx.length === 0` return, which creates the entry with `partial: true`.
   - The worker's observation printed `C3OBS 4 true true`, in w-05-obs.log.

Note, not a finding: the comment heads the reason "(the C-3 form's F1 to F3)". The plan clause is the form's F4, but the form's §2 itself prescribes "(F1 to F3)".

## 4. The three runs, each mine, each in its own shared hold

**Observation.**
- `grep -c -F '{ fails: true }'` gave 1. The mark was removed by one `sed` (the diff showed only that change).
- The run waited in the hold queue (MACHINE_WAITING lines in rv/m-01-hold.txt), then ran. Log rv/n-10-obs.log, last line `rc=1`.
- The new test alone failed. The 25 other tests passed. The two preconditions and `rowsAdmitted` passed: the failure is at test-file line 674, the second assertion.
- Failure line, verbatim: `AssertionError: no tile is let go while the distinct data fits: expected [ '9:9' ] to deeply equal []`
- Counts line, verbatim: `      Tests  1 failed | 25 passed (26)`
- Restored by `git show H:frontends/shell/src/canvas/tileIngest.test.ts > …`. `status --porcelain` printed nothing (rc=0).

**Head.**
- Log rv/n-11-head.log, `rc=0`. The new test shows ✓ (expected fail).
- Counts line, verbatim: `      Tests  25 passed | 1 expected fail (26)`

**Mutation.**
- `grep -c -F 'const projected = tileSet.totalResidentVertices + batch.totalVertices;'` gave 1. Changed by one `sed`, and the diff showed only that line.
- Log rv/n-12-mut.log, `rc=1`, `      Tests  12 failed | 14 passed (26)`.
- New test, verbatim: `Error: Expect test to fail`
- The 11 other failures are the same eleven the worker's report names:
  - item D, 6 tests: "evicts the farthest non-viewport tile…"; "never evicts a tile intersecting the current viewport…"; "F1/entry-44 pin…"; "when full eviction of everything evictable still cannot make room…"; "with no grid context yet…"; "never throws, even at zero remaining budget…";
  - Defect A, 2 tests: "a batch trimmed at the budget boundary marks its own tile partial…"; "B1: evictedTileKeys is the TRUE list…";
  - T-D, 2 tests: "is null when trimmed to zero admitted rows…"; "fitAnchor (unionedExtent) is unchanged by this fix…";
  - geometric protection, 1 test: "test 2: the same fixture DOES evict…".
- Restored by `git show H:frontends/shell/src/canvas/tileIngest.ts > …`. `status --porcelain` printed nothing (rc=0). `git -C D:/wt/c3seam diff --exit-code H -- frontends/shell/src/canvas/tileIngest.ts` gave rc=0.

**Verdicts:** observation red as predicted, yes. Head green with the mark, yes. Mutation as predicted, yes.

## 5. The comment's recorded texts: they match

Checked by script rv/n-13-texts.js, log rv/n-14-texts.log, rc=0.
- **Failure line:** the comment's text occurs as a whole line exactly once in each of w-05-obs.log and rv/n-10-obs.log.
- **Mutation message:** `Error: Expect test to fail` occurs as a whole line exactly once in each of w-07-mut.log and rv/n-12-mut.log.
- **Shape:** the comment follows §2's list in order. RECORDED EXPECTED FAILURE with its reason; OBSERVED AT `<base>` without the mark, with the error; "The fix piece removes the mark."; RECORDED MUTATION; OBSERVED AT `<base>` with vitest's message; "Reverted after observing."
- **The word "mutation":** it stands 302 characters before the `it(`, as "MUTATION". `verify-mutation.mjs` at BASE (`hasMutationMention`) matches `/mutation/i`, so this counts. The nearest lower-case "mutation" is 13382 characters before.

## 6. The worker's runs: each exit code is read from its run, and each is 0

- **Exit codes**, each the log's `rc=` line, written after the run:
  - w-11: `rc=0`, `Tests  1767 passed | 2 expected fail (1769)`;
  - w-12 (tsc): `rc=0`;
  - w-13 (verify-cites): `rc=0`;
  - w-14 (verify-mutation): `rc=0`;
  - w-15 (verify-test-claims): `rc=0`.
- **w-05 and w-07:** these record the vitest exit printed by the worker's spawn script (`vitest exit 1`) apart from the wrapper's rc=0.
- **The base check:** the report shows it with rc=0 but with an abbreviated hash and no log. I recomputed it read-only: `git diff --quiet 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094 BASE -- <the 5 files of §3>` gave rc=0.
- **The other failures under the mutation:** they do not bear on the new test's reading. Each needs the check to fire. The new test fails under the mutation only through the expected-fail inversion, which means all seven assertions held once the incoming batch stopped being counted. That isolates the extra count as the cause.

## 7. The form's other lines: no forbidden claim

- **No forbidden claim** in the comment, the commit message or the worker's report:
  - session level and status line: none;
  - the cases left out: none;
  - the constant cap or the plain example's file: none;
  - passed before filed: none;
  - duration, rate or performance: none.
- **What the worker's report does say:**
  - F5 is stated as by reading.
  - It names `verify-mutation` as a self-check of the name, not an observation of a mutation.
  - Its minutes are wall times of its own runs, not product claims.
- **The cases of §2 left out** (2b, 2c, row 34's two, F5) are not claimed.
- **No file under state/ or governance/** is in the diff.

## 8. Posture

Posture (a): changes nothing. docs/09 (Security and Privacy) is untouched, because the change is one shell unit test.
Posture (b): changes nothing. Nothing touches how the data plane admits a consumer (ADR-019, ADR-020).
Posture (c): changes nothing. No app command and no file under capabilities/ is touched or called.
Posture (d): reaches none. A vitest-only test file is not imported by any product module and reaches no integration binary.

## Commands run, with exit codes

**Checks:**
- rev-parse, status, ls-remote: 0, 0, 0.
- SIZES node check: 0.
- numstat, diff: 0, 0.

**Saving files** (git show to rv/n-01, n-02, n-03, n-08, n-09): each 0.

**Product files and scripts:**
- `git diff --exit-code BASE H -- tileIngest.ts tileResidentSet.ts`: 0.
- n-04 names script: 0. n-06 asserts script: 0. n-13 texts script: 0.

**The three runs:**
- grep -c for the mark and for the mutation line: 1 and 1, rc 0.
- Observation sed: 0. Run: rc=1 (n-10). Restore: 0. Porcelain empty: 0.
- Head run: rc=0 (n-11).
- Mutation sed: 0. Run: rc=1 (n-12). Restore: 0. Porcelain: 0. `diff --exit-code H -- tileIngest.ts`: 0.

**Reading:**
- Base-check recompute: 0.
- Read-only `git show` of WorkingCanvas.tsx and verify-mutation.mjs at BASE, the docs and ADR listing, and the commit message.

**My files**, in D:/wt-data/c3seam-g1-1216/rv:
- n-01-form-at-base.md, n-02-test-at-H.ts.txt, n-03-test-at-base.ts.txt
- n-04-names.js, n-05-names.log, n-06-asserts.js, n-07-asserts.log
- n-08-tileIngest-at-base.ts.txt, n-09-tileResidentSet-at-base.ts.txt
- n-10-obs.log, n-11-head.log, n-12-mut.log
- n-13-texts.js, n-14-texts.log
- m-01-hold.txt, m-02-hold.txt, m-03-hold.txt

## Findings

**F1. Documentation. Must be fixed before the merge; does not block.**
- **Where:** the worker's report (D:/wt-data/c3seam-g1-1216/ref/worker-report.md, "Departures" list), against the form's §4 ("Each run is inside a shared hold with a ten-minute bound").
- **What goes wrong:** the whole-shell vitest (w-11, 17:28:57 to 17:44:56, about 16 min) and tsc (w-12, 17:45:02 to 17:59:09, about 14 min) both ran past the form's ten-minute bound. The report's own sentence contradicts itself: "inside their 20 and 10-minute estimates (tsc ran past its 10-minute estimate and was not cut off)".
- **Effect on results:** none. Both ended rc=0.
- **Fix:** the worker's report is filed as it arrived, so the fix is a line in the PR body's departures, not an edit of the report. New (for the PR body): "Departure from the form's §4: the whole-shell vitest run (w-11, about 16 minutes) and `tsc --noEmit` (w-12, about 14 minutes) ran past the ten-minute hold bound; each ended with exit code 0."

## Files read, paths not given, departures

**Files read:**
- The form at BASE, whole.
- The rulings ADV-2026-12-16-24 (whole) and ADV-2026-12-16-16 (whole), at BASE.
- At BASE: tileIngest.ts, tileResidentSet.ts, tileIngest.test.ts. At H: tileIngest.test.ts.
- At BASE, by `git show`: WorkingCanvas.tsx (`pushTileBatch` and `withinAttributes` only) and scripts/plan/verify-mutation.mjs (`hasMutationMention`).
- The docs and ADR name listing at BASE.
- The worker's report.
- The worker's logs: w-05, w-06, w-07, w-09, w-11, w-12, w-13, w-14, w-15.

**Paths needed and not given:** none.

**Departures from the brief:**
1. I ran one `ls` of the worker's folder D:/wt-data/c3seam-build-1216/w, which is outside my two folders, to see its file names.
2. Before the observation run's completion notice, I ran one `cat` of my own rv/m-01-hold.txt and rv/n-10-obs.log. The hold note was empty and the log did not exist yet. I then waited for the notice. I never opened a background task's output file.
3. Read-only checks (grep, git diff, git status) shared a Bash call with the mark removal. The worktree change itself was one `sed` command.

REPORT PATH: state/consults/gates/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-build-reviewer.md

No call was refused.
