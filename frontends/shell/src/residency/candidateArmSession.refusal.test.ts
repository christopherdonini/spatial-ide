// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The stream-refusal piece S1 (`governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md`
 * §4): on the tiled arm, a refused tile or a failed first look never leaves the view without a status, and the scan ends.
 * Drives the REAL `startCandidateArmSession` and `TileViewportStreamManager`; the status is folded through
 * `nextResidencyStatus` and the scan through App's `nextScanState`, the way `App.tsx` folds them. Only the kernel's boundary
 * is mocked. A file of its own because `candidateArmSession.test.ts`'s client mock drops `SkpCallError`, which the manager
 * branches on (`instanceof`): here `../skp/client` keeps the real class, the pattern `tileViewportStreamManager.test.ts` uses.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: (await import("../testUtils/unplacedAnswer")).answeringUnplaced(viewportQueryMock), cancel: cancelMock };
});

const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));

const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", async () => ({ startStream: (await import("../testUtils/unplacedAnswer")).answeringUnplacedStreams(startStreamMock) }));

vi.mock("../instrument/residencyInstrument", () => ({
  recordResidencyStreamIssued: vi.fn(),
  recordResidencyTileRequested: vi.fn(),
  recordResidencyStreamEnded: vi.fn(),
  recordResidencyBatchArrived: vi.fn(),
}));

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import { applyFilter, nextScanState } from "../App";
import type { ScanState } from "../App";
import type { TileBatchIngestOutcome, WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import { tileBbox } from "../canvas/tileGrid";
import { UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { SkpCallError } from "../skp/client";
import { encodeDecU64 } from "../skp/codec";
import type { Filter } from "../skp/types";
import type { StreamSink, TerminalKind } from "../streaming/transport";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS } from "../streaming/viewportStreamManager";
import { REAL_SOURCE_CHANGED_TERMINAL_DETAIL } from "../testUtils/terminalShapes";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSessionDeps } from "./candidateArmSession";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

/** W1 and W2, the human's lines of the block (iii) filing, approved by ADV-2026-12-06-14 item 4, copied byte for byte from the form of strings-g-st-status-line-words by script. */
const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";
/** The app's existing sentences, unchanged (`residencyStatus.ts`), but for OVER_BUDGET, which is C-2 as ruled in ADV-2026-12-06-08 item 3. */
const PARTIAL = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
const PARTIAL_FAILURE = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.";
const OVER_BUDGET =
  "Showing 3 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.";
const SETTLED_SUFFIX = " Filling has finished for this view — the render budget is full; pan or zoom to see other areas.";

const DEGENERATE = { xmin: 0, ymin: 0, xmax: 0, ymax: 0 };
const OK_INGEST: TileBatchIngestOutcome = {
  rowsAdmitted: 1,
  duplicatesDropped: 0,
  evictedTileKeys: [],
  overBudget: false,
  fitAnchor: DEGENERATE,
  batchExtent: null,
};

/** The probe's fake canvas: tile completeness follows `markTileComplete`, `clearTile` and `clearAllTiles`, as the real one's does. */
function fakeCanvas(overrides: Partial<WorkingCanvasHandle> = {}): WorkingCanvasHandle {
  const complete = new Set<string>();
  return {
    pushBatch: vi.fn(),
    clearStream: vi.fn(),
    fitToBounds: vi.fn(() => false),
    resetFitForNewGeneration: vi.fn(),
    getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 3 })),
    armFirstPixelRenderHook: vi.fn(() => true),
    disarmFirstPixelRenderHook: vi.fn(() => true),
    pushTileBatch: vi.fn(() => OK_INGEST),
    clearTile: vi.fn((k: string) => void complete.delete(k)),
    clearAllTiles: vi.fn(() => complete.clear()),
    residentIdsStreamedUnder: vi.fn(() => new Set<bigint>()),
    isTileResidentInCandidateSet: vi.fn(() => false),
    isTileCompleteInCandidateSet: vi.fn((k: string) => complete.has(k)),
    markTilePartial: vi.fn(),
    markTileComplete: vi.fn((k: string) => void complete.add(k)),
    markTileResidentEmpty: vi.fn(),
    establishTileGridContext: vi.fn(),
    applyTileViewportContext: vi.fn(() => true),
    ...overrides,
  };
}

function connectionsExhausted(): SkpCallError {
  return new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: { class: "admission", capacity: "4" } });
}

function sinkFor(handle: string): StreamSink {
  const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
  if (!call) throw new Error(`no stream started for ${handle}`);
  return call[0].sink as StreamSink;
}

function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
type Ticket = ReturnType<typeof deferred<{ stream: string }>>;

async function flush(): Promise<void> {
  for (let i = 0; i < 25; i++) await Promise.resolve();
}

/** The inner half of a bbox, so that a view covers exactly the tiles it is built from. */
function inner(a: AuthoritativeBbox, b: AuthoritativeBbox = a): AuthoritativeBbox {
  const qx = (a.xmax - a.xmin) / 4;
  const qy = (a.ymax - a.ymin) / 4;
  return { xmin: a.xmin + qx, ymin: a.ymin + qy, xmax: b.xmax - qx, ymax: b.ymax - qy };
}

