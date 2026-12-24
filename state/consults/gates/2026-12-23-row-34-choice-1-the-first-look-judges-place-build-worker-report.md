FIRST LOOK BUILD: PUBLISHED a7fdebe7bbf67813456c35dfa24d33c9ce927970; base 91cdaa202; commits 2; lines 632 of 664; R0 four pass yes; R1 as predicted yes; new tests green yes; whole shell exit 0; typecheck exit 0; mutations red as named 10 of 10; strings changed none; facts of 0.4 holding 9 of 9; cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 0

Branch cut/the-first-look-judges-place, pushed with -u. ls-remote refs/heads/cut/the-first-look-judges-place printed a7fdebe7bbf67813456c35dfa24d33c9ce927970, the same as local HEAD. Status is clean. No pull request opened, no app run. Every path below is under D:/wt/c1-repair-1222 (code) or D:/wt-data/c1-repair-1222/w (logs, holds m-NN-hold.txt, scripts).

## The facts (F1 to F9), read from code at the base by symbol: 9 of 9 hold
- F1: `ingestTileBatch` and `trimBatchToVertexBudget` cut rows at the render budget (held rows cost 0).
- F2: `ingestAndMaybeEstablishFrame` raised the over-budget flag for any key on `outcome.overBudget` and cancelled the tile stream only for a tile (not INITIAL).
- F3: `handleViewportChange` sets the flag from `canvas.applyTileViewportContext`, and `anyPartialInView` never names INITIAL.
- F4 (Amendment 3 words): the untiled sink's `onTerminal` only re-emits when a plan has run, so a flag raised by the look stands until the next plan.
- F5: `pushTileBatch` ingests before the one-shot auto-fit; `fitAnchorRef` is the pre-trim union.
- F6: `resetFitForNewGeneration` clears `hasAutoFitRef` unless keepCamera and leaves the camera.
- F7: `shownViewportBbox` is built from `cameraRef` and the canvas size.
- F8: `settledState` and `emitResidencyStatus` send "complete" only for settled-complete.
- F9 (Amendment 3 words): `reissueUnrestricted` clears once then resets the fit; App's `applyFilter` resets the fit; the only other `clearAllTiles` caller is `endCandidateSession`.
- Base check: the three merges (cb949856091a0d3374d894c5a0d9bda27dc46135, cf85993b26586b15e91ab1a8b8c4c597e649f537, e9d80ef0580261bbd34d91743aa4e7101c7869ca) are ancestors of the base and of HEAD. `git diff --quiet` e9d80ef05..91cdaa202 over the eight §2 symbol files exited 0, so lead A's repair changed none of the symbols §2 edits.

## R0 and R1 beside §4.3
- R0 (hold m-01, log w-01-r0.log, rc=0): S5, S6, S9, S10 passed on the base on the first run. Four tests passed, zero correction rounds.
- R1 (hold m-02, log w-02-r1.log, rc=1), compared to §4.3 by script cmp-r1.sh, printed SETS-MATCH:
  - Failed: U1 to U4, S1, S2, S4, S7, S8.
  - Passed: S3, S5, S6, S9, S10.
  - U1 to U4 failed because the field is undefined ("expected undefined to be true/false").
  - S1, S2, S4 each failed at one soft assertion: "no candidate-over-budget status is sent over the whole run".
  - S7 and S8 each failed at two: the last sentence ("the last sentence is the complete one" for S7, "...the failure one" for S8) and "no candidate-over-budget status is sent from the reissue on".
  - 9 failed, 35 passed.

## Commits (git diff --numstat 91cdaa202...HEAD; §7 ceiling in brackets)
- 19be24792b81ebfdff5219c81fd9d3a9107483b8, `fix: shell: the first look raises the over-budget flag only for a cut row in the shown view (c3-row-34-the-partial-flag-does-not-know-place)`.
- a7fdebe7bbf67813456c35dfa24d33c9ce927970, `docs: shell: the recorded mutations of the first-look tests` (comments only, +28 lines).
- Head totals:
  - WorkingCanvas.tsx 20/5 = 25 [42]
  - extent.ts 5/0 = 5 [12]
  - tileIngest.ts 20/0 = 20 [40]
  - candidateArmSession.ts 5/12 = 17 [25]
  - tileIngest.test.ts 90/0 = 90 [90]
  - candidateArmSession.firstLookPlace.test.tsx 475/0 = 475 [455], **over its row by 20**
  - Total 632 [664]; not past 700; no file outside the table.
