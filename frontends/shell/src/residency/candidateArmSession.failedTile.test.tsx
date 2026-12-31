// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A tile whose stream failed after it had delivered rows is asked for again and does not read complete (`governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`,
 * section 4.1): the real session, manager and `WorkingCanvas` (deck's `Deck` alone replaced); only the kernel's boundary, the session log and the residency instrument are mocked, as in
 * `candidateArmSession.lostRows.test.tsx`, whose harness and scene this file repeats (section 3.1). The cap is 19 vertices. A is tile 7:7, T is 7:8, V is 7:9; each row is one ring of 4 vertices.
 * Row 1 is the first look's; row 2 lies across A and T, row 5 in A only, rows 3 and 4 in T only, rows 7 and 8 in V only. S lies inside T, S2 meets T and V, SV lies inside V.
 */

import { Field, FixedSizeList, Float64, List, Table, tableToIPC, Uint64, vectorFromArray } from "apache-arrow";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) { this.props = { ...props }; }
    setProps(props: Record<string, unknown>): void { Object.assign(this.props, props); }
    pickObject(): unknown { return null; }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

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

vi.mock("../instrument/residencyInstrument", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../instrument/residencyInstrument")>();
  return { ...actual, recordResidencyStreamIssued: vi.fn(), recordResidencyTileRequested: vi.fn(), recordResidencyStreamEnded: vi.fn(), recordResidencyBatchArrived: vi.fn() };
});

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: logSessionEventMock };
});

// The cap the real ingest compares against, lowered for this file only (both the canvas and the session read it from this module).
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 19 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { SkpCallError } from "../skp/client";
import { decodeHexF64 } from "../skp/codec";
import type { StreamSink } from "../streaming/transport";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSession } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Terminal = Parameters<StreamSink["onTerminal"]>[0];
const COMPLETED: Terminal = { kind: "Completed", detail: "" };
const PRODUCER_FAILED: Terminal = { kind: "ProducerFailed", detail: "engine.wkb: a point cut short" };
const TRANSPORT_FAILED: Terminal = { kind: "TransportFailed", detail: "the connection was lost" };
const A = "7:7";
const T = "7:8";
const V = "7:9";
const FIRST_LOOK_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };
/** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
/** `SETTLED_PARTIAL_FAILURE_TEXT`, as shown. */
const FAILED = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.";
const NOTHING = "(the status line shows nothing)";
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
const OVER_BUDGET_SETTLED = /^Showing \d+ features — parts of this view are not drawn, to stay within the render budget\. Zoom in to see more detail\. Filling has finished for this view — the render budget is full; pan or zoom to see other areas\.$/;

const fsl = new FixedSizeList(2, new Field("xy", new Float64(), false));
const polygonType = new List(new Field("rings", new List(new Field("vertices", fsl, false)), false));

interface Row {
  id: bigint;
  box: AuthoritativeBbox;
}

/** The engine's envelope shape as `attributeBatchIpc` writes it, with each row's own box: one ring of 4 vertices per row. */
function rowsIpc(rows: Row[]): Uint8Array {
  const rings = rows.map(({ box }) => [[[box.xmin, box.ymin], [box.xmax, box.ymin], [box.xmax, box.ymax], [box.xmin, box.ymin]] as Array<[number, number]>]);
  const table = new Table({ id: vectorFromArray(rows.map((r) => r.id), new Uint64()), geometry: vectorFromArray(rings, polygonType) });
  table.schema.metadata.set("frame", EXPECTED_FRAME);
  table.schema.metadata.set("geometry_encoding", ENCODING_POLYGON);
  table.schema.metadata.set("attribute_columns", JSON.stringify([]));
  return tableToIPC(table, "stream");
}

let container: HTMLDivElement;
let root: Root;
let live: CandidateArmSession | null = null;

