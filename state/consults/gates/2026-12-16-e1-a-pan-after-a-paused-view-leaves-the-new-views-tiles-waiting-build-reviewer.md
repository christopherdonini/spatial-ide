E-1 SEAM TEST AT 54584812, REVIEWER: PASS WITH NOTES; observation red as predicted yes; head green with the mark yes; mutation as predicted yes; comment clauses signed 7 of 7; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; findings 1, of which before the merge 0

Reviewed: cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting @ 54584812d3faadb6cda3c32c0481ade9899527ab (BASE 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d)

**Verdict:** the piece passes. Both the Correctness and the Evidence checks are closed. My three runs came out as the form predicts. The one finding is an Evidence note for the fix's full form. It does not block this piece and needs nothing before the merge.

## Checks before any work
- `git -C D:/wt/e1seam rev-parse HEAD` printed H (rc 0). `status --porcelain` printed nothing (rc 0). `ls-remote origin refs/heads/cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting` printed H (rc 0).
- SIZES.txt names one file, worker-report.md, 19611 bytes, sha256 c579fe1ecbab298c87f36783cb58d446bb8b28a65782ee06be1d2226003df2bf. My node script read D:/wt-data/e1seam-g1-1216/ref/worker-report.md and printed the same size and hash (rc 0).
- The log shows one commit between BASE and H, whose parent is BASE. `merge-base` gives BASE.

## 1. Is the diff the form's change? Yes.
- `git diff --numstat BASE...H` (rc 0) prints `93 1 frontends/shell/src/residency/candidateArmSession.test.ts`. That is one file and 94 changed lines, inside the budget of 120. The diff is saved as rv/n-01-diff.txt.
- **Hunk 1, the import:** the only change is that `MAX_IN_FLIGHT_TILE_STREAMS` is added to the `tileGridConstants` import.
- **Hunk 2, the new block:** it starts after the file's last `});`. It adds one blank line, one comment line, and the new `describe("E-1: a pan after a paused over-budget view", ...)`. No existing test's assertions or setup change.
- **Name and mutation line, by script.** rv/n-04-names.mjs reads only rv/n-02-form-at-base.md and rv/n-03-test-at-H.ts; its output is rv/n-05-names.log (rc 0).
  - The name of the only `it(..., { fails: true }, ...)` call matches the name on the form's Tests+mutation line exactly (`name equal: true`). That name occurs once in the file.
  - The line named in the comment's RECORDED MUTATION matches the form's mutation line `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` exactly (`mutation equal: true`).
  - `{ fails: true }` occurs once. The word "mutation" is within 500 characters before the `it(`.

## 2. Does the test drive the session's own order? Yes.
- **Camera changes:** both go through `session.onViewportChanged(...)` and then `vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)`. At BASE, `onViewportChanged` calls `debounced.call`, and that debounce wraps `handleViewportChange`.
- **The first frame:** the bootstrap reaches the product's other caller, the first look's Completed terminal, through the existing helper `completeUntiledLook`.
- **No direct planning calls:** I grepped the new block for `onCameraChange`, `setOverBudget`, `handleViewportChange` and `drainQueue`. The only hits are in comments. The block reads the manager only through the getters `overBudget`, `queuedCount`, `inFlightCount` and `trackedTileCount`.
- **Where `residentVertices` falls:** only inside the `applyTileViewportContext` stub, as `if (panned) residentVertices = 0;`. `panned` is set only at the pan.
- **The five messages the form gives are used as given:** "VIEW_1 covers four tiles", "the new view shares no tile with VIEW_1", "the new view fits", "the new view's own tiles are issued after the pan", "every tile of the new view is tracked".
- **The worker's four messages claim nothing beyond the form's step 4.** They are: "the paused view holds the over-budget flag", "tile D waits in the queue", "no stream is in flight", "the paused view's last status carries stalled". Each restates an assertion the form orders, and the form already calls the queued tile D.

## 3. The comment's account of the cause, checked against the code at BASE by symbol
All seven clauses are signed.

