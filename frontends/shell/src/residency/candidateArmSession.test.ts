// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async () => ({ viewportQuery: (await import("../testUtils/unplacedAnswer")).answeringUnplaced(viewportQueryMock), cancel: cancelMock }));

const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));

const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", async () => ({ startStream: (await import("../testUtils/unplacedAnswer")).answeringUnplacedStreams(startStreamMock) }));

// P5f complex-gate should-fix 5: mocked so the "issued once per generation" tests below can assert
// exact call counts directly, rather than trying to infer them from `getResidencyInFlightStreamCount`
// (which clamps at zero and cannot distinguish "never counted" from "counted then correctly ended").
const recordResidencyStreamIssuedMock = vi.hoisted(() => vi.fn());
const recordResidencyTileRequestedMock = vi.hoisted(() => vi.fn());
const recordResidencyStreamEndedMock = vi.hoisted(() => vi.fn());
const recordResidencyBatchArrivedMock = vi.hoisted(() => vi.fn());
vi.mock("../instrument/residencyInstrument", () => ({
  recordResidencyStreamIssued: recordResidencyStreamIssuedMock,
  recordResidencyTileRequested: recordResidencyTileRequestedMock,
  recordResidencyStreamEnded: recordResidencyStreamEndedMock,
  recordResidencyBatchArrived: recordResidencyBatchArrivedMock,
}));

// S-3 (re-reviewer gate, residency-debt cut 1b): mocked directly, the same pattern
// `tileViewportStreamManager.test.ts` already uses for its own two sibling log classes
// (`tile-stream-relinquish-cancelled`/`tile-stream-relinquish-dropped`) -- resolves to the SAME
// absolute module `TileViewportStreamManager` (imported for real, below) itself calls `logSessionEvent`
// through, so this one mock also lets tests below assert on the manager's own relinquish log lines
// this file never asserted before, not only this module's own two new classes
// (`untiled-stream-relinquish-cancelled`/`candidate-untiled-terminal`).
const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import fs from "node:fs";
import path from "node:path";

import type { TileBatchIngestOutcome, WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import { MAX_RESIDENT_VERTICES } from "../canvas/limits";
import { planTileEviction } from "../canvas/tileResidentSet";
import { DEFAULT_TILE_GRID_LEVEL, MAX_IN_FLIGHT_TILE_STREAMS, MAX_QUEUED_TILES, UNTILED_FIRST_LOOK_ROW_LIMIT } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { encodeDecU64 } from "../skp/codec";
import type { DescribeResponse } from "../skp/types";
import { TileViewportStreamManager } from "../streaming/tileViewportStreamManager";
import type { StreamSink } from "../streaming/transport";
import { VIEWPORT_QUERY_MIN_INTERVAL_MS } from "../streaming/viewportStreamManager";
import { INITIAL_TILE_KEY, bboxesIntersect, startCandidateArmSession } from "./candidateArmSession";
import { REAL_SOURCE_CHANGED_TERMINAL_DETAIL } from "../testUtils/terminalShapes";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";
import { tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { Filter } from "../skp/types";

/** `skp/0.4`, crs-unit-fact-and-bounds, §4 item 10: the shared Rust/TypeScript wire fixture --
 * `deny_unknown_fields`-verified on the Rust side (`protocol/skp/tests/fixtures.rs`), read here by
 * its own bytes rather than a hand-built value, the real-shape seam this piece's own preregistration
 * names. Mirrors `frontends/shell/src/skp/__tests__/fixtures.test.ts`'s own `FIXTURE_DIR`
 * resolution. */
function loadSharedDescribeFixture(name: string): DescribeResponse {
  const file = path.resolve(__dirname, "../../../../protocol/skp/tests/data", `${name}.json`);
  return JSON.parse(fs.readFileSync(file, "utf-8")) as DescribeResponse;
}

/** Corpus #8's own bbox (`engine/ADMISSION-PREREGISTRATION.md:91`; this piece's own
 * preregistration §3 row C8). */
const CORPUS_8_BBOX: AuthoritativeBbox = {
  xmin: 7.240571429126995,
  ymin: 46.75066015564145,
  xmax: 7.640829137765396,
  ymax: 47.14887620788085,
};

/** P5f complex-gate should-fix 4: the untiled first-look query's own `onTerminal` is now the moment
 * `establishFrameFromExtent` actually runs (`candidateArmSession.ts`'s own doc comment on that
 * function has the full account) -- every test below that needs a real grid frame established must
 * therefore fire the untiled sink's `onTerminal` after its own `onBatch` call(s), not just the batch
 * alone. `UNTILED_FIRST_LOOK_ROW_LIMIT` is what `reissueUnrestricted`'s own `viewportQuery` call now
 * passes as `limit`, replacing the old unbounded `null`. */
const UNTILED_LOOK_LIMIT = encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT));
// The refusal file's own `flush`: one fixed flush of the work already pending; no timer is moved.
async function flush(): Promise<void> {
  for (let i = 0; i < 25; i++) await Promise.resolve();
}

function completeUntiledLook(): void {
  lastSink().onTerminal({ kind: "Completed", detail: "" });
}

const OK_INGEST: TileBatchIngestOutcome = {
  rowsAdmitted: 1,
  duplicatesDropped: 0,
  evictedTileKeys: [],
  overBudget: false,
  fitAnchor: null,
  batchExtent: null,
};

function fakeCanvas(overrides: Partial<WorkingCanvasHandle> = {}): WorkingCanvasHandle {
  return {
    pushBatch: vi.fn(),
    clearStream: vi.fn(),
    fitToBounds: vi.fn(() => false),
    resetFitForNewGeneration: vi.fn(),
    getResidentCounts: vi.fn(() => ({ totalResidentVertices: 0, totalResidentFeatures: 0 })),
    armFirstPixelRenderHook: vi.fn(() => true),
    disarmFirstPixelRenderHook: vi.fn(() => true),
    pushTileBatch: vi.fn(() => OK_INGEST),
    clearTile: vi.fn(),
    clearAllTiles: vi.fn(),
    residentIdsStreamedUnder: vi.fn(() => new Set<bigint>()),
    isTileResidentInCandidateSet: vi.fn(() => false),
    // Mirrors `isTileResidentInCandidateSet`'s own default: a tile this fake has never been told
    // about is neither resident nor complete -- a test that needs a covering tile to read as
    // COMPLETE (Defect A's own stronger fact) overrides this explicitly, the same way it would
    // already override `isTileResidentInCandidateSet` for the older, weaker check.
    isTileCompleteInCandidateSet: vi.fn(() => false),
    markTilePartial: vi.fn(),
    markTileComplete: vi.fn(),
    markTileResidentEmpty: vi.fn(),
    establishTileGridContext: vi.fn(),
    applyTileViewportContext: vi.fn(() => true),
    ...overrides,
  };
}

/** Captures the `StreamSink` `startStream` was called with, for the caller to drive by hand
 * (`sink.onBatch(...)`, `sink.onTerminal(...)`) -- mirrors `tileViewportStreamManager.test.ts`'s own
 * mocking pattern for the identical three transport primitives. */
function lastSink(): StreamSink {
  const call = startStreamMock.mock.calls.at(-1);
  if (!call) throw new Error("startStream was never called");
  return call[0].sink as StreamSink;
}

// S-3 (re-reviewer gate, residency-debt cut 1b): a file-scope `beforeEach`, applied to every test in
// this file regardless of which `describe` block it lives in -- mirrors this file's own many identical
// per-describe `beforeEach` resets for `viewportQueryMock`/`cancelMock`/etc., but as a single reset
// (rather than duplicated into each of those blocks) since `logSessionEventMock` has no per-describe
// return-value configuration to also (re)establish.
beforeEach(() => {
  logSessionEventMock.mockReset();
});

describe("startCandidateArmSession", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // P7: the tile-size sweep selector's own product-side wire -- `deps.tileGridLevel` reaches
  // `TileViewportStreamManager`'s own `level` constructor option, which drives `establishGridFrame`'s
  // own per-level cell math (`cellSizeForLevel`, `tileGrid.ts`) for this session's whole lifetime.
  it("deps.tileGridLevel reaches the manager's own activeLevel, for each of the three locked levels", () => {
    for (const level of ["coarse", "medium", "fine"] as const) {
      const canvas = fakeCanvas();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, tileGridLevel: level, columns: null });
      expect(session.manager.activeLevel).toBe(level);
    }
  });

  // P7: "default = the current implicit level, unchanged behavior when unset" -- omitting
  // `tileGridLevel` entirely (every pre-existing call site) reproduces `DEFAULT_TILE_GRID_LEVEL`
  // exactly, the same as before this piece existed (no `level` option was ever passed).
  it("omitting tileGridLevel reproduces DEFAULT_TILE_GRID_LEVEL -- unset means unchanged behavior", () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    expect(session.manager.activeLevel).toBe(DEFAULT_TILE_GRID_LEVEL);
  });

  // P7: the selector's own explicit "unset" value (`null`, `residencyTileSizeLevel.ts`'s own
  // `getResidencyTileSizeLevel()` default) must collapse to the SAME default as omitting the field
  // entirely -- `App.tsx` always passes a `TileGridLevel | null`, never `undefined` itself, so this is
  // the shape this session actually receives at its one real call site.
  it("an explicit null tileGridLevel also reproduces DEFAULT_TILE_GRID_LEVEL", () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, tileGridLevel: null, columns: null });
    expect(session.manager.activeLevel).toBe(DEFAULT_TILE_GRID_LEVEL);
  });

  // RECORDED MUTATION for "PA-U7" (the session): the first look passes `null` (`filter, null)` in place of `filter, deps.columns)`). Expected failure: the first call's
  // sixth argument below is null.
  it("PA-U7: the first look and every tile's query pass the session's columns", async () => {
    const columns = ["area", "zone"];
    const canvas = fakeCanvas({ pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 10, ymax: 10 } })) });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    lastSink().onTerminal({ kind: "Completed", detail: "" });
    session.manager.onCameraChange({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 });

    expect(viewportQueryMock.mock.calls.length).toBeGreaterThan(1);
    expect(viewportQueryMock.mock.calls.map((call) => call[5])).toEqual(viewportQueryMock.mock.calls.map(() => columns));
  });

  // RECORDED MUTATION for "PC-U12" (the session): the untiled sink passes `null` to `ingestAndMaybeEstablishFrame` in place of `filter`. Expected failure: the first look's batch reaches `pushTileBatch` with a null fifth argument.
  it("PC-U12: the first look's batch reaches pushTileBatch with the filter its stream was issued with, as the same object", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    const filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
    await session.reissueUnrestricted(null, filter);

    lastSink().onBatch(new Uint8Array([1]), true);

    expect((canvas.pushTileBatch as ReturnType<typeof vi.fn>).mock.calls[0][4]).toBe(filter);
  });

  it("reissueUnrestricted issues ONE plain, untiled viewport_query (bbox: null) -- the tile grid's own anchor problem", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

    const outcome = await session.reissueUnrestricted(null, null);

    expect(outcome).toEqual({ kind: "issued", streamHandle: "sh_1" });
    // P5f complex-gate should-fix 4: bounded now (`UNTILED_FIRST_LOOK_ROW_LIMIT`), not `limit: null`.
    expect(viewportQueryMock).toHaveBeenCalledWith("ds_x", null, null, UNTILED_LOOK_LIMIT, null, null);
    expect(session.manager.gridFrame).toBeNull(); // not established until the stream reaches its own terminal
  });

  // P5f complex-gate should-fix 4: the grid frame's anchor is now the untiled first look's FULL
  // union (every batch it ever delivers), established at that stream's own natural terminal -- not
  // its first delivering batch alone (`tileGrid.ts`'s own top doc comment has the full account of
  // the prior contradiction between that doc and the code this fixes).
  it("the untiled first look's own terminal establishes the grid frame from the union of EVERY batch it delivered, exactly once", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi
        .fn()
        .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })
        .mockReturnValue({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 10, ymax: 10 } }),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);

    const sink = lastSink();
    sink.onBatch(new Uint8Array([1]), true);
    expect(session.manager.gridFrame).toBeNull(); // not yet -- the stream has not reached its terminal

    // A second batch, with a WIDER fitAnchor -- the running union grows; still not established.
    sink.onBatch(new Uint8Array([2]), true);
    expect(session.manager.gridFrame).toBeNull();

    sink.onTerminal({ kind: "Completed", detail: "" });

    expect(canvas.pushTileBatch).toHaveBeenCalledWith(INITIAL_TILE_KEY, "sh_1", 0, expect.any(Uint8Array), null);
    expect(session.manager.gridFrame).not.toBeNull();
    expect(canvas.establishTileGridContext).toHaveBeenCalledTimes(1);

    // A later terminal must NOT move the frame again (`establishGridFrame`'s own "no-op past the
    // first call" contract, plus this session's own `frameEstablished` guard).
    const frameAfterFirst = session.manager.gridFrame;
    sink.onTerminal({ kind: "Completed", detail: "" });
    expect(session.manager.gridFrame).toEqual(frameAfterFirst);
    expect(canvas.establishTileGridContext).toHaveBeenCalledTimes(1);
  });

  // `skp/0.4`, crs-unit-fact-and-bounds, §4 item 10 -- the seam proof from the real shape: a
  // fixture the Rust side's `deny_unknown_fields` round trip verifies, its own `crs.unit` threaded
  // through the real `startCandidateArmSession`, reaching the real `deriveTileGridFrame`.
  //
  // Mutation: the session passes `"metre"` instead of `deps.crsUnit` to `establishGridFrame`.
  // Expected failure: this test fails by name (the degrees assertion, which the metre positive
  // control below would not by itself catch).
  it("a degrees describe fixture's unit reaches the frozen grid frame", async () => {
    const fixture = loadSharedDescribeFixture("v0-describe-response-session-ordinal");
    expect(fixture.crs.unit).toBe("degree"); // this fixture's whole point

    const degreesCanvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: CORPUS_8_BBOX })),
    });
    const degreesSession = startCandidateArmSession({
      dataset: "ds_degrees",
      crsUnit: fixture.crs.unit,
      canvas: degreesCanvas,
      columns: null,
    });
    await degreesSession.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    lastSink().onTerminal({ kind: "Completed", detail: "" });
    expect(degreesSession.manager.gridFrame?.baseSpan).toBeCloseTo(0.800515417276802, 12);

    // Positive control: the same bbox literal under the metre fixture's own unit gives baseSpan 2
    // (`MIN_ANCHOR_SPAN.metre` x `PAD_FACTOR`, `tileGrid.ts`) -- proving the assertion above is
    // actually sensitive to the unit, not merely to this bbox.
    const metreFixture = loadSharedDescribeFixture("v0-describe-response");
    expect(metreFixture.crs.unit).toBe("metre");
    const metreCanvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: CORPUS_8_BBOX })),
    });
    const metreSession = startCandidateArmSession({
      dataset: "ds_metre",
      crsUnit: metreFixture.crs.unit,
      canvas: metreCanvas,
      columns: null,
    });
    await metreSession.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    lastSink().onTerminal({ kind: "Completed", detail: "" });
    expect(metreSession.manager.gridFrame?.baseSpan).toBe(2);
  });

  it("onViewportChanged is debounced by the SAME VIEWPORT_QUERY_MIN_INTERVAL_MS constant baseline uses, and plans tile queries once a frame exists", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook(); // P5f should-fix 4: establishment now happens at the stream's own terminal
      expect(session.manager.gridFrame).not.toBeNull();

      viewportQueryMock.mockClear();
      // Never resolves -- inspect planning only, mirroring tileViewportStreamManager.test.ts's own
      // convention for planning-focused assertions.
      viewportQueryMock.mockImplementation(() => new Promise(() => {}));

      const bbox = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 }; // covers the whole small established frame
      session.onViewportChanged(bbox);
      session.onViewportChanged(bbox); // a second call within the window replaces, not adds to, the first
      expect(viewportQueryMock).not.toHaveBeenCalled(); // still debouncing

      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(viewportQueryMock).toHaveBeenCalled(); // tile planning issued at least one per-tile query
      expect(canvas.applyTileViewportContext).toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("reissueUnrestricted performs a full clear (both the manager and the canvas) before re-issuing", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook(); // P5f should-fix 4: establishment now happens at the stream's own terminal
    expect(session.manager.gridFrame).not.toBeNull();

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_2" });
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();
    (canvas.resetFitForNewGeneration as ReturnType<typeof vi.fn>).mockClear();

    const outcome = await session.reissueUnrestricted(null, { predicate: "x > 1", dialect: "duckdb_expr_0" } as never);

    expect(canvas.clearAllTiles).toHaveBeenCalledTimes(1);
    expect(canvas.resetFitForNewGeneration).toHaveBeenCalledTimes(1);
    // The frame itself resets to null internally (a fresh session's anchor problem again) -- this
    // new generation's own untiled stream reaching ITS terminal is what re-establishes it, exactly
    // like the dataset's own first open.
    expect(outcome).toEqual({ kind: "issued", streamHandle: "sh_2" });
    expect(viewportQueryMock).toHaveBeenCalledWith("ds_x", null, null, UNTILED_LOOK_LIMIT, { predicate: "x > 1", dialect: "duckdb_expr_0" }, null);
  });

  it("a tile batch reporting overBudget sets the manager's over-budget flag; never throws a baseline-style refusal", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi
        .fn()
        .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })
        .mockReturnValue({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    // P5f complex-gate should-fix 4: the untiled "first look" stream now runs to its OWN natural
    // terminal (bounded by `UNTILED_FIRST_LOOK_ROW_LIMIT`) before the frame establishes -- so a
    // SECOND batch must arrive via a real TILE stream, not the same untiled sink, exactly as before,
    // just for a different reason (the untiled stream is no longer self-cancelled after one batch).
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.overBudget).toBe(false);
    expect(session.manager.gridFrame).not.toBeNull();

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_1" });
    vi.useFakeTimers();
    try {
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    const tileSink = lastSink();
    tileSink.onBatch(new Uint8Array([2]), true); // a real tile stream's batch reports over-budget
    expect(session.manager.overBudget).toBe(true);
  });

  it("stop() cancels an in-flight untiled stream and refuses further planning", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);

    await session.stop();

    expect(cancelMock).toHaveBeenCalledWith("sh_1");
    const outcome = await session.reissueUnrestricted(null, null);
    expect(outcome).toEqual({ kind: "stopped" });
  });

  // Nit 2 (re-reviewer gate, residency-debt cut 1b): the missing test for `stop()`'s own suppression
  // path -- mirrors `relinquishFill`'s own identical self-cancel-suppression test below (Piece 1/2(iii)),
  // but for `stop()`'s teardown-time cancel (`cancelUntiledStream`'s own doc comment: BOTH callers add
  // to `selfCancelledUntiledStreams` BEFORE calling `skpCancel`, the same discipline).
  it("stop()'s own cancel of the untiled stream suppresses its eventual terminal -- never logged, never misreported as a failure", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    const staleSink = lastSink(); // sh_1's own sink, captured before stop()

    await session.stop();
    logSessionEventMock.mockClear();

    // The real, asynchronous terminal for the cancelled stream, arriving after teardown -- exactly
    // the race `stop()`'s own self-cancel-suppression discipline exists for.
    expect(() => staleSink.onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" })).not.toThrow();

    expect(logSessionEventMock).not.toHaveBeenCalledWith("candidate-untiled-terminal", expect.anything());
  });

  // Viewport-residency cut P6a, Defect A (principle 7 -- stop decoding-to-discard): "the manager
  // knows remaining ≈ 0." A real tile's own batch trimmed to the budget boundary must cancel that
  // SAME tile's own in-flight stream -- never left running to decode-and-discard further batches --
  // and the tile's own residency must be KEPT (marked partial), never blanked via `clearTile`.
  it("a real tile batch reporting overBudget cancels that tile's own stream and marks it partial, never clears it", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi
        .fn()
        .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })
        .mockReturnValue({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_1" });
    cancelMock.mockClear();
    vi.useFakeTimers();
    try {
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    const tileSink = lastSink();
    tileSink.onBatch(new Uint8Array([2]), true); // reports overBudget -- trimmed at ingest
    await Promise.resolve(); // manager.cancelTile's own synchronous cancel path settles

    expect(cancelMock).toHaveBeenCalledWith("sh_tile_1");
    const [tileKey] = (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
    expect(canvas.markTilePartial).toHaveBeenCalledWith(tileKey);
    expect(canvas.clearTile).not.toHaveBeenCalledWith(tileKey);
  });

  // The untiled first-look/reissue stream is never tracked by `manager` at all -- an overBudget
  // outcome reported under `INITIAL_TILE_KEY` must never attempt `manager.cancelTile` for it (a
  // silent no-op regardless, but this proves the exclusion, not merely relies on the no-op).
  it("an overBudget outcome under INITIAL_TILE_KEY (the untiled first look) never cancels a real tile stream", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    cancelMock.mockClear();

    lastSink().onBatch(new Uint8Array([1]), true); // the untiled stream's own batch, over budget
    await Promise.resolve();

    expect(cancelMock).not.toHaveBeenCalled();
    expect(canvas.markTilePartial).not.toHaveBeenCalled();
  });
});

// Viewport-residency cut P4 (decisions 24(a)/(b)): `onResidencyStatusChange` drives the SAME
// `ResidencyStatusEvent`s `App.tsx`'s own `nextResidencyStatus` reduces -- these tests assert the
// events this session actually emits, at the actual call sites, not just the manager/canvas state
// those call sites read.
describe("startCandidateArmSession: onResidencyStatusChange (viewport-residency cut P4)", () => {
  // Sibling to `describe("startCandidateArmSession", ...)` above, not nested inside it -- vitest
  // hooks are NOT inherited across sibling describes, so this block needs its own copy of the exact
  // same per-test mock reset that block's own `beforeEach` performs (mirrored, not shared).
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // Architect re-verification, viewport-residency cut P6b, items 1-2 (the lift condition): before this
  // fix, this test asserted the WRONG behavior as intended -- a bootstrap batch, arriving BEFORE any
  // camera-change plan has ever run, used to emit `candidate-within-budget` ("Showing all N features in
  // view") over `lastCoveringTileKeys`'s own vacuously-empty initial value. The fix (`isFillComplete`'s
  // own `hasPlanned` sentinel) makes that emission impossible; this test now asserts the OPPOSITE.
  it("a bootstrap batch (before any camera-change plan has ever run) never emits candidate-within-budget -- the surviving sibling of Defect A", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 3 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    await session.reissueUnrestricted(null, null);
    onResidencyStatusChange.mockClear(); // drop reissueUnrestricted's own query-issued event(s)
    lastSink().onBatch(new Uint8Array([1]), true);

    // No plan has run yet (no `onViewportChanged` call ever happened) -- absence is the honest
    // status here, not a premature "all of it" claim over a merely row-limited bootstrap set.
    expect(onResidencyStatusChange).not.toHaveBeenCalled();
  });

  // The legitimate path the sentinel must NOT block: once a real camera-change plan has run and every
  // covering tile it planned is complete, candidate-within-budget fires exactly as before.
  it("candidate-within-budget fires once a real camera-change plan's own covering tiles are all complete", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 3 })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      onResidencyStatusChange.mockClear();
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      // Item B (residency-debt cut 1b): this scenario is exactly `settledState`'s own
      // `"settled-complete"` -- a real plan ran (`hasPlanned`), the debounce that fired it has already
      // resolved (`!pendingViewportChange`), and `manager.trackedTileCount === 0` -- so the event now
      // carries `settled: "complete"` too, never a second, competing signal.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 3,
        settled: "complete",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("an over-budget batch emits candidate-over-budget with viewportTotal: null -- no honest viewport total is ever known here", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({
        ...OK_INGEST,
        overBudget: true,
        fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
      })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 2_000_000, totalResidentFeatures: 900 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    await session.reissueUnrestricted(null, null);
    onResidencyStatusChange.mockClear();
    lastSink().onBatch(new Uint8Array([1]), true);

    expect(onResidencyStatusChange).toHaveBeenCalledWith({
      kind: "candidate-over-budget",
      residentFeatureCount: 900,
      viewportTotal: null,
    });
  });

  it("reissueUnrestricted (Apply/Clear, or the dataset's own first look) emits query-issued at the clear", async () => {
    const canvas = fakeCanvas();
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    await session.reissueUnrestricted(null, null);

    expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "query-issued" });
  });

  it("a pan/zoom (handleViewportChange, via onViewportChanged) re-emits the status even with no new batch arriving -- persists/refreshes across pans while over budget", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        // P5f complex-gate should-fix 1: `overBudget: true` here (not the prior `OK_INGEST` default)
        // -- this test's own name/intent is "persists ... while over budget", but before this fix
        // `manager.overBudget` was never genuinely set true anywhere in this test (a latent gap: it
        // only passed because the OLD `emitResidencyStatus` fired unconditionally regardless of
        // over-budget truth). Now that emission is gated on `manager.overBudget || isFillComplete()`,
        // this test must make the over-budget premise REAL for its own assertion to mean anything.
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        applyTileViewportContext: vi.fn(() => false), // still over budget after re-checking fit
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 2_000_000, totalResidentFeatures: 900 })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook(); // P5f should-fix 4: a real pan below needs a real, established frame
      expect(session.manager.overBudget).toBe(true);

      viewportQueryMock.mockClear();
      viewportQueryMock.mockImplementation(() => new Promise(() => {}));
      onResidencyStatusChange.mockClear();

      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      // Item B (residency-debt cut 1b): with resident vertices pinned at the hard ceiling itself
      // (well over the declared 0.9 headroom margin), every new covering-tile candidate this plan
      // considers is skipped by the headroom-gated over-budget exception BEFORE it is ever added to
      // `issued`/`queued` (`TileViewportStreamManager.onCameraChange`'s own `continue` in that loop) --
      // `manager.trackedTileCount` is genuinely `0` after this plan, so the settled predicate
      // (`hasPlanned && !pendingViewportChange && trackedTileCount === 0`) reads `true`, and since
      // `manager.overBudget` stays `true`, the classification is `"settled-partial"`, never
      // `"settled-complete"`.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 900,
        viewportTotal: null,
        settled: "partial",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  // P5f complex-gate should-fix 1: the bug this fixes -- a mid-fill (not-yet-complete, not-over-
  // budget) covering set must never emit "Showing all N features in view" -- N was not actually all.
  it("mid-fill, not over budget: emits NOTHING (absence, not a premature within-budget claim) while tiles are still queued/issuing/in-flight", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook(); // P5f should-fix 4: establishes the frame at the stream's own terminal
      expect(session.manager.gridFrame).not.toBeNull();

      // A real pan plans real tile queries -- never resolved here, so they stay tracked
      // ("issuing"/queued) for the rest of this test: the covering set is genuinely incomplete.
      viewportQueryMock.mockClear();
      viewportQueryMock.mockImplementation(() => new Promise(() => {}));
      onResidencyStatusChange.mockClear();

      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(session.manager.overBudget).toBe(false);
      expect(session.manager.trackedTileCount).toBeGreaterThan(0); // genuinely mid-fill
      expect(onResidencyStatusChange).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("onResidencyStatusChange is optional -- a batch never throws when it is omitted", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);

    expect(() => lastSink().onBatch(new Uint8Array([1]), true)).not.toThrow();
  });
});