beforeEach(() => {
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockReset();
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(async () => {
  if (live !== null) await act(async () => void (await live!.stop()));
  live = null;
  act(() => root.unmount());
  container.remove();
});

/** The microtasks a mint, an attach and a start take, inside `act` so the canvas's own state settles. */
async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}

function shrunk(box: AuthoritativeBbox, factor: number): AuthoritativeBbox {
  const [cx, cy, hx, hy] = [(box.xmin + box.xmax) / 2, (box.ymin + box.ymax) / 2, ((box.xmax - box.xmin) / 2) * factor, ((box.ymax - box.ymin) / 2) * factor];
  return { xmin: cx - hx, ymin: cy - hy, xmax: cx + hx, ymax: cy + hy };
}

/** The status line as the app folds it: every event through `nextResidencyStatus`; its words, or `NOTHING`. */
function wordsOf(events: ResidencyStatusEvent[]): string {
  let shown: ResidencyStatus | null = null;
  for (const event of events) shown = nextResidencyStatus(event, shown);
  return shown === null ? NOTHING : residencyStatusText(shown);
}
const overBudgetEvents = (events: ResidencyStatusEvent[]): ResidencyStatusEvent[] => events.filter((event) => event.kind === "candidate-over-budget");

/**
 * The real session on the real canvas: the first look delivers row 1 (4 vertices) and ends with `lookTerminal` (default `Completed`), which freezes the frame (origin -0.5, cell 0.125, the medium level);
 * a `Completed` look plans the shown view. `deliver`/`end`/`fail` act on a tile's stream by its handle; `drain` answers every outstanding stream except those of the tiles `hold` names;
 * `showExactly` fits so that the shown box lands on `view`, then waits for the session's own debounce: one plan; `refuse(tileKey, n)` refuses the next n queries for the tile with `engine.connections_exhausted`.
 */
async function openRig(opts: { lookTerminal?: Terminal } = {}) {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre",
    onHover: vi.fn(), onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(), onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox),
    onViewportWithinLastQuery: vi.fn(), onViewShown: vi.fn(), style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));

  const events: ResidencyStatusEvent[] = [];
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas: ref.current!,
    columns: null,
    onResidencyStatusChange: (event) => void events.push(event),
    applyScanEvent: () => {},
  });
  holder.session = session;
  live = session;

  const keyOfWire = (wire: { xmin: string; ymin: string }): string => {
    const frame = session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, session.manager.activeLevel);
    return tileKeyToString({ row: Math.round((decodeHexF64(wire.ymin) - frame.originY) / cell), col: Math.round((decodeHexF64(wire.xmin) - frame.originX) / cell) });
  };
  const refusals = new Map<string, number>();
  const tileOf = new Map<string, string>();
  const queryKeys: string[] = [];
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) return Promise.resolve({ stream: "sh_first" });
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    queryKeys.push(key);
    if ((refusals.get(key) ?? 0) > 0) {
      refusals.set(key, refusals.get(key)! - 1);
      return Promise.reject(new SkpCallError({ code: "engine.connections_exhausted", message: "refused for the test", fields: {} }));
    }
    const stream = `sh_t${tileOf.size + 1}`;
    tileOf.set(stream, key);
    return Promise.resolve({ stream });
  });
  const sinkFor = (handle: string): StreamSink => {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for ${handle}`);
    return call[0].sink as StreamSink;
  };
  const answered = new Set<string>(["sh_first"]);
  const cancelled = (): string[] => cancelMock.mock.calls.map((c) => String(c[0]));
  const outstanding = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string).filter((h) => !answered.has(h) && !cancelled().includes(h));
  const keyOf = (handle: string): string => tileOf.get(handle)!;

  await act(async () => {
    await session.reissueUnrestricted(null, null);
  });
  act(() => {
    sinkFor("sh_first").onBatch(rowsIpc([{ id: 1n, box: FIRST_LOOK_BOX }]), true);
  });
  expect(ref.current!.getResidentCounts().totalResidentVertices, "setup: the first look's row is resident, 4 vertices").toBe(4);
  act(() => {
    sinkFor("sh_first").onTerminal(opts.lookTerminal ?? COMPLETED);
  });
  const frame = session.manager.gridFrame;
  expect(frame, "setup: the first look established the grid frame").not.toBeNull();

  return {
    canvas: () => ref.current!,
    session,
    events,
    frame: frame!,
    level: session.manager.activeLevel,
    handleFor: (tileKey: string) => outstanding().find((h) => keyOf(h) === tileKey),
    deliver: (handle: string, rows: Row[]) => act(() => sinkFor(handle).onBatch(rowsIpc(rows), true)),
    end: (handle: string) => {
      act(() => sinkFor(handle).onTerminal(COMPLETED));
      answered.add(handle);
    },
    fail: (handle: string, terminal: Terminal = PRODUCER_FAILED) => {
      act(() => sinkFor(handle).onTerminal(terminal));
      answered.add(handle);
    },
    refuse: (tileKey: string, times: number) => void refusals.set(tileKey, times),
    drain: async (answer: (handle: string, tileKey: string) => void, hold: string[] = []): Promise<void> => {
      let drained = false;
      for (let round = 0; round < 3000 && !drained; round++) {
        await settle();
        const open = outstanding().filter((h) => !hold.includes(keyOf(h)));
        if (open.length === 0) drained = true;
        for (const handle of open) {
          answered.add(handle);
          act(() => answer(handle, keyOf(handle)));
        }
      }
      await settle();
      expect(drained, "setup: the drive ended with no unheld tile query outstanding").toBe(true);
    },
    // A fit pads the box it is given: it is fitted as it is to measure the padding, then again scaled so that the shown box lands on `view`. Both fits come before the debounce runs.
    showExactly: async (view: AuthoritativeBbox): Promise<void> => {
      act(() => void ref.current!.fitToBbox!(view));
      const padded = ref.current!.shownViewportBbox!()!;
      act(() => void ref.current!.fitToBbox!(shrunk(view, (view.xmax - view.xmin) / (padded.xmax - padded.xmin))));
      await act(async () => {
        await new Promise<void>((resolve) => setTimeout(resolve, 250)); // the session's own debounce is 120 ms
      });
      await settle();
    },
    queries: (tileKey: string) => queryKeys.filter((k) => k === tileKey).length,
    ids: () => [...ref.current!.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b),
    words: () => wordsOf(events),
  };
}
type Rig = Awaited<ReturnType<typeof openRig>>;

function makeScene(rig: Pick<Rig, "frame" | "level">) {
  const aBox = tileBbox(rig.frame, rig.level, { row: 7, col: 7 });
  const c = aBox.xmax - aBox.xmin;
  const edge = aBox.xmax;
  const y0 = aBox.ymin;
  const box = (x0: number, x1: number): AuthoritativeBbox => ({ xmin: edge + x0 * c, xmax: edge + x1 * c, ymin: y0 + 0.3 * c, ymax: y0 + 0.5 * c });
  const scene = {
    shared: { id: 2n, box: box(-0.3, 0.3) }, // across the edge of A and T
    aOnly: { id: 5n, box: box(-0.7, -0.5) },
    t3: { id: 3n, box: box(0.4, 0.6) },
    t4: { id: 4n, box: box(0.65, 0.85) },
    v7: { id: 7n, box: box(1.1, 1.25) },
    v8: { id: 8n, box: box(1.3, 1.4) },
    s: { xmin: edge + 0.02 * c, xmax: edge + 0.98 * c, ymin: y0 + 0.14 * c, ymax: y0 + 0.86 * c }, // inside T only
    s2: { xmin: edge + 0.6 * c, xmax: edge + 1.4 * c, ymin: y0 + 0.2 * c, ymax: y0 + 0.8 * c }, // meets T and V, not A
    sV: { xmin: edge + 1.05 * c, xmax: edge + 1.95 * c, ymin: y0 + 0.14 * c, ymax: y0 + 0.86 * c }, // inside V only
  };
  const coverOf = (b: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame, rig.level, b).map(tileKeyToString).sort();
  expect(coverOf(scene.shared.box), "setup: row 2 touches A and T and nothing else").toEqual([A, T]);
  for (const [row, tile] of [[scene.aOnly, A], [scene.t3, T], [scene.t4, T], [scene.v7, V], [scene.v8, V]] as Array<[Row, string]>) {
    expect(coverOf(row.box), `setup: row ${row.id} lies in ${tile} only`).toEqual([tile]);
  }
  expect(coverOf(scene.s), "setup: S covers T only").toEqual([T]);
  expect(coverOf(scene.s2), "setup: S2 covers T and V and not A").toEqual([T, V]);
  expect(coverOf(scene.sV), "setup: SV covers V only").toEqual([V]);
  return scene;
}
type Scene = ReturnType<typeof makeScene>;

/** The first plan, with the tiles of `hold` left in flight; every other tile completes, with the rows `rowsFor` gives it or none. */
async function planOne(rig: Rig, hold: string[], rowsFor: Record<string, Row[]> = {}): Promise<void> {
  await rig.drain((handle, key) => {
    if (rowsFor[key]) rig.deliver(handle, rowsFor[key]);
    rig.end(handle);
  }, hold);
  for (const key of hold) expect(rig.handleFor(key), `setup: ${key}'s stream is in flight`).toBeDefined();
}

