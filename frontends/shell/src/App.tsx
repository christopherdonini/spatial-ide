// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { useCallback, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";

import AdmissionPanel from "./admission/AdmissionPanel";
import type { AdmissionPanelHandle } from "./admission/AdmissionPanel";
import { Admitted } from "./admission/admitDataset";
import DescribeSummary from "./admission/DescribeSummary";
import { FormattedRefusal, formatRefusal } from "./admission/formatRefusal";
import type { CeilingKind } from "./canvas/limits";
import ConditionView from "./conditions/ConditionView";
import ProblemsTab from "./conditions/ProblemsTab";
import JobsTab from "./jobs/JobsTab";
import { jobsFrom } from "./jobs/jobs";
import type { ExportJob } from "./jobs/jobs";
import { attentionOf, conditionsReducer, initialConditionsState, visibleFor } from "./conditions/conditions";
import type { Condition, ConditionTarget } from "./conditions/conditions";
import { fileNamesOf } from "./attributes/fileName";
import { projectionFor, projectionSummary } from "./attributes/projection";
import type { AuthoritativeBbox } from "./canvas/viewportBbox";
import WorkingCanvas, { WorkingCanvasHandle } from "./canvas/WorkingCanvas";
import { latchedHoverReadout, type HoverReadout, type SessionEndReason } from "./canvas/pick";
import { HoverReadoutView } from "./canvas/HoverReadoutView";
import ConsolePanel from "./console/ConsolePanel";
import { recordNamed } from "./console/recorder";
import { logSessionEvent } from "./diagnostics/log";
import { refusalForLog } from "./diagnostics/refusalForLog";
import { clickEffect } from "./feature/clickEffect";
import type { ClickInput } from "./feature/clickEffect";
import { createViewBoxStore, FeaturePanel } from "./feature/FeaturePanel";
import { noticeText } from "./feature/FeatureTab";
import type { LastClick } from "./feature/FeatureTab";
import { lateCancelOutcome, LateCancelStatement, OpenDuringExportAsk } from "./feature/OpenDuringExportAsk";
import type { FinishedOutcome } from "./feature/OpenDuringExportAsk";
import { OpenNotDoneNote, OpenOverChangesAsk } from "./feature/OpenOverChangesAsk";
import { createOpenPlace, type OpenRun } from "./admission/openPlace";
import { baselineOf, holdsUnsavedChanges, savedViewOf, type SavedView } from "./workspace/savedView";
import { ToolSwitch } from "./feature/ToolSwitch";
import ClauseCards from "./filter/ClauseCards";
import FilterPanel from "./filter/FilterPanel";
import { ScaleItem, ScanLivenessMirror, WatcherStatusItem } from "./layout/regionParts";
import StudioLayout from "./layout/StudioLayout";
import {
  beginResidencyStep,
  disableResidencyInstrument,
  enableResidencyInstrument,
  endResidencyStep,
  getResidencyInFlightStreamCount,
  getResidencySupersededBytesDropped,
  isResidencyInstrumentEnabled,
  recordResidencyInput,
} from "./instrument/residencyInstrument";
import { predicateTextToFilter } from "./filter/predicateInput";
import { registerE2eHook, unregisterE2eHook } from "./e2e-test-surface";
import { isInstrumentedBuild } from "./isInstrumentedBuild";
import NoticesPanel from "./notices/NoticesPanel";
import PublishPanel from "./publish/PublishPanel";
import type { PublishPanelHandle } from "./publish/PublishPanel";
import type { ExportRunEnd, ExportRunReport } from "./publish/PublishPanel";
import {
  getResidencyArm,
  notifyResidencyArmDatasetClosed,
  notifyResidencyArmDatasetOpened,
  setResidencyArm,
  shouldConstructCandidateSession,
} from "./residency/residencyArm";
import {
  getResidencyTileSizeLevel,
  notifyResidencyTileSizeLevelDatasetClosed,
  notifyResidencyTileSizeLevelDatasetOpened,
  setResidencyTileSizeLevel,
} from "./residency/residencyTileSizeLevel";
import type { CandidateArmSession } from "./residency/candidateArmSession";
import { startCandidateArmSession } from "./residency/candidateArmSession";
import { loadFailureLead } from "./residency/loadFailure";
import {
  nextResidencyStatus,
  residencyStatusLook,
  residencyStatusText,
  ResidencyStatus,
  ResidencyStatusEvent,
} from "./residency/residencyStatus";
// Re-exported so every existing `import { nextResidencyStatus, ResidencyStatus, ... } from "./App"`
// call site (`App.test.ts` included) keeps working unchanged -- `residencyStatus.ts`'s own doc
// comment has the full reason this moved (candidateArmSession.ts needs the same event union without
// a circular import back into this file).
export { nextResidencyStatus, residencyStatusText };
export type { ResidencyStatus, ResidencyStatusEvent };
import { DEFAULT_STYLE_STATE } from "./style/document";
import type { StyleState } from "./style/document";
import StylePanel from "./style/StylePanel";
import { Debounced, debounce } from "./streaming/debounce";
import { formatTerminalRefusal } from "./streaming/formatTerminalRefusal";
import { isSessionEndedRefusal, refusalDetailOf } from "./streaming/liveTicketSet";
import type { Terminal } from "./streaming/transport";
import type { TileViewportStreamManager } from "./streaming/tileViewportStreamManager";
import ErrorBanner from "./ErrorBanner";
import { decodeHexF64, encodeHexF64 } from "./skp/codec";
import { actionEntry } from "./layout/actionRegistry";
import { closeDataset, recordStep, saveProject, SkpCallError } from "./skp/client";
import { reopenApply, type Reopened } from "./project/openProject";
import { afterRecorded, answerSteps, standing, UNCONFIRMED_BUTTON, UNCONFIRMED_TEXT, unansweredAtReopen, type Unanswered } from "./project/unanswered";
import RecoveryOffer, { CHANGED_TEXT, type Recovery } from "./project/RecoveryOffer";
import { DiscardAsk, type DiscardQuestion, type DiscardWords } from "./project/DiscardAsk";
import { createProjectSaver, pickProjectFolder } from "./project/saveProject";
import { listenDatasetSessionEnded } from "./skp/events";
import type { Bbox, DatasetSessionEnded, EndReason, Filter } from "./skp/types";
import TableTab from "./table/TableTab";
import { TableSource } from "./table/tableSource";
import { createStepQueue, noticeText as stepNoticeText } from "./workspace/stepRecorder";
import { combineClauses, proposeClauseChange } from "./workspace/filterClauses";
import type { ClauseRequest, ClauseResult, FilterClause } from "./workspace/filterClauses";
import { checkScope, resolveScope } from "./workspace/scope";
import type { ResolvedScope, ScopeCheck } from "./workspace/scope";
import { NO_MEMBERS, unionOfBounds } from "./workspace/selection";
import type { SelectionMode } from "./workspace/selection";
import { DEFAULT_SELECTION_MODE, DEFAULT_TOOL } from "./workspace/selectionConstants";
import {
  applyViewTransition,
  styleTransitions,
  viewClauses,
  viewInspected,
  viewNextClauseNumber,
  viewPinned,
  viewSelection,
  viewSelectionMode,
  viewSelectionNotice,
  viewTool,
} from "./workspace/viewTransitions";
import type { ViewTransition } from "./workspace/viewTransitions";
import {
  initialWorkspaceState,
  selectAdmitted,
  selectClosable,
  selectDrawnViews,
  workspaceReducer,
  type ExportConsumerId,
  type Tool,
  type ViewId,
  type ViewState,
} from "./workspace/workspaceState";
import {
  RequestOutcome,
  VIEWPORT_QUERY_MIN_INTERVAL_MS,
  ViewportStreamManager,
  ViewportStreamManagerOptions,
} from "./streaming/viewportStreamManager";

/** The ids the canvas reports as drawn before it has reported any: none. One object, so an unchanged summary stays equal. */
const NO_IDS: ReadonlySet<bigint> = new Set();

/** One export run App holds an operation consumer for (Amendment 7 item 2(b)): marked when "Cancel the export and go on" is chosen for it, and given its end. */
interface ExportRun {
  readonly cancel: () => Promise<boolean>;
  cancelChosen: boolean;
  end: ExportRunEnd | null;
}

/**
 * The one question that stands: for an open, the run it is for, which question, its answer, and for the export's the runs that stood when it was asked or were reported while it stands, and the set that "go on" marks.
 * A Discard's question stands here too: it is for no run, and holds its number and its list. A further kind needs its own branch in answerOpenAsk and in the question prop: both take a kind they do not name for the export's question.
 */
type OpenAsk = {
  readonly answer: (go: boolean) => void;
  readonly runs: readonly ExportRun[];
  readonly marked: Set<ExportRun>;
} & ({ readonly kind: "changes" | "export"; readonly run: string } | { readonly kind: "discard"; readonly run: null; readonly id: number; readonly list: string | null });

function toWireBbox(bbox: AuthoritativeBbox): Bbox {
  return {
    xmin: encodeHexF64(bbox.xmin),
    ymin: encodeHexF64(bbox.ymin),
    xmax: encodeHexF64(bbox.xmax),
    ymax: encodeHexF64(bbox.ymax),
  };
}

/**
 * Viewport-residency cut P3w: the inverse of `toWireBbox`, needed ONLY by the candidate arm's own
 * `viewportDebounceRef` wiring (`[admitted]` effect below) -- baseline never calls this. The shared
 * JSX's `onViewportChanged` callback always converts to wire form BEFORE calling
 * `viewportDebounceRef.current?.call(...)` (unmodified by this piece, so baseline stays
 * byte-identical); reusing that SAME ref/shape for the candidate arm's own debounced handler means
 * decoding back to the authoritative numbers `TileViewportStreamManager.onCameraChange` needs, rather
 * than adding a second ref/JSX prop. `bboxCrs` is accepted (matching `Debounced<[Bbox, string |
 * null]>`'s own shape) but unused: every real call site passes `null` (ADR-010's own arbitrary-CRS
 * gate is Windows/WebView2-only territory this shell does not yet reach past the authoritative
 * project CRS).
 */
function fromWireBbox(bbox: Bbox, _bboxCrs: string | null): AuthoritativeBbox {
  return {
    xmin: decodeHexF64(bbox.xmin),
    ymin: decodeHexF64(bbox.ymin),
    xmax: decodeHexF64(bbox.xmax),
    ymax: decodeHexF64(bbox.ymax),
  };
}

/**
 * P5f complex-gate must-fix 4 (the double-debounce fix). Before this piece, the `[admitted]` effect's
 * candidate-arm branch wrapped `session.onViewportChanged` in its OWN `debounce(fn,
 * VIEWPORT_QUERY_MIN_INTERVAL_MS)` call here -- stacked directly on top of `candidateArmSession.ts`'s
 * own internal debounce (`onViewportChanged` IS already that module's debounced entry point, wired
 * through the identical constant). Two 120ms trailing-edge debounces in series meant a settled pan/
 * zoom took 240ms to actually issue a query: a systematic +120ms handicap on the candidate arm's own
 * primary measured quantity, invisible to anyone reading either debounce's own unit tests in
 * isolation (each one individually looked correct).
 *
 * The fix keeps the SESSION's own debounce (its unit tests, `candidateArmSession.test.ts`, drive
 * `onViewportChanged` directly through the real `debounce()` module and assert real timing against
 * it -- removing that inner layer would make those tests meaningless, the finding's own OTHER option)
 * and makes THIS layer, `App.tsx`'s own, a raw pass-through instead: `.call` forwards straight into
 * `session.onViewportChanged` with no timer of its own; `.cancel` forwards to the session's own
 * `cancelPendingViewportChange` -- the new seam `candidateArmSession.ts` exposes for exactly this, so
 * `viewportDebounceRef.current?.cancel()` (Apply/Clear's own `cancelPendingDebounce`, the E2E
 * `queryWithFilter` hook) still reaches a real, cancellable pending call.
 *
 * Exported and parameterized (rather than an inline closure inside the `[admitted]` effect) so
 * `App.test.ts` can drive this function directly against a FAKE session shaped exactly like
 * `candidateArmSession.ts`'s own real internal debounce wiring -- `onViewportChanged` calling
 * `debounce()`'s own `.call`, `cancelPendingViewportChange` calling its own `.cancel` -- and assert the
 * whole path from a raw `dispatcher.call(...)` here through to the underlying handler actually firing
 * crosses exactly ONE `VIEWPORT_QUERY_MIN_INTERVAL_MS` settle window, not two (re-review S8: this is
 * what the test asserts; it does not construct a real `startCandidateArmSession` session, which would
 * pull in the transport mocks that module's own test file already carries -- unnecessary here, since
 * this function's own contract is about debounce composition, not the session's wire behaviour). This
 * is the "fix that blindness" half of the finding: the prior test suite could only ever see
 * `candidateArmSession.ts`'s own internal debounce in isolation, never this file's own layer stacked
 * on top of it.
 */
export function makeCandidateViewportDispatcher(session: {
  onViewportChanged: (bbox: AuthoritativeBbox) => void;
  cancelPendingViewportChange: () => void;
}): Debounced<[Bbox, string | null]> {
  return {
    call: (bbox, bboxCrs) => session.onViewportChanged(fromWireBbox(bbox, bboxCrs)),
    cancel: () => session.cancelPendingViewportChange(),
  };
}

/**
 * D4's stale-banner fix, isolated from React rendering: every `App`-level piece of UI state that
 * names something about the *previous* dataset (a canvas refusal, a viewport refusal, a hover
 * readout naming a feature id) is cleared before the new `Admitted` value is adopted. Exported and
 * parameterized over explicit setters (not a closure over `App`'s own hooks) so `App.test.ts` can
 * assert this exact sequencing directly -- see `handleAdmitted`'s doc comment in `App` for why a
 * full `<App />` render is not a practical way to test it here.
 */
export function admitAndResetStaleUiState(
  next: Admitted,
  setters: {
    setCanvasRefusal: (value: string | null) => void;
    setViewportRefusal: (value: FormattedRefusal | null) => void;
    setHover: (value: HoverReadout) => void;
    setResidencyStatus: (value: ResidencyStatus | null) => void;
    /** NEXT-CUT.md (filter-panel cut) design section: "Dataset change clears the filter via
     * `admitAndResetStaleUiState`." A predicate scoped to one dataset's columns must never ride
     * into the next dataset's first query -- the same D4 class of staleness this function already
     * closes for a refusal/hover/status. Expected to write `activeFilterRef.current`, since the ref is what
     * every issue site actually reads; the render-side filter is the view's, which the workspace's
     * `resource.admitted` (`setAdmitted` below) resets (milestone 2, phase A). */
    setActiveFilter: (value: Filter | null) => void;
    /** `lastViewportBboxRef.current` -- a bbox scoped to the previous dataset's own CRS/extent
     * space is exactly the kind of untagged carryover ADR-010 rule 1 forbids (the same reasoning
     * `App`'s own `<WorkingCanvas key={admitted.dataset}>` remount comment states for canvas-side
     * refs); a fresh dataset starts with no "current viewport" of its own yet. */
    setLastViewportBbox: (value: Bbox | null) => void;
    /** NEXT-CUT.md P4: the scan-liveness machine is App-owned (rendered in both `FilterPanel` and
     * the `status.scanIncomplete` slot's `.scan-incomplete`), so it needs the identical D4-class reset every
     * other piece of per-dataset UI state already gets here -- a `.scan-incomplete` naming one
     * dataset's cancelled scan must not survive into the next dataset's UI. */
    setScanState: (value: ScanState) => void;
    /** N8 fix: App-owned (`sessionEnded`'s own doc comment below); the same D4-class reset every
     * other per-dataset field gets. Always `null`; `App`'s closure also flips `sessionEndedRef`. */
    setSessionEnded: (value: FormattedRefusal | null) => void;
    setAdmitted: (value: Admitted) => void;
  }
): void {
  setters.setCanvasRefusal(null);
  setters.setViewportRefusal(null);
  setters.setHover(null);
  setters.setSessionEnded(null);
  // A status naming one dataset's row counts must never survive into another's UI -- the same D4
  // class of bug rider 1 (DECISIONS-PENDING.md entry 0, option (a)) explicitly calls out ("It
  // clears when ... (b) the dataset changes").
  setters.setResidencyStatus(nextResidencyStatus({ kind: "dataset-changed" }));
  setters.setActiveFilter(null);
  setters.setLastViewportBbox(null);
  setters.setScanState({ kind: "idle" });
  setters.setAdmitted(next);
}

/**
 * `requestViewport`'s single-retry-on-throttled wrapper (NEXT-CUT.md filter-panel-cut design
 * section: "On `throttled` from a user click: ONE retry after `VIEWPORT_QUERY_MIN_INTERVAL_MS`,
 * then a neutral 'not applied — try again'"). Pure over an injected `attempt` (the caller has
 * already bound whatever bbox/filter this particular call needs) and an injected `wait` (real
 * `setTimeout` in production; a zero-delay or fake-timer-driven stub in tests) so the retry timing
 * itself is directly assertable without a DOM. Resolves `attempt()`'s own `RequestOutcome`
 * unchanged on anything but a first-attempt `"throttled"` -- exactly ONE retry, never a loop: a
 * second `"throttled"` is returned as-is, for the caller to treat as "not applied".
 */
export async function requestViewportWithSingleRetry(
  attempt: () => Promise<RequestOutcome>,
  wait: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
): Promise<RequestOutcome> {
  const first = await attempt();
  if (first.kind !== "throttled") {
    return first;
  }
  await wait(VIEWPORT_QUERY_MIN_INTERVAL_MS);
  return attempt();
}

/** Where the filter of a not-applied mark came from: the project, at a reopen (`handleReopened`), or a recovery (`handleRecovered`). The Filter section words the two differently. */
export type MarkOrigin = "project" | "recovery";
interface NotAppliedMark {
  dataset: string;
  filter: Filter;
  origin: MarkOrigin;
}

/**
 * `applyFilter`'s own outcome -- deliberately NOT `RequestOutcome` itself: `"applied"` is a
 * narrower claim (an issued mint whose filter this call itself supplied, now committed as
 * `activeFilter`), and a refusal is reported here as structured `FormattedRefusal` (the same shape
 * `viewportRefusal`/`AdmissionPanel`'s refusal block already render), not a raw `SkpCallError` a
 * caller would have to catch.
 */
export type ApplyFilterOutcome =
  | { kind: "applied"; streamHandle: string }
  /** Neither a refusal nor a mint -- throttled twice, superseded, or issued after `stop()`. The
   * neutral "not applied — try again" the design section names; `activeFilter` is untouched. */
  | { kind: "not-applied" }
  | { kind: "refused"; refusal: FormattedRefusal };

export interface ApplyFilterDeps {
  /** Bound to the live manager's `requestViewport`, over a bbox/filter pair THIS function supplies
   * -- never a closure this function builds itself, so a test can substitute a bare mock with no
   * manager/dataset/transport at all. */
  requestViewport: (bbox: Bbox | null, filter: Filter | null) => Promise<RequestOutcome>;
  /** `Debounced.cancel` for the pan/zoom debounce -- called FIRST, before anything else (design
   * section (a): "else a scheduled pan fires 120ms later and silently reverts the filter"). */
  cancelPendingDebounce: () => void;
  /** `lastViewportBboxRef.current` AT ISSUE TIME -- read ONLY by the refusal-recovery re-issue below
   * (human-approved design revision, 2026-08-15 walkthrough Part E E5: the PRIMARY attempt no longer
   * reads this at all, see `applyFilter`'s own doc comment). `null` until the first settled view, in
   * which case the recovery applies over the whole dataset (`bbox: null`), the same shape the
   * initial unfiltered load already uses. */
  getLastViewportBbox: () => Bbox | null;
  /** `activeFilterRef.current` AT ISSUE TIME -- the filter the refusal-recovery re-issue below sends. The ref is
   * written by `handleAdmitted` (null), `commitFilterChange` (after an issued Apply, Clear or card change, which
   * `commitActiveFilter` below reaches), `handleReopened` (the saved filter) and `handleRecovered` (a recovered filter), so after a reopen or a Recover it can hold a filter no request has issued. */
  getActiveFilter: () => Filter | null;
  /** Writes BOTH `activeFilterRef.current` (synchronously, so the very next issue site reads the
   * new value) and the `activeFilter` render state -- called ONLY when `newFilter` itself mints. */
  commitActiveFilter: (filter: Filter | null) => void;
  /** Human-approved design revision, 2026-08-15 walkthrough Part E, E5 finding: "Apply behaves
   * exactly like opening a dataset." A new filter GENERATION (any Apply or Clear that actually
   * issues) must reset `WorkingCanvas`'s fit anchor and one-shot auto-fit
   * (`WorkingCanvasHandle.resetFitForNewGeneration`) so the camera lands on the filtered matches the
   * same way it already lands on a freshly-opened dataset's own first batch -- called ONLY alongside
   * `commitActiveFilter` above, i.e. only on a real issued outcome, never on a refusal/not-applied. */
  resetFitForNewGeneration: () => void;
  wait?: (ms: number) => Promise<void>;
}

/**
 * Apply = supersede immediately (NEXT-CUT.md design section). `activeFilter` is assigned ONLY on an
 * ISSUED outcome for `newFilter` itself -- a refusal or a throttled-after-retry never becomes state
 * (design item 3).
 *
 * **The primary attempt issues `bbox: null` -- an unrestricted first look, never
 * `getLastViewportBbox()`** (human-approved design revision, 2026-08-15 walkthrough Part E, E5
 * finding: the operator applied a late-matching predicate on the slow fixture and the matches were
 * unfindable -- they lived at the grid's far top, off the viewport the UNFILTERED first look
 * happened to leave the camera at, because the filtered query had been carrying that same stale
 * viewport bbox forward. "A filter asks WHERE the matches are" -- Apply (and Clear, which is simply
 * Apply with `newFilter: null`, the SAME code path) now behaves exactly like opening a dataset: an
 * unrestricted look, camera re-fit on the first batch (see `resetFitForNewGeneration` below). Pan/
 * zoom-driven queries are UNCHANGED -- they still carry the current viewport bbox + whatever filter
 * is active, via `makeDebouncedViewportQuery`'s own existing body, not this function.
 *
 * On a refusal, the "typo-blanks-canvas fix": the refusing attempt already superseded and cleared
 * residency (`ViewportStreamManager`'s own supersede-before-mint order), so this re-issues the LAST
 * successfully-issued query (after a reopen or a Recover, the saved or recovered filter, which may not have been issued yet: see the
 * recovery predicate below) -- `getActiveFilter()` over `getLastViewportBbox()` -- through the
 * identical retry helper, recovering the canvas to what was actually showing before. **The recovery
 * keeps its EXISTING semantics, unchanged by this revision**: it restores the last real view, not a
 * fresh unrestricted look, so it deliberately still reads `getLastViewportBbox()`. That recovery
 * predicate is already-admitted (it minted once before), so it cannot itself be refused on filter
 * grounds (design item 3's own claim), except after a reopen or a Recover: `handleReopened` writes the saved filter, and `handleRecovered` a recovered filter, into the
 * ref before any request carries it, so until a request carrying that filter is issued or a filter change
 * commits, the recovery sends a filter that was not issued before and can be refused, which the `catch` below
 * logs as `filter-recovery-failed` -- its outcome is not otherwise reported here, since this
 * function's own `ApplyFilterOutcome` is about `newFilter`'s fate, not the recovery's.
 */
