// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A stream whose connection fails (`governance/forms/frontends/THE-PAGE-CANCELS-A-STREAM-WHOSE-CONNECTION-FAILED-FULL-PREREGISTRATION.md`, section 4, P1 to P6): the REAL `startStream` under each of its
 * five callers. Only the control plane's client, the data plane's attach and the socket are replaced; the candidate session is given a fake canvas.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});
const attachMock = vi.hoisted(() => vi.fn());
vi.mock("./dataPlaneClient", () => ({ dataPlaneAttach: attachMock }));

import { ENCODING_POLYGON } from "../canvas/decodeBatch";
import { tileBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import type { TileBatchIngestOutcome, WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import { startCandidateArmSession } from "../residency/candidateArmSession";
import type { ResidencyStatusEvent } from "../residency/residencyStatus";
import { TableSource } from "../table/tableSource";
import { formatTerminalRefusal } from "./formatTerminalRefusal";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS, ViewportStreamManager } from "./viewportStreamManager";
import { controlFrame, TAG } from "./wire";

/** A socket that starts unopened. `receive` opens it first; `fail` is a refused connection: `error`, then `close`. */
class Socket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 3;
  static all: Socket[] = [];
  readyState = 0;
  binaryType = "";
  private readonly listeners: Array<[string, (ev: unknown) => void]> = [];
  constructor() {
    Socket.all.push(this);
  }
  addEventListener(type: string, fn: (ev: unknown) => void): void {
    this.listeners.push([type, fn]);
  }
  send(): void {}
  close(): void {
    this.readyState = Socket.CLOSED;
  }
  emit(type: string, ev: unknown = {}): void {
    for (const [name, fn] of this.listeners) if (name === type) fn(ev);
  }
  fail(): void {
    this.emit("error");
    this.emit("close", { code: 1006, wasClean: false, reason: "" });
  }
  receive(tag: number, payload: number[]): void {
    if (this.readyState !== Socket.OPEN) {
      this.readyState = Socket.OPEN;
      this.emit("open");
    }
    this.emit("message", { data: controlFrame(tag, new Uint8Array(payload)).buffer });
  }
  complete(): void {
    this.receive(TAG.BATCH, [1]);
    this.receive(TAG.TERMINAL, [0]);
  }
}

const FAILED_CONNECTION = { kind: "TransportFailed", detail: "connection error" };
const INGEST: TileBatchIngestOutcome = { rowsAdmitted: 1, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: { xmin: 0, ymin: 0, xmax: 100, ymax: 100 }, batchExtent: null };

async function flush(): Promise<void> {
  for (let i = 0; i < 50; i++) await Promise.resolve();
}

/** The candidate session with a fake canvas, and the status and scan events it sends. */
function probe(hasUsableCovering: boolean) {
  const complete = new Set<string>();
  const canvas: WorkingCanvasHandle = {
    pushBatch: vi.fn(),
    clearStream: vi.fn(),
    fitToBounds: vi.fn(() => false),
    resetFitForNewGeneration: vi.fn(),
    getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 3 })),
    armFirstPixelRenderHook: vi.fn(() => true),
    disarmFirstPixelRenderHook: vi.fn(() => true),
    pushTileBatch: vi.fn(() => INGEST),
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
  };
  const statuses: ResidencyStatusEvent[] = [];
  const scans: string[] = [];
  const session = startCandidateArmSession({
    dataset: "ds_x",
    crsUnit: "metre",
    canvas,
    columns: null,
    hasUsableCovering,
    onResidencyStatusChange: (event) => void statuses.push(event),
    applyScanEvent: (event) => void scans.push(event.kind),
  });
  /** A view over the tiles (0,0) to (`far`,`far`) of the established grid, inside their outer halves. */
  const view = (far: number): AuthoritativeBbox => {
    const at = (i: number) => tileBbox(session.manager.gridFrame!, session.manager.activeLevel, { row: i, col: i });
    const [a, b] = [at(0), at(far)];
    return { xmin: (a.xmin + a.xmax) / 2, ymin: (a.ymin + a.ymax) / 2, xmax: (b.xmin + b.xmax) / 2, ymax: (b.ymin + b.ymax) / 2 };
  };
  const pan = async (to: AuthoritativeBbox): Promise<void> => {
    session.onViewportChanged(to);
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    await flush();
  };
  /** The open's first look, read whole: the grid frame stands, no plan yet. */
  const open = async (): Promise<void> => {
    await session.reissueUnrestricted(null, null);
    Socket.all[0].complete();
    expect(session.manager.gridFrame, "setup: the grid frame is established").not.toBeNull();
  };
  return { session, statuses, scans, view, pan, open };
}

/** The call numbers of the queries `which` picks, in the order made. */
const queriesMade = (which: (args: unknown[]) => boolean): number[] => viewportQueryMock.mock.invocationCallOrder.filter((_, i) => which(viewportQueryMock.mock.calls[i]));
const forUnplacedRows = (args: unknown[]): boolean => args[6] === true;

const originalWebSocket = globalThis.WebSocket;
beforeEach(() => {
  vi.useFakeTimers();
  (globalThis as { WebSocket: unknown }).WebSocket = Socket;
  Socket.all = [];
  let minted = 0;
  viewportQueryMock.mockReset().mockImplementation(async () => ({ stream: `sh_${++minted}` }));
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  attachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
});
afterEach(() => {
  vi.useRealTimers();
  (globalThis as { WebSocket: unknown }).WebSocket = originalWebSocket;
});

