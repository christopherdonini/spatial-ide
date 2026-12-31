// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * When the automatic fit replaces a move, the fitted view is asked for (`governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md`, sections 3 and 4): the REAL session, manager and
 * canvas (deck's `Deck` alone replaced), with the mock set of `candidateArmSession.lostRows.test.tsx` and the shipped vertex cap; canvas 400 by 300. Rows of 4 vertices: row 1 (0..1, 0..1), row 2 (10..11, 0..1),
 * row 3 (5..6, 0..1), row 4 (0.5..9, 0.2..0.4). The open's look sends rows 1 and 2 (frame origin (-5.5, -10.5), cell 1.375); a tile query is answered with the scene's rows that meet its box, then a clean end; later
 * looks send rows 1 and 2 and leave row 3 out, as a look cut by its row limit does. V is a box around row 1. A move is deck's `onViewStateChange`, as in the app. Not the app: one jsdom process, hand-scripted streams.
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

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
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

const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };
const NOTHING = "(the status line shows nothing)";
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
const F: Filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
const box = (xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox => ({ xmin, ymin, xmax, ymax });
/** V, a box around row 1 with the canvas's 4 to 3 shape. */
const V = box(-0.2, -0.025, 1.2, 1.025);
/** V2 and V3, two later moves with the same shape, for a Cancel inside the wait. */
const V2 = box(0.3, -0.025, 1.7, 1.025);
const V3 = box(0.6, -0.025, 2, 1.025);
/** W, a box around row 3 with the same shape. */
const W = box(4.8, -0.025, 6.2, 1.025);
const STOPPED = /^Filling stopped — showing \d+ features already loaded; the rest of this view was not loaded\.$/;
const meets = (a: AuthoritativeBbox, b: AuthoritativeBbox): boolean => a.xmin < b.xmax && b.xmin < a.xmax && a.ymin < b.ymax && b.ymin < a.ymax;

interface Row {
  id: bigint;
  box: AuthoritativeBbox;
}
const ROW1: Row = { id: 1n, box: box(0, 0, 1, 1) };
const ROW2: Row = { id: 2n, box: box(10, 0, 11, 1) };
const ROW3: Row = { id: 3n, box: box(5, 0, 6, 1) };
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

/** The real session on the real canvas, over `scene`'s rows. Every call of `onCameraChange` and of `applyTileViewportContext` is counted; every status event is folded as the app folds it. */
async function openRig(scene: Row[]) {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const viewShown = vi.fn();
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre", onHover: vi.fn(), onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox), onViewportWithinLastQuery: vi.fn(), onViewShown: viewShown, style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));
  const canvas = ref.current!;
  const events: ResidencyStatusEvent[] = [];
  const flaws = { row3: [] as string[], tiles: [] as string[] };
  let shown: ResidencyStatus | null = null;
  const ids = (): number[] => [...canvas.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b);
  /** The tiles of the box the canvas shows that are not whole (`isTileCompleteInCandidateSet`). */
  const notWhole = (): string[] => {
    const view = canvas.shownViewportBbox!();
    const frame = session.manager.gridFrame;
    if (view === null || frame === null) return [];
    return tilesCoveringBbox(frame, session.manager.activeLevel, view).map(tileKeyToString).filter((k) => !canvas.isTileCompleteInCandidateSet(k));
  };
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas,
    columns: null,
    onResidencyStatusChange: (event) => {
      events.push(event);
      shown = nextResidencyStatus(event, shown);
      if (shown !== null && COMPLETE.test(residencyStatusText(shown))) {
        if (!ids().includes(3)) flaws.row3.push(event.kind);
        if (notWhole().length > 0) flaws.tiles.push(event.kind);
      }
    },
    applyScanEvent: () => {},
  });
  holder.session = session;
  live = session;
  const planSpy = vi.spyOn(session.manager, "onCameraChange");
  const applySpy = vi.spyOn(canvas, "applyTileViewportContext");

  const keyOfWire = (wire: { xmin: string; ymin: string }): string => {
    const frame = session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, session.manager.activeLevel);
    return tileKeyToString({ row: Math.round((decodeHexF64(wire.ymin) - frame.originY) / cell), col: Math.round((decodeHexF64(wire.xmin) - frame.originX) / cell) });
  };
  const looks: string[] = [];
  const tileOf = new Map<string, string>();
  const queries: Array<{ key: string; filter: unknown }> = [];
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown, _crs: unknown, _limit: unknown, filter: unknown) => {
    if (bbox === null) {
      looks.push(`sh_look${looks.length + 1}`);
      return Promise.resolve({ stream: looks.at(-1) });
    }
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    queries.push({ key, filter });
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
  /** A reissue under `filter` (an Apply or a Clear) and, as `applyFilter` does after it, the canvas's reset once more; answers the look's stream name. */
  const reissue = async (filter: Filter | null, resetAgain = true, options?: { keepCamera: true }): Promise<string> => {
    await act(async () => void (await session.reissueUnrestricted(null, filter, options)));
    if (resetAgain) act(() => canvas.resetFitForNewGeneration());
    return looks.at(-1)!;
  };
  const lookBatch = (look: string): void => deliver(look, LOOK_ROWS);
  const lookEnd = (look: string): void => act(() => sinkFor(look).onTerminal(COMPLETED));
  const lookFail = (look: string): void => act(() => sinkFor(look).onTerminal({ kind: "ProducerFailed", detail: "engine.stream_failed" }));
  const words = (): string => (shown === null ? NOTHING : residencyStatusText(shown));
  /** An open or a reissue that settles: the look's batch fits, its end plans the fitted view, every tile ends. */
  const settled = async (filter: Filter | null, resetAgain: boolean): Promise<void> => {
    const look = await reissue(filter, resetAgain);
    lookBatch(look);
    lookEnd(look);
    await drain();
    await afterWait(); // a plan the session's wait still holds comes now, so that a session that waits after every batch reaches rest here
    await drain();
    expect(words(), "setup: the settled view reads complete").toMatch(COMPLETE);
    expect(ids(), "setup: row 3 is resident").toContain(3);
  };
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
  return {
    canvas, session, events, flaws, viewShown, looks, queries, ids, notWhole, words, status: () => shown,
    frame: () => session.manager.gridFrame!, level: () => session.manager.activeLevel,
    plans: () => planSpy.mock.calls.length, planBoxes: () => planSpy.mock.calls.map((c) => c[0]), applies: () => applySpy.mock.calls.length,
    outstanding, keyOf: (handle: string) => tileOf.get(handle)!, handleFor: (key: string) => outstanding().find((h) => tileOf.get(h) === key), tileBoxOf, answer, deliver, end, drain, reissue, lookBatch, lookEnd, lookFail, settled, moveTo,
  };
}
type Rig = Awaited<ReturnType<typeof openRig>>;

