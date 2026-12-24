// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { Deck, OrthographicView, PickingInfo, Position } from "@deck.gl/core";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

import { registerE2eHook, unregisterE2eHook } from "../e2e-test-surface";
import type { PixelColorCount, PixelRegion, PixelRegionSummary, PixelSamplePoint, PixelSummary } from "../e2e-test-surface";
import type { CrsUnit, Filter } from "../skp/types";
import { logSessionEvent } from "../diagnostics/log";
import {
  recordResidencyBatch,
  recordResidencyBatchDecoded,
  recordResidencyDuplicatesDropped,
  recordResidencyEvictionsApplied,
  recordResidencyRenderTick,
} from "../instrument/residencyInstrument";
import {
  traceCanvasLifecycle,
  traceLayerUpdate,
  tracePositionsSample,
  traceReadoutConfirmed,
  traceResidency,
  traceStreamBatch,
  traceTileIngest,
  traceViewState,
} from "../diagnostics/renderTrace";
import { begin, end } from "../diagnostics/watchdog";
import { emitMetricsLine } from "../diagnostics/stallTrace";
import { isInstrumentedBuild } from "../isInstrumentedBuild";
import type { StyleState } from "../style/document";
import { parseStyleState } from "../style/document";
import { batchForLayerId, buildLayers, layerId, LINE_WIDTH_PX, pathsForBatch, PICK_PARTS_ID, pickPartsLayer, POINT_RADIUS_PX, pointsForBatch, toResolvedDrawParams } from "./buildLayers";
import type { ResolvedDrawParams } from "./buildLayers";
import { createTapHandler, tapPixel } from "./clickPick";
import type { ClickFeature, ClickPick } from "./clickPick";
import { coalesceOncePerFrame } from "./coalesceOncePerFrame";
import { decodeBatch, geometryKindOf } from "./decodeBatch";
import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import { bboxForFit, chooseFitTarget, extentOfBatch, fitViewStateForBbox, unionBbox } from "./extent";
import type { FitViewState } from "./extent";
import {
  ceilingKindOf,
  checkPickCeiling,
  DECKGL_PICK_INDEX_CEILING,
  MAX_RESIDENT_VERTICES,
  residentAttributeBytes,
  ResidentVertexCeilingExceeded,
  withinAttributeCeiling,
} from "./limits";
import type { CeilingKind } from "./limits";
import { buildHighlightLayers, createDrawnEmitter } from "./highlightLayers";
import type { Highlight } from "./highlightLayers";
import { OffsetFrame, RECENTER_BUDGET_PX, RECENTER_MAX_DRIFT, recenterThresholdForBudget } from "./offsetFrame";
import type { HoverReadout, PickResult } from "./pick";
import { isPickBelowResolution, isPickConfirming, isPickMaybeSeveral, isPickSessionEnded, isPickSeveral, isPickTooMany, resolvePick } from "./pick";
import PickList from "./PickList";
import type { PickListData } from "./PickList";
import { hoverAnswer, HOVER_PICK_DEPTH, readPick } from "./pickedHere";
import { partsAt } from "./pickParts";
import { drawnReachPx, mayLieAt, placeAtPixel } from "./pickReach";
import type { PickCandidate, PickPass } from "./pickedHere";
import { HOVER_REPICK_ON_PAN, HOVER_REPICK_SETTLE_MS } from "./hoverRepickConstants";
import {
  answersBelowPickResolution,
  clearLabelledStateWithoutRepick,
  cursorForPointerState,
  decideHoverReadoutAtSettle,
  isBelowPickResolution,
  isFramebufferIdentical,
  isPointerOnCanvas,
  hoverRepickActionForCameraChange,
  mayRepickAtSettle,
  pickingRadiusFor,
  pickResolutionExtentFor,
  reevaluateStandingHoverOnCameraChange,
  standingAfterMove,
} from "./pickResolution";
import type { CanvasTool, FramebufferIdentity, HoverPointerCapture, PickOnTop } from "./pickResolution";
import { debounce } from "../streaming/debounce";
import { ResidentSet } from "./residentSet";
import { getResidencyArm } from "../residency/residencyArm";
import { ingestTileBatch } from "./tileIngest";
import type { TileGridContext } from "./tileIngest";
import { tileDistanceToPoint } from "./tileGrid";
import type { TileGridFrame, TileKey, TileKeyMembership } from "./tileGrid";
import { INITIAL_TILE_KEY } from "./tileGridConstants";
import type { TileGridLevel } from "./tileGridConstants";
import { planTileEviction, TileResidentSet } from "./tileResidentSet";
import { AuthoritativeBbox, computeAuthoritativeViewportBbox, viewportAfterResize } from "./viewportBbox";
import type { ViewportCamera } from "./viewportBbox";

/**
 * The working canvas — deck.gl `OrthographicView` in the dataset's source CRS (ADR-010 rules 1, 2,
 * 3, 6, 7; architect review, `frontends/shell` cut 1, D3.1–D3.6). Style v0 (ADR-017 §5a; ADR-022)
 * lives as a `style` PROP here -- `App.tsx` owns the editable state, `style/StylePanel.tsx` (P4) is
 * the one place it is edited. See `applyStyleChange` below for the re-render seam a style change
 * takes: it recomputes resolved draw parameters and calls `render()`, and reaches nothing else --
 * no viewport query, no ticket, no debounce interaction (binding note 7).
 *
 * **deck.gl's own unprojected pick coordinate is never read anywhere in this module.** Rule 1: it
 * is a renderer-local value with no CRS tag, and the only authoritative coordinate a pick may
 * report is looked up through `resolvePick` from the same buffers a layer was built from. See
 * `PICKING.md` in this directory.
 *
 * **`initialViewState`, never `viewState`, and this is load-bearing, not a style choice.** Passing
 * `viewState` puts a vanilla (non-React) `Deck` instance into *controlled* mode, where
 * `_getViewState()` always prefers `this.props.viewState` over deck's own internally-tracked state
 * — so with `controller: true` and a `viewState` prop that this component never updates, every
 * pan/zoom gesture fires `onViewStateChange` while the rendered view never moves (verified against
 * `@deck.gl/core@9.3.9`'s `deck.js`: `_getViewState()` returns `this.props.viewState ||
 * this.viewState`, and `_onViewStateChange` only writes back into `this.viewState`, which
 * `_getViewState` never reaches once `props.viewState` is set). Staying uncontrolled
 * (`initialViewState` only) lets deck.gl own `this.viewState` and update it on every gesture. A
 * programmatic jump made outside deck's view-state callback (the fit, and the DEV-only test seam)
 * works uncontrolled: `setProps` re-syncs deck's own view state from `initialViewState` whenever
 * the new value is not deep-equal to the last one (`@deck.gl/core@9.3.9` `dist/lib/deck.js`,
 * `setProps`). Inside the callback it does not: deck then stores the callback's view state under
 * the view's id, which its view lookup prefers, so the re-centre's camera move is the callback's
 * return value instead (see `onViewStateChange` below). **That
 * deep-equal is a condition, not a formality** (entry 85): a programmatic camera write whose value
 * repeats the previous one exactly is dropped, and the camera keeps whatever a gesture last left in
 * `this.viewState` -- see `createFitCameraWriteSequence` below for the fit's own answer to it.
 */

export interface WorkingCanvasHandle {
  /** Decode one Arrow IPC batch and add it to the canvas. Called by the streaming layer as
   * data-plane batches arrive. Reports (via `onCanvasRefusal`, after logging) rather than throwing
   * when a declared ceiling refuses the batch; a genuine decode failure (a malformed buffer, a
   * mistagged frame) still throws, since that is a defect the caller's own `startStream` decode
   * boundary is built to turn into a terminal frame, not something this method can recover from.
   * Returns the number of rows/features this call actually admitted -- `batch.ids.length` on
   * success, `0` on a declared-ceiling refusal (nothing was added) -- so the caller (`App.tsx`'s
   * `makeManagerCallbacks`, NEXT-CUT.md P4) can accumulate a cumulative row count for the
   * scan-liveness indicator without decoding the batch a second time itself. */
  pushBatch(streamHandle: string, batchSeq: number, ipcBytes: Uint8Array, filter: Filter | null): number;
  /** Drops every resident batch belonging to a superseded or closed stream. */
  clearStream(streamHandle: string): void;
  /** Re-fit the camera ("zoom to layer") to the layer's best-known extent -- the dataset-lifetime
   * union of every batch extent this instance has ever admitted (`fitAnchorRef`), deliberately
   * **not** current residency. Two reasons, both 2026-08-14 walkthrough findings: (1) residency
   * alone goes `null` exactly when the viewport has been panned fully off-data, leaving the button
   * with no target exactly when the user has panned away; (2) even with a residency-preferring
   * fallback, the fit outcome then depended on scroll history and in-flight refill timing -- a
   * second click could see different residency than the first and jump somewhere visibly
   * different, which read as "random" to an operator expecting the same place every time. Fitting
   * the anchor unconditionally makes every click land on the same, deterministic fit once the
   * layer has ever loaded anything (`extent.ts`'s `chooseFitTarget` has the full account). A no-op
   * (returns `false`) only when nothing was ever rendered by this instance. */
  fitToBounds(): boolean;
  /** Milestone 2, section 2.5 (Zoom to selection): fit the camera to `bbox`, an authoritative-CRS box the caller holds. It
   * reuses `fitToExtent` with `notifyViewport: true`, as `fitToBounds` does, so it reports the fitted view and issues the one
   * query any fit issues. Optional in the type only, so that the stand-in handles of suites that predate it still satisfy
   * this interface; the component always provides it. */
  fitToBbox?(bbox: AuthoritativeBbox): void;
  /** The camera the canvas last wrote, as a project file's `view` holds it (B2 piece 1c, Save project): `centre` is the camera's local
   * target plus the offset frame's origin it was written against, member by member -- the dataset-space point, the only form of it that
   * leaves this module (ADR-010 rule 1) -- and `zoom` is the held zoom unchanged, the base-2 log of the CSS pixels one unit spans. `null`
   * before the canvas's first camera write. It changes nothing. Its product callers are `App.tsx`'s save and `App.tsx`'s `readZoom`, which the status bar's scale item (`layout/regionParts.tsx`) calls. Optional in the type only, as
   * `fitToBbox` is; the component always provides it. */
  currentView?(): { centre: [number, number]; zoom: number } | null;
  /** The box the canvas shows now, in the authoritative CRS (ADR-010 rule 1): the camera last written, its target plus the offset
   * frame's origin, at the canvas's CSS client size -- the computation `onResize`'s unreported branch makes for `onViewShown`. `null`
   * before the canvas's first camera write or at a zero client size. It changes nothing and issues nothing. Its one product caller is
   * the candidate session's first-look terminal (`candidateArmSession.ts`'s untiled sink, through `CandidateArmSessionDeps.canvas`),
   * which plans this box. Optional in the type only, as `currentView?` is; the component always provides it. */
  shownViewportBbox?(): AuthoritativeBbox | null;
  /** B2 piece 1c, Amendment 54 O-17: writes a saved view to the camera, through the frame origin (ADR-010 rule 1). `view.centre` is a dataset-space
   * point, as `currentView` answers it; the offset frame is recentred on it, as a fit recentres it, and the camera's local target is the
   * centre minus the origin, so that `currentView` answers the saved centre and zoom bit for bit. It marks the one-shot auto-fit done, so that
   * the data of the first look does not move the camera again. It reports no viewport and issues no query (it goes through `fitToExtent` unreported, so the
   * box it shows goes to `onViewShown` as an auto-fit's does); the caller's first look asks for what it needs. Nothing is reprojected: the caller applies it only when the saved view's space is the data's (V3). Its product caller
   * is the reopen's workspace apply (Amendment 54 item 5 (h)). Optional in the type only, as `currentView?` is; the component always provides it. */
  applyView?(view: { centre: readonly [number, number]; zoom: number }): void;
  /**
   * Clears the fit anchor (`fitAnchorRef`) and, unless `{ keepCamera: true }` is passed (below), the one-shot auto-fit flag (`hasAutoFitRef`) --
   * called, on both arms, after an issued outcome (`App.tsx`'s `applyFilter`); on the candidate
   * residency arm, also at the start of a reissue begun while the session is live
   * (`candidateArmSession.ts`'s `reissueUnrestricted`; an Apply after the session has ended runs none,
   * because that function returns before the reset) and at the open's first look (`App.tsx`).
   *
   * **Human-approved design revision, 2026-08-15 walkthrough Part E, E5 finding.** The operator
   * applied a late-matching predicate on the slow fixture; the liveness/cancel affordance itself
   * worked perfectly, but once the scan completed the matching features were unfindable -- they live
   * at the grid's far top, and the filtered query had been carrying the CURRENT viewport bbox
   * forward (unchanged since the unfiltered first look), so the matches either never arrived at all
   * or arrived far off-screen. "Zoom to layer" was then also inert: `fitToBounds` fits the
   * dataset-lifetime `fitAnchorRef`, which by then already equalled the just-fitted (matchless) view
   * -- reproducing exactly what was already on screen, not a rescue.
   *
   * Resolution: `App.tsx`'s `applyFilter` now issues Apply/Clear as an unrestricted `bbox: null` look
   * (a filter asks WHERE the matches are, not "within whatever the camera already happened to be
   * pointed at") and calls THIS method on every successful issue, before that stream's first batch
   * can arrive. Clearing both refs here is what lets the EXISTING first-batch one-shot auto-fit
   * (`pushBatch`'s own `if (!hasAutoFitRef.current && residentExtentRef.current)` block,
   * `notifyViewport: false` -- no new query storm, unchanged) fire again for the filtered delivery,
   * symmetric with a fresh dataset-open, with no new fit logic of its own: filter -> scan -> the
   * camera lands on the matches. `fitToBounds` (`chooseFitTarget(fitAnchorRef.current)`) is then
   * deterministic again within the NEW generation, exactly as it already was within a dataset's whole
   * lifetime -- "the layer" the button fits is the layer the user is actually looking at right now:
   * (dataset, filter generation), not (dataset) alone. It also clears the area last reported, so a
   * size change asks nothing until the next report (the auto-fit that follows does not report).
   *
   * **`{ keepCamera: true }` (colour-by-refill-keeps-the-view).** With it the one-shot auto-fit flag (`hasAutoFitRef`) is left as it stands, so a refill after the camera was fitted or set from a saved view does
   * not fit again and the camera stays where it stands; the fit anchor and the area last reported are still cleared. A canvas still waiting to fit (the flag false: after an open, an Apply, a Clear, a card change or a refused Apply's re-issue,
   * until a batch with an extent has arrived) stays waiting, and fits as it would have. Without the option the method does what it did before. Its one product caller is the Colour-by
   * effect (`App.tsx`), through `issueQueryRef` and `reissueUnrestricted`.
   */
  resetFitForNewGeneration(options?: { keepCamera: true }): void;
  /** N4 (viewport-residency cut P1b, G6 instrument): the CURRENT resident vertex/feature totals,
   * read directly off the same `ResidentSet` `pushBatch`/`clearStream` already maintain -- no new
   * counting logic, a read-only accessor. Reached from the DEV-only `residencyEndStep` E2E hook
   * (`App.tsx`) and from product code, the candidate session (`candidateArmSession.ts`). */
  getResidentCounts(): ResidentCounts;
  /** Milestone 4 PR C (section 2.4 (c)): the ids of the resident batches whose `ResidentBatch.filter` `streamedUnder` accepts, read off the arm's resident set; it changes nothing.
   * REQUIRED, with no `?`: its product caller is `table/TableTab.tsx`, through App's `residentIdsStreamedUnder` callback, and `table/tableScope.ts`'s `secondScope` reads the set it returns (the second scope's "an id in a resident batch streamed under the view's filter"). */
  residentIdsStreamedUnder(streamedUnder: (filter: Filter | null) => boolean): ReadonlySet<bigint>;
  /** M1/M3/M7/S7 (viewport-residency cut P1b): arms a PERSISTENT `onAfterRender` render-tick hook on
   * THIS instance's `deck`, feeding `recordResidencyRenderTick` on every render observed while armed
   * -- see this file's own doc comment on `firstPixelArmedRef` for why this is exposed as a METHOD
   * (reached via `canvasRef.current` from `App.tsx`, which can poll for a live instance) rather than
   * self-registered inside a mount-scoped effect. Returns `false` (and arms nothing) if `deck` is not
   * yet initialized on THIS instance -- the caller's own signal to retry.
   *
   * **P1d B5 fix.** `watchdogMs` (self-restore deadline) is now the CALLER'S OWN choice, not a fixed
   * 5000 -- the original fixed 5s watchdog silently capped every armed measurement at 5s even when
   * the calling step's own declared settle timeout (`RESIDENCY-PREREGISTRATION.md` §7's per-step/
   * open-drain rows) allowed longer, e.g. the `open-drain` pre-step's 60s settle bound. Defaults to
   * 5000 when omitted, preserving the original ceiling for any caller that does not pass one. */
  armFirstPixelRenderHook(watchdogMs?: number): boolean;
  /** S7: disarms the hook `armFirstPixelRenderHook` installed, restoring `onAfterRender` to a real
   * no-op. Returns `true` iff disarmed BEFORE the arm's own (P1d B5: caller-chosen, no longer fixed)
   * watchdog fired (or nothing was ever armed -- vacuously clean), `false` iff the watchdog had
   * already fired and self-restored first. */
  disarmFirstPixelRenderHook(): boolean;

