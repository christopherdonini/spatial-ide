E-1 SEAM TEST FORM: drafted; READ 1 HOLDS ON MAIN yes; PREDICTED red; OPEN POINTS 5; CEILING 150 lines

The checkout I read: D:/wt/read-0616-1216 @ 0b252d1a3fe28d1dbb8968f69c62951c196d2f9c (main, detached).

## 1. The facts

The facts are written out in full as F1 to F9 in section 1 of the form below, so the committed text stands alone. In short:

- **The order inside `handleViewportChange`** (`frontends/shell/src/residency/candidateArmSession.ts`):
  1. `manager.onCameraChange(bbox, currentFilter)` runs first, under whatever flag the manager holds.
  2. Then `fits = canvas.applyTileViewportContext(...)`.
  3. Only after that, `manager.setOverBudget(!fits, ...)`, then `emitResidencyStatus()`.
- **`onCameraChange` while over budget** (`frontends/shell/src/streaming/tileViewportStreamManager.ts`):
  - `headroomDespiteOverBudget` is read once per plan, after the prune loop, through `residency.hasHeadroom`.
  - In the session, `hasHeadroom` is resident vertices below `HEADROOM_REFETCH_FRACTION` (0.9) times `MAX_RESIDENT_VERTICES`.
  - With no headroom, each new candidate is dropped by `continue`. It is never issued, never queued and never tracked.
- **`setOverBudget(false)`** sets the flag and calls `drainQueueIfRoom` once. That only drains `queue`, re-testing each entry against `latestMembership`. A candidate skipped earlier is not in `queue` or `tileState`, so nothing brings it back until the next `onCameraChange`.
- **The sequence after a paused over-budget view, by reading:**
  - The pan's plan computes headroom before the real canvas evicts anything. Eviction happens inside `WorkingCanvas.tsx`'s `applyTileViewportContext`, which runs after `onCameraChange`. So the new view's tiles are skipped.
  - Queued tiles outside the new view are dropped in the prune.
  - `fits` then reads true, the flag clears and the drain finds nothing in view.
  - The status that follows is `candidate-within-budget` with `settled: "partial"`, whose text is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
- **Does read 1 hold on main? Yes.** At each symbol read 1 names, main says what read 1 says. That covers the order in `handleViewportChange`, the skip, the drain, the manager test's call order, test 5, and `STALLED_SUFFIX`, whose value is still the same words. I did not open 7402b645, so this is main read against read 1's account, not a byte comparison.
  - **One limit read 1 does not state.** The prune inside `onCameraChange` cancels in-flight tiles that are out of view. The session's `onTileSuperseded` then calls `canvas.clearTile` on each, synchronously, before headroom is read. If those tiles held enough vertices, headroom reads true and the new tiles are issued. The test leaves this case out on purpose (open point 2).

## 2. The form

````
# frontends/shell: E-1, a pan after a paused view, one seam test in the session's own order (e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code; append-only once committed. The PLAN node `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting`, proposed by ADV-2026-12-16-06 item 2, carries out the first step of ADV-2026-12-06-02 item 5. Both are the advisor's rulings under the delegation of 2026-11-13, not the human's words; every sentence about them here is a paraphrase. Drafted by the architect from the code at main 0b252d1a3fe28d1dbb8968f69c62951c196d2f9c; the facts are by that reading and the gate checks them. Text marked verbatim is byte-copied from the file named. Every outcome of a run below is a prediction; none has run.

---

## 1. Facts to confirm

