E-1 FIX FULL FORM: drafted; F-1 taken; SIX TESTS 3 unchanged, 3 changed; F7 tested; STRINGS CHANGED 5; C-3 apart; V0.2 SAME ORDER yes; OPEN POINTS 4; CEILING 340 lines over 2 files

Read: records detached @ 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094 (D:/wt/read-cov-1216r); code cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting @ 54584812d3faadb6cda3c32c0481ade9899527ab (D:/wt/e1seam); origin/release/v0.2 @ 25ab5a28f87d6a529e30da18e5347ed38aad0066 (D:/wt/read-v02-1216r). This is a draft by reading. Nothing was run.

## 1. The facts (path and symbol; the full set is §0.4 of the form)

**The order today**, in `frontends/shell/src/residency/candidateArmSession.ts`, `handleViewportChange`:
1. It plans first: `manager.onCameraChange(bbox, currentFilter)`, inside the `suppressNestedSupersededEmit` try/finally.
2. Then it does the plan's bookkeeping: `hasPlanned`, the failure-window clear, `countTileStreamIssuedOnce` over `outcome.issued`, `lastCoveringTileKeys`, `extraProtectedKeys` and `viewportMembership`.
3. Then `fits = canvas?.applyTileViewportContext(...)`.
4. Then `manager.setOverBudget(!fits, …)`.
5. Then `emitResidencyStatus()`, then `syncScanLiveness()`.

**Inside the plan**, in `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `TileViewportStreamManager.onCameraChange`, in order:
- the prune, which can cancel an in-flight tile and so reach the session's `onTileSuperseded` and `canvas.clearTile`;
- `drainQueueIfRoom()`, which returns at once while the flag is set;
- `headroomDespiteOverBudget`, computed once per plan;
- the skip, verbatim: `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`

`setOverBudget(false)` drains only queued tiles that `latestMembership` still holds. It plans nothing.

**The canvas frees nothing at a camera change in ordinary use (this is F-1).** `WorkingCanvas.tsx`'s handle `applyTileViewportContext` calls `planTileEviction` (`frontends/shell/src/canvas/tileResidentSet.ts`) with `incomingVertices: 0`. That function returns `{ evict: [], overBudget: false }` whenever the resident total plus the incoming vertices is at or under `MAX_RESIDENT_VERTICES`. By the C-3 reading, ingest keeps the total within that limit, so after a paused view nothing is freed and the vertices stay above the 0.9 margin. What makes room for the new view's tiles is the eviction at ingest, and that runs only once those tiles have been issued.

**Where the fix changes the order.** Before the plan, the session reads `plannedUnderFlag = manager.overBudget`. After `manager.setOverBudget(!fits, …)`, and only when `plannedUnderFlag && fits`, it runs one more `manager.onCameraChange(bbox, currentFilter)` under the same guard and counts what that call issues. Then it runs `emitResidencyStatus()` and `syncScanLiveness()` as now. No other file changes.

**A second route to E-1, found by reading.** `ingestAndMaybeEstablishFrame` raises the flag for any tile key, `INITIAL_TILE_KEY` included. The first look's Completed-terminal block calls `handleViewportChange(box)` when no plan has run yet. The fits check (`anyPartialInView`) never looks at `INITIAL_TILE_KEY`. So, by reading only, when a file is opened and its first look is trimmed to the budget, the terminal's plan skips every covering tile under the flag, the check reads a fit, and the flag clears with nothing issued. No pan is involved. The fix's condition covers this route too.

## 2. The form

````
# frontends/shell: E-1's fix — after a paused over-budget view, a camera change whose new view fits issues that view's own tiles in the same change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles) — full form, all four gates

*File: `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`. PLAN node `e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles`; it depends on `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting` (the seam test's merge).*
*Drafted by the architect (claude-opus-5-5), by reading only. Records were read at main 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094. Code was read at 54584812d3faadb6cda3c32c0481ade9899527ab: the seam test's branch, one commit on main 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d, whose product files the seam reviewer found unchanged from that base. `origin/release/v0.2` was read at 25ab5a28f87d6a529e30da18e5347ed38aad0066, for §2.5 only. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. The draft's open points and the advisor's answers to them go in as Amendment 1 at the commit.*
*Form: full, all four gates (ADV-2026-12-16-15 item 3). The piece changes when tiles are issued, and it changes three tests that pin a property (§21a's fourth category).*
*Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at 54584812 unless another commit is named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-16-15:
  - item 3: the fix takes the full form and all four gates;
  - item 4: the seven things this form holds, each at its own place (§4.1, §4.2, §4.3, §2.2, §2.3, §2.4, §2.5);
  - item 5: where the piece is placed.
- ADV-2026-12-06-02 item 5: if the seam test fails as predicted, the fix gets the full form, and the clause "until the next pan or zoom" is read again.
- ADV-2026-12-16-11 item 6: the seam node stays open while the mark stands.
- ADV-2026-12-16-16 items 1 to 4 and 8: C-3 is a fault by reading and gets its own seam test and its own piece.
- ADV-2026-12-12-13 items 3 and 4, and ADV-2026-12-06-13 item 5: the two S3 nodes and the declared gaps they come from.
- All of these are the advisor's rulings under the delegation of 2026-11-13.

**0.2 Evidence, not Authority.**
- The seam form, `governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md`, Amendment 1 included.
- The seam worker's report: its observation, its mutation run naming six tests, and the status after the pan.
- The seam reviewer's report: its finding F-1.
- The architect's C-3 reading.

**0.3 Not read by this draft:** ADR-010, ADR-028, docs/01, docs/08, `tileIngest.ts`, `tileGrid.ts`. A statement about `tileIngest.ts` is by the C-3 reading. The architect gate checks the change against ADR-010 and ADR-028.

**0.4 Facts to confirm (at the base, by symbol).**
- **F1, the session's order.** In `candidateArmSession.ts`, `handleViewportChange` does these in order:
  1. `pendingViewportChange = false`; a return if stopped;
  2. `manager.onCameraChange(bbox, currentFilter)`, inside the `suppressNestedSupersededEmit` try/finally; a return unless `"planned"`;
  3. `hasPlanned = true`, `failedCoveringTerminals.clear()`, the relinquish and first-look-failure clears, and `countTileStreamIssuedOnce` over `outcome.issued`;
  4. `covering`, `lastCoveringTileKeys`, `lastCoveringTruncated`, `extraProtectedKeys` and `viewportMembership`;
  5. `fits = canvas?.applyTileViewportContext(covering, viewCentre, extraProtectedKeys, viewportMembership) ?? true`;
  6. `manager.setOverBudget(!fits, …)`;
  7. `emitResidencyStatus()`, `syncScanLiveness()`, and the truncation log.
- **F2, the plan.** In `TileViewportStreamManager.onCameraChange`, in order:
  - `latestMembership` is set;
  - the prune drops queued and issuing tiles out of view, and cancels in-flight ones through `cancelTileStream`;
  - `drainQueueIfRoom()` runs;
  - new candidates are the covering keys that are neither tracked (`tileState.has`) nor complete-resident (`residency.isTileResident`);
  - a capacity truncation keeps the nearest first;
  - `headroomDespiteOverBudget` is computed once;
  - the skip line, verbatim: `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. A skipped candidate goes into neither `tileState` nor `queue`.
