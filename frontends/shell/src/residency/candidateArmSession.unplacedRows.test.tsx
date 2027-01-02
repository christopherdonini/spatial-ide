// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The unplaced rows in the session (`governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`, section 4, S1 to S21): the REAL
 * `startCandidateArmSession` and `TileViewportStreamManager` drive the REAL `WorkingCanvas` (deck's `Deck` alone replaced). Only the kernel's boundary, the session log and the
 * residency instrument are mocked. Batches are `attributeBatchIpc`'s (four vertices a part, row i from x = i * 10); the statement's terminals are bytes read by the real `FrameDecoder`.
 * The two ceilings are lowered per test through the module mock.
 */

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
  return { ...actual, recordResidencyStreamIssued: vi.fn(), recordResidencyTileRequested: vi.fn(), recordResidencyStreamEnded: vi.fn(), recordResidencyBatchArrived: vi.fn() };
});

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: logSessionEventMock };
});

// The first look's row limit, the shipped one except in C10 (a getter, since a mock holds for the whole file).
const lookLimit = vi.hoisted(() => ({ lowered: null as number | null }));
vi.mock("../canvas/tileGridConstants", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/tileGridConstants")>();
  return { ...actual, get UNTILED_FIRST_LOOK_ROW_LIMIT(): number { return lookLimit.lowered ?? actual.UNTILED_FIRST_LOOK_ROW_LIMIT; } };
});

// The two ceilings, lowered by the tests that need them (getters, since a mock holds for the whole file).
const cap = vi.hoisted(() => ({ vertices: null as number | null, share: null as number | null }));
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return {
    ...actual,
    get MAX_RESIDENT_VERTICES(): number {
      return cap.vertices ?? actual.MAX_RESIDENT_VERTICES;
    },
    get MAX_UNPLACED_ROWS_VERTICES(): number {
      return cap.share ?? actual.MAX_UNPLACED_ROWS_VERTICES;
    },
  };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_MULTIPOLYGON, ENCODING_POLYGON } from "../canvas/decodeBatch";
import { chooseFitTarget } from "../canvas/extent";
import { cellSizeForLevel, deriveTileGridFrame, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import { INITIAL_TILE_KEY } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { SkpCallError } from "../skp/client";
import { decodeHexF64 } from "../skp/codec";
import type { Filter } from "../skp/types";
import type { StreamSink } from "../streaming/transport";
import { controlFrame, FrameDecoder, TAG } from "../streaming/wire";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSession } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Terminal = Parameters<StreamSink["onTerminal"]>[0];
const COMPLETED: Terminal = { kind: "Completed", detail: "" };

const NOTHING = "(the status line shows nothing)";
const READING = (n: number | string): string => `Filling has finished for this view. ${n} features loaded, including any outside the view.`;
const ONE = "1 row could not be read and is not drawn.";
const MANY = (n: number): string => `${n} rows could not be read and are not drawn.`;
const MORE = "More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.";
/** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` and `SETTLED_PARTIAL_FAILURE_TEXT`, as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
const FAILED = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.";
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
const READ_PART = new RegExp(`^${READING("\\d+").replace(/\./g, "\\.")}`);
const OVER_BUDGET = /to stay within the render budget/;
/** A sentence that says the view is at rest. */
const atRest = (text: string): boolean => text.startsWith("Showing all") || text.includes("Filling has finished");

const F: Filter = { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" };
const box = (xmin: number, ymin: number, xmax: number, ymax: number): AuthoritativeBbox => ({ xmin, ymin, xmax, ymax });
/** Far from the look's rows and from the cover of the open's fitted view. */
const FAR = box(29.8, -0.025, 31.2, 1.025);
const noLease = (): SkpCallError => new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: {} });
const refusal = (code: string): SkpCallError => new SkpCallError({ code, message: "refused", fields: {} });

/** A terminal read from its payload bytes by the real decoder. */
function read(payload: Uint8Array): Terminal {
  const frame = new FrameDecoder().push(controlFrame(TAG.TERMINAL, payload))[0];
  if (frame.t !== "terminal") throw new Error("not a terminal frame");
  return frame.terminal;
}
function countedEnd(unread: bigint, rowLimit: boolean): Terminal {
  const payload = new Uint8Array(10);
  payload[0] = 6;
  new DataView(payload.buffer).setBigUint64(1, unread, false);
  payload[9] = rowLimit ? 1 : 0;
  return read(payload);
}
const coded = (code: number, detail = ""): Terminal => read(new Uint8Array([code, ...new TextEncoder().encode(detail)]));

let container: HTMLDivElement;
let root: Root;
let live: CandidateArmSession | null = null;