- **F1, the session's order.** In `frontends/shell/src/residency/candidateArmSession.ts`, `handleViewportChange` calls `manager.onCameraChange(bbox, currentFilter)` first, inside the `suppressNestedSupersededEmit` try/finally. It then computes `fits` from `canvas.applyTileViewportContext(covering, viewCentre, extraProtectedKeys, viewportMembership)`. Only after that does it call `manager.setOverBudget(!fits, ...)`, then `emitResidencyStatus()`. Its only callers are the session's debounce (`debounce(..., VIEWPORT_QUERY_MIN_INTERVAL_MS)`, reached through `onViewportChanged`) and the first look's Completed terminal in `issueUntiledQuery`'s sink.
- **F2, the skip.** In `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `onCameraChange` computes `headroomDespiteOverBudget` once per plan, after the prune loop and its `drainQueueIfRoom()`. In the candidate loop the line is, verbatim, `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. A candidate skipped there is not put in `tileState` or `queue`.
- **F3, headroom.** In the session, `hasHeadroom` is `canvas.getResidentCounts().totalResidentVertices` below `HEADROOM_REFETCH_FRACTION` (0.9) times `MAX_RESIDENT_VERTICES`. It is wired as the manager's `residency.hasHeadroom`.
- **F4, the clear.** `setOverBudget(overBudget, ...)` sets the flag, and when the flag is false it calls `drainQueueIfRoom()` once. `drainQueueIfRoom` returns at once while the flag is set. Otherwise it mints queued tiles while a slot is free (`MAX_IN_FLIGHT_TILE_STREAMS`, 3), and drops at the drain any queued tile that `latestMembership` no longer holds. It does not plan.
- **F5, eviction comes after the plan.** In `frontends/shell/src/canvas/WorkingCanvas.tsx`, the handle's `applyTileViewportContext` runs `planTileEviction` and `evictTile`, and returns `!plan.overBudget && !anyPartialInViewNow`. By F1, this runs after `onCameraChange`, so vertices it frees are not counted in the pan's own headroom.
- **F6, the sequence, by reading.** After a paused over-budget view, the pan's `onCameraChange` runs under the old flag:
  - out-of-view queued tiles are dropped in the prune;
  - if eviction has not yet freed space, the new view's tiles are skipped (F2, F5);
  - `fits` reads true and `setOverBudget(false)` drains only what is queued and still in view.

  The new view's own tiles wait for another camera change. The status that follows is `candidate-within-budget`, `settled: "partial"` (`emitResidencyStatus`). This is read 1's account (ADV-2026-12-06-02 item 5), and main reads the same at each symbol.
- **F7, a case this test leaves out.** In-flight tiles outside the new view are cancelled inside the prune. The session's `onTileSuperseded` calls `canvas.clearTile` on each, before headroom is read, and that can restore headroom. The test completes every in-flight tile before the pan, so it covers the case where only F5's eviction frees space.
- **F8, the paused suffix.** In `frontends/shell/src/residency/residencyStatus.ts`, `STALLED_SUFFIX` is, verbatim, `" Filling is paused until the next pan or zoom."`. It is appended when the event carries `stalled`. `emitResidencyStatus` sets `stalled` when `fillActivity` reads `"stalled"`: `queuedCount > 0 && overBudget && !hasHeadroom`.
- **F9, the existing tests.**
  - In `frontends/shell/src/streaming/tileViewportStreamManager.test.ts`, the test "clearing overBudget resumes issuance on the next camera change" (verbatim name) calls `manager.setOverBudget(false)` before `manager.onCameraChange(bbox)`. That order is the reverse of F1's.
  - In `frontends/shell/src/residency/candidateArmSession.test.ts`, the describe block "F1 close-out (entry 44's second finding) + F2 close-out (entry 43): a headroom-dropped, durably-partial covering tile" holds a test whose name begins, verbatim, `test 5: within budget, settled, incomplete (headroom-dropped)`. On a same-bbox re-plan it asserts that `viewportQueryMock` is not called while the flag clears in that plan.
  - The file's harness drives a real session and a real manager with these pieces:
    - transport stubs: `vi.mock` of `../skp/client` (`viewportQuery`, `cancel`), `../streaming/dataPlaneClient` (`dataPlaneAttach`) and `../streaming/adapterWs` (`startStream`);
    - the canvas: `fakeCanvas(overrides)`, typed `WorkingCanvasHandle`;
    - stream control: `lastSink()` and a per-describe `sinkForHandle`;
    - the clock: `vi.useFakeTimers()` with `vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)`.

## 2. The change

- **One file:** `frontends/shell/src/residency/candidateArmSession.test.ts`. No product line is committed.
- **The import.** The line, verbatim, `import { DEFAULT_TILE_GRID_LEVEL, UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";` gains `MAX_IN_FLIGHT_TILE_STREAMS`.
- **A new describe block, appended after the file's last block**, with one blank line before it. It has its own `beforeEach` resetting the four transport mocks as the file's other blocks do, and its own `sinkForHandle`. Its constants:
  - `VIEW_1 = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.75 }` (cells 0..1 by 0..1 of the frame the zero-span bootstrap anchor gives);
  - `PANNED_VIEW = { xmin: 0, ymin: 0, xmax: 0.25, ymax: 0.25 }` (cells 8..9 by 8..9, disjoint);
  - `ANCHOR_BATCH = { ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`.
