// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A tile cut at the render budget is asked for again once the view leaves room for it (`governance/forms/frontends/AN-AREA-CUT-AT-THE-RENDER-BUDGET-IS-ASKED-FOR-AGAIN-FULL-PREREGISTRATION.md`,
 * sections 3 and 4.1): the real session, manager and `WorkingCanvas` (deck's `Deck` alone replaced), with the harness of `candidateArmSession.failedTile.test.tsx`. The cap is 40 vertices, so the
 * declared part of it is 36. A row is one ring of 4 vertices unless said. The look has one row unless said, over the box 0 to 1. A is tile 7:7, T is 7:8, V is 7:9, side by side; U is 7:12, at the
 * look's edge. S lies inside T, SV inside V.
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

vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: vi.fn() };
});

// The cap the real ingest compares against, lowered for this file only (both the canvas and the session read it from this module).
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 40 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { decodeHexF64 } from "../skp/codec";
import type { StreamSink } from "../streaming/transport";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSession } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const A = "7:7";
const T = "7:8";
const V = "7:9";
const U = "7:12";
const FIRST_LOOK_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
/** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
const BUDGET_LINE = "^Showing \\d+ features — parts of this view are not drawn, to stay within the render budget\\. Zoom in to see more detail\\. ";
const OVER_BUDGET_SETTLED = new RegExp(`${BUDGET_LINE}Filling has finished for this view — the render budget is full; pan or zoom to see other areas\\.$`);
const OVER_BUDGET_PAUSED = new RegExp(`${BUDGET_LINE}Filling is paused until the next pan or zoom\\.$`);

const fsl = new FixedSizeList(2, new Field("xy", new Float64(), false));
const polygonType = new List(new Field("rings", new List(new Field("vertices", fsl, false)), false));

interface Row {
  id: bigint;
  box: AuthoritativeBbox;
  vertices?: number;
}

/** The engine's envelope shape as `attributeBatchIpc` writes it: one ring per row, of 4 vertices unless the row says how many. */
function rowsIpc(rows: Row[]): Uint8Array {
  const rings = rows.map(({ box, vertices = 4 }) => {
    const down = Array.from({ length: vertices - 4 }, (_, i) => [box.xmin, box.ymax - (i * (box.ymax - box.ymin)) / (vertices - 3)]);
    return [[[box.xmin, box.ymin], [box.xmax, box.ymin], [box.xmax, box.ymax], ...down, [box.xmin, box.ymin]] as Array<[number, number]>];
  });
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

/** Longer than the session's own debounce (120 ms). */
async function fullWait(): Promise<void> {
  await act(async () => {
    await new Promise<void>((resolve) => setTimeout(resolve, 250));
  });
  await settle();
}

function shrunk(box: AuthoritativeBbox, factor: number): AuthoritativeBbox {
  const [cx, cy, hx, hy] = [(box.xmin + box.xmax) / 2, (box.ymin + box.ymax) / 2, ((box.xmax - box.xmin) / 2) * factor, ((box.ymax - box.ymin) / 2) * factor];
  return { xmin: cx - hx, ymin: cy - hy, xmax: cx + hx, ymax: cy + hy };
}

/** The status line as the app folds it: every event through `nextResidencyStatus`; its words. */
function wordsOf(events: ResidencyStatusEvent[]): string {
  let shown: ResidencyStatus | null = null;
  for (const event of events) shown = nextResidencyStatus(event, shown);
  return shown === null ? "(the status line shows nothing)" : residencyStatusText(shown);
}
const overBudgetEvents = (events: ResidencyStatusEvent[]): ResidencyStatusEvent[] => events.filter((event) => event.kind === "candidate-over-budget");

/** The real session on the real canvas, as in the failed-tile file: the first look delivers `lookRows` and ends clean, which freezes the frame and plans the shown view. */
async function openRig(lookRows: Row[] = [{ id: 1n, box: FIRST_LOOK_BOX }]) {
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
  const tileOf = new Map<string, string>();
  const queryKeys: string[] = [];
  let looks = 0;
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) {
      looks += 1;
      const stream = looks === 1 ? "sh_first" : `sh_look${looks}`;
      answered.add(stream); // a later look stays open until its test ends it, and no drive answers it
      return Promise.resolve({ stream });
    }
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    queryKeys.push(key);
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
    sinkFor("sh_first").onBatch(rowsIpc(lookRows), true);
  });
  act(() => {
    sinkFor("sh_first").onTerminal({ kind: "Completed", detail: "" });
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
    /** The reissue a filter Apply makes; returns the handle of its look, which is left open. */
    reissue: async (): Promise<string> => {
      await act(async () => void (await session.reissueUnrestricted(null, { predicate: "id > 0", dialect: "duckdb-expr/0" })));
      return `sh_look${looks}`;
    },
    fail: (handle: string) => {
      act(() => sinkFor(handle).onTerminal({ kind: "ProducerFailed", detail: "engine.wkb: a point cut short" }));
      answered.add(handle);
    },
    deliver: (handle: string, rows: Row[]) => act(() => sinkFor(handle).onBatch(rowsIpc(rows), true)),
    end: (handle: string) => {
      act(() => sinkFor(handle).onTerminal({ kind: "Completed", detail: "" }));
      answered.add(handle);
    },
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
    // As in the failed-tile file: fitted as it is to measure the padding, then scaled so that the shown box lands on `view`; one plan.
    showExactly: async (view: AuthoritativeBbox): Promise<void> => {
      act(() => void ref.current!.fitToBbox!(view));
      const padded = ref.current!.shownViewportBbox!()!;
      act(() => void ref.current!.fitToBbox!(shrunk(view, (view.xmax - view.xmin) / (padded.xmax - padded.xmin))));
      await fullWait();
    },
    queries: (tileKey: string) => queryKeys.filter((k) => k === tileKey).length,
    ids: () => [...ref.current!.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b),
    held: () => ref.current!.getResidentCounts().totalResidentVertices,
    isCut: (tileKey: string) => ref.current!.isTileResidentInCandidateSet(tileKey) && !ref.current!.isTileCompleteInCandidateSet(tileKey),
    words: () => wordsOf(events),
  };
}
type Rig = Awaited<ReturnType<typeof openRig>>;

