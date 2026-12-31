// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The first look judges place (`governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md`, sections 3 and 4): the REAL session, manager, canvas, decode, ingest and resident set
 * (deck's `Deck` alone replaced), with the mock set of `candidateArmSession.realIngest.test.tsx` and `MAX_RESIDENT_VERTICES` lowered to 7; canvas 400 by 300. Rows of 4 vertices, each with its own box:
 * row 1 (0..1, 0..1), row 2 (10..11, 0..1); row 3 is placed by each test that uses it. A tile query is answered with the scene's rows whose boxes meet the tile's box, then a clean end.
 * A move is deck's `onViewStateChange`, as in the app. Not the app: one jsdom process, hand-scripted streams.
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

// The cap the real ingest compares against, lowered for this file only (both the canvas and the session read it from this module).
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 7 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { SkpCallError } from "../skp/client";
import { decodeHexF64 } from "../skp/codec";
import type { Filter } from "../skp/types";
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
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
const F: Filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
const MOST_TILES_IN_A_PLAN = 160;
const box = (xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox => ({ xmin, ymin, xmax, ymax });
/** Touching edges meet, as `bboxesIntersect` does. */
const meets = (a: AuthoritativeBbox, b: AuthoritativeBbox): boolean => a.xmin <= b.xmax && b.xmin <= a.xmax && a.ymin <= b.ymax && b.ymin <= a.ymax;
/** A box around row 1 with the canvas's 4 to 3 shape: a small camera change from the one the first batch fits. */
const AROUND_ROW1 = box(-0.2, -0.025, 1.2, 1.025);
/** A box around row 2 with the canvas's 4 to 3 shape. */
const AROUND_ROW2 = box(9.8, -0.025, 11.2, 1.025);

interface Row {
  id: bigint;
  box: AuthoritativeBbox;
}
const ROW1: Row = { id: 1n, box: box(0, 0, 1, 1) };
const ROW2: Row = { id: 2n, box: box(10, 0, 11, 1) };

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
/** A full wait: the session's own debounce is 120 ms. */
async function afterWait(): Promise<void> {
  await act(async () => {
    await new Promise<void>((resolve) => setTimeout(resolve, 250));
  });
  await settle();
}

/**
 * The real session on the real canvas, over `scene`'s rows. Every status event is folded as the app folds it. With `refuseTiles`, every tile query is refused with `engine.no_covering_bbox`.
 * Every call of the manager's `onCameraChange` is counted, with the number of tiles its box covers.
 */
async function openRig(scene: Row[], opts: { refuseTiles?: boolean } = {}) {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre", onHover: vi.fn(), onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox), onViewportWithinLastQuery: vi.fn(), onViewShown: vi.fn(), style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));
  const canvas = ref.current!;
  const events: ResidencyStatusEvent[] = [];
  let shown: ResidencyStatus | null = null;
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
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) {
      looks.push(`sh_look${looks.length + 1}`);
      return Promise.resolve({ stream: looks.at(-1) });
    }
    if (opts.refuseTiles === true) return Promise.reject(new SkpCallError({ code: "engine.no_covering_bbox", message: "refused for the test", fields: {} }));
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
  const end = (handle: string): void => {
    act(() => sinkFor(handle).onTerminal(COMPLETED));
    answered.add(handle);
  };
  /** One tile's stream answered: the scene's rows that meet its box, then a clean end. */
  const answer = (handle: string): void => {
    const rows = scene.filter((r) => meets(r.box, tileBoxOf(handle)));
    if (rows.length > 0) deliver(handle, rows);
    end(handle);
  };
  const drain = async (): Promise<void> => {
    let open: string[] = [];
    for (let round = 0; round < 400; round++) {
      await settle();
      open = outstanding();
      if (open.length === 0) break;
      for (const handle of open) answer(handle);
    }
    expect(open, "setup: the drive ended with no tile query outstanding").toEqual([]);
  };
  /** A reissue under `filter` (the open, an Apply or a Clear), or a refill with `keepCamera`; for an Apply, as `applyFilter` does after it, the canvas's reset once more. Answers the look's stream name. */
  const reissue = async (filter: Filter | null, how: { keepCamera?: true; resetAgain?: boolean } = {}): Promise<string> => {
    await act(async () => void (await session.reissueUnrestricted(null, filter, how.keepCamera === true ? { keepCamera: true } : undefined)));
    if (how.resetAgain === true) act(() => canvas.resetFitForNewGeneration());
    return looks.at(-1)!;
  };
  const lookBatch = (look: string, rows: Row[]): void => deliver(look, rows);
  const lookEnd = (look: string, terminal: Terminal = COMPLETED): void => act(() => sinkFor(look).onTerminal(terminal));
  /** A move to `view`: deck's `onViewStateChange` with a drag tick, read first at the origin so that the camera's centre gives the frame origin. */
  const moveTo = (view: AuthoritativeBbox): void => {
    const zoom = Math.log2(400 / (view.xmax - view.xmin));
    const tick = (x: number, y: number): void =>
      act(() => {
        (decks.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target: [x, y, 0], zoom }, interactionState: { isDragging: true } });
      });
    tick(0, 0);
    const [ox, oy] = canvas.currentView!()!.centre;
    tick((view.xmin + view.xmax) / 2 - ox, (view.ymin + view.ymax) / 2 - oy);
  };
  const ids = (): number[] => [...canvas.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b);
  const words = (): string => (shown === null ? NOTHING : residencyStatusText(shown));
  /** The over-budget events from event number `from` on. */
  const overBudgetFrom = (from = 0): ResidencyStatusEvent[] => events.slice(from).filter((event) => event.kind === "candidate-over-budget");
  /** The most tiles any plan so far asked for: the cover of its box. */
  const mostTiles = (): number => Math.max(0, ...planSpy.mock.calls.map((c) => tilesCoveringBbox(session.manager.gridFrame!, session.manager.activeLevel, c[0]).length));
  const shownViewOrThrow = (): AuthoritativeBbox => {
    const view = canvas.shownViewportBbox!();
    if (view === null) throw new Error("the canvas shows no view");
    return view;
  };
  return {
    canvas, session, events, ids, words, status: () => shown, overBudgetFrom, mostTiles, shownView: shownViewOrThrow,
    frame: () => session.manager.gridFrame!, level: () => session.manager.activeLevel, plans: () => planSpy.mock.calls.length,
    outstanding, keyOf: (handle: string) => tileOf.get(handle)!, tileBoxOf, answer, deliver, end, drain, reissue, lookBatch, lookEnd, moveTo, cancelled,
  };
}
type Rig = Awaited<ReturnType<typeof openRig>>;