beforeEach(() => {
  cap.vertices = null;
  cap.share = null;
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockReset();
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
async function unmount(): Promise<void> {
  if (live !== null) await act(async () => void (await live!.stop()));
  live = null;
  act(() => root.unmount());
  container.remove();
}
afterEach(unmount);

/** The microtasks a mint, an attach and a start take, inside `act` so the canvas's own state settles. */
async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}
/** A full wait: the session's own debounce is 120 ms. */
async function afterWait(): Promise<void> {
  await act(async () => {
    await new Promise<void>((resolve) => setTimeout(resolve, 200));
  });
  await settle();
}

interface RigOptions {
  usable?: boolean;
  multi?: boolean;
}

/** A second part of a test: the session of the first part is stopped and a new canvas is mounted. */
async function freshRig(options: RigOptions = {}) {
  await unmount();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockClear();
  startStreamMock.mockClear();
  dataPlaneAttachMock.mockClear();
  return openRig(options);
}

async function openRig(options: RigOptions = {}) {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const tell = (bbox: AuthoritativeBbox): void => (holder.session as unknown as { viewShown?: (b: AuthoritativeBbox) => void } | null)?.viewShown?.(bbox);
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: options.multi ? ENCODING_MULTIPOLYGON : ENCODING_POLYGON, projection: null, crsUnit: "metre", onHover: vi.fn(),
    onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(), onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox), onViewportWithinLastQuery: tell,
    onViewShown: tell, style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));
  const canvas = ref.current!;

  const events: ResidencyStatusEvent[] = [];
  const history: string[] = [];
  let shown: ResidencyStatus | null = null;
  const words = (): string => (shown === null ? NOTHING : residencyStatusText(shown));
  const onSessionEnded = vi.fn();
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas,
    columns: null,
    hasUsableCovering: options.usable,
    onSessionEnded,
    onResidencyStatusChange: (event) => {
      events.push(event);
      shown = nextResidencyStatus(event, shown);
      history.push(words());
    },
    applyScanEvent: () => {},
  });
  holder.session = session;
  live = session;
  const planSpy = vi.spyOn(session.manager, "onCameraChange");

  /** Every call at the kernel's boundary, in order: a query by what it asks for, a cancel by its stream. */
  const calls: string[] = [];
  const looks: string[] = [];
  const tiles = new Map<string, string>();
  const asks: Array<{ stream: string; args: unknown[] }> = [];
  const refuseAsks: unknown[] = [];
  const tileRefusals = new Map<string, { error: SkpCallError; times: number }>();
  const hold = { next: false, release: (): void => {} };
  let refuseEveryTile: SkpCallError | null = null;
  const keyOfWire = (wire: { xmin: string; ymin: string }): string => {
    const frame = session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, session.manager.activeLevel);
    return tileKeyToString({ row: Math.round((decodeHexF64(wire.ymin) - frame.originY) / cell), col: Math.round((decodeHexF64(wire.xmin) - frame.originX) / cell) });
  };
  viewportQueryMock.mockReset().mockImplementation((...args: unknown[]) => {
    const [, bbox, , limit, , , unplacedRows] = args;
    if (unplacedRows === true) {
      const stream = `sh_un${asks.length + 1}`;
      asks.push({ stream, args });
      calls.push("ask unplaced");
      const refused = refuseAsks.shift();
      if (refused) return Promise.reject(refused);
      if (hold.next) {
        hold.next = false;
        return new Promise((resolve) => (hold.release = () => resolve({ stream })));
      }
      return Promise.resolve({ stream });
    }
    if (limit !== null) {
      looks.push(`sh_look${looks.length + 1}`);
      return Promise.resolve({ stream: looks.at(-1) });
    }
    if (bbox === null) return Promise.resolve({ stream: "sh_other" });
    const key = keyOfWire(bbox as { xmin: string; ymin: string });
    calls.push(`ask ${key}`);
    if (refuseEveryTile) return Promise.reject(refuseEveryTile);
    const planned = tileRefusals.get(key);
    if (planned && planned.times > 0) {
      planned.times -= 1;
      return Promise.reject(planned.error);
    }
    const stream = `sh_t${tiles.size + 1}`;
    tiles.set(stream, key);
    return Promise.resolve({ stream });
  });
  cancelMock.mockReset().mockImplementation((stream: string) => {
    calls.push(`cancel ${stream}`);
    return Promise.resolve({ state: "requested" });
  });

  const cancelled = (): string[] => cancelMock.mock.calls.map((c) => String(c[0]));
  const started = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string);
  const sinkFor = (stream: string): StreamSink => {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === stream);
    if (!call) throw new Error(`no stream started for ${stream}`);
    return call[0].sink as StreamSink;
  };
  const ended = new Set<string>();
  const openTiles = (): string[] => started().filter((s) => tiles.has(s) && !ended.has(s) && !cancelled().includes(s));
  const ipc = (ids: number[], parts?: number[]): Uint8Array => attributeBatchIpc(ids.map(BigInt), [], parts).ipc;
  const batch = (stream: string, ids: number[], parts?: number[]): void => act(() => sinkFor(stream).onBatch(ipc(ids, parts), true));
  const end = (stream: string, terminal: Terminal = COMPLETED): void => {
    act(() => sinkFor(stream).onTerminal(terminal));
    ended.add(stream);
  };
  const answer = (stream: string, ids: number[] = []): void => {
    if (ids.length > 0) batch(stream, ids);
    end(stream);
  };
  const drain = async (rowsFor: (key: string) => number[] = () => []): Promise<void> => {
    let open: string[] = [];
    for (let round = 0; round < 400; round++) {
      await settle();
      open = openTiles();
      if (open.length === 0) break;
      for (const stream of open) answer(stream, rowsFor(tiles.get(stream)!));
    }
    expect(open, "setup: the drive ended with no tile query outstanding").toEqual([]);
  };
  const reissue = async (filter: Filter | null = null): Promise<string> => {
    await act(async () => void (await session.reissueUnrestricted(null, filter)));
    act(() => canvas.resetFitForNewGeneration());
    return looks.at(-1)!;
  };
  /** An open or a reissue up to its rest: the look's one batch, its end, the tiles' answers. No statement is answered. */
  const open = async (opts: { filter?: Filter | null; look?: number[]; parts?: number[]; rowsFor?: (key: string) => number[] } = {}): Promise<void> => {
    const look = await reissue(opts.filter ?? null);
    batch(look, opts.look ?? [1, 2], opts.parts);
    end(look);
    await drain(opts.rowsFor);
    await afterWait();
    await drain(opts.rowsFor);
  };
  const move = async (view: AuthoritativeBbox): Promise<void> => {
    act(() => session.onViewportChanged(view));
    await afterWait();
  };
  const cover = (view: AuthoritativeBbox): string[] => tilesCoveringBbox(session.manager.gridFrame!, session.manager.activeLevel, view).map(tileKeyToString);
  /** A view inside one tile. */
  const inside = (key: string): AuthoritativeBbox => {
    const [row, col] = key.split(":").map(Number);
    const b = tileBbox(session.manager.gridFrame!, session.manager.activeLevel, { row, col });
    const [dx, dy] = [(b.xmax - b.xmin) / 10, (b.ymax - b.ymin) / 10];
    return box(b.xmin + dx, b.ymin + dy, b.xmax - dx, b.ymax - dy);
  };
  /** The stream of the `n`th statement, which must be the last one asked for. */
  const theAsk = (n = 1): string => {
    expect(asks.length, "the statement for the unplaced rows is asked for").toBe(n);
    return asks[n - 1].stream;
  };
  const ids = (): number[] => [...canvas.residentIdsStreamedUnder(() => true)].map(Number).sort((a, b) => a - b);
  return {
    canvas, session, events, history, words, asks, calls, tiles, refuseAsks, tileRefusals, hold, onSessionEnded, cancelled, started, openTiles, batch, end, answer, drain, reissue, open, move, cover, inside, theAsk, ids,
    planBoxes: () => planSpy.mock.calls.map((c) => c[0]),
    refuseTiles: (error: SkpCallError) => (refuseEveryTile = error),
    logged: (event: string) => logSessionEventMock.mock.calls.filter((c) => c[0] === event).length,
  };
}