/** The common set-up: the first plan covers A, T and V; A and every other tile end clean with no rows; T and V stay in flight; the view moves to S, which lets V go. Returns T's stream. */
async function upToTheMove(rig: Rig, scene: Scene): Promise<string> {
  await planOne(rig, [T, V]);
  const hT = rig.handleFor(T)!;
  await rig.showExactly(scene.s);
  expect(rig.handleFor(V), "setup: V was let go by the move to S").toBeUndefined();
  expect(rig.queries(T), "setup: one query for T").toBe(1);
  return hT;
}

/** The common set-up, then T sends [2, 3] and ends with `terminal`. */
async function upToTheFailure(rig: Rig, scene: Scene, terminal: Terminal = PRODUCER_FAILED): Promise<void> {
  const hT = await upToTheMove(rig, scene);
  rig.deliver(hT, [scene.shared, scene.t3]);
  rig.fail(hT, terminal);
  await settle();
  expect(rig.words(), "setup: the failure sentence stands").toBe(FAILED);
  expect(rig.ids(), "setup: rows 1, 2 and 3 are resident").toEqual([1, 2, 3]);
  expect(rig.queries(T), "setup: no query for T after the failure").toBe(1);
}

/** The nth small move: a view inside T that differs from every earlier one, so the session plans once. */
const smallMove = (rig: Rig, scene: Scene, n: number): Promise<void> => rig.showExactly(shrunk(scene.s, 1 - 0.001 * n));