const coverKeys = (rig: Rig, view: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame(), rig.level(), view).map(tileKeyToString);

/** Section 3's setup assertions: after the fit the shown view meets row 3; V's cover does not; a plan asks for at most 160 tiles. */
function expectFitSetup(rig: Rig): void {
  const view = rig.canvas.shownViewportBbox!()!;
  expect(meets(view, ROW3.box), "setup: after the fit the shown view meets row 3").toBe(true);
  const vMeetsRow3 = tilesCoveringBbox(rig.frame(), rig.level(), V).some((k) => meets(tileBbox(rig.frame(), rig.level(), k), ROW3.box));
  expect(vMeetsRow3, "setup: V's cover does not meet row 3").toBe(false);
  expect(coverKeys(rig, view).length, "setup: a plan of the shown view asks for at most 160 tiles").toBeLessThanOrEqual(160);
}

/** P1's order up to the batch that fits: a reissue under `filter`, a move to V that is planned and whose tiles are held, then the look's batch, which fits. */
async function toTheFit(rig: Rig, filter: Filter | null): Promise<{ look: string; plansAtFit: number; fitsAtFit: number }> {
  const look = await rig.reissue(filter);
  const before = rig.plans();
  rig.moveTo(V);
  await afterWait();
  expect(rig.plans(), "setup: the move to V was planned, once").toBe(before + 1);
  expect(rig.outstanding().length > 0 && rig.outstanding().every((h) => coverKeys(rig, V).includes(rig.keyOf(h))), "setup: V's tiles are held").toBe(true);
  const fitsBefore = rig.viewShown.mock.calls.length;
  rig.lookBatch(look);
  expect(rig.viewShown.mock.calls.length, "setup: the look's batch fitted the map").toBe(fitsBefore + 1);
  expectFitSetup(rig);
  return { look, plansAtFit: rig.plans(), fitsAtFit: rig.viewShown.mock.calls.length };
}

/** The soft expectations of P1 to P5 and P8 at rest. */
function expectFilled(rig: Rig): void {
  expect.soft(rig.ids(), "row 3 is resident").toContain(3);
  expect.soft(rig.notWhole(), "every tile of the shown view is whole at rest").toEqual([]);
  expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
  expect.soft(rig.flaws.row3, "no complete event came while row 3 was missing").toEqual([]);
}

