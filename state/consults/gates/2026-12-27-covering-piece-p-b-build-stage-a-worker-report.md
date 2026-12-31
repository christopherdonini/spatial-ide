COVERING P-B STAGE A: STOPPED at step 5: 16 existing tests in two files stay red with the shared default in place. They read the status or `isFillComplete()` in the same synchronous turn as the last stream's terminal, and at that instant the form's rule (§2.5: the statement is `running`, so nothing is complete) holds those readings back. Step 6 says "if its cause is a rule of the form, stop". The third commit is not made and nothing is pushed.

## The stop

**What failed:** `PREFIX npm test` in a shared hold, log D:/wt-data/pb-build-1222/w/w-35-all.log, rc=1. Test files: 3 failed, 157 passed (160). Tests: 17 failed, 1978 passed (1995). The build and type check that `pretest` runs passed.

- 16 of the 17 are existing tests: 14 in `residency/candidateArmSession.test.ts` and 2 in `residency/candidateArmSession.refusal.test.ts`.
- The 17th is my own new S17, a fault in its set-up (below).

**The 16, by name:**
- refusal file: `SR-A4`, `SR-A-control`.
- session file, `relinquishFill`: `keeps every relinquish-cancelled tile incomplete until a stream of it ends clean ...`.
- `B1`: `plan1 issues A+B; B completes untrimmed ...`.
- `Item B`: `the reopening case ...`, `relinquished is never settled ...`, `M1: over-budget + no-headroom skip ...`, `cancelPendingViewportChange genuinely clears pendingViewportChange ...`.
- `the untiled sink's failed terminal`: `a GENUINE untiled failure ...`, `an orphaned previous-generation untiled stream's late failed terminal ...`.
- `entry 84`: `the zero-row terminal ...`, `a terminal that DID deliver a batch is unchanged ...`.
- `the first look plans its shown view`: `U-FL2 (g)`, `U-FL3`, `U-FL5`, `U-FL6`.

**Why the default cannot cover them.** The session awaits the ticket and then `dataPlaneAttach` before it can start a stream, so no answer to the statement arrives before `sink.onTerminal` of the last tile returns. Each of the failing assertions I read follows the last terminal with no await between. An example is `entry 84`, the zero-row test: `tileSink.onTerminal(...)`, then `expect(session.isFillComplete()).toBe(true)`.

**What the decision is about.** The brief says an edit to an existing test file is the shared default alone. These 16 need something more: at least a flush between the terminal and the assertion, or another set-up. The form's §4 says the change is class 3, no existing assertion is weakened, and the piece stops if one must be. As far as I read, a flush weakens no assertion. It is still an edit the brief does not allow, and I did not choose.

**Not established:**
- I did not edit a failing test to try a flush, so what each would find after its first failing assertion is unknown.
- I did not run the full suite at the unchanged base.

## State of the worktree (do not clean it)

- D:/wt/pa-build-1222 on `cut/covering-unplaced-rows`. HEAD is `225010bfb213178c32360b324dd8c1d06c8f25b5`, two local commits above base `4667f654`. Neither is pushed.
- Uncommitted: 21 modified files and 4 untracked ones (the whole of step 5).
- Copy of the modified files' diff: D:/wt-data/pb-build-1222/w/w-36-step5-uncommitted.patch (67,712 bytes).
- Copy of the 4 untracked files: D:/wt-data/pb-build-1222/w/w-37-untracked/.
- D:/wt/pb-probe-1222 is left dirty, as the brief asks.

## Commits

1. `4dcef20c915fbd20403f14c11280ed00fdc49ed1` `feat: shell: a completed end that carries a count and a limit is read, and viewportQuery can ask for the unplaced rows (covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown)`. W1 and K1b were seen red first (w-13: 2 failed, 26 passed), then green (w-15: 29 passed, type check ok).
2. `225010bfb` `feat: shell: a reserved tile for the unplaced rows, with a share of its own and no automatic fit`. I1, I2, Z1 and Z2 green, type check ok (w-19: 108 passed).
3. Not made.

git adds a Signed-off-by line itself under `commit -s`; I typed none.

## Lines against §7 (base to working tree, added plus removed)

| Product file | Lines |
|---|---|
| `transport.ts` / `wire.ts` / `client.ts` | 12 / 9 / 10 |
| `tileGridConstants.ts` / `limits.ts` / `tileIngest.ts` / `WorkingCanvas.tsx` | 4 / 6 / 33 / 30 |
| `renderTrace.ts` | 2 |
| `candidateArmSession.ts` | 215, over its row of 170 |
| `residencyStatus.ts` | 39 |
| `unplacedRows.ts` (new) | 48 |
| `App.tsx` / `tileViewportStreamManager.ts` | 1 / 3 |