- The 20 over is the 14 tests' two-line §4.5 comments (20 lines in the session test file, 8 in tileIngest.test.ts). The file stood at exactly 455 at commit 1. I report it as class 8 and did not trim to hide it.
- Both commits carry the Signed-off-by line git added from `-s`; I typed none.

## The change by symbol
- extent.ts: new exported `bboxesIntersect(a, b)`, touching edges meet, same body as the session's old one.
- tileIngest.ts:
  - `ingestTileBatch` gains optional `viewBox?: () => AuthoritativeBbox | null`.
  - `TileBatchIngestResult` gains `cutOnlyOutsideView: boolean`.
  - After the trim and before `addBatch`: when `trimmed`, it calls `viewBox` once. If the view is non-null, it is true unless some cut row the set does not hold, by its own extent via `extentOfBatch({ parts: [batch.parts[i]] })`, meets the view. A row with no geometry does not count, and a held cut row does not count.
  - No `viewBox` or a null answer gives false.
  - `overBudget`, `trimmed`, the partial mark, the cap and the admission order are untouched.
- WorkingCanvas.tsx:
  - New `viewReplacedRef` ("none" | "reported" | "replaced"). `reportViewport` sets "reported"; the auto-fit in `pushTileBatch` turns "reported" into "replaced"; `clearAllTiles` sets "none". `resetFitForNewGeneration` and `applyView` are untouched.
  - New local `shownViewport()` holds the old `shownViewportBbox` body; the handle method calls it.
  - `pushTileBatch` passes `viewBox` only when `tileKey === INITIAL_TILE_KEY`. It answers `shownViewport()` iff `hasAutoFitRef.current` and not "replaced", else null.
  - `TileBatchIngestOutcome` gains optional `cutOnlyOutsideView`, returned from `pushTileBatch`.
- candidateArmSession.ts:
  - `bboxesIntersect` is imported from "../canvas/extent" and re-exported (`export { bboxesIntersect };`), so the existing test's import still works.
  - The `ingestAndMaybeEstablishFrame` block is now `if (outcome.overBudget && outcome.cutOnlyOutsideView !== true) {` with a one-line comment above it.
- The only removed code lines are the moved `shownViewportBbox` body, the session's own `bboxesIntersect` function and doc, the old import line and the old `if` line.

## Runs (PREFIX at the head of each; every one inside a shared hold; floor.sh first, exit 95 never occurred)
- m-03, w-03-r2.log, rc=0, `npx vitest run --reporter=verbose` over tileIngest.test.ts, firstLookPlace.test.tsx, lostRows, failedTile and fitAfterMove: "Test Files 5 passed (5)", "Tests 75 passed (75)".
- m-04, w-04-whole-shell.log, `npx vitest run`, rc=0: "Test Files 148 passed (148)", "Tests 1839 passed | 1 expected fail (1840)".
- m-05, w-05-tsc.log, `npx tsc --noEmit`, **rc=2 with 15 errors**, all TS2345 in my own new test file (`rig.shownView()` typed `AuthoritativeBbox | null` against `meets(a: AuthoritativeBbox, ...)`). I corrected my own test file: `shownView` now comes from `shownViewOrThrow`, which throws if the canvas shows no view. No product line or other check changed.
- m-06, w-06-tsc.log, rc=0 (no output); m-07, w-07-two-files.log, rc=0: "Test Files 2 passed (2)", "Tests 44 passed (44)".
- Mutations: m-08 (below).
- At the head (a7fdebe7b):
  - m-09, w-09-head-two-files.log, rc=0: "Test Files 2 passed (2)", "Tests 44 passed (44)".
  - m-10, w-10-head-whole-shell.log, rc=0: "Test Files 148 passed (148)", "Tests 1839 passed | 1 expected fail (1840)".
  - m-11, w-11-head-tsc.log, rc=0 (no output).
  - m-12, one script (verify-all.sh) in one hold, summary w-12-verify-summary.log:
    - verify-mutation exit=0, "verify:mutation PASS — all 14 new test(s) have a recorded mutation naming them" (w-12a).
    - verify-cites exit=0, run once per changed file, six runs, each "PASS" (w-12b).
    - verify-test-claims exit=0, "all 1456 claimed test(s) across 410 file(s) exist or are planned, superseded or withdrawn" (w-12c).
    - verify-quotes `--show-cites` over the six files exit=0 (w-12d). The listing shows two cites in the session file, lines 1131 and 1133: to WorkingCanvas.tsx 196 and to `candidateArmSession.ts:1295`. Neither is mine; I did not touch those comments, and at the base line 1295 also held unrelated text. The listing is advisory.
    - verify-mutation checks only that a mutation is recorded by name; it ran no mutation, and I did not call it an observation.