// S5 (reviewer gate, residency-debt cut 1b): `emitResidencyStatus`'s own call site wiring of
// `fillActivity` (`residencyStatus.ts`) -- `fillActivity` itself is already unit-tested directly
// against its four pure inputs (`residencyStatus.test.ts`); this describes the SESSION-level wiring
// that supplies those inputs from real manager/canvas state, using the same fakes every other
// describe block in this file already does.
describe("emitResidencyStatus: the stalled field (S5, session-level wiring of fillActivity)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  it("over-budget with a queued backlog and no headroom emits stalled: true", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi
          .fn()
          .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }) // untiled bootstrap
          .mockReturnValue({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }), // every tile batch after that reports overBudget
        getResidentCounts: vi.fn(() => ({
          totalResidentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.9), // at the declared margin -- no headroom
          totalResidentFeatures: 5,
        })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      viewportQueryMock.mockReset();
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_tile_1" })
        .mockResolvedValueOnce({ stream: "sh_tile_2" })
        .mockResolvedValueOnce({ stream: "sh_tile_3" });
      viewportQueryMock.mockImplementation(() => new Promise(() => {})); // the rest stay genuinely queued
      // Covers the WHOLE small established frame -- 3 issued (the in-flight cap), the rest queued.
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(3);
      expect(session.manager.queuedCount).toBeGreaterThan(0);

      onResidencyStatusChange.mockClear();
      const tileSink = lastSink(); // one of the 3 issued tiles -- reports overBudget, self-cancels
      tileSink.onBatch(new Uint8Array([2]), true);
      await Promise.resolve(); // manager.cancelTile's own synchronous cancel path settles

      expect(session.manager.overBudget).toBe(true);
      expect(session.manager.queuedCount).toBeGreaterThan(0); // over-budget never drains the queue
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 5,
        viewportTotal: null,
        stalled: true,
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("over-budget with an empty queue emits the stalled field absent (never explicitly false)", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 2_000_000, totalResidentFeatures: 900 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
    await session.reissueUnrestricted(null, null);
    onResidencyStatusChange.mockClear();
    // The untiled bootstrap's own batch, over budget -- no tile was ever planned, so both
    // queuedCount and inFlightCount are genuinely 0.
    lastSink().onBatch(new Uint8Array([1]), true);

    expect(session.manager.queuedCount).toBe(0);
    expect(onResidencyStatusChange).toHaveBeenCalledWith({
      kind: "candidate-over-budget",
      residentFeatureCount: 900,
      viewportTotal: null,
    });
    const [event] = onResidencyStatusChange.mock.calls.at(-1)!;
    expect(event.stalled).toBeUndefined(); // absent, never an explicit `false`
  });
});

// Viewport-residency cut P4, item B: "assert (test) that under candidate arm no `.canvas-refusal`
// ceiling banner can render (the refusal event is never fired by candidate ingest -- P3w); make the
// impossibility a test, not an assumption." `.canvas-refusal` (App.tsx) renders ONLY from
// `canvasRefusal` state, which is set ONLY by `handleCanvasCeilingRefusal` (App.tsx), reached ONLY via
// `WorkingCanvas`'s `onCanvasRefusal` prop -- itself called ONLY from `WorkingCanvasHandle.pushBatch`'s
// own `ResidentVertexCeilingExceeded`/`PickCeilingExceeded` catch (`WorkingCanvas.tsx`), a method the
// candidate arm never calls (it calls `pushTileBatch` exclusively). `CandidateArmSessionDeps` (this
// module) never even DECLARES an `onCanvasRefusal`-shaped callback -- there is no wired path from here
// to `setCanvasRefusal` for App.tsx's candidate branch to have constructed in the first place, refusal
// or not. This suite proves the ingest side of that chain never throws/refuses even at the most
// extreme over-budget condition, the one case that WOULD have refused on the baseline arm.
describe("banner impossibility under the candidate arm (item B, P4)", () => {
  // See the sibling-describe note above -- this block's own mock reset, mirrored.
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  it("an over-budget batch never throws a ceiling-style refusal, and no onCanvasRefusal-shaped callback exists to reach even if it wanted to", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({
        ...OK_INGEST,
        overBudget: true,
        fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
      })),
    });
    // `CandidateArmSessionDeps` (this file's own interface) has exactly three fields:
    // `dataset`/`canvas`/`onResidencyStatusChange` -- no `onCanvasRefusal` field exists for this
    // object literal to populate even deliberately; TypeScript itself would refuse one.
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

    await expect(session.reissueUnrestricted(null, null)).resolves.toEqual({ kind: "issued", streamHandle: "sh_1" });
    expect(() => lastSink().onBatch(new Uint8Array([1]), true)).not.toThrow();
    expect(session.manager.overBudget).toBe(true);
  });
});

describe("countedIssuedTileKeys reset on reissueUnrestricted (P5f complex-gate should-fix 5)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
    recordResidencyStreamIssuedMock.mockReset();
    recordResidencyTileRequestedMock.mockReset();
    recordResidencyStreamEndedMock.mockReset();
    recordResidencyBatchArrivedMock.mockReset();
  });

  // Before this fix, `countedIssuedTileKeys` survived `reissueUnrestricted`'s own full clear
  // untouched -- a tile key counted "issued" in generation 1 stayed in that set forever, so the
  // SAME key issued again in generation 2 was silently treated as already-counted and skipped,
  // undercounting `streamsIssued`/`tilesRequested` for every generation after the first.
  it("a tile key issued in one generation is counted AGAIN when the same key is issued in a later generation", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Cleared here, AFTER the untiled first look's own (unconditional, undeduped)
      // `recordResidencyStreamIssued` call and BEFORE the pan -- so both generations below measure
      // the SAME thing: the pan's own tile issuance alone, apples to apples.
      recordResidencyStreamIssuedMock.mockClear();
      recordResidencyTileRequestedMock.mockClear();
      viewportQueryMock.mockImplementation(() => new Promise(() => {})); // never resolves -- planning only
      const bbox = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 };
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const firstGenerationCalls = recordResidencyStreamIssuedMock.mock.calls.length;
      expect(firstGenerationCalls).toBeGreaterThan(0); // at least one tile issued this pan

      // Apply/Clear -- a fresh generation. The SAME bbox, against the SAME (frozen) frame, covers
      // the SAME tile key(s) again.
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      recordResidencyStreamIssuedMock.mockClear();
      recordResidencyTileRequestedMock.mockClear();
      viewportQueryMock.mockImplementation(() => new Promise(() => {}));
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      // The fix: counted again, exactly like the first generation was -- never silently skipped.
      expect(recordResidencyStreamIssuedMock.mock.calls.length).toBe(firstGenerationCalls);
      expect(recordResidencyTileRequestedMock.mock.calls.length).toBe(firstGenerationCalls);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("applyScanEvent wiring (P5f complex-gate should-fix 3: the Cancel affordance under candidate)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // Before this fix, `App.tsx`'s candidate-arm branch never called `applyScanEvent` at all -- the
  // Cancel button's own visibility (`isScanInFlight(scanState)`) stayed permanently false-shaped for
  // a candidate-arm session's whole life, so Cancel was unreachable regardless of real work in flight.
  it("dispatches issued the moment the untiled stream starts, and reset once everything settles with no further work", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
    });
    const applyScanEvent = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, applyScanEvent, columns: null });

    await session.reissueUnrestricted(null, null);
    expect(applyScanEvent).toHaveBeenCalledWith(expect.objectContaining({ kind: "issued" }));

    applyScanEvent.mockClear();
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook(); // the untiled stream's own terminal -- no tile work was ever planned

    expect(applyScanEvent).toHaveBeenCalledWith({ kind: "reset" });
  });

  it("never throws when applyScanEvent is omitted", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    expect(() => {
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
    }).not.toThrow();
  });
});

// Item A (residency-debt cut 1b, decisions 32a/33b): the session-level seam Cancel now calls instead
// of `manager.stop()` -- stop filling, keep the current partial view, tiling resumes on the next
// camera change (a summary of 32a, not a quotation), the relief cancelling in-flight tile streams
// too (33b).
describe("relinquishFill (Item A, decisions 32a/33b: the scoped relief lever)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Establishes a real grid frame, then pans over a bbox wide enough to issue the full
   * `MAX_IN_FLIGHT_TILE_STREAMS` cap AND leave more queued -- returns the session and its
   * `applyScanEvent`/`onResidencyStatusChange` spies, with the untiled bootstrap's own dispatches
   * already cleared so every assertion below is about the PAN's own work and `relinquishFill`'s own
   * effect on it alone. */
  async function armSessionWithOutstandingTileWork(canvasOverrides: Partial<WorkingCanvasHandle> = {}, view = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 }) {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 3 })),
      ...canvasOverrides,
    });
    const applyScanEvent = vi.fn();
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, applyScanEvent, onResidencyStatusChange, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.gridFrame).not.toBeNull();

    applyScanEvent.mockClear();
    onResidencyStatusChange.mockClear();
    // `reissueUnrestricted` above (the dataset's own opening call) already invoked BOTH of these once,
    // as part of its own full clear -- cleared here so this helper's own callers only ever observe
    // calls `relinquishFill()` itself makes, never this setup's.
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();
    (canvas.clearTile as ReturnType<typeof vi.fn>).mockClear();
    viewportQueryMock.mockReset();
    viewportQueryMock
      .mockResolvedValueOnce({ stream: "sh_tile_1" })
      .mockResolvedValueOnce({ stream: "sh_tile_2" })
      .mockResolvedValueOnce({ stream: "sh_tile_3" });
    // Never resolves past the third -- the rest of the covering set stays genuinely queued.
    viewportQueryMock.mockImplementation(() => new Promise(() => {}));

    // Covers the WHOLE small established frame ("a bbox spanning a 3x2 block..." pattern this file's
    // sibling tests already rely on for the same degenerate `{xmin:0,ymin:0,xmax:0,ymax:0}` fitAnchor).
    session.onViewportChanged(view);
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

    expect(session.manager.inFlightCount).toBe(3);
    expect(session.manager.queuedCount).toBeGreaterThan(0);
    return { session, canvas, applyScanEvent, onResidencyStatusChange };
  }

  it("cancels every in-flight and queued tile, but never sets stopped, never resets the frame, and never clears residency wholesale", async () => {
    vi.useFakeTimers();
    try {
      const { session, canvas } = await armSessionWithOutstandingTileWork();
      const frameBefore = session.manager.gridFrame;
      const queuedBefore = session.manager.queuedCount;

      const summary = session.relinquishFill();

      expect(summary.cancelledInFlight).toHaveLength(3);
      expect(summary.droppedQueued).toHaveLength(queuedBefore);
      expect(session.manager.inFlightCount).toBe(0);
      expect(session.manager.queuedCount).toBe(0);
      expect(session.manager.gridFrame).toEqual(frameBefore); // BS8/32a: the frame is never re-derived
      expect(canvas.clearAllTiles).not.toHaveBeenCalled(); // never a wholesale clear (32a's whole point)
      expect(canvas.clearTile).not.toHaveBeenCalled();

      // BS1: the session itself is not stopped -- a fresh pan still plans real work afterward.
      //
      // S4 (reviewer gate, residency-debt cut 1b): asserts actual RE-ISSUANCE, not merely
      // `kind === "planned"` -- every tile the relief just dropped/cancelled is a genuinely NEW
      // candidate again (nothing tracked for any of them), so this round re-issues up to the
      // in-flight cap and queues the remainder, the same shape the original plan had -- "planned
      // something", never "planned nothing but wasn't stopped".
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      const outcome = session.manager.onCameraChange({ xmin: -10, ymin: -10, xmax: 10 + 1, ymax: 10 });
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect(outcome.issued).toHaveLength(3);
      expect(outcome.queued.length).toBeGreaterThan(0);

      // A later reissue (Apply/Clear, or a dataset close's own effect) still works -- `stop()` was
      // never called, `stopped` was never set at the session level either.
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_after" });
      const reissueOutcome = await session.reissueUnrestricted(null, null);
      expect(reissueOutcome).toEqual({ kind: "issued", streamHandle: "sh_after" });
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION (KA, the after-a-cancel form, section 4.3): `relinquishFill` marks the stopped tile partial in place of recording it in `tilesEndedShort`.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KA): AssertionError: expected "vi.fn()" to not be called at all, but actually been called 3 times Reverted after observing.
  // RECORDED MUTATION (KB, the after-a-cancel form, section 4.3): `relinquishFill` does neither: the statement is deleted.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KB): AssertionError: the plan asks for the stopped tiles and for no other: expected [] to deeply equal [ '0:0', '0:1', '0:2' ] Reverted after observing.
  it("keeps every relinquish-cancelled tile incomplete until a stream of it ends clean (32a's rider: a user-stopped fill never reads as complete), and puts no partial mark on the canvas", async () => {
    vi.useFakeTimers();
    try {
      const view = { xmin: -1, ymin: -1, xmax: -0.7, ymax: -0.7 }; // 3 by 3 tiles of the frame: a cover that is not truncated
      const { session, canvas } = await armSessionWithOutstandingTileWork({}, view);
      (canvas.isTileCompleteInCandidateSet as ReturnType<typeof vi.fn>).mockReturnValue(true);
      (canvas.markTilePartial as ReturnType<typeof vi.fn>).mockClear();

      const summary = session.relinquishFill();

      expect(canvas.markTilePartial).not.toHaveBeenCalled();
      const plan = vi.spyOn(session.manager, "onCameraChange");
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_tile_4" }).mockResolvedValueOnce({ stream: "sh_tile_5" }).mockResolvedValueOnce({ stream: "sh_tile_6" });
      session.onViewportChanged(view);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const outcome = plan.mock.results.at(-1)!.value as ReturnType<typeof session.manager.onCameraChange>;
      if (outcome.kind !== "planned") throw new Error("unreachable");
      expect([...outcome.issued, ...outcome.queued].sort(), "the plan asks for the stopped tiles and for no other").toEqual([...summary.cancelledInFlight].sort());
      for (const handle of ["sh_tile_4", "sh_tile_5", "sh_tile_6"]) {
        expect(session.isFillComplete(), `not complete before ${handle} has ended`).toBe(false);
        const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle)!;
        (call[0].sink as StreamSink).onTerminal({ kind: "Completed", detail: "" });
      }
      await flush();
      expect(session.isFillComplete(), "complete once every stopped tile has ended").toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it("re-syncs scan liveness to reset once nothing remains outstanding", async () => {
    vi.useFakeTimers();
    try {
      const { session, applyScanEvent } = await armSessionWithOutstandingTileWork();

      session.relinquishFill();

      expect(applyScanEvent).toHaveBeenCalledWith({ kind: "reset" });
    } finally {
      vi.useRealTimers();
    }
  });

  it("emits candidate-relinquished with the current resident feature count -- distinct from within/over-budget, never silent", async () => {
    vi.useFakeTimers();
    try {
      const { session, onResidencyStatusChange } = await armSessionWithOutstandingTileWork({
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 30, totalResidentFeatures: 7 })),
      });

      session.relinquishFill();

      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 7 });
      // Never ALSO the ordinary within/over-budget events for this same call -- one status, not two
      // competing ones.
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-within-budget" }));
    } finally {
      vi.useRealTimers();
    }
  });

  // M1 (reviewer gate, residency-debt cut 1b): the reviewer's own reachable repro -- Cancel clicked
  // while the untiled first-look/reissue stream is still delivering (the bootstrap, or an Apply/Clear
  // reissue) must NEVER claim "Filling stopped": that stream is out of this lever's scope entirely
  // (DECISIONS-PENDING.md entry 35), and it keeps landing batches after this call returns.
  it("relinquishFill while the untiled first-look/reissue stream is still running emits the HONEST untiledStreamStillRunning variant, never the plain 'Filling stopped' claim", async () => {
    const canvas = fakeCanvas({
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    // The dataset's own first look, deliberately left running -- no batch/terminal fired, so no grid
    // frame exists yet and no tile work could possibly be outstanding either (mirrors the reviewer's
    // own repro: Cancel clicked mid-bootstrap/mid-reissue, before the untiled stream's own terminal).
    await session.reissueUnrestricted(null, null);
    onResidencyStatusChange.mockClear();

    const summary = session.relinquishFill();

    // Piece 1 (entry 35, RULED): "no at bootstrap" -- the boundary condition made explicit, not just
    // implied by the resulting status: no grid frame exists yet, so this lever's own widened scope
    // (below) never applies here.
    expect(session.manager.gridFrame).toBeNull();
    expect(summary).toEqual({ cancelledInFlight: [], droppedQueued: [] }); // no tile work existed to touch
    expect(onResidencyStatusChange).toHaveBeenCalledWith({
      kind: "candidate-relinquished",
      residentFeatureCount: 1,
      untiledStreamStillRunning: true,
    });
    // The untiled stream itself was never cancelled by this lever -- it keeps delivering, proving the
    // status's own claim true, not merely asserted.
    expect(cancelMock).not.toHaveBeenCalled();
    expect(() => lastSink().onBatch(new Uint8Array([1]), true)).not.toThrow();
    expect(canvas.pushTileBatch).toHaveBeenCalledWith(INITIAL_TILE_KEY, "sh_1", 0, expect.any(Uint8Array), null);
  });

  it("returns the tile keys it actually touched, matching manager.relinquishOutstanding's own summary", async () => {
    vi.useFakeTimers();
    try {
      const { session } = await armSessionWithOutstandingTileWork();
      const managerSpy = vi.spyOn(session.manager, "relinquishOutstanding");

      const summary = session.relinquishFill();

      expect(managerSpy).toHaveBeenCalledTimes(1);
      expect(managerSpy).toHaveReturnedWith(summary);
    } finally {
      vi.useRealTimers();
    }
  });
});

// Piece 1 (residency-debt cut 1b, entry 35 -- RULED 2026-09-05: "accept as recommended -- yes with
// grid frame, no at bootstrap"). `relinquishFill`'s widened scope: it now ALSO cancels the untiled
// first-look/reissue stream, but only once `manager.gridFrame` already exists (an Apply/Clear reissue,
// never the bootstrap window covered by the sibling test just above).
describe("relinquishFill (Piece 1, entry 35 -- also cancels the untiled stream once a grid frame exists)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Establishes a real grid frame via the dataset's own bootstrap, then performs an Apply/Clear
   * reissue whose OWN untiled stream is deliberately left running -- `manager.gridFrame` persists
   * across the reissue (`establishGridFrame`'s own "no-op past the first call" contract; `clearAll`
   * never touches `this.frame` either), so this is exactly the window entry 35 rules IN scope. */
  async function armSessionWithGridFrameAndOpenReissue(canvasOverrides: Partial<WorkingCanvasHandle> = {}) {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 4 })),
      ...canvasOverrides,
    });
    const applyScanEvent = vi.fn();
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, applyScanEvent, onResidencyStatusChange, columns: null });

    await session.reissueUnrestricted(null, null); // gen1 bootstrap
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.gridFrame).not.toBeNull();

    viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_2" });
    await session.reissueUnrestricted(null, null); // gen2 (Apply/Clear) -- sh_2 deliberately left open
    expect(session.manager.gridFrame).not.toBeNull(); // persists across the reissue, never re-derived

    applyScanEvent.mockClear(); // drop gen1/gen2's own {kind:"issued"} dispatches
    onResidencyStatusChange.mockClear(); // drop gen1/gen2's own query-issued dispatches
    cancelMock.mockClear();
    return { session, canvas, applyScanEvent, onResidencyStatusChange };
  }

  it("cancels the untiled stream, clears untiledStreamHandle, and emits the ORDINARY relinquished variant (untiledStreamStillRunning computes false)", async () => {
    const { session, applyScanEvent, onResidencyStatusChange } = await armSessionWithGridFrameAndOpenReissue();

    const summary = session.relinquishFill();

    expect(cancelMock).toHaveBeenCalledWith("sh_2");
    expect(summary).toEqual({ cancelledInFlight: [], droppedQueued: [] }); // no TILE work existed to touch
    // The ORDINARY variant -- no `untiledStreamStillRunning` field at all (`toEqual` treats an absent
    // property and an explicit `undefined` as equivalent, the same idiom this file's own preceding
    // tests already rely on).
    expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 4 });
    expect(onResidencyStatusChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ untiledStreamStillRunning: expect.anything() })
    );
    // Liveness goes idle: no tile work, and now no untiled work either (`hasOutstandingWork()` false)
    // -- Cancel itself would hide (`isScanInFlight` reads false once `{kind:"reset"}` lands).
    expect(applyScanEvent).toHaveBeenCalledWith({ kind: "reset" });
    // S-3 (re-reviewer gate, residency-debt cut 1b): the THIRD distinguishable report class
    // (`relinquishFill`'s own doc comment above `logSessionEvent`, `candidateArmSession.ts`) -- named
    // and shaped, mirroring `tileViewportStreamManager.test.ts`'s own assertions for its two sibling
    // classes (`tile-stream-relinquish-cancelled`/`tile-stream-relinquish-dropped`).
    expect(logSessionEventMock).toHaveBeenCalledWith("untiled-stream-relinquish-cancelled", expect.stringContaining("sh_2"));
    expect(logSessionEventMock).toHaveBeenCalledWith("untiled-stream-relinquish-cancelled", expect.stringContaining(INITIAL_TILE_KEY));
  });

  it("a later batch on the cancelled untiled stream's own (stale) sink is discarded, never reaching pushTileBatch again", async () => {
    const { session, canvas } = await armSessionWithGridFrameAndOpenReissue();
    const staleSink = lastSink(); // sh_2's own sink, captured before the cancel
    (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mockClear();

    session.relinquishFill();
    staleSink.onBatch(new Uint8Array([9]), true);

    expect(canvas.pushTileBatch).not.toHaveBeenCalled();
  });

  // Piece 1/2(iii): the self-cancel-suppression discipline reused from `tileViewportStreamManager.ts`'s
  // own `selfCancelledHandles` -- the eventual, asynchronous terminal this cancel produces must never be
  // misreported as a genuine failure (logged or fed into the typed-partiality accounting).
  it("the eventual terminal for the cancelled untiled stream is never treated as a covering-tile failure -- isFillComplete() reads true once a fresh plan completes cleanly", async () => {
    const { session } = await armSessionWithGridFrameAndOpenReissue({
      isTileResidentInCandidateSet: vi.fn(() => true),
      isTileCompleteInCandidateSet: vi.fn(() => true),
    });
    const staleSink = lastSink(); // sh_2's own sink, captured before the cancel

    session.relinquishFill();
    logSessionEventMock.mockClear();
    // The real, asynchronous cancel acknowledgment, arriving later -- exactly the race this
    // suppression discipline exists for.
    expect(() => staleSink.onTerminal({ kind: "Cancelled", detail: "" })).not.toThrow();

    // S-3 (re-reviewer gate, residency-debt cut 1b): a SELF-cancelled untiled terminal produces NO
    // `candidate-untiled-terminal` line -- `onTerminal`'s own doc comment ("deliberately EXCLUDED from
    // both the log line and the accounting") stated as a positive assertion, not merely relied on.
    expect(logSessionEventMock).not.toHaveBeenCalledWith("candidate-untiled-terminal", expect.anything());

    // A fresh plan whose entire covering set is already complete -- if the cancelled untiled stream's
    // own terminal had been wrongly recorded as a covering-tile failure, `isFillComplete()` would read
    // `false` here despite nothing genuinely being incomplete.
    vi.useFakeTimers();
    try {
      viewportQueryMock.mockReset();
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(session.isFillComplete()).toBe(true);
  });
});