function makeScene(rig: Pick<Rig, "frame" | "level">) {
  const aBox = tileBbox(rig.frame, rig.level, { row: 7, col: 7 });
  const c = aBox.xmax - aBox.xmin;
  const edge = aBox.xmax;
  const y0 = aBox.ymin;
  const view = (x0: number, x1: number, y1: number, y2: number): AuthoritativeBbox => ({ xmin: edge + x0 * c, xmax: edge + x1 * c, ymin: y0 + y1 * c, ymax: y0 + y2 * c });
  const rows = (first: number, count: number, x0: number, x1: number): Row[] => Array.from({ length: count }, (_, i) => ({ id: BigInt(first + i), box: view(x0, x1, 0.3, 0.5) }));
  const scene = {
    a: rows(11, 7, -0.7, -0.5),
    shared: rows(2, 1, -0.3, 0.3)[0], // across the edge of A and T
    t: rows(31, 5, 0.4, 0.6),
    big: { id: 36n, box: view(0.65, 0.85, 0.3, 0.5), vertices: 40 },
    v: rows(51, 5, 1.1, 1.25),
    u: rows(61, 5, 4.2, 4.8),
    s: view(0.02, 0.98, 0.14, 0.86), // inside T only
    sV: view(1.05, 1.95, 0.14, 0.86), // inside V only
    sA: view(-0.98, -0.02, 0.14, 0.86), // inside A only
    sAT: view(-0.45, 0.45, 0.16, 0.835), // over A and T
    six: view(-0.3, 1.3, 0.4, 1.6), // 7:7 to 7:9 and 8:7 to 8:9
    four: view(0.2, 1.8, 0.4, 1.6), // T, V, 8:8 and 8:9
    lookAndU: view(3.68, 4.8, 0.08, 0.92), // meets the look and U
    inU: view(4.08, 4.88, 0.2, 0.8), // inside U, clear of the look
  };
  const coverOf = (b: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame, rig.level, b).map(tileKeyToString).sort();
  for (const [rowsOf, tile] of [[scene.a, A], [scene.t, T], [[scene.big], T], [scene.v, V], [scene.u, U]] as Array<[Row[], string]>) {
    for (const row of rowsOf) expect(coverOf(row.box), `setup: row ${row.id} lies in ${tile} only`).toEqual([tile]);
  }
  expect(coverOf(scene.shared.box), "setup: row 2 touches A and T and nothing else").toEqual([A, T]);
  expect([scene.s, scene.sV, scene.sA, scene.sAT].map(coverOf), "setup: what S, SV, the view inside A and the view over A and T cover").toEqual([[T], [V], [A], [A, T]]);
  expect([scene.six, scene.four].map(coverOf), "setup: what the six and the four cover").toEqual([[A, T, V, "8:7", "8:8", "8:9"], [T, V, "8:8", "8:9"]]);
  expect(coverOf(scene.inU), "setup: the view inside U covers U only").toEqual([U]);
  expect(coverOf(scene.lookAndU), "setup: the view at the look's edge covers U and its neighbour").toEqual(["7:11", U]);
  expect(scene.lookAndU.xmin < FIRST_LOOK_BOX.xmax && scene.inU.xmin > FIRST_LOOK_BOX.xmax, "setup: one view meets the look and the other does not").toBe(true);
  return scene;
}
type Scene = ReturnType<typeof makeScene>;

