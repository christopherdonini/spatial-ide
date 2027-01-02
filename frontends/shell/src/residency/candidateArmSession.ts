// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import { bboxesIntersect, chooseFitTarget, unionBbox } from "../canvas/extent";
import { HEADROOM_REFETCH_FRACTION, MAX_RESIDENT_VERTICES, MAX_UNPLACED_ROWS_VERTICES } from "../canvas/limits";
import { coverContains, coverMembershipFor, tileCoverForBbox, tileKeyToString } from "../canvas/tileGrid";
import { INITIAL_TILE_KEY, UNPLACED_ROWS_TILE_KEY, UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";
import type { TileGridLevel } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { traceCandidateResidencyStatus, traceCoveringTruncated, traceStreamIssued, traceViewportQuery } from "../diagnostics/renderTrace";
import { logSessionEvent } from "../diagnostics/log";
import { refusalForLog } from "../diagnostics/refusalForLog";
import {
  recordResidencyBatchArrived,
  recordResidencyStreamEnded,
  recordResidencyStreamIssued,
  recordResidencyTileRequested,
} from "../instrument/residencyInstrument";
import { isInstrumentedBuild } from "../isInstrumentedBuild";
import { fillActivity, settledState } from "./residencyStatus";
import type { ResidencyStatusEvent } from "./residencyStatus";
import { isUnplacedRowsDue, unplacedFacts } from "./unplacedRows";
import type { UnplacedRows } from "./unplacedRows";
import { encodeDecU64 } from "../skp/codec";
import { cancel as skpCancel, SkpCallError, viewportQuery } from "../skp/client";
import type { Bbox, CrsUnit, Filter } from "../skp/types";
import { startStream } from "../streaming/adapterWs";
import { dataPlaneAttach } from "../streaming/dataPlaneClient";
import { debounce } from "../streaming/debounce";
import { isSessionEndedRefusal, isSessionEndedTerminal, refusalDetailOf } from "../streaming/liveTicketSet";
import { reportableLoadFailure } from "./loadFailure";
import type { FormattedRefusal } from "../admission/formatRefusal";
import type { StreamSink, Terminal, TerminalKind } from "../streaming/transport";
import { TileViewportStreamManager } from "../streaming/tileViewportStreamManager";
import type { TilePlanOutcome } from "../streaming/tileViewportStreamManager";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS } from "../streaming/viewportStreamManager";
import type { RequestOutcome } from "../streaming/viewportStreamManager";

/**
 * Viewport-residency cut P3w: the candidate arm's own `App.tsx` construction -- everything P3's
 * machinery (`TileViewportStreamManager`, `TileResidentSet`/`tileIngest.ts` via `WorkingCanvas.tsx`'s
 * own `pushTileBatch`) needed to become a real, end-to-end data path. `App.tsx`'s `[admitted]` effect
 * selects BETWEEN this and the baseline `ViewportStreamManager` construction (a single `if`, entered
 * only when `getResidencyArm() === "candidate"`, that returns before a single line of the baseline
 * construction ever runs) -- the piece's own bit-identity requirement is structural: nothing here is
 * reachable unless that check passes. The check is `shouldConstructCandidateSession()`
 * (`residencyArm.ts`), which compares `getResidencyArm()` with `"candidate"`; the arm defaults to
 * `"candidate"` (`DEFAULT_RESIDENCY_ARM`) and `App.tsx` makes that check with no
 * `isInstrumentedBuild()` operand, so this module's own top-level import in `App.tsx` is live code
 * and `startCandidateArmSession` runs by default. Selecting `"baseline"` is a `setResidencyArm` call
 * (`residencyArm.ts`), which the e2e harness makes through its hook. `startCandidateArmSession` is not
 * on `check:dist-clean`'s forbidden list.
 *
 * **The tile grid's own anchor problem, and how this module resolves it.** `tileGrid.ts`'s own top
 * doc comment: there is no dataset extent to anchor a fixed grid to before the first byte of data
 * ever arrives, and a caller derives one from the FIRST viewport query's own batches, once. This
 * module's own dataset-open sequence therefore issues ONE plain, UNTILED `viewport_query` first --
 * `bbox: null`, the exact same "unrestricted first look" shape baseline's own initial load already
 * uses (`App.tsx`'s `[admitted]` effect, `issueViewportQuery(null, null, ...)`) -- via
 * `issueUntiledQuery` below, built from the same three transport primitives
 * `TileViewportStreamManager.mintAndStart` already uses internally for each per-tile issue
 * (`viewportQuery`/`dataPlaneAttach`/`startStream`), reused here rather than reimplemented. Its
 * batches are ingested through the SAME `WorkingCanvas.pushTileBatch` seam every tile stream's
 * batches are (tagged under the reserved `INITIAL_TILE_KEY`, never a real tile the grid could ever
 * produce -- `tileKeyToString`'s own `"row:col"` shape never collides with a bare word).
 * The FIRST batch that carries any geometry gives `pushTileBatch` a non-null `fitAnchor`
 * (`WorkingCanvas.tsx`'s own `fitAnchorRef`, shared with the baseline arm's identical one-shot
 * auto-fit) and fits the camera to it once -- exactly mirroring baseline's own auto-fit timing
 * (`pushBatch`'s `!hasAutoFitRef.current && residentExtentRef.current` check). The grid frame waits
 * for the look to end: the untiled sink's `onTerminal` (`issueUntiledQuery`, below) calls
 * `establishFrameFromExtent` on the union of every batch the look delivered
 * (`latestUnionedExtent`), and `manager.establishGridFrame` fixes the frame once for the session
 * (it returns at once when a frame exists).
 *
 * **When tile-keyed planning starts.** `establishGridFrame` alone
 * gives `TileViewportStreamManager.onCameraChange` a frame to plan against, but planning ALSO needs a
 * real "current viewport" bbox -- and at the moment the initial untiled stream first delivers,
 * `lastViewportBboxRef`/deck's own `onViewStateChange` has not necessarily fired at all (baseline's
 * own auto-fit is `notifyViewport: false`, precisely so it does not race the very stream that is
 * still delivering). Tile-keyed planning therefore begins at the first of these moments
 * (open-first-look-fills-fit-view, its form's §2.1):
 * - a genuine `onViewportChanged` once the frame exists -- a real pan/zoom, or the `.zoom-to-layer`
 *   click (`WorkingCanvas.fitToBounds`, which fits `fitAnchorRef` and DOES notify);
 * - the first look's own `Completed` terminal, when no plan has run this generation: the untiled
 *   sink (`issueUntiledQuery`, below) plans the box the canvas then shows (`shownViewportBbox`) by
 *   calling `handleViewportChange` itself, not through the debounce. It plans nothing there for the
 *   terminal of a look that is not current (`wasCurrent`: the session no longer holds it, or a later
 *   reissue has begun, `untiledLookGeneration`), after a self-cancel (an operator Cancel with a frame,
 *   or `stop()`'s teardown cancel), while a relinquish stands, once the session is stopped or ended,
 *   while a viewport change is pending (that change plans instead), or with no frame or no shown box.
 * With no input, and when the look admitted geometry, that box is the look's own auto-fit, so the
 * fit view's tiles are planned without a pan; when it admitted none, no fit runs and the box is the
 * view left standing.
 * A third moment (the fit after a move): a batch whose automatic fit replaces a view a move planned or is
 * waiting to plan (`outcome.cameraFitted`, in `ingestAndMaybeEstablishFrame`) puts the view the fit now shows
 * into the ordinary debounce wait and marks a change pending, so no complete sentence comes before that plan.
 */

/** Reserved tile key for the initial, untiled "first look" query's own batches -- never a real
 * tile key `tileGrid.ts`'s own `"row:col"` string form could ever produce (no digit, no colon
 * flanked by two numbers). Ingested through the exact same `WorkingCanvas.pushTileBatch` seam every
 * real tile stream's batches are, so item C's cross-tile dedupe and item D's budget/eviction apply to
 * it identically -- it is not a second, parallel ingest path.
 *
 * P5f complex-gate must-fix 3: the constant itself now lives in `tileGridConstants.ts` (imported
 * above, re-exported here unchanged, so every existing `import { INITIAL_TILE_KEY } from
 * "./candidateArmSession"` call site keeps working) -- `tileIngest.ts`/`WorkingCanvas.tsx` need it too
 * (to exclude it from distance-ordered eviction planning), and importing it from HERE would cycle
 * back through this module's own `WorkingCanvasHandle` type import. */
export { INITIAL_TILE_KEY };

export interface CandidateArmSessionDeps {
  dataset: string;
  /** `skp/0.4`, crs-unit-fact-and-bounds: this dataset's own `describe.crs.unit` fact, threaded
   * straight to `establishFrameFromExtent` -> `manager.establishGridFrame` ->
   * `deriveTileGridFrame`'s own required `unit` parameter (`tileGrid.ts`). REQUIRED, with no
   * default: this piece's preregistration §8 item 2 names a defaulted unit block-on-sight, and
   * every other dep on this interface that could safely default already does (see their own doc
   * comments); this one cannot. */
  crsUnit: CrsUnit;
  /** Rider 3 discipline (`App.tsx`'s own `makeManagerCallbacks` doc comment): captured ONCE, at
   * construction, never re-read from a mutable ref later -- the same reason that fix exists for the
   * baseline manager applies here identically. `null` is handled (every call below is optional-
   * chained) rather than assumed unreachable, mirroring `makeManagerCallbacks`'s own defensive
   * stance. */
  canvas: WorkingCanvasHandle | null;
  /** Viewport-residency cut P4 (decisions 24(a)/(b)): fired every time this session's own
   * over-budget/resident-count state may have changed (a batch ingested, a pan/zoom re-evaluates
   * fit, a filter/dataset-open reissue clears everything) -- ALWAYS one of the
   * `ResidencyStatusEvent` shapes `App.tsx`'s own `nextResidencyStatus` already reduces, so this
   * session drives the SAME state machine baseline's ceiling-refusal status does, arm-aware, rather
   * than a second parallel one (see `emitResidencyStatus`'s own doc comment below for exactly when
   * each event fires). Optional so every pre-existing test/call site of this function keeps
   * compiling unchanged. */
  onResidencyStatusChange?: (event: ResidencyStatusEvent) => void;
  /**
   * P5f complex-gate should-fix 3: before this piece, `App.tsx`'s candidate-arm construction branch
   * never called `applyScanEvent` at all -- `App.tsx`'s Cancel button is wired to `isScanInFlight
   * (scanState)`/`scanStateRef.current`, both of which stayed permanently `{kind:"idle"}` for the
   * whole candidate-arm session, so Cancel was never even VISIBLE while candidate-arm tile/untiled
   * work was genuinely in flight (Principle 7: every operation cancellable -- an invisible,
   * unreachable Cancel affordance is not one).
   *
   * The type accepted here is a NARROWER union than `App.tsx`'s own `ScanEvent` (only the two shapes
   * this session ever actually constructs) rather than importing `ScanEvent` itself -- importing it
   * would cycle back into `App.tsx`, which this module's own top doc comment (and `residencyStatus
   * .ts`'s identical `ResidencyStatusEvent` precedent) already avoids on purpose. `App.tsx`'s real
   * `applyScanEvent` (typed to accept the FULL `ScanEvent` union) is directly assignable here --
   * function-parameter contravariance: a function that can handle every `ScanEvent` can always stand
   * in for one that only ever receives two of its members.
   *
   * This session collapses its own much busier per-tile/untiled-stream lifecycle into exactly two
   * transitions for Cancel's own benefit: `{kind:"issued", streamHandle: CANDIDATE_SCAN_HANDLE}` the
   * moment ANY work becomes outstanding (untiled stream OR any tracked tile) after none was, and
   * `{kind:"reset"}` the moment everything settles back to nothing outstanding -- `syncScanLiveness`
   * below is the one place that computes and dispatches this. Never `"streamOpened"`/`"batch"`/
   * `"completed"`/`"failed"`: those sub-states exist for `scanLivenessText`'s own per-row wording,
   * which has no honest per-viewport-total analogue for the candidate arm any more than
   * `residencyStatusText`'s own `viewportTotal: null` degradation does (`emitResidencyStatus`'s own
   * doc comment above) -- `isScanInFlight({kind:"issuing", ...})` is already `true`, which is all
   * Cancel's own visibility needs. Optional, defaulted to a no-op, so every pre-existing test/call
   * site of this function keeps compiling and behaving unchanged. */
  applyScanEvent?: (event: { kind: "issued"; streamHandle: string } | { kind: "reset" }) => void;
  /**
   * Viewport-residency cut P7: the tile grid level this session's own `TileViewportStreamManager`
   * constructs against -- `App.tsx`'s own read of `residencyTileSizeLevel.ts`'s
   * `getResidencyTileSizeLevel()` (an ungated call, made where the session is constructed), passed
   * through as a plain value rather than this module importing that selector itself (the same "the
   * caller reads the selector, this module only consumes a value" separation `App.tsx`'s own arm
   * check/`startCandidateArmSession` boundary already establishes for
   * `getResidencyArm()` -- this module has never imported `residencyArm.ts` either).
   * `undefined` or `null` (the selector's own "unset" value, `residencyTileSizeLevel.ts`'s own top doc
   * comment) both reach `TileViewportStreamManager`'s constructor as `level: undefined`, which resolves
   * to `DEFAULT_TILE_GRID_LEVEL` there -- EXACTLY today's implicit default, unchanged: before this
   * piece, the `TileViewportStreamManager` construction below passed no `level` option at all. Optional
   * so every pre-existing test/call site of this function keeps compiling and behaving unchanged. */
  tileGridLevel?: TileGridLevel | null;
  /** The open's projection set (`attributes/projection.ts`'s `projectionFor`), passed as the `columns` of the first look and of every tile's `viewport_query`; `null`
   * when no column is projectable. REQUIRED, with no default, as the tile manager's option is: a defaulted `null` would be a session that silently asks for no attributes (milestone 4 PR A, section 2.2 (b)). */
  columns: string[] | null;
  /**
   * **This dataset's session ended: the source was observed to have changed** (P3b §2a(iii); Brief A
   * boundary 4). Fired **exactly once** per session, after this session has cleared the tile
   * residency it holds, with the `"<code>: <display>"` detail both routes carry.
   *
   * Subscribed by `App.tsx`'s candidate construction site in this same diff, so BOTH arms reach the
   * same App-level handler (`handleSessionEnded`) and the operator sees one behaviour whichever arm
   * is running. Optional, defaulted to nothing, so every pre-existing test/call site of this
   * function keeps compiling and behaving unchanged.
   *
   * What this session states by calling it is what this session did: the tiles it held are gone.
   * The status line and the pick latch are the App's, because the App owns both surfaces.
   */
  onSessionEnded?: (detail: string) => void;
  /**
   * A load of the map that started stopped with a failure, and its cause (the engine's code and message, bounded) was not yet told since the last first look began: once for each code. Called for the first look and
   * for a tile, never for a stream this session or the app cancelled, a stream of an earlier look, the end of the session, or after `stop`. `App.tsx` raises it on the strip and in Problems.
   * What this session states by calling it is the cause it received. Optional, as `onSessionEnded` is.
   */
  onLoadFailed?: (refusal: FormattedRefusal) => void;
  /**
   * **A tile request of this session was issued: the kernel admitted it.** The session sees that as the first batch of the tile's stream or its terminal (a request that is only planned, queued or refused delivers neither), so it is called for each batch and each terminal, with the filter
   * the request carried: the batch's own, or, for a terminal, `currentFilter`, which is that of every stream that can still reach one (`reissueUnrestricted` sets it and cancels the earlier streams, whose terminals are not passed on). It is also called once, with its filter, for a look that `askRefusedLookAgain` issued. Subscribed by `App.tsx`, which ends the not-applied mark
   * of that filter, as an issued untiled outcome does. Optional, so every pre-existing test/call site of this function keeps compiling and behaving unchanged.
   */
  onTileRequestIssued?: (filter: Filter | null) => void;
  /** `describe`'s `covering_bbox`: whether the stored box column can be used. `false`: the unplaced rows are never asked for. Absent reads as true. */
  hasUsableCovering?: boolean;
}

/** The single, session-lifetime sentinel `streamHandle` this session's own `{kind:"issued"}` dispatch
 * uses -- there is no ONE real stream handle to name (this session's own work is many concurrent
 * per-tile streams plus one untiled stream), and `App.tsx`'s own `ScanEvent.issued` shape requires
 * SOME `streamHandle`. Never a real SKP stream handle -- `skp/client.ts` mints those server-side; this
 * is deliberately shaped so it could never collide with one. */
const CANDIDATE_SCAN_HANDLE = "candidate-session-scan";

/** Residency-debt cut 1b sub-amendment (entry 48 (a)): the ONE key this session ever names as
 * `extraProtectedKeys` (`WorkingCanvasHandle.applyTileViewportContext`'s own third parameter) -- a
 * module-level singleton (never mutated), mirroring `tileIngest.ts`/`WorkingCanvas.tsx`'s own
 * `RESERVED_TILE_KEYS` singleton for the identical reason: it names exactly one key today and never
 * varies. */
const FIRST_LOOK_PROTECTED_KEYS: ReadonlySet<string> = new Set([INITIAL_TILE_KEY]);

/** `bboxesIntersect` now lives in `canvas/extent.ts` (the ingest uses it too); still exported here for `candidateArmSession.test.ts`. */
export { bboxesIntersect };