- **The test.** Its name: "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change". It is written `it("<name>", { fails: true }, async () => { ... })` under fake timers.
  - **The canvas stand-in.** `fakeCanvas` gets these overrides:
    - `pushTileBatch` returns `ANCHOR_BATCH`;
    - `getResidentCounts` returns a mutable `residentVertices`, starting at `Math.ceil(MAX_RESIDENT_VERTICES * 0.95)` (no headroom, F3), with `totalResidentFeatures: 7`;
    - `applyTileViewportContext` returns true, and sets `residentVertices = 0` only when a `panned` flag is set. That models F5: the real canvas frees space inside this call, after `onCameraChange`;
    - `isTileResidentInCandidateSet`, `isTileCompleteInCandidateSet`, `markTileComplete` and `markTilePartial` are backed by a `completeTileKeys` set, as the file's reopening test does.
    - `residentVertices` must not fall before the pan's own `applyTileViewportContext` call. A fake that frees space earlier would turn this test green for a reason the product does not have.
  - **The order is the product's.** Every camera change goes through `session.onViewportChanged` and the debounce, so `handleViewportChange` runs. The test never calls `manager.onCameraChange` or `manager.setOverBudget` itself.
  - **Steps:**
    1. Bootstrap: `reissueUnrestricted(null, null)`, one batch, then `completeUntiledLook()`.
    2. `VIEW_1`: `viewportQueryMock` resolves `sh_a`, `sh_b`, `sh_c`. The covering read from the last `applyTileViewportContext` call is asserted to have 4 keys ("VIEW_1 covers four tiles"): A, B and C issued, D queued.
    3. A's batch returns `{ ...ANCHOR_BATCH, overBudget: true }`: the flag is set and A self-cancels. B and C each deliver one batch and a `Completed` terminal.
    4. The paused view is asserted, each with a message:
       - `manager.overBudget` is true;
       - `queuedCount` is 1;
       - `inFlightCount` is 0 (F7);
       - the last `onResidencyStatusChange` event matches `{ kind: "candidate-over-budget", stalled: true }`, the event the paused suffix is shown on (F8).
    5. The pan: `panned = true`, then `viewportQueryMock` is reset so its mints never resolve. One `onViewportChanged(PANNED_VIEW)` call is made and the debounce is advanced. No further camera change follows.
    6. Assertions, in this order:
       - the new covering, read again from the last call, shares no key with view 1 ("the new view shares no tile with VIEW_1");
       - `manager.overBudget` is false ("the new view fits");
       - **`viewportQueryMock.mock.calls.length` is `MAX_IN_FLIGHT_TILE_STREAMS`, with the message "the new view's own tiles are issued after the pan"**;
       - `trackedTileCount` equals the new covering's length ("every tile of the new view is tracked").
  - **The comment directly above the `it(`** records:
    - RECORDED EXPECTED FAILURE with the reason (F2 and F5);
    - OBSERVED AT `<base>`, run without the mark: FAILED, with the message and `<the error as printed>`;
    - that the fix piece removes the mark;
    - RECORDED MUTATION (section 3) with OBSERVED AT `<base>` and vitest's message as printed;
    - that it was reverted after observing.

    The word "mutation" stays within 500 characters of the `it(`.
- **Why the mark is the `fails` option and not `it.fails`.** At 0b252d1a3, `scripts/plan/verify-mutation.mjs` (`JS_TEST`) and `scripts/plan/verify-test-claims.mjs` (`JS_DESC_RE`) find a JS test only by `it(` or `test(` followed by its name. Neither pattern matches `it.fails(`.
- **CI stays green.** Vitest counts a `fails`-marked test whose body fails as passed, so the shell job's vitest run passes on main. When the product starts issuing the tiles, the body passes and the marked test fails. So the mark cannot outlive the fault unnoticed, and the fix piece must remove it.
- **What does not change.** No product file. No other test, including "clearing overBudget resumes issuance on the next camera change" and test 5 (F9): the first is a true unit property of the manager taken alone, and both are for the fix's full form to read again. No string, `STALLED_SUFFIX` included. No sleep or retry; no word of duration, rate or performance.

