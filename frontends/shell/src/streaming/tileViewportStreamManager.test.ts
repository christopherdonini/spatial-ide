// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import fs from "node:fs";
import path from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
// Entry 87 §2.3(iii): `SkpCallError` must stay the REAL class (spread from `importOriginal`), not
// dropped by this mock -- both this test file's own retryable-refusal fixtures AND the module
// under test (`tileViewportStreamManager.ts`, which imports `SkpCallError` from this SAME mocked
// path) construct/branch on it via `instanceof`; a mock factory that omitted it would make
// `SkpCallError` `undefined` for both sides and every `instanceof` check throw.
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});

const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("./dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));

const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("./adapterWs", () => ({ startStream: startStreamMock }));

// Architect re-verification, viewport-residency cut P6b, item 4: `logSessionEvent` mocked directly
// (rather than mocking `@tauri-apps/api/core`'s own `invoke`, `diagnostics/log.test.ts`'s own
// approach) so this file's own tests can assert the rejected-cancel logging call itself, one level
// up from the binding-command plumbing `logSessionEvent`'s own test already covers.
const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import { coverMembershipFor, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import { decodeHexF64 } from "../skp/codec";
import type { TileGridLevel } from "../canvas/tileGridConstants";
import { MAX_COVERING_TILES, MAX_IN_FLIGHT_TILE_STREAMS, MAX_QUEUED_TILES } from "../canvas/tileGridConstants";
import { SkpCallError } from "../skp/client";
import type { StreamSink } from "./transport";
import type { TileResidencyAccessor, TileViewportStreamManagerOptions } from "./tileViewportStreamManager";
import { TileViewportStreamManager } from "./tileViewportStreamManager";
import { REAL_SOURCE_CHANGED_TERMINAL_DETAIL } from "../testUtils/terminalShapes";
import { dispatchSessionEndedToOwner, routeDatasetSessionEndedEvent } from "../App";
import type { DatasetSessionEnded } from "../skp/types";

const ANCHOR = { xmin: 0, ymin: 0, xmax: 100, ymax: 100 };

function flushMicrotasks(): Promise<void> {
  return new Promise((r) => setTimeout(r, 0));
}

function fakeResidency(residentKeys: string[] = [], hasHeadroom?: () => boolean): TileResidencyAccessor {
  const set = new Set(residentKeys);
  return { isTileResident: (k) => set.has(k), hasHeadroom };
}

function makeManager(overrides: Partial<TileViewportStreamManagerOptions> = {}) {
  const onBatch = vi.fn();
  const onTileSuperseded = vi.fn();
  const onTerminal = vi.fn();
  const manager = new TileViewportStreamManager({
    dataset: "ds_x",
    columns: null,
    residency: fakeResidency(),
    onBatch,
    onTileSuperseded,
    onTerminal,
    ...overrides,
  });
  return { manager, onBatch, onTileSuperseded, onTerminal };
}

describe("TileViewportStreamManager", () => {
  beforeEach(() => {
    // Default: never resolves, unless a specific test queues its own `mockResolvedValueOnce`s
    // (consumed first, in order) -- several planning-focused tests below issue a mint for a tile
    // they never intend to actually complete (e.g. a NEW tile a superseding camera change also
    // happens to cover), and letting that hang harmlessly avoids an unhandled-rejection crash from
    // `ticket.stream` on a `mockReset()`-cleared implementation's default `undefined` return.
    viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
    logSessionEventMock.mockReset();
  });

  describe("grid frame establishment", () => {
    it("onCameraChange before establishGridFrame reports no-frame and issues nothing", () => {
      const { manager } = makeManager();
      const outcome = manager.onCameraChange(ANCHOR);
      expect(outcome).toEqual({ kind: "no-frame" });
      expect(viewportQueryMock).not.toHaveBeenCalled();
    });

    it("establishGridFrame is idempotent -- a second call does not move the frame", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame1 = manager.gridFrame;
      manager.establishGridFrame({ xmin: 500, ymin: 500, xmax: 600, ymax: 600 }, "metre");
      expect(manager.gridFrame).toEqual(frame1);
    });

    it("defaults to the medium level when none is supplied", () => {
      const { manager } = makeManager();
      expect(manager.activeLevel).toBe("medium");
    });

    it("honours a caller-supplied level", () => {
      const { manager } = makeManager({ level: "fine" as TileGridLevel });
      expect(manager.activeLevel).toBe("fine");
    });
  });

  describe("planning: camera change issues exactly the non-resident covering tiles, capped", () => {
    it("issues one viewport_query per covering tile up to MAX_IN_FLIGHT_TILE_STREAMS, queues the rest", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre"); // baseSpan 200, cellSize at medium = 12.5
      viewportQueryMock.mockReturnValue(new Promise(() => {})); // never resolves -- inspect planning only

      // A bbox spanning a 3x2 block of medium cells -> 6 covering tiles, more than the cap of 3.
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 3 * cellSize,
        ymax: frame.originY + 2 * cellSize,
      };
      const outcome = manager.onCameraChange(bbox);
      expect(outcome.kind).toBe("planned");
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toHaveLength(MAX_IN_FLIGHT_TILE_STREAMS);
      expect(outcome.queued).toHaveLength(3); // 6 total - 3 issued
      expect(manager.inFlightCount).toBe(0); // tickets not yet minted (still queued at "queued" state pre-resolve)
      expect(viewportQueryMock).toHaveBeenCalledTimes(MAX_IN_FLIGHT_TILE_STREAMS);
    });

    it("does not re-request an already-resident tile", () => {
      const residentKey = "0:0";
      const { manager } = makeManager({ residency: fakeResidency([residentKey]) });
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {}));

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.alreadyResident).toEqual([residentKey]);
      expect(outcome.issued).toEqual([]);
      expect(viewportQueryMock).not.toHaveBeenCalled();
    });

    it("does not re-request a tile already in flight from a prior camera change", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(1);

      viewportQueryMock.mockClear();
      const outcome2 = manager.onCameraChange(bbox); // identical viewport, same covering tile
      if (outcome2.kind !== "planned") throw new Error("unreachable");
      expect(outcome2.issued).toEqual([]);
      expect(outcome2.queued).toEqual([]);
      expect(viewportQueryMock).not.toHaveBeenCalled();
    });

    it("queued tiles drain as in-flight streams end", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize, // 4 columns, 1 row -> 4 covering tiles
        ymax: frame.originY + cellSize,
      };

      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 });

      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toHaveLength(3);
      expect(outcome.queued).toHaveLength(1);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(3);
      expect(manager.queuedCount).toBe(1);

      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_4", expires_in_ms: 30_000 });
      // End the first in-flight stream naturally.
      const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;
      sink.onTerminal({ kind: "Completed", detail: "" });
      await flushMicrotasks();

      expect(manager.queuedCount).toBe(0);
      expect(startStreamMock).toHaveBeenCalledTimes(4); // the 4th tile's stream now started
    });

    // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
    // Mutation M33, beginIssue does not call the option: AssertionError: from a plan: expected [ 'ask', 'ask', 'ask' ] to deeply equal [ 'told', 'ask', 'told', 'ask', …(2) ]
    it("the owner is told before each tile's ticket is asked for, from a plan, from the queue and after a refusal", async () => {
      const calls: string[] = [];
      const { manager } = makeManager({ onBeforeTileIssue: () => void calls.push("told") });
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + 4 * cellSize, ymax: frame.originY + cellSize };
      const refused = new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: {} });
      let asks = 0;
      viewportQueryMock.mockImplementation(() => {
        calls.push("ask");
        asks += 1;
        return asks === 1 ? Promise.reject(refused) : Promise.resolve({ stream: `sh_${asks}`, expires_in_ms: 30_000 });
      });
      const pairs = (n: number): string[] => Array.from({ length: n }, () => ["told", "ask"]).flat();

      manager.onCameraChange(bbox);
      expect(calls, "from a plan").toEqual(pairs(3));
      await flushMicrotasks();
      expect(calls, "from the queue, after the refusal freed a slot").toEqual(pairs(4));
      (startStreamMock.mock.calls[0][0].sink as StreamSink).onTerminal({ kind: "Completed", detail: "" });
      await flushMicrotasks();
      expect(calls, "the refused tile's second ask").toEqual(pairs(5));
    });

    it("a superseding camera change drops queued-not-issued tiles silently (no cancel call for them)", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {}));

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const wideBbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize,
        ymax: frame.originY + cellSize,
      };
      manager.onCameraChange(wideBbox);
      expect(manager.queuedCount).toBe(1);

      cancelMock.mockClear();
      // A new camera change covering only the FIRST tile -- the queued 4th tile is dropped silently.
      const narrowBbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(narrowBbox);
      expect(manager.queuedCount).toBe(0);
      // No SKP cancel is issued for a queued-but-never-minted tile -- there is no ticket to cancel.
      expect(cancelMock).not.toHaveBeenCalled();
    });
  });

  describe("tile bbox rides as an ordinary bbox param (C3)", () => {
    it("issues viewport_query with the tile's own bbox, no extra parameter", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {}));
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      manager.onCameraChange(bbox);

      expect(viewportQueryMock).toHaveBeenCalledTimes(1);
      const args = viewportQueryMock.mock.calls[0];
      expect(args[0]).toBe("ds_x");
      expect(args[1]).toHaveProperty("xmin");
      expect(args[1]).toHaveProperty("xmax");
      expect(args[2]).toBeNull(); // bbox_crs
      expect(args[3]).toBeNull(); // limit
    });
  });

  // RECORDED MUTATION for "PA-U7" (this manager): pass `null` in place of `this.opts.columns` at the `viewportQuery` call. Expected failure: a sixth argument below is null.
  it("PA-U7: every tile's viewport_query passes the columns option", () => {
    const columns = ["area", "zone"];
    const { manager } = makeManager({ columns });
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock.mockReturnValue(new Promise(() => {}));
    manager.onCameraChange(ANCHOR);

    expect(viewportQueryMock.mock.calls.length).toBeGreaterThan(0);
    expect(viewportQueryMock.mock.calls.map((call) => call[5])).toEqual(viewportQueryMock.mock.calls.map(() => columns));
  });

  // RECORDED MUTATION for "PC-U12" (this manager): pass `null` in place of `filter` in the `this.opts.onBatch(...)` call. Expected failure: the fifth argument is null where the filter object was expected.
  it("PC-U12: every tile's onBatch carries the filter its stream was issued with, as the same object", async () => {
    const { manager, onBatch } = makeManager();
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
    const filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
    manager.onCameraChange(ANCHOR, filter);
    await flushMicrotasks();

    (startStreamMock.mock.calls[0][0].sink as StreamSink).onBatch(new Uint8Array([1]), true);

    expect(onBatch.mock.calls[0][4]).toBe(filter);
  });

  describe("batch delivery and per-tile supersede discipline (D3.7, per-tile)", () => {
    it("a batch for the active tile stream is admitted with an ascending per-stream sequence", async () => {
      const { manager, onBatch } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();

      const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;
      const p1 = new Uint8Array([1]);
      const p2 = new Uint8Array([2]);
      sink.onBatch(p1, true);
      sink.onBatch(p2, true);

      expect(onBatch).toHaveBeenNthCalledWith(1, "0:0", "sh_1", 0, p1, null);
      expect(onBatch).toHaveBeenNthCalledWith(2, "0:0", "sh_1", 1, p2, null);
    });

    it("a tile no longer covered by a new camera change is cancelled and reported superseded; resident tiles are untouched", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const tileABbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(tileABbox);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(1);

      // Pan far away -- tile "0:0" is no longer covered.
      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      manager.onCameraChange(farBbox);

      expect(cancelMock).toHaveBeenCalledWith("sh_1");
      expect(onTileSuperseded).toHaveBeenCalledWith("0:0", "sh_1");
    });

    it("a batch arriving late from a tile stream this manager already superseded is dropped, never rendered", async () => {
      const { manager, onBatch } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const tileABbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(tileABbox);
      await flushMicrotasks();
      const staleSink = startStreamMock.mock.calls[0][0].sink as StreamSink;

      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      manager.onCameraChange(farBbox);

      staleSink.onBatch(new Uint8Array([9, 9, 9]), true);
      expect(onBatch).not.toHaveBeenCalled();
    });

    it("a terminal for a self-superseded tile stream is suppressed -- never reaches onTerminal", async () => {
      const { manager, onTerminal } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const tileABbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(tileABbox);
      await flushMicrotasks();
      const staleSink = startStreamMock.mock.calls[0][0].sink as StreamSink;

      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      manager.onCameraChange(farBbox);
      staleSink.onTerminal({ kind: "ProducerFailed", detail: "cancelled" });

      expect(onTerminal).not.toHaveBeenCalled();
    });

    it("a genuine failure terminal (not self-cancelled) still reaches onTerminal", async () => {
      const { manager, onTerminal } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();
      const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;

      sink.onTerminal({ kind: "ProducerFailed", detail: "engine.crs_undeclared" });

      expect(onTerminal).toHaveBeenCalledWith("0:0", "sh_1", { kind: "ProducerFailed", detail: "engine.crs_undeclared" });
    });
  });

  describe("filter/dataset change: wholesale clear (item B's own carve-out)", () => {
    it("clearAll cancels every in-flight tile and reports every resident tile hint as superseded with a null handle", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();

      manager.clearAll(["3:3", "4:4"]);

      expect(cancelMock).toHaveBeenCalledWith("sh_1");
      expect(onTileSuperseded).toHaveBeenCalledWith("0:0", "sh_1");
      expect(onTileSuperseded).toHaveBeenCalledWith("3:3", null);
      expect(onTileSuperseded).toHaveBeenCalledWith("4:4", null);
      expect(manager.inFlightCount).toBe(0);
    });

    // P5f complex-gate must-fix 1: the reproduced scenario -- a tile mid-ticket-mint ("issuing": a
    // slot claimed, `viewportQuery`/`dataPlaneAttach` still awaiting, no stream handle yet) survives
    // a `clearAll` that only ever swept `inFlightStreams`/`queue` before this fix. The old ticket's
    // eventual resolve must be abandoned entirely (never `dataPlaneAttach`/`startStream`), and the
    // tile must be genuinely re-queryable afterward (not still wrongly tracked).
    it("clearAll sweeps a tile mid-ticket-mint (\"issuing\") -- the old ticket's eventual resolve is abandoned, the tile is re-queryable", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      let resolveTicket: ((v: { stream: string; expires_in_ms: number }) => void) | null = null;
      viewportQueryMock.mockImplementationOnce(
        () => new Promise((resolve) => { resolveTicket = resolve; })
      );

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toEqual(["0:0"]); // began minting ("issuing") -- no stream yet
      expect(manager.inFlightCount).toBe(0);

      manager.clearAll();

      // The old ticket now resolves AFTER clearAll -- must be abandoned: cancelled immediately,
      // never reaching `dataPlaneAttach`/`startStream` (no batch could ever be delivered from it).
      cancelMock.mockClear();
      dataPlaneAttachMock.mockClear();
      startStreamMock.mockClear();
      resolveTicket!({ stream: "sh_stale", expires_in_ms: 30_000 });
      await flushMicrotasks();

      expect(cancelMock).toHaveBeenCalledWith("sh_stale");
      expect(dataPlaneAttachMock).not.toHaveBeenCalled();
      expect(startStreamMock).not.toHaveBeenCalled();
      expect(manager.inFlightCount).toBe(0);

      // Re-queryable: a fresh camera change for the SAME bbox issues a genuinely NEW mint -- if the
      // tile were still (wrongly) tracked as "issuing", this would plan nothing at all.
      viewportQueryMock.mockImplementationOnce(() => new Promise(() => {}));
      const outcome2 = manager.onCameraChange(bbox);
      if (outcome2.kind !== "planned") throw new Error("unreachable");
      expect(outcome2.issued).toEqual(["0:0"]);
    });

    it("clearAll also drops the queue and resets overBudget", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {}));
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const wideBbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize,
        ymax: frame.originY + cellSize,
      };
      manager.onCameraChange(wideBbox);
      expect(manager.queuedCount).toBe(1);
      manager.setOverBudget(true, ["9:9"]);

      manager.clearAll();

      expect(manager.queuedCount).toBe(0);
      expect(manager.overBudget).toBe(false);
      expect(manager.unrequestedTilesOverBudget).toEqual([]);
    });

    /** Six cells in view: three tiles running with handles, three queued. */
    async function threeRunningThreeQueued() {
      const made = makeManager();
      const { manager } = made;
      manager.establishGridFrame(ANCHOR, "metre");
      for (const stream of ["sh_1", "sh_2", "sh_3"]) viewportQueryMock.mockResolvedValueOnce({ stream, expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + 3 * cellSize, ymax: frame.originY + 2 * cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();
      expect([manager.inFlightCount, manager.queuedCount], "three running, three queued").toEqual([3, 3]);
      return { ...made, bbox };
    }

    it("clearAll_with_three_running_and_a_full_queue_asks_for_no_tile", async () => {
      const { manager, bbox } = await threeRunningThreeQueued();

      manager.clearAll();
      await flushMicrotasks();

      expect(viewportQueryMock, "the three of the plan, and none by the clear").toHaveBeenCalledTimes(3);
      expect(cancelMock.mock.calls).toEqual([["sh_1"], ["sh_2"], ["sh_3"]]);
      expect([manager.queuedCount, manager.trackedTileCount]).toEqual([0, 0]);
      manager.onCameraChange(bbox);
      expect(viewportQueryMock, "the next plan of the same view asks for three again").toHaveBeenCalledTimes(6);
    });

    it("the_owner_still_reads_the_queued_tiles_as_tracked_during_the_clear", async () => {
      const { manager, onTileSuperseded } = await threeRunningThreeQueued();
      const read: number[] = [];
      onTileSuperseded.mockImplementation(() => void read.push(manager.trackedTileCount));

      manager.clearAll();

      expect(read).toEqual([5, 4, 3]);
    });
  });

  describe("overBudget (item D's own callback/state field seam)", () => {
    it("stops issuing NEW tile requests while overBudget is set, but does not disturb resident/in-flight tiles", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      manager.setOverBudget(true, ["0:0"]);

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);

      // F1 (close-out fix piece, entry 44): `covering` (the geometric covering set) is now present
      // regardless of the over-budget drop -- this bbox covers exactly one cell, "0:0".
      expect(outcome).toEqual({ kind: "planned", issued: [], queued: [], alreadyResident: [], covering: ["0:0"] });
      expect(viewportQueryMock).not.toHaveBeenCalled();
      expect(manager.overBudget).toBe(true);
      expect(manager.unrequestedTilesOverBudget).toEqual(["0:0"]);
    });

    it("clearing overBudget resumes issuance on the next camera change", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      manager.setOverBudget(true);
      viewportQueryMock.mockReturnValue(new Promise(() => {}));

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.setOverBudget(false);
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toEqual(["0:0"]);
    });

    // Viewport-residency cut P6a, Defect A: the drain-stop exception -- a residency accessor that
    // reports headroom lets a NEW candidate through even while `overBudgetFlag` is still set,
    // mirroring "re-fetch of partial/evicted VIEWPORT tiles is permitted when headroom exists even
    // while the historical flag was set."
    it("hasHeadroom() true lets a new candidate through despite overBudget being set", () => {
      const { manager } = makeManager({ residency: fakeResidency([], () => true) });
      manager.establishGridFrame(ANCHOR, "metre");
      manager.setOverBudget(true);
      viewportQueryMock.mockReturnValue(new Promise(() => {}));

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toEqual(["0:0"]);
      expect(manager.overBudget).toBe(true); // the flag itself is untouched -- only the gate relaxes
    });

    it("hasHeadroom() false (or absent) keeps blocking every new candidate while overBudget is set -- the pre-existing behaviour", () => {
      const { manager } = makeManager({ residency: fakeResidency([], () => false) });
      manager.establishGridFrame(ANCHOR, "metre");
      manager.setOverBudget(true);

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toEqual([]);
      expect(viewportQueryMock).not.toHaveBeenCalled();
    });
  });

  describe("covering-set truncation (P5f complex-gate should-fix 2, the \"undeclared fan-out\" half)", () => {
    it("a covering set exceeding capacity truncates farthest-first, deterministically, and records it (never silent)", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {})); // never resolves -- inspect planning only

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      // 40 x 40 = 1,600 covering tiles -- capacity is MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES
      // = 515, so this MUST truncate.
      const n = 40;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + n * cellSize,
        ymax: frame.originY + n * cellSize,
      };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      const capacity = MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES;
      expect(outcome.issued.length + outcome.queued.length).toBe(capacity);
      expect(outcome.coveringTruncated).toBe(true);
      expect(outcome.truncatedCount).toBe(n * n - capacity);

      // Deterministic: an identically-constructed manager planning the SAME bbox keeps the identical
      // set, in the identical order -- never a comparator-artifact/engine-dependent result.
      const { manager: manager2 } = makeManager();
      manager2.establishGridFrame(ANCHOR, "metre");
      const outcome2 = manager2.onCameraChange(bbox);
      if (outcome2.kind !== "planned") throw new Error("unreachable");
      expect([...outcome2.issued, ...outcome2.queued]).toEqual([...outcome.issued, ...outcome.queued]);
    });

    it("a camera whose cover exceeds the ENUMERATION bound plans from the bounded cover and records it (entry 60)", () => {
      // DECISIONS-PENDING entry 60 (ruled (a) 2026-09-08): the zoom -64 shape -- a 1280x800 viewport
      // at `pixelsPerWorldUnitAtZoom(-64) === 2 ** -64` (`WorkingCanvas.tsx:409-417`), the wedge that
      // hung the page. Before the fix this call materialised the whole cover first; the assertion
      // that matters most here is that it RETURNS.
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {})); // never resolves -- inspect planning only

      const half = 1280 / 2 ** -64 / 2;
      const outcome = manager.onCameraChange({ xmin: -half, ymin: -half, xmax: half, ymax: half });
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.covering.length).toBeLessThanOrEqual(MAX_COVERING_TILES);
      expect(outcome.coveringTruncated).toBe(true);
      // Both bounds fired: cells never enumerated PLUS candidates past the queue ceiling.
      expect(outcome.truncatedCount).toBeGreaterThan(MAX_COVERING_TILES);
      expect(outcome.issued.length + outcome.queued.length).toBe(MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES);
    });

    it("an ordinary, small covering set is never marked truncated", () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockReturnValue(new Promise(() => {}));
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.coveringTruncated).toBeUndefined();
      expect(outcome.truncatedCount).toBeUndefined();
    });
  });

  describe("drainQueueIfRoom respects overBudget (P5f complex-gate should-fix 2, the \"drain ignores over-budget\" half)", () => {
    it("never mints a queued tile while overBudget is set, however many slots free up -- resumes the moment it clears", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");

      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize, // 4 tiles: 3 issued (the in-flight cap), 1 queued
        ymax: frame.originY + cellSize,
      };
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 });
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.queued).toHaveLength(1);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(3);

      manager.setOverBudget(true);
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_4", expires_in_ms: 30_000 });
      // End one in-flight stream -- a slot frees, but overBudget must block the queued tile from
      // minting into it (before this fix, `drainQueueIfRoom` ran unconditionally from every call
      // site, including this one -- a terminal).
      const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;
      sink.onTerminal({ kind: "Completed", detail: "" });
      await flushMicrotasks();

      expect(manager.queuedCount).toBe(1); // still queued -- never drained while over budget
      expect(startStreamMock).toHaveBeenCalledTimes(3); // no 4th stream started

      manager.setOverBudget(false); // resumes draining immediately, per this method's own doc comment
      await flushMicrotasks();

      expect(manager.queuedCount).toBe(0);
      expect(startStreamMock).toHaveBeenCalledTimes(4);
    });
  });

  describe("stop()", () => {
    it("cancels every in-flight tile stream and refuses future onCameraChange calls", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();

      await manager.stop();

      expect(cancelMock).toHaveBeenCalledWith("sh_1");
      expect(manager.onCameraChange(bbox)).toEqual({ kind: "stopped" });
    });
  });

  // Item A (residency-debt cut 1b, decisions 32a/33b): the scoped relief lever, modeled on `clearAll`,
  // NOT on `stop` -- these tests are the manager-level half of Item A's four pre-committed test cases
  // (case 3, the pure stall predicate, lives in `residencyStatus.test.ts`; case 4, the property test,
  // is the last one below).
  describe("relinquishOutstanding (item A, decisions 32a/33b: the scoped relief lever)", () => {
    it("cancels every in-flight tile and drops every queued tile, WITHOUT ever setting stopped -- a subsequent onCameraChange still plans (BS1)", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize, // 4 covering tiles: 3 issued (the in-flight cap), 1 queued
        ymax: frame.originY + cellSize,
      };
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 });
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(3);
      expect(manager.queuedCount).toBe(1);

      const summary = manager.relinquishOutstanding();

      expect([...summary.cancelledInFlight].sort()).toEqual([...outcome.issued].sort());
      expect([...summary.droppedQueued].sort()).toEqual([...outcome.queued].sort());
      expect(cancelMock).toHaveBeenCalledWith("sh_1");
      expect(cancelMock).toHaveBeenCalledWith("sh_2");
      expect(cancelMock).toHaveBeenCalledWith("sh_3");
      expect(manager.inFlightCount).toBe(0);
      expect(manager.queuedCount).toBe(0);
      expect(manager.trackedTileCount).toBe(0);
      // The lever's own design guarantee (not a rider's text): the resident view is retained, never
      // superseded -- so this lever must never
      // reach the SAME callback an out-of-view supersede or a budget self-cancel reports through.
      expect(onTileSuperseded).not.toHaveBeenCalled();

      // BS1: `stopped` was never set -- a subsequent onCameraChange over the SAME (now-dropped)
      // covering set plans exactly as before, never `{kind:"stopped"}`.
      //
      // S4 (reviewer gate, residency-debt cut 1b): asserts actual RE-ISSUANCE, not merely
      // `kind === "planned"` -- a plan that issued/queued NOTHING would also satisfy that alone,
      // which would not distinguish "planned something" from "planned nothing but wasn't stopped".
      // Every one of the 4 dropped tiles is a genuinely NEW candidate again (nothing tracked for any
      // of them), so this round re-issues up to the in-flight cap and queues the remainder, the exact
      // same shape the original plan had.
      viewportQueryMock.mockClear();
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1b", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2b", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3b", expires_in_ms: 30_000 });
      const outcome2 = manager.onCameraChange(bbox);
      if (outcome2.kind !== "planned") throw new Error("unreachable");
      expect(outcome2.issued).toHaveLength(3); // re-issued up to MAX_IN_FLIGHT_TILE_STREAMS
      expect(outcome2.queued).toHaveLength(1); // the 4th tile queued again, exactly as plan 1 had it
    });

    it("reports every affected tile through two distinguishable classes, distinct from onTileSuperseded (BS2)", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 4 * cellSize,
        ymax: frame.originY + cellSize,
      };
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 });
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      await flushMicrotasks();

      logSessionEventMock.mockClear();
      const summary = manager.relinquishOutstanding();

      for (const tileKey of summary.cancelledInFlight) {
        expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-relinquish-cancelled", expect.stringContaining(tileKey));
      }
      for (const tileKey of summary.droppedQueued) {
        expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-relinquish-dropped", expect.stringContaining(tileKey));
      }
      // The two classes are genuinely distinct log levels, never reused for the other's own tiles.
      expect(logSessionEventMock).not.toHaveBeenCalledWith("tile-stream-relinquish-dropped", expect.stringContaining(summary.cancelledInFlight[0]));
      // Distinct from an ordinary out-of-view supersede AND a budget self-cancel: BOTH of those report
      // exclusively through `onTileSuperseded`, which this lever never calls at all (also asserted in
      // the sibling test above -- restated here since this test is BS2's own dedicated one).
      expect(onTileSuperseded).not.toHaveBeenCalled();
    });

    it("also drops a tile mid-ticket-mint (\"issuing\") -- reported as dropped, never left tracked", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockImplementationOnce(() => new Promise(() => {})); // never resolves -- stays "issuing"
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toEqual(["0:0"]); // began minting ("issuing") -- no stream yet
      expect(manager.inFlightCount).toBe(0);

      logSessionEventMock.mockClear();
      const summary = manager.relinquishOutstanding();

      expect(summary.cancelledInFlight).toEqual([]);
      expect(summary.droppedQueued).toEqual(["0:0"]);
      expect(manager.trackedTileCount).toBe(0);
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-relinquish-dropped", expect.stringContaining("0:0"));
    });

    it("never touches overBudget -- relinquishing outstanding work is not itself a budget verdict", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      manager.setOverBudget(true, ["9:9"]);

      manager.relinquishOutstanding();

      expect(manager.overBudget).toBe(true);
      expect(manager.unrequestedTilesOverBudget).toEqual(["9:9"]);
    });

    // Item A's fork-append test case 4 (decisions 32/33, resolved 2026-09-05): in-flight cancel
    // asserted as a PROPERTY with ADR-018 instants -- cancel issued, terminal observed (suppressed,
    // exactly like `stop()`/`cancelTileStream`'s own self-cancel machinery), and no batch is EVER
    // admitted again for that tile's own stream, before OR after its eventual terminal. Never a timed
    // assertion (no "within X ms" claim) -- only that the property holds.
    it("in-flight cancel as a property: cancel issued, the eventual terminal is suppressed, and no batch is ever admitted again for that stream's tile", async () => {
      const { manager, onBatch, onTerminal } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(1);
      const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;

      manager.relinquishOutstanding();

      // The property itself: a real cancel was issued for the in-flight stream (an ADR-018 instant --
      // asserted as having happened, never how fast).
      expect(cancelMock).toHaveBeenCalledWith("sh_1");

      // No batch is admitted for this tile's own stream after the cancel, before its terminal ever
      // arrives.
      sink.onBatch(new Uint8Array([9]), true);
      expect(onBatch).not.toHaveBeenCalled();

      // The eventual terminal (however the cancelled stream's own producer resolves it) is suppressed
      // -- never reaches onTerminal, the same self-cancelled-handle machinery `stop()`/
      // `cancelTileStream` already rely on.
      sink.onTerminal({ kind: "ProducerFailed", detail: "cancelled" });
      expect(onTerminal).not.toHaveBeenCalled();

      // ...and no batch is admitted "beyond the terminal" either -- the property holds on both sides
      // of it, never merely up to it.
      sink.onBatch(new Uint8Array([10]), true);
      expect(onBatch).not.toHaveBeenCalled();
    });
  });

  // Architect re-verification, viewport-residency cut P6b, item 4: every `skpCancel(...).catch(...)`
  // site in this module used to swallow a rejection silently (`.catch(() => {})`) -- rule 7's own
  // "reported, not dropped" now applies: a genuinely rejected cancel is logged via the always-on
  // session-log sink (`logSessionEvent`), never thrown into the caller, never silent.
  describe("a rejected cancel is logged, never thrown, never silent (P6b item 4)", () => {
    it("stop()'s own cancel loop logs a rejected cancel and still resolves", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(bbox);
      await flushMicrotasks();

      cancelMock.mockReset().mockRejectedValue(new Error("cancel refused: unknown stream"));

      await expect(manager.stop()).resolves.toBeUndefined(); // never thrown into the caller
      await flushMicrotasks();

      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-cancel-rejected",
        expect.stringContaining("sh_1")
      );
    });

    it("cancelTileStream's own out-of-view supersede logs a rejected cancel, and the supersede itself still reports", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const tileABbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(tileABbox);
      await flushMicrotasks();

      cancelMock.mockReset().mockRejectedValue(new Error("cancel refused: unknown stream"));

      // Pan far away -- tile "0:0" is no longer covered, cancelled via `cancelTileStream`.
      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      manager.onCameraChange(farBbox);
      await flushMicrotasks();

      expect(onTileSuperseded).toHaveBeenCalledWith("0:0", "sh_1"); // the supersede itself is unaffected
      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-cancel-rejected",
        expect.stringContaining("sh_1")
      );
    });
  });

  // DECISIONS-PENDING entry 87 §2.3/§2.4 (2): a refused ticket mint is always named
  // (`logMintRefused`), and a DECLARED retryable set gets one bounded requeue rather than the old
  // silent drop -- both the catch and the two epoch-abandon branches, unconditionally.
  describe("entry 87: a refused/abandoned mint is named, and a bounded requeue for the declared retryable set", () => {
    const RETRYABLE_ENGINE_ERR = new SkpCallError({
      code: "engine.connections_exhausted",
      message: "no admission lease was available",
      // The fields the kernel now actually emits on this path: the residual admission-lease
      // exhaustion routed through `engine.connections_exhausted`'s own arm
      // (`kernel/src/skp.rs`'s `predicate_admit_error_of`), i.e. `LeaseClass::Admission` at
      // `MAX_ADMISSION_CONNECTIONS` -- not the pre-ADR-033 `maintenance`/1 pair.
      fields: { class: "admission", capacity: "4" },
    });

    it("a retryable code (engine.connections_exhausted): one refusal log line, the tile is back in the queue, issued by the next drain, and its recovery is named too", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      viewportQueryMock
        .mockRejectedValueOnce(RETRYABLE_ENGINE_ERR)
        .mockResolvedValueOnce({ stream: "sh_retry", expires_in_ms: 30_000 });

      manager.onCameraChange(bbox);
      await flushMicrotasks();

      // Reviewer fix (entry 87 §2.4 (4)): the successful retry is ALSO named, distinctly from the
      // refusal -- `logMintRecovered`, the one positive per-tile signal a session-log reader has for
      // "a refused tile did go on to mint" (`e2e/regression.mjs`'s `tileMintOutcomesSince`).
      expect(logSessionEventMock).toHaveBeenCalledTimes(2);
      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-mint-refused",
        expect.stringContaining("engine.connections_exhausted")
      );
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-recovered", expect.stringContaining("sh_retry"));
      expect(viewportQueryMock).toHaveBeenCalledTimes(2); // the original attempt, then the bounded retry
      expect(manager.inFlightCount).toBe(1); // the retry's own ticket minted a real stream
      expect(startStreamMock).toHaveBeenCalledWith(expect.objectContaining({ ticketHandle: "sh_retry" }));
    });

    it("the same tile refused twice: no more than one requeue per drain, and no spin", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      viewportQueryMock.mockRejectedValueOnce(RETRYABLE_ENGINE_ERR).mockRejectedValueOnce(RETRYABLE_ENGINE_ERR);

      manager.onCameraChange(bbox);
      await flushMicrotasks();
      await flushMicrotasks(); // a second flush finds nothing further -- the bound held, no spin

      expect(viewportQueryMock).toHaveBeenCalledTimes(2); // one original attempt, one bounded retry -- never a third
      const refusalCalls = logSessionEventMock.mock.calls.filter((c) => c[0] === "tile-stream-mint-refused");
      expect(refusalCalls).toHaveLength(2); // both refusals are named -- (i) is unconditional
      expect(manager.inFlightCount).toBe(0);
      expect(manager.queuedCount).toBe(0);
      expect(manager.trackedTileCount).toBe(0); // dropped, not stuck
    });

    it("any other code (e.g. skp.filter_too_long): dropped with one log line, never retried", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      viewportQueryMock.mockRejectedValueOnce(
        new SkpCallError({ code: "skp.filter_too_long", message: "predicate too long", fields: { limit: "1024", saw: "2048" } })
      );

      manager.onCameraChange(bbox);
      await flushMicrotasks();

      expect(viewportQueryMock).toHaveBeenCalledTimes(1); // no retry
      expect(logSessionEventMock).toHaveBeenCalledTimes(1);
      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-mint-refused",
        expect.stringContaining("skp.filter_too_long")
      );
      expect(manager.trackedTileCount).toBe(0);
    });

    // Reviewer fix (entry 87 §2.3(i)): a non-SKP throw (a genuine transport/network failure,
    // never a typed refusal) is named too, under the SAME line shape, with the declared code
    // `"unknown"` -- `logMintRefused`'s own doc comment.
    it("a non-SkpCallError throw (a transport failure): dropped with one log line under the declared \"unknown\" code, never retried", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };

      viewportQueryMock.mockRejectedValueOnce(new Error("network reset"));

      manager.onCameraChange(bbox);
      await flushMicrotasks();

      expect(viewportQueryMock).toHaveBeenCalledTimes(1); // no retry -- not an SkpCallError at all
      expect(logSessionEventMock).toHaveBeenCalledTimes(1);
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining("unknown"));
      expect(manager.trackedTileCount).toBe(0);
    });

    // Reviewer fix (entry 87 §2.3(iii)): `MAX_QUEUED_TILES` still bounds the requeue -- a retryable
    // refusal for a tile whose queue is already AT its declared ceiling keeps today's drop (logged),
    // never a bypass of that ceiling.
    it("MAX_QUEUED_TILES already at capacity: the retryable refusal is dropped, not requeued", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      // Exactly `MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES` covering cells in one row: every
      // in-flight slot AND the queue fill to precisely their declared capacities, with nothing left
      // over for the capacity-truncation branch to drop (that branch only fires when candidates
      // EXCEED capacity) -- so every one of these cells is genuinely issued or queued, never
      // truncated away.
      const totalCells = MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES;
      const bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + totalCells * cellSize,
        ymax: frame.originY + cellSize,
      };
      // First issued tile: refused retryably. Every other tile (the remaining issued ones, and
      // whatever the eventual drain pulls off the queue): never resolves -- this test only cares
      // about the first tile's own fate.
      viewportQueryMock.mockRejectedValueOnce(RETRYABLE_ENGINE_ERR).mockReturnValue(new Promise(() => {}));
      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.coveringTruncated).toBeUndefined(); // exact capacity -- nothing truncated
      expect(outcome.issued).toHaveLength(MAX_IN_FLIGHT_TILE_STREAMS);
      expect(outcome.queued).toHaveLength(MAX_QUEUED_TILES); // the queue is now at its declared ceiling
      expect(manager.queuedCount).toBe(MAX_QUEUED_TILES);
      const callsBeforeRefusal = viewportQueryMock.mock.calls.length; // MAX_IN_FLIGHT_TILE_STREAMS

      await flushMicrotasks();

      // Dropped, not requeued: the queue was already full when this refusal arrived, so
      // `queue.length < MAX_QUEUED_TILES` is false and the bounded-requeue condition never holds --
      // exactly one MORE `viewport_query` call happens (the tile `drainQueueIfRoom` pulls off the
      // queue into the slot this drop just freed), never a second call for the refused tile itself.
      expect(viewportQueryMock).toHaveBeenCalledTimes(callsBeforeRefusal + 1);
      expect(manager.queuedCount).toBe(MAX_QUEUED_TILES - 1); // one tile drained to fill the freed slot
      const refusalCalls = logSessionEventMock.mock.calls.filter((c) => c[0] === "tile-stream-mint-refused");
      expect(refusalCalls).toHaveLength(1); // named once
      const recoveredCalls = logSessionEventMock.mock.calls.filter((c) => c[0] === "tile-stream-mint-recovered");
      expect(recoveredCalls).toHaveLength(0); // never retried, so nothing to recover
    });

    // §2.3(iii), post-ADR-033-engine-half (entry 91 (a)): `skp.filter_rejected_by_binder` is never
    // retried, regardless of its `detail` text. Before the engine half landed, a lease-capacity
    // failure could arrive under this same code (the shell's own former `LEASE_REFUSAL_DETAIL_
    // SUBSTRING` compensated by reading `detail`); now `AdmittedPredicate::admit` leases its own
    // `LeaseClass::Admission` and a residual capacity failure surfaces as `engine.connections_
    // exhausted` instead, so a `skp.filter_rejected_by_binder` this manager sees is always a
    // genuine DuckDB binder refusal, and retrying it would just spin on a predicate that will never
    // become valid.
    it("skp.filter_rejected_by_binder is never retried", async () => {
      const { manager: binderManager } = makeManager();
      binderManager.establishGridFrame(ANCHOR, "metre");
      const frame2 = binderManager.gridFrame!;
      const cellSize2 = frame2.baseSpan / 16;
      const binderBbox = { xmin: frame2.originX, ymin: frame2.originY, xmax: frame2.originX + cellSize2, ymax: frame2.originY + cellSize2 };
      viewportQueryMock.mockRejectedValueOnce(
        new SkpCallError({
          code: "skp.filter_rejected_by_binder",
          message: "the predicate was rejected",
          fields: { detail: 'Binder Error: column "nope" does not exist' },
        })
      );
      binderManager.onCameraChange(binderBbox);
      await flushMicrotasks();
      expect(viewportQueryMock).toHaveBeenCalledTimes(1); // NOT retried
      expect(binderManager.trackedTileCount).toBe(0);
    });

    it("both epoch-abandon branches log the abandonment", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };

      // Pre-attach: the ticket resolves AFTER "0:0" has already been superseded (its own epoch entry
      // deleted by the cover-drop loop's "issuing" branch) -- `mintAndStart` resumes past its own
      // `try` with a real ticket nobody wants any more.
      let resolveTicket: ((v: { stream: string; expires_in_ms: number }) => void) | null = null;
      viewportQueryMock.mockImplementationOnce(() => new Promise((resolve) => { resolveTicket = resolve; }));
      manager.onCameraChange(bbox);
      manager.onCameraChange(farBbox); // supersedes "0:0" while its ticket is still minting
      resolveTicket!({ stream: "sh_pre", expires_in_ms: 30_000 });
      await flushMicrotasks();

      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-mint-abandoned",
        expect.stringContaining("mintAndStart(abandoned-pre-attach) 0:0 sh_pre")
      );

      // Post-attach: a FRESH manager -- the ticket resolves in time, but `dataPlaneAttach` resolves
      // only AFTER "0:0" is superseded again.
      logSessionEventMock.mockClear();
      const { manager: manager2 } = makeManager();
      manager2.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_post", expires_in_ms: 30_000 });
      let resolveAttach: ((v: { url: string; subprotocols: [string, string] }) => void) | null = null;
      dataPlaneAttachMock.mockImplementationOnce(() => new Promise((resolve) => { resolveAttach = resolve; }));
      manager2.onCameraChange(bbox);
      await flushMicrotasks(); // ticket resolves, epoch still current, dataPlaneAttach now pending
      manager2.onCameraChange(farBbox); // supersedes "0:0" again while dataPlaneAttach is still pending
      resolveAttach!({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
      await flushMicrotasks();

      expect(logSessionEventMock).toHaveBeenCalledWith(
        "tile-stream-mint-abandoned",
        expect.stringContaining("mintAndStart(abandoned-post-attach) 0:0 sh_post")
      );
    });

    // Reviewer fix (entry 87): `dataPlaneAttach` used to sit OUTSIDE any try/catch in
    // `mintAndStart` -- a rejection there left the tile `"issuing"` forever (an unhandled
    // rejection, the minted ticket never cancelled, the slot never freed). Named like any other
    // refusal (declared code `"unknown"` -- this binding command never throws an `SkpCallError`),
    // the ticket is cancelled, the tile is dropped, and the queue is re-drained.
    it("dataPlaneAttach rejects: named, the minted ticket is cancelled, the tile is dropped and the queue re-drains", async () => {
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      // Two covering tiles: the first's `dataPlaneAttach` will reject; the second sits queued
      // (capacity 1 for this test's purposes is irrelevant -- what matters is that a slot frees and
      // `drainQueueIfRoom` picks the second one up).
      const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + 4 * cellSize, ymax: frame.originY + cellSize };
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
        .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 })
        .mockReturnValue(new Promise(() => {})); // the 4th (queued) tile: never resolves
      dataPlaneAttachMock.mockRejectedValueOnce(new Error("data-plane attach failed"));

      const outcome = manager.onCameraChange(bbox);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toHaveLength(MAX_IN_FLIGHT_TILE_STREAMS);
      expect(outcome.queued).toHaveLength(1);
      await flushMicrotasks();
      await flushMicrotasks(); // let the freed slot's own drain-issued mint proceed past its ticket

      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining("unknown"));
      expect(cancelMock).toHaveBeenCalledWith("sh_1"); // the already-minted ticket is released
      expect(manager.inFlightCount).toBe(MAX_IN_FLIGHT_TILE_STREAMS - 1); // sh_2, sh_3 -- sh_1's tile never reached in-flight
      expect(manager.queuedCount).toBe(0); // the queued tile was drained into the freed slot
    });

    // The stream-refusal piece S1 (`governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md`
    // §4): a dropped tile is reported to the owner through `onTileDropped`, so the session can re-sync its scan and recompute its status.
    describe("onTileDropped (the stream-refusal piece S1)", () => {
      const originCell = (manager: TileViewportStreamManager) => {
        const frame = manager.gridFrame!;
        const cellSize = frame.baseSpan / 16;
        return { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      };
      const issuedKey = (outcome: ReturnType<TileViewportStreamManager["onCameraChange"]>) => (outcome.kind === "planned" ? outcome.issued[0] : "none");
      const setUp = () => {
        const onTileDropped = vi.fn();
        const { manager } = makeManager({ onTileDropped });
        manager.establishGridFrame(ANCHOR, "metre");
        return { manager, onTileDropped };
      };

      it("TM-D1: called once with the key after the second refusal, and after a non-retryable one; not on the requeue", async () => {
        const { manager, onTileDropped } = setUp();
        let rejectRetry!: (e: unknown) => void;
        viewportQueryMock.mockRejectedValueOnce(RETRYABLE_ENGINE_ERR).mockImplementationOnce(() => new Promise((_, reject) => (rejectRetry = reject)));
        const key = issuedKey(manager.onCameraChange(originCell(manager)));
        await flushMicrotasks();
        expect(viewportQueryMock).toHaveBeenCalledTimes(2);
        expect(onTileDropped).not.toHaveBeenCalled(); // the requeue is not a drop
        rejectRetry(RETRYABLE_ENGINE_ERR);
        await flushMicrotasks();
        expect(onTileDropped.mock.calls).toEqual([[key]]);

        const other = setUp();
        viewportQueryMock.mockRejectedValueOnce(new SkpCallError({ code: "skp.filter_too_long", message: "predicate too long", fields: {} }));
        const otherKey = issuedKey(other.manager.onCameraChange(originCell(other.manager)));
        await flushMicrotasks();
        expect(other.onTileDropped.mock.calls).toEqual([[otherKey]]);
      });

      it("TM-D2: a dataPlaneAttach failure drops the tile and calls onTileDropped once", async () => {
        const { manager, onTileDropped } = setUp();
        viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
        dataPlaneAttachMock.mockRejectedValueOnce(new Error("data-plane attach failed"));
        const key = issuedKey(manager.onCameraChange(originCell(manager)));
        await flushMicrotasks();
        expect(manager.trackedTileCount).toBe(0);
        expect(onTileDropped.mock.calls).toEqual([[key]]);
      });

      it("TM-D3: a retryable refusal while over budget is dropped, not queued, and calls onTileDropped once", async () => {
        const { manager, onTileDropped } = setUp();
        viewportQueryMock.mockRejectedValueOnce(RETRYABLE_ENGINE_ERR);
        const key = issuedKey(manager.onCameraChange(originCell(manager)));
        manager.setOverBudget(true); // before the refusal lands
        await flushMicrotasks();
        expect(viewportQueryMock).toHaveBeenCalledTimes(1);
        expect(manager.queuedCount).toBe(0);
        expect(manager.trackedTileCount).toBe(0);
        expect(onTileDropped.mock.calls).toEqual([[key]]);
      });

      it("TM-D4: control: a stale-epoch refusal and a stopped manager's refusal call no onTileDropped", async () => {
        const stale = setUp();
        let rejectStale!: (e: unknown) => void;
        viewportQueryMock.mockImplementationOnce(() => new Promise((_, reject) => (rejectStale = reject)));
        stale.manager.onCameraChange(originCell(stale.manager));
        stale.manager.onCameraChange({ xmin: 10_000, ymin: 10_000, xmax: 10_001, ymax: 10_001 }); // the tile leaves the view
        rejectStale(RETRYABLE_ENGINE_ERR);
        await flushMicrotasks();
        expect(stale.onTileDropped).not.toHaveBeenCalled();

        const stopped = setUp();
        let rejectStopped!: (e: unknown) => void;
        viewportQueryMock.mockImplementationOnce(() => new Promise((_, reject) => (rejectStopped = reject)));
        stopped.manager.onCameraChange(originCell(stopped.manager));
        await stopped.manager.stop();
        rejectStopped(RETRYABLE_ENGINE_ERR);
        await flushMicrotasks();
        expect(stopped.onTileDropped).not.toHaveBeenCalled();
      });
    });
  });

  // -------------------------------------------------------------------------------------
  // Entry 66 (b) (`frontends/shell/ENTRY-66B-PREREGISTRATION.md`, pre-committed tests 5 and 8, the
  // latter split into 8a/8b by §14 Amendment 4 on the human's ruling of DECISIONS-PENDING entry 76
  // item (2)): the supersede KEEP-set is `coveringKeys.has(k) || membership.has(k)`, so a tracked
  // tile the viewport genuinely covers survives a plan whose enumerated window left its cell out --
  // and the drain's own half of that rule is asserted here as behaviour, both ways: a retained
  // queued tile still in view at mint time IS issued (8a), one whose cell left the view before the
  // drain is DROPPED there and never issued (8b).
  // -------------------------------------------------------------------------------------
  describe("the supersede keep-set past the enumeration bound (entry 66 (b))", () => {
    /** A camera bbox whose cover is 300 x 300 = 90,000 cells -- past `MAX_COVERING_TILES` (65,536),
     * so the enumerated cover is the centred `COVER_WINDOW_CELLS_PER_AXIS` window and the cells at
     * the frame origin are outside it while still being covered by the bbox itself. */
    function overBoundBbox(frame: { originX: number; originY: number; baseSpan: number }, cellSize: number) {
      return {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 300 * cellSize,
        ymax: frame.originY + 300 * cellSize,
      };
    }

    it("test 5: an IN-FLIGHT in-view tile outside the window is neither cancelled nor superseded", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      const tileABbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
      manager.onCameraChange(tileABbox);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(1);

      const overBound = overBoundBbox(frame, cellSize);
      const outcome = manager.onCameraChange(overBound);
      if (outcome.kind !== "planned") throw new Error("unreachable");
      // The regime, asserted rather than assumed: the window omits "0:0", the viewport covers it.
      expect(outcome.coveringTruncated).toBe(true);
      expect(outcome.covering).not.toContain("0:0");
      expect(coverMembershipFor(frame, "medium", overBound).has("0:0")).toBe(true);

      expect(cancelMock).not.toHaveBeenCalledWith("sh_1");
      expect(onTileSuperseded).not.toHaveBeenCalled();
      expect(manager.inFlightCount).toBe(1);
    });

    it("test 8a: a retained QUEUED in-view tile is not re-issued by the same plan, IS issued by a later drain while still in view, and an out-of-view tracked tile is still dropped", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;

      // The FIRST mint is deferred, so this test can free a slot at a moment of its own choosing: a
      // rejected `viewport_query` is `mintAndStart`'s own slot-freeing path. Every later mint keeps
      // the suite default (never resolves), so planning stays inspectable.
      let rejectFirstMint!: (reason: unknown) => void;
      viewportQueryMock.mockImplementationOnce(
        () =>
          new Promise((_resolve, reject) => {
            rejectFirstMint = reject;
          })
      );

      // Plan 1: the 2x2 block of cells (0..1, 0..1) -- 3 issued, 1 queued.
      const plan1Bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 2 * cellSize,
        ymax: frame.originY + 2 * cellSize,
      };
      const outcome1 = manager.onCameraChange(plan1Bbox);
      if (outcome1.kind !== "planned") throw new Error("unreachable");
      expect(outcome1.issued).toEqual(["0:0", "0:1", "1:0"]);
      expect(outcome1.queued).toEqual(["1:1"]);

      // Plan 2: past the bound. All four tracked cells are still covered by the bbox, and all four
      // are outside the centred window -- so under the keep-test none of them is dropped, and the
      // queued one is not re-issued by THIS plan either (it is already tracked).
      const plan2Bbox = overBoundBbox(frame, cellSize);
      const outcome2 = manager.onCameraChange(plan2Bbox);
      if (outcome2.kind !== "planned") throw new Error("unreachable");
      const membership = coverMembershipFor(frame, "medium", plan2Bbox);
      expect(outcome2.coveringTruncated).toBe(true);
      expect(outcome2.covering).not.toContain("1:1");
      expect(membership.has("1:1")).toBe(true);
      expect(outcome2.issued).toEqual([]); // no free slot: the three issuing tiles were all retained
      expect(outcome2.queued).not.toContain("1:1");
      expect(manager.queuedCount).toBe(1 + outcome2.queued.length);

      // The declared consequence (preregistration §4.2 as amended): a slot frees, `drainQueueIfRoom`
      // re-tests the retained queued tile against the LATEST membership -- which still covers cell
      // (1, 1) -- and therefore mints it: an ordinary `viewport_query` for a cell this round never
      // enumerated. Asserted as behaviour, not merely allowed.
      const callsBeforeDrain = viewportQueryMock.mock.calls.length;
      rejectFirstMint(new Error("mint rejected -- frees the slot this drain needs"));
      await flushMicrotasks();
      expect(viewportQueryMock.mock.calls.length).toBe(callsBeforeDrain + 1);
      expect(manager.queuedCount).toBe(outcome2.queued.length); // exactly one drained
      const drainedBbox = viewportQueryMock.mock.calls.at(-1)![1];
      const cell11 = tileBbox(frame, "medium", { row: 1, col: 1 });
      expect(decodeHexF64(drainedBbox.xmin)).toBeCloseTo(cell11.xmin);
      expect(decodeHexF64(drainedBbox.ymin)).toBeCloseTo(cell11.ymin);
      expect(decodeHexF64(drainedBbox.xmax)).toBeCloseTo(cell11.xmax);
      expect(decodeHexF64(drainedBbox.ymax)).toBeCloseTo(cell11.ymax);

      // ...and a tracked tile that is genuinely out of view is still dropped: pan far away, and
      // nothing tracked before this plan survives it.
      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      const outcome3 = manager.onCameraChange(farBbox);
      if (outcome3.kind !== "planned") throw new Error("unreachable");
      expect(manager.queuedCount).toBe(0);
      expect(manager.trackedTileCount).toBe(outcome3.issued.length);
      expect(outcome3.issued).toEqual([tileKeyToString(tilesCoveringBbox(frame, "medium", farBbox)[0])]);
      // (1, 1) was issued while still in view, so it never reached the drop-at-drain path 8b pins.
      expect(onTileSuperseded).not.toHaveBeenCalledWith("1:1", null);
    });

    it("test 8b: a retained queued tile whose cell left the view before the drain is DROPPED at drain -- never issued, the drop reported", async () => {
      const { manager, onTileSuperseded } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;

      // The FIRST mint resolves into a real in-flight stream; every later one keeps the suite default
      // (never resolves), so the other two plan-1 tiles stay `"issuing"` and the fourth stays queued.
      // The in-flight one is what makes the drop reachable: `cancelTileStream` calls
      // `drainQueueIfRoom` INLINE, from inside the prune loop of the plan that cancels it, so the
      // queued tile is drained after that plan's membership has already replaced the previous one --
      // the tile reaches the drain already out of view.
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
      const plan1Bbox = {
        xmin: frame.originX,
        ymin: frame.originY,
        xmax: frame.originX + 2 * cellSize,
        ymax: frame.originY + 2 * cellSize,
      };
      const outcome1 = manager.onCameraChange(plan1Bbox);
      if (outcome1.kind !== "planned") throw new Error("unreachable");
      expect(outcome1.issued).toEqual(["0:0", "0:1", "1:0"]);
      expect(outcome1.queued).toEqual(["1:1"]);
      await flushMicrotasks();
      expect(manager.inFlightCount).toBe(1);
      expect(manager.queuedCount).toBe(1);

      const cell11 = tileBbox(frame, "medium", { row: 1, col: 1 });
      const mintedCell11 = () =>
        viewportQueryMock.mock.calls.some((call) => {
          const bbox = call[1];
          return (
            Math.abs(decodeHexF64(bbox.xmin) - cell11.xmin) < 1e-6 && Math.abs(decodeHexF64(bbox.ymin) - cell11.ymin) < 1e-6
          );
        });
      expect(mintedCell11()).toBe(false); // queued, never minted, before the drain

      // Pan far away. The prune cancels the in-flight tile first, whose inline drain shifts the still
      // queued (1, 1) off the queue -- and the re-check finds the latest membership no longer covers
      // it, so it is dropped there rather than minted.
      const farBbox = { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
      const farMembership = coverMembershipFor(frame, "medium", farBbox);
      expect(farMembership.has("1:1")).toBe(false); // the regime, asserted rather than assumed
      const outcome3 = manager.onCameraChange(farBbox);
      if (outcome3.kind !== "planned") throw new Error("unreachable");

      expect(mintedCell11()).toBe(false); // NO `viewport_query` was ever minted for the dropped cell
      expect(onTileSuperseded).toHaveBeenCalledWith("1:1", null); // dropped, with no stream of its own
      expect(onTileSuperseded).toHaveBeenCalledWith("0:0", "sh_1"); // the ordinary in-flight supersede
      expect(manager.queuedCount).toBe(0);
      expect(manager.trackedTileCount).toBe(outcome3.issued.length); // nothing of plan 1 survived

      // The drop leaves the tile genuinely re-queryable (its epoch entry absent and its tracking
      // entry removed, exactly as the supersede path leaves an out-of-view tile): a later plan that
      // covers (1, 1) again plans it afresh (issued or queued -- the concurrency cap decides which,
      // and this plan's other three cells take the three slots first, exactly as plan 1 did).
      const outcome4 = manager.onCameraChange(plan1Bbox);
      if (outcome4.kind !== "planned") throw new Error("unreachable");
      expect([...outcome4.issued, ...outcome4.queued]).toContain("1:1");
    });
  });

  // -------------------------------------------------------------------------------------
  // tile-issue-epoch-growth (`governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md`
  // §4): `issueEpoch` holds an entry only while its tile's issue is still minting, a missing entry
  // reads as superseded at each of `mintAndStart`'s four comparisons, and no issue number is given
  // twice. The tests read the private map by bracket access: the real field, through no accessor.
  // -------------------------------------------------------------------------------------
  describe("issueEpoch holds only issues still minting (tile-issue-epoch-growth)", () => {
    const EXHAUSTED = new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: {} });
    const cell = (manager: TileViewportStreamManager, col = 0) => {
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      return { xmin: frame.originX + col * cellSize, ymin: frame.originY, xmax: frame.originX + (col + 1) * cellSize, ymax: frame.originY + cellSize };
    };
    const away = (manager: TileViewportStreamManager) => {
      const cellSize = manager.gridFrame!.baseSpan / 16;
      return { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
    };
    const issuedKey = (outcome: ReturnType<TileViewportStreamManager["onCameraChange"]>) => (outcome.kind === "planned" ? outcome.issued[0] : "none");
    const epochs = (manager: TileViewportStreamManager) => manager["issueEpoch"];
    const setUp = () => {
      const onTileDropped = vi.fn();
      const { manager } = makeManager({ onTileDropped });
      manager.establishGridFrame(ANCHOR, "metre");
      return { manager, onTileDropped };
    };

    // RECORDED MUTATION for "IE-1" (M1), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: C1 becomes
    // `(this.issueEpoch.get(tileKey) ?? epoch) === epoch`. Failure: `expect(onTileDropped).not.toHaveBeenCalled()`,
    // AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times; reverted.
    it("IE-1: a refused mint whose tile was dropped meets no entry, and is neither requeued nor reported dropped", async () => {
      const { manager, onTileDropped } = setUp();
      let reject!: (e: unknown) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((_, r) => (reject = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      manager.onCameraChange(away(manager)); // the tile leaves the view while its ticket is minting
      const entryAtComparison = epochs(manager).has(key);
      reject(EXHAUSTED);
      await flushMicrotasks();
      expect(viewportQueryMock).toHaveBeenCalledTimes(2); // the tile's mint and the away tile's: no retry
      expect(manager.queuedCount).toBe(0);
      expect(onTileDropped).not.toHaveBeenCalled();
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining(`${key}: engine.connections_exhausted`));
      expect(entryAtComparison).toBe(false);
    });

    // RECORDED MUTATION for "IE-2" (M2), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: C2's operand
    // becomes `(this.issueEpoch.get(tileKey) ?? epoch) !== epoch`. Failure: `expect(dataPlaneAttachMock).not.toHaveBeenCalled()`,
    // AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times; reverted.
    it("IE-2: a ticket minted for a tile dropped while it minted meets no entry and is abandoned before attach", async () => {
      const { manager } = setUp();
      let resolve!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((r) => (resolve = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      resolve({ stream: "sh_left", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(dataPlaneAttachMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-abandoned", expect.stringContaining(`mintAndStart(abandoned-pre-attach) ${key} sh_left`));
      expect(entryAtComparison).toBe(false);
    });

    // RECORDED MUTATION for "IE-3" (M3), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: C3 becomes
    // `(this.issueEpoch.get(tileKey) ?? epoch) === epoch`. Failure: `expect(onTileDropped).not.toHaveBeenCalled()`,
    // AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times; reverted.
    it("IE-3: a failed attach for a tile dropped while it attached meets no entry: the ticket is cancelled and no drop is reported", async () => {
      const { manager, onTileDropped } = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_left", expires_in_ms: 30_000 });
      let rejectAttach!: (e: unknown) => void;
      dataPlaneAttachMock.mockImplementationOnce(() => new Promise((_, r) => (rejectAttach = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      await flushMicrotasks(); // the ticket is minted; the attach is pending
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      rejectAttach(new Error("data-plane attach failed"));
      await flushMicrotasks();
      expect(onTileDropped).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining(`${key}: unknown`));
      expect(entryAtComparison).toBe(false);
    });

    // RECORDED MUTATION for "IE-4" (M4), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: C4's operand
    // becomes `(this.issueEpoch.get(tileKey) ?? epoch) !== epoch`. Failure: `expect(startStreamMock).not.toHaveBeenCalled()`,
    // AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times; reverted.
    it("IE-4: an attach that resolves for a tile dropped while it attached meets no entry, and no stream is started", async () => {
      const { manager } = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_left", expires_in_ms: 30_000 });
      let resolveAttach!: (v: { url: string; subprotocols: [string, string] }) => void;
      dataPlaneAttachMock.mockImplementationOnce(() => new Promise((r) => (resolveAttach = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      await flushMicrotasks(); // the ticket is minted; the attach is pending
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      resolveAttach({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
      await flushMicrotasks();
      expect(startStreamMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-abandoned", expect.stringContaining(`mintAndStart(abandoned-post-attach) ${key} sh_left`));
      expect(entryAtComparison).toBe(false);
    });

    // RECORDED MUTATION for "IE-5" (M5), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: `beginIssue`'s
    // `++this.issueEpochCounter` becomes `(this.issueEpoch.get(tileKey) ?? 0) + 1`. Failure: the first
    // `expect(startStreamMock).not.toHaveBeenCalled()`, AssertionError: expected "vi.fn()" to not be called
    // at all, but actually been called 1 times; reverted.
    // RECORDED MUTATION for "IE-5" (M8), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: `releaseIssueEpoch`'s
    // body becomes `this.issueEpoch.delete(tileKey);`. Failure: `expect(startStreamMock).toHaveBeenCalledTimes(1)`,
    // AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times; reverted.
    it("IE-5: a tile that leaves and re-enters the view while its first mint is pending gets a new number: that mint is abandoned even when it resolves first", async () => {
      const { manager } = setUp();
      let resolveFirst!: (v: { stream: string; expires_in_ms: number }) => void;
      let resolveSecond!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock
        .mockImplementationOnce(() => new Promise((r) => (resolveFirst = r)))
        .mockImplementationOnce(() => new Promise(() => {})) // the away tile's mint: never resolves
        .mockImplementationOnce(() => new Promise((r) => (resolveSecond = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      const firstNumber = epochs(manager).get(key);
      manager.onCameraChange(away(manager)); // dropped while minting
      expect(issuedKey(manager.onCameraChange(cell(manager)))).toBe(key); // back in view: a second issue
      const secondNumber = epochs(manager).get(key);
      resolveFirst({ stream: "sh_first", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(startStreamMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_first");
      resolveSecond({ stream: "sh_second", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(startStreamMock).toHaveBeenCalledTimes(1);
      expect(startStreamMock).toHaveBeenCalledWith(expect.objectContaining({ ticketHandle: "sh_second" }));
      expect(manager.inFlightCount).toBe(1);
      expect(secondNumber).not.toBe(firstNumber);
    });

    // RECORDED MUTATION for "IE-6" (M6), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: the prune's "issuing"
    // branch delete becomes `this.issueEpoch.set(tileKey, (this.issueEpoch.get(tileKey) ?? 0) + 1)`. Failure:
    // `expect([...epochs(manager).keys()]).toEqual([last])`, AssertionError: expected [ '0:0', '0:1', '0:2', '0:3', …(6) ]
    // to deeply equal [ '0:9' ]; reverted.
    it("IE-6: tiles dropped while minting leave no entry: ten cells visited in turn leave one entry, the mint still pending, and clearAll leaves none", () => {
      const { manager } = setUp();
      let last = "";
      for (let col = 0; col < 10; col++) last = issuedKey(manager.onCameraChange(cell(manager, col)));
      expect(manager.trackedTileCount).toBe(1);
      expect([...epochs(manager).keys()]).toEqual([last]);
      manager.clearAll();
      expect(epochs(manager).size).toBe(0);
    });

    // RECORDED MUTATION for "IE-7" (M7), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: the release before
    // `this.tileState.set(tileKey, "in-flight")` is removed. Failure: (a)'s `expect(epochs(a.manager).size).toBe(0)`,
    // AssertionError: expected 1 to be +0 // Object.is equality; reverted.
    // RECORDED MUTATION for "IE-7" (M9), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: the release in C1's
    // block is removed. Failure: (b)'s `expect(epochs(b.manager).size).toBe(0)`,
    // AssertionError: expected 1 to be +0 // Object.is equality; reverted.
    // RECORDED MUTATION for "IE-7" (M10), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: the release in C3's
    // block is removed. Failure: (c)'s `expect(epochs(c.manager).size).toBe(0)`,
    // AssertionError: expected 1 to be +0 // Object.is equality; reverted.
    // RECORDED MUTATION for "IE-7" (M11), observed at 0ecab0a00e584a48b3a8f07285c6fe521b024d72: the release in C2's
    // block is removed. Failure: (d)'s `expect(epochs(d.manager).size).toBe(0)`,
    // AssertionError: expected 1 to be +0 // Object.is equality; reverted.
    it("IE-7: an issue leaves no entry once it settles: minted after its one requeue, refused, its attach failed, or abandoned after stop()", async () => {
      // (a) a retryable refusal, then the requeued mint goes into a stream
      const a = setUp();
      viewportQueryMock.mockRejectedValueOnce(EXHAUSTED).mockResolvedValueOnce({ stream: "sh_retry", expires_in_ms: 30_000 });
      a.manager.onCameraChange(cell(a.manager));
      await flushMicrotasks();
      expect(a.manager.inFlightCount).toBe(1);
      expect(epochs(a.manager).size).toBe(0);
      // (b) a refusal that is not retried
      const b = setUp();
      viewportQueryMock.mockRejectedValueOnce(new SkpCallError({ code: "skp.filter_too_long", message: "predicate too long", fields: {} }));
      b.manager.onCameraChange(cell(b.manager));
      await flushMicrotasks();
      expect(b.manager.trackedTileCount).toBe(0);
      expect(epochs(b.manager).size).toBe(0);
      // (c) the attach fails
      const c = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_c", expires_in_ms: 30_000 });
      dataPlaneAttachMock.mockRejectedValueOnce(new Error("data-plane attach failed"));
      c.manager.onCameraChange(cell(c.manager));
      await flushMicrotasks();
      expect(c.manager.trackedTileCount).toBe(0);
      expect(epochs(c.manager).size).toBe(0);
      // (d) the manager is stopped while the mint is pending; the ticket resolves after
      const d = setUp();
      let resolve!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((r) => (resolve = r)));
      d.manager.onCameraChange(cell(d.manager));
      await d.manager.stop();
      resolve({ stream: "sh_d", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(cancelMock).toHaveBeenCalledWith("sh_d");
      expect(epochs(d.manager).size).toBe(0);
    });
  });
});

/**
 * **Brief A settled boundary 4, in the tiled arm** — P3 gate attempt 1, blocking finding 1.
 *
 * At attempt 1 this arm dropped late batches but did nothing else -- and this manager's own test
 * file was untouched in that diff, which is why it went unseen.
 *
 * **What P3a covers here is the manager's own half only**: tickets dropped, its own queued and
 * in-flight work cancelled, and the latch that stops it planning again. Owner-side residency
 * clearing and pick refusal are **P3b**'s (the human's ruling of 2026-09-16, round 4) and are
 * asserted nowhere in this file.
 *
 * Every terminal here is the shape the kernel actually sends — `"<code>: <display>"`
 * (`kernel/src/skp.rs::terminal_detail_of`, pinned on the Rust side by
 * `kernel/tests/typed_terminal_codes.rs`) — never an invented one.
 */
describe("TileViewportStreamManager on a source-changed terminal (boundary 4)", () => {
  // This block is a sibling of the main `describe` above, so it needs its own mock setup -- the
  // outer `beforeEach` does not reach it, and without this every mock here carries the previous
  // test file's leftovers.
  beforeEach(() => {
    viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock
      .mockReset()
      .mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock
      .mockReset()
      .mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
    logSessionEventMock.mockReset();
  });

  /** The kernel's real terminal shape for this refusal -- the bytes
   * `kernel/tests/typed_terminal_codes.rs` pins by exact equality, not a transcription. */
  function sourceChangedTerminal(): { kind: "ProducerFailed"; detail: string } {
    return { kind: "ProducerFailed", detail: REAL_SOURCE_CHANGED_TERMINAL_DETAIL };
  }

  /** Mutation recorded in-source: replacing `this.endSession(...)` in `onTerminal` with the bare
   * `this.liveTickets.invalidate()` attempt 1 shipped fails every assertion below except the
   * late-batch one — which is precisely the gap the gate found. */
  it("ends the whole session from one tile's terminal: work dropped, further planning refused, owner told", async () => {
    const { manager } = makeManager();
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock
      .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
      .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 })
      .mockResolvedValueOnce({ stream: "sh_3", expires_in_ms: 30_000 });
    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();
    expect(manager.inFlightCount).toBeGreaterThan(0);

    const terminal = sourceChangedTerminal();
    (startStreamMock.mock.calls[0][0].sink as StreamSink).onTerminal(terminal);
    await flushMicrotasks();

    // The generation is per dataset-session, not per tile: ONE tile's terminal ends all of it.
    expect(manager.inFlightCount).toBe(0);
    expect(manager.queuedCount).toBe(0);

    // **What P3a does NOT assert.** Nothing here claims the operator's residency is cleared or
    // that picks are refused -- this manager holds neither. The owner that does is not wired in
    // this piece; that is P3b's.

    // Refused until reopen: a later camera change plans nothing and mints nothing. This is the
    // latch, observed through the outcome `candidateArmSession.ts` actually reads.
    viewportQueryMock.mockClear();
    expect(manager.onCameraChange(ANCHOR)).toEqual({ kind: "session-ended" });
    expect(viewportQueryMock).not.toHaveBeenCalled();
  });

  /** Boundary 4's "late results never repopulate the canvas", per tile.
   *
   * Mutation recorded in-source: removing the `liveTickets.isLive` guard from this arm's `onBatch`
   * lets the late batch through and fails this. */
  it("drops a batch that arrives for another tile after the session ended", async () => {
    const { manager, onBatch } = makeManager();
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock
      .mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 })
      .mockResolvedValueOnce({ stream: "sh_2", expires_in_ms: 30_000 });
    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();

    const secondSink = startStreamMock.mock.calls[1][0].sink as StreamSink;
    (startStreamMock.mock.calls[0][0].sink as StreamSink).onTerminal(sourceChangedTerminal());
    await flushMicrotasks();

    onBatch.mockClear();
    // A sibling tile's socket delivering late, after the session it belonged to ended.
    secondSink.onBatch(new Uint8Array([1, 2, 3]), true);
    expect(onBatch).not.toHaveBeenCalled();
  });

  /** An ordinary cancel is not a source change — §13 C rule (ii) on the client side. A supersede
   * must not latch this manager closed.
   *
   * Mutation recorded in-source: matching on the refusal's prose instead of its code makes an
   * ordinary terminal that happens to mention a change end the session, and breaks this. */
  it("an ordinary terminal does not end the session", async () => {
    const { manager } = makeManager();
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();

    (startStreamMock.mock.calls[0][0].sink as StreamSink).onTerminal({
      kind: "Completed",
      detail: "",
    });
    await flushMicrotasks();

    expect(manager.onCameraChange(ANCHOR).kind).not.toBe("session-ended");
  });
  /** The real thrown SKP error for the **pre-check** route (X-3), built from the wire fixture the
   * Rust host round-trips -- `protocol/skp/tests/data/v0-error-source_changed.json`, read by
   * `protocol/skp/tests/fixtures.rs`'s
   * `the_new_typed_refusal_fixtures_round_trip_with_their_detail_fields`. Not an invented shape:
   * `liveTicketSet.test.ts` asserts that `code + ": " + message` over this same fixture is
   * byte-identical to the kernel's pinned terminal bytes. */
  function realSourceChangedRefusal(): SkpCallError {
    const file = path.resolve(
      __dirname,
      "../../../../protocol/skp/tests/data/v0-error-source_changed.json"
    );
    return new SkpCallError(JSON.parse(fs.readFileSync(file, "utf-8")));
  }

  /**
   * **T7 (P3b §4): the pre-check refusal latches the session on a tile mint.**
   *
   * `viewport_query` refuses synchronously with `engine.source_changed` when the live-generation
   * check has already ended this dataset's session (`viewport_query_mint`'s `require_live` in
   * `kernel/src/skp.rs`). On this arm that
   * refusal lands in `mintAndStart`'s catch, where P3a only logged it (`logMintRefused`) and then
   * planned the next tile -- so an arm that learned the session was over kept asking.
   *
   * RECORDED MUTATION: revert the catch to `logMintRefused` only (delete the
   * `isSourceChangedRefusal` branch). Expected failure: "the_pre_check_refusal_latches_the_session_on_a_tile_mint"
   * fails on the next-plan assertion -- `onCameraChange`
   * returns `"planned"` again and mints more tiles.
   * OBSERVED: FAILED -- `AssertionError: expected "spy" to be called 1 times, but got 0 times`.
   */
  it("the_pre_check_refusal_latches_the_session_on_a_tile_mint", async () => {
    const onSessionEnded = vi.fn();
    const { manager } = makeManager({ onSessionEnded });
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock.mockReset().mockRejectedValue(realSourceChangedRefusal());

    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();

    // The owner is told, once, in the SAME `"<code>: <display>"` shape the terminal route carries.
    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(onSessionEnded).toHaveBeenCalledWith(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    // And nothing is planned or minted afterwards: this is the latch, read through the outcome
    // `candidateArmSession.ts` actually consumes.
    expect(manager.inFlightCount).toBe(0);
    expect(manager.queuedCount).toBe(0);
    viewportQueryMock.mockClear();
    expect(manager.onCameraChange(ANCHOR)).toEqual({ kind: "session-ended" });
    expect(viewportQueryMock).not.toHaveBeenCalled();
  });

  /**
   * The refusal is matched on its **code**, never on the retryable set and never on prose: a
   * source-changed refusal is not `engine.connections_exhausted` and must not be requeued (§7: the
   * retryable set stays that one code alone).
   *
   * RECORDED MUTATION naming its test:
   * "a source-changed refusal is not retryable, unlike an exhausted-connection one"
   * -- widen `isSourceChangedRefusal` to `err instanceof SkpCallError` (any typed refusal, rather
   * than one code). Expected failure: that test fails -- an ordinary capacity refusal, which the
   * declared retryable set exists to retry, would end the whole session instead.
   * OBSERVED: FAILED -- this test by name, and with it the four pre-existing entry-87 requeue tests
   * (`AssertionError: expected "spy" to be called with arguments: [ 'tile-stream-mint-recovered', …`).
   */
  it("a source-changed refusal is not retryable, unlike an exhausted-connection one", async () => {
    const onSessionEnded = vi.fn();
    const { manager } = makeManager({ onSessionEnded });
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock
      .mockReset()
      .mockRejectedValue(
        new SkpCallError({ code: "engine.connections_exhausted", message: "no capacity", fields: {} })
      );

    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();

    expect(onSessionEnded).not.toHaveBeenCalled();
    expect(manager.onCameraChange(ANCHOR).kind).not.toBe("session-ended");
  });

  /**
   * `engine/SOURCE-WATCHER-PREREGISTRATION.md` §4, SH5: the advisory watch's own code is not
   * retryable either -- caught by `isSessionEndedRefusal` before the retryable check is ever
   * reached (the same ordering `isSourceChangedRefusal` already had; `mintAndStart`'s own comment
   * above: "Checked BEFORE the epoch guard"), never falling through to `isRetryableRefusal`
   * (`RETRYABLE_ENGINE_CODE` stays the one `engine.connections_exhausted` code, unwidened by §2d's
   * predicate rename).
   *
   * RECORDED MUTATION: in `streaming/liveTicketSet.ts`, drop the `SOURCE_COVERAGE_LOST_CODE`
   * disjunct from `isSessionEndedRefusal` (the same mutation SH3/SH4 use). Expected/observed
   * failure: the first assertion below fails -- `onSessionEnded` is never called, because the
   * refusal falls through `isSessionEndedRefusal`'s now-narrower check to the retry block, where
   * `isRetryableRefusal` also returns `false` for this code (it is not `engine.connections_exhausted`
   * either), so the tile is silently dropped instead of ending the session.
   */
  it("a coverage-lost refusal is not retryable either, and still ends the session", async () => {
    const onSessionEnded = vi.fn();
    const { manager } = makeManager({ onSessionEnded });
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock
      .mockReset()
      .mockRejectedValue(
        new SkpCallError({ code: "engine.source_coverage_lost", message: "coverage lost", fields: {} })
      );

    manager.onCameraChange(ANCHOR);
    await flushMicrotasks();

    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(manager.onCameraChange(ANCHOR)).toEqual({ kind: "session-ended" });
  });

  /**
   * The untiled first-look sink's way in (P3b §2a(iii)) -- `notifySessionEnded` is `public` for
   * exactly one product caller, `candidateArmSession.ts`'s untiled `onTerminal`. Asserted here as
   * the manager-side contract; the caller itself is asserted in `candidateArmSession.test.ts`.
   *
   * RECORDED MUTATION: make `notifySessionEnded` a no-op. Expected failure: "notifySessionEnded
   * ends the session exactly as a tile terminal does" fails on the outcome assertion.
   * OBSERVED: FAILED -- `AssertionError: expected "spy" to be called 1 times, but got 0 times`.
   */
  it("notifySessionEnded ends the session exactly as a tile terminal does", async () => {
    const onSessionEnded = vi.fn();
    const { manager } = makeManager({ onSessionEnded });
    manager.establishGridFrame(ANCHOR, "metre");

    manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);
    // Idempotent, like `endSession` itself.
    manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(manager.onCameraChange(ANCHOR)).toEqual({ kind: "session-ended" });
  });

  /**
   * `engine/SOURCE-WATCHER-PREREGISTRATION.md` §4, SH8 (fix-list item 11, reviewer gate-1 B7): the
   * FULL route -- a real `dataset_session_ended` event through `App.tsx`'s own
   * `routeDatasetSessionEndedEvent` and `dispatchSessionEndedToOwner`, ending a real
   * `TileViewportStreamManager` with an in-flight tile, asserting that all tiles are cleared
   * (`clearAll`'s own cancel, inside `endSession`). Distinct from the test just above, which calls
   * `manager.notifySessionEnded` directly rather than through the event route.
   *
   * RECORDED MUTATION (§4's own text for SH8, Amendment 5 item 3): delete this manager's
   * `notifySessionEnded` call in `dispatchSessionEndedToOwner` (`App.tsx`), keeping the early
   * `return`. Applied, run and reverted on this branch: `AssertionError: expected "vi.fn()" to be
   * called with arguments: [ 'sh_1' ]`, `Number of calls: 0` -- 1 failed.
   */
  it("SH8: a matching dataset_session_ended event clears all tiles in a real candidate manager through the full route", async () => {
    const onSessionEnded = vi.fn();
    const { manager } = makeManager({ onSessionEnded });
    manager.establishGridFrame(ANCHOR, "metre");
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_1", expires_in_ms: 30_000 });
    const frame = manager.gridFrame!;
    const cellSize = frame.baseSpan / 16;
    const bbox = { xmin: frame.originX, ymin: frame.originY, xmax: frame.originX + cellSize, ymax: frame.originY + cellSize };
    manager.onCameraChange(bbox);
    await flushMicrotasks();
    expect(manager.inFlightCount).toBe(1);
    cancelMock.mockClear();

    const event: DatasetSessionEnded = { session: "sr_" + "a".repeat(32), reason: "observed-change" };
    const endSessionDirectly = vi.fn();
    routeDatasetSessionEndedEvent(event, {
      admittedSession: event.session,
      admittedDataset: "ds_x",
      dispatch: (reason, forDataset) =>
        dispatchSessionEndedToOwner(reason, forDataset, {
          baseline: null,
          candidate: manager,
          endSessionDirectly,
        }),
      logUnknownSessionDrop: vi.fn(),
    });

    // All tiles cleared: the in-flight tile's own stream is cancelled and nothing remains in flight.
    expect(cancelMock).toHaveBeenCalledWith("sh_1");
    expect(manager.inFlightCount).toBe(0);
    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(endSessionDirectly).not.toHaveBeenCalled();
    expect(manager.onCameraChange(ANCHOR)).toEqual({ kind: "session-ended" });
  });

  // RECORDED MUTATION for "T3": `logMintRefused` writes `JSON.stringify(err.skpError.fields)`. Expected failure: the marked word is in the line. M8: it writes `String(err)` after the key for an error that is no typed refusal. Expected failure: the same.
  it("a_refused_tile_line_holds_its_code_and_no_text", async () => {
    const M = "qzMARKqz";
    const lines = (level: string) => logSessionEventMock.mock.calls.filter((c) => c[0] === level).map((c) => c[1]);
    const refusedMint = async (error: unknown): Promise<string> => {
      logSessionEventMock.mockClear();
      viewportQueryMock.mockRejectedValueOnce(error);
      const { manager } = makeManager();
      manager.establishGridFrame(ANCHOR, "metre");
      const { originX: x, originY: y, baseSpan } = manager.gridFrame!;
      const outcome = manager.onCameraChange({ xmin: x, ymin: y, xmax: x + baseSpan / 16, ymax: y + baseSpan / 16 });
      await flushMicrotasks();
      return outcome.kind === "planned" ? outcome.issued[0]! : "none";
    };

    const marked = await refusedMint(new SkpCallError({ code: "skp.filter_unknown_column", message: `${M} message`, fields: { column: M, detail: M } }));
    expect(lines("tile-stream-mint-refused")).toEqual([`${marked}: skp.filter_unknown_column {}`]);

    const thrown = await refusedMint(new Error(`invalid argument ${M}`));
    expect(lines("tile-stream-mint-refused")).toEqual([`${thrown}: unknown {}`]);

    const real = realSourceChangedRefusal();
    const ended = await refusedMint(real);
    expect(lines("tile-stream-mint-refused")).toEqual([`${ended}: engine.source_changed {"detail":"{size, mtime, footer-length, footer-hash}"}`]);
    expect(lines("warn"), "control: this line keeps the code and the message").toEqual([`tile-session-ended-source-changed: engine.source_changed: ${real.skpError.message}`]);
  });
});