/** The open's look: it sends [1], then [1, 2] (row 2 is cut at the cap of 7), and ends; the tiles of its plan end. Returns the look's stream name. */
async function openLook(rig: Rig): Promise<string> {
  const look = await rig.reissue(null);
  rig.lookBatch(look, [ROW1]);
  expect(rig.shownView() !== null && meets(rig.shownView(), ROW1.box) && !meets(rig.shownView(), ROW2.box), "setup: after the look's first batch the shown view meets row 1 and not row 2").toBe(true);
  rig.lookBatch(look, [ROW1, ROW2]);
  rig.lookEnd(look);
  await rig.drain();
  await afterWait();
  await rig.drain();
  return look;
}
/** The open's look as above, then the settled view reads complete. */
async function settledOpen(rig: Rig): Promise<void> {
  await openLook(rig);
  expect(rig.words(), "setup: the settled open reads complete").toMatch(COMPLETE);
}

describe("row 34, choice 1: the first look judges place", () => {
  // RECORDED MUTATION (M1, row 34 choice 1's form, section 4.5): the session ignores `cutOnlyOutsideView` and raises the flag for any over-budget ingest.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M1): no candidate-over-budget status is sent over the whole run: expected [ { …(5) } ] to deeply equal [] Reverted after observing.
  it("row 34, S1: a first look that cuts rows only outside the view shows no over-budget status", async () => {
    const rig = await openRig([ROW1, ROW2]);
    await openLook(rig);
    expect.soft(rig.overBudgetFrom(), "no candidate-over-budget status is sent over the whole run").toEqual([]);
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
    expect.soft(rig.ids(), "row 1 is resident").toContain(1);
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M1, row 34 choice 1's form, section 4.5): the session ignores `cutOnlyOutsideView` and raises the flag for any over-budget ingest.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M1): no candidate-over-budget status is sent over the whole run: expected [ { …(5) } ] to deeply equal [] Reverted after observing.
  it("row 34, S2: a move onto the cut row, within the budget, ends complete with the row there", async () => {
    const rig = await openRig([ROW1, ROW2]);
    await openLook(rig);
    rig.moveTo(AROUND_ROW2);
    expect(meets(rig.shownView(), ROW2.box) && !meets(rig.shownView(), ROW1.box), "setup: after the move the shown view meets row 2 and not row 1").toBe(true);
    await afterWait();
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect.soft(rig.ids(), "row 2 is resident").toContain(2);
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
    expect.soft(rig.overBudgetFrom(), "no candidate-over-budget status is sent over the whole run").toEqual([]);
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M8, row 34 choice 1's form, section 4.5): the session never raises the flag at an ingest.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M8): the status at rest is over budget: expected 'candidate-within-budget' to be 'candidate-over-budget' // Object.is equality Reverted after observing.
  it("row 34, S3: a move onto the cut row where the view is over the budget ends on the over-budget sentence", async () => {
    const ROW3: Row = { id: 3n, box: box(11.4, 0, 12.4, 1) };
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await openLook(rig);
    const both = box(9.8, -0.525, 12.6, 1.575); // the canvas's 4 to 3 shape, rows 2 and 3 both inside
    rig.moveTo(both);
    expect(meets(rig.shownView(), ROW2.box) && meets(rig.shownView(), ROW3.box) && !meets(rig.shownView(), ROW1.box), "setup: after the move the shown view meets rows 2 and 3 and not row 1").toBe(true);
    await afterWait();
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect.soft(rig.status()?.kind, "the status at rest is over budget").toBe("candidate-over-budget");
    expect.soft(rig.ids().includes(2) && rig.ids().includes(3), "rows 2 and 3 are not both resident").toBe(false);
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M9, row 34 choice 1's form, section 4.5): `isFillComplete` skips its check of each covering tile.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M9): at rest the sentence is the some-areas-not-loaded one: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality Reverted after observing.
  it("row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence", async () => {
    const rig = await openRig([ROW1, ROW2], { refuseTiles: true });
    await openLook(rig);
    rig.moveTo(AROUND_ROW2);
    expect(meets(rig.shownView(), ROW2.box) && !meets(rig.shownView(), ROW1.box), "setup: after the move the shown view meets row 2 and not row 1").toBe(true);
    await afterWait();
    await rig.drain();
    expect.soft(rig.words(), "at rest the sentence is the some-areas-not-loaded one").toBe(NOT_LOADED);
    expect.soft(rig.ids(), "row 2 is not resident").not.toContain(2);
    expect.soft(rig.overBudgetFrom(), "no candidate-over-budget status is sent over the whole run").toEqual([]);
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M6, row 34 choice 1's form, section 4.5): the canvas passes `viewBox` for every tile key, not the first look only.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M6): an over-budget event came: expected 0 to be greater than 0 / the tile's stream was cancelled: expected [] to include 'sh_t141' Reverted after observing.
  it("row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status", async () => {
    const ROW3: Row = { id: 3n, box: box(11, 0, 12, 1) };
    const rig = await openRig([ROW1]);
    const look = await rig.reissue(null);
    rig.lookBatch(look, [ROW1]); // the look sends [1] only, so the tiles are small
    rig.lookEnd(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect(rig.words(), "setup: the open reads complete").toMatch(COMPLETE);
    // The one tile whose right edge is x = 11, and a view inside it that stays left of 11.
    const frame = rig.frame();
    const level = rig.level();
    const cell = cellSizeForLevel(frame, level);
    const col = Math.round((11 - frame.originX) / cell) - 1;
    const tileRow = Math.floor((0.4 - frame.originY) / cell);
    const tile = tileBbox(frame, level, { row: tileRow, col });
    expect(tile.xmax, "setup: the tile's right edge is x = 11").toBe(11);
    const view = box(tile.xmin + 0.1 * cell, tile.ymin + 0.2 * cell, tile.xmax - 0.1 * cell, tile.ymin + 0.2 * cell + 0.75 * 0.8 * cell);
    const before = rig.events.length;
    rig.moveTo(view);
    await afterWait();
    const asked = rig.outstanding();
    expect(asked.length, "setup: one tile is asked for after the move").toBe(1);
    expect(meets(rig.tileBoxOf(asked[0]), ROW3.box), "setup: the tile's box meets row 3").toBe(true);
    expect(meets(rig.shownView(), ROW3.box), "setup: the shown view does not meet row 3").toBe(false);
    expect(rig.overBudgetFrom(before), "setup: nothing over budget before the tile sends").toEqual([]);
    rig.deliver(asked[0], [ROW2, ROW3]); // the tile's batch is cut: row 3 does not fit
    expect.soft(rig.overBudgetFrom(before).length, "an over-budget event came").toBeGreaterThan(0);
    expect.soft(rig.cancelled(), "the tile's stream was cancelled").toContain(asked[0]);
    expect.soft(rig.canvas.isTileCompleteInCandidateSet(rig.keyOf(asked[0])), "the tile is not complete").toBe(false);
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M7, row 34 choice 1's form, section 4.5): the canvas answers the shown box while the auto-fit is still to come.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M7): the last event after that batch is over budget: expected undefined to be 'candidate-over-budget' // Object.is equality Reverted after observing.
  it("row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status", async () => {
    const rig = await openRig([ROW1, ROW2]);
    await settledOpen(rig);
    const look = await rig.reissue(F, { resetAgain: true });
    expect(rig.shownView() !== null && !meets(rig.shownView(), ROW2.box), "setup: the camera still shows the old view, which does not meet row 2").toBe(true);
    const before = rig.events.length;
    rig.lookBatch(look, [ROW1, ROW2]); // cut before the auto-fit
    expect.soft(rig.events.slice(before).at(-1)?.kind, "the last event after that batch is over budget").toBe("candidate-over-budget");
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  /** A settled open, then a refill with `keepCamera` (as a Colour-by refill makes): its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends with `terminal`. Returns the index of the first event of the reissue. */
  async function refillCutOutsideTheView(rig: Rig, terminal: Terminal): Promise<number> {
    await settledOpen(rig);
    const from = rig.events.length;
    const look = await rig.reissue(F, { keepCamera: true });
    rig.lookBatch(look, [ROW1]);
    const plansBefore = rig.plans();
    rig.moveTo(AROUND_ROW1);
    expect(meets(rig.shownView(), ROW1.box) && !meets(rig.shownView(), ROW2.box), "setup: the shown view meets row 1 and not row 2").toBe(true);
    await afterWait();
    expect(rig.plans(), "setup: the small camera change planned, once").toBe(plansBefore + 1);
    await rig.drain();
    rig.lookBatch(look, [ROW1, ROW2]);
    rig.lookEnd(look, terminal);
    await rig.drain();
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
    return from;
  }

  // RECORDED MUTATION (M1, row 34 choice 1's form, section 4.5): the session ignores `cutOnlyOutsideView` and raises the flag for any over-budget ingest.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M1): the last sentence is the complete one: expected 'Showing 1 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/ / no candidate-over-budget status is sent from the reissue on: expected [ { …(5) }, { …(5) } ] to deeply equal [] Reverted after observing.
  it("row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer", async () => {
    const rig = await openRig([ROW1, ROW2]);
    const from = await refillCutOutsideTheView(rig, COMPLETED);
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
    expect.soft(rig.overBudgetFrom(from), "no candidate-over-budget status is sent from the reissue on").toEqual([]);
  }, 120000);

  // RECORDED MUTATION (M1, row 34 choice 1's form, section 4.5): the session ignores `cutOnlyOutsideView` and raises the flag for any over-budget ingest.
  // OBSERVED AT 02864a26f384daea0a0d6a43f930f09ddae75a77 (mutation M1 of row 34's form, run again): S1, S2, S4, S7 and S8 fail (S8: the last sentence is the complete one: expected 'Showing 1 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/; no candidate-over-budget status is sent from the reissue on: expected [ { …(5) }, { …(5) } ] to deeply equal []) Reverted after observing.
  it("row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the complete sentence, the plan's own tiles deciding", async () => {
    const rig = await openRig([ROW1, ROW2]);
    const from = await refillCutOutsideTheView(rig, PRODUCER_FAILED);
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
    expect.soft(rig.overBudgetFrom(from), "no candidate-over-budget status is sent from the reissue on").toEqual([]);
  }, 120000);

  // RECORDED MUTATION (M10, row 34 choice 1's form, section 4.5): the canvas ignores that the auto-fit replaced a reported view.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M10): the last event after that batch is over budget: expected undefined to be 'candidate-over-budget' // Object.is equality Reverted after observing.
  it("row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut", async () => {
    const rig = await openRig([ROW1, ROW2]);
    await settledOpen(rig);
    const look = await rig.reissue(F);
    rig.moveTo(AROUND_ROW1); // a small camera change, reported
    act(() => rig.canvas.resetFitForNewGeneration()); // as applyFilter does after an issued request
    await afterWait(); // the plan runs
    await rig.drain(); // the tiles end: a tile's batch with row 1 takes the auto-fit
    expect(rig.shownView(), "setup: the shown view is not the reported one").not.toEqual(AROUND_ROW1);
    expect(meets(rig.shownView(), ROW2.box), "setup: the shown view does not meet row 2").toBe(false);
    rig.lookBatch(look, [ROW1]);
    const before = rig.events.length;
    rig.lookBatch(look, [ROW1, ROW2]); // cut after the fit replaced the move
    expect.soft(rig.events.slice(before).at(-1)?.kind, "the last event after that batch is over budget").toBe("candidate-over-budget");
    expect(rig.mostTiles(), "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }, 120000);

  // RECORDED MUTATION (M2, row 34 choice 1's form, section 4.5): the ingest answers `cutOnlyOutsideView` true whenever a trim cut a row.
  // OBSERVED AT 19be24792b81ebfdff5219c81fd9d3a9107483b8 (mutation M2): the last event after that batch is over budget: expected undefined to be 'candidate-over-budget' // Object.is equality Reverted after observing.
  it("row 34, S10: a first look that cuts a row in the shown view raises the over-budget status", async () => {
    const ROW3: Row = { id: 3n, box: box(0.2, 0.2, 0.8, 0.8) };
    const rig = await openRig([ROW1, ROW3]);
    const look = await rig.reissue(null);
    rig.lookBatch(look, [ROW1]); // the auto-fit shows row 1
    expect(rig.shownView() !== null && meets(rig.shownView(), ROW3.box), "setup: the shown view is known and meets row 3").toBe(true);
    const before = rig.events.length;
    rig.lookBatch(look, [ROW1, ROW3]); // row 3 does not fit
    expect.soft(rig.events.slice(before).at(-1)?.kind, "the last event after that batch is over budget").toBe("candidate-over-budget");
    expect.soft(rig.ids(), "row 3 is not resident").not.toContain(3);
  }, 120000);
});