- **F3, the clear.** `setOverBudget` sets the flag and, when it is false, calls `drainQueueIfRoom()` once. `drainQueueIfRoom` returns while the flag is set. Otherwise it mints queued tiles that `latestMembership` holds and drops the rest. It does not plan.
- **F4, headroom.** The session's `hasHeadroom` holds while resident vertices are below `HEADROOM_REFETCH_FRACTION` times `MAX_RESIDENT_VERTICES`. It is wired as `residency.hasHeadroom`.
- **F5, the canvas at a camera change (F-1).**
  - The handle's `applyTileViewportContext` (`WorkingCanvas.tsx`) calls `planTileEviction` with `incomingVertices: 0` and `currentTotalVertices` set to the resident total. It returns `!plan.overBudget && !anyPartialInViewNow`.
  - `planTileEviction` (`tileResidentSet.ts`) returns `{ evict: [], overBudget: false }` when `currentTotalVertices + incomingVertices <= maxResidentVertices`. Otherwise it evicts only until the projected total is at or under the limit.
  - By the C-3 reading, ingest keeps the resident total within the limit. So at a camera change after a paused view the canvas ordinarily frees nothing, and headroom does not come back from that call.
  - The seam form's F5 holds for the order. The amount freed is ordinarily nil.
- **F6, what makes room.** By the C-3 reading, ingest passes each batch's vertices to `planTileEviction` as `incomingVertices`, which evicts tiles outside the view, farthest first. That happens only for an issued tile's batch.
- **F7, the prune's clear.** The session's `onTileSuperseded` calls `canvas.clearTile` for an out-of-view cancel, unless the key is in `budgetCancelledTileKeys`. This runs inside the prune, before the headroom read. A tile that has delivered no batch holds no vertices, so clearing it frees nothing.
- **F8, the first-look route (by reading, not run).**
  - `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` on any `outcome.overBudget`, `INITIAL_TILE_KEY` included.
  - The untiled sink's Completed-terminal block calls `handleViewportChange(box)` when no plan has run.
  - `anyPartialInView` never names `INITIAL_TILE_KEY`.
  - So, by reading, the terminal's plan after a first look trimmed to the budget skips every covering tile under the flag, the check reads a fit, and the flag clears with nothing issued.