/** The session with App's three callbacks: the status folded from null, the scan folded from idle. */
function makeProbe(canvasOverrides: Partial<WorkingCanvasHandle> = {}, deps: Partial<CandidateArmSessionDeps> = {}) {
  const statusEvents: ResidencyStatusEvent[] = [];
  const scanEvents: Array<{ kind: string }> = [];
  let standing: ResidencyStatus | null = null;
  let scan: ScanState = { kind: "idle" };
  const canvas = fakeCanvas(canvasOverrides);
  const session = startCandidateArmSession({
    ...deps,
    dataset: "ds_x",
    crsUnit: "metre",
    canvas,
    columns: null,
    onResidencyStatusChange: (event) => {
      statusEvents.push(event);
      standing = nextResidencyStatus(event, standing);
    },
    applyScanEvent: (event) => {
      scanEvents.push(event);
      scan = nextScanState(scan, event);
    },
  });
  return {
    session,
    canvas,
    statusEvents,
    scanEvents,
    text: () => (standing === null ? null : residencyStatusText(standing)),
    scanKind: () => scan.kind,
    mark: () => ({ s: statusEvents.length, sc: scanEvents.length }),
  };
}
type Probe = ReturnType<typeof makeProbe>;

async function openFirstLook(p: Probe): Promise<void> {
  expect(await p.session.reissueUnrestricted(null, null)).toEqual({ kind: "issued", streamHandle: "sh_1" });
  sinkFor("sh_1").onBatch(new Uint8Array([1]), true);
  sinkFor("sh_1").onTerminal({ kind: "Completed", detail: "" });
  expect(p.session.manager.gridFrame).not.toBeNull();
}

function tile(p: Probe, row: number, col: number): AuthoritativeBbox {
  return tileBbox(p.session.manager.gridFrame!, p.session.manager.activeLevel, { row, col });
}

async function pan(p: Probe, view: AuthoritativeBbox): Promise<void> {
  p.session.onViewportChanged(view);
  await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
  await flush();
}

/** The tile queries answer in order: each item is a stream handle (resolved) or a deferred ticket; later ones never answer. */
function tileQueries(...answers: Array<string | Ticket>): void {
  viewportQueryMock.mockReset();
  for (const a of answers) {
    if (typeof a === "string") viewportQueryMock.mockResolvedValueOnce({ stream: a });
    else viewportQueryMock.mockImplementationOnce(() => a.promise);
  }
  viewportQueryMock.mockImplementation(() => new Promise(() => {}));
}

/** Refuses the tile's first request and its one retry; the map asks again once in between. */
async function refuseTwice(first: Ticket, second: Ticket, callsBefore: number): Promise<void> {
  first.reject(connectionsExhausted());
  await flush();
  expect(viewportQueryMock).toHaveBeenCalledTimes(callsBefore + 1);
  second.reject(connectionsExhausted());
  await flush();
}

function complete(handle: string): void {
  sinkFor(handle).onBatch(new Uint8Array([2]), true);
  sinkFor(handle).onTerminal({ kind: "Completed", detail: "" });
}

beforeEach(() => {
  vi.useFakeTimers();
  logSessionEventMock.mockReset();
  viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
});

afterEach(() => {
  vi.useRealTimers();
});

const WITHIN_PARTIAL: ResidencyStatusEvent = { kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial" };

describe("case A: the last tracked tile dropped after its second refusal", () => {
  it("SR-A1: the only tracked tile, refused twice: the bar settles to the partial sentence and the scan ends", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries(first, second);
    await pan(p, inner(tile(p, 0, 0)));
    expect(p.session.manager.trackedTileCount).toBe(1);
    expect(p.scanKind()).toBe("issuing");
    const mark = p.mark();

    await refuseTwice(first, second, 1);

    expect(p.session.manager.trackedTileCount).toBe(0);
    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(WITHIN_PARTIAL);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-A2: three tiles, the refused one the last tracked: the same", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries("sh_t00", "sh_t01", first, second);
    await pan(p, inner(tile(p, 0, 0), tile(p, 0, 2)));
    complete("sh_t00");
    complete("sh_t01");
    expect(p.session.manager.trackedTileCount).toBe(1);
    const mark = p.mark();

    await refuseTwice(first, second, 3);

    expect(p.session.manager.trackedTileCount).toBe(0);
    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(WITHIN_PARTIAL);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-A3: after a stale over-budget sentence from the first look: the partial sentence replaces it and the scan ends", async () => {
    const p = makeProbe({ pushTileBatch: vi.fn().mockReturnValueOnce({ ...OK_INGEST, overBudget: true }).mockReturnValue(OK_INGEST) });
    await openFirstLook(p);
    expect(p.text()).toBe(OVER_BUDGET);
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries(first, second);
    await pan(p, inner(tile(p, 0, 0)));
    expect(p.text()).toBeNull(); // E-1's fix clears it at the plan (ADV-2026-12-16-23 item 2); before that fix it stood: the node's notes, not this piece

    await refuseTwice(first, second, 1);

    expect(p.session.manager.overBudget).toBe(false); // P-A3: the drop's emit runs with overBudget false
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-A4: after a settled view, a pan to one tile refused twice: the same", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    tileQueries("sh_t00");
    await pan(p, inner(tile(p, 0, 0)));
    complete("sh_t00");
    await flush();
    expect(p.text()).toBe("Showing all features in view. 3 features loaded, including any outside the view.");
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries(first, second);
    await pan(p, inner(tile(p, 0, 5)));
    expect(p.session.manager.trackedTileCount).toBe(1);
    const mark = p.mark();

    await refuseTwice(first, second, 1);

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(WITHIN_PARTIAL);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-A-control: the refused tile dropped while two are in flight: nothing at the drop, the partial sentence at the last terminal", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries("sh_t00", "sh_t01", first, second);
    await pan(p, inner(tile(p, 0, 0), tile(p, 0, 2)));
    const mark = p.mark();

    await refuseTwice(first, second, 3);
    expect(p.session.manager.trackedTileCount).toBe(2);
    expect(p.statusEvents.slice(mark.s)).toEqual([]);
    complete("sh_t00");
    complete("sh_t01");

    await flush();
    expect(p.statusEvents.slice(mark.s)).toEqual([WITHIN_PARTIAL]);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanEvents.slice(mark.sc)).toEqual([{ kind: "reset" }]);
    expect(p.scanKind()).toBe("idle");
  });
});

