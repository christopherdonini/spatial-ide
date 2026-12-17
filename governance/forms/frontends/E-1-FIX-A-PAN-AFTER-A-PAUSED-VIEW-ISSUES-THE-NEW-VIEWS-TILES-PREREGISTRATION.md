# frontends/shell: E-1's fix — after a paused over-budget view, a camera change whose new view fits issues that view's own tiles in the same change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles) — full form, all four gates

*File: `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`. PLAN node `e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles`; it depends on `e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting` (the seam test's merge).*
*Drafted by the architect (claude-opus-5-5), by reading only, in two drafts. ADV-2026-12-16-23 item 1 took the first draft as the base, and this draft enters that ruling's answers. Records and code were read at main 6e6b8923cd06d5a8e0abd76df7ae579050cff517, which holds the seam test (54584812d3faadb6cda3c32c0481ade9899527ab, merged as d9f959d2) with its mark. Facts F5 and F6 (`WorkingCanvas.tsx`, `tileResidentSet.ts`) are carried from the first draft's read at 54584812 and were not read again. The custodian states that main's frontends folder is byte-identical to 54584812; this draft did not check that. `origin/release/v0.2` was read by the first draft at 25ab5a28f87d6a529e30da18e5347ed38aad0066, for §2.5 only. Nothing was run, and every outcome below is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. The advisor's answers to the first draft's four open points and to its list of strings (ADV-2026-12-16-23) are entered in this body, not added as an amendment (that ruling's item 7). ADV-2026-12-16-30 items 1 and 2, ADV-2026-12-16-31 and ADV-2026-12-16-33 are entered in this body by the architect, as words in place (ADV-2026-12-16-31 item 3; ADV-2026-12-16-33 item 5). §10 opens empty.*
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
- ADV-2026-12-16-30 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-30-e1-redraft-point-1-the-default-point-2-the-alternative-the-words-after-the-filing.md`):
  - item 1: the refusal test file as a third file, with SR-A3's one assertion (§2.7, §4.2b);
  - item 2: S-C2 corrected in this piece, the one condition of ADV-2026-12-16-23 item 6 that changes (§2.1 (e), §2.2, §2.7, §5, §8, §9).
- ADV-2026-12-16-31 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-31-the-declared-gap-words-taken-the-three-cases-taken-the-form-committed-now.md`):
  - item 1: the line that was to replace S-C2, which ADV-2026-12-16-33 item 4 replaces, leaving the rest of ADV-2026-12-16-31 standing; and the build reviewer's signing of the line's clauses (§2.2, §9);
  - item 2: the three cases (§1, §2.3, §9);
  - item 3: this body, and the ceiling (§7).
- ADV-2026-12-16-33 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-33-e1-points-1a-2b-3a-the-gap-line-corrected-now.md`):
  - item 1: §4.2b's reason for keeping "the node's notes";
  - item 2: the status-line form's line of record for SR-A3, which is the custodian's and lies outside the diff (§4.2b, §7);
  - item 3: §8 item 9's sentence on the comment line;
  - item 4: the line that replaces S-C2, in place of ADV-2026-12-16-31 item 1's line, and the build reviewer's task (§2.2, §9);
  - item 5: this body.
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
- §2.3's case C, which this piece leaves as it is today (ADV-2026-12-16-31 item 2).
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
- **(e)** In the same block, after the re-plan: if `manager.trackedTileCount > 0`, call `deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" })` once. This is the event the session already sends when a fresh plan follows a relinquished status (F12). No event kind is added, and no code line of `residencyStatus.ts` changes (ADV-2026-12-16-23 items 2 and 6; ADV-2026-12-16-30 item 2); its one comment line is §2.2's.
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
- **S-C2, corrected in this piece (ADV-2026-12-16-30 item 2; ADV-2026-12-16-31 item 1; ADV-2026-12-16-33 item 4).** By §2.1 (e), S-C2's account of the mechanism ("`handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles") holds after this piece only for §2.3's case C.
  - `residencyStatus.ts` is in this diff by one comment line alone: S-C2, the second "Declared gap" line of `residencyStatusText`'s block comment, is replaced by ADV-2026-12-16-33 item 4's line. That line replaces the line of ADV-2026-12-16-31 item 1, and the rest of ADV-2026-12-16-31 stands. No code line of the module changes, no other line of its doc comment changes, and no string's words change.
  - The new line's byte count and sha256 are those ADV-2026-12-16-33 item 4 states. The replaced line's are those ADV-2026-12-16-31 item 1 states.
  - The words are the architect's, checked clause by clause against the fix as this form has it and taken by ADV-2026-12-16-31 item 1. One clause is the advisor's, changed by ADV-2026-12-16-33 item 4. The build reviewer signs each clause against the built code (§9).
  - Both build gates are told this in §9.

The line it replaces, verbatim, byte-copied from `frontends/shell/src/residency/residencyStatus.ts` at main 9c12278bb4659ceab96099a7b5f9f1e0034b6182:

```text
 * Declared gap (ADV-2026-12-12-13 items 2 and 4): after a camera change that brings the view back within the render budget, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up through the fill that change starts: `handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles. The old words had the same gap; its behaviour goes to the node that SR-A3's comment names.
```

The line that replaces it, verbatim, byte-copied from the fence of ADV-2026-12-16-33 item 4 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-33-e1-points-1a-2b-3a-the-gap-line-corrected-now.md`, at the path where it is filed on main):

```text
 * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
```