  /**
   * Viewport-residency cut P3w item B: the candidate arm's own ingest -- decode one batch and add
   * it to the TILE-KEYED resident set (`TileResidentSet`, a sibling of the baseline `ResidentSet`
   * `pushBatch` above uses), never called for the baseline arm (`App.tsx`'s candidate-only
   * construction branch is this method's only real caller). Cross-tile dedupe (item C) and
   * budget/eviction (item D) both happen here, via `tileIngest.ts`'s own pure `ingestTileBatch` --
   * this method never throws `ResidentVertexCeilingExceeded`/`PickCeilingExceeded` and never calls
   * `onCanvasRefusal`/`onResidentCeilingExceeded`: the candidate arm never raises the baseline's
   * declared-ceiling refusal (item B's own contract; P4 renders the over-budget state this method
   * only maintains via `TileViewportStreamManager.setOverBudget`, applied by the caller from this
   * method's own return value).
   */
  pushTileBatch(tileKey: string, streamHandle: string, batchSeq: number, ipcBytes: Uint8Array, filter: Filter | null): TileBatchIngestOutcome;
  /** Drops one tile's residency -- per-tile supersede-on-pan, or an explicit eviction. Mirrors
   * `clearStream` above, tile-keyed instead of stream-keyed. */
  clearTile(tileKey: string): void;
  /** Wholesale candidate-arm residency clear (item A: "Filter changes ... still clear everything").
   * A dataset change instead remounts this whole `WorkingCanvas` instance (keyed on
   * `admitted.dataset`, `App.tsx`), discarding the `TileResidentSet` with it -- this method is only
   * needed for a filter change, which reuses the same instance. */
  clearAllTiles(): void;
  /** Whether `tileKey` is currently resident in the candidate-arm's own `TileResidentSet` -- backs
   * the `TileResidencyAccessor` `TileViewportStreamManager` needs at construction (`App.tsx`'s
   * candidate session). Deliberately NOT named `isTileResident` (the method this delegates to,
   * `TileResidentSet.isTileResident`, already has that exact name) -- `check:dist-clean`'s own
   * caller-checked identifier grep cannot distinguish "a call to THIS handle method" from "a call to
   * `TileResidentSet`'s own always-live method of the same name", so sharing the name would make
   * that check permanently, spuriously fail (found live writing this piece). */
  isTileResidentInCandidateSet(tileKey: string): boolean;
  /** Viewport-residency cut P6a, Defect A: whether `tileKey` is resident AND NOT durably partial
   * (`TileResidentSet.isTileComplete`) -- the stronger fact planning's own re-fetch decision and
   * `isFillComplete`'s own "Showing all N" gate both need instead of `isTileResidentInCandidateSet`'s
   * weaker "present at all, whole or trimmed" meaning. See that method's own doc comment for why the
   * two are kept separate rather than one repurposed. */
  isTileCompleteInCandidateSet(tileKey: string): boolean;
  /** Viewport-residency cut P6a, Defect A: marks an already-tracked tile durably partial without
   * touching its residency otherwise -- the "stream superseded mid-delivery" trigger
   * (`candidateArmSession.ts`'s budget-exhaustion cancel: the manager already knows the remainder of
   * that tile's own stream could not have been admitted, so it cancels rather than decoding to
   * discard, and this is how that fact survives the cancellation). A no-op for a tile not currently
   * resident (`TileResidentSet.markTilePartial`'s own contract). */
  markTilePartial(tileKey: string): void;
  /** Viewport-residency cut P6d (the sticky-partial exit): clears an already-tracked tile's own
   * durably-partial flag back to `false` IN PLACE -- the caller-proven counterpart to
   * `markTilePartial` above, used only once `candidateArmSession.ts`'s own per-tile generation
   * tracking has real proof (a refetch's every batch arrived untrimmed AND its stream reached its own
   * natural `Completed` terminal). See `TileResidentSet.markTileComplete`'s own doc comment
   * (`tileResidentSet.ts`) for the full account of why this exists: a covering (eviction-protected)
   * tile can never reach the OTHER reset path (evict + re-ingest), so without this method a
   * once-trimmed, still-covered tile stayed durably partial forever, even after a later refetch
   * genuinely admitted everything its bbox holds. A no-op for a tile not currently resident, exactly
   * like `markTilePartial`'s own contract. */
  markTileComplete(tileKey: string): void;
  /** Entry 84 (`FILTER-84-85-PREREGISTRATION.md` §3.2): marks `tileKey` resident with no content of
   * its own -- the tile was genuinely asked for and genuinely answered, and the answer was empty.
   * `TileResidentSet.markTileResidentEmpty` (which `addBatch` has always called for itself on every
   * ingest) had no caller outside its own class before this piece; `candidateArmSession.ts`'s tile
   * `onTerminal` is now that caller, for the one case a batch can never speak for: a tile stream
   * that reaches its clean `Completed` terminal having delivered no batch at all, which under a
   * filter is most covering tiles. An empty resident tile holds no vertices and counts for nothing
   * in the budget; it is complete (`isTileComplete`) because nothing its bbox covers is missing. */
  markTileResidentEmpty(tileKey: string): void;
  /** Declares the tile grid frame/level this canvas instance's own eviction ordering should use --
   * called once, by `App.tsx`'s candidate session, immediately after
   * `TileViewportStreamManager.establishGridFrame` succeeds. Idempotent past the first call, mirroring
   * that method's own "no-op past the first call" contract. */
  establishTileGridContext(frame: TileGridFrame, level: TileGridLevel): void;
  /** Updates the "current viewport" context (the covering tile set + view centre) eviction ordering
   * and over-budget re-evaluation need -- called by `App.tsx`'s candidate session after every
   * `TileViewportStreamManager.onCameraChange`. Also re-attempts eviction against the NEW covering
   * set with zero incoming vertices (item B: "clear it when a later camera change fits within budget
   * again") and applies any eviction that succeeds (B1: the protected/current-viewport set itself,
   * threaded into `TileResidentSet.evictTile` so a cascade can never blank one of these tiles).
   *
   * **Viewport-residency cut P6a, Defect A: the return value is now DERIVED, not a bare vertex-sum
   * check.** Before this piece, "fits" meant only "the covering tiles' own CURRENT resident vertex
   * total is within budget" -- a check that is trivially true the very next call after a trim, since
   * trimming exists precisely to bring residency back within budget; the caller's own `overBudget`
   * flag therefore reset on the next camera change regardless of whether the just-trimmed tile still
   * held less than its bbox actually covers. This method now ALSO returns `false` while any tile in
   * `coveringTileKeys` is durably partial (`TileResidentSet.isTilePartial`) -- so the caller's derived
   * over-budget state stays true for as long as a covering tile genuinely remains incomplete, and
   * clears only once every covering tile is either evicted-and-refetched-whole or was never trimmed to
   * begin with. Planning's own `TileResidencyAccessor.isTileResident`/`hasHeadroom` (`candidateArmSession
   * .ts`) is what actually lets a partial tile back into a fresh request despite this staying `false` --
   * see that module's own doc comment for the drain-stop exception.
   *
   * **`extraProtectedKeys` (residency-debt cut 1b sub-amendment, entry 48 (a), THIRD attempt): the
   * untiled first look's own eviction protection, a channel DELIBERATELY SEPARATE from
   * `coveringTileKeys`.** `candidateArmSession.ts` passes `INITIAL_TILE_KEY` (`tileGridConstants.ts`)
   * here whenever `firstLookRunningExtent` -- the LIVE running union of every batch actually admitted
   * under `INITIAL_TILE_KEY`, read fresh at plan time and never snapshotted (see that module's own
   * doc comment on that field for why a terminal-time snapshot was tried twice and died both times) --
   * intersects the bbox this plan was run for -- never as part of
   * `coveringTileKeys` itself, since `INITIAL_TILE_KEY` is not a grid key and folding it into the
   * covering array would also feed `candidateArmSession.ts`'s own `lastCoveringTileKeys`
   * (`isFillComplete`'s per-tile loop) and this method's own `fits` check (`anyPartialInView`) --
   * both of which must stay geometric-covering-only (a durably-partial first look, truncated by
   * `UNTILED_FIRST_LOOK_ROW_LIMIT`, would otherwise latch `fits` false at every view containing it,
   * stalling the drain queue at plan time). Every key in `extraProtectedKeys` is unioned into the
   * PROTECTION set alone (`planTileEviction`'s own `viewportTileKeys` parameter here, and
   * `TileResidentSet.evictTile`'s own `protectedTileKeys` cascade backstop) -- never read by
   * the `fits` latch, which tests the covering-only ref or this call's own `viewportMembership` and
   * never the protection set (entry 66 (b), second batch -- `anyPartialInView`). When omitted (or
   * empty), this method's behavior is unchanged from before this sub-amendment.
   *
   * **`viewportMembership` (entry 66 (b)): the PREDICATE protects; the ARRAY plans.** The optional
   * fourth parameter is `tileGrid.ts`'s own `coverMembershipFor(frame, level, bbox)` predicate, built
   * by the caller from the SAME `(frame, level, bbox)` triple this round's own plan used (that
   * invariant is the factory's own doc comment, and it is load-bearing: tile keys are frame- and
   * level-relative). When supplied, it -- unioned with `extraProtectedKeys` when there is any -- is
   * the eviction-PROTECTION set for this call, in place of the covering array, so a resident tile the
   * viewport genuinely covers is protected at every zoom even where the enumeration bound
   * (`MAX_COVERING_TILES`) left it out of `coveringTileKeys`. When OMITTED, the protection set is
   * exactly what it was before entry 66 (b): `new Set(coveringTileKeys)`, unioned with
   * `extraProtectedKeys` when non-empty (`protectionSetFor`). `coveringTileKeys` keeps its other
   * jobs -- the covering-only ref, planning, and the completeness bookkeeping. **Second batch (the
   * human's ruling, DECISIONS-PENDING entry 76 item (1)): the `fits` latch takes this parameter
   * too.** `anyPartialInView` tests `viewportMembership` when it is supplied and the covering-only
   * ref when it is not, so past the bound `fits` is decided over the true cover -- path (ii) of
   * ADR-028's 2026-09-09 appended note (`:512`) is closed, with the operator-visible consequence
   * declared at `anyPartialInView` and in `ENTRY-66B-PREREGISTRATION.md` §14 Amendment 4.
   */
  applyTileViewportContext(
    coveringTileKeys: readonly string[],
    viewCentre: { x: number; y: number },
    extraProtectedKeys?: ReadonlySet<string>,
    viewportMembership?: TileKeyMembership
  ): boolean;
}

/** `WorkingCanvasHandle.pushTileBatch`'s own return shape (viewport-residency cut P3w item B) --
 * mirrors `tileIngest.ts`'s own `TileBatchIngestResult`, plus the row count `App.tsx`'s eventual
 * scan-liveness/status wiring would need (kept here rather than importing `TileBatchIngestResult`
 * directly so this interface's own shape stays legible without a second file open). */
export interface TileBatchIngestOutcome {
  rowsAdmitted: number;
  duplicatesDropped: number;
  evictedTileKeys: string[];
  overBudget: boolean;
  /** Non-null once this canvas instance has ever admitted any geometry via `pushTileBatch` -- the
   * candidate session's own fit-anchor read, used to `establishGridFrame` exactly once, ever, per
   * dataset session (`tileGrid.ts`'s own top doc comment). */
  fitAnchor: AuthoritativeBbox | null;
  /** Entry 48 (a) third attempt, design item 1: mirrors `tileIngest.ts`'s own `TileBatchIngestResult
   * .batchExtent` -- THIS batch's own admitted-rows extent (post-trim, post-dedupe), `null` when
   * nothing was admitted. `candidateArmSession.ts`'s `ingestAndMaybeEstablishFrame` unions this, per
   * batch, into `firstLookRunningExtent` for `INITIAL_TILE_KEY` batches only. */
  batchExtent: AuthoritativeBbox | null;
}

/**
 * Viewport-residency cut P5h (F1 fix): whether `pushTileBatch`'s own ingest outcome should schedule
 * a render AT ALL -- pure, so `WorkingCanvas.test.ts` can pin the "zero-admission schedules nothing"
 * contract directly, the same `applyStyleChange`-style pure seam this file already uses for the parts
 * a real `Deck` construction (no WebGL context in a jsdom test, this file's own S6 comment) keeps out
 * of a unit test's reach.
 *
 * P5g's convicted evidence: `pushTileBatch` used to call `render()` unconditionally, on EVERY batch
 * from up to `MAX_IN_FLIGHT_TILE_STREAMS` concurrently fanned-out tile streams -- including a fully
 * REFUSED batch (e.g. duplicate-only rows landing on an already-resident tile, or a batch a
 * since-superseded viewport no longer covers), sustaining ~1/sec main-thread churn with nothing new
 * to actually draw. `rowsAdmitted === 0 && evictedTileKeys.length === 0` is exactly "nothing changed
 * in the resident set this call" -- the one condition under which skipping the render entirely is
 * correct, not merely cheap: `buildLayers`'s own output over an unchanged `TileResidentSet` would be
 * byte-identical to what is already on screen.
 */
export function shouldScheduleTileRender(outcome: Pick<TileBatchIngestOutcome, "rowsAdmitted" | "evictedTileKeys">): boolean {
  return outcome.rowsAdmitted > 0 || outcome.evictedTileKeys.length > 0;
}

/** Residency-debt cut 1b sub-amendment (entry 48 (a)), S2 (reviewer gate, fix batch): the pure "which
 * tile keys must an eviction cascade leave alone this call" computation, extracted out of
 * `applyTileViewportContext` below (previously inlined at its own `currentViewportTileKeysRef.current
 * =` assignment) -- the same testability reason `shouldScheduleTileRender` just above is its own
 * pure, exported seam (a real `Deck`/WebGL context is out of a jsdom unit test's reach; this
 * computation needs neither). `covering` unioned with `extra` when `extra` is non-empty, `covering`
 * alone otherwise. This function's own result feeds `currentViewportTileKeysRef` (the PROTECTION set)
 * alone -- `coveringTileKeysRef` (this file's own covering-ONLY consumer, read by the `fits` latch
 * below when no membership is supplied) must never see `extra`. See `WorkingCanvas.test.ts`'s own direct
 * unit tests for this function's three cases: (a) `extra` undefined -> equals `covering`; (b) `extra`
 * present -> the union; (c) the covering-only consumer (`coveringTileKeysRef`) never sees `extra`.
 *
 * **Entry 66 (b): the three cases, with `membership`.** (i) A `membership` and a non-empty `extra`:
 * the union as a PREDICATE (`extra.has(k) || membership.has(k)`) -- nothing is enumerated, and
 * `covering` is not read at all, since the membership already answers for every cell the viewport
 * covers, at or past the enumeration bound alike. (ii) A `membership` and no (or an empty) `extra`:
 * the membership itself. (iii) NO membership: byte-for-byte the behaviour this function had before
 * entry 66 (b) -- `new Set([...covering, ...extra])` or `new Set(covering)` -- so every caller and
 * every test that never passes one keeps exactly today's result, a real `Set`, with its size and its
 * iteration order intact. The result feeds `currentViewportTileKeysRef` (the PROTECTION channel)
 * alone; `coveringTileKeysRef` is untouched by this function in every case. */
export function protectionSetFor(
  covering: readonly string[],
  extra: ReadonlySet<string> | undefined,
  membership?: TileKeyMembership
): TileKeyMembership {
  if (!membership) return extra && extra.size > 0 ? new Set([...covering, ...extra]) : new Set(covering);
  if (extra && extra.size > 0) return { has: (k: string) => extra.has(k) || membership.has(k) };
  return membership;
}

/**
 * Entry 66 (b), SECOND batch (the human's ruling of DECISIONS-PENDING entry 76 item (1),
 * `ENTRY-66B-PREREGISTRATION.md` §14 Amendment 4): the `fits`/over-budget latch's own partial-tile
 * test, INVERTED and extracted as a pure seam -- the same reason `protectionSetFor` and
 * `shouldScheduleTileRender` above are their own seams (a real `Deck`/WebGL context is out of a jsdom
 * unit test's reach; this computation needs neither).
 *
 * **What inverted.** It used to ITERATE the enumerated covering array and ask `isTilePartial` of each
 * key, so past `MAX_COVERING_TILES` it answered over the centred window rather than over the cover --
 * path (ii) of ADR-028's 2026-09-09 appended note (`:512`). It now iterates the RESIDENT tile keys and
 * counts `inView.has(key) && isTilePartial(key)`, where `inView` is `membership` (the round's own
 * `coverMembershipFor(frame, level, bbox)` predicate, the SAME triple the round's plan and protection
 * set used -- never a second triple) when the caller has one, and the covering-only set otherwise.
 * Past the bound the latch therefore reads the true cover. **Operator-visible consequence, declared:**
 * a view that read as fitting only because its enumerated window happened to be complete now reads
 * over-budget / settled-partial past the bound.
 *
 * **Equivalent below the bound, and with no membership at all.** `TileResidentSet.isTilePartial` is
 * `false` for any key it has never ingested, so "some covering key is partial" and "some resident key
 * is covered and partial" name the same set of tiles whenever `inView` is the covering set -- every
 * existing caller, arm and test that passes no membership keeps exactly today's answer.
 *
 * **`extraProtectedKeys` still never reaches here** (entry 48 (a), channel 2): `INITIAL_TILE_KEY` is
 * durably partial whenever the untiled first look was row-limited, and the covering set never names
 * it -- nor does the membership, whose parse answers `false` for any key that is not `"row:col"`
 * (`tileGrid.ts`'s `coverMembershipFor`). So the first look cannot latch `fits` false here, which is
 * the property that keeps `drainQueueIfRoom` from stalling at plan time.
 */
export function anyPartialInView(
  residentTileKeys: readonly string[],
  isTilePartial: (tileKey: string) => boolean,
  covering: ReadonlySet<string>,
  membership?: TileKeyMembership
): boolean {
  const inView: TileKeyMembership = membership ?? covering;
  for (const key of residentTileKeys) {
    if (inView.has(key) && isTilePartial(key)) return true;
  }
  return false;
}

/**
 * Entry 85 (`FILTER-84-85-PREREGISTRATION.md` §2.2): the fit's own camera write, produced as a
 * sequence no two elements of which are ever deep-equal -- not even when the fit itself is
 * identical.
 *
 * deck.gl re-syncs its own uncontrolled camera from `initialViewState` ONLY when the new value is
 * not deep-equal to the previous one (`deck.js`'s `setProps`, at depth 3 -- this file's own top doc
 * comment has the full account of why this canvas passes `initialViewState`, never `viewState`).
 * Every fit recentres the frame origin on the fitted bbox's own centre (`fitToExtent`'s
 * `forceRecenter`), so `fit.target` is always `[0, 0]` by `fitViewStateForBbox`'s own contract
 * (`extent.ts`) and zoom is the only field two fits can ever differ in. Under a filter the fit
 * anchor stops growing once the filtered delivery's own first look is in (`pushBatch`'s
 * `fitAnchorRef` union; cleared per generation by `resetFitForNewGeneration`), so a SECOND "Zoom to
 * layer" click computes the identical zoom, the prop is deep-equal to the one the instance already
 * holds, deck.gl keeps whatever camera the user's own wheel/pan gestures last left in
 * `this.viewState`, and the click moves nothing. That is entry 85.
 *
 * `fitCameraWriteId` is the click's own identity and nothing else. deck.gl's `OrthographicViewport`
 * and its controller's `OrthographicState` both rebuild their own props from NAMED fields (`target`,
 * `zoom`, the zoom bounds), so a field neither of them names reaches no camera math whatsoever; it
 * is read by exactly one thing, deck.gl's own `deepEqual`, which is the entire point. The fit target
 * and the zoom arithmetic are untouched -- the same fit, written so the deep-equal cannot swallow
 * it.
 *
 * A FACTORY, so the sequence belongs to one canvas instance (a module-level counter would be shared
 * by two mounted canvases), and so `WorkingCanvas.test.ts` can drive the real sequence directly: a
 * live `Deck` needs a WebGL context no jsdom unit test has (this file's own S6 comment).
 */
export interface FitCameraViewState {
  target: [number, number, number];
  zoom: number;
  /** Strictly increasing per canvas instance, per fit written. Never a camera value. */
  fitCameraWriteId: number;
}

export function createFitCameraWriteSequence(): (fit: FitViewState) => FitCameraViewState {
  let fitCameraWriteId = 0;
  return (fit) => {
    fitCameraWriteId += 1;
    return { target: [fit.target[0], fit.target[1], 0], zoom: fit.zoom, fitCameraWriteId };
  };
}

/** N4: the shape `getResidentCounts` returns -- named and exported so `App.tsx`'s E2E wiring and
 * `e2e-test-surface.ts`'s hook type can both reference it without duplicating the field list. */
export interface ResidentCounts {
  totalResidentVertices: number;
  totalResidentFeatures: number;
}

/** One look the settle made (Amendment 3 of the several-features form, part A item 8): when it ended (`performance.now()` of the page, in milliseconds), how many picking passes it took, and how many layers the picking
 * passes asked the layer filter about and let through, summed over its passes. With the small layer (Amendment 5, part B) a pass draws that one layer, and any layer with no resident batch; with whole batches, every layer that lies at the pointer. */
export interface SeveralFeaturesLook {
  endedAt: number;
  passes: number;
  asked: number;
  drawn: number;
}

/** What the development hook reports (`e2e/several-features.mjs --cost`): every look the settle made since `"on"`, the resident batch count now, and whether the layer filter lets every layer through (the small layer is never one of them). */
export interface SeveralFeaturesCost {
  looks: SeveralFeaturesLook[];
  batches: number;
  everyLayer: boolean;
}
declare module "../e2e-test-surface" {
  interface E2eTestSurface {
    /** **DEV-ONLY E2E MEASURING HOOK** (form section 6, Amendment 3 part A item 8). `"on"` clears the record and starts recording, `"off"` stops, `"read"` returns what was recorded; `"every-layer"` lets every layer through the picking
     * pass's layer filter, and a look then draws whole batches, never the small layer; `"filtered"` puts the filter back. Its only caller is `e2e/several-features.mjs`. */
    severalFeaturesCost?: (command: "on" | "off" | "read" | "every-layer" | "filtered") => Promise<SeveralFeaturesCost>;
  }
}

/** `tileGrid.ts`'s own `tileKeyToString` is deliberately one-way ("there is no `tileKeyFromString`;
 * nothing needs to parse this back") -- `applyTileViewportContext`'s eviction ordering is one of the
 * few places that genuinely does, since `TileResidentSet` only ever stores the STRING form
 * (`tileIngest.ts`'s own identical local helper, duplicated rather than exported from `tileGrid.ts`
 * itself for the same reason that module states).
 *
 * P5f complex-gate must-fix 3: fails loudly on a non-`"row:col"` input -- see `tileIngest.ts`'s own
 * identical fix for the full account (the reserved `INITIAL_TILE_KEY` producing a `NaN` distance and
 * a nondeterministic eviction-order comparator artifact). `RESERVED_TILE_KEYS` below is the real fix
 * (this function is never actually called with that key any more); this throw is the loud safety net. */
function parseTileKey(key: string): TileKey {
  const parts = key.split(":");
  const row = parts.length === 2 ? Number(parts[0]) : NaN;
  const col = parts.length === 2 ? Number(parts[1]) : NaN;
  if (!Number.isFinite(row) || !Number.isFinite(col)) {
    throw new Error(`parseTileKey: not a "row:col" tile key: ${JSON.stringify(key)}`);
  }
  return { row, col };
}

/** P5f complex-gate must-fix 3: mirrors `tileIngest.ts`'s own identical constant -- the reserved-key
 * set `applyTileViewportContext`'s own `planTileEviction` call passes as `reservedTileKeys`. */
const RESERVED_TILE_KEYS: ReadonlySet<string> = new Set([INITIAL_TILE_KEY]);

export interface WorkingCanvasProps {
  /** Diagnostics-only (DECISIONS-PENDING.md entry 0's residency ledger): identifies this instance
   * in `[render-trace] canvas-lifecycle` lines. Not read for any rendering decision. */
  dataset: string;
  geometryColumn: string;
  /** ADR-034 Decision 2, SH-B: this open's own `describe.geometry.encoding` -- the encoding every
   * batch of this dataset must carry. `decodeBatch` refuses a batch whose `geometry_encoding` is
   * anything else rather than walking it at a guessed nesting depth. REQUIRED, with no default: a
   * defaulted expectation would be exactly the silent assumption the check exists to remove. */
  geometryEncoding: string;
  /** This open's projection set (`attributes/projection.ts`'s `projectionFor`): the attribute columns every batch of this dataset must carry, in order, or `null` for none.
   * `decodeBatch` refuses a batch whose columns are anything else. REQUIRED, with no default, for the reason `geometryEncoding` is (milestone 4 PR A, section 2.2 (c)). */
  projection: readonly string[] | null;
  /** `skp/0.4`, crs-unit-fact-and-bounds: this dataset's own `describe.crs.unit` fact -- REQUIRED,
   * with no default (this piece's preregistration §8 item 2 names a defaulted unit block-on-sight).
   * Selects `RECENTER_MAX_DRIFT[crsUnit]` at this component's four `recenterThresholdForBudget`
   * call sites; the tile grid frame reads it separately, at `establishGridFrame`. */
  crsUnit: CrsUnit;
  /** Viewport-residency cut P6a, decision 24(c): `HoverReadout`, not merely `PickResult | null` --
   * a polygon open below the threshold reports the typed refusal (`PickBelowResolution`), never null-silence, and a pick that names no one feature reports
   * `several`, `maybe-several` or `too-many` (ADR-028 Amendment 5). */
  onHover: (pick: HoverReadout) => void;
  /** A declared ceiling (`ResidentVertexCeilingExceeded`, `PickCeilingExceeded`) refused a batch for
   * `streamHandle`. This is a report, not an action: `limits.ts`'s own contract says the offending
   * stream must be *cancelled*, and only the caller (which owns the `ViewportStreamManager`) can
   * reach the SKP `cancel` command -- see `App.tsx`'s handler. */
  onCanvasRefusal: (streamHandle: string, message: string, kind: CeilingKind) => void;
  /** Fires only for `ResidentVertexCeilingExceeded` (never `PickCeilingExceeded`), alongside
   * `onCanvasRefusal` above, not instead of it -- rider 1 (DECISIONS-PENDING.md entry 0, option
   * (a)): the human's persistent "N of M features rendered — declared ceiling reached" status
   * indicator, which needs a count `onCanvasRefusal`'s bare message string does not carry.
   * `residentFeatureCount` is `ResidentSet.totalResidentFeatures` read at the moment of refusal --
   * i.e. *before* the refused batch's own features, since a refused batch adds nothing. */
  onResidentCeilingExceeded: (streamHandle: string, residentFeatureCount: number) => void;
  /** Fired on a view change other than the automatic fit, which never fires it -- each pan or zoom tick, an origin recenter, Zoom to layer's fit -- not only a
   * settled one (the caller debounces), and on a growth of the canvas past the area last reported:
   * with the authoritative-CRS box the view now shows. The caller drives `viewport_query` from this. */
  onViewportChanged: (bbox: AuthoritativeBbox) => void;
  /** The canvas changed size and the box it now shows lies inside the area `onViewportChanged` last
   * reported. A report only: the caller issues no query for it. It keeps "the box the map shows"
   * current after a shrink (the Export panel's Current view reads it). */
  onViewportWithinLastQuery: (bbox: AuthoritativeBbox) => void;
  /** `App.tsx`-owned style v0 state (ADR-017 §5a; ADR-022; NEXT-CUT.md P3) -- ephemeral, in-memory
   * only (no persistence anywhere; binding note 4). Mirrored via a ref (the same `onHoverRef`
   * pattern every other callback prop in this file already uses) and re-resolved on its own
   * `useEffect([style])`, below `applyStyleChange`'s own doc comment -- **never** on the same path a
   * batch or a viewport change renders through, so a style edit cannot accidentally piggyback a
   * query or a residency mutation it has no business touching. */
  style: StyleState;
  // Milestone 2, phase B (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2 and Amendments 2, 3). The five props below
  // are optional until `App.tsx` passes them; an absent one is inert (Navigate, nothing highlighted, nobody told). Each is
  // mirrored via a ref, as every prop here is.
  /** Which tool is active. It fixes only the cursor (`cursorForPointerState`); a tap resolves the same pick in both tools. */
  tool?: CanvasTool;
  /** A tap's result: the feature under it with its authoritative bounds, the refusal below pick resolution, or nothing. */
  onClickPick?: (result: ClickPick) => void;
  /** What choosing a feature from the list of a click on several does in this tool, mode and pin (`feature/clickEffect.ts`'s `choiceConsequence`): App's sentence, shown above the list's buttons. `null` once the session has ended,
   * and then no list opens; a change of it closes an open list. Absent is `null`. */
  choiceLine?: string | null;
  /** The selected ids and the inspected id, drawn as non-pickable outlines after the data layers (`buildHighlightLayers`). */
  highlight?: Highlight;
  /** The highlighted ids that are resident, emitted only when that set changes (`createDrawnEmitter`). */
  onSelectionDrawnChange?: (drawn: ReadonlySet<bigint>) => void;
  /** The box the map shows, reported where the camera moved or the canvas changed size and nothing was asked for: the auto-fit,
   * and a change of size while no area is last asked for (Amendment 3). It issues no query and is not the area last asked for. */
  onViewShown?: (bbox: AuthoritativeBbox) => void;
  /** A decoded batch would have passed `RESIDENT_ATTRIBUTE_MAX_BYTES` and was kept with its geometry and no attributes (`limits.ts`). A report only; App shows the status item. */
  onAttributesNotHeld: () => void;
}

