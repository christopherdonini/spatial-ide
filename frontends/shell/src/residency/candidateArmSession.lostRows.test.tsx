// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A tile that loses a row while its stream runs does not read complete (`governance/forms/frontends/A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md`, section 4.2, and
 * its twin on release/v0.2, `governance/forms/frontends/V0-2-TWIN-A-TILE-THAT-LOSES-ROWS-READS-INCOMPLETE-PREREGISTRATION.md`, section 4.2): the REAL
 * `startCandidateArmSession` and `TileViewportStreamManager` drive the REAL `WorkingCanvas` (deck's `Deck` alone replaced), through the real decode, `ingestTileBatch`, `TileResidentSet`,
 * `planTileEviction`, `protectionSetFor` and `anyPartialInView`. Only the kernel's boundary, the session log and the residency instrument are mocked, and `MAX_RESIDENT_VERTICES` is lowered, through the
 * holder `cap` that the mock reads at each call, to 19 in `mount()`: with rows 1, 2 and 5 resident (12 vertices) a batch of 8 passes the cap and lets A go; rows 1 to 4 (16) fit. It is 24 where the scene tests a
 * camera change and must not meet the budget: on this branch the budget check counts a whole batch on top of what is resident, rows it already holds included (limitation item 98), so T's first batch of 8 on 12 counts
 * 20, and T's second fetch of rows 2, 3 and 4 counts 12 on 12, which fits at 24.
 * Scene: A is tile 7:7, T is 7:8, V is 7:9, in one grid row. Each row is one ring of 4 vertices filling its own box. Row 1 is the first look's, (0..1, 0..1). Row 2 lies across the edge of A and T,
 * row 5 in A only, rows 3 and 4 in T only, rows 7 and 8 in V only. The view S lies inside T only; S2 meets T and V and not A. Not the app: one jsdom process, a fake `Deck`, hand-scripted streams.
 */

import { Field, FixedSizeList, Float64, List, Table, tableToIPC, Uint64, vectorFromArray } from "apache-arrow";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
    }
    setProps(props: Record<string, unknown>): void {
      Object.assign(this.props, props);
    }
    pickObject(): unknown {
      return null;
    }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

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

vi.mock("../instrument/residencyInstrument", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../instrument/residencyInstrument")>();
  return {
    ...actual,
    recordResidencyStreamIssued: vi.fn(),
    recordResidencyTileRequested: vi.fn(),
    recordResidencyStreamEnded: vi.fn(),
    recordResidencyBatchArrived: vi.fn(),
  };
});

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: logSessionEventMock };
});

const cap = vi.hoisted(() => ({ value: 19 }));
// The cap the real ingest compares against, lowered for this file only (both the canvas and the session read it from this module).
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, get MAX_RESIDENT_VERTICES() { return cap.value; } };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { TileGridFrame } from "../canvas/tileGrid";
import type { TileGridLevel } from "../canvas/tileGridConstants";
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

const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };
const A = "7:7";
const T = "7:8";
const V = "7:9";
const FIRST_LOOK_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };
/** The sentence for a view that is filled with some areas not loaded (`SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`), as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
const NOTHING = "(the status line shows nothing)";
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;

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

function mount(): void {
  cap.value = 19;
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockReset();
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
}
async function unmount(): Promise<void> {
  if (live !== null) await act(async () => void (await live!.stop()));
  live = null;
  act(() => root.unmount());
  container.remove();
}
beforeEach(() => {
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  mount();
});
afterEach(unmount);

/** The microtasks a mint, an attach and a start take, inside `act` so the canvas's own state settles. */
async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}

function shrunk(box: AuthoritativeBbox, factor: number): AuthoritativeBbox {
  const cx = (box.xmin + box.xmax) / 2;
  const cy = (box.ymin + box.ymax) / 2;
  const hx = ((box.xmax - box.xmin) / 2) * factor;
  const hy = ((box.ymax - box.ymin) / 2) * factor;
  return { xmin: cx - hx, ymin: cy - hy, xmax: cx + hx, ymax: cy + hy };
}