- Largest log of mine: 2,826,270 bytes (w-03-r2.log), under 20 MB.

## Mutations (m-08, script w/mutations.cjs, logs w-08-Mn-run.log, diffs w-08-Mn-diff.txt)
Each was applied alone on commit 19be24792, run against both test files, reverted by `git checkout -- <file>` (status empty after each), and checked by script against the §4.5 column. Every failing set equalled the column exactly: no must-fail test stayed green and nothing failed beyond it, so there was no strengthening commit. The OBSERVED AT lines in the tests carry commit 19be24792b81ebfdff5219c81fd9d3a9107483b8.

| M | File and changed line(s) | Failed | First printed assertion |
|---|---|---|---|
| M1 | session `if (outcome.overBudget && outcome.cutOnlyOutsideView !== true) {` becomes `if (outcome.overBudget) {` | S1 S2 S4 S7 S8 | "no candidate-over-budget status is sent over the whole run: expected [ { …(5) } ] to deeply equal []" (S7 and S8 also fail on the last sentence) |
| M2 | ingest return line `    cutOnlyOutsideView,` becomes `    cutOnlyOutsideView: trimmed,` | U2 U3 S3 S5 S6 S9 S10 | U2 "the last cut row lies in the view: expected true to be false"; S3 "the status at rest is over budget: expected 'candidate-within-budget' to be 'candidate-over-budget'"; S5 "an over-budget event came: expected 0 to be greater than 0" |
| M3 | ingest `params.extentOfBatch({ parts: [batch.parts[i]] })` becomes `params.extentOfBatch(batch)` | U1 U4 S1 S2 S4 S7 S8 | U1 "the one cut row lies outside the view: expected false to be true" |
| M4 | ingest `if (tileSet.ownerOf(batch.ids[i]) !== undefined) continue;` becomes `void 0;` | U4 | "the new cut row lies outside the view; the held one is on the map: expected false to be true" |
| M5 | ingest `if (view) {` becomes `if (trimmed && params.viewBox) {`, and `bboxesIntersect(extent, view)` becomes `view !== null && bboxesIntersect(extent, view)` | U3 S6 S9 | U3 "a view that answers null: expected true to be false" |
| M6 | canvas `viewBox: tileKey === INITIAL_TILE_KEY ? () =>` becomes `viewBox: true ? () =>` | S5 | "an over-budget event came: expected 0 to be greater than 0"; "the tile's stream was cancelled: expected [] to include 'sh_t141'" |
| M7 | canvas answer drops `hasAutoFitRef.current &&` | S6 | "the last event after that batch is over budget: expected undefined to be 'candidate-over-budget'" |
| M8 | session `if (false && outcome.overBudget) {` | S3 S5 S6 S9 S10 | S3 "the status at rest is over budget: ..." |
| M9 | session `if (false && !isTileWhole(tileKey)) return false;` in `isFillComplete` | S4 | "at rest the sentence is the some-areas-not-loaded one: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …'" |
| M10 | canvas `if (viewReplacedRef.current === "reported") viewReplacedRef.current = "replaced";` becomes `void 0;` | S9 | "the last event after that batch is over budget: expected undefined to be 'candidate-over-budget'" |

The full printed assertions are in the OBSERVED AT comment above each of the 14 tests. Tests with two printed messages carry both.

## Tiles in the scene
The tests assert `mostTiles() <= 160` and that assertion held in all ten session tests. The tests do not print the maximum. S5's open plan was estimated by hand at about 140 tiles (14 by 10 around the shown view); I did not measure it.