export async function applyFilter(newFilter: Filter | null, deps: ApplyFilterDeps): Promise<ApplyFilterOutcome> {
  deps.cancelPendingDebounce();

  let outcome: RequestOutcome;
  try {
    outcome = await requestViewportWithSingleRetry(() => deps.requestViewport(null, newFilter), deps.wait);
  } catch (e) {
    if (e instanceof SkpCallError) {
      // NEXT-CUT.md P6 review, B2 (blocking): format the user's OWN refusal FIRST, before the
      // recovery attempt runs at all -- the recovery is a best-effort canvas restore, never part of
      // this function's contract with its caller. Recovery wrapped in its own try/catch: a non-filter
      // rejection there (too_many_pending_streams, a transport failure, the dataset having since
      // closed) must never blank the refusal the user's own typed predicate actually earned, nor
      // surface as an unrelated global banner for a query they never made. Logged, not silently
      // dropped (ADR-010 rule 7), and not re-thrown -- a caller awaiting `applyFilter` has no way to
      // distinguish "your predicate was refused" from "the internal recovery attempt also failed" if
      // this propagated, and only the former is this function's own claim to make.
      const refusal = formatRefusal(e.skpError);
      try {
        await requestViewportWithSingleRetry(
          () => deps.requestViewport(deps.getLastViewportBbox(), deps.getActiveFilter()),
          deps.wait
        );
      } catch (recoveryError) {
        logSessionEvent(
          "filter-recovery-failed",
          `re-issuing the last successfully-issued query after a refused Apply also failed: ${refusalForLog(recoveryError)}`
        );
      }
      return { kind: "refused", refusal };
    }
    throw e; // an unexpected failure still reaches the ADR-010 rule 7 handlers
  }

  if (outcome.kind === "issued") {
    deps.commitActiveFilter(newFilter);
    deps.resetFitForNewGeneration();
    return { kind: "applied", streamHandle: outcome.streamHandle };
  }
  return { kind: "not-applied" };
}

/**
 * The pan/zoom-driven debounced query body (`App`'s own `[admitted]` effect wires this into
 * `debounce(...)`). Reads `activeFilterRef.current` INSIDE this closure -- i.e. at FIRE time, never
 * captured as an argument when `Debounced.call()` is invoked -- so a filter Apply landing between a
 * pan's `debounced.call()` and its settle-fire is what this closure actually issues, never silently
 * overridden by whatever filter was active when the pan started (design item 1: "the debounced
 * pan/zoom closure reads it INSIDE the debounced body ... kills the stale-arg class"). Exported and
 * parameterized purely so `App.test.ts` can drive it through the real `debounce()` module and assert
 * that ordering property directly, without a DOM.
 */
export function makeDebouncedViewportQuery(
  requestViewport: (bbox: Bbox, bboxCrs: string | null, filter: Filter | null) => Promise<RequestOutcome>,
  activeFilterRef: { current: Filter | null },
  reportOutcome: (promise: Promise<RequestOutcome>) => void
): (bbox: Bbox, bboxCrs: string | null) => void {
  return (bbox, bboxCrs) => {
    reportOutcome(requestViewport(bbox, bboxCrs, activeFilterRef.current));
  };
}

/**
 * Rider 1's persistent status indicator and its transition machinery now live in
 * `residency/residencyStatus.ts` (viewport-residency cut P4, decisions 24(a)/(b)) -- `ResidencyStatus`/
 * `nextResidencyStatus`/`residencyStatusText`, re-exported above so this stays a drop-in for every
 * existing call site. See that module's own doc comment for why the move happened (P4's own need:
 * `residency/candidateArmSession.ts` constructs the SAME events this file reduces, without a circular
 * import back into this one).
 */

/**
 * NEXT-CUT.md (filter-panel cut) P4, ADR-021's binding acceptance condition: "before any user-facing
 * filter UI ships, the panel must present liveness and a working cancel affordance during zero-batch
 * filtered scans." This is the pure state machine behind that affordance, kept outside React state
 * updates for the same testability reason `nextResidencyStatus` above is (`App.test.ts` asserts every
 * transition directly, no DOM).
 *
 * `idle -> issuing -> open-no-rows -> delivering(rows) -> {complete | cancelled(rows) | failed}`.
 * Every non-`idle` state carries the `streamHandle` it belongs to. A fresh `issued` event ALWAYS
 * supersedes whatever this machine was previously tracking (mirrors `ViewportStreamManager
 * .requestViewport`'s own supersede-on-issue semantics) -- exactly one scan is tracked at a time,
 * matching P4 item 6's indicator scope ("EVERY in-flight viewport stream", not filter-only). Every
 * OTHER event checks the state it would apply to still carries a matching (or any, for `batch`/
 * `completed`/`failed`/`cancelledByUser`) `streamHandle` before acting, so a late event for a stream
 * this machine is no longer tracking is a no-op -- the concrete form of P4 binding note 6, "a
 * cancelled stream's terminal never reaches App": once `cancelledByUser` has already moved this
 * machine to `cancelled`, nothing (a late `streamOpened`, a late `batch`, an eventual `completed` that
 * `ViewportStreamManager` suppresses anyway) can move it off that state except a fresh `issued`.
 */
export type ScanState =
  | { kind: "idle" }
  | { kind: "issuing"; streamHandle: string }
  | { kind: "open-no-rows"; streamHandle: string }
  | { kind: "delivering"; streamHandle: string; rows: number }
  | { kind: "complete"; streamHandle: string }
  | { kind: "cancelled"; streamHandle: string; rows: number }
  | { kind: "failed"; streamHandle: string };

/**
 * Inputs named by NEXT-CUT.md P4 item 1, verbatim: "issued(handle), streamOpened(handle),
 * batch(rows cumulative), completed, failed, cancelledByUser". `batch`'s `rows` is the CUMULATIVE
 * count for the currently-tracked stream, computed by the caller (`App.tsx`'s own effect-local
 * `scanRowsAccumulator`, below) -- this machine only ever records the running total it is handed, it
 * never sums deltas itself. `reset` is this file's own addition (not one of the six named inputs):
 * dataset change clears this the same way it clears `activeFilter`/`residencyStatus`.
 *
 * `cancelledByUser` carries a `streamHandle` (P6 review, should-fix 1) -- mirrors `streamOpened`'s
 * own shape/guard: the Cancel call site must not be able to mark a FRESHLY-issued stream cancelled
 * while actually killing an old, already-superseded handle (a render-scope staleness risk the fix
 * closes both here, structurally, and at the call site, via `scanStateRef`).
 */
export type ScanEvent =
  | { kind: "issued"; streamHandle: string }
  | { kind: "streamOpened"; streamHandle: string }
  | { kind: "batch"; rows: number }
  | { kind: "completed" }
  | { kind: "failed" }
  | { kind: "cancelledByUser"; streamHandle: string }
  | { kind: "reset" };

export function nextScanState(state: ScanState, event: ScanEvent): ScanState {
  switch (event.kind) {
    case "issued":
      return { kind: "issuing", streamHandle: event.streamHandle };
    case "streamOpened":
      // Mirrors `ViewportStreamManager`'s own late-TAG_OPEN guard: a `streamOpened` for a handle
      // this machine is not currently `issuing` for (superseded, or already moved on) is dropped.
      if (state.kind !== "issuing" || state.streamHandle !== event.streamHandle) {
        return state;
      }
      return { kind: "open-no-rows", streamHandle: state.streamHandle };
    case "batch":
      if (state.kind !== "open-no-rows" && state.kind !== "delivering") {
        return state;
      }
      return { kind: "delivering", streamHandle: state.streamHandle, rows: event.rows };
    case "completed":
      // `!isScanInFlight(state)` (declared below -- hoisted, so callable here) covers exactly
      // {idle, complete, cancelled, failed}, i.e. everything that is NOT {issuing, open-no-rows,
      // delivering}; the complement is also what lets TypeScript narrow `state.streamHandle` below.
      return !isScanInFlight(state) ? state : { kind: "complete", streamHandle: state.streamHandle };
    case "failed":
      return !isScanInFlight(state) ? state : { kind: "failed", streamHandle: state.streamHandle };
    case "cancelledByUser": {
      // "Transitions AT THE CANCEL CALL SITE" (P4 binding note 6) -- this function does not itself
      // know when it is called, only that IF it is called while a scan is tracked, it moves straight
      // to `cancelled` without waiting for any terminal (which, for a self-cancelled stream, never
      // arrives -- `ViewportStreamManager`'s own `selfCancelledHandles`). Guarded on `streamHandle`
      // (P6 review, should-fix 1) exactly like `streamOpened` above: a cancel meant for a handle this
      // machine is no longer tracking (superseded by a fresher `issued` already) is a no-op, never a
      // wrong-stream cancellation.
      if (!isScanInFlight(state) || state.streamHandle !== event.streamHandle) {
        return state;
      }
      const rows = state.kind === "delivering" ? state.rows : 0;
      return { kind: "cancelled", streamHandle: state.streamHandle, rows };
    }
    case "reset":
      return { kind: "idle" };
  }
}

/** The three in-flight sub-states, as a type -- lets `isScanInFlight` below actually narrow
 * `scanState` at its call sites (`App.tsx`'s Cancel handler reads `.streamHandle` right after the
 * guard; a plain `boolean` return would not let TypeScript prove that field exists there). */
type InFlightScanState = Extract<ScanState, { kind: "issuing" | "open-no-rows" | "delivering" }>;

/** Cancel's own visibility -- ZERO delay, never gated by `SCAN_LIVENESS_DELAY_MS` below (P4 items
 * 2 and 7: "Cancel appears with ZERO delay"). */
export function isScanInFlight(state: ScanState): state is InFlightScanState {
  return state.kind === "issuing" || state.kind === "open-no-rows" || state.kind === "delivering";
}

/** Declared, not measured (ADR-010 rule 6 style, matching `VIEWPORT_QUERY_MIN_INTERVAL_MS`'s own
 * framing in `viewportStreamManager.ts`): an anti-flicker guard so a viewport query that resolves
 * well within human perception time never flashes liveness text nobody has time to read. Cancel is
 * NEVER gated by this constant -- see `isScanInFlight`. */
export const SCAN_LIVENESS_DELAY_MS = 200;

/** Pure gating decision over an externally-tracked elapsed time. `FilterPanel` owns the actual timer
 * (a one-shot `setTimeout(SCAN_LIVENESS_DELAY_MS)` reset whenever a NEW stream becomes in-flight,
 * which is the direct realization of this function evaluated at the threshold instant); this
 * function is factored out so the threshold behavior itself -- not in-flight, below the delay, at or
 * above it -- is unit-testable without a DOM/timer harness. */
export function scanLivenessTextShouldShow(state: ScanState, msSinceIssued: number): boolean {
  return isScanInFlight(state) && msSinceIssued >= SCAN_LIVENESS_DELAY_MS;
}

/** The two literal liveness strings NEXT-CUT.md's design section names verbatim -- NO percentage,
 * ETA, or "N of M" (P4 item 2/binding note 4: no figure implying a duration). `null` for `idle` and
 * `issuing` (a ticket was minted but TAG_OPEN has not yet been observed -- Cancel is already visible
 * via `isScanInFlight`, but there is no defined text for this sub-state) and for every terminal state
 * (the persistent `.scan-incomplete` status, or the canvas itself, already speaks for those). */
export function scanLivenessText(state: ScanState): string | null {
  switch (state.kind) {
    case "open-no-rows":
      return "Filtering — scanning, no matching rows yet";
    case "delivering":
      return `Filtering — ${state.rows} rows so far`;
    default:
      return null;
  }
}

/**
 * Rider 3 (the wrong-instance-callback footgun, E2E-STATE.md's "Ledger footgun noted for later"):
 * during a dataset-key remount, React re-points `canvasRef.current` at the *new* `WorkingCanvas`
 * instance in the commit's layout phase -- strictly before the *previous* dataset's passive-effect
 * cleanup runs `manager.stop()`. A callback that reads `canvasRef.current` at CALL TIME (as this
 * file did before this fix) can therefore land the old manager's `clearStream`/`pushBatch` on the
 * new instance's fresh `ResidentSet` -- observed: a clear with `vertexDelta=0, before=0` on the
 * wrong instance. Harmless today only because the old instance is discarded wholesale; deliberately
 * not "the day datasets switch fast" (the human's words) safe.
 *
 * The fix: a `ViewportStreamManager` and the `WorkingCanvas` instance it feeds are 1:1 for the
 * manager's whole lifetime (both are created/torn down by the same `[admitted]` effect run, keyed
 * on the same dataset). This factory takes that instance *once, at construction* -- never a mutable
 * ref read later -- so a batch or supersede arriving after a remount always finds the canvas it was
 * actually meant for, alive or not, rather than whatever `canvasRef.current` happens to name by
 * then. Exported and pure (no React) so `App.test.ts` can assert this directly: build callbacks
 * against one stand-in canvas, repoint a stand-in "ref" to a second one, and confirm the callbacks
 * still hit the first.
 */
export function makeManagerCallbacks(
  canvas: WorkingCanvasHandle | null,
  handlers: {
    /** A stream failed for a reason this session did not itself cause (never called for a
     * `Completed` or `Cancelled` terminal -- see `ViewportStreamManager`'s own `onTerminal` doc
     * comment on why `Cancelled` never actually reaches here from the real SKP cancel path, and is
     * still filtered here defensively). */
    onFailureTerminal: (streamHandle: string, terminal: Terminal) => void;
    /** A stream's own natural `Completed` terminal -- rider 1's `"delivery-complete"` event. */
    onDeliveryCompleted: () => void;
    /** NEXT-CUT.md P4 item 1: the `batch(rows cumulative)` scan-liveness input needs a per-batch row
     * count, which only `WorkingCanvasHandle.pushBatch`'s own return value carries (the count of rows
     * this call actually admitted -- `0` on a declared-ceiling refusal, since nothing was added).
     * Optional so every pre-existing call site of this function (rider 3's own tests) keeps
     * compiling unchanged. Not called at all when `canvas` is `null` (nothing was pushed either). */
    onBatchRows?: (streamHandle: string, rowsInBatch: number) => void;
  }
): Pick<ViewportStreamManagerOptions, "onBatch" | "onSuperseded" | "onTerminal"> {
  return {
    onBatch: (streamHandle, batchSeq, payload, filter) => {
      const rowsInBatch = canvas?.pushBatch(streamHandle, batchSeq, payload, filter) ?? 0;
      handlers.onBatchRows?.(streamHandle, rowsInBatch);
    },
    onSuperseded: (streamHandle) => {
      canvas?.clearStream(streamHandle);
    },
    // Every data-plane terminal used to be dropped on the floor here (docs/01 principle 8
    // violation, found alongside the origin-mismatch bug this cut fixes): a `TransportFailed` from
    // a rejected WebSocket upgrade produced no error banner and no console output, so a stream
    // that could never deliver a single batch looked identical to an idle canvas.
    //
    // `ViewportStreamManager` never forwards a terminal for a stream it cancelled itself (an
    // ordinary supersede-on-pan, or an explicit `cancelStream` refusal) -- see its own
    // `selfCancelledHandles` doc comment. It is the layer that knows "I cancelled this", which
    // CANCELLATION-FACTS.md §1 established cannot be read back off `terminal.kind` alone: the SKP
    // cancel path yields `ProducerFailed`, never `Cancelled`. What reaches here is therefore either
    // a stream's own natural `Completed` (benign, routed to `onDeliveryCompleted`) or a genuine
    // failure this manager did not cause -- which must still banner.
    onTerminal: (streamHandle, terminal) => {
      if (terminal.kind === "Cancelled") {
        return;
      }
      if (terminal.kind === "Completed") {
        handlers.onDeliveryCompleted();
        return;
      }
      handlers.onFailureTerminal(streamHandle, terminal);
    },
  };
}

/**
 * `WorkingCanvas`'s `onCanvasRefusal` handler (NEXT-CUT.md P6 reviewer gate, **B1 -- blocking,
 * "corrupts the very indicator Part E judges"**). A declared-ceiling refusal
 * (`ResidentVertexCeilingExceeded` OR `PickCeilingExceeded` -- both route through this one
 * `WorkingCanvasProps` callback, see `WorkingCanvas.tsx`'s own `pushBatch`) calls `cancelStream`,
 * whose terminal `ViewportStreamManager` then suppresses (`selfCancelledHandles`) -- exactly binding
 * note 6's "a cancelled stream's terminal never reaches App." Without a scan event dispatched HERE,
 * at the cancel call site, the scan machine would stay wherever it was
 * (`issuing`/`open-no-rows`/`delivering`) FOREVER after every over-ceiling stream, showing a live
 * "still scanning" indicator and an enabled Cancel for a scan the app itself already killed -- and
 * the slow fixture's own unfiltered first look (`SLOW'/CANCEL'`,
 * `kernel/tests/manual_walkthrough_fixtures.rs`'s `generate_the_slow_filter_fixture`) IS exactly such
 * a stream, so Part E's operator would be judging a lying indicator.
 *
 * `{kind:"failed"}` chosen over a new dedicated event, as the reviewer's own note allowed: `.residency
 * -status` (rider 1) already names the ceiling right next to this exact moment, so the scan-liveness
 * indicator needs no extra copy of its own -- simply leaving the in-flight family (Cancel and the
 * liveness text both disappear, `isScanInFlight`/`scanLivenessText` already return accordingly for
 * `"failed"`) is the whole fix `nextScanState`'s existing transition already provides.
 *
 * Extracted as a pure function (not inline JSX) so this exact sequencing is unit-testable without a
 * DOM, at the same kind of seam `makeManagerCallbacks` above already establishes for handler logic.
 */
export function handleCanvasCeilingRefusal(
  streamHandle: string,
  message: string,
  deps: {
    setCanvasRefusal: (value: string | null) => void;
    applyScanEvent: (event: ScanEvent) => void;
    cancelStream: (streamHandle: string) => void;
  }
): void {
  deps.setCanvasRefusal(message);
  deps.applyScanEvent({ kind: "failed" });
  deps.cancelStream(streamHandle);
}

/** The condition store's typed code for each declared ceiling (section 2.2): read from the kind the canvas passes, never from the message. */
const CEILING_CODE: Record<CeilingKind, string> = { "vertex-ceiling": "canvas.vertex_ceiling", "pick-ceiling": "canvas.pick_ceiling" };

/**
 * The reason a session ended, from the refusal's code: `"source-changed"` only for exactly `engine.source_changed`, and
 * `"coverage-lost"` for any other code (the routes into `endSession` admit that one and `engine.source_coverage_lost`).
 */
export function sessionEndReasonOf(code: string): SessionEndReason {
  return code === "engine.source_changed" ? "source-changed" : "coverage-lost";
}

/**
 * **The owner's half of Brief A boundary 4** (P3b §2a(ii)): this dataset's session ended because its
 * source was observed to have changed, or the watch on it lost coverage, and this is the one place
 * the App states what that means for the operator.
 *
 * **Both arms reach this same function.** The baseline manager's `onSessionEnded`, the candidate
 * session's `onSessionEnded`, and `reportViewportOutcome`'s pre-check catch all call it, so an
 * operator sees one behaviour whichever arm is running and whichever route detected the change.
 *
 * **`detail` is parsed, never interpolated.** It is the `"<code>: <display>"` shape the kernel mints
 * (`terminal_detail_of` in `kernel/src/skp.rs`), and `formatTerminalRefusal` is what splits it, so
 * no machine prefix reaches an operator (§8.6). An unprefixed detail passes through whole, exactly
 * as the publish parser does.
 *
 * **What it sets, and what each is for:**
 * - the typed status (`sessionEnded`), rendered through `RefusalBlock` (`ConditionView`, in the `attention.top` slot) --
 *   which is what makes `refusalGuidance("engine.source_changed")` (`formatRefusal.ts`'s `refusalGuidance`)
 *   actually reach an eye, since `RefusalBlock.tsx`'s `guidance` line is the only product dispatcher of it;
 * - the ref the hover latch reads (`latchedHoverReadout`, `pick.ts`), set synchronously rather than
 *   through React state so a hover arriving in the same tick is already refused;
 * - the hover readout itself, immediately, so a readout standing from before the change is replaced
 *   rather than left on screen until the pointer next moves.
 *
 * Idempotent, because two routes can observe the same change: the first call wins and a later one
 * changes nothing. Extracted and pure over explicit setters, the same
 * `admitAndResetStaleUiState`/`handleCanvasCeilingRefusal` shape above, so `App.test.ts` can assert
 * the sequencing without a DOM.
 */
export function handleSessionEnded(
  detail: string,
  deps: {
    /** `sessionEndedRef.current` -- read synchronously by the hover latch. */
    isAlreadyEnded: () => boolean;
    setSessionEnded: (refusal: FormattedRefusal, reason: SessionEndReason) => void;
    setHover: (value: HoverReadout) => void;
  }
): void {
  if (deps.isAlreadyEnded()) return;
  const refusal = formatTerminalRefusal(detail);
  const reason = sessionEndReasonOf(refusal.code);
  deps.setSessionEnded(refusal, reason);
  deps.setHover({ kind: "session-ended", reason });
}

/** N8 fix: `App`'s own `endSession` generation guard, extracted so a unit test drives the SAME
 * function `App` calls. `forDataset` is whichever dataset the call site captured at issue time; a
 * mismatch against `getCurrentDataset()` is a late arrival from a generation `App` has moved past,
 * dropped rather than acted on. The drop is correct even for a same-file reopen: `forDataset` and
 * `getCurrentDataset()` are both kernel-minted `DatasetHandle` strings, and every successful
 * `open_dataset` mints a fresh, distinct one, OS-CSPRNG, never reused (`protocol/skp/SKP-V0.md:145`;
 * `kernel/src/skp.rs`'s `DatasetHandle::mint()`) -- so a stale generation's `forDataset` can
 * never collide with the live one's, same file or not. */
export function endSessionForDataset(
  detail: string,
  forDataset: string,
  deps: {
    getCurrentDataset: () => string | null;
    isAlreadyEnded: () => boolean;
    setSessionEnded: (refusal: FormattedRefusal, reason: SessionEndReason) => void;
    setHover: (value: HoverReadout) => void;
  }
): void {
  if (forDataset !== deps.getCurrentDataset()) return;
  handleSessionEnded(detail, deps);
}

/**
 * **§2d: the owner detail a `dataset_session_ended` event builds**, in the same
 * `"<code>: <owner placeholder>"` shape every other route into `endSession` already carries
 * (`reportViewportOutcome`'s pre-check catch, above). `[P6 placeholder]`-marked (§7): its wording is
 * not settled.
 */
export function buildSessionEndedOwnerDetail(reason: EndReason): string {
  const code = reason === "observed-change" ? "engine.source_changed" : "engine.source_coverage_lost";
  return `${code}: [P6 placeholder] the advisory source watcher ended this dataset's session (${reason})`;
}