/** The status line as the app folds it: every event through `nextResidencyStatus`; its words, or `NOTHING`. */
function wordsOf(events: ResidencyStatusEvent[]): string {
  let shown: ResidencyStatus | null = null;
  for (const event of events) shown = nextResidencyStatus(event, shown);
  return shown === null ? NOTHING : residencyStatusText(shown);
}
const overBudgetEvents = (events: ResidencyStatusEvent[]): ResidencyStatusEvent[] => events.filter((event) => event.kind === "candidate-over-budget");

interface Rig {
  canvas: () => WorkingCanvasHandle;
  session: CandidateArmSession;
  events: ResidencyStatusEvent[];
  frame: TileGridFrame;
  level: TileGridLevel;
  /** The streams a plan started that have neither ended nor been cancelled. */
  outstanding: () => string[];
  keyOf: (handle: string) => string;
  handleFor: (tileKey: string) => string | undefined;
  deliver: (handle: string, rows: Row[]) => void;
  end: (handle: string) => void;
  /** Answers every outstanding stream through `answer`, except those of the tiles `hold` names, which stay in flight. */
  drain: (answer: (handle: string, tileKey: string) => void, hold?: string[]) => Promise<void>;
  /** Fits so that the shown box lands on `view`, then waits for the session's own debounce: one plan. */
  showExactly: (view: AuthoritativeBbox) => Promise<void>;
  queries: (tileKey: string) => number;
  ids: () => number[];
  words: () => string;
}

/**
 * The real session on the real canvas: the first look delivers row 1 (4 vertices) and completes, which freezes the frame (origin -0.5, cell 0.125, the medium level) and plans the shown view.
 * `preTerminalView`, when given, is the view set before the look's terminal. `refuse` names tiles whose first query the mock refuses with a code the manager does not ask again for.
 */
async function openRig(opts: { preTerminalView?: AuthoritativeBbox; refuse?: string[] } = {}): Promise<Rig> {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const props = {
    dataset: "d1",
    geometryColumn: "geometry",
    geometryEncoding: ENCODING_POLYGON,
    projection: null,
    crsUnit: "metre",
    onHover: vi.fn(),
    onCanvasRefusal: vi.fn(),
    onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox),
    onViewportWithinLastQuery: vi.fn(),
    onViewShown: vi.fn(),
    style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));

  const events: ResidencyStatusEvent[] = [];
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas: ref.current!,
    columns: null,
    onResidencyStatusChange: (event) => {
      events.push(event);
    },
    applyScanEvent: () => {},
  });
  holder.session = session;
  live = session;

  const keyOfWire = (wire: { xmin: string; ymin: string }): string => {
    const frame = session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, session.manager.activeLevel);
    return tileKeyToString({ row: Math.round((decodeHexF64(wire.ymin) - frame.originY) / cell), col: Math.round((decodeHexF64(wire.xmin) - frame.originX) / cell) });
  };
  const refuse = new Set(opts.refuse ?? []);
  const tileOf = new Map<string, string>();
  const queryKeys: string[] = [];
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) return Promise.resolve({ stream: "sh_first" });
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    queryKeys.push(key);
    if (refuse.delete(key)) return Promise.reject(new SkpCallError({ code: "engine.refused_for_the_test", message: "refused for the test", fields: {} }));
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
  // A fit pads the box it is given: it is fitted as it is to measure the padding, then again scaled so that the shown box lands on `view`. Both fits come before the debounce runs.
  const showExactly = async (view: AuthoritativeBbox): Promise<void> => {
    act(() => {
      ref.current!.fitToBbox!(view);
    });
    const padded = ref.current!.shownViewportBbox!()!;
    const pad = (padded.xmax - padded.xmin) / (view.xmax - view.xmin);
    act(() => {
      ref.current!.fitToBbox!(shrunk(view, 1 / pad));
    });
    await act(async () => {
      await new Promise<void>((resolve) => setTimeout(resolve, 250)); // the session's own debounce is 120 ms
    });
    await settle();
  };
  if (opts.preTerminalView) await showExactly(opts.preTerminalView);
  act(() => {
    sinkFor("sh_first").onTerminal(COMPLETED);
  });
  const frame = session.manager.gridFrame;
  expect(frame, "setup: the first look established the grid frame").not.toBeNull();
  const level = session.manager.activeLevel;

  const drain = async (answer: (handle: string, tileKey: string) => void, hold: string[] = []): Promise<void> => {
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
  };
  return {
    canvas: () => ref.current!,
    session,
    events,
    frame: frame!,
    level,
    outstanding,
    keyOf,
    handleFor: (tileKey) => outstanding().find((h) => keyOf(h) === tileKey),
    deliver: (handle, rows) => act(() => sinkFor(handle).onBatch(rowsIpc(rows), true)),
    end: (handle) => {
      act(() => sinkFor(handle).onTerminal(COMPLETED));
      answered.add(handle);
    },
    drain,
    showExactly,
    queries: (tileKey) => queryKeys.filter((k) => k === tileKey).length,
    ids: () => [...ref.current!.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b),
    words: () => wordsOf(events),
  };
}