// M2 (reviewer gate, residency-debt cut 1b): the 32a rider ("a user-stopped fill never reads as
// complete") made structural. The finding's
// own exact repro -- a tile (B) carried in-flight across two plans is skipped entirely by
// `onCameraChange`'s own new-candidate loop (`tileViewportStreamManager.ts`'s
// `if (this.tileState.has(tileKey)) continue;`), so it lands in NONE of that plan's
// `issued`/`queued`/`alreadyResident`. Before the close-out fix piece's F1 (entry 44), this ALSO made
// it silently absent from `lastCoveringTileKeys` even though it is genuinely still covering -- if
// `relinquishFill` then cancelled exactly that tile, `manager.trackedTileCount` would reach 0 without
// `lastCoveringTileKeys` ever having named it, and `isFillComplete()` would iterate only the tile(s)
// it DOES know about, find them complete, and read the whole fill complete over a user-stopped one.
// **F1 note (entry 44's second finding, applied to this describe block's own repro on review): B is
// no longer silently absent from `covering2` below -- `TilePlanOutcome.covering` (F1) is the raw
// geometric set `tilesCoveringBbox` produced, which always names B regardless of what this round's
// own tracked-candidate bookkeeping did with it. This test's own guard (relinquish must never read
// complete over B) still holds -- and now holds for TWO independent reasons instead of one:
// `relinquishFill`'s own `hasPlanned = false` latch (the mechanism this test was originally written
// to pin), AND (since F1) `isFillComplete()`'s own per-tile loop, which can now see B directly. The
// test below is updated to assert the corrected `covering2` shape; every other assertion (relinquish
// non-completeness, re-earning completeness on a fresh plan) is unchanged.
describe("M2: isFillComplete never reads true over a tile skipped-as-tracked across two plans (structural latch via relinquishFill)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Finds the `StreamSink` `startStream` was called with for a SPECIFIC stream handle -- unlike this
   * file's own `lastSink()` (which only ever returns the MOST RECENT call), this repro needs to drive
   * two concurrently in-flight tile streams independently by their own handles. */
  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  it("plan1 issues A+B; A completes untrimmed; plan2 (same covering set) reads A alreadyResident and skips B as already-tracked; relinquish cancels B (trackedTileCount -> 0) -- isFillComplete stays false until a fresh plan runs, then completeness can be earned again", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 20, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Plan 1: a bbox covering exactly two tiles -- well under MAX_IN_FLIGHT_TILE_STREAMS (3), so
      // BOTH are issued directly (no queueing, keeping this repro's own bookkeeping traceable).
      viewportQueryMock.mockReset();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_a" }).mockResolvedValueOnce({ stream: "sh_b" });
      const bbox = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.875 };
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(2);

      const covering1 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(covering1).toHaveLength(2); // exactly A and B, both freshly issued this plan
      const [tileA, tileB] = covering1;

      // A completes untrimmed, reaching its own natural terminal -- `markTileComplete(A)` fires, and
      // the manager stops tracking A (removed from `tileState`/`inFlightStreams`).
      sinkForHandle("sh_a").onBatch(new Uint8Array([2]), true);
      sinkForHandle("sh_a").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileA)).toBe(true);
      expect(session.manager.trackedTileCount).toBe(1); // only B remains tracked

      // Plan 2: the SAME covering set. A is genuinely `alreadyResident` (complete); B is still
      // tracked ("in-flight") from plan 1 -- the manager's own new-candidate loop skips it entirely
      // (neither re-issued, re-queued, nor added to `alreadyResident`). F1 (entry 44): despite that,
      // `outcome.covering` (the raw geometric set) still names B -- see this describe block's own top
      // comment for the full account.
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      onResidencyStatusChange.mockClear();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      const covering2 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(covering2).toEqual(expect.arrayContaining([tileA, tileB])); // F1: B is named, never silently missing
      expect(covering2).toHaveLength(2);
      expect(session.manager.trackedTileCount).toBe(1); // B is still genuinely outstanding right now
      // Not settled yet (B still tracked) -- no premature claim at plan 2's own emission either.
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-within-budget" }));

      // Relinquish: cancels B (the ONE tile the manager still tracks) -- trackedTileCount reaches 0.
      // M2 (reviewer gate, close-out fix piece): post-F1 (see this describe block's own top comment),
      // `lastCoveringTileKeys` DOES still name B -- `covering2` above already asserts that. The guard
      // below (`isFillComplete()` staying `false`) now holds for two independent reasons: F1's own
      // geometric covering fix (`isFillComplete()`'s per-tile loop can see B directly), AND
      // `relinquishFill`'s own `hasPlanned = false` latch, belt-and-braces beside it.
      const summary = session.relinquishFill();
      expect(summary.cancelledInFlight).toEqual([tileB]);
      expect(session.manager.trackedTileCount).toBe(0);

      // THE FIX: isFillComplete() must stay false -- B was never proven complete, only silently
      // dropped from view by a planning-loop quirk, then cancelled by the user's own relief lever.
      expect(session.isFillComplete()).toBe(false);
      // And the only status this call emits is the honest relinquished one -- never the complete claim.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 2 });
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-within-budget" }));

      // Completeness can be earned again: a fresh plan re-requests B (no longer tracked, not yet
      // complete -- a genuinely new candidate), it completes untrimmed, and a FOLLOWING plan over the
      // same covering set reads the fill complete again, honestly.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_b2" });
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.isFillComplete()).toBe(false); // B is issuing/in-flight again -- genuinely mid-fill

      sinkForHandle("sh_b2").onBatch(new Uint8Array([3]), true);
      sinkForHandle("sh_b2").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileB)).toBe(true);

      onResidencyStatusChange.mockClear();
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(session.isFillComplete()).toBe(true);
      // Item B: completeness re-earned by a fresh plan, with no viewport change left pending -- settled
      // AND complete.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });
    } finally {
      vi.useRealTimers();
    }
  });
});

// B1 (re-reviewer gate, residency-debt cut 1b): the settling-moment sibling of M2's own repro just
// above -- the SAME "tile carried in-flight across two plans" shape (`tileViewportStreamManager.ts`'s
// own `if (this.tileState.has(tileKey)) continue;` keeps it out of that round's issued/queued/
// alreadyResident arrays; BEFORE the close-out fix piece's F1 that also kept it out of
// `lastCoveringTileKeys` -- post-F1 the geometric covering set names it, see this block's own
// corrected assertions below), reached here by a GENUINE terminal
// (`ProducerFailed`) rather than by `relinquishFill`'s own cancel. The re-reviewer's own trace:
// nothing marks anything partial, `trackedTileCount` hits 0, and S2's own
// `if (manager.trackedTileCount === 0) emitResidencyStatus();` (`onTerminal`, this module's manager
// construction) would emit `candidate-within-budget`/`settled: "complete"` over a viewport whose
// covering tile A never even finished -- the twice-convicted "Showing all N" class (BS6).
//
// Piece 2(ii) (residency-debt cut 1b, entry 36) REPLACES B1's own mechanism (a blunt, unconditional
// `hasPlanned = false` on any non-`Completed` terminal, which made this emit NOTHING) with typed
// partiality accounting -- the invariant this describe block's own name states ("never reads
// settled-complete") is unchanged and re-proven below; only the mechanism (and the test's own
// assertions of it) moved from silence to an honest `settled: "partial-failure"` emission.
describe("B1: a non-Completed terminal for a tile skipped-as-tracked across two plans never reads settled-complete (structural latch via manager.onTerminal)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Same helper as M2's own describe block above, redeclared per-describe-block per this file's own
   * existing convention (`tileViewportStreamManager.test.ts`'s identical pattern, this file's own
   * `sinkForHandle` at several other describe blocks). */
  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  it("plan1 issues A+B; B completes untrimmed; plan2 (same covering set) reads B alreadyResident and skips A as already-tracked; A then terminates ProducerFailed (trackedTileCount -> 0) -- NO candidate-within-budget emission, no settled field anywhere, isFillComplete() false; a fresh plan re-admits A, it completes -- settled-complete re-earned", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 20, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Plan 1: a bbox covering exactly two tiles -- both issued directly (well under
      // MAX_IN_FLIGHT_TILE_STREAMS), the same bbox/shape M2's own repro above uses.
      viewportQueryMock.mockReset();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_a" }).mockResolvedValueOnce({ stream: "sh_b" });
      const bbox = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.875 };
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(2);

      const covering1 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(covering1).toHaveLength(2); // exactly A and B, both freshly issued this plan
      const [tileA, tileB] = covering1;

      // B completes untrimmed, reaching its own natural terminal -- `markTileComplete(B)` fires, and
      // the manager stops tracking B (removed from `tileState`/`inFlightStreams`).
      sinkForHandle("sh_b").onBatch(new Uint8Array([2]), true);
      sinkForHandle("sh_b").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileB)).toBe(true);
      expect(session.manager.trackedTileCount).toBe(1); // only A remains tracked

      // Plan 2: the SAME covering set. B is genuinely `alreadyResident` (complete); A is still
      // tracked ("in-flight") from plan 1 -- the manager's own new-candidate loop skips it entirely
      // (neither re-issued, re-queued, nor added to `alreadyResident`). F1 (entry 44, close-out fix
      // piece): despite that, `outcome.covering` (the raw geometric set) still names A -- see M2's
      // own describe block above (this file) for the full account of what F1 changed here.
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      onResidencyStatusChange.mockClear();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      const covering2 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(covering2).toEqual(expect.arrayContaining([tileA, tileB])); // F1: A is named, never silently missing
      expect(covering2).toHaveLength(2);
      expect(session.manager.trackedTileCount).toBe(1); // A is still genuinely outstanding right now

      // THE TRACE: A terminates for real -- `ProducerFailed`, never a self-cancel (never routed
      // through `selfCancelledHandles`, `tileViewportStreamManager.ts`) -- reaching `manager.onTerminal`
      // genuinely, dropping `trackedTileCount` to 0. M2 (reviewer gate, close-out fix piece): post-F1
      // (see the covering2 comment just above), plan 2's own `lastCoveringTileKeys` DOES still name A
      // -- it is the typed partiality accounting below (`failedCoveringTerminals`, entry 36) that
      // keeps this from reading complete, not an absence from `lastCoveringTileKeys`.
      onResidencyStatusChange.mockClear();
      sinkForHandle("sh_a").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });
      expect(session.manager.trackedTileCount).toBe(0);

      // THE FIX, Piece 2(ii) (residency-debt cut 1b, entry 36) -- MECHANISM CHANGED, invariant kept.
      // B1's own ORIGINAL fix (`hasPlanned = false` on any non-`Completed` terminal) made this emit
      // NOTHING at all, the honest-but-silent "absence" reading. Entry 36 replaced that blunt latch with
      // typed accounting (`failedCoveringTerminals`, `isFillComplete()`'s own new check) -- `hasPlanned`
      // is no longer touched by a terminal, so `settledState`'s own structural `isSettled` check now
      // reads `true` here (nothing tracked, no pending re-plan, the untiled stream long since
      // terminated), and the typed failure record makes the classification `"settled-partial-failure"`
      // rather than silence: entry 36's own ruling, "silence and staleness never represent state." THE
      // BEHAVIORAL INVARIANT B1 proved is unchanged and re-asserted below: no "Showing all N" (never
      // `settled: "complete"`) after a failed carried-over terminal -- only the MECHANISM (a single,
      // honest, typed emission instead of total silence) differs.
      await flush();
      expect(onResidencyStatusChange).toHaveBeenCalledTimes(1);
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "partial-failure",
      });
      for (const call of onResidencyStatusChange.mock.calls) {
        const event = call[0] as { kind?: string; settled?: unknown };
        // The twice-convicted false claim B1 exists to prevent: never "complete", regardless of the
        // mechanism that got here.
        expect(event.settled).not.toBe("complete");
      }
      expect(session.isFillComplete()).toBe(false);

      // Completeness can be earned again: a fresh plan re-requests A (no longer tracked -- its failed
      // stream was removed from the manager's own tracking, so it is a genuinely new candidate again),
      // it completes untrimmed, and a FOLLOWING plan over the same covering set reads the fill
      // complete again, honestly -- the same re-earning shape M2's own repro proves for the
      // relinquish path.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_a2" });
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.isFillComplete()).toBe(false); // A is issuing/in-flight again -- genuinely mid-fill

      sinkForHandle("sh_a2").onBatch(new Uint8Array([3]), true);
      sinkForHandle("sh_a2").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileA)).toBe(true);

      onResidencyStatusChange.mockClear();
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(session.isFillComplete()).toBe(true);
      // Item B: completeness re-earned by a fresh plan, with no viewport change left pending -- settled
      // AND complete.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });
    } finally {
      vi.useRealTimers();
    }
  });
});

// Architect re-verification, viewport-residency cut P6b, item 2b: the two-terminal distinction --
// `INITIAL_TILE_KEY`'s own ingest must be marked durably partial by construction whenever the untiled
// first look's own terminal was actually the row limit (`UNTILED_FIRST_LOOK_ROW_LIMIT`), and left
// unmarked when the stream genuinely completed under it.
describe("INITIAL_TILE_KEY's own two-terminal bootstrap marking (P6b item 2b)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  it("marks INITIAL_TILE_KEY durably partial when the untiled first look delivered >= UNTILED_FIRST_LOOK_ROW_LIMIT rows -- the row limit, not a natural end, terminated it", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({
        ...OK_INGEST,
        rowsAdmitted: UNTILED_FIRST_LOOK_ROW_LIMIT,
        fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
      })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();

    expect(canvas.markTilePartial).toHaveBeenCalledWith(INITIAL_TILE_KEY);
  });

  it("leaves INITIAL_TILE_KEY unmarked when the untiled first look completed genuinely, under the limit", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({
        ...OK_INGEST,
        rowsAdmitted: 1, // well under UNTILED_FIRST_LOOK_ROW_LIMIT -- a genuinely small dataset
        fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
      })),
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();

    expect(canvas.markTilePartial).not.toHaveBeenCalled();
  });
});