const INITIAL_ZOOM = 0;
const NO_HIGHLIGHT: Highlight = { selected: new Set(), inspected: null };

function pixelsPerWorldUnitAtZoom(zoom: number): number {
  // deck.gl's OrthographicView: one world unit is 2^zoom CSS pixels -- the same units as
  // `canvas.clientWidth`/`clientHeight` below, not device (physical, DPR-scaled) pixels. A
  // HiDPI backing-store resolution changes what one CSS pixel costs in GPU samples, never what
  // one world unit costs in CSS pixels, so mixing the two in this function would be the error.
  return Math.pow(2, zoom);
}

function clampInt(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, Math.round(v)));
}

/** E2E TEST SURFACE helper (e2e/README.md): turns a raw RGBA `readPixels` buffer into a summary
 * small enough to cross CDP as JSON, without the raw buffer itself ever leaving the page. Pure and
 * DOM-free so it needs no dev-only guard of its own -- the `capturePixels` hook registered below is
 * the only caller within this module, and that registration is already gated; exported (S6,
 * reviewer round 2026-08-13) so `WorkingCanvas.test.ts` can assert the `samplePoint` logic directly
 * against a small synthetic buffer, without a DOM/WebGL harness this package does not carry. */
export function summarizePixels(buf: Uint8Array, width: number, height: number, regions: PixelRegion[]): PixelSummary {
  const totalPixels = width * height;
  let nonBackgroundCount = 0;
  let opaqueCount = 0;
  // Keyed by each channel quantized to 16 levels (value >> 4); one exact sample pixel AND the
  // drawing-buffer (x, y) it came from is kept per bin -- `topColors` reports the real color (not a
  // lossy quantized midpoint), and the frame-wide `samplePoint` below reuses the same per-bin
  // location for a real, read-back-confirmed hover target (2026-08-13) -- still one pass over `buf`,
  // no second walk of the pixel buffer added for either purpose.
  const bins = new Map<
    string,
    { count: number; sample: [number, number, number, number]; samplePoint: PixelSamplePoint }
  >();

  for (let i = 0; i < totalPixels; i++) {
    const o = i * 4;
    const r = buf[o];
    const g = buf[o + 1];
    const b = buf[o + 2];
    const a = buf[o + 3];
    if (r !== 0 || g !== 0 || b !== 0 || a !== 0) nonBackgroundCount++;
    if (a === 255) opaqueCount++;
    const key = `${r >> 4},${g >> 4},${b >> 4},${a >> 4}`;
    const bin = bins.get(key);
    if (bin) {
      bin.count++;
    } else {
      // `i`'s row-major decomposition is in the same buffer-native, row-0-is-bottom convention
      // `PixelRegion`'s own doc comment already declares -- this point is handed back exactly as
      // read, in buffer pixels; converting to CSS page coordinates is the caller's job, not this
      // module's (the E2E harness does that conversion itself, deliberately, per its own notes).
      bins.set(key, { count: 1, sample: [r, g, b, a], samplePoint: { x: i % width, y: Math.floor(i / width) } });
    }
  }

  const sortedBins = [...bins.values()].sort((x, y) => y.count - x.count);
  const topColors: PixelColorCount[] = sortedBins.slice(0, 8).map(({ count, sample }) => ({ rgba: sample.join(","), count }));
  const isBackgroundSample = (sample: [number, number, number, number]) =>
    sample[0] === 0 && sample[1] === 0 && sample[2] === 0 && sample[3] === 0;
  const densestNonBackgroundBin = sortedBins.find((bin) => !isBackgroundSample(bin.sample));
  const overallSamplePoint: PixelSamplePoint | null = densestNonBackgroundBin ? densestNonBackgroundBin.samplePoint : null;

  const regionSummaries: PixelRegionSummary[] = regions.map((region) => {
    const x0 = clampInt(region.x * width, 0, width);
    const y0 = clampInt(region.y * height, 0, height);
    const x1 = clampInt((region.x + region.w) * width, x0, width);
    const y1 = clampInt((region.y + region.h) * height, y0, height);
    let regionNonBackground = 0;
    let regionSamplePoint: PixelSamplePoint | null = null;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const o = (y * width + x) * 4;
        if (buf[o] !== 0 || buf[o + 1] !== 0 || buf[o + 2] !== 0 || buf[o + 3] !== 0) {
          regionNonBackground++;
          // First encountered wins -- no separate pass over this region's pixels beyond the one
          // already computing `regionNonBackground`, and "any" non-background pixel is exactly
          // what a hover target needs (unlike the frame-wide case above, a region small enough to
          // be worth sampling has no dominant-background risk to guard against with a histogram).
          if (regionSamplePoint === null) regionSamplePoint = { x, y };
        }
      }
    }
    return {
      x: region.x,
      y: region.y,
      w: region.w,
      h: region.h,
      nonBackgroundCount: regionNonBackground,
      totalPixels: (x1 - x0) * (y1 - y0),
      samplePoint: regionSamplePoint,
    };
  });

  return {
    width,
    height,
    totalPixels,
    nonBackgroundCount,
    opaqueCount,
    topColors,
    regions: regionSummaries,
    samplePoint: overallSamplePoint,
  };
}

/**
 * `applyStyleChange`'s own effect parameters -- named and exported (reviewer gate, style-panel cut
 * P7 fixes, S2) so `WorkingCanvas.test.ts` can pin its exact key set at compile time, not just
 * exercise one object literal a human happened to write. Exactly two keys, deliberately: there is no
 * viewport/manager/network member here to call even by mistake -- that absence IS binding note 7's
 * "no viewport query, no ticket, no debounce interaction" claim, structurally, not merely by
 * convention of what a test happens to assert. */
export interface ApplyStyleChangeDeps {
  setDrawParams: (params: ResolvedDrawParams) => void;
  render: () => void;
}

/** What `buildLayers` draws for `style`: the resolver's one-colour parameters, with the parsed match when the style has one (section 2.3 (c)). */
function drawParamsFor(style: StyleState): ResolvedDrawParams {
  const parsed = parseStyleState(style);
  return toResolvedDrawParams(parsed.resolve(null), parsed);
}

/**
 * The style-change re-render seam (NEXT-CUT.md binding note 7): given a new style, recomputes the
 * resolved draw parameters and calls `render` exactly once -- and reaches nothing else. Its own
 * signature is the structural half of "no viewport query, no ticket, no debounce interaction": there
 * is no viewport/manager/network parameter here to call even by mistake.
 *
 * Exported as a pure function, parameterized over its two effects (`setDrawParams`, `render`), for
 * the same DOM-free testability reason `summarizePixels` above already is (this file's own S6
 * comment) and `App.tsx`'s `admitAndResetStaleUiState`/`applyFilter`/etc. are: `WorkingCanvas`'s real
 * `Deck` construction needs a WebGL context jsdom does not provide (`WorkingCanvas.test.ts`'s own
 * established note), so this is the pure seam a unit test can actually drive without one.
 */
export function applyStyleChange(style: StyleState, deps: ApplyStyleChangeDeps): void {
  deps.setDrawParams(drawParamsFor(style));
  deps.render();
}

/** D9: the readout a settle re-pick produced, in the operator's own terms -- the same states
 * `App.tsx` renders (`id <stable id>`, the named below-pick-resolution refusal, nothing at all, and the three answers that name no id).
 * Formatting lives here, at the one place the trace line is built, so the diagnostic can never
 * disagree with what was emitted: both come from the same `HoverReadout` value. */
function hoverReadoutTraceLabel(readout: HoverReadout): string {
  if (readout === null) return "cleared";
  if (isPickBelowResolution(readout)) return "below-pick-resolution";
  // B1's labelled state (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M1/M2): never reached from the
  // settle path -- a re-pick RESULT is one of the three above -- but named here so the diagnostic can
  // never print a bare id for a readout the operator is seeing under a marker.
  if (isPickConfirming(readout)) return `confirming ${hoverReadoutTraceLabel(readout.standing)}`;
  // P3b §2a(iv): boundary 4's refusal. Named here for the same reason the labelled state is -- so
  // the diagnostic can never print a bare id for a readout the operator is seeing as a refusal.
  if (isPickSessionEnded(readout)) return "session-ended";
  // ADR-028 Amendment 5: the three answers that name no id.
  if (isPickSeveral(readout)) return "several";
  if (isPickMaybeSeveral(readout)) return "maybe-several";
  if (isPickTooMany(readout)) return "too-many";
  return `id ${readout.id.toString()}`;
}

/** One GPU pick that landed on something, before it is resolved to an identity: the resident batch
 * the picked layer was built from and the raw GPU ordinal within it. The ordinal never leaves this
 * pair (`pick.ts`'s `resolvePick` is the only thing that reads it, against exactly this batch) --
 * ADR-010 rule 2's indirection, kept intact across the settle seam. */
export type HoverPickCandidate = PickCandidate;

/**
 * The effects a settle re-pick needs, each supplied by the component (entry 47, D6/D7). Named and
 * exported for the same DOM-free testability reason `ApplyStyleChangeDeps` above is: a real `Deck`
 * needs a WebGL context jsdom does not provide, so this is the seam the timer/arming/refusal
 * behaviour is actually unit-tested through (`WorkingCanvas.test.ts`).
 */
export interface HoverRepickDeps {
  /** The pointer as of the last real `onHover` -- screen x/y plus the framebuffer basis it was
   * captured against (D4/D5). `null` only before any hover has ever happened on this canvas. */
  capturedPointer(): HoverPointerCapture | null;
  /** The framebuffer basis NOW, at settle. `null` when the canvas element is gone. */
  framebufferNow(): FramebufferIdentity | null;
  /** Was a readout standing when this burst's first camera change arrived (D6(a)). */
  isArmed(): boolean;
  /** Clear the armed flag. Called on EVERY settle, before anything else can return early: one
   * settle answers exactly one burst, and a burst that refused to pick must not leave the next
   * burst armed by inheritance. */
  disarm(): void;
  /** The declared sub-pixel threshold at the CURRENT camera (`isBelowPickResolution`). */
  belowPickResolutionNow(): boolean;
  /** `deck.pickMultipleObjects` at the stored pixel, then `batchForLayerId` for each object -- the one pick the hover and the click share
   * (`pickedHere.ts`). An object over a tile that is not resident names nothing (D8: nothing is guessed), and the pass says it left one out. */
  pickPassAt(x: number, y: number, depth: number): PickPass;
  /** The open's geometry kind, read at the call: whether a pick below the pixel rule answers or refuses (`answersBelowPickResolution`). */
  kind(): GeometryKind;
  /** `resolvePick` -- GPU ordinal to stable id, against exactly the batch the candidate names. */
  resolveCandidate(candidate: HoverPickCandidate): PickResult | null;
  /** What the operator is seeing right now (`lastHoverReadoutRef`), read at settle for exactly one
   * decision: M4's -- whether a labelled "confirming..." state is standing that this settle must
   * clear because no re-pick result is coming
   * (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` M4; B1: "the marker never outlives a settle"). */
  standingReadout(): HoverReadout;
  /** The component's own single hover-emission choke point (`emitHoverReadout`). */
  emit(readout: HoverReadout): void;
  /** D9's one observability line, emitted only when a re-pick actually produced a readout. */
  trace(readout: HoverReadout): void;
  /** `HOVER_REPICK_SETTLE_MS` at the real call site; a parameter here so the test drives the same
   * declared value rather than a private copy of it. */
  settleMs: number;
  /** The look is about to be made, and has just been made (development measuring only; the component's cost record). Not called when no look is made. */
  beginLook?(): void;
  endLook?(): void;
}

/** What armed a settle: a camera change at one of the three camera-change sites, or the pointer (a move, or the release of a click). */
export type HoverRepickArmedBy = "pointer" | "camera";

export interface HoverRepickScheduler {
  /** Called at each of the three camera-change sites, after they have written the new zoom (`"camera"`, the default), and by `onHover` and the release of a click
   * (`"pointer"`). Restarts the one outstanding settle timer -- a burst that never pauses therefore never fires. When both armed the same settle, the camera's
   * rule holds (Amendment 3, part A item 6). */
  schedule(armedBy?: HoverRepickArmedBy): void;
  /** Cancel a pending settle, if any, and forget what armed it. Idempotent. Called when a camera change under a held button drops the burst, and on unmount. */
  cancel(): void;
}

/**
 * **The settle seam (entry 47, `HOVER-REPICK-PREREGISTRATION.md` D1/D6/D7; since Amendment 3 of the several-features form, the one place a look is made).**
 * Exactly one trailing-edge timer, the existing `streaming/debounce.ts` mechanism at the existing
 * viewport-query value (`HOVER_REPICK_SETTLE_MS`, the human's own anchor for this piece), and at the
 * moment a burst stops -- of camera changes, of pointer moves, or the release of a click -- exactly one look, through `pickPassAt` (`deck.pickMultipleObjects`
 * at the stored pixel, then `batchForLayerId` against `activeBatches()`), `readPick` and `hoverAnswer` (`pickedHere.ts`, which resolves each ordinal with `resolvePick`).
 * `onHover` itself makes no pick.
 *
 * What armed the settle matters in one state. Where the look finds no layer or no resident batch on a polygon open below the pixel rule: after a **pointer's**
 * move or rest it says nothing (section 2.4's first row); after a **camera change** the settle consults the declared threshold first and answers the named
 * refusal, also over nothing -- the preregistered ordering of section 5 ("below threshold at the new camera -> the refusal whatever the pick returned"), ADR-028
 * item 4. If both armed the settle, the camera's rule holds. The trace line `camera-settle-repick` is left only when a camera change armed it.
 *
 * Order, declared: the three arming conditions first -- when any of them fails **no pick runs at
 * all** and nothing is emitted, leaving the standing readout whatever the mid-gesture decision made
 * it (refusal to act; a resize between capture and settle can therefore never produce a pick aimed
 * at a framebuffer other than the one its pixel was captured against). Then, after a camera change, the declared threshold; then the look (the pick and the
 * batch lookup) and -- only above the threshold -- the ordinal-to-id resolution,
 * so the refusal always wins over any id (ADR-028 Decision item 4) and the work of resolving an
 * answer that would be discarded is never done. The readout emitted is always a FRESH resolution
 * made at this camera, never a retained string re-asserted across the change (ADR-010 rules 2, 5).
 *
 * **It never blocks and never accumulates** (docs/01 principle 7): one outstanding timer at most,
 * superseded by any later camera change or pointer move, cancelled when a button goes down mid-burst and on unmount.
 */
export function createHoverRepickScheduler(deps: HoverRepickDeps): HoverRepickScheduler {
  /** A camera change armed the settle that is pending (its rule holds over a pointer's, part A item 6). Forgotten by every settle and by `cancel`. */
  let armedByCamera = false;
  const debounced = debounce(() => {
    const byCamera = armedByCamera;
    armedByCamera = false;
    const capture = deps.capturedPointer();
    const framebufferAtSettle = deps.framebufferNow();
    const armed = deps.isArmed();
    deps.disarm();
    const onCanvas = capture !== null && isPointerOnCanvas(capture);
    const framebufferIdentical =
      capture !== null && framebufferAtSettle !== null && isFramebufferIdentical(capture, framebufferAtSettle);
    if (capture === null || !mayRepickAtSettle(armed, onCanvas, framebufferIdentical)) {
      // M4: NO pick runs here -- that is unchanged (D4's resize/DPR disarm, the off-canvas pointer,
      // the invalidated capture, nothing armed). What is new is that a standing labelled state must
      // not survive this settle: no re-pick result will ever arrive to remove its marker, so it is
      // cleared through the same choke point. Nothing is traced -- D9's line names a readout a
      // re-pick PRODUCED, and this one is the absence of a re-pick.
      const clearedByDisarm = clearLabelledStateWithoutRepick(deps.standingReadout());
      if (clearedByDisarm !== undefined) deps.emit(clearedByDisarm);
      return;
    }

    // After a camera change a polygon open below the pixel rule refuses before any pick, also with nothing under the pointer (as before this piece); after a
    // pointer's move or rest it picks and says nothing over nothing (part A item 6). A point or line open picks and answers by what it found (`pickedHere.ts`,
    // ADR-028 Amendment 5), so the average does not refuse it.
    const kind = deps.kind();
    const belowThreshold = byCamera && deps.belowPickResolutionNow() && !answersBelowPickResolution(kind);
    if (!belowThreshold) deps.beginLook?.();
    const pickOutcome = belowThreshold
      ? null
      : hoverAnswer(readPick({ kind, pickPassAt: deps.pickPassAt, belowPickResolutionNow: deps.belowPickResolutionNow, resolveCandidate: deps.resolveCandidate }, capture.x, capture.y, HOVER_PICK_DEPTH));
    if (!belowThreshold) deps.endLook?.();
    const next = decideHoverReadoutAtSettle(
      armed,
      onCanvas,
      framebufferIdentical,
      belowThreshold,
      pickOutcome,
      deps.standingReadout()
    );
    if (next === undefined) return;
    deps.emit(next);
    if (byCamera) deps.trace(next);
  }, deps.settleMs);

  return {
    schedule: (armedBy = "camera") => {
      if (armedBy === "camera") armedByCamera = true;
      debounced.call();
    },
    cancel: () => {
      armedByCamera = false;
      debounced.cancel();
    },
  };
}