/**
 * "The cut": the first plan covers A and T; T is held; A answers `aRows` and ends clean; T sends `tRows` and the cap cuts them. With `alsoHeld` a stream is left running, so the line at rest is not
 * asserted.
 */
async function theCut(rig: Rig, scene: Scene, opts: { aRows?: Row[]; tRows?: Row[]; alsoHeld?: string[]; held?: number } = {}): Promise<void> {
  const { aRows = scene.a.slice(0, 6), tRows = scene.t, alsoHeld = [], held = 40 } = opts;
  await rig.drain((handle, key) => {
    if (key === A) rig.deliver(handle, aRows);
    rig.end(handle);
  }, [T, ...alsoHeld]);
  rig.deliver(rig.handleFor(T)!, tRows);
  await settle();
  expect(rig.held(), "setup: the vertices held").toBe(held);
  expect(rig.isCut(T), "setup: T is cut").toBe(true);
  expect(rig.session.manager.overBudget, "setup: the flag is up").toBe(true);
  if (alsoHeld.length === 0) expect(rig.words(), "setup: the budget line at rest").toMatch(OVER_BUDGET_SETTLED);
}

async function answer(rig: Rig, tileKey: string, rows: Row[]): Promise<void> {
  rig.deliver(rig.handleFor(tileKey)!, rows);
  rig.end(rig.handleFor(tileKey)!);
  await settle();
}

/** T1's steps: the cut, a move to S, T answered whole. */
async function zoomInOnTheCut(rig: Rig, scene: Scene): Promise<void> {
  await theCut(rig, scene);
  await rig.showExactly(scene.s);
  expect(rig.queries(T), "the move to S asks for T again: two queries").toBe(2);
  await answer(rig, T, scene.t);
}

const press = (rig: Rig): void => act(() => void rig.session.relinquishFill());