interface Scene {
  shared: Row; // id 2, across the edge of A and T
  aOnly: Row; // id 5
  t3: Row;
  t4: Row;
  v7: Row;
  v8: Row;
  s: AuthoritativeBbox; // inside T only
  s2: AuthoritativeBbox; // meets T and V, not A
}

function makeScene(rig: Pick<Rig, "frame" | "level">): Scene {
  const aBox = tileBbox(rig.frame, rig.level, { row: 7, col: 7 });
  const c = aBox.xmax - aBox.xmin;
  const edge = aBox.xmax;
  const y0 = aBox.ymin;
  const box = (x0: number, x1: number): AuthoritativeBbox => ({ xmin: edge + x0 * c, xmax: edge + x1 * c, ymin: y0 + 0.3 * c, ymax: y0 + 0.5 * c });
  const scene: Scene = {
    shared: { id: 2n, box: box(-0.3, 0.3) },
    aOnly: { id: 5n, box: box(-0.7, -0.5) },
    t3: { id: 3n, box: box(0.4, 0.6) },
    t4: { id: 4n, box: box(0.65, 0.85) },
    v7: { id: 7n, box: box(1.1, 1.25) },
    v8: { id: 8n, box: box(1.3, 1.4) },
    s: { xmin: edge + 0.02 * c, xmax: edge + 0.98 * c, ymin: y0 + 0.14 * c, ymax: y0 + 0.86 * c },
    s2: { xmin: edge + 0.6 * c, xmax: edge + 1.4 * c, ymin: y0 + 0.2 * c, ymax: y0 + 0.8 * c },
  };
  const coverOf = (b: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame, rig.level, b).map(tileKeyToString).sort();
  expect(coverOf(scene.shared.box), "setup: row 2 touches A and T and nothing else").toEqual([A, T]);
  for (const [row, tile] of [[scene.aOnly, A], [scene.t3, T], [scene.t4, T], [scene.v7, V], [scene.v8, V]] as Array<[Row, string]>) {
    expect(coverOf(row.box), `setup: row ${row.id} lies in ${tile} only`).toEqual([tile]);
  }
  expect(coverOf(scene.s), "setup: S covers T only").toEqual([T]);
  expect(coverOf(scene.s2), "setup: S2 covers T and V and not A").toEqual([T, V]);
  return scene;
}

/** The first plan, with the tiles of `hold` left in flight; every other tile completes, with the rows `rowsFor` gives it or none. */
async function planOne(rig: Rig, hold: string[], rowsFor: Record<string, Row[]> = {}): Promise<void> {
  await rig.drain((handle, key) => {
    if (rowsFor[key]) rig.deliver(handle, rowsFor[key]);
    rig.end(handle);
  }, hold);
  for (const key of hold) expect(rig.handleFor(key), `setup: ${key}'s stream is in flight`).toBeDefined();
}

/** S3's steps up to the camera change: A sends [2, 5]; T sends [2, 3]; the view moves to S. The caller goes on from there. */
async function runC1(rig: Rig, scene: Scene): Promise<{ hA: string; hT: string }> {
  cap.value = 24;
  await planOne(rig, [A, T]);
  const hA = rig.handleFor(A)!;
  const hT = rig.handleFor(T)!;
  rig.deliver(hA, [scene.shared, scene.aOnly]);
  rig.deliver(hT, [scene.shared, scene.t3]);
  await rig.showExactly(scene.s);
  return { hA, hT };
}

