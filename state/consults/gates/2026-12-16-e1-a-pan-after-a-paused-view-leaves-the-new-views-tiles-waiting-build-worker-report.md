E-1 SEAM TEST: PUBLISHED 54584812d3faadb6cda3c32c0481ade9899527ab; base 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d; +93/-1 over 1 file; observation red as predicted; head run exit 0; mutation as predicted; vitest exit 0; tsc exit 0; cites exit 0

**Base check** (step 1), from D:/wt/e1seam: `git diff --quiet 0b252d1a3... <base> -- <four files>; echo rc=$?` printed `rc=0`. Before that, origin/main printed 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d, so no ancestor check was needed. Base recorded: `git rev-parse HEAD` in the worktree printed the same hash.

**Installs and build** (step 2): all three exit 0. The porcelain was empty after them.
- `npm ci` in renderer/bundle-viewer: w-01-npmci-bv.log, rc=0.
- `npm ci` in frontends/shell: w-02-npmci-shell.log, rc=0.
- `npm run build` in frontends/shell: w-03-build-shell.log, rc=0.
- Both npm ci logs carry only an npm warning about esbuild's postinstall script (allow-scripts).

**Facts, each read at the base** (step 3):
- F1 confirmed.
  - In `handleViewportChange`, `manager.onCameraChange` runs first, inside the `suppressNestedSupersededEmit` try/finally.
  - `applyTileViewportContext` comes next, then `manager.setOverBudget(!fits, ...)`, then `emitResidencyStatus()`.
  - Callers are the `debounce(..., VIEWPORT_QUERY_MIN_INTERVAL_MS)` and the first look's Completed terminal in `issueUntiledQuery`'s sink.
- F2 confirmed. In `TileViewportStreamManager.onCameraChange` the headroom value is computed once, after the prune loop and its `drainQueueIfRoom()`. Line 668 of the manager file is, verbatim, `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`, and a skipped candidate is not put in `tileState` or `queue`.
- F3 confirmed. `hasHeadroom()` reads `totalResidentVertices < HEADROOM_REFETCH_FRACTION (0.9) * MAX_RESIDENT_VERTICES` and is wired as the manager's `residency.hasHeadroom`.
- F4 confirmed.
  - `setOverBudget` sets the flag, and calls `drainQueueIfRoom()` once when the flag is false.
  - `drainQueueIfRoom` returns while the flag is set. Otherwise it mints queued tiles while a slot is free, and drops at the drain any tile `latestMembership` no longer holds.
  - It does not plan.
- F5 confirmed. In WorkingCanvas.tsx the handle's `applyTileViewportContext` runs `planTileEviction` and `evictTile`, and returns `!plan.overBudget && !anyPartialInViewNow`.
- F6 is a reading, not a symbol. It is consistent with F1, F2, F4 and F5, and the observation run (below) bears it out.
- F7 confirmed for what I read. `onTileSuperseded` calls `canvas.clearTile` unless the key is in `budgetCancelledTileKeys`, and the prune in `onCameraChange` cancels in-flight tiles outside the new view.
- F8 confirmed.
  - `STALLED_SUFFIX` in residencyStatus.ts is `" Filling is paused until the next pan or zoom."`, appended when `status.stalled`.
  - `emitResidencyStatus` sets `stalled` when `fillActivity` reads "stalled", i.e. `queuedCount > 0 && overBudget && !hasHeadroom`.
- F9 confirmed.
  - The manager test "clearing overBudget resumes issuance on the next camera change" calls `setOverBudget(false)` before `onCameraChange`.
  - Test 5 ("test 5: within budget, settled, incomplete (headroom-dropped)...") sits in the "F1 close-out..." describe block and asserts `viewportQueryMock` is not called on a same-bbox re-plan.
  - The harness has the stubs, `fakeCanvas`, `lastSink`, a per-describe `sinkForHandle`, and fake timers with `advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)`.
  - I took the `completeTileKeys` idiom from the "M2: isFillComplete never reads true..." and "Item B: the settled-partial signal..." blocks. I did not find a test called "reopening" by that word; the Item B block's first test is "the reopening case...".

**Changed hunks:** `git diff <base> HEAD` verbatim, as printed after my last command (commit 54584812d3faadb6cda3c32c0481ade9899527ab):