**2.3 The two S3 nodes (ADV-2026-12-16-15 item 4.5; ADV-2026-12-16-23 item 2; ADV-2026-12-16-31 item 2).**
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
- `residencyStatus.ts`, except the one comment line of §2.2 (ADV-2026-12-16-30 item 2): no code line, no string, no other comment, and no code that builds a shown line (ADV-2026-12-16-23 items 5 and 6). §2.2 covers S-C2. The comment on `candidate-fill-progress` names two senders and claims no exclusivity (F12). Adding a sender leaves it as true as it is today.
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
- The comment keeps "the node's notes": they are the words the status module's comment refers to at the base, kept as ADV-2026-12-16-30 item 1 orders (ADV-2026-12-16-33 item 1).
- The G-ST form's tests table takes one appended line of record for SR-A3. That line is the custodian's, appended as a record outside the piece's diff, and the piece stays at four files (ADV-2026-12-16-30 item 1; ADV-2026-12-16-33 item 2).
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
- **The stop of ADV-2026-12-16-23 item 6.** A gate may find that a string is shown at a moment where it is untrue and was not shown there before, or that a code line of `residencyStatus.ts`, a line of its doc comment other than §2.2's one, or the page's status code is in the diff (ADV-2026-12-16-30 item 2). If so, the piece stops, and the advisor brings it to the human before any merge.
- **Falsification.** If R2's seam test passes, E-1's account is wrong. The work stops before any commit and goes to the advisor.

## §6 Instruments

Assertions only: call counts, getters, events, and the real `planTileEviction`'s output for the stated inputs. No measurement.

## §7 Declared values and ceilings

- **No new constant.** Declared bound: at most one re-plan, and at most one clearing event from §2.1's block, per `handleViewportChange`.
- **Size,** by `git diff --numstat <base> HEAD`, insertions plus deletions:
  - `candidateArmSession.ts`: at most 50;
  - `candidateArmSession.test.ts`: at most 300;
  - `candidateArmSession.refusal.test.ts`: at most 10;
  - `residencyStatus.ts`: at most 2, the one comment line of §2.2;
  - in all, at most 362 over 4 files (ADV-2026-12-16-31 item 3). The G-ST form's line of record for SR-A3 is the custodian's and is outside the diff (ADV-2026-12-16-33 item 2).
  - An overrun is recorded as class 8 (`budget overrun, §7 not edited`). Past 400, the work stops and goes to the advisor.
- **Budget:** 240 minutes. The node carries 0.

## §8 Block-on-sight

1. A fix that is green through the stub alone: a test's canvas stub lowers resident vertices by anything other than the real `planTileEviction`'s eviction for the same inputs, or the F-1 control is green (ADV-2026-12-16-15 item 4.1).
2. The `{ fails: true }` mark is still on the seam test, or any `fails`, `it.fails`, `skip` or `todo` is added.
3. Any of the six tests is removed or changed beyond §4.2. SR-A3 is changed beyond §4.2b. Any test name changes other than test 5's, as §4.2 states.
4. A product file other than `candidateArmSession.ts` and `residencyStatus.ts` is in the diff, or the skip line is edited.
5. A word of any status string changes (ADV-2026-12-16-23 item 6).
6. Any code that builds a shown line changes: `residencyStatusText`, the string constants, or the page's status rendering (ADV-2026-12-16-23 item 6). The one comment line of §2.2 is not such code.
7. A code line of `residencyStatus.ts` changes, or a line of its doc comment other than the second "Declared gap" line of `residencyStatusText`'s block comment (ADV-2026-12-16-23 item 6, as ADV-2026-12-16-30 item 2 changes it).
8. The re-plan runs more than once per call, outside the `suppressNestedSupersededEmit` guard, or when the flag was clear at the plan or is still set after `setOverBudget`. The clearing event of §2.1 (e) is sent outside that block, more than once per call, or when nothing is tracked after the re-plan. Any event kind is added.
9. Anything of C-3 (`tileIngest.ts`) or of the two S3 nodes is in the diff, or anything goes into `release/v0.2`. The one comment line of §2.2, which declares case C and names its node, is not of the node for this item (ADV-2026-12-16-33 item 3).
10. A claim beyond §1, or a `verify-mutation` run called an observation.

## §9 Gates

- **Architect:** the form gate and the build gate. ADR-010, ADR-018, ADR-028 and docs/01 are checked, and §8 is checked item by item.
- **Reviewer:** the full diff, and §4.2 and §4.2b test by test. It repeats R2, R3, M1, the F-1 control and M3. It gives the posture lines, each predicted to change nothing: (a) docs/09; (b) ADR-019 and ADR-020; (c) the page's calls. Posture (d) reaches no integration binary.
- **The build reviewer** signs each clause of §2.2's new line against the built code. It signs the clause on `candidate-fill-progress` against the three places in `handleViewportChange` that then send that status: §2.1 (e)'s block, the relinquish clear and the first-look-failure clear (ADV-2026-12-16-33 item 4). A clause it cannot sign goes to the advisor with its words before any correction is committed (ADV-2026-12-16-31 item 1; ADV-2026-12-16-33 item 4).
- **Both build gates** state each of these in so many words in their reports (ADV-2026-12-16-23 item 6; ADV-2026-12-16-30 item 2):
  1. no word of a status string changed;
  2. no code that builds a shown line changed;
  3. every changed line of `residencyStatus.ts` is a comment line, and the only one is the second "Declared gap" line of `residencyStatusText`'s block comment.
  They apply §5's stop of item 6. They are told that S-C2's old account of the mechanism holds after this piece only for §2.3's case C, and that §2.2's line corrects it.
- **Suites:** the runs of §5, and the shell CI job.
- **Operator:** one walkthrough row, committed with a blank result log and queued for the next sitting.
  - The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown. The new area's features draw with no second pan.
  - Watch: the paused sentence goes at the pan, and the new area's features draw with no second pan.
  - The custodian names the fixture from the walkthrough's existing over-budget rows when the row is committed. This form names none.