describe("a tile that loses a row while its stream runs", () => {
  // RECORDED MUTATION (M1, the lost-rows form, section 4.4): in `TileResidentSet.evictTile`, a protected suppressor of a cascaded id is marked partial with `markTilePartial` and no loss is recorded in its `lostIds`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M1): AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("lost rows, B1: a tile whose own batch lets the owner of its given-up row go does not read complete at its clean end", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T], { [A]: [scene.shared, scene.aOnly] });
    const hT = rig.handleFor(T)!;
    await rig.showExactly(scene.s);
    rig.deliver(hT, [scene.shared]);
    rig.deliver(hT, [scene.t3, scene.t4]);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.session.isFillComplete(), "the fill does not read complete").toBe(false);
    expect(rig.ids(), "resident ids").toEqual([1, 3, 4]);
    expect(overBudgetEvents(rig.events), "no over-budget status").toEqual([]);
  });

  // RECORDED MUTATION (M1, the lost-rows form, section 4.4): in `TileResidentSet.evictTile`, a protected suppressor of a cascaded id is marked partial with `markTilePartial` and no loss is recorded in its `lostIds`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M1): AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("lost rows, B2: a streaming tile whose given-up row's owner is let go by another tile's batch does not read complete", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [T, V], { [A]: [scene.shared, scene.aOnly] });
    const hT = rig.handleFor(T)!;
    const hV = rig.handleFor(V)!;
    await rig.showExactly(scene.s2);
    rig.deliver(hT, [scene.shared]);
    rig.deliver(hV, [scene.v7, scene.v8]);
    rig.end(hT);
    rig.end(hV);
    await settle();
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.ids(), "row 2 is not resident").not.toContain(2);
  });

  // RECORDED MUTATION (M1, the lost-rows form, section 4.4): in `TileResidentSet.evictTile`, a protected suppressor of a cascaded id is marked partial with `markTilePartial` and no loss is recorded in its `lostIds`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M1): AssertionError: the status line says some areas were not loaded: expected 'Showing 3 features — parts of this vi…' to be 'Filling has finished for this view — …' Reverted after observing.
  it("lost rows, C1: a streaming tile in view does not read complete after a camera change cancels the owner of its given-up row", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const { hT } = await runC1(rig, scene);
    rig.deliver(hT, [scene.t4]);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.ids(), "resident ids").toEqual([1, 3, 4]);
    expect(rig.canvas().isTileResidentInCandidateSet(A), "A is not resident").toBe(false);
  });

  // RECORDED MUTATION (M5, the lost-rows form, section 4.4): in `WorkingCanvas.clearTile`, the protection does not except the named tile.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M5): AssertionError: A is not resident: expected true to be false Reverted after observing.
  it("lost rows, C2: with no shared row, a camera change lets the cancelled tile go and the view reads complete", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [A, T]);
    const hA = rig.handleFor(A)!;
    const hT = rig.handleFor(T)!;
    rig.deliver(hA, [scene.aOnly]);
    rig.deliver(hT, [scene.t3]);
    await rig.showExactly(scene.s);
    expect(rig.canvas().isTileResidentInCandidateSet(A), "A is not resident").toBe(false);
    rig.deliver(hT, [scene.t4]);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids").toEqual([1, 3, 4]);
  });

  // RECORDED MUTATION (M2, the lost-rows form, section 4.4): in `WorkingCanvas.clearTile`, `evictTile` is called with no protection.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M2): AssertionError: row 3 is resident at once, after the camera change: expected [ 1 ] to include 3 Reverted after observing.
  it("lost rows, C3: a camera change that cancels a neighbour leaves the rows a tile in view has drawn", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const { hT } = await runC1(rig, scene);
    expect(rig.ids(), "row 3 is resident at once, after the camera change").toContain(3);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.ids(), "row 3 is still resident").toContain(3);
  });

  // RECORDED MUTATION (M8, the lost-rows form, section 4.4): in `emitResidencyStatus`, the `settled-partial` branch sets `standingWithinBudgetComplete` to false, as on the base.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M8): AssertionError: the status line shows nothing while T is fetched again: expected 'Filling has finished for this view — …' to be '(the status line shows nothing)' Reverted after observing.
  it("lost rows, C4: the tile is asked for once at the next camera change, reads complete with the row there, and is not asked for again", async () => {
    const rig = await openRig();
    const scene = makeScene(rig);
    const { hT } = await runC1(rig, scene);
    rig.deliver(hT, [scene.t4]);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.queries(T), "one query for T after its end").toBe(1);
    await rig.showExactly(shrunk(scene.s, 0.999));
    expect(rig.queries(T), "the small camera change asks for T again: two queries").toBe(2);
    expect(rig.words(), "the status line shows nothing while T is fetched again").toBe(NOTHING);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3, scene.t4]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids").toEqual([1, 2, 3, 4]);
    for (const factor of [0.998, 0.997]) {
      await rig.showExactly(shrunk(scene.s, factor));
      expect(rig.queries(T), "no further query for T").toBe(2);
    }
    expect(overBudgetEvents(rig.events), "no over-budget status over the run").toEqual([]);
  });

  // RECORDED MUTATION (M3, the lost-rows form, section 4.4): in `WorkingCanvas.applyTileViewportContext`, the latch reads `isTilePartial` in place of `isTileCutShort`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M3): AssertionError: no over-budget status: expected [ { …(5) } ] to deeply equal [] Reverted after observing.
  it("lost rows, a finished tile: a tile already complete that loses a row is asked for in the same plan, keeps its drawn rows and raises no over-budget status", async () => {
    cap.value = 24;
    const rig = await openRig();
    const scene = makeScene(rig);
    await planOne(rig, [A, T]);
    const hA = rig.handleFor(A)!;
    const hT = rig.handleFor(T)!;
    rig.deliver(hA, [scene.shared, scene.aOnly]);
    rig.deliver(hT, [scene.shared, scene.t3]);
    rig.end(hT);
    await rig.showExactly(scene.s);
    expect(rig.ids(), "row 3 is resident").toContain(3);
    expect(rig.queries(T), "T is asked for in the same plan: two queries").toBe(2);
    expect(overBudgetEvents(rig.events), "no over-budget status").toEqual([]);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids").toEqual([1, 2, 3]);
  });

  // RECORDED MUTATION (M4, the lost-rows form, section 4.4): in `TileResidentSet.isTilePartial`, every id in `lostIds` counts as missing, without asking whether it is on the map.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M4): AssertionError: the status line says the view is complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("lost rows, the pan back: a lost row that another tile brings back does not keep the view from reading complete", async () => {
    cap.value = 24;
    const rig = await openRig();
    const scene = makeScene(rig);
    const home = rig.canvas().shownViewportBbox!()!;
    await planOne(rig, [A, T]);
    const hT = rig.handleFor(T)!;
    rig.deliver(rig.handleFor(A)!, [scene.shared, scene.aOnly]);
    rig.deliver(hT, [scene.shared, scene.t3]);
    await rig.showExactly(scene.s);
    await rig.showExactly(home);
    expect(rig.queries(A), "A is asked for again: two queries").toBe(2);
    expect(rig.queries(T), "T is still in flight: one query").toBe(1);
    const hA2 = rig.handleFor(A)!;
    rig.deliver(hA2, [scene.shared, scene.aOnly]);
    rig.end(hA2);
    rig.end(hT);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids, 16 vertices").toEqual([1, 2, 3, 5]);
    expect(overBudgetEvents(rig.events), "no over-budget status").toEqual([]);
  });

  // RECORDED MUTATION (M8, the lost-rows form, section 4.4): in `emitResidencyStatus`, the `settled-partial` branch sets `standingWithinBudgetComplete` to false, as on the base.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M8): AssertionError: the status line shows nothing while T is fetched: expected 'Filling has finished for this view — …' to be '(the status line shows nothing)' Reverted after observing.
  it("lost rows, another cause: a not loaded sentence raised by a refused tile goes when a fill starts", async () => {
    const rig = await openRig({ refuse: [T] });
    const scene = makeScene(rig);
    await planOne(rig, []);
    expect(rig.words(), "the status line says some areas were not loaded").toBe(NOT_LOADED);
    expect(rig.canvas().isTileResidentInCandidateSet(T), "T is not resident").toBe(false);
    expect(rig.queries(T), "one query for T").toBe(1);
    await rig.showExactly(shrunk(rig.canvas().shownViewportBbox!()!, 0.999));
    expect(rig.queries(T), "the small camera change asks for T again: two queries").toBe(2);
    expect(rig.words(), "the status line shows nothing while T is fetched").toBe(NOTHING);
    rig.deliver(rig.handleFor(T)!, [scene.shared, scene.t3]);
    rig.end(rig.handleFor(T)!);
    await settle();
    expect(rig.words(), "the status line says the view is complete").toMatch(COMPLETE);
    expect(rig.ids(), "resident ids").toEqual([1, 2, 3]);
    expect(overBudgetEvents(rig.events), "no over-budget status").toEqual([]);
  });

  // RECORDED MUTATION (M1, the lost-rows form, section 4.4): in `TileResidentSet.evictTile`, a protected suppressor of a cascaded id is marked partial with `markTilePartial` and no loss is recorded in its `lostIds`.
  // OBSERVED AT bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c (mutation M1): AssertionError: order [a1 a2 t1 M t2 t3] after t3: the complete sentence shows with rows missing: expected [ 2 ] to deeply equal [] Reverted after observing.
  it("lost rows, the walk: no order of the two tiles' deliveries and one camera change ends complete with a row missing", async () => {
    // A: [2, 5] then its end. T: [2], [3, 4], then its end. M: the one move, to S. Every order that keeps each stream's own order; an A event after M is skipped, since the app has cancelled A.
    const orders = new Map<string, string[]>();
    const walk = (a: number, t: number, moved: boolean, done: string[]): void => {
      if (a === 2 && t === 3 && moved) {
        orders.set(done.filter((e, i) => !(e.startsWith("a") && done.indexOf("M") >= 0 && done.indexOf("M") < i)).join(" "), done);
        return;
      }
      if (a < 2) walk(a + 1, t, moved, [...done, `a${a + 1}`]);
      if (t < 3) walk(a, t + 1, moved, [...done, `t${t + 1}`]);
      if (!moved) walk(a, t, true, [...done, "M"]);
    };
    walk(0, 0, false, []);
    expect(orders.size, "the walk's distinct orders").toBe(34);

    const view0: AuthoritativeBbox = { xmin: 0.5 - 0.45 * 0.125, xmax: 0.5 + 0.45 * 0.125, ymin: 0.375 + 0.2 * 0.125, ymax: 0.375 + 0.875 * 0.125 };
    for (const [label, order] of orders) {
      const rig = await openRig({ preTerminalView: view0 });
      const scene = makeScene(rig);
      await settle();
      expect(rig.outstanding().map((h) => rig.keyOf(h)).sort(), `order [${label}]: the first plan has the two tiles A and T`).toEqual([A, T]);
      const hA = rig.handleFor(A)!;
      const hT = rig.handleFor(T)!;
      const whole: Record<string, Row[]> = { [A]: [scene.shared, scene.aOnly], [T]: [scene.shared, scene.t3, scene.t4] };
      const cancelled = (h: string): boolean => cancelMock.mock.calls.some((c) => String(c[0]) === h);
      const missing = (moved: boolean): number[] => (moved ? [1, 2, 3, 4] : [1, 2, 3, 4, 5]).filter((id) => !rig.ids().includes(id));
      let moved = false;
      for (const event of order) {
        const [stream, step] = [event[0], Number(event[1])];
        if (event === "M") {
          await rig.showExactly(scene.s);
          moved = true;
        } else if (!cancelled(stream === "a" ? hA : hT)) {
          const handle = stream === "a" ? hA : hT;
          if (stream === "a" && step === 1) rig.deliver(handle, whole[A]);
          else if (stream === "t" && step === 1) rig.deliver(handle, [scene.shared]);
          else if (stream === "t" && step === 2) rig.deliver(handle, [scene.t3, scene.t4]);
          else rig.end(handle);
        }
        await settle();
        if (COMPLETE.test(rig.words())) expect(missing(moved), `order [${label}] after ${event}: the complete sentence shows with rows missing`).toEqual([]);
      }
      cap.value = 24;
      let changes = 0;
      for (;;) {
        await rig.drain((handle, key) => {
          if (whole[key]) rig.deliver(handle, whole[key]);
          rig.end(handle);
        });
        if (COMPLETE.test(rig.words()) || changes === 2) break;
        changes++;
        await rig.showExactly(shrunk(scene.s, 0.999));
      }
      expect(rig.words(), `order [${label}]: complete after ${changes} small camera changes`).toMatch(COMPLETE);
      expect(rig.ids(), `order [${label}]: rows 1 to 4 are resident`).toEqual([1, 2, 3, 4]);
      await unmount();
      mount();
    }
  }, 600000);
});