describe("the fit after a move is planned", () => {
  // RECORDED MUTATION (M1, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) make the condition `false && (hasPlanned || pendingViewportChange)`. Expected failure: the fitted view is not asked for.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P1: after an Apply, a planned move that the first batch's fit replaces ends with the fitted view filled": AssertionError: row 3 is resident: expected [ 1, 2 ] to include 3 Reverted after observing.
  // RECORDED MUTATION (M8, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) give the wait `outcome.fitAnchor ?? box` and not the shown box. Expected failure: the tiles of the shown view are not whole.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P1: after an Apply, a planned move that the first batch's fit replaces ends with the fitted view filled": AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal [] Reverted after observing.
  it("fit after a move, P1: after an Apply, a planned move that the first batch's fit replaces ends with the fitted view filled", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    const { look, plansAtFit, fitsAtFit } = await toTheFit(rig, F);
    await rig.drain(); // V's tiles end
    rig.lookEnd(look);
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(plansAtFit);
    await afterWait();
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.plans() - plansAtFit, "exactly one plan after that batch").toBe(1);
    expect.soft(rig.viewShown.mock.calls.length, "no fit after that batch").toBe(fitsAtFit);
  }, 120000);

  // RECORDED MUTATION (M2, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) make the condition `outcome.cameraFitted === true && hasPlanned`. Expected failure: row 3 is not resident.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P2: a move still waiting when the fit comes does not bring back the old view's plan": AssertionError: row 3 is resident: expected [ 1, 2 ] to include 3 Reverted after observing.
  it("fit after a move, P2: a move still waiting when the fit comes does not bring back the old view's plan", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    const look = await rig.reissue(F);
    const plansBefore = rig.plans();
    rig.moveTo(V); // waiting: its plan has not run
    rig.lookBatch(look);
    expectFitSetup(rig);
    rig.lookEnd(look);
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(plansBefore);
    await afterWait();
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.plans() - plansBefore, "exactly one plan after that batch").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan asked for the view the fit showed, not V").toEqual(rig.canvas.shownViewportBbox!());
  }, 120000);

  // RECORDED MUTATION (M6, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) delete `pendingViewportChange = true;` in the block. Expected failure: a complete sentence comes while row 3 is missing.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P3: after a Clear, the same order ends with the fitted view filled": AssertionError: no complete event came while row 3 was missing: expected [ 'candidate-within-budget' ] to deeply equal [] Reverted after observing.
  it("fit after a move, P3: after a Clear, the same order ends with the fitted view filled", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    await rig.settled(F, true); // a filtered state
    const queriesBefore = rig.queries.length;
    const { look, plansAtFit, fitsAtFit } = await toTheFit(rig, null); // the Clear
    await rig.drain();
    rig.lookEnd(look);
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(plansAtFit);
    await afterWait();
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.plans() - plansAtFit, "exactly one plan after that batch").toBe(1);
    expect.soft(rig.viewShown.mock.calls.length, "no fit after that batch").toBe(fitsAtFit);
    const after = rig.queries.slice(queriesBefore);
    expect.soft(after.length > 0 && after.every((q) => q.filter === null), "the tile queries carry no filter").toBe(true);
  }, 120000);

  // RECORDED MUTATION (M3, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) make the condition `outcome.cameraFitted === true && pendingViewportChange`. Expected failure: row 3 is not resident.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled": AssertionError: row 3 is resident: expected [ 1, 4 ] to include 3 Reverted after observing.
  it("fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3, ROW4]);
    await rig.settled(null, false);
    const look = await rig.reissue(F);
    act(() => void rig.session.relinquishFill()); // the Cancel: the look is stopped before it delivers
    expect(cancelMock.mock.calls.map((c) => String(c[0])), "setup: the Cancel stopped the look").toContain(look);
    const before = rig.plans();
    rig.moveTo(V);
    await afterWait();
    expect(rig.plans(), "setup: the move to V was planned, once").toBe(before + 1);
    const tile = rig.handleFor("7:4")!;
    expect(tile, "setup: V's tile 7:4 is held").toBeDefined();
    expect([ROW1, ROW2, ROW3, ROW4].filter((r) => meets(r.box, rig.tileBoxOf(tile))).map((r) => Number(r.id)), "setup: V's tile sends rows 1 and 4").toEqual([1, 4]);
    rig.answer(tile); // its batch fits the map
    const [plansAtFit, fitsAtFit] = [rig.plans(), rig.viewShown.mock.calls.length];
    expectFitSetup(rig);
    await rig.drain(); // V's other tiles end
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(plansAtFit);
    await afterWait();
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.plans() - plansAtFit, "exactly one plan after that batch").toBe(1);
    expect.soft(rig.viewShown.mock.calls.length, "no fit after that batch").toBe(fitsAtFit);
  }, 120000);

  // RECORDED MUTATION (M2, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) make the condition `outcome.cameraFitted === true && hasPlanned`. Expected failure: row 3 is not resident.
  // OBSERVED AT afd87d0ea9f83c38581712d22aebef59ffc78a1f: FAILED -- "fit after a move, P5: on a first open, a move waiting when the look delivers and ends does not leave the fitted view unasked": AssertionError: row 3 is resident: expected [ 1, 2 ] to include 3 Reverted after observing.
  it("fit after a move, P5: on a first open, a move waiting when the look delivers and ends does not leave the fitted view unasked", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    const look = await rig.reissue(null, false);
    expect(rig.canvas.currentView!(), "setup: the map is empty and has no camera").toBeNull();
    rig.moveTo(V); // an interactive camera change on the empty map
    expect(rig.canvas.shownViewportBbox!()!.xmin, "setup: the move shows V").toBeCloseTo(V.xmin, 9);
    rig.lookBatch(look);
    rig.lookEnd(look);
    expectFitSetup(rig);
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(0);
    await afterWait();
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.plans(), "exactly one plan").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan asked for the view the fit showed, not V").toEqual(rig.canvas.shownViewportBbox!());
  }, 120000);

  // RECORDED MUTATION (M4, this form, section 4): in `ingestAndMaybeEstablishFrame` (candidateArmSession.ts) make the condition `outcome.cameraFitted === true` alone. Expected failure: no plan comes at the look's end.
  // OBSERVED AT f241b61e8856def28c9b088166900134f0b76bbf: FAILED -- "fit after a move, P6: with no move, the look's end plans the fitted view once": AssertionError: one plan: expected +0 to be 1 // Object.is equality Reverted after observing.
  it("fit after a move, P6: with no move, the look's end plans the fitted view once", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    const look = await rig.reissue(null, false);
    rig.lookBatch(look);
    rig.lookEnd(look); // the look ends in the turn of its batch
    await rig.drain();
    const planned = logSessionEventMock.mock.calls.filter((c) => c[0] === "candidate-first-look-view-planned");
    expect.soft(planned, "one candidate-first-look-view-planned line").toHaveLength(1);
    expect.soft(rig.plans(), "one plan").toBe(1);
    expect.soft(rig.ids(), "row 3 is resident").toContain(3);
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
  }, 120000);

  // RECORDED MUTATION (M7, this form, section 4): in `pushTileBatch` (WorkingCanvas.tsx) answer `cameraFitted: true` for every batch. Expected failure: a later batch starts a plan.
  // OBSERVED AT f241b61e8856def28c9b088166900134f0b76bbf: FAILED -- "fit after a move, P7: a later batch that does not fit the map starts no plan": AssertionError: no more calls of applyTileViewportContext after a full wait: expected 4 to be 3 // Object.is equality Reverted after observing.
  it("fit after a move, P7: a later batch that does not fit the map starts no plan", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    const look = await rig.reissue(F);
    rig.lookBatch(look); // fits the map
    const plansBefore = rig.plans();
    rig.moveTo(V);
    await afterWait();
    expect(rig.plans(), "setup: the move to V was planned, once").toBe(plansBefore + 1);
    const [appliesBefore, fitsBefore] = [rig.applies(), rig.viewShown.mock.calls.length];
    rig.lookBatch(look); // a second batch of the look
    await afterWait();
    expect(rig.viewShown.mock.calls.length, "setup: the second batch fitted nothing").toBe(fitsBefore);
    expect(rig.applies(), "no more calls of applyTileViewportContext after a full wait").toBe(appliesBefore);
  }, 120000);

  // RECORDED MUTATION (MA, a-cancel-inside-the-wait form, section 4.3): in `relinquishFill` (candidateArmSession.ts) delete `cancelViewportDebounce();`. Expected failure: the fitted view was planned after the Cancel.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "fit after a move, P8: after a Cancel inside the wait, the complete sentence comes only when the fitted view is filled": AssertionError: no plan came after the Cancel: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("fit after a move, P8: after a Cancel inside the wait, the complete sentence comes only when the fitted view is filled", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    const { look, plansAtFit } = await toTheFit(rig, F);
    await rig.drain(); // V's tiles end, none cut short
    act(() => void rig.session.relinquishFill()); // the Cancel, with the look still running
    const press = rig.events.length;
    expect(cancelMock.mock.calls.map((c) => String(c[0])), "setup: the Cancel stopped the look").toContain(look);
    expect(rig.plans(), "setup: no plan ran inside the wait").toBe(plansAtFit);
    expect.soft(rig.status()?.kind, "the stopped sentence stands from the press").toBe("candidate-relinquished");
    await afterWait();
    expect.soft(rig.plans() - plansAtFit, "no plan came after the Cancel").toBe(0);
    expect.soft(rig.events.length - press, "the stopped sentence stands, no event after the press").toBe(0);
    rig.moveTo(rig.canvas.shownViewportBbox!()!); // the user changes the view: the box the canvas shows
    await afterWait();
    expect.soft(rig.plans() - plansAtFit, "the move was planned, once").toBe(1);
    await rig.drain();
    expectFilled(rig);
    expect.soft(rig.flaws.tiles, "from the press on, no event brought the complete sentence while a tile of the shown view was not whole").toEqual([]);
  }, 120000);
});