describe("case C: a view partly over the render budget, with one tile in it refused", () => {
  const overBudgetAt00 = () =>
    vi.fn((tileKey: string) => (tileKey === "0:0" ? { ...OK_INGEST, overBudget: true } : OK_INGEST)) as unknown as WorkingCanvasHandle["pushTileBatch"];

  it("SR-C: control: 0:2 refused twice before the budget fills; the view settles over budget, and the bar does not name the refusal", async () => {
    const p = makeProbe({ pushTileBatch: overBudgetAt00() });
    await openFirstLook(p);
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    tileQueries("sh_t00", "sh_t01", first, second);
    await pan(p, inner(tile(p, 0, 0), tile(p, 0, 2)));

    await refuseTwice(first, second, 3);
    expect(p.session.manager.trackedTileCount).toBe(2);
    sinkFor("sh_t00").onBatch(new Uint8Array([2]), true); // over budget: the manager self-cancels 0:0
    await flush();
    complete("sh_t01");
    await flush();

    expect(p.session.manager.trackedTileCount).toBe(0);
    expect(p.text()).toBe(`${OVER_BUDGET}${SETTLED_SUFFIX}`);
    expect(p.text()).not.toMatch(/refus|connections|failed/i); // S2's case
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-C2: the over-budget batch before 0:2's refusal: the tile is dropped, not queued, and the view settles", async () => {
    const p = makeProbe({ pushTileBatch: overBudgetAt00() });
    await openFirstLook(p);
    const first = deferred<{ stream: string }>();
    tileQueries("sh_t00", "sh_t01", first);
    await pan(p, inner(tile(p, 0, 0), tile(p, 0, 2)));
    sinkFor("sh_t00").onBatch(new Uint8Array([2]), true);
    await flush();
    first.reject(connectionsExhausted());
    await flush();
    expect(viewportQueryMock).toHaveBeenCalledTimes(3); // no retry is asked for while over budget
    complete("sh_t01");
    await flush();

    expect(p.session.manager.trackedTileCount).toBe(0);
    expect(p.session.manager.queuedCount).toBe(0);
    expect(p.scanKind()).toBe("idle");
    expect(p.text()).toBe(`${OVER_BUDGET}${SETTLED_SUFFIX}`);
  });
});