/** T's running stream sends [2, 3] and ends with `terminal`. */
async function failAgain(rig: Rig, scene: Scene, terminal: Terminal = PRODUCER_FAILED): Promise<void> {
  rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3]);
  rig.fail(rig.handleFor(T)!, terminal);
  await settle();
}

describe("a tile whose stream failed after it had delivered rows", () => {
  const askedAgainAfter = async (terminal: Terminal): Promise<void> => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene, terminal);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "the small move asks for T again: two queries").toBe(2);
    expect(rig.words(), "the status line shows nothing while T is fetched again").toBe(NOTHING);
    expect(rig.session.isFillComplete(), "the fill does not read complete").toBe(false);
    await failAgain(rig, scene, terminal);
    expect(rig.words(), "the failure sentence").toBe(FAILED);
  };
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M13): AssertionError: the status line shows nothing while T is fetched again: expected 'Filling has finished for this view, b…' to be '(the status line shows nothing)' Reverted after observing.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M2): AssertionError: the small move asks for T again: two queries: expected 1 to be 2 Reverted after observing.
  // RECORDED MUTATION (M13, the failed-tile form, section 4.4): in `emitResidencyStatus`, the `settled-partial-failure` branch sets `standingWithinBudgetComplete` to false, as on the base.
  // RECORDED MUTATION (M2, the failed-tile form, section 4.4): the `residency.isTileResident` accessor reads the canvas alone (`isTileCompleteInCandidateSet`), not `isTileWhole`.
  it("failed tile, F1: after a small move the tile is asked for again and the view does not read complete", () => askedAgainAfter(PRODUCER_FAILED));
  // RECORDED MUTATION (M6, the failed-tile form, section 4.4): in the manager's `onTerminal`, only a `ProducerFailed` end adds the tile to `tilesEndedShort`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M6): AssertionError: the small move asks for T again: two queries: expected 1 to be 2 Reverted after observing.
  it("failed tile, F2: a lost connection after rows is treated the same way", () => askedAgainAfter(TRANSPORT_FAILED));
  // RECORDED MUTATION (M11, the failed-tile form, section 4.4): a failure of the last tracked tile plans the shown view again by itself (`handleViewportChange`).
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M11): AssertionError: setup: the failure sentence stands: expected '(the status line shows nothing)' to be 'Filling has finished for this view, b…' Reverted after observing.
  it("failed tile, F3: a tile that fails every time is asked for once per camera change and the failure sentence returns", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    for (const move of [1, 2, 3]) {
      await smallMove(rig, scene, move);
      expect(rig.queries(T), `move ${move}: one more query for T`).toBe(move + 1);
      expect(rig.words(), `move ${move}: the status line shows nothing while T is fetched`).toBe(NOTHING);
      await failAgain(rig, scene);
      expect(rig.queries(T), `move ${move}: no query for T after the failure`).toBe(move + 1);
      expect(rig.words(), `move ${move}: the failure sentence`).toBe(FAILED);
    }
    expect(rig.queries(T), "four queries in all").toBe(4);
  });
  // RECORDED MUTATION (M5, the failed-tile form, section 4.4): a `Completed` end no longer deletes the tile from `tilesEndedShort`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M5): AssertionError: the status line says the view is complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("failed tile, F4: a clean end makes the view complete with every row there, and the tile is not asked for again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "the small move asks for T again: two queries").toBe(2);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids").toEqual([1, 2, 3, 4]);
    for (const move of [2, 3]) {
      await smallMove(rig, scene, move);
      expect(rig.queries(T), "no further query for T").toBe(2);
    }
  });
  // RECORDED MUTATION (M10, the failed-tile form, section 4.4): a failed end also calls `canvas.clearTile` for the tile.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M10): AssertionError: setup: rows 1, 2 and 3 are resident: expected [ 1 ] to deeply equal [ 1, 2, 3 ] Reverted after observing.
  it("failed tile, F5: the rows it delivered stay on the map through the next ask and a second failure", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    expect(rig.ids(), "rows 2 and 3 after the failure").toEqual([1, 2, 3]);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "the small move asks for T again: two queries").toBe(2);
    expect(rig.ids(), "rows 2 and 3 after the move").toEqual([1, 2, 3]);
    await failAgain(rig, scene);
    expect(rig.ids(), "rows 2 and 3 after the second failure").toEqual([1, 2, 3]);
  });
  // RECORDED MUTATION (M4, the failed-tile form, section 4.4): a failed end calls `canvas.markTilePartial` in place of adding the tile to `tilesEndedShort`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M4): AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal [] Reverted after observing.
  it("failed tile, F6: a failure raises no over-budget status", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "the small move asks for T again: two queries").toBe(2);
    await failAgain(rig, scene);
    expect(overBudgetEvents(rig.events), "no over-budget status over the run").toEqual([]);
  });
  // RECORDED MUTATION (CA1, the cut-area form, section 4.2): the old return put back in `applyTileViewportContext`, `return !plan.overBudget && !anyPartialInViewNow;`.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA1): AssertionError: the failure sentence: expected 'Showing 4 features — parts of this vi…' to be 'Filling has finished for this view, b…' Reverted after observing.
  it("failed tile, F7: a tile the budget had cut, whose next stream fails, shows the failed sentence where the view has room", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T], { [A]: [scene.shared, scene.aOnly] });
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    await settle();
    expect(rig.ids(), "setup: the cap cut T's batch; 16 vertices are resident").toEqual([1, 2, 3, 5]);
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "the move to S asks for T again: two queries").toBe(2);
    expect(overBudgetEvents(rig.events).length, "an over-budget event before the second stream").toBeGreaterThan(0);
    await failAgain(rig, scene);
    expect(rig.queries(T), "two queries for T").toBe(2);
    expect(rig.words(), "the failure sentence").toBe(FAILED);
  });
  // RECORDED MUTATION (M1, the failed-tile form, section 4.4): `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M1): AssertionError: the return to S asks for T again: two queries: expected 1 to be 2 Reverted after observing.
  it("failed tile, F8: a tile that failed, left the view and came back is asked for again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    await rig.showExactly(scene.sV);
    expect(rig.queries(V), "the move over V asks for V again: two queries").toBe(2);
    rig.deliver(rig.handleFor(V)!, [scene.v7]);
    rig.end(rig.handleFor(V)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.canvas().isTileResidentInCandidateSet(T), "T is still resident").toBe(true);
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "the return to S asks for T again: two queries").toBe(2);
    await failAgain(rig, scene);
    expect(rig.words(), "the failure sentence").toBe(FAILED);
  });
  // RECORDED MUTATION (M3, the failed-tile form, section 4.4): `isFillComplete` reads the canvas alone (`isTileCompleteInCandidateSet`), not `isTileWhole`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M3): AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("failed tile, F9: when the new ask is refused before a stream starts, the view does not read complete", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    rig.refuse(T, 2);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "three asks for T in all, the third the manager's own retry").toBe(3);
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.session.isFillComplete(), "the fill does not read complete").toBe(false);
  });
  // RECORDED MUTATION (M9, the failed-tile form, section 4.4): `isFillComplete` reads `tilesEndedShort` alone, not the canvas, while the accessor still calls `isTileWhole`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M9): AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 4 featu…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("failed tile, F10: a clean end after a failure does not hide another tile's lost row", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [A, T, V]);
    const [hA, hT, hV] = [A, T, V].map((key) => rig.handleFor(key)!);
    rig.deliver(hA, [scene.shared]);
    rig.deliver(hT, [scene.shared, scene.t3]);
    rig.deliver(hV, [scene.v7]);
    rig.fail(hV);
    await rig.showExactly(scene.s2);
    expect(rig.queries(V), "the move to S2 asks for V again: two queries").toBe(2);
    expect(rig.ids(), "A went with the move, and row 2 with it").toEqual([1, 3, 7]);
    rig.end(hT);
    rig.deliver(rig.handleFor(V)!, [scene.v7, scene.v8]);
    rig.end(rig.handleFor(V)!);
    await settle();
    expect(rig.queries(V), "two queries for V").toBe(2);
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
  });
  // RECORDED MUTATION (M7, the failed-tile form, section 4.4): every terminal adds the tile to `tilesEndedShort` and none deletes it.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M7): AssertionError: one query for T: expected 2 to be 1 Reverted after observing.
  it("failed tile, F11: a tile that ended clean is not asked for again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const hT = await upToTheMove(rig, scene);
    rig.deliver(hT, [scene.shared, scene.t3, scene.t4]);
    rig.end(hT);
    await settle();
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "one query for T").toBe(1);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });
  // RECORDED MUTATION (M12, the failed-tile form, section 4.4; made again as KA of the after-a-cancel form): `relinquishFill` marks every stopped tile partial in place of recording it in `tilesEndedShort`.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation M12): AssertionError: the failure sentence: expected 'Showing 3 features — parts of this vi…' to be 'Filling has finished for this view, b…' // Object.is equality Reverted after observing.
  it("failed tile, F12: a Cancel during the new ask does not turn the failure into the over-budget sentence", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await upToTheFailure(rig, scene);
    await smallMove(rig, scene, 1);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3]);
    expect(rig.handleFor(T), "T's second stream is still running").toBeDefined();
    act(() => void rig.session.relinquishFill());
    await smallMove(rig, scene, 2);
    expect(rig.queries(T), "three queries for T").toBe(3);
    await failAgain(rig, scene);
    expect(rig.words(), "the failure sentence").toBe(FAILED);
    expect(rig.ids(), "rows 2 and 3 are resident").toEqual([1, 2, 3]);
    expect(overBudgetEvents(rig.events), "no over-budget status over the run").toEqual([]);
  });
  // RECORDED MUTATION (M14, the failed-tile form, section 4.4): the first look's send of the failure sentence does not set `firstLookFailureStanding`.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M14): AssertionError: the status line shows nothing while T is fetched: expected 'Filling has finished for this view, b…' to be '(the status line shows nothing)' Reverted after observing.
  it("failed tile, F13: the failure sentence of a first look goes when the next plan starts a fill", async () => {
    const rig = await openRig({ lookTerminal: PRODUCER_FAILED });
    const scene = makeScene(rig);
    await settle();
    expect(rig.words(), "the failure sentence of the first look").toBe(FAILED);
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "one query for T").toBe(1);
    expect(rig.words(), "the status line shows nothing while T is fetched").toBe(NOTHING);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });
  // RECORDED MUTATION (M8, the failed-tile form, section 4.4): `emitResidencyStatus` tests `settled-partial-failure` before the over-budget flag.
  // OBSERVED AT 35f9956e70ade81e6d78b9739bcc7efa77e87074 (mutation M8): AssertionError: the over-budget sentence with its settled ending: expected 'Filling has finished for this view, b…' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation M8): AssertionError: the over-budget sentence with its settled ending: expected 'Filling has finished for this view, b…' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("failed tile, F14: a cut tile in view keeps the budget line when another tile fails and no move follows", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T, V], { [A]: [scene.shared, scene.aOnly] });
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    await settle();
    expect(rig.ids(), "setup: the cap cut T's batch").toEqual([1, 2, 3, 5]);
    rig.fail(rig.handleFor(V)!);
    await settle();
    expect(rig.words(), "the over-budget sentence with its settled ending").toMatch(OVER_BUDGET_SETTLED);
  });
});