/** The set-up of H1 and H3: a move to V is planned and its tiles are held, then a move to V2 waits. */
async function toAMoveWaiting(rig: Rig): Promise<void> {
  await rig.settled(null, false);
  await rig.reissue(F);
  const before = rig.plans();
  rig.moveTo(V);
  await afterWait();
  expect(rig.plans(), "setup: the move to V was planned, once").toBe(before + 1);
  expect(rig.outstanding().length, "setup: V's tiles are held").toBeGreaterThan(0);
  rig.moveTo(V2); // waiting: its plan has not run
}
const press = (rig: Rig): void => act(() => void rig.session.relinquishFill());

describe("a Cancel inside the wait holds", () => {
  // RECORDED MUTATION (MA, a-cancel-inside-the-wait form, section 4.3): in `relinquishFill` (candidateArmSession.ts) delete `cancelViewportDebounce();`. Expected failure: a plan follows the press.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "cancel in the wait, H1: a move waiting when Cancel is pressed is not planned, and the stopped sentence stands": AssertionError: no plan after the press: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("cancel in the wait, H1: a move waiting when Cancel is pressed is not planned, and the stopped sentence stands", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await toAMoveWaiting(rig);
    const plansBefore = rig.plans();
    press(rig);
    const [events, queries] = [rig.events.length, rig.queries.length];
    expect(rig.status()?.kind, "setup: the stopped sentence stands from the press").toBe("candidate-relinquished");
    await afterWait();
    expect.soft(rig.plans() - plansBefore, "no plan after the press").toBe(0);
    expect.soft(rig.queries.length - queries, "no tile query after the press").toBe(0);
    expect.soft(rig.outstanding(), "nothing is outstanding").toEqual([]);
    expect.soft(rig.events.length - events, "no status event after the press's own").toBe(0);
    expect.soft(rig.words(), "the words are the stopped sentence").toMatch(STOPPED);
  }, 120000);

  // RECORDED MUTATION (MA, a-cancel-inside-the-wait form, section 4.3): in `relinquishFill` (candidateArmSession.ts) delete `cancelViewportDebounce();`. Expected failure: a plan follows the fit.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan": AssertionError: no plan: expected 1 to be +0 // Object.is equality Reverted after observing.
  // RECORDED MUTATION (MB, a-cancel-inside-the-wait form, section 4.3): in `relinquishFill` (candidateArmSession.ts) replace `cancelViewportDebounce();` by `debounced.cancel();`. Expected failure: a plan follows the fit.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan": AssertionError: no plan: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    const look = await rig.reissue(null, false);
    rig.moveTo(V); // waiting on the empty map
    press(rig);
    expect(rig.events.at(-1), "setup: the press says the first load still runs").toMatchObject({ kind: "candidate-relinquished", untiledStreamStillRunning: true });
    rig.lookBatch(look); // the fit
    rig.lookEnd(look);
    expectFitSetup(rig);
    await afterWait();
    expect.soft(rig.plans(), "no plan").toBe(0);
    expect.soft(rig.queries.length, "no tile query").toBe(0);
    expect.soft(rig.words(), "the words are the stopped sentence with the fresh count").toMatch(/^Filling stopped — showing 2 features /);
  }, 120000);

  // RECORDED MUTATION (MC, a-cancel-inside-the-wait form, section 4.3): in `onViewportChanged` (candidateArmSession.ts) add `if (relinquishClearPending) return;` as the first line. Expected failure: no plan comes after the later move.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "cancel in the wait, H3: a move inside the old wait is planned once, for the new view, and fills": AssertionError: exactly one plan after the press: expected +0 to be 1 // Object.is equality Reverted after observing.
  it("cancel in the wait, H3: a move inside the old wait is planned once, for the new view, and fills", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await toAMoveWaiting(rig);
    const plansBefore = rig.plans();
    press(rig);
    rig.moveTo(V3); // in the same turn: the new move takes the old wait's place
    await afterWait();
    expect.soft(rig.plans() - plansBefore, "exactly one plan after the press").toBe(1);
    const planned = rig.planBoxes().at(-1)!;
    expect.soft([planned.xmin, planned.ymin, planned.xmax, planned.ymax], "the plan is of V3's box").toEqual([V3.xmin, V3.ymin, V3.xmax, V3.ymax].map((n) => expect.closeTo(n, 6)));
    await rig.drain();
    await afterWait();
    await rig.drain();
    expect.soft(rig.words(), "the last sentence is the complete one").toMatch(COMPLETE);
    expect.soft(rig.notWhole(), "every tile of the shown view is whole at rest").toEqual([]);
    expect.soft(rig.flaws.tiles, "no complete event came while a tile was not whole").toEqual([]);
  }, 120000);

  // RECORDED MUTATION (MA, a-cancel-inside-the-wait form, section 4.3): in `relinquishFill` (candidateArmSession.ts) delete `cancelViewportDebounce();`. Expected failure: a plan follows the press.
  // OBSERVED AT c7837dc46f24c2dd7a6dc036f2fb64f183702c06: FAILED -- "cancel in the wait, H4: a tile that had brought rows is stopped, and no over-budget sentence comes by itself": AssertionError: no plan after the press: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("cancel in the wait, H4: a tile that had brought rows is stopped, and no over-budget sentence comes by itself", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3, ROW4]);
    await rig.settled(null, false);
    await toTheFit(rig, F);
    const tile = rig.handleFor("7:4")!;
    expect(tile, "setup: V's tile 7:4 is held").toBeDefined();
    rig.deliver(tile, [ROW1, ROW4]); // rows, and no end
    const plansBefore = rig.plans();
    press(rig);
    const events = rig.events.length;
    expect(cancelMock.mock.calls.map((c) => String(c[0])), "setup: the tile was cancelled").toContain(tile);
    await afterWait();
    expect.soft(rig.plans() - plansBefore, "no plan after the press").toBe(0);
    expect.soft(rig.events.slice(events).map((e) => e.kind), "no over-budget event after the press").not.toContain("candidate-over-budget");
    expect.soft(rig.words(), "the words are the stopped sentence").toMatch(STOPPED);
    expect.soft(rig.ids(), "row 4 is still held").toContain(4);
  }, 120000);
});