describe("case B: the first look fails before any plan", () => {
  it.each(["ProducerFailed", "TransportFailed"] as const)(
    "SR-B2-open (%s): at open, before any batch: W1, the scan ends, and a pan asks for nothing and leaves W1",
    async (kind: TerminalKind) => {
      const p = makeProbe();
      await p.session.reissueUnrestricted(null, null);
      const mark = p.mark();
      sinkFor("sh_1").onTerminal({ kind, detail: "engine.stream_failed" });
      await flush();

      expect(p.statusEvents.slice(mark.s).at(-1)).toEqual({ kind: "candidate-first-look-failed", frame: false });
      expect(p.text()).toBe(W1);
      expect(p.scanKind()).toBe("idle");
      const calls = viewportQueryMock.mock.calls.length;
      await pan(p, { xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      expect(viewportQueryMock.mock.calls.length).toBe(calls);
      expect(p.text()).toBe(W1);
    }
  );

  it("SR-B2-apply: an Apply's first look fails before any batch: W2; a pan's fill starts by clearing it", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    tileQueries("sh_t00");
    await pan(p, inner(tile(p, 0, 0)));
    complete("sh_t00");
    tileQueries("sh_apply");
    await p.session.reissueUnrestricted(null, { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" });
    const mark = p.mark();
    sinkFor("sh_apply").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual({ kind: "candidate-first-look-failed", frame: true });
    expect(p.text()).toBe(W2);
    expect(p.scanKind()).toBe("idle");
    const panMark = p.mark();
    const calls = viewportQueryMock.mock.calls.length;
    await pan(p, inner(tile(p, 0, 0)));
    expect(viewportQueryMock.mock.calls.length).toBe(calls + 1); // the frame survived the Apply: the pan plans
    expect(p.statusEvents.slice(panMark.s)[0]).toEqual({ kind: "candidate-fill-progress" });
    expect(p.text()).toBeNull(); // W2 does not stand through the fill it started
  });

  it("SR-B3: a first look failing after rows, before any plan: the failure sentence, and the scan ends", async () => {
    const p = makeProbe();
    await p.session.reissueUnrestricted(null, null);
    sinkFor("sh_1").onBatch(new Uint8Array([1]), true);
    const mark = p.mark();
    sinkFor("sh_1").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();

    expect(p.session.manager.gridFrame).not.toBeNull();
    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual({ kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" });
    expect(p.text()).toBe(PARTIAL_FAILURE);
    expect(p.scanKind()).toBe("idle");
  });

  it("SR-B-guard: a self-cancelled, a session-ended and a superseded first-look terminal each emit no candidate-first-look-failed", async () => {
    const failedAfter = (p: Probe, s: number) => p.statusEvents.slice(s).filter((e) => e.kind === "candidate-first-look-failed");

    // Self-cancelled: an Apply's first look cancelled by the relief lever while a frame exists.
    const a = makeProbe();
    await openFirstLook(a);
    tileQueries("sh_apply");
    await a.session.reissueUnrestricted(null, null);
    a.session.relinquishFill();
    const aMark = a.mark();
    sinkFor("sh_apply").onTerminal({ kind: "Cancelled", detail: "" });
    await flush();
    expect(failedAfter(a, aMark.s)).toEqual([]);

    // Session-ended: the source changed under the first look.
    const b = makeProbe();
    tileQueries("sh_b");
    await b.session.reissueUnrestricted(null, null);
    const bMark = b.mark();
    sinkFor("sh_b").onTerminal({ kind: "ProducerFailed", detail: REAL_SOURCE_CHANGED_TERMINAL_DETAIL });
    await flush();
    expect(failedAfter(b, bMark.s)).toEqual([]);

    // Superseded: an earlier first look's late failure, after a later one was issued.
    const c = makeProbe();
    tileQueries("sh_old", "sh_new");
    await c.session.reissueUnrestricted(null, null);
    await c.session.reissueUnrestricted(null, null);
    const cMark = c.mark();
    sinkFor("sh_old").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();
    expect(failedAfter(c, cMark.s)).toEqual([]);
  });
});

// C-1 of both gates (the form's Amendment 2, items 2, 4 and 5; the reviewer's probes G330R-SIB, G330R-PRE and G330R-CTL): the
// tile ends while an Apply's first look still runs, so the view can settle only at that look's `Completed` terminal, after a plan.
// Each mutation below narrows the fix's condition so that it skips the one settled state its test reaches.
describe("case A-apply: the tile ends while an Apply's first look runs, then the look completes", () => {
  /** Open; a pan to 0:0 that settles; an Apply; a pan to 0:0 during its first look, its tile query answered by `answers`. */
  async function panDuringApply(p: Probe, ...answers: Array<string | Ticket>) {
    await openFirstLook(p);
    tileQueries("sh_t00");
    await pan(p, inner(tile(p, 0, 0)));
    complete("sh_t00");
    tileQueries("sh_apply", ...answers);
    await p.session.reissueUnrestricted(null, null);
    const mark = p.mark();
    await pan(p, inner(tile(p, 0, 0)));
    return mark;
  }
  async function lookCompletes(): Promise<void> {
    sinkFor("sh_apply").onBatch(new Uint8Array([1]), true);
    sinkFor("sh_apply").onTerminal({ kind: "Completed", detail: "" });
    await flush();
  }

  // Mutation M-C1a: the fix skips a view that settles partial (`(hasPlanned && currentSettledState() !== "settled-partial")`
  // in its condition). Expected failure: no status event after the mark, so the first status assertion reads undefined.
  it("SR-A-apply-refused: the only tracked tile refused twice during the look, which then completes: the partial sentence, and the scan ends", async () => {
    const p = makeProbe();
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    const mark = await panDuringApply(p, first, second);
    expect(p.session.manager.trackedTileCount).toBe(1);
    await refuseTwice(first, second, 2);
    expect(p.session.manager.trackedTileCount).toBe(0);
    await lookCompletes();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(WITHIN_PARTIAL);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  // Mutation M-C1b: the fix skips a view that settles with a failure (`... !== "settled-partial-failure"`). Expected failure:
  // no status event after the mark, so the first status assertion reads undefined.
  it("SR-A-apply-failed: the tile's stream ends ProducerFailed during the look, which then completes: the failure sentence, and the scan ends", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    sinkFor("sh_t00b").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();
    expect(p.session.manager.trackedTileCount).toBe(0);
    await lookCompletes();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual({ kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" });
    expect(p.text()).toBe(PARTIAL_FAILURE);
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  // Amendment 2 item 4's success case. Mutation M-C1c: the fix skips a view that settles complete (`... !== "settled-complete"`).
  // Expected failure: no status event after the mark, so the first status assertion reads undefined.
  it("SR-A-apply-success: the tile completes during the look, which then completes: the settled sentence, and the scan ends", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    complete("sh_t00b");
    expect(p.session.manager.trackedTileCount).toBe(0);
    await lookCompletes();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual({ kind: "candidate-within-budget", residentFeatureCount: 3, settled: "complete" });
    expect(p.text()).toBe("Showing all features in view. 3 features loaded, including any outside the view.");
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  // A failed first look after a plan (a-failed-first-look, section 4, L1 to L6): once a plan has run, the planned tiles alone decide
  // failed, not loaded or complete; the look's own failure adds nothing to that count (section 2.3). The look is the Apply's own.
  const COMPLETE = "Showing all features in view. 3 features loaded, including any outside the view.";
  const FAILURE_EVENT: ResidencyStatusEvent = { kind: "candidate-within-budget", residentFeatureCount: 3, settled: "partial-failure" };
  const COMPLETE_EVENT: ResidencyStatusEvent = { kind: "candidate-within-budget", residentFeatureCount: 3, settled: "complete" };
  async function lookFails(): Promise<void> {
    sinkFor("sh_apply").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();
  }
  const withinBudgetEvents = (p: Probe, from: number) => p.statusEvents.slice(from).filter((e) => e.kind === "candidate-within-budget");

  // RECORDED MUTATION (M3, this form, section 4): in the look's `onTerminal` (candidateArmSession.ts), inside `if (!wasSelfCancelled)`, put back the write
  // `if (wasCurrent && terminal.kind !== "Completed") { failedCoveringTerminals.set(INITIAL_TILE_KEY, terminal.kind); }`.
  // Expected failure: the last status after the mark is the failure sentence's event, not the complete one.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M3): L1, L2 and L4 fail (L1: expected { …(3) } to deeply equal { …(3) }); the changed untiled-failure test of candidateArmSession.test.ts fails too (expected false to be true). Reverted after observing.
  it("L1: the look fails after every tile is whole: the complete sentence, and the scan ends", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    complete("sh_t00b");
    expect(p.session.manager.trackedTileCount).toBe(0);
    await lookFails();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(COMPLETE_EVENT);
    expect(p.text()).toBe(COMPLETE);
    expect(p.scanEvents.slice(mark.sc).at(-1)).toEqual({ kind: "reset" });
    expect(p.scanKind()).toBe("idle");
  });

  // RECORDED MUTATION (M3, as for L1). Expected failure: after the tile ends, the last status is the failure sentence's event.
  it("L2: the look fails while the tile runs, then the tile is whole: nothing settled at the failure, the complete sentence at the tile's end", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    expect(p.session.manager.trackedTileCount).toBe(1);
    await lookFails();
    expect(withinBudgetEvents(p, mark.s), "nothing settles while the tile runs").toEqual([]);
    expect(p.text()).toBeNull();
    complete("sh_t00b");
    await flush();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(COMPLETE_EVENT);
    expect(p.text()).toBe(COMPLETE);
    expect(p.scanKind()).toBe("idle");
  });

  // RECORDED MUTATION (M4, this form, section 4): in the manager's `onTerminal` (candidateArmSession.ts) a tile's failure is no longer recorded in
  // `failedCoveringTerminals`. Expected failure: the last status is the complete sentence's event, not the failure sentence's.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M4): L3 (both orders) and SR-A-apply-failed fail: expected { …(3) } to deeply equal { …(3) }. Reverted after observing.
  it("L3: the look fails first and the tile fails after it: the failure sentence", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    await lookFails();
    sinkFor("sh_t00b").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(FAILURE_EVENT);
    expect(p.text()).toBe(PARTIAL_FAILURE);
    expect(p.scanKind()).toBe("idle");
  });

  // RECORDED MUTATION (M4, as above). Expected failure: as for the one above.
  it("L3: the tile fails first and the look fails after it: the failure sentence", async () => {
    const p = makeProbe();
    const mark = await panDuringApply(p, "sh_t00b");
    sinkFor("sh_t00b").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
    await flush();
    await lookFails();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(FAILURE_EVENT);
    expect(p.text()).toBe(PARTIAL_FAILURE);
    expect(p.scanKind()).toBe("idle");
  });

  // RECORDED MUTATION (M5, this form, section 4): in `isFillComplete` (candidateArmSession.ts) the loop over `lastCoveringTileKeys` is skipped.
  // Expected failure: the last status is the complete sentence's event, not "some areas were not loaded".
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M5): L4 fails with SR-A1, SR-A2, SR-A3, SR-A4, SR-A-control and SR-A-apply-refused: expected { …(3) } to deeply equal { …(3) } (SR-A3: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …'). Reverted after observing.
  it("L4: the look fails and the only tile was refused twice: the sentence that some areas were not loaded", async () => {
    const p = makeProbe();
    const [first, second] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    const mark = await panDuringApply(p, first, second);
    await refuseTwice(first, second, 2);
    expect(p.session.manager.trackedTileCount).toBe(0);
    await lookFails();

    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(WITHIN_PARTIAL);
    expect(p.text()).toBe(PARTIAL);
    expect(p.scanKind()).toBe("idle");
  });

  // RECORDED MUTATION (M6, this form, section 4): in `emitResidencyStatus` (candidateArmSession.ts) the first branch, `if (overBudget) { ... }`, is skipped.
  // Expected failure: the last status is not the over-budget event.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M6): L5 fails with SR-A3, SR-C and SR-C2: the budget is over before the look fails: expected undefined to be 'candidate-over-budget'. Reverted after observing.
  it("L5: the look fails while the view is over the render budget: the over-budget sentence, settled", async () => {
    let batches = 0;
    const p = makeProbe({ pushTileBatch: vi.fn(() => ({ ...OK_INGEST, overBudget: ++batches === 3 })) });
    const mark = await panDuringApply(p, "sh_t00b");
    sinkFor("sh_t00b").onBatch(new Uint8Array([2]), true);
    await flush();
    expect(p.statusEvents.slice(mark.s).at(-1)?.kind, "the budget is over before the look fails").toBe("candidate-over-budget");
    await lookFails();

    expect(p.statusEvents.slice(mark.s).at(-1)?.kind).toBe("candidate-over-budget");
    expect(p.text()).toBe(OVER_BUDGET + SETTLED_SUFFIX);
    expect(withinBudgetEvents(p, mark.s)).toEqual([]);
  });

  // RECORDED MUTATION (M7, this form, section 4): in `currentSettledState` (candidateArmSession.ts) `pendingViewportChange` is passed as `false`.
  // Expected failure: a within-budget status is sent at the look's failure, while a move still waits.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M7): L6 fails alone: the move has not planned: nothing settles: expected [ { …(3) } ] to deeply equal []. Reverted after observing.
  it("L6: the look fails while a move waits: nothing settles at the failure, and the move's tiles then decide", async () => {
    const p = makeProbe();
    await panDuringApply(p, "sh_t00b");
    complete("sh_t00b");
    tileQueries("sh_move");
    p.session.onViewportChanged(inner(tile(p, 0, 5)));
    const mark = p.mark();
    await lookFails();
    expect(withinBudgetEvents(p, mark.s), "the move has not planned: nothing settles").toEqual([]);
    expect(p.text()).toBeNull();

    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    await flush();
    complete("sh_move");
    await flush();
    expect(p.statusEvents.slice(mark.s).at(-1)).toEqual(COMPLETE_EVENT);
    expect(p.text()).toBe(COMPLETE);
    expect(p.scanKind()).toBe("idle");
  });
});

// The empty map's cure (`governance/forms/frontends/THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md`, sections 2 and 4 and Amendment 1): a change of the filter stops the look it replaces, a look refused
// for want of a connection before any plan says so, and the next settled pan or zoom asks again.
const F0: Filter = { predicate: "id >= 0", dialect: "duckdb-expr/0" };
const F1: Filter = { predicate: "id >= 1", dialect: "duckdb-expr/0" };
const VIEW: AuthoritativeBbox = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 };
const ALL_IN_VIEW = "Showing all features in view. 3 features loaded, including any outside the view.";
const never = () => new Promise<never>(() => {});
const filterRefused = () => new SkpCallError({ code: "skp.filter_unknown_column", message: "no such column", fields: {} });
const failedLooks = (p: Probe) => p.statusEvents.filter((e) => e.kind === "candidate-first-look-failed");

/** `applyFilter` as App.tsx calls it, over the session's own `reissueUnrestricted`: F1 is applied while F0 is in force, and the map has reported no view. */
function applyChange(p: Probe) {
  return applyFilter(F1, {
    requestViewport: (bbox, filter) => p.session.reissueUnrestricted(bbox, filter),
    cancelPendingDebounce: () => p.session.cancelPendingViewportChange(),
    getLastViewportBbox: () => null,
    getActiveFilter: () => F0,
    commitActiveFilter: vi.fn(),
    resetFitForNewGeneration: vi.fn(),
  });
}

/** A change whose request, and the one request for the filter before, are both refused. The later requests never answer. */
async function changeRefusedTwice(p: Probe, refusal: () => SkpCallError = connectionsExhausted): Promise<void> {
  viewportQueryMock.mockReset().mockImplementation(() => Promise.reject(refusal()));
  expect((await applyChange(p)).kind).toBe("refused");
  await flush();
  expect(viewportQueryMock).toHaveBeenCalledTimes(2);
  viewportQueryMock.mockReset().mockImplementation(never);
}

/** A map that never drew: the change comes while the open's look runs, and both requests are refused. */
async function neverDrawn(p: Probe): Promise<void> {
  await p.session.reissueUnrestricted(null, F0);
  await changeRefusedTwice(p);
  expect(p.session.manager.gridFrame).toBeNull();
}

describe("a change of the filter that is refused: the map comes back", () => {
  it.each([
    ["no tile grid", false, undefined],
    ["a tile grid", true, undefined],
    ["a tile grid, the camera kept", true, { keepCamera: true } as const],
  ] as const)("a_change_stops_the_look_it_replaces (%s)", async (_name, grid, options) => {
    const p = makeProbe();
    if (grid) await openFirstLook(p);
    viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_old" }).mockResolvedValueOnce({ stream: "sh_new" });
    await p.session.reissueUnrestricted(null, F0);
    await p.session.reissueUnrestricted(null, F1, options);
    expect(cancelMock.mock.calls).toEqual([["sh_old"]]);
    expect(cancelMock.mock.invocationCallOrder[0]).toBeLessThan(viewportQueryMock.mock.invocationCallOrder[1]);

    const mark = p.mark();
    const drawn = vi.mocked(p.canvas.pushTileBatch!).mock.calls.length;
    sinkFor("sh_old").onBatch(new Uint8Array([3]), true);
    expect(p.canvas.pushTileBatch).toHaveBeenCalledTimes(drawn);
    sinkFor("sh_old").onTerminal({ kind: "Cancelled", detail: "" });
    await flush();
    expect(p.statusEvents.slice(mark.s)).toEqual([]);
    const lines = logSessionEventMock.mock.calls.filter(([event, text]) => event === "candidate-untiled-terminal" && String(text).includes("sh_old"));
    expect(lines).toHaveLength(1);
    expect(lines[0][1]).toContain("(superseded");
  });

  it("two_refusals_leave_a_sentence_and_a_pan_brings_the_map_back", async () => {
    const p = makeProbe();
    await openFirstLook(p);
    await changeRefusedTwice(p);
    expect(p.text()).toBe(W2);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(viewportQueryMock).not.toHaveBeenCalled();

    await pan(p, inner(tile(p, 0, 0)));
    expect(viewportQueryMock).toHaveBeenCalled();
    for (const [, bbox, , , filter] of viewportQueryMock.mock.calls) {
      expect(bbox).not.toBeNull();
      expect(filter).toEqual(F0);
    }
    expect(p.text()).toBeNull();
  });

  it("a_map_that_never_drew_asks_for_the_look_again_after_a_pan", async () => {
    const issued = vi.fn();
    const p = makeProbe({ shownViewportBbox: () => ({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 }) }, { onTileRequestIssued: issued });
    await neverDrawn(p);
    expect(p.text()).toBe(W2);

    viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_again" }).mockImplementation(never);
    await pan(p, VIEW);
    expect(viewportQueryMock.mock.calls).toEqual([["ds_x", null, null, encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT)), F0, null]]);
    expect(p.text()).toBeNull();
    expect(p.scanKind()).not.toBe("idle");
    expect(issued.mock.calls).toEqual([[F0]]);

    complete("sh_again");
    await flush();
    expect(logSessionEventMock.mock.calls.filter(([event]) => event === "candidate-first-look-view-planned")).toHaveLength(1);
    expect(viewportQueryMock.mock.calls.length).toBeGreaterThan(1);
  });

  it("a_third_refusal_keeps_the_sentence_and_one_move_asks_once", async () => {
    const p = makeProbe();
    await neverDrawn(p);
    const moveAsksOnceAndNoMore = async () => {
      await pan(p, VIEW);
      expect(viewportQueryMock).toHaveBeenCalledTimes(1);
      expect(p.text()).toBe(W2);
      await vi.advanceTimersByTimeAsync(60_000);
      expect(viewportQueryMock).toHaveBeenCalledTimes(1);
    };

    viewportQueryMock.mockReset().mockImplementation(() => Promise.reject(connectionsExhausted()));
    await moveAsksOnceAndNoMore();
    viewportQueryMock.mockReset().mockImplementation(() => Promise.reject(filterRefused()));
    await moveAsksOnceAndNoMore();
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_noattach" });
    dataPlaneAttachMock.mockRejectedValueOnce(new Error("no attach"));
    await moveAsksOnceAndNoMore();

    const held = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementation(() => held.promise);
    await pan(p, VIEW);
    await pan(p, VIEW);
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
    held.resolve({ stream: "sh_granted" });
    await flush();
    expect(p.text()).toBeNull();
  });

  it("another_refusal_says_nothing_new", async () => {
    const p = makeProbe();
    await p.session.reissueUnrestricted(null, F0);
    await changeRefusedTwice(p, filterRefused);
    expect(failedLooks(p)).toEqual([]);
    expect(p.text()).toBeNull();
    await pan(p, VIEW);
    expect(viewportQueryMock).not.toHaveBeenCalled();
  });

  it("an_accepted_second_request_leaves_no_sentence", async () => {
    const p = makeProbe();
    await p.session.reissueUnrestricted(null, F0);
    viewportQueryMock.mockReset().mockImplementationOnce(() => Promise.reject(connectionsExhausted())).mockResolvedValueOnce({ stream: "sh_before" }).mockImplementation(never);
    expect((await applyChange(p)).kind).toBe("refused");
    sinkFor("sh_before").onTerminal({ kind: "Completed", detail: "" });
    await flush();
    expect(p.text()).toBeNull();
    await pan(p, VIEW);
    expect(viewportQueryMock).toHaveBeenCalledTimes(2);
  });

  it("a_session_that_ended_is_told_once", async () => {
    const ended = vi.fn();
    const p = makeProbe({}, { onSessionEnded: ended });
    await neverDrawn(p);
    viewportQueryMock.mockReset().mockImplementation(() => Promise.reject(new SkpCallError({ code: "engine.source_changed", message: "the file changed", fields: {} })));
    await pan(p, VIEW);
    await pan(p, VIEW);
    expect(ended).toHaveBeenCalledTimes(1);
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
  });

  it("a_file_without_a_usable_box_column_asks_for_the_look_again", async () => {
    const p = makeProbe({}, { hasUsableCovering: false });
    await openFirstLook(p);
    await changeRefusedTwice(p);
    expect(p.text()).toBe(W2);

    const held = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementationOnce(() => held.promise).mockImplementation(never);
    await pan(p, inner(tile(p, 0, 0)));
    expect(viewportQueryMock.mock.calls.map((call) => call[1])).toEqual([null]);
    held.resolve({ stream: "sh_again" });
    await flush();
    expect(p.text()).toBeNull();
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
  });

  it("a_look_refused_late_says_nothing", async () => {
    // An older look refused after a newer one began.
    const a = makeProbe();
    await openFirstLook(a);
    const older = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementationOnce(() => older.promise).mockResolvedValueOnce({ stream: "sh_newer" });
    const olderAnswer = a.session.reissueUnrestricted(null, F0);
    await a.session.reissueUnrestricted(null, F1);
    older.reject(connectionsExhausted());
    await expect(olderAnswer).rejects.toThrow();
    await flush();
    expect(failedLooks(a)).toEqual([]);

    // A look refused after a view was planned.
    startStreamMock.mockClear();
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    const b = makeProbe();
    await openFirstLook(b);
    const look = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementationOnce(() => look.promise).mockImplementation(never);
    const answer = b.session.reissueUnrestricted(null, F1);
    await pan(b, inner(tile(b, 0, 0)));
    expect(viewportQueryMock.mock.calls.length, "setup: the view was planned").toBeGreaterThan(1);
    look.reject(connectionsExhausted());
    await expect(answer).rejects.toThrow();
    await flush();
    expect(failedLooks(b)).toEqual([]);
  });

  it("a_refused_look_after_a_whole_one_does_not_vouch_for_the_next_view", async () => {
    /** A whole first look and the whole-view sentence; a refused change; a pan that asks for two tiles, their answers being `answers`. */
    async function panAfterRefusedChange(first: string, ...answers: Array<string | Ticket>) {
      startStreamMock.mockClear();
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
      const p = makeProbe();
      await openFirstLook(p);
      tileQueries(first);
      await pan(p, inner(tile(p, 0, 0)));
      complete(first);
      await flush();
      expect(p.text(), "setup: the whole-view sentence stands").toBe(ALL_IN_VIEW);
      await changeRefusedTwice(p);
      const mark = p.mark();
      tileQueries(...answers);
      await pan(p, inner(tile(p, 0, 5), tile(p, 0, 6)));
      const saidAll = () => p.statusEvents.slice(mark.s).filter((e) => e.kind === "candidate-within-budget" && e.settled === "complete");
      return { p, saidAll };
    }

    const [firstTry, secondTry] = [deferred<{ stream: string }>(), deferred<{ stream: string }>()];
    const refused = await panAfterRefusedChange("sh_a0", "sh_a5", firstTry, secondTry);
    complete("sh_a5");
    await refuseTwice(firstTry, secondTry, 2);
    expect(refused.p.text()).toBe(PARTIAL);
    expect(refused.saidAll()).toEqual([]);

    const whole = await panAfterRefusedChange("sh_b0", "sh_b5", "sh_b6");
    complete("sh_b5");
    await flush();
    expect(whole.saidAll()).toEqual([]);
    complete("sh_b6");
    await flush();
    expect(whole.p.text()).toBe(ALL_IN_VIEW);
    // The map then shows ground that no plan asked for, as after a resize: the look before the change does not vouch for it.
    whole.p.session.viewShown(inner(tile(whole.p, 0, 5), tile(whole.p, 0, 9)));
    expect(whole.p.text()).toBe(PARTIAL);
  });

  // Mutation O1: take out `askRefusedLookAgain`'s check that its request was issued. Expected failure: the superseded ask takes the sentence away.
  it("a_replaced_ask_for_the_look_takes_nothing_away", async () => {
    const p = makeProbe();
    await neverDrawn(p);
    const held = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementationOnce(() => held.promise).mockImplementation(never);
    await pan(p, VIEW);
    expect(viewportQueryMock, "setup: the look is asked again").toHaveBeenCalledTimes(1);
    await changeRefusedTwice(p);
    cancelMock.mockClear();

    held.resolve({ stream: "sh_old" });
    await flush();
    expect(cancelMock.mock.calls).toEqual([["sh_old"]]);
    expect(p.text()).toBe(W2);
    await pan(p, VIEW);
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
  });

  // Mutation O2: take `!sessionEnded` (first case) or `!stopped` (second) out of `endRefusedLook`'s condition. Expected failure: the refusal is still told.
  it.each([
    ["the session ended", async (p: Probe) => p.session.manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL)],
    ["the session stopped", async (p: Probe) => p.session.stop()],
  ] as const)("a_look_refused_after_the_end_says_nothing (%s)", async (_name, end) => {
    const p = makeProbe();
    const look = deferred<{ stream: string }>();
    viewportQueryMock.mockReset().mockImplementationOnce(() => look.promise).mockImplementation(never);
    const answer = p.session.reissueUnrestricted(null, F0);
    await end(p);
    look.reject(connectionsExhausted());
    await expect(answer).rejects.toThrow();
    await flush();
    expect(failedLooks(p)).toEqual([]);
  });
});

// `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md`, section 4.
describe("the status line during a move, after a refused change", () => {
  // RECORDED MUTATION (M10): onViewportChanged asks neither record. (M11): it does not ask standingWithinBudgetComplete.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutations M10 and M11, each alone): AssertionError: the sentence stands through the wait: expected null to be 'The map couldn’t load data for this v…'. Reverted after observing.
  it("move, C11: after a complete sentence a refused Apply keeps its sentence through the wait of a move, and the move asks again", async () => {
    const issued = vi.fn();
    const p = makeProbe({}, { onTileRequestIssued: issued });
    await openFirstLook(p);
    tileQueries("sh_c11");
    await pan(p, inner(tile(p, 0, 0)));
    complete("sh_c11");
    await flush();
    expect(p.text(), "setup: the complete sentence stands").toBe(ALL_IN_VIEW);
    await changeRefusedTwice(p);
    expect(p.text(), "setup: the refused change says so").toBe(W2);
    issued.mockClear();
    p.session.onViewportChanged(inner(tile(p, 0, 5)));
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS - 1);
    expect(p.text(), "the sentence stands through the wait").toBe(W2);
    expect(issued, "no request is reported, so the mark holds").not.toHaveBeenCalled();
    expect(viewportQueryMock).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    await flush();
    expect(viewportQueryMock, "the move asks again").toHaveBeenCalled();
  });
});