- **The seam node** closes when this piece merges, since the mark no longer stands (ADV-2026-12-16-11 item 6).
- **`over-budget-sentence-stays-up-through-a-fill`** stays open and S3, and its record names §2.3's case C (ADV-2026-12-16-23 item 2; ADV-2026-12-16-31 item 2). Both records are the custodian's.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1 (2026-12-16, the architect's, under ADV-2026-12-16-38)

Entered under ADV-2026-12-16-38 items 2 to 7 and 9, read at main f765ab6ea4e25deab4cef923741c2a6ce59644d3. The sources are the two form gates' reports at attempt 1, `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect.md` (the architect gate) and `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer.md` (the reviewer gate), and ADV-2026-12-16-38. Each Old is byte-copied from this form's body above §10, and a search found each one there exactly once. Each New is byte-copied from the source named. None of these words is the human's.

1. **§4.5, M1, its last sentence** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
Each of the three fails at its issuance message, with 0 received.
```
New, verbatim, byte-copied from the fence of ADV-2026-12-16-38 item 2 (258 bytes, no final newline):
```text
The seam test and the F7 test each fail at their issuance message, with 0 received; the first-look test fails at "the shown view's own tiles are issued at the terminal", with `sh_1` and no tile handle among the handles received (neither `sh_t1` nor `sh_t2`).
```

2. **§4.5, F-1 CONTROL** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
Each of the three fails at its issuance message. Under
```
New, verbatim, byte-copied from the reviewer gate's E-3:
```text
Each of the three fails at its issuance message, received as M1 states. Under
```

3. **§5, R2, its first sub-bullet** (ADV-2026-12-16-38 item 2). Old, verbatim, once:
```text
each at its issuance message with 0 received;
```
New, verbatim, byte-copied from the reviewer gate's E-3:
```text
each at its issuance message, received as §4.5 M1 states;
```
The architect gate's own words for M1 and R2 are not entered.

4. **§2.2, the list of strings, its second bullet** (ADV-2026-12-16-38 item 3). Old, verbatim, once:
```text
- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change, as they do today. Today they are replaced; after the fix they are cleared.
```
New, verbatim, byte-copied from the architect gate's D-1:
```text
- The no-total over-budget sentence of `residencyStatusText`, `STALLED_SUFFIX` and `SETTLED_PARTIAL_SUFFIX` come down at that camera change. Today, on E-1's route and the first-look route, they are replaced there; on a route whose plan issues under headroom (F14, as in SR-A3) the over-budget sentence stands through the fill. After the fix they are cleared at that camera change on each route of §2.3's case A; case B is unchanged, and case C is left (§2.3).
```
This New replaces the clause of ADV-2026-12-16-23 item 6's list on the over-budget sentence and both suffixes; this form states that list in §2.2, under "The list of strings", and its other clauses stand.

5. **§4.2b** (ADV-2026-12-16-38 item 4). ADV-2026-12-16-33 item 1's last sentence is read as covering only the words "the node's notes", which are not reworded, so §4.2b's change to SR-A3's assertion after the pan and to its trailing comment stands as ADV-2026-12-16-30 item 1 orders.

6. **§2.2, "After the fix", its first bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
At that camera change, the block of §2.1 clears the flag, its re-plan leaves tiles tracked, and the session sends `candidate-fill-progress` once.
```
New, verbatim, byte-copied from the architect gate's D-2:
```text
At that camera change, `manager.setOverBudget(!fits, …)` clears the flag, the block of §2.1 then re-plans and leaves tiles tracked, and the session sends `candidate-fill-progress` once.
```

7. **§0.4, F6, its last sentence** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
This happens only for the batch of an issued tile.
```
New, verbatim, byte-copied from the architect gate's D-4:
```text
This happens only when a batch arrives: an issued tile's, or the untiled look's under `INITIAL_TILE_KEY`.
```

8. **§5, the bullet "M1, the F-1 control, M2 and M3"** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
After each, the restore is checked: `git diff --exit-code <base> -- frontends/shell/src/residency/candidateArmSession.ts` exits 0.
```
New, verbatim, byte-copied from the reviewer gate's E-1:
```text
The fix is committed before the first mutation is applied. After each mutation, the restore is checked: `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. The gate checks the same at the head it reads.
```

9. **§5, Falsification** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The work stops before any commit and goes to the advisor.
```
New, verbatim, byte-copied from the reviewer gate's E-2:
```text
R2 runs before any commit of the piece, and R1 after it. If R2's seam test passes, the work stops before any commit and goes to the advisor.
```
In this New, "and R1 after it" means after R2.

10. **§4.1, the paragraph after its list** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion.
```
New, the reviewer gate's E-4 with ADV-2026-12-16-42 item 1 entered:
```text
The F7 test and the first-look test (§4.3, §4.3b) use the same stub rule and carry no status assertion. The seam test, the F7 test, the first-look test and the renamed test 5 each carry, in a comment ending on the line directly above their `it(`, a RECORDED MUTATION naming the mutations of §4.5 that fail them, with OBSERVED AT the fix's commit id (40-hex) and the message as printed, so that the word "mutation" lies within 500 characters of each test's name; `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` checks that and nothing more.
```

11. **§4.2, test 5's new body, its first sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
```
New, the reviewer gate's E-5 with ADV-2026-12-16-42 item 2 entered:
```text
The new describe builds its own canvas with `fakeCanvas` (within budget: `pushTileBatch` returns `{ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }`, `applyTileViewportContext` returns `true`, `getResidentCounts` returns 7 features well under `MAX_RESIDENT_VERTICES * 0.9`, completeness by the `complete`-set idiom, a tile reading complete once its `Completed` terminal is delivered), so that truncation is the only cause of the partial reading. The usual bootstrap runs, and `viewportQueryMock` resolves `sh_t<n>` for each call.
```

12. **§4.2, test 5's new body, its second sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made.
```
New, verbatim, byte-copied from the reviewer gate's E-5:
```text
One `onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 })` is made, and `await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS)` runs its plan.
```