1. **Signed.** Describe comment: "the session's own order (plan, then the canvas context, then the flag)". In `handleViewportChange`, the order is `manager.onCameraChange(bbox, currentFilter)` inside the `suppressNestedSupersededEmit` try/finally, then `canvas?.applyTileViewportContext(...)` to get `fits`, then `manager.setOverBudget(!fits, ...)`, then `emitResidencyStatus()`.
2. **Signed.** "`handleViewportChange` plans (`manager.onCameraChange`) before the canvas frees space (`applyTileViewportContext`)". The order is as in clause 1. The handle's `applyTileViewportContext` in WorkingCanvas.tsx runs `planTileEviction` and then `tileSet.evictTile`. (On how much it frees, see the finding.)
3. **Signed.** "...and clears the flag (`setOverBudget(false)`)". `setOverBudget` is called after `onCameraChange`. It assigns `overBudgetFlag`, and when the value is false it calls `drainQueueIfRoom()`.
4. **Signed.** "so the pan's plan still sees the flag and no headroom". In `onCameraChange`:
   - `headroomDespiteOverBudget` is computed once, from `this.overBudgetFlag` (still set by the paused view) and `residency.hasHeadroom`.
   - The session wires `residency.hasHeadroom` to `hasHeadroom()`, which is `getResidentCounts().totalResidentVertices < HEADROOM_REFETCH_FRACTION * MAX_RESIDENT_VERTICES`.
   - That is read before `applyTileViewportContext` runs.
5. **Signed.** "skips the new view's tiles". The candidate loop's `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` comes before both `beginIssue` and the queue push, so a skipped tile goes into neither `tileState` nor `queue`.
6. **Signed.** "the clear drains only a queued tile still in view".
   - `drainQueueIfRoom` returns at once while `overBudgetFlag` is set. Otherwise it takes only from `queue`, and it drops any key that `latestMembership` does not hold.
   - The prune in `onCameraChange` has already removed queued tiles that are out of view.
   - Skipped new tiles were never queued.
7. **Signed, as F5's reading.** Stub comment: "The real canvas frees space inside this call, after `onCameraChange` ran". The eviction is inside the handle's `applyTileViewportContext`, and by clause 1 that runs after `onCameraChange`. The amount is the subject of the finding.

I also checked that the three product files are unchanged between BASE and H: `git diff --quiet BASE H` on those three files exits 0.

## 4. The three runs, my own
Each ran once, in its own shared hold, with its exit code as the log's last line.

**Observation run**
- Change: `sed` replaced `, { fails: true }, async () => {` with `, async () => {`. A count beforehand showed exactly one occurrence (`grep -c -F` printed 1). The change is saved as rv/n-10-observe-change.diff.
- Run: rv/n-11-observe.log, rc=1, hold note rv/m-01-hold.txt. The hold waited behind another holder of this project, then held and released.
- Counts, verbatim: `      Tests  1 failed | 95 passed (96)`. The only failure is the new test.
- Failure line, verbatim: `AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality`. Expected 3, received 0.
- Vitest points at the source line holding the `MAX_IN_FLIGHT_TILE_STREAMS` assertion. The two earlier post-pan assertions sit above it and passed, as did every pre-pan assertion.
- Restore: `git show H:<test path> >` the file, rc 0. Porcelain empty.

**Head run**
- Run: rv/n-12-head.log, rc=0, hold note rv/m-02-hold.txt.
- Counts, verbatim: `      Tests  95 passed | 1 expected fail (96)`. Porcelain empty afterwards.

**Mutation run**
- Change: `grep -c -F` printed 1 for the skip line, and `sed` deleted it (rc 0). The change is saved as rv/n-13-mutation-change.diff, one line removed.
- Run: rv/n-14-mutation.log, rc=1, hold note rv/m-03-hold.txt.
- Counts, verbatim: `      Tests  7 failed | 89 passed (96)`.
- The new test's message, verbatim: `Error: Expect test to fail`.
- The six other failures, each pinning the skip:
  1. "startCandidateArmSession: onResidencyStatusChange (viewport-residency cut P4) > a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget"
  2. "hasHeadroom tightened to a declared 0.9 margin (P6b item 7) > refuses to re-request once resident vertices reach the 0.9 margin, even though MAX_RESIDENT_VERTICES itself is not yet exceeded"
  3. "Item B: the settled-partial signal (RESIDENCY-DEBT-1B.md, BS5/BS6) > M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- not settled, the suffix absent; settles honestly once the untiled stream reaches its own terminal"
  4. "F1 close-out (entry 44's second finding) + F2 close-out (entry 43): a headroom-dropped, durably-partial covering tile > test 2: ..." (name shortened)
  5. the same block's "test 5: within budget, settled, incomplete (headroom-dropped), ..." (name shortened)
  6. the same block's "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" ..." (name shortened)
- Vitest also reported 4 unhandled rejections (`TypeError: Cannot read properties of undefined (reading 'stream')`, from `mintAndStart`).
- Restore: `git show H:<manager path> >` the file, rc 0. Porcelain empty. `git -C D:/wt/e1seam diff --exit-code H -- frontends/shell/src/streaming/tileViewportStreamManager.ts` exited 0.