## 3. Prediction and mutation

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, `git diff --quiet 0b252d1a3fe28d1dbb8968f69c62951c196d2f9c <base> -- frontends/shell/src/residency/candidateArmSession.ts frontends/shell/src/streaming/tileViewportStreamManager.ts frontends/shell/src/residency/candidateArmSession.test.ts frontends/shell/src/canvas/WorkingCanvas.tsx` must exit 0. If it does not, the work stops and goes to the advisor.
- **The observation run (red on main if read 1 is right).** It is made at the head with the `fails` option removed in the worker's tree only, never committed.
  - The new test fails at "the new view's own tiles are issued after the pan", with 0 received against 3 expected.
  - Every earlier assertion in it passes, and every other test in the file passes.
  - The worker records the failure line as printed into the comment.
- **If that run passes (green on main),** the prediction failed. By ADV-2026-12-06-02 item 5, the node then closes with the test kept, without the mark, and read 1's account is corrected by a record. The work stops before any commit of the test and goes to the advisor with the run, which rules the green branch's mutation by amendment. No expectation is changed to fit.
- **Any other outcome stops the work** and goes to the advisor: a failure at another assertion or message, another test failing, or the file not loading.
- **The head run (with the mark):** the file passes whole, the new test included.
- **The mutation** is made in the worker's tree only: the line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` in `TileViewportStreamManager.onCameraChange` is deleted.
  - Prediction: the body passes (3 mints, 4 tracked), so the marked new test fails with vitest's expected-to-fail message, recorded as printed.
  - Other tests of the file that pin the skip may fail as well. Each is recorded by name, and that is not a stop. The new test not failing is a stop.
  - **The restore:** `git diff --exit-code <base> -- frontends/shell/src/streaming/tileViewportStreamManager.ts` exits 0.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the name and nothing more.

## 4. The runs

- **The tree:**
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - then `npm run build` once in `frontends/shell`, which writes the ignored `src/generated/NOTICE.txt`.

  These run inside a shared hold; a failed step stops the work and goes to the advisor.
- **From `frontends/shell`:**
  - the file runs of section 3: `npx vitest run src/residency/candidateArmSession.test.ts --reporter=verbose`;
  - the shell's vitest run whole: `npx vitest run`, predicted exit 0;
  - `npx tsc --noEmit`, predicted exit 0. A type error on the `{ fails: true }` option stops the work and goes to the advisor.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, predicted exit 0.
- Each run is inside a shared hold with a ten-minute bound, start and end by `date -u`, and its exit code recorded. The gate repeats the observation run, the head run and the mutation run. No port, no e2e, no sleep.

## 5. The form

- **The node:** `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting`, S2 until shown otherwise (ADV-2026-12-06-02 item 5).
- **Its class:** the five-line form and the reviewer alone. It is test code in one file. It touches no ADR, wire, CRS, persistence or seam contract, and nothing ADR-020, ADR-009 or ADR-021 governs. It changes no product line and no guarantee, and no existing test.
- **The five lines:**
  - Authority: PLAN node `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting`; ADV-2026-12-06-02 item 5; ADV-2026-12-16-06 item 2.
  - Scope: `frontends/shell/src/residency/candidateArmSession.test.ts` alone, 1 file; declared line budget 120.
  - Change: one new session-level test, marked as an expected failure, drives a paused over-budget view and then one pan whose new view fits through `onViewportChanged`, and asserts that the new view's own tiles are issued with no further camera change.
  - Tests+mutation: the new test "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change"; its mutation deletes `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` from `TileViewportStreamManager.onCameraChange`, and the marked test fails by vitest's expected-to-fail message.
  - Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee or invariant.
- **Size:** about 96 changed lines by the drafter's count: 1 deleted and 1 inserted for the import, and about 94 for the block. The declared budget is 120, against §21c's 150 lines and 8 files. Past 120 it is a class 6 amendment with the Scope not edited. Past 150 the work stops and goes to the advisor.
- **Budget:** 90 minutes (the node carries 0; open point 5).
- **The posture,** given by the reviewer; predicted:
  - (a) docs/09: changes nothing;
  - (b) ADR-019 and ADR-020: change nothing;
  - (c) the page's calls: change nothing.
- **The paused suffix.** This piece does not change `STALLED_SUFFIX` or its clause "until the next pan or zoom". By ADV-2026-12-06-02 item 5, that clause is read again in the fix's full form. F6's post-pan status is recorded here for that form and not acted on.
- **If red as predicted,** the fix is a piece of its own on the full form, since it changes when tiles are issued. It removes this test's mark and reads F9's two tests again.
- **May claim:**
  - that a session-level unit test, driven in the session's own order with stubbed transport and clock, observes the product skip or issue the new view's tiles after a pan from a paused view;
  - the observation, head and mutation runs on Windows, by the worker and the gate;
  - the shell CI job's run id.
