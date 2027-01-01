// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The status line reads the view shown (`governance/forms/frontends/THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md`, sections 3 and 4.2): the REAL session, manager and canvas (deck's `Deck` alone replaced), with the mock set
 * of `candidateArmSession.fitAfterMove.test.tsx`; canvas 400 by 300 until a test changes its size (deck's `onResize`, as the app's layout does). `UNTILED_FIRST_LOOK_ROW_LIMIT` is 2 here except in V20a, V20b and V21, which raise it to 10, and the vertex cap is the shipped one
 * except in V11, V18, V20b, V21 and V22. Rows of 4 vertices: row 1 (0..1, 0..1), row 2 (10..11, 0..1), row W (0..11, 0..1), row 4 (0.5..9, 0.2..0.4). The canvas tells the session what `App.tsx` tells it, by an optional call. Not the app.
 */

import { Field, FixedSizeList, Float64, List, Table, tableToIPC, Uint64, vectorFromArray } from "apache-arrow";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const decks = vi.hoisted(() => ({ last: null as null | { props: Record<string, unknown> } }));
vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
      decks.last = this;
    }
    setProps = (props: Record<string, unknown>): void => void Object.assign(this.props, props);
    pickObject = (): unknown => null;
    finalize = (): void => {};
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

// The first look's row limit, lowered to 2 for this file and raised by V20a, V20b and V21 alone, and the vertex cap, lowered by V11, V18, V20b, V21 and V22 alone (getters, since a mock holds for the whole file).
const limit = vi.hoisted(() => ({ raised: null as number | null }));
vi.mock("../canvas/tileGridConstants", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/tileGridConstants")>();
  return { ...actual, get UNTILED_FIRST_LOOK_ROW_LIMIT(): number { return limit.raised ?? 2; } };
});
const cap = vi.hoisted(() => ({ lowered: null as number | null }));
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, get MAX_RESIDENT_VERTICES(): number { return cap.lowered ?? actual.MAX_RESIDENT_VERTICES; } };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import { tileCoverForBbox } from "../canvas/tileGrid";
import { INITIAL_TILE_KEY } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { decodeHexF64, encodeHexF64 } from "../skp/codec";
import type { Bbox, Filter } from "../skp/types";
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
const NOTHING = "(the status line shows nothing)";
/** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
/** `SETTLED_PARTIAL_FAILURE_TEXT`, as shown. */
const FAILED = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.";
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
const OVER_BUDGET = /^Showing \d+ (of ~\d+ )?features — /;
const F: Filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
const MOST_TILES_IN_A_PLAN = 160;
const box = (xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox => ({ xmin, ymin, xmax, ymax });
const meets = (a: AuthoritativeBbox, b: AuthoritativeBbox): boolean => a.xmin < b.xmax && b.xmin < a.xmax && a.ymin < b.ymax && b.ymin < a.ymax;
/** A box around row 1, and one far from every row and from the cover of the open's fitted view, with the canvas's 4 to 3 shape. */
const AROUND_ROW1 = box(-0.2, -0.025, 1.2, 1.025);
const FAR = box(29.8, -0.025, 31.2, 1.025);
/** A first look that asks for an area. */
const AREA: Bbox = { xmin: encodeHexF64(-1), ymin: encodeHexF64(-1), xmax: encodeHexF64(12), ymax: encodeHexF64(2) };

interface Row {
  id: bigint;
  box: AuthoritativeBbox;
}
const ROW1: Row = { id: 1n, box: box(0, 0, 1, 1) };
const ROW2: Row = { id: 2n, box: box(10, 0, 11, 1) };
const ROWW: Row = { id: 3n, box: box(0, 0, 11, 1) };
const ROW4: Row = { id: 4n, box: box(0.5, 0.2, 9, 0.4) };
const LOOK_ROWS = [ROW1, ROW2];

const fsl = new FixedSizeList(2, new Field("xy", new Float64(), false));
const polygonType = new List(new Field("rings", new List(new Field("vertices", fsl, false)), false));

/** The engine's envelope shape as `attributeBatchIpc` writes it, with each row's own box: one ring of 4 vertices per row. */
function rowsIpc(rows: Row[]): Uint8Array {
  const rings = rows.map(({ box: b }) => [[[b.xmin, b.ymin], [b.xmax, b.ymin], [b.xmax, b.ymax], [b.xmin, b.ymin]] as Array<[number, number]>]);
  const table = new Table({ id: vectorFromArray(rows.map((r) => r.id), new Uint64()), geometry: vectorFromArray(rings, polygonType) });
  table.schema.metadata.set("frame", EXPECTED_FRAME);
  table.schema.metadata.set("geometry_encoding", ENCODING_POLYGON);
  table.schema.metadata.set("attribute_columns", JSON.stringify([]));
  return tableToIPC(table, "stream");
}

let container: HTMLDivElement;
let root: Root;
let live: CandidateArmSession | null = null;
let size = { w: 400, h: 300 };

beforeEach(() => {
  size = { w: 400, h: 300 };
  cap.lowered = null;
  limit.raised = null;
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => size.w });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => size.h });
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
/** A full wait: the session's own debounce is 120 ms. */
async function afterWait(): Promise<void> {
  await act(async () => {
    await new Promise<void>((resolve) => setTimeout(resolve, 250));
  });
  await settle();
}