- Product: 412 of 520, in 13 files.
- Tests: about 1,310 of about 2,430. The new session test is 939 lines against its row of 610.
- Files: 37 of 51, counting `protocol/skp/SKP-V0.md`.

## Red first, at the base

- **Session tests** (w-25, unchanged session): 21 of 21 failed by named assertion. S1 to S6, S9 (second half), S20 and S21 are red as §4 predicts. S7, S8 and S10 to S19, not marked red, are red too. S3 fails on its sentence assertion, the others at "the statement for the unplaced rows is asked for".
- **A1** (w-27): `expected undefined to be false`; the other 25 tests in the file passed.

## New tests with the change (w-30, before the shared default)

`rc=1`: 2 failed, 177 passed. U1, U2, T1, T2, LB7, G1, A1 and 19 of the 21 S tests passed. The two failures:

- **S13:** my set-up put id 7 twice in one batch, and the set counted it twice (16 vertices, not 12). I changed it to repeat the row across two batches. It passed in w-35.
- **S17, third part:** still red. My reading, untried: the look's cut rows lie outside the shown view, so row 34's `cutOnlyOutsideView` raises no flag. The set-up needs a cut row inside the view. The first two parts run through to that line.

S3, S6, S7, S8, S10, S16 and the others each still lack a recorded mutation.

## The probe (step 2)

Log w-10-probe-test.log: 12 test files red, 139 failed and 1822 passed (1961). Reasons per file are in w-11-reasons.txt; nearly all are a sentence at rest not sent while the statement runs.

| File | Red |
|---|---|
| `App.streamFailure.test.tsx` | 1 |
| `App.viewShown.test.tsx` | 4 |
| `candidateArmSession.cutArea` | 10 |
| `.failedTile` | 19 |
| `.firstLookPlace` | 8 |
| `.fitAfterMove` | 16 |
| `.lostRows` | 10 |
| `.mintWindow` | 8 |
| `.refillKeepsView` | 1 |
| `.refusal` | 17 |
| `candidateArmSession.test.ts` | 25 |
| `.viewShown` | 20 |

`App.streamFailure.test.tsx` is not among §7's named files; the count of 12 is within it. With the default in place, 10 of these 12 files are green.

## Existing tests edited (uncommitted)