**Outcome:** observation red as predicted, yes. Head green with the mark, yes. Mutation as predicted, yes. The worktree ends at H with an empty porcelain.

## 5. The comment's recorded texts
- **In the worker's logs:** both texts occur exactly (grep -F, rc 0).
  - The failure text from the RECORDED EXPECTED FAILURE line, `AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality`, is in w-08-observe.log.
  - The RECORDED MUTATION's message `Error: Expect test to fail` is in w-11-mutation.log.
- **In my logs:** both occur exactly, once each, in rv/n-11-observe.log and rv/n-14-mutation.log (grep -c -F printed 1, rc 0).
- **Shape:** the comment sits directly above its `it(`, as the file's PA-U7 and PC-U12 RECORDED MUTATION comments do. It leaves out the `for "<name>"` that the file's other comments carry. That is acceptable because it is adjacent to its test and the form gives this shape. `verify-mutation` found it, by the worker's w-18 log.

## 6. The worker's runs
- **Exit codes are read from the runs, and each is 0.** In each log the last line is `rc=<n>` after the wrapper's `CHILD-EXIT`. The wrapper, w-06-run.mjs, passes on the child's status.
  - w-15 (whole-shell vitest): `CHILD-EXIT 0` and rc=0. `Test Files  141 passed (141)`, `Tests  1767 passed | 1 expected fail (1768)`.
  - w-16 (tsc): `CHILD-EXIT 0`, rc=0.
  - w-17 (verify-cites): rc=0 and a PASS line.
  - w-18 (verify-mutation): rc=0 and a PASS line.
  - w-19 (verify-test-claims): rc=0 and a PASS line.
- **The other mutation failures and the four unhandled errors do not bear on the new test's reading.**
  - My run attributes each of the four rejections to M1, test 2, test 5 and test 6 ("The last test to run before this error was ...").
  - In those tests `viewportQueryMock` returns undefined once the skip is gone.
  - The new test's post-pan mock returns promises that never resolve, so it never reaches `ticket.stream`.
  - The six other failures are the predicted "tests that pin the skip". The worker's names match mine.

## 7. The form's other lines
- **No claim the form forbids.**
  - The comment claims a session-level observation of the skip. It cites F2 and F5, and stays at F5's reading of the eviction.
  - The worker's report claims the runs and leaves out operator-visible behaviour, e2e, the F7 case, and durations or rates as claims. Its timestamps are run stamps, not claims.
  - The post-pan status the report gives (`candidate-within-budget`, `settled: "partial"`) is the line Amendment 1 item 3 orders. It was added for that run only. My own run did not re-check it.
- **The node stays open while the mark stands** (Amendment 1 item 6). The mark is on H, and this piece flips no node. That is for the custodian's record.
- **No file under state/ or governance/ is in the diff.** The diff has one file, under frontends/shell.