```
diff --git a/frontends/shell/src/residency/candidateArmSession.test.ts b/frontends/shell/src/residency/candidateArmSession.test.ts
index d60bf2bf9..01974e68c 100644
--- a/frontends/shell/src/residency/candidateArmSession.test.ts
+++ b/frontends/shell/src/residency/candidateArmSession.test.ts
@@ -42,7 +42,7 @@ import path from "node:path";
 
 import type { TileBatchIngestOutcome, WorkingCanvasHandle } from "../canvas/WorkingCanvas";
 import { MAX_RESIDENT_VERTICES } from "../canvas/limits";
-import { DEFAULT_TILE_GRID_LEVEL, UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";
+import { DEFAULT_TILE_GRID_LEVEL, MAX_IN_FLIGHT_TILE_STREAMS, UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";
 import type { AuthoritativeBbox } from "../canvas/viewportBbox";
 import { encodeDecU64 } from "../skp/codec";
 import type { DescribeResponse } from "../skp/types";
@@ -4079,3 +4079,95 @@ describe("the first look plans its shown view at its Completed terminal (open-fi
       expect(applyScanEvent.mock.calls).toEqual([[{ kind: "reset" }]]);
     }));
 });
+
+// E-1: the session's own order (plan, then the canvas context, then the flag) around a pan out of a paused over-budget view.
+describe("E-1: a pan after a paused over-budget view", () => {
+  beforeEach(() => {
+    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
+    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
+    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
+    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
+  });
+
+  function sinkForHandle(handle: string): StreamSink {
+    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
+    if (!call) throw new Error(`no stream started for handle ${handle}`);
+    return call[0].sink as StreamSink;
+  }
+
+  const VIEW_1 = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.75 }; // cells 0..1 by 0..1 of the zero-span anchor's frame
+  const PANNED_VIEW = { xmin: 0, ymin: 0, xmax: 0.25, ymax: 0.25 }; // cells 8..9 by 8..9, disjoint from VIEW_1
+  const ANCHOR_BATCH = { ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } };
+
+  // RECORDED EXPECTED FAILURE (the E-1 form's F2 and F5): `handleViewportChange` plans (`manager.onCameraChange`) before the canvas frees
+  // space (`applyTileViewportContext`) and clears the flag (`setOverBudget(false)`), so the pan's plan still sees the flag
+  // and no headroom, skips the new view's tiles, and the clear drains only a queued tile still in view.
+  // OBSERVED AT 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d, run without the mark: FAILED, AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality
+  // The fix piece removes the mark.
+  // RECORDED MUTATION: delete `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;` from `TileViewportStreamManager.onCameraChange`.
+  // OBSERVED AT 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d: the marked test FAILED, Error: Expect test to fail. Reverted after observing.
+  it("E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change", { fails: true }, async () => {
+    vi.useFakeTimers();
+    try {
+      const completeTileKeys = new Set<string>();
+      let residentVertices = Math.ceil(MAX_RESIDENT_VERTICES * 0.95); // above the 0.9 margin: no headroom
+      let panned = false;
+      const canvas = fakeCanvas({
+        pushTileBatch: vi.fn(() => ANCHOR_BATCH),
+        getResidentCounts: vi.fn(() => ({ totalResidentVertices: residentVertices, totalResidentFeatures: 7 })),
+        // The real canvas frees space inside this call, after `onCameraChange` ran: so it falls here, on the pan only.
+        applyTileViewportContext: vi.fn(() => {
+          if (panned) residentVertices = 0;
+          return true;
+        }),
+        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
+        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
+        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
+        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
+      });
+      const coveringOfLastPlan = () => (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
+      const onResidencyStatusChange = vi.fn();
+      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
+      await session.reissueUnrestricted(null, null);
+      lastSink().onBatch(new Uint8Array([1]), true);
+      completeUntiledLook();
+
+      // VIEW_1: tiles A, B, C are issued, D is queued.
+      viewportQueryMock.mockReset();
+      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_a" }).mockResolvedValueOnce({ stream: "sh_b" }).mockResolvedValueOnce({ stream: "sh_c" });
+      session.onViewportChanged(VIEW_1);
+      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
+      const covering1 = coveringOfLastPlan();
+      expect(covering1, "VIEW_1 covers four tiles").toHaveLength(4);
+
+      // A's batch trips the budget and A self-cancels; B and C each deliver a batch and complete.
+      (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mockReturnValueOnce({ ...ANCHOR_BATCH, overBudget: true });
+      sinkForHandle("sh_a").onBatch(new Uint8Array([2]), true);
+      for (const handle of ["sh_b", "sh_c"]) {
+        sinkForHandle(handle).onBatch(new Uint8Array([3]), true);
+        sinkForHandle(handle).onTerminal({ kind: "Completed", detail: "" });
+      }
+      expect(session.manager.overBudget, "the paused view holds the over-budget flag").toBe(true);
+      expect(session.manager.queuedCount, "tile D waits in the queue").toBe(1);
+      expect(session.manager.inFlightCount, "no stream is in flight").toBe(0);
+      expect(onResidencyStatusChange.mock.calls.at(-1)![0], "the paused view's last status carries stalled").toMatchObject({
+        kind: "candidate-over-budget",
+        stalled: true,
+      });
+
+      // The pan: one camera change through the session's debounce, none after it.
+      panned = true;
+      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
+      session.onViewportChanged(PANNED_VIEW);
+      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
+
+      const covering2 = coveringOfLastPlan();
+      expect(covering2.some((tileKey) => covering1.includes(tileKey)), "the new view shares no tile with VIEW_1").toBe(false);
+      expect(session.manager.overBudget, "the new view fits").toBe(false);
+      expect(viewportQueryMock.mock.calls.length, "the new view's own tiles are issued after the pan").toBe(MAX_IN_FLIGHT_TILE_STREAMS);
+      expect(session.manager.trackedTileCount, "every tile of the new view is tracked").toBe(covering2.length);
+    } finally {
+      vi.useRealTimers();
+    }
+  });
+});
```