const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(function WorkingCanvas(
  { dataset, geometryColumn, geometryEncoding, projection, crsUnit, onHover, onCanvasRefusal, onResidentCeilingExceeded, onViewportChanged, onViewportWithinLastQuery, style, tool = "navigate", onClickPick, choiceLine = null, highlight = NO_HIGHLIGHT, onSelectionDrawnChange, onViewShown, onAttributesNotHeld },
  ref
) {
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const deckRef = useRef<Deck<OrthographicView> | null>(null);
  /** Entry 85: THIS instance's own fit-camera write sequence -- see `createFitCameraWriteSequence`
   * (above) for why every fit's camera write has to carry the click's own identity, and why the
   * sequence is per-instance rather than module-level.
   *
   * Lazily initialised through a null ref, the same idiom `hoverRepickRef` (entry 47) uses below and
   * for the same reason: `useRef(createFitCameraWriteSequence())` evaluates its argument on EVERY
   * render and throws the result away, constructing a fresh sequence each time -- wasted here, and
   * the kind of thing that silently becomes a defect if the constructed object ever holds state
   * something else can reach. Behaviour is unchanged: the surviving sequence is still the first one
   * constructed, one per mounted canvas. */
  const nextFitCameraViewStateRef = useRef<((fit: FitViewState) => FitCameraViewState) | null>(null);
  if (nextFitCameraViewStateRef.current === null) {
    nextFitCameraViewStateRef.current = createFitCameraWriteSequence();
  }
  const nextFitCameraViewState = nextFitCameraViewStateRef.current;
  const residentRef = useRef(new ResidentSet());
  /** Viewport-residency cut P3w item B: the candidate arm's own tile-keyed sibling of `residentRef`
   * -- always constructed (cheap, empty until ever used), but only ever WRITTEN to by
   * `pushTileBatch`/`clearTile`/`clearAllTiles`, which `App.tsx`'s candidate-only construction
   * branch is the sole caller of. `armRef` below (read once, at construction -- the arm is fixed for
   * a dataset session, `residencyArm.ts`'s own "refused while a dataset is open" contract) is what
   * `render()` uses to pick which of these two sets actually feeds `buildLayers`, so the baseline arm
   * never reads from this at all. */
  const tileResidentRef = useRef(new TileResidentSet());
  /** Read ONCE, at construction -- never re-read from `getResidencyArm()` on every render, since the
   * arm cannot change mid-session (`residencyArm.ts`'s own contract). [CORRECTED 2026-09-07,
   * RELEASE-0.1 item 7, SHOULD-FIX S5 (reviewer gate): baseline is no longer the default or the only
   * value the vitest/E2E suites observe -- `residencyArm.ts`'s own `DEFAULT_RESIDENCY_ARM` is
   * `"candidate"`, and `regression.mjs`/`filter-panel.mjs` run on that shipped default, unpinned
   * (`e2e/README.md`). For the BASELINE arm specifically (selectable in dev, and the arm
   * `e2e/refusal-contract-baseline.mjs` and `residency-harness.mjs` exercise), every branch this ref
   * gates still reduces to exactly the pre-P3w code path -- see `render()`'s own comment.] */
  const armRef = useRef(getResidencyArm());
  /** Frame/level for the candidate arm's own eviction ordering (`tileIngest.ts`'s `ingestTileBatch`)
   * -- `null` until `establishTileGridContext` is called (once, by `App.tsx`'s candidate session,
   * right after `TileViewportStreamManager.establishGridFrame` succeeds). */
  const tileGridContextRef = useRef<TileGridContext | null>(null);
  /** The current PROTECTION set -- eviction never drops a tile in here, however far the budget
   * overshoots (`planTileEviction`'s own "never evict the current viewport" rule).
   *
   * **Entry 66 (b): a MEMBERSHIP, not necessarily an array-derived set -- the predicate protects, the
   * array plans.** When `applyTileViewportContext` is given a `viewportMembership` (the candidate
   * arm's own `coverMembershipFor(frame, level, bbox)` predicate, built from the round's own triple)
   * this ref holds that predicate, unioned with `extraProtectedKeys` where there is any, so a tile the
   * viewport genuinely covers is protected at every zoom -- including past `MAX_COVERING_TILES`,
   * where the covering ARRAY is the centred window. ADR-028 Amendment 3's rule -- *"A tile
   * intersecting the viewport is protected whether it is complete or partial, tracked this round or a
   * prior one, or never requested at all"* (ADR-028:461-462) -- therefore holds here at every zoom.
   * The `fits`/over-budget latch below reads the SAME membership (entry 66 (b), second batch, on the
   * human's ruling of DECISIONS-PENDING entry 76 item (1)) -- not this ref, which may carry
   * `extraProtectedKeys`, but the `viewportMembership` parameter itself, so ADR-028's 2026-09-09
   * appended note path (ii) (`:512`) is closed along with path (i). With no membership supplied this
   * ref is exactly what it was: a real `Set` built from the covering array (`protectionSetFor`).
   * Updated by `applyTileViewportContext`, read by `pushTileBatch`/`applyTileViewportContext` itself.
   *
   * **residency-debt cut 1b sub-amendment (entry 48 (a)): this is `coveringTileKeysRef`'s own geometric
   * covering set UNIONED with that same call's `extraProtectedKeys`, never `covering` alone.** The two were
   * the SAME set before this sub-amendment; they diverge now because `extraProtectedKeys` (typically
   * `INITIAL_TILE_KEY`, when the untiled first look's extent intersects the viewport) must reach eviction
   * protection (this ref, fed to `planTileEviction`'s `viewportTileKeys` param and
   * `TileResidentSet.evictTile`'s `protectedTileKeys` cascade backstop) WITHOUT also reaching the
   * `fits` check, which reads `coveringTileKeysRef` or the round's membership instead (below) -- see
   * `WorkingCanvasHandle.applyTileViewportContext`'s own doc comment for why folding the two together would
   * be wrong (the durably-partial first look would then latch `fits` false at every view containing it). */
  const currentViewportTileKeysRef = useRef<TileKeyMembership>(new Set());
  /** residency-debt cut 1b sub-amendment (entry 48 (a)): the geometric covering set ALONE -- exactly
   * `coveringTileKeys` as `applyTileViewportContext` received it this call, never unioned with
   * `extraProtectedKeys`. The one and only reader is the `fits` latch (`anyPartialInView`, channel 2:
   * "NOT in completeness, NOT in fits" for `extra`) -- kept as a SEPARATE ref rather than derived from
   * `currentViewportTileKeysRef` at read time so neither read site has to know the other's own
   * union/subtraction logic. Since entry 66 (b)'s second batch the latch prefers this call's own
   * `viewportMembership` when there is one and falls back to this ref when there is not, so this ref
   * is what the baseline/no-membership path still answers over. */
  const coveringTileKeysRef = useRef<ReadonlySet<string>>(new Set());
  /** The current viewport's own centre, authoritative-CRS -- `planTileEviction`'s own
   * farthest-first ordering measures distance from this. `{x:0,y:0}` before the first real viewport
   * change ever arrives (harmless: eviction never runs before any batch has pushed residency past
   * budget, which cannot happen before a real viewport has driven any tile planning at all). */
  const viewCentreRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const frameRef = useRef(
    new OffsetFrame(
      recenterThresholdForBudget(pixelsPerWorldUnitAtZoom(INITIAL_ZOOM), RECENTER_BUDGET_PX, RECENTER_MAX_DRIFT[crsUnit])
    )
  );
  /** The style prop, already resolved to what `buildLayers` needs (deck.gl's 0-255 RGBA accessor
   * convention -- `buildLayers.ts`'s own `ResolvedDrawParams`). Initialized synchronously from the
   * INITIAL `style` prop (never left undefined for a window before the first effect commits, the
   * same eager-`useRef(new ...())` discipline `frameRef`/`residentRef` above already follow), then
   * refreshed ONLY by the `useEffect([style])` below, via `applyStyleChange` -- so every `render()`
   * call between two style changes (a batch arriving, a recenter) reuses the exact same
   * `ResolvedDrawParams` object, and therefore the exact same `fillColor` array reference, that
   * `buildLayers.ts`'s own doc comment relies on. */
  const drawParamsRef = useRef<ResolvedDrawParams>(drawParamsFor(style));
  /** Bbox of every ring vertex across every currently-resident batch, or `null` while nothing
   * resident carries any geometry. Kept in lockstep with `residentRef` -- grown in `pushBatch`,
   * recomputed from scratch in `clearStream` (a union has no inverse, so "shrink" means "refold"). */
  const residentExtentRef = useRef<AuthoritativeBbox | null>(null);
  /** Fix for the 2026-08-14 walkthrough A7 defect: the RUNNING UNION of every batch extent ever
   * admitted by this canvas instance, across its whole dataset-lifetime -- grown in `pushBatch`
   * exactly alongside `residentExtentRef`, but **never shrunk or recomputed in `clearStream`**.
   * That is precisely the moment "Zoom to layer" exists to rescue the user from (the operator's
   * own framing, 2026-08-14 walkthrough A7: the button must have a target when the user is lost --
   * that is its whole purpose), so a `null` `residentExtentRef` must not leave the button inert.
   *
   * **`fitToBounds` below fits ONLY this anchor now, unconditionally -- never `residentExtentRef`
   * (2026-08-14 same-day follow-up, operator live re-check).** The original fix used `resident ??
   * anchor` (prefer residency, fall back to the anchor); that made the button's fit outcome depend
   * on scroll history and in-flight refill timing (a second click during a refill window could see
   * different residency than the first, and jump somewhere visibly different) -- an operator
   * clicking a button meant to mean "take me to the layer" saw a different place each time, which
   * read as random. The anchor is provably a superset of whatever residency ever was (both grow
   * from the same `unionBbox(..., batchExtent)` call below), so fitting it unconditionally is both
   * safe and, once anything has ever loaded, deterministic across every click -- see `extent.ts`'s
   * `chooseFitTarget` for the full account.
   *
   * No reset code exists for this ref, deliberately: `App.tsx` keys `WorkingCanvas` on
   * `admitted.dataset`, so a dataset change unmounts this whole component instance and mounts a
   * fresh one with a fresh (empty) `fitAnchorRef` -- the anchor dies with the instance, never
   * leaking one dataset's extent into another's fit. */
  const fitAnchorRef = useRef<AuthoritativeBbox | null>(null);
  /** Has this canvas ever auto-fit the camera to arriving data. Sticky for the canvas's whole
   * lifetime (unlike the old `wasEmpty` check, which fired on "resident batch count is zero"): a
   * batch that carries no geometry -- an empty first batch, or one whose every feature is a null
   * geometry -- must not consume the one-shot auto-fit and leave every later batch, geometry and
   * all, rendering at whatever the frame origin defaulted to (the empty-canvas bug this replaces). */
  const hasAutoFitRef = useRef(false);
  /** Per-stream cumulative rows/vertices received -- diagnostic instrumentation only (Custodian
   * walkthrough finding), reset per stream handle since a superseded stream's batches are dropped
   * but its handle is never reused. */
  const streamStatsRef = useRef(new Map<string, { rows: number; vertices: number }>());
  /** M7 fix (viewport-residency cut P1b): the persistent per-step `onAfterRender` render-tick hook's
   * own armed/timeout state, held in REFS (not effect-scoped closure locals, P1's own original
   * shape) so `armFirstPixelRenderHook`/`disarmFirstPixelRenderHook` can be exposed as imperative
   * handle METHODS, reachable via `canvasRef.current` from `App.tsx`'s own TOP-LEVEL (persists across
   * every dataset admission, unlike this component) E2E hook registration. **Why this moved out of a
   * WorkingCanvas-owned `useEffect`, live-verified finding:** the M7 `open-drain` pre-step calls
   * `residencyArmFirstPixel` BEFORE `openFixture` -- i.e. before ANY `WorkingCanvas` instance has
   * ever mounted (a truly cold session) or while a PRIOR dataset's soon-to-unmount instance is still
   * live (a warm re-attach, e.g. this driver attaching to a session `e2e:regression` left running). A
   * hook registered INSIDE this component's own mount-scoped effect either does not exist yet (cold)
   * or arms the WRONG, about-to-be-torn-down `deck` instance (warm) -- confirmed live: a smoke run's
   * `open-drain` row showed `armDisarmedCleanly: true` (something WAS armed) but
   * `firstPixelReason: "no-paint"` despite 3 batches / 2000 features actually arriving and rendering
   * -- the arm target was the STALE instance's `deck`, not the new one `openFixture` was about to
   * create. Exposing these as ref-methods lets `App.tsx`'s hook poll `canvasRef.current` (always the
   * CURRENTLY mounted instance, or `null`) until a real, live `deck` exists, then arm THAT one. */
  const firstPixelArmedRef = useRef(false);
  const firstPixelTimedOutRef = useRef(false);
  const firstPixelWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The Deck instance is constructed once (empty deps below) and its callbacks close over these
  // props at that moment. Routing every prop through a ref -- read inside the callback, written on
  // every render -- is what keeps a parent's later re-render (a new `onHover` identity, say) from
  // being silently ignored for the canvas's whole lifetime.
  const onHoverRef = useRef(onHover);
  onHoverRef.current = onHover;

  /** Residency-debt cut 1b, Item C (DECISIONS-PENDING entry 29, "K6"): mirrors the last readout
   * actually EMITTED through `onHoverRef` (never merely computed) -- `emitHoverReadout` below is the
   * ONLY place either this ref or `onHoverRef.current(...)` is written, so the two never drift apart.
   * Read by `reevaluateHoverForZoom` (below `averageFeatureExtentRef`) on every camera-change zoom
   * update, standing in for "what the operator currently sees" so a camera move -- with the pointer
   * stationary, no fresh `onHover` fires -- can still re-run the declared pick-resolution threshold
   * at the NEW zoom (K6's repro: hover fully zoomed in, keep the pointer still, zoom OUT past the
   * threshold; a look at the pointer on a polygon open would refuse by name, but nothing re-evaluates the standing readout
   * without this). */
  const lastHoverReadoutRef = useRef<HoverReadout>(null);

  /** The one place `onHoverRef.current(...)` is called and `lastHoverReadoutRef` is written --
   * routes every hover emission (`onHover`'s, the settle's, the camera-change re-evaluation below and the two cancel sites') through a single choke point so the ref always mirrors
   * exactly what was last shown. */
  function emitHoverReadout(readout: HoverReadout): void {
    lastHoverReadoutRef.current = readout;
    onHoverRef.current(readout);
  }

  const onCanvasRefusalRef = useRef(onCanvasRefusal);
  onCanvasRefusalRef.current = onCanvasRefusal;
  const onResidentCeilingExceededRef = useRef(onResidentCeilingExceeded);
  onResidentCeilingExceededRef.current = onResidentCeilingExceeded;
  const onViewportChangedRef = useRef(onViewportChanged);
  onViewportChangedRef.current = onViewportChanged;
  const onViewportWithinLastQueryRef = useRef(onViewportWithinLastQuery);
  onViewportWithinLastQueryRef.current = onViewportWithinLastQuery;
  const toolRef = useRef(tool);
  toolRef.current = tool;
  const onClickPickRef = useRef(onClickPick);
  onClickPickRef.current = onClickPick;
  const choiceLineRef = useRef(choiceLine);
  choiceLineRef.current = choiceLine;
  // Form section 6 and Amendment 3 part A item 8: the development measuring record, written only in a dev build. `on` is set by a cost run; `current` is the look being made (its counters), `looks` the looks made; `everyLayer` lets the
  // picking pass's layer filter through every layer (never the small layer of a look: `pickPassAt` then draws whole batches).
  const costRef = useRef({
    on: false,
    everyLayer: false,
    looks: [] as SeveralFeaturesLook[],
    current: null as null | { passes: number; asked: number; drawn: number; firstId: string | null },
  });
  // The pick list a click on several features opens (`PickList.tsx`, form section 2.5): `pickListRef` is what is true now, `pickList` what is drawn. `closeList` is the one way it closes.
  const [pickList, setPickList] = useState<PickListData | null>(null);
  const pickListRef = useRef<PickListData | null>(null);
  const focusBeforeListRef = useRef<Element | null>(null);
  function closeList(restoreFocus = false): void {
    if (pickListRef.current === null) return;
    pickListRef.current = null;
    setPickList(null);
    const before = focusBeforeListRef.current;
    focusBeforeListRef.current = null;
    if (restoreFocus && before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true });
  }
  function openList(list: PickListData): void {
    closeList();
    focusBeforeListRef.current = document.activeElement;
    pickListRef.current = list;
    setPickList(list);
  }
  const highlightRef = useRef(highlight);
  highlightRef.current = highlight;
  const onSelectionDrawnChangeRef = useRef(onSelectionDrawnChange);
  onSelectionDrawnChangeRef.current = onSelectionDrawnChange;
  const onViewShownRef = useRef(onViewShown);
  onViewShownRef.current = onViewShown;
  const onAttributesNotHeldRef = useRef(onAttributesNotHeld);
  onAttributesNotHeldRef.current = onAttributesNotHeld;
  const projectionRef = useRef(projection);
  projectionRef.current = projection;
  /** Marks `decoded` not-held when its attributes would pass the ceiling together with those of `held`, the batches resident now, and says so once (section 2.2 (d)).
   * While the style colours by a column, the batch keeps that column alone (a match block) and says so all the same: its other columns are not held. */
  function withinAttributes(decoded: ResidentBatch, held: readonly ResidentBatch[]): ResidentBatch {
    const kept = withinAttributeCeiling(decoded, residentAttributeBytes(held), drawParamsRef.current.match?.style.matchColumn ?? null);
    if (kept !== decoded) onAttributesNotHeldRef.current?.();
    return kept;
  }
  /** The one place the drawn set leaves this component: `render()` passes every pass's set, only a changed one is emitted. */
  const emitDrawnRef = useRef<((drawn: ReadonlySet<bigint>) => void) | null>(null);
  if (emitDrawnRef.current === null) emitDrawnRef.current = createDrawnEmitter((drawn) => onSelectionDrawnChangeRef.current?.(drawn));

  /** The inputs of the last camera write (size excluded), written at exactly the three camera-change
   * sites: the interactive handler, `fitToExtent` and the DEV-only view-state seam. Null before any. */
  const cameraRef = useRef<ViewportCamera | null>(null);
  /** The box last passed to `onViewportChanged`, or null. Non-null only while the camera's last write was
   * reported: the auto-fit and `resetFitForNewGeneration` (see that method's doc comment for when it runs) clear it. */
  const lastQueriedRef = useRef<AuthoritativeBbox | null>(null);
  /** The one place `onViewportChangedRef.current` is called: records the box as the area last asked
   * for, then reports it. Every report site (and a size growth) goes through here. */
  function reportViewport(bbox: AuthoritativeBbox): void {
    lastQueriedRef.current = bbox;
    onViewportChangedRef.current(bbox);
  }

  /**
   * Viewport-residency cut P6a, Defect B (architect gate, blocking): the ONE arm-selected batch-list
   * accessor `render()` and the hover site (`onHover` below) both call -- before this piece, the two
   * had separately hand-rolled the SAME `armRef.current === "candidate" ? ... : ...` ternary,
   * `render()`'s copy correct and the hover site's copy simply never written (it read `residentRef`
   * unconditionally), so candidate-arm hover resolved picks against baseline's own EMPTY resident set
   * regardless of what was actually on screen. One function, one place the arm check lives, used by
   * both -- a structural fix, not a second copy kept in sync by convention. For the baseline arm
   * [CORRECTED 2026-09-07, RELEASE-0.1 item 7, SHOULD-FIX S5: no longer the default or the only value
   * the vitest/E2E suites observe -- see `armRef`'s own doc comment above for the current state] this
   * is byte-identical to what `render()`'s own inline ternary already computed.
   */
  function activeBatches(): readonly ResidentBatch[] {
    return armRef.current === "candidate" ? tileResidentRef.current.getBatches() : residentRef.current.getBatches();
  }

  /** Viewport-residency cut P6a, decision 24(c): the resident set's own average feature on-screen
   * extent (dataset CRS units, `pickResolution.ts`'s own `averageFeatureExtent`) as of the MOST RECENT
   * `render()` call -- recomputed there (one pass over `activeBatches()`, the same order of work
   * `buildLayers` already does over them each render) rather than per hover event, which would repeat
   * that whole pass on every mouse-move. `0` before the first render, or whenever nothing resident
   * carries any real geometry -- `isBelowPickResolution` is then true, and it changes no answer: the shared pick (`pickedHere.ts`'s `readPick`) refuses only on an object of a
   * resident batch, and with nothing resident `pickPassAt` returns no such object. */
  const averageFeatureExtentRef = useRef(0);

  /** The points cut (SH-P2, SH-P4): what this open draws, derived ONCE from `geometryEncoding`
   * (`decodeBatch.ts`'s `geometryKindOf`) and read by `render()` for both the layer kind
   * (`buildLayers`) and the value `averageFeatureExtentRef` holds (`pickResolutionExtentFor`: the
   * average feature extent for a polygonal open, the average point spacing for a point open -- the 9 px
   * threshold, the refusal state and its text are the same for both). `App`'s `key={admitted.dataset}`
   * remounts this component per open, so the encoding is fixed for a mount's whole life. */
  const geometryKindRef = useRef(geometryKindOf(geometryEncoding));

  /** Viewport-residency cut P6a, decision 24(c): the current camera zoom, mirrored into a ref so the
   * hover site (a `Deck` callback closed over at construction, `onHover` below) can read it without a
   * component re-render -- the same "route every live value through a ref" discipline this file's own
   * `onHoverRef`/`onViewportChangedRef` already follow. Updated everywhere the camera zoom is actually
   * set: the real interactive `onViewStateChange` handler, `fitToExtent`, and the E2E-only
   * deterministic view-state seam. */
  const currentZoomRef = useRef(INITIAL_ZOOM);

  /** Residency-debt cut 1b, Item C (DECISIONS-PENDING entry 29, "K6"; `RESIDENCY-DEBT-1B.md`): called
   * at every site that just updated `currentZoomRef.current` (immediately after, with the NEW zoom),
   * so the standing hover's own declared-resolution refusal is re-evaluated on a camera change even
   * though the pointer never moved and `onHover` therefore never re-fires. K6's own repro is a
   * stationary-pointer zoom-OUT, but the trigger is any camera change: `onViewStateChange` fires on
   * pure PANS too (zoom unchanged), so a stationary-pointer pan also re-evaluates here and clears a
   * standing above-threshold id to `null` -- which is even more clearly right than the zoom case,
   * since after a pan the still pointer sits over a different world location and the old id is stale
   * (the pure helper's not-below branch returns `null`, never re-asserting it -- that would need a
   * re-pick). Pure decision lives in
   * `pickResolution.ts`'s `reevaluateStandingHoverOnCameraChange` (unit-tested there); this is only
   * the ref-plumbing around it -- `averageFeatureExtentRef` (unaffected by a camera move) and
   * `lastHoverReadoutRef` (what is currently shown) in, `emitHoverReadout` out when the pure function
   * says something should change. Deliberately NOT a GPU re-pick (the escape hatch this cut's own
   * preregistration names, BS7) -- see that function's own doc comment for the full case-by-case
   * reasoning. */
  function reevaluateHoverForZoom(newZoom: number): void {
    const next = reevaluateStandingHoverOnCameraChange(
      lastHoverReadoutRef.current,
      averageFeatureExtentRef.current,
      pixelsPerWorldUnitAtZoom(newZoom),
      answersBelowPickResolution(geometryKindRef.current)
    );
    if (next !== undefined) {
      emitHoverReadout(next);
    }
  }

  /** **M4's two CANCEL sites** (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`): where a pending settle
   * is dropped outright rather than allowed to fire -- a camera change under a held pointer button
   * (`scheduleHoverRepick`'s `"cancel"` action) and the `pointerdown` edge itself (the D11 listener)
   * -- no re-pick result can arrive, so a standing labelled state would keep its marker forever. B1
   * forbids exactly that ("the marker never outlives a settle"), and the pure rule that decides it is
   * the same one the settle seam uses (`clearLabelledStateWithoutRepick`). A confirmed id, the named
   * refusal and an empty readout are all left untouched -- nothing is emitted for them. */
  function clearStandingLabelledState(): void {
    const next = clearLabelledStateWithoutRepick(lastHoverReadoutRef.current);
    if (next !== undefined) {
      emitHoverReadout(next);
    }
  }

  /** Entry 47, D5: the pointer's own last known SCREEN x/y -- nothing else about it is stored, ever
   * (ADR-010 rule 1; `PICKING.md`, and the scan `noCoordinateLeak.test.ts` runs) -- together with the
   * framebuffer basis that fixes what those two numbers mean (D4). Written on EVERY `onHover`
   * branch, including the one where nothing is under the pointer and including deck.gl's own
   * pointerleave sentinel (a negative x/y, recorded as the "off canvas" state it is, never dropped),
   * so a settle always has an explicit, current answer to "where is the pointer" rather than a
   * silently stale one.
   *
   * **`null` means exactly "nothing has answered that question yet", and a settle reading it picks
   * nothing at all** -- which is the state before the pointer has ever been over this canvas AND,
   * since section 12 Amendment 3, the state the RELEASE edge of a pointer button puts this ref back
   * into (`onPointerRelease` below, D11 as extended), except at the release of a click, which stores that release's own pixel (`captureHoverPointer`): deck.gl delivers no `onHover` while a button
   * is down, so after a drag the pixel stored here is the pre-drag one and the capture is dropped
   * rather than picked at. A settle after such a release emits nothing until a real `onHover` has
   * re-captured; the first camera change after the release still arms as D1/D3 say. */
  const lastPointerPxRef = useRef<HoverPointerCapture | null>(null);

  /** Entry 47, D6(a): was a readout actually standing when this burst's FIRST camera change arrived.
   * Only that first change can see one -- `reevaluateHoverForZoom` above clears or refuses it
   * immediately after -- so this stays set for the rest of the burst and is cleared at settle (one
   * settle answers exactly one burst), by a press (`onPointerDown`), by a camera change under a held button, by a pointer off the canvas and on unmount. A burst that began with nothing shown arms nothing: there is no readout whose
   * staleness a re-pick would be answering. **Since Amendment 3 of the several-features form a real `onHover` and the release of a click SET it** (a pointer's move and rest arm the settle too, whatever stands).
   *
   * **The consequence of that, named rather than left to be discovered:** a settle whose own re-pick
   * CLEARS the readout leaves nothing standing, so every camera change after it arms nothing and no
   * further re-pick runs until a real pointer move puts a readout back. Once the operator is shown
   * nothing, the canvas stays silent under continued camera motion -- which is the honest state (a
   * readout nothing stands behind is exactly what this piece refuses to produce), not a gap to be
   * closed by re-arming on ingest or on every frame (both are declared non-goals). */
  const hoverRepickArmedRef = useRef(false);

  /** **D11 (preregistration section 12 Amendment 2): is a pointer button down on this canvas right
   * now.** deck.gl delivers no `onHover` while a button is held, so through a whole drag pan the
   * pointer capture and the cancel that a real hover performs never run -- see
   * `hoverRepickActionForCameraChange` (`pickResolution.ts`) for the falsifier this closes. Written
   * by the listeners installed in the effect below, read by `scheduleHoverRepick`.
   *
   * **`pointerdown` on the canvas, `pointerup`/`pointercancel` on the WINDOW**, deliberately, and
   * this is the reason that pair was chosen over deck's own `onDragStart`/`onDragEnd`: a button
   * released OUTSIDE the canvas still clears the flag (a canvas-scoped `pointerup` would not fire at
   * all, leaving the flag stuck down for the rest of the session), and the flag is true from the
   * button-down instant rather than from the gesture threshold at which deck's own pan recognizer
   * first reports a drag.
   *
   * **Extended by section 12 Amendment 3:** this flag closes arming only WHILE a button is held. The
   * release edge of a press that is not a click additionally invalidates the pointer capture itself (`lastPointerPxRef`, D5) --
   * without that, the pre-drag pixel survives the release and the first camera change after it could
   * settle at a pixel the pointer left during the drag. */
  const pointerButtonDownRef = useRef(false);

  /** Amendment 3, part A item 9: did the press that is now down (or was last down) begin on the canvas, and did the camera change while it was down. A press counts as a click for the release's own look only when the first is true and the second is not. */
  const pressBeganOnCanvasRef = useRef(false);
  const pressSawCameraChangeRef = useRef(false);

  /** Amendment 3, part A item 3: the pointer's last screen pixel, from a passive `pointermove` listener on the canvas (`tapPixel`, the basis deck gives its own hover). Nothing else of the pointer is kept, and it is read by the picking pass's
   * layer filter and nowhere else, to judge deck's own pick while a hover answer stands (while none does, that pick draws no layer on points and lines). `null` until the pointer has moved over the canvas. */
  const lastMovePxRef = useRef<{ x: number; y: number } | null>(null);
  /** The pixel of the pick `pickPassAt` is making, set around its one deck call; `null` otherwise, so that the layer filter can tell a pick of ours from deck's own. */
  const ourPickAtRef = useRef<{ x: number; y: number } | null>(null);
  /** The table of a look that draws the small layer, one `{ batch, gpuOrdinal }` for each datum of it, set around its one deck call with the pixel and dropped in the same `finally`; `null` otherwise, and then the small layer is refused. */
  const pickTableRef = useRef<PickCandidate[] | null>(null);
  /** The box of each batch (`extentOfBatch`), worked out at the first look that needs it and kept per batch. */
  const batchBoxRef = useRef(new WeakMap<ResidentBatch, AuthoritativeBbox | null>());
  /** The layer id of each live batch for the filter's own use within one task: rebuilt on the first call after a microtask, so one picking pass builds it once however many layers it asks about. */
  const liveBatchIndexRef = useRef<Map<string, ResidentBatch> | null>(null);

  /** D4: the framebuffer basis a screen pixel's meaning depends on (ADR-010 rule 1) -- the canvas's
   * own CSS width/height (the basis this file already uses at every other pixel site) and the device
   * pixel ratio in force right now. */
  function framebufferIdentityNow(): FramebufferIdentity | null {
    const canvas = canvasElRef.current;
    if (!canvas) return null;
    return {
      clientWidth: canvas.clientWidth,
      clientHeight: canvas.clientHeight,
      devicePixelRatio: window.devicePixelRatio,
    };
  }

  /** D5: the one place a pointer POSITION is written into `lastPointerPxRef` -- the pixel and the
   * basis it was captured against, always together, so the two can never be compared across
   * different moments. (`onHover` calls it at every move and `onPointerRelease` below at the release of a click; at every other release `onPointerRelease` stores no position: it
   * CLEARS the capture, D11 as extended by section 12 Amendment 3.) */
  function captureHoverPointer(x: number, y: number): void {
    const basis = framebufferIdentityNow();
    lastPointerPxRef.current = basis === null ? null : { x, y, ...basis };
  }

  /** Entry 47, D1/D6/D7: the settle seam itself -- see `createHoverRepickScheduler` above for the
   * order it runs in and why. Constructed LAZILY, on the first render that reads it, and never
   * again: an eager `useRef(createHoverRepickScheduler(...))` would build (and immediately discard)
   * a fresh scheduler -- and with it a fresh timer slot -- on every render of this component, which
   * is wasted construction at best and, if one of those discarded objects ever held a pending timer,
   * a second outstanding settle D7 says cannot exist. Every dependency below reads a ref at CALL
   * time, so there is nothing here for a stale closure to go stale on. */
  const hoverRepickRef = useRef<HoverRepickScheduler | null>(null);

  /** The one pick the hover, its settle re-pick and a tap share (`pickedHere.ts`; ADR-028 Amendment 5): deck's `pickMultipleObjects` at a pixel for at most `depth` objects, then for each the batch it came from. The line open's radius (`pickingRadiusFor`) is passed only when defined. An object with no index or no layer is neither a candidate nor left
   * out; an object whose layer has no resident batch is left out. `atLimit` is read before either is dropped: deck returned as many objects as were asked for.
   *
   * On points and lines (Amendment 5 of the several-features form, part B item 4) the look draws one small layer, `pick-parts`, holding only the parts at the pixel, in place of the whole batches that lie there; an object of it is the entry of the table made with it. It takes the whole batches (the layer filter's own path,
   * `layerMayDrawAt`) when deck's internal is missing (third fallback), when a change is already given to deck and not yet taken up or there is no camera (first), and when the small layer cannot be started or drawn (second); a polygon open and the development hook's every-layer case never take the small layer. The table and the pixel are
   * made, used and dropped inside this one synchronous call. */
  function pickPassAt(x: number, y: number, depth: number): PickPass {
    const deck = deckRef.current;
    if (!deck) return { candidates: [], atLimit: false, leftOut: false };
    const kind = geometryKindRef.current;
    const radius = pickingRadiusFor(kind);
    const pickWith = (table: PickCandidate[] | null): PickingInfo[] => {
      pickTableRef.current = table;
      ourPickAtRef.current = { x, y };
      try {
        return deck.pickMultipleObjects(radius === undefined ? { x, y, depth } : { x, y, radius, depth });
      } finally {
        ourPickAtRef.current = null;
        pickTableRef.current = null;
      }
    };
    let table: PickCandidate[] | null = null;
    const state = { failed: false, touched: false, redrawWasDue: false };
    let infos: PickingInfo[];
    try {
      // @deck.gl/core 9.3.9, `dist/lib/deck.js` and `dist/lib/layer-manager.js` (read, not run): `Deck.layerManager` (protected in the types) is a `LayerManager`; `needsUpdate()` is truthy while deck holds a list of layers it has not yet taken up, and `updateLayers()`
      // takes it up now, as `Deck._onRenderFrame` does each frame. It matches layers by id, so a drawn layer that is in both lists as the same object uploads nothing again, and only the small layer is started or takes new data (SF35 reads these names in the installed library). The one cast of the internal is here.
      const manager = (deck as unknown as { layerManager?: { needsUpdate?: () => unknown; updateLayers?: () => void } }).layerManager;
      const camera = cameraRef.current;
      const canvas = canvasElRef.current;
      if (kind !== "polygonal" && !(import.meta.env.DEV && costRef.current.everyLayer) && manager && typeof manager.needsUpdate === "function" && typeof manager.updateLayers === "function" && !manager.needsUpdate() && camera !== null && canvas !== null) {
        const redrawWasDue = Boolean(deck.needsRedraw({ clearRedrawFlags: false }));
        const scale = pixelsPerWorldUnitAtZoom(camera.zoom);
        const at = placeAtPixel(camera, scale, canvas.clientWidth, canvas.clientHeight, x, y);
        const reach = drawnReachPx(kind, drawnWidthsNow(kind));
        const rows: PickCandidate[] = [];
        const data: Array<Position | Position[]> = [];
        const present = (deck.props.layers as unknown as Array<{ id?: string }>).filter((layer) => layer.id !== PICK_PARTS_ID);
        for (const layer of present) {
          const batch = layer.id === undefined ? undefined : liveBatchIndex().get(layer.id);
          if (layer.id === undefined || batch === undefined || !layerMayDrawAt(layer.id, { x, y })) continue;
          const geometry: Array<Position | Position[]> = kind === "line" ? pathsForBatch(batch, frameRef.current).paths : pointsForBatch(batch, frameRef.current).points;
          for (const ordinal of partsAt(batch, kind, reach, scale, at.x, at.y)) {
            rows.push({ batch, gpuOrdinal: ordinal });
            data.push(geometry[ordinal]);
          }
        }
        checkPickCeiling(rows.length);
        // The layers' vertices of the small layer stay with deck until the canvas next hands deck its layers (`render`), and `limits.ts` does not count them: they are the parts at one pixel.
        const onError = (error: Error): boolean => {
          logSessionEvent("deckgl-error", error.message);
          state.failed = true;
          return true;
        };
        state.touched = true;
        state.redrawWasDue = redrawWasDue;
        deck.setProps({ layers: [...present, pickPartsLayer(kind, data as Position[] | Position[][], drawParamsRef.current, onError)] as never });
        manager.updateLayers();
        if (!state.failed && !manager.needsUpdate()) table = rows;
      }
      infos = pickWith(table);
      if (state.failed && table !== null) {
        // deck reported the small layer while it picked: that answer is thrown away, and the pick is made once more with the whole batches.
        table = null;
        infos = pickWith(null);
      }
    } finally {
      if (state.touched && !state.redrawWasDue) deck.needsRedraw({ clearRedrawFlags: true });
    }
    const candidates: PickCandidate[] = [];
    let leftOut = false;
    for (const info of infos) {
      if (info.index === undefined || info.index < 0 || !info.layer) continue;
      if (table !== null && info.layer.id === PICK_PARTS_ID) {
        const row = table[info.index];
        if (row !== undefined) candidates.push(row);
        continue;
      }
      const batch = batchForLayerId(activeBatches(), info.layer.id);
      if (batch === undefined) leftOut = true;
      else candidates.push({ batch, gpuOrdinal: info.index });
    }
    return { candidates, atLimit: infos.length >= depth, leftOut };
  }

  /** What deck's own pick found on top at the pointer's pixel, in the terms `standingAfterMove` reads: nothing, or the feature its ordinal resolves to against the batch of its layer (`null` when the layer has no resident batch or the ordinal
   * names no feature). deck's `info.index` and `info.layer` are read for this and for nothing else (part H, sight 2). */
  function onTopOf(info: PickingInfo): PickOnTop {
    if (info.index === undefined || info.index < 0 || !info.layer) return null;
    const batch = batchForLayerId(activeBatches(), info.layer.id);
    return { pick: batch === undefined ? null : resolvePick(batch, info.index) };
  }

  function liveBatchIndex(): Map<string, ResidentBatch> {
    let index = liveBatchIndexRef.current;
    if (index === null) {
      index = new Map(activeBatches().map((batch) => [layerId(batch), batch]));
      liveBatchIndexRef.current = index;
      queueMicrotask(() => {
        liveBatchIndexRef.current = null;
      });
    }
    return index;
  }

  /** The four widths a layer is drawn and picked with, the one source of the reach: `layerMayDrawAt` (the whole-batch path) and `pickPassAt` (the small layer) both read it (Amendment 5, part B item 2). */
  function drawnWidthsNow(kind: GeometryKind) {
    return { pointRadiusPx: POINT_RADIUS_PX, pointOutlineWidthPx: drawParamsRef.current.outlineWidth, lineWidthPx: LINE_WIDTH_PX, pickRadiusPx: pickingRadiusFor(kind) };
  }

  /** Whether the layer `id` may draw anything at the screen pixel `px` (Amendment 3, part A items 1 and 2): its batch's box, widened by how far the kind is drawn and picked from its coordinates, holds the place under the pixel. This is the whole-batch path: the one a polygon open takes, and a look on points and lines
   * when the small layer cannot be used. A layer with no resident batch is drawn, so that a pick which finds one can say it left it out (`pickPassAt`'s `leftOut`), also in a look with the small layer, until the next drawing; a batch with no geometry draws nothing. The place is worked out here from the canvas's own camera and never leaves it (ADR-010 rule 1). */
  function layerMayDrawAt(id: string, px: { x: number; y: number }): boolean {
    const camera = cameraRef.current;
    const canvas = canvasElRef.current;
    if (camera === null || canvas === null) return true;
    const batch = liveBatchIndex().get(id);
    if (batch === undefined) return true;
    let box = batchBoxRef.current.get(batch);
    if (box === undefined) {
      box = extentOfBatch(batch);
      batchBoxRef.current.set(batch, box);
    }
    if (box === null) return false;
    const kind = geometryKindRef.current;
    const reach = drawnReachPx(kind, drawnWidthsNow(kind));
    const scale = pixelsPerWorldUnitAtZoom(camera.zoom);
    const at = placeAtPixel(camera, scale, canvas.clientWidth, canvas.clientHeight, px.x, px.y);
    return mayLieAt(box, reach, scale, at.x, at.y);
  }

  /** deck's `layerFilter`, given once at construction (Amendment 3, part A item 2; Amendment 5, parts B item 5 and E). deck asks it for each layer, in each pass it draws; the map's own drawing lets every layer through but the small layer, `pick-parts`, which passes only in a pick of ours with a table
   * and is otherwise refused before the counters. In a pick of ours with a table, beside the small layer only layers with no resident batch pass. In any other picking pass a layer passes when it may draw at the place the pick is for -- in a pick of ours the pixel `pickPassAt` was asked for, in deck's own pick (its hover) the pointer's
   * last pixel (`lastMovePxRef`) -- so that a look draws only the batches that lie at the pointer. While a button is down a pick that `pickPassAt` did not ask for draws no layer: deck's pick on a press is not read (`onClick` picks afresh). So does it on points and lines while no hover answer stands (`lastHoverReadoutRef`),
   * since its result is read only to keep or clear a standing answer. Never a pick that gives a wrong answer: a layer left out here is one no object of which is drawn at the place. */
  function layerFilter({ layer, isPicking }: { layer: { id: string }; isPicking: boolean }): boolean {
    const ours = ourPickAtRef.current;
    const table = pickTableRef.current;
    if (layer.id === PICK_PARTS_ID && !(isPicking && ours !== null && table !== null)) return false;
    if (!isPicking) return true;
    let draws: boolean;
    if (import.meta.env.DEV && costRef.current.everyLayer) draws = true;
    else if (ours === null && (pointerButtonDownRef.current || (geometryKindRef.current !== "polygonal" && lastHoverReadoutRef.current === null))) draws = false;
    else if (ours !== null && table !== null) draws = layer.id === PICK_PARTS_ID || liveBatchIndex().get(layer.id) === undefined;
    else {
      const place = ours ?? lastMovePxRef.current;
      draws = place === null || layerMayDrawAt(layer.id, place);
    }
    const look = import.meta.env.DEV && costRef.current.on ? costRef.current.current : null;
    if (look !== null) {
      if (look.firstId === null) look.firstId = layer.id;
      if (layer.id === look.firstId) look.passes += 1;
      look.asked += 1;
      if (draws) look.drawn += 1;
    }
    return draws;
  }

  if (hoverRepickRef.current === null) {
    hoverRepickRef.current = createHoverRepickScheduler({
      capturedPointer: () => lastPointerPxRef.current,
      framebufferNow: () => framebufferIdentityNow(),
      isArmed: () => hoverRepickArmedRef.current,
      disarm: () => {
        hoverRepickArmedRef.current = false;
      },
      belowPickResolutionNow: () =>
        isBelowPickResolution(averageFeatureExtentRef.current, pixelsPerWorldUnitAtZoom(currentZoomRef.current)),
      // The settle's one look (`createHoverRepickScheduler`) is `pickPassAt`, above, which a tap shares: `deck.pickMultipleObjects` at the stored pixel, then the batch the picked layer was actually built from,
      // against the arm-selected batch list (`activeBatches()`, Defect B's one accessor). `onHover` takes none of these steps: it makes no pick. The radius is the line open's
      // tolerance (`pickingRadiusFor`, the lines cut, SH-L4) -- the same value deck's own
      // `pickingRadius` carries -- and is passed only when defined, so a polygonal or point open
      // calls the pick with no radius, as before.
      pickPassAt,
      kind: () => geometryKindRef.current,
      resolveCandidate: (candidate) => resolvePick(candidate.batch, candidate.gpuOrdinal),
      standingReadout: () => lastHoverReadoutRef.current,
      emit: (readout) => emitHoverReadout(readout),
      trace: (readout) => traceReadoutConfirmed(hoverReadoutTraceLabel(readout), currentZoomRef.current),
      settleMs: HOVER_REPICK_SETTLE_MS,
      beginLook: () => {
        if (import.meta.env.DEV && costRef.current.on) costRef.current.current = { passes: 0, asked: 0, drawn: 0, firstId: null };
      },
      endLook: () => {
        const cost = costRef.current;
        if (!import.meta.env.DEV || !cost.on || cost.current === null) return;
        cost.looks.push({ endedAt: performance.now(), passes: cost.current.passes, asked: cost.current.asked, drawn: cost.current.drawn });
        cost.current = null;
      },
    });
  }
  const hoverRepick: HoverRepickScheduler = hoverRepickRef.current;

  /** Entry 47, D1: called at EXACTLY the three camera-change sites, each immediately after it has
   * written `currentZoomRef.current` and run `reevaluateHoverForZoom` -- the interactive
   * `onViewStateChange` handler, `fitToExtent`, and the DEV-only view-state seam. There is no fourth
   * site and no per-frame arming: this only ever restarts the one settle timer.
   *
   * Both arguments are read by the CALLER before it overwrites the zoom, because both are about the
   * state the camera change arrived INTO: `zoomChanged` is "did this change move the zoom axis"
   * (D3's switch reads it; under the zoom-only value a pure pan arms nothing), and
   * `readoutWasStanding` is "was something actually shown to the operator" (D6(a)) -- which
   * `reevaluateHoverForZoom` has already cleared or refused by the time this runs. The third input,
   * D11's button-down state, is read here rather than passed: it is not about the camera change at
   * all, only about whether the pointer's own position can still be trusted.
   *
   * The decision itself is pure and unit-tested (`hoverRepickActionForCameraChange`); this is the
   * ref-plumbing around it. */
  function scheduleHoverRepick(zoomChanged: boolean, readoutWasStanding: boolean): void {
    const action = hoverRepickActionForCameraChange(
      readoutWasStanding,
      zoomChanged,
      HOVER_REPICK_ON_PAN,
      pointerButtonDownRef.current
    );
    if (action === "cancel") {
      // D11: a camera change under a held button -- the stored pixel is from before the drag began
      // and nothing will refresh it until the button comes up, so the whole burst is dropped.
      pressSawCameraChangeRef.current = true; // part A item 9: the release of this press is not a click's
      hoverRepickArmedRef.current = false;
      hoverRepick.cancel();
      // M4: the mid-gesture decision has just marked the standing id (this runs after
      // `reevaluateHoverForZoom`), and no settle will now answer it -- clear rather than strand it.
      clearStandingLabelledState();
      return;
    }
    if (action === "arm") {
      hoverRepickArmedRef.current = true;
    }
    // The settle is the camera's only when this camera change armed it; an answer of "schedule" arms nothing, and leaves what marked a pending settle as it was.
    hoverRepick.schedule(action === "arm" ? "camera" : "pointer");
  }

  function render(): void {
    const deck = deckRef.current;
    if (!deck) return;
    begin("layer-construct");
    let drawn: ReadonlySet<bigint>;
    try {
      // Viewport-residency cut P3w item B: the candidate arm's `TileResidentSet` feeds the SAME
      // `buildLayers` path, unioning its own tile-keyed batches into the render layer set exactly as
      // `ResidentSet.getBatches()` already does for baseline -- no other change to this function, and
      // for the baseline arm (`armRef.current === "baseline"`) [CORRECTED 2026-09-07, RELEASE-0.1
      // item 7, SHOULD-FIX S5: no longer the default or the only value the vitest/E2E suites observe
      // -- `armRef`'s own doc comment above has the current state] this ternary always takes the SAME
      // branch it already did, byte-identical. Defect B: now the SAME `activeBatches()` accessor the
      // hover site also calls.
      const batches = activeBatches();
      const layers = buildLayers(batches, frameRef.current, drawParamsRef.current, geometryKindRef.current);
      // Milestone 2, section 2.2: the highlight layers go after the data layers (ADR-010 rule 4), non-pickable, in the same pass
      // that finds which highlighted ids are resident. Nothing highlighted costs one emptiness check; no data layer is rebuilt.
      const highlightResult = buildHighlightLayers(batches, frameRef.current, highlightRef.current, geometryKindRef.current);
      drawn = highlightResult.drawn;
      deck.setProps({ layers: [...layers, ...highlightResult.layers] });
      // Vertex count actually handed to `getPolygon` this render, not a re-derivation from deck.gl's
      // own internal layer state -- the same total `buildLayers` fed the GPU from, computed once by
      // `decodeBatch` and carried on each `ResidentBatch` rather than re-walked here.
      const totalPositions = batches.reduce((sum, b) => sum + b.totalVertices, 0);
      traceLayerUpdate(layers.length, totalPositions);
      // Decision 24(c): recomputed here, once per render, never per hover event -- see
      // `averageFeatureExtentRef`'s own doc comment.
      averageFeatureExtentRef.current = pickResolutionExtentFor(geometryKindRef.current, batches);
    } finally {
      end("layer-construct");
    }
    emitDrawnRef.current?.(drawn); // after the watchdog span, since the parent's handler is not layer construction
  }

  /** Reviewer gate, style-panel cut P7 fixes, S5: coalesces the style effect's own `render()` calls
   * to at most one per animation frame -- a continuous slider drag in the style panel (P4) fires an
   * `onChange`, and therefore this component's `[style]` effect below, once per input event, far
   * more often than once per frame; without this, each one re-tessellated the whole resident set
   * synchronously on the spot. `render` (just above) only ever reads refs, never component-scoped
   * state/props directly, so capturing it once here (the same eager-`useRef(new ...())` discipline
   * `residentRef`/`frameRef` above already use) behaves identically to capturing it fresh on every
   * render -- there is nothing for a stale closure to go stale ON. **No query/ticket/debounce
   * interaction of any kind** (binding note 7, unchanged by this fix): this coalesces WHEN the
   * existing `render()` call happens, never adds a new one, and reaches nothing viewport-shaped --
   * `render()` itself still does not, and this wrapper adds no new call site that could. */
  const coalescedRenderRef = useRef(coalesceOncePerFrame(render));

  /**
   * Recenters the frame origin on `bbox`'s midpoint and sets the camera zoom to fit the whole bbox
   * on screen (`extent.ts`'s `fitViewStateForBbox`) -- shared by the automatic fit-on-open (the
   * first time arriving data carries any geometry) and the manual "zoom to layer" affordance.
   *
   * Uses `OffsetFrame.forceRecenter`, not `maybeRecenter`: an explicit fit must always land exactly
   * on the requested point, never gated by the incidental-panning drift threshold.
   *
   * `notifyViewport` (2026-08-14 walkthrough A7 fix, second half -- coordinator-authorized
   * completion): when `true`, this also emits the fitted view's own authoritative bbox through
   * `onViewportChangedRef`, exactly as an interactive pan/zoom does (`extent.ts`'s `bboxForFit`,
   * reusing `computeAuthoritativeViewportBbox` -- the same computation, never reimplemented) --
   * driving `App.tsx`'s existing `onViewportChanged` -> debounced `requestViewport` -> supersede +
   * fresh ticketed stream pipeline, entirely unchanged downstream. This is what actually fetches
   * data for wherever the camera just jumped to; recentring the camera alone (this function's
   * pre-existing behavior) only re-renders whatever happens to already be resident there. Each call
   * site decides `notifyViewport` for itself -- see their own comments for why.
   *
   * `saved` (B2 piece 1c, Amendment 54 O-17): a saved view's centre and zoom, written as the fit state in place of the bbox's own; `bbox` is then not read.
   */
  function fitToExtent(bbox: AuthoritativeBbox, notifyViewport: boolean, saved?: { centre: readonly [number, number]; zoom: number }): void {
    const canvas = canvasElRef.current;
    const widthPx = canvas?.clientWidth || 1;
    const heightPx = canvas?.clientHeight || 1;
    // A saved view (`applyView`) is a fit state of its own: its centre is where the frame origin is recentred, so its local target is [0, 0], the origin subtracted.
    const fit = saved ? { target: [0, 0] as [number, number], zoom: saved.zoom, centerX: saved.centre[0], centerY: saved.centre[1] } : fitViewStateForBbox(bbox, widthPx, heightPx);
    // Entry 47, D1/D6(a): both read BEFORE the new zoom is written -- see `scheduleHoverRepick`.
    const zoomChanged = fit.zoom !== currentZoomRef.current;
    const readoutWasStanding = lastHoverReadoutRef.current !== null;
    currentZoomRef.current = fit.zoom; // decision 24(c): the hover site's own current-zoom read
    closeList(); // form section 2.5: any camera change closes the pick list
    reevaluateHoverForZoom(fit.zoom); // residency-debt cut 1b, Item C (K6): re-run the standing hover's own refusal at the new zoom
    scheduleHoverRepick(zoomChanged, readoutWasStanding); // entry 47, D1: arming site 2 of 3 ("zoom to layer" / the auto-fit)
    const frame = frameRef.current;
    frame.forceRecenter(fit.centerX, fit.centerY);
    frame.setThreshold(recenterThresholdForBudget(pixelsPerWorldUnitAtZoom(fit.zoom), RECENTER_BUDGET_PX, RECENTER_MAX_DRIFT[crsUnit]));
    traceViewState(fit.target[0], fit.target[1], fit.zoom, frame.originX, frame.originY);
    cameraRef.current = { targetX: fit.target[0], targetY: fit.target[1], zoom: fit.zoom, originX: frame.originX, originY: frame.originY };
    // See this file's own doc comment: `initialViewState`, never `viewState`. Entry 85: the value
    // comes from THIS instance's own fit-camera write sequence, never an inline literal -- a fit
    // that repeats a previous fit exactly is still a camera write deck.gl's deep-equal cannot
    // swallow (`createFitCameraWriteSequence`'s own doc comment has the full account).
    deckRef.current?.setProps({ initialViewState: nextFitCameraViewState(fit) });
    render();
    if (notifyViewport) {
      // `frame.originX`/`frame.originY` read now, i.e. AFTER `forceRecenter` above moved them --
      // the post-recenter origin is what `bboxForFit`'s own doc comment requires to reconstruct the
      // fitted view's real bbox.
      reportViewport(bboxForFit(fit, frame.originX, frame.originY, widthPx, heightPx));
    } else {
      lastQueriedRef.current = null; // a write that does not report leaves no area "last asked for"
      // Amendment 3 (OPEN-11 (A)), place 1 of 2: the auto-fit's unreported camera write. The box the camera now shows goes to
      // `onViewShown`, never to `reportViewport`: no query, and `lastQueriedRef` stays null.
      onViewShownRef.current?.(bboxForFit(fit, frame.originX, frame.originY, widthPx, heightPx));
    }
  }

  /** Recomputes `residentExtentRef` from every batch actually resident right now -- called after
   * `clearStream` since a union has no inverse; the accumulated extent cannot simply be shrunk. */
  function recomputeResidentExtent(): void {
    residentExtentRef.current = residentRef.current
      .getBatches()
      .reduce<AuthoritativeBbox | null>((acc, b) => unionBbox(acc, extentOfBatch(b)), null);
  }

  /** M7 fix's own helpers -- see `firstPixelArmedRef`'s doc comment for why this state lives in refs
   * reachable from `armFirstPixelRenderHook`/`disarmFirstPixelRenderHook` rather than an effect
   * closure. Never restores `onAfterRender` to `undefined` -- same reason `capturePixels`' own
   * `restore` doesn't (this file's doc comment on that effect): deck.gl calls
   * `this.props.onAfterRender(...)` with no null-check once anything has ever set the prop. */
  function restoreFirstPixelHookToNoop(): void {
    deckRef.current?.setProps({ onAfterRender: () => {} });
    firstPixelArmedRef.current = false;
  }

  function clearFirstPixelWatchdog(): void {
    if (firstPixelWatchdogRef.current !== null) {
      clearTimeout(firstPixelWatchdogRef.current);
      firstPixelWatchdogRef.current = null;
    }
  }

  useImperativeHandle(
    ref,
    () => ({
      pushBatch(streamHandle, batchSeq, ipcBytes, filter) {
        begin("frame-decode");
        let batch: ReturnType<typeof decodeBatch>;
        try {
          batch = withinAttributes(decodeBatch(streamHandle, batchSeq, ipcBytes, geometryColumn, geometryEncoding, projectionRef.current, filter), residentRef.current.getBatches());
        } finally {
          end("frame-decode");
        }
        // Viewport-residency cut P3i (RESIDENCY-PREREGISTRATION.md §12 Amendment 15): DEV-only, right
        // where decode completes -- `firstByteToDecodedMs`'s own endpoint (`residencyInstrument.ts`'s
        // own `recordBatchDecoded` doc comment has the full pairing account with
        // `recordBatchArrived`, the manager-side hook this decode's own batch already passed through).
        if (isInstrumentedBuild()) {
          recordResidencyBatchDecoded();
        }

        // Ledger line logged before `addBatch`'s own ceiling check runs, so a refused attempt is
        // recorded too, not only an admitted one (DECISIONS-PENDING.md entry 0). `attemptedTotal`
        // is what `ResidentSet.addBatch` itself compares against `MAX_RESIDENT_VERTICES` -- the
        // same number whichever way the check goes, so no exception inspection is needed here.
        const residentTotalBefore = residentRef.current.totalResidentVertices;
        const attemptedTotal = residentTotalBefore + batch.totalVertices;
        traceResidency(
          "push",
          streamHandle,
          batchSeq,
          batch.totalVertices,
          residentTotalBefore,
          attemptedTotal,
          attemptedTotal > MAX_RESIDENT_VERTICES
        );

        // Viewport-residency cut P1b reviewer-gate remediation, M2: `recordResidencyBatch` now fires
        // on BOTH exit paths below (accepted AND refused), each passing its own `refused` boolean --
        // a single local closure so the DEV-gate/argument list is written once, not duplicated. Fixes
        // the P1 defect where a ceiling-refused batch was silently dropped from every counter (the
        // early `return 0` below used to exit before `recordResidencyBatch` was ever reached).
        function recordThisBatchForInstrument(refused: boolean): void {
          if (isInstrumentedBuild()) {
            recordResidencyBatch(batch.ids.length, ipcBytes.byteLength, refused);
          }
        }

        begin("buffer-build");
        try {
          residentRef.current.addBatch(batch);
        } catch (e) {
          end("buffer-build");
          const ceilingKind = ceilingKindOf(e);
          if (ceilingKind !== null && e instanceof Error) {
            logSessionEvent("canvas-refusal", e.message);
            onCanvasRefusalRef.current(streamHandle, e.message, ceilingKind);
            if (e instanceof ResidentVertexCeilingExceeded) {
              // Read now, not after: `addBatch` above added nothing on refusal, so this is exactly
              // "resident features at the moment of refusal" -- rider 1's own definition.
              onResidentCeilingExceededRef.current(streamHandle, residentRef.current.totalResidentFeatures);
            }
            recordThisBatchForInstrument(true); // M2: decoded-and-refused, counted separately
            return 0; // nothing admitted -- see this method's own doc comment on the interface
          }
          throw e;
        }
        end("buffer-build");

        // Viewport-residency cut P1 (RESIDENCY-PREREGISTRATION.md §6, refill-work counters):
        // DEV-only, and gated a second time inside `recordResidencyBatch` itself (the instrument's
        // own `enabled` flag) -- see `instrument/residencyInstrument.ts`'s own top doc comment for
        // why the check is duplicated at every product call site rather than relied on solely
        // inside that module. `ipcBytes.byteLength` is the exact wire payload size this call
        // decoded, the same value `decodeBatch` was handed above -- never re-derived from
        // `batch.totalVertices` or any other post-decode figure.
        recordThisBatchForInstrument(false); // M2: decoded-and-accepted

        const stats = streamStatsRef.current.get(streamHandle) ?? { rows: 0, vertices: 0 };
        stats.rows += batch.ids.length;
        stats.vertices += batch.totalVertices;
        streamStatsRef.current.set(streamHandle, stats);
        traceStreamBatch(streamHandle, batchSeq, batch.ids.length, batch.totalVertices, stats.rows, stats.vertices);
        const preOffsetSample = batch.parts.find((p) => p.length > 0 && p[0].length > 0 && p[0][0].length > 0)?.[0]?.[0]?.slice(0, 3);
        if (preOffsetSample) {
          tracePositionsSample("pre-offset", streamHandle, batchSeq, preOffsetSample);
        }

        // No dataset extent exists to aim the initial camera at (SKP-V0.md's C1: `describe` never
        // claims one), so the camera fits to the bbox of arriving data instead -- the first time
        // any arrives, not merely the first batch received (a batch can carry zero features, or
        // features whose geometry is entirely null; either must not consume the one-shot auto-fit
        // and leave every later batch invisible at whatever the frame origin defaulted to).
        const batchExtent = extentOfBatch(batch);
        residentExtentRef.current = unionBbox(residentExtentRef.current, batchExtent);
        // Grown in lockstep with `residentExtentRef` above, but never shrunk -- see `fitAnchorRef`'s
        // own doc comment for why this one ref intentionally never clears.
        fitAnchorRef.current = unionBbox(fitAnchorRef.current, batchExtent);
        if (!hasAutoFitRef.current && residentExtentRef.current) {
          hasAutoFitRef.current = true;
          // `notifyViewport: false` -- this data is already streaming in from the initial
          // unfiltered, unbounded `viewport_query` (`App.tsx`: issued immediately on open, before
          // any pan/zoom). Emitting a viewport-changed bbox here would feed straight into
          // `ViewportStreamManager.requestViewport`, which supersedes-on-pan (D2) the stream
          // currently delivering this very batch -- cancelling and re-issuing a fresh, narrower
          // query mid-flight, re-fetching everything already in transit. A real cost under D2-era
          // supersede semantics, not a hypothetical one.
          fitToExtent(residentExtentRef.current, false);
        }
        // Logged after any fit-triggered recenter above, so this reflects the origin `render()`
        // (right below) will actually use -- the comparison that matters is decode vs. what the GPU
        // sees, not decode vs. some origin already stale by the time of the next line.
        if (preOffsetSample) {
          const frame = frameRef.current;
          tracePositionsSample(
            "post-offset",
            streamHandle,
            batchSeq,
            preOffsetSample.map(([x, y]) => frame.toLocal(x, y))
          );
        }
        render();
        return batch.ids.length;
      },

      clearStream(streamHandle) {
        const before = residentRef.current.totalResidentVertices;
        closeList(); // form section 2.5: a refill or a filter change closes the pick list
        residentRef.current.clearStream(streamHandle);
        const after = residentRef.current.totalResidentVertices;
        traceResidency("clear", streamHandle, null, before - after, before, after, false);
        recomputeResidentExtent();
        render();
      },

      fitToBounds() {
        // `chooseFitTarget` (extent.ts): ALWAYS the dataset-lifetime anchor, never current
        // residency -- see this method's own doc comment above and `chooseFitTarget`'s own doc
        // comment for why (2026-08-14 same-day follow-up: a residency-preferring fallback made the
        // fit outcome depend on scroll history and refill timing, which read as random to an
        // operator clicking a button meant to mean "take me to the layer," the same place every
        // time). Returns `false` only when nothing has ever been admitted.
        const bbox = chooseFitTarget(fitAnchorRef.current);
        if (!bbox) return false;
        // `notifyViewport: true` -- a user explicitly asked to go here (the second half of the
        // 2026-08-14 walkthrough A7 fix): the app must actually fetch what is at the fit target,
        // not merely move the camera to it. Most needed exactly when nothing is currently resident
        // (supersede-on-pan cleared everything) -- with nothing resident, there is nothing already
        // on screen for `render()` alone to redraw at the new camera position.
        fitToExtent(bbox, true);
        return true;
      },

      fitToBbox(bbox) {
        fitToExtent(bbox, true); // Amendment 2 item 3: it notifies, as `fitToBounds` does
      },

      currentView() {
        const camera = cameraRef.current;
        if (camera === null) return null;
        return { centre: [camera.targetX + camera.originX, camera.targetY + camera.originY], zoom: camera.zoom };
      },

      applyView(view) {
        // The box is not read: a saved view's fit state is its own centre and zoom (`fitToExtent`'s `saved`), and the write is unreported.
        fitToExtent({ xmin: view.centre[0], ymin: view.centre[1], xmax: view.centre[0], ymax: view.centre[1] }, false, view);
        hasAutoFitRef.current = true; // the saved view is the fit: the first look's data does not move the camera again
      },

      shownViewportBbox() {
        const camera = cameraRef.current;
        const widthPx = canvasElRef.current?.clientWidth ?? 0;
        const heightPx = canvasElRef.current?.clientHeight ?? 0;
        if (camera === null || widthPx <= 0 || heightPx <= 0) return null;
        return computeAuthoritativeViewportBbox({ ...camera, widthPx, heightPx });
      },

      resetFitForNewGeneration(options) {
        closeList(); // form section 2.5
        fitAnchorRef.current = null;
        if (options?.keepCamera !== true) hasAutoFitRef.current = false;
        lastQueriedRef.current = null;
      },

      residentIdsStreamedUnder(streamedUnder) {
        const ids = new Set<bigint>();
        for (const batch of activeBatches()) {
          if (streamedUnder(batch.filter)) for (const id of batch.ids) ids.add(id);
        }
        return ids;
      },

      getResidentCounts() {
        // Candidate arm (P3w): reads `tileResidentRef`'s own totals instead -- see `render()`'s
        // identical `armRef.current` ternary; for baseline this is byte-identical to before.
        if (armRef.current === "candidate") {
          return {
            totalResidentVertices: tileResidentRef.current.totalResidentVertices,
            totalResidentFeatures: tileResidentRef.current.totalResidentFeatures,
          };
        }
        return {
          totalResidentVertices: residentRef.current.totalResidentVertices,
          totalResidentFeatures: residentRef.current.totalResidentFeatures,
        };
      },

      armFirstPixelRenderHook(watchdogMs) {
        const deck = deckRef.current;
        if (!deck) return false;
        clearFirstPixelWatchdog();
        firstPixelTimedOutRef.current = false;
        firstPixelArmedRef.current = true;
        deck.setProps({
          onAfterRender: () => {
            if (!firstPixelArmedRef.current) return;
            // P1d B6a: gated at the call site, like every other reach into `residencyInstrument.ts`
            // from product code -- `armFirstPixelRenderHook` itself (this whole method) is always
            // compiled in (a real imperative-handle member, reachable in principle even in a
            // production build, `armFirstPixelRenderHook`'s own interface doc comment), so this was
            // previously the ONE call site into that module NOT wrapped in `import.meta.env.DEV`,
            // making `residencyInstrument.ts`'s own top doc comment's "every call site... is
            // additionally wrapped" claim false for exactly this closure. Wrapping it here restores
            // that claim and lets Vite's literal-`false` replacement + esbuild's minifier actually
            // dead-code-eliminate this reference in a production build, the same as every sibling
            // call site already does.
            if (isInstrumentedBuild()) {
              recordResidencyRenderTick();
            }
          },
        });
        // P1d B5: the self-restore deadline is the caller's own bound, not a fixed 5000 -- see this
        // method's own interface doc comment.
        firstPixelWatchdogRef.current = setTimeout(() => {
          firstPixelWatchdogRef.current = null;
          firstPixelTimedOutRef.current = true;
          restoreFirstPixelHookToNoop();
        }, watchdogMs ?? 5000);
        return true;
      },

      disarmFirstPixelRenderHook() {
        if (!firstPixelArmedRef.current && firstPixelWatchdogRef.current === null) {
          return !firstPixelTimedOutRef.current;
        }
        const disarmedBeforeTimeout = firstPixelWatchdogRef.current !== null;
        clearFirstPixelWatchdog();
        restoreFirstPixelHookToNoop();
        return disarmedBeforeTimeout;
      },

      // Viewport-residency cut P3w item B (candidate-arm ingest): never called for the baseline arm
      // -- `App.tsx`'s candidate-only construction branch is the sole real caller of every method
      // below. Decode/dedupe/eviction/budget logic itself lives in `tileIngest.ts`'s pure
      // `ingestTileBatch`; these methods are thin glue (decode, delegate, `render()`), the same
      // "extract the pure decision, keep the imperative handle thin" split `pushBatch` above already
      // could not follow (no WebGL-free way to test it) but this NEW logic can, and does
      // (`tileIngest.test.ts`).
      pushTileBatch(tileKey, streamHandle, batchSeq, ipcBytes, filter) {
        begin("frame-decode");
        let batch: ReturnType<typeof decodeBatch>;
        try {
          batch = withinAttributes(decodeBatch(streamHandle, batchSeq, ipcBytes, geometryColumn, geometryEncoding, projectionRef.current, filter), tileResidentRef.current.getBatches());
        } finally {
          end("frame-decode");
        }
        // Viewport-residency cut P3i (RESIDENCY-PREREGISTRATION.md §12 Amendment 15): DEV-only, the
        // same decode-complete hook `pushBatch` above carries, for this arm's own decode call.
        if (isInstrumentedBuild()) {
          recordResidencyBatchDecoded();
        }

        const outcome = ingestTileBatch({
          tileSet: tileResidentRef.current,
          tileKey,
          batch,
          grid: tileGridContextRef.current,
          viewportTileKeys: currentViewportTileKeysRef.current,
          viewCentre: viewCentreRef.current,
          maxResidentVertices: MAX_RESIDENT_VERTICES,
          priorExtent: fitAnchorRef.current,
          extentOfBatch,
          unionBbox,
        });
        // P5f complex-gate should-fix 6: gated behind the instrument's own enable (unlike every other
        // call in this file's `traceXxx` family, which stays always-on) -- `tile-ingest` is NOT one of
        // `residency-harness.mjs`'s own `FIELD_SEQUENCE_EVENTS` (`["viewport_query", "stream-issued",
        // "batch"]`), so gating it does not change what the dual-arm identity guard compares; it only
        // trims a high-volume line (one per tile batch) that non-instrumented builds never needed
        // console-visible in the first place, matching `recordResidencyBatchDecoded`'s own gate two
        // lines above.
        if (isInstrumentedBuild()) {
          traceTileIngest(tileKey, outcome.rowsAdmitted, outcome.duplicatesDropped, outcome.evictedTileKeys, outcome.overBudget);
        }
        // Viewport-residency cut P3i-c (gap G-B): mirrors `pushBatch`'s own `traceStreamBatch` call
        // above -- same always-on render-trace class, same DECODED (not post-dedupe/post-trim
        // admitted) `rows`/`vertices` convention, keyed into the SAME `streamStatsRef` map (stream
        // handles never collide across arms within one session, the arm is fixed at open). This is
        // the "batch arrival" trace line the identity guard's `FIELD_SEQUENCE_EVENTS` looks for;
        // `tileViewportStreamManager.ts`'s own `onBatch` sink only ever sees the raw, pre-decode
        // payload, so this is the earliest point in this arm's own path where real rows/vertices
        // exist to log -- the true equivalent moment to where `traceStreamBatch` already lives for
        // baseline (decode-complete, not manager-side mint).
        {
          const tileStats = streamStatsRef.current.get(streamHandle) ?? { rows: 0, vertices: 0 };
          tileStats.rows += batch.ids.length;
          tileStats.vertices += batch.totalVertices;
          streamStatsRef.current.set(streamHandle, tileStats);
          traceStreamBatch(streamHandle, batchSeq, batch.ids.length, batch.totalVertices, tileStats.rows, tileStats.vertices);
        }

        // P3w's own smoke-evidence wiring: the candidate arm never refuses a batch (item B), so this
        // is always `recordResidencyBatch(..., refused: false)` -- unlike `pushBatch`'s own
        // accepted/refused split above, there is no second branch here. `batch.ids.length` (not
        // `outcome.rowsAdmitted`) mirrors `pushBatch`'s own convention: DECODED counts, not
        // post-dedupe/post-trim admitted counts -- `recordResidencyBatch`'s own contract is "a batch
        // ResidentSet.addBatch actually admitted" for baseline, and the closest candidate-arm analogue
        // of "this batch was decoded and processed" is the batch as decoded, before this arm's own
        // dedupe/eviction/budget trimming. P3i (this piece) closes the gap the old version of this
        // comment named ("residencyInstrument.ts has no field for at all"): `outcome.duplicatesDropped`/
        // `outcome.evictedTileKeys.length` now feed `ResidencyStepCounters.duplicatesDropped`/
        // `.evictionsApplied` directly, this call's own pre-aggregated totals for this ONE batch.
        if (isInstrumentedBuild()) {
          recordResidencyBatch(batch.ids.length, ipcBytes.byteLength, false);
          recordResidencyDuplicatesDropped(outcome.duplicatesDropped);
          recordResidencyEvictionsApplied(outcome.evictedTileKeys.length);
        }

        // Same one-shot auto-fit `pushBatch` above performs, over the SAME `fitAnchorRef`/
        // `residentExtentRef`/`hasAutoFitRef` -- only one of `pushBatch`/`pushTileBatch` is ever
        // called in a given dataset session (the arm is fixed at open), so sharing these refs is
        // safe and is what lets `fitToBounds`/"Zoom to layer" keep working unchanged for both arms.
        fitAnchorRef.current = outcome.unionedExtent;
        residentExtentRef.current = outcome.unionedExtent;
        let renderedByAutoFit = false;
        if (!hasAutoFitRef.current && residentExtentRef.current) {
          hasAutoFitRef.current = true;
          fitToExtent(residentExtentRef.current, false); // renders synchronously, once, right here
          renderedByAutoFit = true;
        }

        // F1 fix (viewport-residency cut P5h; P5g's convicted evidence). Coalesced through the SAME
        // per-frame discipline the style-panel path already established (`coalescedRenderRef`, S5
        // above) instead of a synchronous `render()` on every one of up to
        // `MAX_IN_FLIGHT_TILE_STREAMS` concurrently fanned-out tile streams' own batches.
        // `shouldScheduleTileRender` (this file's own pure seam, exported above for
        // `WorkingCanvas.test.ts`) is the "nothing changed" gate: a fully-refused batch schedules NO
        // render at all, not even a coalesced one. Skipped when the auto-fit branch just above already
        // rendered this same call synchronously -- no double render on the one-shot first-geometry
        // batch.
        if (!renderedByAutoFit && shouldScheduleTileRender(outcome)) {
          coalescedRenderRef.current.schedule();
        }
        return {
          rowsAdmitted: outcome.rowsAdmitted,
          duplicatesDropped: outcome.duplicatesDropped,
          evictedTileKeys: outcome.evictedTileKeys,
          overBudget: outcome.overBudget,
          fitAnchor: outcome.unionedExtent,
          batchExtent: outcome.batchExtent,
        };
      },

      clearTile(tileKey) {
        tileResidentRef.current.evictTile(tileKey);
        render();
      },

      clearAllTiles() {
        closeList(); // form section 2.5
        tileResidentRef.current.clear();
        residentExtentRef.current = null;
        render();
      },

      isTileResidentInCandidateSet(tileKey) {
        return tileResidentRef.current.isTileResident(tileKey);
      },

      isTileCompleteInCandidateSet(tileKey) {
        return tileResidentRef.current.isTileComplete(tileKey);
      },

      markTilePartial(tileKey) {
        tileResidentRef.current.markTilePartial(tileKey);
      },

      markTileComplete(tileKey) {
        tileResidentRef.current.markTileComplete(tileKey);
      },

      markTileResidentEmpty(tileKey) {
        // Entry 84: a straight delegation, exactly like the two marks above -- this canvas decides
        // nothing about streams or terminals here, it only applies the fact its caller holds (see
        // this method's own doc comment on `WorkingCanvasHandle`). No `render()`: an empty tile adds
        // no geometry, so `buildLayers`' own output over the resident set is unchanged by it.
        tileResidentRef.current.markTileResidentEmpty(tileKey);
      },

      establishTileGridContext(frame, level) {
        if (tileGridContextRef.current !== null) return; // idempotent, mirrors establishGridFrame
        tileGridContextRef.current = { frame, level };
      },

      applyTileViewportContext(coveringTileKeys, viewCentre, extraProtectedKeys, viewportMembership) {
        coveringTileKeysRef.current = new Set(coveringTileKeys);
        // entry 48 (a): the PROTECTION set is the geometric covering set unioned with whatever this
        // call's own `extraProtectedKeys` names (typically `INITIAL_TILE_KEY`, while the untiled first
        // look's extent intersects the viewport) -- never folded into `coveringTileKeysRef` itself,
        // which the `fits` latch (below) reads as the covering-only consumer.
        // `protectionSetFor` (S2, reviewer gate, fix batch: this file's own pure seam, exported beside
        // `shouldScheduleTileRender`) computes the union; see its own doc comment/tests.
        // entry 66 (b): when the caller supplies `viewportMembership`, that PREDICATE (unioned with
        // `extraProtectedKeys`) is the protection set instead of the covering array -- the array
        // plans, the predicate protects. Omitted: today's `Set` behaviour, unchanged.
        currentViewportTileKeysRef.current = protectionSetFor(coveringTileKeys, extraProtectedKeys, viewportMembership);
        viewCentreRef.current = viewCentre;
        const grid = tileGridContextRef.current;
        const tileSet = tileResidentRef.current;
        if (!grid) return true; // nothing established yet -- nothing to have exceeded budget with
        const plan = planTileEviction({
          residentTileKeys: tileSet.residentTileKeys(),
          tileVertices: (k) => tileSet.tileVertexCount(k),
          viewportTileKeys: currentViewportTileKeysRef.current,
          incomingVertices: 0,
          currentTotalVertices: tileSet.totalResidentVertices,
          maxResidentVertices: MAX_RESIDENT_VERTICES,
          distanceToViewCentre: (k) => tileDistanceToPoint(grid.frame, grid.level, parseTileKey(k), viewCentre),
          reservedTileKeys: RESERVED_TILE_KEYS,
        });
        if (plan.evict.length > 0) {
          // B1: the protected set threaded into `evictTile` itself is `currentViewportTileKeysRef
          // .current` -- covering unioned with `extraProtectedKeys` (entry 48 (a)'s own protection
          // channel), NOT merely this method's own `coveringTileKeys` parameter (S1, reviewer gate,
          // fix batch: this comment used to say the latter; `coveringTileKeysRef` is the covering-ONLY
          // consumer the `fits` latch below reads when no membership was supplied). A cascade can divert around one of
          // these tiles (mark partial, keep it resident) but never blank it. `anyEvicted` (not
          // `plan.evict.length > 0` blindly) is what decides whether a render is actually owed -- a
          // call whose ENTIRE plan diverted to partial-marking (every candidate protected) changed no
          // drawn geometry.
          let anyEvicted = false;
          for (const key of plan.evict) {
            if (tileSet.evictTile(key, currentViewportTileKeysRef.current).length > 0) anyEvicted = true;
          }
          if (anyEvicted) render();
        }
        // Defect A: derived, not a bare vertex-sum check -- see this method's own interface doc
        // comment for why `plan.overBudget` alone is not enough (it is trivially false the moment
        // after a trim, which is exactly the transience defect this fixes).
        // entry 48 (a), channel 2: `coveringTileKeysRef` alone -- NEVER `currentViewportTileKeysRef`
        // (the protection set), which may additionally hold `extraProtectedKeys` (`INITIAL_TILE_KEY`).
        // The untiled first look is durably partial whenever it was truncated by
        // `UNTILED_FIRST_LOOK_ROW_LIMIT`; if its key reached this loop, every fit view containing it
        // would latch `fits` false, stalling `drainQueueIfRoom` at plan time -- see
        // `WorkingCanvasHandle.applyTileViewportContext`'s own doc comment for the full account.
        // entry 66 (b), SECOND batch -- path (ii) of ADR-028's 2026-09-09 appended note (`:512`) is
        // CLOSED here on the human's ruling (DECISIONS-PENDING entry 76 item (1)). The latch no
        // longer iterates the covering-only ref (which is why it used to read the enumerated window
        // past `MAX_COVERING_TILES`): `anyPartialInView` iterates the RESIDENT keys and tests THIS
        // round's own membership -- `viewportMembership`, the very object `protectionSetFor` above
        // was given, from the same `(frame, level, bbox)` triple as this round's plan, never a second
        // one. With no membership supplied it tests the covering-only ref instead, which is
        // byte-for-byte the previous answer. `extraProtectedKeys` still never reaches the latch
        // (entry 48 (a), channel 2: neither the covering set nor the membership names
        // `INITIAL_TILE_KEY`) -- see `anyPartialInView`'s own doc comment for both properties.
        const anyPartialInViewNow = anyPartialInView(
          tileSet.residentTileKeys(),
          (k) => tileSet.isTilePartial(k),
          coveringTileKeysRef.current,
          viewportMembership
        );
        return !plan.overBudget && !anyPartialInViewNow;
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [geometryColumn, geometryEncoding]
  );

  // NEXT-CUT.md P3 / binding note 7: the ONLY effect this file runs on a style change. Fires on
  // mount too (React's own `useEffect` semantics) -- harmless, since `drawParamsRef` was already
  // initialized from this same `style` value above and `render()` is idempotent when nothing else
  // changed; `deckRef.current` may still be `null` at that first pass (the deck-init effect below is
  // declared after this one), in which case `render()`'s own `if (!deck) return;` no-ops and the
  // deck-init effect's own initial `layers: []` -- immediately superseded by this component's first
  // real `render()` once data/style are both in -- covers the frame that would otherwise be skipped.
  // Deliberately reaches NOTHING viewport-shaped: no `onViewportChangedRef`, no `frameRef` origin
  // move, no manager/ticket/debounce of any kind -- `applyStyleChange`'s own signature has no
  // parameter that could reach one.
  //
  // `setDrawParams` still runs SYNCHRONOUSLY, every call, ungated -- only the `render()` half is
  // coalesced (S5, above): `drawParamsRef.current` is always current by the time any coalesced frame
  // actually fires, whether that frame was scheduled by this call or an earlier one it coalesced
  // into. No new query/ticket/debounce interaction (binding note 7 still holds): coalescing changes
  // WHEN the already-existing `render()` call happens, never adds a call site that could reach one.
  useEffect(() => {
    applyStyleChange(style, {
      setDrawParams: (params) => {
        drawParamsRef.current = params;
      },
      render: () => coalescedRenderRef.current.schedule(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [style]);

  // Milestone 2, section 2.2: a highlight change schedules the coalesced render, as a style change does -- no data layer is rebuilt
  // and nothing viewport-shaped is reached. Keyed on the two members, so a caller passing a fresh wrapper object does not render.
  useEffect(() => {
    coalescedRenderRef.current.schedule();
  }, [highlight.selected, highlight.inspected]);

  // D11 (preregistration section 12 Amendment 2): the button-down guard's own listeners. `pointerdown`
  // on the canvas -- the only element a drag pan can start on -- and `pointerup`/`pointercancel` on
  // the WINDOW, so a button released anywhere (off the canvas, off the window's own chrome, after a
  // cancelled gesture) still clears the flag; a canvas-scoped `pointerup` would simply never fire in
  // that case and would leave the flag stuck down for the rest of the session. `passive: true` and no
  // `preventDefault` anywhere: these observe, and deck.gl's own event manager on the same element
  // keeps handling the gesture exactly as it always has.
  //
  // The pending settle is cancelled at the DOWN edge as well as refused at every camera change while
  // the button is held -- a burst that was already pending when the button came down was aimed at a
  // pixel the drag is about to invalidate.
  //
  // And at the UP edge of every release but a click's (section 12 Amendment 3; the release of a click stores its own pixel, below) the stored pointer pixel itself is dropped: the guard
  // above closes arming WHILE a button is held, but the pre-drag pixel would otherwise survive the
  // release, and a standing below-pick-resolution refusal is exactly the readout the mid-gesture rule
  // leaves standing across a drag -- so the first camera change after release could arm and settle at
  // a pixel the pointer left long ago. A settle after such a release therefore emits NOTHING until a real
  // `onHover` has re-captured; the release is observed on the WINDOW, so a button released off-canvas
  // clears the capture too.
  useEffect(() => {
    const canvas = canvasElRef.current;
    if (!canvas) return;
    // Amendment 3, part A item 3: the pointer's last screen pixel, for the layer filter of deck's own pick, and nothing else.
    const onPointerMove = (e: PointerEvent) => {
      lastMovePxRef.current = tapPixel(e, canvas);
    };
    const onPointerDown = () => {
      pointerButtonDownRef.current = true;
      pressBeganOnCanvasRef.current = true;
      pressSawCameraChangeRef.current = false;
      hoverRepickArmedRef.current = false;
      hoverRepick.cancel();
      // M4, the second cancel site: a settle already pending from an earlier wheel burst is dropped
      // here, so a labelled state standing at this instant would outlive it. Cleared, never stranded.
      clearStandingLabelledState();
    };
    const onPointerRelease = (e: PointerEvent) => {
      pointerButtonDownRef.current = false;
      // Amendment 3, part A item 9: the release of a CLICK counts as the pointer's rest. A press counts as a click when it began on the canvas, is released on it by `pointerup`, and saw no camera change while the button was down: wider than
      // the renderer's click (a long press, and a drag with the right button or a modifier key that does not move the map count too). Its release stores the pixel of that `pointerup` (`tapPixel`) and arms the settle as a pointer's rest;
      // it makes no pick and clears no answer. A click made while the map still moves, as in the zoom of a double click, saw camera changes while the button was down and arms nothing. The settle (120 ms) comes before the renderer's click
      // (deck's click recogniser waits for a double click to fail, about 300 ms), so the look at the release runs first; after a click that opens a list, the answer it gives is the readout only and leaves the list open.
      const clickLike = e.type === "pointerup" && pressBeganOnCanvasRef.current && !pressSawCameraChangeRef.current && e.target === canvas;
      pressBeganOnCanvasRef.current = false;
      if (clickLike) {
        const at = tapPixel(e, canvas);
        if (at.x >= 0 && at.y >= 0 && at.x < canvas.clientWidth && at.y < canvas.clientHeight) {
          captureHoverPointer(at.x, at.y);
          hoverRepickArmedRef.current = true;
          hoverRepick.schedule("pointer");
          return;
        }
      }
      // Every other release -- a drag that moved the map, a release off the canvas or on something that lies over it, a press that began elsewhere (a choice in the list among them), a `pointercancel` -- arms nothing and drops the stored pixel:
      // D11 as EXTENDED (section 12 Amendment 3): the release edge invalidates the pointer capture.
      // Nothing has answered "where is the pointer" since the button went down -- deck.gl delivered
      // no `onHover` for the whole gesture -- so the stored pixel is the pre-drag one and must not
      // be picked at. The scheduler returns on a null capture before any pick runs
      // (`createHoverRepickScheduler`, `capture === null`), so the first camera change after release
      // still ARMS exactly as D1/D3 say and its settle simply emits nothing until a real `onHover`
      // has re-captured. Refusal to act, the same answer D4 gives a changed framebuffer.
      lastPointerPxRef.current = null;
    };
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerRelease, { passive: true });
    window.addEventListener("pointercancel", onPointerRelease, { passive: true });
    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerRelease);
      window.removeEventListener("pointercancel", onPointerRelease);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // S5's own "cancel on cleanup": unmount-only (`[]` deps, not `[style]` -- cancelling on every
  // style change would defeat the coalescer's own no-op-while-pending logic for no benefit, since a
  // still-pending frame already reads fresh state whenever it fires). Prevents a scheduled frame
  // from calling `render()` after this component instance is gone (`render()`'s own `if (!deck)
  // return;` already guards the finalized-deck case, so this is belt-and-suspenders hygiene, not a
  // crash fix -- the same spirit as this file's other `return () => ...` cleanups).
  useEffect(() => {
    return () => {
      coalescedRenderRef.current.cancel();
      // Entry 47, D7: the settle timer dies with the instance too -- at most one is ever
      // outstanding, and no pick may fire against a finalized `Deck` or emit into an unmounted
      // parent's `onHover`.
      hoverRepick.cancel();
    };
  }, []);

  // Form section 2.5: a change of what a choice does (tool, mode, pin) or the end of the session (`choiceLine` null) closes an open pick list.
  useEffect(() => {
    closeList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choiceLine]);

  // Form section 2.5: a device-pixel-ratio change closes the pick list. The component's own listener, not deck's `onResize` (which a DPR change on a canvas of the same CSS size does not call);
  // a resolution query matches one ratio, so it is re-armed at each change.
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    let query: MediaQueryList | null = null;
    const onChange = (): void => {
      closeList();
      arm();
    };
    const arm = (): void => {
      query?.removeEventListener("change", onChange);
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      query.addEventListener("change", onChange);
    };
    arm();
    return () => query?.removeEventListener("change", onChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Diagnostics-only (DECISIONS-PENDING.md entry 0): names how many `WorkingCanvas` instances a
  // session actually mounted and which dataset each owned -- `App.tsx` keys this component on
  // `admitted.dataset`, so mount/unmount here is exactly a dataset-handle remount, never a plain
  // re-render.
  useEffect(() => {
    traceCanvasLifecycle("mount", dataset);
    return () => traceCanvasLifecycle("unmount", dataset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasElRef.current;
    if (!canvas) return;

    begin("deck-init");
    // The lines cut (SH-L4): deck's hover tolerance for a line open, set only when defined so a
    // polygonal or point open leaves `pickingRadius` at deck's own default (round 62, item 4).
    const pickingRadius = pickingRadiusFor(geometryKindRef.current);
    const onTap = createTapHandler(
      {
        pickPassAt,
        kind: geometryKindRef.current,
        belowPickResolutionNow: () => isBelowPickResolution(averageFeatureExtentRef.current, pixelsPerWorldUnitAtZoom(currentZoomRef.current)),
        resolveCandidate: (candidate) => resolvePick(candidate.batch, candidate.gpuOrdinal),
      },
      (result, pixel) => {
        // The click's answer is emitted once, whether or not a list opens; the list opens only for several features and only while App has a line for it (a session that ended has none).
        onClickPickRef.current?.(result);
        if (result.kind === "several" && choiceLineRef.current !== null) {
          openList({ features: result.features, complete: result.complete, moreThanListed: result.moreThanListed, anchor: pixel });
        }
      },
      canvas
    );
    const deck = new Deck({
      canvas,
      ...(pickingRadius === undefined ? {} : { pickingRadius }),
      // Amendment 3, part A item 2 and Amendment 5: a picking pass draws the small layer of a look, or only the layers that lie at the pointer, and a pick of deck's own none while no answer stands on points and lines; given once, and reading its state from refs at each call.
      layerFilter,
      views: new OrthographicView({ id: "working", flipY: false }),
      initialViewState: { target: [0, 0, 0], zoom: INITIAL_ZOOM },
      controller: true,
      layers: [],
      // Entry 89 §4.3: declared, not deck's own default grab/grabbing hand -- `cursorForPointerState`
      // (`pickResolution.ts`) is the pure decision; this is only its wiring into the seam deck itself
      // owns (`getCursor`'s own `isDragging` comes from deck's controller, not from this file's own
      // `pointerButtonDownRef`, which tracks a DOM pointer-down rather than an active drag gesture).
      // Milestone 2 (Amendment 2 item 6): the tool is read from its ref at each call. deck re-runs `getCursor` every animation
      // frame (`Deck._onRenderFrame` -> `_updateCursor`, @deck.gl/core 9.3.9 `deck.js`; read, not run), so a tool change
      // needs no pointer event and no re-set of this prop.
      getCursor: ({ isDragging }) => cursorForPointerState(isDragging, toolRef.current),
      // Milestone 2, section 2.2 (OPEN-1 (A)): a tap picks afresh at its own pixel (`tapPixel`: the `pointerup`'s client coordinates, truncated and made relative to the
      // canvas as deck does the hover's) through the shared `pickPassAt`, in this handler. deck's picking info (the pointer-down pick) is not read; `clickPick.ts`.
      // OPEN-14 (PR 217 round 3): a double-click only zooms, through the map's own controller on the same event. deck delivers `click` and `dblclick` here as separate events
      // (`event.type`; `tapCount` is not the tell, since the click recogniser counts taps close together), so a `dblclick` neither picks nor emits, and a single click arrives as before.
      onClick: (_info, event) => {
        if (event.type === "dblclick") return;
        onTap(event);
      },
      onLoad: () => end("deck-init"),
      // A size change that uncovers map area asks for it once a view has been reported (`lastQueried` non-null);
      // a shrink asks for nothing. deck's own
      // `{width, height}` are only the trigger -- the size is this file's own basis (the canvas's CSS
      // client size), and the box is the one pure `viewportAfterResize` computes from the camera last
      // written. Constant-time arithmetic: no await, no timer, no read of deck's view state or
      // viewports, and the hover state, the re-pick scheduler and the frame origin are not touched.
      onResize: () => {
        closeList(); // form section 2.5: a resize closes the pick list
        const decision = viewportAfterResize(cameraRef.current, lastQueriedRef.current, canvas.clientWidth, canvas.clientHeight);
        if (decision.kind === "query") reportViewport(decision.bbox);
        else if (decision.kind === "within") onViewportWithinLastQueryRef.current(decision.bbox);
        else if (cameraRef.current !== null && lastQueriedRef.current === null && canvas.clientWidth > 0 && canvas.clientHeight > 0) {
          // Amendment 3 (OPEN-11 (A)), place 2 of 2: a change of size that asks for nothing because no area was last asked for.
          // The box now shown goes to `onViewShown`, never to `reportViewport`: no query, and `lastQueriedRef` stays null.
          onViewShownRef.current?.(
            computeAuthoritativeViewportBbox({ ...cameraRef.current, widthPx: canvas.clientWidth, heightPx: canvas.clientHeight })
          );
        }
      },
      onViewStateChange: ({ viewState, interactionState }) => {
        const vs = viewState as { target: [number, number, number]; zoom: number };
        // Entry 95 (PAN-ANCHOR-PREREGISTRATION.md §3, candidate 3): whether this tick is inside a
        // live drag gesture, as deck's own controller reports it. The recenter below is deferred out
        // of the live drag on the strength of it (see the `if (!isDragging …)` note).
        //
        // DEPENDS ON deck's trailing settled tick: a drag fires a run of `isDragging: true` ticks and
        // then ONE `isDragging: false` tick at gesture end (`panend`), where the deferred recenter
        // lands. Read on `@deck.gl/core@9.3.9` (`controllers/controller.js`: inertia is 0 under
        // `controller: true`, and a pan's end calls `updateViewport` with `isDragging: false`), NOT a
        // documented invariant. A deck upgrade that stops emitting that tick -- or a gesture ended by
        // `pointercancel` with no `panend`, neither read nor run -- would leave the origin where it is
        // until the next tick the guard below lets through or the next fit (`fitToExtent`, which
        // re-centres by `forceRecenter`; in a dev build also the E2E view-state seam), and the frame's
        // offset may exceed the re-centring bound until then; that is not measured, and there is no
        // in-code fallback. The guards are `e2e/recentre-crossing.mjs`
        // and `e2e/pan-anchor.mjs`, both operator-run and not in CI, and
        // `WorkingCanvas.recentre.test.tsx`, which models deck's rules and so cannot see a change in
        // deck. Re-run both E2E suites after any `@deck.gl/*` bump.
        const isDragging = Boolean((interactionState as { isDragging?: boolean } | undefined)?.isDragging);
        // Two more ticks the recenter skips (see the note below): one inside a transition, and one whose view state
        // starts one, by deck's own test (`transition-manager.js`, `_isTransitionEnabled`, 9.3.9).
        const inTransition = Boolean((interactionState as { inTransition?: boolean } | undefined)?.inTransition);
        const { transitionDuration, transitionInterpolator } = vs as { transitionDuration?: number | "auto"; transitionInterpolator?: unknown };
        const startsTransition = ((transitionDuration as number) > 0 || transitionDuration === "auto") && Boolean(transitionInterpolator);
        // Entry 47, D1/D6(a): both read BEFORE the new zoom is written -- see `scheduleHoverRepick`.
        const zoomChanged = vs.zoom !== currentZoomRef.current;
        const readoutWasStanding = lastHoverReadoutRef.current !== null;
        currentZoomRef.current = vs.zoom; // decision 24(c): the hover site's own current-zoom read
        closeList(); // form section 2.5: any camera change closes the pick list
        reevaluateHoverForZoom(vs.zoom); // residency-debt cut 1b, Item C (K6): the interactive wheel-zoom repro site
        scheduleHoverRepick(zoomChanged, readoutWasStanding); // entry 47, D1: arming site 1 of 3 (every real pan/zoom gesture)
        const frame = frameRef.current;
        frame.setThreshold(recenterThresholdForBudget(pixelsPerWorldUnitAtZoom(vs.zoom), RECENTER_BUDGET_PX, RECENTER_MAX_DRIFT[crsUnit]));
        traceViewState(vs.target[0], vs.target[1], vs.zoom, frame.originX, frame.originY);

        // Captured *before* any recenter below: `vs.target` is a local-frame value produced
        // relative to *this* origin, and combining it with any other origin is exactly the
        // untagged-frame hazard ADR-010 rule 1 names ("a value that does not carry its space's tag
        // does not leave the module that produced it" -- an origin is that tag, here).
        const originXBeforeRecenter = frame.originX;
        const originYBeforeRecenter = frame.originY;
        cameraRef.current = { targetX: vs.target[0], targetY: vs.target[1], zoom: vs.zoom, originX: originXBeforeRecenter, originY: originYBeforeRecenter };
        const worldX = vs.target[0] + originXBeforeRecenter;
        const worldY = vs.target[1] + originYBeforeRecenter;

        // Entry 95 (PAN-ANCHOR-PREREGISTRATION.md §3, candidate 3 -- measured cause of the drag
        // anchor drift). A recenter that re-frames deck's view state mid-gesture (then by
        // `setProps({ initialViewState })`; now the return value below) leaves deck's controller
        // holding the pan-start it recorded in the OLD frame, so every remaining pointermove pans against a now-shifted target
        // and the grabbed point slides. Measured pre-fix: at a zoomed-out camera whose pan crosses
        // the recenter threshold, the grab-point invariant broke by thousands of drawing-buffer px
        // (a runaway -- each recenter desynchronizes the next tick into re-crossing), versus a
        // clean 0-excess residual on every pan that does not recenter.
        //
        // Fix: defer the recenter to the settled (non-dragging) tick deck fires at gesture end. The
        // origin still advances -- so the offset-relative precision `maybeRecenter` exists to keep
        // (ADR-010 rule 3, per offsetFrame.ts's own doc comment) is preserved -- but it advances when
        // there is no live pan-start to desynchronize. The camera move is this callback's return
        // value, never a `setProps` inside it, and `viewState` stays unset (top doc comment on why).
        // A tick inside a transition, or one that starts one, defers too: a view state returned
        // then is not the transition's own, so deck cancels the transition or animates from the old
        // frame to the new (`transition-manager.js`, `processViewStateChange`, 9.3.9). The recenter
        // lands on the next tick with neither.
        let rebased: typeof viewState | undefined;
        if (!isDragging && !inTransition && !startsTransition && frame.maybeRecenter(worldX, worldY)) {
          // The origin moved. Keep the camera visually anchored on the same authoritative point by
          // re-expressing it in the new local frame, and hand deck that view state back.
          const [localX, localY] = frame.toLocal(worldX, worldY);
          rebased = { ...viewState, target: [localX, localY, vs.target[2] ?? 0] };
          render();
        }

        reportViewport(
          computeAuthoritativeViewportBbox({
            targetX: vs.target[0],
            targetY: vs.target[1],
            zoom: vs.zoom,
            widthPx: canvas.clientWidth,
            heightPx: canvas.clientHeight,
            originX: originXBeforeRecenter,
            originY: originYBeforeRecenter,
          })
        );
        return rebased;
      },
      onHover: (info: PickingInfo) => {
        // rule 1: deck.gl's own unprojected pick coordinate is never read, here or anywhere else.
        // Amendment 3, part A item 4: `onHover` makes no pick of ours. The pointer moved for real, so capture its screen pixel (and the framebuffer basis it means anything against) on EVERY branch, keep or clear the answer that stands by what
        // deck's own pick found on top (`standingAfterMove`: never to make an answer), and arm the settle as a pointer's move: the one look is made there, when the pointer rests (`createHoverRepickScheduler`, `pickedHere.ts`).
        // A pointer off the canvas (deck's pointerleave sentinel) asks nothing, and clears. The value of `HOVER_REPICK_SETTLE_MS` now also bounds pointer moves.
        captureHoverPointer(info.x, info.y);
        const capture = lastPointerPxRef.current;
        if (capture === null || !isPointerOnCanvas(capture)) {
          hoverRepickArmedRef.current = false;
          hoverRepick.cancel();
          emitHoverReadout(null);
          return;
        }
        const standing = lastHoverReadoutRef.current;
        if (standing !== null) {
          const next = standingAfterMove(standing, onTopOf(info));
          if (next !== standing) emitHoverReadout(next);
        }
        hoverRepickArmedRef.current = true;
        hoverRepick.schedule("pointer");
      },
      onError: (error: Error) => {
        // ADR-010 rule 7: deck.gl's own render-loop failures must not vanish into the console --
        // they reach the same global handling every other unhandled error does. Declared recovery
        // policy is `none`, so this rethrows rather than trying to keep the loop alive.
        logSessionEvent("deckgl-error", error.message);
        throw error;
      },
    });
    deckRef.current = deck;

    return () => {
      deck.finalize();
      deckRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The re-centring stall's second observation (RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 2.2 and Amendment 2): deck's metrics windows, one `[stall-obs]` line each, instrumented
  // builds only. It sets deck's `_onMetrics` and no other prop (not `onAfterRender`, not the residency first-pixel hook), and registers no e2e hook. It runs after the effect above has made the Deck.
  useEffect(() => {
    if (!isInstrumentedBuild()) return;
    deckRef.current?.setProps({ _onMetrics: emitMetricsLine });
  }, []);

  // E2E TEST SURFACE (dev builds only, e2e/README.md): reads the just-rendered frame back with the
  // ADR-003 spike's technique (spikes/adr-003-crs-rendering/app/src/m4-editing.ts) -- a one-shot
  // `onAfterRender` that reads the framebuffer, then a forced `redraw` to produce a frame to read.
  // Reaches `canvasElRef`/`deckRef` only inside the registered closure, at call time, so it does
  // not need to re-run when either ref's *contents* change -- only once, alongside construction.
  useEffect(() => {
    if (!import.meta.env.DEV) return;

    let captureInFlight = false;

    async function capturePixels(regions?: PixelRegion[]): Promise<PixelSummary> {
      if (captureInFlight) {
        throw new Error("capturePixels: a capture is already in flight");
      }
      const canvas = canvasElRef.current;
      const deck = deckRef.current;
      if (!canvas || !deck) {
        throw new Error("capturePixels: canvas or Deck instance is not mounted");
      }
      // luma.gl already created this canvas's WebGL2 context; per the HTML spec a canvas can carry
      // only one context, so `getContext` here is always a lookup of that same context, never a
      // competing creation.
      const gl = canvas.getContext("webgl2");
      if (!gl) {
        throw new Error("capturePixels: canvasElRef.current.getContext('webgl2') returned null");
      }

      captureInFlight = true;
      try {
        return await new Promise<PixelSummary>((resolve, reject) => {
          let settled = false;
          // Never restores to `undefined`: `_drawLayers` in @deck.gl/core, as read on 9.3.7 (the
          // lockfile installs 9.3.9; not re-read there), calls
          // `this.props.onAfterRender(...)` with no null-check, so an unset prop throws on
          // this canvas's very next render -- a fresh noop is the only safe "off" state.
          const restore = () => deck.setProps({ onAfterRender: () => {} });

          const timer = setTimeout(() => {
            if (settled) return;
            settled = true;
            restore();
            reject(new Error("capturePixels: no frame rendered within 5000ms"));
          }, 5000);

          deck.setProps({
            onAfterRender: () => {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              restore();
              const width = gl.drawingBufferWidth;
              const height = gl.drawingBufferHeight;
              const buf = new Uint8Array(width * height * 4);
              gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, buf);
              resolve(summarizePixels(buf, width, height, regions ?? []));
            },
          });
          // Reviewer gate, style-panel cut P7 fixes, S5 correction: a style change's own render is
          // now coalesced to at most once per animation frame (`coalesceOncePerFrame`), which can
          // leave `deck.props.layers` one frame stale relative to the LATEST style at the exact
          // moment this OUT-OF-BAND capture runs (a real user never notices -- the browser's own
          // next paint always carries a pending frame regardless -- but this hook forces a redraw
          // right now, outside that normal timing). `flush()` applies any pending coalesced render
          // synchronously, first, so `deck.props.layers` always reflects the current style by the
          // time the redraw below runs -- see `coalesceOncePerFrame.ts`'s own doc comment.
          coalescedRenderRef.current.flush();
          // **A second, deeper gap `flush()` alone does not close, found and fixed investigating a
          // real S5-introduced test failure (verified against the installed
          // `@deck.gl/core@9.3.9` source, `lib/deck.js`/`lib/layer-manager.js`, not assumed).**
          // `deck.props.layers` being current is not the same fact as the GPU's own attribute
          // buffers being current: `LayerManager.updateLayers()` (which recomputes a layer's GPU
          // buffers from its own current props -- e.g. `getFillColor` -- via each layer's
          // `updateState`) is called ONLY from `Deck._onRenderFrame()`, deck's own internal
          // `requestAnimationFrame`-driven loop; `Deck.redraw()` -> `_drawLayers()` draws whatever
          // is CURRENTLY in the GPU buffers and does NOT call `updateLayers()` first. Before this
          // file coalesced style renders, `render()`'s own `setProps({layers})` call (synchronous,
          // inside `useEffect([style])`) was always separated from this hook's own forced `redraw()`
          // by real wall-clock time (a CDP round trip, a poll interval) comfortably longer than one
          // animation frame -- long enough that deck's own natural loop had ALREADY run
          // `updateLayers()` by the time this hook's `redraw()` fired, so the gap was never visible.
          // `flush()` collapses that gap deliberately (that is its whole job for the render itself),
          // which also collapses the accidental timing margin that used to hide this one -- a forced
          // `redraw()` immediately after `flush()` could draw brand-new layer PROPS through STALE
          // GPU BUFFERS, reading back the previous colour. `layerManager` is `protected` in the
          // installed type declarations (an internal API, not exposed for general use) but is a
          // real, safely-idempotent method at runtime (`updateLayers()`'s own source: a no-op unless
          // `needsUpdate()` finds a real reason) -- reached here, narrowly, in this dev-only E2E
          // instrument, and in the product only in `pickPassAt` (Amendment 5, part B item 4).
          (deck as unknown as { layerManager: { updateLayers: () => void } }).layerManager.updateLayers();
          // A non-empty reason bypasses `needsRedraw` and draws synchronously (`@deck.gl/core`'s
          // `redraw()`), so in the common case `onAfterRender` above has already fired by the time
          // this call returns. The only path that reaches the timeout above is `layerManager` not
          // yet existing (`redraw()` silently no-ops then) -- exactly "never rendered a frame".
          deck.redraw("e2e-capture");
        });
      } finally {
        captureInFlight = false;
      }
    }

    registerE2eHook("capturePixels", capturePixels);
    return () => unregisterE2eHook("capturePixels");
  }, []);

  // E2E TEST SURFACE (dev builds only, e2e/README.md): viewport-residency cut P1c,
  // RESIDENCY-PREREGISTRATION.md §12 Amendment 6 -- the instrument-identity guard's own
  // deterministic camera seam. **NEVER reached by a measured cell** -- every measured-cell step
  // (`residency-harness.mjs`'s own `applyStep`) still drives a real synthetic pointer/wheel gesture
  // over `.working-canvas`, exactly as P1b left it; this seam exists ONLY for the identity mode's
  // own literal camera script (`residencyTrace.mjs`'s `IDENTITY_VIEW_STATE_STEPS`), and the driver
  // asserts that restriction itself via `e2eSetViewStateCallCount` below, never merely by
  // convention.
  //
  // Reuses the EXACT primitives `fitToExtent` already uses -- `OffsetFrame.forceRecenter` and
  // deck's own uncontrolled `initialViewState`, written here outside deck's view-state callback
  // (this file's own top doc comment on why `initialViewState`, never `viewState`, works there
  // and not inside the callback) -- and
  // `onViewportChangedRef` (the SAME choke point a real pan/zoom or "zoom to layer" click reaches,
  // `App.tsx`'s `onViewportChanged` -> debounced `requestViewport`) -- there is no second, parallel
  // query-issuing path here, only a different way of producing the camera pose that feeds the SAME
  // one. Unlike `fitToExtent`, there is no bbox to fit here -- the caller supplies the exact
  // world-space (authoritative-CRS) target and zoom directly.
  useEffect(() => {
    if (!import.meta.env.DEV) return;

    let e2eSetViewStateCallCount = 0;

    async function applyDeterministicE2eViewState(targetX: number, targetY: number, zoom: number): Promise<boolean> {
      e2eSetViewStateCallCount++;
      const canvas = canvasElRef.current;
      const deck = deckRef.current;
      if (!canvas || !deck) return false;
      const widthPx = canvas.clientWidth || 1;
      const heightPx = canvas.clientHeight || 1;
      // Entry 47, D1/D6(a): both read BEFORE the new zoom is written -- see `scheduleHoverRepick`.
      const zoomChanged = zoom !== currentZoomRef.current;
      const readoutWasStanding = lastHoverReadoutRef.current !== null;
      currentZoomRef.current = zoom; // decision 24(c): the hover site's own current-zoom read
      closeList(); // form section 2.5: any camera change closes the pick list
      reevaluateHoverForZoom(zoom); // residency-debt cut 1b, Item C (K6): the E2E-only deterministic camera seam
      scheduleHoverRepick(zoomChanged, readoutWasStanding); // entry 47, D1: arming site 3 of 3 (the DEV-only camera seam)
      const frame = frameRef.current;
      frame.forceRecenter(targetX, targetY);
      frame.setThreshold(recenterThresholdForBudget(pixelsPerWorldUnitAtZoom(zoom), RECENTER_BUDGET_PX, RECENTER_MAX_DRIFT[crsUnit]));
      traceViewState(0, 0, zoom, frame.originX, frame.originY);
      cameraRef.current = { targetX: 0, targetY: 0, zoom, originX: frame.originX, originY: frame.originY };
      // See this file's own doc comment: `initialViewState`, never `viewState`.
      deck.setProps({ initialViewState: { target: [0, 0, 0], zoom } });
      render();
      reportViewport(
        bboxForFit({ target: [0, 0], zoom, centerX: targetX, centerY: targetY }, frame.originX, frame.originY, widthPx, heightPx)
      );
      return true;
    }

    registerE2eHook("severalFeaturesCost", async (command) => {
      const cost = costRef.current;
      if (command === "on" || command === "off") cost.on = command === "on";
      if (command === "on") Object.assign(cost, { looks: [], current: null });
      if (command === "every-layer" || command === "filtered") cost.everyLayer = command === "every-layer";
      return { looks: cost.looks, batches: activeBatches().length, everyLayer: cost.everyLayer };
    });
    registerE2eHook("e2eSetViewState", applyDeterministicE2eViewState);
    registerE2eHook("e2eSetViewStateCallCount", async () => e2eSetViewStateCallCount);
    return () => {
      unregisterE2eHook("severalFeaturesCost");
      unregisterE2eHook("e2eSetViewState");
      unregisterE2eHook("e2eSetViewStateCallCount");
    };
  }, []);

  // M1/M3/M7/S7 (viewport-residency cut P1b): the persistent per-step render-tick hook itself is now
  // `armFirstPixelRenderHook`/`disarmFirstPixelRenderHook` on the imperative handle above (see
  // `firstPixelArmedRef`'s own doc comment for the live-verified remount race that moved it there
  // from a self-registered E2E hook) -- `App.tsx`'s persistent top-level effect is what registers
  // `residencyArmFirstPixel`/`residencyDisarmFirstPixel` and proxies to whichever `WorkingCanvas`
  // instance is CURRENTLY mounted. This unmount cleanup only guards against a leaked watchdog timer
  // outliving this instance (belt-and-suspenders, matching this file's other `return () => ...`
  // cleanups) -- `restoreFirstPixelHookToNoop`'s own `deckRef.current?.` guard already makes calling
  // it after `deck.finalize()` harmless regardless.
  useEffect(() => {
    return () => clearFirstPixelWatchdog();
  }, []);

  return (
    <>
      <canvas ref={canvasElRef} className="working-canvas" data-pick-ceiling={DECKGL_PICK_INDEX_CEILING} />
      {pickList !== null && choiceLine !== null ? (
        <PickList
          list={pickList}
          choiceLine={choiceLine}
          onChoose={(feature: ClickFeature) => {
            closeList();
            onClickPickRef.current?.(feature); // the chosen feature is one click on it, handled by the same `handleClickPick`
          }}
          onClose={closeList}
        />
      ) : null}
    </>
  );
});

export default WorkingCanvas;