export interface CandidateArmSession {
  manager: TileViewportStreamManager;
  /** Wired directly into the SAME `debounce(fn, VIEWPORT_QUERY_MIN_INTERVAL_MS)` call baseline's own
   * pan/zoom debounce already uses (`App.tsx`'s `[admitted]` effect) -- this function is the debounced
   * body, never re-declaring the constant or the `debounce()` call itself. It also takes a standing complete sentence away, before the wait, where the reported view is not known to be whole. */
  onViewportChanged: (bbox: AuthoritativeBbox) => void;
  /** P5f complex-gate must-fix 4: cancels a scheduled-but-not-yet-fired `onViewportChanged` call --
   * exposes this session's own internal debounce's `cancel()`, so `App.tsx`'s `viewportDebounceRef
   * .current?.cancel()` seam (Apply/Clear's own `cancelPendingDebounce`, the E2E `queryWithFilter`
   * hook) can reach it now that `App.tsx` no longer wraps `onViewportChanged` in a second debounce of
   * its own (the double-debounce this piece fixes -- see `App.tsx`'s own
   * `makeCandidateViewportDispatcher`). */
  cancelPendingViewportChange: () => void;
  /** `App.tsx`'s `issueQueryRef`-compatible seam (item A: "Filter changes ... still clear
   * everything"): cancels the untiled look still running, through `cancelUntiledStream`, before the new
   * one is asked for (the caller has already called `viewportDebounceRef.current?.cancel()`,
   * `applyFilter`'s own `cancelPendingDebounce`), performs a full candidate-arm clear (`manager.clearAll()` + `canvas.clearAllTiles()` +
   * `canvas.resetFitForNewGeneration()`), and re-issues a fresh untiled "first look" under `filter`
   * -- symmetric with `App.tsx`'s own dataset-open call to this same function, and with baseline's
   * "Apply = supersede immediately, an unrestricted first look" design (`App.tsx`'s `applyFilter` doc
   * comment). The tile grid FRAME itself is never re-derived (`establishGridFrame`'s own "no-op past
   * the first call" contract) -- only residency and the fit anchor reset, matching the module's own
   * fresh-anchor bookkeeping for a NEW generation.
   * Resolves `{ kind: "superseded" }` when a later call began before this one's ticket and attach
   * returned, unless `stop()` ran or the session ended first, which resolve `stopped` or
   * `session-ended` as before (the latches are read before the generation): a cancel is requested
   * for that ticket through `cancel`, and no stream is started for it.
   *
   * `options` (colour-by-refill-keeps-the-view): `{ keepCamera: true }` is passed to the canvas's `resetFitForNewGeneration`, so the first batch of this look refits the camera only when the canvas was still waiting to fit (after an open or a change of the filter whose first batch with an extent has not arrived); the
   * clear, the fit anchor, the frame bookkeeping, the plan flag and the `query-issued` line are as without it. Its one product caller is the Colour-by effect (`App.tsx`). Not covered: a Colour-by
   * issued inside the mint round trip of an Apply (timing inside one request, AUTONOMY section 31).
   */
  reissueUnrestricted: (bbox: Bbox | null, filter: Filter | null, options?: { keepCamera: true }) => Promise<RequestOutcome>;
  /** Cancels the current stream a session's own initial/reissued untiled query may still be minting
   * or running -- teardown-only since the entry-32a repoint: its sole caller is `App.tsx`'s
   * dataset-close/unmount effect cleanup, never the operator's Cancel button. */
  stop: () => Promise<void>;
  /**
   * Item A (residency-debt cut 1b, decisions 32a/33b): the scoped relief the operator's Cancel button
   * now repoints to for a candidate-arm session. Entry 32's own ruling, verbatim (its rider elided
   * here): "32a — Cancel becomes the scoped relief, permanent kill leaves the UI (close/reopen
   * stays the hard reset)…".
   * Concretely: stop filling, keep the current partial view, let tiling resume on the next camera
   * change -- never `stop()`'s permanent kill. Calls `manager.relinquishOutstanding()` (real
   * `skpCancel` for every in-flight tile stream AND the queued/mid-mint backlog dropped, per 33b --
   * no new wire, the existing `cancel` SKP command), records every relinquish-CANCELLED tile (never the
   * dropped-queued ones) in `tilesEndedShort`, so it is asked for again and `isFillComplete` never reads
   * a view that covers it as complete before a stream of it ends clean (32a's own rider); it puts no
   * partial mark on the canvas. Then it re-syncs scan liveness and emits the `candidate-relinquished` status.
   *
   * **M1 (reviewer gate), entry 35 -- RULED 2026-09-05.** The human, verbatim: "accept as recommended —
   * yes with grid frame, no at bootstrap; then re-check whether string 3's state is still reachable."
   * The old scope boundary (this lever reaching the TILE fill only,
   * `manager.relinquishOutstanding()` above, never the untiled first-look/reissue stream) is now
   * PARTIAL, not absolute: the implementation below ALSO cancels `untiledStreamHandle` whenever
   * `manager.gridFrame` (the manager's own frame accessor) is already non-`null` -- the anchor hazard
   * (cancelling before the stream's own terminal would freeze the grid on a truncated union,
   * `establishFrameFromExtent`'s own doc comment) lives ONLY in the frameless bootstrap window, which
   * stays uncancellable and documented, exactly as ruled. While that window's own untiled stream is
   * still running at the moment this fires, `emitResidencyRelinquished` below emits the HONEST variant
   * of the status (`untiledStreamStillRunning: true`) rather than the ordinary "Filling stopped"
   * wording, which would be false in that window (the untiled stream keeps delivering batches) -- per
   * the ruling's own follow-on ("then re-check whether string 3's state is still reachable"), this
   * variant is now reachable ONLY from that frameless window (bootstrap, or an Apply/Clear reissue
   * racing the first look's own frame-establishing terminal): once a frame exists, THIS method's own
   * cancel above always fires first, clearing `untiledStreamHandle` before `emitResidencyRelinquished`
   * ever reads it. `residencyStatus.ts`'s own `relinquishedUntiledStillRunningText` is reworded
   * accordingly (no longer "the initial data load" -- a frameless reissue is not initial).
   *
   * Deliberately does NOT stop this session (`stopped` stays `false`), does NOT clear residency
   * (`canvas.clearTile`/`clearAllTiles` are never called -- the whole point is that the resident view
   * is RETAINED), and does NOT reset the grid frame (`manager`'s own `establishGridFrame` is never
   * re-invoked) -- see `TileViewportStreamManager.relinquishOutstanding`'s own doc comment for the
   * identical guarantees at the manager layer this method sits directly on top of.
   *
   * **Synchronous, unlike `stop()` -- and that difference is why this method safely dispatches its
   * OWN scan-liveness transition inline, rather than requiring the call site to pre-empt it (a
   * hazard only for `stop()`, which truly awaits real work and could race a fresher
   * `scanState`).** `manager.relinquishOutstanding()` never awaits anything (its own doc comment), so
   * `syncScanLiveness()` here runs in the SAME tick as the caller's own click handler -- "transitions
   * AT THE CANCEL CALL SITE" (P4 binding note 6) still holds, just one call frame deeper. Dispatching
   * `{kind:"reset"}` a SECOND time at `App.tsx`'s own call site (mirroring the old `stop()` path) would
   * desync this session's own `scanActive` bookkeeping from what `syncScanLiveness` believes, silently
   * swallowing the very next genuine `{kind:"issued"}` transition once tiling resumes -- so this is the
   * ONE place that dispatch happens for this lever, not the call site.
   *
   * It also drops a view that waits to be planned, a move's or a fitted view's (`cancelViewportDebounce`): the next change of the view, or a new look, plans. After a call that left the first look running, a move whose wait ends while that look still runs and no tile frame exists ends the Cancel (`handleViewportChange`): where the look then ends clean, leaving a frame, and the map has a size, the view shown is planned. Known and left: where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan.
   */
  relinquishFill: () => { cancelledInFlight: string[]; droppedQueued: string[] };
  /** M2 (reviewer gate, residency-debt cut 1b): a pure, read-only view of whether this session's own
   * fill currently reads complete -- exposed for direct assertion (this module's own tests included),
   * the same read-only-getter-for-assertion shape `manager.overBudget`/
   * `manager.trackedTileCount`/`manager.gridFrame` already take. Never a second copy of the predicate --
   * `emitResidencyStatus`'s own within-budget claim reads this SAME function as one of `settledState`'s
   * own inputs (`currentSettledState`, `fillComplete: isFillComplete()`), not merely `isFillComplete()`
   * alone any more since Item B narrowed that gate (residency-debt cut 1b) -- there is still no second
   * copy of this function's own covering-tile loop anywhere else in this module. */
  isFillComplete: () => boolean;
  /** The canvas's shown view changed without a query (the view-shown form, section 2.2): the status is judged again by that view. */
  viewShown: (bbox: AuthoritativeBbox) => void;
  isPlaceWhole: (place: AuthoritativeBbox | null) => boolean;
}

/**
 * Constructs the candidate arm's own `TileViewportStreamManager` and wires it to `canvas` -- called
 * exactly once per dataset session, from `App.tsx`'s candidate-only construction branch. Never throws
 * for a refused initial query -- `reissueUnrestricted`'s own promise rejects with the real
 * `SkpCallError`, exactly as baseline's `issueViewportQuery` does, so `applyFilter`'s existing
 * refusal-formatting logic (arm-agnostic, `App.tsx`) keeps working unchanged.
 */