Numstat of `git diff --numstat <base> HEAD`: `93	1	frontends/shell/src/residency/candidateArmSession.test.ts`. That is 94 changed lines against the budget of 120.

The test name was byte-copied from the form by script (w-05-apply.mjs, which extracts it from the form's "The test. Its name:" line).

**Where `residentVertices` falls:** only at the statement `if (panned) residentVertices = 0;`, inside the `applyTileViewportContext` override. It is line 4120 of the committed test file. `panned` is set at the pan, and not before. Its other mentions are the declaration (line 4113) and the `getResidentCounts` read (line 4117).

**Observation run** (step 5, the `fails` option removed and one console.log line added for this run alone, restored after):
- Exit 1 (as predicted for a red run). Log w-08-observe.log; start Wed Dec 16 12:23:36 UTC 2026, end 12:23:41 UTC 2026.
- Result: 1 failed, 95 passed (96). The only failure was the new test, at the assertion with message "the new view's own tiles are issued after the pan". Earlier assertions passed, and no other test failed.
- Error as printed: `AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality` (Expected 3, Received 0).
- The log's source line number (4168) counts the one added console.log line, so it is not the committed line number.
- Last status event after the pan, as the session sent it: `E1-STATUS-AFTER-PAN calls=5 last={"kind":"candidate-within-budget","residentFeatureCount":7,"settled":"partial"}`. It could be had, and it matches F6's account. The added line printed the last event overall; it is post-pan because the paused view's last event was `candidate-over-budget`.
- sha256 before and after were identical: c5a4ba9422448cddf28e369172c9ee0c32dfbafa2fb91fb45eb984880b9d03bc. The script printed `RESTORED-EQUAL true`.

**Head runs** (with the mark):
- Head run 1: w-09-head1.log, exit 0, 12:23:58 to 12:24:03 UTC. 1 file passed; tests: 95 passed | 1 expected fail (96).
- Head run 2, after the comment was filled in: w-13-head2.log, exit 0, 12:24:46 to 12:24:51 UTC. Same counts.

**Mutation run:**
- Log w-11-mutation.log; script w-10-mutate.mjs; 12:24:12 to 12:24:17 UTC; exit 1. The script deleted line 668 of the manager file, found exactly once.
- Vitest's message for the new test, verbatim: `Error: Expect test to fail`. The new test failed, as predicted.
- sha256 of the manager file before and after were identical: 16059203b95dd926890010d64a29296840755a9881c2b236ec81607fbe6cb92f. `RESTORED-EQUAL true`.
- Restore check, `git diff --exit-code <base> -- frontends/shell/src/streaming/tileViewportStreamManager.ts; echo rc=$?`: printed rc=0.
- Counts: 7 failed, 89 passed (96).
- The other 6 failed tests, by name (recorded; not a stop):
  1. "startCandidateArmSession: onResidencyStatusChange (viewport-residency cut P4) > a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget"
  2. "hasHeadroom tightened to a declared 0.9 margin (P6b item 7) > refuses to re-request once resident vertices reach the 0.9 margin, even though MAX_RESIDENT_VERTICES itself is not yet exceeded"
  3. "Item B: the settled-partial signal (RESIDENCY-DEBT-1B.md, BS5/BS6) > M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers ..."
  4. "F1 close-out ... a headroom-dropped, durably-partial covering tile > test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked"
  5. The same block's "test 5: within budget, settled, incomplete (headroom-dropped)..."
  6. The same block's "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\"..."
- The mutation run also printed 4 "Unhandled Errors" (`TypeError: Cannot read properties of undefined (reading 'stream')`), from other tests under the mutation. The new test's body passed under the mutation, which is why the mark made it fail.

**Step 8 runs, at the head:**
- Whole shell run: `npx vitest run`, w-15-vitest-all.log, exit 0, 12:25:10 to 12:26:38 UTC. 141 test files passed (141); tests: 1767 passed | 1 expected fail (1768).
- `npx tsc --noEmit`: w-16-tsc.log, exit 0, 12:40:34 to 12:40:46 UTC. No error on the `{ fails: true }` option.

**Step 9 checks** (each foreground; output in w):
- `node scripts/plan/verify-cites.mjs`: w-17-cites.log, rc=0. Last line: `verify:cites PASS — every rooted (in-tree) path:line reference across 5486 file(s) resolves. (307 loose reference(s) advised above.)`. The loose advisories are in other files.
- `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD`: w-18-mutation-check.log, rc=0. Last line: `verify:mutation PASS — all 1 new test(s) have a recorded mutation naming them.` This is a self-check of the name, not an observation of a mutation.
- `node scripts/plan/verify-test-claims.mjs`: w-19-testclaims.log, rc=0. Last line: `verify:test-claims PASS — all 1277 claimed test(s) across 360 file(s) exist or are planned, superseded or withdrawn (3 planned, 64 superseded, 17 withdrawn, advisory).`

**Publish:**
- Porcelain after the publish: empty.
- `git ls-remote origin refs/heads/cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting` printed `54584812d3faadb6cda3c32c0481ade9899527ab	refs/heads/cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting`.
- No pull request opened.

**df (MB available), D: then C:**
- Before step 2: D 200383, C 43013.
- After step 2: D 200019, C 43015.
- At the end: D 199982, C 42995.

**Timestamps:** the runs above carry their `date -u` stamps. The three installs and the build logs carry none, because they ran as plain commands without the wrapper.

**Files read:**
- In C:/dev/spatial-ide before the worktree existed: .claude/agents/worker.md.
- In D:/wt/e1seam:
  - governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md.
  - frontends/shell/src/residency/candidateArmSession.ts (several ranges).
  - frontends/shell/src/residency/candidateArmSession.test.ts (head, the M2 block, the "F1 close-out" block, the file end).
  - frontends/shell/src/residency/residencyStatus.ts (grep only).
  - frontends/shell/src/streaming/tileViewportStreamManager.ts (lines 500 to 730, 930 to 960).
  - frontends/shell/src/streaming/tileViewportStreamManager.test.ts (lines 480 to 502).
  - frontends/shell/src/canvas/WorkingCanvas.tsx (lines 1890 to 1964).
  - frontends/shell/src/canvas/tileGridConstants.ts (grep only).
  - frontends/shell/package.json (grep only).
  - scripts/plan/verify-mutation.mjs (grep only).
- My own logs and scripts in D:/wt-data/e1seam-build-1216/w.

**Paths needed and not given:** none.

**Departures from the brief or the form:**
1. The form gives no message text for the four paused-view assertions of step 4 ("each with a message"). I wrote them: "the paused view holds the over-budget flag", "tile D waits in the queue", "no stream is in flight", "the paused view's last status carries stalled". The five messages the form does give are used as given. I judged this a non-claim choice and did not stop.
2. I added one comment line above the new describe block ("// E-1: the session's own order ..."). The form's one-blank-line rule is met; the comment is the extra line.
3. The recorded-failure line in the comment reads `FAILED, AssertionError: ...` and the mutation line reads `the marked test FAILED, Error: Expect test to fail.` Both quoted texts were byte-copied from the logs by script (w-12-fill.mjs).
4. The commit carries the Co-Authored-By trailer as the last body line and then the `-s` sign-off line after it, since `git commit -s` appends it. I typed no sign-off.
5. Each step-5 and step-8 hold ran a node wrapper script (w-06-run.mjs, w-07-observe.mjs, w-10-mutate.mjs) that prints `date -u` at start and end and passes the exit code through. It stands in for the bare command.
6. The "reopening test" the brief named was not found by that name. See F9 above.
7. A foreground chain (a `grep` and a `git diff --check`) that I attached to the head-run-2 hold call was lost to the background call. I reran the commands afterwards, and they printed line 4120, `chk=0` and the numstat.
8. The verify-cites run exceeded the foreground limit and finished in the background, with its log in w.

REPORT PATH: state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md

No call was refused.