/**
 * **§2d's reason-keyed entry, extracted pure** (the `endSessionForDataset`/`handleSessionEnded`
 * shape above, applied to the event route): tries the baseline manager, then the candidate manager,
 * and falls back to ending the session directly only when neither manager exists yet -- calling at
 * most one of the three.
 *
 * **Reviewer gate-1 B7 (fix-list item 11): the two `notifySessionEnded` calls live HERE**, not at
 * `endSessionForReason`'s call site -- SH7 and SH8 need a real `ViewportStreamManager` /
 * `TileViewportStreamManager` to route into, and a boolean-returning `notify*` closure could not be
 * distinguished from one that never called anything at all. `baseline`/`candidate` take the
 * managers directly (or `null`, when none is live yet); the `Pick<..., "notifySessionEnded">` types
 * let the compiler hold the seam to the real managers without this module importing either class
 * for more than its one method's shape. Builds `detail` itself, through
 * `buildSessionEndedOwnerDetail`, so its one caller (`endSessionForReason`, below) passes only the
 * reason.
 */
export function dispatchSessionEndedToOwner(
  reason: EndReason,
  forDataset: string,
  deps: {
    baseline: Pick<ViewportStreamManager, "notifySessionEnded"> | null;
    candidate: Pick<TileViewportStreamManager, "notifySessionEnded"> | null;
    endSessionDirectly: (detail: string, forDataset: string) => void;
  }
): void {
  const detail = buildSessionEndedOwnerDetail(reason);
  if (deps.baseline) {
    deps.baseline.notifySessionEnded(detail);
    return;
  }
  if (deps.candidate) {
    deps.candidate.notifySessionEnded(detail);
    return;
  }
  deps.endSessionDirectly(detail, forDataset);
}

/**
 * **§2d: the listener's own comparison/drop logic, extracted pure** so it is directly
 * unit-testable without a DOM or a live Tauri event (this package's own convention). Drops an event
 * whose `session` does not match the currently admitted open's, with one logged line naming neither
 * the event's `session` nor any `sr_`-shaped value (Amendment 1 item 2; Amendment 2 S3; round 21
 * item 1, rider (b)) -- on a match, dispatches for the currently admitted dataset. An event that
 * matches but arrives with no dataset currently admitted (unreachable in product: a session
 * reference is only ever recorded alongside a dataset, by the same `handleAdmitted` call) is
 * dropped silently rather than dispatched for `null`.
 */
export function routeDatasetSessionEndedEvent(
  event: DatasetSessionEnded,
  deps: {
    admittedSession: string | null;
    admittedDataset: string | null;
    dispatch: (reason: EndReason, forDataset: string) => void;
    logUnknownSessionDrop: (line: string) => void;
  }
): void {
  if (event.session !== deps.admittedSession) {
    // My B2 / reviewer S2 (architect gate-1): the line is built HERE, from `event.reason` only --
    // never from `event.session` or `deps.admittedSession` -- so the property SH11 needs is
    // asserted on this function's own real output, not inferred from a regex over App.tsx's source
    // text (round 21 item 1, rider (b); Amendment 2 S3).
    deps.logUnknownSessionDrop(
      `dataset_session_ended: dropped for an unknown session (reason=${event.reason})`
    );
    return;
  }
  if (deps.admittedDataset === null) return;
  deps.dispatch(event.reason, deps.admittedDataset);
}

/**
 * The status item for batches kept without attributes (milestone 4 PR A, section 2.2 (d)); the line's words hold on the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4 and, for the case KNOWN-LIMITATIONS item 51 tells, with ADV-2026-12-15-11): it shows when the canvas has reported a batch kept without its attribute values (`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch) for the dataset admitted, and it can show when no feature on the map has lost its values.
 *
 * Not covered (Amendment 4 rows 4 and 13): the baseline arm, which only the dev-gated `setResidencyArm` switch selects, reports before its vertex-ceiling check.
 * `WorkingCanvas`'s `pushBatch` runs `withinAttributes`, which calls `onAttributesNotHeld`, and only then `residentRef.current.addBatch`, which can refuse the batch
 * (`ResidentVertexCeilingExceeded`). So a batch that check then refuses can still set this item. The candidate arm's `pushTileBatch` has no vertex-ceiling refusal, but the same order holds there: `withinAttributes` runs on the decoded batch before `ingestTileBatch` evicts, trims or deduplicates it, so a batch that the vertex budget then trims to nothing, or whose every feature is already resident from another tile, can still set this item, and a batch is judged against the bytes held before that call's evictions.
 */
const ATTRIBUTES_NOT_HELD_TEXT = "Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.";

/**
 * Cut 1's whole shell: an admission flow, a working canvas, viewport-driven streaming with
 * supersede-on-pan, a filter panel, a style panel (ADR-017 §5a; ADR-022; NEXT-CUT.md's
 * style-panel cut), and a publish panel (NEXT-CUT.md's publish cut, ADR-017's class-3 exposure
 * surface, gated by `spatial_kernel::permission` -- see `publish/PublishPanel.tsx`'s own doc
 * comment) (`docs/07` Prototype-completion arc). The style-panel cut's own prior framing here ("No
 * publish affordance ... the hero round-trip is style-in-shell -> copy the visible document ->
 * `publish-bundle --style`") is now superseded by that cut, kept only as history in git blame, not
 * restated as current.
 */