## 8. Posture
Posture (a) docs/09: changes nothing. This is one test in a vitest file, and no product, wire or persistence line changes.
Posture (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The transport is the file's existing stubs (`vi.mock` of the client, the data-plane client and adapterWs), and no admission code is touched.
Posture (c) what the page may call (the app's commands and capabilities/): changes nothing. No command, capability file or Tauri config is in the diff.
Posture (d) reaches none. The change is a shell vitest file, which no integration binary builds.

## Commands I ran and their exit codes
- Read-only git
  - `rev-parse HEAD`, `status --porcelain`, `ls-remote origin refs/heads/cut/...`: 0, 0, 0.
  - `diff --numstat BASE...H`, `log BASE..H`, `merge-base BASE H`: 0, 0, 0.
  - `diff BASE...H` to n-01: 0.
  - `git show BASE:` the form to n-02 and `git show H:` the test file to n-03: 0, 0.
  - `git show BASE:` the session, the manager and WorkingCanvas to n-06, n-07, n-08: 0, 0, 0. `diff --quiet BASE H` on those three files: 0.
  - `git grep planTileEviction` at BASE: 0. `git show BASE:` tileResidentSet.ts to n-09: 0.
  - `git show BASE:` each of the two rulings: 0, 0.
- Scripts and searches
  - node size/hash check: 0.
  - node n-04-names.mjs to n-05: 0.
  - grep -c -F on the mark and on the skip line: 0, 0 (each printed 1).
- The three runs and their restores
  - Observation: sed 0; hold and vitest to n-11, rc=1; restore 0; porcelain empty.
  - Head: hold and vitest to n-12, rc=0; porcelain empty.
  - Mutation: sed 0; hold and vitest to n-14, rc=1; restore 0; porcelain empty; `diff --exit-code H -- manager` exited 0.
  - grep -c -F of the recorded texts in n-11 and n-14: 0, 0.
- Final checks: `rev-parse HEAD` printed H; porcelain empty.

**My files** (all in D:/wt-data/e1seam-g1-1216/rv): n-01-diff.txt, n-02-form-at-base.md, n-03-test-at-H.ts, n-04-names.mjs, n-05-names.log, n-06-session-at-base.ts, n-07-manager-at-base.ts, n-08-canvas-at-base.tsx, n-09-tileResidentSet-at-base.ts, n-10-observe-change.diff, n-11-observe.log, n-12-head.log, n-13-mutation-change.diff, n-14-mutation.log, m-01-hold.txt, m-02-hold.txt, m-03-hold.txt.

## Findings

**F-1. The stub frees far more than the real canvas would.**
- **Where:** frontends/shell/src/residency/candidateArmSession.test.ts, the new test's `applyTileViewportContext` stub (`if (panned) residentVertices = 0;`), read against `planTileEviction` in frontends/shell/src/canvas/tileResidentSet.ts at BASE.
- **Class:** Evidence. It is a note for the fix's full form, not a defect of this piece.
- **What goes wrong:**
  - At BASE, `planTileEviction` returns `{ evict: [] }` when `currentTotalVertices + incomingVertices <= maxResidentVertices`. Otherwise it evicts only until the projected total is at or below `MAX_RESIDENT_VERTICES`.
  - So the real canvas, starting from the test's 0.95 × MAX, evicts nothing. Even when it does evict, it stops at or under MAX, which is normally still above the 0.9 margin `hasHeadroom` uses.
  - The stub's fall to 0 therefore restores headroom in a way the real canvas does not.
  - This piece's red does not depend on it. The pan's plan reads the flag and headroom before the stub runs. With the vertices left at 0.95 × MAX, the plan would see the same "flag set, no headroom" and skip the same tiles.
  - It matters for the fix. A fix that only re-reads `hasHeadroom` after the canvas context, keeping the flag gate, would turn this test green through the stub alone, while the shipped canvas would still have no headroom. This is the reverse of the form's own caution ("a fake that frees space earlier would turn this test green for a reason the product does not have").
  - A fix that clears the flag before planning, or re-plans after the clear, is green for a reason the product does have.
- **Blocks:** no. Nothing is needed before the merge. Carry it to the fix's full form, which should either judge the fix's green against `planTileEviction`'s real stopping point or adjust the stub when it removes the mark.

## Files read
- At BASE, by `git show`:
  - governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md (whole)
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-11-e1-the-seam-test-form-may-be-committed-as-drafted-with-its-five-defaults.md (whole)
  - state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-02-read-1s-findings-graded-in-shape-the-humans-block-iv-answers-placed-your-two-matters-after-the-sittings-close.md (read whole, item 5 relied on)
  - frontends/shell/src/residency/candidateArmSession.ts (`handleViewportChange`, the debounce, `onViewportChanged`, `hasHeadroom` and its wiring)
  - frontends/shell/src/streaming/tileViewportStreamManager.ts (`setOverBudget`, `onCameraChange`, `drainQueueIfRoom`)
  - frontends/shell/src/canvas/WorkingCanvas.tsx (the handle's `applyTileViewportContext`)
  - frontends/shell/src/canvas/tileResidentSet.ts (`planTileEviction`)
- At H: frontends/shell/src/residency/candidateArmSession.test.ts (the helpers, the RECORDED MUTATION comments, the new block).
- D:/wt-data/e1seam-g1-1216/ref/worker-report.md and SIZES.txt.
- From the worker's folder D:/wt-data/e1seam-build-1216/w:
  - w-06-run.mjs
  - w-08-observe.log, w-11-mutation.log (by grep)
  - w-15 to w-19, by tail and grep

## Paths needed and not given
- frontends/shell/src/canvas/tileResidentSet.ts, read at BASE through `git show` to check how much `planTileEviction` evicts. The brief allows any file at BASE.

## Departures from the brief
1. One read-only git command began with `cd /d 2>/dev/null;`, a cd that is not the hold line's own. It changed nothing, and the shell resets between calls.
2. I ran `ls` once on the hold script's path (<profile>/Development/Claude/machine/machine.ps1), outside my folders, to check it exists.
3. I ran `ls` once on the worker's w folder instead of reading only the names its report gives. That folder is the one the brief names.
4. I wrote n-04-names.mjs with a heredoc in one Bash command. The no-heredoc rule is the hold line's, and the hold lines carry none.

REPORT PATH: state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-reviewer.md

No call was refused.