/** S6: a 4:3 box (the shape the map shows) over two rows and three columns, 7:7 to 7:9 and 8:7 to 8:9. The first plan's drive holds those six; a move to S, then to S6, leaves T and two others in flight and three queued. */
async function upToSix(rig: Rig, scene: Scene): Promise<AuthoritativeBbox> {
  const { xmin, xmax, ymin } = tileBbox(rig.frame, rig.level, { row: 7, col: 7 });
  const c = xmax - xmin;
  const s6 = { xmin: xmax - 0.3 * c, xmax: xmax + 1.3 * c, ymin: ymin + 0.4 * c, ymax: ymin + 1.6 * c };
  const six = [A, T, V, "8:7", "8:8", "8:9"];
  for (const factor of [1, 0.999, 0.998]) {
    expect(tilesCoveringBbox(rig.frame, rig.level, shrunk(s6, factor)).map(tileKeyToString).sort(), "setup: S6 and its small moves cover the six").toEqual(six);
  }
  await rig.drain((handle) => rig.end(handle), six);
  await rig.showExactly(scene.s);
  await rig.showExactly(s6);
  expect(rig.queries(T), "setup: one query for T").toBe(1);
  expect(rig.handleFor(T), "setup: T's stream is in flight").toBeDefined();
  expect([rig.session.manager.inFlightCount, rig.session.manager.queuedCount], "setup: three tiles in flight and three queued").toEqual([3, 3]);
  return s6;
}