describe("the unplaced rows in the session", () => {
  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M3, the last argument of the statement's query dropped: AssertionError: the statement for the unplaced rows is asked for: expected +0 to be 1 // Object.is equality
  // Mutation M4, asked before the tiles have ended: AssertionError: no ask while a tile is outstanding: expected [ { stream: 'sh_un1', …(1) } ] to have a length of +0 but got 1
  // Mutation M5, askUnplacedRowsIfDue not called at a tile's terminal: AssertionError: the statement for the unplaced rows is asked for: expected +0 to be 1 // Object.is equality
  it("the unplaced rows are asked for once, after the first plan's tiles have ended", async () => {
    const rig = await openRig();
    const look = await rig.reissue();
    rig.batch(look, [1, 2]);
    rig.end(look);
    await settle();
    expect(rig.openTiles().length, "setup: the plan's tiles are outstanding").toBeGreaterThan(0);
    expect(rig.asks, "no ask while a tile is outstanding").toHaveLength(0);
    await rig.drain();
    const statement = rig.theAsk();
    expect(rig.asks[0].args, "no area, no limit, the session's filter and columns, and true").toEqual(["d1", null, null, null, null, null, true]);
    rig.end(statement, countedEnd(0n, false));
    await settle();
    expect(rig.words()).toMatch(COMPLETE);
    await rig.move(rig.inside(rig.cover(rig.planBoxes()[0])[0]));
    await rig.drain();
    expect(rig.asks, "asked once").toHaveLength(1);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M3, the last argument of the statement's query dropped: AssertionError: the statement for the unplaced rows is asked for: expected +0 to be 1 // Object.is equality
  // Mutation M5, askUnplacedRowsIfDue not called at a tile's terminal: AssertionError: the statement for the unplaced rows is asked for: expected +0 to be 1 // Object.is equality
  it("a row with no usable box is drawn, stays through pans and zooms and is not asked for again", async () => {
    const rig = await openRig();
    await rig.open();
    const statement = rig.theAsk();
    rig.batch(statement, [9]);
    rig.end(statement, countedEnd(0n, false));
    await settle();
    expect(rig.ids(), "drawn").toContain(9);
    const fitted = rig.planBoxes()[0];
    for (const view of [FAR, rig.inside(rig.cover(FAR)[0]), fitted]) {
      await rig.move(view);
      await rig.drain();
      expect(rig.ids(), "it stays").toContain(9);
    }
    expect(rig.asks, "not asked for again").toHaveLength(1);
    expect(rig.words()).toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M6, running taken for an answer of 0 by currentSettledState and isFillComplete: AssertionError: no sentence at rest while the ticket is being minted: expected [ Array(1) ] to deeply equal []
  it("no complete sentence is sent while the unplaced rows are outstanding", async () => {
    const rig = await openRig();
    rig.hold.next = true;
    await rig.open();
    expect(rig.history.filter(atRest), "no sentence at rest while the ticket is being minted").toEqual([]);
    const statement = rig.theAsk();
    await act(async () => rig.hold.release());
    await settle();
    expect(rig.history.filter(atRest), "no sentence at rest while the statement runs").toEqual([]);
    rig.end(statement, countedEnd(0n, false));
    await settle();
    expect(rig.words()).toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M7, the facts not read before the complete branch: AssertionError: expected 'Showing all features in view. N featu…' to be 'Filling has finished for this view. N…' // Object.is equality
  // Mutation M8, the field not carried by nextResidencyStatus: AssertionError: expected 'Showing all features in view. N featu…' to be 'Filling has finished for this view. N…' // Object.is equality
  it("a count above zero replaces the complete sentence at every rest, through pans and a new filter", async () => {
    const rig = await openRig();
    await rig.open();
    const first = rig.theAsk();
    rig.end(first, countedEnd(3n, false));
    await settle();
    const reading = (): string => rig.words().replace(/\. \d+ features/, ". N features");
    expect(reading()).toBe(`${READING("N")} ${MANY(3)}`);
    for (const view of [FAR, rig.planBoxes()[0]]) {
      await rig.move(view);
      await rig.drain();
      await settle();
      expect(reading(), "the same reading at the next rest").toBe(`${READING("N")} ${MANY(3)}`);
    }
    await rig.open({ filter: F });
    const second = rig.theAsk(2);
    expect(rig.asks[1].args[4], "with the new filter").toEqual(F);
    rig.end(second, countedEnd(1n, false));
    await settle();
    expect(reading()).toBe(`${READING("N")} ${ONE}`);
    expect(rig.history.filter((text) => COMPLETE.test(text)), "the complete sentence is never sent").toEqual([]);
  });

  // OBSERVED AT af8e3f9af87f7b6ef6a92a1ad10f27a4540a3acc (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M7, the facts not read before the complete branch: AssertionError: expected 'Showing all features in view. 3 featu…' to match /^Filling has finished for this view\.…/
  // Mutation M9, more ignored when the count is zero: AssertionError: expected 'Showing all features in view. 3 featu…' to match /^Filling has finished for this view\.…/
  // Mutation M27, lost read although more holds: AssertionError: expected 'Filling has finished for this view — …' to match /^Filling has finished for this view\.…/
  it("the row limit does the same with a count of zero", async () => {
    const rig = await openRig();
    await rig.open();
    const statement = rig.theAsk();
    // One row held under the limit: the key is then on the map and partial, so a reader that took it for lost would show.
    rig.batch(statement, [9]);
    rig.end(statement, countedEnd(0n, true));
    await settle();
    expect(rig.words()).toMatch(READ_PART);
    expect(rig.words().endsWith(`. ${MORE}`), "the limit fact, with no count").toBe(true);
    expect(rig.words()).not.toContain("could not be read");
    await rig.move(FAR);
    await rig.drain();
    await settle();
    expect(rig.words().endsWith(`. ${MORE}`)).toBe(true);
    expect(rig.asks, "no new ask").toHaveLength(1);
    expect(rig.history.filter((text) => COMPLETE.test(text))).toEqual([]);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M10, the tile limit not passed: AssertionError: cut at a whole row: expected [ 1, 2, 51, 52, 53 ] to deeply equal [ 1, 2, 51, 52 ]
  // Mutation M11, the stream cancelled at the share: AssertionError: no cancel is sent: expected [ 'sh_un1' ] to not include 'sh_un1'
  // Mutation M27, lost read although more holds: AssertionError: expected 'Filling has finished for this view — …' to match /^Filling has finished for this view\.…/
  // Mutation M31, a batch after the cut at the share still handed to pushTileBatch: AssertionError: a later row, small enough for the room left, is not held: expected [ 1, 2, 51, 52, 54 ] to deeply equal [ 1, 2, 51, 52 ]
  // Mutation M32, more taken from the terminal's row limit alone: AssertionError: Filling has finished for this view. 4 features loaded, including any outside the view. 2 rows could not be read and are not drawn.: ex [cut]
  it("the unplaced rows are cut at their share, read to their end, counted and said to be more than are held", async () => {
    cap.share = 20;
    const two = [2, 2];
    const cutStatement = async (rig: Awaited<ReturnType<typeof openRig>>): Promise<string> => {
      await rig.open({ parts: two });
      const statement = rig.theAsk();
      rig.batch(statement, [51, 52, 53], [2, 2, 2]);
      await settle();
      expect(rig.ids(), "cut at a whole row").toEqual([1, 2, 51, 52]);
      return statement;
    };
    const rig = await openRig({ multi: true });
    const statement = await cutStatement(rig);
    const sinceTheCut = rig.history.length;
    rig.batch(statement, [54, 55], [1, 2]);
    await settle();
    expect(rig.ids(), "a later row, small enough for the room left, is not held").toEqual([1, 2, 51, 52]);
    expect(rig.cancelled(), "no cancel is sent").not.toContain(statement);
    expect(rig.history.slice(sinceTheCut).filter(atRest), "no sentence at rest before the terminal").toEqual([]);
    rig.end(statement, countedEnd(2n, false));
    await settle();
    expect(rig.words()).toMatch(READ_PART);
    expect(rig.words().endsWith(`. ${MANY(2)} ${MORE}`), rig.words()).toBe(true);
    await rig.move(FAR);
    await rig.drain();
    expect(rig.asks, "a later plan asks nothing").toHaveLength(1);

    const stopped = await freshRig({ multi: true });
    const cancelledStatement = await cutStatement(stopped);
    act(() => void stopped.session.relinquishFill());
    expect(stopped.cancelled(), "a Cancel stops it").toContain(cancelledStatement);
    await stopped.move(FAR);
    await stopped.drain();
    stopped.theAsk(2);

    const failing = await freshRig({ multi: true });
    const failedStatement = await cutStatement(failing);
    failing.end(failedStatement, coded(2, "engine.wkb: a point cut short"));
    await settle();
    expect(failing.words()).toBe(FAILED);
    await failing.move(FAR);
    await failing.drain();
    failing.theAsk(2);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M12, a budget cut read as answered: AssertionError: expected 'Filling has finished for this view — …' to match /to stay within the render budget/
  // Mutation M14, no new attempt after a plan: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  // Mutation M23, a budget cut asked again only with hasHeadroom: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  // Mutation M26, overTileLimit tested before overBudget: AssertionError: past the share and the budget: read as the budget: expected [] to include 'sh_un1'
  it("a cut by the render budget reads as the render budget and is asked again after a later plan whose tiles fit", async () => {
    cap.vertices = 40;
    const oneTile = (ids: number[]) => {
      let given = false;
      return (): number[] => (given ? [] : ((given = true), ids));
    };
    const rig = await openRig();
    await rig.open({ look: [1], rowsFor: oneTile([101, 102, 103, 104, 105, 106]) });
    const first = rig.theAsk();
    rig.batch(first, [201, 202, 203, 204]);
    await settle();
    expect(rig.cancelled(), "the stream is cancelled").toContain(first);
    expect(rig.words()).toMatch(OVER_BUDGET);
    expect(rig.words()).toContain("Filling has finished for this view");
    expect(rig.canvas.getResidentCounts().totalResidentVertices, "setup: the total stays at the ceiling").toBe(40);
    await rig.move(FAR);
    await rig.drain();
    const second = rig.theAsk(2);
    expect(rig.words(), "the over-budget sentence is gone while the ask runs").not.toMatch(OVER_BUDGET);
    rig.batch(second, [201, 202, 203, 204]);
    rig.end(second, countedEnd(0n, false));
    await settle();
    expect(rig.words()).toMatch(COMPLETE);
    expect(rig.ids()).toEqual(expect.arrayContaining([201, 202, 203, 204]));

    cap.share = 8;
    const both = await freshRig();
    await both.open({ look: [1], rowsFor: oneTile([101, 102, 103, 104, 105, 106, 107, 108]) });
    const statement = both.theAsk();
    both.batch(statement, [201, 202, 203, 204]);
    await settle();
    expect(both.cancelled(), "past the share and the budget: read as the budget").toContain(statement);
    expect(both.words()).toMatch(OVER_BUDGET);
    await both.move(FAR);
    await both.drain();
    both.theAsk(2);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M13, a failure read as answered with 0: AssertionError: reads as a failed load: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view, b…' // Object.is [cut]
  // Mutation M14, no new attempt after a plan: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  it("a failed, a refused and a lost statement each read as a failed load and are asked again after the next plan", async () => {
    const failedThenAsked = async (rig: Awaited<ReturnType<typeof openRig>>): Promise<void> => {
      await settle();
      expect(rig.words(), "reads as a failed load").toBe(FAILED);
      await rig.move(FAR);
      await rig.drain();
      const second = rig.theAsk(2);
      expect(rig.words(), "gone while the new ask runs").not.toBe(FAILED);
      rig.end(second, countedEnd(0n, false));
      await settle();
      expect(rig.words()).toMatch(COMPLETE);
      expect(rig.events.filter((event) => event.kind === "candidate-over-budget"), "no over-budget status").toEqual([]);
    };
    const failed = await openRig();
    await failed.open();
    failed.end(failed.theAsk(), coded(2, "engine.wkb: a point cut short"));
    await failedThenAsked(failed);

    const refused = await freshRig();
    refused.refuseAsks.push(noLease());
    await refused.open();
    refused.theAsk();
    await failedThenAsked(refused);

    const lost = await freshRig();
    await lost.open();
    lost.end(lost.theAsk(), coded(3));
    await failedThenAsked(lost);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M15, engine.no_covering_bbox read as a failure: AssertionError: expected 'Filling has finished for this view, b…' to be 'Filling has finished for this view — …' // Object.is equality
  // Mutation M29, hasUsableCovering not read by the session: AssertionError: expected '(the status line shows nothing)' to be 'Filling has finished for this view — …' // Object.is equality
  it("a file with no usable box column ends on the sentence that some areas were not loaded, asks nothing when describe says so and asks once when only the refusal does", async () => {
    const rig = await openRig({ usable: false });
    rig.refuseTiles(refusal("engine.no_covering_bbox"));
    await rig.open();
    expect(rig.words()).toBe(NOT_LOADED);
    expect(rig.asks, "describe says no: nothing is asked").toHaveLength(0);
    await rig.move(FAR);
    await rig.drain();
    expect(rig.asks).toHaveLength(0);
    expect(rig.words()).toBe(NOT_LOADED);

    const guarded = await freshRig({ usable: true });
    guarded.refuseTiles(refusal("engine.no_covering_bbox"));
    guarded.refuseAsks.push(refusal("engine.no_covering_bbox"));
    await guarded.open();
    guarded.theAsk();
    expect(guarded.words()).toBe(NOT_LOADED);
    await guarded.move(FAR);
    await guarded.drain();
    expect(guarded.asks, "the refusal is not asked again").toHaveLength(1);
    expect(guarded.words()).toBe(NOT_LOADED);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M14, no new attempt after a plan: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  // Mutation M16, not cancelled in relinquishFill: AssertionError: expected [] to include 'sh_un1'
  it("a Cancel stops the unplaced rows and the next camera change asks again", async () => {
    const rig = await openRig();
    await rig.open();
    const first = rig.theAsk();
    act(() => void rig.session.relinquishFill());
    await settle();
    expect(rig.cancelled()).toContain(first);
    const stopped = rig.words();
    expect(stopped).toContain("Filling stopped");
    rig.batch(first, [9]);
    rig.end(first, countedEnd(5n, false));
    await settle();
    expect([rig.ids(), rig.words(), rig.asks.length], "a late batch and terminal change nothing, and nothing is asked before a plan").toEqual([[1, 2], stopped, 1]);
    await rig.move(FAR);
    await rig.drain();
    rig.end(rig.theAsk(2), countedEnd(0n, false));
    await settle();
    expect(rig.words()).toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M17, none of the stream, the generation and the attempt tested in the sink: AssertionError: expected [ 1, 2, 9 ] to deeply equal [ 1, 2 ]
  it("a new filter stops the running statement, drops its late batches and asks with the new filter", async () => {
    const rig = await openRig();
    await rig.open();
    const first = rig.theAsk();
    const look = await rig.reissue(F);
    expect(rig.cancelled()).toContain(first);
    rig.batch(first, [9]);
    expect(rig.ids(), "a late batch before the new look's is not drawn").toEqual([]);
    rig.batch(look, [1, 2]);
    rig.end(look);
    await rig.drain();
    await afterWait();
    await rig.drain();
    const second = rig.theAsk(2);
    expect(rig.asks[1].args[4]).toEqual(F);
    rig.batch(first, [9]);
    rig.end(first, countedEnd(5n, false));
    await settle();
    expect(rig.ids()).toEqual([1, 2]);
    rig.end(second, countedEnd(0n, false));
    await settle();
    expect(rig.words()).toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M18, the session-ended test removed from the sink: AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times
  it("the session ended through the unplaced rows ends once", async () => {
    const rig = await openRig();
    await rig.open();
    const statement = rig.theAsk();
    rig.end(statement, coded(2, "engine.source_changed: the file changed"));
    await settle();
    expect(rig.onSessionEnded).toHaveBeenCalledTimes(1);
    expect(rig.ids()).toEqual([]);
    rig.end(statement, coded(2, "engine.source_changed: the file changed"));
    await rig.move(FAR);
    expect(rig.onSessionEnded).toHaveBeenCalledTimes(1);
    expect(rig.asks).toHaveLength(1);

    const refused = await freshRig();
    refused.refuseAsks.push(refusal("engine.source_changed"));
    await refused.open();
    refused.theAsk();
    expect(refused.onSessionEnded).toHaveBeenCalledTimes(1);
    expect(refused.ids()).toEqual([]);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M14, no new attempt after a plan: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  // Mutation M19, lost not read: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  it("a repeated row is drawn once, and a row lost with its owner is asked for again and comes back", async () => {
    cap.vertices = 20;
    const rig = await openRig();
    await rig.open({ look: [9, 1] });
    const first = rig.theAsk();
    rig.batch(first, [9, 7]);
    rig.batch(first, [7]);
    rig.end(first, countedEnd(0n, false));
    await settle();
    expect(rig.ids()).toEqual([1, 7, 9]);
    expect(rig.canvas.getResidentCounts().totalResidentVertices, "each row once").toBe(12);
    expect(rig.words()).toMatch(COMPLETE);
    let given = false;
    await rig.move(FAR);
    await rig.drain(() => (given ? [] : ((given = true), [31, 32, 33])));
    await settle();
    expect(rig.ids(), "setup: the look was let go with its rows").not.toContain(9);
    const second = rig.theAsk(2);
    rig.batch(second, [9, 7]);
    rig.end(second, countedEnd(0n, false));
    await settle();
    expect(rig.ids(), "it comes back").toContain(9);
    expect(rig.words()).toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M22, the batch routed through ingestAndMaybeEstablishFrame with asking moved to the start of a generation: AssertionError: the frame is the look's rows' alone: expected { originX: -50.5, …(2) } to deeply equal { originX: -5.5, originY: -10.5, …(1) }
  it("the unplaced rows never move the grid frame", async () => {
    const rig = await openRig();
    const look = await rig.reissue();
    const far = [100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110];
    await settle();
    if (rig.asks.length > 0) rig.batch(rig.asks[0].stream, far);
    rig.batch(look, [1, 2]);
    rig.end(look);
    await rig.drain();
    const statement = rig.theAsk();
    rig.batch(statement, far);
    rig.end(statement, countedEnd(0n, false));
    await settle();
    expect(rig.session.manager.gridFrame, "the frame is the look's rows' alone").toEqual(deriveTileGridFrame(chooseFitTarget(box(0, 0, 11, 1))!, "metre"));
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M13, a failure read as answered with 0: AssertionError: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view, b…' // Object.is equality
  it("a plain completed end of the unplaced rows is a failure and not a count", async () => {
    const rig = await openRig();
    await rig.open();
    rig.end(rig.theAsk(), coded(0));
    await settle();
    expect(rig.words()).toBe(FAILED);
    await rig.move(FAR);
    await rig.drain();
    rig.theAsk(2);
    expect(rig.history.filter((text) => COMPLETE.test(text) || READ_PART.test(text))).toEqual([]);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M25, the attempt not compared after the mint: AssertionError: and no connection is made for it: expected 82 to be 81 // Object.is equality
  it("a Cancel while the ticket of the unplaced rows is minted starts no stream, and the next plan asks once", async () => {
    const rig = await openRig();
    rig.hold.next = true;
    await rig.open();
    const first = rig.theAsk();
    const attaches = dataPlaneAttachMock.mock.calls.length;
    act(() => void rig.session.relinquishFill());
    await act(async () => rig.hold.release());
    await settle();
    expect(rig.cancelled(), "the ticket is cancelled when it arrives").toContain(first);
    expect(rig.started()).not.toContain(first);
    expect(dataPlaneAttachMock.mock.calls.length, "and no connection is made for it").toBe(attaches);
    await rig.move(FAR);
    await rig.drain();
    rig.theAsk(2);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M24, no ask at the end of ingestAndMaybeEstablishFrame: AssertionError: the statement for the unplaced rows is asked for: expected +0 to be 1 // Object.is equality
  // Mutation M30, after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone: AssertionError: the over-budget sentence is gone while the ask runs: expected 'Showing 4 features — parts of this vi…' not to match /to stay within th [cut]
  it("the unplaced rows are asked for when the last tile of a plan is stopped at the render budget", async () => {
    cap.vertices = 16;
    /** The open with the first tile holding two rows; the last tile of the plan sends three, is cut and is cancelled by the session. */
    const cutLastTile = async (rig: Awaited<ReturnType<typeof openRig>>): Promise<string> => {
      const look = await rig.reissue();
      rig.batch(look, [1]);
      rig.end(look);
      let whole = "";
      for (let round = 0; round < 400; round++) {
        await settle();
        if (rig.session.manager.trackedTileCount === 1) break;
        const stream = rig.openTiles()[0];
        if (whole === "") rig.answer(stream, [101, 102]);
        else rig.answer(stream);
        if (whole === "") whole = rig.tiles.get(stream)!;
      }
      await settle();
      const last = rig.openTiles();
      expect(last, "setup: one tile is left").toHaveLength(1);
      expect(rig.asks, "not asked while it is tracked").toHaveLength(0);
      rig.batch(last[0], [111, 112, 113]);
      await settle();
      expect(rig.cancelled(), "setup: the session stops it").toContain(last[0]);
      return whole;
    };
    const first = await openRig();
    await cutLastTile(first);
    first.theAsk();

    const cut = await freshRig();
    const whole = await cutLastTile(cut);
    cut.batch(cut.theAsk(), [201]);
    await settle();
    expect(cut.words()).toMatch(OVER_BUDGET);
    await cut.move(cut.inside(whole));
    cut.theAsk(2);
    expect(cut.openTiles(), "setup: no tile is fetched").toEqual([]);
    expect(cut.words(), "the over-budget sentence is gone while the ask runs").not.toMatch(OVER_BUDGET);

    const running = await freshRig();
    cap.vertices = 40;
    await running.open();
    running.end(running.theAsk(), countedEnd(0n, false));
    const look = await running.reissue(F);
    running.batch(look, [1, 2]);
    await running.move(FAR);
    await running.drain();
    // One row's room: the cut rows then start at the one at x 10 to 11, inside the view the canvas shows, so the cut raises the flag.
    cap.vertices = 4;
    running.batch(look, [3, 4, 5]);
    await settle();
    expect(running.words(), "setup: the look's cut raises the flag").toMatch(OVER_BUDGET);
    await running.move(running.inside(running.cover(FAR)[0]));
    expect(running.openTiles(), "setup: no tile is fetched").toEqual([]);
    expect(running.asks, "not while the look runs").toHaveLength(1);
    running.end(look);
    await settle();
    running.theAsk(2);
    expect(running.words(), "gone once the look has ended and the statement runs").not.toMatch(OVER_BUDGET);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M33, beginIssue does not call the option: AssertionError: the statement's cancel stands before the first tile's ticket: expected 'ask 7:25' to be 'cancel sh_un1' // Object.is equality
  // Mutation M34, the statement cancelled when onCameraChange has returned, not before the first ticket: AssertionError: the statement's cancel stands before the first tile's ticket: expected 'ask 7:25' to be 'cancel sh_un1' // Object.is equality
  // Mutation M36, giving way taken for a Cancel by the user: nothing asked until the next plan: AssertionError: the statement for the unplaced rows is asked for: expected 1 to be 2 // Object.is equality
  // Mutation M38, the rows held are let go when the statement gives way: AssertionError: its rows are still drawn: expected [ 1, 2 ] to include 9
  // Mutation M39, the log line on giving way never written: AssertionError: expected +0 to be 1 // Object.is equality
  it("a plan that asks for a tile cancels the running statement first, and the statement is asked again once the tiles have ended", async () => {
    const cancelledText = "engine.cancelled: the stream was cancelled";
    const rig = await openRig();
    await rig.open();
    const first = rig.theAsk();
    rig.batch(first, [9]);
    const since = rig.calls.length;
    const sentences = rig.history.length;
    await rig.move(FAR);
    const after = rig.calls.slice(since);
    expect(after[0], "the statement's cancel stands before the first tile's ticket").toBe(`cancel ${first}`);
    expect(rig.cover(FAR).length, "setup: more than three tiles").toBeGreaterThan(3);
    expect(rig.ids(), "its rows are still drawn").toContain(9);
    rig.batch(first, [10]);
    rig.end(first, coded(2, cancelledText));
    await settle();
    expect(rig.ids(), "a late batch changes nothing").not.toContain(10);
    expect(rig.logged("candidate-unplaced-rows-gave-way")).toBe(1);
    for (let round = 0; round < 400 && rig.session.manager.trackedTileCount > 1; round++) {
      await settle();
      if (rig.session.manager.trackedTileCount > 1) rig.answer(rig.openTiles()[0]);
    }
    await settle();
    expect(rig.asks, "not before the last tile has ended").toHaveLength(1);
    act(() => rig.session.onViewportChanged(FAR));
    rig.answer(rig.openTiles()[0]);
    await settle();
    expect(rig.asks, "not while a camera change waits for its plan").toHaveLength(1);
    await afterWait();
    const second = rig.theAsk(2);
    rig.batch(first, [10]);
    rig.end(first, coded(2, cancelledText));
    await settle();
    expect(rig.history.slice(sentences).filter(atRest), "no sentence at rest before the second statement ends").toEqual([]);
    expect(rig.ids(), "held before the second statement brings any").toEqual([1, 2, 9]);
    rig.batch(second, [9]);
    rig.end(second, countedEnd(0n, false));
    await settle();
    expect(rig.ids(), "drawn once").toEqual([1, 2, 9]);
    expect(rig.canvas.getResidentCounts().totalResidentVertices).toBe(12);
    expect(rig.words()).toMatch(COMPLETE);
    expect(rig.logged("candidate-unplaced-rows-gave-way")).toBe(1);

    const minting = await freshRig();
    minting.hold.next = true;
    await minting.open();
    const held = minting.theAsk();
    await minting.move(FAR);
    await act(async () => minting.hold.release());
    await settle();
    expect(minting.cancelled(), "the ticket is cancelled when it arrives").toContain(held);
    expect(minting.started(), "and its stream never started").not.toContain(held);
    await minting.drain();
    minting.theAsk(2);

    cap.share = 8;
    const past = await freshRig();
    await past.open();
    const cut = past.theAsk();
    past.batch(cut, [51, 52, 53]);
    await past.move(FAR);
    expect(past.cancelled(), "past the share it gives way too").toContain(cut);
    await past.drain();
    const again = past.theAsk(2);
    past.batch(again, [51, 52, 53]);
    past.end(again, countedEnd(4n, false));
    await settle();
    expect(past.words().endsWith(`. ${MANY(4)} ${MORE}`), past.words()).toBe(true);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M35, the statement cancelled at the head of every plan: AssertionError: no tile asked and no cancel sent: expected [ 'cancel sh_un1', 'ask unplaced' ] to deeply equal []
  it("a plan that asks for no tile leaves the running statement alone", async () => {
    const rig = await openRig();
    await rig.open();
    const statement = rig.theAsk();
    const since = rig.calls.length;
    await rig.move(rig.inside(rig.cover(rig.planBoxes()[0])[0]));
    expect(rig.calls.slice(since), "no tile asked and no cancel sent").toEqual([]);
    rig.end(statement, countedEnd(2n, false));
    await settle();
    expect(rig.words().endsWith(`. ${MANY(2)}`), rig.words()).toBe(true);
    expect(rig.asks).toHaveLength(1);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M37, a tile the manager has dropped counted as whole (in onTileDropped): AssertionError: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // Object.is equality
  it("a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan", async () => {
    const rig = await openRig();
    await rig.open();
    rig.theAsk();
    const key = rig.cover(FAR)[0];
    const asked = (): number => rig.calls.filter((call) => call === `ask ${key}`).length;
    rig.tileRefusals.set(key, { error: noLease(), times: 2 });
    await rig.move(FAR);
    await rig.drain();
    rig.end(rig.theAsk(2), countedEnd(0n, false));
    await settle();
    expect(rig.words()).toBe(NOT_LOADED);
    await afterWait();
    expect(asked(), "nothing asks for it until the next plan").toBe(2);
    await rig.move(FAR);
    await rig.drain();
    await settle();
    expect(asked()).toBe(3);
    expect(rig.words()).toMatch(COMPLETE);

    const once = await freshRig();
    await once.open();
    once.theAsk();
    const served = once.cover(FAR)[0];
    once.tileRefusals.set(served, { error: noLease(), times: 1 });
    await once.move(FAR);
    await once.drain();
    once.end(once.theAsk(2), countedEnd(0n, false));
    await settle();
    expect(once.words(), "served at the second ask, with no further plan").toMatch(COMPLETE);
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation M40, the unplaced rows' key left in the sum that the over-budget latch compares: AssertionError: T is asked for a third time: expected 2 to be 3 // Object.is equality
  it("a cut tile in view is asked for again while the unplaced rows are held, and those rows stay", async () => {
    cap.vertices = 40;
    cap.share = 20;
    const [aRows, tRows, unplacedRows] = [[101, 102, 103, 104, 105, 106], [111, 112, 113, 114], [201, 202, 203, 204, 205]];
    const rig = await openRig();
    const look = await rig.reissue();
    rig.batch(look, [1]);
    rig.end(look);
    await settle();
    const planned = rig.cover(rig.planBoxes()[0]);
    const frame = rig.session.manager.gridFrame!;
    const cell = cellSizeForLevel(frame, rig.session.manager.activeLevel);
    const t = { row: Math.floor((0.5 - frame.originY) / cell), col: Math.floor((0.5 - frame.originX) / cell) };
    const [aKey, tKey, vKey] = [-2, 0, 2].map((step) => tileKeyToString({ row: t.row, col: t.col + step }));
    expect(planned, "setup: the first plan covers A, T and V").toEqual(expect.arrayContaining([aKey, tKey, vKey]));
    const queries = (key: string): number => rig.calls.filter((call) => call === `ask ${key}`).length;
    const streamOf = (key: string): string => rig.openTiles().find((stream) => rig.tiles.get(stream) === key)!;
    for (let round = 0; round < 400; round++) {
      await settle();
      const others = rig.openTiles().filter((stream) => ![aKey, tKey].includes(rig.tiles.get(stream)!));
      if (others.length === 0 && rig.session.manager.trackedTileCount === 2) break;
      for (const stream of others) rig.answer(stream);
    }
    rig.answer(streamOf(aKey), aRows);
    await settle();
    rig.batch(streamOf(tKey), tRows);
    await settle();
    const statement = rig.theAsk();
    const viewA = rig.inside(aKey);
    const viewT = rig.inside(tKey);
    await rig.move(rig.inside(vKey));
    expect(rig.openTiles(), "setup: no tile is asked for inside V").toEqual([]);
    rig.batch(statement, unplacedRows);
    rig.end(statement, countedEnd(0n, false));
    await settle();
    const held = (): void => expect(rig.ids(), "the five unplaced rows are held").toEqual(expect.arrayContaining(unplacedRows));
    held();
    expect(rig.ids(), "setup: A is let go").not.toContain(101);
    expect(rig.words()).toMatch(COMPLETE);
    await rig.move(box(viewA.xmin, viewA.ymin, viewT.xmax, viewT.ymax));
    await settle();
    rig.answer(streamOf(aKey), aRows);
    await settle();
    rig.batch(streamOf(tKey), tRows);
    await settle();
    held();
    expect(rig.words()).toMatch(OVER_BUDGET);
    await rig.move(viewT);
    held();
    expect(queries(tKey), "T is asked for a third time").toBe(3);
    rig.answer(streamOf(tKey), tRows);
    await settle();
    expect(rig.ids(), "its four rows are held").toEqual(expect.arrayContaining(tRows));
    held();
    expect(rig.asks, "one statement in all").toHaveLength(1);
    expect(rig.words()).toMatch(COMPLETE);
  });

  // RECORDED MUTATION for "T4": `issueUnplacedRows` logs `refusalDetailOf(err)` for a typed refusal and `String(err)` for any other. Expected failure: the marked word is in the line.
  it("a_refused_ask_for_the_unplaced_rows_leaves_its_code_and_no_text", async () => {
    const M = "qzMARKqz";
    const lines = () => logSessionEventMock.mock.calls.filter((c) => c[0] === "candidate-unplaced-rows-refused").map((c) => c[1]);
    const rig = await openRig();
    rig.refuseAsks.push(new SkpCallError({ code: "skp.filter_unknown_column", message: `${M} message`, fields: { column: M, detail: M } }));
    await rig.open();
    rig.theAsk();
    expect(lines()).toEqual(["skp.filter_unknown_column {}"]);

    const other = await freshRig();
    other.refuseAsks.push(new Error(`invalid argument ${M}`));
    await other.open();
    other.theAsk();
    expect(lines()).toEqual(["unknown {}"]);
  });
});

// `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md`, section 4.
describe("the status line during a move, with unplaced rows", () => {
  afterEach(() => {
    lookLimit.lowered = null;
  });
  // RECORDED MUTATION (M9): emitResidencyStatus sets completeSentenceStands only where it has no unplaced facts.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M9): AssertionError: the line goes before the wait ends: expected 'Filling has finished for this view. 2…' to be '(the status line shows nothing)'. Reverted after observing.
  it("move, C10: the complete sentence with counted rows goes too, in the call that reports a view beyond the plan", async () => {
    lookLimit.lowered = 2;
    const rig = await openRig();
    await rig.open();
    rig.end(rig.theAsk(), countedEnd(3n, false));
    await settle();
    expect(rig.words().replace(/\. \d+ features/, ". N features"), "setup: the form with counted rows stands").toBe(`${READING("N")} ${MANY(3)}`);
    expect(rig.canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY), "setup: the look reached its row limit").toBe(false);
    const sent = rig.events.length;
    act(() => rig.session.onViewportChanged(FAR));
    expect(rig.words(), "the line goes before the wait ends").toBe(NOTHING);
    expect(rig.events.slice(sent).map((e) => e.kind)).toEqual(["candidate-fill-progress"]);
  });
});

// `governance/forms/frontends/A-CLICK-THAT-FINDS-NOTHING-WHILE-THE-VIEW-FILLS-FULL-PREREGISTRATION.md`, section 4.
describe("whether a click's place is whole", () => {
  afterEach(() => {
    lookLimit.lowered = null;
  });
  type Rig = Awaited<ReturnType<typeof openRig>>;
  /** A tile that ended and is whole on the canvas. */
  const wholeTile = (rig: Rig): string => {
    const key = [...rig.tiles.values()].find((k) => rig.canvas.isTileCompleteInCandidateSet(k) && !rig.session.manager.isTileTracked(k));
    expect(key, "setup: a tile ended whole").toBeDefined();
    return key!;
  };
  const isWhole = (rig: Rig, key: string): boolean => rig.session.isPlaceWhole(rig.inside(key));
  const oneTile = (ids: number[]) => {
    let given = false;
    return (): number[] => (given ? [] : ((given = true), ids));
  };

  // RECORDED MUTATION P-5, each alone: cut-by-budget passes; failed passes; more not asked; unplacedRowLost not asked.
  // OBSERVED AT 15a5f3117b9430918b86890d1d401a8edbcf15e4: FAILED -- expected true to be false, at its own line: cut at the render budget; failed; more than their limit; a row lost. Put back.
  it("a place is not whole while the unplaced rows are cut, failed, over their limit or lost", async () => {
    lookLimit.lowered = 2; // the look reaches its limit, so only the tiles and the unplaced rows can answer
    cap.vertices = 40;
    const cut = await openRig();
    await cut.open({ rowsFor: oneTile([101, 102, 103, 104, 105, 106]) });
    cut.batch(cut.theAsk(), [201, 202, 203, 204]);
    await settle();
    expect(cut.words(), "setup: cut at the render budget").toMatch(OVER_BUDGET);
    expect.soft(isWhole(cut, wholeTile(cut)), "cut at the render budget").toBe(false);
    cap.vertices = null;
    const afterEnd = async (terminal: Terminal): Promise<boolean> => {
      const rig = await freshRig();
      await rig.open();
      rig.end(rig.theAsk(), terminal);
      await settle();
      return isWhole(rig, wholeTile(rig));
    };
    expect.soft(await afterEnd(coded(2, "engine.wkb: a point cut short")), "failed").toBe(false);
    expect.soft(await afterEnd(countedEnd(0n, true)), "more than their limit").toBe(false);
    cap.vertices = 20;
    const lost = await freshRig();
    await lost.open({ look: [9, 1] });
    const first = lost.theAsk();
    lost.batch(first, [9, 7]);
    lost.batch(first, [7]);
    lost.end(first, countedEnd(0n, false));
    await settle();
    expect(isWhole(lost, wholeTile(lost)), "setup: answered, the tile is whole").toBe(true);
    await lost.move(FAR);
    const [empty, full] = lost.openTiles();
    lost.answer(empty);
    lost.answer(full, [31, 32, 33]);
    await settle();
    expect(lost.ids(), "setup: a row of the answer went with its owner").not.toContain(9);
    expect(lost.canvas.isTileCompleteInCandidateSet(lost.tiles.get(empty)!), "setup: the empty tile is whole").toBe(true);
    expect.soft(isWhole(lost, lost.tiles.get(empty)!), "a row lost").toBe(false);
  });

  // RECORDED MUTATION P-10, each alone: (i) only tilesEndedShort, not the canvas; (ii) on the map, not complete; (iii) unavailable passes; (iv) no limit at lookDeliveredAll and markTileComplete.
  // OBSERVED AT 640d944d369ae51389d1f57e7d80823505c5af54: FAILED -- expected true to be false: (i) at no entry, marked partial and at its limit; (ii) at marked partial; (iii) at unavailable; (iv) at its limit. Put back.
  it("a place is not whole over a tile not on the map or marked partial, with the unplaced rows unavailable, or after a first look at its limit", async () => {
    const OFF = "0:200"; // a tile that no plan asks for
    /** The look fails after a batch, so it never counts; a move plans tiles, they end, and the unplaced rows are asked for. */
    const moved = async (rig: Rig): Promise<void> => {
      const look = await rig.reissue();
      rig.batch(look, [1, 2]);
      rig.end(look, coded(2, "engine.wkb: a point cut short"));
      await rig.drain();
      await rig.move(FAR);
      await rig.drain();
      expect(rig.asks.length, "setup: the unplaced rows are asked for").toBeGreaterThan(0);
    };
    const rig = await openRig();
    await moved(rig);
    rig.end(rig.asks.at(-1)!.stream, countedEnd(0n, false));
    await settle();
    const key = wholeTile(rig);
    expect(isWhole(rig, key), "setup: answered, the tile is whole").toBe(true);
    expect.soft(isWhole(rig, OFF), "a tile with no entry").toBe(false);
    act(() => rig.canvas.markTilePartial(key));
    expect.soft(isWhole(rig, key), "a tile marked partial").toBe(false);

    const unusable = await freshRig();
    unusable.refuseAsks.push(refusal("engine.no_covering_bbox"));
    await moved(unusable);
    expect.soft(isWhole(unusable, wholeTile(unusable)), "the unplaced rows unavailable").toBe(false);

    lookLimit.lowered = 2;
    const limited = await freshRig();
    await limited.open();
    await limited.drain();
    await limited.move(FAR);
    await limited.drain();
    limited.end(limited.asks.at(-1)!.stream, countedEnd(0n, false));
    await settle();
    expect(isWhole(limited, wholeTile(limited)), "setup: answered, the tile is whole").toBe(true);
    expect.soft(isWhole(limited, OFF), "a first look at its limit").toBe(false);
  });
});
