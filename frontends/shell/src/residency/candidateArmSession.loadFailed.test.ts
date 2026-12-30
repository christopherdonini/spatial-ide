// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * `onLoadFailed` of the candidate session (`governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md`, section 2.2 item 2 and section 5; LB1 to LB6). Drives the REAL `startCandidateArmSession` and
 * `TileViewportStreamManager`; only the kernel's boundary is mocked, as in `candidateArmSession.refusal.test.ts` (whose probe this one follows, with a fake canvas). The details are the shapes the kernel sends:
 * `<code>: <message>`, whose message for a wkb refusal is `wkb: <detail>`. Each scene that compares the status events runs twice, with the callback and without it: the events must be the same.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});

const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));

const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", () => ({ startStream: startStreamMock }));

vi.mock("../instrument/residencyInstrument", () => ({
  recordResidencyStreamIssued: vi.fn(),
  recordResidencyTileRequested: vi.fn(),
  recordResidencyStreamEnded: vi.fn(),
  recordResidencyBatchArrived: vi.fn(),
}));

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import type { FormattedRefusal } from "../admission/formatRefusal";
import type { TileBatchIngestOutcome, WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import { tileBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import type { StreamSink, Terminal } from "../streaming/transport";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS } from "../streaming/viewportStreamManager";
import { startCandidateArmSession } from "./candidateArmSession";
import { nextResidencyStatus } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

const WKB = (n: number): Terminal => ({ kind: "ProducerFailed", detail: `engine.wkb: wkb: truncated: wanted 16 bytes at ${n}` });
const QUERY: Terminal = { kind: "ProducerFailed", detail: "engine.query: query: the database said no" };
const NO_CODE: Terminal = { kind: "TransportFailed", detail: "the socket closed before an end frame" };
const DEGENERATE = { xmin: 0, ymin: 0, xmax: 0, ymax: 0 };
const OK_INGEST: TileBatchIngestOutcome = { rowsAdmitted: 1, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: DEGENERATE, batchExtent: null };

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

function sinkFor(handle: string): StreamSink {
  const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
  if (!call) throw new Error(`no stream started for ${handle}`);
  return call[0].sink as StreamSink;
}

async function flush(): Promise<void> {
  for (let i = 0; i < 25; i++) await Promise.resolve();
}

function inner(a: AuthoritativeBbox): AuthoritativeBbox {
  const qx = (a.xmax - a.xmin) / 4;
  const qy = (a.ymax - a.ymin) / 4;
  return { xmin: a.xmin + qx, ymin: a.ymin + qy, xmax: a.xmax - qx, ymax: a.ymax - qy };
}

/** The session with the App's callbacks; `withCallback` false leaves `onLoadFailed` out, for the comparison. */
function makeProbe(withCallback: boolean, canvasOverrides: Partial<WorkingCanvasHandle> = {}) {
  // A scene may make several probes: the earlier one's streams and queries are not this one's.
  startStreamMock.mockClear();
  viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
  const statusEvents: ResidencyStatusEvent[] = [];
  const told: FormattedRefusal[] = [];
  let standing: ResidencyStatus | null = null;
  const session = startCandidateArmSession({
    dataset: "ds_x",
    crsUnit: "metre",
    canvas: fakeCanvas(canvasOverrides),
    columns: null,
    onResidencyStatusChange: (event) => {
      statusEvents.push(event);
      standing = nextResidencyStatus(event, standing);
    },
    applyScanEvent: () => {},
    ...(withCallback ? { onLoadFailed: (refusal: FormattedRefusal) => void told.push(refusal) } : {}),
  });
  return { session, statusEvents, told, standing: () => standing, mark: () => statusEvents.length };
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
function tileQueries(...streams: string[]): void {
  viewportQueryMock.mockReset();
  for (const s of streams) viewportQueryMock.mockResolvedValueOnce({ stream: s });
  viewportQueryMock.mockImplementation(() => new Promise(() => {}));
}
function complete(handle: string): void {
  sinkFor(handle).onBatch(new Uint8Array([2]), true);
  sinkFor(handle).onTerminal({ kind: "Completed", detail: "" });
}
async function ends(handle: string, terminal: Terminal): Promise<void> {
  sinkFor(handle).onTerminal(terminal);
  await flush();
}
/** Open; a pan to 0:0 that settles; an Apply; a pan to 0:0 during its first look (the look is `sh_apply`, the tile `sh_t00b`). */
async function panDuringApply(p: Probe): Promise<number> {
  await openFirstLook(p);
  tileQueries("sh_t00");
  await pan(p, inner(tile(p, 0, 0)));
  complete("sh_t00");
  tileQueries("sh_apply", "sh_t00b");
  await p.session.reissueUnrestricted(null, null);
  const mark = p.mark();
  await pan(p, inner(tile(p, 0, 0)));
  return mark;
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

describe("onLoadFailed: the look (LB1 to LB3)", () => {
  // RECORDED MUTATION for LB1: in the look's sink (`issueUntiledQuery`, candidateArmSession.ts) drop the call of the function that tells `onLoadFailed`. Expected failure: no call is made.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB1, LB2 and LB3 fail; AB1 and AB3 of App.loadFailed.test.tsx fail too: LB1: expected [] to deeply equal [ { code: 'engine.wkb', …(2) } ]. Reverted after observing.
  it("LB1: the look fails before any plan: one call, with the code and the message", async () => {
    const p = makeProbe(true);
    await p.session.reissueUnrestricted(null, null);
    await ends("sh_1", WKB(5));
    expect(p.told).toEqual([{ code: "engine.wkb", message: "wkb: truncated: wanted 16 bytes at 5", fields: [] }]);
    expect(p.statusEvents.at(-1)).toEqual({ kind: "candidate-first-look-failed", frame: false });
  });

  // RECORDED MUTATION for LB2: put the call behind `hasPlanned` being false (`!hasPlanned`). Expected failure: the look that fails after a plan makes no call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB2 fails alone: after a plan: expected [] to deeply equal [ 'engine.wkb' ]. Reverted after observing.
  it("LB2: the look fails after a plan, and over the render budget: one call each, the status events those of a session with no callback", async () => {
    const scenes: Array<[string, (withCallback: boolean) => Promise<Probe>]> = [
      [
        "after a plan",
        async (withCallback) => {
          const p = makeProbe(withCallback);
          await panDuringApply(p);
          await ends("sh_apply", WKB(5));
          return p;
        },
      ],
      [
        "over budget",
        async (withCallback) => {
          let batches = 0;
          const p = makeProbe(withCallback, { pushTileBatch: vi.fn(() => ({ ...OK_INGEST, overBudget: ++batches === 3 })) });
          await panDuringApply(p);
          sinkFor("sh_t00b").onBatch(new Uint8Array([2]), true);
          await flush();
          expect(p.statusEvents.at(-1)?.kind, "setup: the budget is over before the look fails").toBe("candidate-over-budget");
          await ends("sh_apply", WKB(5));
          return p;
        },
      ],
    ];
    for (const [name, scene] of scenes) {
      const without = await scene(false);
      const withCall = await scene(true);
      expect(withCall.told.map((r) => r.code), name).toEqual(["engine.wkb"]);
      expect(withCall.statusEvents, `${name}: the status events are those of a session with no callback`).toEqual(without.statusEvents);
    }
  });

  // RECORDED MUTATION for LB3: put the call behind `!relinquishedReEmitted`. Expected failure: the look that fails after a Cancel makes no call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB3 fails alone, the condition written `wasCurrent && !lastEmittedRelinquishedUntiled`, which is the definition of `relinquishedReEmitted` (that constant is declared after the call's line): expected [] to deeply equal [ 'engine.wkb' ]. Reverted after observing.
  it("LB3: Cancel before the first row, then the look fails: one call, the Cancel's sentence sent as without the callback", async () => {
    const scene = async (withCallback: boolean): Promise<Probe> => {
      const p = makeProbe(withCallback);
      await p.session.reissueUnrestricted(null, null);
      p.session.relinquishFill();
      expect(p.statusEvents.at(-1)?.kind, "setup: the Cancel's sentence is standing").toBe("candidate-relinquished");
      await ends("sh_1", WKB(5));
      return p;
    };
    const without = await scene(false);
    const withCall = await scene(true);
    expect(withCall.told.map((r) => r.code)).toEqual(["engine.wkb"]);
    expect(withCall.statusEvents).toEqual(without.statusEvents);
  });
});

describe("onLoadFailed: a tile (LB4, LB5)", () => {
  // RECORDED MUTATION for LB4: drop the set of told codes (`toldLoadFailures`), so that the function tells every failure. Expected failure: the second tile with the same code makes a call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB4 and AB2 fail: the second tile, the same code: expected [ 'engine.wkb', 'engine.wkb' ] to deeply equal [ 'engine.wkb' ]. Reverted after observing.
  it("LB4: a tile fails: one call; a second tile with the same code: none; with another code: a second call", async () => {
    const p = makeProbe(true);
    await openFirstLook(p);
    tileQueries("sh_t00", "sh_t01", "sh_t02");
    await pan(p, { ...inner(tile(p, 0, 0)), xmax: inner(tile(p, 0, 2)).xmax });
    expect(p.session.manager.trackedTileCount, "setup: three tiles run").toBe(3);
    await ends("sh_t00", WKB(5));
    expect(p.told.map((r) => r.code)).toEqual(["engine.wkb"]);
    await ends("sh_t01", WKB(9));
    expect(p.told.map((r) => r.code), "the second tile, the same code").toEqual(["engine.wkb"]);
    await ends("sh_t02", QUERY);
    expect(p.told.map((r) => r.code), "another code").toEqual(["engine.wkb", "engine.query"]);
    tileQueries("sh_t07");
    await pan(p, inner(tile(p, 0, 7)));
    await ends("sh_t07", NO_CODE);
    expect(p.told.map((r) => r.code), "a failure with no code").toEqual(["engine.wkb", "engine.query", "stream-failed"]);
    expect(p.told[0].message).toBe("wkb: truncated: wanted 16 bytes at 5");
  });

  // RECORDED MUTATION for LB5: do not clear the set of told codes in `reissueUnrestricted`. Expected failure: the same code after a new look makes no call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB5 and AB3 fail: expected [ 'engine.wkb' ] to deeply equal [ 'engine.wkb', 'engine.wkb' ]. Reverted after observing.
  it("LB5: after a new look the same code is told again", async () => {
    const p = makeProbe(true);
    await openFirstLook(p);
    tileQueries("sh_t00");
    await pan(p, inner(tile(p, 0, 0)));
    await ends("sh_t00", WKB(5));
    expect(p.told).toHaveLength(1);
    tileQueries("sh_apply", "sh_t00b");
    await p.session.reissueUnrestricted(null, null);
    await pan(p, inner(tile(p, 0, 0)));
    await ends("sh_t00b", WKB(5));
    expect(p.told.map((r) => r.code)).toEqual(["engine.wkb", "engine.wkb"]);
  });
});

describe("onLoadFailed: what is not told (LB6)", () => {
  // RECORDED MUTATION for LB6: drop `wasCurrent` from the call's condition in the look's sink. Expected failure: scenes 1 and 2 each make a call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB6 fails alone: scene 1: an earlier look's late failure: expected [ { code: 'engine.wkb', …(2) } ] to deeply equal []. Reverted after observing.
  // RECORDED MUTATION for LB6: drop the stopped return of the function that tells the failure. Expected failure: scene 3 makes a call.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB6 fails alone: scene 3: after stop: expected [ { code: 'engine.wkb', …(2) } ] to deeply equal []. Reverted after observing.
  it("LB6: an earlier look's late failure; a look the app cancelled itself while its map has a grid; a failure delivered after stop is called and before its wait ends: none", async () => {
    // Scene 1: an earlier look's late failure, after a later one was issued.
    const a = makeProbe(true);
    tileQueries("sh_old", "sh_new");
    await a.session.reissueUnrestricted(null, null);
    await a.session.reissueUnrestricted(null, null);
    await ends("sh_old", WKB(5));
    expect(a.told, "scene 1: an earlier look's late failure").toEqual([]);

    // Scene 2: the app's own Cancel with a grid cancels the look; its end arrives as a failure.
    const b = makeProbe(true);
    await openFirstLook(b);
    tileQueries("sh_apply");
    await b.session.reissueUnrestricted(null, null);
    b.session.relinquishFill();
    await ends("sh_apply", WKB(5));
    expect(b.told, "scene 2: a look the app cancelled itself").toEqual([]);

    // Scene 3: `stop` is called and the look's failure arrives before `stop`'s own wait on the manager has ended.
    const c = makeProbe(true);
    await c.session.reissueUnrestricted(null, null);
    const stopping = c.session.stop();
    sinkFor("sh_1").onTerminal(WKB(5));
    await stopping;
    expect(c.told, "scene 3: after stop").toEqual([]);
  });
});

describe("onLoadFailed: the statement for the unplaced rows (LB7)", () => {
  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation LB7, tellLoadFailure(terminal); put into the terminal of issueUnplacedRows(): AssertionError: expected [ { code: 'engine.wkb', …(2) } ] to deeply equal []
  it("LB7: a statement that starts and fails makes no call of onLoadFailed", async () => {
    const p = makeProbe(true);
    await openFirstLook(p);
    tileQueries("sh_t00", "sh_un");
    await pan(p, inner(tile(p, 0, 0)));
    complete("sh_t00");
    await flush();
    expect(viewportQueryMock.mock.calls.at(-1)?.[6], "setup: the statement is asked for").toBe(true);
    await ends("sh_un", WKB(5));
    expect(p.standing(), "setup: its failure reads as a failed load").toMatchObject({ kind: "candidate-within-budget", settled: "partial-failure" });
    expect(p.told).toEqual([]);
  });
});