// Architect re-verification, viewport-residency cut P6b, item 7: `hasHeadroom` tightened to a
// DECLARED margin (`HEADROOM_REFETCH_FRACTION = 0.9`) below `MAX_RESIDENT_VERTICES`, not merely
// "any room at all" under the hard ceiling -- proven here through the one seam that reads it,
// planning's own drain-stop exception (`TileViewportStreamManager.onCameraChange`'s own
// `headroomDespiteOverBudget`), by driving a real tile into an over-budget self-cancel and then
// re-planning while resident vertices sit on either side of the declared margin.
describe("hasHeadroom tightened to a declared 0.9 margin (P6b item 7)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // With this suite's own `{xmin:0,ymin:0,xmax:0,ymax:0}` fitAnchor (a degenerate, zero-span batch),
  // `deriveTileGridFrame` (`tileGrid.ts`) derives origin (-1,-1), `baseSpan` 2 (`MIN_ANCHOR_SPAN`'s
  // own `"metre"` entry, this suite's `crsUnit`, x `PAD_FACTOR`) -- at the default "medium" (16x16)
  // level, one cell is 2/16 = 0.125 wide. This bbox
  // covers EXACTLY the 2x2 = 4 cells starting at cell (0,0), a small, non-truncated covering set
  // (well under `MAX_QUEUED_TILES`) so the test's own tile bookkeeping stays exactly traceable.
  const SMALL_COVERING_BBOX = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.75 };

  /** Arms a session into a genuine `manager.overBudget === true` state (a real tile issued, then its
   * own batch reports overBudget, self-cancelling it) with `getResidentCounts` fixed at
   * `residentVertices` for the whole test -- returns `viewportQueryMock`, cleared right before the
   * SECOND (headroom-gated) camera-change plan, so the caller's own assertion measures only that
   * re-plan's own tile issuance. */
  async function armOverBudgetThenReplan(residentVertices: number): Promise<ReturnType<typeof vi.fn>> {
    const canvas = fakeCanvas({
      pushTileBatch: vi
        .fn()
        .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }) // the untiled bootstrap batch
        .mockReturnValue({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }), // the real tile's own batch
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: residentVertices, totalResidentFeatures: 1 })),
      applyTileViewportContext: vi.fn(() => false), // stays over budget after the re-check
    });
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_1" });
    session.onViewportChanged(SMALL_COVERING_BBOX); // plans the 4-tile covering set -- 3 issued, 1 queued
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    const tileSink = lastSink();
    tileSink.onBatch(new Uint8Array([2]), true); // one issued tile reports overBudget -- self-cancels, sets manager.overBudget
    await Promise.resolve();
    expect(session.manager.overBudget).toBe(true);

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_2" });
    session.onViewportChanged(SMALL_COVERING_BBOX); // re-plan, same covering set -- the cancelled tile is the ONE new candidate
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    return viewportQueryMock;
  }

  it("re-requests the partial tile when resident vertices sit below the 0.9 margin", async () => {
    vi.useFakeTimers();
    try {
      const q = await armOverBudgetThenReplan(Math.floor(MAX_RESIDENT_VERTICES * 0.9) - 1000);
      expect(q).toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("refuses to re-request once resident vertices reach the 0.9 margin, even though MAX_RESIDENT_VERTICES itself is not yet exceeded", async () => {
    vi.useFakeTimers();
    try {
      const q = await armOverBudgetThenReplan(Math.floor(MAX_RESIDENT_VERTICES * 0.9));
      expect(q).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  // Viewport-residency cut P6d (the code re-verification's own blocker, the sticky-partial exit).
  // Before this piece, `TileEntry.partial` (`tileResidentSet.ts`) cleared ONLY via evict-and-
  // re-ingest -- but a covering (current-viewport) tile is eviction-protected by absolute rule
  // (`TileResidentSet.evictTile`'s own top-of-function guard), so a trimmed, still-covered tile could
  // never reach that reset: trim -> partial -> headroom opens -> refetch admits every row -> `partial`
  // NEVER CLEARS -> permanently over-budget, `isFillComplete` false forever, the same tile's stream
  // re-issued every camera change and deduped to nothing. This test walks the full lifecycle the fix
  // (per-tile refetch-generation tracking, `candidateArmSession.ts`'s own `tileGenerationUntrimmed`)
  // closes: trim -> partial -> headroom -> refetch (untrimmed, `Completed`) -> complete, IN PLACE,
  // never evicted -- `isFillComplete` reads true again, and the next camera change over the SAME
  // covering set never re-issues the tile.
  it("the sticky-partial exit: trim -> partial -> headroom refetch (untrimmed, Completed) -> complete -> isFillComplete true -> no further re-issue", async () => {
    // A single-cell bbox, entirely inside cell (0,0) at this suite's own established grid (see this
    // describe block's own top doc comment: origin (-1,-1), baseSpan 2, 0.125-wide cells at the
    // default level) -- exactly ONE tile is ever in play, so every assertion below is traceable to
    // that one tile key without any covering-set bookkeeping of its own.
    const ONE_TILE_BBOX = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };

    // A minimal stand-in for `TileResidentSet`'s own completeness bookkeeping -- just enough to
    // observe the REAL production wiring under test (`candidateArmSession.ts`'s own per-tile
    // generation tracking, and its calls to `markTilePartial`/`markTileComplete`) actually drive a
    // tile from incomplete to complete, in place, rather than asserting on call arguments alone.
    const completeTileKeys = new Set<string>();
    const canvas = fakeCanvas({
      pushTileBatch: vi
        .fn()
        .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }) // untiled bootstrap
        .mockReturnValueOnce({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }) // trim
        .mockReturnValue({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }), // the refetch -- untrimmed
      // Headroom: comfortably below the declared 0.9 margin (`HEADROOM_REFETCH_FRACTION`) the whole way.
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 100, totalResidentFeatures: 1 })),
      isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
      isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
      markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.gridFrame).not.toBeNull();

    // 1) First plan: the tile is genuinely new -- issued.
    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_tile_1" });
    vi.useFakeTimers();
    try {
      session.onViewportChanged(ONE_TILE_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
    const tileSink1 = lastSink();

    // 2) Trim: the batch reports overBudget -- the manager self-cancels this tile's own stream and
    // marks it partial (kept, never blanked).
    cancelMock.mockClear();
    tileSink1.onBatch(new Uint8Array([2]), true);
    await Promise.resolve(); // the self-cancel's own synchronous path settles

    const [tileKey] = (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
    expect(cancelMock).toHaveBeenCalledWith("sh_tile_1");
    expect(canvas.markTilePartial).toHaveBeenCalledWith(tileKey);
    expect(completeTileKeys.has(tileKey)).toBe(false); // durably partial
    expect(session.manager.overBudget).toBe(true);

    // 3) Headroom: a later camera-change re-plans the SAME covering set. The tile reads
    // `isTileCompleteInCandidateSet === false` (still partial), so it is a fresh candidate again;
    // the over-budget drain-stop exception lets it through because resident vertices sit well under
    // the declared 0.9 margin -- a genuine refetch, a NEW stream handle.
    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_tile_2" });
    vi.useFakeTimers();
    try {
      session.onViewportChanged(ONE_TILE_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(viewportQueryMock).toHaveBeenCalledTimes(1); // exactly one refetch, the same one tile
    const tileSink2 = lastSink();

    // 4) Refetch: everything the tile's bbox holds arrives untrimmed this time, and the stream
    // reaches its own natural end -- the caller's own proof that this generation is genuinely whole.
    tileSink2.onBatch(new Uint8Array([3]), true);
    tileSink2.onTerminal({ kind: "Completed", detail: "" });

    expect(canvas.markTileComplete).toHaveBeenCalledWith(tileKey);
    expect(completeTileKeys.has(tileKey)).toBe(true); // complete again, IN PLACE -- never evicted

    // 5) No further re-issue: the next camera-change over the SAME covering set reads the tile as
    // already complete and does not reissue it -- and the status machine agrees the fill is now
    // genuinely complete (`isFillComplete()`'s own internal truth, observed via the event it gates).
    viewportQueryMock.mockClear();
    onResidencyStatusChange.mockClear();
    vi.useFakeTimers();
    try {
      session.onViewportChanged(ONE_TILE_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(viewportQueryMock).not.toHaveBeenCalled(); // no re-issue -- already complete
    // Item B: settled AND complete -- the covering set is genuinely whole, and no viewport change is
    // pending.
    expect(onResidencyStatusChange).toHaveBeenCalledWith({
      kind: "candidate-within-budget",
      residentFeatureCount: 1,
      settled: "complete",
    });
  });
});

// Item B (residency-debt cut 1b, RESIDENCY-DEBT-1B.md): the settled-partial signal's own session-level
// wiring (`emitResidencyStatus`'s own `settledState(...)` call, `candidateArmSession.ts`) -- the pure
// predicate itself is unit-tested directly against its four inputs in `residencyStatus.test.ts`; this
// describe block drives the REAL session+manager through the preregistration's own pre-committed
// scenarios using this file's existing test fakes, per this piece's own BUILD instructions.
describe("Item B: the settled-partial signal (RESIDENCY-DEBT-1B.md, BS5/BS6)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Finds the `StreamSink` `startStream` was called with for a SPECIFIC stream handle -- the same
   * helper the M2 describe block above already defines for its own two-concurrent-streams repro
   * (duplicated here rather than hoisted, to keep this describe block self-contained). */
  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  // The SAME small, deterministic 2x2 covering set (4 tiles) this file's own "hasHeadroom tightened..."
  // describe block already establishes against the SAME `{xmin:0,...}` bootstrap fitAnchor: origin
  // (-1,-1), baseSpan 2, 0.125-wide cells at the default "medium" level -- 3 of the 4 covering tiles
  // issue directly (`MAX_IN_FLIGHT_TILE_STREAMS`), the 4th queues.
  const SMALL_COVERING_BBOX = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.75 };

  // The preregistration's own pre-committed test case, paraphrased (not quoted) here: over-budget with
  // a durably-partial covering tile plus queued work is not settled; the Amendment-1 reopening chain
  // (a durably-partial, currently-untracked covering tile becomes a fresh candidate again and is
  // re-admitted through the headroom-gated exception) is STILL not settled while that tile is tracked
  // again; only once every covering tile has reached a terminal state does the session read settled,
  // classified settled-partial because the viewport is still over budget. Amendment 1's own vertex-
  // freeing eviction mechanism itself lives in canvas-side code (`tileResidentSet.ts`/
  // `WorkingCanvas.tsx`), out of this session-level test's own scope -- headroom is modeled as already
  // available throughout (a constant, comfortably-low `totalResidentVertices`), the same seam the
  // "hasHeadroom tightened..." describe block's own tests already exercise directly.
  it("the reopening case: not settled while over-budget with a partial covering tile + queued work; still not settled through the headroom-gated reopen; settled and classified settled-partial only once everything terminates", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 5 })),
        applyTileViewportContext: vi.fn(() => false), // stays over budget after every re-check, until noted otherwise
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

      // Bootstrap: establishes the frame. Untrimmed -- never affects `manager.overBudget`.
      const pushTileBatch = canvas.pushTileBatch as ReturnType<typeof vi.fn>;
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // bootstrap
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Plan 1: 4 covering tiles -- 3 issued (A, B, C), 1 queued (D).
      viewportQueryMock.mockReset();
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_a" })
        .mockResolvedValueOnce({ stream: "sh_b" })
        .mockResolvedValueOnce({ stream: "sh_c" });
      session.onViewportChanged(SMALL_COVERING_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(3);
      expect(session.manager.queuedCount).toBe(1);
      const covering1 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(covering1).toHaveLength(4);
      const [tileA] = covering1;

      // A's own batch trims (overBudget) -- self-cancels, marked durably partial, untracked.
      onResidencyStatusChange.mockClear();
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // A trims
      sinkForHandle("sh_a").onBatch(new Uint8Array([2]), true);
      await Promise.resolve(); // the self-cancel's own synchronous path settles
      expect(session.manager.overBudget).toBe(true);
      expect(completeTileKeys.has(tileA)).toBe(false);

      // CHECKPOINT 1 (the preregistration's own first clause): over-budget, a durably-partial covering
      // tile (A, now untracked), AND queued work (D) still outstanding -- `trackedTileCount > 0`, so
      // this is never settled: the emitted event carries no `settled` field at all (BS5: "never
      // declared while `trackedTileCount > 0` or a re-plan is pending").
      expect(session.manager.trackedTileCount).toBeGreaterThan(0); // B, C in flight; D still queued
      const afterTrim = onResidencyStatusChange.mock.calls.at(-1)![0] as { kind: string; settled?: unknown };
      expect(afterTrim.kind).toBe("candidate-over-budget");
      expect(afterTrim.settled).toBeUndefined();

      // The reopening case itself: A (untracked, durably partial) becomes a genuinely NEW candidate on
      // the next plan and is re-admitted through the headroom-gated exception (`onCameraChange`'s own
      // `headroomDespiteOverBudget`) while `overBudgetFlag` is STILL `true`.
      onResidencyStatusChange.mockClear();
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_a2" });
      session.onViewportChanged(SMALL_COVERING_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      // CHECKPOINT 2 (BS5's own Amendment-1 clause): the reopening exception re-admitted A while D is
      // STILL queued (draining stays refused while `overBudgetFlag` holds) -- `trackedTileCount` is
      // STILL `> 0` (B, C, A-reissued in flight; D queued): still never settled. No event recorded
      // during this reopening carries a `settled` field.
      expect(session.manager.trackedTileCount).toBeGreaterThan(0);
      expect(session.manager.queuedCount).toBeGreaterThan(0); // D untouched -- the queue never drains while over budget
      expect(onResidencyStatusChange.mock.calls.length).toBeGreaterThan(0);
      for (const call of onResidencyStatusChange.mock.calls) {
        expect((call[0] as { settled?: unknown }).settled).toBeUndefined();
      }

      // A's reissued stream, B, and C all complete cleanly (untrimmed, `Completed`) -- each becomes
      // resident/complete, removed from `manager.trackedTileCount`.
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // A's reopened batch, untrimmed
      sinkForHandle("sh_a2").onBatch(new Uint8Array([3]), true);
      sinkForHandle("sh_a2").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileA)).toBe(true);
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // B, untrimmed
      sinkForHandle("sh_b").onBatch(new Uint8Array([4]), true);
      sinkForHandle("sh_b").onTerminal({ kind: "Completed", detail: "" });
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // C, untrimmed
      sinkForHandle("sh_c").onBatch(new Uint8Array([5]), true);
      sinkForHandle("sh_c").onTerminal({ kind: "Completed", detail: "" });
      expect(session.manager.trackedTileCount).toBe(session.manager.queuedCount); // only D remains, still queued
      expect(session.manager.queuedCount).toBeGreaterThan(0);
      expect(session.manager.overBudget).toBe(true); // never cleared by ingest alone -- only a fit re-check clears it

      // A third plan finally reports fit (A, B, C are all `alreadyResident` now -- no new candidates) --
      // clears `overBudgetFlag`, which drains D into flight for the first time.
      (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mockReturnValueOnce(true);
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_d" });
      session.onViewportChanged(SMALL_COVERING_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.overBudget).toBe(false);
      expect(session.manager.trackedTileCount).toBe(1); // D now in flight -- still tracked, never settled here either

      // D's own batch ALSO reports overBudget (the terminal state: still cannot fit) -- self-cancels,
      // durably partial, untracked. `trackedTileCount` finally reaches 0.
      onResidencyStatusChange.mockClear();
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }); // D trims
      sinkForHandle("sh_d").onBatch(new Uint8Array([6]), true);
      await Promise.resolve();

      // CHECKPOINT 3 (the settled reading): everything has terminated (nothing tracked), no viewport
      // change is pending, a real plan has run -- settled, and classified settled-partial (BS6: the
      // viewport is still over budget -- no completeness claim over this partial set; `viewportTotal`
      // stays `null`).
      expect(session.manager.trackedTileCount).toBe(0);
      expect(session.manager.overBudget).toBe(true);
      await flush();
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 5,
        viewportTotal: null,
        settled: "partial",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  // BUILD test 2: the Amendment-1 clause, driven directly (not merely as a side effect of the larger
  // reopening test above) -- a settled reading is never taken from a state where the partial-covering
  // eviction exception could still fire (that exception only ever runs from WITHIN a live
  // `onCameraChange` admission, which requires the tile to be freshly tracked again --
  // `trackedTileCount > 0` -- before it can complete or trim again). Drives the manager directly
  // (no session/canvas involved) through exactly the reopening admission -- a tile freed by the
  // eviction exception becomes untracked, then a `hasHeadroom`-gated re-plan re-admits it while
  // `overBudgetFlag` still holds -- and asserts `manager.trackedTileCount > 0` throughout that whole
  // admission, the one fact `settledState` (`residencyStatus.ts`) excludes settled on unconditionally.
  it("the Amendment-1 reopening admission itself never reaches trackedTileCount === 0 while in flight", () => {
    const residency = { isTileResident: () => false, hasHeadroom: () => true };
    const onTileSuperseded = vi.fn();
    const manager = new TileViewportStreamManager({
      dataset: "ds_x",
      columns: null,
      residency,
      onBatch: vi.fn(),
      onTileSuperseded,
    });
    manager.establishGridFrame({ xmin: 0, ymin: 0, xmax: 0, ymax: 0 }, "metre");
    const bbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 }; // a single-tile bbox at this frame
    manager.setOverBudget(true, []);

    // The re-plan that performs the reopening admission: a genuinely new (untracked) candidate,
    // over budget, but headroom is available -- `headroomDespiteOverBudget` lets it through.
    const outcome = manager.onCameraChange(bbox, null);
    expect(outcome.kind).toBe("planned");
    if (outcome.kind !== "planned") throw new Error("unreachable");
    // The re-admitted tile is tracked (issuing/in-flight) the INSTANT this call returns -- synchronous,
    // never a later microtask -- which is exactly why `settledState` reading `trackedTileCount` at any
    // point during or immediately after this admission can never see `0` for this tile.
    expect(outcome.issued.length + outcome.queued.length).toBeGreaterThan(0);
    expect(manager.trackedTileCount).toBeGreaterThan(0);
  });

  // BUILD test 3, M1-corrected (reviewer gate, residency-debt cut 1b): `pendingViewportChange` gates
  // the settled-complete reading, even with `trackedTileCount === 0`. `manager.frame` is never reset by
  // `reissueUnrestricted` (its own interface doc, `candidateArmSession.ts:187-189`: "The tile grid
  // FRAME itself is never re-derived") or by `clearAll` (a plain code fact -- `clearAll`'s own doc
  // comment never mentions the frame at all; it simply never touches `this.frame`), so a SECOND generation's real
  // camera-change plan can run against the already-established frame BEFORE that generation's own
  // untiled first-look stream reaches its terminal -- the one production-reachable window where a batch
  // (on that still-open untiled stream, exempt from `manager.trackedTileCount` -- see
  // `ingestAndMaybeEstablishFrame`'s own budget-cancel doc comment and `issueUntiledQuery`'s own
  // `onBatch` doc comment) can trigger `emitResidencyStatus` while `trackedTileCount === 0` AND a
  // debounced re-plan is scheduled but has not yet run.
  //
  // **M1 (reviewer gate, residency-debt cut 1b): this test originally PINNED the false behavior it now
  // proves impossible.** Before M1, gen2's own real plan (below) asserted `settled: "complete"` while
  // `sh_2` (gen2's own untiled first-look/reissue stream) was still open, its own terminal deliberately
  // never fired -- exactly the false-claim class ("filling has stopped"/"Showing all N" while a stream
  // keeps delivering) Item A's own M1 finding convicted. Reworked here: every plan run while `sh_2` is
  // still open now asserts NOT-settled (no `settled` field, no `candidate-within-budget` dispatch at
  // all); only once `sh_2` reaches its own terminal (`completeUntiledLook()`, below) does a subsequent
  // plan honestly read settled again.
  it("a debounced-but-not-yet-run viewport change is never settled, even with trackedTileCount === 0; and NEITHER is a plan run while the untiled stream is still open (M1) -- settled again only once BOTH the debounce fires and the untiled stream reaches its own terminal", async () => {
    vi.useFakeTimers();
    try {
      // Every covering tile always reads resident/complete -- so any real plan's own covering set
      // lands entirely in `alreadyResident`, and `manager.trackedTileCount` is `0` the instant any
      // plan runs, regardless of the bbox.
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 9 })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      const bbox = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 };

      // Generation 1: bootstrap, then a real plan -- settled-complete, the ordinary case (gen1's own
      // untiled stream is completed via `completeUntiledLook()` below, so M1's own gate never applies
      // here).
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(onResidencyStatusChange).toHaveBeenCalledWith(
        expect.objectContaining({ kind: "candidate-within-budget", settled: "complete" })
      );

      // Generation 2 (Apply/Clear): a NEW untiled first-look stream starts (`sh_2`), deliberately left
      // OPEN (its own terminal is never fired here) -- `manager.frame` is untouched by `clearAll`, so a
      // real camera-change plan can still run against it before this generation's own untiled stream
      // ever reaches its own terminal.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);

      // Gen2's own real plan runs (against the already-established frame) -- M1: NOT settled here.
      // `sh_2` is still open, so the ordinary "Showing all N" claim would be false while it keeps
      // delivering batches into this same view (this event's own within-budget gate,
      // `settled !== "settled-complete"`, returns without dispatching anything at all -- "absence is
      // honest," this function's own pre-existing doc comment).
      onResidencyStatusChange.mockClear();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      // Nit (reviewer gate, residency-debt cut 1b): `not.toHaveBeenCalled()` alone already subsumes the
      // narrower `not.toHaveBeenCalledWith(objectContaining({kind:"candidate-within-budget"}))` this
      // used to also assert -- if the mock was never called AT ALL, it was trivially never called with
      // that shape either.
      expect(onResidencyStatusChange).not.toHaveBeenCalled();

      // A NEW viewport change is accepted for debouncing -- `pendingViewportChange` is now `true` --
      // but its debounce has NOT yet fired. DOUBLY not-settled now (`pendingViewportChange` AND M1's
      // own `untiledStreamRunning`, independently). All this line needs of the bbox is that it
      // DIFFER from `bbox` above; entry 60 (2026-09-08) is why it is now `bbox` SHIFTED rather than
      // `bbox` doubled to {-20..20}: against this scenario's own degenerate one-unit fit anchor, a
      // 40-unit viewport covers 320 x 320 = 102,400 cells, past `MAX_COVERING_TILES` -- the plan at
      // the end of this test would then be legitimately truncated, i.e. `settled: "partial"`, which
      // is a different fact from the one this test exists to pin. Same 20-unit span, different place.
      session.onViewportChanged({ xmin: -12, ymin: -12, xmax: 8, ymax: 8 });

      // Gen2's own untiled first-look stream, still open, delivers another batch -- WITHOUT the
      // ORIGINAL (pre-M1) fix, `isFillComplete()` alone (never considering `pendingViewportChange`)
      // would let this reach `candidate-within-budget` again, a claim the still-pending re-plan is
      // about to revise. With the fix, `settledState` reads `"not-settled"` here regardless (both
      // `pendingViewportChange` AND `untiledStreamRunning` force it), so this emits NOTHING.
      lastSink().onBatch(new Uint8Array([2]), true);
      expect(onResidencyStatusChange).not.toHaveBeenCalled(); // subsumes the narrower kind-shaped check too

      // M1: complete the untiled look now -- `sh_2` reaches its own terminal, clearing
      // `untiledStreamRunning`. A plan has run, so this terminal recomputes the status (the
      // stream-refusal piece S1, C-1's fix), but it emits nothing: `pendingViewportChange` is ALSO
      // still `true` at this exact instant (the debounce has not fired yet either), so it reads
      // not-settled. The already-scheduled debounce firing next is the first genuinely honest
      // opportunity to settle.
      completeUntiledLook();
      expect(onResidencyStatusChange).not.toHaveBeenCalled();

      // The debounce fires, the plan completes -- NOW genuinely settled: no re-plan pending, nothing
      // tracked, AND (M1) the untiled stream has also reached its own terminal.
      onResidencyStatusChange.mockClear();
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(onResidencyStatusChange).toHaveBeenCalledWith(
        expect.objectContaining({ kind: "candidate-within-budget", settled: "complete" })
      );
    } finally {
      vi.useRealTimers();
    }
  });

  // BUILD test 4: a relinquished fill is never settled -- `relinquishFill` resets `hasPlanned` to
  // `false` (Item A's own M2 latch), so the settled predicate's own `isSettled` check reads `false`
  // unconditionally the instant `candidate-relinquished` fires, and stays that way until a NEW
  // camera-change plan runs.
  it("relinquished is never settled: the status stays candidate-relinquished, never settled-partial, until a fresh plan re-earns completeness", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 20, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      // A single-tile bbox -- exactly one tile is ever in play.
      const bbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_tile_1" });
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(1);

      onResidencyStatusChange.mockClear();
      const summary = session.relinquishFill();
      expect(summary.cancelledInFlight).toHaveLength(1);
      expect(session.manager.trackedTileCount).toBe(0); // the ONLY tracked tile was just relinquished

      // The status stays candidate-relinquished -- never settled-partial, even though
      // `trackedTileCount === 0` right now (`relinquishFill`'s own `hasPlanned = false` latch is what
      // keeps this predicate honest here, not `trackedTileCount`).
      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 2 });
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-within-budget" }));
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-over-budget" }));

      // No NEW plan has run yet -- a further pan/zoom is what would be needed for completeness to be
      // earned again (verified below); nothing further to assert until then.

      // A fresh plan re-requests the relinquished tile (untracked, not whole by the session's record -- a genuinely new
      // candidate) and completes it untrimmed -- never settled-partial, and never emitted while
      // relinquished.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_tile_2" });
      onResidencyStatusChange.mockClear();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(1); // the relinquished tile, genuinely re-tracked
      const [tileKey] = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      sinkForHandle("sh_tile_2").onBatch(new Uint8Array([2]), true);

      // S2 (reviewer gate, residency-debt cut 1b): rework -- this used to require a FOLLOWING plan over
      // the same covering set to observe the settled-complete reading (the signal waited for the next
      // batch/camera-change to become visible). It no longer does: this tile's own terminal is the LAST
      // in-flight one (nothing else queued, no untiled stream running), so its own `onTerminal` callback
      // (this module's own manager construction, S2's "the settling moment itself" now-emits addition) fires
      // the settled-complete transition directly, with NO following plan anywhere in this test.
      onResidencyStatusChange.mockClear();
      sinkForHandle("sh_tile_2").onTerminal({ kind: "Completed", detail: "" });
      expect(completeTileKeys.has(tileKey)).toBe(true);
      await flush();
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  // BUILD test 5: stalled and settled are mutually exclusive, at the session level -- reusing this
  // file's own pre-existing "stalled" scenario (Item A) unmodified in shape, adding only the `settled`
  // assertion Item B introduces. `stalled` requires `queuedCount > 0`, which requires
  // `manager.trackedTileCount > 0`, which the settled predicate excludes by construction.
  it("stalled and settled never co-occur on the same event: the over-budget-with-a-frozen-queue scenario never carries a settled field", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi
          .fn()
          .mockReturnValueOnce({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }) // untiled bootstrap
          .mockReturnValue({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } }),
        getResidentCounts: vi.fn(() => ({
          totalResidentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.9), // at the declared margin -- no headroom
          totalResidentFeatures: 5,
        })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      viewportQueryMock.mockReset();
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_tile_1" })
        .mockResolvedValueOnce({ stream: "sh_tile_2" })
        .mockResolvedValueOnce({ stream: "sh_tile_3" });
      viewportQueryMock.mockImplementation(() => new Promise(() => {})); // the rest stay genuinely queued
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(3);
      expect(session.manager.queuedCount).toBeGreaterThan(0);

      onResidencyStatusChange.mockClear();
      const tileSink = lastSink();
      tileSink.onBatch(new Uint8Array([2]), true);
      await Promise.resolve();

      expect(session.manager.overBudget).toBe(true);
      expect(session.manager.queuedCount).toBeGreaterThan(0); // stalled precondition: a frozen, non-empty queue
      const [event] = onResidencyStatusChange.mock.calls.at(-1)! as [{ stalled?: unknown; settled?: unknown }];
      expect(event.stalled).toBe(true);
      expect(event.settled).toBeUndefined(); // never both -- queuedCount > 0 forces trackedTileCount > 0
    } finally {
      vi.useRealTimers();
    }
  });

  // M1 (reviewer gate, residency-debt cut 1b, "Item B input-list amendment"): the dedicated reachability
  // regression -- a gen-2 reissue leaves `manager.frame` established (`reissueUnrestricted`'s own
  // interface doc, `candidateArmSession.ts:187-189`: "The tile grid FRAME itself is never re-derived"
  // ... "only residency and the fit anchor reset" -- not `clearAll`'s own doc comment, which never
  // mentions the frame at all), so a real plan can run against it while the SAME generation's own
  // untiled first-look/reissue stream still delivers. Drives the OTHER admission path the M1-corrected
  // "debounced-but-not-yet-run" test above does not: over-budget with NO headroom skips a genuinely
  // new candidate ENTIRELY
  // (`TileViewportStreamManager.onCameraChange`'s own `continue`, never issued/queued), so
  // `trackedTileCount` reaches (stays) 0 without that tile ever being tracked in the first place --
  // `pendingViewportChange` plays no part here at all, isolating `untiledStreamRunning` as the ONLY
  // thing keeping this reading honest.
  it("M1: over-budget + no-headroom skip reaches trackedTileCount 0 while the untiled stream still delivers -- not settled, the suffix absent; settles honestly once the untiled stream reaches its own terminal", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        applyTileViewportContext: vi.fn(() => false), // stays over budget after every re-check
        getResidentCounts: vi.fn(() => ({
          totalResidentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.95), // above the declared 0.9 margin -- no headroom, ever
          totalResidentFeatures: 7,
        })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

      // Gen1: an ordinary bootstrap, its own untiled stream completed -- establishes the frame.
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Gen2 (Apply/Clear): a NEW untiled stream starts (`sh_2`), deliberately left OPEN throughout --
      // `manager.clearAll()` resets `manager.overBudget` to `false` (`clearAll`'s own doc comment:
      // "Also clears `overBudget`") and never touches `manager.frame`; `reissueUnrestricted` itself
      // (this session's own code, not `clearAll`) separately resets its own `hasPlanned` to `false`
      // right alongside that call.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);

      // `sh_2` (the untiled stream) delivers a batch that reports `overBudget` -- `manager.overBudget`
      // becomes `true` even though this is the UNTILED stream's own batch (never self-cancelled --
      // `ingestAndMaybeEstablishFrame`'s own `tileKey !== INITIAL_TILE_KEY` guard on the self-cancel
      // branch, `candidateArmSession.ts`), so `sh_2` itself stays open.
      const pushTileBatch = canvas.pushTileBatch as ReturnType<typeof vi.fn>;
      pushTileBatch.mockReturnValueOnce({ ...OK_INGEST, overBudget: true, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } });
      lastSink().onBatch(new Uint8Array([2]), true);
      expect(session.manager.overBudget).toBe(true);

      // Plan against the established frame (a genuinely new, never-before-resident tile) WHILE `sh_2`
      // still delivers -- over-budget + no headroom skips this candidate ENTIRELY (never issued, never
      // queued): `trackedTileCount` reaches (stays) 0 without this tile ever being tracked at all.
      const oneTileBbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };
      onResidencyStatusChange.mockClear();
      viewportQueryMock.mockClear();
      session.onViewportChanged(oneTileBbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.trackedTileCount).toBe(0);
      expect(viewportQueryMock).not.toHaveBeenCalled(); // skipped, never even issued a ticket

      // M1's own reachability finding: WITHOUT `untiledStreamRunning`, `settledState`'s own
      // `isSettled = hasPlanned && !pendingViewportChange && trackedTileCount === 0` reads `true` here
      // (all three hold), classifying `settled-partial` even though `sh_2` keeps delivering into this
      // SAME view -- the exact false-claim class Item A's own M1 finding convicted. WITH the fix, the
      // emitted event carries NO `settled` field at all, and (by construction, `residencyStatusText`'s
      // own mapping) never appends the settled-partial suffix either.
      expect(onResidencyStatusChange).toHaveBeenCalledTimes(1);
      const [event] = onResidencyStatusChange.mock.calls[0] as [ResidencyStatus];
      expect(event.kind).toBe("candidate-over-budget");
      expect((event as { settled?: unknown }).settled).toBeUndefined();
      expect(residencyStatusText(event)).not.toContain("Filling has stopped for this view");

      // M1: complete the untiled look now -- `sh_2` reaches its own terminal, clearing
      // `untiledStreamRunning`. A plan has run, so this terminal now emits by itself (the stream-refusal
      // piece S1, C-1's fix: the untiled sink's `onTerminal` recomputes the status after a plan, whatever
      // the terminal's kind) -- one NEW call, carrying the settled status the last step also expects.
      completeUntiledLook();
      expect(onResidencyStatusChange).toHaveBeenCalledTimes(2);
      await flush();
      expect(onResidencyStatusChange).toHaveBeenLastCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 7,
        viewportTotal: null,
        settled: "partial",
      });

      // The next emission (another plan; the SAME candidate is still skipped, still over budget) now
      // settles honestly, classified settled-partial -- never a completeness/total claim over this
      // partial set (BS6: `viewportTotal` stays `null`).
      onResidencyStatusChange.mockClear();
      session.onViewportChanged(oneTileBbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 7,
        viewportTotal: null,
        settled: "partial",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  // S4 (reviewer gate, residency-debt cut 1b): `cancelPendingViewportChange` must genuinely clear
  // `pendingViewportChange`, not merely cancel the debounce timer -- dropping that clear from the
  // wrapper (`cancelViewportDebounce`, `candidateArmSession.ts`) would leave the flag stuck `true`
  // forever (nothing else ever clears it once the debounce that would have is cancelled), so every
  // later settled reading would silently, permanently read not-settled. The probe below deliberately
  // does NOT use a second `onViewportChanged`/debounce firing to observe the result -- `handleViewportChange`
  // clears `pendingViewportChange` itself, unconditionally, as its own first line, so a second debounced
  // plan would pass even if `cancelPendingViewportChange` were a complete no-op, never distinguishing a
  // working wrapper from a broken one. Instead it uses a TILE batch/terminal -- `ingestAndMaybeEstablishFrame`'s
  // own trailing `emitResidencyStatus()` call and `onTerminal`'s own new one (S2) -- an ingest path that
  // never touches `pendingViewportChange` at all, so ONLY `cancelPendingViewportChange`'s own clear can
  // make the settled reading return here.
  it("cancelPendingViewportChange genuinely clears pendingViewportChange -- a subsequent ingest event (never handleViewportChange, which would clear it regardless) sees the settled reading return", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      // The untiled stream reaches its OWN terminal here, and never again in this test --
      // `untiledStreamRunning` (M1) stays `false` throughout what follows, so the ONLY variable this
      // test exercises is `pendingViewportChange`, never conflated with M1's own independent gate.
      completeUntiledLook();

      // A single-tile bbox, deliberately left UNRESOLVED past its own first plan -- still genuinely
      // "in flight" when this test needs a second, independent ingest event later.
      const bbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_tile_1" });
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.manager.inFlightCount).toBe(1);

      // A SECOND pan is accepted for debouncing (`pendingViewportChange` -> `true`) but cancelled
      // immediately instead of ever firing -- exactly the Apply/Clear `cancelPendingDebounce` seam this
      // method exists for (`CandidateArmSession.cancelPendingViewportChange`'s own doc comment).
      session.onViewportChanged({ xmin: -20, ymin: -20, xmax: 20, ymax: 20 });
      session.cancelPendingViewportChange();

      // The probe: the still-in-flight tile's own batch arrives and completes it --
      // `ingestAndMaybeEstablishFrame`'s own trailing call, then `onTerminal`'s own new one (S2) --
      // NEVER `handleViewportChange`. If `cancelPendingViewportChange` had dropped its own clear, this
      // assertion would fail: `settledState` would still read `"not-settled"` (`pendingViewportChange`
      // stuck `true`), and `emitResidencyStatus`'s within-budget branch would emit nothing at all.
      onResidencyStatusChange.mockClear();
      sinkForHandle("sh_tile_1").onBatch(new Uint8Array([2]), true);
      sinkForHandle("sh_tile_1").onTerminal({ kind: "Completed", detail: "" });
      await flush();
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });
    } finally {
      vi.useRealTimers();
    }
  });
});