/** The real session on the real canvas, over `scene`'s rows (a list the tests may add to). A tile query is answered with the scene's rows that meet its box, then a clean end. */
async function openRig(scene: Row[]) {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  /** What `App.tsx` does for `onViewShown` and `onViewportWithinLastQuery`: tell the session. An optional call, so that the base fails by assertion. */
  const tell = (bbox: AuthoritativeBbox): void => (holder.session as unknown as { viewShown?: (b: AuthoritativeBbox) => void } | null)?.viewShown?.(bbox);
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre", onHover: vi.fn(), onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox), onViewportWithinLastQuery: tell, onViewShown: tell, style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));
  const canvas = ref.current!;
  const events: ResidencyStatusEvent[] = [];
  let shown: ResidencyStatus | null = null;
  const ids = (): number[] => [...canvas.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b);
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas,
    columns: null,
    onResidencyStatusChange: (event) => {
      events.push(event);
      shown = nextResidencyStatus(event, shown);
    },
    applyScanEvent: () => {},
  });
  holder.session = session;
  live = session;
  const planSpy = vi.spyOn(session.manager, "onCameraChange");

  const keyOfWire = (wire: { xmin: string; ymin: string }): string => {
    const frame = session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, session.manager.activeLevel);
    return tileKeyToString({ row: Math.round((decodeHexF64(wire.ymin) - frame.originY) / cell), col: Math.round((decodeHexF64(wire.xmin) - frame.originX) / cell) });
  };
  const looks: string[] = [];
  const tileOf = new Map<string, string>();
  let tileQueries = 0;
  // The rig tells a look by its row limit, not by a missing area: a look may carry one (V7).
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown, _crs: unknown, limit: unknown) => {
    if (limit !== null) {
      looks.push(`sh_look${looks.length + 1}`);
      return Promise.resolve({ stream: looks.at(-1) });
    }
    tileQueries += 1;
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    const stream = `sh_t${tileOf.size + 1}`;
    tileOf.set(stream, key);
    return Promise.resolve({ stream });
  });
  const sinkFor = (handle: string): StreamSink => {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for ${handle}`);
    return call[0].sink as StreamSink;
  };
  const answered = new Set<string>();
  const cancelled = (): string[] => cancelMock.mock.calls.map((c) => String(c[0]));
  const started = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string);
  /** The tile streams a plan started that have neither ended nor been cancelled. */
  const outstanding = (): string[] => started().filter((h) => tileOf.has(h) && !answered.has(h) && !cancelled().includes(h));
  const tileBoxOf = (handle: string): AuthoritativeBbox => {
    const [row, col] = tileOf.get(handle)!.split(":").map(Number);
    return tileBbox(session.manager.gridFrame!, session.manager.activeLevel, { row, col });
  };
  const deliver = (handle: string, rows: Row[]): void => act(() => sinkFor(handle).onBatch(rowsIpc(rows), true));
  const end = (handle: string, terminal: Terminal = COMPLETED): void => {
    act(() => sinkFor(handle).onTerminal(terminal));
    answered.add(handle);
  };
  const answer = (handle: string): void => {
    const rows = scene.filter((r) => meets(r.box, tileBoxOf(handle)));
    if (rows.length > 0) deliver(handle, rows);
    end(handle);
  };
  /** The most tiles any plan so far asked for: the cover of its box. */
  const mostTiles = (): number => (session.manager.gridFrame === null ? 0 : Math.max(0, ...planSpy.mock.calls.map((c) => tilesCoveringBbox(session.manager.gridFrame!, session.manager.activeLevel, c[0]).length)));
  const drain = async (): Promise<void> => {
    let open: string[] = [];
    for (let round = 0; round < 400; round++) {
      await settle();
      open = outstanding();
      if (open.length === 0) break;
      for (const handle of open) answer(handle);
    }
    expect(open, "setup: the drive ended with no tile query outstanding").toEqual([]);
    expect(mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  };
  /** A reissue under `filter` (the open, an Apply or a Clear), asking for `area` or none; then, as `applyFilter` does, the canvas's reset once more. Answers the look's stream name. */
  const reissue = async (filter: Filter | null, resetAgain = true, area: Bbox | null = null): Promise<string> => {
    await act(async () => void (await session.reissueUnrestricted(area, filter)));
    if (resetAgain) act(() => canvas.resetFitForNewGeneration());
    return looks.at(-1)!;
  };
  const lookBatch = (look: string, rows: Row[] = LOOK_ROWS): void => deliver(look, rows);
  const lookEnd = (look: string, terminal: Terminal = COMPLETED): void => act(() => sinkFor(look).onTerminal(terminal));
  const words = (): string => (shown === null ? NOTHING : residencyStatusText(shown));
  /** An open or a reissue that settles: the look's batch fits, its end plans the fitted view, every tile ends. */
  const settled = async (filter: Filter | null, resetAgain: boolean, rows: Row[] = LOOK_ROWS, area: Bbox | null = null): Promise<void> => {
    const look = await reissue(filter, resetAgain, area);
    if (rows.length > 0) lookBatch(look, rows);
    lookEnd(look);
    await drain();
    await afterWait();
    await drain();
    expect(words(), "setup: the settled view reads complete").toMatch(COMPLETE);
  };
  /** A move to `view`: deck's `onViewStateChange` with a drag tick, read first at the origin so that the camera's centre gives the frame origin; the zoom is of the canvas's size now. */
  const moveTo = (view: AuthoritativeBbox): void => {
    const zoom = Math.log2(size.w / (view.xmax - view.xmin));
    const tick = (x: number, y: number): void =>
      act(() => {
        (decks.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target: [x, y, 0], zoom }, interactionState: { isDragging: true } });
      });
    tick(0, 0);
    const [ox, oy] = canvas.currentView!()!.centre;
    tick((view.xmin + view.xmax) / 2 - ox, (view.ymin + view.ymax) / 2 - oy);
  };
  /** The map's size changes, as the layout does it: the canvas's client size, then deck's `onResize`. */
  const resize = (w: number, h: number): void => {
    size = { w, h };
    act(() => (decks.last!.props.onResize as () => void)());
  };
  return {
    canvas, session, events, looks, ids, words, status: () => shown, requests: () => looks.length + tileQueries, cancelled,
    frame: () => session.manager.gridFrame!, level: () => session.manager.activeLevel, planBoxes: () => planSpy.mock.calls.map((c) => c[0]),
    outstanding, tileBoxOf, answer, fail: (handle: string) => end(handle, PRODUCER_FAILED), drain, reissue, lookBatch, lookEnd, settled, moveTo, resize,
  };
}
type Rig = Awaited<ReturnType<typeof openRig>>;

const coverKeys = (rig: Rig, view: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame(), rig.level(), view).map(tileKeyToString);

/** A settled open over `scene`: the look sends `rows` (its first look has no area), the tiles end, the line reads complete. */
async function settledOpen(scene: Row[], rows: Row[] = LOOK_ROWS): Promise<Rig> {
  const rig = await openRig(scene);
  await rig.settled(null, false, rows);
  return rig;
}

/** Section 3's set-up where a test enlarges past the cover: the larger view needs a cell outside the last plan's cover, and a row that passes lies in that margin and is not resident. Answers the larger view. */
function enlarge(rig: Rig, scene: Row[], w = 800, h = 600): AuthoritativeBbox {
  rig.resize(w, h);
  const view = rig.canvas.shownViewportBbox!()!;
  const planned = new Set(coverKeys(rig, rig.planBoxes().at(-1)!));
  const added = tilesCoveringBbox(rig.frame(), rig.level(), view).filter((k) => !planned.has(tileKeyToString(k)));
  expect(added.length, "setup: the larger view needs a cell outside the last plan's cover").toBeGreaterThan(0);
  const cell = tileBbox(rig.frame(), rig.level(), added[0]);
  const [x, y] = [(Math.max(cell.xmin, view.xmin) + Math.min(cell.xmax, view.xmax)) / 2, (Math.max(cell.ymin, view.ymin) + Math.min(cell.ymax, view.ymax)) / 2];
  const margin: Row = { id: 99n, box: box(x - 0.001, y - 0.001, x + 0.001, y + 0.001) };
  scene.push(margin);
  expect(meets(margin.box, view), "setup: a row that passes lies in the larger view").toBe(true);
  expect(rig.ids(), "setup: that row is not resident").not.toContain(99);
  return view;
}

/** V20's ending: the look (limit raised to 10, two rows sent, row 1 let go before row 2) ends clean, its entry holds row 2 alone, and a larger map reads not loaded. */
async function endLetGoLookAndEnlarge(rig: Rig, look: string, scene: Row[]): Promise<void> {
  rig.lookEnd(look);
  await rig.drain();
  await afterWait();
  await rig.drain();
  expect(rig.words(), "setup: the complete sentence stands at the first size").toMatch(COMPLETE);
  expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look ended clean below its row limit and the map holds an entry for it, not marked partial").toBe(true);
  expect(rig.ids(), "setup: the entry holds row 2 and not the earlier row 1").toEqual([2]);
  expect(rig.events.map((e) => e.kind), "setup: no over-budget sentence was raised").not.toContain("candidate-over-budget");
  enlarge(rig, scene);
  expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
}

describe("the status line reads the view shown", () => {
  // RECORDED MUTATION (M1, this form, section 4.5): isFillComplete does not ask shownViewIsPlanned.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M1): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V1: past the look's row limit, a larger map gives the not-loaded sentence with no request, and the first size brings the complete one back", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const asked = rig.requests();
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
    expect(rig.requests(), "no request was sent").toBe(asked);
    rig.resize(400, 300);
    expect(rig.words(), "the first size brings the complete sentence back").toMatch(COMPLETE);
    expect(rig.requests(), "still no request").toBe(asked);
  }, 120000);
  // RECORDED MUTATION (M6, this form, section 4.5): the exemption is removed.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M6): AssertionError: the larger map reads complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("view shown, V2: a look that ended clean below its row limit keeps the complete sentence at a larger size", async () => {
    const scene = [ROWW];
    const rig = await settledOpen(scene, [ROWW]);
    const sent = rig.events.length;
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads complete").toMatch(COMPLETE);
    expect(rig.events.length, "no status was sent").toBe(sent);
  }, 120000);
  // RECORDED MUTATION (M1, this form, section 4.5): isFillComplete does not ask shownViewIsPlanned.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M1): AssertionError: the map that comes back larger reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for thi … Reverted after observing.
  it("view shown, V3: a map that had no size and comes back larger gives the not-loaded sentence", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const sent = rig.events.length;
    rig.resize(0, 0);
    expect(rig.words(), "a size of zero tells nothing").toMatch(COMPLETE);
    expect(rig.events.length, "a size of zero sent no status").toBe(sent);
    enlarge(rig, scene);
    expect(rig.words(), "the map that comes back larger reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M1, this form, section 4.5): isFillComplete does not ask shownViewIsPlanned.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M1): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V4: after a saved view applied in the turn of the open, a larger map gives the not-loaded sentence", async () => {
    const scene = [ROW1, ROW2];
    const rig = await openRig(scene);
    const look = await rig.reissue(null, false);
    act(() => rig.canvas.applyView!({ centre: [5.5, 0.5], zoom: Math.log2(400 / 6) })); // the saved view, unreported: the look's data does not move it
    rig.lookBatch(look);
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the settled view reads complete").toMatch(COMPLETE);
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M3, this form, section 4.5): viewShown sends a status at every call.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M3): AssertionError: no status was sent: expected 5 to be 4 // Object.is equality Reverted after observing.
  it("view shown, V5: a growth inside the planned cells keeps the complete sentence and sends no status", async () => {
    const scene = [ROW1, ROW2, ROW4];
    const rig = await settledOpen(scene);
    await rig.settled(F, true, [ROW1, ROW4]); // a fit on a smaller box than the frame was made from
    expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look reached its limit").toBe(false);
    const sent = rig.events.length;
    rig.resize(404, 303);
    const planned = coverKeys(rig, rig.planBoxes().at(-1)!);
    expect(coverKeys(rig, rig.canvas.shownViewportBbox!()!).every((k) => planned.includes(k)), "setup: every cell of the larger view is in the last plan's cover").toBe(true);
    expect(rig.words(), "the line still reads complete").toMatch(COMPLETE);
    expect(rig.events.length, "no status was sent").toBe(sent);
  }, 120000);
  // RECORDED MUTATION (M12, this form, section 4.5): a plan sets shownBox to null.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M12): AssertionError: the plan was filled and the line reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for t … Reverted after observing.
  it("view shown, V6: a map made larger inside the fitted view's wait does not read complete when that plan is filled", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const look = await rig.reissue(F);
    rig.moveTo(AROUND_ROW1); // waiting: its plan has not run
    rig.lookBatch(look); // the fit replaces it
    rig.lookEnd(look);
    const plans = rig.planBoxes().length;
    rig.resize(800, 600); // inside the wait
    expect(rig.planBoxes().length, "setup: no plan ran inside the wait").toBe(plans);
    await afterWait();
    await rig.drain();
    await afterWait();
    await rig.drain();
    const planned = new Set(coverKeys(rig, rig.planBoxes().at(-1)!)); // no second resize: the box stored in the wait is the one judged
    expect(tilesCoveringBbox(rig.frame(), rig.level(), rig.canvas.shownViewportBbox!()!).some((k) => !planned.has(tileKeyToString(k))), "setup: the shown view needs a cell outside the filled plan's cover").toBe(true);
    expect(rig.words(), "the plan was filled and the line reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M7, this form, section 4.5): the exemption ignores that the look asked for no area (bbox === null).
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M7): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V7: a look that asked for an area gives no exemption, although it ended clean below its limit", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    await rig.settled(F, true, [ROW1], AREA); // one row, below the limit of 2
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M10, this form, section 4.5): the exemption ignores whether the look's rows are whole.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M10): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V8: a look whose rows were let go gives no exemption", async () => {
    const scene = [ROW1];
    const rig = await openRig(scene);
    const look = await rig.reissue(null, false);
    act(() => rig.canvas.applyView!({ centre: [2.2, 0.5], zoom: Math.log2(400 / 1.5) })); // a view beside row 1, which the look delivers
    rig.lookBatch(look, [ROW1]);
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the settled view reads complete").toMatch(COMPLETE);
    expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look's rows are whole").toBe(true);
    act(() => rig.canvas.clearTile(INITIAL_TILE_KEY)); // an eviction
    enlarge(rig, scene);
    expect(meets(rig.canvas.shownViewportBbox!()!, ROW1.box), "setup: the larger view meets row 1").toBe(true);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M11, this form, section 4.5): the exemption leaves out the case of no row.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M11): AssertionError: the larger map reads complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("view shown, V9: a look that ended clean with no row keeps the complete sentence at a larger size", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    scene.length = 0;
    await rig.settled(F, true, []); // the Apply's look ends with no row
    const sent = rig.events.length;
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads complete").toMatch(COMPLETE);
    expect(rig.events.length, "no status was sent").toBe(sent);
  }, 120000);
  // RECORDED MUTATION (M18, this form, section 4.5): viewShown itself sends the not-loaded event whenever the answer is no.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M18): AssertionError: the failed-load sentence stands: expected 'Filling has finished for this view — …' to be 'Filling has finished for this view, b…' // O … Reverted after observing.
  it("view shown, V10: a larger map does not displace the failed-load sentence", async () => {
    const scene = [ROW1, ROW2];
    const rig = await openRig(scene);
    const look = await rig.reissue(null, false);
    rig.lookBatch(look);
    rig.lookEnd(look);
    await settle();
    rig.fail(rig.outstanding()[0]);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the failed-load sentence stands").toBe(FAILED);
    enlarge(rig, scene);
    expect(rig.words(), "the failed-load sentence stands").toBe(FAILED);
  }, 120000);
  // RECORDED MUTATION (M18, this form, section 4.5): viewShown itself sends the not-loaded event whenever the answer is no.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M18): AssertionError: the over-budget sentence stands: expected 'Filling has finished for this view — …' to match /^Showing \d+ (of ~\d+ )?features — / Reverted after observing.
  it("view shown, V11: a larger map does not displace the over-budget sentence", async () => {
    cap.lowered = 7;
    const scene = [ROW1, ROW2];
    const rig = await openRig(scene);
    const first = await rig.reissue(null, false);
    rig.lookBatch(first, [ROW1]);
    rig.lookBatch(first, [ROW1, ROW2]); // row 2 is cut, outside the view
    rig.lookEnd(first);
    await rig.drain();
    await afterWait();
    await rig.drain();
    const look = await rig.reissue(F);
    rig.lookBatch(look, [ROW1, ROW2]); // cut before the auto-fit
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the over-budget sentence stands at rest").toMatch(OVER_BUDGET);
    enlarge(rig, scene);
    expect(rig.words(), "the over-budget sentence stands").toMatch(OVER_BUDGET);
  }, 120000);
  // RECORDED MUTATION (M18, this form, section 4.5): viewShown itself sends the not-loaded event whenever the answer is no.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M18): AssertionError: no status was sent: expected 4 to be 3 // Object.is equality Reverted after observing.
  it("view shown, V12: after a Cancel a larger map sends no status and the stopped sentence stands", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    act(() => void rig.session.relinquishFill());
    expect(rig.status()?.kind, "setup: the stopped sentence stands").toBe("candidate-relinquished");
    const sent = rig.events.length;
    enlarge(rig, scene);
    expect(rig.events.length, "no status was sent").toBe(sent);
    expect(rig.status()?.kind, "the stopped sentence stands").toBe("candidate-relinquished");
  }, 120000);
  // RECORDED MUTATION (M1, this form, section 4.5): isFillComplete does not ask shownViewIsPlanned.
  // OBSERVED AT de8db9d060717795b9b69c99938ee579d807336d (mutation M1): AssertionError: at rest the line reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // … Reverted after observing.
  it("view shown, V13: a map made larger while tiles are loading says nothing until rest, and then the not-loaded sentence", async () => {
    const scene = [ROW1, ROW2];
    const rig = await openRig(scene);
    const look = await rig.reissue(null, false);
    rig.lookBatch(look);
    rig.lookEnd(look);
    await settle();
    expect(rig.outstanding().length, "setup: tiles are being loaded").toBeGreaterThan(0);
    const sent = rig.events.length;
    rig.resize(800, 600);
    expect(rig.events.length, "no status was sent while tiles were loading").toBe(sent);
    await rig.drain();
    await afterWait();
    await rig.drain();
    enlarge(rig, scene);
    expect(rig.words(), "at rest the line reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M15, this form, section 4.5): viewShown does not ask whether the session has ended.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M15): AssertionError: no status was sent: expected 3 to be 2 // Object.is equality Reverted after observing.
  it("view shown, V14: after the session has ended a larger map sends no status", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    act(() => rig.session.manager.notifySessionEnded("the source changed"));
    const sent = rig.events.length;
    enlarge(rig, scene);
    expect(rig.events.length, "no status was sent").toBe(sent);
  }, 120000);
  // RECORDED MUTATION (M3, this form, section 4.5): viewShown sends a status at every call.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M3): AssertionError: one not-loaded status, then one complete: expected [ 'partial', 'partial', 'complete' ] to deeply equal [ 'partial', 'complete' ] Reverted after observing.
  it("view shown, V15: a run of sizes out of the planned cells and back sends one not-loaded status and one complete one, and no request", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const [sent, asked] = [rig.events.length, rig.requests()];
    enlarge(rig, scene);
    rig.resize(900, 675);
    rig.resize(400, 300);
    expect(rig.events.slice(sent).map((e) => (e as { settled?: string }).settled ?? e.kind), "one not-loaded status, then one complete").toEqual(["partial", "complete"]);
    expect(rig.requests(), "no request was sent").toBe(asked);
  }, 120000);
  // RECORDED MUTATION (M8, this form, section 4.5): the exemption ignores the terminal's kind.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M8): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V16: a look that failed gives no exemption to a view a tile's batch fitted later", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const look = await rig.reissue(F);
    rig.lookEnd(look, PRODUCER_FAILED); // no row
    expect(rig.status()?.kind, "setup: the failed first look says so").toBe("candidate-first-look-failed");
    rig.moveTo(AROUND_ROW1);
    await afterWait();
    const tile = rig.outstanding().find((h) => meets(rig.tileBoxOf(h), ROW1.box));
    expect(tile, "setup: a tile of the move meets row 1").toBeDefined();
    rig.answer(tile!); // its batch fits the map
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the fitted view reads complete").toMatch(COMPLETE);
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M13, this form, section 4.5): onViewportChanged leaves shownBox as it was.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M13): AssertionError: the last sentence is the complete one: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ … Reverted after observing.
  it("view shown, V17: a move after the larger map asks for the view and ends with the complete sentence", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const larger = enlarge(rig, scene);
    const asked = rig.requests();
    rig.moveTo(FAR);
    await afterWait();
    await rig.drain();
    await afterWait();
    await rig.drain();
    const planned = coverKeys(rig, rig.planBoxes().at(-1)!);
    expect(coverKeys(rig, larger).some((k) => !planned.includes(k)), "setup: the larger box is not inside the cover of the last view").toBe(true);
    expect(rig.requests(), "the move asked for its view").toBeGreaterThan(asked);
    expect(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
  }, 120000);
  // RECORDED MUTATION (M19, this form, section 4.5): M1 together with M10 of the first-look form.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M19): AssertionError: setup: the cut batch raised the over-budget status: expected [] to include 'candidate-over-budget' Reverted after observing.
  it("view shown, V18: a move, the fit, its plan, a row the look had to cut and a larger map never end under the complete sentence", async () => {
    cap.lowered = 7;
    const row2: Row = { id: 2n, box: box(1.6, 0, 2, 1) }; // beside row 1, so that the larger map reaches it
    const scene = [ROW1, row2];
    const rig = await openRig(scene);
    const first = await rig.reissue(null, false);
    rig.lookBatch(first, [ROW1]);
    rig.lookBatch(first, [ROW1, row2]);
    rig.lookEnd(first);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the settled open reads complete").toMatch(COMPLETE);
    const look = await rig.reissue(F, false);
    rig.moveTo(AROUND_ROW1); // a small camera change, reported
    act(() => rig.canvas.resetFitForNewGeneration()); // as applyFilter does after an issued request
    await afterWait();
    await rig.drain(); // a tile's batch with row 1 takes the auto-fit
    await afterWait(); // the fitted view is planned
    await rig.drain();
    expect(rig.canvas.shownViewportBbox!()!, "setup: the shown view is not the reported one").not.toEqual(AROUND_ROW1);
    expect(meets(rig.canvas.shownViewportBbox!()!, row2.box), "setup: the shown view does not meet row 2").toBe(false);
    rig.lookBatch(look, [ROW1]);
    const before = rig.events.length;
    rig.lookBatch(look, [ROW1, row2]); // cut after the fit replaced the move
    expect(rig.events.slice(before).map((e) => e.kind), "setup: the cut batch raised the over-budget status").toContain("candidate-over-budget");
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.ids(), "setup: row 2 is not resident").not.toContain(2);
    const view = rig.canvas.shownViewportBbox!()!;
    rig.resize(800, 600);
    expect(meets(rig.canvas.shownViewportBbox!()!, row2.box) && !meets(view, row2.box), "setup: the larger map reaches the cut row and the map before it did not").toBe(true);
    expect(rig.words(), `the last sentence is not the complete one (events since the cut: ${rig.events.slice(before).map((e) => e.kind).join(", ")})`).not.toMatch(COMPLETE);
  }, 120000);
  // RECORDED MUTATION (M14, this form, section 4.5): a reissue leaves lookDeliveredAll as it was.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M14): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V19: a look stopped by a Cancel does not inherit the exemption of the look before it", async () => {
    const scene = [ROWW];
    const rig = await settledOpen(scene, [ROWW]);
    const look = await rig.reissue(F);
    act(() => void rig.session.relinquishFill()); // the Cancel: the look is stopped before it delivers
    expect(rig.cancelled(), "setup: the Cancel stopped the look").toContain(look);
    rig.moveTo(AROUND_ROW1);
    await afterWait();
    const tile = rig.outstanding().find((h) => meets(rig.tileBoxOf(h), ROWW.box));
    expect(tile, "setup: a tile of the move meets row W").toBeDefined();
    rig.answer(tile!); // its batch fits the map
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the fitted view reads complete").toMatch(COMPLETE);
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
  // RECORDED MUTATION (M20, this form, Amendment 2): the check before a look's batch goes to the map, that earlier rows were taken in and the map holds no entry for the look, is left out.
  // OBSERVED AT fedc2b08c076ef65f061a2044ba12f793c518816 (mutation M20): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V20a: a look whose earlier rows were let go between two of its batches gives no exemption", async () => {
    limit.raised = 10;
    const scene = [ROW1, ROW2];
    const rig = await openRig(scene);
    const look = await rig.reissue(null, false);
    act(() => rig.canvas.applyView!({ centre: [2.2, 0.5], zoom: Math.log2(400 / 1.5) })); // a view beside row 1: the look's first batch does not fit the camera
    rig.lookBatch(look, [ROW1]);
    act(() => rig.canvas.clearTile(INITIAL_TILE_KEY)); // the cascade of a tile's eviction
    rig.lookBatch(look, [ROW2]);
    await endLetGoLookAndEnlarge(rig, look, scene);
  }, 120000);
  // RECORDED MUTATION (M21, this form, Amendment 2): the check of the keys that a look's batch made the map let go, for the look's own, is left out.
  // OBSERVED AT fedc2b08c076ef65f061a2044ba12f793c518816 (mutation M21): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, V20b: a look whose own batch made the map let its earlier rows go gives no exemption", async () => {
    limit.raised = 10;
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    rig.moveTo(FAR); // the last plan lies elsewhere: the look's key is not protected
    await afterWait();
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(meets(rig.planBoxes().at(-1)!, ROWW.box), "setup: the last plan does not meet the look's rows").toBe(false);
    const look = await rig.reissue(null, false);
    act(() => rig.canvas.applyView!({ centre: [2.2, 0.5], zoom: Math.log2(400 / 1.5) }));
    cap.lowered = 7; // two rows of 4 vertices do not fit
    rig.lookBatch(look, [ROW1]);
    rig.lookBatch(look, [ROW2]);
    await endLetGoLookAndEnlarge(rig, look, scene);
  }, 120000);
  /** The release branch's V21 order on main: the look cuts row 1 whole, its empty entry is let go, row 2 is taken in, the look ends clean and the map is made larger. */
  async function cutLetGoAndEnlarge(outside: boolean): Promise<void> {
    limit.raised = 10;
    const rig = await settledOpen([ROW1, ROW2]);
    const look = await rig.reissue(null, false);
    const zoom = Math.log2(400 / 1.5);
    const beside = (): void => act(() => rig.canvas.applyView!({ centre: [2.2, 0.5], zoom })); // a view beside row 1
    if (outside) beside();
    else act(() => rig.canvas.applyView!({ centre: [0.5, 0.5], zoom })); // a view around row 1
    expect(meets(rig.canvas.shownViewportBbox!()!, ROW1.box), "setup: where row 1 lies when it is cut").toBe(!outside);
    cap.lowered = 3; // a row of 4 vertices does not fit
    const push = vi.spyOn(rig.canvas, "pushTileBatch");
    const sent = rig.events.length;
    rig.lookBatch(look, [ROW1]);
    expect(push.mock.results[0].value, "setup: row 1 was cut whole").toMatchObject({ overBudget: true, rowsAdmitted: 0, cutOnlyOutsideView: outside });
    expect(rig.events.slice(sent).some((e) => e.kind === "candidate-over-budget"), "setup: the over-budget status is raised for a cut inside the view alone").toBe(!outside);
    expect(rig.ids(), "setup: no row of it is held").toEqual([]);
    expect(rig.canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY), "setup: the look's entry is there, emptied by the cut").toBe(true);
    cap.lowered = 7;
    if (!outside) beside();
    act(() => rig.canvas.clearTile(INITIAL_TILE_KEY));
    expect(rig.canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY), "setup: the emptied entry is let go").toBe(false);
    rig.lookBatch(look, [ROW2]);
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the complete sentence stands at the first size").toMatch(COMPLETE);
    expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look's entry reads whole").toBe(true);
    expect(rig.ids(), "setup: the resident ids are row 2 alone").toEqual([2]);
    rig.resize(800, 600);
    const planned = tilesCoveringBbox(rig.frame(), rig.level(), rig.planBoxes().at(-1)!);
    expect(meets(rig.canvas.shownViewportBbox!()!, ROW1.box), "setup: the larger view meets row 1").toBe(true);
    expect(planned.some((k) => meets(tileBbox(rig.frame(), rig.level(), k), ROW1.box)), "setup: row 1 lies outside the planned cells").toBe(false);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }
  // RECORDED MUTATION (M1, the cut-row form, section 4): the term `outcome.overBudget` is taken out of the condition that sets `lookRowsLetGo` in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts).
  // OBSERVED AT bb2872674f2fd73db56b83ba960a10f3f23a5047 with the repair of the next commit in the tree (mutation M1): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality Reverted after observing.
  it("view shown, V21 outside: a look that cut a row outside the shown view gives no exemption, although its entry was let go since", async () => {
    await cutLetGoAndEnlarge(true);
  }, 120000);
  // RECORDED MUTATION (M1, the cut-row form, section 4): the term `outcome.overBudget` is taken out of the condition that sets `lookRowsLetGo` in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts).
  // OBSERVED AT bb2872674f2fd73db56b83ba960a10f3f23a5047 with the repair of the next commit in the tree (mutation M1): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality Reverted after observing.
  it("view shown, V21 inside: a look that cut a row inside the shown view gives no exemption, although its entry was let go since", async () => {
    await cutLetGoAndEnlarge(false);
  }, 120000);
  // RECORDED MUTATION (M3, the cut-row form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) `lookRowsLetGo` is set for a cut batch of any tile, not of the first look alone.
  // OBSERVED AT bb2872674f2fd73db56b83ba960a10f3f23a5047 with the repair of the next commit in the tree (mutation M3, the whole suite of the shell, no other test red): AssertionError: the larger map keeps the complete sentence: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("view shown, V22: a tile's batch that is cut while the look runs takes nothing from a look that lost no row", async () => {
    const rig = await settledOpen([ROWW], [ROWW]);
    const look = await rig.reissue(F);
    rig.moveTo(AROUND_ROW1);
    await afterWait();
    const tile = rig.outstanding().find((h) => meets(rig.tileBoxOf(h), ROWW.box));
    expect(tile, "setup: a tile of the move meets row W").toBeDefined();
    const cutBox = rig.tileBoxOf(tile!);
    expect(rig.canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY), "setup: the look's rows are not taken in yet").toBe(false);
    cap.lowered = 3; // a row of 4 vertices does not fit
    const push = vi.spyOn(rig.canvas, "pushTileBatch");
    const [started, plans] = [startStreamMock.mock.calls.length, rig.planBoxes().length];
    rig.lookBatch(tile!, [ROWW]); // the tile's batch: `lookBatch` delivers to the stream it is given
    expect(push.mock.results[0].value, "setup: the tile's batch was cut whole").toMatchObject({ overBudget: true, rowsAdmitted: 0 });
    expect(rig.session.manager.overBudget, "setup: the over-budget flag is up").toBe(true);
    cap.lowered = null; // the cap is raised and a new plan runs
    await afterWait();
    expect(rig.planBoxes().length, "setup: a new plan ran").toBeGreaterThan(plans);
    expect(rig.session.manager.overBudget, "setup: the over-budget flag has fallen").toBe(false);
    rig.lookBatch(look, [ROWW]);
    expect(push.mock.results.at(-1)!.value, "setup: the look lost no row").toMatchObject({ overBudget: false, rowsAdmitted: 1, evictedTileKeys: [] });
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    const again = startStreamMock.mock.calls.slice(started).map((c) => c[0].ticketHandle as string).filter((h) => h.startsWith("sh_t"));
    expect(again.map((h) => rig.tileBoxOf(h)), "setup: the cut tile is asked for again").toContainEqual(cutBox);
    expect(rig.words(), "setup: the complete sentence stands at the first size").toMatch(COMPLETE);
    expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look's entry reads whole").toBe(true);
    const planned = new Set(coverKeys(rig, rig.planBoxes().at(-1)!));
    rig.resize(800, 600);
    expect(coverKeys(rig, rig.canvas.shownViewportBbox!()!).some((k) => !planned.has(k)), "setup: the larger view needs a cell outside the last plan's cover").toBe(true);
    expect(rig.ids(), "setup: the one row of the scene is held, so no row lies unseen").toEqual([3]);
    expect(rig.words(), "the larger map keeps the complete sentence").toMatch(COMPLETE);
  }, 120000);
  // RECORDED MUTATION (M8, a-failed-first-look form, section 4): in the look's `onTerminal` (candidateArmSession.ts) `lookDeliveredAll` ignores the terminal's kind (`terminal.kind === "Completed"` is dropped from its test).
  // Expected failure: the larger map keeps the complete sentence, where "some areas were not loaded" is expected. (On the base, the first sentence fails: the look's failure gives the failed-load sentence.)
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M8): L7 fails, and V16 with it: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality. Reverted after observing.
  it("view shown, L7: a look that fails after its plan was filled reads complete, and a map made larger past that plan reads not loaded", async () => {
    const scene = [ROW1, ROW2];
    const rig = await settledOpen(scene);
    const look = await rig.reissue(F, false);
    rig.lookBatch(look, [ROW1]);
    rig.moveTo(AROUND_ROW1);
    await afterWait();
    await rig.drain();
    act(() => rig.canvas.applyView!(rig.canvas.currentView!()!)); // the view shown is written back, not asked for: no area is last asked for, as after a first look's fit
    expect(rig.words(), "setup: the look still runs, so the complete sentence does not stand over its plan").not.toMatch(COMPLETE);
    rig.lookEnd(look, PRODUCER_FAILED);
    await settle();
    await rig.drain();
    expect(rig.words(), "the look failed and every tile of its plan is whole: the complete sentence").toMatch(COMPLETE);
    enlarge(rig, scene);
    expect(rig.words(), "the larger map reads not loaded").toBe(NOT_LOADED);
  }, 120000);
});

/** One drag tick, deck's `onViewStateChange`, that shows `view` (4 to 3, as the canvas) and reports nothing before it. `origin` is the camera's centre as the last fit left it, read before the first tick. */
function dragTick(origin: [number, number], view: AuthoritativeBbox): void {
  const target = [(view.xmin + view.xmax) / 2 - origin[0], (view.ymin + view.ymax) / 2 - origin[1], 0];
  act(() => (decks.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target, zoom: Math.log2(size.w / (view.xmax - view.xmin)) }, interactionState: { isDragging: true } }));
}
const originOf = (rig: Rig): [number, number] => rig.canvas.currentView!()!.centre as [number, number];
const kindsSince = (rig: Rig, sent: number): string[] => rig.events.slice(sent).map((e) => (e.kind === "candidate-within-budget" ? String(e.settled) : e.kind));
const withdrawalsSince = (rig: Rig, sent: number): number => kindsSince(rig, sent).filter((k) => k === "candidate-fill-progress").length;
/** To rest: the wait, the tiles of its plan, and the wait and tiles that may follow. */
async function rest(rig: Rig): Promise<void> {
  for (let i = 0; i < 2; i++) {
    await afterWait();
    await rig.drain();
  }
}

// `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md`, section 4. Rows 1 and 2 reach the look's row limit of 2, so the look did not hold every row, except in C4.
describe("the status line during a move", () => {
  // RECORDED MUTATION (M1): onViewportChanged sends nothing. (M2): onViewportChanged clears neither record.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M1): AssertionError: the line shows nothing at tick 1, before the wait ends: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'. (mutation M2): one withdrawal in all: expected [ 'candidate-fill-progress', …(9) ] to deeply equal [ 'candidate-fill-progress' ]. (M10 fails it as M2 does.) Reverted after observing.
  it("move, C1: ten drag ticks beyond the plan take the line away at the first, once, and it is complete again at rest", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    const sent = rig.events.length;
    for (let i = 0; i < 10; i++) {
      dragTick(origin, box(29.8 + i, -0.025, 31.2 + i, 1.025));
      expect(rig.words(), `the line shows nothing at tick ${i + 1}, before the wait ends`).toBe(NOTHING);
    }
    expect(kindsSince(rig, sent), "one withdrawal in all").toEqual(["candidate-fill-progress"]);
    await rest(rig);
    expect(rig.words(), "complete again at rest").toMatch(COMPLETE);
    expect(withdrawalsSince(rig, sent), "the plan adds no withdrawal").toBe(1);
  }, 120000);
  // RECORDED MUTATION (M3): onViewportChanged does not ask whether the box is whole.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M3): AssertionError: no event before the wait ends: expected [ 'candidate-fill-progress' ] to deeply equal []. Reverted after observing.
  it("move, C2: a zoom in and a small pan inside the plan leave the line as it is", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const fitted = rig.canvas.shownViewportBbox!()!;
    const [cx, cy, qx, qy] = [(fitted.xmin + fitted.xmax) / 2, (fitted.ymin + fitted.ymax) / 2, (fitted.xmax - fitted.xmin) / 4, (fitted.ymax - fitted.ymin) / 4];
    const origin = originOf(rig);
    const [sent, asked] = [rig.events.length, rig.requests()];
    dragTick(origin, box(cx - qx, cy - qy, cx + qx, cy + qy));
    dragTick(origin, box(cx - qx + 0.5, cy - qy, cx + qx + 0.5, cy + qy));
    expect(kindsSince(rig, sent), "no event before the wait ends").toEqual([]);
    expect(rig.words()).toMatch(COMPLETE);
    await rest(rig);
    expect(withdrawalsSince(rig, sent), "no withdrawal at all").toBe(0);
    expect(rig.words()).toMatch(COMPLETE);
    expect(rig.requests(), "setup: the plan asked for nothing").toBe(asked);
  }, 120000);
  // RECORDED MUTATION (M4): test 3 is left out of isBoxWhole.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M4, and M3 likewise): AssertionError: no event before the wait ends: expected [ 'candidate-fill-progress' ] to deeply equal []. Reverted after observing.
  it("move, C3: back to ground loaded before, outside the last plan, leaves the line as it is", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    dragTick(origin, FAR);
    await rest(rig);
    expect(rig.words(), "setup: the far view settled").toMatch(COMPLETE);
    const planned = new Set(coverKeys(rig, rig.planBoxes().at(-1)!));
    expect(coverKeys(rig, AROUND_ROW1).some((k) => !planned.has(k)), "setup: the view lies outside the last plan").toBe(true);
    const sent = rig.events.length;
    dragTick(origin, AROUND_ROW1);
    expect(kindsSince(rig, sent), "no event before the wait ends").toEqual([]);
    await rest(rig);
    expect(withdrawalsSince(rig, sent), "no withdrawal at all").toBe(0);
    expect(rig.words()).toMatch(COMPLETE);
  }, 120000);
  // RECORDED MUTATION (M5): test 2 is left out of isBoxWhole.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M5, and M3 likewise): AssertionError: no event before the wait ends: expected [ 'candidate-fill-progress' ] to deeply equal []. Reverted after observing.
  it("move, C4: after a first look that held every row, a move far away leaves the line until the plan", async () => {
    const rig = await settledOpen([ROWW], [ROWW]);
    const sent = rig.events.length;
    dragTick(originOf(rig), FAR);
    expect(kindsSince(rig, sent), "no event before the wait ends").toEqual([]);
    expect(rig.words()).toMatch(COMPLETE);
    await afterWait();
    expect(rig.outstanding().length, "setup: the plan asks for tiles of the new view").toBeGreaterThan(0);
    expect(rig.words(), "the plan takes the line away").toBe(NOTHING);
  }, 120000);
  // RECORDED MUTATION (M6): test 3 asks whether the canvas holds the tile in place of whether the tile is whole.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M6): AssertionError: the line goes before the wait ends: expected 'Showing all features in view. 3 featu…' to be '(the status line shows nothing)'. Reverted after observing.
  it("move, C5: a view with a tile that a Cancel stopped, which holds a row, takes the line away", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    const row5: Row = { id: 5n, box: box(30, 0.3, 30.2, 0.5) };
    dragTick(origin, FAR);
    await afterWait();
    const stopped = rig.outstanding().find((h) => meets(rig.tileBoxOf(h), row5.box))!;
    const tileBox = rig.tileBoxOf(stopped);
    for (let round = 0; round < 20; round++) {
      for (const handle of rig.outstanding().filter((h) => h !== stopped)) rig.answer(handle);
      await settle(); // a queued tile starts when one ends
    }
    expect(rig.outstanding(), "setup: one tile of the view is still loading").toEqual([stopped]);
    rig.lookBatch(stopped, [row5]); // the tile's batch: `lookBatch` delivers to the stream it is given
    await settle();
    act(() => void rig.session.relinquishFill());
    expect(rig.cancelled(), "setup: the Cancel stopped that tile").toContain(stopped);
    dragTick(origin, AROUND_ROW1);
    await rest(rig);
    expect(rig.words(), "setup: the complete sentence stands again").toMatch(COMPLETE);
    const key = coverKeys(rig, box(tileBox.xmin + 0.1, tileBox.ymin + 0.1, tileBox.xmax - 0.1, tileBox.ymax - 0.1))[0];
    expect(rig.canvas.isTileResidentInCandidateSet(key), "setup: the stopped tile holds its row").toBe(true);
    expect(coverKeys(rig, FAR).filter((k) => k !== key && !rig.canvas.isTileCompleteInCandidateSet(k)), "setup: every other tile of the view is whole").toEqual([]);
    const sent = rig.events.length;
    dragTick(origin, FAR);
    expect(rig.words(), "the line goes before the wait ends").toBe(NOTHING);
    expect(kindsSince(rig, sent)).toEqual(["candidate-fill-progress"]);
  }, 120000);
  // RECORDED MUTATION (M7): onViewportChanged does not ask completeSentenceStands.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M7): AssertionError: expected [ 'candidate-fill-progress' ] to deeply equal [], in the not-loaded and the failed instance; the over-budget and the stopped one pass, where standingWithinBudgetComplete is false already (M10 fails all four, M11 the stopped one). Reverted after observing.
  it.each([
    ["not-loaded", async (): Promise<Rig> => {
      const scene = [ROW1, ROW2];
      const rig = await settledOpen(scene);
      enlarge(rig, scene);
      expect(rig.words(), "setup").toBe(NOT_LOADED);
      return rig;
    }],
    ["failed", async (): Promise<Rig> => {
      const rig = await openRig([ROW1, ROW2]);
      const look = await rig.reissue(null, false);
      rig.lookBatch(look);
      rig.lookEnd(look);
      await settle();
      rig.fail(rig.outstanding()[0]);
      await rest(rig);
      expect(rig.words(), "setup").toBe(FAILED);
      return rig;
    }],
    ["over-budget", async (): Promise<Rig> => {
      cap.lowered = 7;
      const rig = await openRig([ROW1, ROW2]);
      for (const filter of [null, F]) {
        const look = await rig.reissue(filter, filter !== null);
        if (filter === null) rig.lookBatch(look, [ROW1]);
        rig.lookBatch(look, [ROW1, ROW2]);
        rig.lookEnd(look);
        await rest(rig);
      }
      expect(rig.words(), "setup").toMatch(OVER_BUDGET);
      return rig;
    }],
    ["stopped", async (): Promise<Rig> => {
      const rig = await settledOpen([ROW1, ROW2]);
      act(() => void rig.session.relinquishFill());
      expect(rig.status()?.kind, "setup").toBe("candidate-relinquished");
      return rig;
    }],
  ])("move, C6: a move beyond the plan sends nothing before the wait ends while the %s sentence stands", async (_name, standing) => {
    const rig = await standing();
    const [sent, said] = [rig.events.length, rig.words()];
    dragTick(originOf(rig), FAR);
    expect(kindsSince(rig, sent)).toEqual([]);
    expect(rig.words(), "the sentence stands").toBe(said);
  }, 120000);
  // RECORDED MUTATION (M1): onViewportChanged sends nothing.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M1): AssertionError: the line goes at once: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'. Reverted after observing.
  it("move, C7: a growth that is reported, onto ground that is not whole, takes the line away at once", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    dragTick(originOf(rig), box(2.75, -1.5625, 8.25, 2.5625));
    await rest(rig);
    expect(rig.words(), "setup: a reported view inside the plan").toMatch(COMPLETE);
    const [sent, asked] = [rig.events.length, rig.requests()];
    rig.resize(1200, 900);
    expect(rig.words(), "the line goes at once").toBe(NOTHING);
    expect(kindsSince(rig, sent)).toEqual(["candidate-fill-progress"]);
    await afterWait();
    expect(rig.requests(), "setup: its plan asks for a tile").toBeGreaterThan(asked);
  }, 120000);
  // RECORDED MUTATION (M1): onViewportChanged sends nothing.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M1): AssertionError: the line goes at once: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'. Reverted after observing.
  it("move, C7: a fit that reports, onto ground that is not whole, takes the line away at once", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const [sent, asked] = [rig.events.length, rig.requests()];
    act(() => void rig.canvas.fitToBbox!(FAR));
    expect(rig.words(), "the line goes at once").toBe(NOTHING);
    expect(kindsSince(rig, sent)).toEqual(["candidate-fill-progress"]);
    await afterWait();
    expect(rig.requests(), "setup: its plan asks for a tile").toBeGreaterThan(asked);
  }, 120000);
  // RECORDED MUTATION (M8): onViewportChanged asks neither whether the session is stopped nor whether it has ended.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M8): AssertionError: expected [ 'candidate-fill-progress' ] to deeply equal []. Reverted after observing.
  it("move, C8: after the session has ended a move sends nothing", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    act(() => rig.session.manager.notifySessionEnded("the source changed"));
    const sent = rig.events.length;
    dragTick(originOf(rig), FAR);
    expect(kindsSince(rig, sent)).toEqual([]);
  }, 120000);
  // RECORDED MUTATION (M2): onViewportChanged clears neither record.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M2): AssertionError: expected [ 'candidate-fill-progress', …(2) ] to deeply equal [ 'candidate-fill-progress', …(1) ]. Reverted after observing.
  it("move, C9: out by two reports and back within one wait gives one withdrawal, one complete at the plan and no request", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    const [sent, asked] = [rig.events.length, rig.requests()];
    for (const view of [FAR, box(39.8, -0.025, 41.2, 1.025), AROUND_ROW1]) dragTick(origin, view);
    await rest(rig);
    expect(kindsSince(rig, sent)).toEqual(["candidate-fill-progress", "complete"]);
    expect(rig.requests(), "no request").toBe(asked);
  }, 120000);
  // RECORDED MUTATION (M12): test 3 does not ask whether the list of tiles is complete.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M12): AssertionError: with an empty list the line goes: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'; the assertion past the tile bound passes under it. Reverted after observing.
  it("move, C13: a view past the tile bound, and one so far out that the list of tiles is empty, take the line away", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    const [past, farOut] = [box(-400, -300, 400, 300), box(1e17 - 1000, -750, 1e17 + 1000, 750)];
    const listOf = (view: AuthoritativeBbox) => tileCoverForBbox(rig.frame(), rig.level(), view);
    expect([listOf(past).kind, listOf(farOut).kind], "setup: neither list is complete").toEqual(["truncated", "truncated"]);
    expect([listOf(past).keys.length > 0, listOf(farOut).keys.length], "setup: the second list is empty").toEqual([true, 0]);
    dragTick(origin, past);
    expect(rig.words(), "past the tile bound the line goes").toBe(NOTHING);
    dragTick(origin, AROUND_ROW1);
    await rest(rig);
    expect(rig.words(), "setup: the complete sentence stands again").toMatch(COMPLETE);
    dragTick(origin, farOut);
    expect(rig.words(), "with an empty list the line goes").toBe(NOTHING);
  }, 120000);
  // RECORDED MUTATION (C14): in isBoxWhole (candidateArmSession.ts) only the first tile of the view is asked.
  // OBSERVED AT 7bb77434b8f9581e9df194b281a5c01755fb0712 (mutation C14): AssertionError: the line goes before the wait ends: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'. Reverted after observing.
  it("move, C14: a view whose first tile is whole and a later one is not takes the line away at once, and it is complete again at rest", async () => {
    const rig = await settledOpen([ROW1, ROW2]);
    const origin = originOf(rig);
    const fitted = rig.canvas.shownViewportBbox!()!;
    const planned = new Set(coverKeys(rig, rig.planBoxes().at(-1)!));
    const half = (fitted.xmax - fitted.xmin) / 2;
    const view = box(fitted.xmin + half, fitted.ymin, fitted.xmax + half, fitted.ymax); // east: half old ground, half new
    const keys = coverKeys(rig, view);
    expect(rig.canvas.isTileCompleteInCandidateSet(keys[0]), "setup: the first tile of the new view is whole").toBe(true);
    expect(keys.slice(1).some((k) => !rig.canvas.isTileCompleteInCandidateSet(k)), "setup: a later tile of it is not whole").toBe(true);
    expect(keys.some((k) => !planned.has(k)), "setup: the view leaves the last plan").toBe(true);
    const sent = rig.events.length;
    dragTick(origin, view);
    expect(rig.words(), "the line goes before the wait ends").toBe(NOTHING);
    expect(kindsSince(rig, sent), "once").toEqual(["candidate-fill-progress"]);
    await rest(rig);
    expect(rig.words(), "complete again at rest").toMatch(COMPLETE);
    expect(withdrawalsSince(rig, sent), "the plan adds no withdrawal").toBe(1);
  }, 120000);
});