export default function App() {
  // The workspace (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.1, phase A): the state keyed by view. The
  // dataset, its filter and its style live there. Phase A has one view; the panels below bind to it, and
  // the map slot renders `drawOrder`.
  const [workspace, dispatch] = useReducer(workspaceReducer, initialWorkspaceState);
  const drawnViews = selectDrawnViews(workspace);
  const view = drawnViews[0] ?? null;
  const admitted = view === null ? null : selectAdmitted(workspace, view.id);
  // Milestone 4 PR A: the open's projection set, fixed for the open (`attributes/projection.ts`): what the canvas's decode expects of every batch.
  const projection = useMemo(() => (admitted === null ? null : projectionFor(admitted.describe)), [admitted]);
  // The projected columns with their Arrow types: the Colour by chooser's candidates, before `renderer/style-ts` admits or refuses each as a key.
  const colourColumns = useMemo(
    () => (admitted === null || projection === null ? [] : admitted.describe.schema.filter((f) => projection.includes(f.name)).map((f) => ({ name: f.name, arrowType: f.arrow_type }))),
    [admitted, projection]
  );
  // The columns of the admitted dataset that are read under another name (`attributes/fileName.ts`), from its own `describe`: the Feature tab, the Table, the `@` list and the Colour by list draw the file's own name beside each.
  const fileNames = useMemo(() => (admitted === null ? null : fileNamesOf(admitted.describe)), [admitted]);
  // The dataset whose batches the canvas has kept without attributes (`limits.ts`'s ceiling), for the status item; a new open is a new dataset, so it clears itself.
  const [attributesNotHeld, setAttributesNotHeld] = useState<string | null>(null);
  // NEXT-CUT.md (style-panel cut) P3: App-owned, ephemeral live state (ADR-022's consequences -- no undo; binding note 4;
  // a committed edit is also recorded in the session history, below), starting at exactly today's fixed rendering (`DEFAULT_STYLE_STATE`'s own doc comment has
  // the hex/opacity math against `buildLayers.ts`'s pre-P2 constant). It is the view's `style`, and
  // `StylePanel`'s `onChange` (`handleStyleChange` below) dispatches one `style.set` per changed property.
  const style = view === null ? DEFAULT_STYLE_STATE : view.style;
  // B2 piece 1b (B2-1B-RECORDING-PREREGISTRATION.md section 2.5): a committed filter or style edit is recorded in the kernel's
  // session history after it is applied (ADR-022 Amendment 1). The queue sends one step at a time, in commit order, and the
  // canvas never waits for it. A step that was not recorded shows `recordNotice`, for the dataset it was recorded on, until the
  // dataset changes, and is logged too: neither is silent. `lastCommittedStyle` is the baseline `styleTransitions` diffs from.
  const [conditions, dispatchConditions] = useReducer(conditionsReducer, initialConditionsState);
  // After a reopen over a changed file, the filter and the colours the user has not yet set (`project/unanswered.ts`). Only a step the kernel recorded ends a part: a
  // refused or unsent one leaves it. The state holds its dataset, so any other open hides it.
  const [unanswered, setUnanswered] = useState<Unanswered | null>(null);
  const [stepQueue] = useState(() =>
    createStepQueue({
      send: async (dataset, intent) => {
        await recordStep(dataset, intent);
        setUnanswered((state) => afterRecorded(state, dataset, intent));
      },
      report: (report) => {
        const text = stepNoticeText(report);
        const why = report.kind === "not-confirmed" ? refusalForLog(report.error) : `waiting=${report.waiting}`;
        logSessionEvent(`step-record-${report.kind}`, `${report.intent.action}: ${why}`);
        const target = viewTargetNow();
        if (target !== null) {
          dispatchConditions({
            type: "replaceBatch",
            route: "record-notice",
            code: `step-record-${report.kind}`,
            target,
            generation: report.dataset,
            displays: [{ kind: "text", text }],
          });
        }
      },
    })
  );
  const lastCommittedStyle = useRef<StyleState>(DEFAULT_STYLE_STATE);
  // B2 piece 1c (B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md section 2.8): the one save. The bar's `/save` and App's own control both call
  // `handleSaveProject`; the saver (`project/saveProject.ts`) asks for the folder at an open's first save and sends it once. Its notices
  // are for the dataset they were made on and end with it, as `recordNotice` does.
  /** The project identity this window holds and the open it is for (Amendment 54 item 5 (f)), from `SaveProjectResponse.project` and `opened.project`. */
  const heldProjectRef = useRef<{ dataset: string; project: string } | null>(null);
  /** The open a reopen returned, while the recovery offer for that project's record stands (`project/RecoveryOffer.tsx`); it shows only while that open is the one on the map.
   * A second reader: the status bar's sentence for a failed first load, which says "open this project again" only when the open on the map is this one (`heldProjectRef` is not used: a save also sets it). */
  const [projectOffer, setProjectOffer] = useState<string | null>(null);
  /** Whether `AdmissionPanel`, and whether the start offer (`projectDataset === null`), has an open in flight; the project's offer does not enable Recover while either has. */
  const [panelOpenInFlight, setPanelOpenInFlight] = useState(false);
  const [startOfferOpenInFlight, setStartOfferOpenInFlight] = useState(false);
  /** A reopen's saved view (O-17), held for its open's `[admitted]` effect, which writes it to the canvas once. */
  const reopenViewRef = useRef<{ dataset: string; view: { centre: [number, number]; zoom: number } } | null>(null);
  /** The one-shot slot of the DEV-only `e2eSaveProjectToFolder` hook (`e2e-test-surface.ts`): a folder it supplies for the save it starts. Always `null` in a plain build. */
  const e2eSaveFolderRef = useRef<string | null>(null);
  const [projectSaver] = useState(() =>
    createProjectSaver({
      // In an instrumented build only, a folder in the hook's slot is the picker's answer, taken once. Otherwise this is `pickProjectFolder`, as in every other build.
      pickFolder: () => {
        const supplied = isInstrumentedBuild() ? e2eSaveFolderRef.current : null;
        if (supplied === null) return pickProjectFolder();
        e2eSaveFolderRef.current = null;
        return Promise.resolve(supplied);
      },
      save: async (dataset, folder, workspace) => {
        const response = await saveProject(dataset, folder, workspace);
        heldProjectRef.current = { dataset, project: response.project };
        return response;
      },
      saved: (dataset, values) => dispatch({ type: "view.saved", resource: dataset, values }),
    })
  );
  const activeFilter = view === null ? null : view.filter;
  // Milestone 2, phase B (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md sections 2.2 and 2.3): the view's tool, mode, selection and
  // inspection, read through the readers that give the defaults.
  const tool = view === null ? DEFAULT_TOOL : viewTool(view);
  const mode = view === null ? DEFAULT_SELECTION_MODE : viewSelectionMode(view);
  const selection = view === null ? NO_MEMBERS : viewSelection(view);
  const inspected = view === null ? null : viewInspected(view);
  const pinned = view !== null && viewPinned(view);
  const notice = view === null ? null : viewSelectionNotice(view);
  /** The conditions of the open on the map for this view (milestone 5 section 2.3): the strip shows the top, and Problems lists every one. */
  const visibleConditions = visibleFor(conditions, { view: view === null ? null : view.id, resource: admitted === null ? null : admitted.dataset });
  const attention = attentionOf(visibleConditions);
  /** Dismiss, as the strip's and Problems' buttons both call it: recorded where the action applies, then the store ends the condition (it never reaches the kernel). */
  const dismissCondition = (condition: Condition): void => {
    recordNamed("gui-action", condition.reason.route === "viewport-refusal" ? "canvas.dismissViewportRefusal" : "canvas.dismissCanvasRefusal");
    dispatchConditions({ type: "dismiss", id: condition.id });
  };
  // `highlightLayers` caches on the Set's identity, and the reducer keeps the same Map while the selection is unchanged, so the Set
  // is rebuilt only when the selection is. The canvas's effect is keyed on `selected` and `inspected`, not on this wrapper.
  const selectedIds = useMemo(() => new Set(selection.keys()), [selection]);
  const inspectedId = inspected === null ? null : inspected.pick.id;
  const highlight = useMemo(() => ({ selected: selectedIds, inspected: inspectedId }), [selectedIds, inspectedId]);
  /** The view's id, readable from the stable callbacks below (`commitActiveFilter`, the effect cleanups). */
  const viewIdRef = useRef<ViewId | null>(null);
  viewIdRef.current = view === null ? null : view.id;
  /** The target of a condition about the view as of now, or `null` while no view is drawn (nothing is raised then). */
  function viewTargetNow(): ConditionTarget | null {
    const id = viewIdRef.current;
    return id === null ? null : { kind: "view", view: id };
  }
  /** The workspace as of the latest render, for the export's scope check, which runs from the dialog or a dev hook and not from a render. */
  const workspaceRef = useRef(workspace);
  workspaceRef.current = workspace;
  const [hover, setHover] = useState<HoverReadout>(null);
  /** What the last click was, for the Feature tab's last-click line; reset by a new open. */
  const [lastClick, setLastClick] = useState<LastClick | null>(null);
  /** The selected and inspected ids the canvas drew, tagged with the resource whose canvas reported them: the canvas is keyed on
   * the handle, so a set from another resource's canvas is read as empty (a rebind clears it). */
  const [drawnState, setDrawnState] = useState<{ resource: string; ids: ReadonlySet<bigint> } | null>(null);
  const drawnIds = drawnState !== null && admitted !== null && drawnState.resource === admitted.dataset ? drawnState.ids : NO_IDS;
  /** The view box the Feature tab's counts and the Export panel's Current view are made against (a ref with a listener set: a pan renders nothing here). */
  const [viewBox] = useState(createViewBoxStore);
  /**
   * **Brief A boundary 4 (P3b §2a): this dataset's session ended because its source changed, or its watch lost coverage.**
   * `null` until it does. Set once, by `handleSessionEnded`, from whichever of the four routes
   * (baseline terminal, tile terminal, untiled first-look terminal, either arm's pre-check refusal)
   * gets there first.
   *
   * **Not dismissible and cleared only by a successful reopen** -- §7 declares no timeout.
   * **N8 correction (2026-09-22):** App-owned, NOT part of `<WorkingCanvas key={admitted.dataset}>`
   * below -- an earlier version of this comment claimed that subtree's remount "takes this state
   * with it", refuted live (Part N run 1, N8). The actual clear is `handleAdmitted`'s own
   * `admitAndResetStaleUiState` call below.
   */
  const [sessionEnded, setSessionEnded] = useState<FormattedRefusal | null>(null);
  /** The same fact, readable synchronously, with the reason the session ended (`null` while it is live). `onHover` fires from deck.gl's own render path and must
   * be able to refuse a pick in the tick the session ended, before React has re-rendered anything --
   * the identical "ref mirrors state" discipline `WorkingCanvas.tsx`'s own `onHoverRef` uses. */
  const sessionEndedRef = useRef<SessionEndReason | null>(null);
  /** N8 fix: the CURRENT admitted generation, written by `handleAdmitted` -- `endSessionForDataset`
   * compares a late callback's own captured `forDataset` against this ref to spot a stale one. */
  const admittedDatasetRef = useRef<string | null>(null);
  /** `engine/SOURCE-WATCHER-PREREGISTRATION.md` §2d (D5; round 18 item 2): the current open's
   * kernel-minted session reference, written by `handleAdmitted` beside `admittedDatasetRef`. The
   * `dataset_session_ended` listener compares an event's `session` against this ref and drops a
   * mismatch -- never logging the reference either way (round 21 item 1, rider (b)). */
  const admittedSessionRef = useRef<string | null>(null);
  // Rider 1 (DECISIONS-PENDING.md entry 0, option (a)): the persistent status indicator, tracked
  // independently of `canvasRefusal` -- see `nextResidencyStatus`'s own doc comment for why
  // dismissing the banner must never touch this.
  const [residencyStatus, setResidencyStatus] = useState<ResidencyStatus | null>(null);
  // NEXT-CUT.md (filter-panel cut) design section: "App owns `activeFilter` (state for render + ref
  // for issue sites)." `activeFilter` is the render-facing value (the view's `filter`, read above);
  // `activeFilterRef` is read by the issue sites that carry the ref's filter: the first look (both arms), a Recover's query for a project's record (`handleRecovered`), the baseline arm's debounced pan or zoom,
  // `applyFilter`'s refusal-recovery re-issue (also the dev-only `queryWithFilter` hooks') and Colour by's refill (both arms). The own request of an Apply, a Clear or a card
  // change carries its new filter, which reaches the ref (`commitFilterChange`) when that request is issued. The candidate session's tile requests, the fit-view plan's among
  // them, carry the session's own `currentFilter`, which `reissueUnrestricted` sets from its filter argument. The Table tab's first scope and Colour by's wait for it read the
  // view's filter (`activeFilter`). The ref's writers are four: `commitFilterChange`, `handleAdmitted` (null), `handleReopened` (the saved filter, before any request carries it) and `handleRecovered` (a recovered filter, before any request carries it) --
  // the same split `canvasRef`/nothing-else already has no analogue for, but `onHoverRef` et al. in
  // `WorkingCanvas.tsx` establish the identical "ref mirrors state, read inside a callback body" pattern
  // this file borrows.
  const activeFilterRef = useRef<Filter | null>(null);
  /** SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md §2.1, and, for a Recover's mark, the recovery offer's Amendment 85 item 2: the filter that a reopen's admission (`handleReopened`, origin "project") or a Recover (`handleRecovered`, origin "recovery")
   * left in `activeFilterRef` for this dataset, until a map request carrying it is issued (an untiled request's outcome, or a tile request the candidate session reports, `endMarkIssued`), a filter change commits or another open is admitted (`handleAdmitted`). UI state of App alone: not in the workspace, not saved, no step.
   * The ref is read by the issue seams, the state by the panel (`notAppliedToMap`, and `notAppliedOrigin` for the words of its line). */
  const [notAppliedMark, setNotAppliedMark] = useState<NotAppliedMark | null>(null);
  const notAppliedMarkRef = useRef<NotAppliedMark | null>(null);
  const writeMark = useCallback((next: NotAppliedMark | null): void => {
    notAppliedMarkRef.current = next;
    setNotAppliedMark(next);
  }, []);
  /** An issued outcome of a request carrying `filter` for `dataset` ends the mark, when `filter` is the marked object (`===`) and `dataset` is the mark's. Its callers are the untiled requests' outcomes (`reissue`, the baseline's `issueViewportQuery`) and, for the candidate arm's tile requests, the session's `onTileRequestIssued`. */
  const endMarkIssued = useCallback((filter: Filter | null, dataset: string): void => {
    const mark = notAppliedMarkRef.current;
    if (mark !== null && mark.filter === filter && mark.dataset === dataset) writeMark(null);
  }, [writeMark]);
  // "a new `lastViewportBboxRef` written by onViewportChanged (null until first settled view)" --
  // Apply's own re-issue target (design section (b)): the current viewport, not just the last one a
  // debounced query happened to fire for.
  const lastViewportBboxRef = useRef<Bbox | null>(null);
  const canvasRef = useRef<WorkingCanvasHandle>(null);
  /** The zoom the canvas holds, for the status bar's scale item (`layout/regionParts.tsx`); `null` before the canvas's first camera write. */
  const readZoom = useCallback(() => canvasRef.current?.currentView?.()?.zoom ?? null, []);
  /** Milestone 4 PR C (section 2.4): the table's first scope for this open (`table/tableSource.ts`), one per admitted dataset; the ref is for the export handler, which cancels its stream. */
  const [tableSource, setTableSource] = useState<TableSource | null>(null);
  const tableSourceRef = useRef<TableSource | null>(null);
  /** Whether the Table tab is shown (Activity open, this tab selected), reported by the layout. */
  const [tableShown, setTableShown] = useState(false);
  /** The command bar's `/open` and `/export` reach the Layers panel and the Export panel through these handles (SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md section 2.7). */
  const admissionRef = useRef<AdmissionPanelHandle>(null);
  const publishRef = useRef<PublishPanelHandle>(null);
  const managerRef = useRef<ViewportStreamManager | null>(null);
  /** P5f complex-gate should-fix 3: set ONLY inside the `[admitted]` effect's candidate-arm branch
   * (`null` for baseline, and reset to `null` in every cleanup) -- the Cancel JSX handler below reads
   * this to decide which arm's own cancel path to take: baseline calls
   * `managerRef.current?.cancelStream(handle)` as it always has; candidate now reads `candidateSessionRef`
   * (below) for the actual call, this ref serving only as that branch's own discriminator (and every
   * other pre-existing E2E-hook reader of `TileViewportStreamManager` state directly, e.g.
   * `queuedCount`/`gridFrame`, unaffected by Item A).
   *
   * **Superseded by Item A (residency-debt cut 1b, decisions 32a/33b):** this comment used to read
   * "candidate calls `session.manager.stop()` ... Never the whole `CandidateArmSession`, deliberately"
   * -- true when Cancel meant a PERMANENT kill (`stop()`'s own "refuses every future `onCameraChange`"
   * contract), reachable from the manager alone. 32a repoints Cancel to the scoped relief instead,
   * which also needs to re-sync scan liveness and emit the post-relief status -- neither of which the
   * manager alone can do -- so `candidateSessionRef` (below) now exists specifically for that call;
   * this ref is kept only as the "is a candidate-arm session open" discriminator the JSX handler and
   * every E2E hook already read it for. */
  const candidateManagerRef = useRef<TileViewportStreamManager | null>(null);
  /** Item A (residency-debt cut 1b, decisions 32a/33b): the FULL `CandidateArmSession`, unlike
   * `candidateManagerRef` above -- Cancel's own scoped-relief path (`relinquishFill`) also re-syncs
   * scan liveness and emits the post-relief status, neither of which
   * `TileViewportStreamManager.relinquishOutstanding()` alone can do (that method has no notion of
   * `canvas`/`onResidencyStatusChange` at all -- see its own doc comment). Mirrors `candidateManagerRef`'s
   * own lifecycle exactly: set together at construction, cleared together in every cleanup path,
   * `null` for the baseline arm or while no dataset is open. */
  const candidateSessionRef = useRef<CandidateArmSession | null>(null);
  const viewportDebounceRef = useRef<Debounced<[Bbox, string | null]> | null>(null);
  // NEXT-CUT.md P4: App-owned (not FilterPanel-owned) precisely because indicator scope is "EVERY
  // in-flight viewport stream" (item 6), not filter-only -- an ordinary pan/zoom drives this too.
  const [scanState, setScanState] = useState<ScanState>({ kind: "idle" });
  /** P6 review, should-fix 1: a ref mirror of `scanState`, written SYNCHRONOUSLY by `commitScanState`
   * below -- the same `activeFilter`/`activeFilterRef` split this file already uses, for the same
   * reason. The Cancel JSX handler reads THIS, never the render-scope `scanState` closure, so which
   * stream gets cancelled is decided from the freshest possible state rather than whatever `scanState`
   * happened to be captured as when that particular render's closure was created. */
  const scanStateRef = useRef<ScanState>({ kind: "idle" });
  /** Writes BOTH `scanStateRef.current` (synchronously) and the `scanState` render state -- the one
   * function every `scanState` write in this component goes through (mirrors `commitActiveFilter`'s
   * own role for `activeFilter`). `useCallback([])`-stable for the same reason `commitActiveFilter`
   * is. */
  const commitScanState = useCallback((value: ScanState) => {
    scanStateRef.current = value;
    setScanState(value);
  }, []);
  /** Computes the next state from `scanStateRef.current` (always fresh -- see its own doc comment,
   * not from React's own `scanState` render value) and commits it via `commitScanState`.
   * `useCallback([commitScanState])`: `commitScanState` is itself `useCallback([])`-stable, so this
   * never actually changes identity across renders either. */
  const applyScanEvent = useCallback(
    (event: ScanEvent) => {
      commitScanState(nextScanState(scanStateRef.current, event));
    },
    [commitScanState]
  );
  /** Set inside the `[admitted]` effect below, to that effect's own `issueViewportQuery` closure --
   * `null` before a dataset is admitted (or after this effect's own cleanup runs). Exists so
   * `handleApplyFilter` (component-body level, below) can reach the SAME reporting wrapper the
   * effect's initial load and debounced pan/zoom already issue every query through, without itself
   * needing to be defined inside the effect (which reruns per `admitted`, while `handleApplyFilter`
   * -- passed to `FilterPanel` as a prop -- has no reason to change identity that often).
   * `options` (colour-by-refill-keeps-the-view): `{ keepCamera: true }` asks that the camera stay where it stands across the clear this issue makes; the candidate binding passes it to
   * `reissueUnrestricted`, the baseline binding ignores it (it resets no fit on this path). Only the Colour-by effect passes it; an Apply, a Clear and the open pass nothing. */
  const issueQueryRef = useRef<
    ((bbox: Bbox | null, bboxCrs: string | null, filter: Filter | null, options?: { keepCamera: true }) => Promise<RequestOutcome>) | null
  >(null);

  /** Writes `activeFilterRef.current` (synchronously), dispatches `transition` on the view and records the filter -- the one
   * function every successful filter change's commit goes through, an Apply's (`commitActiveFilter`) and a card change's (`filter.clauses.set`, milestone 3 section 2.5, Amendment 3 item 4).
   * A dataset-change reset writes the ref in `handleAdmitted` and the view's filter in the workspace's `resource.admitted`, and records nothing. It also ends the not-applied mark (`notAppliedMark`), a reopen's or a Recover's.
   * It is also where the filter is recorded (section 2.5): after an issued outcome, never before it, as one `filter.apply` step holding the combined filter and no clause.
   * `useCallback([stepQueue])`: `dispatch` is React's own identity-stable function, the view's id is read from
   * `viewIdRef` and `stepQueue` is created once, so this never needs to change either -- see `handleAdmitted`'s
   * own doc comment for why that stability matters. */
  const commitFilterChange = useCallback(
    (filter: Filter | null, transition: ViewTransition) => {
      activeFilterRef.current = filter;
      writeMark(null);
      const viewId = viewIdRef.current;
      if (viewId !== null) dispatch({ type: "view.transition", view: viewId, transition });
      const dataset = admittedDatasetRef.current;
      if (dataset !== null) stepQueue.enqueue(dataset, { action: "filter.apply", params: { filter } });
    },
    [stepQueue, writeMark]
  );
  const commitActiveFilter = useCallback(
    (filter: Filter | null) => commitFilterChange(filter, { action: "filter.apply", params: { filter } }),
    [commitFilterChange]
  );
  /** A bar or card change is pending (milestone 3 section 2.5, OPEN-2): the ref for the handler, the state for the controls. */
  const clausePendingRef = useRef(false);
  const [clausePending, setClausePending] = useState(false);
  // `activeFilter` (the render value) is read below, in the JSX, passed to `FilterPanel` -- P3
  // (this piece) is what finally consumes the value P2 only ever wrote (see that piece's own
  // now-removed placeholder comment in git history).

  /**
   * The one call behind `FilterPanel`'s `onApply` (`handleApplyFilter`, below) and a card or bar change (`changeClauses`), each passing its own `commit`. NOT the same function object the dev-only `queryWithFilter`
   * E2E hook calls -- this callback and each hook (candidate-arm, baseline-arm) are three SEPARATE
   * `applyFilter(...)` calls, each building its own `ApplyFilterDeps` (this one below;
   * the hooks' own, this file, `registerE2eHook("queryWithFilter", ...)`) -- but all three route
   * through the identical `applyFilter` seam (NEXT-CUT.md filter-panel cut, deviation-3 retrofit:
   * "hook and panel drive the identical seam"), and, as of the N8 residual correction round 1,
   * `applyFilterWith`'s own `requestViewport` here and the candidate arm's dev-only `queryWithFilter`
   * hook's `requestViewport` each carry the same admitted-generation guard. The baseline arm's own dev
   * `queryWithFilter` hook needs none: its `requestViewport` is bound to THIS effect's own
   * `issueViewportQuery` (below), whose `manager.requestViewport` already returns `{kind: "stopped"}`
   * once `manager.stop()` has run, and whose own `.then` carries the identical guard.
   * `requestViewport` here reaches into `issueQueryRef.current` -- set by the `[admitted]`
   * effect below -- rather than closing over `managerRef.current` directly, so that every query this
   * function issues (including the refusal-recovery re-issue `applyFilter` performs internally) also
   * feeds the scan-liveness machine and the rider-1 `"query-issued"` clear exactly like the initial
   * load and the debounced pan/zoom already do -- one reporting wrapper, one seam, never a second
   * parallel path that would silently miss those two side effects for Apply-issued queries alone.
   * `useCallback([])`: it reads only refs and its own arguments, so it never changes.
   */
  const applyFilterWith = useCallback(
    (filter: Filter | null, commit: (filter: Filter | null) => void): Promise<ApplyFilterOutcome> => {
      // N8 residual correction: captured at issue time, the same "which generation was this FOR"
      // key `reportViewportOutcome`'s `forDataset`/`issueViewportQuery`'s `forThisEffect` already
      // use -- a completion arriving after a later admission must not commit A's filter/fit onto B.
      const forThisApply = admittedDatasetRef.current;
      return applyFilter(filter, {
        // N8 residual correction round 1: guards the WHOLE issue seam this deps field is -- both
        // `applyFilter`'s primary attempt and its throttled single retry (`requestViewportWithSingleRetry`,
        // this file, above), AND the refusal-recovery re-issue and ITS retry (`applyFilter`'s own
        // `catch` block, same helper) -- every one of those four calls funnels through this one
        // closure, so keying it here is sufficient without a second guard at each call site.
        requestViewport: (bbox, f) => {
          if (forThisApply !== admittedDatasetRef.current) return Promise.resolve({ kind: "stopped" });
          const issue = issueQueryRef.current;
          if (!issue) {
            return Promise.resolve({ kind: "stopped" });
          }
          return issue(bbox, null, f);
        },
        cancelPendingDebounce: () => viewportDebounceRef.current?.cancel(),
        getLastViewportBbox: () => lastViewportBboxRef.current,
        getActiveFilter: () => activeFilterRef.current,
        commitActiveFilter: (f) => {
          if (forThisApply !== admittedDatasetRef.current) return;
          commit(f);
        },
        // Human-approved design revision, 2026-08-15 walkthrough Part E E5 -- see `applyFilter`'s own
        // doc comment and `WorkingCanvasHandle.resetFitForNewGeneration`'s own doc comment.
        resetFitForNewGeneration: () => {
          if (forThisApply !== admittedDatasetRef.current) return;
          canvasRef.current?.resetFitForNewGeneration();
        },
      });
    },
    []
  );
  /** `FilterPanel`'s `onApply`: `applyFilterWith` committing `filter.apply` (milestone 3 section 2.5). A card change is the same call with its own commit (`changeClauses`). */
  const handleApplyFilter = useCallback(
    (filter: Filter | null): Promise<ApplyFilterOutcome> => applyFilterWith(filter, commitActiveFilter),
    [applyFilterWith, commitActiveFilter]
  );

  /**
   * The single admission callback `AdmissionPanel` calls on every successful `open_dataset` --
   * first open and every reopen alike. Clears every piece of UI state a *previous* dataset could
   * have left behind before adopting the new one, so a refusal or hover reading from dataset N
   * never survives into dataset N+1's UI (D4, custodian forensic run: the stale banner from one
   * ceiling refusal read as identical across every later step because nothing here ever reset it).
   * The actual sequencing is `admitAndResetStaleUiState` below, kept as a plain function over
   * explicit setter parameters (no closure over this component's hooks) specifically so
   * `App.test.ts` can assert it without rendering `<App />` -- `WorkingCanvas`'s real `Deck`
   * construction needs a WebGL context jsdom does not provide, so this indirection is what keeps
   * the reset sequencing itself testable without a DOM/WebGL harness this repo does not carry.
   *
   * `useCallback([commitScanState])`: every other setter closed over here is React's own identity-stable
   * `useState` setter or `dispatch`, and `commitScanState` is itself `useCallback([])`-stable (its own doc
   * comment above) -- so in practice this callback still never actually changes across renders, for the
   * same reason it never needed to before this piece added its own dependency: without stability here, a
   * plain function literal gets a new identity every `App` render, which flows into `AdmissionPanel`'s `onAdmitted` prop, its
   * `admitPath` (`useCallback([onAdmitted])`), and the `useEffect([admitPath])` that (un)registers the
   * `openPath` E2E hook -- unregistering and re-registering that hook on every render, for no reason.
   */
  const handleAdmitted = useCallback(
    (next: Admitted): void => {
      // N8 fix: written FIRST, synchronously -- see `admittedDatasetRef`'s own doc comment above.
      admittedDatasetRef.current = next.dataset;
      // §2d (D5): the session reference for this same open, written beside it.
      admittedSessionRef.current = next.session;
      writeMark(null);
      // The new canvas has reported no view box yet, and the last click named the old dataset.
      viewBox.set(null);
      setLastClick(null);
      // The workspace's `resource.admitted` ends Colour by on every later open (`workspaceState.ts`'s `admit`); the baseline `handleStyleCommit`
      // diffs from ends it too, so that the next commit records only what it changes. No step is recorded for the open.
      if (lastCommittedStyle.current.fillMatch !== null) lastCommittedStyle.current = { ...lastCommittedStyle.current, fillMatch: null };
      admitAndResetStaleUiState(next, {
        // The condition store ends these with the open (`opened`, in `setAdmitted` below): the two states are the store's now.
        setCanvasRefusal: () => undefined,
        setViewportRefusal: () => undefined,
        setHover,
        setResidencyStatus,
        setActiveFilter: (value) => {
          activeFilterRef.current = value;
        },
        setLastViewportBbox: (value) => {
          lastViewportBboxRef.current = value;
        },
        setScanState: commitScanState,
        setSessionEnded: (value) => {
          sessionEndedRef.current = value === null ? null : sessionEndReasonOf(value.code);
          setSessionEnded(value);
        },
        setAdmitted: (value) => {
          dispatch({ type: "resource.admitted", admitted: value });
          dispatchConditions({ type: "opened", resource: value.dataset });
        },
      });
    },
    // `commitScanState` is `useCallback([])`-stable (see its own doc comment above), so this dependency never
    // actually changes across renders -- `handleAdmitted` stays as identity-stable as it was before this piece,
    // for the same reason its own doc comment already states (`AdmissionPanel`'s `admitPath`/E2E-hook
    // `useEffect` chain). `viewBox` is a `useState` initialiser's value, so it is as stable.
    [commitScanState, viewBox, writeMark]
  );

  /**
   * B2 piece 1c (O-15; Amendment 54 item 5 (h), (i)): a reopen's admission, beside `handleAdmitted`, which runs first as for any open. In the
   * same turn the saved clauses and filter (O-16) and the style (O-18, W-STYLE) go through the reducer's own transitions, from the view as the
   * admission leaves it, so the first look runs under the saved filter, which is marked (`notAppliedMark`, origin "project") until a map request carrying it is issued, a filter change commits or another open is admitted. The saved view is held for the `[admitted]` effect (O-17), the saver
   * adopts the open (O-11), the identity is held (item 5 (f)), and the places are shown. No step is recorded for any of it, as none is for an open.
   * When the file holds clauses, the filter is the one they combine to, as the reducer derives it; with none, the saved filter is applied.
   */
  const handleReopened = useCallback(
    (next: Admitted, reopened: Reopened): void => {
      const before = workspaceRef.current;
      const prior = before.drawOrder[0] === undefined ? undefined : before.views[before.drawOrder[0]];
      const viewId: ViewId = prior === undefined ? `view-${before.nextViewNumber}` : prior.id;
      const applied = reopenApply(reopened, projectionFor(next.describe) ?? []);
      handleAdmitted(next);
      let number = prior === undefined ? 1 : viewNextClauseNumber(prior);
      const clauses: FilterClause[] = reopened.workspace.clauses.map((clause): FilterClause => ({ id: `clause-${number++}`, text: clause.text, enabled: clause.enabled }));
      const transitions: ViewTransition[] = [];
      if (clauses.length > 0) {
        activeFilterRef.current = combineClauses(clauses);
        transitions.push({ action: "filter.clauses.set", params: { clauses, step: { kind: "add", clause: clauses[clauses.length - 1].id } } });
      } else if (reopened.workspace.filter !== null) {
        activeFilterRef.current = reopened.workspace.filter;
        transitions.push({ action: "filter.apply", params: { filter: reopened.workspace.filter } });
      }
      if (activeFilterRef.current !== null) writeMark({ dataset: next.dataset, filter: activeFilterRef.current, origin: "project" });
      transitions.push(...styleTransitions(prior === undefined ? DEFAULT_STYLE_STATE : { ...prior.style, fillMatch: null }, applied.style));
      for (const transition of transitions) dispatch({ type: "view.transition", view: viewId, transition });
      // The baseline is the project's values as applied, built here: the dispatches above are not yet in `workspaceRef`. A filter without cards is one card.
      const cards = clauses.length > 0 || reopened.workspace.filter === null ? clauses : [{ text: reopened.workspace.filter.predicate, enabled: true }];
      dispatch({ type: "view.saved", resource: next.dataset, values: { cards: cards.map(({ text, enabled }) => ({ text, enabled })), style: applied.style } });
      lastCommittedStyle.current = applied.style;
      setUnanswered(unansweredAtReopen(next.dataset, reopened.check));
      projectSaver.adopt(next.dataset);
      heldProjectRef.current = { dataset: next.dataset, project: reopened.project };
      reopenViewRef.current = applied.view === null ? null : { dataset: next.dataset, view: applied.view };
      applied.notices.forEach((text, ordinal) =>
        dispatchConditions({ type: "raise", route: "reopen-notice", code: "project.reopen_notice", ordinal, target: { kind: "resource" }, generation: next.dataset, display: { kind: "text", text } })
      );
      setProjectOffer(next.dataset);
    },
    [handleAdmitted, projectSaver, writeMark]
  );

  /**
   * The recovery offer's Recover (the recovery offer's preregistration, section 2.7): what a recover returns goes through the same transitions `handleReopened` uses, and **no step is recorded** for any of
   * it (the record already holds them). `next` is the open `recover_session` made, which `handleAdmitted` adopts as for any open and the first look then runs under the recovered filter; `null` is a
   * project's record, whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`); where they apply (the filter becomes the view's active filter as in the other arm, and its query is issued through `issueQueryRef` and reported by `reportViewportOutcome`, the route the open's first look takes, so a refused filter stands as the `viewport-refusal` condition; nothing is recorded. Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, a reply the kernel gave after binding the project's record to that project's open is dropped, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued). In both arms each filter step also writes the not-applied mark (`notAppliedMark`, origin "recovery") for its filter and the dataset the steps apply to, or ends it when the step's filter is null or no dataset is open; the mark ends as a reopen's does (a map request carrying that filter is issued, a filter change commits, another open is admitted), so a recovered filter whose request is refused is shown as not applied. The style goes as `styleTransitions` from the style the view has to the one
   * the steps give, and becomes the baseline the next committed edit diffs from. When the check names a difference, R-S4 is shown where the reopen's notices show, its components the check's `observed` words and then its
   * `admission` words, joined by a comma and a space.
   */
  const handleRecovered = useCallback(
    (next: Admitted | null, recovery: Recovery, fileName: string, askedFor: string | null): void => {
      if (next === null && askedFor !== admittedDatasetRef.current) return;
      const before = workspaceRef.current;
      const prior = before.drawOrder[0] === undefined ? undefined : before.views[before.drawOrder[0]];
      const viewId: ViewId = prior === undefined ? `view-${before.nextViewNumber}` : prior.id;
      const current = next === null ? prior?.style ?? DEFAULT_STYLE_STATE : prior === undefined ? DEFAULT_STYLE_STATE : { ...prior.style, fillMatch: null };
      const probe: ViewState = { ...(prior ?? { id: viewId, resource: next?.dataset ?? "", filter: null }), style: current };
      const target = recovery.steps.reduce((style, step) => (step.action === "style.set" ? applyViewTransition({ ...probe, style }, step as ViewTransition).style : style), current);
      if (next !== null) {
        handleAdmitted(next);
        // What a start's Recover brought back is in no project, so the view has no baseline until a save or another open. A project's Recover writes none.
        dispatch({ type: "view.saved", resource: next.dataset, values: null });
      }
      const resource = next === null ? admittedDatasetRef.current : next.dataset;
      const apply = (transition: ViewTransition) => dispatch({ type: "view.transition", view: viewId, transition });
      let filtered = false;
      for (const step of recovery.steps) {
        if (step.action !== "filter.apply") continue;
        const commit = (filter: Filter | null) => {
          activeFilterRef.current = filter;
          writeMark(filter === null || resource === null ? null : { dataset: resource, filter, origin: "recovery" });
          apply({ action: "filter.apply", params: { filter } });
        };
        commit(step.params.filter);
        filtered = true;
      }
      // A project's record has no first look to come: the recovered filter's query is issued here once, after the last filter step, as that look is, and its outcome reported as that look's is.
      const issue = issueQueryRef.current;
      if (next === null && filtered && resource !== null && issue !== null) reportViewportOutcome(issue(null, null, activeFilterRef.current), resource);
      for (const transition of styleTransitions(current, target)) apply(transition);
      lastCommittedStyle.current = target;
      const components = [...(recovery.check?.observed ?? []), ...(recovery.check?.admission ?? [])];
      if (components.length === 0 || resource === null) return;
      const text = CHANGED_TEXT.replace("{file}", () => fileName).replace("{components}", () => components.join(", "));
      dispatchConditions({ type: "raise", route: "reopen-notice", code: "project.reopen_notice", ordinal: 0, target: { kind: "resource" }, generation: resource, display: { kind: "text", text } });
    },
    [handleAdmitted, reportViewportOutcome, writeMark]
  );

  /** The identity this window holds for its current open, or `null` (S9's own-window place, Amendment 54 item 5 (f)). */
  const heldProject = useCallback((): string | null => {
    const held = heldProjectRef.current;
    return held !== null && held.dataset === admittedDatasetRef.current ? held.project : null;
  }, []);

  /**
   * **An export run** (Amendment 7 item 2): App acquires an operation consumer (`export-<n>`) on the resource when the panel reports the run, and releases it when
   * `ended` resolves, in the handler that decides the late-cancel statement. There is no other release, and none on unmount. `runs` holds the runs that stand.
   */
  const exportRunsRef = useRef(new Map<ExportConsumerId, ExportRun>());
  const exportSeqRef = useRef(0);
  /** The Jobs tab's mirror of `exportRunsRef` (milestone 5 section 2.4): the standing runs' ids and cancels, in the order they were reported. Written where the runs are, and nowhere else. */
  const [exportJobs, setExportJobs] = useState<readonly ExportJob[]>([]);
  /** The open waiting on a question, or a Discard. */
  const askRef = useRef<OpenAsk | null>(null);
  /** What stands at the question's place, or `null`: each has its own number, so that one that takes another's place is placed anew. `note` is S6. A Discard's question holds its entry's words. */
  const [asking, setAsking] = useState<{ id: number; kind: "changes" | "export" | "note" } | { id: number; kind: "discard"; words: DiscardWords } | null>(null);
  const askSeqRef = useRef(0);
  /** The one place an open holds (`openPlace.ts`): one open at a time. */
  const [openPlace] = useState(createOpenPlace);
  // S6 goes at the next press or key.
  useEffect(() => {
    if (asking?.kind !== "note") return;
    const gone = () => setAsking((now) => (now?.kind === "note" ? null : now));
    document.addEventListener("pointerdown", gone, true);
    document.addEventListener("keydown", gone, true);
    return () => {
      document.removeEventListener("pointerdown", gone, true);
      document.removeEventListener("keydown", gone, true);
    };
  }, [asking]);
  /**
   * The late-cancel statements' outcomes, one for each run decided to have one (an export the choice was made for that ended in a bundle), in the order they were decided. They stand until the next `confirmOpen` call or the next export report, and have no timer.
   * A run marked at an earlier choice that ends in a bundle while a later ask stands shows its statement, and an export report during that ask ends the statements shown before the next choice; that bundle needs the earlier cancel to land after the kernel's last cancel check, a window OpenDuringExportAsk.tsx's constants comment names as shorter than one request round trip.
   */
  const [lateCancel, setLateCancel] = useState<readonly FinishedOutcome[]>([]);

  const handleExportRunning = useCallback((report: ExportRunReport): void => {
    const resource = admittedDatasetRef.current;
    if (resource === null) return;
    tableSourceRef.current?.cancel(); // section 2.4 (e): the table's stream ends as the export's consumer is acquired
    const id: ExportConsumerId = `export-${++exportSeqRef.current}`;
    const run: ExportRun = { cancel: report.cancel, cancelChosen: false, end: null };
    exportRunsRef.current.set(id, run);
    setExportJobs((jobs) => [...jobs, { id, cancel: report.cancel }]);
    // A run reported while the ask stands belongs to the ask: if it ends before the choice it leaves `exportRunsRef`, and the choice would otherwise never see it.
    if (askRef.current !== null) askRef.current = { ...askRef.current, runs: [...askRef.current.runs, run] };
    setLateCancel([]);
    dispatch({ type: "consumer.acquired", resource, consumer: id });
    void report.ended.then((end) => {
      run.end = end;
      const finished = lateCancelOutcome(run.cancelChosen, end);
      if (finished !== null) setLateCancel((shown) => [...shown, finished]);
      exportRunsRef.current.delete(id);
      setExportJobs((jobs) => jobs.filter((job) => job.id !== id));
      dispatch({ type: "consumer.released", resource, consumer: id });
    });
  }, []);

  /**
   * Whether the open of `run` may go on, asked after every picker and before the open. An open is dropped while another holds the place or a cancelled one of its side has not settled, with the note S6 only when no question stands: beside a standing question, a Discard's too, nothing says that it was dropped. Else a standing question is answered no, its open dropped with no note (a Discard's then removes nothing), and this one asks
   * about changes that may not be saved, then about a running export, reading the view and the exports again after each answer, and takes the place.
   * Changes come first, since "go on" at the export's question cancels at the press. An answer about changes counts for the values read when the
   * question came up: after Open anyway the view is read again, and other unsaved changes are asked about again. A save that resolves or a session that ends leaves the question standing. Another client of the kernel is not asked. Not covered, AUTONOMY section 31: a change whose reply came so shortly before the answer that the page had not rendered it is not seen and is lost; after a Cancel the open can be admitted all the same
   * (from the kernel's last look at the cancel to the reply to `describe`), and an open the other side began by then can land over it unasked.
   */
  const confirmOpen = useCallback(
    async (run: OpenRun): Promise<boolean> => {
      setLateCancel([]);
      if (openPlace.blocks(run.side)) {
        if (askRef.current === null) setAsking({ id: ++askSeqRef.current, kind: "note" });
        return false;
      }
      askRef.current?.answer(false);
      askRef.current = null;
      setAsking(null);
      const marked = new Set<ExportRun>();
      const ask = (kind: "changes" | "export") =>
        new Promise<boolean>((answer) => {
          askRef.current = { run: run.token, kind, answer, runs: [...exportRunsRef.current.values()], marked };
          setAsking({ id: ++askSeqRef.current, kind });
        });
      let agreed: SavedView | null = null;
      for (;;) {
        const view = selectDrawnViews(workspaceRef.current)[0];
        const now = view === undefined ? null : savedViewOf(view);
        if (view !== undefined && now !== null && holdsUnsavedChanges(now, baselineOf(view)) && (agreed === null || holdsUnsavedChanges(now, agreed))) {
          if (!(await ask("changes"))) return false;
          agreed = now;
        } else if ([...exportRunsRef.current.values()].some((standing) => !marked.has(standing))) {
          if (!(await ask("export"))) return false;
        } else {
          openPlace.take(run);
          return true;
        }
      }
    },
    [openPlace]
  );
  const confirmPanelOpen = useCallback((token: string) => confirmOpen({ token, side: "panel" }), [confirmOpen]);
  const confirmListOpen = useCallback((token: string) => confirmOpen({ token, side: "list" }), [confirmOpen]);
  /** A Discard in the list whose own Recover asked: the question that stands for `run` is answered no, with no row. */
  const dropOpen = useCallback((run: string): void => {
    const ask = askRef.current;
    if (ask?.run !== run) return;
    askRef.current = null;
    setAsking(null);
    ask.answer(false);
  }, []);

  /**
   * A Discard's question, which a recovery list asks (`RecoveryOffer`). `ask` answers any standing question no and puts this one there, in the same click; `drop` answers a Discard's question of that list no. A question replaced or dropped writes no row. Another client of the kernel is not asked.
   * Not covered, AUTONOMY section 31: the new question's buttons are live at once, so a later press aimed from memory at a button of the question it replaced, or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard. Nor is a change of the window's or the panel's inner size, or Layers closed and opened again, while it stands: the block is then placed anew, clear of a Discard pressed by pointer as it is then and not of the point of the press, so if the list has moved too, a button can come under a resting pointer, in a window of any size.
   */
  const [discardQuestion] = useState<DiscardQuestion>(() => ({
    ask: (list, words) => {
      askRef.current?.answer(false);
      return new Promise<boolean>((answer) => {
        const id = ++askSeqRef.current;
        askRef.current = { kind: "discard", run: null, id, list, answer, runs: [], marked: new Set() };
        setAsking({ id, kind: "discard", words });
      });
    },
    drop: (list) => {
      const ask = askRef.current;
      if (ask?.kind !== "discard" || ask.list !== list) return;
      askRef.current = null;
      setAsking(null);
      ask.answer(false);
    },
  }));
  /** A choice at a Discard's question, by a handler of the question numbered `id` and of no other: one row, `recovery.discardAsked`. */
  function answerDiscard(id: number, discard: boolean): void {
    const ask = askRef.current;
    if (ask?.kind !== "discard" || ask.id !== id) return;
    askRef.current = null;
    setAsking(null);
    recordNamed("gui-action", "recovery.discardAsked");
    ask.answer(discard);
  }

  /** A choice at an open's question (a Discard's has its own handler, `answerDiscard`): one row, `dataset.openOverChanges` or `dataset.openDuringExport`. "Cancel the export and go on" marks the runs before it calls their `cancel()` once, and never reads the answer. */
  function answerOpenAsk(cancelAndGo: boolean): void {
    const ask = askRef.current;
    if (ask === null || ask.kind === "discard") return;
    askRef.current = null;
    setAsking(null);
    if (ask.kind === "changes") {
      recordNamed("gui-action", "dataset.openOverChanges");
      ask.answer(cancelAndGo);
      return;
    }
    recordNamed("gui-action", "dataset.openDuringExport");
    if (cancelAndGo) {
      // The ask's runs and the runs standing now. A run reported while the ask stands is added to the ask (handleExportRunning), so the runs standing add none; the union is kept and changes nothing.
      for (const run of new Set([...ask.runs, ...exportRunsRef.current.values()])) {
        run.cancelChosen = true;
        ask.marked.add(run);
        // A run that ended while the ask stood is decided at the choice; one that has not is decided when it ends.
        const finished = lateCancelOutcome(true, run.end);
        if (finished !== null) setLateCancel((shown) => [...shown, finished]);
        void run.cancel().catch(() => {});
      }
    }
    ask.answer(cancelAndGo);
  }

  // E2E TEST SURFACE (dev builds only, viewport-residency cut P1/P1b, RESIDENCY-PREREGISTRATION.md).
  // Registered ONCE, at the top level -- unlike `capturePixels`/`queryWithFilter` (dataset-scoped,
  // registered inside `WorkingCanvas`/the `[admitted]` effect), a driver legitimately wants the
  // instrument's enable/disable and step boundaries available BEFORE any dataset is admitted: the
  // M7 `open-drain` pre-step measures the very first `viewport_query` a dataset open issues, before
  // any `WorkingCanvas` has ever mounted. `residencyMarkInput` reaches `recordResidencyInput`
  // directly (no WorkingCanvas dependency).
  //
  // **`residencyArmFirstPixel`/`residencyDisarmFirstPixel` moved HERE from a WorkingCanvas-owned
  // effect (P1b, M7 fix, live-verified finding).** They now proxy to `canvasRef.current`'s own
  // `armFirstPixelRenderHook`/`disarmFirstPixelRenderHook` methods -- ALWAYS whichever `WorkingCanvas`
  // instance is CURRENTLY mounted (or none), never a closure captured at some earlier mount. `arm`
  // POLLS (bounded, 4s, 25ms interval) until a live `deck` exists on that instance: calling it BEFORE
  // any dataset is ever admitted (the `open-drain` pre-step's own case) previously either found no
  // hook registered at all (a truly cold session) or armed a STALE, about-to-unmount instance (a warm
  // re-attach to a session with a dataset already open) -- confirmed live, a smoke run's `open-drain`
  // row showed `armDisarmedCleanly: true` (something WAS armed) yet `firstPixelReason: "no-paint"`
  // despite batches genuinely arriving and rendering, because the arm target was the wrong instance.
  useEffect(() => {
    if (!isInstrumentedBuild()) return;
    registerE2eHook("residencyInstrumentSetEnabled", async (value: boolean) => {
      if (value) {
        enableResidencyInstrument();
      } else {
        disableResidencyInstrument();
      }
    });
    // M10 (P1b): the dev-surface readback half of `--control`'s off-ness assertion.
    registerE2eHook("residencyInstrumentIsEnabled", async () => isResidencyInstrumentEnabled());
    registerE2eHook("residencyBeginStep", async (stepId: string) => {
      beginResidencyStep(stepId);
    });
    // N4 (P1b, the G6 instrument): merges the pure step snapshot with the CURRENT resident
    // vertex/feature totals read off `WorkingCanvas` at the same moment (`getResidentCounts`) --
    // read-only. This hook is DEV-only, but `getResidentCounts` is not: the candidate session also calls it
    // (`candidateArmSession.ts`). `canvasRef.current`
    // is `null` whenever no dataset is admitted (e.g. a step measured before the first `openPath`
    // resolves), in which case `residentAtEndStep` is honestly `null`, never a fabricated zero.
    registerE2eHook("residencyEndStep", async () => {
      const result = endResidencyStep();
      if (!result) return null;
      return { ...result, residentAtEndStep: canvasRef.current?.getResidentCounts() ?? null };
    });
    registerE2eHook("residencyMarkInput", async () => {
      recordResidencyInput();
    });
    // **Brief A boundary 4, P3b: the counts-only read `e2e/source-changed.mjs` needs.**
    // Deliberately NOT `residencyEndStep` above: that one merges the same totals into the residency
    // MEASUREMENT instrument's step snapshot, which carries timing fields, and T10 records no
    // duration of any kind (ADR-018). This returns the totals and nothing else, computes nothing and
    // records nothing. `null` when no dataset is admitted, never a fabricated zero.
    // Its only caller, and why the property must be proven about the running app, are stated at its
    // own declaration in `e2e-test-surface.ts`. Custodian's decision, 2026-09-17 (recorded as class
    // 2 in `OWNER-INVALIDATION-PREREGISTRATION.md` §10 Amendment 5): §6 named an existing
    // counts-only hook and no such hook existed.
    registerE2eHook("residentCounts", async () => canvasRef.current?.getResidentCounts() ?? null);
    // M6 (P1b): driver-visible in-flight `viewport_query` count -- `waitForSettle` for a residency
    // trace step reads this alongside console quiescence (§4b's letter).
    registerE2eHook("residencyInFlightStreamCount", async () => getResidencyInFlightStreamCount());
    // Viewport-residency cut P5g (diagnosis piece): the candidate arm's own tile-queue depth --
    // `residencyInFlightStreamCount` above only ever counts a tile once its stream has truly minted
    // (`candidateArmSession.ts`'s `countTileStreamIssuedOnce`), never a tile still waiting behind
    // `MAX_IN_FLIGHT_TILE_STREAMS`'s cap. `candidateManagerRef.current` is `null` for the baseline
    // arm and while no candidate-arm session is open -- honestly `0`, never fabricated, matching
    // `residencyInFlightStreamCount`'s own disclosed-zero discipline.
    registerE2eHook("residencyQueuedTileCount", async () => candidateManagerRef.current?.queuedCount ?? 0);
    // P1d suggestion 10: driver-visible session-wide total of superseded-stream bytes dropped
    // (`residencyInstrument.ts`'s own `supersededBytesDropped` doc comment has the full mechanism).
    registerE2eHook("residencySupersededBytesDropped", async () => getResidencySupersededBytesDropped());
    // Re-review S5 (Amendment 21): the tile grid frame's own declared shape, at whatever point the
    // driver reads it -- `null` until `TileViewportStreamManager.establishGridFrame` has actually run
    // (baseline arm, or a candidate-arm session before its own untiled first look reaches its
    // terminal). `level` rides alongside `frame` rather than as a separate hook -- the two are only
    // ever meaningful together (`cellSizeForLevel`'s own contract). This is a READ of state the
    // product already derives and logs (`candidateArmSession.ts`'s own establishment log line); this
    // hook adds no new derivation of its own.
    registerE2eHook("residencyGridFrame", async () => {
      const manager = candidateManagerRef.current;
      if (!manager || !manager.gridFrame) return null;
      const { originX, originY, baseSpan } = manager.gridFrame;
      return { originX, originY, baseSpan, level: manager.activeLevel };
    });
    // M7/S7 fix: see this effect's own doc comment above.
    // P1d B5: `watchdogMs` is threaded through to `armFirstPixelRenderHook` unchanged -- the caller
    // (the driver) passes the step's own `settle.timeoutMs`, no longer a fixed 5000 baked in here.
    // The 4s poll bound below is a SEPARATE concern (waiting for a live `WorkingCanvas`/`deck` to
    // exist at all) and is not scaled by this fix.
    registerE2eHook("residencyArmFirstPixel", async (watchdogMs?: number) => {
      const deadlineMs = Date.now() + 4000;
      while (Date.now() < deadlineMs) {
        if (canvasRef.current?.armFirstPixelRenderHook(watchdogMs)) return;
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      // Gave up -- no WorkingCanvas/deck ever became available within the bound. An honest no-op,
      // matching this hook's own "a no-op ... while no WorkingCanvas is mounted" doc comment
      // (`e2e-test-surface.ts`) -- the caller's own `residencyEndStep` will report `firstPixelReason`
      // accordingly (never a fabricated stamp).
    });
    registerE2eHook("residencyDisarmFirstPixel", async () => canvasRef.current?.disarmFirstPixelRenderHook() ?? true);
    // Viewport-residency cut P3 ("THE ARM SWITCH"): registered at this same top level, not
    // dataset-scoped -- a driver legitimately wants to select the arm BEFORE any dataset is ever
    // admitted (the setter is refused once one is open, `residencyArm.ts`'s own contract).
    registerE2eHook("setResidencyArm", async (arm) => setResidencyArm(arm));
    registerE2eHook("getResidencyArm", async () => getResidencyArm());
    // Viewport-residency cut P7 (the tile-size sweep selector): same DEV-only, registered-at-top-level
    // (not dataset-scoped) discipline as the arm switch immediately above -- a driver selects the tile
    // grid level BEFORE any dataset is admitted (the setter is refused once one is open,
    // `residencyTileSizeLevel.ts`'s own contract, mirroring `residencyArm.ts`'s).
    registerE2eHook("setResidencyTileSizeLevel", async (level) => setResidencyTileSizeLevel(level));
    registerE2eHook("getResidencyTileSizeLevel", async () => getResidencyTileSizeLevel());
    return () => {
      unregisterE2eHook("residencyInstrumentSetEnabled");
      unregisterE2eHook("residencyInstrumentIsEnabled");
      unregisterE2eHook("residencyBeginStep");
      unregisterE2eHook("residencyEndStep");
      unregisterE2eHook("residencyMarkInput");
      unregisterE2eHook("residentCounts");
      unregisterE2eHook("residencyInFlightStreamCount");
      unregisterE2eHook("residencyQueuedTileCount");
      unregisterE2eHook("residencySupersededBytesDropped");
      unregisterE2eHook("residencyGridFrame");
      unregisterE2eHook("residencyArmFirstPixel");
      unregisterE2eHook("residencyDisarmFirstPixel");
      unregisterE2eHook("setResidencyArm");
      unregisterE2eHook("getResidencyArm");
      unregisterE2eHook("setResidencyTileSizeLevel");
      unregisterE2eHook("getResidencyTileSizeLevel");
    };
  }, []);

  // B2 piece 1c (B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md Amendment 14): the DEV-only hook that supplies the folder for E2E-SAVE's save
  // (`e2e-test-surface.ts` states what it may and may not do, and its only caller). It runs `handleSaveProject`, the save the control and the bar
  // call, which reads only refs, the saver and a setter, all stable for the component's life, so no render-scoped value is closed over here.
  useEffect(() => {
    if (!isInstrumentedBuild()) return;
    registerE2eHook("e2eSaveProjectToFolder", async (folder: string) => {
      e2eSaveFolderRef.current = folder;
      try {
        await handleSaveProject();
        return e2eSaveFolderRef.current === null ? "asked" : "not-asked";
      } finally {
        e2eSaveFolderRef.current = null;
      }
    });
    return () => unregisterE2eHook("e2eSaveProjectToFolder");
  }, []);

  // The DEV-only read of the applied workspace (`e2e-test-surface.ts`): the drawn view's filter text, clauses and style, and the canvas's held camera.
  useEffect(() => {
    if (!isInstrumentedBuild()) return;
    registerE2eHook("e2eReadWorkspace", async () => {
      const current = selectDrawnViews(workspaceRef.current)[0] ?? null;
      return {
        filter: current?.filter?.predicate ?? null,
        clauses: current === null ? [] : viewClauses(current).map(({ text, enabled }) => ({ text, enabled })),
        style: current?.style ?? null,
        view: canvasRef.current?.currentView?.() ?? null,
      };
    });
    return () => unregisterE2eHook("e2eReadWorkspace");
  }, []);

  /**
   * **P3b §2a(ii): the one binding both arms' `onSessionEnded` and both catches reach.** Writes the
   * ref synchronously (so a hover in this same tick is already refused) and then runs the exported
   * pure handler over React's own setters. `useCallback([])`: every setter it closes over is a React
   * identity-stable setter or a ref, so this never needs to change identity. N8 fix: `forDataset`
   * -- every call site below passes ITS OWN effect run's `admitted.dataset` (`endSessionForDataset`'s
   * own doc comment has the full account). */
  const endSession = useCallback((detail: string, forDataset: string) => {
    endSessionForDataset(detail, forDataset, {
      getCurrentDataset: () => admittedDatasetRef.current,
      isAlreadyEnded: () => sessionEndedRef.current !== null,
      setSessionEnded: (refusal, reason) => {
        sessionEndedRef.current = reason;
        setSessionEnded(refusal);
        dispatchConditions({ type: "raise", route: "session-ended", code: refusal.code, ordinal: null, target: { kind: "resource" }, generation: forDataset, display: { kind: "refusal", refusal } });
        // The workspace records that this resource's generation ended, and why (the first call wins, as above).
        dispatch({ type: "resource.generationEnded", resource: forDataset, reason });
      },
      setHover,
    });
  }, []);

  /** The table's first scope for this open (milestone 4 PR C, section 2.4 (b)): built with the open, disposed (its stream cancelled) when the dataset is replaced or closed. */
  useEffect(() => {
    if (!admitted) {
      tableSourceRef.current = null;
      setTableSource(null);
      return;
    }
    const dataset = admitted.dataset;
    const source = new TableSource({
      dataset,
      geometryColumn: admitted.describe.geometry.column,
      geometryEncoding: admitted.describe.geometry.encoding,
      projection,
      onSessionEnded: (detail) => endSession(detail, dataset), // bound to this generation
    });
    tableSourceRef.current = source;
    setTableSource(source);
    return () => {
      source.dispose();
      if (tableSourceRef.current === source) tableSourceRef.current = null;
    };
  }, [admitted, projection, endSession]);
  /** An export run holds a consumer of the dataset: the table issues nothing meanwhile (section 2.4 (e)). */
  const exportHeld = admitted !== null && (workspace.resources[admitted.dataset]?.consumers.some((consumer) => consumer.startsWith("export-")) ?? false);
  const residentIdsStreamedUnder = useCallback(
    (streamedUnder: (filter: Filter | null) => boolean): ReadonlySet<bigint> => canvasRef.current?.residentIdsStreamedUnder(streamedUnder) ?? NO_IDS,
    []
  );

  /**
   * **§2d's reason-keyed entry** (D5; round 18 item 2): the `dataset_session_ended` event route,
   * once `routeDatasetSessionEndedEvent` (below) has confirmed the event names THIS open. Calls
   * whichever manager is live for `forDataset` -- the baseline manager's `notifySessionEnded` (new;
   * §2d), the candidate manager's `notifySessionEnded` (renamed from `notifySourceChanged`; its
   * route to `endCandidateSession`, clearing all tiles, is unchanged), or `endSession` directly when
   * no manager exists yet (e.g. an end delivered between `open_dataset` and the `[admitted]` effect's
   * own construction). Every one of these ends in the same `endSessionForDataset` guard and the same
   * `handleSessionEnded` latch, because all three routes funnel into `endSession` above.
   *
   * `useCallback([endSession])`: closes only over the two manager refs (identity-stable) and
   * `endSession` itself (already `useCallback([])`-stable).
   */
  const endSessionForReason = useCallback(
    (reason: EndReason, forDataset: string) => {
      dispatchSessionEndedToOwner(reason, forDataset, {
        baseline: managerRef.current,
        candidate: candidateManagerRef.current,
        endSessionDirectly: endSession,
      });
    },
    [endSession]
  );

  /**
   * **§2d: the listener.** Registered once, at mount -- `diagnostics/originSelfCheck.ts`'s own
   * `wireOriginSelfCheck` precedent for the pattern -- deliberately NOT inside the `[admitted]`
   * effect below: an end can in principle be emitted for an open this effect has not finished
   * constructing yet, and re-registering per dataset would also mean a listener leak on every
   * reopen if the teardown ever raced. Every payload is routed through the exported, pure
   * `routeDatasetSessionEndedEvent` (below) so the comparison/drop logic is directly unit-testable
   * without a DOM -- this package's own convention (`admitAndResetStaleUiState`'s doc comment).
   */
  useEffect(() => {
    let unlisten: (() => void) | null = null;
    let cancelled = false;
    listenDatasetSessionEnded((event) => {
      routeDatasetSessionEndedEvent(event, {
        admittedSession: admittedSessionRef.current,
        admittedDataset: admittedDatasetRef.current,
        dispatch: endSessionForReason,
        logUnknownSessionDrop: (line) => logSessionEvent("warn", line),
      });
    })
      .then((u) => {
        if (cancelled) {
          u();
          return;
        }
        unlisten = u;
      })
      .catch((e) => {
        // Reviewer S4 / advisory 5b (architect gate-1): logged so a failed registration is
        // visible, rather than silently leaving this session with no listener at all -- never a
        // payload (there is none at this point, only the registration's own error).
        logSessionEvent(
          "warn",
          `dataset_session_ended: listener registration failed: ${e instanceof Error ? e.message : String(e)}`
        );
      });
    return () => {
      cancelled = true;
      unlisten?.();
    };
  }, [endSessionForReason]);

  function reportViewportOutcome(promise: Promise<RequestOutcome>, forDataset: string) {
    promise.then(
      () => {
        // N8 correction round 1: a late arrival from a generation `App` has moved past must not
        // act for the LIVE generation -- the same drop-not-act-on guard `endSessionForDataset`
        // already applies to ending the session (its own doc comment has the full account). Since
        // milestone 5 this arm's only write is the condition store's `ownerClear`, which carries
        // `forDataset` as its generation (the rejected arm below carries the same guard).
        if (forDataset !== admittedDatasetRef.current) return;
        // **P3b, P3a architect note 6: a resolved outcome does not clear a standing session-ended
        // refusal.** Before this guard, any later resolved outcome cleared `viewportRefusal`
        // unconditionally -- so a pan after the latch silently wiped a source-change refusal off the
        // banner, and `requestViewport` itself RESOLVES with `{kind:"session-ended"}` rather than
        // rejecting, which made that the ordinary case rather than a rare one. The session-ended
        // block below is separate state and was never dismissible; this keeps the refusal that
        // named the code from disappearing beside it.
        if (sessionEndedRef.current) return;
        const target = viewTargetNow();
        if (target !== null) dispatchConditions({ type: "ownerClear", route: "viewport-refusal", target, generation: forDataset });
      },
      (e: unknown) => {
        if (e instanceof SkpCallError) {
          // N8 correction round 1: same drop-not-act-on guard as the resolved arm above -- a late
          // rejection from a superseded generation (e.g. after `manager.stop()` or a rejection
          // following `closeDataset(old)`) must not raise a condition for, or end, the LIVE session.
          if (forDataset !== admittedDatasetRef.current) return;
          // The pre-check route raises a viewport-refusal condition, except for a session-ended refusal: that one is only the session's own condition (milestone 5
          // section 2.2, C-A4), so the identical refusal is never in the list twice.
          const target = viewTargetNow();
          if (!isSessionEndedRefusal(e) && target !== null) {
            dispatchConditions({
              type: "raise",
              route: "viewport-refusal",
              code: e.skpError.code,
              ordinal: null,
              target,
              generation: forDataset,
              display: { kind: "refusal", refusal: formatRefusal(e.skpError) },
            });
          }
          // **P3b §2b: and, for this one code, additionally ends the session.** This is the catch
          // both arms' untiled issues land in -- baseline's `issueViewportQuery`, and the candidate
          // session's `reissueUnrestricted`, which rejects with the real `SkpCallError`
          // (`candidateArmSession.ts`, the `startCandidateArmSession` comment). Matched on `.skpError.code`, never on prose --
          // `isSessionEndedRefusal` (renamed §2d) now also matches a coverage-lost pre-check refusal.
          if (isSessionEndedRefusal(e)) endSession(refusalDetailOf(e), forDataset);
          return;
        }
        throw e; // an unexpected failure still reaches the ADR-010 rule 7 handlers
      }
    );
  }

  /**
   * **The close** (section 2.1(b)): each resource whose consumer set is empty and that is not yet closed is closed,
   * exactly once, and then `resource.closed` is written. Every admitted dataset stays open (and its DuckDB pool
   * resident) until explicitly closed; opening a second one must not leak the first (S1, architect review of the
   * filter-panel cut). Declared before the `[admitted]` effect so that, in a commit that replaces the dataset, the
   * old session is stopped (that effect's cleanup), then the old handle is closed, then the new one starts --
   * the order the closes had when they sat in that cleanup.
   */
  useEffect(() => {
    for (const resource of selectClosable(workspace)) {
      void closeDataset(resource).catch(() => {});
      dispatch({ type: "resource.closed", resource });
    }
  }, [workspace.resources]);

  useEffect(() => {
    if (!admitted) {
      managerRef.current = null;
      viewportDebounceRef.current = null;
      issueQueryRef.current = null;
      return;
    }
    // This effect run's consumer of the dataset, released in its cleanup. On a reopen `resource.admitted` has already
    // moved the view to the new resource, so this release changes nothing and the close above runs because of the
    // admission; the release covers a cleanup with no rebind, which phase A does not have (an unmount's dispatch is dropped).
    // The setup acquires the same consumer (Amendment 7 item 4): idempotent, so a view already present changes nothing,
    // and a run that follows such a release holds the resource again.
    const consumer = viewIdRef.current;
    if (consumer !== null) dispatch({ type: "consumer.acquired", resource: admitted.dataset, consumer });
    const releaseConsumer = () => {
      if (consumer !== null) dispatch({ type: "consumer.released", resource: admitted.dataset, consumer });
    };

    // Viewport-residency cut P3: bookkeeping only, for `setResidencyArm`'s own "refused while a
    // dataset is open" contract -- DEV-gated (the arm switch is a dev/E2E-only concern) and purely
    // additive. RELEASE-0.1 item 7 correction: `residency/residencyArm.ts` itself (the module, its
    // `currentArm` state, `getResidencyArm`) is now referenced unconditionally by the construction
    // branch below (the default-arm read), so it is NOT tree-shaken out of a production build any
    // more -- only THIS bookkeeping call (and the switch itself) stays dev-only, never the module as
    // a whole. `check:dist-clean`'s own identifier list is updated accordingly (item 7(3)).
    if (isInstrumentedBuild()) notifyResidencyArmDatasetOpened();
    // P7: same bookkeeping, same reason -- `setResidencyTileSizeLevel`'s own "refused while a
    // dataset is open" contract (`residencyTileSizeLevel.ts`'s own top doc comment).
    if (isInstrumentedBuild()) notifyResidencyTileSizeLevelDatasetOpened();

    // Rider 3: captured once, here, never re-read as `canvasRef.current` inside a callback below --
    // see `makeManagerCallbacks`'s own doc comment for the remount race this closes. This effect's
    // own `[admitted]` dependency means this `canvas` is exactly the `WorkingCanvas` instance the
    // JSX below mounts for *this* `admitted.dataset` (keyed on it), for this manager's whole
    // lifetime -- 1:1, never reassigned later even if `canvasRef.current` is.
    const canvas = canvasRef.current;
    // B2 piece 1c (O-17, V3): a reopen's saved view, when it applies, is taken here and written to this open's canvas once, right after the
    // first look's call in each branch below (Amendment 60). Never before that call: the candidate arm's `reissueUnrestricted` resets the
    // fit for its generation before its first await, and a reset after the write would let the first look's data fit the camera.
    const reopenView = reopenViewRef.current;
    let savedView: { centre: [number, number]; zoom: number } | null = null;
    if (reopenView !== null && reopenView.dataset === admitted.dataset) {
      reopenViewRef.current = null;
      savedView = reopenView.view;
    }
    if (canvas === null) {
      // Unreachable today: React's commit order re-points a `ref` at its new instance in the
      // layout phase, strictly before this passive effect runs -- by the time this line executes,
      // the `WorkingCanvas` this effect is keyed to (`admitted.dataset`) has already mounted and
      // `canvasRef.current` already names it. Logged anyway rather than silently assumed (docs/01
      // principle 8): `makeManagerCallbacks(canvas, ...)` closes over whatever `canvas` is *right
      // now*, permanently, for this manager's whole lifetime (that is the whole point of rider 3's
      // fix) -- if this ever did fire, every `onBatch`/`onSuperseded` call for this dataset would
      // silently no-op (`canvas?.pushBatch` on a permanently-null `canvas`) for the manager's
      // entire life, with no error, banner, or crash to say so. A log line here is the only thing
      // that would ever surface it.
      logSessionEvent(
        "canvas-ref-null-at-capture",
        `admitted.dataset=${admitted.dataset}: canvasRef.current was null when this effect captured it -- every batch/supersede for this dataset will silently no-op for this manager's whole lifetime`
      );
    }

    // Viewport-residency cut P3w: SELECT BETWEEN two constructions -- candidate arm returns here,
    // before a single line of the baseline `ViewportStreamManager` construction below ever runs, so
    // that construction's own code path is untouched in shape (no conditional added inside it).
    //
    // RELEASE-0.1 item 7 (2026-09-07, DECISIONS-PENDING entry 52 = (a)): this construction choice is
    // no longer `isInstrumentedBuild()`-gated -- `shouldConstructCandidateSession()` itself defaults
    // to `true` (`residencyArm.ts`'s own `DEFAULT_RESIDENCY_ARM`), so a PLAIN PRODUCTION BUILD reaches
    // this branch by default too. Only the SWITCH that could move a session to `"baseline"` instead
    // (`setResidencyArm`, registered a few lines above inside its own `isInstrumentedBuild()`-gated
    // effect) stays dev-only; this predicate is not itself gated, because the branch it selects must
    // run in production for the default arm to mean anything there.
    //
    // SHOULD-FIX S3 (2026-09-07, reviewer gate; corrected 2026-09-08, post-PASS sweep S-e): reads
    // `shouldConstructCandidateSession()` (`residencyArm.ts`), not a re-typed
    // `getResidencyArm() === "candidate"` inline -- that function IS the seam
    // `residencyArm.test.ts`'s own production-mode unit test exercises directly, proving the
    // PREDICATE's own behavior (it reads `true` regardless of `isInstrumentedBuild()`). TWO checks
    // together cover a regression that re-adds `isInstrumentedBuild() &&` HERE, at this call site --
    // not neither, as an earlier version of this comment said: the unit test covers the PREDICATE;
    // `e2e/checkDistClean.mjs`'s own `EXPECTED_PRESENT_CALL_SITE_IDENTIFIERS` pass (SHOULD-FIX S1)
    // covers THIS CALL SITE -- re-adding `isInstrumentedBuild() &&` here makes the candidate branch
    // dead code again in a plain production build, which strips `pushTileBatch`/`clearTile`/etc. from
    // the bundle entirely; confirmed live (2026-09-08): mutating this exact line to
    // `if (isInstrumentedBuild() && shouldConstructCandidateSession())`, building, and running
    // `check:dist-clean` FAILs with all seven `EXPECTED_PRESENT_CALL_SITE_IDENTIFIERS` at zero
    // surviving call sites -- the mutation reverted immediately after, not shipped.
    // `viewportDebounceRef` is REUSED (not a new ref): the candidate session's own
    // `onViewportChanged` conforms to the identical `Debounced<[Bbox, string | null]>` shape
    // baseline's `makeDebouncedViewportQuery` already produces, so the shared JSX below
    // (`onViewportChanged` prop, unmodified by this piece) keeps driving whichever arm is active
    // without an arm check of its own.
    if (shouldConstructCandidateSession()) {
      const session = startCandidateArmSession({
        dataset: admitted.dataset,
        crsUnit: admitted.describe.crs.unit,
        // Milestone 4 PR A: the open's projection set, on the first look and on every tile's query (fixed for the open, `attributes/projection.ts`).
        columns: projectionFor(admitted.describe),
        hasUsableCovering: admitted.describe.covering_bbox, // no usable box column: the unplaced rows are never asked for
        canvas,
        // P7: the tile-size sweep selector's read, not gated by a build flag, at the exact point the candidate
        // session is constructed -- `getResidencyTileSizeLevel()` returns `null` (unset) unless a
        // driver's own `setResidencyTileSizeLevel` call (before this dataset opened) succeeded, in
        // which case `session`'s own `manager` fixes on it for its whole lifetime (see
        // `CandidateArmSessionDeps.tileGridLevel`'s own doc comment for the "unset means unchanged
        // behavior" contract).
        tileGridLevel: getResidencyTileSizeLevel(),
        // Viewport-residency cut P4 (decisions 24(a)/(b)): the session emits the SAME
        // `ResidencyStatusEvent`s this file's own baseline branch feeds `nextResidencyStatus` --
        // "reuse the existing transition machinery, arm-aware" -- so `.residency-status` renders the
        // declared-partial-view contract without a second, parallel state machine.
        //
        // Piece 1 (residency-debt cut 1b, entry 35, "sticky per entry-1"): the functional `useState`
        // updater form -- NOT `setResidencyStatus(nextResidencyStatus(event))` -- so
        // `nextResidencyStatus`'s own sticky-refusal rule (`residencyStatus.ts`'s own doc comment) can
        // read the CURRENT status at the instant each event actually applies, never a stale render-scope
        // closure over `residencyStatus`. This is the ONE call site that ever dispatches a
        // `candidate-relinquished`/`candidate-within-budget`/`candidate-over-budget`/
        // `candidate-fill-progress` event (baseline's `ceiling-refusal`/the shared clearing events below
        // are dispatched elsewhere and never need `current` -- they clear unconditionally either way).
        onResidencyStatusChange: (event) => {
          // N8 late-result correction round: same guard as `issueViewportQuery`'s `.then` below --
          // this callback can fire from this session's own async work (`emitResidencyStatus`,
          // `candidateArmSession.ts`) before `stop()` has run, in the same pre-cleanup window.
          if (admitted.dataset !== admittedDatasetRef.current) return;
          setResidencyStatus((current) => nextResidencyStatus(event, current));
          // A new first look begins: the report of the last one's failure goes before this one's outcome is known (a failure of this one is told again).
          const target = event.kind === "query-issued" ? viewTargetNow() : null;
          if (target !== null) dispatchConditions({ type: "ownerClear", route: "stream-terminal", target, generation: admitted.dataset });
        },
        // The cause of a load that stopped: the strip and Problems show it. A late call of an earlier open is dropped by the store (its generation is not the one on the map).
        onLoadFailed: (refusal) => {
          const target = viewTargetNow();
          if (target === null) return;
          dispatchConditions({ type: "raise", route: "stream-terminal", code: refusal.code, ordinal: null, target, generation: admitted.dataset, display: { kind: "refusal", refusal, lead: loadFailureLead(refusal.code) } });
        },
        // P5f complex-gate should-fix 3: wires this session into the SAME scan-liveness state machine
        // baseline's own manager already drives (`applyScanEvent`'s own doc comment above) -- before
        // this, `scanState` stayed `{kind:"idle"}` for a candidate-arm session's entire life, so
        // Cancel (gated on `isScanInFlight(scanState)`) was never even visible while real tile/
        // untiled work was in flight. `applyScanEvent` itself accepts the FULL `ScanEvent` union;
        // `CandidateArmSessionDeps.applyScanEvent`'s own narrower type is a safe target by function-
        // parameter contravariance (that field's own doc comment has the full account).
        applyScanEvent: (event) => {
          // N8 late-result correction round: same guard immediately above -- `syncScanLiveness`
          // (`candidateArmSession.ts`) can fire in the identical pre-cleanup window.
          if (admitted.dataset !== admittedDatasetRef.current) return;
          applyScanEvent(event);
        },
        // **P3b §2a(iii): the candidate arm's owner reaches the same App-level handler.** The
        // session has already cleared its own tile residency by the time this fires; what is added
        // here is the status and the pick latch, which are the App's surfaces.
        onSessionEnded: (detail) => endSession(detail, admitted.dataset), // N8: bound to this generation
        // A tile request the kernel admitted ends the mark of the filter it carried when the session reports it (its stream's first batch or its terminal; one cancelled before either ends nothing), as `reissue` below does for an untiled one (same guard as the callbacks above).
        onTileRequestIssued: (filter) => {
          if (admitted.dataset === admittedDatasetRef.current) endMarkIssued(filter, admitted.dataset);
        },
      });
      managerRef.current = null; // no baseline ViewportStreamManager exists for this arm
      candidateManagerRef.current = session.manager;
      candidateSessionRef.current = session;
      viewportDebounceRef.current = makeCandidateViewportDispatcher(session);
      // The session's own promise, returned as `issueViewportQuery` returns the manager's; the mark's end rides beside it (the no-op rejection handler keeps a rejection reaching the caller alone).
      const reissue = (bbox: Bbox | null, filter: Filter | null, options?: { keepCamera: true }): Promise<RequestOutcome> => {
        const issuing = session.reissueUnrestricted(bbox, filter, options);
        issuing.then((outcome) => {
          if (outcome.kind === "issued" && admitted.dataset === admittedDatasetRef.current) endMarkIssued(filter, admitted.dataset);
        }, () => {});
        return issuing;
      };
      issueQueryRef.current = (bbox, _bboxCrs, filter, options) => reissue(bbox, filter, options);

      if (isInstrumentedBuild()) {
        registerE2eHook("queryWithFilter", (predicate: string) =>
          applyFilter(predicateTextToFilter(predicate), {
            // N8 residual correction round 1: same whole-seam guard as `handleApplyFilter`'s own
            // `requestViewport` above -- covers this hook's primary attempt, its throttled retry, and
            // the refusal-recovery re-issue and its retry, all four funneled through this one closure.
            requestViewport: (bbox, f) => {
              if (admitted.dataset !== admittedDatasetRef.current) return Promise.resolve({ kind: "stopped" });
              return issueQueryRef.current ? issueQueryRef.current(bbox, null, f) : Promise.resolve({ kind: "stopped" });
            },
            cancelPendingDebounce: () => viewportDebounceRef.current?.cancel(),
            getLastViewportBbox: () => lastViewportBboxRef.current,
            getActiveFilter: () => activeFilterRef.current,
            // N8 residual correction: same "keyed on this effect's own generation" guard as
            // `onResidencyStatusChange`/`applyScanEvent` immediately above -- a completion arriving
            // after a later admission must not commit A's filter/fit onto B.
            commitActiveFilter: (f) => {
              if (admitted.dataset !== admittedDatasetRef.current) return;
              commitActiveFilter(f);
            },
            resetFitForNewGeneration: () => {
              if (admitted.dataset !== admittedDatasetRef.current) return;
              canvasRef.current?.resetFitForNewGeneration();
            },
          })
        );
      }

      // The dataset's own "first look" -- the SAME unrestricted (`bbox: null`) shape baseline's own
      // initial issue uses, immediately, not debounced (see this module's own doc comment for why
      // this is what establishes the tile grid's own anchor).
      reportViewportOutcome(reissue(null, activeFilterRef.current), admitted.dataset);
      // O-17: after the call, in this turn: its reset of the fit has run, and none of its data can be drawn before this write.
      if (savedView !== null) canvas?.applyView?.(savedView);

      return () => {
        viewportDebounceRef.current?.cancel();
        viewportDebounceRef.current = null;
        issueQueryRef.current = null;
        candidateManagerRef.current = null;
        candidateSessionRef.current = null;
        void session.stop();
        if (isInstrumentedBuild()) unregisterE2eHook("queryWithFilter");
        releaseConsumer();
        managerRef.current = null;
        if (isInstrumentedBuild()) notifyResidencyArmDatasetClosed();
        if (isInstrumentedBuild()) notifyResidencyTileSizeLevelDatasetClosed(); // P7: symmetric close
      };
    }

    // BASELINE -- unchanged below this point (viewport-residency cut P3w).
    // NEXT-CUT.md P4 item 1: `batch(rows cumulative)` -- the running total for whichever stream this
    // scan machine is currently tracking. Effect-local (not a ref/useState): reset implicitly on
    // every effect rerun (a fresh dataset), and explicitly whenever `issueViewportQuery` below
    // observes a NEW `issued` outcome, exactly the same "one scan tracked at a time" discipline
    // `nextScanState`'s own doc comment states.
    let scanRowsAccumulator: { streamHandle: string | null; rows: number } = { streamHandle: null, rows: 0 };
    candidateManagerRef.current = null; // no candidate-arm TileViewportStreamManager exists for this arm
    candidateSessionRef.current = null; // no candidate-arm CandidateArmSession exists for this arm

    const manager = new ViewportStreamManager({
      dataset: admitted.dataset,
      columns: projectionFor(admitted.describe), // Milestone 4 PR A: the open's projection set, on every query
      onStreamOpened: (streamHandle) => {
        // N8 residual correction round 1 (item 7 probe): for consistency with `onFailureTerminal`/
        // `onDeliveryCompleted`/`onBatchRows` immediately below, not because this one is independently
        // load-bearing -- a stale open for a dataset this effect's own `admitted.dataset` has moved
        // past is already dropped by `nextScanState`'s own stream-handle check (this file, the
        // `"streamOpened"` case), which no-ops unless `scanState` is still `issuing` for that exact
        // handle.
        if (admitted.dataset !== admittedDatasetRef.current) return;
        applyScanEvent({ kind: "streamOpened", streamHandle });
      },
      // **P3b §2a(ii): the baseline arm's owner.** The manager has already cleared the canvas's
      // residency through `onSuperseded`→`clearStream` by the time this fires; what is added here
      // is the status and the pick latch.
      onSessionEnded: (detail) => endSession(detail, admitted.dataset), // N8: bound to this generation
      ...makeManagerCallbacks(canvas, {
        onFailureTerminal: (streamHandle, terminal) => {
          // N8 residual correction round 1: logged FIRST, then guarded -- ADR-010 rule 7's
          // logged-not-silently-dropped (this file's own comment above, `applyFilter`'s doc comment:
          // "Logged, not silently dropped ... and not re-thrown"), so a terminal for a generation this
          // effect's own `admitted.dataset` has moved past is still recorded before being dropped
          // rather than bannering it onto the live one.
          logSessionEvent("stream-terminal-failure", `${streamHandle}: ${terminal.kind} — ${terminal.detail}`);
          if (admitted.dataset !== admittedDatasetRef.current) return;
          // P3a: the detail now opens with its typed code (`kernel/src/skp.rs::terminal_detail_of`),
          // which is for the client to match on and not for the operator to read. `message` is the
          // refusal's own text with that prefix removed; nothing else about this banner changes.
          const refusal = formatTerminalRefusal(terminal.detail);
          const target = viewTargetNow();
          if (target !== null) {
            dispatchConditions({
              type: "raise",
              route: "stream-terminal",
              code: refusal.code,
              ordinal: null,
              target,
              generation: admitted.dataset,
              display: { kind: "text", text: `stream ${terminal.kind}: ${refusal.message}` },
            });
          }
          applyScanEvent({ kind: "failed" });
        },
        onDeliveryCompleted: () => {
          // N8 residual correction round 1 (item 7 probe): same key as `onFailureTerminal` above --
          // `setResidencyStatus`/`applyScanEvent` are both single App-level state. NOT because a
          // pre-cleanup delivery would otherwise clear the live (B) generation's own standing ceiling
          // status or in-flight scan -- before A's own cleanup has run, B holds only its own freshly
          // admitted, reset state, nothing this write could clear. The guard drops the write for the
          // non-current generation (A) itself.
          if (admitted.dataset !== admittedDatasetRef.current) return;
          // Rider 1: "a later stream completes fully without a ceiling refusal" clears the status.
          setResidencyStatus(nextResidencyStatus({ kind: "delivery-complete" }));
          applyScanEvent({ kind: "completed" });
        },
        onBatchRows: (streamHandle, rowsInBatch) => {
          // N8 residual correction round 1 (item 7 probe): same key immediately above -- NOT because a
          // batch arriving pre-cleanup would otherwise report progress on the live (B) generation's own
          // scan-liveness indicator for a stream it never issued -- before A's own cleanup has run, B
          // holds only its own freshly admitted, reset state. The guard drops the write for the
          // non-current generation (A) itself.
          if (admitted.dataset !== admittedDatasetRef.current) return;
          if (scanRowsAccumulator.streamHandle !== streamHandle) {
            scanRowsAccumulator = { streamHandle, rows: 0 };
          }
          scanRowsAccumulator.rows += rowsInBatch;
          applyScanEvent({ kind: "batch", rows: scanRowsAccumulator.rows });
        },
      }),
    });
    managerRef.current = manager;

    // N8 late-result correction round: captured once, here, so the guard inside `issueViewportQuery`'s
    // `.then` below reads a value TS can see is never reassigned (a nested `function` declaration
    // does not inherit `admitted`'s own non-null narrowing from the top-level check above).
    const forThisEffect = admitted.dataset;

    /**
     * The ONE choke point every `manager.requestViewport` call in this effect (and, via
     * `issueQueryRef`, `handleApplyFilter`'s Apply/refusal-recovery calls too) goes through --
     * NEXT-CUT.md P4 item 6's "EVERY in-flight viewport stream" indicator scope, and the rider-1
     * `"query-issued"` clear (DECISIONS-PENDING.md entry 1), both live here exactly once rather than
     * at each of the four call sites separately. Dispatches happen inside the promise's own `.then()`
     * so they never delay the `RequestOutcome` any caller of this function still needs to inspect.
     */
    function issueViewportQuery(
      bbox: Bbox | null,
      bboxCrs: string | null,
      filter: Filter | null
    ): Promise<RequestOutcome> {
      const promise = manager.requestViewport(bbox, bboxCrs, undefined, filter);
      promise.then((outcome) => {
        // N8 late-result correction round: same drop-not-act-on guard `reportViewportOutcome`
        // already applies to the resolved/rejected arms, extended here -- this `.then` can still
        // run for a generation this effect's own `admitted.dataset` has moved past, in the window
        // between a later dataset's admission (which writes `admittedDatasetRef.current` first,
        // `handleAdmitted`'s own doc comment) and this effect's cleanup calling `manager.stop()`.
        if (forThisEffect !== admittedDatasetRef.current) return;
        if (outcome.kind === "issued") {
          endMarkIssued(filter, forThisEffect);
          scanRowsAccumulator = { streamHandle: outcome.streamHandle, rows: 0 };
          applyScanEvent({ kind: "issued", streamHandle: outcome.streamHandle });
          setResidencyStatus(nextResidencyStatus({ kind: "query-issued" }));
        }
      }, /* rejection handled by each call site's own reportViewportOutcome/applyFilter */ () => {});
      return promise;
    }
    issueQueryRef.current = issueViewportQuery;

    // E2E TEST SURFACE (dev builds only, e2e/README.md): drives `applyFilter` -- the SAME helper
    // `handleApplyFilter` above binds for the real FilterPanel's Apply button (NEXT-CUT.md
    // filter-panel cut, deviation-3 retrofit: "the e2e queryWithFilter hook must be routed through
    // applyFilter ... hook and panel drive the identical seam", not a second, parallel path). Only
    // registered here, inside this effect, because `issueViewportQuery` (and therefore anything to
    // query) only exists once a dataset is admitted -- mirrors `capturePixels` only existing once
    // `WorkingCanvas` mounts.
    if (isInstrumentedBuild()) {
      registerE2eHook("queryWithFilter", (predicate: string) =>
        applyFilter(
          // P6 review, nit: routed through the SAME `predicateTextToFilter` mapping the real panel's
          // input uses (empty string -> `filter: null`, the one admitted mapping) -- this hook drives
          // the identical seam a real Apply click does end to end, not just at the `applyFilter` call.
          predicateTextToFilter(predicate),
          {
            requestViewport: (bbox, f) => issueViewportQuery(bbox, null, f),
            cancelPendingDebounce: () => viewportDebounceRef.current?.cancel(),
            getLastViewportBbox: () => lastViewportBboxRef.current,
            getActiveFilter: () => activeFilterRef.current,
            // N8 residual correction: same "keyed on this effect's own generation" guard
            // `issueViewportQuery`'s own `.then` below carries -- a completion arriving after a
            // later admission must not commit A's filter/fit onto B.
            commitActiveFilter: (f) => {
              if (forThisEffect !== admittedDatasetRef.current) return;
              commitActiveFilter(f);
            },
            // Same-seam doctrine (deviation-3 retrofit): this hook drives the IDENTICAL applyFilter
            // seam a real Apply click does, including the new-generation fit reset.
            resetFitForNewGeneration: () => {
              if (forThisEffect !== admittedDatasetRef.current) return;
              canvasRef.current?.resetFitForNewGeneration();
            },
          }
        )
      );
    }

    // Pan/zoom-driven queries are debounced to settle (`streaming/debounce.ts`'s own doc comment):
    // deck.gl's `onViewStateChange` fires on every pointer-move frame during a drag, and issuing a
    // query per frame -- even throttled to the manager's own 120 ms window -- let overlapping
    // in-flight `viewport_query` calls pile up kernel-side tickets faster than ordinary dragging
    // should (Custodian walkthrough finding: `skp.too_many_pending_streams` from plain dragging).
    // Debouncing means continuous motion issues nothing; only a settled view issues a query.
    //
    // `makeDebouncedViewportQuery` (this file, above) is what reads `activeFilterRef.current` INSIDE
    // the debounced body -- one of the design section's three ref-reading issue sites, and the one
    // an ordinary pan/zoom drives. Routed through `issueViewportQuery` (not `manager.requestViewport`
    // directly) so an ordinary pan/zoom feeds the scan-liveness machine exactly like Apply does.
    const debounced = debounce(
      makeDebouncedViewportQuery(
        (bbox, bboxCrs, filter) => {
          const p = issueViewportQuery(bbox, bboxCrs, filter);
          reportViewportOutcome(p, admitted.dataset);
          return p;
        },
        activeFilterRef,
        () => {} // reporting is already handled by the wrapper above; nothing further to do here
      ),
      VIEWPORT_QUERY_MIN_INTERVAL_MS
    );
    viewportDebounceRef.current = debounced;

    // The first look has no box: `describe` establishes no dataset extent to aim a viewport at
    // (SKP-V0.md's C1), so the canvas's own fit-to-bounds-on-open is what puts the camera somewhere
    // the data actually is, unless a reopen's saved view applies (O-17, the write below). Issued
    // immediately, not debounced -- there is nothing yet to coalesce. Reads `activeFilterRef.current`
    // too (design section: "all three issue sites read the REF at issue time"). At a fresh open it is
    // `null`, since `handleAdmitted`'s own `admitAndResetStaleUiState` call cleared it before this
    // effect re-runs; at a reopen it is the file's filter, or the one its clauses combine to, which
    // `handleReopened` sets after that call in the same turn (B2 piece 1c, O-16), so the first look
    // runs under the saved filter.
    reportViewportOutcome(issueViewportQuery(null, null, activeFilterRef.current), admitted.dataset);
    // O-17: the same place as the candidate arm's, after the first look's call in this turn. This arm's call resets no fit
    // (`ViewportStreamManager.requestViewport`), so the place keeps one order for both arms and is not needed by this one.
    if (savedView !== null) canvas?.applyView?.(savedView);

    return () => {
      debounced.cancel();
      viewportDebounceRef.current = null;
      issueQueryRef.current = null;
      void manager.stop();
      if (isInstrumentedBuild()) unregisterE2eHook("queryWithFilter");
      // The close itself is the effect above (every admitted dataset stays open until its last consumer lets go).
      releaseConsumer();
      managerRef.current = null;
      // Viewport-residency cut P3: symmetric with `notifyResidencyArmDatasetOpened` above.
      if (isInstrumentedBuild()) notifyResidencyArmDatasetClosed();
      if (isInstrumentedBuild()) notifyResidencyTileSizeLevelDatasetClosed(); // P7: symmetric close
    };
    // `reportViewportOutcome`/`applyScanEvent`/`commitActiveFilter` are stable across renders (each
    // only reaches a `useCallback([])` or React `useState` setter) and `manager`/`debounced` are
    // effect-local, so none is a dependency of anything outside.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admitted]);

  /** One typed transition on the view (section 2.4); the class-C row of the action is recorded by the handler that applies it. */
  function transit(transition: ViewTransition): void {
    if (view !== null) dispatch({ type: "view.transition", view: view.id, transition });
  }

  function handleSelectTool(next: Tool): void {
    if (view === null || viewTool(view) === next) return;
    transit({ action: "tool.set", params: { tool: next } });
    recordNamed("gui-action", "tool.set");
  }

  /** The mode picker (section 2.2): a change of mode records the class-C row `mode.set`, as a change of tool records `tool.set`. */
  function handleSelectMode(next: SelectionMode): void {
    if (view === null || viewSelectionMode(view) === next) return;
    transit({ action: "mode.set", params: { mode: next } });
    recordNamed("gui-action", "mode.set");
  }

  /** One click the canvas resolved at its own pixel (OPEN-1 (A)); `clickEffect` decides what it does, once the latch has been read. */
  function handleClickPick(click: ClickInput): void {
    if (view === null) return;
    const effect = clickEffect(view, click, sessionEndedRef.current);
    setLastClick(effect.lastClick);
    for (const transition of effect.transitions) transit(transition);
    if (effect.row !== null) recordNamed("gui-action", effect.row);
  }

  function handlePin(next: boolean): void {
    transit({ action: "inspect.pin", params: { pinned: next } });
    recordNamed("gui-action", "feature.pin");
  }

  function handleClearSelection(): void {
    if (selection.size === 0) return;
    transit({ action: "selection.clear", params: {} });
    recordNamed("gui-action", "selection.clear");
  }

  /** Zoom to selection (section 2.5): staged and run in this one handler, over the kept bounds of Selected, ignoring filter. */
  function handleZoomToSelection(): void {
    const union = unionOfBounds(selection);
    if (union === null) return;
    canvasRef.current?.fitToBbox?.(union);
    recordNamed("gui-action", "selection.zoomTo");
  }

  /**
   * The export's scope (section 2.5): resolved with each summary the panel asks for, compared at the Export click, before the export is sent. Both read the workspace as it is then, through the ref. The
   * selection is not part of it (`selection: false`; ADR-024's scope is the whole file or the current view, and section 8 item 9 keeps the selection out of an export).
   */
  function stageExportScope(): ResolvedScope | null {
    return viewIdRef.current === null ? null : resolveScope(workspaceRef.current, viewIdRef.current, { selection: false });
  }

  function checkStagedExportScope(staged: ResolvedScope | null): ScopeCheck {
    if (staged === null) return { ok: false, changed: ["view"] };
    const now = viewIdRef.current === null ? null : resolveScope(workspaceRef.current, viewIdRef.current, { selection: false });
    return checkScope(staged, now);
  }

  /** `StylePanel`'s `onChange` reports the whole next style; the workspace takes one `style.set` per property that changed. */
  function handleStyleChange(next: StyleState): void {
    if (view === null) return;
    for (const transition of styleTransitions(view.style, next)) {
      dispatch({ type: "view.transition", view: view.id, transition });
    }
  }

  /** `StylePanel`'s `onCommit`, once per committed edit (a release, a picker's close, a keyboard step, Reset) and never per
   * tick: the style is already applied by `onChange`, so this records one `style.set` step per property that differs from the
   * last committed style, each carrying the value it sets. A Reset that differs in none records no step, and writes the
   * console row `style.resetToDefault` instead, so that the operator sees it happened and recorded nothing (docs/01 principle 4). */
  function handleStyleCommit(next: StyleState, source?: "reset"): void {
    const previous = lastCommittedStyle.current;
    lastCommittedStyle.current = next;
    const transitions = styleTransitions(previous, next);
    if (source === "reset" && transitions.length === 0) recordNamed("gui-action", "style.resetToDefault");
    const dataset = admittedDatasetRef.current;
    if (dataset === null) return;
    for (const transition of transitions) stepQueue.enqueue(dataset, transition);
  }

  // Milestone 4 PR B (OPEN-20 (a), the form's Amendment 16): when Colour by changes to a column other than the one the previous render coloured by (when no match is set, as after One colour or an open, that is none), while the status bar says attributes were not held, the first look is issued again under the active filter; `withinAttributeCeiling` then keeps that column. The camera is kept (`{ keepCamera: true }`): the map is cleared and filled again for the view shown, unless the canvas was still waiting to fit the first batch of an open or of a change of the filter (an Apply, a Clear, a card change or a refused Apply's re-issue), which it then does. This is the candidate arm's: the dev-only baseline arm's binding ignores the option (issueViewportQuery), and nothing here is claimed of its fill. No step is recorded: the filter did not change. Not covered: a Colour by issued inside the mint round trip of an Apply (timing inside one request, AUTONOMY section 31).
  const previousColourColumn = useRef<string | null>(null);
  const colourColumn = view?.style.fillMatch?.column ?? null;
  useEffect(() => {
    const previous = previousColourColumn.current;
    previousColourColumn.current = colourColumn;
    const dataset = admittedDatasetRef.current;
    if (colourColumn === null || colourColumn === previous || dataset === null || attributesNotHeld !== dataset) return;
    const attempt = () => (dataset === admittedDatasetRef.current && issueQueryRef.current !== null ? issueQueryRef.current(null, null, activeFilterRef.current, { keepCamera: true }) : Promise.resolve<RequestOutcome>({ kind: "stopped" }));
    reportViewportOutcome(requestViewportWithSingleRetry(attempt), dataset);
  }, [colourColumn]);

  /**
   * A card or bar change (milestone 3 section 2.5): `proposeClauseChange` computes the cards and the one combined filter, and an accepted one goes to the kernel through `applyFilterWith` exactly as an Apply does,
   * its commit writing the filter and dispatching `filter.clauses.set`. So `applied` changes the cards and the filter together, and a refused or not-applied change changes neither. One change at a time: a second
   * answers `busy`. Under OPEN-3 (A) the shell sends nothing for an advanced clause beside a card that is on, or for any clause beside an advanced card that is on, and records the class-C row `filter.clauseNotSent`.
   */
  async function changeClauses(request: ClauseRequest): Promise<ClauseResult> {
    const current = viewIdRef.current === null ? undefined : workspaceRef.current.views[viewIdRef.current];
    if (current === undefined || admittedDatasetRef.current === null) return { kind: "not-applied" };
    if (clausePendingRef.current) return { kind: "busy" };
    let number = viewNextClauseNumber(current);
    const proposal = proposeClauseChange(viewClauses(current), request, () => `clause-${number++}`);
    if (proposal.kind === "refuse") {
      recordNamed("gui-action", "filter.clauseNotSent");
      return { kind: "shell-refused", blocking: viewClauses(current).find((clause) => clause.id === proposal.blocking) ?? viewClauses(current)[0] };
    }
    const { clauses, filter, step } = proposal;
    clausePendingRef.current = true;
    setClausePending(true);
    try {
      const outcome = await applyFilterWith(filter, (f) => commitFilterChange(f, { action: "filter.clauses.set", params: { clauses, step } }));
      return outcome.kind === "applied" ? { kind: "applied" } : outcome.kind === "refused" ? { kind: "refused", refusal: outcome.refusal } : { kind: "not-applied" };
    } finally {
      clausePendingRef.current = false;
      setClausePending(false);
    }
  }

  /**
   * The save (section 2.8): the view's filter, clauses and style from the workspace as of now, the view from the canvas's held camera
   * (`currentView`; never derived from a viewport box), and the click selection only as a count, for its notice. The saver answers the
   * notices to show; a second click while a save is in flight is dropped.
   */
  async function handleSaveProject(): Promise<void> {
    const current = selectDrawnViews(workspaceRef.current)[0] ?? null;
    const held = current === null ? null : selectAdmitted(workspaceRef.current, current.id);
    if (current === null || held === null) return;
    const texts = await projectSaver.save({
      dataset: held.dataset,
      filter: current.filter,
      clauses: viewClauses(current),
      style: current.style,
      view: canvasRef.current?.currentView?.() ?? null,
      selectionCount: viewSelection(current).size,
    });
    if (texts !== null) {
      dispatchConditions({
        type: "replaceBatch",
        route: "save-notice",
        code: "project.save_notice",
        target: { kind: "resource" },
        generation: held.dataset,
        displays: texts.map((text) => ({ kind: "text", text })),
      });
    }
  }

  /**
   * The one scan Cancel (milestone 5 section 8 item 7): FilterPanel's Cancel and the Jobs tab's scan row call this function, so the two can never differ. It reads only refs and
   * the stable scan setter, so a call from either place does what the other's does at the same moment.
   */
  const handleCancelScan = (): void => {
    // P6 review, should-fix 1: reads `scanStateRef.current`, NEVER the render-scope
    // `scanState` this closure could otherwise capture stale -- see the ref's own doc
    // comment. Both the dispatch and the handle handed to `cancelStream` come from the
    // exact same, freshest-possible read.
    const current = scanStateRef.current;
    if (!isScanInFlight(current)) return;
    // P5f complex-gate should-fix 3: candidate arm's own cancel path -- before this piece,
    // `candidateManagerRef.current` never existed and no scan event was ever dispatched for
    // this arm at all, so Cancel was never reachable (`isScanInFlight` never true).
    //
    // Item A (residency-debt cut 1b, decisions 32a/33b) REPOINTS this branch: it used to
    // dispatch `{kind:"reset"}` here and call `candidateManagerRef.current.stop()` (a
    // PERMANENT kill -- every future `onCameraChange` for this dataset session refused
    // forever, docs/01 principle 7's own conviction, `spikes/viewport-residency-1a-diagnosis/`).
    // Entry 32's own ruling, verbatim (its rider elided here): "32a — Cancel becomes the
    // scoped relief, permanent kill leaves the UI (close/reopen stays the hard reset)…".
    // Concretely: stop filling,
    // keep the current partial view, let tiling resume on the next camera change. 33b adds
    // that the relief cancels in-flight tile streams too (the existing `cancel` SKP command,
    // ADR-018 -- no new wire), not merely the queued backlog.
    //
    // **Scope boundary, entry 35 -- RULED 2026-09-05 ("yes with grid frame, no at
    // bootstrap").** This lever reaches the TILE fill (`relinquishFill` cancels every
    // in-flight tile stream and drops the queued backlog, 33b) AND, now, the untiled first-
    // look/reissue stream too, but ONLY once a grid frame already exists -- the frameless
    // bootstrap window stays uncancellable and documented (the anchor hazard: cancelling
    // before that stream's own terminal would freeze the grid on a truncated union). See
    // `candidateArmSession.ts`'s own `relinquishFill` doc comment for the full rule and the
    // string-3 reachability trace it carries out. The status this branch triggers is honest
    // about which case is live either way (`emitResidencyRelinquished`'s own doc comment has
    // the full account of the `untiledStreamStillRunning` wording, now reachable only from
    // the frameless window).
    //
    // `candidateSessionRef.current.relinquishFill()` (NOT `candidateManagerRef.current.stop()`)
    // is the call now -- it owns its OWN scan-liveness dispatch internally, unlike the OLD
    // `stop()` path this comment used to describe: `relinquishFill`/`relinquishOutstanding`
    // never await anything (both methods' own doc comments), so there is no async gap for a
    // dataset-close/remount to race, and dispatching `{kind:"reset"}` a SECOND time here
    // would desync the session's own `scanActive` bookkeeping from what its internal
    // `syncScanLiveness` believes, silently swallowing the next genuine `{kind:"issued"}`
    // transition once tiling resumes (`candidateArmSession.ts`'s own `relinquishFill` doc
    // comment has the full account of why the dispatch moved). `candidateManagerRef` itself
    // is left as the branch discriminator -- it and `candidateSessionRef` share the exact
    // same set/clear lifecycle (`candidateSessionRef`'s own doc comment above).
    if (candidateManagerRef.current) {
      // S6 (reviewer gate, residency-debt cut 1b): never a silent no-op. `candidateManagerRef`
      // being set is exactly this branch's own discriminator for "a candidate-arm
      // CandidateArmSession exists" (the two refs share one set/clear lifecycle, above) -- a
      // null `candidateSessionRef` here would mean that shared lifecycle broke, a genuine
      // bug worth reporting loudly, never a click the button should quietly swallow.
      const session = candidateSessionRef.current;
      if (!session) {
        logSessionEvent(
          "candidate-cancel-session-missing",
          "Cancel clicked while candidateManagerRef was set but candidateSessionRef was null -- relinquishFill could not be called"
        );
        return;
      }
      session.relinquishFill();
      return;
    }
    const handle = current.streamHandle;
    // "Transitions AT THE CANCEL CALL SITE" (P4 binding note 6) -- dispatched synchronously
    // here, in the SAME handler that calls `cancelStream`, never awaiting anything: a
    // self-cancelled stream's terminal is suppressed by the manager and will never arrive
    // to drive this transition otherwise.
    applyScanEvent({ kind: "cancelledByUser", streamHandle: handle });
    void managerRef.current?.cancelStream(handle);
  };

  // The residency line goes when the open has ended, by whatever route, until the next admission (a-failed-first-look form, section 2.4): one test here covers every route, a status that arrives after the end included.
  const shownResidencyStatus = sessionEnded === null ? residencyStatus : null;

  /** The line and the button on a filter and colours that are not yet set, in the element of the line about the changed data, which `reopenApply` raises first. */
  const besideCondition = (condition: Condition): ReactNode => {
    const { route, ordinal } = condition.reason;
    const dataset = condition.generation;
    if (route !== "reopen-notice" || ordinal !== 0 || !standing(unanswered, dataset, activeFilter, style.fillMatch)) return null;
    // The button issues no map request and changes no view value. What it sends is read at the press: a filter marked as not applied is not sent.
    const steps = (mark: NotAppliedMark | null) => answerSteps(unanswered, activeFilter, mark?.dataset !== dataset, style);
    return (
      <div className="reopen-unconfirmed">
        <p>{UNCONFIRMED_TEXT}</p>
        {sessionEnded === null && steps(notAppliedMark).length > 0 && (
          <button type="button" onClick={() => steps(notAppliedMarkRef.current).forEach((step) => stepQueue.enqueue(dataset, step))}>
            {UNCONFIRMED_BUTTON}
          </button>
        )}
      </div>
    );
  };

  return (
    <StudioLayout
      overlays={<ErrorBanner />}
      attentionOthers={attention === null ? 0 : attention.others}
      layersRow={admitted ? { pathDisplay: admitted.describe.source.path_display } : null}
      onZoomToLayer={() => void canvasRef.current?.fitToBounds()}
      onSelectTool={handleSelectTool}
      onZoomToSelection={handleZoomToSelection}
      onClearSelection={handleClearSelection}
      selectionAvailable={selection.size > 0}
      onOpenDataset={() => admissionRef.current?.requestPick() ?? "busy"}
      onOpenProject={() => admissionRef.current?.requestProjectPick() ?? "busy"}
      onRevealExport={() => publishRef.current?.reveal()}
      onSaveProject={() => void handleSaveProject()}
      onAddClause={(condition) => changeClauses({ kind: "add", text: condition })}
      clausePending={clausePending}
      filterFields={admitted ? { schema: admitted.describe.schema, geometryColumn: admitted.describe.geometry.column, fileNames } : null}
      onTableShownChange={setTableShown}
      question={
        asking === null
          ? null
          : asking.kind === "note"
            ? { id: asking.id, note: true, keep: () => setAsking(null), render: () => <OpenNotDoneNote /> }
            : {
                id: asking.id,
                keep: () => (asking.kind === "discard" ? answerDiscard(asking.id, false) : answerOpenAsk(false)),
                render: (answered) =>
                  asking.kind === "discard" ? (
                    // Keyed by the question's number, so that a press begun on one question never ends on the next.
                    <DiscardAsk key={asking.id} answered={answered} words={asking.words} onKeep={() => answerDiscard(asking.id, false)} onDiscard={() => answerDiscard(asking.id, true)} />
                  ) : asking.kind === "changes" ? (
                    <OpenOverChangesAsk answered={answered} onKeep={() => answerOpenAsk(false)} onGo={() => answerOpenAsk(true)} />
                  ) : (
                    <OpenDuringExportAsk answered={answered} onKeep={() => answerOpenAsk(false)} onCancelAndGo={() => answerOpenAsk(true)} />
                  ),
              }
      }
      /* Milestone 1 (SHELL-MIGRATION-MILESTONE-1-PREREGISTRATION.md section 2.2): every panel below keeps
       * its keys and its props and now lives in a slot of the Map Studio frame (`layout/`). A comment
       * below that speaks of `.app-main`, `.app-rail-top`, `.app-rail-bottom`, a flex column, or a
       * placement below `.canvas-container` records the pre-milestone-1 stacked layout: it is history,
       * kept for its reasoning about keys and order, and does not say where anything sits now. */
      slots={{
        "region.layers": (
          <>
            <AdmissionPanel ref={admissionRef} onAdmitted={handleAdmitted} confirmOpen={confirmPanelOpen} openPlace={openPlace} onReopened={handleReopened} heldProject={heldProject} datasetOnMap={admitted === null ? null : admitted.dataset} onOpenInFlightChange={setPanelOpenInFlight} />
            {/* B2 piece 1c: App's own control for the one save, with the entry's label; shown only while a dataset is admitted. */}
            {admitted && (
              <button type="button" className="save-project" onClick={() => void handleSaveProject()}>
                {actionEntry("project.save").label}
              </button>
            )}
            <RecoveryOffer discardQuestion={discardQuestion} projectDataset={null} confirmOpen={confirmListOpen} openPlace={openPlace} dropOpen={dropOpen} onRecovered={handleRecovered} openInFlight={false} onOpenInFlightChange={setStartOfferOpenInFlight} />
            {admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} discardQuestion={discardQuestion} projectDataset={projectOffer} confirmOpen={confirmListOpen} onRecovered={handleRecovered} openInFlight={panelOpenInFlight || startOfferOpenInFlight} onOpenInFlightChange={() => undefined} />}
            {lateCancel.map((outcome, index) => (
              <LateCancelStatement key={index} outcome={outcome} />
            ))}
          </>
        ),
        /* Entry 120 (2) / OPEN-1 (A), question round 66, item 1: the summary binds to the dataset on the
         * map (`admitted`), not to the open attempt `AdmissionPanel` is working on -- so a refused second
         * open leaves the first dataset's summary standing while the Layers region shows the refusal. */
        "section.source": admitted && <DescribeSummary describe={admitted.describe} />,
        /* NEXT-CUT.md (filter-panel cut) P3 item 5 / binding note 9 (its pre-milestone-1 placement is
          * history). Keyed on `admitted.dataset` for the same reason `WorkingCanvas` is: a dataset change
          * must discard this panel's own local input text/busy/refusal state rather than reconcile it
          * across two different datasets' filter/column spaces (App-owned state -- `activeFilter`,
          * `scanState` -- is reset independently via `admitAndResetStaleUiState`). Its home is the
          * Inspector's Filter section; its liveness line and Cancel stay inside it (ADR-021). */
        "section.filter": admitted && (
          <>
          <FilterPanel
            // Reviewer gate, style-panel cut P7 fixes: prefixed, not the bare `admitted.dataset`
            // string -- `StylePanel` below is ALSO keyed per-dataset and is a DIRECT SIBLING of this
            // element in `.app-main`'s children (the `.canvas-container` div between them has no key
            // of its own, so it does not separate these two in React's own sibling-key namespace).
            // Two siblings sharing one literal key string is a genuine duplicate-key situation
            // (`"Warning: Encountered two children with the same key"`, observed live, not
            // hypothesized -- caught investigating an unrelated E2E flake this exact collision
            // turned out to be a real contributor to). Both keys still change together on every
            // dataset change (the remount semantic this file's own comments rely on is unaffected),
            // they are simply no longer IDENTICAL strings.
            key={`filter-${admitted.dataset}`}
            appliedFilter={activeFilter}
            notAppliedToMap={notAppliedMark !== null && notAppliedMark.dataset === admitted.dataset}
            notAppliedOrigin={notAppliedMark === null ? "project" : notAppliedMark.origin}
            onApply={handleApplyFilter}
            scanState={scanState}
            onCancel={handleCancelScan}
          />
          <ClauseCards key={`clauses-${admitted.dataset}`} clauses={view === null ? [] : viewClauses(view)} pending={clausePending} onChange={changeClauses} />
          </>
        ),
        "region.map": admitted && (
          <div className="canvas-container">
            {/* Keyed on the dataset handle -- not just re-rendered with new props -- so a reopen
              * (a *new* `open_dataset`, `Admitted` object, even for the same file: SKP-V0.md never
              * promises the same dataset handle back) unmounts and remounts this component,
              * discarding `residentRef`/`residentExtentRef`/`hasAutoFitRef`/`frameRef` entirely
              * rather than reconciling the same instance across two different datasets' CRS/extent/
              * identity spaces. ADR-010 rule 1 ("a frame is a type too" -- `frameRef`'s origin, like
              * `residentRef`'s buffers, is tagged to the dataset that produced it) is why: a *new*
              * dataset is a new frame/identity space, and every canvas ref built against the old one
              * must reset, not survive as an untagged carryover.
              *
              * Correction (2026-08-13): an earlier version of this comment cited "2,012,436 = the
              * old dataset's still-resident 1,961,249 + the new dataset's first batch (51,187)" as
              * the evidence this fix was responding to. Refuted by the run ledger
              * (e2e/out/regression-render-trace-1786582131720.json): both numbers were the *same*
              * stream's own partial sum at its own refusal moment (1,961,249 resident + 51,187
              * attempted, on a stream that was then cancelled), never two different datasets'
              * residency. This remount was never actually resting on that arithmetic -- it is
              * correct on the ADR-010 rule 1 grounds stated above regardless.
              *
              * Milestone 2, phase A: the canvases are the views in `drawOrder` (one, today), each keyed on its
              * own resource's handle exactly as above; `admitted` inside the callback is that view's resource. */}
            {drawnViews.map((drawn) => {
              const admitted = selectAdmitted(workspace, drawn.id);
              if (admitted === null) return null;
              // The view box is this canvas's own report: a call from a canvas that has since been replaced writes nothing.
              const showBox = (bbox: AuthoritativeBbox) => {
                if (admitted.dataset === admittedDatasetRef.current) viewBox.set(bbox);
              };
              // The candidate session judges its status by the view shown too (the view-shown form, section 2.3); the same guard as the box.
              const tellSession = (bbox: AuthoritativeBbox) => {
                if (admitted.dataset === admittedDatasetRef.current) candidateSessionRef.current?.viewShown(bbox);
              };
              return (
                <WorkingCanvas
                  key={admitted.dataset}
                  dataset={admitted.dataset}
                  ref={canvasRef}
                  geometryColumn={admitted.describe.geometry.column}
                  geometryEncoding={admitted.describe.geometry.encoding}
                  projection={projection}
                  onAttributesNotHeld={() => {
                    if (admitted.dataset === admittedDatasetRef.current) setAttributesNotHeld(admitted.dataset);
                  }}
                  crsUnit={admitted.describe.crs.unit}
                  style={drawn.style}
                  /* Milestone 2: the tool fixes the cursor; a click is picked at its own pixel (OPEN-1 (A)) and handled by the tool; the highlight
                   * is drawn last; the drawn set and the shown view box come back (sections 2.2 and 2.3; Amendments 2 item 2 and 3). */
                  tool={tool}
                  onClickPick={handleClickPick}
                  isPlaceWhole={(place) => admitted.dataset === admittedDatasetRef.current && (candidateSessionRef.current?.isPlaceWhole(place) ?? false)}
                  highlight={highlight}
                  onSelectionDrawnChange={(ids) => {
                    if (admitted.dataset === admittedDatasetRef.current) setDrawnState({ resource: admitted.dataset, ids });
                  }}
                  /* A view shown without a report (the auto-fit, a resize before any area was asked): it writes the box and tells the session --
                   * no query, no `lastViewportBboxRef` (Amendment 3 item 2; RB18). */
                  onViewShown={(bbox) => { showBox(bbox); tellSession(bbox); }}
                  /* P3b §2a(iv): the ONE pick-latch site, covering both arms, because hover is
                   * arm-independent. Once the session has ended, every readout the canvas resolves --
                   * including `null` and a standing `PickConfirming` id -- becomes the named refusal;
                   * `latchedHoverReadout` (`canvas/pick.ts`) has the full account of why silence is the
                   * wrong answer (ADR-010 rule 5). The ref, not the state, because this fires from
                   * deck.gl's own render path. */
                  onHover={(readout) => setHover(latchedHoverReadout(readout, sessionEndedRef.current))}
                  onCanvasRefusal={(streamHandle, message, kind) => {
                    // N8 residual correction round 1: bound to the `admitted` this render built it for --
                    // a call arriving from a superseded instance must not run `handleCanvasCeilingRefusal`
                    // below. Unguarded, it would dispatch `{kind:"failed"}` onto the live scan-liveness
                    // state -- real contamination; its canvas-ceiling raise carries A's generation, which
                    // the condition store drops (`raise` in conditions/conditions.ts). Its
                    // `cancelStream(streamHandle)` call, by contrast, targets B's own manager with A's
                    // `streamHandle`, naming none of B's streams -- a no-op, not a correctness guarantee
                    // this guard relies on.
                    if (admitted.dataset !== admittedDatasetRef.current) return;
                    // NEXT-CUT.md P6 review, B1 (blocking): `handleCanvasCeilingRefusal`'s own doc
                    // comment above has the full account -- a declared-ceiling refusal must dispatch a
                    // scan event AT the cancel call site, or the liveness indicator lies forever after.
                    handleCanvasCeilingRefusal(streamHandle, message, {
                      setCanvasRefusal: (value) => {
                        const target = viewTargetNow();
                        if (value === null || target === null) return;
                        dispatchConditions({
                          type: "raise",
                          route: "canvas-ceiling",
                          code: CEILING_CODE[kind],
                          ordinal: null,
                          target,
                          generation: admitted.dataset,
                          display: { kind: "text", text: value },
                        });
                      },
                      applyScanEvent,
                      // limits.ts's own declared remedy is "cancel the offending stream", not just "show
                      // a message" -- a batch that already crossed a ceiling must not keep the stream
                      // running to consume more credit and more connection capacity for nothing.
                      cancelStream: (h) => void managerRef.current?.cancelStream(h),
                    });
                  }}
                  onResidentCeilingExceeded={(_streamHandle, residentFeatureCount) => {
                    // N8 residual correction: same guard as `onCanvasRefusal` immediately above.
                    if (admitted.dataset !== admittedDatasetRef.current) return;
                    setResidencyStatus(
                      nextResidencyStatus({
                        kind: "ceiling-refusal",
                        residentFeatureCount,
                        datasetRowCount: admitted.describe.row_count.value ?? "unknown",
                      })
                    );
                  }}
                  onViewportChanged={(bbox) => {
                    // `lastViewportBboxRef` (design section (b)): written on EVERY viewport change, not
                    // only a debounced/settled one -- Apply's own re-issue needs "the current viewport"
                    // at click time, which may be mid-drag, not only the last one a debounced query
                    // happened to fire for.
                    lastViewportBboxRef.current = toWireBbox(bbox);
                    showBox(bbox);
                    // Debounced to settle -- see the effect above's own comment and
                    // `streaming/debounce.ts` for why a pan/zoom-driven query is never issued directly
                    // from this callback.
                    viewportDebounceRef.current?.call(toWireBbox(bbox), null);
                  }}
                  /* The map changed size and now shows less than the area last asked for: keep the boxes it actually shows current (the ref,
                   * which the refusal recovery reads, and the view box, which the Export panel's Current view reads at click time). No
                   * query -- a within-report only follows a reported view. */
                  onViewportWithinLastQuery={(bbox) => {
                    lastViewportBboxRef.current = toWireBbox(bbox);
                    showBox(bbox);
                    tellSession(bbox);
                  }}
                />
              );
            })}
            {/* Viewport-residency cut P6a, decision 24(c) + DECISIONS-PENDING entry 88 / 75 (3),
              * RULED 2026-09-14 (B1): all four hover-readout states are rendered by one component
              * (`canvas/HoverReadoutView.tsx`), moved out of this file unchanged in markup, classes
              * and text. The move is what makes B1's own first named test possible -- "the labelled
              * state cannot render without the marker" is a render-level assertion against that
              * component (`HoverReadoutView.test.tsx`), which this file, needing a WebGL context it
              * has no way to provide in jsdom, could not host. */}
            <HoverReadoutView readout={hover} />
          </div>
        ),
        /* The attention strip (milestone 5 section 2.3): one place, the top condition of the open on the map, rendered by the one ConditionView. The conditions below it are
         * rows of the Problems tab, and the layout's S-3 button says how many. Every attention and status item binds to admitted, the dataset on the map (section 2.4). */
        "attention.top": attention && <ConditionView condition={attention.top} place="strip" onDismiss={dismissCondition} beside={besideCondition} />,
        /* The status bar, in section 2.5 order. Rider 1 (DECISIONS-PENDING.md entry 0, option (a)): the residency
         * status is NOT dismissible -- no close control, deliberately; dismissing a `.canvas-refusal` must never
         * remove it. It only clears via `nextResidencyStatus`'s own "delivery-complete" / "dataset-changed" /
         * "query-issued" transitions, or by the end of the open (`sessionEnded`), and `residencyStatusText` (`residency/residencyStatus.ts`) is the ONE place
         * that renders any of its variants.
         * The attributes-not-held item (milestone 4 PR A, section 2.2 (d)) shares this slot: the canvas's onAttributesNotHeld report sets it, and it stays until the next dataset is opened. */
        "status.residency": admitted && (shownResidencyStatus || attributesNotHeld === admitted.dataset) && (
          <>
            {shownResidencyStatus && (
              <div className={residencyStatusLook(shownResidencyStatus) === "plain" ? "residency-status residency-status-plain" : "residency-status"} role="status">
                {residencyStatusText(shownResidencyStatus, projectOffer === admitted.dataset)}
              </div>
            )}
            {attributesNotHeld === admitted.dataset && (
              <div className="attributes-not-held" role="status">
                {ATTRIBUTES_NOT_HELD_TEXT}
              </div>
            )}
          </>
        ),
        /* OPEN-6 (question round 67): a read-only mirror of the filter panel's liveness line, so a scan stays
         * visible with the Inspector closed. It has no Cancel; Cancel stays in `FilterPanel` (ADR-021). */
        "status.scanLiveness": admitted && <ScanLivenessMirror scanState={scanState} />,
        /* NEXT-CUT.md P4 item 3, verbatim copy: persistent, NOT dismissible -- no close control (rider-1
         * pattern). Cleared only by the next issued query (any of the three issue sites, via
         * `issueViewportQuery`'s own unconditional `"issued"` supersede) or a dataset change
         * (`admitAndResetStaleUiState`'s `setScanState({kind:"idle"})`) -- derived directly from
         * `scanState.kind === "cancelled"`, no separate boolean to drift out of sync with the machine that
         * actually governs it. No duration word or figure beyond the row count itself (binding note 4). */
        "status.scanIncomplete": admitted && scanState.kind === "cancelled" && (
          <div className="scan-incomplete" role="status">
            {`Filtered view incomplete — scan cancelled at ${scanState.rows} rows`}
          </div>
        ),
        /* The watcher's state (SOURCE-WATCHER-PREREGISTRATION.md section 2d; the display held since
         * 2026-09-23): the at-open wire fact of the dataset on the map, hidden while the session-ended
         * statement above stands. */
        "status.sourceWatch": admitted && (
          <WatcherStatusItem facts={admitted.describe} sessionEnded={sessionEnded !== null} />
        ),
        /* NEXT-CUT.md (style-panel cut) P4 / binding note 6, MOVED below `.canvas-container`
          * (reviewer gate, style-panel cut P7 fixes, S4 -- the reviewer's own cheap option). Still in
          * `.app-main`'s flex column, still normal document flow, never an absolute overlay (the S1
          * lesson, same as `.filter-panel` itself); still keyed on `admitted.dataset` for the same
          * reason `FilterPanel` is (a dataset change discards this panel's own local `expanded`
          * disclosure state, back to collapsed); `style` itself is still App-owned and NOT reset on a
          * dataset change (unlike `activeFilter`) -- a style is a rendering choice independent of
          * which dataset it is currently painting.
          *
          * **Why below, not above (S4's own rationale).** Part F's subject is "style it and SEE it" --
          * with the panel ABOVE the canvas, `styles.css`'s own measured numbers put the EXPANDED panel
          * at 450 (`.admission-panel`) + 90.2 (`.filter-panel`) + 285.8 (`.style-panel` expanded) =
          * 826.0px, already past the 800px viewport before the canvas gets a single pixel -- the
          * canvas was entirely below the fold the whole time an operator had the panel open to look at
          * what they just changed. Below the canvas, `.canvas-container` claims its own space FIRST
          * (flex order), so it stays visible while the (still collapsed-by-default, still capped)
          * style panel expands underneath it -- every binding-note-6 property (in flow, collapsed
          * default, keyed, re-measured below) continues to hold; only the ORDER changed.
          *
          * **Key prefixed, not the bare `admitted.dataset` string (reviewer gate, style-panel cut
          * P7 fixes).** `FilterPanel` above uses the identical dataset value as its own key -- see
          * its own comment for the duplicate-sibling-key finding this fixes on both ends. */
        "inspector.style": admitted && <StylePanel key={`style-${admitted.dataset}`} style={style} onChange={handleStyleChange} onCommit={handleStyleCommit} columns={colourColumns} fileNames={fileNames} source={tableSource} filter={activeFilter} exportHeld={exportHeld} />,
        /* Milestone 2's slots (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md §2.2, §2.6): the tool switch in the top bar (never over the
         * map) and the Feature tab, whose summary subscribes to the view box. The ended-selection notice is also a status bar item
         * (§2.3); the ceiling's refusal shows in the Feature tab only. */
        "topBar.tools": admitted && (
          <ToolSwitch tool={tool} mode={mode} onSelectTool={handleSelectTool} onSelectMode={handleSelectMode} />
        ),
        "inspector.feature": admitted && (
          <FeaturePanel
            box={viewBox}
            members={selection}
            drawn={drawnIds}
            // The facts App holds: whether a filter is applied, and whether the scan machine has completed. No reason is produced from
            // them in this milestone (Amendment 2 item 9).
            facts={{ filterApplied: activeFilter !== null, viewComplete: scanState.kind === "complete" }}
            inspected={inspected}
            projection={projectionSummary(admitted.describe)}
            fileNames={fileNames}
            pinned={pinned}
            lastClick={lastClick}
            notice={notice}
            onPin={handlePin}
            onZoomToSelection={handleZoomToSelection}
            onClearSelection={handleClearSelection}
          />
        ),
        "status.selectionEnded": admitted && notice?.kind === "ended" && (
          <div className="selection-ended" role="status">
            {noticeText(notice)}
          </div>
        ),
        /* The scale (SHELL-SCALE-DISPLAY-PREREGISTRATION.md §2 item 3): the unit is the dataset on the map's own, and the item reads a zoom only while the view box
         * the canvas reported for that dataset stands, so a length is never shown with another dataset's unit. It subscribes itself: App renders nothing on a pan. */
        "status.scale": admitted && <ScaleItem unit={admitted.describe.crs.unit} subscribe={viewBox.subscribe} getBox={viewBox.get} readZoom={readZoom} />,
        /* NEXT-CUT.md (publish cut) P3: "in .app-main's flex column below StylePanel" -- same
          * reasoning as `StylePanel`'s own placement below `.canvas-container` (S4): this panel
          * comes AFTER the canvas in both visual and flex order, so its own collapsed/expanded state
          * cannot push `.canvas-container` toward its 200px floor (`styles.css`'s own
          * `.publish-panel` comment has the measured numbers). Keyed on `admitted.dataset` for the
          * same reason `FilterPanel`/`StylePanel` are -- a dataset change discards this panel's own
          * local `expanded`/scope-choice/dialog state rather than reconciling it across two
          * datasets. `style` is passed through unchanged (App-owned, not reset on a dataset change,
          * same as `StylePanel`'s own prop) -- the publish seam derives the wire-shape document from
          * it at Publish-click time (`PublishPanel.tsx`'s own `toStyleDocument` call), never a second
          * copy held here. */
        "section.export": admitted && (
          <PublishPanel
            ref={publishRef}
            key={`publish-${admitted.dataset}`}
            datasetHandle={admitted.dataset}
            style={style}
            filterActive={activeFilter !== null}
            coloursUnanswered={standing(unanswered, admitted.dataset, null, style.fillMatch)}
            getViewBox={viewBox.get}
            subscribeViewBox={viewBox.subscribe}
            stageScope={stageExportScope}
            checkStagedScope={checkStagedExportScope}
            onExportRunning={handleExportRunning}
          />
        ),
        /* NEXT-CUT.md P3: mounted UNCONDITIONALLY (not gated on `admitted`, unlike every panel
          * above) -- `open_dataset` itself, and several class-B commands
          * (`binding_pick_file`/`binding_crs_catalog`), can fire before any dataset is ever
          * admitted, and the console must account for those too. Same "in `.app-main`'s flex
          * column, below `.canvas-container`, never an absolute overlay" discipline every other
          * panel here already follows (S1/S4) -- `styles.css`'s own `.console-panel` comment has
          * the measured layout-budget note this piece appended. */
        "activity.console": <ConsolePanel />,
        /* RELEASE-0.1 Amendment 3, item 2: mounted UNCONDITIONALLY, same reasoning as
          * `ConsolePanel` immediately above -- reading the shipped notice text needs no dataset
          * admitted and no Tauri command (it is fed by a build-time file, `NoticesPanel.tsx`'s own
          * doc comment). Placed last so it reads as a standing, always-available surface, not a
          * per-dataset panel. */
        "activity.notices": <NoticesPanel />,
        /* Milestone 4 PR C (section 2.4): the table, keyed on the dataset like the panels above so a new open starts on the first scope. */
        /* Milestone 5 section 2.3: every condition of the open on the map, once; the strip's top is the first row, without its own element. */
        "activity.problems": <ProblemsTab conditions={visibleConditions} notKept={conditions.notKept} onDismiss={dismissCondition} beside={besideCondition} />,
        /* Milestone 5 section 2.4: the map's feature scan while one is in flight and each export run; the scan row's Cancel is FilterPanel's own handler. */
        "activity.jobs": <JobsTab jobs={jobsFrom(scanState, exportJobs, isScanInFlight)} scanLiveness={scanLivenessText(scanState)} onCancelScan={handleCancelScan} />,
        "activity.table": admitted && (
          <TableTab
            key={admitted.dataset}
            source={tableSource}
            shown={tableShown}
            exportHeld={exportHeld}
            sessionEnded={sessionEnded !== null}
            viewFilter={activeFilter}
            members={selection}
            columns={projection ?? []}
            fileNames={fileNames}
            residentIdsStreamedUnder={residentIdsStreamedUnder}
            mapSettled={!isScanInFlight(scanState)}
            recordScopeSet={() => recordNamed("gui-action", "table.scopeSet")}
            recordCancel={() => recordNamed("gui-action", "table.cancel")}
          />
        ),
      }}
    />
  );
}