## §8, item by item
1. No. The diff holds none of residencyStatus.ts, App.tsx, tileResidentSet.ts, tileViewportStreamManager.ts or KNOWN-LIMITATIONS.md; `git diff --name-only` shows the six files above.
2. No. No string word changed and no code that builds a shown line changed. The only removed code is moved or replaced as listed above.
3. No. A tile's trim is not judged by place: `viewBox` is passed for INITIAL_TILE_KEY only, and M6 turns S5 red.
4. No. A null or unknown view gives false (U3, S6, S9, M5).
5. No. `overBudget`, the partial mark, the cap and the admission order are untouched.
6. No. The three repair merges are ancestors of HEAD (see the base check).
7. No. tileIngest.test.ts is 90 added and 0 deleted; no `skip`, `todo` or `fails` is added (0 matches in added lines).
8. No. `viewBox` has its caller in WorkingCanvas `pushTileBatch`, and `cutOnlyOutsideView` is read by the canvas and the session.
9. No. The new session test does not mention `ingestTileBatch` or `TileResidentSet`. It uses seven mocks only: `@deck.gl/core`, `../skp/client`, `../streaming/dataPlaneClient`, `../streaming/adapterWs`, `../instrument/residencyInstrument`, `../diagnostics/log` and `../canvas/limits`.
10. No. Nothing of choice 2, item 90 or release/v0.2.
11. No. The diff makes no claim past §1 and no performance claim. One comment says the session's debounce is 120 ms; that is a constant, not a measurement. No verify-mutation run is called an observation.

## Holds, floors, audit log
- Holds m-01 to m-12 (hold line shape as briefed). Each printed MACHINE_HOLD with affinity FFFF, then the floor lines, then MACHINE_RELEASED. m-02 also printed MACHINE_WAITING behind another holder.
- Floor lines were "/c above floor" and "/d above floor" at the start, inside every hold, after step 6 (the m-05 hold), after step 8 (m-08, at the start and at the end), and after the push.
- Audit log: none of my output named D:/wt-data/c1-repair-1222/audit/publish.jsonl.
- Nothing removed or installed. No git stash, rebase, merge or amend. No fetch.

## What the tester of the three suites must know
- Tests: tileIngest.test.ts U1 to U4, and the new candidateArmSession.firstLookPlace.test.tsx S1 to S10 (10 tests). The session file mocks like fitAfterMove and realIngest and uses the real WorkingCanvas with a fake deck; the timeout per test is 120000. Each test ends on soft assertions after hard setup assertions, so one run can show several messages per test.
- S3, S5, S6, S9 and S10 pass on the base by design (they guard against the change going too far); only S1, S2, S4, S7 and S8 go red there.
- S7 and S8 use a real 250 ms wait after a move; the session debounce is 120 ms.
- The two-file run takes under half a minute in the shared hold; the full shell run only a few minutes more. The hold waits behind the two timed series.

## Departures and points that could be read another way
1. The new test file is 475 lines against its 455 row, from the §4.5 comment lines; total 632 of 664. Recorded as a class 8 overrun, §7 not edited.
2. I rewrote the doc comment of `bboxesIntersect` shorter when it moved to extent.ts, and the old comment names are gone. The function body is identical. If "moves unchanged" meant the doc too, this differs.
3. m-05's typecheck failed on 15 type errors in my own new test; I fixed that file (see Runs). The full shell run before that fix was repeated at the head, after it.
4. `viewReplacedRef` stays "none" after the auto-fit when no view had been reported. That is by the form's three values: "replaced" only follows "reported".
5. The cites listing: `candidateArmSession.ts:1295` (cited from a comment at line 1133) is not mine and is advisory.
6. verify-cites was run once per changed file because it takes a single glob.

## Failure classes and model
- Cross-module code uses the interface the other side exposes: `ingestTileBatch`'s new `viewBox` and `cutOnlyOutsideView` are used by `pushTileBatch` and by the session through `TileBatchIngestOutcome`; tsc exit 0 at the head.
- Every completion claim points to evidence: the logs named above, exit codes beside each.
- Every user-facing message describes behaviour implemented: no string changed.
- Every required test reaches its intended assertion: R1 shows the soft assertions failing as named and M1 to M10 show each failing at the assertion the column names, not only in setup.
- Model: Sonnet 5.5 (claude-sonnet-5-5), as shown in my invocation; no override; one context handoff (a compaction summary after R1 had finished and before I read its log).

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (16055 bytes, sha256 54200e42bfb08d087724f25b083458d9c7e3526df2c4d324f45b35c5f9648e32). The custodian checked after it that the remote branch equals the head, that the tree is clean, and that six files differ from its base.