// Close-out fix piece F1 + F2 (RESIDENCY-DEBT-1B.md's own "Close-out fix piece" section, entries
// 43/44, 2026-09-06). Pre-committed unit tests 2, 5, 6. All three share the SAME minimal repro: a
// single covering tile ("A") is issued, trimmed to the budget boundary (durably partial -- the fake
// canvas's default `isTileCompleteInCandidateSet` already reads `false` for it, so it never needs to
// be marked complete for these tests to hold), and self-cancelled for budget reasons -- the manager's
// own `overBudgetFlag` stays `true` and `hasHeadroom()` reads `false` (residency near
// `MAX_RESIDENT_VERTICES`). A SECOND plan over the SAME bbox then finds "A" untracked and a
// genuinely new candidate, but the manager's own drain-stop check drops it entirely (never issued,
// never queued, never `alreadyResident`) -- mirrors this file's own pre-existing "M1: over-budget +
// no-headroom skip" test above, but WITHOUT overriding `applyTileViewportContext` (left at the fake
// canvas's own default, `() => true`): this round's own re-check reads `fits === true`, clearing
// `manager.overBudgetFlag` for THIS round's own emission -- exactly the state entry 44's second
// finding names ("`fits` can read true, and 'Showing all N' could render over a never-requested
// tile").
// E-1's fix: tests 2 and 6 now force `false` at round 2, and test 5 has moved to the describe appended after this block.
describe("F1 close-out (entry 44's second finding) + F2 close-out (entry 43): a headroom-dropped, durably-partial covering tile", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  /** Bootstraps the session, then arms `manager.overBudgetFlag = true` with no headroom via a
   * genuine trimmed-batch report on "A" -- the SAME setup every test below starts from. Returns the
   * bbox (so each test can re-plan over the identical covering set) and "A"'s own real tile key
   * (read from round 1's own `applyTileViewportContext` call, never assumed). */
  async function bootstrapAndArmOverBudget(canvas: WorkingCanvasHandle, onResidencyStatusChange: (event: ResidencyStatusEvent) => void) {
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.gridFrame).not.toBeNull();

    viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_tile_1" });
    const bbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 }; // a single-tile bbox -- "A" only
    session.onViewportChanged(bbox);
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    const round1Covering = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
    expect(round1Covering).toHaveLength(1);
    const [tileA] = round1Covering;

    (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mockReturnValueOnce({
      ...OK_INGEST,
      overBudget: true,
      fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
    });
    sinkForHandle("sh_tile_1").onBatch(new Uint8Array([2]), true);
    expect(session.manager.overBudget).toBe(true);
    expect(session.manager.trackedTileCount).toBe(0); // "A" self-cancelled for budget reasons

    return { session, bbox, tileA };
  }

  function makeCanvasNearCeiling(): WorkingCanvasHandle {
    return fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({
        totalResidentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.95), // above the 0.9 margin -- no headroom
        totalResidentFeatures: 7,
      })),
      // `applyTileViewportContext` deliberately left at `fakeCanvas`'s own default (`() => true`) --
      // see this describe block's own top comment for why that is the point of this repro.
      // E-1's fix: tests 2 and 6 now force `false` at round 2, and test 5 has moved to the describe below.
    });
  }

  // Pre-committed unit test 2 -- THE ENTRY-44 PIN.
  // RECORDED MUTATION M5: in `handleViewportChange`, revert F1: `const covering = outcome.covering;` becomes `const covering = [...outcome.issued, ...outcome.queued, ...outcome.alreadyResident];`.
  // OBSERVED AT fc3368beb388f2c33d2ffc8f4fad854f60a03642: AssertionError: expected [] to include '0:0'. Reverted after observing.
  it("test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked", async () => {
    vi.useFakeTimers();
    try {
      const canvas = makeCanvasNearCeiling();
      const onResidencyStatusChange = vi.fn();
      const { session, bbox, tileA } = await bootstrapAndArmOverBudget(canvas, onResidencyStatusChange);

      // Round 2, same bbox: "A" is untracked (self-cancelled above) and durably partial
      // (`isTileCompleteInCandidateSet` reads `false` by default) -- a genuinely new candidate, but
      // dropped entirely by the manager's own over-budget/no-headroom drain-stop check (never issued,
      // never queued, never alreadyResident).
      // E-1's fix: the default `true` modelled a fit the real canvas does not report while "A", trimmed and resident, is in the view
      // (`anyPartialInView`); with `true` the fix re-plans and issues "A", which is E-1's property, not this test's pin.
      (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mockReturnValueOnce(false);
      viewportQueryMock.mockClear();
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(viewportQueryMock).not.toHaveBeenCalled(); // "A" skipped, never even issued a ticket
      expect(session.manager.trackedTileCount).toBe(0);

      // THE PIN: F1's widened covering set -- "A" (`tileA`, the SAME real tile key round 1 issued) is
      // still named, even though it is in none of issued/queued/alreadyResident this round (cf.
      // `:1169`'s own idiom).
      const coveringPassed = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(coveringPassed).toContain(tileA);
    } finally {
      vi.useRealTimers();
    }
  });

  // Pre-committed unit test 6 -- the second finding's own pin.
  // RECORDED MUTATION M4: in `emitResidencyStatus`'s over-budget branch, delete `settled === "settled-partial" ||` from the `settled` field.
  // OBSERVED AT fc3368beb388f2c33d2ffc8f4fad854f60a03642: AssertionError: expected "vi.fn()" to be called with arguments: [ { …(4) } ]. Reverted after observing.
  it("test 6: a headroom-dropped in-viewport partial never yields settled: \"complete\" (the second finding's pin)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = makeCanvasNearCeiling();
      const onResidencyStatusChange = vi.fn();
      const { session, bbox } = await bootstrapAndArmOverBudget(canvas, onResidencyStatusChange);

      onResidencyStatusChange.mockClear();
      // E-1's fix: the same faithful check as test 2 -- the real canvas reads `false` while "A", trimmed and resident, is in the view.
      (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mockReturnValueOnce(false);
      session.onViewportChanged(bbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      // Round 2 runs under the over-budget flag: `applyTileViewportContext` is stubbed `false` once, so
      // `handleViewportChange`'s `manager.setOverBudget(!fits, ...)` keeps `manager.overBudget` true and
      // E-1's re-plan (`plannedUnderFlag && fits`) does not run; "A" is dropped in `onCameraChange`'s
      // candidate loop for lack of headroom, and nothing is tracked. `isFillComplete()` returns `false`
      // at its `manager.overBudget` check, before its loop over `lastCoveringTileKeys`, so `settledState`
      // reads `"settled-partial"` and `emitResidencyStatus`'s over-budget branch sends `settled: "partial"`.
      // The test asserts that no event carries `settled: "complete"` and that `candidate-over-budget`
      // arrives with `settled: "partial"`. Its recorded mutation is M4, in the comment above this test.
      // It does not pin F1 (`outcome.covering`): "test 2: the array passed to applyTileViewportContext CONTAINS a covering tile that is durably partial and untracked" does, and M5 is recorded there.
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ settled: "complete" }));
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-over-budget",
        residentFeatureCount: 7,
        viewportTotal: null,
        settled: "partial",
      });
    } finally {
      vi.useRealTimers();
    }
  });
});

// Test 5 of the F1 close-out block above, moved here by E-1's fix: its premise state (within budget, settled, a headroom-dropped
// covering tile) was reached only through E-1's order, which the fix removes. F2's branch stays reachable by truncation, the
// cause walkthrough L5 names.
describe("F2 close-out (entry 43): a settled, within-budget fill over a truncated covering set", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // Pre-committed unit test 5.
  // RECORDED MUTATION M2: delete the `if (settled === "settled-partial") { ... }` block on `emitResidencyStatus`'s within-budget path.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times (the same run also failed SR-A1, SR-A2, SR-A3, SR-A4, SR-A-control and SR-A-apply-refused of the refusal file). Reverted after observing.
  it("test 5: within budget, settled, incomplete (truncated covering set), no failure -- EXACTLY ONE candidate-within-budget event, settled: \"partial\", never \"complete\", never silence", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 7 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
        markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null, tileGridLevel: "fine" });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      let minted = 0;
      viewportQueryMock.mockReset().mockImplementation(() => Promise.resolve({ stream: `sh_t${++minted}` }));
      session.onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const cover = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      expect(cover.length, "the cover passes the plan's capacity").toBeGreaterThan(MAX_IN_FLIGHT_TILE_STREAMS + MAX_QUEUED_TILES);

      // Every started tile stream delivers one batch and a Completed terminal; the status is cleared before the last one.
      const driven = new Set<string>();
      for (let round = 0; round < 2000 && session.manager.trackedTileCount > 0; round++) {
        for (const call of startStreamMock.mock.calls) {
          const handle = call[0].ticketHandle as string;
          if (!handle.startsWith("sh_t") || driven.has(handle)) continue;
          driven.add(handle);
          call[0].sink.onBatch(new Uint8Array([2]), true);
          if (session.manager.trackedTileCount === 1) onResidencyStatusChange.mockClear();
          call[0].sink.onTerminal({ kind: "Completed", detail: "" });
        }
        await vi.advanceTimersByTimeAsync(0);
      }
      expect(session.manager.trackedTileCount).toBe(0);
      expect(session.manager.overBudget).toBe(false);

      // THE FIX (F2): exactly one event, the within-budget kind, settled: "partial" -- never silent,
      // never "complete".
      expect(onResidencyStatusChange).toHaveBeenCalledTimes(1);
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 7,
        settled: "partial",
      });
    } finally {
      vi.useRealTimers();
    }
  });
});