- **Shared default, 9 session files** (`cutArea`, `failedTile`, `firstLookPlace`, `fitAfterMove`, `lostRows`, `mintWindow`, `refillKeepsView`, `refusal`, `viewShown`) and `candidateArmSession.test.ts`: the two mock factory lines each.
- **Shared default, `App.streamFailure.test.tsx` and `App.viewShown.test.tsx`:** 7 added, 6 removed each, factories only. In the second, the mock's signature also gained `..._rest: unknown[]`.
- **`App.lateResult.test.tsx`:** A1, plus a set-up edit (the fixture's `covering_bbox: true` now reads a hoisted `coveringMockState`).
- **`candidateArmSession.loadFailed.test.ts`:** LB7 added.
- **`residencyStatus.test.ts`:** T1, T2 and one import name.
- **`tileViewportStreamManager.test.ts`:** G1.
- **Committed earlier:** `WorkingCanvas.wiring.test.tsx` also gained a `MAX_RESIDENT_VERTICES` getter in its limits mock, reset in `beforeEach`.

No existing assertion was changed.

## Product changes by symbol

- **Commits 1 and 2:**
  - `transport.ts`: `CompletedCounted` on `TerminalKind` and `Terminal`.
  - `wire.ts`: decode of terminal code 6.
  - `client.ts`: `viewportQuery`'s `unplacedRows`.
  - `tileGridConstants.ts`: `UNPLACED_ROWS_TILE_KEY`.
  - `limits.ts`: `MAX_UNPLACED_ROWS_VERTICES`.
  - `tileIngest.ts`: reserved keys, `tileVertexLimit`, `overTileLimit`.
  - `WorkingCanvas.tsx`: limit passed, no automatic fit, key protected and left out of `protectedVertices`.
  - `renderTrace.ts` and one session call site: comments.
- **Uncommitted:**
  - `unplacedRows.ts`: `UnplacedRows`, `UnplacedFacts`, `isUnplacedRowsDue`, `unplacedFacts`.
  - `residencyStatus.ts`: `unplaced` on two kinds and events, `nextResidencyStatus`, `unplacedText`, `residencyStatusText`.
  - `candidateArmSession.ts`: new `askUnplacedRowsIfDue`, `issueUnplacedRows`, `cancelUnplacedRows`, `cancelUnplacedStream`, `unplacedRowLost`, `endRefusedLook`; changes to the settled and complete readings, `emitResidencyStatus`, the five rest points, the cancel callers and `onBeforeTileIssue`.
  - `tileViewportStreamManager.ts`: `onBeforeTileIssue`.
  - `App.tsx`: `hasUsableCovering`.
  - `SKP-V0.md`: Amendment 2's sentence.
  - `testUtils/unplacedAnswer.ts` (new, tests only).

`tileResidentSet.ts` is not edited.

**Product callers (grep run):**
- the unplaced entry, kernel side: `kernel/src/skp.rs`, the `unplaced_rows` branch of `viewport_query` (P-A's);
- the member's `true` value: `candidateArmSession.ts`, `issueUnplacedRows`;
- the counted terminal: that function's `onTerminal`;
- `hasUsableCovering`: `App.tsx`, where the candidate session is constructed;
- `onBeforeTileIssue`: `startCandidateArmSession`'s manager options;
- `isUnplacedRowsDue` and `unplacedFacts`: the session.

## Differences at base from what §2 reads

F1 to F10 all held (10 of 10). What differs:

- `residencyStatusText` has a second parameter, `openedFromProject`.
- The session has `tellLoadFailure`/`onLoadFailed` and `onTileRequestIssued`.
- The first look no longer sets `failedCoveringTerminals` under `INITIAL_TILE_KEY`.
- It has `shownViewIsPlanned`, `plannedBox`, `shownBox` and `viewShown`.
- It has row 34's `viewBox`/`cutOnlyOutsideView`, the cut-area `protectedVertices`/`isTileCutShort`, the fit-after-move block and `lookRowsLetGo`.

## Meeting points

1. S1 stands behind `shownViewIsPlanned`. "Answered, nothing lost" does not widen the exemption: that function is unchanged, and the new condition in `isFillComplete` only narrows.
2. Protection: `protectionSetFor` in `WorkingCanvas`'s `applyTileViewportContext`, now given `UNPLACED_ROWS_TILE_KEY`, is passed to `planTileEviction` as `protectedTileKeys`. Z2 passes.
3. The removed `failedCoveringTerminals.set(INITIAL_TILE_KEY...)` did not come back (grep: 0). `openedFromProject` stays.
4. and 5. `hasCoveringFailure` is a failed tile or the statement's `failed` state; the first look is not in it.
6. The statement makes no call of `onLoadFailed`; LB7 passes. Its mutation is not run.
7. No older protocol number found in what I added; the one literal in my diff is `skp/0.23`.
8. No field added to `OtherGeoKeys`/`GeoMeta`.
9. The first look's guard is untouched.
10. The latch's sum leaves the reserved key out; S21 passes. M40 is not run.
11. I did not change the `lookRowsLetGo` condition or the mark, and statement batches do not set it.

## Not done

- The third and fourth commits.
- Mutations: 0 of 41 run.
- All of step 8: the §7 table at a head, §8's sights 1 to 14, the byte check of the four strings (they were cut from the fences by script, not yet compared), the status line's places, `verify-cites`, `verify-quotes`, `verify-test-claims`, `moved-map --check`, `verify-mutation`.
- Step 9 (publish).

## Runs, holds, floor

- **Holds:** m-01 to m-11 in D:/wt-data/pb-build-1222/w, each a shared hold, all 11 released. Example, verbatim: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:63332 affinity=FFFF (cores 0-15)`. No exit 95 or 96 to 99; no floor line reads UNDER.
- **Floor, by the brief's command:** both above after step 2 (08:08:40Z) and now (09:02:02Z).
- **Runs after commit 2:** w-25 and w-30 ran `npx vitest run <files> --testTimeout=20000` (rc=1, rc=1). w-27 ran `npx vitest run src/App.lateResult.test.tsx` (rc=1). w-31 ran `npm run typecheck` (rc=0, before the shared default). w-35 ran `npm test` (rc=1).
- **Time:** first command 07:50:51Z, report about 09:04Z. The largest log is 5 MB.
- No app was started.

## What stage B must know

- Nothing is on origin. There is no head to test until the stop is ruled.
- `e2e/console.mjs` and the E suite are untouched.

## Departures and points that could be read another way

- In hold m-07 the type check's `pretypecheck` built the viewer, and `floor.sh` was not run again before the release. I ran it just after (both above).
- LB7's title is `LB7: a statement that starts and fails makes no call of onLoadFailed`, following that file's naming.
- One log event beyond the form's four: `candidate-unplaced-rows-cancel-rejected`.
- A statement whose attach fails has its ticket cancelled.
- `issueUnplacedRows` makes the same trace and residency instrument calls as the look does.
- I run on Sonnet 5.6 (claude-sonnet-5-6), with no override. The context was compacted several times during this work.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-build-stage-a-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged. A report of a stopped build: nothing of it is published.*