- **F9, the status after E-1's pan today.** The seam worker's report recorded it, verbatim: `E1-STATUS-AFTER-PAN calls=5 last={"kind":"candidate-within-budget","residentFeatureCount":7,"settled":"partial"}`. `residencyStatusText` renders that event as `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
- **F10, the status machinery.**
  - `emitResidencyStatus` sends `candidate-over-budget` while the flag is set, with `stalled` or `settled: "partial"` when they apply.
  - Within budget, it sends `partial-failure`, `partial` or `complete` only when the fill reads settled.
  - Otherwise it is silent, unless a complete sentence is standing, in which case it sends `candidate-fill-progress`.
  - `settledState` reads not-settled while `trackedTileCount > 0`.
  - `nextResidencyStatus` keeps the standing status until the next event.
  - A tile issued in the candidate arm sends no clearing event. App's `"query-issued"` dispatch is in the baseline arm's `issueViewportQuery`.
- **F11, the tests.**
  - The seam test, "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change", has the `{ fails: true }` mark.
  - The six tests the seam mutation run names are listed in §4.2.
  - The manager's unit test "clearing overBudget resumes issuance on the next camera change" calls `setOverBudget(false)` before `onCameraChange`.

## §1 Claims

**May be claimed:**
- In a session-level unit test, driven in the session's own order with stubbed transport and clock, and with a canvas stub that evicts what the real `planTileEviction` evicts for the same inputs (§4.1):
  - after a paused over-budget view, a pan whose new view fits issues that view's own tiles in the same camera change;
  - this also holds when the pan cancels an in-flight tile that held nothing (F7);
  - it also holds when a first look trimmed to the budget plans its shown view at its Completed terminal (F8).
- The runs in §5, on Windows, by the worker and by the gate.
- The shell CI job's run id.

**May not be claimed:**
- Anything about the real canvas beyond `planTileEviction` for the inputs the tests state.
- Any operator-visible or e2e behaviour.
- What the status line says during the fill the change starts (§2.2: it stays stale there, a declared gap).
- Any fix of C-3 or of the two S3 nodes.
- Anything on `release/v0.2`, macOS or Linux.
- Any duration, rate, docs/08 row or performance.
- That a test passed before its run is filed.

## §2 The change

**2.1 The product change: `frontends/shell/src/residency/candidateArmSession.ts`, `handleViewportChange` only.**
- **(a)** Immediately before the guarded `manager.onCameraChange(bbox, currentFilter)`, read `const plannedUnderFlag = manager.overBudget;`.
- **(b)** After `manager.setOverBudget(!fits, …)` and before `emitResidencyStatus()`, add the re-plan: when `plannedUnderFlag && fits`,
  - set `suppressNestedSupersededEmit = true`;
  - call `manager.onCameraChange(bbox, currentFilter)` inside try/finally, resetting the guard in the finally;
  - if the second outcome is `"planned"`, call `countTileStreamIssuedOnce` for each key of its `issued`.
- **(c)** Nothing else from the first plan repeats. Its `covering`, `lastCoveringTileKeys`, truncation fields, the truncation log, `viewportMembership` and `fits` all stand. `hasPlanned`, the failure-window clear and the two status clears run once per call.
- **(d)** Add a comment above the block. It names E-1, says that headroom is not the route because the canvas ordinarily frees nothing at a camera change (§0 F5), and says that the clear of the flag is the route.
- **Why a second plan, and not a reorder:**
  - the canvas check needs the plan's covering;
  - a `setOverBudget(false)` before the prune would drain queued tiles against the previous view's `latestMembership`;
  - no change to the manager or the canvas is needed.
- **The bound.** At most one re-plan per call. Its result never re-enters it.
- **Idempotence, by reading of F2.** The second plan has the same bbox, frame and level, so it has the same cover and membership:
  - its prune cancels nothing;
  - tracked and complete tiles are skipped;
  - so it adds only the candidates the first plan skipped: issued up to the free slots, queued up to the queue room.
- **Order of priority.** The clear's drain runs first, so tiles already queued keep their place ahead of the new ones.
- **Cancellation (ADR-018).** Tiles issued by the re-plan are tracked by the manager and reach Cancel through `relinquishFill`. `syncScanLiveness()` runs after the re-plan.

**2.2 What the user is told (ADV-2026-12-16-15 item 4.4).**
- **Today (F9):** E-1's pan sends `candidate-within-budget`, `settled: "partial"`, which shows `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
- **After the fix:**
  - The pan sends no event, because the re-plan leaves tiles tracked, `settledState` reads not-settled, and no complete sentence is standing.
  - The paused view's last sentence stays up through the fill: the no-total over-budget sentence, with `STALLED_SUFFIX` when that last event carried `stalled` (the seam test's case), or with `SETTLED_PARTIAL_SUFFIX` when it carried `settled: "partial"`.
  - At the fill's settle the existing sentences speak: the complete sentence; a new over-budget event if a batch trims; or `SETTLED_PARTIAL_FAILURE_TEXT` after a failed covering terminal.
  - The first-look route (F8) changes the same way. Today its plan sends `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. After the fix, the over-budget sentence that the first look's trimmed batch sent stays up through the fill.
- **The declared gap.** The second "Declared gap" line of `residencyStatusText`'s doc comment (`residencyStatus.ts`) already describes this window in its words, and by reading it stays true after the fix. This piece does not edit it.
- **The clause "until the next pan or zoom" (`STALLED_SUFFIX`), read again (ADV-2026-12-06-02 item 5):**
  - Today it is untrue for E-1's pan: that pan ends the flag, but its own tiles wait for one more camera change.
  - After the fix it holds for a pan or zoom whose new view fits.
  - A pan or zoom whose new view still holds the trimmed tile, or whose plan stays over budget, keeps the pause. `fits` reads false and there is no headroom. This is ordinary use and not changed here.
  - After the fix, the suffix itself also stays up through the fill a fitting pan starts.
  - Its words are unchanged. They are the human's. See open point 4.
- **The strings whose moment of showing the fix changes.** No string's words change. The list is in the draft's report, item 3, and goes to the advisor before the form gates:
  - `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`;
  - the no-total over-budget sentence of `residencyStatusText`;
  - `STALLED_SUFFIX`;
  - `SETTLED_PARTIAL_SUFFIX`;
  - the complete sentence of `residencyStatusText`.

**2.3 The two S3 nodes (ADV-2026-12-16-15 item 4.5).** Both stay S3 and open. Neither is folded into this piece.
- `complete-sentence-does-not-outlive-an-accepted-camera-change`: **left.** The fix changes nothing in `onViewportChanged`, the debounce or `pendingViewportChange`. A complete sentence earned at the settle of E-1's fill meets a later drag exactly as any complete sentence does today.
- `over-budget-sentence-stays-up-through-a-fill`: **touched, not carried.** The fix makes E-1's pan, and the first-look plan of F8, camera changes that start a fill after the flag clears. That window is the node's case. Today, in E-1's case, the pan replaces the sentence at once (§2.2). The gap's mechanism and the words of its comment are unchanged. See open point 1.

**2.4 C-3 (ADV-2026-12-16-15 item 4.6).**
- **When the flag stands while the data fits:**
  - While a tile that C-3 marked partial stays in the new view's cover, `fits` reads false and the flag stands. There is no re-plan, and the fix does nothing: new candidates are still skipped while there is no headroom, as today.
  - When a camera change leaves that tile out of the cover, `fits` reads true, and the fix issues the new view's tiles as for any E-1 pan.
  - For C-3's first-look case (row 34), the fix's re-plan issues the view's covering tiles in the same camera change that clears the flag (F8). By the C-3 reading, those tiles' batches carry the first look's rows again as duplicates, which C-3's check counts before the drop. So the fix can bring C-3's count into play one camera change earlier than today. See open point 3.
- **Apart in the code.** E-1's fix is in `candidateArmSession.ts`, `handleViewportChange`. By the C-3 reading, C-3's is in `tileIngest.ts`, `ingestTileBatch`'s budget check. The two fixes stay two pieces, and nothing of C-3 is in this diff.

**2.5 `release/v0.2` (ADV-2026-12-16-15 item 4.7).** By reading at 25ab5a28, the branch holds the same order:
- `handleViewportChange` calls `manager.onCameraChange(bbox, currentFilter)` in the guard, then `canvas?.applyTileViewportContext(...)`, then `manager.setOverBudget(!fits, …)`, then `emitResidencyStatus()`;
- the manager's skip line is present verbatim;
- `drainQueueIfRoom` returns while the flag is set;
- the canvas check passes `incomingVertices: 0`.

Nothing of this piece goes into that branch. What v0.2 contains is the human's.

**2.6 Under the constitution.**
- Shell control plane only (docs/02). No SKP or MCP surface, and no wire.
- ADR-006: session state of class 1, no undo.
- No new constant. The second plan's cover is bounded by `MAX_COVERING_TILES`, and its issue by `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`.
- No docs/08 claim.
- ADR-010 and ADR-028 are for the architect gate (§0.3).

**2.7 Not edited:**
- `tileViewportStreamManager.ts` (the skip line stays), `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts`, `App.tsx`;
- `tileViewportStreamManager.test.ts`, including "clearing overBudget resumes issuance on the next camera change", which stays a true unit property of the manager taken alone;
- `engine/`, `kernel/`, `protocol/`, `renderer/`, `src-tauri`, and any lockfile.

No new export and no new `pub` item. The test file imports the product function `planTileEviction`, whose product callers are the canvas and the ingest.

**2.8 Portability.** Page code, with no OS-dependent feature. Not engaged.

## §3 Fixtures

None. Unit tests only, with the file's existing stubs.

## §4 Tests

Every change below is in `frontends/shell/src/residency/candidateArmSession.test.ts`. The import from `../canvas/tileResidentSet` gains `planTileEviction`, and the `tileGridConstants` import gains `MAX_QUEUED_TILES`.

**4.1 F-1, taken (ADV-2026-12-16-15 item 4.1).** The fix's green is judged against where the real canvas stops. In the seam test (name unchanged):
- The `{ fails: true }` option is removed.
- `panned` and `if (panned) residentVertices = 0;` are removed.
- `applyTileViewportContext` runs the real `planTileEviction` on the call's own inputs and lowers the resident total by what that evicts:
  - `residentTileKeys`: the keys `pushTileBatch` received as its first argument. A's trimmed batch also goes through an implementation, so that A is held;
  - `tileVertices`: an equal share of `residentVertices` each;
  - `viewportTileKeys`: the call's fourth argument, or a `Set` of its first;
  - `incomingVertices: 0`, `currentTotalVertices: residentVertices`, `maxResidentVertices: MAX_RESIDENT_VERTICES`;
  - `distanceToViewCentre: () => 0`, `reservedTileKeys: new Set([INITIAL_TILE_KEY])`.
- It counts what it evicts in `evictedAtPlan`, and returns `true`. That is faithful: at view 1 nothing is partial, and at the pan A, the trimmed tile, is outside the new view.
- After the pan, two assertions are added:
  - `evictedAtPlan` is 0, with the message "the real eviction frees nothing at the pan";
  - `residentVertices` is at least `MAX_RESIDENT_VERTICES * 0.9`, with the message "no headroom after the canvas context".
- Every earlier assertion and message stays.
- The comment above `it(` keeps one line of history: red before this fix, observed at 48bd4cd3 by the seam piece, mark removed here. It then records the fix's RECORDED MUTATION and the F-1 CONTROL (§4.5), each with OBSERVED AT `<base>` and the message as printed, and "reverted after observing".

The F7 and first-look tests (§4.3) use the same stub rule. A helper inside the E-1 describe block may carry the shared steps.

**4.2 The six tests that pin the skip (ADV-2026-12-16-15 item 4.2).** None is removed.

| Test (the seam mutation run's names) | Disposition | Reason |
|---|---|---|
| "a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget" | unchanged, green | its stub's check reads `false`; the flag stands; no re-plan |
| "refuses to re-request once resident vertices reach the 0.9 margin, even though MAX_RESIDENT_VERTICES itself is not yet exceeded" | unchanged, green | its check reads `false`; no re-plan |
| "M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- …" | unchanged, green | its check reads `false` throughout; no re-plan |
| "test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked" | changed: before round 2, `applyTileViewportContext` gets `mockReturnValueOnce(false)` with a comment; every assertion unchanged | the default `true` modelled a fit the real canvas does not report while A, trimmed and resident, is in the view (`anyPartialInView`); with `true` the fix re-plans and issues A, which is E-1's property, not this test's pin |
| "test 5: within budget, settled, incomplete (headroom-dropped), no failure -- …" | changed (open point 2): the cause in its parenthesis becomes "(truncated covering set)"; it moves to a describe of its own, "F2 close-out (entry 43): a settled, within-budget fill over a truncated covering set", appended after the F1 close-out block; its assertions (exactly one `candidate-within-budget` event with `residentFeatureCount: 7, settled: "partial"`; never `"complete"`) are unchanged | its premise state (within budget, settled, a headroom-dropped covering tile) is reached only through E-1's order, which the fix removes; F2's branch remains reachable by truncation, which is the cause walkthrough L5 names |
| "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" (the second finding's pin)" | changed: the round-2 check reads `false`, as in test 2; `not.toHaveBeenCalledWith(objectContaining({ settled: "complete" }))` unchanged; the positive assertion becomes `{ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal: null, settled: "partial" }` | the same faithful check; the name's claim is unchanged; the within-budget event it asserted was E-1's consequence |

- **Test 5's new body.**
  - The session is built with `tileGridLevel: "fine"`. The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
  - One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made. Assert, with the message "the cover passes the plan's capacity", that the cover is longer than `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES`.
  - Every started tile stream is driven to one batch and a `Completed` terminal, in rounds of `await vi.advanceTimersByTimeAsync(0)`, capped at 2,000 rounds, until `trackedTileCount` is 0.
  - Then the old test's assertions are made.
  - The comment "Pre-committed unit test 5." stays, with the reason added.
  - The renamed test carries its own RECORDED MUTATION (§4.5).

**4.3 The F7 case (ADV-2026-12-16-15 item 4.3): tested.** The new test is "E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change", in the E-1 describe block.
- It is the seam test's steps, except that B delivers no batch and no terminal before the pan. The paused view asserts `inFlightCount` 1 ("B is still in flight") instead of 0.
- After the pan, it asserts:
  - `canvas.clearTile` was called once ("the pan clears B, which held nothing");
  - the new covering shares no key with view 1;
  - `manager.overBudget` is false;
  - `evictedAtPlan` is 0;
  - `viewportQueryMock` was called `MAX_IN_FLIGHT_TILE_STREAMS` times ("the new view's own tiles are issued after the pan");
  - `trackedTileCount` equals the new covering's length.
- **Declared, not tested:** an in-flight tile whose clear restores headroom. Today the pan's own plan already issues under headroom in that case, and by reading of F2 the re-plan adds nothing, because every candidate is then tracked.

**4.3b The first-look route (F8; open point 3), tested by default.** The new test is "E-1, the first-look route: a first look trimmed to the render budget issues its shown view's own tiles at its Completed terminal", in the describe block "the first look plans its shown view at its Completed terminal (open-first-look-fills-fit-view)".
- **The canvas** is built with `fakeCanvas`, using that block's `routeQueries`, `sinkFor`, `startedHandles` and `settleMints`:
  - the first `pushTileBatch` returns `{ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`;
  - `getResidentCounts` returns `Math.ceil(MAX_RESIDENT_VERTICES * 0.95)` with `FEATURES`;
  - completeness uses the `complete`-set idiom;
  - `applyTileViewportContext` follows §4.1's rule;
  - `shownViewportBbox` returns `SHOWN_BOX`.
- **Steps:** `routeQueries(["sh_1"], ["sh_t1", "sh_t2"])`, then `openFirstLook`.
- **Assertions:**
  - after the trimmed batch, `manager.overBudget` is true ("the trimmed first look raises the flag");
  - then `sinkFor("sh_1").onTerminal(COMPLETED)` and `await settleMints()`;
  - `manager.overBudget` is false ("the shown view fits");
  - `evictedAtPlan` is 0;
  - `startedHandles()` contains `sh_t1` and `sh_t2` ("the shown view's own tiles are issued at the terminal").

**4.4 What does not change.** No other test. No sleep or retry. No word of duration, rate or performance.

**4.5 Mutations, each applied in the worker's tree only, observed and then reverted:**
- **M1, for the seam test, the F7 test and the first-look test.** Delete the re-plan block (§2.1 (b)). Each of the three fails at its issuance message, 0 received.
- **F-1 CONTROL, for the same three.** Move the re-plan block above `manager.setOverBudget(!fits, …)`. That plan then runs under the flag with no headroom. Each of the three fails at its issuance message. Under the seam piece's stub, which dropped the vertices to 0, this wrong fix would have been green.
- **M2, for test 5 (a new name).** Delete the `if (settled === "settled-partial") { … }` block on `emitResidencyStatus`'s within-budget path. Test 5 fails at its exactly-one assertion. Any other failure is recorded by name and is not a stop.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.

## §5 Predictions, runs, invalidators

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main, after the seam test has merged. Before any run, `git diff --quiet 54584812d3faadb6cda3c32c0481ade9899527ab <base> -- frontends/shell/src/residency/candidateArmSession.ts frontends/shell/src/streaming/tileViewportStreamManager.ts frontends/shell/src/canvas/WorkingCanvas.tsx frontends/shell/src/canvas/tileResidentSet.ts frontends/shell/src/residency/residencyStatus.ts frontends/shell/src/residency/candidateArmSession.test.ts` must exit 0. If it does not, the work stops and goes to the advisor.
- **R1, the fix's reach.** The product change is applied and the test file is at `<base>` (mark on). The file run is predicted to fail exactly 4 tests:
  - the seam test, with `Error: Expect test to fail`;
  - test 2, test 5 and test 6.
  - Nothing else fails.
- **R2, red on the base.** All test changes applied, `candidateArmSession.ts` at `<base>`. The file run is predicted to fail exactly 3 tests, each at its issuance message with 0 received: the seam test, the F7 test and the first-look test. Tests 2, 5 and 6, as changed, pass.
- **R3, the head.** The file passes whole.
- **R3s, the status after the pan.** At the head, one console line is added in the worker's tree for this run only and never committed. It prints the last status event after the pan in the seam test, and the count of events across the pan. Predicted: no event across the pan, and the last event is the paused view's `candidate-over-budget` with `stalled: true`.
- **M1, the F-1 control and M2** are as §4.5 predicts. After each, the restore is checked: `git diff --exit-code <base> -- frontends/shell/src/residency/candidateArmSession.ts` exits 0.
- **The whole shell:** `npx vitest run` exits 0, and `npx tsc --noEmit` exits 0.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` and `node scripts/plan/verify-test-claims.mjs`, each predicted to exit 0.
- **The tree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell`.
- **How each run is made:** in a shared hold with a ten-minute bound, its start and end by `date -u`, its exit code recorded. No port, no e2e, no sleep.
- **The gate repeats** R2, R3, M1 and the F-1 control.
- **Invalidators, each a stop that goes to the advisor:**
  - R1 or R2 failing any other set of tests;
  - any test outside this file failing;
  - the F-1 control green;
  - the stub of §4.1 evicting anything at a plan under test;
  - an unhandled rejection in the head run.
- **Falsification.** If R2's seam test passes, E-1's account is wrong. The work stops before any commit, and the work goes to the advisor.

## §6 Instruments

Assertions only: call counts, getters, events, and the real `planTileEviction`'s output for the stated inputs. No measurement.

## §7 Declared values and ceilings

- **No new constant.** Declared bound: at most one re-plan per `handleViewportChange`.
- **Size,** by `git diff --numstat <base> HEAD`, insertions plus deletions:
  - `candidateArmSession.ts` at most 50;
  - `candidateArmSession.test.ts` at most 290;
  - in all, at most 340 over 2 files.
  - An overrun is recorded as class 8 (`budget overrun, §7 not edited`). Past 400, the work stops and goes to the advisor.
- **Budget:** 240 minutes. The node carries 0.

## §8 Block-on-sight

1. A fix green through the stub alone: a test's canvas stub lowers resident vertices by anything other than the real `planTileEviction`'s eviction for the same inputs, or the F-1 control is green (ADV-2026-12-16-15 item 4.1).
2. The `{ fails: true }` mark is still on the seam test, or any `fails`, `it.fails`, `skip` or `todo` is added.
3. Any of the six tests is removed, or changed beyond §4.2. Any test name changes other than test 5's, as §4.2 states.
4. A product file other than `candidateArmSession.ts` is in the diff. The skip line is edited.
5. A word of any status string changes.
6. The re-plan runs more than once per call, outside the `suppressNestedSupersededEmit` guard, or when the flag was clear at the plan or is still set after `setOverBudget`.
7. Anything of C-3 (`tileIngest.ts`) or of the two S3 nodes is in the diff, or anything goes into `release/v0.2`.
8. A claim beyond §1. A `verify-mutation` run is called an observation.

## §9 Gates

- **Architect:** the form gate and the build gate. ADR-010, ADR-018, ADR-028 and docs/01 are checked, and §8 is checked item by item.
- **Reviewer:** the full diff, and §4.2 test by test. It repeats R2, R3, M1 and the F-1 control. It gives the posture lines, each predicted "changes nothing": (a) docs/09; (b) ADR-019 and ADR-020; (c) the page's calls. Posture (d) reaches no integration binary.
- **Suites:** the runs of §5, and the shell CI job.
- **Operator:** one walkthrough row, committed with a blank result log and queued for the next sitting.
  - The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown; the new area's features draw with no second pan.
  - Watch, declared: the paused sentence stays up while the area fills (§2.2).
  - The custodian names the fixture from the walkthrough's existing over-budget rows when the row is committed. This form names none.
- **The seam node** closes when this piece merges, since the mark no longer stands (ADV-2026-12-16-11 item 6). That is the custodian's record.

## §10 Amendments

*Opens empty; append-only.*
````

## 3. The status-line strings whose moment of showing the fix changes (for the advisor, before the form gates)

The fix changes no string's words. Each "verbatim" span below is byte-copied from `frontends/shell/src/residency/residencyStatus.ts` at 54584812. "Whose" is a paraphrase of the code's own source comment.

1. **`SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.**
   - Verbatim: `"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."`
   - Whose: string 6, ruled by the human (entry 45, (1)). It is the human's.
   - Today: sent at E-1's pan (F9) and at F8's first-look plan.
   - After the fix: no longer sent there. It is still sent at the settle of a fill whose covering set was truncated.
2. **`residencyStatusText`, case `"candidate-over-budget"`, the `viewportTotal === null` arm.**
   - Verbatim: `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`
   - Whose: C-2, the advisor's words (ADV-2026-12-06-08 item 3), which went in under the human's approved ADV-2026-12-06-14 item 5.
   - Today: replaced at E-1's pan.
   - After the fix: stays up from that pan, and from F8's plan, through the fill the change starts, until the fill settles or a batch sends a new over-budget event.
3. **`STALLED_SUFFIX`.**
   - Verbatim: `" Filling is paused until the next pan or zoom."`
   - Whose: Item A string 1, approved at the human's string sight of 2026-09-05. It is the human's.
   - The moment changes as in 2, when the paused view's last event carried `stalled`. During that fill the clause is untrue (open points 1 and 4).
4. **`SETTLED_PARTIAL_SUFFIX`.**
   - Verbatim: `" Filling has finished for this view — the render budget is full; pan or zoom to see other areas."`
   - Whose: the human's own wording, from the same sight.
   - The moment changes as in 2, when the paused view's last event carried `settled: "partial"`. During that fill "Filling has finished" is untrue.
5. **`residencyStatusText`, case `"candidate-within-budget"`, the complete return.**
   - Verbatim: `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`
   - Whose: C-1, the advisor's words (ADV-2026-12-06-08 item 2), which went in under the human's approved ADV-2026-12-06-14 item 5.
   - After the fix it can be sent at the settle of E-1's pan's own fill, one camera change earlier than today.

## 4. Open points (each with the draft's default)

1. **The paused sentence stays up through the fill.**
   - After the fix, E-1's pan, and F8's first-look plan, send no status. The paused view's over-budget sentence stays up through the fill they start, with `STALLED_SUFFIX` ("Filling is paused …") or `SETTLED_PARTIAL_SUFFIX` ("Filling has finished …") when its last event carried them. Both suffixes are untrue during that fill.
   - Today, E-1's pan replaces that sentence at once with a sentence that is true then.
   - This is the case of the S3 node `over-budget-sentence-stays-up-through-a-fill`. The words of its declared gap already cover it.
   - **Default:** the node is not folded in (ADV-2026-12-16-15 item 4.5). The window is declared in §1 and §2.2, and that node is the next status piece.
   - **Alternative, for the advisor's word:** the fix's block also sends `candidate-fill-progress` when it clears the flag and the re-plan leaves tiles tracked. That is about 4 product lines and one assertion, and it folds that node's E-1 case into this piece.
2. **Test 5.**
   - Its premise state is reached only through E-1's order, which the fix removes.
   - **Default:** rename the cause to "(truncated covering set)", move the test to its own describe, and reach the state by capacity truncation at the fine level. This keeps F2's session-level pin, which is the cause walkthrough L5 names. It costs about 95 lines.
   - **Alternative:** rename it in place to the fix's outcome in the same view. Then the within-budget settled-partial branch has no session-level test, and that is declared.
   - Either way, the seam form names test 5 by the start of its old name. The custodian runs `verify-test-claims` with the seam node marked done first.
3. **The first-look route (F8), and C-3 at that route.**
   - By reading, E-1 also holds at the plan after an over-budget first look, with no pan. This is ordinary use: opening a file whose first 10,000 rows exceed the budget. The fix's condition covers it.
   - **Default:** this piece carries one test of it (§4.3b) and claims it at the session level only.
   - After the fix, the tiles that plan issues carry the first look's rows again as duplicates, which C-3's check counts before the drop. So the fix can bring C-3's trim one camera change earlier. The two stay two pieces.
   - **Default order:** as placed, E-1's fix first. The order is the advisor's.
4. **`STALLED_SUFFIX`'s clause (the human's string).**
   - After the fix, "until the next pan or zoom" holds for a pan or zoom whose new view fits.
   - A pan or zoom whose new view still holds the trimmed tile, or whose plan stays over budget, keeps the pause, and the suffix may be sent again. Ordinary use reaches this, for example a zoom in that keeps the trimmed tile in view. It is not changed by this piece.
   - **Default:** no word change and no comment change here. The reading goes to the advisor with the list in item 3, for the human if the advisor brings it to them.

The fix and C-3 can be told apart in the code (§2.4), so that is not an open point.

## 5. The ceiling, by section

- Product, `frontends/shell/src/residency/candidateArmSession.ts`: at most 50. The estimate is about 30: one const, the guarded re-plan block and its comment.
- Tests, `frontends/shell/src/residency/candidateArmSession.test.ts`: at most 290. By section, as estimated:
  - imports: about 2;
  - the seam test's F-1 stub, mark and comment: about 35;
  - the F7 test: about 70, less if a shared helper is used;
  - the first-look route test: about 45;
  - test 2: about 3;
  - test 6: about 12;
  - test 5, moved and its route changed: about 95.
- In all: 340 lines over 2 files, by numstat at the head against `<base>`.

## 6. Every file read (absolute paths)

D:/wt/read-cov-1216r:
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-15-e1-red-as-predicted-the-seam-tests-pull-request-opens-the-fix-a-full-form-by-the-architect.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-16-c3-s2-by-reading-a-seam-test-first-a-five-line-form-by-the-architect.md (whole)
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-02-read-1s-findings-graded-in-shape-the-humans-block-iv-answers-placed-your-two-matters-after-the-sittings-close.md (Grep; items 3 to 6 read)
- state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-13-g-st-the-refreshed-draft-taken-its-nine-open-points-answered-the-four-strings-stand-the-form-may-be-committed.md (whole)
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-13-the-architects-draft-of-the-status-line-form-its-ten-open-points.md (whole)
- governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md (whole)
- governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md (its start, as a model)
- governance/forms/frontends/WALKTHROUGH-STALE-CITES-L5-DEGREES-P1-PREREGISTRATION.md (Grep; the L5 rows)
- state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md (whole)
- state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-reviewer.md (whole)
- state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md (whole)
- governance/PLAN.yaml (Grep; the two S3 nodes and the fix's node)
- docs/PREREGISTRATION-TEMPLATE.md (whole)
- governance/AUTONOMY.md (§21a; §25)

D:/wt/e1seam:
- frontends/shell/src/residency/candidateArmSession.ts (`isFillComplete`, `emitResidencyStatus`, `hasHeadroom`, the manager's construction, `onTileSuperseded`, `ingestAndMaybeEstablishFrame`'s over-budget branch, `handleViewportChange`)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (the getters, `setOverBudget`, `onCameraChange`, `clearAll`, `drainQueueIfRoom`)
- frontends/shell/src/canvas/WorkingCanvas.tsx (the handle's `applyTileViewportContext`)
- frontends/shell/src/canvas/tileResidentSet.ts (`planTileEviction`)
- frontends/shell/src/residency/residencyStatus.ts (`nextResidencyStatus` through `residencyStatusText`)
- frontends/shell/src/residency/candidateArmSession.test.ts (the head, the six tests, the M2 and Item B regions, the first-look block's helpers, the seam test)
- frontends/shell/src/App.tsx (the candidate session's `onResidencyStatusChange` and `onTileRequestIssued`, and the baseline `issueViewportQuery`'s `"query-issued"` dispatch)
- frontends/shell/src/canvas/tileGridConstants.ts (the levels, `MAX_IN_FLIGHT_TILE_STREAMS`, `MAX_QUEUED_TILES`, `MAX_COVERING_TILES`)

D:/wt/read-v02-1216r:
- frontends/shell/src/residency/candidateArmSession.ts (Grep; `handleViewportChange`)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (Grep)
- frontends/shell/src/canvas/WorkingCanvas.tsx (Grep)

Departures from the brief:
- I read `tileResidentSet.ts`, `App.tsx` and `tileGridConstants.ts`, which the brief did not list, as "what it calls": eviction, the path the status takes, and test 5's level.
- I read the two S3 nodes' source rulings, the L5 walkthrough form and a model full form, all in the records checkout.
- No reuse index was given in the brief, and none was run.

REPORT PATH: state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-full-form-architect-draft.md

No call was refused.