export function startCandidateArmSession(deps: CandidateArmSessionDeps): CandidateArmSession {
  const { dataset, canvas } = deps;
  let frameEstablished = false;
  let stopped = false;
  /** The codes of the failures told to `deps.onLoadFailed` since the last first look began (`reissueUnrestricted` empties it). */
  const toldLoadFailures = new Set<string>();
  /**
   * Tells the App the cause of a load that stopped, once for each code. Its two callers are the first look's sink (a look that is still current) and the manager's `onTerminal`. It has no test for the session's end:
   * `endCandidateSession` cancels the look and the manager's `endSession` every tile, in one turn, so no failure of theirs comes to it afterwards.
   * Not covered: a file rewritten while a stream reads it can end that stream with `engine.wkb`, and the session's end is told after it. Nor is an end of the session that only the App knows (the Table's route, a refused query): a load that still runs can then fail and be told, in Problems below the session-ended block.
   */
  function tellLoadFailure(terminal: Terminal): void {
    if (stopped) return;
    const refusal = reportableLoadFailure(terminal);
    if (refusal === null || toldLoadFailures.has(refusal.code)) return;
    toldLoadFailures.add(refusal.code);
    deps.onLoadFailed?.(refusal);
  }
  /** Brief A boundary 4 (P3b §2a(iii)): latched the moment this session learns the source changed,
   * on any of its three routes. Permanent for this session -- reopening the dataset builds a new
   * one. Distinct from `stopped`, which is an ordinary teardown. */
  let sessionEnded = false;
  let currentFilter: Filter | null = null;
  let lastCoveringTileKeys: ReadonlySet<string> = new Set();
  /** Re-review S4: the MOST RECENT `TilePlanOutcome.coveringTruncated` (`TileViewportStreamManager
   * .onCameraChange`'s own "more covering tiles existed than this round's capacity allowed" flag) --
   * `isFillComplete` below reads this too, alongside every covering tile's own completeness, so a
   * truncated covering set can never read as "all" even when every tile this round DID attempt is
   * itself fully resident (there is a whole tile it never even tried, by construction). Reset to
   * `false` on `reissueUnrestricted` -- a fresh generation starts with no truncation history of its
   * own, mirroring `lastCoveringTileKeys`'s own reset. */
  let lastCoveringTruncated = false;
  /** Architect re-verification, viewport-residency cut P6b, item 1-2: the sentinel `isFillComplete`
   * below reads FIRST -- `false` until `handleViewportChange`'s own camera-change plan has run at
   * least once THIS generation. Before this fix, `isFillComplete()` read `lastCoveringTileKeys`
   * (initialized empty, above) and found nothing to disagree with an empty covering set -- vacuously
   * `true` -- so the bootstrap untiled first look's own ingest (`ingestAndMaybeEstablishFrame`, called
   * from `issueUntiledQuery`'s `onBatch`, which runs BEFORE any real camera-change plan ever could,
   * since planning needs a real `onViewportChanged` event) could emit `candidate-within-budget`
   * ("Showing all N features in view") over a set that was never planned at all, merely whatever the
   * row-limited bootstrap (`UNTILED_FIRST_LOOK_ROW_LIMIT`) happened to admit so far -- the surviving
   * sibling of Defect A. Set `true` the moment `manager.onCameraChange` returns `{kind: "planned"}`
   * (`handleViewportChange` below) -- a plan that returns "planned" with a genuinely EMPTY covering
   * set (e.g. a viewport outside every tile the grid frame covers) still counts as "a plan ran": this
   * sentinel gates only "has planning ever had a chance to disagree", never re-derives from the
   * covering set's own size. Reset to `false` on `reissueUnrestricted` -- a fresh generation has no
   * plan of its own yet either, exactly like every other per-generation flag this function resets.
   *
   * **M2 (reviewer gate, residency-debt cut 1b): also reset by `relinquishFill`.** A tile carried
   * in-flight across two plans is skipped by `onCameraChange`'s own new-candidate loop (already
   * tracked, so neither re-issued nor re-added to `alreadyResident`), so it never lands in
   * `lastCoveringTileKeys` at all -- if THAT tile is the one `relinquishFill` cancels,
   * `manager.trackedTileCount` reaches 0 without `lastCoveringTileKeys` ever having named it, and
   * `isFillComplete` below would read the fill complete over a user-stopped one (the surviving
   * covering-set gap this sentinel does not otherwise catch, since `trackedTileCount === 0` is
   * genuinely true by then). `relinquishFill` resets this flag to `false` for exactly the same reason
   * it is `false` before the first plan ever ran: no plan has run yet SINCE the relief fired, so
   * nothing has had the chance to disagree with whatever `lastCoveringTileKeys` happens to hold. The
   * next real `handleViewportChange` plan sets it `true` again -- a LATCH, not a permanent flip:
   * completeness can be earned again once a fresh plan has actually run.
   *
   * **B1 (re-reviewer gate, residency-debt cut 1b), SUPERSEDED by Piece 2(ii) (entry 36):** B1 used to
   * ALSO reset this flag from `manager`'s own `onTerminal` callback, unconditionally, for ANY
   * non-`Completed` terminal -- a blunt latch that closed the same carried-in-flight-across-two-plans
   * gap `relinquishFill`'s own paragraph above names (a tile invisible to `lastCoveringTileKeys`,
   * failing genuinely rather than by `relinquishFill`'s own cancel), but at the cost of silence: it
   * gave `isFillComplete()` no way to say WHY it was false, so `emitResidencyStatus` fell through to
   * its own "absence is honest" branch and emitted nothing at all over a genuinely failed fill. Entry
   * 36's own ruling ("silence and staleness never represent state") replaces it with TYPED accounting
   * instead: `failedCoveringTerminals` (below) records the failing tile key and terminal kind rather
   * than blindly resetting this flag, and `isFillComplete()` consults that set directly (its own doc
   * comment has the full account) -- `hasPlanned` itself is no longer touched by a terminal at all,
   * only by a fresh plan (`handleViewportChange`) or `relinquishFill`'s own, UNCHANGED, separate reset
   * (a user-stopped fill is a different reason for incompleteness than a genuine stream failure, and
   * keeps its own latch). */
  let hasPlanned = false;
  /** Piece 2(ii) (residency-debt cut 1b, entry 36): the typed-partiality accounting that REPLACES B1's
   * blunt `hasPlanned = false` latch (see that flag's own doc comment, immediately above, for the full
   * account of what this replaces and why). Keyed by tile key, valued by the terminal's own
   * `TerminalKind` -- populated by `manager`'s own `onTerminal` callback for any non-`Completed`
   * terminal. The first look's own failure is not written here (a-failed-first-look form, sections 2.2
   * and 2.3): once a plan has run, that plan's own tiles decide failed, not loaded or complete; the
   * look's failure is told by its log line `candidate-untiled-terminal` and, once for each code, to the App (`tellLoadFailure`). Cleared at the top of every fresh `handleViewportChange` plan (a NEW plan
   * starts a new accounting window -- a failure recorded against a PRIOR covering set no longer bears
   * on this one, the same per-generation reset every other per-plan field here already gets) --
   * NEVER cleared by a terminal itself (a failure stays recorded until a real plan has had the chance
   * to try again, matching `hasPlanned`'s own latch shape -- "a LATCH, not a permanent flip:
   * completeness can be earned again once a fresh plan has actually run.", its own doc comment
   * above). `isFillComplete()`
   * reads `size > 0` as one more reason to read `false`; `currentSettledState()` passes
   * `hasCoveringFailure: size > 0` through as `settledState`'s own dedicated input, so the
   * classification can tell "not complete because of budget/truncation" apart from "not complete
   * because something genuinely failed" (`residencyStatus.ts`'s own doc comments have the full
   * account). A plan clears this record, so it cannot keep a failed tile incomplete: `tilesEndedShort` (below) does. */
  const failedCoveringTerminals = new Map<string, TerminalKind>();
  /** Tiles whose latest stream to end did not end `Completed`, written by `manager`'s `onTerminal`, and the tiles a Cancel stopped, written by `relinquishFill`. `isTileWhole` reads it, so a tile that failed or was stopped after it delivered rows is asked for again and
   * keeps the view from reading complete. Cleared by a clean end of that tile's stream or by `reissueUnrestricted`, never by a plan. It is not a partial mark and never reaches the canvas's marks:
   * the over-budget latch counts those (`isTileCutShort`), where the view fills the budget, and a failure alone is not the render budget. */
  const tilesEndedShort = new Set<string>();
  /** Item B (residency-debt cut 1b): `true` from the moment a viewport change is accepted for
   * debouncing (`onViewportChanged` below, at the `debounced.call` call site) until its debounced
   * handler actually runs (`handleViewportChange`'s own first line clears it, before any early return
   * -- "the handler ran" is true the instant its body starts, regardless of what the resulting plan
   * turns out to be) or is cancelled (`cancelViewportDebounce` below, this session's own wrapper around
   * `debounced.cancel()`, used by `cancelPendingViewportChange`/`reissueUnrestricted`/`stop`/`relinquishFill`). Read by
   * `settledState` (`residencyStatus.ts`) via `emitResidencyStatus` below -- BS5's own text: "never
   * declared while `trackedTileCount > 0` or a re-plan is pending." A scheduled-but-not-yet-run
   * re-plan is exactly that pending re-plan; this flag is this session's own honest record of it. A second place sets it: `ingestAndMaybeEstablishFrame`, when a batch's automatic fit replaced a
   * planned or waiting move, with the shown view given to the same wait. */
  let pendingViewportChange = false;
  /** P5f complex-gate should-fix 4: the running union of every batch `ingestAndMaybeEstablishFrame`
   * has admitted since the last reset (`outcome.fitAnchor`, fed from EVERY tile key that function is
   * called for -- `INITIAL_TILE_KEY` batches AND real GRID tile batches alike, `manager`'s own
   * `onBatch` wiring above) -- despite this field's own name, it is NOT untiled-stream-only past the
   * point a real tile plan starts landing batches too.
   *
   * **M1 (reviewer gate, fix batch, entry 48 (a)): this was the WRONG extent for
   * `handleViewportChange`'s own eviction-protection predicate to read.** Once any grid tile batch
   * lands, this field folds that tile's own extent in permanently (it never shrinks), so an
   * intersection test against it can never honestly release the untiled first look again once tiling
   * has started anywhere. `firstLookRunningExtent` (below) is the corrected, first-look-only reading
   * that predicate now uses instead. THIS field's own remaining job is unchanged: read once, at the
   * untiled stream's own natural terminal (`issueUntiledQuery`'s `onTerminal`), to derive the grid
   * frame's anchor from ALL of that stream's own batches up to that point (`tileGrid.ts`'s own doc
   * comment has the full account) -- in practice, no tile plan can land a batch before that terminal
   * in the SAME generation the frame is first established in (`manager.onCameraChange` returns
   * `"no-frame"` until `establishFrameFromExtent` has run). Reset implicitly by
   * `reissueUnrestricted`'s own full clear (a fresh generation's untiled query starts this
   * accumulation over, the same way `evictedTileCountSession`/`lastCoveringTileKeys` reset). */
  let latestUnionedExtent: AuthoritativeBbox | null = null;
  /** Residency-debt cut 1b sub-amendment (entry 48 (a)), THIRD (and final) attempt: the running union
   * of every batch actually ADMITTED under `INITIAL_TILE_KEY`, and ONLY those batches --
   * `outcome.batchExtent` (`tileIngest.ts`'s own admitted-rows-only reading, post-trim/post-dedupe),
   * unioned in `ingestAndMaybeEstablishFrame`'s own `tileKey === INITIAL_TILE_KEY` branch, below.
   * `handleViewportChange`'s own eviction-protection predicate reads THIS field, never
   * `latestUnionedExtent` (a real GRID tile batch cannot reach this field by construction -- it never
   * enters that branch). `null` until the untiled stream for this generation has admitted its first
   * batch (nothing to protect against yet). Reset alongside `latestUnionedExtent`, for the identical
   * reason, by `reissueUnrestricted`.
   *
   * **What this field tracks (fix-batch nit 4, re-review): what this GENERATION has ADMITTED under
   * `INITIAL_TILE_KEY`, never "what is resident now."** It is only ever unioned, never shrunk or
   * cleared by an eviction -- a genuine eviction of `INITIAL_TILE_KEY` (the operator has panned/
   * zoomed fully away, per the sub-amendment's own lifecycle clause) does not clear this field, so a
   * later plan whose bbox happens to intersect it again would still name `INITIAL_TILE_KEY` in
   * `extraProtectedKeys` even though nothing is resident under that key any more. Harmless by
   * construction: `TileResidentSet.evictTile`'s own protected-tile guard (`tileResidentSet.ts`) and
   * the cascade backstop are both no-ops for a key that is not currently resident (nothing to
   * protect), so naming an already-evicted key here costs nothing beyond the set membership check.
   *
   * **Why this is state, not an event, and why the first two attempts died reading an event
   * instead.** Attempt 1 (`543a5f2`, M1) read `latestUnionedExtent`, tainted forever by the first
   * grid tile batch. Attempt 2 (`48c19ea`, M2) read a snapshot (`firstLookExtent`, now REMOVED)
   * written once at the untiled stream's own terminal -- but `cancelUntiledStream` clears
   * `untiledStreamHandle` BEFORE `skpCancel`, so an operator-Cancel self-cancel arrives
   * `wasCurrent === false` and the snapshot line is skipped entirely (never written), and in
   * generation 2+ the grid frame survives `reissueUnrestricted`'s clear, so a tile batch can land
   * before the new first look's own terminal -- a window with nothing snapshotted either way. THIS
   * field has neither gap: it is unioned the instant a batch is admitted, never waits for a terminal,
   * and is read live by the predicate rather than through any snapshot in between. */
  let firstLookRunningExtent: AuthoritativeBbox | null = null;
  /** Architect re-verification, viewport-residency cut P6b, item 2b: the running count of rows the
   * CURRENT untiled first-look/reissue stream has delivered so far under `INITIAL_TILE_KEY`
   * (`outcome.rowsAdmitted + outcome.duplicatesDropped` -- the rows of the batch that the map took in
   * or already held; rows that a budget trim cut are left out. A batch that cut a row the map did not
   * hold sets `lookRowsLetGo`, which makes that undercount harmless: the look then never counts as
   * holding every row, whatever becomes of its entry). Compared
   * against `UNTILED_FIRST_LOOK_ROW_LIMIT` at the stream's own terminal (`issueUntiledQuery`'s
   * `onTerminal` below) to tell the two terminals honestly apart: a stream that delivered `>=` the
   * limit was truncated BY it (real rows may exist beyond what this look ever saw), a stream that
   * completed with fewer rows than the limit ran to its own genuine end. Reset on
   * `reissueUnrestricted`, exactly like `latestUnionedExtent` above -- a fresh generation's own
   * untiled query starts this count over. */
  let untiledRowsSeen = 0;
  /** The view last planned; and the view the canvas last told without a request, null once a newer view is reported (view-shown form, section 2.2). */
  let plannedBox: AuthoritativeBbox | null = null;
  let shownBox: AuthoritativeBbox | null = null;
  /** Rows of the running first look are lost to the map: let go (Amendment 2 of the view-shown form: its next batch would start an entry that reads whole), or cut for want of room. The look then never counts as holding every row, whatever becomes of its entry. Set where a batch of the look is taken in, cleared by `reissueUnrestricted`. */
  let lookRowsLetGo = false;
  /** Whether the first look asked for no area and ended clean with fewer rows counted than its limit (view-shown form, section 2.2); never true in a generation where `lookRowsLetGo` is, so never after a batch of the look lost a row for want of room. A row so cut is not counted. */
  let lookDeliveredAll = false;
  /** The initial/reissued untiled stream's own handle, if one is currently running -- so `stop()`
   * can cancel it (mirrors `ViewportStreamManager.stop`'s own `supersedeCurrent`, simplified). A
   * reissue cancels the look it names and clears it (`cancelUntiledStream`), and it is assigned again only
   * at a current look's mint, so between a reissue and that mint it is `null`. Whether a look is current is
   * read from this handle and `untiledLookGeneration` together. */
  let untiledStreamHandle: string | null = null;
  /** The untiled look generation. Its only writer is `reissueUnrestricted`, which raises it once its
   * session-ended check passes, before any await. `issueUntiledQuery` captures it first: a look whose
   * captured value differs is not current, and a ticket minted after it moved is cancelled unstarted. */
  let untiledLookGeneration = 0;
  /** Piece 1 (residency-debt cut 1b, entry 35): tile keys of every untiled stream this session has
   * itself cancelled (`relinquishFill`'s own frame-exists cancel, below, a reissue's, and the teardown
   * cancels of `stop()` and the session's end) -- the untiled-stream analogue of `TileViewportStreamManager`'s own `selfCancelledHandles`
   * set (`tileViewportStreamManager.ts`), reused in SHAPE (not literally shared -- the untiled stream
   * is owned by this session, never by `manager`) so a self-issued cancel's own eventual, asynchronous
   * terminal is never misreported: the untiled sink's `onTerminal` (below) consults this set and, for a
   * self-cancelled handle of the current generation, skips the `logSessionEvent` call (and, until a-failed-first-look ended the
   * look's part in it, the typed-partiality accounting of Piece 2(iii); the plan's own tiles decide now,
   * form section 2.3) -- an operator cancel or a dataset teardown is not a producer/transport/
   * decode failure, and is already recorded honestly through its own path (`candidate-relinquished`, or
   * simply torn down). */
  const selfCancelledUntiledStreams = new Set<string>();
  /** Piece 1 (residency-debt cut 1b, entry 35, "sticky per entry-1"): `true` from the moment
   * `relinquishFill` fires until the NEXT genuinely fresh camera-change plan consumes it
   * (`handleViewportChange`, below) -- the session-local record of "a `candidate-relinquished` status
   * is standing and has not yet been superseded by real new work." `nextResidencyStatus`
   * (`residencyStatus.ts`) refuses to let a later batch-driven within/over-budget reading silently
   * overwrite that status in place; a genuinely fresh plan is the one event honest enough to supersede
   * it, and this flag is what lets `handleViewportChange` fire the clearing transition
   * (`"candidate-fill-progress"`) at exactly that moment, once, regardless of what the plan's own
   * trailing `emitResidencyStatus()` call goes on to say (or stays silent about).
   * Also cleared, with no plan, by a move that finds no tile frame while the "still running" status stands (`handleViewportChange`). */
  let relinquishClearPending = false;
  /** M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35: `true` exactly when the LAST thing
   * `emitResidencyRelinquished` actually dispatched carried `untiledStreamStillRunning: true` -- i.e.
   * the frameless-bootstrap window, the only one that field can still fire from
   * (`emitResidencyRelinquished`'s own doc comment). The gap this closes: that window's own untiled
   * stream is deliberately left running, so its EVENTUAL, genuine terminal (never a self-cancel -- the
   * frameless window is uncancellable by ruling) is the one honest moment to say the "still running"
   * claim just became false; without tracking that a claim of that SHAPE is standing, the untiled
   * sink's own `onTerminal` (below) would have no way to tell "I should re-emit the ordinary
   * relinquished wording now" apart from "nothing relinquished is standing at all, stay silent" --
   * both look identical from inside `onTerminal` without this flag. Set `true`/`false` at the end of
   * `emitResidencyRelinquished` itself (mirroring the exact condition that field's own value used),
   * and reset `false` wherever `relinquishClearPending` is consumed by a genuinely fresh
   * plan/generation (`handleViewportChange`/`reissueUnrestricted`, below) -- the same "a fresh plan or
   * dataset/filter change supersedes the sticky status honestly" moments, so a LATER terminal for an
   * already-superseded relinquish never mistakenly re-emits a status nothing is standing for any more.
   * It is also reset, with `relinquishClearPending` and with no plan, by a move that finds no tile frame (`handleViewportChange`). */
  let lastEmittedRelinquishedUntiled = false;
  /** The stream-refusal piece S1 (§2.2 (b), (c)): `true` while a `candidate-first-look-failed` status
   * this session emitted (for a look that failed or was refused), or the failure sentence of a first look that had drawn rows, is standing. Consumed by the next fresh plan (`handleViewportChange`), which
   * clears that status as its fill starts, or by `askRefusedLookAgain` once its look is issued; reset by `reissueUnrestricted`, whose `query-issued` clears it. */
  let firstLookFailureStanding = false;
  /** `true` from the refusal of a current look for want of a connection, while no plan stands (none was made, or a Cancel ended it), until `askRefusedLookAgain` has a look issued, a plan, a new change, `stop` or the session's end. */
  let refusedLookStanding = false;
  /** Piece 2(i) (residency-debt cut 1b, entry 36 rule (i)): `true` exactly when the LAST thing
   * `emitResidencyStatus` actually dispatched was `candidate-within-budget` with `settled: "complete"`
   * (C-1, "Showing all features in view. N features loaded, including any outside the view."), `settled: "partial"` (the "not loaded" sentence) or `settled: "partial-failure"` (the failure sentence), or `candidate-over-budget` for a cut of the unplaced rows alone, with the latch down -- true while any stands; read by that same function to decide whether a later silent
   * "not settled-complete" hit needs to actively CLEAR that claim (`"candidate-fill-progress"`) rather
   * than simply staying silent, so a stale "Showing all N" is never left standing by inertia once the
   * covering set genuinely stops reading complete (BS6, the twice-convicted class). Set `false` by
   * every OTHER outcome `emitResidencyStatus` can dispatch (over-budget with the latch up, or the
   * clearing dispatch itself) and by a fresh generation (`reissueUnrestricted`) -- always an accurate
   * record of whether the complete, "not loaded" or failure sentence is standing, never a stale snapshot.
   * `onViewportChanged` reads it too, and clears it where it takes the complete sentence away. */
  let standingWithinBudgetComplete = false;
  /** `true` from a call of `emitResidencyStatus` that sent the complete sentence until its next call or `onViewportChanged`'s withdrawal. A Cancel, a new first look or a refused one does not write this one, so it can stay
   * `true` while no complete sentence stands: ask `standingWithinBudgetComplete` with it, which is `false` then.
   * A new sender that puts another sentence on the line without emitResidencyStatus must set standingWithinBudgetComplete to false, or the next move takes that sentence away. */
  let completeSentenceStands = false;
  // The statement for the rows no view can place (ADR-038), one state for each generation.
  const newUnplacedRows = (): UnplacedRows => (deps.hasUsableCovering === false ? { kind: "unavailable" } : { kind: "due" });
  let unplaced = newUnplacedRows();
  let unplacedAttempt = 0; // raised by every ask and every cancel: an earlier attempt's ticket, batches and terminal are not current
  let unplacedAsked = false; // asked for since the last plan: each plan allows one attempt
  const selfCancelledUnplacedStreams = new Set<string>();
  let lookMintingGeneration: number | null = null; // the generation whose look's ticket or connection is still being made
  let fillProgressOwed = false; // a plan took the over-budget flag down while a look ran: the send waits for the statement to be asked for
  /** S2 (reviewer gate, residency-debt cut 1b): `true` only for the duration of a manager call that can
   * SYNCHRONOUSLY cancel a tracked tile and trigger `onTileSuperseded` (this module's own manager
   * construction, S2's own "the settling moment itself" now-emits addition below) from WITHIN a call site
   * that is ITSELF about to call `emitResidencyStatus()` again right after -- three such sites, each set
   * this flag around the ONE manager call that can recurse into `onTileSuperseded` this way:
   * `ingestAndMaybeEstablishFrame`'s own budget self-cancel (`manager.cancelTile`),
   * `handleViewportChange`'s own re-plan (`manager.onCameraChange`, whose out-of-view loop can cancel
   * tiles before this function's own trailing call runs), and `reissueUnrestricted`'s own full clear
   * (`manager.clearAll`). WITHOUT this guard, a cancellation that happens to leave `trackedTileCount ===
   * 0` would fire `onTileSuperseded`'s own new call FIRST, then the enclosing function's own
   * pre-existing, unconditional trailing `emitResidencyStatus()` call fires a SECOND time right after --
   * both computing the identical content in the same synchronous tick, an avoidable double dispatch to
   * `deps.onResidencyStatusChange` (paraphrasing S2's own finding, not quoting it: verify there is no
   * emission storm here).
   * `onTerminal` (below) never needs this guard: unlike `onTileSuperseded`, it is never invoked
   * SYNCHRONOUSLY from within any of this module's own manager calls -- every real terminal arrives as
   * its own, independent, later event, so its new `emitResidencyStatus()` call is never nested inside
   * another one already about to fire. (Investigated per S2's own instruction: neither `nextResidencyStatus`
   * nor `App.tsx`'s own consumption of it, `setResidencyStatus(nextResidencyStatus(event))` -- a plain
   * `useState` setter -- dedupes on content anywhere in that pipeline; this codebase's own existing
   * precedent for this SHAPE of problem is `syncScanLiveness`'s own `scanActive` last-value compare, a
   * TRANSITION guard, not a content-hash cache -- a persistent content-hash cache was tried first here
   * and reverted: it also suppressed later, GENUINELY new dispatches whose content happened to
   * byte-match an EARLIER, unrelated one, which broke several pre-existing tests that assert a fresh
   * dispatch at a specific call site. This narrower, call-stack-scoped guard targets exactly the three
   * known synchronous-recursion sites instead, never a wider time-based comparison.) */
  let suppressNestedSupersededEmit = false;
  /** Tile keys this session has already counted as an "issued stream" against
   * `residencyInstrument.ts`'s own `streamsIssued` counter -- deduped by key so a tile counted once
   * at PLANNING time (`onCameraChange`'s own `issued` array, the common case) is never counted a
   * second time when its `onBatch`/`onTerminal` later fires too, and so a tile that was only ever
   * QUEUED at planning time (capped by `MAX_IN_FLIGHT_TILE_STREAMS`) still gets counted once its
   * `onBatch`/`onTerminal` eventually proves a real stream was minted for it. P3w's own version of
   * this comment disclosed that `tilesRequested` was out of scope for that piece, reserved for a
   * later one -- P3i (this piece) is that later piece: the SAME dedupe now also feeds
   * `recordResidencyTileRequested` below, a tile-specific count under its own name rather than only
   * the general `streamsIssued`/`streamsEnded` counters baseline already shares.
   * A key stays here until its stream ends or the manager no longer tracks it (`countLetGoTilesOut`). */
  const countedIssuedTileKeys = new Set<string>();

  function countTileStreamIssuedOnce(tileKey: string): void {
    if (countedIssuedTileKeys.has(tileKey)) return;
    countedIssuedTileKeys.add(tileKey);
    if (isInstrumentedBuild()) {
      recordResidencyStreamIssued();
      recordResidencyTileRequested();
    }
  }

  function countTileStreamEndedOnce(tileKey: string): void {
    if (!countedIssuedTileKeys.delete(tileKey)) return; // never counted as issued -- nothing to end
    if (isInstrumentedBuild()) {
      recordResidencyStreamEnded();
    }
  }

  /** Counts out each counted tile that the manager no longer tracks; returns their keys. Called where a tile can be let go and nothing else counts it out. */
  function countLetGoTilesOut(): string[] {
    const letGo = [...countedIssuedTileKeys].filter((tileKey) => !manager.isTileTracked(tileKey));
    letGo.forEach(countTileStreamEndedOnce);
    return letGo;
  }

  /** The keys counted out when the dataset's session ended: the terminal that ended it must not count its tile in a second time. */
  let countedOutAtSessionEnd: readonly string[] = [];

  /** P5f complex-gate should-fix 3: whether this session most recently told `deps.applyScanEvent`
   * "work is outstanding" -- compared against `hasOutstandingWork()`'s own current truth by
   * `syncScanLiveness` below so `{kind:"issued"}`/`{kind:"reset"}` fire exactly on the TRANSITION,
   * never redundantly on every call site that might have changed nothing. */
  let scanActive = false;

  /** True while EITHER the untiled first-look/reissue stream is still running OR
   * `manager.trackedTileCount` names any queued/issuing/in-flight tile, or the request for the unplaced
   * rows is running, its ticket's minting included -- "any candidate-arm work
   * this session itself started that has not yet reached a terminal state." */
  function hasOutstandingWork(): boolean {
    return untiledStreamHandle !== null || manager.trackedTileCount > 0 || unplaced.kind === "running";
  }

  /** P5f complex-gate should-fix 3: the one place that computes and dispatches this session's own
   * two-state scan-liveness signal (see `CandidateArmSessionDeps.applyScanEvent`'s own doc comment
   * for the full design) -- called from every point in this module where outstanding work could have
   * started or every last piece of it could have just settled. Idempotent: a call that finds no
   * change in `hasOutstandingWork()` since the last call is a no-op, so calling this defensively at
   * several points never double-dispatches. */
  function syncScanLiveness(): void {
    const active = hasOutstandingWork();
    if (active === scanActive) return;
    scanActive = active;
    if (active) {
      deps.applyScanEvent?.({ kind: "issued", streamHandle: CANDIDATE_SCAN_HANDLE });
    } else {
      deps.applyScanEvent?.({ kind: "reset" });
    }
  }

  /** Viewport-residency cut P4, item C (24(d)'s own recommendation): "the status line IS the
   * visibility -- no tile readout," so this is never surfaced in `.residency-status` itself, only in
   * the always-on `[render-trace]` console class (`traceCandidateResidencyStatus` below) --
   * cumulative across this WHOLE session (not one batch's own `evictedTileKeys.length`, which
   * `traceTileIngest`/`WorkingCanvas.tsx` already logs per call), so a diagnosis session can read
   * "how many tiles has this session evicted so far" off ONE line rather than summing every
   * `tile-ingest` line itself. Reset on `reissueUnrestricted` (a fresh generation starts a fresh
   * eviction history, mirroring `manager.clearAll()`'s own "a fresh generation starts unconstrained"
   * doc comment). */
  let evictedTileCountSession = 0;

  /** Whether a tile is whole: complete on the canvas and not among the tiles whose latest stream ended short (`tilesEndedShort`). Read by `isFillComplete` and by planning's accessor. It reads the
   * canvas's marks and never writes them: a failed stream is not a partial mark, which the over-budget latch would read as the render budget where the view fills it. `false` with no canvas. */
  function isTileWhole(tileKey: string): boolean {
    return canvas !== null && canvas.isTileCompleteInCandidateSet(tileKey) && !tilesEndedShort.has(tileKey);
  }

  /** Whether the first look held every row under the filter in force, and they are still on the map. */
  function lookHoldsEveryRow(): boolean {
    if (canvas === null || !lookDeliveredAll) return false;
    return canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY) || (untiledRowsSeen === 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY));
  }

  /** Whether `box`, by default the shown view, lies inside the cover of the last plan, or the first look held every row (the view-shown form, section 2.2). */
  function shownViewIsPlanned(box: AuthoritativeBbox | null = shownBox): boolean {
    if (canvas === null || box === null || plannedBox === null || manager.gridFrame === null) return true;
    if (coverContains(manager.gridFrame, manager.activeLevel, plannedBox, box)) return true;
    return lookHoldsEveryRow();
  }

  /** Whether `box` is known to be whole: by `shownViewIsPlanned`, or because every tile of it is whole already. A list cut at the tile bound is not every tile of it. True also for ground only planned, and with no frame: a click asks `isPlaceWhole`. */
  function isBoxWhole(box: AuthoritativeBbox): boolean {
    const frame = manager.gridFrame;
    if (frame === null || shownViewIsPlanned(box)) return true;
    const cover = tileCoverForBbox(frame, manager.activeLevel, box);
    return cover.kind === "complete" && cover.keys.every((key) => isTileWhole(tileKeyToString(key)));
  }

  /** Whether everything at `place` is known to be on the map, for a click that found nothing there; with `null` (no camera) only the first look can say so. Left, and not stopping "whole": a feature whose stored box
   * does not enclose it (limitation 90); a click on a polygon's outline outside its fill, or on a line's casing beyond the reach, which are drawn and cannot be picked; and rows that could not be read (limitation 127). */
  function isPlaceWhole(place: AuthoritativeBbox | null): boolean {
    if (lookHoldsEveryRow()) return true;
    const frame = manager.gridFrame;
    if (place === null || frame === null) return false;
    if (unplaced.kind !== "answered" || unplaced.more || unplacedRowLost()) return false;
    const cover = tileCoverForBbox(frame, manager.activeLevel, place);
    return cover.kind === "complete" && cover.keys.map(tileKeyToString).every((key) => isTileWhole(key) && !manager.isTileTracked(key));
  }

  /** Viewport-residency cut P4 (decisions 24(a)/(b)): recomputes the declared-partial-view status
   * from this session's own current truth -- `manager.overBudget` (item D's own "callback/state
   * field only" seam, set exclusively by `ingestAndMaybeEstablishFrame`'s over-budget batch outcome
   * and cleared by `handleViewportChange`'s own fit re-check) and `canvas.getResidentCounts()`'s
   * `totalResidentFeatures` -- and forwards ONE `ResidencyStatusEvent` to `deps.onResidencyStatusChange`
   * so `App.tsx` reduces it through the exact same `nextResidencyStatus` machine baseline's own
   * ceiling-refusal status already goes through.
   *
   * `viewportTotal` is always `null` here: no wire mechanism in this cut reports an undelivered
   * tile's own feature count (`ResidencyStatus`'s own doc comment, `residencyStatus.ts`), so an
   * honest per-viewport total never exists to report -- `residencyStatusText` degrades to the
   * no-total wording accordingly. Never called when `canvas` is `null` (nothing to read counts off,
   * and no session UI is mounted to show a status to).
   *
   * **P5f complex-gate should-fix 1, the mid-fill "Showing all N" bug.** Before this fix, ANY call
   * here with `overBudget === false` emitted `candidate-within-budget` -- "Showing all N features in
   * view" -- even while the covering set for the CURRENT viewport still had tiles queued, mid-mint, or
   * in flight: `N` was only "all of what has arrived SO FAR," not "all of what the viewport needs,"
   * and a user reading "Showing all 40,000 features in view" while a dozen more tiles were still
   * streaming in was reading a claim that was not yet true. Fixed by gating the within-budget event on
   * `isFillComplete()` below -- over-budget is UNCHANGED (still emitted unconditionally the moment
   * `manager.overBudget` is `true`: that is a definite current fact, never a "not finished yet"
   * ambiguity the way within-budget's "N is everything" claim is). While not over budget but not yet
   * complete, this function emits NOTHING (docs/01: absence is honest; a wrong "all" is not) -- the
   * prior status, if any, is left exactly as it was until this session next has something true to say
   * (the next `emitResidencyStatus` call once the fill actually completes, or one of the shared
   * `query-issued`/`dataset-changed`/`delivery-complete` clears).
   *
   * **Viewport-residency cut P6a, Defect A (architect gate, blocking): "requires all covering tiles
   * COMPLETE (not merely present)."** Before this piece, the per-tile check below read
   * `isTileResidentInCandidateSet` -- `true` for a tile that was trimmed to the budget boundary just
   * as readily as for one that holds everything its bbox covers, so "Showing all N features in view"
   * could fire over a covering set that included a genuinely truncated tile. `isTileCompleteInCandidateSet`
   * (`WorkingCanvasHandle`, backed by `TileResidentSet.isTileComplete`) is the stronger fact: resident
   * AND not durably partial.
   *
   * **Architect re-verification, viewport-residency cut P6b, items 1-2 (the lift condition): "vacuously
   * true before the first camera-change plan."** Before this fix, a bootstrap batch arriving via the
   * untiled first look (`issueUntiledQuery`'s `onBatch`, which runs before `handleViewportChange` ever
   * could -- planning needs a real `onViewportChanged` event) reached this function with
   * `lastCoveringTileKeys` still its own empty initial value: `trackedTileCount === 0` (no real tile
   * has ever been tracked yet), `lastCoveringTruncated === false` (nothing has ever been truncated),
   * and the `for` loop below iterates zero times over an empty set -- every check trivially passes and
   * this function returned `true` with NOTHING ever having been planned. `hasPlanned` (this session's
   * own sentinel, set above) is checked FIRST, before any of the checks that follow: "no plan has ever
   * run" now reads `false` unconditionally, regardless of how vacuously the other checks would agree. A
   * plan that HAS run with a genuinely empty covering set (e.g. the current viewport sits outside every
   * tile the grid frame covers) still reaches the loop below and returns `true` from it exactly as
   * before -- `hasPlanned` gates only whether planning ever had the chance to disagree, never
   * re-derives "complete" from the covering set's own size. */
  function isFillComplete(): boolean {
    if (!hasPlanned) return false;
    if (manager.overBudget) return false;
    if (manager.trackedTileCount > 0) return false;
    // Re-review S4: a truncated covering set (`TilePlanOutcome.coveringTruncated`) means real,
    // never-even-attempted tiles exist beyond this round's own issuing/queueing capacity -- "truncated
    // ⇒ never all," regardless of how complete every ATTEMPTED tile is.
    if (lastCoveringTruncated) return false;
    // Piece 2(ii) (residency-debt cut 1b, entry 36): a covering-tile terminal that failed
    // since the last plan (the first look's own failure is not counted: the plan's own tiles decide, a-failed-first-look form, section 2.3) means the fill did not complete as planned, full stop -- the SAME fact B1's
    // own `hasPlanned = false` latch used to force via a blunter route (`hasPlanned`'s own doc comment
    // above has the full account of the replacement). Checked here, not merely folded into
    // `settledState`'s own classification, so every OTHER reader of `isFillComplete()` (this session's
    // own M2 test seam included) keeps seeing one honest boolean, never two disagreeing sources of
    // "complete."
    if (failedCoveringTerminals.size > 0) return false;
    if (!canvas) return false;
    // The unplaced rows not answered, or an answered row no longer on the map: not complete.
    if (unplaced.kind !== "answered" || unplacedRowLost()) return false;
    // A shown view past the cover of the last plan is ground never asked for: not complete (view-shown form).
    if (!shownViewIsPlanned()) return false;
    for (const tileKey of lastCoveringTileKeys) {
      if (!isTileWhole(tileKey)) return false;
    }
    return true;
  }

  /** Item B (residency-debt cut 1b): `settledState`'s own five inputs, read once per call so every
   * branch below shares the SAME reading rather than risking two calls disagreeing mid-function
   * (`manager.trackedTileCount`/`isFillComplete()`/`untiledStreamHandle` are all live reads of mutable
   * state, not frozen values). `isFillComplete()` is the SAME boolean the pre-existing within-budget gate
   * already computed -- never a second copy of its own covering-tile loop; see `settledState`'s own doc
   * comment (`residencyStatus.ts`) for the classification this derives.
   *
   * M1 (reviewer gate, residency-debt cut 1b, the "Item B input-list amendment"): `untiledStreamRunning:
   * untiledStreamHandle !== null` reads this session's own untiled-stream flag AT THIS CALL, read here so
   * it always reflects THIS instant's own truth -- the identical read `emitResidencyRelinquished` already
   * performs, "never a stale snapshot" (that function's own doc comment, which has the fuller account of
   * why the untiled stream needs a separate honest read at all: it is exempt from
   * `manager.trackedTileCount`). */
  function currentSettledState(): ReturnType<typeof settledState> {
    // The statement running, or still to be asked for at a later rest of this plan, is work outstanding.
    if (unplaced.kind === "running" || (unplaced.kind === "due" && hasPlanned && !unplacedAsked)) return "not-settled";
    return settledState({
      hasPlanned,
      pendingViewportChange,
      trackedTileCount: manager.trackedTileCount,
      untiledStreamRunning: untiledStreamHandle !== null,
      fillComplete: isFillComplete(),
      // Piece 2(ii) (residency-debt cut 1b, entry 36): read at THIS instant, same "never a stale
      // snapshot" discipline `untiledStreamRunning` right above already follows.
      hasCoveringFailure: failedCoveringTerminals.size > 0 || unplaced.kind === "failed",
    });
  }

  function emitResidencyStatus(): void {
    if (!canvas) return;
    completeSentenceStands = false;
    const { totalResidentFeatures } = canvas.getResidentCounts();
    const overBudget = manager.overBudget;
    if (isInstrumentedBuild()) {
      // P5f complex-gate should-fix 6: gated behind the instrument's own enable, unlike this file's
      // OTHER always-on render-trace calls (`traceViewportQuery`/`traceStreamIssued`) -- see
      // `traceCandidateResidencyStatus`'s own doc comment (`diagnostics/renderTrace.ts`) for why this
      // is safe with respect to the dual-arm identity guard's own `FIELD_SEQUENCE_EVENTS`.
      traceCandidateResidencyStatus(dataset, overBudget, totalResidentFeatures, evictedTileCountSession);
    }
    const settled = currentSettledState();
    const facts = unplacedFacts(unplaced);
    const beside = facts ? { unplaced: facts } : {};
    if (overBudget) {
      // Item A (residency-debt cut 1b), BS3: `stalled` names the held-queue-is-provably-frozen case
      // ("filling" is everything else about an over-budget state -- the ordinary wording already
      // covers it, unamended; see `residencyStatusText`'s own doc comment). `fillActivity` is pure --
      // this call site is what supplies its four inputs from this session's own state reads.
      const stalled =
        fillActivity({
          queuedCount: manager.queuedCount,
          overBudget,
          hasHeadroom: hasHeadroom(),
          inFlightCount: manager.inFlightCount,
        }) === "stalled";
      // Item B: `settled === "settled-partial"`/`"settled-partial-failure"` here is exactly
      // `isSettled && !isFillComplete()` (`isFillComplete()` reads `false` unconditionally while
      // `overBudget` is `true`, so this branch can never read `"settled-complete"`) -- structurally
      // mutually exclusive with `stalled` above: `stalled` requires `queuedCount > 0`, which requires
      // `manager.trackedTileCount > 0`, which the settled predicate excludes by construction (BS5,
      // ADR-028 Amendment 1). Piece 2(ii): a concurrent covering-tile failure is folded into the SAME
      // `"partial"` field here, never surfaced as its own wording on THIS branch -- the over-budget
      // sentence's own claim ("the render budget is full") stays true regardless of whether a failure
      // ALSO occurred, and `SETTLED_PARTIAL_FAILURE_TEXT`'s own distinct wording is reserved for the
      // within-budget path below, where a failure is the ONLY reason (never budget).
      deps.onResidencyStatusChange?.({
        kind: "candidate-over-budget",
        residentFeatureCount: totalResidentFeatures,
        viewportTotal: null,
        stalled: stalled || undefined,
        settled: settled === "settled-partial" || settled === "settled-partial-failure" ? "partial" : undefined,
        ...beside,
      });
      standingWithinBudgetComplete = false; // Piece 2(i): a definite over-budget claim now stands, not "complete"
      return;
    }
    // The statement cut at the render budget: said at rest alone, and withdrawn like the sentences below.
    if (unplaced.kind === "cut-by-budget" && settled !== "not-settled") {
      deps.onResidencyStatusChange?.({ kind: "candidate-over-budget", residentFeatureCount: totalResidentFeatures, viewportTotal: null, settled: "partial" });
      standingWithinBudgetComplete = true;
      return;
    }
    // Item B: the pre-existing within-budget gate (`isFillComplete()` alone) is narrowed to
    // `settled === "settled-complete"` -- strictly stronger, never weaker: `settled-complete` requires
    // `isFillComplete()` to be `true` PLUS `!pendingViewportChange` PLUS (M1) `!untiledStreamRunning`
    // (BS5's own text: "never declared while `trackedTileCount > 0` or a re-plan is pending"). Before
    // this fix, `isFillComplete()` alone never considered a scheduled-but-not-yet-run viewport-change
    // debounce -- a batch arriving on the untiled first-look/reissue stream (exempt from
    // `manager.trackedTileCount` -- see `ingestAndMaybeEstablishFrame`'s own budget-cancel doc comment
    // ("the untiled first-look stream has its own separate lifecycle" ... "never tracked by `manager`
    // at all", two fragments of that comment) and `issueUntiledQuery`'s own `onBatch` doc comment (this session IS the manager for that
    // stream -- no separate `TileViewportStreamManager` object owns it), below -- NOT this module's own
    // top doc comment, which never states this directly) while such a re-plan is
    // pending could reach this point with `isFillComplete()` genuinely `true` and declare "Showing all N
    // features in view" a re-plan was about to revise.
    //
    // Piece 2(ii) (residency-debt cut 1b, entry 36): `"settled-partial-failure"` is no longer folded
    // into the silent "absence is honest" branch below -- a genuine covering-tile failure (the first look's own failure is not counted: the plan's own tiles decide, a-failed-first-look form, section 2.3)
    // is honestly surfaced, its OWN wording (`SETTLED_PARTIAL_FAILURE_TEXT`, `residencyStatus.ts`),
    // never `"complete"` (BS6).
    if (settled === "settled-partial-failure") {
      deps.onResidencyStatusChange?.({
        kind: "candidate-within-budget",
        residentFeatureCount: totalResidentFeatures,
        settled: "partial-failure",
        ...beside,
      });
      standingWithinBudgetComplete = true; // the failure sentence is cleared when a plan leaves tiles to fetch, like the other two
      return;
    }
    // Close-out fix piece F2 (entry 43, ADR-010 rule 5 -- "staleness is signalled, never silently
    // served"). `settled === "settled-partial"` here (not over budget, but a truncated covering set
    // or a covering tile that never completed, and no failure recorded) USED TO be left silent here,
    // same as `isFillComplete() === false` always has -- see `isFillComplete`'s own doc comment
    // above (~:546, "absence is honest"; NIT (ii), reviewer gate: that phrase lives in
    // `isFillComplete`'s own doc comment, not an "own doc comment below" of this function -- this
    // function has no doc comment of its own, and the phrase sits ABOVE this line, not below; the
    // inline comment at this file's own `:745` merely restates it), which still governs the
    // genuinely mid-fill (`"not-settled"`) case this branch does NOT cover. Entry 43 (Part L sitting,
    // 2026-09-06) found that silence contradicts
    // entry 36's own ruling ("silence and staleness never represent state," quoted verbatim in that
    // entry): an ordinary zoom-to-layer at `fine` can truncate the covering set past
    // `MAX_QUEUED_TILES` without ever going over budget, and the operator saw rendering stop with no
    // status at all. Mirrors the `settled-partial-failure` branch immediately above, placed AFTER it
    // so a genuine failure keeps its own distinct sentence (never this one).
    // A shown view past the last plan's cover also settles here (the view-shown form, section 2.2).
    if (settled === "settled-partial") {
      deps.onResidencyStatusChange?.({
        kind: "candidate-within-budget",
        residentFeatureCount: totalResidentFeatures,
        settled: "partial",
        ...beside,
      });
      standingWithinBudgetComplete = true;
      return;
    }
    // Piece 2(i) (residency-debt cut 1b, entry 36 rule (i)): if a "Showing all N" claim WAS standing
    // (the last thing this function actually emitted was `settled: "complete"`), or the "not loaded" or the failure sentence was (`settled: "partial"` and `"partial-failure"`, branches above; each needs a plan, so the rule below holds for all), it is now stale -- the
    // covering set just stopped reading complete -- and must not survive by inertia (BS6, the
    // twice-convicted class). Cleared through the shared `"candidate-fill-progress"` transition exactly
    // once, here or, for the complete sentence at a move, in `onViewportChanged`, which asks the same flag; never repeated on every subsequent silent call while nothing was ever standing
    // to begin with (`standingWithinBudgetComplete`'s own doc comment has the full account).
    //
    // S-4 (re-reviewer gate, residency-debt cut 1b): THE INVARIANT this dispatch depends on, stated
    // explicitly (previously living nowhere) -- `nextResidencyStatus` (`residencyStatus.ts`) reduces
    // `"candidate-fill-progress"` to `null` UNCONDITIONALLY (unlike the sticky rule's own within/
    // over-budget refusal, which only fires while `current?.kind === "candidate-relinquished"`), so if
    // this dispatch ever fired WHILE a `candidate-relinquished` status were standing, it would clear
    // that status out from under entry 35's own sticky rule -- honest only if a standing-complete
    // reading (`standingWithinBudgetComplete === true`) and a standing-relinquished one can never BOTH
    // be live at the moment this branch runs.
    //
    // The invariant is STRUCTURAL, not argued (S-A, this piece's own re-review): `relinquishFill`
    // clears `standingWithinBudgetComplete = false` in the same synchronous call that opens the
    // relinquished window (beside its `hasPlanned = false` latch), so a complete-looking claim
    // carried INTO the window is recorded as no longer standing the moment the relinquished status
    // replaces it -- this branch can never see a stale `true` beside a standing relinquished
    // status. Re-earning INSIDE the window is separately impossible until a fresh plan:
    // the flag is set `true` in four places, the cut of the unplaced rows, `settled-partial-failure` and `settled-partial`
    // branches above and the `settled-complete` path just below, and each requires `hasPlanned`,
    // which the same relinquish reset; both re-earn paths
    // (`handleViewportChange`'s fresh plan, `reissueUnrestricted`'s fresh generation) clear the
    // relinquished status honestly first. Closest-to-coexistence state pinned in
    // `candidateArmSession.test.ts`'s "the sticky-relinquished status, end-to-end" describe block.
    if (settled !== "settled-complete") {
      if (standingWithinBudgetComplete) {
        standingWithinBudgetComplete = false;
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
      }
      return; // mid-fill or a re-plan is pending -- absence is honest
    }
    standingWithinBudgetComplete = true;
    completeSentenceStands = true;
    deps.onResidencyStatusChange?.({
      kind: "candidate-within-budget",
      residentFeatureCount: totalResidentFeatures,
      settled: "complete",
      ...beside,
    });
  }

  /** Item A (decisions 32a/33b): the scoped-relief lever's own dedicated status emission -- NEVER
   * routed through `emitResidencyStatus` above, which can either emit nothing at all (the "absence is
   * honest" mid-fill branch) or, in principle, read a coincidentally-complete covering set as
   * `candidate-within-budget` -- both wrong here: 32a's own rider is that a user-stopped fill NEVER
   * reads as complete, stated explicitly, never silently. Called only from `relinquishFill` below.
   *
   * **M1 (reviewer gate, residency-debt cut 1b) / entry 35, RULED 2026-09-05: the `untiledStreamStillRunning`
   * branch.** `relinquishFill` (below) now ALSO cancels the untiled first-look/reissue stream
   * (`untiledStreamHandle`, this module) whenever a grid frame already exists, clearing the handle
   * BEFORE this function ever reads it -- so this field only ever reads `true` in the narrower,
   * frameless bootstrap window that stays uncancellable by ruling (`relinquishFill`'s own doc comment
   * has the full trace). If that stream is STILL running at the moment `relinquishFill` fires, the
   * ordinary `candidate-relinquished` wording ("Filling stopped") would be a FALSE claim -- batches
   * for it keep landing after this call returns. `untiledStreamHandle !== null` is read here, at
   * emission time, so the flag always reflects THIS instant's own truth, never a stale snapshot. */
  function emitResidencyRelinquished(): void {
    if (!canvas) return;
    const { totalResidentFeatures } = canvas.getResidentCounts();
    const untiledStillRunning = untiledStreamHandle !== null;
    deps.onResidencyStatusChange?.({
      kind: "candidate-relinquished",
      residentFeatureCount: totalResidentFeatures,
      untiledStreamStillRunning: untiledStillRunning ? true : undefined,
    });
    // M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35: recorded AFTER dispatch, from the SAME
    // read the dispatched field itself used -- `lastEmittedRelinquishedUntiled`'s own doc comment
    // (above) has the full account of what this lets the untiled sink's own `onTerminal` do later.
    lastEmittedRelinquishedUntiled = untiledStillRunning;
  }

  // Viewport-residency cut P6a, Defect A: tile keys this session cancelled itself because it already
  // knew the remainder of that tile's own stream could not be admitted (`ingestAndMaybeEstablishFrame`'s
  // own `outcome.overBudget` branch, principle 7 -- stop decoding-to-discard). `onTileSuperseded` reads
  // this to tell "self-cancelled for budget reasons, keep what was admitted, mark partial" apart from
  // an ordinary out-of-view supersede, which drops the tile's residency entirely -- the two are
  // structurally different outcomes for `WorkingCanvasHandle`, not distinguishable from `tileKey`/
  // `streamHandle` alone. `.delete` (not `.has`) below consumes the entry synchronously, in the same
  // call this session's own `manager.cancelTile` triggers `onTileSuperseded` from -- there is no
  // asynchronous window between the two (`TileViewportStreamManager.cancelTileStream` calls it inline).
  const budgetCancelledTileKeys = new Set<string>();

  /** Viewport-residency cut P6d (the sticky-partial exit's own proof). Per-tile: whether EVERY batch
   * the tile's CURRENT stream (`streamHandle`) has delivered so far arrived untrimmed
   * (`!outcome.overBudget`, `ingestAndMaybeEstablishFrame` below). Consumed -- read, then deleted --
   * at that same stream's own `manager.onTerminal` callback: `terminal.kind === "Completed"` AND this
   * flag still `true` is exactly `TileResidentSet.markTileComplete`'s own required proof ("a refetch
   * generation that delivered everything untrimmed and reached its own natural Completed terminal" --
   * see that method's own doc comment, `tileResidentSet.ts`). Keyed by tile key, not stream handle
   * alone: `TileViewportStreamManager` guarantees at most one in-flight stream per tile key at a time,
   * so a batch whose OWN `streamHandle` differs from what this map has on file for that tile names
   * exactly "a new generation has begun" -- the stored `streamHandle` is what lets `onBatch` tell that
   * apart from "another batch of the SAME generation" without a separate counter. An entry whose
   * stream never reaches `Completed` (cancelled, self-cancelled for budget, failed, superseded) is
   * simply abandoned here with no partial-clearing consequence -- exactly `TileEntry.partial`'s own
   * "only a clean re-fetch can prove it" contract. Never populated for `INITIAL_TILE_KEY`: the untiled
   * first look has its own, separate, always-fully-cleared partial mechanism (`untiledRowsSeen`'s own
   * row-limit check below), never the sticky, evict-can-never-reach-it kind this map exists for. */
  const tileGenerationUntrimmed = new Map<string, { streamHandle: string; allUntrimmed: boolean }>();

  /** Architect re-verification, viewport-residency cut P6b, item 7: extracted to a named function
   * (previously inlined directly in the `residency` accessor below) so Item A's `emitResidencyStatus`
   * can read the SAME declared-margin fact `fillActivity`'s own `hasHeadroom` input needs, without a
   * second, possibly-diverging copy of this arithmetic. See the constant's own doc comment for why
   * `HEADROOM_REFETCH_FRACTION`, not "any room at all", is the declared margin. */
  function hasHeadroom(): boolean {
    return (canvas?.getResidentCounts().totalResidentVertices ?? 0) < HEADROOM_REFETCH_FRACTION * MAX_RESIDENT_VERTICES;
  }

  const manager = new TileViewportStreamManager({
    dataset,
    // P7: `deps.tileGridLevel ?? undefined` collapses BOTH "never passed" (`undefined`) and the
    // selector's own "unset" value (`null`) to the same `undefined` the constructor's own
    // `opts.level ?? DEFAULT_TILE_GRID_LEVEL` fallback already handles -- see `tileGridLevel`'s own
    // doc comment above for why that reproduces this session's pre-P7 behavior exactly when unset.
    level: deps.tileGridLevel ?? undefined,
    columns: deps.columns,
    residency: {
      // Defect A: "planning treats partial as non-resident" -- `isTileCompleteInCandidateSet`, not
      // the older, weaker `isTileResidentInCandidateSet` (which stays `true` for a partial tile; that
      // meaning is still needed elsewhere, e.g. `ingestAndMaybeEstablishFrame`'s own "genuinely no
      // data at all" diagnostic listing below, so it was not repurposed here).
      isTileResident: isTileWhole, // a tile whose latest stream failed, or that a Cancel stopped, is asked for again too
      // Architect re-verification, viewport-residency cut P6b, item 7: tightened to a DECLARED margin
      // below the hard ceiling, not "any room at all" -- before this fix, `hasHeadroom` read `true` for
      // literally one vertex of headroom under `MAX_RESIDENT_VERTICES`, which let a partial tile back
      // into planning (Defect A's own drain-stop exception), immediately re-mint a stream, receive its
      // first batch, get trimmed to near-zero admitted rows by the SAME budget check it just barely
      // cleared, and cancel again -- a re-scan/trim/cancel thrash for near-zero benefit, exactly what
      // the architect's item 7 names. `HEADROOM_REFETCH_FRACTION` (`canvas/limits.ts`) is the fix: headroom now
      // means "genuinely below `HEADROOM_REFETCH_FRACTION` of budget," not "below budget by any
      // amount" -- one full tile's own worth of margin re-pays finding-4's per-tile first-batch cost
      // (kernel finding 4: a tighter viewport is a slower first batch) once per pan, instead of paying
      // it again for a re-fetch admitting next to nothing. The alternative considered (recording a
      // near-zero-admission tile as a "contaminant" and refusing to re-plan it specifically) was
      // superseded by this: tightening the margin fixes the thrash for every tile uniformly, without
      // needing to track a second, tile-specific "was this a wasted re-fetch" history of its own.
      hasHeadroom,
    },
    onBatch: (tileKey, streamHandle, batchSeq, payload, filter) => {
      countTileStreamIssuedOnce(tileKey); // catches a queued-then-issued tile never seen in `issued`
      deps.onTileRequestIssued?.(filter);
      ingestAndMaybeEstablishFrame(tileKey, streamHandle, batchSeq, payload, filter);
    },
    onTileSuperseded: (tileKey) => {
      countTileStreamEndedOnce(tileKey);
      // Defect A: a self-cancel for "remaining could not be admitted" keeps whatever was already
      // ingested (already marked partial at ingest -- see `ingestAndMaybeEstablishFrame`) and marks
      // the tile partial again here defensively (idempotent, sticky) rather than blanking it via
      // `clearTile` -- an ordinary out-of-view supersede (this set does NOT contain the key) still
      // clears the tile's residency entirely, unchanged from before this piece.
      if (budgetCancelledTileKeys.delete(tileKey)) {
        canvas?.markTilePartial(tileKey);
      } else {
        canvas?.clearTile(tileKey);
      }
      // P6d: this tile's own generation (if any -- a superseded tile may never have delivered a
      // batch at all) is abandoned, never completed -- no partial-clearing consequence, and no stale
      // entry left behind for a LATER generation's own tracking to be confused by.
      tileGenerationUntrimmed.delete(tileKey);
      syncScanLiveness(); // P5f should-fix 3: a tile just left this manager's tracked set
      // S2 (reviewer gate, residency-debt cut 1b, "Item B's own surfacing obligation"): the settling
      // moment itself now emits, rather than the signal waiting for the next batch/camera-change to
      // become visible -- see `suppressNestedSupersededEmit`'s own doc comment (above) for why this call
      // is guarded (an enclosing call site may be about to call `emitResidencyStatus()` again itself).
      //
      // S-b (re-reviewer gate, residency-debt cut 1b; corrected at the mint-window piece's build gate):
      // three call sites in this module can synchronously recurse into `onTileSuperseded`
      // (`ingestAndMaybeEstablishFrame`'s self-cancel, `handleViewportChange`'s re-plan,
      // `reissueUnrestricted`'s full clear), and each wraps the one manager call that can do so in
      // `suppressNestedSupersededEmit = true` for its entire duration (S-a, above), so the emission
      // below never runs from them. `manager`'s own `relinquishOutstanding` and `stop` never call
      // `onTileSuperseded`. Entry 66 (b)'s second batch adds `drainQueueIfRoom`'s drop-at-drain, which
      // by this comment's first reading finds a queued tile out of view only inside `onCameraChange`'s
      // own prune, i.e. inside `handleViewportChange`'s already-guarded call. One route is not
      // guarded: the manager's session end (`TileViewportStreamManager.endSession`, reached through
      // `notifySessionEnded` from the untiled sink's `onTerminal` and from `App.tsx`'s session-ended
      // event route, and from a tile's own session-ended terminal or mint refusal) runs `clearAll`,
      // whose `cancelTileStream` reports each in-flight tile here; when the tile it reports is the last one tracked (none queued or being minted, which `clearAll` then drops unreported),
      // the emission below runs once, before `endCandidateSession` clears every tile. Otherwise the S2
      // settling-moment obligation is carried by `onTerminal`'s own identical emit, below.
      if (!suppressNestedSupersededEmit && manager.trackedTileCount === 0) emitResidencyStatus();
    },
    onTerminal: (tileKey, streamHandle, terminal) => {
      // Counts in a stream that terminated without ever delivering a batch.
      if (!countedOutAtSessionEnd.includes(tileKey)) countTileStreamIssuedOnce(tileKey);
      deps.onTileRequestIssued?.(currentFilter);
      countTileStreamEndedOnce(tileKey);
      // Item B's own scope: the candidate arm's over-budget state is maintained elsewhere in this
      // module. A genuine stream FAILURE (as opposed to a declared-ceiling condition, which this arm
      // never raises) is logged here, and its cause is told to the App once for each code (`tellLoadFailure`),
      // which shows it on the strip and in Problems (ADR-010 rule 7).
      logSessionEvent("candidate-tile-terminal", `${tileKey} ${streamHandle}: ${terminal.kind} — ${terminal.detail}`);
      tellLoadFailure(terminal);
      // Viewport-residency cut P6d (the sticky-partial exit): `manager.onTerminal` is never called
      // for a self-cancel (`TileViewportStreamManager.mintAndStart`'s own `selfCancelledHandles`
      // short-circuit) -- every terminal reaching HERE is a genuine one, never one this session
      // itself triggered. `terminal.kind === "Completed"` combined with this generation's own
      // `allUntrimmed` flag (still bound to THIS `streamHandle` -- a stale, already-superseded
      // generation's tracking entry would have a DIFFERENT stored handle and is correctly ignored)
      // is exactly the proof `TileResidentSet.markTileComplete` needs: every batch this refetch
      // delivered arrived untrimmed, and the stream reached its own natural end (that end clears the partial mark alone: the tile still reads incomplete while a row it lost is not on the map), never cut off by
      // this session's own budget-exhaustion cancel (that path keeps the tile partial via
      // `budgetCancelledTileKeys` above, and never reaches a `Completed` terminal here at all).
      const generation = tileGenerationUntrimmed.get(tileKey);
      if (terminal.kind === "Completed" && generation?.streamHandle === streamHandle && generation.allUntrimmed) {
        canvas?.markTileComplete(tileKey);
      } else if (terminal.kind === "Completed" && generation?.streamHandle !== streamHandle) {
        // Entry 84 (`FILTER-84-85-PREREGISTRATION.md` §3.2, the human's own words: "the zero-row
        // terminal marks the tile resident"). No generation entry bound to THIS `streamHandle` is
        // exactly "this stream delivered no batch": `ingestAndMaybeEstablishFrame` (below) writes
        // that entry on every tile batch it ingests, keyed by the delivering handle, and every
        // terminal/supersede deletes it -- so a stale entry from a PRIOR generation reads as "no
        // batch this generation" here, the same generation check the batch path itself applies, and
        // never as a delivery this stream never made. The stream is a clean, genuine `Completed`
        // (the branch condition above; a self-cancel never reaches this callback at all, and a
        // supersede reports through `onTileSuperseded`), so the tile's own bbox really does hold
        // nothing under the query that asked for it -- under a filter, that is most covering tiles.
        // Marking it resident-empty is what lets `isFillComplete` (above) read it as loaded:
        // `TileResidentSet.markTileResidentEmpty` creates a non-partial entry holding no batches, so
        // `isTileComplete` reads `true` for it, and the resident vertex total it contributes is zero
        // -- no threshold, ceiling, eviction rule or status wording is touched by this. A stream
        // that ends any other way (cancelled, superseded, failed) is unchanged: those never satisfy
        // `terminal.kind === "Completed"`, and the `failedCoveringTerminals` record just below still
        // sees every one of them.
        canvas?.markTileResidentEmpty(tileKey);
      }
      tileGenerationUntrimmed.delete(tileKey);
      // Piece 2(ii) (residency-debt cut 1b, entry 36): the typed-partiality record, set here BEFORE the
      // S2 emission check just below -- order matters, so the emission sees the recorded failure, never
      // a stale empty set. REPLACES B1's own `hasPlanned = false` latch (see `hasPlanned`'s own doc
      // comment, above, for the full account of what this replaces and why) -- deliberately
      // UNCONDITIONAL in the identical way B1's own latch was (any non-`Completed` terminal, not only
      // one for a tile absent from `lastCoveringTileKeys`): every terminal reaching HERE is genuine,
      // never self-cancelled (this callback's own doc comment above), so there is no "ordinary, still-
      // named covering tile" case this would be wrong to also record.
      if (terminal.kind !== "Completed") failedCoveringTerminals.set(tileKey, terminal.kind);
      // The tile's own record, beside it: a plan clears the one above, only a clean end of this tile's stream (or a reissue) clears this one.
      if (terminal.kind === "Completed") tilesEndedShort.delete(tileKey);
      else tilesEndedShort.add(tileKey);
      askUnplacedRowsIfDue();
      syncScanLiveness(); // P5f should-fix 3: this tile's own stream just reached a terminal state
      // S2 (reviewer gate, residency-debt cut 1b): see `onTileSuperseded`'s own identical addition just
      // above for the full account -- the same "the settling moment itself" now-emits obligation applies
      // to a genuine terminal exactly as it does to a supersede.
      if (manager.trackedTileCount === 0) emitResidencyStatus();
    },
    // The stream-refusal piece S1 (§2.2 (a)): a tile dropped without a stream (its mint refused past
    // the bounded requeue, or its `dataPlaneAttach` failed) ends its work here as a terminal would.
    // Nothing goes into `failedCoveringTerminals`, and no `canvas.clearTile`: nothing of it was drawn.
    onTileDropped: () => {
      countLetGoTilesOut();
      askUnplacedRowsIfDue();
      syncScanLiveness();
      if (manager.trackedTileCount === 0) emitResidencyStatus();
    },
    // **P3b §2a(iii): the owner's half of boundary 4, on the tiled arm.** Reached from every one of
    // the places this arm can learn the fact -- a tile stream's terminal, the untiled
    // first-look stream's terminal (through `manager.notifySessionEnded`, below), a tile
    // mint's own pre-check refusal, and the refusal or the terminal of the request for the unplaced
    // rows -- because all of them go through `TileViewportStreamManager
    // .endSession`, which is the one place that calls this.
    onSessionEnded: (detail) => endCandidateSession(detail),
    // The statement gives way to a tile: cancelled before the tile's ticket is asked for, and asked for again at the next rest. Not a Cancel by the user.
    onBeforeTileIssue: () => {
      if (unplaced.kind !== "running") return;
      const stream = unplaced.stream;
      cancelUnplacedRows();
      logSessionEvent("candidate-unplaced-rows-gave-way", `${stream ?? "its ticket was being minted"}: cancelled because a tile is asked for`);
    },
  });

  /**
   * **P3b §2a(iii): clear the residency this session holds, then tell the App.**
   *
   * **Called at most once, and the guard that makes that true is the manager's, not a second one
   * here.** `TileViewportStreamManager.endSession` latches before it calls `onSessionEnded`, and
   * every route into this function -- a tile terminal, the untiled terminal (through
   * `notifySourceChanged`), and a tile mint's pre-check refusal -- goes through that one method.
   * A latch of this session's own was written first and then removed: no test could reach it, and a
   * branch no input can take is a claim about the code rather than a property of it (recorded as a
   * finding in `OWNER-INVALIDATION-PREREGISTRATION.md` §10). What the at-most-once property rests
   * on is asserted, through the real seam, by
   * `candidateArmSession.test.ts`'s "the owner is told once, whichever sink or however many
   * terminals".
   *
   * **Cleared through the interface this session already has** -- `canvas.clearAllTiles()`
   * (`WorkingCanvas.tsx:196-200`, implemented `:1656`), the same call `reissueUnrestricted` already
   * makes on a filter reissue. No new canvas method. It also clears the untiled first look, whose
   * batches are ingested under `INITIAL_TILE_KEY` (`candidateArmSession.ts:1295`) and therefore live
   * in the same `TileResidentSet`.
   *
   * **What is NOT done here, and why.** No `resetFitForNewGeneration()`: a fit anchor is a camera
   * fact, and there is no new generation to fit -- the session is over until the dataset is
   * reopened, which remounts the canvas and discards the anchor with it. No status and no pick
   * latch: the App owns both surfaces, and it is the App's handler that states the consequence.
   */
  function endCandidateSession(detail: string): void {
    sessionEnded = true;
    refusedLookStanding = false;
    // Amendment 4 item 8: cancels a running untiled stream through the existing
    // `cancelUntiledStream` -- the same self-cancel-marking cancel `relinquishFill`'s own
    // frame-exists path and `stop()`'s teardown both reuse -- so the untiled `onBatch`'s existing
    // `untiledStreamHandle !== stream` check drops any batch still on the wire for it. A no-op when
    // no untiled stream is currently running.
    cancelUntiledStream();
    cancelUnplacedRows();
    countedOutAtSessionEnd = countLetGoTilesOut();
    canvas?.clearAllTiles();
    logSessionEvent(
      "candidate-session-ended-source-changed",
      `${dataset}: every resident tile cleared; no further plan until reopen — ${detail}`
    );
    deps.onSessionEnded?.(detail);
  }

  function ingestAndMaybeEstablishFrame(
    tileKey: string,
    streamHandle: string,
    _batchSeq: number,
    payload: Uint8Array,
    filter: Filter | null
  ): void {
    if (!canvas) return;
    // The look's earlier rows were taken in and its entry is gone (a cascade): the map starts a new entry with this batch.
    if (tileKey === INITIAL_TILE_KEY && untiledRowsSeen > 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;
    const outcome = canvas.pushTileBatch(tileKey, streamHandle, _batchSeq, payload, filter);
    if (tileKey === INITIAL_TILE_KEY && (outcome.overBudget || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true; // this batch cut a row of the look, or made the map let the look's entry go
    // Item C/D evidence (this piece's own smoke-validation criterion): dedupe/eviction counters are
    // console-visible via `WorkingCanvas.tsx`'s own `traceTileIngest` call, right where `pushTileBatch`
    // computes `outcome` -- `diagnostics/renderTrace.ts` is this codebase's own "console-only
    // diagnostic instrumentation" sink (its own top doc comment), unlike `logSessionEvent`
    // (`diagnostics/log.ts`), which persists to a Rust-side session log a CDP-driven harness's own
    // console capture never observes -- the wrong sink for evidence a smoke run needs to SEE.
    //
    // P5f complex-gate should-fix 4: this function no longer establishes the grid frame itself --
    // `tileGrid.ts`'s own doc comment declares the anchor as the untiled first look's batches "all
    // ... unioned", not its first delivering batch alone. `latestUnionedExtent` tracks the running
    // union `outcome.fitAnchor` here (fed by every batch, tile-keyed or `INITIAL_TILE_KEY`;
    // `TileBatchIngestOutcome.fitAnchor`'s own doc comment names it "the dataset-lifetime union of
    // every batch extent this instance has ever admitted"); the untiled query's own `onTerminal`
    // (`issueUntiledQuery` below) is the one place that actually calls `establishFrameFromExtent`,
    // once, at that stream's own natural end.
    latestUnionedExtent = outcome.fitAnchor;
    // Architect re-verification, viewport-residency cut P6b, item 2b: only the untiled first
    // look's own rows count toward `UNTILED_FIRST_LOOK_ROW_LIMIT` -- a real tile's own per-tile query
    // (`mintAndStart`'s `limit: null`) is never row-limited, so it has no "terminated by the limit"
    // terminal to distinguish in the first place.
    if (tileKey === INITIAL_TILE_KEY) {
      untiledRowsSeen += outcome.rowsAdmitted + outcome.duplicatesDropped;
      // Entry 48 (a) THIRD attempt, design item 2: unioned from THIS batch's own admitted-rows
      // extent (`outcome.batchExtent`, `tileIngest.ts`'s post-trim/post-dedupe reading) -- never from
      // `outcome.fitAnchor`/`latestUnionedExtent` above, which a real GRID tile batch also feeds. A
      // real tile batch never reaches this branch (it is keyed elsewhere), so this field cannot be
      // tainted by tiling by construction, not merely by discipline.
      firstLookRunningExtent = unionBbox(firstLookRunningExtent, outcome.batchExtent);
    } else {
      // Viewport-residency cut P6d (the sticky-partial exit's own proof): fold this batch's own
      // untrimmed-ness into the tile's CURRENT generation, keyed by `streamHandle` -- a batch whose
      // handle differs from what this map has on file names a fresh generation (a refetch has begun),
      // so `allUntrimmed` resets to `true` before this batch's own outcome is ANDed in, rather than
      // inheriting a PRIOR generation's history. `manager`'s own `onTerminal` (above) reads this at
      // the stream's own `Completed` terminal.
      const existingGeneration = tileGenerationUntrimmed.get(tileKey);
      const carriedOver = existingGeneration?.streamHandle === streamHandle ? existingGeneration.allUntrimmed : true;
      tileGenerationUntrimmed.set(tileKey, { streamHandle, allUntrimmed: carriedOver && !outcome.overBudget });
    }
    // Row 34, choice 1: a first look whose cut rows all lie outside the known shown view raises no flag (`cutOnlyOutsideView`; only `INITIAL_TILE_KEY` ever sets it).
    if (outcome.overBudget && outcome.cutOnlyOutsideView !== true) {
      // S2 (reviewer gate, close-out fix piece): a THUNK, not an eagerly-computed array -- see
      // `TileViewportStreamManager.setOverBudget`'s own doc comment. This filter's own result feeds
      // ONLY `unrequestedTilesOverBudget`, whose sole reader anywhere in this codebase is that
      // getter's own unit test (`tileViewportStreamManager.test.ts`) -- computing it eagerly on
      // every over-budget batch ingest did this filtering work for a value nothing in `src/` ever
      // reads back.
      manager.setOverBudget(true, () => [...lastCoveringTileKeys].filter((k) => !canvas.isTileResidentInCandidateSet(k)));
      // Viewport-residency cut P6a, Defect A (principle 7 -- stop decoding-to-discard): this tile's
      // own batch was just trimmed to the budget boundary -- evicting everything evictable already
      // could not make room for it (`ingestTileBatch`'s own `overBudget` contract) -- so the manager
      // already knows any further bytes still in flight for THIS tile's own stream cannot be admitted
      // either; "the manager knows remaining ≈ 0." Cancelling now, rather than letting more batches
      // arrive only to be decoded and trimmed to nothing, is that fact acted on. Never for
      // `INITIAL_TILE_KEY`: the untiled first-look stream has its own separate lifecycle
      // (`issueUntiledQuery` below), never tracked by `manager` at all -- `manager.cancelTile` would
      // be a silent no-op for it regardless, but the exclusion is named here to keep the intent
      // explicit rather than relying on that no-op. `budgetCancelledTileKeys` is what lets
      // `onTileSuperseded` (this session's own manager construction) tell this self-cancel apart from
      // an ordinary out-of-view supersede, so the tile's already-admitted (partial) content is KEPT,
      // never blanked.
      if (tileKey !== INITIAL_TILE_KEY) {
        budgetCancelledTileKeys.add(tileKey);
        // S2: see `suppressNestedSupersededEmit`'s own doc comment above -- `manager.cancelTile`'s
        // in-flight case resolves SYNCHRONOUSLY (no `await` before `onTileSuperseded` fires), so a
        // self-cancel that leaves `trackedTileCount === 0` would otherwise double-dispatch alongside
        // this function's own trailing `emitResidencyStatus()` call, below.
        //
        // S-a (re-reviewer gate, residency-debt cut 1b): `try`/`finally`, not a bare set/reset pair --
        // if `manager.cancelTile` (or anything it synchronously calls, including a nested
        // `emitResidencyStatus()` this guard itself exists to suppress) ever threw, a bare
        // `suppressNestedSupersededEmit = false;` below it would never run, leaving the guard stuck
        // `true` forever: every LATER, genuinely-unnested `onTileSuperseded` emission would then be
        // silently swallowed for the rest of this session's own lifetime -- a silent, permanent loss of
        // the S2 settling-moment obligation, never surfaced anywhere. `finally` runs regardless.
        suppressNestedSupersededEmit = true;
        try {
          void manager.cancelTile(tileKey);
        } finally {
          suppressNestedSupersededEmit = false;
        }
      }
    }
    evictedTileCountSession += outcome.evictedTileKeys.length;
    // The automatic fit just replaced the view a move planned or is waiting to plan (`hasPlanned`: planned; `pendingViewportChange`: waiting): the view now shown goes into the ordinary wait, the last box wins.
    // A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false until the next change of the view or the next plan, so a fit that comes before that starts nothing.
    // A later move or a new look takes its place. A canvas of no size gives no box, and this block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay
    // unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence.
    if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
      const box = canvas.shownViewportBbox?.() ?? null;
      if (box !== null) {
        pendingViewportChange = true;
        debounced.call(box);
      }
    }
    // Viewport-residency cut P4: every ingest may have moved `manager.overBudget` or the resident
    // feature count -- recompute and forward the declared-partial-view status after each one.
    askUnplacedRowsIfDue(); // the cancel above can have stopped the last tracked tile, which brings no terminal
    emitResidencyStatus();
    syncScanLiveness(); // P5f should-fix 3: establishing the frame can start tile planning downstream
  }

  /** P5f complex-gate should-fix 4: derives the tile grid frame's own anchor from `extent` (the
   * untiled first look's own FULL running union, `latestUnionedExtent`) and establishes it --
   * `establishGridFrame`'s own "no-op past the first call" contract makes this safe to call again on
   * a later generation's own reissue (the underlying frame never actually moves after the first real
   * dataset session's own establishment; only this function's local `frameEstablished` bookkeeping
   * updates). A no-op if `extent` is `null` (every batch this stream ever delivered carried no
   * geometry -- nothing to anchor a frame to; `mintAndStart`'s own "unreachable in practice" caveat
   * for a similar case applies here for the same reason: the untiled query establishing the very
   * frame everything else depends on is not expected to ever see this branch in a real session with
   * real data). */
  function establishFrameFromExtent(extent: AuthoritativeBbox | null): void {
    if (frameEstablished || !extent) return;
    const target = chooseFitTarget(extent);
    if (!target) return;
    manager.establishGridFrame(target, deps.crsUnit);
    const frame = manager.gridFrame;
    if (frame) {
      canvas?.establishTileGridContext(frame, manager.activeLevel);
      frameEstablished = true;
      // Re-review S5: one always-on session-log line, at the exact moment the frame freezes -- the
      // derived `baseSpan` (`deriveTileGridFrame`'s own `anchorSpan * PAD_FACTOR`, `tileGrid.ts`)
      // beside the observed union extent (`target`, the untiled first look's own COMPLETE union,
      // `chooseFitTarget(extent)`'s input) it was derived FROM. By construction the two agree at this
      // one instant (`baseSpan` is a pure function of `target`'s own span); the point of logging it
      // is the frame-drift hypothesis's own observable -- a LATER point in the same session log (e.g.
      // a full-trace run's own final "zoom to layer" union) can be compared against this one
      // establishment-time record to see whether the anchor the frame froze on ever drifted away from
      // the dataset's own real extent. `logSessionEvent` (not `traceViewportQuery`'s render-trace
      // class): this is a persisted, Rust-side session-log fact meant for a later diagnosis session to
      // read back, not a console-only line a live CDP capture would need to see in the moment.
      logSessionEvent(
        "candidate-grid-frame-established",
        `dataset=${dataset} baseSpan=${frame.baseSpan} originX=${frame.originX} originY=${frame.originY} ` +
          `level=${manager.activeLevel} observedUnion={xmin:${extent.xmin},ymin:${extent.ymin},xmax:${extent.xmax},ymax:${extent.ymax}}`
      );
    }
  }

  /** Piece 1/2(iii) (residency-debt cut 1b, entries 35/36): reported, never dropped -- the same
   * "reported, not dropped" discipline `tileViewportStreamManager.ts`'s own `logRejectedCancel`
   * applies to a rejected tile-stream cancel, restated here for the untiled stream (its own,
   * session-owned lifecycle, never routed through that module). Never thrown -- a cancel's own caller
   * here is not awaiting a correctness result from it either. */
  function logRejectedUntiledCancel(streamHandle: string, err: unknown): void {
    logSessionEvent(
      "untiled-stream-cancel-rejected",
      `${streamHandle}: cancel rejected -- ${err instanceof Error ? err.message : String(err)}`
    );
  }

  /** Piece 1 (residency-debt cut 1b, entry 35): the shared machinery `relinquishFill`'s own frame-
   * exists cancel, a reissue, the session's end and `stop()`'s teardown cancel all reuse -- study `issueUntiledQuery`'s sink and how
   * `stop()` cancelled this stream BEFORE this piece (a bare `skpCancel(...).catch(() => {})`, no
   * suppression) was the instruction; this is the reused/hardened result: marks the handle
   * self-cancelled BEFORE issuing the real `skpCancel`, so the sink's own `onTerminal` (above) never
   * misreports the resulting terminal as a genuine failure. A no-op when no untiled stream is currently
   * running. Returns the cancelled handle (or `null`), so a caller that needs it for its own reporting
   * (`relinquishFill`'s own BS2 log line) does not have to re-read `untiledStreamHandle` after it has
   * already been cleared here. */
  function cancelUntiledStream(): string | null {
    if (untiledStreamHandle === null) return null;
    const handle = untiledStreamHandle;
    selfCancelledUntiledStreams.add(handle);
    untiledStreamHandle = null;
    void skpCancel(handle).catch((err) => logRejectedUntiledCancel(handle, err));
    return handle;
  }

  async function issueUntiledQuery(bbox: Bbox | null, filter: Filter | null): Promise<RequestOutcome> {
    const lookGeneration = untiledLookGeneration; // before any await: this look's own generation
    if (stopped) return { kind: "stopped" };
    // Viewport-residency cut P3i-c (gap G-B): mirrors `ViewportStreamManager.requestViewport`'s own
    // `traceViewportQuery` call -- always-on render-trace (never instrument-gated), fired on this
    // session's own untiled "first look"/reissue attempt, the candidate arm's own analogue of
    // baseline's initial unfiltered query.
    traceViewportQuery(dataset, bbox, null);
    lookMintingGeneration = lookGeneration;
    // P5f complex-gate should-fix 4: BOUNDED now (`UNTILED_FIRST_LOOK_ROW_LIMIT`), where this call
    // used to pass `limit: null` (unbounded) and rely on an early self-cancel once the frame was
    // established from the first batch alone -- see `establishFrameFromExtent`'s own doc comment and
    // `tileGrid.ts`'s top doc comment for the full account of why this changed. Propagates a refusal
    // (`SkpCallError`) unchanged -- see this module's own doc comment.
    let stream: string;
    try {
      ({ stream } = await viewportQuery(dataset, bbox, null, encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT)), filter, deps.columns));
    } catch (err) {
      endRefusedLook(lookGeneration, err, filter, bbox);
      throw err;
    }
    if (stopped) {
      await skpCancel(stream).catch(() => {});
      return { kind: "stopped" };
    }
    let attach: Awaited<ReturnType<typeof dataPlaneAttach>>;
    try {
      attach = await dataPlaneAttach();
    } catch (err) {
      void skpCancel(stream).catch((cancelErr) => logRejectedUntiledCancel(stream, cancelErr));
      endRefusedLook(lookGeneration, err, filter, bbox);
      throw err;
    }
    if (stopped) {
      await skpCancel(stream).catch(() => {});
      return { kind: "stopped" };
    }
    // Amendment 4 item 8 (the wave-1 fold-in, candidate arm's own untiled sink): the session-ended
    // latch read beside `stopped`, same guarded position -- a late-minted untiled ticket, resolved
    // after an event-route end already set this latch, is cancelled and never admitted (never
    // assigned to `untiledStreamHandle` below).
    if (sessionEnded) {
      await skpCancel(stream).catch(() => {});
      return { kind: "session-ended" };
    }
    // The latches first, then the generation, as baseline's `requestViewport` orders them: a later
    // reissue began while this ticket was minted, so it is cancelled and its stream never started.
    if (lookGeneration !== untiledLookGeneration) {
      await skpCancel(stream).catch(() => {});
      return { kind: "superseded" };
    }
    untiledStreamHandle = stream;
    lookMintingGeneration = null;
    syncScanLiveness(); // P5f should-fix 3: the untiled first-look/reissue stream just became outstanding
    let nextSeq = 0;
    if (isInstrumentedBuild()) {
      recordResidencyStreamIssued();
    }
    const sink: StreamSink = {
      onOpen: () => {},
      onBatch: (batchPayload) => {
        // Superseded by a later reissue, which cancels the look and clears the handle: either term drops the batch.
        if (untiledStreamHandle !== stream || lookGeneration !== untiledLookGeneration) return;
        // Viewport-residency cut P3i (RESIDENCY-PREREGISTRATION.md §12 Amendment 15): DEV-only --
        // this session IS the manager for the untiled "first look" stream (no separate
        // `TileViewportStreamManager` object owns it), so this is the earliest client-observable
        // moment for its own data-plane bytes, mirroring `viewportStreamManager.ts`'s own hook.
        if (isInstrumentedBuild()) {
          recordResidencyBatchArrived();
        }
        const seq = nextSeq++;
        // P5f complex-gate should-fix 4: no longer self-cancels here on the first delivering batch --
        // the untiled "first look" now runs to its own natural terminal (bounded by
        // `UNTILED_FIRST_LOOK_ROW_LIMIT`, `issueUntiledQuery`'s own doc comment) so
        // `establishFrameFromExtent` can anchor the grid frame on the WHOLE stream's own union, not
        // this one batch alone -- see `onTerminal` below, and `tileGrid.ts`'s top doc comment for the
        // full account of why the anchor must be the complete union.
        ingestAndMaybeEstablishFrame(INITIAL_TILE_KEY, stream, seq, batchPayload, filter);
      },
      onProgress: () => {},
      onTerminal: (terminal) => {
        // S-1 (re-reviewer gate, residency-debt cut 1b): captured BEFORE the handle-clear immediately
        // below -- an ORPHANED previous-generation untiled stream (`reissueUnrestricted` cancels it as it
        // starts the newer generation) can deliver its own late terminal here, when `untiledStreamHandle`
        // is `null` or points at a DIFFERENT, newer generation's stream. `wasCurrent` is what lets the log line, `lookDeliveredAll` and the M-1 re-emit below tell "this
        // generation's own terminal" apart from "a superseded generation's late arrival" -- gated on
        // it, per the reviewer, rather than only on the self-cancel set (which
        // does not say which generation held it). The reissue clears the handle as it raises the
        // generation, so the two terms of `wasCurrent` agree there.
        const wasCurrent = untiledStreamHandle === stream && lookGeneration === untiledLookGeneration;
        if (untiledStreamHandle === stream) untiledStreamHandle = null;
        // **P3b §2a(iii): the third sink, and the reason it needed its own test.** Before this
        // line, `isSessionEndedTerminal` (`isSourceChangedTerminal`, renamed §2d) was called at
        // exactly two product sites -- both streaming managers -- and this sink, which the
        // candidate session owns itself, tested no terminal code at all. A change detected on the
        // FIRST query of a tiled session (the likeliest place, §5 prediction 3) therefore ended
        // nothing on the client.
        //
        // Routed through the manager rather than calling `endCandidateSession` directly, so the
        // manager latches too: a session whose owner cleared its tiles while its manager kept
        // planning new ones is the half-ended state boundary 4 exists to prevent. The manager's
        // `onSessionEnded` brings it back here, once.
        //
        // Deliberately NOT gated on `wasCurrent`: the fact is about the dataset's session, not
        // about which generation's stream noticed it. An orphaned previous-generation stream that
        // learns the source changed has learned something true of the file every later generation
        // is also reading.
        if (isSessionEndedTerminal(terminal)) {
          manager.notifySessionEnded(terminal.detail);
          return;
        }
        if (isInstrumentedBuild()) {
          recordResidencyStreamEnded();
        }
        // Piece 2(iii) (residency-debt cut 1b, entry 36): no longer silent -- logged with the terminal
        // kind. A failure of this look is NOT written into `failedCoveringTerminals` (a-failed-first-look
        // form, sections 2.2 and 2.3): once a plan has run, that plan's own tiles decide failed, not
        // loaded or complete, and before any plan the look's own sentences below speak. Piece 1 (entry
        // 35): a SELF-cancelled terminal (`relinquishFill`'s own frame-exists cancel, or `stop()`'s
        // teardown cancel -- both add to `selfCancelledUntiledStreams` BEFORE calling `skpCancel`, the
        // same discipline `tileViewportStreamManager.ts`'s own `selfCancelledHandles` uses for tile
        // streams) is deliberately EXCLUDED from the log line here -- an operator cancel or a dataset
        // teardown is not a producer/transport/decode failure, and misreporting it as one would corrupt
        // the very record this piece exists to make honest. A look that a newer generation has replaced still
        // gets its line, cancelled or not, so that a replaced look can be counted in the log.
        const wasSelfCancelled = selfCancelledUntiledStreams.delete(stream);
        if (!wasSelfCancelled || lookGeneration !== untiledLookGeneration) {
          // S-1: the log line still fires either way (an orphaned terminal is still worth a
          // session-log record) -- but it now names a superseded terminal by name. No accounting
          // follows it: no look's failure is written into `failedCoveringTerminals` (a-failed-first-look
          // form, section 2.3), so a stale generation's failure can say nothing about the CURRENT
          // generation's view, and the plan's own tiles decide.
          logSessionEvent(
            "candidate-untiled-terminal",
            wasCurrent
              ? `${INITIAL_TILE_KEY} ${stream}: ${terminal.kind} — ${terminal.detail}`
              : `${INITIAL_TILE_KEY} ${stream}: ${terminal.kind} — ${terminal.detail} (superseded -- a later generation is already current, no accounting)`
          );
        }
        // The cause of this look's failure goes to the App. A look the app cancelled itself, and a superseded one, are never current (`cancelUntiledStream` clears the handle first).
        if (wasCurrent) tellLoadFailure(terminal);
        // Entry 48 (a) THIRD attempt: no terminal-time snapshot is taken here any more --
        // `firstLookRunningExtent` (above) is already correct at every instant a batch is admitted,
        // including a self-cancelled stream's own already-admitted batches (nothing about how the
        // stream ended matters to it), so there is nothing left for this terminal to write. The
        // removed snapshot (`firstLookExtent = latestUnionedExtent`, `wasCurrent`-gated) is exactly
        // where attempt 2 (`48c19ea`, M2) died: an operator-Cancel self-cancel clears
        // `untiledStreamHandle` before `skpCancel` (`cancelUntiledStream`, above), so its terminal
        // arrives `wasCurrent === false` and the snapshot line never ran -- the first look then had
        // nothing protecting it despite having genuinely admitted batches.
        // Nit 1 (re-reviewer gate, residency-debt cut 1b): skipped for a SELF-cancelled stream once the
        // manager's own grid frame already exists -- `establishFrameFromExtent`'s own "no-op past the
        // first call" contract means the underlying frame itself never moves either way, but calling it
        // anyway here would re-freeze this function's LOCAL `frameEstablished` bookkeeping (reset
        // `false` by `reissueUnrestricted` for a fresh generation even though `manager.gridFrame`
        // survives unchanged) against THIS generation's own union, truncated by the very cancellation
        // just recorded above -- re-emitting `candidate-grid-frame-established` with an
        // `observedUnion` that describes a frame that never actually moved. The genuine bootstrap path
        // (no self-cancel, or a self-cancel before any frame ever existed -- `stop()` during bootstrap)
        // is unchanged: P5f complex-gate should-fix 4's own establishment point still runs there.
        // The generation comes first: a look's terminal may establish the frame only while its own
        // generation is current. An earlier look's terminal, before or after the new look's mint,
        // establishes nothing, because `latestUnionedExtent` then holds only what the newer generation
        // admitted (the reissue resets it, and the `onBatch` term drops this look's later batches),
        // never this look's own union. Within the current generation the rule above stands, so a
        // self-cancel before any frame (`stop()` during the bootstrap) still establishes it from the
        // look's own union.
        if (lookGeneration === untiledLookGeneration && !(wasSelfCancelled && manager.gridFrame !== null)) {
          establishFrameFromExtent(latestUnionedExtent);
        }
        // Architect re-verification, viewport-residency cut P6b, item 2b: the two-terminal
        // distinction, honestly told apart. `untiledRowsSeen >= UNTILED_FIRST_LOOK_ROW_LIMIT` means
        // this look was truncated BY the row limit -- real rows may exist beyond what it ever saw, so
        // `INITIAL_TILE_KEY` is marked durably partial by construction, the same fact `markTilePartial`
        // already records for a budget-trimmed tile (Defect A's own machinery, reused here rather than
        // reimplemented). Fewer counted rows, a clean end and no row cut together mean the stream ran to its own genuine end --
        // left unmarked; `TileEntry.partial` already defaults to `false`, and there is nothing to
        // correct about a tile that is honestly complete.
        if (untiledRowsSeen >= UNTILED_FIRST_LOOK_ROW_LIMIT) {
          canvas?.markTilePartial(INITIAL_TILE_KEY);
        }
        if (wasCurrent) lookDeliveredAll = bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;
        // M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35, RULED 2026-09-05: the stale-status
        // fix. The sticky rule (`nextResidencyStatus`, `residencyStatus.ts`) keeps a standing
        // `candidate-relinquished` status alive until a query-issued-class transition -- which also
        // keeps a STALE `untiledStreamStillRunning: true` reading alive past the exact instant THIS
        // stream's own terminal makes that claim false. `wasCurrent` (S-1, which tells an orphan
        // from the current look; no look's failure is counted, a-failed-first-look form, section 2.3 -- an orphan's terminal says nothing about whether the CURRENT generation's
        // relinquished status is still honest) and `lastEmittedRelinquishedUntiled` (this module's own
        // doc comment on it, above) together identify exactly the one case that needs a re-emit: THIS
        // generation's own frameless-bootstrap relinquish is standing, and THIS is the stream it was
        // honest about. `emitResidencyRelinquished` reads `untiledStreamHandle` (already cleared above)
        // at emission time, so this re-emission is automatically the honest, field-omitted ordinary
        // variant -- `nextResidencyStatus`'s own switch never gates a `candidate-relinquished` event on
        // the sticky refusal (that refusal names only within/over-budget events), so this reaches the
        // standing status unconditionally, exactly the "relinquish-over-relinquish" case its own doc
        // comment already permits.
        const relinquishedReEmitted = wasCurrent && lastEmittedRelinquishedUntiled;
        if (relinquishedReEmitted) {
          lastEmittedRelinquishedUntiled = false;
          emitResidencyRelinquished();
        }
        askUnplacedRowsIfDue();
        // The stream-refusal piece S1 (§2.2 (b); Amendment 2 item 2, C-1): this generation's own first
        // look ended. After a plan, whatever its kind, the existing settled path recomputes the status:
        // when the last tile ended while this look ran, it found the view not settled, so with nothing
        // else outstanding this is the settling moment. Before any plan, only a failure speaks: nothing
        // else would ever settle the bar, so it says what is left.
        // An earlier look is never read as current once a reissue has begun: `wasCurrent` also compares
        // the look's own generation with `untiledLookGeneration`, so its terminal, before or after the new
        // look's mint, plans nothing, emits no status here, and no look records a failure (the plan's own tiles decide, a-failed-first-look form, section 2.3). Not covered (AUTONOMY
        // §31), timing inside one request round trip: a Cancel between a reissue and its mint, there to press only
        // while tiles run, does not stop the new look, which has no handle yet.
        if (wasCurrent && !wasSelfCancelled && !relinquishedReEmitted && (hasPlanned || terminal.kind !== "Completed")) {
          if (hasPlanned) {
            emitResidencyStatus();
          } else if (manager.gridFrame !== null && untiledRowsSeen > 0) {
            deps.onResidencyStatusChange?.({
              kind: "candidate-within-budget",
              residentFeatureCount: canvas?.getResidentCounts().totalResidentFeatures ?? 0,
              settled: "partial-failure",
            });
            firstLookFailureStanding = true; // as after the failure below: the next plan's send clears this sentence too
          } else {
            deps.onResidencyStatusChange?.({ kind: "candidate-first-look-failed", frame: manager.gridFrame !== null });
            firstLookFailureStanding = true;
          }
        }
        // open-first-look-fills-fit-view (its form's §2.1): the complement of S1's block above. Terms
        // (i) to (iii) are S1's guard and (iv) and (v) negate its last term, so at most one of the two
        // blocks acts on a terminal, and S1's has read `hasPlanned` before `handleViewportChange` sets it.
        // A Completed look with no plan this generation plans the box the canvas shows, called directly
        // so its tiles are tracked before the `syncScanLiveness()` below: no scan reset between look and fill.
        // Term (i) carries the generation (S1's comment above), so an earlier look's Completed terminal
        // inside the mint window plans nothing, and the new look's own terminal plans its fit view.
        if (
          wasCurrent && // (i)
          !wasSelfCancelled && // (ii)
          !relinquishedReEmitted && // (iii)
          !hasPlanned && // (iv)
          terminal.kind === "Completed" && // (v)
          !stopped && !sessionEnded && // (vi)
          !relinquishClearPending && // (vii): a relinquish in the frameless window stands until a camera change clears it (handleViewportChange)
          !pendingViewportChange // (viii): the pending change plans instead
        ) {
          const box = canvas?.shownViewportBbox?.() ?? null;
          if (box !== null && manager.gridFrame !== null) {
            logSessionEvent("candidate-first-look-view-planned", `{xmin:${box.xmin},ymin:${box.ymin},xmax:${box.xmax},ymax:${box.ymax}}`);
            handleViewportChange(box);
          }
        }
        syncScanLiveness(); // P5f should-fix 3: covers a genuine terminal (failure/complete/cancel)
      },
    };
    startStream({ url: attach.url, subprotocols: attach.subprotocols, ticketHandle: stream, sink });
    // Viewport-residency cut P3i-c (gap G-B): mirrors `ViewportStreamManager.requestViewport`'s own
    // `traceStreamIssued` call, fired at the same moment -- right after the real mint, never before.
    traceStreamIssued(dataset, stream);
    return { kind: "issued", streamHandle: stream };
  }

  /** A look refused at its mint or its attach ends a look: a plan made while it ran has its rest here.
   * First it leaves one line in the session log, for a look that a newer one has replaced too: the code, and `class` and `capacity` for
   * `engine.connections_exhausted`. Never the message or another field, which can hold what the user typed into the filter.
   * A current look refused for want of a connection while no plan stands (none was made, or a Cancel ended it) says so (`refused`), and sets the mark by which the next settled move asks again.
   * Not covered (AUTONOMY section 31), timing inside one request round trip: a Cancel pressed while this look's ticket is still being made, after a move was planned, sets `hasPlanned` back, so a refusal that comes then gives this sentence in place of the stopped one, though tiles may have drawn rows. */
  function endRefusedLook(lookGeneration: number, err: unknown, filter: Filter | null, bbox: Bbox | null): void {
    const code = err instanceof SkpCallError ? err.skpError.code : "unknown";
    const fields = err instanceof SkpCallError && code === "engine.connections_exhausted" ? { class: err.skpError.fields.class, capacity: err.skpError.fields.capacity } : {};
    logSessionEvent("candidate-look-refused", `${INITIAL_TILE_KEY}: ${code} ${JSON.stringify(fields)} filter=${filter === null ? "none" : "set"} area=${bbox === null ? "none" : "set"}`);
    if (lookGeneration !== untiledLookGeneration) return;
    lookMintingGeneration = null;
    if (!hasPlanned && code === "engine.connections_exhausted" && !stopped && !sessionEnded) {
      refusedLookStanding = true;
      firstLookFailureStanding = true; // as after a failed look: the next plan's send clears this sentence
      deps.onResidencyStatusChange?.({ kind: "candidate-first-look-failed", frame: manager.gridFrame !== null, refused: true });
    }
    if (!hasPlanned) return;
    askUnplacedRowsIfDue();
    syncScanLiveness();
    emitResidencyStatus();
  }

  /** The settled move after a refused look, where a plan cannot serve: with no tile frame the box of a map that never drew names no place in the data, and a file with no usable box column refuses every area. Asks for the
   * whole first look under the filter in force, with no area, and not while a look's ticket or attach is outstanding. Refused again, it leaves the mark and the sentence to the next move. */
  function askRefusedLookAgain(): void {
    if (lookMintingGeneration !== null) return;
    const filter = currentFilter;
    issueUntiledQuery(null, filter).then(
      (outcome) => {
        if (outcome.kind !== "issued") return;
        refusedLookStanding = false;
        firstLookFailureStanding = false;
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
        deps.onTileRequestIssued?.(filter);
      },
      // `endRefusedLook` has logged the refusal; only one that ends the session asks for more.
      (err) => {
        if (isSessionEndedRefusal(err)) manager.notifySessionEnded(refusalDetailOf(err as SkpCallError));
      }
    );
  }

  /** A row of the answer no longer on the map (its owner was let go while this key was protected). With `more` the key is partial by the limit, and nothing reads as lost. */
  function unplacedRowLost(): boolean {
    if (unplaced.kind !== "answered" || unplaced.more || canvas === null) return false;
    return canvas.isTileResidentInCandidateSet(UNPLACED_ROWS_TILE_KEY) && !canvas.isTileCompleteInCandidateSet(UNPLACED_ROWS_TILE_KEY);
  }

  /** Asks for the unplaced rows where they are due and the view is at rest: a plan has run since the last Cancel, and no tile, look or waiting camera change is outstanding.
   * `running` is set before any await, so the status and the scan see it at once. */
  function askUnplacedRowsIfDue(): void {
    if (stopped || sessionEnded || !hasPlanned || pendingViewportChange) return;
    if (manager.trackedTileCount > 0 || untiledStreamHandle !== null || lookMintingGeneration !== null) return;
    if (!isUnplacedRowsDue(unplaced, { lost: unplacedRowLost(), overBudget: manager.overBudget, attemptAllowed: !unplacedAsked })) return;
    unplacedAsked = true;
    unplaced = { kind: "running", stream: null, atShare: false };
    if (fillProgressOwed && !manager.overBudget) deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
    fillProgressOwed = false;
    void issueUnplacedRows();
  }

  /** Takes a running statement back to `due` and raises the attempt, also while its ticket is being minted. */
  function cancelUnplacedRows(): void {
    unplacedAttempt += 1;
    if (unplaced.kind !== "running") return;
    const { stream } = unplaced;
    unplaced = { kind: "due" };
    if (stream !== null) cancelUnplacedStream(stream);
  }

  function cancelUnplacedStream(stream: string): void {
    selfCancelledUnplacedStreams.add(stream);
    void skpCancel(stream).catch((err) => logSessionEvent("candidate-unplaced-rows-cancel-rejected", `${stream}: cancel rejected -- ${err instanceof Error ? err.message : String(err)}`));
  }

  /** The statement, on the pattern of `issueUntiledQuery`: no area, no limit, the current filter and the session's columns. */
  async function issueUnplacedRows(): Promise<void> {
    const generation = untiledLookGeneration;
    const attempt = ++unplacedAttempt;
    const filter = currentFilter;
    const isStale = () => stopped || sessionEnded || generation !== untiledLookGeneration || attempt !== unplacedAttempt;
    let minted: string | null = null;
    let attach: Awaited<ReturnType<typeof dataPlaneAttach>>;
    try {
      traceViewportQuery(dataset, null, null);
      minted = (await viewportQuery(dataset, null, null, null, filter, deps.columns, true)).stream;
      if (stopped || attempt !== unplacedAttempt) return void (await skpCancel(minted).catch(() => {}));
      attach = await dataPlaneAttach();
      if (isStale()) return void (await skpCancel(minted).catch(() => {}));
    } catch (err) {
      if (minted !== null) cancelUnplacedStream(minted);
      if (stopped || attempt !== unplacedAttempt) return;
      logSessionEvent("candidate-unplaced-rows-refused", refusalForLog(err));
      if (isSessionEndedRefusal(err)) return manager.notifySessionEnded(refusalDetailOf(err as SkpCallError));
      unplaced = err instanceof SkpCallError && err.skpError.code === "engine.no_covering_bbox" ? { kind: "unavailable" } : { kind: "failed" };
      syncScanLiveness();
      emitResidencyStatus();
      return;
    }
    const stream = minted;
    unplaced = { kind: "running", stream, atShare: false };
    if (isInstrumentedBuild()) recordResidencyStreamIssued();
    let nextSeq = 0;
    const sink: StreamSink = {
      onOpen: () => {},
      onBatch: (payload) => {
        if (unplaced.kind !== "running" || unplaced.stream !== stream || isStale()) return;
        if (isInstrumentedBuild()) recordResidencyBatchArrived();
        const seq = nextSeq++;
        if (unplaced.atShare || canvas === null) return; // past the share the rest is read for its count alone: neither decoded nor held
        const outcome = canvas.pushTileBatch(UNPLACED_ROWS_TILE_KEY, stream, seq, payload, filter);
        evictedTileCountSession += outcome.evictedTileKeys.length;
        if (outcome.overBudget) { // tested first, also where the share stands beside it
          cancelUnplacedStream(stream);
          unplaced = { kind: "cut-by-budget" };
          logSessionEvent("candidate-unplaced-rows-cut", `${stream}: cut at the render budget; the stream is cancelled`);
          syncScanLiveness();
          emitResidencyStatus();
        } else if (outcome.overTileLimit) {
          unplaced = { kind: "running", stream, atShare: true };
          logSessionEvent("candidate-unplaced-rows-cut", `${stream}: cut at ${MAX_UNPLACED_ROWS_VERTICES} vertices; the stream goes on and its later batches are not decoded`);
        }
      },
      onProgress: () => {},
      onTerminal: (terminal) => {
        const state = unplaced;
        const current = state.kind === "running" && state.stream === stream && !isStale() ? state : null;
        if (isSessionEndedTerminal(terminal)) {
          if (current !== null) unplaced = { kind: "due" }; // the stream has ended: nothing of it is left to cancel
          manager.notifySessionEnded(terminal.detail);
          return;
        }
        if (isInstrumentedBuild()) recordResidencyStreamEnded();
        if (!selfCancelledUnplacedStreams.delete(stream)) {
          const fact = "unread" in terminal ? `unread ${terminal.unread}, row limit reached ${terminal.rowLimitReached}` : terminal.detail;
          logSessionEvent("candidate-unplaced-rows-terminal", `${stream}: ${terminal.kind} — ${fact}`);
        }
        if (current === null) return;
        if ("unread" in terminal) {
          const more = current.atShare || terminal.rowLimitReached;
          unplaced = { kind: "answered", unread: terminal.unread, more };
          if (more) canvas?.markTilePartial(UNPLACED_ROWS_TILE_KEY);
          else canvas?.markTileComplete(UNPLACED_ROWS_TILE_KEY);
        } else {
          unplaced = { kind: "failed" }; // a plain completed end included: it carries no count
        }
        syncScanLiveness();
        emitResidencyStatus();
      },
    };
    startStream({ url: attach.url, subprotocols: attach.subprotocols, ticketHandle: stream, sink });
    traceStreamIssued(dataset, stream);
  }

  // Item A: "same debounce/throttle constants" -- the identical `debounce(fn, VIEWPORT_QUERY_MIN_
  // INTERVAL_MS)` call baseline's own pan/zoom debounce (`App.tsx`'s `[admitted]` effect) already
  // uses, not a value or mechanism of this module's own.
  const debounced = debounce((bbox: AuthoritativeBbox) => handleViewportChange(bbox), VIEWPORT_QUERY_MIN_INTERVAL_MS);

  /** Item B: the one place that cancels the viewport-change debounce -- wraps `debounced.cancel()`
   * with clearing `pendingViewportChange` back to `false` (cancelled means no re-plan is pending any
   * more), so every call site that used to call `debounced.cancel()` directly stays honest about this
   * flag without repeating the pairing at each site. */
  function cancelViewportDebounce(): void {
    debounced.cancel();
    pendingViewportChange = false;
  }

  function handleViewportChange(bbox: AuthoritativeBbox): void {
    // Item B: cleared here, first, before any early return below -- "its debounced handler actually
    // runs" (`pendingViewportChange`'s own doc comment, above) is true the instant this
    // body starts, regardless of whether `stopped` short-circuits it or `manager.onCameraChange` comes
    // back `"no-frame"`/`"stopped"` rather than `"planned"`.
    pendingViewportChange = false;
    if (stopped) return;
    if (refusedLookStanding && (manager.gridFrame === null || deps.hasUsableCovering === false)) {
      askRefusedLookAgain();
      return;
    }
    // S2: see `suppressNestedSupersededEmit`'s own doc comment above -- `onCameraChange`'s own
    // out-of-view cancellation loop can synchronously cancel a tracked tile (`onTileSuperseded`) before
    // this function's own trailing `emitResidencyStatus()` call (below) runs.
    //
    // S-a (re-reviewer gate, residency-debt cut 1b): `try`/`finally` around the one call that can
    // recurse into `onTileSuperseded` -- see the identical rationale at
    // `ingestAndMaybeEstablishFrame`'s own self-cancel site (above): a bare set/reset pair leaves the
    // guard stuck `true` forever if the wrapped call ever throws.
    const plannedUnderFlag = manager.overBudget;
    suppressNestedSupersededEmit = true;
    let outcome: TilePlanOutcome;
    try {
      outcome = manager.onCameraChange(bbox, currentFilter);
    } finally {
      suppressNestedSupersededEmit = false;
    }
    countLetGoTilesOut();
    if (outcome.kind !== "planned") {
      // A move whose wait ends while the first look still runs and no tile frame exists ends a
      // Cancel that left that look running: the look's clean end then plans the shown view. Declared
      // (AUTONOMY section 31), inside the look's ticket round trip: a press while no look holds a
      // handle sets `relinquishClearPending` and not `lastEmittedRelinquishedUntiled`, so a later
      // move whose wait ends before the look does is still lost. The app draws no Cancel button
      // there: the scan is idle (`syncScanLiveness`).
      if (outcome.kind === "no-frame" && lastEmittedRelinquishedUntiled) {
        relinquishClearPending = false;
        lastEmittedRelinquishedUntiled = false;
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
      }
      return;
    }
    // Architect re-verification, viewport-residency cut P6b, items 1-2: `isFillComplete`'s own
    // sentinel -- a plan has now genuinely run this generation, whatever its own covering set turns
    // out to be (even legitimately empty). See that function's own doc comment for the vacuous-true
    // bug this closes.
    hasPlanned = true;
    plannedBox = bbox;
    refusedLookStanding = false;
    unplacedAsked = false; // this plan's own attempt
    // Piece 2(ii) (residency-debt cut 1b, entry 36): a fresh plan starts a new accounting window --
    // `failedCoveringTerminals`'s own doc comment has the full account of why this is cleared per-plan,
    // never per-terminal.
    failedCoveringTerminals.clear();
    // Piece 1 (residency-debt cut 1b, entry 35, "sticky per entry-1"): a genuinely fresh plan is exactly
    // the moment honest enough to supersede a standing `candidate-relinquished` status --
    // `relinquishClearPending`'s own doc comment (above) has the full account. Fired at most once per
    // relinquish (the flag is consumed here), regardless of what this plan's own trailing
    // `emitResidencyStatus()` call below goes on to say (or stays silent about).
    if (relinquishClearPending) {
      relinquishClearPending = false;
      // M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35: a genuinely fresh plan supersedes
      // whichever relinquished variant was standing -- so a LATER terminal for the now-superseded
      // untiled stream (if any) must never mistake this session's own state for "still the one that
      // relinquish left standing" (`lastEmittedRelinquishedUntiled`'s own doc comment, above).
      lastEmittedRelinquishedUntiled = false;
      deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
    }
    // The stream-refusal piece S1 (§2.2 (c)): the retry a failed first look's sentence offered has
    // started, so that sentence (and the failure sentence of a first look that had drawn rows) does not stand through its fill.
    if (firstLookFailureStanding) {
      firstLookFailureStanding = false;
      deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
    }
    // The common case: a tile the manager just began minting a real ticket for (`beginIssue`) --
    // counted here, at plan time, rather than waiting for its first batch/terminal to prove it.
    for (const tileKey of outcome.issued) {
      countTileStreamIssuedOnce(tileKey);
    }
    // Close-out fix piece F1 (entry 44's second finding, ADR-028's architect-gate clarification 3 /
    // Amendment 1 -- "never evict a tile intersecting the current viewport"; NOT the accepted
    // Decision's own item 3, which is cross-tile de-duplication). BEFORE this fix, `covering` was rebuilt here as
    // `[...outcome.issued, ...outcome.queued, ...outcome.alreadyResident]` -- a PSEUDO-covering set
    // that silently omitted (i) a tile already tracked from a PRIOR round (skipped entirely by the
    // manager's own new-candidate loop, `tileViewportStreamManager.ts`'s own
    // `if (this.tileState.has(tileKey)) continue`) and (ii) a genuinely new candidate dropped THIS
    // round for lack of headroom while over budget (`:491` there) -- 1a Q2's own gap, entry 44's own
    // thrash mechanism. `outcome.covering` (F1, `TilePlanOutcome`) is the real fix: every key the
    // cover produced this round, geometric, never derived from what this round's own tracked/
    // resident/headroom bookkeeping happened to do with each one. Entry 60 (2026-09-08) bounds that
    // cover at `MAX_COVERING_TILES` before it is allocated (`tileGrid.ts`'s own `tileCoverForBbox`),
    // so "geometric" no longer implies "complete" at an extreme zoom-out: when the bound fires,
    // `outcome.coveringTruncated` says so, `lastCoveringTruncated` (below) carries it, and
    // `isFillComplete` already refuses to read a truncated covering set as "all".
    //
    // **Entry 66 (b): the PREDICATE protects; this ARRAY plans.** Eviction protection no longer rides
    // on this array at all -- `viewportMembership` below is `tileGrid.ts`'s own `coverMembershipFor`,
    // built from the SAME `(frame, level, bbox)` triple this round's own plan just used (the
    // manager's frozen frame, its fixed level, and THIS call's `bbox`; that triple is the factory's
    // own declared invariant), and it answers for the whole cover at every zoom, bound or no bound.
    // So ADR-028 Amendment 3's rule -- *"A tile intersecting the viewport is protected whether it is
    // complete or partial, tracked this round or a prior one, or never requested at all"*
    // (ADR-028:461-462) -- holds here at every zoom. This array keeps its OTHER jobs unchanged:
    // `lastCoveringTileKeys` (the `isFillComplete` per-tile check) and the truncation bookkeeping.
    // The `fits` latch inside `applyTileViewportContext` is NOT one of them any more: on the human's
    // ruling of DECISIONS-PENDING entry 76 item (1) (entry 66 (b)'s second batch) it iterates the
    // resident keys and tests this same `viewportMembership`, so past the bound it reads the true
    // cover -- path (ii) of ADR-028's 2026-09-09 appended note (`:512`) is CLOSED with path (i). The
    // full account of what the window does and does not decide at this seam is
    // `tileViewportStreamManager.ts`'s own `TilePlanOutcome.covering` doc comment.
    const covering = outcome.covering;
    lastCoveringTileKeys = new Set(covering);
    lastCoveringTruncated = outcome.coveringTruncated === true; // re-review S4
    const viewCentre = { x: (bbox.xmin + bbox.xmax) / 2, y: (bbox.ymin + bbox.ymax) / 2 };
    // Residency-debt cut 1b sub-amendment (entry 48 (a)): channel 1, the protection set -- eviction protection, and with it the
    // protected sum the over-budget latch compares, where the look's vertices count though it never counts as a cut tile (the
    // unplaced rows, which the canvas protects itself, are left out of that sum) --
    // `INITIAL_TILE_KEY` is passed as `extraProtectedKeys` (never folded into `covering` itself, which
    // stays the geometric set exactly as F1 left it) whenever the untiled first look's OWN extent
    // still intersects THIS plan's bbox.
    //
    // THIRD attempt (final): tests `firstLookRunningExtent` -- the LIVE running union of every batch
    // actually admitted under `INITIAL_TILE_KEY` (`ingestAndMaybeEstablishFrame`'s own doc comment on
    // that field has the full account of why this is state, not an event) -- NEVER
    // `latestUnionedExtent` (tainted by real GRID tile batches too) and NEVER a terminal-time
    // snapshot (attempt 2's `firstLookExtent`, removed -- died on an operator-Cancel self-cancel
    // whose terminal arrives `wasCurrent === false`, so the snapshot line never ran). `null` (nothing
    // admitted yet this generation) never protects -- there is no extent to intersect.
    const extraProtectedKeys =
      firstLookRunningExtent && bboxesIntersect(firstLookRunningExtent, bbox) ? FIRST_LOOK_PROTECTED_KEYS : undefined;
    // Entry 66 (b): the protection PREDICATE for this round, built here from the round's own three
    // inputs and nothing else -- `manager.gridFrame` (frozen for the dataset session,
    // `establishGridFrame`), `manager.activeLevel` (fixed at the manager's construction) and THIS
    // plan's own `bbox`, the same triple `manager.onCameraChange(bbox, ...)` was just called with.
    // That triple is `coverMembershipFor`'s own declared invariant (tile keys are frame- and
    // level-relative), and it is why the predicate is built at this line rather than carried on
    // `TilePlanOutcome`: a function member would make a data type non-data and break the
    // whole-outcome equality assertions the manager's own tests are written as. `gridFrame` is
    // non-null on every `"planned"` outcome (`onCameraChange` returns `"no-frame"` otherwise); the
    // guard is the type-level one, and `undefined` leaves `applyTileViewportContext` at exactly its
    // pre-entry-66 (b) behaviour.
    const gridFrameForMembership = manager.gridFrame;
    const viewportMembership = gridFrameForMembership
      ? coverMembershipFor(gridFrameForMembership, manager.activeLevel, bbox)
      : undefined;
    const fits = canvas?.applyTileViewportContext(covering, viewCentre, extraProtectedKeys, viewportMembership) ?? true;
    // Viewport-residency cut P6a, Defect A: unconditional now, in BOTH directions -- before this
    // piece, only `if (fits) manager.setOverBudget(false)` ran here, so a camera change that left the
    // flag `true` relied entirely on some earlier ingest call to have set it, and a camera change
    // whose own `applyTileViewportContext` re-check happened to fit (trivially likely the very next
    // call after a trim -- see that method's own doc comment) cleared it regardless of whether the
    // covering set still held a durably partial tile. `fits` is now DERIVED (partial-aware, not a bare
    // vertex-sum check), so recomputing it unconditionally on every camera change is what "kills the
    // one-camera-change transience": the flag is never stale, in either direction, past this call.
    // A cut tile in the cover no longer suffices for `fits` to be `false`: the protected tiles must also hold `HEADROOM_REFETCH_FRACTION` of the budget.
    // S2 (reviewer gate, close-out fix piece): a THUNK, not an eagerly-computed array -- see this
    // block's own sibling comment at `ingestAndMaybeEstablishFrame`'s over-budget branch (above) and
    // `TileViewportStreamManager.setOverBudget`'s own doc comment. Deferring the ternary/filter into
    // the thunk means a `fits === true` camera change (the common case) does no filtering work for a
    // value nothing in `src/` ever reads back either.
    manager.setOverBudget(!fits, () => (fits ? [] : [...lastCoveringTileKeys].filter((k) => !canvas?.isTileResidentInCandidateSet(k))));
    // E-1: a plan that ran under the flag skipped every new candidate (the manager's drain-stop line), and headroom is not the
    // route out: the canvas ordinarily frees nothing at a camera change (`planTileEviction` with `incomingVertices: 0`). The
    // clear of the flag just above is the route, so the plan runs once more, with the flag clear, over the same cover: it adds
    // only the candidates the first plan skipped. At most once per call; its result never re-enters this block. The paused
    // sentence must not stand through the fill that follows, so `candidate-fill-progress` is sent once when tiles are tracked.
    // Left, as the node over-budget-sentence-stays-up-through-a-fill records (its case C): nothing tracked while a reissue's
    // untiled look streams.
    if (plannedUnderFlag && fits) {
      suppressNestedSupersededEmit = true;
      let replan: TilePlanOutcome;
      try {
        replan = manager.onCameraChange(bbox, currentFilter);
      } finally {
        suppressNestedSupersededEmit = false;
      }
      countLetGoTilesOut();
      if (replan.kind === "planned") {
        for (const tileKey of replan.issued) {
          countTileStreamIssuedOnce(tileKey);
        }
      }
    }
    askUnplacedRowsIfDue();
    if (plannedUnderFlag && fits) {
      if (manager.trackedTileCount > 0 || unplaced.kind === "running") {
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
        fillProgressOwed = false;
      } else {
        fillProgressOwed = untiledStreamHandle !== null || lookMintingGeneration !== null;
      }
    }
    // Viewport-residency cut P4: a pan/zoom re-plan may have changed `manager.overBudget` (recomputed
    // above) or the resident feature count (eviction inside `applyTileViewportContext`) even with no
    // new batch arriving -- recompute and forward the status here too, so it stays current across a
    // pan while over budget (D's own transition requirement), not only on the next batch.
    emitResidencyStatus();
    syncScanLiveness(); // P5f should-fix 3: a plan may have issued/queued/settled tile work
    // P5f complex-gate should-fix 2 (the "undeclared fan-out" half): never silent -- recorded via the
    // same session-event log sink `onTerminal` above already uses for other diagnostic-only facts.
    if (outcome.coveringTruncated) {
      logSessionEvent(
        "candidate-covering-truncated",
        // Entry 60 (2026-09-08): the count can now come from EITHER declared bound -- the queue
        // ceiling (`MAX_QUEUED_TILES`, candidates dropped) or the enumeration ceiling
        // (`MAX_COVERING_TILES`, cells never materialised), or both summed -- so this line names the
        // bounds rather than asserting the queue ceiling was the one that fired.
        `${dataset}: covering set truncated by ${outcome.truncatedCount} tile(s) beyond the declared bounds ` +
          `(MAX_QUEUED_TILES queue ceiling, MAX_COVERING_TILES enumeration ceiling)`
      );
      // Close-out fix piece F2 (entry 43): a second, always-on line beside the session-log one above --
      // test/console OBSERVABILITY only, never the operator disclosure (that is the settled-partial
      // status line itself, `residencyStatus.ts`'s `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, surfaced
      // above by `emitResidencyStatus` -- NIT (i), reviewer gate: the call is above this comment, at
      // this file's own `:1327`, not below) -- see `traceCoveringTruncated`'s own doc comment
      // (`diagnostics/renderTrace.ts`) for the full account.
      traceCoveringTruncated(dataset, outcome.truncatedCount ?? 0);
    }
  }

  return {
    manager,
    onViewportChanged: (bbox) => {
      // Item B: accepted for debouncing -- see `pendingViewportChange`'s own doc comment above for the
      // full lifecycle this flag tracks (paraphrased, not quoted: true from the moment it is accepted
      // here until the handler runs or is cancelled).
      pendingViewportChange = true;
      shownBox = null;
      debounced.call(bbox);
      // A complete sentence does not outlive a move onto ground not known to be whole: it goes here, before the wait, and no other takes its place.
      if (completeSentenceStands && standingWithinBudgetComplete && !stopped && !sessionEnded && !isBoxWhole(bbox)) {
        completeSentenceStands = false;
        standingWithinBudgetComplete = false;
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
      }
    },
    isPlaceWhole,
    viewShown: (bbox) => {
      if (stopped || sessionEnded) return;
      const before = shownViewIsPlanned();
      shownBox = bbox;
      if (hasPlanned && shownViewIsPlanned() !== before) emitResidencyStatus();
    },
    /** P5f complex-gate must-fix 4 (the double-debounce fix): exposes this session's OWN internal
     * debounce's `cancel()` -- `App.tsx` no longer wraps `onViewportChanged` in a SECOND debounce of
     * its own (that was the bug: two stacked 120 ms trailing-edge debounces = +120 ms systematic
     * candidate-arm handicap on the primary measured quantity), so `viewportDebounceRef.current
     * ?.cancel()` (the `cancelPendingDebounce` seam `applyFilter`'s Apply/Clear flow and the E2E
     * `queryWithFilter` hook both already call) needs somewhere to reach THIS debounce directly --
     * see `App.tsx`'s own `makeCandidateViewportDispatcher`. */
    cancelPendingViewportChange: () => cancelViewportDebounce(),
    reissueUnrestricted: async (bbox, filter, options) => {
      // **P3b §2a(iii): nothing is re-issued after the source was observed to have changed.** This
      // is the candidate arm's analogue of `ViewportStreamManager.requestViewport`'s own latch
      // check, and it is this session's rather than the manager's because `reissueUnrestricted`
      // does not go through `manager.onCameraChange` -- it issues an UNTILED query directly. Without
      // it, a filter Apply after the session ended would clear the tiles, mint a query the kernel
      // then refuses at its pre-check, and end up back here through `App.tsx`'s catch: safe, but it
      // asks a question boundary 4 already answered ("until reopen").
      //
      // Checked FIRST, before the clear and before the filter is recorded, so an Apply after the
      // latch changes nothing at all.
      if (sessionEnded) return { kind: "session-ended" };
      untiledLookGeneration += 1; // before any await: every earlier look stops being current here
      cancelUntiledStream(); // the change stops the look it replaces, before the new one is asked for
      currentFilter = filter;
      cancelViewportDebounce();
      cancelUnplacedRows();
      unplaced = newUnplacedRows();
      unplacedAsked = false;
      fillProgressOwed = false;
      // S2: see `suppressNestedSupersededEmit`'s own doc comment above -- this guard exists solely so
      // `manager.clearAll()`'s own in-flight cancellations never emit a stale, prior-generation status
      // one line before this function's own `query-issued` clear (below) supersedes it anyway.
      //
      // S-a (re-reviewer gate, residency-debt cut 1b): `try`/`finally` -- see the identical rationale
      // at `ingestAndMaybeEstablishFrame`'s own self-cancel site (above).
      suppressNestedSupersededEmit = true;
      try {
        manager.clearAll();
      } finally {
        suppressNestedSupersededEmit = false;
      }
      canvas?.clearAllTiles();
      canvas?.resetFitForNewGeneration(options);
      frameEstablished = false;
      lastCoveringTileKeys = new Set();
      lastCoveringTruncated = false; // re-review S4: a fresh generation starts with no truncation history
      hasPlanned = false; // P6b items 1-2: a fresh generation has no plan of its own yet either
      failedCoveringTerminals.clear(); // Piece 2(ii): a fresh generation starts with no failure history either
      toldLoadFailures.clear(); // a first look begins: each code is told again if it fails again
      tilesEndedShort.clear(); // every tile is let go here and a clean end deletes the key: every tile is let go here, so no failure and no stopped tile stands in the new generation; this also bounds the set
      standingWithinBudgetComplete = false; // Piece 2(i): nothing "complete" is standing for a fresh generation
      relinquishClearPending = false; // Piece 1: the explicit `query-issued` clear below already supersedes it
      // M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35: swept alongside `relinquishClearPending`
      // above, for the identical reason -- a fresh generation's own `query-issued` dispatch already
      // supersedes whatever relinquished variant was standing (`lastEmittedRelinquishedUntiled`'s own
      // doc comment has the full account of why a stale `true` here would otherwise be misread later).
      lastEmittedRelinquishedUntiled = false;
      latestUnionedExtent = null; // a fresh generation's own untiled query starts its own union over
      firstLookRunningExtent = null; // entry 48 (a) third attempt: reset alongside, for the identical reason -- the OLD generation's extent is gone before the new one's first admitted batch
      untiledRowsSeen = 0; // P6b item 2b: a fresh generation's own untiled query starts this count over
      lookDeliveredAll = false;
      lookRowsLetGo = false;
      evictedTileCountSession = 0; // a fresh generation starts a fresh eviction history
      // P5f complex-gate should-fix 5: no key survives a full clear, or a later generation's request of the same tile would not be
      // counted. `manager.clearAll()` above tracks nothing now, so each key still held is counted out, not forgotten.
      countLetGoTilesOut();
      // Viewport-residency cut P6a, Defect A: `manager.clearAll()` above already cancels every
      // in-flight tile stream and reports it superseded (out-of-view style, via `onTileSuperseded`),
      // so any entry this set still held is consumed there -- cleared again here defensively, like the
      // other per-generation state this function resets,
      // so a stale key can never survive into a later generation's own budget-exhaustion cancel.
      budgetCancelledTileKeys.clear();
      // P6d: a fresh generation starts with no refetch-untrimmed history of its own either -- swept
      // alongside every other per-generation map/counter this function already resets above.
      tileGenerationUntrimmed.clear();
      // Viewport-residency cut P4 (decisions 24(a)/(b)): "clears on ... query-issued" -- the SAME
      // event baseline's own `issueViewportQuery` feeds `nextResidencyStatus` for an Apply/Clear
      // (App.tsx). Fired here, at the clear itself (residency truly is empty at this instant), not
      // only in App.tsx's dataset-open call to this function -- Apply/Clear reach this same seam.
      deps.onResidencyStatusChange?.({ kind: "query-issued" });
      firstLookFailureStanding = false; // S1 (§2.2 (d)): the `query-issued` above cleared it
      refusedLookStanding = false;
      syncScanLiveness(); // P5f should-fix 3: the clear may have ended every tracked tile's own work
      return issueUntiledQuery(bbox, filter);
    },
    stop: async () => {
      stopped = true;
      refusedLookStanding = false;
      cancelViewportDebounce();
      await manager.stop();
      countLetGoTilesOut();
      // Piece 1 (residency-debt cut 1b, entry 35): reuses the SAME self-cancel-suppression machinery
      // `relinquishFill`'s own frame-exists cancel does (`cancelUntiledStream`'s own doc comment above)
      // -- before this piece this was a bare `skpCancel(...).catch(() => {})`, which let the sink's own
      // `onTerminal` (above) later misreport this teardown-time cancel as a genuine failure once Piece
      // 2(iii) started logging/accounting for it.
      cancelUntiledStream();
      cancelUnplacedRows();
      // Deliberately NOT `syncScanLiveness()` here: this method resolves asynchronously, and by the
      // time it does the caller may no longer own the freshest `scanState` -- exactly rider 3's own
      // wrong-instance-callback footgun (`makeManagerCallbacks`'s doc comment) for a different
      // callback.
      //
      // S3 (reviewer gate, residency-debt cut 1b): corrected -- this comment used to say `App.tsx`'s
      // own Cancel handler calls this method and dispatches `applyScanEvent` itself first, "before
      // ever calling into this session." False after the repoint (decisions 32a/33b): Cancel no
      // longer calls `stop()` at all -- it calls `relinquishFill()` above, which owns its OWN
      // synchronous scan-liveness dispatch (that method's own doc comment has the full account).
      // `stop()` today is reached ONLY from `App.tsx`'s dataset-close/remount effect cleanup, which
      // does not read this session's `scanState` at all by the time this promise resolves (the
      // component is tearing down) -- so skipping `syncScanLiveness()` here is simply correct for
      // that caller, not a race being avoided at a Cancel call site that no longer reaches this
      // method.
    },
    // Item A (residency-debt cut 1b, decisions 32a/33b): see this method's own doc comment on the
    // `CandidateArmSession` interface above for the full account -- the scoped relief `App.tsx`'s
    // Cancel handler now calls INSTEAD of `manager.stop()` (32a's own repoint).
    relinquishFill: () => {
      cancelViewportDebounce();
      cancelUnplacedRows();
      fillProgressOwed = false;
      const summary = manager.relinquishOutstanding();
      for (const tileKey of summary.cancelledInFlight) {
        // 32a's own rider: a tile this Cancel stopped keeps what it delivered (never blanked) but must never read as complete. The session's own record keeps it incomplete and asked for again
        // until a stream of it ends clean. No partial mark goes on the canvas: the over-budget latch counts those marks where the view fills the budget, and a Cancel alone is not the render budget. A tile the budget had
        // already cut keeps its mark.
        tilesEndedShort.add(tileKey);
      }
      for (const tileKey of [...summary.cancelledInFlight, ...summary.droppedQueued]) {
        // The same per-tile sweep every other manager-driven termination path in this module already
        // performs (`onTerminal`/`onTileSuperseded` above) -- safe no-ops for a tile this bookkeeping
        // never held an entry for.
        countTileStreamEndedOnce(tileKey);
        tileGenerationUntrimmed.delete(tileKey);
        budgetCancelledTileKeys.delete(tileKey);
      }
      // M2 (reviewer gate, residency-debt cut 1b; corrected post-F1 -- close-out fix piece reviewer
      // must-fix M2): the structural latch, belt-and-braces beside the covering check, NOT the only
      // guard. A tile carried in-flight across two plans is skipped entirely by `onCameraChange`'s own
      // new-candidate loop (`tileViewportStreamManager.ts`'s own `if (this.tileState.has(tileKey))
      // continue;`) -- it lands in NONE of that plan's own `issued`/`queued`/`alreadyResident` lists.
      // BEFORE F1 (`lastCoveringTileKeys = new Set(covering)`, `handleViewportChange` above),
      // `lastCoveringTileKeys` was itself built from those same three lists, so the tile really was
      // silently absent from it too. **Post-F1, `covering` is `outcome.covering` -- the full geometric
      // set `tilesCoveringBbox` produced this round -- so a tile carried in-flight across two plans IS
      // geometrically still in the viewport and IS named in `lastCoveringTileKeys`; only the three
      // narrower lists still omit it.** If THAT tile is then the one this lever cancels,
      // `manager.trackedTileCount` drops to 0 while `lastCoveringTileKeys` DOES still name it --
      // `isFillComplete()` below iterates `lastCoveringTileKeys` itself (not the narrower lists), so
      // the geometric fix alone already keeps a user-stopped tile from reading as complete via that
      // path (BS6, 32a's rider: never true). Resetting `hasPlanned` here is kept anyway as a second,
      // independent guard: it latches `isFillComplete()` to `false` unconditionally (its own first
      // check, above) regardless of what `lastCoveringTileKeys` names, until the NEXT real
      // `handleViewportChange` plan sets it `true` again -- the same sentinel P6b's own fix already
      // uses for "no plan has run yet," reused here for "no plan has run yet SINCE the relief fired."
      // Covers BOTH readers named in the finding: `isFillComplete()` itself, and
      // `emitResidencyStatus`'s own within-budget claim, which reads `isFillComplete()` as one of
      // `settledState`'s own inputs (`currentSettledState`'s own doc comment above --
      // `if (settled !== "settled-complete") return;`, this file's own `emitResidencyStatus`) -- there
      // is no second copy of this arithmetic to separately patch.
      hasPlanned = false;
      // S-A (re-review, this piece): a "Showing all N" claim standing at the moment Cancel fires is
      // no longer standing once the relinquished status replaces it -- clearing the flag here keeps
      // `standingWithinBudgetComplete`'s own doc comment ("always an accurate record ... never a
      // stale snapshot") literally true, and closes the carried-into-the-window hole the re-review
      // named: without this line the stale-`true` flag could, via `emitResidencyStatus`'s clearing
      // branch, dispatch a `candidate-fill-progress` that clears the sticky relinquished status out
      // from under entry 35's own rule (unreachable today only by the quiescence argument; made
      // structural here instead of argued).
      standingWithinBudgetComplete = false;
      // Piece 1 (residency-debt cut 1b, entry 35 -- RULED, the human's own words paraphrased: accept
      // as recommended, yes with a grid frame, no at bootstrap). This lever's own scope widens from
      // tile-fill-only to ALSO cancel the
      // untiled first-look/reissue stream, but ONLY while `manager.gridFrame` (the manager's own frame
      // accessor) is already non-`null`. The anchor hazard this boundary exists for -- cancelling the
      // untiled stream before it ever reaches its own terminal means `establishFrameFromExtent` would
      // freeze the grid on a truncated union (this session's own doc comment on that function) -- lives
      // ONLY in the frameless bootstrap window; once a frame already exists, `establishFrameFromExtent`
      // is a no-op regardless (`frameEstablished` is already `true`), so cancelling here carries no such
      // hazard, and 33b's own "Cancel means cancel" rationale applies with full force. NEVER cancelled
      // at bootstrap (`manager.gridFrame === null`): the boundary stays uncancellable and documented, as
      // ruled -- the untiled stream keeps delivering, `emitResidencyRelinquished` below reads that
      // honestly (`untiledStreamStillRunning: true`), and the string-3 wording
      // (`relinquishedUntiledStillRunningText`, `residencyStatus.ts`) is reworded accordingly.
      if (manager.gridFrame !== null && untiledStreamHandle !== null) {
        const cancelledHandle = cancelUntiledStream();
        // BS2 discipline: a THIRD distinguishable report class, distinct from the two tile classes
        // above (`tile-stream-relinquish-cancelled`/`tile-stream-relinquish-dropped`,
        // `tileViewportStreamManager.ts`) -- reported here, not there, since the untiled stream is
        // owned by this session, never by `manager`.
        logSessionEvent(
          "untiled-stream-relinquish-cancelled",
          `${INITIAL_TILE_KEY} ${cancelledHandle}: cancelled by the scoped relief lever -- grid frame already established, no anchor hazard`
        );
      }
      // Piece 1 (entry 35, "sticky per entry-1"): a standing `candidate-relinquished` status (about to
      // be emitted, below) must persist until a query-issued-class transition clears it -- this flag is
      // what lets the NEXT genuinely fresh plan, or a move that finds no tile frame while the "still running" status stands (`handleViewportChange`, above), supersede it honestly,
      // regardless of whether THIS relinquish also reached the untiled stream (both cases set it: the
      // sticky requirement is general, not scoped to which window the relinquish fired in).
      relinquishClearPending = true;
      syncScanLiveness(); // see this method's own interface-level doc comment for why THIS call site
      // S2: no `suppressNestedSupersededEmit` guard needed here -- `manager.relinquishOutstanding()`
      // (above) never calls `onTileSuperseded` at all (that method's own doc comment,
      // `tileViewportStreamManager.ts`: "Never calls `onTileSuperseded`"), so there is no nested
      // `emitResidencyStatus()` call from within it to guard against in the first place.
      emitResidencyRelinquished();
      return summary;
    },
    // M2 (reviewer gate, residency-debt cut 1b): exposed so a caller (this module's own tests
    // included) can observe the exact fact `emitResidencyStatus`'s within-budget claim gates on,
    // directly -- the same read-only-getter-for-assertion shape this session
    // already extends via `manager.overBudget`/`manager.trackedTileCount`/`manager.gridFrame` above.
    // Never mutates anything; a pure read of this closure's own current truth.
    isFillComplete: () => isFillComplete(),
  };
}
