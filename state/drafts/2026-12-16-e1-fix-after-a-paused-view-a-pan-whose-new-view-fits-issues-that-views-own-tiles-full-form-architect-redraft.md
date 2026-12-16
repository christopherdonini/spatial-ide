E-1 FIX FULL FORM REDRAFT: drafted; NEW CEILING 360 lines over 3 files; PAST 400 no; NEW POINTS 2; OVER-BUDGET NODE stays, 1 cases left; STRINGS CHANGED IN WORDS 0 yes; STATUS MODULE IN DIFF no

Read: records and code at main 6e6b8923cd06d5a8e0abd76df7ae579050cff517 (D:/wt/read-cov-1216r). D:/wt/read-v02-1216r was not opened; §2.5 is carried from the first draft. This is a draft by reading, and nothing was run. The form below uses the redraft's defaults for new points 1 and 2 (item 5). Those defaults touch §2.2's last paragraph, §2.3, §2.7, §4.2b and §7.

## 1. The form

````
# frontends/shell: E-1's fix — after a paused over-budget view, a camera change whose new view fits issues that view's own tiles in the same change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles) — full form, all four gates

*File: `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`. PLAN node `e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles`; it depends on `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting` (the seam test's merge).*
*Drafted by the architect (claude-opus-5-5), by reading only, in two drafts. ADV-2026-12-16-23 item 1 took the first draft as the base, and this draft enters that ruling's answers. Records and code were read at main 6e6b8923cd06d5a8e0abd76df7ae579050cff517, which holds the seam test (54584812d3faadb6cda3c32c0481ade9899527ab, merged as d9f959d2) with its mark. Facts F5 and F6 (`WorkingCanvas.tsx`, `tileResidentSet.ts`) are carried from the first draft's read at 54584812 and were not read again. The custodian states that main's frontends folder is byte-identical to 54584812; this draft did not check that. `origin/release/v0.2` was read by the first draft at 25ab5a28f87d6a529e30da18e5347ed38aad0066, for §2.5 only. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. The advisor's answers to the first draft's four open points and to its list of strings (ADV-2026-12-16-23) are entered in this body, not added as an amendment (that ruling's item 7). §10 opens empty.*
*Form: full, all four gates (ADV-2026-12-16-15 item 3). The piece changes when tiles are issued, and it changes four tests that pin a property (§21a's fourth category).*
*Rulings are cited by id and item. Every sentence about a ruling is a paraphrase, and none is the human's words. Text marked verbatim is byte-copied from the file named, at main 6e6b8923, unless another commit is named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-16-23:
  - item 1: the first draft is the base, and the fix and F-1 stand as drafted;
  - item 2: the clearing event (§1, §2.1 (e), §2.2, §2.3, §4.1, §9);
  - item 3: test 5 (§4.2);
  - item 4: the first-look route (§4.3b), and C-3 kept apart (§2.4);
  - item 5: no word and no comment changes for the clause in `STALLED_SUFFIX` (§2.2);
  - item 6: the list of strings, and the conditions on it (§2.2, §5, §8, §9);
  - item 7: this body;
  - item 8: `release/v0.2` (§2.5).
- ADV-2026-12-06-14 item 6, the human's approved ruling, which ADV-2026-12-16-23 item 6 reads.
- ADV-2026-12-16-15:
  - item 3: the full form and all four gates;
  - item 4: the seven things this form holds (§4.1, §4.2, §4.3, §2.2, §2.3, §2.4, §2.5);
  - item 5: where the piece is placed.
- ADV-2026-12-06-02 item 5: the clause "until the next pan or zoom" is read again.
- ADV-2026-12-16-11 item 6: the seam node stays open while the mark stands.
- ADV-2026-12-16-16 items 1 to 4 and 8: C-3 gets its own seam test and its own piece.
- ADV-2026-12-12-13 items 3 and 4, and ADV-2026-12-06-13 item 5: the two S3 nodes and the declared gaps they come from.
- ADV-2026-12-12-14 item 3: S-C2, the second "Declared gap" line of `residencyStatusText`'s block comment.
- All of these are the advisor's rulings under the delegation of 2026-11-13, except ADV-2026-12-06-14, which the human approved.

**0.2 Evidence, not Authority.**
- The seam form, `governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md`, Amendment 1 included.
- The seam worker's report: its observation, its mutation run naming six tests, and the status after the pan.
- The seam reviewer's report: its finding F-1.
- The architect's C-3 reading.
- `governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md`: S-C2 and D-4. Its tests table names SR-A3 by its full name.
- `governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md`: SR-A3's row and P-A3.

**0.3 Not read by this draft:** ADR-010, ADR-028, docs/01, docs/08, `tileIngest.ts`, `tileGrid.ts`, and the body of `clearAll`. A statement about `tileIngest.ts` rests on the C-3 reading. The architect gate checks the change against ADR-010 and ADR-028.

**0.4 Facts to confirm (at the base, by symbol).**
- **F1, the session's order.** In `candidateArmSession.ts`, `handleViewportChange` does these in order:
  1. `pendingViewportChange = false`, then a return if stopped;
  2. `manager.onCameraChange(bbox, currentFilter)` inside the `suppressNestedSupersededEmit` try/finally, then a return unless the outcome is `"planned"`;
  3. `hasPlanned = true`, `failedCoveringTerminals.clear()`, the relinquish clear and the first-look-failure clear, and `countTileStreamIssuedOnce` over `outcome.issued`;
  4. `covering`, `lastCoveringTileKeys`, `lastCoveringTruncated`, `extraProtectedKeys` and `viewportMembership`;
  5. `fits = canvas?.applyTileViewportContext(covering, viewCentre, extraProtectedKeys, viewportMembership) ?? true`;
  6. `manager.setOverBudget(!fits, …)`;
  7. `emitResidencyStatus()`, `syncScanLiveness()`, and the truncation log.
- **F2, the plan.** `TileViewportStreamManager.onCameraChange` does these in order:
  - sets `latestMembership`;
  - prunes: queued and issuing tiles out of view are dropped, and in-flight ones are cancelled through `cancelTileStream`;
  - runs `drainQueueIfRoom()`;
  - takes as new candidates the covering keys that are neither tracked (`tileState.has`) nor complete and resident (`residency.isTileResident`);
  - applies a capacity truncation, nearest first;
  - computes `headroomDespiteOverBudget` once;
  - applies the skip line, verbatim: `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. A skipped candidate goes into neither `tileState` nor `queue`.
- **F3, the clear.** `setOverBudget` sets the flag and, when the new value is false, calls `drainQueueIfRoom()` once. `drainQueueIfRoom` returns while the flag is set. Otherwise it mints the queued tiles that `latestMembership` holds and drops the rest. It does not plan.
- **F4, headroom.** The session's `hasHeadroom` holds while resident vertices are below `HEADROOM_REFETCH_FRACTION` times `MAX_RESIDENT_VERTICES`. It is wired as `residency.hasHeadroom`.
- **F5, the canvas at a camera change (F-1).**
  - The handle's `applyTileViewportContext` (`WorkingCanvas.tsx`) calls `planTileEviction` with `incomingVertices: 0` and `currentTotalVertices` set to the resident total. It returns `!plan.overBudget && !anyPartialInViewNow`.
  - `planTileEviction` (`tileResidentSet.ts`) returns `{ evict: [], overBudget: false }` when `currentTotalVertices + incomingVertices <= maxResidentVertices`. Otherwise it evicts only until the projected total is at or under the limit.
  - By the C-3 reading, ingest keeps the resident total within the limit. So at a camera change after a paused view the canvas ordinarily frees nothing, and that call does not bring headroom back.
- **F6, what makes room.** By the C-3 reading, ingest passes each batch's vertices to `planTileEviction` as `incomingVertices`, and that evicts tiles outside the view, farthest first. This happens only for the batch of an issued tile.
- **F7, the prune's clear.** The session's `onTileSuperseded` calls `canvas.clearTile` for an out-of-view cancel, unless the key is in `budgetCancelledTileKeys`. This runs inside the prune, before headroom is read. A tile that has delivered no batch holds no vertices, so clearing it frees nothing.
- **F8, the first-look route (by reading, not run).**
  - `ingestAndMaybeEstablishFrame` calls `manager.setOverBudget(true, …)` on any `outcome.overBudget`, `INITIAL_TILE_KEY` included.
  - The untiled sink's Completed-terminal block calls `handleViewportChange(box)` when no plan has run.
  - `anyPartialInView` never names `INITIAL_TILE_KEY`.
  - So, by reading: after a first look trimmed to the budget, the terminal's plan skips every covering tile under the flag, the check reads a fit, and the flag clears with nothing issued.
- **F9, the status after E-1's pan today.** The seam worker's report recorded it, verbatim: `E1-STATUS-AFTER-PAN calls=5 last={"kind":"candidate-within-budget","residentFeatureCount":7,"settled":"partial"}`. `residencyStatusText` renders that event as `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.
- **F10, the status machinery.**
  - While the flag is set, `emitResidencyStatus` sends `candidate-over-budget`, with `stalled` or `settled: "partial"` when they apply.
  - Within budget, it sends `partial-failure`, `partial` or `complete` only when `currentSettledState` reads settled.
  - Otherwise it is silent, unless a complete sentence is standing, in which case it sends `candidate-fill-progress`.
  - `settledState` reads not-settled while `trackedTileCount > 0` or while `untiledStreamRunning` holds (`untiledStreamHandle !== null`).
  - `nextResidencyStatus` keeps the standing status until the next event.
  - A tile issued in the candidate arm sends no clearing event of its own.
- **F11, the tests.**
  - The seam test, "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change", carries the `{ fails: true }` mark.
  - The six tests the seam mutation run names are listed in §4.2.
  - The manager's unit test "clearing overBudget resumes issuance on the next camera change" calls `setOverBudget(false)` before `onCameraChange`.
- **F12, the clearing event.**
  - `nextResidencyStatus` reduces `candidate-fill-progress` to null.
  - Today it is sent from three places: by `handleViewportChange` after a relinquished status (`relinquishClearPending`), by `handleViewportChange` after a failed first look (`firstLookFailureStanding`), and by `emitResidencyStatus` to clear a standing complete reading.
  - The comment on the event in `ResidencyStatusEvent` names the first and the last of these three, and claims no exclusivity.
- **F13, how the view comes back within the budget.**
  - In product code the flag is cleared only by `handleViewportChange`'s `manager.setOverBudget(!fits, …)`. A reissue also resets it through `clearAll` (by the M1 test's account of `clearAll`'s doc comment), but the session then sends `query-issued`.
  - A plan needs a grid frame, and the first look freezes the frame at its own terminal. So a plan can run while an untiled look streams only after a reissue (Apply, Clear, the Colour-by refill).
- **F14, SR-A3.**
  - In `candidateArmSession.refusal.test.ts`, SR-A3 asserts after its pan, verbatim: `expect(p.text()).toBe(OVER_BUDGET); // stands through the plan: the node's notes, not this piece`.
  - Its probe's canvas holds 30 resident vertices (so headroom holds), has no `shownViewportBbox`, and its fit check reads true. So its pan's plan runs under the flag, issues its tile with headroom, and the flag clears with that tile tracked.
  - The G-ST form names SR-A3 by its full name. S-C2's last clause refers to SR-A3's comment.

## §1 Claims

**May be claimed:**
- In a session-level unit test, driven in the session's own order with stubbed transport and clock, and with a canvas stub that evicts what the real `planTileEviction` evicts for the same inputs (§4.1):
  - after a paused over-budget view, a pan whose new view fits issues that view's own tiles in the same camera change;
  - at that camera change the session sends `candidate-fill-progress` once, so the paused sentence is cleared. One assertion carries this (§4.1; ADV-2026-12-16-23 item 2);
  - the first claim also holds when the pan cancels an in-flight tile that held nothing (F7);
  - it also holds when a first look trimmed to the budget plans its shown view at its Completed terminal (F8; ADV-2026-12-16-23 item 4).
- The runs in §5, on Windows, by the worker and by the gate.
- The shell CI job's run id.

**May not be claimed:**
- Anything about the real canvas beyond `planTileEviction` for the inputs the tests state.
- Any operator-visible or e2e behaviour.
- What the status line shows during the fill, beyond that one event, or at the fill's settle.
- §2.3's case C, which this piece leaves as it is today.
- Anything from SR-A3's changed line (§4.2b). It pins a changed state and supports no claim.
- Any fix of C-3 or of `complete-sentence-does-not-outlive-an-accepted-camera-change`, or a close of `over-budget-sentence-stays-up-through-a-fill`.
- Anything on `release/v0.2`, macOS or Linux.
- Any duration, rate, docs/08 row or performance.
- That a test passed before its run is filed.

## §2 The change

**2.1 The product change: `frontends/shell/src/residency/candidateArmSession.ts`, `handleViewportChange` only.**
- **(a)** Immediately before the guarded `manager.onCameraChange(bbox, currentFilter)`, read `const plannedUnderFlag = manager.overBudget;`.
- **(b)** After `manager.setOverBudget(!fits, …)` and before `emitResidencyStatus()`, open a block that runs only when `plannedUnderFlag && fits`. In it, re-plan:
  - set `suppressNestedSupersededEmit = true`;
  - call `manager.onCameraChange(bbox, currentFilter)` inside try/finally, and reset the guard in the finally;
  - if the second outcome is `"planned"`, call `countTileStreamIssuedOnce` for each key of its `issued`.
- **(e)** In the same block, after the re-plan: if `manager.trackedTileCount > 0`, call `deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" })` once. This is the event the session already sends when a fresh plan follows a relinquished status (F12). No event kind is added, and nothing in `residencyStatus.ts` changes (ADV-2026-12-16-23 items 2 and 6).
- **(c)** Nothing else from the first plan repeats. Its `covering`, `lastCoveringTileKeys`, truncation fields, truncation log, `viewportMembership` and `fits` all stand. `hasPlanned`, the failure-window clear and the two status clears run once per call.
- **(d)** Add a comment above the block. It names E-1. It says that headroom is not the route, because the canvas ordinarily frees nothing at a camera change (F5), and that the clear of the flag is the route. It says the clearing event is sent so that the paused sentence does not stand through the fill (ADV-2026-12-16-23 item 2). It names §2.3's case C as left, and its node.
- **Why a second plan, and not a reorder:**
  - the canvas check needs the plan's covering;
  - a `setOverBudget(false)` before the prune would drain queued tiles against the previous view's `latestMembership`;
  - no change to the manager or the canvas is needed.
- **The bound.** At most one re-plan, and at most one clearing event from this block, per call. The re-plan's result never re-enters it. The relinquish clear and the first-look-failure clear above it are unchanged. Either may also send in the same call, and the reducer reads a second null as null.
- **Idempotence, by reading of F2.** The second plan has the same bbox, frame and level, so it has the same cover and membership:
  - its prune cancels nothing;
  - tracked and complete tiles are skipped;
  - so it adds only the candidates the first plan skipped, issuing up to the free slots and queueing up to the queue room.
- **Order of priority.** The clear's drain runs first, so tiles already queued keep their place ahead of the new ones.
- **Cancellation (ADR-018).** Tiles issued by the re-plan are tracked by the manager and reach Cancel through `relinquishFill`. `syncScanLiveness()` runs after the re-plan.

**2.2 What the user is told (ADV-2026-12-16-15 item 4.4; ADV-2026-12-16-23 items 2, 5 and 6).**
- **Today (F9):** E-1's pan sends `candidate-within-budget` with `settled: "partial"`, which shows `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. The plan of the first-look route (F8) sends the same.
- **After the fix:**
  - At that camera change, the block of §2.1 clears the flag, its re-plan leaves tiles tracked, and the session sends `candidate-fill-progress` once. The paused view's sentence and its suffix come down at the pan.
  - `emitResidencyStatus` then sends nothing while the fill runs (F10). This is the existing mid-fill absence.
  - When the fill settles, the existing sentences speak:
    - the complete sentence, when it is true;
    - a new over-budget event, if a batch trims;
    - `SETTLED_PARTIAL_FAILURE_TEXT`, after a failed covering terminal.
  - The first-look route changes the same way.
- **The list of strings, as ADV-2026-12-16-23 item 6 reads it with item 2.** No string's words change.
  - `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is no longer sent at E-1's pan or at the first-look plan, because what it says is not so there. It is still sent at any settle where it is true.
  - The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change, as they do today. Today they are replaced; after the fix they are cleared.
  - The complete sentence of `residencyStatusText` can come one camera change earlier than today, when it is true.
- **The clause "until the next pan or zoom" in `STALLED_SUFFIX` (ADV-2026-12-06-02 item 5; ADV-2026-12-16-23 item 5):**
  - After the fix, the clause holds for a pan or zoom whose new view fits.
  - Where the new view still does not fit, the flag stands, the new view's tiles are skipped as today, and the session sends the over-budget sentence again, with whichever suffix its state then reads. ADV-2026-12-16-23 item 5 reads this as the pause going on.
  - No word and no comment of the string changes. The reading goes to the human only as the advisor's note for a sitting.
- **S-C2.** By §2.1 (e), S-C2's account of the mechanism ("`handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles") holds after this piece only for §2.3's case C.
  - `residencyStatus.ts` is not in this diff (ADV-2026-12-16-23 item 6), so S-C2 is not edited here.
  - The comment of §2.1 (d) says so, and the correction of S-C2 goes with the node `over-budget-sentence-stays-up-through-a-fill`.
  - Both build gates are told this in §9.

**2.3 The two S3 nodes (ADV-2026-12-16-15 item 4.5; ADV-2026-12-16-23 item 2).**
- `complete-sentence-does-not-outlive-an-accepted-camera-change`: **left, as drafted.** The fix changes nothing in `onViewportChanged`, the debounce or `pendingViewportChange`.
- `over-budget-sentence-stays-up-through-a-fill`: **carried, except one case.** By F13, the view comes back within the budget only at a camera change where `plannedUnderFlag && fits`. After the re-plan:
  - **A, tiles are tracked** (E-1's route, F8's route, and a route with headroom, as in SR-A3): **carried**, by §2.1 (e).
  - **B, nothing is tracked and no untiled look streams:** **not a gap.** `currentSettledState` reads settled, and `emitResidencyStatus` replaces the sentence in the same call, today and after the fix.
  - **C, nothing is tracked while a reissue's untiled look streams** (`manager.trackedTileCount === 0` and `untiledStreamHandle !== null`): **left.**
    - `emitResidencyStatus` reads not-settled and sends nothing within budget.
    - So the sentence stands until the session next sends a status: the look's terminal, a batch over the budget, or a settle. It also stands through the fill of any later camera change, whose plan no longer runs under the flag.
    - This behaviour is unchanged from today.
    - Ordinary use reaches it, for example: an Apply, a pan whose tiles complete, a batch of the Apply's look that goes over the budget, then a pan back over those complete tiles while the look still streams.
  - The node stays open and S3, and its record names case C. It does not close with this piece.
  - Outside the node's words: the debounce interval before the plan runs, when no check has yet found the view back within the budget.

**2.4 C-3 (ADV-2026-12-16-15 item 4.6; ADV-2026-12-16-23 item 4).**
- **When the flag stands while the data fits:**
  - While a tile that C-3 marked partial stays in the new view's cover, `fits` reads false and the flag stands. There is no re-plan, and the fix does nothing: new candidates are still skipped while there is no headroom, as today.
  - When a camera change leaves that tile out of the cover, `fits` reads true, and the fix issues the new view's tiles as for any E-1 pan.
  - For C-3's first-look case (row 34), the fix's re-plan issues the view's covering tiles in the same camera change that clears the flag (F8). By the C-3 reading, those tiles' batches carry the first look's rows again as duplicates, which C-3's check counts before the drop. So the fix can bring C-3's count into play one camera change earlier than today. C-3's node records this, for its fix's form.
- **Apart in the code.** E-1's fix is in `candidateArmSession.ts`, `handleViewportChange`. By the C-3 reading, C-3's fix is in `tileIngest.ts`, in `ingestTileBatch`'s budget check. E-1's fix comes first, C-3 is a piece of its own, and nothing of C-3 is in this diff.

**2.5 `release/v0.2` (ADV-2026-12-16-15 item 4.7; ADV-2026-12-16-23 item 8).** By the first draft's reading at 25ab5a28, the branch holds the same order:
- `handleViewportChange` calls `manager.onCameraChange(bbox, currentFilter)` inside the guard, then `canvas?.applyTileViewportContext(...)`, then `manager.setOverBudget(!fits, …)`, then `emitResidencyStatus()`;
- the manager's skip line is present verbatim;
- `drainQueueIfRoom` returns while the flag is set;
- the canvas check passes `incomingVertices: 0`.

Nothing of this piece goes into that branch.

**2.6 Under the constitution.**
- Shell control plane only (docs/02). No SKP or MCP surface, and no wire.
- ADR-006: session state of class 1, with no undo.
- No new constant and no new event kind. The second plan's cover is bounded by `MAX_COVERING_TILES`, and what it issues by `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`.
- No docs/08 claim.
- ADR-010 and ADR-028 are for the architect gate (§0.3).

**2.7 Not edited:**
- `tileViewportStreamManager.ts` (the skip line stays), `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `App.tsx`.
- `residencyStatus.ts`, in full: no string, no comment, and no code that builds a shown line (ADV-2026-12-16-23 items 5 and 6). §2.2 covers S-C2. The comment on `candidate-fill-progress` names two senders and claims no exclusivity (F12). Adding a sender leaves it as true as it is today.
- `KNOWN-LIMITATIONS.md`: its two "Not covered" comments say that an over-budget sentence left standing from the first look, while the view is back within budget, can show while a tile is asked for again. By case C that stays possible.
- `tileViewportStreamManager.test.ts`, including "clearing overBudget resumes issuance on the next camera change", which stays a true unit property of the manager taken alone.
- `engine/`, `kernel/`, `protocol/`, `renderer/`, `src-tauri`, and any lockfile.

`candidateArmSession.refusal.test.ts` is edited as §4.2b states, and nowhere else. No new export and no new `pub` item. The test file imports the product function `planTileEviction`, whose product callers are the canvas and ingest.

**2.8 Portability.** Page code, with no OS-dependent feature. Not engaged.

## §3 Fixtures

None. Unit tests only, using the files' existing stubs.

## §4 Tests

Changes are in two files: `frontends/shell/src/residency/candidateArmSession.test.ts` (§4.1 to §4.3b) and `frontends/shell/src/residency/candidateArmSession.refusal.test.ts` (§4.2b). In the first, the import from `../canvas/tileResidentSet` gains `planTileEviction`, and the `tileGridConstants` import gains `MAX_QUEUED_TILES`.

**4.1 F-1, taken (ADV-2026-12-16-15 item 4.1), and the clearing assertion (ADV-2026-12-16-23 item 2).** The fix's green is judged against where the real canvas stops. In the seam test (name unchanged):
- The `{ fails: true }` option is removed.
- `panned` and `if (panned) residentVertices = 0;` are removed.
- `applyTileViewportContext` runs the real `planTileEviction` on the call's own inputs and lowers the resident total by what that evicts:
  - `residentTileKeys`: the keys `pushTileBatch` received as its first argument. A's trimmed batch also goes through an implementation, so that A is held;
  - `tileVertices`: an equal share of `residentVertices` each;
  - `viewportTileKeys`: the call's fourth argument, or a `Set` of its first;
  - `incomingVertices: 0`, `currentTotalVertices: residentVertices`, `maxResidentVertices: MAX_RESIDENT_VERTICES`;
  - `distanceToViewCentre: () => 0`, `reservedTileKeys: new Set([INITIAL_TILE_KEY])`.
- The stub counts what it evicts in `evictedAtPlan`, and returns `true`. That is faithful: at view 1 nothing is partial, and at the pan A, the trimmed tile, is outside the new view.
- Before the pan: `const statusCallsBeforePan = onResidencyStatusChange.mock.calls.length;`.
- After the pan, three assertions are added:
  - `evictedAtPlan` is 0, with the message "the real eviction frees nothing at the pan";
  - `residentVertices` is at least `MAX_RESIDENT_VERTICES * 0.9`, with the message "no headroom after the canvas context";
  - after the issuance and tracking assertions, the one assertion for ADV-2026-12-16-23 item 2: the events sent from `statusCallsBeforePan` on equal `[{ kind: "candidate-fill-progress" }]`, with the message "the paused sentence is cleared at the pan".
- Every earlier assertion and message stays.
- The comment above `it(` keeps one line of history: red before this fix, observed at 48bd4cd3 by the seam piece, mark removed here. It then records the fix's RECORDED MUTATION, the F-1 CONTROL and M3 (§4.5), each with OBSERVED AT `<base>` and the message as printed, followed by "reverted after observing".

The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion. A helper inside the E-1 describe block may carry the shared steps.

**4.2 The six tests that pin the skip (ADV-2026-12-16-15 item 4.2; ADV-2026-12-16-23 item 3).** None is removed.

| Test (the seam mutation run's names) | Disposition | Reason |
|---|---|---|
| "a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget" | unchanged, green | its stub's check reads `false`; the flag stands; no re-plan |
| "refuses to re-request once resident vertices reach the 0.9 margin, even though MAX_RESIDENT_VERTICES itself is not yet exceeded" | unchanged, green | its check reads `false`; no re-plan |
| "M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- …" | unchanged, green | its check reads `false` throughout; no re-plan |
| "test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked" | changed: before round 2, `applyTileViewportContext` gets `mockReturnValueOnce(false)` with a comment; every assertion unchanged | the default `true` modelled a fit the real canvas does not report while A, trimmed and resident, is in the view (`anyPartialInView`); with `true` the fix re-plans and issues A, which is E-1's property, not this test's pin |
| "test 5: within budget, settled, incomplete (headroom-dropped), no failure -- …" | changed (ADV-2026-12-16-23 item 3): the cause in its parenthesis becomes "(truncated covering set)"; it moves to a describe of its own, "F2 close-out (entry 43): a settled, within-budget fill over a truncated covering set", appended after the F1 close-out block; its assertions (exactly one `candidate-within-budget` event with `residentFeatureCount: 7, settled: "partial"`; never `"complete"`) are unchanged | its premise state (within budget, settled, a headroom-dropped covering tile) is reached only through E-1's order, which the fix removes; F2's branch stays reachable by truncation, the cause walkthrough L5 names |
| "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" (the second finding's pin)" | changed: the round-2 check reads `false`, as in test 2; `not.toHaveBeenCalledWith(objectContaining({ settled: "complete" }))` unchanged; the positive assertion becomes `{ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal: null, settled: "partial" }` | the same faithful check; the name's claim is unchanged; the within-budget event it asserted was E-1's consequence |

- **Test 5's new body.**
  - The session is built with `tileGridLevel: "fine"`. The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
  - One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made. Assert, with the message "the cover passes the plan's capacity", that the cover is longer than `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES`.
  - Every started tile stream is driven to one batch and a `Completed` terminal, in rounds of `await vi.advanceTimersByTimeAsync(0)`, capped at 2,000 rounds, until `trackedTileCount` is 0.
  - Then the old test's assertions are made.
  - The comment "Pre-committed unit test 5." stays, with the reason added.
  - The renamed test carries its own RECORDED MUTATION (§4.5).
  - The seam form names test 5 by the start of its old name. The custodian runs `verify-test-claims` with the seam node marked done first.

**4.2b SR-A3, forced by §2.1 (e).** In `candidateArmSession.refusal.test.ts`, the one assertion after SR-A3's pan (F14) becomes:
`expect(p.text()).toBeNull(); // E-1's fix clears it at the plan (ADV-2026-12-16-23 item 2); before that fix it stood: the node's notes, not this piece`.
- Its name, its other assertions and its other lines are unchanged.
- The name stays because the G-ST form names the test in its tests table. After the fix, the name's "replaces it" reads across the bar the plan cleared.
- The comment keeps "the node's notes", so that S-C2's last clause keeps its referent.
- Predicted red on the base (R2) and green at the head (R3). M3 fails it.

**4.3 The F7 case (ADV-2026-12-16-15 item 4.3): tested.** The new test is "E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change", in the E-1 describe block.
- It follows the seam test's steps, except that B delivers no batch and no terminal before the pan. The paused view asserts `inFlightCount` 1 ("B is still in flight") instead of 0.
- After the pan, it asserts:
  - `canvas.clearTile` was called once ("the pan clears B, which held nothing");
  - the new covering shares no key with view 1;
  - `manager.overBudget` is false;
  - `evictedAtPlan` is 0;
  - `viewportQueryMock` was called `MAX_IN_FLIGHT_TILE_STREAMS` times ("the new view's own tiles are issued after the pan");
  - `trackedTileCount` equals the new covering's length.
- **Declared, not tested:** an in-flight tile whose clear restores headroom. Today the pan's own plan already issues under headroom in that case. By reading of F2, the re-plan adds nothing there, because every candidate is then tracked.

**4.3b The first-look route (F8; ADV-2026-12-16-23 item 4).** One test, claimed at the session level only. The new test is "E-1, the first-look route: a first look trimmed to the render budget issues its shown view's own tiles at its Completed terminal", in the describe block "the first look plans its shown view at its Completed terminal (open-first-look-fills-fit-view)".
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
- It counts green only after R2 has shown it red without the fix (§5).

**4.4 What does not change.** No other test. No sleep or retry. No word of duration, rate or performance.

**4.5 Mutations.** Each is applied in the worker's tree only, observed, and then reverted.
- **M1, for the seam test, the F7 test and the first-look test.** Delete the re-plan of §2.1 (b) (the second `onCameraChange` and its counting), keeping (e). Each of the three fails at its issuance message, with 0 received.
- **F-1 CONTROL, for the same three.** Move the re-plan of §2.1 (b) above `manager.setOverBudget(!fits, …)`, leaving (e) where it is. That plan then runs under the flag with no headroom. Each of the three fails at its issuance message. Under the seam piece's stub, which dropped the vertices to 0, this wrong fix would have been green.
- **M2, for test 5 (its new name).** Delete the `if (settled === "settled-partial") { … }` block on `emitResidencyStatus`'s within-budget path. Test 5 fails at its exactly-one assertion. Any other failure is recorded by name and is not a stop.
- **M3, for the clearing assertion.** Delete the send of §2.1 (e). The seam test fails at "the paused sentence is cleared at the pan", with `[]` received. SR-A3 fails at its `toBeNull()`. The F7 test and the first-look test pass.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the names and nothing more.

## §5 Predictions, runs, invalidators

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, this command must exit 0: `git diff --quiet 54584812d3faadb6cda3c32c0481ade9899527ab <base> -- frontends/shell/src/residency/candidateArmSession.ts frontends/shell/src/streaming/tileViewportStreamManager.ts frontends/shell/src/canvas/WorkingCanvas.tsx frontends/shell/src/canvas/tileResidentSet.ts frontends/shell/src/residency/residencyStatus.ts frontends/shell/src/residency/candidateArmSession.test.ts frontends/shell/src/residency/candidateArmSession.refusal.test.ts`. If it does not, the work stops and goes to the advisor.
- **R1, the fix's reach.** The product change is applied, and both test files are at `<base>` (mark on). The run of the two files is predicted to fail exactly 5 tests:
  - the seam test, with `Error: Expect test to fail`;
  - test 2, test 5 and test 6;
  - SR-A3, at its assertion after the pan (the over-budget text expected, null received).
  - Nothing else fails.
- **R2, red on the base.** All test changes are applied, and `candidateArmSession.ts` is at `<base>`. The run of the two files is predicted to fail exactly 4 tests:
  - the seam test, the F7 test and the first-look test, each at its issuance message with 0 received;
  - SR-A3, at its `toBeNull()`, with the over-budget text received.
  - Tests 2, 5 and 6, as changed, pass.
- **R3, the head.** Both files pass in full.
- **M1, the F-1 control, M2 and M3** fail as §4.5 predicts. After each, the restore is checked: `git diff --exit-code <base> -- frontends/shell/src/residency/candidateArmSession.ts` exits 0.
- **The whole shell:** `npx vitest run` exits 0, and `npx tsc --noEmit` exits 0.
- **From the repository root:** `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` and `node scripts/plan/verify-test-claims.mjs`, each predicted to exit 0.
- **The tree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell`.
- **How each run is made:** in a shared hold with a ten-minute bound, with its start and end taken by `date -u` and its exit code recorded. No port, no e2e, no sleep.
- **The gate repeats** R2, R3, M1, the F-1 control and M3.
- **Invalidators, each a stop that goes to the advisor:**
  - R1 or R2 failing any other set of tests;
  - any test outside these two files failing;
  - the F-1 control green;
  - the stub of §4.1 evicting anything at a plan under test;
  - an unhandled rejection in the head run.
- **The stop of ADV-2026-12-16-23 item 6.** A gate may find that a string is shown at a moment where it is untrue and was not shown there before, or that `residencyStatus.ts` or the page's status code is in the diff. If so, the piece stops, and the advisor brings it to the human before any merge.
- **Falsification.** If R2's seam test passes, E-1's account is wrong. The work stops before any commit and goes to the advisor.

## §6 Instruments

Assertions only: call counts, getters, events, and the real `planTileEviction`'s output for the stated inputs. No measurement.

## §7 Declared values and ceilings

- **No new constant.** Declared bound: at most one re-plan, and at most one clearing event from §2.1's block, per `handleViewportChange`.
- **Size,** by `git diff --numstat <base> HEAD`, insertions plus deletions:
  - `candidateArmSession.ts`: at most 50;
  - `candidateArmSession.test.ts`: at most 300;
  - `candidateArmSession.refusal.test.ts`: at most 10;
  - in all, at most 360 over 3 files.
  - An overrun is recorded as class 8 (`budget overrun, §7 not edited`). Past 400, the work stops and goes to the advisor.
- **Budget:** 240 minutes. The node carries 0.

## §8 Block-on-sight

1. A fix that is green through the stub alone: a test's canvas stub lowers resident vertices by anything other than the real `planTileEviction`'s eviction for the same inputs, or the F-1 control is green (ADV-2026-12-16-15 item 4.1).
2. The `{ fails: true }` mark is still on the seam test, or any `fails`, `it.fails`, `skip` or `todo` is added.
3. Any of the six tests is removed or changed beyond §4.2. SR-A3 is changed beyond §4.2b. Any test name changes other than test 5's, as §4.2 states.
4. A product file other than `candidateArmSession.ts` is in the diff, or the skip line is edited.
5. A word of any status string changes (ADV-2026-12-16-23 item 6).
6. Any code that builds a shown line changes: `residencyStatusText`, the string constants, or the page's status rendering (ADV-2026-12-16-23 item 6).
7. `residencyStatus.ts` is in the diff (ADV-2026-12-16-23 item 6).
8. The re-plan runs more than once per call, outside the `suppressNestedSupersededEmit` guard, or when the flag was clear at the plan or is still set after `setOverBudget`. The clearing event of §2.1 (e) is sent outside that block, more than once per call, or when nothing is tracked after the re-plan. Any event kind is added.
9. Anything of C-3 (`tileIngest.ts`) or of the two S3 nodes is in the diff, or anything goes into `release/v0.2`.
10. A claim beyond §1, or a `verify-mutation` run called an observation.

## §9 Gates

- **Architect:** the form gate and the build gate. ADR-010, ADR-018, ADR-028 and docs/01 are checked, and §8 is checked item by item.
- **Reviewer:** the full diff, and §4.2 and §4.2b test by test. It repeats R2, R3, M1, the F-1 control and M3. It gives the posture lines, each predicted to change nothing: (a) docs/09; (b) ADR-019 and ADR-020; (c) the page's calls. Posture (d) reaches no integration binary.
- **Both build gates** state each of these in so many words in their reports (ADV-2026-12-16-23 item 6):
  1. no word of a status string changed;
  2. no code that builds a shown line changed;
  3. `residencyStatus.ts` is not in the diff.
  They apply §5's stop of item 6. They are told that S-C2's account of the mechanism holds after this piece only for §2.3's case C, as §2.2 declares.
- **Suites:** the runs of §5, and the shell CI job.
- **Operator:** one walkthrough row, committed with a blank result log and queued for the next sitting.
  - The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown. The new area's features draw with no second pan.
  - Watch: the paused sentence goes at the pan, and the new area's features draw with no second pan.
  - The custodian names the fixture from the walkthrough's existing over-budget rows when the row is committed. This form names none.
- **The seam node** closes when this piece merges, since the mark no longer stands (ADV-2026-12-16-11 item 6).
- **`over-budget-sentence-stays-up-through-a-fill`** stays open and S3, and its record names §2.3's case C (ADV-2026-12-16-23 item 2). Both records are the custodian's.

## §10 Amendments

*Opens empty; append-only.*
````

## 2. Changes from the earlier draft, by section

- **Header:**
  - Read commit moved to main 6e6b8923, and F5 and F6 marked as carried. Forced by the redraft's own read.
  - The Amendment 1 sentence now says the answers are in the body (item 7).
  - "three tests" became "four tests". Forced by §4.2b.
  - The verbatim base moved to main. Forced by the read commit.
- **§0.1:** added ADV-2026-12-16-23 items 1 to 8 and ADV-2026-12-06-14 item 6 (items 1 to 8). Added ADV-2026-12-12-14 item 3, forced by S-C2 in §2.2.
- **§0.2:** added the G-ST form and the stream-refusal form. Forced by SR-A3 (item 2).
- **§0.3:** added the body of `clearAll`. Forced by F13.
- **§0.4:** F10 gained `untiledStreamRunning`. Added F12 (the clearing event), F13 (how the view comes back within budget) and F14 (SR-A3). All forced by item 2 and §2.3. F9's reported span was re-checked in the report.
- **§1:** added the claim that the paused sentence is cleared, carried by one assertion (item 2). The "stays stale" line was replaced. Case C and SR-A3 lines added (item 2). The F8 claim now cites item 4.
- **§2.1:** added (e), the send (item 2). (d)'s comment widened. The bound now counts the clearing event. Both forced by (e).
- **§2.2:** rewritten to the clearing event (item 2). The strings list is restated as item 6 reads it (item 6). The clause reading of item 5 is entered (item 5). The S-C2 paragraph is new, forced by (e) (new point 2).
- **§2.3:** the over-budget node is now carried except case C, stays open and S3, and the cases are named (item 2). The complete-sentence node is unchanged.
- **§2.4:** open-point references replaced by ADV-2026-12-16-23 item 4. Added "C-3's node records this" (item 4).
- **§2.5:** cites item 8, and "the human's" sentence dropped (item 8).
- **§2.6:** "no new event kind" (item 2).
- **§2.7:** `residencyStatus.ts` is now stated as wholly unedited, with S-C2 and the event comment addressed (items 5 and 6, forced by (e)). Added the KNOWN-LIMITATIONS line (forced by (e)) and the refusal test file line (forced by §4.2b).
- **§4 preface:** two files. Forced by §4.2b.
- **§4.1:** added the status mark and the one assertion (item 2). The comment now records M3 (forced).
- **§4.2:** the test 5 row cites item 3 in place of open point 2 (item 3).
- **§4.2b:** new, SR-A3. Forced by (e) (new point 1).
- **§4.3b:** cites item 4, adds "red before green" (item 4), and drops "by default".
- **§4.5:** M1 and the F-1 control are now defined to keep (e). M3 is added. Both forced by (e).
- **§5:**
  - The base check gains the refusal test file (forced).
  - R1 gains SR-A3 (5 tests), and R2 gains SR-A3 (4 tests). Both forced.
  - R3 covers both files.
  - R3s was removed: its prediction ("no event across the pan") is false after (e), and the §4.1 assertion now carries the fact.
  - The gate repeats M3 (forced).
  - The stop of item 6 was added (item 6).
- **§7:** 340 over 2 files became 360 over 3. The bound counts the clearing event. Forced by (e) and §4.2b. The past-400 stop is kept (item 7).
- **§8:**
  - Item 3 gains SR-A3 (forced).
  - Old item 5 was split into items 5, 6 and 7, the three of item 6 (item 6).
  - Item 8 gains the send's conditions and "no event kind" (item 2).
  - The rest were renumbered.
- **§9:**
  - The build gates now say the three things in so many words and are told about S-C2 (item 6, forced).
  - The watch line was rewritten (item 2).
  - The reviewer repeats M3 (forced).
  - Added the over-budget node's record (item 2).

## 3. Item 2's question: the cases of over-budget-sentence-stays-up-through-a-fill

The node's title, verbatim from `governance/PLAN.yaml`: "The over-budget sentence that stays up through a fill after the view is back within the budget (ADV-2026-12-06-13 item 5; ADV-2026-12-16-06 item 4)".

By F13, the view comes back within the budget only at `handleViewportChange`, when `plannedUnderFlag && fits`. A reissue's `clearAll` resets the flag, but `query-issued` follows and clears the status, so it is not a case.

- **A, the re-plan leaves tiles tracked (`manager.trackedTileCount > 0`):** **carried.**
  - Covers E-1's no-headroom route, F8's first-look route, and the route with headroom (SR-A3).
  - The reason: §2.1 (e) sends `candidate-fill-progress`, and `nextResidencyStatus` reduces it to null.
- **B, nothing is tracked and `untiledStreamHandle === null`:** **not a gap, today or after.**
  - The reason: `currentSettledState` reads settled, so `emitResidencyStatus` sends the complete sentence or `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` in the same call.
- **C, nothing is tracked and `untiledStreamHandle !== null` (a reissue's look still streaming):** **left.**
  - `settledState` reads not-settled, so `emitResidencyStatus` is silent within budget, and `nextResidencyStatus` keeps the over-budget sentence.
  - It also stands through any later camera change's fill, because there `plannedUnderFlag` is false.
  - It ends at the look's terminal, at a batch over the budget, or at a settle.
  - This is the same as today, and ordinary use reaches it after Apply, Clear or the Colour-by refill.
- **Outside the node's words:** the debounce interval before the plan (`pendingViewportChange`), when no check has yet found the view back within the budget.

The node stays open and S3, with 1 case left (C).

## 4. The status-line strings, as item 6 reads them

No string's words change. Each "verbatim" span below is byte-copied from `frontends/shell/src/residency/residencyStatus.ts` at main 6e6b8923. Each "whose" line paraphrases the code's own source comment.

1. **`SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`.**
   - Verbatim: `"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."`
   - Whose: string 6, ruled by the human (entry 45, (1)).
   - Before: sent at E-1's pan (F9), at F8's first-look plan, and at any settle over a truncated or never-completed covering set.
   - After: not sent at E-1's pan or at F8's plan. Still sent at any settle where it is true.
2. **`residencyStatusText`, case `"candidate-over-budget"`, the `viewportTotal === null` arm.**
   - Verbatim (the template literal's content): `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`
   - Whose: C-2, the advisor's words (ADV-2026-12-06-08 item 3), which went in under the human's approved ADV-2026-12-06-14 item 5.
   - Before: shown from the paused view until E-1's pan or F8's plan, which replace it.
   - After: comes down at that camera change by `candidate-fill-progress` (case A). In case C it stands as today.
3. **`STALLED_SUFFIX`.**
   - Verbatim: `" Filling is paused until the next pan or zoom."`
   - Whose: Item A string 1, ruled at the human's string sight of 2026-09-05.
   - Before and after: the same moments as string 2, when the last event carried `stalled`.
4. **`SETTLED_PARTIAL_SUFFIX`.**
   - Verbatim: `" Filling has finished for this view — the render budget is full; pan or zoom to see other areas."`
   - Whose: the human's own wording, from the same sight.
   - Before and after: the same moments as string 2, when the last event carried `settled: "partial"`.
5. **`residencyStatusText`, case `"candidate-within-budget"`, the complete return.**
   - Verbatim (the template literal's content): `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`
   - Whose: C-1, the advisor's words (ADV-2026-12-06-08 item 2), which went in under the human's approved ADV-2026-12-06-14 item 5.
   - Before: comes only after one more camera change past E-1's pan.
   - After: can come at the settle of E-1's pan's own fill, one camera change earlier, when it is true.

Through the fill a fitting pan starts, nothing is shown (null). This is the existing mid-fill absence, and no string is shown there.

## 5. New open points

1. **SR-A3 changes (`candidateArmSession.refusal.test.ts`), a third file.**
   - §2.1 (e) makes SR-A3's assertion after its pan false: the tile is tracked, so the event is sent and the text is null.
   - The ruling settles the behaviour, but it does not settle a seventh test from another piece's form, or whether its name changes. The G-ST form names SR-A3 in its tests table, and S-C2's last clause refers to its comment.
   - **Default:** §4.2b. Only that one assertion and its trailing comment change. The name is kept. The comment keeps "the node's notes" so that S-C2's referent holds. The line pins and claims nothing.
   - Cost: +10 to the ceiling, and a third file.
2. **S-C2 in `residencyStatus.ts` overstates the gap after the fix.**
   - Its mechanism clause ("`handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles") holds after this piece only for case C.
   - Item 6 keeps `residencyStatus.ts` out of the diff, and a gate may class an untrue claim of a limit as Correctness (proportional gates).
   - **Default:** the module stays out of the diff. §2.2, §2.7 and §9 declare the overstatement, the comment of §2.1 (d) names it, and the correction goes with the open node. If a gate classes it as Correctness, the piece stops under item 6.
   - **Alternative, for the advisor's word:** a comment-only edit of S-C2 in this piece, with the module in the diff by exception to item 6. S-C2 is the architect's text, accepted under ADV-2026-12-12-14 item 3, and is not the human's wording. Replacement words:
     - " * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: `handleViewportChange` sends `candidate-fill-progress` at that change only when its plan leaves tiles tracked, and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill."
     - Clause check against the code:
       - "while an Apply's, Clear's or refill's first look is still streaming": by F13, a plan needs a frame, and the first look freezes it at its terminal.
       - "whose plan leaves no tile to fetch": `manager.trackedTileCount === 0` after the re-plan (§2.1 (e)'s condition is false).
       - "stays up until the session next sends a status": `nextResidencyStatus` keeps the standing status.
       - "sends `candidate-fill-progress` ... only when its plan leaves tiles tracked": §2.1 (e).
       - "sends nothing within budget while that look runs": `currentSettledState` reads not-settled while `untiledStreamHandle !== null`, and the over-budget branch runs only while the flag is set.
       - Not covered: none.

## 6. The ceiling, by section

New: 360 lines over 3 files, by numstat at the head against `<base>`.
- `candidateArmSession.ts`: at most 50 (unchanged), estimated about 40: one const, the guarded re-plan, the send, and the comment.
- `candidateArmSession.test.ts`: at most 300 (was 290), estimated about 269:
  - imports: about 2;
  - the seam test's stub, mark, comment, status mark and assertion: about 42 (was 35);
  - the F7 test: about 70;
  - the first-look test: about 45;
  - test 2: about 3;
  - test 6: about 12;
  - test 5: about 95.
- `candidateArmSession.refusal.test.ts`: at most 10 (new), estimated about 2.

Earlier: 340 over 2 files (50 and 290). The past-400 stop is kept.

## 7. Every file read

D:/wt/read-cov-1216r:
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-23-e1-fix-the-draft-is-the-base-open-point-1-the-alternative-no-string-to-the-human.md (whole)
- state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-full-form-architect-draft.md (whole)
- governance/PLAN.yaml (the nodes e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting, c3-budget-check-on-a-batch-before-its-duplicates-are-dropped, complete-sentence-does-not-outlive-an-accepted-camera-change, over-budget-sentence-stays-up-through-a-fill, e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles)
- governance/forms/frontends/E-1-A-PAN-AFTER-A-PAUSED-VIEW-SEAM-TEST-PREREGISTRATION.md (Grep: headings and F5)
- governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md (Grep: SR-A3, S-C2, D-4)
- governance/forms/frontends/G-ST-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md (Grep hits for SR-A3 only)
- governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md (Grep hits for SR-A3 only)
- docs/PREREGISTRATION-TEMPLATE.md (the full form, §10's classes, the Round 25 additions)
- governance/AUTONOMY.md (§21a; §25)
- KNOWN-LIMITATIONS.md (Grep: "back within")
- state/consults/gates/2026-12-16-e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting-build-worker-report.md (Grep: E1-STATUS-AFTER-PAN)
- frontends/shell/src/residency/candidateArmSession.ts (`emitResidencyStatus`, `handleViewportChange`, the untiled sink's terminal blocks, `currentSettledState` and the relinquish sites by Grep)
- frontends/shell/src/residency/residencyStatus.ts (`ResidencyStatusEvent` and its comment on `candidate-fill-progress`, `nextResidencyStatus`, `residencyStatusText`'s block comment, the constants, `residencyStatusText`)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (`trackedTileCount`, `setOverBudget`, the head of `onCameraChange`; the skip line by Grep)
- frontends/shell/src/residency/candidateArmSession.test.ts (`fakeCanvas`; the tests from the overBudget-flag test through the E-1 describe)
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (the head, case A, case C)
- frontends/shell/src: Grep for `startCandidateArmSession`, `setOverBudget(` and `overBudget` across App.lateResult.test.tsx, App.recover.test.tsx, App.reopenNotApplied.test.tsx, candidateArmSession.mintWindow.test.ts and candidateArmSession.refillKeepsView.test.ts.

D:/wt/read-v02-1216r: not opened.

Reads beyond the brief's list, each forced by item 2's effect on SR-A3 and S-C2: the refusal test file, the G-ST and stream-refusal forms, KNOWN-LIMITATIONS, the worker report's one line, and the other test files.

REPORT PATH: state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-full-form-architect-redraft.md

No call was refused.