// RECORDED MUTATION for P1 to P5: in `connectionFailed` (adapterWs.ts) remove the call of `skpCancel`. Expected failure in each: no cancel where one was expected.
describe("a connection that fails, under each caller of startStream", () => {
  it("P1: the first look: the first-look failure sentence's event, the scan idle, one cancel", async () => {
    const p = probe(false);
    expect(await p.session.reissueUnrestricted(null, null)).toEqual({ kind: "issued", streamHandle: "sh_1" });
    Socket.all[0].fail();
    await flush();
    expect(p.statuses.at(-1)).toEqual({ kind: "candidate-first-look-failed", frame: false });
    expect(p.scans.at(-1)).toBe("reset");
    expect(cancelMock.mock.calls).toEqual([["sh_1"]]);
  });

  it("P2: a tile: one cancel before the queued tile's request, and the view settles with a part failed", async () => {
    const p = probe(false);
    await p.open();
    await p.pan(p.view(1));
    expect(Socket.all, "setup: the look's stream and three tile streams").toHaveLength(4);
    expect(p.session.manager.queuedCount, "setup: the fourth tile is queued").toBe(1);
    Socket.all[1].fail();
    await flush();
    expect(Socket.all, "setup: the queued tile's stream starts").toHaveLength(5);
    for (const socket of Socket.all.slice(2)) socket.complete();
    await flush();
    expect(p.statuses.at(-1)).toMatchObject({ kind: "candidate-within-budget", settled: "partial-failure" });
    expect(p.scans.at(-1)).toBe("reset");
    expect(cancelMock.mock.calls).toEqual([["sh_2"]]);
    expect(cancelMock.mock.invocationCallOrder[0]).toBeLessThan(viewportQueryMock.mock.invocationCallOrder[4]);
  });

  it("P3: the Table: refused with the connection's detail and no row, one cancel", async () => {
    const source = new TableSource({ dataset: "ds_x", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, onSessionEnded: vi.fn() });
    await source.start(null);
    await flush();
    Socket.all[0].fail();
    await flush();
    expect(source.getSnapshot()).toMatchObject({ phase: "refused", count: 0, refusal: formatTerminalRefusal("connection error") });
    expect(cancelMock.mock.calls).toEqual([["sh_1"]]);
  });

  it("P4: the unplaced rows: the statement failed, the view settles with a part failed, one cancel", async () => {
    const p = probe(true);
    await p.open();
    await p.pan(p.view(0));
    Socket.all[1].complete();
    await flush();
    expect(queriesMade(forUnplacedRows), "setup: the statement is asked for at the plan's rest").toHaveLength(1);
    expect(Socket.all, "setup: its stream is the third").toHaveLength(3);
    Socket.all[2].fail();
    await flush();
    expect(p.statuses.at(-1)).toMatchObject({ kind: "candidate-within-budget", settled: "partial-failure" });
    expect(p.scans.at(-1)).toBe("reset");
    expect(cancelMock.mock.calls).toEqual([["sh_3"]]);
  });

  it("P5: the baseline arm: its owner is told, no stream stays active, one cancel", async () => {
    const onTerminal = vi.fn();
    const manager = new ViewportStreamManager({ dataset: "ds_x", columns: null, onBatch: vi.fn(), onSuperseded: vi.fn(), onTerminal });
    await manager.requestViewport(null, null, 1_000);
    Socket.all[0].fail();
    await flush();
    expect(onTerminal.mock.calls).toEqual([["sh_1", FAILED_CONNECTION]]);
    expect(manager.activeStreamHandle).toBeNull();
    expect(cancelMock.mock.calls).toEqual([["sh_1"]]);
  });
});

describe("a first look whose attach is rejected", () => {
  const rejection = new Error("the attach was rejected");

  // RECORDED MUTATION for P6 (i): remove the cancel in the `catch` round `dataPlaneAttach` (`issueUntiledQuery`, candidateArmSession.ts). Expected failure: no cancel, here and in the guard.
  // RECORDED MUTATION for P6 (iii): put an await before that cancel. Expected failure: the call never rejects, here and in the guard; the test runs into its time limit.
  it("P6: before any plan: one cancel, and the same error thrown", async () => {
    const p = probe(false);
    attachMock.mockRejectedValueOnce(rejection);
    cancelMock.mockReturnValue(new Promise(() => {}));
    await expect(p.session.reissueUnrestricted(null, null)).rejects.toBe(rejection);
    expect(Socket.all).toHaveLength(0);
    expect(cancelMock.mock.calls).toEqual([["sh_1"]]);
  });

  // RECORDED MUTATION for P6 (ii): move that cancel after `endRefusedLook`. Expected failure: the cancel comes after the request for the unplaced rows.
  it("P6, the guard: after a plan has run: one cancel, before any request for the unplaced rows, and the same error thrown", async () => {
    const p = probe(true);
    await p.open();
    let reject: (reason: Error) => void = () => {};
    attachMock.mockImplementationOnce(() => new Promise((_, no) => (reject = no)));
    cancelMock.mockReturnValue(new Promise(() => {}));
    const thrown = expect(p.session.reissueUnrestricted(null, null)).rejects.toBe(rejection);
    await flush();
    await p.pan(p.view(0));
    Socket.all[1].complete();
    await flush();
    expect(queriesMade(forUnplacedRows), "setup: nothing is asked while the look's ticket is outstanding").toHaveLength(0);
    reject(rejection);
    await thrown;
    expect(queriesMade(forUnplacedRows), "setup: the plan's rest is here").toHaveLength(1);
    expect(cancelMock.mock.calls).toEqual([["sh_2"]]);
    expect(cancelMock.mock.invocationCallOrder[0]).toBeLessThan(queriesMade(forUnplacedRows)[0]);
  });
});