13. **§4.2, test 5's new body, its fourth sub-bullet** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
Then the old test's assertions are made.
```
New, verbatim, byte-copied from the reviewer gate's E-5:
```text
`onResidencyStatusChange.mockClear()` is called before the last `Completed` terminal is delivered. Then the old test's assertions are made, except `expect(viewportQueryMock).not.toHaveBeenCalled()`, which is dropped (the fill issues the cover's first `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` tiles), and `trackedTileCount` 0 and `overBudget` false are asserted after the last terminal.
```

14. **§4, the paragraph under its heading** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
In the first, the import from `../canvas/tileResidentSet` gains `planTileEviction`, and
```
New, the reviewer gate's D-1 with ADV-2026-12-16-42 item 3 entered:
```text
In the first, a new import line `import { planTileEviction } from "../canvas/tileResidentSet";` is added (the file has none), and
```

15. **§8, item 3, its first sentence** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
Any of the six tests is removed or changed beyond §4.2.
```
New, verbatim, byte-copied from the reviewer gate's D-2:
```text
Any of the six tests is removed or changed beyond §4.2; the F1 close-out describe's top comment and `makeCanvasNearCeiling`'s comment may be corrected to say that tests 2 and 6 now force `false` at round 2 and that test 5 has moved, and nothing else in them changes.
```

16. **§9, Operator, the row** (ADV-2026-12-16-38 item 5). Old, verbatim, once:
```text
The row: from a view whose status line carries the paused suffix, pan to an area the map has not shown.
```
New, verbatim, byte-copied from the reviewer gate's D-3:
```text
The row: from a view whose status line carries the paused suffix, pan or zoom in to an area the map has not shown whose view fits within the render budget (after its fill, the status line carries no over-budget sentence).
```

17. **§5, the run of the two files** (ADV-2026-12-16-38 item 5; the reviewer gate's S-2). In R1, R2 and R3 the run is `npx vitest run src/residency/candidateArmSession.test.ts src/residency/candidateArmSession.refusal.test.ts`, run in `frontends/shell`.

18. **§9, Operator** (ADV-2026-12-16-38 item 6). The walkthrough row is the custodian's and is committed outside the piece's four files.

19. **§7** (ADV-2026-12-16-38 item 7). §7 is not edited. This is the architect's estimate, made by reading at f765ab6ea4e25deab4cef923741c2a6ce59644d3 with nothing run, and counting E-4's comments and E-5's own canvas: about 330 lines of §7's count for `candidateArmSession.test.ts`, which is past that file's 300, and about 360 for the four files, which is within 400.

20. **§2.5** (ADV-2026-12-16-38 item 9). The reviewer gate read `release/v0.2` at 25ab5a28 and found the same order and the same skip there. That settles the question the architect gate left open at attempt 1. Nothing of this goes into that branch.

21. **§4.1, the comment spec of the seam test** (ADV-2026-12-16-42 item 1, the architect's point 1 as proposed). Old, verbatim, once:
```text
each with OBSERVED AT `<base>` and the message as printed
```
New:
```text
each with OBSERVED AT the fix's commit id (40-hex) and the message as printed
```
The red run on the base, R2, keeps the base in its own record.

22. **§9, the Watch line** (ADV-2026-12-16-42 item 4, the advisor's words). Old, verbatim, once:
```text
Watch: the paused sentence goes at the pan, and the new area's features draw with no second pan.
```
New, verbatim, byte-copied from the fence of ADV-2026-12-16-42 item 4:
```text
Watch: the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change.
```

*Appended by the custodian, 2026-12-16, under ADV-2026-12-16-42 item 6 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-42-e1-amendment-1-points-1-to-3-as-proposed-the-watch-line-the-advisors-append-then-the-form-gates.md`): the fence of `state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-1-architect.md` at 8251214db36980213c179c3609eb95b4478d8bff (its lines 6 to 156; 10121 bytes, sha256 4811f58549c31bbe9ae47f6c8559f1473e14ef2559ca5ae7b3a1aabba41fcfc4), with the advisor's items 1 to 4 entered by script: item 1 in item 10's New and as the added item 21 (§4.1's comment spec); item 2 in item 11's New; item 3 in item 14's New; item 4 as the added item 22 (§9's Watch line, byte-copied from the ruling's fence). Items 10, 11 and 14's New are therefore the reviewer gate's words with those items entered, not byte copies. Item 1's New checked by script against the fence of ADV-2026-12-16-38 item 2: 258 bytes, sha256 febfc75c26c8618da4a0a512e67bef6c996b4e5b3d4af0acbe19bcc994d44054. Every Old, items 21 and 22's with them, checked by script to occur once in the form before this append. The size (ADV-2026-12-16-42 item 5): §7 is not edited, and the overrun is recorded as its class. Next: the two form gates, attempt 2.*

### Amendment 2 (2026-12-17, under ADV-2026-12-17-02)

Post-result amendment (class 1), written after the two form gates' attempt 2 (both PASS WITH NOTES), whose findings are this round's results. Items 1 and 2 are corrections of record; item 3 also corrects the mutation procedure after a gate finding (class 4). No test, no prediction and no product line changes.

1. Amendment 1 is a post-result amendment (class 1), written after the two form gates' attempt 1, whose findings are that round's results; its items 1 to 3, 10 and 21 also correct mutation records after a gate finding (class 4). No text of Amendment 1 changes.

2. Amendment 1's sentence "Each New is byte-copied from the source named." does not hold for item 21, whose New is §4.1's Old with the span "OBSERVED AT the fix's commit id (40-hex)" from the architect's draft point 1 (ADV-2026-12-16-42 item 1) in place of "OBSERVED AT `<base>`", nor for items 10, 11 and 14, as the custodian's note under Amendment 1 says. Item 21's New is composed, not a byte copy.

3. Old, verbatim, once:
```text
The fix is committed before the first mutation is applied.
```
New:
```text
The fix and the test changes of §4 and §4.2b, all but the RECORDED MUTATION comments, are committed before the first mutation is applied; that commit is the fix's commit that each OBSERVED AT names.
```

*Appended by the custodian under ADV-2026-12-17-02 at main 39094322f234b048499aa1ed035f6ec711a982b1. The heading and first line are the ruling's fence, 366 bytes with its final newline. Item 1 is the reviewer's D-1 and item 3 the reviewer's D-2, from `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-reviewer-attempt-2.md`; item 2 is the architect's D-1 without its own heading, from `state/consults/gates/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-form-gate-architect-attempt-2.md`; each byte-copied with the quote marks removed, sha256 of the three texts 2e4c473ca62f9d1180ff0a6bd7bd02b609642a3b22ec20e70da3e805e896d7d7, b89ccf4afe8ffb5558ef3b733e7714ee6aadb2713faf5c8ef10de1616a0110a6, 4cdb56143d573274768a6414e9335fc7ca6a2ad89d007779804621ce1d50189c (Old and New joined by one newline). Item 3's Old checked by script to occur once in the form before this append.*

### Amendment 3 (2026-12-17, the architect's, under ADV-2026-12-17-13)

Entered under ADV-2026-12-17-13 items 3 and 5. The records and this form were read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035. The code was read at the worker's head fc3368beb388f2c33d2ffc8f4fad854f60a03642, which is two local commits over the base 9c918fcaeb76930d555980e45f62a2d43e191f26. Nothing was run, and every outcome below is a prediction. None of these words is the human's.

1. **A record (class 2): §5's prediction that `node scripts/plan/verify-mutation.mjs --base <base> --head HEAD` exits 0 did not hold at its first run (ADV-2026-12-17-13 item 3).** The worker made the run at its head fc3368beb388f2c33d2ffc8f4fad854f60a03642, with the tool as it stands at that head. The tool exited 1 with one MISS, test 6. The line for test 6, verbatim, byte-copied from the worker's second report (`state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report-second-start.md`, at main c9fe213e29b8c05d09d50f40f2aadd34d9729035). It is the whole line that begins `- MISS:`:
```text
- MISS: `frontends/shell/src/residency/candidateArmSession.test.ts` line 2447, js test "test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" (the second finding's pin)". Its last line is "verify:mutation FAIL — 1 of 5 new test(s) have no recorded mutation naming them." and rc=1.
```
- The span in double quotes after "Its last line is" is the report's copy of the tool's last line.
- The rest of the line is the worker's account of the tool's MISS line, not a byte copy of it. The tool prints that line with the path and the line number joined by a colon, then the kind and the name as JSON (`main` in `scripts/plan/verify-mutation.mjs`, read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035).
- The cause is the form's: §4.2 changes test 6's positive assertion, and §4.5 gave test 6 no mutation (ADV-2026-12-17-13 item 1).
- §5's prediction is not edited.
- The run is a pre-gate self-check of names, not an observation of a mutation (§4.5).

2. **M4, for test 6 (class 4).**
- **The change.** In `frontends/shell/src/residency/candidateArmSession.ts`, in `emitResidencyStatus`'s `if (overBudget)` branch, find the `settled` field of the `candidate-over-budget` event. Delete its first disjunct, `settled === "settled-partial" ||`, so that the field reads `settled === "settled-partial-failure" ? "partial" : undefined`. A `"settled-partial"` reading under the flag then sends that event with no `settled` value.
- **What stays:**
  - the field's `"settled-partial-failure"` arm;
  - the event's `kind`, `residentFeatureCount`, `viewportTotal` and `stalled`;
  - `standingWithinBudgetComplete = false` and the `return`;
  - the within-budget path;
  - `isFillComplete` and `currentSettledState`;
  - `handleViewportChange`, with E-1's block.

  M4 is applied over the worker's head as it stands, with the fix and both test files as changed (ADV-2026-12-17-13 item 5).
- **Why M4 is not the second finding's own change.**
  - Under the flag, `isFillComplete` returns false at its `manager.overBudget` check, before its loop over `lastCoveringTileKeys`.
  - The over-budget branch never sends `settled: "complete"`.
  - So, by reading, reverting F1 (`covering` rebuilt from `outcome.issued`, `outcome.queued` and `outcome.alreadyResident`) leaves test 6, as changed, green. Test 2 still pins F1 through its covering assertion.
  - M4 breaks test 6's positive assertion instead (ADV-2026-12-17-13 item 3).
- **Test 6, predicted.**
  - Its round-2 plan runs under the flag, because the stub reads `false`.
  - "A" is skipped, `trackedTileCount` is 0, and the plan has cleared `failedCoveringTerminals`, so `currentSettledState()` reads `"settled-partial"`.
  - The one event after `mockClear()` is `candidate-over-budget` with `residentFeatureCount: 7` and `viewportTotal: null`, and with `stalled` and `settled` undefined.
  - `not.toHaveBeenCalledWith(expect.objectContaining({ settled: "complete" }))` passes.
  - Test 6 fails at its positive `toHaveBeenCalledWith({ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal: null, settled: "partial" })`. The one call received carries no `settled` value.
- **Five more tests predicted to fail with it** (names as at fc3368beb388f2c33d2ffc8f4fad854f60a03642):
  - In `candidateArmSession.test.ts`, each with `settled` undefined received:
    - "a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget", at its `toHaveBeenCalledWith` carrying `settled: "partial"`;
    - "the reopening case: not settled while over-budget with a partial covering tile + queued work; still not settled through the headroom-gated reopen; settled and classified settled-partial only once everything terminates", at CHECKPOINT 3's `toHaveBeenCalledWith`;
    - "M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- not settled, the suffix absent; settles honestly once the untiled stream reaches its own terminal", at its `toHaveBeenLastCalledWith` after `completeUntiledLook()`.
  - In `candidateArmSession.refusal.test.ts`, each with the over-budget sentence alone received:
    - "SR-C: control: 0:2 refused twice before the budget fills; the view settles over budget, and the bar does not name the refusal", at ``expect(p.text()).toBe(`${OVER_BUDGET}${SETTLED_SUFFIX}`)``;
    - "SR-C2: the over-budget batch before 0:2's refusal: the tile is dropped, not queued, and the view settles", at the same assertion.
  - Every other test of the two files passes, among them test 2, test 5, the seam test, the F7 test, the first-look test and SR-A3.
- **Any other result is recorded by name and is not a stop,** as §4.5 has it for M2. That covers a further failure, or one of the five passing.
  - The reason: M4 changes the one mapping that every over-budget settled-partial reading passes through, and the five are that mapping's existing pins. How they fare bears on neither the fix nor test 6.
  - If test 6 does not fail as predicted, the work stops (ADV-2026-12-17-13 item 5).
- **The restore,** as Amendment 1 item 8 has it for the others: after M4, `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. This is checked before test 6's comment is added. The gate checks the same at the head it reads. The run is §5's run of the two files (Amendment 1 item 17).
- The reviewer's gate repeats M4 (ADV-2026-12-17-13 item 4).

3. **Test 6's comment** (ADV-2026-12-17-13 items 3 and 5). In `candidateArmSession.test.ts`, the comment above test 6's `it(` keeps its line `// Pre-committed unit test 6 -- the second finding's own pin.` first. It gains two lines after that line, so that it ends on the line directly above the `it(`, as the comments of the seam test, the F7 test, the first-look test and test 5 do:
```text
  // Pre-committed unit test 6 -- the second finding's own pin.
  // RECORDED MUTATION M4: in `emitResidencyStatus`'s over-budget branch, delete `settled === "settled-partial" ||` from the `settled` field.
  // OBSERVED AT <head>: <message>. Reverted after observing.
```
- `<head>` is the 40-hex id of the head that M4 is applied over. At this reading it is fc3368beb388f2c33d2ffc8f4fad854f60a03642 (ADV-2026-12-17-13 item 5). It is not the fix's commit that Amendment 2 item 3 names for the other OBSERVED AT lines.
- `<message>` is the first line of test 6's failure as vitest printed it, as the other comments carry theirs. The run's other failures go to the worker's report by name, not into this line. That keeps the word MUTATION within the 500 characters on either side of the test's name that `hasMutationMention` reads (`scripts/plan/verify-mutation.mjs`, read at main c9fe213e29b8c05d09d50f40f2aadd34d9729035).
- The observed line is the comment's last line. The comment is committed as a commit of its own, after the restore check (ADV-2026-12-17-13 item 5).

*Appended by the custodian, 2026-12-17, under ADV-2026-12-17-13 item 4 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-13-e-1s-second-stop-the-forms-test-6-gets-a-mutation-observed-amendment-3-by-the-architect-then-a-third-start-once.md`): the fence of `state/drafts/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-3-architect.md`, filed in the same records commit (its lines 4 to 63; 8099 bytes with its final newline, sha256 5f2ba6400a0ef8884c649ce0d7c3e800fe75f6ee22835890d3fa41cafd0b0dc3), byte for byte. Its one `- MISS:` line was checked by script to occur once, as a whole line, in the worker's second report (`state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report-second-start.md`) at main 26ae2595df3eb2a41e88d24dc60ba5737de3b3bd. The report's two points outside the fence, on §8 item 3 and on test 6's comment in the test file, go to the advisor. Next: the third start (ADV-2026-12-17-13 item 5).*

### Amendment 4 (2026-12-17, the architect's, under ADV-2026-12-17-16)

Entered under ADV-2026-12-17-16 item 3. The records and this form were read at main 0bff32261fa55f03721b6b82cb8cd92a15e9267f. The code was read in the worker's tree at its head fc3368beb388f2c33d2ffc8f4fad854f60a03642 (base 9c918fcaeb76930d555980e45f62a2d43e191f26). Nothing was run, and every outcome below is a prediction. None of these words is the human's.

1. **Test 6's body comment (class 3, a correction of test text).**
- **The superseded span:** lines 2460-2467 of `frontends/shell/src/residency/candidateArmSession.test.ts` at `fc3368beb388f2c33d2ffc8f4fad854f60a03642`. This is the paragraph inside test 6's body that begins "WITHOUT F1". It is named in words, with no hash, because the commit is not on main (the template's Round 25 additions, round 25 item 2 (d)). The PR body names this row and asks for a merge that keeps the commit reachable from main, not a squash. After the merge, the hash pin follows on main as an appended class-3 row.
- **Old, verbatim.** Byte-copied from a Read of that file in the worker's tree at fc3368be. It occurs once in the file (a multiline search for the whole span gave 1 match, and "WITHOUT F1" gave 1 match):
```text
      // WITHOUT F1 (the pre-fix pseudo-covering derivation, `[...issued, ...queued,
      // ...alreadyResident]`): "A" falls out of ALL THREE arrays this round (dropped, never tracked),
      // so `lastCoveringTileKeys` would have been EMPTY -- `isFillComplete()`'s own per-tile loop
      // iterates zero times and trivially returns `true`, `settledState` reads `"settled-complete"`,
      // and `emitResidencyStatus` would have dispatched `settled: "complete"` over a tile that was
      // never even requested this round (entry 44's own second finding, ADR-028 Amendment 2 reopen
      // condition (2)). WITH F1, `outcome.covering` still names "A", so `isFillComplete()` correctly
      // reads `false` and this can never happen.
```
- **New** (the architect's words). It replaces the Old in place, between the `await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);` and the first `expect`:
```text
      // Round 2 runs under the over-budget flag: `applyTileViewportContext` is stubbed `false` once, so
      // `handleViewportChange`'s `manager.setOverBudget(!fits, ...)` keeps `manager.overBudget` true and
      // E-1's re-plan (`plannedUnderFlag && fits`) does not run; "A" is dropped in `onCameraChange`'s
      // candidate loop for lack of headroom, and nothing is tracked. `isFillComplete()` returns `false`
      // at its `manager.overBudget` check, before its loop over `lastCoveringTileKeys`, so `settledState`
      // reads `"settled-partial"` and `emitResidencyStatus`'s over-budget branch sends `settled: "partial"`.
      // The test asserts that no event carries `settled: "complete"` and that `candidate-over-budget`
      // arrives with `settled: "partial"`. Its recorded mutation is M4, in the comment above this test.
      // It does not pin F1 (`outcome.covering`): <pin> does, and M5 is recorded there.
```
- `<pin>` is a placeholder. The worker fills it from M5's run (ADV-2026-12-17-16 item 4) with the name, in double quotes, of the test M5 failed at its covering assertion. At this reading that is predicted to be test 2. The reason is that ADV-2026-12-17-16 item 3 has these words name the test that pins F1 only as item 4's run shows it. If the run does not go as item 2 below predicts, the work stops before the words are written.

2. **M5, the revert of F1 (class 4).**
- **The change.** In `frontends/shell/src/residency/candidateArmSession.ts`, in `handleViewportChange`, the statement `const covering = outcome.covering;` becomes `const covering = [...outcome.issued, ...outcome.queued, ...outcome.alreadyResident];`. That is the earlier derivation, as F1's own comment above it names it.
- **What stays:**
  - F1's comment;
  - `lastCoveringTileKeys = new Set(covering);` and `lastCoveringTruncated`;
  - `extraProtectedKeys` and `viewportMembership`;
  - the `applyTileViewportContext(covering, ...)` call and `fits`;
  - `manager.setOverBudget(!fits, ...)`;
  - E-1's block (`plannedUnderFlag && fits`);
  - `isFillComplete`;
  - `emitResidencyStatus`;
  - `TileViewportStreamManager.onCameraChange` and its `covering` field.
- M5 is applied over the worker's head as it stands, after M4 and M4's restore (ADV-2026-12-17-16 item 4).
- **The predicted failure: test 2,** at `expect(coveringPassed).toContain(tileA);`, with `[]` received.
  - Round 2 runs under the flag with no headroom, so "A" is dropped by the skip line.
  - It is in none of `issued`, `queued` and `alreadyResident`.
- **Five more tests predicted to fail with it,** all in `candidateArmSession.test.ts` (names as at fc3368be):
  - "plan1 issues A+B; A completes untrimmed; plan2 (same covering set) reads A alreadyResident and skips B as already-tracked; relinquish cancels B (trackedTileCount -> 0) -- isFillComplete stays false until a fresh plan runs, then completeness can be earned again". It fails at `expect(covering2).toEqual(expect.arrayContaining([tileA, tileB]));`, with `[tileA]` received. B is skipped as tracked.
  - "plan1 issues A+B; B completes untrimmed; plan2 (same covering set) reads B alreadyResident and skips A as already-tracked; A then terminates ProducerFailed (trackedTileCount -> 0) -- NO candidate-within-budget emission, no settled field anywhere, isFillComplete() false; a fresh plan re-admits A, it completes -- settled-complete re-earned". It fails at the same assertion, with `[tileB]` received.
  - "test 5: within budget, settled, incomplete (truncated covering set), no failure -- EXACTLY ONE candidate-within-budget event, settled: \"partial\", never \"complete\", never silence". It fails at "the cover passes the plan's capacity", with 515 received against a bound of more than 515. The capacity cut leaves `MAX_IN_FLIGHT_TILE_STREAMS` issued plus `MAX_QUEUED_TILES` queued.
  - "E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change". It fails at "every tile of the new view is tracked", with 4 received against 0. The pan's first plan drops all four tiles, so `covering2` is `[]`, and E-1's re-plan then tracks four.
  - "E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change". It fails at the same assertion, with the same values.
- Every other test of the two files passes, test 6 among them, and every test of `candidateArmSession.refusal.test.ts`.
- **What is a stop.** The work stops (ADV-2026-12-17-16 item 4) if test 2 does not fail at its `toContain(tileA)`, or if test 6 fails. Test 6 failing would make item 1's words untrue.
- **What is not a stop.** Any other difference from the five is recorded by name in the worker's report: a further failure, or one of the five passing. The reason is that the five are F1's existing pins or readers of the covering argument. How they fare bears on neither the fix nor test 6.
- **The restore,** as Amendment 1 item 8 has it for the others: after M5, `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` exits 0. This is checked before the commit of ADV-2026-12-17-16 item 4. The gate checks the same at the head it reads. The run is §5's run of the two files (Amendment 1 item 17).
- **The record.** It goes in test 2's comment in `candidateArmSession.test.ts`. That comment keeps its line `// Pre-committed unit test 2 -- THE ENTRY-44 PIN.` first and gains two lines after it, ending directly above test 2's `it(`:
```text
  // Pre-committed unit test 2 -- THE ENTRY-44 PIN.
  // RECORDED MUTATION M5: in `handleViewportChange`, revert F1: `const covering = outcome.covering;` becomes `const covering = [...outcome.issued, ...outcome.queued, ...outcome.alreadyResident];`.
  // OBSERVED AT <head>: <message>. Reverted after observing.
```
  - `<head>` is the 40-hex id of the head M5 is applied over. At this reading it is fc3368beb388f2c33d2ffc8f4fad854f60a03642, the same head as M4's. It is not the fix's commit that Amendment 2 item 3 names for the other OBSERVED AT lines.
  - `<message>` is the first line of test 2's failure as vitest printed it. The run's other failures go to the worker's report by name, not into this line, as Amendment 3 item 3 has it for M4's line.

3. **§8 item 3**, as Amendment 1 item 15 has it, reads these comment lines as within §4.2 and not as a change beyond it: test 6's two lines above its `it(` (Amendment 3 item 3), test 6's new body words (item 1 above), and test 2's two M5 lines (item 2 above).

4. **The gate repeats M4 and M5,** each with its restore check, beside R2, R3, M1, the F-1 control and M3. Those five are what §5's "The gate repeats" line and §9's Reviewer item list.

*Appended by the custodian, 2026-12-17, under ADV-2026-12-17-19 item 1 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-19-e-1s-amendment-4-appended-as-drafted-the-name-stands-a-mutation-as-predicted-the-third-start-once.md`): the fence of the architect's draft, byte for byte, state/drafts/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-amendment-4-architect.md:4-72 @ f48e1640e269f54849c6029fa2092710e5b1cf9e sha256:6d4950fc47c6f40b5e926606f8df6becc8819c992913fa5381adc30d042c0138 (8876 bytes with its final newline), with its sentence on the pull request's body. The draft's two points outside the fence are ruled in ADV-2026-12-17-19 items 2 and 3: the name of test 6 stands; a mutation goes as predicted when its named test fails at the named assertion and, for M5, test 6 passes, and any other difference is recorded by the test's name with the first line of its failure, or passed, and each build gate says in one line whether it bears on the piece. The placeholder is filled by the worker with the name of the test M5's run fails as predicted, and nothing else (item 4). Next: the third start, once (ADV-2026-12-17-16 item 4).*

### Amendment 5 (2026-12-17, the build gates at bc795b70, under ADV-2026-12-17-24)

A post-result amendment: the build gates at bc795b70afef4eae089a8b88272694ee0434bf0b have run. It is appended by the custodian's script before the commit it governs, and composed by the custodian from ADV-2026-12-17-24 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-24-e-1s-clause-taken-a-reissues-untiled-first-look-four-examples-amendment-5-one-commit-by-a-fresh-worker-the-reviewer-reads-again.md`). None of its words is the human's.