describe("an area cut at the render budget", () => {
  // RECORDED MUTATION (CA1, the cut-area form, section 4.1): the old return put back in `applyTileViewportContext`, `return !plan.overBudget && !anyPartialInViewNow;`.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA1): AssertionError: the move to S asks for T again: two queries: expected 1 to be 2 Reverted after observing.
  it("cut area, T1: a zoom in on a cut tile that leaves room asks for it once and the view reads complete", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await zoomInOnTheCut(rig, scene);
    expect(rig.queries(T), "two queries for T in all").toBe(2);
    expect(rig.ids(), "all five rows of T are held").toEqual([1, 31, 32, 33, 34, 35]);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });

  // RECORDED MUTATION (CA2, the cut-area form, section 4.1): `applyTileViewportContext` ends `return !plan.overBudget;`.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA2): AssertionError: one query for T: expected 2 to be 1 Reverted after observing.
  it("cut area, T2: a view that still needs the budget asks for nothing and keeps the budget line", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await theCut(rig, scene);
    for (const factor of [1, 0.99]) {
      await rig.showExactly(shrunk(scene.sAT, factor));
      expect(rig.queries(T), "one query for T").toBe(1);
      expect(rig.words(), "the budget line with its finished ending").toMatch(OVER_BUDGET_SETTLED);
    }
  });

  // RECORDED MUTATION (CA3, the cut-area form, section 4.1): the protected sum is taken over the cover alone (`coveringTileKeysRef`), not over the protection set.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA3): AssertionError: over the look and U nothing is asked: expected 2 to be 1 Reverted after observing.
  it("cut area, T3: the first look's rows count while the view meets them, and no longer once it does not", async () => {
    const lookRows = [{ id: 1n, box: FIRST_LOOK_BOX }, ...[101n, 102n, 103n, 104n, 105n].map((id) => ({ id, box: { xmin: 0.2, ymin: 0.2, xmax: 0.3, ymax: 0.3 } }))];
    const rig = await openRig(lookRows);
    const scene = makeScene(rig);
    await rig.drain((handle) => rig.end(handle), [U]);
    expect(rig.handleFor(U), "setup: the first view covers U").toBeDefined();
    rig.deliver(rig.handleFor(U)!, scene.u);
    await settle();
    expect([rig.held(), rig.isCut(U)], "setup: the look's 24 and four rows of U; U is cut").toEqual([40, true]);
    expect(rig.words(), "setup: the budget line at rest").toMatch(OVER_BUDGET_SETTLED);
    await rig.showExactly(scene.lookAndU);
    expect(rig.queries(U), "over the look and U nothing is asked").toBe(1);
    expect(rig.words(), "the budget line stays").toMatch(OVER_BUDGET_SETTLED);
    await rig.showExactly(scene.inU);
    expect(rig.queries(U), "inside U, clear of the look, U is asked for: two queries").toBe(2);
    await answer(rig, U, scene.u);
    expect(rig.ids(), "all five rows of U are held").toEqual([61, 62, 63, 64, 65]);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });

  // RECORDED MUTATION (CA4, the cut-area form, section 4.1): the session calls `canvas.clearTile` on each covering tile that is not whole before it plans once more.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA4): AssertionError: T's three rows after the ask: expected [ 1, 11, 12, 13, 14, 15, 16 ] to deeply equal ArrayContaining [31, 32, 33] Reverted after observing.
  it("cut area, T4: the rows a cut tile holds stay drawn while it is asked for again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await theCut(rig, scene);
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "the move to S asks for T again: two queries").toBe(2);
    expect(rig.ids(), "T's three rows after the ask").toEqual(expect.arrayContaining([31, 32, 33]));
    for (const [batch, rows] of [[1, scene.t.slice(0, 3)], [2, scene.t.slice(3)]] as Array<[number, Row[]]>) {
      rig.deliver(rig.handleFor(T)!, rows);
      await settle();
      expect(rig.ids(), `T's three rows after batch ${batch}`).toEqual(expect.arrayContaining([31, 32, 33]));
    }
  });

  // RECORDED MUTATION (CA5, the cut-area form, section 4.1): the ingest's cut calls the plan again (`handleViewportChange`).
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA5): AssertionError: move 1: the budget line: expected '(the status line shows nothing)' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("cut area, T5: a tile that is cut again is asked for once at each move and never at rest", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const tRows = [scene.t[0], scene.big];
    await theCut(rig, scene, { aRows: scene.a, tRows, held: 36 });
    for (const move of [1, 2, 3]) {
      await rig.showExactly(shrunk(scene.s, 1 - 0.001 * move));
      expect(rig.queries(T), `move ${move}: one more query for T`).toBe(move + 1);
      rig.deliver(rig.handleFor(T)!, tRows);
      await settle();
      expect(rig.isCut(T), `move ${move}: T is cut again`).toBe(true);
      expect(rig.words(), `move ${move}: the budget line`).toMatch(OVER_BUDGET_SETTLED);
      await fullWait();
      expect(rig.queries(T), `move ${move}: no further query at rest`).toBe(move + 1);
    }
  });

  // RECORDED MUTATION (CA6, the cut-area form, section 4.1): the sum compared is that of all tiles held (`totalResidentVertices`).
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA6): AssertionError: no over-budget status from the return on: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal [] Reverted after observing.
  it("cut area, T6: a return to a cut tile with room raises no over-budget status", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await theCut(rig, scene, { alsoHeld: [V] });
    await rig.showExactly(scene.sV);
    await answer(rig, V, scene.v);
    expect([rig.held(), rig.ids().includes(11)], "setup: A was let go and 36 vertices are held").toEqual([36, false]);
    expect(rig.words(), "setup: the view over V reads complete").toMatch(COMPLETE);
    const atReturn = rig.events.length;
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "the return to S asks for T once: two queries").toBe(2);
    await answer(rig, T, scene.t);
    expect(overBudgetEvents(rig.events.slice(atReturn)), "no over-budget status from the return on").toEqual([]);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });

  // RECORDED MUTATION (CA7, the cut-area form, section 4.1): `hasHeadroom` counts the protected tiles only, with the old return put back.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA7): AssertionError: the status line says the view is complete: expected 'Showing 10 features — parts of this v…' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("cut area, T7: tiles that waited behind a cut one are asked for by a plan with room", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await rig.drain((handle, key) => {
      if (key === A) rig.deliver(handle, scene.a);
      rig.end(handle);
    }, [T, V, "8:7", "8:8", "8:9"]);
    await rig.showExactly(scene.s);
    await rig.showExactly(scene.six);
    expect([rig.session.manager.inFlightCount, rig.session.manager.queuedCount], "setup: three tiles in flight and two queued").toEqual([3, 2]);
    rig.deliver(rig.handleFor(T)!, scene.t.slice(0, 4));
    await rig.drain((handle) => rig.end(handle));
    expect([rig.held(), rig.isCut(T), rig.session.manager.queuedCount], "setup: two rows of T admitted, T cut, others wait").toEqual([40, true, 2]);
    expect(rig.words(), "setup: the budget line with its paused ending").toMatch(OVER_BUDGET_PAUSED);
    const four = [T, V, "8:8", "8:9"];
    expect(four.some((key) => rig.queries(key) === 0), "setup: one of the four had no query").toBe(true);
    await rig.showExactly(scene.four);
    await rig.drain((handle, key) => {
      if (key === T) rig.deliver(handle, scene.t.slice(0, 4));
      rig.end(handle);
    });
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(four.filter((key) => rig.queries(key) === 0), "each tile of the view has been asked for").toEqual([]);
  });

  // RECORDED MUTATION (CA8, the cut-area form, section 4.1): a tile let go is still counted as whole (`evictTile` leaves an empty entry for it).
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA8): AssertionError: the move into A asks for A again: two queries: expected 1 to be 2 Reverted after observing.
  it("cut area, T8: a tile let go to make room is asked for when the view comes back to it", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await zoomInOnTheCut(rig, scene);
    expect([rig.held(), rig.ids().includes(11)], "setup: A's rows were let go").toEqual([24, false]);
    await rig.showExactly(scene.sA);
    expect(rig.queries(A), "the move into A asks for A again: two queries").toBe(2);
    await answer(rig, A, scene.a.slice(0, 6));
    expect(rig.ids(), "A's six rows are held").toEqual(expect.arrayContaining([11, 12, 13, 14, 15, 16]));
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });

  // RECORDED MUTATION (KD, the after-a-cancel form, section 4.3): `relinquishFill` also calls `canvas.markTileComplete` for the stopped tile.
  // OBSERVED AT 8e26f8cbf093d14932ca3086f717f74cab260d83 (mutation KD): AssertionError: an over-budget event after the move: expected 0 to be greater than 0 Reverted after observing.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation KD): AssertionError: an over-budget event before T sends a row: expected 0 to be greater than 0 Reverted after observing.
  it("cut area, T10: a cut tile's mark outlives a Cancel", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await theCut(rig, scene);
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "setup: T is asked for again at S").toBe(2);
    press(rig);
    const atPress = rig.events.length;
    await rig.showExactly(scene.sAT);
    expect(overBudgetEvents(rig.events.slice(atPress)).length, "an over-budget event before T sends a row").toBeGreaterThan(0);
  });

  // RECORDED MUTATION (CA9, the cut-area form, section 4.1): `evictTile` records no lost row.
  // OBSERVED AT e5b04a92c6229ef140fb830083eec5076edcd07f (mutation CA9): AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 6 featu…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("cut area, T11: a row lost with the tile that held it is told, and the next move asks again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const tRows = [scene.shared, ...scene.t];
    await theCut(rig, scene, { aRows: [scene.shared, ...scene.a.slice(0, 5)], tRows });
    await rig.showExactly(scene.s);
    expect(rig.queries(T), "the move to S asks for T again: two queries").toBe(2);
    rig.deliver(rig.handleFor(T)!, tRows.slice(0, 4));
    await answer(rig, T, tRows.slice(4));
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect([rig.session.manager.overBudget, rig.session.isFillComplete()], "no budget line, and not complete").toEqual([false, false]);
    expect(rig.ids(), "row 2 went with A").toEqual([1, 31, 32, 33, 34, 35]);
    await rig.showExactly(shrunk(scene.s, 0.999));
    expect(rig.queries(T), "one small move asks for T once more: three queries").toBe(3);
    await answer(rig, T, tRows);
    expect(rig.ids(), "row 2 is held").toEqual([1, 2, 31, 32, 33, 34, 35]);
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
  });
});