// Residency-debt cut 1b sub-amendment (entry 48 (a), 2026-09-07), THIRD (and final) attempt. S3
// (reviewer gate, fix batch): the human's own RULED words, verbatim (DECISIONS-PENDING.md, main
// checkout, entry 48's RULED paragraph): *"protect the untiled first look while its extent
// intersects the viewport"*. Two channels, deliberately pinned separately: channel 1 (protection) is
// `handleViewportChange`'s own `extraProtectedKeys` computation (`FIRST_LOOK_PROTECTED_KEYS` iff
// `firstLookRunningExtent` -- the LIVE running union of every batch actually ADMITTED under
// `INITIAL_TILE_KEY`, third-attempt design -- intersects the plan's bbox); channel 2 (never
// completeness, never fits) is `covering`/`lastCoveringTileKeys` staying geometric-only regardless.
//
// THIRD attempt's own authorization (DECISIONS-PENDING entry 48, 2026-09-07, the human verbatim,
// condition (2)): "The gate must include the two tests the prior gates lacked: a tile batch landing
// between rounds with the pan-away release asserted (M1's blind spot), and the operator-Cancel
// self-cancel repro plus the generation-2/reissue window (M2's)." T-A and T-B/T-C below are exactly
// those two.
describe("entry 48 (a): the untiled first look is eviction-protected while in view", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** Finds the `StreamSink` `startStream` was called with for a SPECIFIC stream handle -- T-B/T-C
   * need to drive the untiled stream's own sink independently of whatever real tile stream a plan
   * most recently minted (`lastSink()` only ever returns the MOST RECENT call). Mirrors this file's
   * own identical helper at several other describe blocks. */
  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  /** The first look's own admitted extent every session in this describe block bootstraps to --
   * `batchExtent` is what `ingestAndMaybeEstablishFrame`'s own `tileKey === INITIAL_TILE_KEY` branch
   * unions into `firstLookRunningExtent` (third-attempt design); `fitAnchor` is set alongside purely
   * so `latestUnionedExtent`/`establishFrameFromExtent` still anchor the grid frame, exactly as
   * before this piece -- the two fields are deliberately independent from here on. */
  const FIRST_LOOK_EXTENT = { xmin: 0, ymin: 0, xmax: 10, ymax: 10 };

  /** A GRID tile batch's own extent, deliberately far from `FIRST_LOOK_EXTENT` and placed to match
   * a later round's own far-away bbox in the tests below -- the sensitizing ingredient that attacks
   * exactly M1's own blind spot (a real tile batch landing between two plans must never widen
   * protection). By construction (design item 2) a real tile batch can never reach
   * `firstLookRunningExtent` at all -- it is only ever unioned inside the `INITIAL_TILE_KEY` branch --
   * so this extent exists purely to prove that absence, not to probe a live risk of tainting. */
  const FAR_TILE_EXTENT = { xmin: 1000, ymin: 1000, xmax: 1000.1, ymax: 1000.1 };

  // T-A -- the human's FIRST named test condition (M1's blind spot): pan-away release survives a
  // GRID tile batch landing between rounds. Round 1's bbox intersects the first look's own admitted
  // extent (E1) -> protected; covering never contains it (channel 2). A REAL tile stream then
  // delivers its own batch (tile-keyed, never `INITIAL_TILE_KEY`) with an extent (E2) disjoint from
  // E1. Round 2's bbox sits at E2, away from E1 -> must NOT be protected: `firstLookRunningExtent`
  // only ever unions batches admitted under `INITIAL_TILE_KEY` (E2 can never reach it by
  // construction), so it still equals E1 alone, and E1 does not intersect round 2's own bbox.
  //
  // Observed failure against a predicate reading `latestUnionedExtent` instead (verified by
  // temporarily editing `handleViewportChange`'s own `extraProtectedKeys` line to read
  // `latestUnionedExtent` in place of `firstLookRunningExtent`, running this ONE test, then
  // reverting): round 2's own assertion --
  // `expect(protectedKeys2?.has(INITIAL_TILE_KEY) ?? false).toBe(false)` -- FAILED with
  // `expected true to be false`, because `latestUnionedExtent` had already been folded to include
  // E2 (the round-1 tile batch's own far-away extent) by the time round 2 planned, so the
  // intersection test against round 2's own bbox (which sits AT E2) read `true` and never released
  // the first look.
  it("T-A: pan-away release survives a GRID tile batch landing between rounds (M1's blind spot)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn((tileKey: string) =>
          tileKey === INITIAL_TILE_KEY
            ? { ...OK_INGEST, fitAnchor: FIRST_LOOK_EXTENT, batchExtent: FIRST_LOOK_EXTENT }
            : { ...OK_INGEST, fitAnchor: FAR_TILE_EXTENT, batchExtent: FAR_TILE_EXTENT }
        ),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_1" });
      // Round 1: a single-tile bbox that overlaps the first look's own extent (interior overlap:
      // [6,6.1] x [6,6.1] sits inside [0,10] x [0,10]).
      session.onViewportChanged({ xmin: 6, ymin: 6, xmax: 6.1, ymax: 6.1 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const call1 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      // `call1[0]`/`call2[0]` below are the exact `covering` array `handleViewportChange` also
      // assigns into `lastCoveringTileKeys` one statement earlier -- there is no exported seam onto
      // `lastCoveringTileKeys` itself, so asserting on this argument IS asserting on it faithfully.
      const covering1 = call1[0] as string[];
      const protectedKeys1 = call1[2] as ReadonlySet<string> | undefined;
      expect(covering1).not.toContain(INITIAL_TILE_KEY); // channel 2: never in the covering array
      expect(protectedKeys1?.has(INITIAL_TILE_KEY)).toBe(true); // channel 1: protected while in view

      // A GRID tile batch lands (round 1's own tile stream, still `lastSink()`'s current target --
      // round 2 has not minted `sh_tile_2` yet) with extent `FAR_TILE_EXTENT`, matching round 2's own
      // bbox below -- through the SAME `ingestAndMaybeEstablishFrame` path, tile-keyed, never
      // `INITIAL_TILE_KEY`.
      lastSink().onBatch(new Uint8Array([9]), true);

      // Round 2: a single-tile bbox nowhere near the first look's own extent -- no longer protected.
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_2" });
      const callsBeforeRound2 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.length;
      session.onViewportChanged({ xmin: 1000, ymin: 1000, xmax: 1000.1, ymax: 1000.1 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect((canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(
        callsBeforeRound2
      );
      const call2 = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      const covering2 = call2[0] as string[];
      const protectedKeys2 = call2[2] as ReadonlySet<string> | undefined;
      expect(covering2).not.toContain(INITIAL_TILE_KEY); // channel 2, again
      // THE PIN: round 2 must NOT protect INITIAL_TILE_KEY -- `firstLookRunningExtent` never included
      // the grid batch's own extent (it is tile-keyed, not `INITIAL_TILE_KEY`), so it still equals
      // E1 alone, which does not intersect round 2's own far-away bbox.
      expect(protectedKeys2?.has(INITIAL_TILE_KEY) ?? false).toBe(false); // channel 1: no longer protected
    } finally {
      vi.useRealTimers();
    }
  });

  // T-B -- the human's SECOND named test condition, part 1 (M2's self-cancel repro). An
  // operator-Cancel self-cancel: `cancelUntiledStream` (via `relinquishFill`'s frame-exists cancel)
  // fires BEFORE the untiled terminal; the terminal then arrives self-cancelled (`wasCurrent ===
  // false`, the EXISTING ordering -- `cancelUntiledStream` clears `untiledStreamHandle` before
  // `skpCancel`, unchanged by this attempt); a plan with bbox ∩ E1 ≠ ∅ -> still protected.
  // `relinquishFill`'s own frame-exists cancel only reaches `cancelUntiledStream` once
  // `manager.gridFrame !== null` (its own doc comment) -- so this scenario needs a generation 1 to
  // establish the frame first; the self-cancel-before-terminal window is generation 2's own reissue
  // (M2's own finding: "in generation 2+ the grid frame survives `reissueUnrestricted`'s clear").
  //
  // Observed failure against attempt 2's own removed snapshot design (`48c19ea`): EXECUTED, not
  // merely reasoned -- attempt 2's own field and write were reinstated VERBATIM IN SHAPE (a
  // renamed, temporary `firstLookExtentTEMP` field so it could not collide with anything real: the
  // same `let ... = null` declaration, the same `if (wasCurrent) { firstLookExtentTEMP =
  // latestUnionedExtent; }` write at the untiled sink's own `onTerminal`, the same reset alongside
  // `reissueUnrestricted`, and the predicate temporarily pointed at it in place of
  // `firstLookRunningExtent`), this ONE test run against that reinstated design, then every
  // temporary line reverted (`git diff` confirmed clean before continuing). Observed:
  // `AssertionError: expected undefined to be true` at this test's own final assertion --
  // `extraProtectedKeys` was `undefined` (so `protectedKeys?.has(...)` read `undefined`, not
  // `true`), because the snapshot write is gated on `wasCurrent`, which is `false` for this
  // self-cancelled terminal (`cancelUntiledStream` clears `untiledStreamHandle` before `skpCancel`,
  // unchanged by this attempt) -- the snapshot line never ran, and generation 2's own
  // `reissueUnrestricted` had already reset the field to `null`.
  it("T-B: an operator-Cancel self-cancel still protects the batches it already admitted (M2's self-cancel repro)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: FIRST_LOOK_EXTENT, batchExtent: FIRST_LOOK_EXTENT })),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

      // Generation 1: establishes the grid frame.
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Generation 2: a fresh reissue -- the grid frame survives (`reissueUnrestricted` never clears
      // `manager.gridFrame`), but `firstLookRunningExtent` DOES reset (this session's own doc
      // comment on that field).
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);
      // The new generation's own FIRST admitted batch (extent E1 = `FIRST_LOOK_EXTENT`) -- BEFORE its
      // own terminal.
      sinkForHandle("sh_2").onBatch(new Uint8Array([1]), true);

      // The operator cancels while the untiled stream is still running and the grid frame already
      // exists -- `relinquishFill` reaches `cancelUntiledStream`, which clears `untiledStreamHandle`
      // BEFORE `skpCancel` (M2's own finding, unchanged by this attempt).
      session.relinquishFill();
      // SHOULD-FIX 3 (re-review): pin that the self-cancel actually fired -- without this, a
      // regression of `relinquishFill`'s own frame-exists cancel to a no-op (e.g. the
      // `manager.gridFrame !== null && untiledStreamHandle !== null` guard silently failing to match)
      // would leave the rest of this test passing VACUOUSLY: the terminal below would then arrive
      // genuinely (`wasCurrent === true`), which this attempt's own live-union design also protects
      // against, for an entirely different reason than the one this test claims to attack.
      expect(cancelMock).toHaveBeenCalledWith("sh_2");

      // The generation-2 untiled stream's own terminal now arrives, self-cancelled -- `wasCurrent`
      // (`untiledStreamHandle === stream`) is already `false`, cleared synchronously above.
      sinkForHandle("sh_2").onTerminal({ kind: "Cancelled", detail: "operator" });

      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_1" });
      session.onViewportChanged({ xmin: 6, ymin: 6, xmax: 6.1, ymax: 6.1 }); // intersects E1
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      const covering = call[0] as string[];
      const protectedKeys = call[2] as ReadonlySet<string> | undefined;
      expect(covering).not.toContain(INITIAL_TILE_KEY); // channel 2
      // THE PIN: protected despite the self-cancel -- `firstLookRunningExtent` was unioned the
      // instant the batch was admitted, never waiting for (or gated on) the terminal that never
      // honestly fired `wasCurrent === true` for this stream.
      expect(protectedKeys?.has(INITIAL_TILE_KEY)).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  // T-C -- the human's SECOND named test condition, part 2 (M2's generation-2/reissue window), all
  // four sub-assertions (i)-(iv).
  it("T-C: the generation-2/reissue window -- (i) not protected before any new batch, (ii) a grid batch mid-reissue leaves it unprotected, (iii) the new first look's own first batch protects immediately before any terminal, (iv) the OLD generation's extent never protects again", async () => {
    vi.useFakeTimers();
    try {
      const OLD_GEN_EXTENT = FIRST_LOOK_EXTENT; // generation 1's own admitted extent (E1)
      const NEW_GEN_EXTENT = { xmin: 20, ymin: 20, xmax: 30, ymax: 30 }; // generation 2's own admitted extent (E3)
      // Keyed on `streamHandle`, not merely `tileKey === INITIAL_TILE_KEY` -- BOTH generations'
      // untiled streams share that same reserved tile key, so the stream handle ("sh_1", generation
      // 1's default mock; "sh_2", generation 2's) is what actually distinguishes E1's own batch from
      // E3's.
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn((tileKey: string, streamHandle: string) => {
          if (tileKey !== INITIAL_TILE_KEY) return { ...OK_INGEST, fitAnchor: FAR_TILE_EXTENT, batchExtent: FAR_TILE_EXTENT };
          return streamHandle === "sh_2"
            ? { ...OK_INGEST, fitAnchor: NEW_GEN_EXTENT, batchExtent: NEW_GEN_EXTENT }
            : { ...OK_INGEST, fitAnchor: OLD_GEN_EXTENT, batchExtent: OLD_GEN_EXTENT };
        }),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

      // Generation 1: establishes the grid frame, admits E1 under INITIAL_TILE_KEY.
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Generation 2: a fresh reissue -- `firstLookRunningExtent` resets to `null` even though the
      // grid frame itself survives.
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);

      // (i) A plan BEFORE any new first-look batch -- nothing resident under INITIAL_TILE_KEY this
      // generation yet, so not protected, even though the bbox intersects the OLD generation's own
      // extent (E1).
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_a" });
      session.onViewportChanged({ xmin: 6, ymin: 6, xmax: 6.1, ymax: 6.1 }); // inside E1
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      let call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      expect((call[2] as ReadonlySet<string> | undefined)?.has(INITIAL_TILE_KEY) ?? false).toBe(false);

      // (ii) A GRID tile batch lands while the new untiled stream ("sh_2") is STILL running -- the
      // grid frame persists across the reissue, so (i)'s own plan already minted a real tile stream
      // (`sh_tile_a`). This must never touch `firstLookRunningExtent` (tile-keyed, not
      // `INITIAL_TILE_KEY`).
      //
      // Re-review SHOULD-FIX 2: a plan re-run at E1's OWN bbox (`{6,6,6.1,6.1}`) alone is VACUOUS
      // here -- the grid batch's own extent is `FAR_TILE_EXTENT` (~1000), so even a TAINTED field
      // (the union running outside the `INITIAL_TILE_KEY` branch) would sit at ~1000 and would not
      // intersect a bbox back at E1 either way; that plan would read "not protected" whether or not
      // the bug exists. The real test is a plan whose bbox intersects `FAR_TILE_EXTENT` itself --
      // if the grid batch ever tainted `firstLookRunningExtent`, THIS is where it would show.
      //
      // Observed failure under the bug (verified by temporarily moving `firstLookRunningExtent =
      // unionBbox(firstLookRunningExtent, outcome.batchExtent)` out of the `tileKey ===
      // INITIAL_TILE_KEY` branch in `ingestAndMaybeEstablishFrame` -- so EVERY batch, tile-keyed or
      // not, unions into it -- running ONLY this test, then restoring): FAILED with
      // `AssertionError: expected true to be false` at the far-bbox assertion below, because
      // `firstLookRunningExtent` had been tainted to `FAR_TILE_EXTENT` by the grid batch just
      // delivered, and the far bbox intersects it.
      lastSink().onBatch(new Uint8Array([9]), true); // `sh_tile_a`, minted by (i)'s own plan
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_far" });
      session.onViewportChanged({ xmin: 1000, ymin: 1000, xmax: 1000.1, ymax: 1000.1 }); // inside FAR_TILE_EXTENT
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      expect((call[2] as ReadonlySet<string> | undefined)?.has(INITIAL_TILE_KEY) ?? false).toBe(false);

      // Re-planning back at E1's own bbox stays unprotected too (nothing resident under
      // INITIAL_TILE_KEY this generation yet, same as (i)).
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_b" });
      session.onViewportChanged({ xmin: 6, ymin: 6, xmax: 6.1, ymax: 6.1 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      expect((call[2] as ReadonlySet<string> | undefined)?.has(INITIAL_TILE_KEY) ?? false).toBe(false);

      // (iii) The new first look's own FIRST batch lands (extent E3 = `NEW_GEN_EXTENT`) -- BEFORE any
      // terminal for "sh_2". A plan intersecting E3 is protected immediately, no terminal needed.
      sinkForHandle("sh_2").onBatch(new Uint8Array([1]), true);
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_c" });
      session.onViewportChanged({ xmin: 25, ymin: 25, xmax: 25.1, ymax: 25.1 }); // inside E3
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      expect(call[0] as string[]).not.toContain(INITIAL_TILE_KEY); // channel 2, still
      expect((call[2] as ReadonlySet<string> | undefined)?.has(INITIAL_TILE_KEY)).toBe(true);

      // (iv) A plan intersecting the OLD generation's own extent (E1) but NOT E3 -- never protected:
      // E1 is gone (reset at generation 2's own `reissueUnrestricted`), only E3 (this generation's
      // own admitted batches) can protect now.
      viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_tile_d" });
      session.onViewportChanged({ xmin: 6, ymin: 6, xmax: 6.1, ymax: 6.1 }); // inside E1, outside E3
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      call = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
      expect((call[2] as ReadonlySet<string> | undefined)?.has(INITIAL_TILE_KEY) ?? false).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  // Pre-committed unit test 3 -- the fit-view non-regression, pinning channel 2's `fits` exclusion.
  it("test 3: a truncated (partial) first look in view with a within-budget covering set still plans and drains tiles -- no over-budget latch from the first look's own partiality", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi
          .fn()
          .mockReturnValueOnce({
            ...OK_INGEST,
            fitAnchor: FIRST_LOOK_EXTENT,
            batchExtent: FIRST_LOOK_EXTENT,
            rowsAdmitted: UNTILED_FIRST_LOOK_ROW_LIMIT,
          })
          .mockReturnValue({ ...OK_INGEST, fitAnchor: FIRST_LOOK_EXTENT, batchExtent: FIRST_LOOK_EXTENT }),
        // Structurally mirrors `WorkingCanvas.tsx`'s own real `anyPartialAmongCovering` channel:
        // `fits` would read `false` here ONLY if `INITIAL_TILE_KEY` were ever folded into the
        // covering array (the FIRST argument) -- exactly what channel 2 forbids. `extraProtectedKeys`
        // (the THIRD argument, channel 1) never reaches this check.
        applyTileViewportContext: vi.fn((covering: readonly string[]) => !covering.includes(INITIAL_TILE_KEY)),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
      await session.reissueUnrestricted(null, null);
      // The untiled first look's own row limit is hit this batch -- truncated, durably partial.
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(canvas.markTilePartial).toHaveBeenCalledWith(INITIAL_TILE_KEY);
      expect(session.manager.gridFrame).not.toBeNull();

      viewportQueryMock.mockReset();
      viewportQueryMock
        .mockResolvedValueOnce({ stream: "sh_tile_1" })
        .mockResolvedValueOnce({ stream: "sh_tile_2" })
        .mockResolvedValueOnce({ stream: "sh_tile_3" });
      viewportQueryMock.mockImplementation(() => new Promise(() => {})); // the rest stay genuinely queued

      // A bbox that both intersects the first look's own extent (protected, channel 1) and covers
      // enough tiles to exceed MAX_IN_FLIGHT_TILE_STREAMS (3) -- a real queued backlog, the same
      // "covers the WHOLE small established frame" shape this file's own sibling tests already use.
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(session.manager.inFlightCount).toBe(3);
      expect(session.manager.queuedCount).toBeGreaterThan(0);
      expect(session.manager.overBudget).toBe(false); // no over-budget latch from the first look's own partiality

      // Drains: completing one in-flight stream's own terminal lets a queued tile issue next --
      // `drainQueueIfRoom` (`tileViewportStreamManager.ts`) refuses entirely while `overBudgetFlag` is
      // `true`, so this call count only rises if the plan above genuinely left it `false`.
      const callsBeforeDrain = viewportQueryMock.mock.calls.length;
      const tileSink = lastSink();
      tileSink.onTerminal({ kind: "Completed", detail: "" });
      await Promise.resolve();
      expect(viewportQueryMock.mock.calls.length).toBeGreaterThan(callsBeforeDrain);
      expect(session.manager.overBudget).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
});

// NIT (ii) (reviewer gate, fix batch, entry 48 (a)): `bboxesIntersect` exported and pinned directly --
// its own declared predicate is `<=`/`>=`, not a strict `<`/`>`, so a touching edge counts as
// intersecting.
describe("bboxesIntersect (entry 48 (a))", () => {
  it("touching edges count as intersecting (xmax === other.xmin)", () => {
    const a = { xmin: 0, ymin: 0, xmax: 10, ymax: 10 };
    const b = { xmin: 10, ymin: 0, xmax: 20, ymax: 10 };
    expect(bboxesIntersect(a, b)).toBe(true);
  });

  it("interior overlap intersects", () => {
    expect(bboxesIntersect({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 }, { xmin: 5, ymin: 5, xmax: 15, ymax: 15 })).toBe(
      true
    );
  });

  it("disjoint bboxes do not intersect", () => {
    expect(
      bboxesIntersect({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 }, { xmin: 11, ymin: 11, xmax: 20, ymax: 20 })
    ).toBe(false);
  });
});

/** Reduces a raw event sequence through `nextResidencyStatus` exactly the way `App.tsx`'s own
 * `onResidencyStatusChange: (event) => setResidencyStatus((current) => nextResidencyStatus(event,
 * current))` wiring does (Piece 1, entry 35) -- this session's own tests assert the RAW events it
 * dispatches (every other describe block in this file); this helper additionally proves what the
 * shared reducer does with them in sequence, the same two-layer verification the sticky rule needs. */
function reduceEvents(events: ResidencyStatusEvent[]): ResidencyStatus | null {
  let current: ResidencyStatus | null = null;
  for (const event of events) current = nextResidencyStatus(event, current);
  return current;
}

// Piece 1 (residency-debt cut 1b, entry 35, "sticky per entry-1"): the session's own event sequence,
// reduced through the SAME pipeline `App.tsx` uses, proves the sticky rule end-to-end -- not merely
// that `nextResidencyStatus` refuses an overwrite in isolation (`residencyStatus.test.ts`'s own unit
// tests), but that THIS session dispatches exactly the raw events the rule needs to behave correctly.
describe("the sticky-relinquished status, end-to-end (Piece 1, entry 35)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // The concrete, reachable case `residencyStatus.ts`'s own doc comment on `nextResidencyStatus` names:
  // a frameless-bootstrap relinquish, followed by the STILL-RUNNING untiled stream's own LATER batch
  // reporting over-budget -- `emitResidencyStatus`'s over-budget branch fires unconditionally
  // (`manager.overBudget` is a "definite current fact", never gated on `hasPlanned`), so WITHOUT the
  // sticky rule this would silently overwrite the standing relinquished status in place.
  it("a frameless-bootstrap relinquish survives a later untiled batch reporting over-budget -- the raw event fires, but the REDUCED status stays relinquished", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 2 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    // Bootstrap, deliberately left running -- no frame exists yet.
    await session.reissueUnrestricted(null, null);
    expect(session.manager.gridFrame).toBeNull();
    onResidencyStatusChange.mockClear();

    session.relinquishFill(); // frameless -- the untiled stream is NOT cancelled, per entry 35
    expect(onResidencyStatusChange).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "candidate-relinquished", untiledStreamStillRunning: true })
    );

    // The still-running untiled stream's own LATER batch reports over-budget -- the raw event this
    // session dispatches for it fires (asserted directly: this session's own honesty, over-budget is a
    // definite current fact), but the REDUCED status must stay relinquished.
    (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mockReturnValueOnce({
      ...OK_INGEST,
      overBudget: true,
      fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 },
    });
    lastSink().onBatch(new Uint8Array([2]), true);
    expect(onResidencyStatusChange).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "candidate-over-budget" })
    );

    const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
    const reduced = reduceEvents(events);
    expect(reduced?.kind).toBe("candidate-relinquished"); // never silently overwritten by the over-budget batch
  });

  // M-1 (re-reviewer gate, residency-debt cut 1b) / entry 35: the stale-status fix. Before this fix, a
  // frameless-bootstrap relinquish's own `untiledStreamStillRunning: true` reading survived (via the
  // sticky rule) past the exact instant that stream's own terminal made the claim false -- no status
  // ever told the operator the tile-fill-relinquished-but-the-base-load-kept-running state had itself
  // ended. This test drives that stream to its own natural terminal and asserts the re-emit.
  it("a frameless-bootstrap relinquish's own untiledStreamStillRunning reading clears itself honestly at that stream's own terminal (M-1)", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 2 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    // Bootstrap, deliberately left running -- no frame exists yet.
    await session.reissueUnrestricted(null, null);
    expect(session.manager.gridFrame).toBeNull();
    onResidencyStatusChange.mockClear();

    session.relinquishFill(); // frameless -- the untiled stream is NOT cancelled, per entry 35
    expect(onResidencyStatusChange).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "candidate-relinquished", untiledStreamStillRunning: true })
    );
    {
      const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
      const reduced = reduceEvents(events);
      expect(reduced).toEqual<ResidencyStatus>({ kind: "candidate-relinquished", residentFeatureCount: 2, untiledStreamStillRunning: true });
      expect(residencyStatusText(reduced!)).toContain("Cancel does not stop it");
    }

    onResidencyStatusChange.mockClear();
    // Re-review nit (freshness): the count CHANGES between the relinquish and the terminal, so the
    // assertion below proves the re-emit reads `getResidentCounts()` at emission time -- a snapshot
    // taken at relinquish time would still carry 2 and fail here.
    canvas.getResidentCounts = vi.fn(() => ({ totalResidentVertices: 9, totalResidentFeatures: 3 }));
    // The still-running untiled stream now reaches its own natural terminal -- fire the frameless
    // window's own uncancellable stream's terminal directly.
    lastSink().onTerminal({ kind: "Completed", detail: "" });

    // The ORDINARY relinquished variant re-emits -- no `untiledStreamStillRunning` field at all
    // (`toEqual` treats an absent property and an explicit `undefined` as equivalent, the same idiom
    // this file's own preceding tests already rely on) -- and with the CURRENT count (3), never a
    // relinquish-time snapshot (2).
    expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 3 });
    expect(onResidencyStatusChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ untiledStreamStillRunning: expect.anything() })
    );

    const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
    const reduced = reduceEvents([{ kind: "candidate-relinquished", residentFeatureCount: 2, untiledStreamStillRunning: true }, ...events]);
    expect(reduced).toEqual<ResidencyStatus>({ kind: "candidate-relinquished", residentFeatureCount: 3 });
    // No stale "still running" text survives -- the reduced status renders the ordinary wording.
    expect(residencyStatusText(reduced!)).not.toContain("still running");
    expect(residencyStatusText(reduced!)).not.toContain("Cancel does not stop it");
  });

  // M-2 (re-reviewer gate, residency-debt cut 1b): paraphrasing, not quoting -- `residencyStatus.ts`'s
  // own doc comment on `nextResidencyStatus` (the byte-exact source): "A NEW plan or dataset/filter
  // change clears the sticky status honestly". This test exercises exactly that case: a frame-exists
  // relinquish, followed by a genuinely fresh camera-change plan, supersedes the standing relinquished
  // status honestly (through the `candidate-fill-progress` clearing event `handleViewportChange` fires
  // for exactly this case).
  it("a frame-exists relinquish is superseded by the NEXT genuine plan -- candidate-fill-progress clears it, then the fresh reading applies", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      onResidencyStatusChange.mockClear();
      session.relinquishFill(); // no tile/untiled work outstanding -- relinquishes trivially
      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 2 });

      viewportQueryMock.mockReset(); // every covering tile below reads alreadyResident -- nothing to mint
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-fill-progress" });
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });

      const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
      const reduced = reduceEvents(events);
      // The fresh plan's own reading wins -- never stuck on the superseded relinquished status.
      expect(reduced).toEqual<ResidencyStatus>({ kind: "candidate-within-budget", residentFeatureCount: 2, settled: "complete" });
    } finally {
      vi.useRealTimers();
    }
  });

  // S-4 (re-reviewer gate, residency-debt cut 1b): the closest-to-coexistence state this module's own
  // invariant (`emitResidencyStatus`'s own comment at its `candidate-fill-progress` dispatch site) rests
  // on -- a genuine settled-complete reading stands (`standingWithinBudgetComplete === true`)
  // immediately BEFORE `relinquishFill` fires with nothing left outstanding to actually cancel.
  // `relinquishFill`'s own dispatch path (`emitResidencyRelinquished`) never touches
  // `standingWithinBudgetComplete` at all, so the flag survives, stale, alongside the NOW-standing
  // `candidate-relinquished` status. Proves `relinquishFill` itself never spuriously fires
  // `candidate-fill-progress` in this window (it dispatches ONLY `candidate-relinquished`) -- which
  // would otherwise clear the sticky status this SAME call just established, out from under entry 35's
  // own rule.
  it("the closest-to-coexistence state: a settled-complete reading stands, then relinquishFill fires trivially -- only candidate-relinquished dispatches, never a spurious candidate-fill-progress (S-4)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // A genuine plan whose entire covering set is already resident/complete -- settled-complete,
      // `standingWithinBudgetComplete` now `true`.
      viewportQueryMock.mockReset(); // every covering tile reads alreadyResident -- nothing new to mint
      session.onViewportChanged({ xmin: -1, ymin: -1, xmax: 1, ymax: 1 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });

      // The closest-to-coexistence instant: nothing is outstanding (the fill already settled complete),
      // yet `relinquishFill` fires anyway -- `standingWithinBudgetComplete` stays stale-`true`
      // internally (`relinquishFill` never touches it), while the CURRENT status becomes
      // `candidate-relinquished`.
      onResidencyStatusChange.mockClear();
      const summary = session.relinquishFill();
      expect(summary).toEqual({ cancelledInFlight: [], droppedQueued: [] }); // genuinely nothing to cancel

      // The invariant: ONLY `candidate-relinquished` dispatches here -- never a spurious
      // `candidate-fill-progress` alongside it.
      const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
      expect(events).toEqual([{ kind: "candidate-relinquished", residentFeatureCount: 2 }]);
      expect(events).not.toContainEqual({ kind: "candidate-fill-progress" });
      const reduced = reduceEvents(events);
      expect(reduced).toEqual<ResidencyStatus>({ kind: "candidate-relinquished", residentFeatureCount: 2 });
    } finally {
      vi.useRealTimers();
    }
  });
});

// Piece 2(i) (residency-debt cut 1b, entry 36 rule (i)): "the stale all-N clears on the invalidating
// gesture" -- a standing "Showing all N features in view" status must never survive a later pan whose
// own covering set reads incomplete again.
describe("stale within-budget clears on the invalidating gesture (Piece 2(i), entry 36)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  it("pan -> covering set now incomplete: the standing 'Showing all N' is GONE (candidate-fill-progress fires), never surviving by inertia", async () => {
    vi.useFakeTimers();
    try {
      const completeTileKeys = new Set<string>();
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 20, totalResidentFeatures: 2 })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      // Plan 1: a small covering tile, resolved untrimmed and complete -- "Showing all N" now stands.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_a" });
      const smallBbox = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };
      session.onViewportChanged(smallBbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      const [tileA] = (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
      completeTileKeys.add(tileA);
      const sinkA = lastSink();
      sinkA.onBatch(new Uint8Array([2]), true);
      sinkA.onTerminal({ kind: "Completed", detail: "" });

      onResidencyStatusChange.mockClear();
      // The SAME covering tile re-planned -- alreadyResident/complete, nothing new -- earns the
      // standing "Showing all N" reading.
      session.onViewportChanged(smallBbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(onResidencyStatusChange).toHaveBeenCalledWith({
        kind: "candidate-within-budget",
        residentFeatureCount: 2,
        settled: "complete",
      });

      // Pan -- a WIDER bbox whose own covering set now includes a genuinely new, never-resolved tile:
      // truncated/incomplete again. Never resolved, so it stays mid-fill.
      onResidencyStatusChange.mockClear();
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      const widerBbox = { xmin: -10, ymin: -10, xmax: 10, ymax: 10 };
      session.onViewportChanged(widerBbox);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(session.manager.trackedTileCount).toBeGreaterThan(0); // genuinely mid-fill now
      // THE FIX: the stale "Showing all N" claim is actively cleared, never left standing by inertia.
      expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-fill-progress" });
      expect(onResidencyStatusChange).not.toHaveBeenCalledWith(expect.objectContaining({ kind: "candidate-within-budget" }));

      const events = onResidencyStatusChange.mock.calls.map((call) => call[0] as ResidencyStatusEvent);
      const reduced = reduceEvents(events);
      expect(reduced).toBeNull(); // gone, not silently replaced by a false claim either
    } finally {
      vi.useRealTimers();
    }
  });

  it("a pan that never reached settled-complete in the first place stays silent -- candidate-fill-progress fires only to clear a REAL prior claim (mirrors the pre-existing 'mid-fill, not over budget: emits NOTHING' behavior)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      });
      const onResidencyStatusChange = vi.fn();
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();

      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      onResidencyStatusChange.mockClear();
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      expect(onResidencyStatusChange).not.toHaveBeenCalled(); // nothing was ever standing to clear
    } finally {
      vi.useRealTimers();
    }
  });
});

// Piece 2(iii) (residency-debt cut 1b, entry 36): the untiled sink's own failed terminal is not silent -- it is logged. It no longer
// feeds the accounting a covering-tile failure does (a-failed-first-look form, section 2.3): the plan's own tiles decide.
describe("the untiled sink's failed terminal is logged and adds nothing to the count of the plan's tiles (Piece 2(iii), entry 36, as changed by a-failed-first-look)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // A genuine untiled failure after the last real plan of its generation is the shape that once changed `isFillComplete()`: an Apply/Clear
  // reissue (gen2) whose own new untiled stream is deliberately left open WHILE a real plan already runs against the frame gen1
  // established (`manager.gridFrame` persists across the reissue), the same shape M1's own "over-budget + no-headroom skip" test uses.
  // Since a-failed-first-look (its form's section 2.3) the failure adds nothing to the count: the plan's own tiles decide, so the fill
  // still reads complete after it. The log line is unchanged. RECORDED MUTATION (M3, that form's section 4): in the look's `onTerminal`
  // (candidateArmSession.ts) put back the write `failedCoveringTerminals.set(INITIAL_TILE_KEY, terminal.kind)`. Expected failure: the
  // `isFillComplete()` after the failure reads false.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M3): the test fails: expected false to be true // Object.is equality. Reverted after observing.
  it("a GENUINE untiled failure (never self-cancelled), recorded after the last plan, is logged and leaves the fill complete: the plan's own tiles decide", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 1 })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

      // Gen1 bootstrap: establishes the frame via a genuine Completed terminal.
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Gen2 (Apply/Clear): a NEW untiled stream (`sh_2`) starts, deliberately left open --
      // `manager.gridFrame` persists across the reissue, so a real plan can still run against it.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);

      // A plan whose entire (tile) covering set is trivially complete (every tile alreadyResident). The
      // fill reads not complete here all the same: `sh_2` is open, the statement for the unplaced rows is
      // not asked while a look runs, and `isFillComplete()` needs its answer. The readings below, each
      // after a wait, come after the look's end, and show that its failure adds nothing to the count.
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.isFillComplete()).toBe(false);

      // `sh_2` (gen2's own untiled stream) NOW reaches its own terminal with a GENUINE failure -- never
      // routed through this session's own self-cancel suppression (`stop()`/`relinquishFill` were never
      // called), so the sink's own `onTerminal` records it. No plan has run SINCE this failure.
      logSessionEventMock.mockClear();
      expect(() => lastSink().onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" })).not.toThrow();

      // S-3 (re-reviewer gate, residency-debt cut 1b): the log class fires, with the terminal kind and
      // detail in its own message -- mirroring `tileViewportStreamManager.test.ts`'s own assertions for
      // its two sibling classes.
      expect(logSessionEventMock).toHaveBeenCalledWith(
        "candidate-untiled-terminal",
        expect.stringContaining("ProducerFailed")
      );
      expect(logSessionEventMock).toHaveBeenCalledWith(
        "candidate-untiled-terminal",
        expect.stringContaining("engine.stream_failed")
      );

      await flush();
      expect(session.isFillComplete()).toBe(true); // the untiled failure alone adds nothing: every tile of the plan is whole

      // A new plan still leaves the fill complete (no accounting is left for it to clear).
      viewportQueryMock.mockReset();
      session.onViewportChanged({ xmin: -9, ymin: -9, xmax: 9, ymax: 9 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      await flush();
      expect(session.isFillComplete()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  // S-1 (re-reviewer gate, residency-debt cut 1b): the untiled failure accounting must be
  // GENERATION-gated, not merely self-cancel-gated -- an ORPHANED previous-generation untiled stream
  // (`reissueUnrestricted` deliberately never cancels this stream, `issueUntiledQuery`'s own top doc
  // comment) can deliver its own late terminal after `untiledStreamHandle` has already moved on to a
  // NEWER generation's own stream. Reachable shape: TWO Apply/Clear reissues in a row, the first one's
  // own untiled stream left open through the second.
  it("an orphaned previous-generation untiled stream's late failed terminal is superseded -- no failure accounting lands in the CURRENT generation, log line present labelled superseded (S-1)", async () => {
    vi.useFakeTimers();
    try {
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 1 })),
        isTileResidentInCandidateSet: vi.fn(() => true),
        isTileCompleteInCandidateSet: vi.fn(() => true),
      });
      const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });

      // Gen1 bootstrap: establishes the frame via a genuine Completed terminal.
      await session.reissueUnrestricted(null, null);
      lastSink().onBatch(new Uint8Array([1]), true);
      completeUntiledLook();
      expect(session.manager.gridFrame).not.toBeNull();

      // Gen2 (Apply/Clear): its own untiled stream ("sh_orphan"), deliberately left open --
      // `manager.gridFrame` persists across the reissue.
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_orphan" });
      await session.reissueUnrestricted(null, null);
      const orphanSink = lastSink(); // captured before gen3 supersedes gen2, below

      // Gen3 (a SECOND Apply/Clear, racing gen2's own still-open untiled stream): gen2's "sh_orphan" is
      // now the ORPHAN -- `untiledStreamHandle` moves on to gen3's own stream ("sh_2").
      viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_2" });
      await session.reissueUnrestricted(null, null);
      expect(session.manager.gridFrame).not.toBeNull(); // persists across both reissues

      // A plan runs against gen3's own current frame -- its tiles are trivially complete (every tile alreadyResident). The fill
      // reads not complete: gen3's own look ("sh_2") is open, so the statement for the unplaced rows is not asked.
      session.onViewportChanged({ xmin: -10, ymin: -10, xmax: 10, ymax: 10 });
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      expect(session.isFillComplete()).toBe(false);

      logSessionEventMock.mockClear();
      // The ORPHAN's own late terminal arrives NOW, reporting a genuine failure -- but it belongs to a
      // SUPERSEDED generation (`untiledStreamHandle` is "sh_2", not "sh_orphan").
      expect(() => orphanSink.onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" })).not.toThrow();

      // S-1: no false failure accounting lands in the CURRENT (gen3) generation. Since a-failed-first-look no generation's look adds
      // one, so the log check below, which names the terminal superseded, is what carries the guard on `wasCurrent`. The fill still
      // reads not complete here, gen3's look being open.
      expect(session.isFillComplete()).toBe(false);
      // The log line still fires, but labelled superseded rather than reading identically to a
      // current-generation terminal's own line.
      expect(logSessionEventMock).toHaveBeenCalledWith("candidate-untiled-terminal", expect.stringContaining("superseded"));

      // The current look ends clean: the statement is asked, and once it is answered the fill reads complete.
      completeUntiledLook();
      await flush();
      expect(session.isFillComplete()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it("an orphaned previous-generation untiled terminal never triggers the M-1 re-emit -- a standing untiledStreamStillRunning claim about the CURRENT stream is not retracted by an orphan (S-C)", async () => {
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 5, totalResidentFeatures: 2 })),
    });
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });

    // Gen1 bootstrap: deliberately left open, no batch, no terminal -- STILL FRAMELESS.
    await session.reissueUnrestricted(null, null);
    const gen1OrphanSink = lastSink(); // captured before gen2 supersedes it
    expect(session.manager.gridFrame).toBeNull();

    // Gen2 (Apply/Clear racing gen1's still-open first look): also frameless, also left open.
    viewportQueryMock.mockReset().mockResolvedValueOnce({ stream: "sh_gen2" });
    await session.reissueUnrestricted(null, null);
    expect(session.manager.gridFrame).toBeNull();

    onResidencyStatusChange.mockClear();
    // Frameless relinquish: gen2's untiled stream is NOT cancelled (entry 35's boundary); the
    // standing status truthfully says gen2's stream is still running.
    session.relinquishFill();
    expect(onResidencyStatusChange).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "candidate-relinquished", untiledStreamStillRunning: true })
    );

    onResidencyStatusChange.mockClear();
    // Gen1's ORPHAN terminal fires. The standing claim is about gen2's stream, which IS still
    // running -- an orphan-triggered re-emit would silently retract a TRUE claim. Deleting the
    // `wasCurrent` gate on the re-emit makes this dispatch fire and this test fail.
    gen1OrphanSink.onTerminal({ kind: "Completed", detail: "" });
    expect(onResidencyStatusChange).not.toHaveBeenCalled();

    onResidencyStatusChange.mockClear();
    // Gen2's OWN terminal, later: now the re-emit is correct -- the ordinary variant applies.
    lastSink().onTerminal({ kind: "Completed", detail: "" });
    expect(onResidencyStatusChange).toHaveBeenCalledWith({ kind: "candidate-relinquished", residentFeatureCount: 2 });
    expect(onResidencyStatusChange).not.toHaveBeenCalledWith(
      expect.objectContaining({ untiledStreamStillRunning: expect.anything() })
    );
  });
});