/** A first open with the Cancel not yet pressed: no tile frame, the look running. */
async function openLook(): Promise<{ rig: Rig; look: string }> {
  const rig = await openRig([ROW1, ROW2, ROW3]);
  return { rig, look: await rig.reissue(null, false) };
}
/** N1's order up to the wait's end: rows, the Cancel, a move to W, a full wait. */
async function toAMoveAfterTheCancel(): Promise<{ rig: Rig; look: string }> {
  const opened = await openLook();
  opened.rig.lookBatch(opened.look);
  press(opened.rig);
  opened.rig.moveTo(W);
  await afterWait();
  return opened;
}
async function toRest(rig: Rig): Promise<void> {
  await rig.drain();
  await afterWait();
  await rig.drain();
}

describe("a move after a Cancel during the first load", () => {
  // RECORDED MUTATION (NA, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts) delete the new inner `if` and its body. Expected failure: no plan from the look's end on.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N1: a move made before the first load ends is planned at its end, and fills": AssertionError: one plan from the look's end on: expected +0 to be 1 // Object.is equality Reverted after observing.
  // RECORDED MUTATION (NC, same form and section): in that body delete the line that sends `candidate-fill-progress`. Expected failure: the last sentence is not the complete one.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N1: a move made before the first load ends is planned at its end, and fills": AssertionError: the last sentence is the complete one: expected 'Tile filling stopped — showing 2 feat…' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("move after a Cancel, N1: a move made before the first load ends is planned at its end, and fills", async () => {
    const { rig, look } = await toAMoveAfterTheCancel();
    expect(rig.session.manager.gridFrame, "setup: no tile frame yet").toBeNull();
    expect(rig.queries, "setup: no tile query yet").toEqual([]);
    const atEnd = rig.plans();
    rig.lookEnd(look);
    await toRest(rig);
    expect.soft(rig.plans() - atEnd, "one plan from the look's end on").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan is of the shown box").toEqual(rig.canvas.shownViewportBbox!());
    expectFilled(rig);
    expect.soft(rig.flaws.tiles, "no complete event came while a tile was not whole").toEqual([]);
  }, 120000);

  // RECORDED MUTATION (NA, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts) delete the new inner `if` and its body. Expected failure: no plan of the fitted view.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N2: where the fit replaced the move, the fitted view is planned": AssertionError: one plan from the look's end on: expected +0 to be 1 // Object.is equality Reverted after observing.
  // RECORDED MUTATION (NC, same form and section): in that body delete the line that sends `candidate-fill-progress`. Expected failure: the last sentence is not the complete one.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N2: where the fit replaced the move, the fitted view is planned": AssertionError: the last sentence is the complete one: expected 'Tile filling stopped — showing 0 feat…' to match /^Showing all features in view\. \d+ f…/ Reverted after observing.
  it("move after a Cancel, N2: where the fit replaced the move, the fitted view is planned", async () => {
    const { rig, look } = await openLook();
    press(rig);
    rig.moveTo(V); // on the empty map
    await afterWait();
    rig.lookBatch(look); // fits the map
    const atEnd = rig.plans();
    rig.lookEnd(look);
    expectFitSetup(rig);
    await toRest(rig);
    expect.soft(rig.plans() - atEnd, "one plan from the look's end on").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan is of the fitted box").toEqual(rig.canvas.shownViewportBbox!());
    expectFilled(rig);
  }, 120000);

  // RECORDED MUTATION (NB, a-move-after-a-cancel-during-the-first-load form, section 4.3): in the block at the look's end (candidateArmSession.ts) delete `!relinquishedReEmitted &&` and `!relinquishClearPending &&` together. Expected failure: a plan follows the second press.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N3: a second Cancel after the move holds": AssertionError: no plan from the second press on: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("move after a Cancel, N3: a second Cancel after the move holds", async () => {
    const { rig, look } = await toAMoveAfterTheCancel();
    const [plans, queries] = [rig.plans(), rig.queries.length];
    press(rig);
    rig.deliver(look, [ROW3]);
    rig.lookEnd(look);
    await afterWait();
    expect.soft(rig.plans() - plans, "no plan from the second press on").toBe(0);
    expect.soft(rig.queries.length - queries, "no tile query from the second press on").toBe(0);
    expect.soft(rig.words(), "the words are the stopped sentence with the fresh count").toBe("Filling stopped — showing 3 features already loaded; the rest of this view was not loaded.");
  }, 120000);

  // RECORDED MUTATION (NA, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts) delete the new inner `if` and its body. Expected failure: the sentence still stands after the wait.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N4: the stopped sentence goes when the move is taken up": AssertionError: nothing after the wait: expected 'Tile filling stopped — showing 2 feat…' to be '(the status line shows nothing)' // Object.is equality Reverted after observing.
  // RECORDED MUTATION (NC, same form and section): in that body delete the line that sends `candidate-fill-progress`. Expected failure: the sentence still stands after the wait.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N4: the stopped sentence goes when the move is taken up": AssertionError: nothing after the wait: expected 'Tile filling stopped — showing 2 feat…' to be '(the status line shows nothing)' // Object.is equality Reverted after observing.
  it("move after a Cancel, N4: the stopped sentence goes when the move is taken up", async () => {
    const { rig, look } = await openLook();
    rig.lookBatch(look);
    press(rig);
    expect.soft(rig.words(), "after the press").toMatch(/^Tile filling stopped — /);
    rig.moveTo(W);
    await afterWait();
    const afterTheWait = rig.events.length;
    expect.soft(rig.words(), "nothing after the wait").toBe(NOTHING);
    rig.lookEnd(look);
    expect.soft(rig.words(), "nothing right after the look's end").toBe(NOTHING);
    await toRest(rig);
    expect.soft(rig.events.slice(afterTheWait).map((e) => e.kind), "no stopped event after the wait").not.toContain("candidate-relinquished");
    expect.soft(rig.words(), "complete at rest").toMatch(COMPLETE);
  }, 120000);

  // RECORDED MUTATION (NA, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts) delete the new inner `if` and its body. Expected failure: the failure is not told.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N5: a first load that then fails is told as failed": AssertionError: the failure is told: expected 'Filling stopped — showing 0 features …' to be 'The map couldn’t load data from this …' // Object.is equality Reverted after observing.
  it("move after a Cancel, N5: a first load that then fails is told as failed", async () => {
    const { rig, look } = await openLook();
    press(rig);
    rig.moveTo(V);
    await afterWait();
    const atEnd = rig.plans();
    rig.lookFail(look);
    await afterWait();
    expect.soft(rig.words(), "the failure is told").toBe("The map couldn’t load data from this file. Reopen the file to try again.");
    expect.soft(rig.plans() - atEnd, "no plan").toBe(0);
  }, 120000);

  // RECORDED MUTATION (ND, a-move-after-a-cancel-during-the-first-load form, section 4.3): in the new condition (candidateArmSession.ts) put `relinquishClearPending` in place of `lastEmittedRelinquishedUntiled`. Expected failure: a status event follows the move.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N6: a move after the load has failed leaves the stopped sentence": AssertionError: no status event after the move: expected 1 to be +0 // Object.is equality Reverted after observing.
  it("move after a Cancel, N6: a move after the load has failed leaves the stopped sentence", async () => {
    const { rig, look } = await openLook();
    press(rig);
    rig.lookFail(look);
    expect(rig.words(), "setup: the stopped sentence stands").toMatch(STOPPED);
    const [events, words] = [rig.events.length, rig.words()];
    rig.moveTo(V);
    await afterWait();
    expect.soft(rig.events.length - events, "no status event after the move").toBe(0);
    expect.soft(rig.words(), "the same sentence").toBe(words);
  }, 120000);

  // RECORDED MUTATION (NF, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts), after `if (stopped) return;`, add `if (relinquishClearPending) return;`. Expected failure: no plan after the wait.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N7: a first load that ends inside the move's wait leaves the plan to the wait's end": AssertionError: then one plan: expected +0 to be 1 // Object.is equality Reverted after observing.
  it("move after a Cancel, N7: a first load that ends inside the move's wait leaves the plan to the wait's end", async () => {
    const { rig, look } = await openLook();
    rig.lookBatch(look);
    press(rig);
    rig.moveTo(W);
    const atEnd = rig.plans();
    rig.lookEnd(look); // in the move's own turn
    expect.soft(rig.words(), "the stopped sentence right after the look's end").toMatch(STOPPED);
    expect.soft(rig.plans() - atEnd, "no plan right after the look's end").toBe(0);
    await toRest(rig);
    expect.soft(rig.plans() - atEnd, "then one plan").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan is of the moved box").toEqual(rig.canvas.shownViewportBbox!());
    expectFilled(rig);
  }, 120000);

  // RECORDED MUTATION (NA, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `handleViewportChange` (candidateArmSession.ts) delete the new inner `if` and its body. Expected failure: the failure is not told.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N8: a first load that fails after rows is told as partly failed": AssertionError: the partial failure is told: expected 'Filling stopped — showing 2 features …' to be 'Filling has finished for this view, b…' // Object.is equality Reverted after observing.
  // RECORDED MUTATION (NC, same form and section): in that body delete the line that sends `candidate-fill-progress`. Expected failure: the failure is not told.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "move after a Cancel, N8: a first load that fails after rows is told as partly failed": AssertionError: the partial failure is told: expected 'Tile filling stopped — showing 2 feat…' to be 'Filling has finished for this view, b…' // Object.is equality Reverted after observing.
  it("move after a Cancel, N8: a first load that fails after rows is told as partly failed", async () => {
    const { rig, look } = await toAMoveAfterTheCancel();
    const atEnd = rig.plans();
    rig.lookFail(look);
    await afterWait();
    expect.soft(rig.words(), "the partial failure is told").toBe("Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.");
    expect.soft(rig.plans() - atEnd, "no plan").toBe(0);
  }, 120000);

  // RECORDED MUTATION (NE1, a-move-after-a-cancel-during-the-first-load form, section 4.3): in `reissueUnrestricted` (candidateArmSession.ts) delete `cancelViewportDebounce();`. Expected failure: a plan comes while the look runs.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view": AssertionError: no plan while the look runs: expected 1 to be +0 // Object.is equality Reverted after observing.
  // RECORDED MUTATION (NE2, same form and section): there put `debounced.cancel();` in its place. Expected failure: no plan comes from the look's end on.
  // OBSERVED AT a183fe25c1ca5f52f9a024d0639a637c166330b3: FAILED -- "a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view": AssertionError: one plan from the look's end on: expected +0 to be 1 // Object.is equality Reverted after observing.
  it("a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view", async () => {
    const rig = await openRig([ROW1, ROW2, ROW3]);
    await rig.settled(null, false);
    rig.moveTo(W); // waiting: its plan has not run
    const atReissue = rig.plans();
    const look = await rig.reissue(null, false, { keepCamera: true });
    await afterWait();
    rig.lookBatch(look);
    expect.soft(rig.plans() - atReissue, "no plan while the look runs").toBe(0);
    const atEnd = rig.plans();
    rig.lookEnd(look);
    await toRest(rig);
    expect.soft(rig.plans() - atEnd, "one plan from the look's end on").toBe(1);
    expect.soft(rig.planBoxes().at(-1), "the plan is of the shown box").toEqual(rig.canvas.shownViewportBbox!());
    expectFilled(rig);
  }, 120000);
});