- **May not claim:**
  - anything about the real canvas's eviction beyond F5's reading;
  - the F7 case;
  - any operator-visible or e2e behaviour;
  - that a test passed before its run is filed;
  - any duration, rate or performance.
````

## 3. Open points

1. **The expected-failure mark.** Default: `it("<name>", { fails: true }, fn)`, merged. Other choices are `it.fails` (which the two scripts' patterns at 0b252d1a3 do not see) or holding the test on its branch for the fix piece to carry. I believe the option form is in the locked Vitest's `TestOptions` but have not checked; `tsc --noEmit` will show it, and a refusal there stops the work.
2. **The F7 case** (headroom restored by clearing in-flight out-of-view tiles inside the prune). Default: not tested here; the fix's full form records it.
3. **Placement.** Default: its own describe block at the end of the file, not inside the "F1 close-out" or "Item B" blocks.
4. **Asserting the post-pan status** (`candidate-within-budget`, `settled: "partial"`). Default: not asserted; recorded as F6 by reading.
5. **The budget.** The node carries 0 minutes. Default: 90 minutes.

## 4. Files read

- D:/wt/read-0616-1216/state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-02-read-1s-findings-graded-in-shape-the-humans-block-iv-answers-placed-your-two-matters-after-the-sittings-close.md
- D:/wt/read-0616-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-06-the-scan-taken-one-reader-settles-the-61-lines-four-come-first-and-every-ruling-ends-with-the-work-it-orders.md
- D:/wt/read-0616-1216/state/consults/2026-12-06-block-iii-read-1-status-count-a7-l5-l2-ac12-ac8-at-7402b645-reviewer.md (the C-3 to D-3 findings and the files section)
- D:/wt/read-0616-1216/governance/PLAN.yaml (the node's record)
- D:/wt/read-0616-1216/frontends/shell/src/residency/candidateArmSession.ts (`hasHeadroom`, the manager's construction and callbacks, `isFillComplete`, `emitResidencyStatus`, the over-budget ingest branch, `handleViewportChange`)
- D:/wt/read-0616-1216/frontends/shell/src/streaming/tileViewportStreamManager.ts (`TileResidencyAccessor`, fields, `setOverBudget`, `onCameraChange`, `clearAll`, `beginIssue`, `drainQueueIfRoom`)
- D:/wt/read-0616-1216/frontends/shell/src/residency/residencyStatus.ts (`fillActivity`, the strings, `residencyStatusText`)
- D:/wt/read-0616-1216/frontends/shell/src/streaming/tileViewportStreamManager.test.ts (the overBudget describe block)
- D:/wt/read-0616-1216/frontends/shell/src/residency/candidateArmSession.test.ts (the header and harness, the hasHeadroom block, the reopening test, the F1/F2 close-out block with test 5, the describe list)
- D:/wt/read-0616-1216/frontends/shell/src/canvas/WorkingCanvas.tsx (the `applyTileViewportContext` interface doc and implementation)
- D:/wt/read-0616-1216/frontends/shell/src/canvas/tileGridConstants.ts (by Grep: the three constants)
- D:/wt/read-0616-1216/governance/AUTONOMY.md (§21a to §22)
- D:/wt/read-0616-1216/docs/PREREGISTRATION-TEMPLATE.md (by Grep: the short form and the Round 25 additions)
- D:/wt/read-0616-1216/governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md
- D:/wt/read-0616-1216/scripts/plan/verify-mutation.mjs and D:/wt/read-0616-1216/scripts/plan/verify-test-claims.mjs (by Grep: the test-name patterns)
- By Grep or Glob only: the shell `src` tree (callers of `onViewportChanged`, `hasHeadroom`; no `it.fails`, `.skip`, `.only` or `.todo` in it), `governance/forms` (the posture sentences), and the `docs` file names for docs/09, ADR-019 and ADR-020.

REPORT PATH: state/drafts/2026-12-16-e1-a-pan-after-a-paused-view-seam-test-five-line-form-architect-draft.md

No call was refused. One Grep result was too large to show, and the harness saved it to a file under <profile>; I did not open that file.