// Entry 84 (`FILTER-84-85-PREREGISTRATION.md` §3.2 and §3.4 item 2, the human's own words: "the
// zero-row terminal marks the tile resident"). A tile stream that reaches its clean `Completed`
// terminal having delivered NO batch has answered for its own bbox: there is nothing there under the
// query that asked. Before this piece nothing marked such a tile at all -- `markTileResidentEmpty`
// had no caller outside `TileResidentSet` itself, and the clean-terminal `markTileComplete` is gated
// on a batch-path generation entry -- so `isFillComplete()` never read the covering set as loaded and
// the view reported settled-partial although everything matching was drawn. Under a filter that is
// most covering tiles, which is how the finding was reached.
//
// The three cases below are the preregistration's own pre-committed list: the zero-row terminal
// marks resident-empty and complete; a terminal that DID deliver a batch is unchanged; a stream that
// ends any other way marks nothing.
describe("entry 84: a clean Completed terminal that delivered no batch marks the tile resident-empty", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  /** A single-cell bbox, entirely inside cell (0,0) of the grid this file's own bootstrap
   * establishes -- exactly ONE tile is ever in play, so every assertion below is traceable to that
   * one tile key. The same bbox the sticky-partial exit test above uses, for the same reason. */
  const ONE_TILE_BBOX = { xmin: -1, ymin: -1, xmax: -0.95, ymax: -0.95 };
  /** Far enough away that the tile above is no longer covered -- what makes a re-plan supersede the
   * in-flight stream instead of leaving it alone. */
  const FAR_BBOX = { xmin: 0.9, ymin: 0.9, xmax: 0.95, ymax: 0.95 };

  /** A minimal stand-in for `TileResidentSet`'s own residency/completeness bookkeeping, wired to the
   * REAL methods the session calls: `markTileResidentEmpty` creates a non-partial entry (so the tile
   * reads resident AND complete, `TileResidentSet.markTileResidentEmpty`/`isTileComplete`),
   * `markTilePartial` takes completeness away without taking residency, `markTileComplete` restores
   * it in place. Observing the session drive a tile from "never heard of" to "resident and complete"
   * is the point -- not call-argument assertions alone. */
  function residentSetModel() {
    const resident = new Set<string>();
    const partial = new Set<string>();
    return {
      resident,
      partial,
      overrides: {
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => resident.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => resident.has(tileKey) && !partial.has(tileKey)),
        markTileResidentEmpty: vi.fn((tileKey: string) => {
          resident.add(tileKey);
        }),
        markTilePartial: vi.fn((tileKey: string) => partial.add(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => partial.delete(tileKey)),
      },
    };
  }

  /** Bootstrap: the untiled first look establishes the grid frame (this file's own
   * `completeUntiledLook`), then ONE camera change plans the single covering tile and mints its
   * stream. Returns that stream's own sink for the caller to terminate by hand. */
  async function armOneTile(canvas: WorkingCanvasHandle, onResidencyStatusChange: (event: ResidencyStatusEvent) => void) {
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();
    expect(session.manager.gridFrame).not.toBeNull();

    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_tile_1" });
    vi.useFakeTimers();
    try {
      session.onViewportChanged(ONE_TILE_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(viewportQueryMock).toHaveBeenCalledTimes(1);
    return { session, tileSink: lastSink() };
  }

  it("the zero-row terminal: no batch, clean Completed -> resident-empty and complete -> isFillComplete true", async () => {
    const model = residentSetModel();
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      ...model.overrides,
    });
    const onResidencyStatusChange = vi.fn();
    const { session, tileSink } = await armOneTile(canvas, onResidencyStatusChange);

    // Mid-fill: the tile is tracked and has told this session nothing yet.
    expect(session.isFillComplete()).toBe(false);
    expect(canvas.markTileResidentEmpty).not.toHaveBeenCalled();

    // The stream ends cleanly having delivered nothing at all -- the filtered tile whose own bbox
    // holds no matching row.
    onResidencyStatusChange.mockClear();
    tileSink.onTerminal({ kind: "Completed", detail: "" });

    expect(canvas.markTileResidentEmpty).toHaveBeenCalledTimes(1);
    const [emptyTileKey] = (canvas.markTileResidentEmpty as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(emptyTileKey).not.toBe(INITIAL_TILE_KEY); // a real grid tile, never the untiled first look
    expect(model.resident.has(emptyTileKey)).toBe(true);
    expect(model.partial.has(emptyTileKey)).toBe(false); // resident AND complete: nothing its bbox covers is missing
    // `markTileComplete` is the batch path's own proof-carrying call and has nothing to clear here --
    // `markTileResidentEmpty` created the entry non-partial to begin with.
    expect(canvas.markTileComplete).not.toHaveBeenCalled();

    // The covering set is this one tile, so the fill really is complete now. `isFillComplete()`
    // iterates `lastCoveringTileKeys` itself, so this could only read true if the key marked above is
    // exactly the key the plan covered -- the assertion checks the marking AND its aim.
    await flush();
    expect(session.isFillComplete()).toBe(true);
    expect(onResidencyStatusChange).toHaveBeenCalledWith({
      kind: "candidate-within-budget",
      residentFeatureCount: 1,
      settled: "complete",
    });
  });

  it("a terminal that DID deliver a batch is unchanged: markTileComplete, never markTileResidentEmpty", async () => {
    const model = residentSetModel();
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      ...model.overrides,
    });
    const { session, tileSink } = await armOneTile(canvas, vi.fn());

    tileSink.onBatch(new Uint8Array([2]), true);
    const [tileKey] = (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mock.calls.at(-1)!;
    // The real `TileResidentSet` marks a tile resident from inside `addBatch` itself; this model
    // mirrors that, so the batch path's own residency does not come from the session.
    model.resident.add(tileKey);

    tileSink.onTerminal({ kind: "Completed", detail: "" });

    expect(canvas.markTileComplete).toHaveBeenCalledWith(tileKey);
    expect(canvas.markTileResidentEmpty).not.toHaveBeenCalled();
    await flush();
    expect(session.isFillComplete()).toBe(true);
  });

  it("a failed terminal marks nothing -- and the recorded failure keeps the fill honestly incomplete", async () => {
    const model = residentSetModel();
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      ...model.overrides,
    });
    const { session, tileSink } = await armOneTile(canvas, vi.fn());

    tileSink.onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" });

    expect(canvas.markTileResidentEmpty).not.toHaveBeenCalled();
    expect(canvas.markTileComplete).not.toHaveBeenCalled();
    expect(model.resident.size).toBe(0);
    await flush();
    expect(session.isFillComplete()).toBe(false);
  });

  it("a superseded stream marks nothing -- its own terminal never reaches this session at all", async () => {
    const model = residentSetModel();
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: 1 })),
      ...model.overrides,
    });
    const { session, tileSink } = await armOneTile(canvas, vi.fn());

    // The camera moves off the tile while its stream is still in flight, so the manager cancels it.
    // A self-cancelled handle's own terminal never reaches this session's `onTerminal`
    // (`TileViewportStreamManager`'s `selfCancelledHandles` short-circuit), which is exactly why a
    // supersede can never be read here as "completed carrying nothing" -- asserted by driving the
    // cancelled terminal through the very same sink anyway.
    cancelMock.mockClear();
    viewportQueryMock.mockClear();
    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_far" });
    vi.useFakeTimers();
    try {
      session.onViewportChanged(FAR_BBOX);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    } finally {
      vi.useRealTimers();
    }
    expect(cancelMock).toHaveBeenCalledWith("sh_tile_1");
    expect(canvas.clearTile).toHaveBeenCalled(); // the supersede's own path: residency dropped, not marked

    tileSink.onTerminal({ kind: "Cancelled", detail: "superseded" });
    expect(canvas.markTileResidentEmpty).not.toHaveBeenCalled();
    expect(canvas.markTileComplete).not.toHaveBeenCalled();
  });
});

/**
 * **T5 (P3b §4): the owner-side clear on the candidate (tiled) arm, on BOTH of its sinks.**
 *
 * The candidate session owns two places a source-changed terminal can arrive: a real grid tile's
 * stream, through `TileViewportStreamManager`, and its own untiled "first look"/reissue stream,
 * which the manager never sees. Before P3b the second tested no terminal code at all, so a change
 * detected on the FIRST query of a tiled session ended nothing (§0 disclosure 4a; §5 prediction 3).
 *
 * The input is the kernel's own pinned bytes, never a transcription.
 */
describe("candidate arm: a source-changed terminal clears every resident tile (boundary 4)", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock
      .mockReset()
      .mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock
      .mockReset()
      .mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  function sourceChangedTerminal(): { kind: "ProducerFailed"; detail: string } {
    return { kind: "ProducerFailed", detail: REAL_SOURCE_CHANGED_TERMINAL_DETAIL };
  }

  // RECORDED MUTATION naming its test:
  // "a_source_changed_terminal_on_either_stream_clears_every_resident_tile"
  // -- delete the `isSourceChangedTerminal(terminal)` branch from the untiled sink's
  // `onTerminal` in `candidateArmSession.ts`. Expected failure: that test fails by name (and ONLY
  // it -- the tile-stream case below still passes, which is exactly the gap this closes).
  // OBSERVED: FAILED -- `AssertionError: expected "spy" to be called 1 times, but got 0 times`. The
  // tile-stream case failed too, which is NOT what was predicted and is recorded rather than tidied:
  // that case reaches its tile terminal through the untiled sink's `return` in the unmutated code,
  // so deleting the branch changes both. The distinguishing evidence the prediction wanted is
  // M8 below (subscriber removed) versus this one.
  it("a_source_changed_terminal_on_either_stream_clears_every_resident_tile", async () => {
    const canvas = fakeCanvas();
    const onSessionEnded = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onSessionEnded, columns: null });
    await session.reissueUnrestricted(null, null);
    // The reissue's own clear happens before the query; only what the terminal causes is counted.
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();

    lastSink().onTerminal(sourceChangedTerminal());

    expect(canvas.clearAllTiles).toHaveBeenCalledTimes(1);
    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(onSessionEnded).toHaveBeenCalledWith(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);
    // The manager is latched too, not only the session: a later camera change plans nothing.
    expect(session.manager.onCameraChange({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 })).toEqual({
      kind: "session-ended",
    });
  });

  // RECORDED MUTATION for "a TILE stream's terminal ends the session and clears every tile": remove
  // the `onSessionEnded` option from the `TileViewportStreamManager` construction in
  // `candidateArmSession.ts`. Expected failure: that test fails on the `clearAllTiles` assertion --
  // the manager latches, the operator's tiles stay.
  // OBSERVED: FAILED -- all three of this block's owner-side tests, on
  // `AssertionError: expected "spy" to be called 1 times, but got 0 times`.
  it("a TILE stream's terminal ends the session and clears every tile", async () => {
    const canvas = fakeCanvas();
    const onSessionEnded = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onSessionEnded, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook(); // establishes the grid frame, so real tiles can be planned

    viewportQueryMock.mockResolvedValue({ stream: "sh_tile_1" });
    session.manager.onCameraChange({ xmin: 0, ymin: 0, xmax: 10, ymax: 10 });
    await new Promise((r) => setTimeout(r, 0));
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();

    lastSink().onTerminal(sourceChangedTerminal());
    await new Promise((r) => setTimeout(r, 0));

    expect(canvas.clearAllTiles).toHaveBeenCalledTimes(1);
    expect(onSessionEnded).toHaveBeenCalledTimes(1);
  });

  // RECORDED MUTATION for "the owner is told once, whichever sink or however many terminals":
  // remove the `sessionEnded` latch from `endCandidateSession`. Expected failure: that test fails on
  // the call-count assertions -- a second terminal re-clears an already-empty canvas and re-tells
  // the App a session ended once.
  // OBSERVED: NO FAILURE -- the suite stayed green, because `TileViewportStreamManager.endSession`
  // latches before it calls `onSessionEnded` and every route into `endCandidateSession` goes
  // through that one method. The session-side latch was therefore a branch no input could take, and
  // it was REMOVED rather than kept with a mutation that cannot bite (finding recorded in
  // `OWNER-INVALIDATION-PREREGISTRATION.md` §10). This test still asserts the property, now against
  // the guard that actually provides it -- see M6's mutation above ("notifySessionEnded no-op"),
  // which fails this block by name.
  it("the owner is told once, whichever sink or however many terminals", async () => {
    const canvas = fakeCanvas();
    const onSessionEnded = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onSessionEnded, columns: null });
    await session.reissueUnrestricted(null, null);
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();

    const sink = lastSink();
    sink.onTerminal(sourceChangedTerminal());
    sink.onTerminal(sourceChangedTerminal());
    session.manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    expect(onSessionEnded).toHaveBeenCalledTimes(1);
    expect(canvas.clearAllTiles).toHaveBeenCalledTimes(1);
  });

  // RECORDED MUTATION for "reissueUnrestricted is refused after the session ended": delete the
  // `if (sessionEnded) return { kind: "session-ended" };` guard at the top of `reissueUnrestricted`.
  // Expected failure: that test fails on the outcome assertion -- a filter Apply after the latch
  // clears the tiles again and mints a query the kernel has already said it will refuse.
  // OBSERVED: FAILED -- `AssertionError: expected { Object (kind, streamHandle) } to deeply equal
  // { kind: 'session-ended' }`.
  it("reissueUnrestricted is refused after the session ended", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onTerminal(sourceChangedTerminal());
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();
    viewportQueryMock.mockClear();

    const outcome = await session.reissueUnrestricted(null, null);

    expect(outcome).toEqual({ kind: "session-ended" });
    expect(viewportQueryMock).not.toHaveBeenCalled();
    expect(canvas.clearAllTiles).not.toHaveBeenCalled();
  });

  // RECORDED MUTATION for "an ordinary untiled terminal clears nothing": relax the untiled sink's
  // test to a substring search over the detail. Expected failure: that test fails -- an ordinary
  // completion whose detail happened to quote the code would empty the operator's canvas.
  // OBSERVED: FAILED -- `AssertionError: expected "spy" to not be called at all, but actually been
  // called 1 times`.
  it("an ordinary untiled terminal clears nothing", async () => {
    const canvas = fakeCanvas();
    const onSessionEnded = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onSessionEnded, columns: null });
    await session.reissueUnrestricted(null, null);
    (canvas.clearAllTiles as ReturnType<typeof vi.fn>).mockClear();

    lastSink().onTerminal({
      kind: "Completed",
      detail: "a note that mentions engine.source_changed in passing",
    });

    expect(canvas.clearAllTiles).not.toHaveBeenCalled();
    expect(onSessionEnded).not.toHaveBeenCalled();
  });

  /**
   * **Amendment 4 item 8 (the wave-1 fold-in, candidate arm's own untiled sink), SH15.** An
   * event-route end while the untiled first look's own ticket is still minting -- caught at
   * `issueUntiledQuery`'s one guard, positioned beside `stopped` after `dataPlaneAttach` (the
   * amendment's own placement; there is no separate guard after `viewportQuery`, so an end that
   * lands during that earlier await is only observed here, at the next check point).
   *
   * RECORDED MUTATION (SH15, registered): the check after `dataPlaneAttach` reads `stopped` only
   * (drop the `if (sessionEnded) { ...; return { kind: "session-ended" }; }` block added beside
   * it). Observed failure (performed on this branch, then reverted): the outcome no longer equals
   * `{kind: "session-ended"}` -- the late ticket is admitted and `startStream` is reached instead.
   */
  it("SH15: an event-route end while the first look's viewportQuery is pending ends it", async () => {
    const canvas = fakeCanvas();
    const onSessionEnded = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onSessionEnded, columns: null });

    let resolveViewportQuery!: (v: { stream: string }) => void;
    viewportQueryMock.mockReset().mockReturnValueOnce(
      new Promise((r) => {
        resolveViewportQuery = r;
      })
    );
    cancelMock.mockClear();
    startStreamMock.mockClear();
    const outcomePromise = session.reissueUnrestricted(null, null);

    session.manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    resolveViewportQuery({ stream: "sh_late" });
    const outcome = await outcomePromise;

    expect(outcome).toEqual({ kind: "session-ended" });
    expect(cancelMock).toHaveBeenCalledWith("sh_late");
    expect(startStreamMock).not.toHaveBeenCalled();
  });

  /**
   * **Amendment 4 item 8, SH16.** An untiled batch delivered after an event-route end reaches no
   * `pushTileBatch`, and the untiled handle is cancelled -- `endCandidateSession`'s new
   * `cancelUntiledStream()` call, so the untiled `onBatch`'s existing `untiledStreamHandle !==
   * stream` check drops it (the same mechanism a supersede already relies on).
   *
   * RECORDED MUTATION (SH16, registered): `endCandidateSession` omits `cancelUntiledStream()`.
   * Expected/observed failure: `cancelMock` is never called for the untiled handle, and (because
   * `untiledStreamHandle` is never cleared) a late batch on it would still be admitted --
   * this test's first assertion catches the omission directly.
   */
  it("SH16: an untiled batch after an event-route end reaches no pushTileBatch, and the untiled handle is cancelled", async () => {
    const canvas = fakeCanvas();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null });
    await session.reissueUnrestricted(null, null);
    const sink = lastSink();
    cancelMock.mockClear();
    (canvas.pushTileBatch as ReturnType<typeof vi.fn>).mockClear();

    session.manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    expect(cancelMock).toHaveBeenCalledWith("sh_1");

    // The old socket delivering late, on the still-registered sink.
    sink.onBatch(new Uint8Array([1, 2, 3]), true);
    expect(canvas.pushTileBatch).not.toHaveBeenCalled();
  });
});

