// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * Viewport-residency cut P4 (decisions 24(a)/(b), resolved by the human): rider 1's persistent
 * `.residency-status` indicator (`App.tsx`'s `"status.residency"` status-bar item), extracted to its own
 * module so `residency/candidateArmSession.ts` can construct the SAME transition events `App.tsx`
 * reduces through `nextResidencyStatus` -- one state machine, arm-aware -- without a circular import
 * back into `App.tsx` itself. `App.tsx` re-exports everything here, so every existing
 * `import { ... } from "./App"` call site (`App.test.ts` included) keeps working unchanged.
 *
 * **Baseline's own `"baseline-ceiling"` variant and its rendered wording are UNTOUCHED by this
 * piece** (decisions 24(a)/(b)'s own text: "Baseline arm's wording is UNTOUCHED") -- only its
 * wrapping (a `kind` discriminant, needed once this became a union of three shapes) moved, never the
 * string `residencyStatusText` produces for it.
 *
 * **The two `"candidate-*"` variants are this piece's own contribution** -- the declared-partial-view
 * contract the human's decisions made real: over-budget is no longer an error-shaped refusal
 * (`.canvas-refusal`, baseline-only -- see `candidateArmSession.ts`'s own doc comment on why that
 * banner is structurally unreachable from candidate-arm ingest), it is this persistent status showing
 * what IS resident and why the rest is not.
 */

import type { UnplacedFacts } from "./unplacedRows";

/** `residencyStatusText` below is the ONE place that renders any of these to a string -- amend
 * wording there only, never at a JSX call site, so `App.tsx`'s own render stays a one-line lookup. */
export type ResidencyStatus =
  | { kind: "baseline-ceiling"; residentFeatureCount: number; datasetRowCount: string }
  /** Candidate arm, within budget: the viewport's own covering tile set is fully resident, nothing
   * evicted/trimmed to make room for it right now.
   *
   * Item B (residency-debt cut 1b): `settled` is `"complete"` exactly when `candidateArmSession.ts`'s
   * own `emitResidencyStatus` gates this event on `settledState(...) === "settled-complete"` (never
   * merely `isFillComplete()` alone any more -- see that call site's own doc comment for the
   * `pendingViewportChange` gap this closes, BS5: "never declared while `trackedTileCount > 0` or a
   * re-plan is pending").
   *
   * Nit (reviewer gate, residency-debt cut 1b): this field carries no information a caller could not
   * already derive (`candidate-within-budget` firing AT ALL already implies `settledState(...) ===
   * "settled-complete"` -- see the gate on `emitResidencyStatus` above) -- kept anyway, deliberately, for
   * SYMMETRY with `candidate-over-budget`'s own `settled?: "partial"` (below), where the field DOES carry
   * information (an over-budget event fires whether or not it is settled): one consistent shape, `status
   * .settled === "complete"`/`"partial"`, either kind can be checked the same way without a caller needing
   * to know which variant is the informationless one.
   *
   * Piece 2(ii) (residency-debt cut 1b, entry 36): `settled` widens to `"partial-failure"` -- the
   * typed-partiality reading for a fill that genuinely settled (nothing tracked, no pending re-plan,
   * the untiled stream at its own terminal) but where a covering-tile terminal since the last plan
   * failed (`settledState`'s own `hasCoveringFailure` input, `candidateArmSession.ts`'s
   * `failedCoveringTerminals`) -- REPLACES B1's silent "nothing emitted" reading for exactly that
   * case: never `"complete"` (BS6: no completeness claim over a set a stream failed for), and never
   * silent either (entry 36's own ruling: "silence and staleness never represent state").
   *
   * Close-out fix piece F2 (entry 43, ADR-010 rule 5): `settled` widens again, to also carry
   * `"partial"` -- the settled-but-not-complete, no-failure reading (a truncated covering set, or a
   * covering tile that never completed) that used to be a SILENT fall-through in
   * `candidateArmSession.ts`'s own `emitResidencyStatus` ("deliberately left silent, same as
   * `isFillComplete() === false` always has been" -- that function's own prior doc comment, before
   * this piece). Entry 43's own finding: that silence contradicts entry 36's own ruling above
   * ("silence and staleness never represent state") -- reachable on an ordinary zoom-to-layer whose
   * covering set truncates beyond `MAX_QUEUED_TILES`, with no operator-visible status at all. */
  | { kind: "candidate-within-budget"; residentFeatureCount: number; settled?: "complete" | "partial" | "partial-failure"; unplaced?: UnplacedFacts }
  /** Candidate arm, over budget: `residentFeatureCount` is what IS resident and drawn.
   * `viewportTotal` is an HONEST total feature count for the current viewport if one is EVER known --
   * today, never: the candidate arm has no wire mechanism that reports an undelivered tile's own
   * feature count (`candidateArmSession.ts`'s own `emitResidencyStatus` doc comment has the full
   * account), so this is always `null` in the current implementation. NEVER an estimate or
   * extrapolation (docs/08: no invented numbers) -- `residencyStatusText` degrades the wording when
   * `null` rather than guessing a figure. The field exists (rather than being omitted entirely) so a
   * future honest per-viewport total, if one is ever added on the wire, has somewhere to land without
   * a second status shape.
   *
   * Item A (residency-debt cut 1b, BS3): `stalled` is `true` only -- never `false` -- when
   * `fillActivity` below reads `"stalled"` (the held queue is provably frozen until the next camera
   * change); omitted entirely otherwise (`"filling"`/`"idle"`), the same "absent property, not an
   * explicit `false`" idiom `TilePlanOutcome.coveringTruncated` already established in this codebase,
   * so every pre-existing `toEqual({kind:"candidate-over-budget", ...})` assertion that predates this
   * field keeps matching (`toEqual` treats an absent property and an explicit `undefined` as
   * equivalent).
   *
   * Item B: `settled` is `"partial"` when `settledState(...)` reads `"settled-partial"` or
   * `"settled-partial-failure"`, paired with `overBudget === true`, or with a cut of the unplaced rows by the render budget while the latch is down, at this event's own emission site (`isFillComplete()`
   * reads `false` unconditionally while `manager.overBudget` is `true`, so a settled-but-not-complete
   * reading over an over-budget covering set is exactly this classification, never the within-budget
   * one; the cut of the unplaced rows is said only once the map is at rest, whichever settled
   * reading `settledState(...)` then gives, and always as `"partial"`, since rows of that request
   * were left out). Structurally mutually exclusive with `stalled` -- `stalled` requires
   * `queuedCount > 0`, which
   * requires `trackedTileCount > 0`, which the settled predicate excludes by construction (BS5). */
  | { kind: "candidate-over-budget"; residentFeatureCount: number; viewportTotal: number | null; stalled?: true; settled?: "partial"; unplaced?: UnplacedFacts }
  /** Item A (decisions 32a/33b): the scoped-relief lever fired -- queued/mid-mint tiles were dropped
   * and every in-flight one was cancelled, but the resident view itself (`residentFeatureCount`) is
   * retained untouched. 32a's own rider, binding on `residencyStatusText` below: this NEVER reads as
   * complete -- a user-stopped fill is not a finished one, regardless of how close `residentFeatureCount`
   * happens to sit to whatever the full covering set would have delivered (BS6: no completeness claim
   * over a partial set).
   *
   * **M1 (reviewer gate, residency-debt cut 1b) -- `untiledStreamStillRunning`, entry 35 RULED
   * 2026-09-05.** Entry 32 ruled Cancel repoints to the scoped relief of THE TILE FILL; entry 35 later
   * ruled the untiled first-look/reissue stream (`candidateArmSession.ts`'s own `untiledStreamHandle`)
   * INTO scope too, but only conditionally: `relinquishFill` now cancels it as well whenever a grid
   * frame already exists (no anchor hazard once the frame is frozen), leaving only the frameless
   * bootstrap window uncancellable (the ruling's own "no at bootstrap"). This field is therefore `true`
   * only in that narrower, frameless window now (omitted otherwise, the same "absent, never explicit
   * `false`" idiom `TilePlanOutcome.coveringTruncated`/this file's own `stalled` field already use) --
   * `candidateArmSession.ts`'s own `relinquishFill` doc comment has the full trace of why no OTHER
   * window can reach this field any more. `residencyStatusText` renders the honest alternative
   * (reworded per the ruling's own string-3 follow-on) whenever it does.
   *
   * Item B: deliberately carries NO `settled` field of its own -- `relinquishFill` (`candidateArmSession
   * .ts`) resets its session's own `hasPlanned` latch to `false`, so `settledState`'s own `isSettled`
   * check reads `false` unconditionally the instant this status fires, and stays that way until a NEW
   * camera-change plan runs. A relinquished fill is therefore never "settled" by construction -- there
   * is no settled classification for this event to carry. */
  | { kind: "candidate-relinquished"; residentFeatureCount: number; untiledStreamStillRunning?: true }
  /** The stream-refusal piece S1 (§2.3): the first look failed before any plan, either with no grid frame, or with one and no row of its own.
   * `frame` says whether a grid frame exists, so whether a pan can plan tiles. `refused`: or a current look was refused for want of a connection before any plan, and the next settled pan or zoom asks again, with a frame or without one. */
  | { kind: "candidate-first-look-failed"; frame: boolean; refused?: true };

/**
 * Every input this state machine accepts, arm-aware. `"ceiling-refusal"` is baseline-only (never
 * constructed by candidate-arm code); `"candidate-within-budget"`/`"candidate-over-budget"` are
 * candidate-only (never constructed by baseline code, which has no notion of tile budgets).
 * `"delivery-complete"`/`"dataset-changed"`/`"query-issued"` are shared -- both arms clear the status
 * on any of the three, exactly rider 1's own declared transitions plus its later `"query-issued"`
 * refinement (DECISIONS-PENDING.md entry 1). Piece 2(i) (residency-debt cut 1b, entry 36) adds a
 * FOURTH clearing member, `"candidate-fill-progress"` -- see its own doc comment below.
 */
export type ResidencyStatusEvent =
  | { kind: "ceiling-refusal"; residentFeatureCount: number; datasetRowCount: string }
  | { kind: "delivery-complete" }
  | { kind: "dataset-changed" }
  | { kind: "query-issued" }
  /** Piece 2(i) (residency-debt cut 1b, entry 36 rule (i)): a clearing-class event the candidate arm
   * emits whenever it has just learned that a prior complete-looking reading (C-1, "Showing all features
   * in view. N features loaded, including any outside the view.") no longer holds, so that reading is never left standing by inertia (the twice-convicted
   * "Showing all N" class, BS6) -- `candidateArmSession.ts`'s own `emitResidencyStatus` fires this
   * exactly once, right before falling silent, whenever the covering set just stopped reading
   * complete after having read complete before. Also fired once by `handleViewportChange` when a
   * genuinely fresh plan follows a `candidate-relinquished` status, or a move with no tile frame follows one with `untiledStreamStillRunning` (entry 35's own sticky-clear rule,
   * below), so a NEW plan can supersede a standing relinquished reading. And by `onViewportChanged`, when a reported view reaches ground not known to be whole while the complete sentence stands. Reduces to `null`
   * (`nextResidencyStatus` below), the same shared clearing mechanism the three events above already
   * are -- a fourth member of that family, not a second parallel signal. */
  | { kind: "candidate-fill-progress" }
  // Close-out fix piece F2 (entry 43): `settled` widens to also carry `"partial"` -- see the
  // identical widening on `ResidencyStatus`'s own `"candidate-within-budget"` variant (above) for
  // the full account; this event shape mirrors it exactly.
  | { kind: "candidate-within-budget"; residentFeatureCount: number; settled?: "complete" | "partial" | "partial-failure"; unplaced?: UnplacedFacts }
  | { kind: "candidate-over-budget"; residentFeatureCount: number; viewportTotal: number | null; stalled?: true; settled?: "partial"; unplaced?: UnplacedFacts }
  /** Item A (decisions 32a/33b): fired once, synchronously, from `candidateArmSession.ts`'s own
   * `relinquishFill()` -- never derived from `nextResidencyStatus`'s other transitions, so it can
   * never be confused with the ordinary within/over-budget machinery this state machine already runs.
   * M1: `untiledStreamStillRunning` mirrors the `ResidencyStatus` field of the same name above --
   * see that doc comment for the full account. */
  | { kind: "candidate-relinquished"; residentFeatureCount: number; untiledStreamStillRunning?: true }
  /** The stream-refusal piece S1 (§2.2 (b) branch 3): emitted by `candidateArmSession.ts`'s untiled
   * sink and, with `refused`, by its `endRefusedLook`. Not under the sticky relinquished refusal below, which names only the two budget events. */
  | { kind: "candidate-first-look-failed"; frame: boolean; refused?: true };

/**
 * The status-indicator state machine itself -- pure, outside React state updates, for the same
 * testability reason `admitAndResetStaleUiState` (`App.tsx`) is: `App.test.ts` asserts every
 * transition here directly, without a DOM/WebGL harness this package does not carry.
 *
 * Dismissing the `.canvas-refusal` banner is deliberately NOT a transition here (baseline, unchanged
 * from before this piece) -- rider 1, the human's words: "dismiss hides the banner, never the status
 * indicator".
 *
 * **Piece 1 (residency-debt cut 1b, entry 35 -- "sticky per entry-1"): the `current` parameter and its
 * one refusal rule.** A standing `"candidate-relinquished"` status must persist until a
 * query-issued-class transition clears it -- it is NEVER silently replaced by a later batch-driven
 * `"candidate-within-budget"`/`"candidate-over-budget"` reading (the concrete, reachable case: the
 * frameless bootstrap window's own untiled stream, left deliberately uncancelled, later reports
 * over-budget on its own batch, and `emitResidencyStatus`'s over-budget branch emits unconditionally
 * -- `candidateArmSession.ts`'s own doc comment on `relinquishFill` has the full trace). `current`
 * defaults to `null` so every pre-existing call site/test that never threads a prior status through
 * keeps behaving exactly as before (the refusal can only ever fire when a caller actually supplies a
 * `"candidate-relinquished"` `current`, which none of them did before this piece). A NEW plan, a move with no tile frame (after an `untiledStreamStillRunning` one), or
 * dataset/filter change clears the sticky status honestly -- through one of the clearing-class events
 * themselves (`"query-issued"`/`"dataset-changed"`/`"delivery-complete"`/`"candidate-fill-progress"`)
 * or another relinquish, never by simply letting the next over/within-budget reading overwrite it in
 * place (`candidateArmSession.ts`'s own `relinquishFill`/`handleViewportChange` wiring fires the
 * clearing event at exactly that moment).
 */
export function nextResidencyStatus(event: ResidencyStatusEvent, current: ResidencyStatus | null = null): ResidencyStatus | null {
  if (
    current?.kind === "candidate-relinquished" &&
    (event.kind === "candidate-within-budget" || event.kind === "candidate-over-budget")
  ) {
    return current; // sticky: refuse the overwrite -- neither a clearing class nor another relinquish
  }
  switch (event.kind) {
    case "ceiling-refusal":
      return { kind: "baseline-ceiling", residentFeatureCount: event.residentFeatureCount, datasetRowCount: event.datasetRowCount };
    case "candidate-within-budget":
      return { kind: "candidate-within-budget", residentFeatureCount: event.residentFeatureCount, settled: event.settled, unplaced: event.unplaced };
    case "candidate-over-budget":
      return {
        kind: "candidate-over-budget",
        residentFeatureCount: event.residentFeatureCount,
        viewportTotal: event.viewportTotal,
        stalled: event.stalled,
        settled: event.settled,
        unplaced: event.unplaced,
      };
    case "candidate-relinquished":
      return {
        kind: "candidate-relinquished",
        residentFeatureCount: event.residentFeatureCount,
        untiledStreamStillRunning: event.untiledStreamStillRunning,
      };
    case "candidate-first-look-failed":
      return { kind: "candidate-first-look-failed", frame: event.frame, refused: event.refused };
    case "delivery-complete":
    case "dataset-changed":
    case "query-issued":
    case "candidate-fill-progress":
      return null;
  }
}

/** Item A (residency-debt cut 1b), BS3: exactly the inputs the block-on-sight condition names --
 * `overBudget`/`queuedCount`/`inFlightCount`/`hasHeadroom`, nothing else (no producer scan-progress,
 * no new SKP field). Pure -- no timer, no manager/canvas reference -- so it is unit-testable directly
 * against these four inputs, per the pre-committed test case 3 (Item A's own, RESIDENCY-DEBT-1B.md).
 *
 * `"stalled"`: `queuedCount > 0 && overBudget && !hasHeadroom` -- the held queue is provably frozen:
 * `TileViewportStreamManager.drainQueueIfRoom` refuses to mint while `overBudget` is set regardless of
 * how many slots free up, and `hasHeadroom` being `false` means the SAME manager's own over-budget
 * drain-stop exception (`onCameraChange`'s own `headroomDespiteOverBudget`) cannot let a new candidate
 * through on the next camera change either -- nothing this session itself does moves it, only an
 * externally-driven camera change (which recomputes `overBudget` from scratch) can.
 *
 * `"filling"`: not stalled, and at least one stream is genuinely in flight -- real, currently-running
 * work, whether or not the viewport happens to be over budget right now.
 *
 * `"idle"`: neither -- nothing queued behind a frozen gate, nothing in flight either (e.g. between
 * plans, or once a round has fully drained/completed). Never surfaced as its own status text (Item A's
 * own scope is the HELD QUEUE; an idle read is simply "nothing to report" here, same as
 * `emitResidencyStatus`'s pre-existing "absence is honest" branch for a mid-fill, under-budget state
 * this predicate does not change). */
export interface FillActivityInputs {
  queuedCount: number;
  overBudget: boolean;
  hasHeadroom: boolean;
  inFlightCount: number;
}

export type FillActivity = "filling" | "stalled" | "idle";

export function fillActivity(input: FillActivityInputs): FillActivity {
  if (input.queuedCount > 0 && input.overBudget && !input.hasHeadroom) return "stalled";
  if (input.inFlightCount > 0) return "filling";
  return "idle";
}

/**
 * Item B (residency-debt cut 1b, RESIDENCY-DEBT-1B.md, ADR-028 Amendment 1 + principle 8): the
 * settled-partial signal's own pure predicate, a "modest generalization of an existing pure function"
 * (`candidateArmSession.ts`'s own `isFillComplete`) -- never a second copy of ITS loop (the covering-
 * tile-by-covering-tile completeness check stays exactly where it is; this function only classifies
 * ON TOP of that single boolean).
 *
 * The predicate, originally preregistered (RESIDENCY-DEBT-1B.md, Item B section) as:
 * `isSettled = hasPlanned && !pendingViewportChange && manager.trackedTileCount === 0`.
 * Classification (only meaningful once settled): `"settled-complete"` is exactly today's
 * `isFillComplete()`; `"settled-partial"` is `isSettled && !isFillComplete()` -- derived, never a
 * second copy of what makes a covering set incomplete (over budget, a truncated covering set, or some
 * covering tile itself partial/missing -- `isFillComplete()`'s own doc comment enumerates these; this
 * function does not re-enumerate them, it only asks whether that single boolean agrees).
 *
 * **M1 (reviewer gate, residency-debt cut 1b) -- the input list widened by one, per the preregistration's
 * own "Item B input-list amendment" (dated 2026-09-05).** The reviewer found the ORIGINAL three-input predicate
 * above insufficient to satisfy this file's own BS5/BS6: the untiled first-look/reissue stream is exempt
 * from `manager.trackedTileCount` (`candidateArmSession.ts`'s own `ingestAndMaybeEstablishFrame`/
 * `issueUntiledQuery` doc comments), so in a filter-reissue window the ORIGINAL predicate could read
 * settled -- and the status claim "filling has stopped"/"Showing all N" -- while that stream keeps
 * delivering batches into the same view. `untiledStreamRunning` (below) closes that gap: the CURRENT
 * predicate is `isSettled = hasPlanned && !pendingViewportChange && trackedTileCount === 0 &&
 * !untiledStreamRunning`, forcing `"not-settled"` unconditionally while that stream is still open,
 * exactly like the other two negative preconditions below.
 *
 * BS5 (quoted): "never declared while `trackedTileCount > 0` or a re-plan is pending" -- each of
 * `input.trackedTileCount > 0`, `input.pendingViewportChange`, and (M1) `input.untiledStreamRunning`
 * independently forces `"not-settled"` below, regardless of `hasPlanned`/`fillComplete`. This is also the
 * Amendment-1 guarantee stated in that ADR's own text: an eviction under the partial-covering-eviction
 * exception "frees vertices, which reopens headroom, which reopens issuance" (ADR-028 Amendment 1) --
 * that whole reopening chain can only run from WITHIN a live `onCameraChange` admission, which requires
 * the tile in question to be freshly re-tracked (`trackedTileCount` rises above 0) before it can complete
 * again -- so this predicate excluding every `trackedTileCount > 0` state by construction also excludes
 * every state the reopening exception could still be mid-flight in.
 *
 * `pendingViewportChange`: `true` from the moment a viewport change is accepted for debouncing until
 * its debounced handler actually runs (or is cancelled) -- `candidateArmSession.ts`'s own
 * `onViewportChanged`/`handleViewportChange`/`cancelPendingViewportChange` wiring sets this. A
 * scheduled-but-not-yet-run re-plan means the CURRENT covering set's own completeness (even if
 * genuinely `true` right now) is about to be re-evaluated against a different viewport -- declaring it
 * settled in that window would be a claim about to go stale by the caller's own next action, not a
 * false claim about the past but a premature one about "at rest," which BS5 forbids identically.
 */
export interface SettledStateInputs {
  /** `candidateArmSession.ts`'s own `hasPlanned` latch: `false` until a real camera-change plan has
   * run this generation, and reset to `false` again by `relinquishFill` -- so a relinquished fill
   * reads `"not-settled"` here unconditionally (this field `false`) until a NEW plan earns it back,
   * regardless of `trackedTileCount`/`pendingViewportChange`/`fillComplete`. */
  hasPlanned: boolean;
  pendingViewportChange: boolean;
  trackedTileCount: number;
  /** M1 (reviewer gate, residency-debt cut 1b, the "Item B input-list amendment"): `true` while
   * `candidateArmSession.ts`'s own `untiledStreamHandle` (the initial/reissued untiled first-look
   * stream) is non-`null` -- that stream is exempt from `trackedTileCount` above (it is never tracked by
   * `TileViewportStreamManager` at all), so without this input a settled reading could be taken while it
   * still keeps delivering batches into the current view, exactly the false-claim class Item A's own M1
   * finding convicted. Read at emission time (`emitResidencyStatus`'s own `currentSettledState`), so it
   * always reflects THIS instant's own truth -- "never a stale snapshot," the same discipline this
   * session's other status inputs already follow (`emitResidencyRelinquished`'s own identical read,
   * `candidateArmSession.ts`). */
  untiledStreamRunning: boolean;
  /** `candidateArmSession.ts`'s own `isFillComplete()` -- the SAME boolean `emitResidencyStatus`'s
   * pre-existing within-budget gate already reads; not re-derived here. Piece 2(ii) (residency-debt
   * cut 1b, entry 36): `isFillComplete()` itself now also reads `false` whenever `hasCoveringFailure`
   * (below) would be `true` (`candidateArmSession.ts`'s own `failedCoveringTerminals.size > 0` check),
   * so `fillComplete` can never be `true` at the same time as `hasCoveringFailure` -- the two inputs
   * are consulted in sequence below, never in conflict. */
  fillComplete: boolean;
  /** Piece 2(ii) (residency-debt cut 1b, entry 36): `true` iff the request for the unplaced rows
   * failed or was refused, or a covering-tile stream has terminated
   * with a non-`Completed` terminal since the last real plan -- for a tile, `candidateArmSession.ts`'s own
   * `failedCoveringTerminals` set, recorded by `manager`'s own `onTerminal` callback alone (the
   * first look's failure is not recorded: once a plan has run, its own tiles decide, a-failed-first-look
   * form, section 2.3), cleared at the top of every fresh
   * `handleViewportChange` plan. REPLACES the prior B1 fix's blunt, unconditional
   * `hasPlanned = false` latch on any non-`Completed` terminal -- the typed accounting distinguishes
   * WHY a fill is not complete (budget/truncation vs. a genuine failure), so `residencyStatusText` can
   * finally say which, rather than falling silent (entry 36's own ruling: "silence and staleness never
   * represent state"). Only consulted here when `fillComplete` is `false` -- `fillComplete` already
   * excludes every failure case by construction (see that field's own doc comment), so this input
   * exists purely to tell "not complete because of budget/truncation" apart from "not complete because
   * something genuinely failed," never to override `fillComplete` itself. */
  hasCoveringFailure: boolean;
}

export type SettledState = "not-settled" | "settled-complete" | "settled-partial" | "settled-partial-failure";

export function settledState(input: SettledStateInputs): SettledState {
  const isSettled =
    input.hasPlanned && !input.pendingViewportChange && input.trackedTileCount === 0 && !input.untiledStreamRunning;
  if (!isSettled) return "not-settled";
  if (input.fillComplete) return "settled-complete";
  return input.hasCoveringFailure ? "settled-partial-failure" : "settled-partial";
}

/**
 * `.residency-status`'s rendered text (`App.tsx`), content arm-dependent, kept as a pure function
 * (not inline JSX) so the exact strings are directly unit-testable without a DOM -- the same seam
 * `scanLivenessText` (`App.tsx`) already establishes for its own persistent status text.
 *
 * C-1 and C-2 are now ADV-2026-12-06-08 items 2 and 3, the advisor's words, which go in by item 5 of the
 * human's approved ADV-2026-12-06-14; they are the within-budget and the no-total over-budget returns below.
 * The arm with a total keeps decisions 24(a)/(b)'s own verbatim wording (drafted for, and shipped for, the human's sight at the PR):
 *  - over budget, an honest viewport total known: "Showing {N} of ~{M} features — areas farthest
 *    from view are not drawn, to stay within the render budget. Pan or zoom in to see them."
 * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2):
 * Declared gap (ADV-2026-12-12-13 items 2 and 3, narrowed): the first clause, "Showing all features in view", goes at the first reported view that reaches beyond ground known to be whole (`onViewportChanged`, `candidateArmSession.ts`). What stays: the order in which the map and the line are painted is not shown (after a growth that is not reported, too, the line changes only at the next render), and a feature whose stored box does not enclose it can be left out (KNOWN-LIMITATIONS item 90).
 * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while a reissue's untiled first look is still streaming (an Apply, a Clear, the Colour-by refill and the recovery offer's Recover can each start one), and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves, and a move that finds no tile frame clears an `untiledStreamStillRunning` relinquished status too), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
 * Baseline's own string is byte-identical to what it was before this piece.
 *
 * Item A (residency-debt cut 1b) adds two more, strings 1 and 2, drafted for the human's 24(b) sight
 * and RULED in DECISIONS-PENDING's 2026-09-05 block (1 approved; 2 with "not fetched" -> "not loaded")
 * and confirmed as shipped in its 2026-09-06 block -- kept as named constants below:
 *  - over budget AND `stalled` (the held queue is provably frozen, `fillActivity` above): the ordinary
 *    over-budget sentence, plus one more naming the freeze and its own remedy -- never a duration.
 *  - relinquished (32a's own rider -- NEVER "complete"): "Filling stopped — showing {N} features
 *    already loaded; the rest of this view was not fetched." (the DRAFTED wording; the 2026-09-05
 *    ruling changed it to "not loaded", as the shipped constant below reads.)
 *
 * M1 (reviewer gate) adds a THIRD string, for the `untiledStreamStillRunning` case above: the
 * ordinary "Filling stopped" wording would be false while the untiled first-look/reissue stream keeps
 * delivering, so this one states the truth instead -- the tile backlog was relinquished, the initial/
 * filter data load is still running, and Cancel does not stop it. **RULED 2026-09-05 (entry 35, the
 * 24(b) string sight):** the human held string 3 for the string-3 reachability re-check this piece
 * carries out -- see `candidateArmSession.ts`'s own `relinquishFill` doc comment for the trace. With
 * `relinquishFill` now also cancelling this stream whenever `manager.gridFrame` already exists, the
 * ONLY window this variant can still fire from is the frameless one (bootstrap, or an Apply/Clear
 * reissue racing the first look's own frame-establishing terminal). **RULED 2026-09-06 (the 24(b)
 * string sight complete):** the 2026-09-05 rewording, which named the frame, was replaced by the
 * human's own trim -- the frame clause dropped, "first data load" naming the stream -- applied
 * verbatim in `relinquishedUntiledStillRunningText` below.
 *
 * Item B (residency-debt cut 1b) adds a FOURTH string, for `settled: "partial"` above: the fill
 * has genuinely come to rest for this viewport (no further request is outstanding, and none will start
 * without a fresh pan/zoom) but did not complete -- distinct from `stalled` (a frozen, still-tracked
 * queue that COULD resume the moment headroom frees up) and from `candidate-relinquished` (the
 * operator stopped it). States the fill's own quiescence plainly, never a completeness/total claim over
 * the partial set (BS6) -- `settled: "complete"` on the within-budget event, by contrast, needs no new
 * string at all: it renders the C-1 sentence, the "Showing all N" class (see that function's own doc
 * comment on `emitResidencyStatus`, `candidateArmSession.ts`, for the new gate that guards it).
 * **RULED 2026-09-05 (24(b) string sight):** the human's own wording, applied verbatim below;
 * confirmed as shipped in the 2026-09-06 block.
 *
 * Piece 2(ii) (residency-debt cut 1b, entry 36) adds a FIFTH string, for `settled: "partial-failure"`
 * on the WITHIN-budget event -- distinct from string 4 above, whose "the render budget is full" claim
 * is budget-only and would be false here (nothing was evicted for space; a covering-tile stream
 * genuinely failed instead). **RULED 2026-09-06 (24(b) string sight complete):** approved with the
 * human's own phrase "part of this view failed to load".
 *
 * The close-out fix piece (entry 43, 2026-09-06) adds a SIXTH string, for `settled: "partial"` on the
 * WITHIN-budget event -- the settled-but-not-complete, no-failure reading (a truncated covering set,
 * or a covering tile that never completed) that used to reach this function's own within-budget
 * branch and fall silent (see `candidateArmSession.ts`'s own `emitResidencyStatus` doc comment for
 * the prior "deliberately left silent" text this piece replaces). Direction-free by construction
 * (entry 43's own text): the state has two distinct causes -- truncation is farthest-first
 * (`tileViewportStreamManager.ts`'s own `onCameraChange`), but a covering tile that never completed
 * was simply requested in row-major order, so "farthest from centre" would be a false claim for that
 * case -- so the string names neither. **RULED 2026-09-06, entry 45, (1) String 6 = A,
 * direction-free as shipped** (the RULED block's words, its line break collapsed to one space;
 * from `DECISIONS-PENDING.md` entry 45's RULED block).
 */
/** Item A string 1, RULED 2026-09-05 (24(b) string sight, "1 approved"), confirmed as shipped
 * 2026-09-06: appended to the ordinary over-budget sentence only when `fillActivity` reads
 * `"stalled"` -- never a duration, only the freeze and its remedy. */
const STALLED_SUFFIX = " Filling is paused until the next pan or zoom.";
/** Item B string, RULED 2026-09-05 (24(b) string sight) -- the human's own wording, applied verbatim:
 * appended to the ordinary over-budget sentence only when the event's `settled` is `"partial"` --
 * mutually exclusive with `STALLED_SUFFIX` above by construction (a settled reading requires
 * `trackedTileCount === 0`; a stalled reading requires `queuedCount > 0`, which requires
 * `trackedTileCount > 0`), so the two never compete for the same sentence. States the fill's own
 * quiescence AND that the reason is the render budget, never a total or a completeness claim (BS6). */
const SETTLED_PARTIAL_SUFFIX = " Filling has finished for this view — the render budget is full; pan or zoom to see other areas.";
/** Piece 2(ii), RULED 2026-09-06 (24(b) string sight complete -- approved with the human's own
 * phrase "part of this view failed to load"): the failure-partial state's OWN distinct wording -- never
 * `SETTLED_PARTIAL_SUFFIX` above, whose "the render budget is full" claim is budget-only and would be
 * false here (`settledState`'s own doc comment: `hasCoveringFailure` is only ever consulted when
 * `fillComplete` is otherwise false for a NON-budget reason). Rendered as a complete sentence on the
 * WITHIN-budget event (never appended as a suffix -- nothing here is "the ordinary over-budget
 * sentence" to append to), since the render budget was never the issue. */
const SETTLED_PARTIAL_FAILURE_TEXT = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.";
/** Close-out fix piece F2 (entry 43, ADR-010 rule 5): the sixth string -- settled, within
 * budget, incomplete, no failure recorded (a truncated covering set, or a covering tile that never
 * completed). **RULED 2026-09-06, entry 45, (1) String 6 = A, direction-free as shipped** (the RULED
 * block's words, its line break collapsed to one space; from
 * `DECISIONS-PENDING.md` entry 45's RULED block); like `SETTLED_PARTIAL_SUFFIX`/
 * `SETTLED_PARTIAL_FAILURE_TEXT` above (both RULED 2026-09-05/06), and it is entry 43's own
 * recommended text. Never the word "all" (BS6:
 * no completeness/finality claim over a partial/truncated/mid-fill set). Rendered as its own complete
 * sentence on the WITHIN-budget event (never appended as a suffix -- there is no "ordinary sentence"
 * to append to on this branch, matching `SETTLED_PARTIAL_FAILURE_TEXT`'s own shape, not
 * `SETTLED_PARTIAL_SUFFIX`'s).
 * A third cause (the view-shown form, section 2.7): the view the canvas shows lies past the cover of the last plan, so
 * ground never asked for is on the screen. The sentence is unchanged; the session decides when it applies.
 * A fourth cause: the file has no box column that can be asked for the unplaced rows, or a row of them was lost. */
const SETTLED_PARTIAL_WITHIN_BUDGET_TEXT =
  "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
/** W1, the human's line W1 of the block (iii) filing, approved by ADV-2026-12-06-14 item 4, copied from the form of strings-g-st-status-line-words by script.
 * Clause check (that form's section 2.1, in short): its first clause
 * holds because `candidateArmSession.ts` emits `frame: false` without `refused` only from a current, not self-cancelled,
 * not session-ended, not `Completed` first-look terminal after `establishFrameFromExtent` left no
 * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session
 * and starts a new first look. It does not say a pan retries, which is false without a frame.
 * Reached by step E1 of `e2e/failed-first-look.mjs` (the form of a-failed-first-look, section 5), which opens a file whose first row is cut short.
 * In an open that came from a project the line reads PS below in its place: opening the same project again is refused while that open holds it (`skp.project_open_elsewhere`), so W1's second clause would be untrue there. */
const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The map couldn’t load data from this file. Reopen the file to try again.";
/** W2, the human's line W2 of the block (iii) filing, approved by ADV-2026-12-06-14 item 4, copied from the form of strings-g-st-status-line-words by script. Clause check
 * (that form's section 2.1, in short): its first clause holds for the same terminal with a frame and no row of this look
 * (`untiledRowsSeen === 0`); its second holds because with a frame `onCameraChange` plans tiles. It
 * does not stand through that fill: `handleViewportChange`'s fresh plan clears it.
 * Its other occasion, with a frame or without one, is a current look refused for want of a connection while no plan stands (`refused`; none was made, or a Cancel inside the look's request round trip ended it, and this line then replaces the stopped sentence): the map was emptied for it and its request refused, and a pan or zoom tries again, by a plan where there is a
 * frame and a usable box column, else by `askRefusedLookAgain`, which takes the sentence away once its look is issued.
 * Reached by step E3 of `e2e/failed-first-look.mjs` (the form of a-failed-first-look, section 5), which applies a filter and clears it.
 * An earlier first look is never read as current after a reissue: the untiled sink's `wasCurrent` also compares the look's `lookGeneration` with `untiledLookGeneration`, which `reissueUnrestricted` raises before any await, so its terminal emits no status over the new look. */
const FIRST_LOOK_FAILED_TEXT = "The map couldn’t load data for this view. Pan or zoom to try again.";
/** PS, shown in the place of W1 in an open that came from a project (ADV-2026-12-06-19 item 2: its first sentence is W1's, the human's; its second the advisor's).
 * What it advises is admitted by the kernel: the other open frees nothing, closing the project's own open does (`project_reopen_skp.rs`, W-9). It does not cover two things: changes not
 * saved are lost on that way, and the project is still refused while a cancelled export of the earlier open has not ended. It does not say that trying again will work. */
const FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT =
  "The map couldn’t load data from this file. To try again, open another file or project, then open this project again.";
/** Item A draft (24(b) sight), RULED 2026-09-05 (24(b) string sight, "not fetched" -> "not loaded",
 * rest verbatim): 32a's own rider -- never "complete", never silent. */
function relinquishedText(residentFeatureCount: number): string {
  return `Filling stopped — showing ${residentFeatureCount} features already loaded; the rest of this view was not loaded.`;
}
/** M1 string, RULED 2026-09-06 (24(b) string sight complete -- the human's own trim, applied
 * verbatim: the frame clause dropped, "first data load" naming the stream): the honest alternative
 * when the untiled first-look/reissue stream is still running at relinquish time -- reachable ONLY
 * in the frameless window (entry 35's reachability re-check, which the sight had before it; see
 * this file's own doc comment on `residencyStatusText`, above, for the full account). */
function relinquishedUntiledStillRunningText(residentFeatureCount: number): string {
  return `Tile filling stopped — showing ${residentFeatureCount} features already loaded; this view's first data load is still running and Cancel does not stop it.`;
}

/** What is said of the rows no view can place, each sentence after one space and the count first; empty where there is nothing to say.
 * These and the reading in place of the complete sentence are the advisor's words (the form of the unplaced rows, section 2.6), copied by script. */
function unplacedText(facts: UnplacedFacts | undefined): string {
  if (!facts) return "";
  const { unread, more } = facts;
  const count = unread === 0n ? "" : unread === 1n ? " 1 row could not be read and is not drawn." : ` ${unread} rows could not be read and are not drawn.`;
  return more ? `${count} More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.` : count;
}

export function residencyStatusText(status: ResidencyStatus, openedFromProject: boolean = false): string {
  switch (status.kind) {
    case "baseline-ceiling":
      return `${status.residentFeatureCount} of ${status.datasetRowCount} features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)`;
    case "candidate-within-budget": {
      const unplaced = unplacedText(status.unplaced);
      // Piece 2(ii) (residency-debt cut 1b, entry 36): the failure-partial reading gets its OWN
      // complete sentence -- never the "Showing all N" claim, which would be false over a set a
      // covering-tile stream genuinely failed for (BS6). A failed first look alone does not make one:
      // once a plan has run, its own tiles decide (a-failed-first-look form, section 2.3).
      if (status.settled === "partial-failure") return `${SETTLED_PARTIAL_FAILURE_TEXT}${unplaced}`;
      // Close-out fix piece F2 (entry 43): the settled-but-not-complete, no-failure reading -- its
      // own complete sentence, never the "Showing all N" claim below (which would be false over a
      // truncated or never-completed covering set).
      if (status.settled === "partial") return `${SETTLED_PARTIAL_WITHIN_BUDGET_TEXT}${unplaced}`;
      // No line claims every feature while a row is unread or more rows exist than are held.
      if (unplaced) return `Filling has finished for this view. ${status.residentFeatureCount} features loaded, including any outside the view.${unplaced}`;
      return `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`;
    }
    case "candidate-over-budget": {
      const base =
        status.viewportTotal !== null
          ? `Showing ${status.residentFeatureCount} of ~${status.viewportTotal} features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.`
          : `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`;
      // Item B: mutually exclusive by construction (this type's own doc comment) -- `stalled` checked
      // first only because it was written first; either order is equivalent since both can never be
      // true on the same event.
      const unplaced = unplacedText(status.unplaced);
      if (status.stalled) return `${base}${STALLED_SUFFIX}${unplaced}`;
      if (status.settled === "partial") return `${base}${SETTLED_PARTIAL_SUFFIX}${unplaced}`;
      return `${base}${unplaced}`;
    }
    case "candidate-relinquished":
      return status.untiledStreamStillRunning
        ? relinquishedUntiledStillRunningText(status.residentFeatureCount)
        : relinquishedText(status.residentFeatureCount);
    case "candidate-first-look-failed":
      if (status.frame || status.refused) return FIRST_LOOK_FAILED_TEXT;
      return openedFromProject ? FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT : FIRST_LOOK_FAILED_NO_FRAME_TEXT;
  }
}

/** The status item's look, over the same type: plain exactly where `residencyStatusText` returns the sentence that begins "Showing all features in view.", a warning everywhere else.
 * No default: a new kind does not compile until its look is decided. It reads the status and its facts, never the sentence. */
export function residencyStatusLook(status: ResidencyStatus): "plain" | "warning" {
  switch (status.kind) {
    case "candidate-within-budget": {
      const { unread = 0n, more = false } = status.unplaced ?? {};
      return status.settled !== "partial" && status.settled !== "partial-failure" && unread === 0n && !more ? "plain" : "warning";
    }
    case "baseline-ceiling":
    case "candidate-over-budget":
    case "candidate-relinquished":
    case "candidate-first-look-failed":
      return "warning";
  }
}