const BUDGET_NO_ENDING = new RegExp(`${BUDGET_LINE.trimEnd()}$`);
const FAILED = /^Filling has finished for this view, but part of this view failed to load; pan or zoom to retry\.$/;

describe("the budget sentence where no area waits for room", () => {
  /** A filter's reissue with its look held open; A filled; T cut in the view over A and T; back to the view inside A, where nothing is left to fetch. */
  async function backOverAWhileTheLookRuns() {
    const rig = await openRig();
    const scene = makeScene(rig);
    const look = await rig.reissue();
    rig.deliver(look, [{ id: 1n, box: FIRST_LOOK_BOX }]);
    await rig.showExactly(scene.sA);
    await rig.drain((handle) => { rig.deliver(handle, scene.a.slice(0, 3)); rig.end(handle); });
    expect([rig.queries(A), rig.held(), rig.session.manager.overBudget], "setup: A is filled and the flag is down").toEqual([1, 16, false]);
    await rig.showExactly(scene.sAT);
    rig.deliver(rig.handleFor(T)!, [...scene.t, scene.big]);
    await settle();
    expect([rig.held(), rig.isCut(T), rig.session.manager.overBudget], "setup: the cap cut T and the flag is up").toEqual([36, true, true]);
    expect(rig.words(), "setup: the budget line").toMatch(BUDGET_NO_ENDING);
    await rig.showExactly(scene.sA);
    expect([rig.session.manager.overBudget, rig.session.manager.trackedTileCount, rig.queries(A), rig.queries(T)], "setup: back over A the flag is down and no area is asked for").toEqual([false, 0, 1, 1]);
    expect(cancelMock.mock.calls.map((c) => String(c[0])), "setup: the look still runs: not cancelled, and not ended by this test").not.toContain(look);
    return { rig, scene, look };
  }

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-over-budget-sentence-the-cases-that-are-left.
  // RECORDED MUTATION (BS1, that form): in `handleViewportChange`, `if (manager.trackedTileCount > 0 || unplaced.kind === "running")` becomes `if (true)`.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS1): AssertionError: the budget line stands over the loaded area: expected '(the status line shows nothing)' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, B1: today, and wrongly, back over a loaded area while a reissue's look runs the line still names the render budget", async () => {
    const { rig } = await backOverAWhileTheLookRuns();
    expect(rig.words(), "the budget line stands over the loaded area").toMatch(BUDGET_NO_ENDING);
  });

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-over-budget-sentence-the-cases-that-are-left.
  // RECORDED MUTATION (BS1, that form), as beside B1.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS1): AssertionError: the budget line still stands: expected '(the status line shows nothing)' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, B2: today, and wrongly, a look batch cut outside the view then leaves the line on the render budget", async () => {
    const { rig, scene, look } = await backOverAWhileTheLookRuns();
    const raised = overBudgetEvents(rig.events).length;
    const outside = { id: 99n, box: { ...scene.big.box, xmin: scene.big.box.xmin + 4 * (scene.sA.xmax - scene.sA.xmin), xmax: scene.big.box.xmax + 4 * (scene.sA.xmax - scene.sA.xmin) }, vertices: 40 };
    expect(outside.box.xmin, "setup: the row lies outside the view shown").toBeGreaterThan(scene.sA.xmax);
    rig.deliver(look, [outside]);
    await settle();
    expect([rig.held(), rig.ids().includes(99)], "setup: the cap cut the batch: T was let go and the row is not held").toEqual([16, false]);
    expect([rig.session.manager.overBudget, overBudgetEvents(rig.events).length - raised], "the cut raises no flag and sends no over-budget status").toEqual([false, 0]);
    expect(rig.words(), "the budget line still stands").toMatch(BUDGET_NO_ENDING);
  });

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-over-budget-sentence-the-cases-that-are-left.
  // RECORDED MUTATION (BS1, that form), as beside B1.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS1): AssertionError: the budget line over a view that is filling: expected '(the status line shows nothing)' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, B3: today, and wrongly, the line names the render budget through the fill of a later move, until the look ends", async () => {
    const { rig, scene, look } = await backOverAWhileTheLookRuns();
    await rig.showExactly(scene.sV);
    expect([rig.queries(V), rig.session.manager.overBudget], "setup: V is asked for with the flag down").toEqual([1, false]);
    expect(rig.words(), "the budget line over a view that is filling").toMatch(BUDGET_NO_ENDING);
    await answer(rig, V, scene.v);
    expect(rig.words(), "V has ended and the look runs").toMatch(BUDGET_NO_ENDING);
    rig.end(look);
    await settle();
    expect(rig.words(), "the look has ended too: the view reads complete").toMatch(COMPLETE);
  });

  /** One set of rows for the three below: the view over A, T and V, where A's 4 rows and V's 1 are filled and the cap cuts T's fifth. */
  async function cutTBesideAandV() {
    const rig = await openRig();
    const scene = makeScene(rig);
    const rowsFor: Record<string, Row[]> = { [A]: scene.a.slice(0, 4), [V]: scene.v.slice(0, 1) };
    await rig.showExactly(scene.six);
    await rig.drain((handle, key) => { if (rowsFor[key]) rig.deliver(handle, rowsFor[key]); rig.end(handle); }, [T]);
    rig.deliver(rig.handleFor(T)!, scene.t);
    await settle();
    expect([rig.held(), rig.isCut(T), rig.session.manager.overBudget], "setup: 40 vertices held, T is cut, the flag is up").toEqual([40, true, true]);
    return { rig, scene };
  }

  /** T is asked for again in a view with room, and that stream fails after rows T holds already; then the view over A and T, which hold 36 with the look's row. */
  async function failedThenOverAandT() {
    const { rig, scene } = await cutTBesideAandV();
    await rig.showExactly(scene.s);
    expect([rig.queries(T), rig.session.manager.overBudget], "setup: with room T is asked for again").toEqual([2, false]);
    rig.deliver(rig.handleFor(T)!, scene.t.slice(0, 4));
    rig.fail(rig.handleFor(T)!);
    await settle();
    expect([rig.words().match(FAILED) !== null, rig.isCut(T)], "setup: the failed line, and T keeps its cut mark").toEqual([true, true]);
    expect(rig.ids(), "setup: the look's row, A's 4 and T's 4 are 36 vertices; V's row 51 lies outside A and T").toEqual([1, 11, 12, 13, 14, 31, 32, 33, 34, 51]);
    await rig.showExactly(scene.sAT);
    expect([rig.queries(T), rig.session.manager.overBudget, rig.held()], "setup: T is asked for, then the flag goes up").toEqual([3, true, 40]);
    return { rig, scene };
  }

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-budget-sentence-can-stand-over-a-whole-area-until-the-next-move.
  // RECORDED MUTATION (BS2, that form): in the `onTerminal` the session gives the manager, the failed end also runs `manager.setOverBudget(false)`.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS2): AssertionError: after T failed again: expected 'Filling has finished for this view, b…' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, C1: today, and wrongly, after a cut area fails again the line says the render budget is full, and a small move in that view does not ask for it", async () => {
    const { rig, scene } = await failedThenOverAandT();
    expect(rig.words(), "the budget line while T streams").toMatch(BUDGET_NO_ENDING);
    rig.fail(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "after T failed again").toMatch(OVER_BUDGET_SETTLED);
    expect(rig.queries(T), "three asks for T").toBe(3);
    await rig.showExactly(shrunk(scene.sAT, 0.999));
    expect(rig.queries(T), "one more move does not ask for T").toBe(3);
    expect(rig.words(), "the line after the move").toMatch(OVER_BUDGET_SETTLED);
  });

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-budget-sentence-can-stand-over-a-whole-area-until-the-next-move.
  // RECORDED MUTATION (BS3, that form): in the `onTerminal` the session gives the manager, the clean untrimmed end also runs `manager.setOverBudget(false)` after `markTileComplete`.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS3): AssertionError: the line at rest over areas that are all loaded: expected 'Showing all features in view. 10 feat…' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, C2: today, and wrongly, after a failure a cut area that then ends clean leaves the render budget full at rest", async () => {
    const { rig, scene } = await failedThenOverAandT();
    await answer(rig, T, scene.t);
    expect([rig.isCut(T), rig.isCut(A), rig.held(), rig.ids()], "setup: A and T are whole").toEqual([false, false, 40, [1, 11, 12, 13, 14, 31, 32, 33, 34, 35]]);
    expect(rig.words(), "the line at rest over areas that are all loaded").toMatch(OVER_BUDGET_SETTLED);
    await rig.showExactly(shrunk(scene.sAT, 0.999));
    expect([rig.queries(T), rig.session.manager.overBudget], "one move: nothing asked, the flag down").toEqual([3, false]);
    expect(rig.words(), "after one move").toMatch(COMPLETE);
  });

  // Holds today's behaviour, which is wrong: form THE-BUDGET-SENTENCE-WHERE-NO-AREA-WAITS-TWO-PAGE-TESTS-PREREGISTRATION.md, node the-budget-sentence-can-stand-over-a-whole-area-until-the-next-move.
  // RECORDED MUTATION (BS3, that form), as beside C2.
  // OBSERVED AT 53ca5f6fc63a0bbd9a2af8abccf09960a8103e1c (mutation BS3): AssertionError: the line at rest over areas that are all loaded: expected 'Showing all features in view. 10 feat…' to match /^Showing \d+ features — parts of this…/ Reverted after observing.
  it("budget sentence, C3: today, and wrongly, with no failure a return to a cut area leaves the render budget full over areas all loaded", async () => {
    const { rig, scene } = await cutTBesideAandV();
    await rig.showExactly(scene.sV);
    expect([rig.queries(T), rig.session.manager.overBudget], "setup: the view inside V is within the budget").toEqual([1, false]);
    expect(rig.words(), "setup: it reads complete").toMatch(COMPLETE);
    expect([rig.isCut(T), rig.ids()], "setup: T is cut; the look's row, A's 4 and T's 4 are 36 vertices").toEqual([true, [1, 11, 12, 13, 14, 31, 32, 33, 34, 51]]);
    await rig.showExactly(scene.sAT);
    expect([rig.queries(T), rig.session.manager.overBudget], "setup: back over A and T, T is asked for and the flag goes up").toEqual([2, true]);
    await answer(rig, T, scene.t);
    expect([rig.isCut(T), rig.isCut(A), rig.held(), rig.ids()], "setup: A and T are whole").toEqual([false, false, 40, [1, 11, 12, 13, 14, 31, 32, 33, 34, 35]]);
    expect(rig.words(), "the line at rest over areas that are all loaded").toMatch(OVER_BUDGET_SETTLED);
    await rig.showExactly(shrunk(scene.sAT, 0.999));
    expect([rig.queries(T), rig.session.manager.overBudget], "one more move: nothing asked, the flag down").toEqual([2, false]);
    expect(rig.words(), "after one more move").toMatch(COMPLETE);
  });
});