1. **The clause of §2.2's new line.** Old, once in the line: `while an Apply's, Clear's or refill's first look is still streaming`. New: `while a reissue's untiled first look is still streaming (an Apply, a Clear, the Colour-by refill and the recovery offer's Recover can each start one)`. The line whole becomes the fence of ADV-2026-12-17-24 item 2, 900 bytes without a final newline, sha256 2f0c28743f5b378d5ce6cb1d9c8161b8a4883238da69b9e7f461d9f4c5de08cc, in place of the 818-byte line (sha256 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697); no other line changes. The reason: `handleRecovered` reaches `reissueUnrestricted` on the open session too, so the three ways the clause named were not all of them.
2. **F13's parenthesis.** Where F13 names an Apply, a Clear and the Colour-by refill, the names are read as examples and not as all of them, for the same reason.
3. **The class 8 row,** in the architect's words under D1 of its build gate (`state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-architect.md`), copied by script: Class 8 (budget overrun, §7 not edited): at bc795b70afef4eae089a8b88272694ee0434bf0b, by `git diff --numstat 9c918fcaeb76930d555980e45f62a2d43e191f26 bc795b70afef4eae089a8b88272694ee0434bf0b`, `frontends/shell/src/residency/candidateArmSession.test.ts` is 233 added and 75 removed, 308 against §7's 300; the four files are 335, within 362 and under 400.

   The commit that carries item 1 replaces one line already counted, so these figures are the head's too.

### Amendment 6 (2026-12-17, the custodian's, after the merge of PR 435 by merge commit 631693f7): the hash pin of Amendment 4 item 1's superseded span

Class 3, under round 25 item 2 (d), discharging Amendment 4 item 1's last sentence. `fc3368beb388f2c33d2ffc8f4fad854f60a03642` is reachable from main through the merge commit `631693f7cb646574565695faaa4299a8011f4598` (a merge commit, not a squash). The pin: `frontends/shell/src/residency/candidateArmSession.test.ts:2460-2467 @ fc3368beb388f2c33d2ffc8f4fad854f60a03642 sha256:75cb7665519082f40fcba64c064cd998ce12a1f15ba548250022789eefd11874`. Those eight lines are byte equal to Amendment 4 item 1's Old, checked by script.