/** Every outstanding stream ends clean, T's after it has sent rows 3 and 4. */
const answerAll = (rig: Rig, scene: Scene): Promise<void> =>
  rig.drain((handle, key) => {
    if (key === T) rig.deliver(handle, [scene.t3, scene.t4]);
    rig.end(handle);
  });

const press = (rig: Rig): void => act(() => void rig.session.relinquishFill());

/** What a filled view shows after `queries` asks for T. */
function expectFilled(rig: Rig, queries: number): void {
  expect(overBudgetEvents(rig.events), "no over-budget status over the run").toEqual([]);
  expect([rig.session.manager.queuedCount, rig.session.manager.trackedTileCount], "nothing queued and nothing tracked").toEqual([0, 0]);
  expect(rig.queries(T), "the queries for T").toBe(queries);
  expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
}

describe("a tile stopped by a Cancel", () => {
  // RECORDED MUTATION (KA, the after-a-cancel form, section 4.3): `relinquishFill` marks the stopped tile partial in place of recording it in `tilesEndedShort`.
  // RECORDED MUTATION (KB, the after-a-cancel form, section 4.3): `relinquishFill` does neither: the statement is deleted.
  // RECORDED MUTATION (KC, the after-a-cancel form, section 4.3): `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals`. F8 and F9 go red with it.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KA): AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) } ] to deeply equal [] Reverted after observing.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KB): AssertionError: the queries for T: expected 1 to be 2 // Object.is equality Reverted after observing.
  it("stopped tile, K1: after a Cancel, a small move fills the view and no over-budget status comes", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const s6 = await upToSix(rig, scene);
    rig.deliver(rig.handleFor(T)!, [scene.t3]);
    press(rig);
    await rig.showExactly(shrunk(s6, 0.999));
    await answerAll(rig, scene);
    expectFilled(rig, 2);
  });
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KA): AssertionError: the status line says the view is complete: expected 'Showing 3 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KB): AssertionError: two queries for T after the move, before it is answered: expected 1 to be 2 // Object.is equality Reverted after observing.
  it("stopped tile, K2: where nothing waits behind it, the line does not say that the render budget is full", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    rig.deliver(await upToTheMove(rig, scene), [scene.t3]);
    press(rig);
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "two queries for T after the move, before it is answered").toBe(2);
    await answerAll(rig, scene);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(overBudgetEvents(rig.events), "no over-budget status over the run").toEqual([]);
  });
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KA): AssertionError: no over-budget status on the way back: expected [ { …(5) } ] to deeply equal [] Reverted after observing.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KB): AssertionError: two queries for T: expected 1 to be 2 // Object.is equality Reverted after observing.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KC): AssertionError: two queries for T: expected 1 to be 2 // Object.is equality Reverted after observing.
  it("stopped tile, K3: the view does not read complete before the stopped tile has ended clean", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T, V]);
    await rig.showExactly(scene.s2);
    rig.deliver(rig.handleFor(T)!, [scene.t3]);
    rig.end(rig.handleFor(V)!);
    press(rig);
    await rig.showExactly(scene.sV);
    expect(rig.words(), "setup: the view over V alone reads complete").toMatch(COMPLETE);
    expect(rig.canvas().isTileResidentInCandidateSet(T), "setup: T is still on the map").toBe(true);
    await rig.showExactly(scene.s2);
    expect(rig.queries(T), "two queries for T").toBe(2);
    expect(overBudgetEvents(rig.events), "no over-budget status on the way back").toEqual([]);
    expect(rig.words(), "the status line shows nothing while T is fetched").toBe(NOTHING);
    expect(rig.session.isFillComplete(), "the fill does not read complete before T has ended").toBe(false);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "rows 2, 3 and 4 are there").toEqual([1, 2, 3, 4]);
  });
  // RECORDED MUTATION (CA1, the cut-area form, section 4.2): the old return put back in `applyTileViewportContext`, `return !plan.overBudget && !anyPartialInViewNow;`.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA1): AssertionError: the status line says the view is complete: expected 'Showing 4 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("stopped tile, K4: a tile the budget had cut is asked for at the move after a Cancel where the view has room", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T], { [A]: [scene.shared, scene.aOnly] });
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    await settle();
    expect(rig.ids(), "setup: the cap cut T's batch").toEqual([1, 2, 3, 5]);
    await rig.showExactly(scene.s);
    expect(rig.handleFor(T), "setup: T is asked for again and its stream runs").toBeDefined();
    press(rig);
    const atPress = rig.events.length;
    await smallMove(rig, scene, 1);
    expect(rig.queries(T), "one query for T more at the move, three in all").toBe(3);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(overBudgetEvents(rig.events.slice(atPress)), "no over-budget event since the press").toEqual([]);
  });
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KA): AssertionError: no over-budget status over the run: expected [ { …(5) }, { …(5) }, { …(5) }, …(1) ] to deeply equal [] Reverted after observing.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KB): AssertionError: setup: T's new stream is in flight: expected undefined to be defined Reverted after observing.
  it("stopped tile, K5: a second Cancel and a move fill the view too", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const s6 = await upToSix(rig, scene);
    rig.deliver(rig.handleFor(T)!, [scene.t3]);
    press(rig);
    await rig.showExactly(shrunk(s6, 0.999));
    expect(rig.handleFor(T), "setup: T's new stream is in flight").toBeDefined();
    rig.deliver(rig.handleFor(T)!, [scene.t3]);
    press(rig);
    await rig.showExactly(shrunk(s6, 0.998));
    await answerAll(rig, scene);
    expectFilled(rig, 3);
  });
});