// open-first-look-fills-fit-view, `governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md` §4: after a first
// look that ends Completed with no plan this generation, the session plans the box the canvas shows (`shownViewportBbox`) from that
// terminal. Committed at the form's step S3, before the change; the form's §5 names what each test does at the base.
describe("the first look plans its shown view at its Completed terminal (open-first-look-fills-fit-view)", () => {
  beforeEach(() => {
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  // A first look whose batches union to {0,0,0,0} freezes a frame with origin (-1, -1) and 0.125-wide cells at the default level
  // (this file's "Item B" block). SHOWN_BOX covers two cells, both issued at once (MAX_IN_FLIGHT_TILE_STREAMS is 3);
  // PENDING_BOX covers one other cell.
  const SHOWN_BOX: AuthoritativeBbox = { xmin: -0.99, ymin: -0.99, xmax: -0.8, ymax: -0.9 };
  const PENDING_BOX: AuthoritativeBbox = { xmin: -0.5, ymin: -0.5, xmax: -0.45, ymax: -0.45 };
  const FEATURES = 7;
  const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };
  type Session = ReturnType<typeof startCandidateArmSession>;

  /** The untiled look (bbox null) is minted as the next handle of `untiled`, a tile query as the next of `tiles`; past the end of
   * its list a query never resolves. */
  function routeQueries(untiled: string[], tiles: string[] = []): void {
    viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
      const stream = bbox === null ? untiled.shift() : tiles.shift();
      return stream === undefined ? new Promise(() => {}) : Promise.resolve({ stream });
    });
  }
  function sinkFor(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink;
  }
  const startedHandles = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle);
  const viewPlannedLines = (): unknown[][] => logSessionEventMock.mock.calls.filter((c) => c[0] === "candidate-first-look-view-planned");
  const settleMints = async (): Promise<void> => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
  };
  async function underFakeTimers(body: () => Promise<void>): Promise<void> {
    vi.useFakeTimers();
    await body().finally(() => vi.useRealTimers());
  }

  /** The fake of "The seam" (§4): built by `fakeCanvas`, typed against the real `WorkingCanvasHandle`, with no cast. A tile reads
   * complete once marked complete, until `clearAllTiles`; with `allComplete` every tile reads complete from the start. */
  function firstLookCanvas(opts: { shown?: AuthoritativeBbox | null; allComplete?: boolean } = {}) {
    const complete = new Set<string>();
    const shown = opts.shown === undefined ? SHOWN_BOX : opts.shown;
    const isComplete = (tileKey: string): boolean => opts.allComplete === true || complete.has(tileKey);
    const applyTileViewportContext = vi.fn<WorkingCanvasHandle["applyTileViewportContext"]>(() => true);
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn(() => ({ ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } })),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: 10, totalResidentFeatures: FEATURES })),
      isTileResidentInCandidateSet: vi.fn(isComplete),
      isTileCompleteInCandidateSet: vi.fn(isComplete),
      markTileComplete: vi.fn((tileKey: string) => void complete.add(tileKey)),
      clearAllTiles: vi.fn(() => complete.clear()),
      applyTileViewportContext,
      shownViewportBbox: vi.fn((): AuthoritativeBbox | null => shown),
    });
    return { canvas, applyTileViewportContext };
  }
  function start(canvas: WorkingCanvasHandle, extra: Partial<Parameters<typeof startCandidateArmSession>[0]> = {}): Session {
    return startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, columns: null, ...extra });
  }
  /** Issues a first look through `reissueUnrestricted` (the open's seam, and Apply's, Clear's and the Colour-by refill's) and
   * delivers one batch that carries geometry. */
  async function openFirstLook(session: Session, handle: string, filter: Filter | null = null): Promise<void> {
    await session.reissueUnrestricted(null, filter);
    sinkFor(handle).onBatch(new Uint8Array([1]), true);
  }
  /** A session on `firstLookCanvas(opts)` whose first look, minted as `untiled[0]`, has delivered one batch; tile queries mint as
   * sh_t1, then sh_t2. */
  async function opened(opts: Parameters<typeof firstLookCanvas>[0] = {}, extra: Parameters<typeof start>[1] = {}, untiled = ["sh_1"]) {
    const { canvas, applyTileViewportContext } = firstLookCanvas(opts);
    const session = start(canvas, extra);
    routeQueries(untiled, ["sh_t1", "sh_t2"]);
    await openFirstLook(session, untiled[0]);
    return { session, apply: applyTileViewportContext };
  }
  const coverOf = (session: Session, box: AuthoritativeBbox): string[] =>
    tilesCoveringBbox(session.manager.gridFrame!, session.manager.activeLevel, box).map(tileKeyToString);
  /** Runs `terminal`, then asserts that nothing planned inside it. */
  function expectNoPlanAt(apply: ReturnType<typeof firstLookCanvas>["applyTileViewportContext"], terminal: () => void): void {
    apply.mockClear();
    viewportQueryMock.mockClear();
    logSessionEventMock.mockClear();
    terminal();
    expect(apply, "no plan reached the canvas").not.toHaveBeenCalled();
    expect(viewportQueryMock, "no tile was queried").not.toHaveBeenCalled();
    expect(viewPlannedLines(), "no planned line").toEqual([]);
  }

  // M-U1 (§4): delete the block. Expected failure: no tile query.
  it("U-FL1: a first look that ends Completed with no plan plans the box the canvas shows, synchronously in its terminal, with no onViewportChanged and no timer advanced", () =>
    underFakeTimers(async () => {
      const { session, apply } = await opened();
      viewportQueryMock.mockClear();
      logSessionEventMock.mockClear();

      sinkFor("sh_1").onTerminal(COMPLETED);

      expect(session.manager.gridFrame, "the terminal froze the frame").not.toBeNull();
      const covering = coverOf(session, SHOWN_BOX);
      expect(covering).toHaveLength(2);
      expect(apply, "one plan, in the terminal").toHaveBeenCalledTimes(1);
      expect(apply.mock.calls[0][0], "of the shown box").toEqual(covering);
      expect(viewportQueryMock, "one viewport_query per covering tile").toHaveBeenCalledTimes(covering.length);
      for (const call of viewportQueryMock.mock.calls) {
        expect(call[1], "a tile's bbox").not.toBeNull();
        expect(call[3], "a tile query carries no row limit").toBeNull();
      }
      expect(viewPlannedLines()).toHaveLength(1);
    }));

  // M-U2 (§4): drop term (vii); the (a) case before the mint fails. M-U2g: drop term (iv); (g) fails, with two status emits.
  const U_FL2_CASES: Array<{ name: string; run: () => Promise<void> }> = [
    {
      name: "U-FL2 (a): no plan at the terminal when relinquishFill() ran while the frameless look streamed",
      run: async () => {
        const { session, apply } = await opened();
        session.relinquishFill();
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal(COMPLETED));
      },
    },
    {
      name: "U-FL2 (a): no plan at the terminal when relinquishFill() ran after the look was issued and before its ticket was minted",
      run: async () => {
        const { canvas, applyTileViewportContext } = firstLookCanvas();
        const session = start(canvas);
        routeQueries([]);
        let mint: (ticket: { stream: string }) => void = () => {};
        viewportQueryMock.mockImplementationOnce(() => new Promise((resolve) => (mint = resolve)));
        const issued = session.reissueUnrestricted(null, null);
        session.relinquishFill();
        mint({ stream: "sh_1" });
        await issued;
        sinkFor("sh_1").onBatch(new Uint8Array([1]), true);
        expectNoPlanAt(applyTileViewportContext, () => sinkFor("sh_1").onTerminal(COMPLETED));
      },
    },
    {
      name: "U-FL2 (b): no plan at the terminal when stop() ran first",
      run: async () => {
        const { session, apply } = await opened();
        await session.stop();
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal(COMPLETED));
      },
    },
    {
      name: "U-FL2 (c): no plan at a terminal that is not Completed, and S1's emission is unchanged",
      run: async () => {
        const onResidencyStatusChange = vi.fn<(event: ResidencyStatusEvent) => void>();
        const { apply } = await opened({}, { onResidencyStatusChange });
        onResidencyStatusChange.mockClear();
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" }));
        expect(onResidencyStatusChange.mock.calls, "S1's sentence, alone").toEqual([
          [{ kind: "candidate-within-budget", residentFeatureCount: FEATURES, settled: "partial-failure" }],
        ]);
      },
    },
    {
      name: "U-FL2 (d): no plan at an orphan's terminal, arriving after reissueUnrestricted minted the next look",
      run: async () => {
        const { session, apply } = await opened({}, {}, ["sh_1", "sh_2", "sh_3"]);
        sinkFor("sh_1").onTerminal(COMPLETED); // the frame now exists, and survives every reissue
        await openFirstLook(session, "sh_2");
        await session.reissueUnrestricted(null, null); // sh_3 is the current look; sh_2 is orphaned
        expectNoPlanAt(apply, () => sinkFor("sh_2").onTerminal(COMPLETED));
      },
    },
    {
      name: "U-FL2 (e): no plan at the terminal when the canvas's shown box is null",
      run: async () => {
        const { apply } = await opened({ shown: null });
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal(COMPLETED));
      },
    },
    {
      name: "U-FL2 (f): with a change pending at the terminal, exactly one plan runs in total, of the pending box, after the debounce",
      run: async () => {
        const { session, apply } = await opened();
        session.onViewportChanged(PENDING_BOX); // before the frame: accepted for the debounce
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal(COMPLETED));
        await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
        expect(apply, "one plan in total").toHaveBeenCalledTimes(1);
        expect(apply.mock.calls[0][0], "of the pending box").toEqual(coverOf(session, PENDING_BOX));
      },
    },
    {
      name: "U-FL2 (g): no plan at the terminal when a plan already ran this generation; S1's emitResidencyStatus runs and this block does not",
      run: async () => {
        const onResidencyStatusChange = vi.fn<(event: ResidencyStatusEvent) => void>();
        const { session, apply } = await opened({ allComplete: true }, { onResidencyStatusChange }, ["sh_1", "sh_2"]);
        sinkFor("sh_1").onTerminal(COMPLETED);
        await openFirstLook(session, "sh_2"); // the frame survives the reissue, so a pan plans while this look runs
        session.onViewportChanged(SHOWN_BOX);
        await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
        expect(apply, "the pan planned during the look").toHaveBeenCalled();
        onResidencyStatusChange.mockClear();
        expectNoPlanAt(apply, () => sinkFor("sh_2").onTerminal(COMPLETED));
        await flush();
        expect(onResidencyStatusChange.mock.calls, "one status emit, S1's").toEqual([
          [{ kind: "candidate-within-budget", residentFeatureCount: FEATURES, settled: "complete" }],
        ]);
      },
    },
    {
      name: "U-FL2 (h): no plan when the session ended: the look's own terminal says the source changed",
      run: async () => {
        const { apply } = await opened();
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal({ kind: "ProducerFailed", detail: REAL_SOURCE_CHANGED_TERMINAL_DETAIL }));
      },
    },
    {
      name: "U-FL2 (h): no plan at the look's Completed terminal when the session ended by another route first",
      run: async () => {
        const { session, apply } = await opened();
        session.manager.notifySessionEnded(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);
        expectNoPlanAt(apply, () => sinkFor("sh_1").onTerminal(COMPLETED));
      },
    },
  ];
  for (const testCase of U_FL2_CASES) it(testCase.name, () => underFakeTimers(testCase.run));

  // M-U3 (§4): call `manager.onCameraChange` directly in place of `handleViewportChange`. Expected failure: no settled status.
  it("U-FL3: when every covering stream of that plan completes, the status settles complete-in-view and residencyStatusText renders that sentence", () =>
    underFakeTimers(async () => {
      const onResidencyStatusChange = vi.fn<(event: ResidencyStatusEvent) => void>();
      await opened({}, { onResidencyStatusChange });
      sinkFor("sh_1").onTerminal(COMPLETED);
      await settleMints();
      expect(startedHandles(), "the terminal's plan started both covering streams").toEqual(["sh_1", "sh_t1", "sh_t2"]);

      sinkFor("sh_t1").onBatch(new Uint8Array([2]), true);
      sinkFor("sh_t1").onTerminal(COMPLETED);
      const settledComplete = expect.objectContaining({ settled: "complete" });
      expect(onResidencyStatusChange, "not settled while a covering tile streams").not.toHaveBeenCalledWith(settledComplete);
      sinkFor("sh_t2").onBatch(new Uint8Array([3]), true);
      sinkFor("sh_t2").onTerminal(COMPLETED);

      await flush();
      const events = onResidencyStatusChange.mock.calls.map((c) => c[0]);
      expect(events.at(-1)).toEqual({ kind: "candidate-within-budget", residentFeatureCount: FEATURES, settled: "complete" });
      expect(residencyStatusText(reduceEvents(events)!)).toBe(`Showing all features in view. ${FEATURES} features loaded, including any outside the view.`);
    }));

  // M-U1 (§4) fails this test too.
  it("U-FL5: after a settled plan, reissueUnrestricted(null, f) -- Apply's, Clear's and the Colour-by refill's seam -- ends Completed and one plan of the shown box runs under f", () =>
    underFakeTimers(async () => {
      const onResidencyStatusChange = vi.fn<(event: ResidencyStatusEvent) => void>();
      const { session, apply } = await opened({}, { onResidencyStatusChange });
      sinkFor("sh_1").onTerminal(COMPLETED);
      session.onViewportChanged(SHOWN_BOX); // the generation before settles through a pan, at the base as at the head
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
      for (const handle of ["sh_t1", "sh_t2"]) {
        sinkFor(handle).onBatch(new Uint8Array([2]), true);
        sinkFor(handle).onTerminal(COMPLETED);
      }
      await flush();
      expect(onResidencyStatusChange.mock.calls.at(-1)?.[0], "the plan before the reissue settled").toEqual({
        kind: "candidate-within-budget",
        residentFeatureCount: FEATURES,
        settled: "complete",
      });

      const f = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
      routeQueries(["sh_2"]);
      await openFirstLook(session, "sh_2", f);
      apply.mockClear();
      logSessionEventMock.mockClear();
      sinkFor("sh_2").onTerminal(COMPLETED);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS); // nothing else plans after it

      const covering = coverOf(session, SHOWN_BOX);
      expect(apply, "one plan").toHaveBeenCalledTimes(1);
      expect(apply.mock.calls[0][0], "of the shown box").toEqual(covering);
      const tileQueries = viewportQueryMock.mock.calls.filter((c) => c[1] !== null);
      expect(tileQueries).toHaveLength(covering.length);
      for (const call of tileQueries) expect(call[4], "issued under f").toBe(f);
      expect(viewPlannedLines()).toHaveLength(1);
    }));

  // M-U5 (§4): route the block through the debounced accept. Expected failure: a reset at the terminal.
  it("U-FL6: across that terminal the scan events hold no reset until the last covering tile ends, then exactly one", () =>
    underFakeTimers(async () => {
      const applyScanEvent = vi.fn<NonNullable<Parameters<typeof startCandidateArmSession>[0]["applyScanEvent"]>>();
      await opened({}, { applyScanEvent });
      expect(applyScanEvent.mock.calls.map((c) => c[0].kind), "the first look made the scan live").toEqual(["issued"]);
      applyScanEvent.mockClear();

      sinkFor("sh_1").onTerminal(COMPLETED);
      expect(applyScanEvent, "no reset at the first look's terminal").not.toHaveBeenCalled();
      await settleMints();
      sinkFor("sh_t1").onBatch(new Uint8Array([2]), true);
      sinkFor("sh_t1").onTerminal(COMPLETED);
      expect(applyScanEvent, "no reset while the last covering tile streams").not.toHaveBeenCalled();
      sinkFor("sh_t2").onBatch(new Uint8Array([3]), true);
      sinkFor("sh_t2").onTerminal(COMPLETED);
      await flush();
      expect(applyScanEvent.mock.calls).toEqual([[{ kind: "reset" }]]);
    }));

  // RECORDED MUTATION M1: delete the re-plan of `handleViewportChange`'s E-1 block (the second `manager.onCameraChange` and its counting), keeping the clearing event.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the shown view's own tiles are issued at the terminal: expected [ 'sh_1' ] to include 'sh_t1'. Reverted after observing.
  // RECORDED MUTATION F-1 CONTROL: move that re-plan above `manager.setOverBudget(!fits, ...)`, so it runs under the flag with no headroom.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the shown view's own tiles are issued at the terminal: expected [ 'sh_1' ] to include 'sh_t1'. Reverted after observing.
  it("E-1, the first-look route: a first look trimmed to the render budget issues its shown view's own tiles at its Completed terminal", () =>
    underFakeTimers(async () => {
      const complete = new Set<string>();
      const resident = new Set<string>();
      const state = { residentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.95), evictedAtPlan: 0 };
      let trimNext = true;
      const canvas = fakeCanvas({
        pushTileBatch: vi.fn((tileKey: string) => {
          resident.add(tileKey);
          const trimmed = trimNext;
          trimNext = false;
          return { ...OK_INGEST, overBudget: trimmed, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } };
        }),
        getResidentCounts: vi.fn(() => ({ totalResidentVertices: state.residentVertices, totalResidentFeatures: FEATURES })),
        isTileResidentInCandidateSet: vi.fn((tileKey: string) => complete.has(tileKey)),
        isTileCompleteInCandidateSet: vi.fn((tileKey: string) => complete.has(tileKey)),
        markTileComplete: vi.fn((tileKey: string) => void complete.add(tileKey)),
        clearAllTiles: vi.fn(() => complete.clear()),
        applyTileViewportContext: vi.fn(evictingContext(state, resident)),
        shownViewportBbox: vi.fn((): AuthoritativeBbox | null => SHOWN_BOX),
      });
      const session = start(canvas);
      routeQueries(["sh_1"], ["sh_t1", "sh_t2"]);
      await openFirstLook(session, "sh_1");
      expect(session.manager.overBudget, "the trimmed first look raises the flag").toBe(true);

      sinkFor("sh_1").onTerminal(COMPLETED);
      await settleMints();

      expect(session.manager.overBudget, "the shown view fits").toBe(false);
      expect(state.evictedAtPlan, "the real eviction frees nothing at the terminal's plan").toBe(0);
      expect(startedHandles(), "the shown view's own tiles are issued at the terminal").toContain("sh_t1");
      expect(startedHandles(), "the shown view's own tiles are issued at the terminal").toContain("sh_t2");
    }));
});

/** E-1 (F-1): the canvas's rule at a camera change, for a stub. `applyTileViewportContext` runs the real `planTileEviction` on the
 * call's own inputs (`incomingVertices: 0`, as the handle does) and lowers `state.residentVertices` by what that evicts; what it
 * evicts is counted in `state.evictedAtPlan`. It returns `true`: at the plans these tests make nothing is partial in the view. */
function evictingContext(
  state: { residentVertices: number; evictedAtPlan: number },
  resident: Set<string>
): WorkingCanvasHandle["applyTileViewportContext"] {
  return (coveringTileKeys, _viewCentre, _extraProtectedKeys, viewportMembership) => {
    const share = resident.size === 0 ? 0 : state.residentVertices / resident.size;
    const plan = planTileEviction({
      residentTileKeys: [...resident],
      tileVertices: () => share,
      viewportTileKeys: viewportMembership ?? new Set(coveringTileKeys),
      incomingVertices: 0,
      currentTotalVertices: state.residentVertices,
      maxResidentVertices: MAX_RESIDENT_VERTICES,
      distanceToViewCentre: () => 0,
      reservedTileKeys: new Set([INITIAL_TILE_KEY]),
    });
    for (const tileKey of plan.evict) resident.delete(tileKey);
    state.residentVertices -= share * plan.evict.length;
    state.evictedAtPlan += plan.evict.length;
    return true;
  };
}

// E-1: the session's own order (plan, then the canvas context, then the flag) around a pan out of a paused over-budget view.
describe("E-1: a pan after a paused over-budget view", () => {
  beforeEach(() => {
    viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1" });
    cancelMock.mockReset().mockResolvedValue({ state: "requested" });
    dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
    startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  });

  function sinkForHandle(handle: string): StreamSink {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for handle ${handle}`);
    return call[0].sink as StreamSink;
  }

  const VIEW_1 = { xmin: -1, ymin: -1, xmax: -0.75, ymax: -0.75 }; // cells 0..1 by 0..1 of the zero-span anchor's frame
  const PANNED_VIEW = { xmin: 0, ymin: 0, xmax: 0.25, ymax: 0.25 }; // cells 8..9 by 8..9, disjoint from VIEW_1
  const ANCHOR_BATCH = { ...OK_INGEST, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 } };

  /** Reaches the paused view: VIEW_1's tiles A, B, C are issued and D is queued; A's batch trips the budget and A self-cancels; C
   * delivers a batch and completes; B does the same when `bCompletes`, else B stays in flight with no batch. The canvas stub lowers
   * the resident total only through `evictingContext` (F-1). */
  async function reachPausedView(bCompletes: boolean) {
    const resident = new Set<string>();
    const state = { residentVertices: Math.ceil(MAX_RESIDENT_VERTICES * 0.95), evictedAtPlan: 0, trimNext: false }; // above the 0.9 margin: no headroom
    const completeTileKeys = new Set<string>();
    const canvas = fakeCanvas({
      pushTileBatch: vi.fn((tileKey: string) => {
        resident.add(tileKey);
        const trimmed = state.trimNext;
        state.trimNext = false;
        return trimmed ? { ...ANCHOR_BATCH, overBudget: true } : ANCHOR_BATCH;
      }),
      getResidentCounts: vi.fn(() => ({ totalResidentVertices: state.residentVertices, totalResidentFeatures: 7 })),
      applyTileViewportContext: vi.fn(evictingContext(state, resident)),
      isTileResidentInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
      isTileCompleteInCandidateSet: vi.fn((tileKey: string) => completeTileKeys.has(tileKey)),
      markTileComplete: vi.fn((tileKey: string) => completeTileKeys.add(tileKey)),
      markTilePartial: vi.fn((tileKey: string) => completeTileKeys.delete(tileKey)),
    });
    const coveringOfLastPlan = () => (canvas.applyTileViewportContext as ReturnType<typeof vi.fn>).mock.calls.at(-1)![0] as string[];
    const onResidencyStatusChange = vi.fn();
    const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas, onResidencyStatusChange, columns: null });
    await session.reissueUnrestricted(null, null);
    lastSink().onBatch(new Uint8Array([1]), true);
    completeUntiledLook();

    viewportQueryMock.mockReset();
    viewportQueryMock.mockResolvedValueOnce({ stream: "sh_a" }).mockResolvedValueOnce({ stream: "sh_b" }).mockResolvedValueOnce({ stream: "sh_c" });
    session.onViewportChanged(VIEW_1);
    await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);
    const covering1 = coveringOfLastPlan();
    expect(covering1, "VIEW_1 covers four tiles").toHaveLength(4);

    state.trimNext = true;
    sinkForHandle("sh_a").onBatch(new Uint8Array([2]), true);
    for (const handle of bCompletes ? ["sh_b", "sh_c"] : ["sh_c"]) {
      sinkForHandle(handle).onBatch(new Uint8Array([3]), true);
      sinkForHandle(handle).onTerminal({ kind: "Completed", detail: "" });
    }
    return { session, canvas, state, onResidencyStatusChange, covering1, coveringOfLastPlan };
  }

  // History: red before this fix, observed at 48bd4cd397872fa0eff67bbeba9fc775df8a0a4d by the seam piece (it then carried `{ fails: true }`); the mark is removed here.
  // RECORDED MUTATION M1: delete the re-plan of `handleViewportChange`'s E-1 block (the second `manager.onCameraChange` and its counting), keeping the clearing event.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality. Reverted after observing.
  // RECORDED MUTATION F-1 CONTROL: move that re-plan above `manager.setOverBudget(!fits, ...)`, so it runs under the flag with no headroom.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality. Reverted after observing.
  // RECORDED MUTATION M3: delete the send of `candidate-fill-progress` in that block.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the paused sentence is cleared at the pan: expected [] to deeply equal [ { kind: 'candidate-fill-progress' } ]. Reverted after observing.
  it("E-1: after a paused over-budget view, a pan whose new view fits issues that view's own tiles with no further camera change", async () => {
    vi.useFakeTimers();
    try {
      const { session, state, onResidencyStatusChange, covering1, coveringOfLastPlan } = await reachPausedView(true);
      expect(session.manager.overBudget, "the paused view holds the over-budget flag").toBe(true);
      expect(session.manager.queuedCount, "tile D waits in the queue").toBe(1);
      expect(session.manager.inFlightCount, "no stream is in flight").toBe(0);
      expect(onResidencyStatusChange.mock.calls.at(-1)![0], "the paused view's last status carries stalled").toMatchObject({
        kind: "candidate-over-budget",
        stalled: true,
      });

      // The pan: one camera change through the session's debounce, none after it.
      const statusCallsBeforePan = onResidencyStatusChange.mock.calls.length;
      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      session.onViewportChanged(PANNED_VIEW);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      const covering2 = coveringOfLastPlan();
      expect(covering2.some((tileKey) => covering1.includes(tileKey)), "the new view shares no tile with VIEW_1").toBe(false);
      expect(state.evictedAtPlan, "the real eviction frees nothing at the pan").toBe(0);
      expect(state.residentVertices, "no headroom after the canvas context").toBeGreaterThanOrEqual(MAX_RESIDENT_VERTICES * 0.9);
      expect(session.manager.overBudget, "the new view fits").toBe(false);
      expect(viewportQueryMock.mock.calls.length, "the new view's own tiles are issued after the pan").toBe(MAX_IN_FLIGHT_TILE_STREAMS);
      expect(session.manager.trackedTileCount, "every tile of the new view is tracked").toBe(covering2.length);
      expect(
        onResidencyStatusChange.mock.calls.slice(statusCallsBeforePan).map((c) => c[0]),
        "the paused sentence is cleared at the pan"
      ).toEqual([{ kind: "candidate-fill-progress" }]);
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION M1: delete the re-plan of `handleViewportChange`'s E-1 block (the second `manager.onCameraChange` and its counting), keeping the clearing event.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality. Reverted after observing.
  // RECORDED MUTATION F-1 CONTROL: move that re-plan above `manager.setOverBudget(!fits, ...)`, so it runs under the flag with no headroom.
  // OBSERVED AT 9102b7f36439416f2eea5cc0977f126042195bfc: AssertionError: the new view's own tiles are issued after the pan: expected +0 to be 3 // Object.is equality. Reverted after observing.
  it("E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change", async () => {
    vi.useFakeTimers();
    try {
      const { session, canvas, state, covering1, coveringOfLastPlan } = await reachPausedView(false);
      expect(session.manager.overBudget, "the paused view holds the over-budget flag").toBe(true);
      expect(session.manager.inFlightCount, "B is still in flight").toBe(1);

      viewportQueryMock.mockReset().mockImplementation(() => new Promise(() => {}));
      session.onViewportChanged(PANNED_VIEW);
      await vi.advanceTimersByTimeAsync(VIEWPORT_QUERY_MIN_INTERVAL_MS);

      const covering2 = coveringOfLastPlan();
      expect(canvas.clearTile, "the pan clears B, which held nothing").toHaveBeenCalledTimes(1);
      expect(covering2.some((tileKey) => covering1.includes(tileKey)), "the new view shares no tile with VIEW_1").toBe(false);
      expect(session.manager.overBudget, "the new view fits").toBe(false);
      expect(state.evictedAtPlan, "the real eviction frees nothing at the pan").toBe(0);
      expect(viewportQueryMock.mock.calls.length, "the new view's own tiles are issued after the pan").toBe(MAX_IN_FLIGHT_TILE_STREAMS);
      expect(session.manager.trackedTileCount, "every tile of the new view is tracked").toBe(covering2.length);
    } finally {
      vi.useRealTimers();
    }
  });
});
