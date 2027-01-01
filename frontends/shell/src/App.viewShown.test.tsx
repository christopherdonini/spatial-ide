// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The status line reads the view shown (`governance/forms/frontends/THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md`, section 4.1): the REAL `App`, the REAL canvas (in a thin wrapper that keeps its props and its handle; deck's `Deck`
 * alone replaced) and the REAL candidate session. The client, data-plane and stream mocks are those of `App.colourRefill.test.tsx`; its Colour-by helpers are used as they are. The first look's row limit is 2 here: the open's look sends rows 1 and 2
 * (0..1 and 10..11, each 0..1) and reaches it. Every tile query ends clean with no row. The canvas is 400 by 300 until a test changes its size (deck's `onResize`). Each test reads `.residency-status` and counts the queries that carry an area.
 */

import { Field, FixedSizeList, Float64, List, Table, tableToIPC, Uint64, Utf8, vectorFromArray } from "apache-arrow";
import { act, forwardRef, useImperativeHandle } from "react";
import type { ForwardedRef } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PublishPanelHandle } from "./publish/PublishPanel";

type Event = { call: "viewportQuery"; stream: string; bbox: unknown; limit: unknown };
type Sink = { onBatch: (payload: Uint8Array, contiguous: boolean) => void; onTerminal: (terminal: { kind: string; detail: string }) => void };
const mocks = vi.hoisted(() => ({
  mintCounter: 0,
  streamCounter: 0,
  events: [] as Event[],
  sinks: new Map<string, Sink>(),
  canvas: { props: null as import("./canvas/WorkingCanvas").WorkingCanvasProps | null, handle: null as import("./canvas/WorkingCanvas").WorkingCanvasHandle | null },
  deck: { last: null as null | { props: Record<string, unknown> } },
}));

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
      mocks.deck.last = this;
    }
    setProps = (props: Record<string, unknown>): void => void Object.assign(this.props, props);
    pickObject = (): unknown => null;
    finalize = (): void => {};
  }
  return { ...actual, Deck: FakeDeck };
});

function describeFixture(): import("./skp/types").DescribeResponse {
  const field = (name: string, arrow_type: string, projectable: boolean) => ({ name, arrow_type, nullable: projectable, projectable });
  return {
    source: { path_display: "C:/data/parcels.parquet", geoparquet_version: "1.1.0" },
    crs: { identifier: "EPSG:2056", definition_json: null, source: "file", asserted_by: null, asserted_at: null, definition_provenance: null, axis_order: "easting,northing", axis_normalization: "none-performed", provenance: "crs:declared", axis_provenance: "axis:declared", display_convention: null, unit: "metre" },
    geometry: { column: "geometry", encoding: "geoarrow.polygon", declared_types: ["Polygon"], coordinate_layout: "interleaved-xy", frame: "authoritative-project-crs" },
    identity: { source: "file:id", uniqueness: "verified-at-open-full-file", verified_rows: "100000", max_value: "99999", js_exact: true, class: "native", session_statement: null },
    schema: [field("id", "UInt64", false), field("zone", "Utf8", true), field("name", "Utf8", true), field("area", "Float64", true), field("geometry", "Binary", false)],
    covering_bbox: true, row_count: { basis: "identity-uniqueness-scan-full-file", value: "100000" },
    extent: { basis: "not-established-at-open", value: null },
    license: { license: null, attribution: null, redistribution: null, declares_anything: false },
    sanity: { level: "none", reason: "the file declares its own CRS, so no format rule was applied and there is nothing assumed to check. Not checked" },
    coverage: { state: "watching", reason: null }, checks: { state: "full", components: [] }, session_end: null,
  };
}

vi.mock("./skp/client", async () => {
  const { answeringUnplaced } = (await import("./testUtils/unplacedAnswer"));
  class SkpCallError extends Error {}
  return {
    SkpCallError,
    openDataset: async (): Promise<import("./skp/types").OpenDatasetResponse> => {
      mocks.mintCounter += 1;
      const hex = mocks.mintCounter.toString(16).padStart(32, "0");
      return { dataset: `ds_${hex}`, session: `sr_${hex}` };
    },
    describe: async (): Promise<import("./skp/types").DescribeResponse> => describeFixture(),
    closeDataset: async (): Promise<import("./skp/types").CloseDatasetResponse> => ({ cancelled_streams: 0 }),
    cancel: async (): Promise<import("./skp/types").CancelResponse> => ({ state: "requested" }),
    viewportQuery: answeringUnplaced(async (_dataset: string, bbox: unknown, _bboxCrs: unknown, limit: unknown, ..._rest: unknown[]): Promise<import("./skp/types").ViewportQueryResponse> => {
      const stream = `st_t${++mocks.streamCounter}`;
      mocks.events.push({ call: "viewportQuery", stream, bbox, limit });
      return { stream, expires_in_ms: 30_000 };
    }),
    recordStep: async (): Promise<Record<string, never>> => ({}),
  };
});

vi.mock("./diagnostics/log", () => ({ logSessionEvent: () => {} }));
vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async () => () => {} }));
vi.mock("./streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] }) }));
vi.mock("./streaming/adapterWs", async () => ({
  startStream: (await import("./testUtils/unplacedAnswer")).answeringUnplacedStreams((opts: { ticketHandle: string; sink: Sink }) => {
    mocks.sinks.set(opts.ticketHandle, opts.sink);
    return { cancel: () => {}, stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } };
  }),
}));

vi.mock("./publish/PublishPanel", () => {
  const MockPublishPanel = forwardRef<PublishPanelHandle, object>(function MockPublishPanel(_props, ref) {
    useImperativeHandle(ref, () => ({ reveal: () => {} }), []);
    return null;
  });
  return { default: MockPublishPanel };
});

// The real canvas, in a wrapper that keeps its props and its handle.
vi.mock("./canvas/WorkingCanvas", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./canvas/WorkingCanvas")>();
  const Wrapper = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, import("./canvas/WorkingCanvas").WorkingCanvasProps>(function Wrapper(props, ref: ForwardedRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle>) {
    mocks.canvas.props = props;
    const keep = (handle: import("./canvas/WorkingCanvas").WorkingCanvasHandle | null): void => {
      mocks.canvas.handle = handle;
      if (typeof ref === "function") ref(handle);
      else if (ref !== null) ref.current = handle;
    };
    return <actual.default ref={keep} {...props} />;
  });
  return { ...actual, default: Wrapper };
});

// The first look's row limit, lowered for this file.
vi.mock("./canvas/tileGridConstants", async (importOriginal) => ({ ...(await importOriginal<typeof import("./canvas/tileGridConstants")>()), UNTILED_FIRST_LOOK_ROW_LIMIT: 2 }));

import App from "./App";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "./canvas/decodeBatch";
import { deriveTileGridFrame, tilesCoveringBbox } from "./canvas/tileGrid";
import { UNTILED_FIRST_LOOK_ROW_LIMIT } from "./canvas/tileGridConstants";
import type { AuthoritativeBbox } from "./canvas/viewportBbox";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { encodeDecU64 } from "./skp/codec";
import { attributeBatchIpc } from "./testUtils/attributeBatchIpc";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const COMPLETED = { kind: "Completed", detail: "" };
const COMPLETE = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
/** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, as shown. */
const NOT_LOADED = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them.";
const MOST_TILES_IN_A_PLAN = 160;
const flush = (): Promise<void> => act(async () => new Promise<void>((resolve) => setTimeout(resolve, 0)));
/** A full wait: the session's own debounce is 120 ms. */
const afterWait = (): Promise<void> => act(async () => new Promise<void>((resolve) => setTimeout(resolve, 250)));
const isLook = (event: Event): boolean => event.bbox === null && event.limit === encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT));
const isTile = (event: Event): boolean => event.bbox !== null;
/** The open's look sends these two rows (0..1 and 10..11, each 0..1): the frame is that of their extent, 22 wide, and a cell is 1.375. */
const LOOK_EXTENT: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 11, ymax: 1 };

const fsl = new FixedSizeList(2, new Field("xy", new Float64(), false));
const polygonType = new List(new Field("rings", new List(new Field("vertices", fsl, false)), false));
/** The engine's envelope shape with the open's projection (zone, name, area): rows 1 and 2, one ring of 4 vertices each. */
function lookIpc(): Uint8Array {
  const rings = [[0, 1], [10, 11]].map(([x0, x1]) => [[[x0, 0], [x1, 0], [x1, 1], [x0, 0]] as Array<[number, number]>]);
  const table = new Table({
    id: vectorFromArray([1n, 2n], new Uint64()), geometry: vectorFromArray(rings, polygonType),
    zone: vectorFromArray(["a", "b"], new Utf8()), name: vectorFromArray(["n-a", "n-b"], new Utf8()), area: vectorFromArray([1, 1], new Float64()),
  });
  table.schema.metadata.set("frame", EXPECTED_FRAME);
  table.schema.metadata.set("geometry_encoding", ENCODING_POLYGON);
  table.schema.metadata.set("attribute_columns", JSON.stringify(["zone", "name", "area"]));
  return tableToIPC(table, "stream");
}

describe("App: the status line reads the view shown, through the real App, canvas and session", () => {
  let container: HTMLDivElement;
  let root: Root;
  let size = { w: 400, h: 300 };
  const ended = new Set<string>();

  beforeEach(() => {
    Object.assign(mocks, { mintCounter: 0, streamCounter: 0, events: [] });
    mocks.sinks.clear();
    mocks.canvas.props = null;
    ended.clear();
    size = { w: 400, h: 300 };
    Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => size.w });
    Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => size.h });
    expect(setResidencyArm("candidate")).toEqual({ ok: true });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(<App />);
    });
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    window.__SPATIAL_E2E__ = undefined;
    __resetResidencyArmForTests();
  });

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const click = (element: Element | null) => act(() => (element as HTMLElement).click());
  const line = (): string => q(".residency-status")?.textContent ?? "(the status line shows nothing)";
  const tileRequests = (): number => mocks.events.filter(isTile).length;
  const shown = (): AuthoritativeBbox => mocks.canvas.handle!.shownViewportBbox!()!;
  const resize = (w: number, h: number): void => {
    size = { w, h };
    act(() => (mocks.deck.last!.props.onResize as () => void)());
  };

  async function open(path: string): Promise<void> {
    const hook = window.__SPATIAL_E2E__?.openPath;
    if (!hook) throw new Error("openPath E2E hook is not registered -- isInstrumentedBuild() must be true under vitest");
    await act(async () => {
      await hook(path);
    });
    await flush();
  }
  /** Chooses `column` in the Style tab's chooser and presses Apply (`App.colourRefill.test.tsx`'s helper). */
  async function colourBy(column: string): Promise<void> {
    click(q("#inspector-tab-style"));
    const select = q<HTMLSelectElement>(".style-colour-column")!;
    act(() => {
      select.value = column;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    click(q(".style-colour-apply"));
    await flush();
  }
  /** The newest look's stream: its batch (rows 1 and 2) fits the map, and `end` ends it. */
  const lookHandle = (): string => mocks.events.filter(isLook).at(-1)!.stream;
  const deliverLook = (handle: string): void => act(() => mocks.sinks.get(handle)!.onBatch(lookIpc(), true));
  const endLook = (handle: string): void => act(() => mocks.sinks.get(handle)!.onTerminal(COMPLETED));
  /** Every tile query that has been asked ends clean with no row, until none is outstanding. */
  async function endTiles(): Promise<void> {
    for (let round = 0; round < 300; round++) {
      await flush();
      const pending = mocks.events.filter(isTile).map((e) => e.stream).filter((h) => !ended.has(h));
      if (pending.length === 0) return;
      for (const handle of pending.filter((h) => mocks.sinks.has(h))) {
        ended.add(handle);
        act(() => mocks.sinks.get(handle)!.onTerminal(COMPLETED));
      }
    }
    throw new Error("setup: the tile queries did not end");
  }
  /** An open that settles: the look's batch fits, its end plans the fitted view, every tile ends; the line reads complete. */
  async function settledOpen(): Promise<void> {
    await open("C:/data/a.parquet");
    const look = lookHandle();
    deliverLook(look);
    endLook(look);
    await endTiles();
    expect(line(), "setup: the settled open reads complete").toMatch(COMPLETE);
  }
  /** Section 3's set-up: the frame is that of the look's extent; the shown box `view` needs a cell outside the cover of `planned`, and no plan asked for more than 160 tiles. */
  function expectOutsideCover(planned: AuthoritativeBbox, view: AuthoritativeBbox): void {
    const frame = deriveTileGridFrame(LOOK_EXTENT, "metre");
    const cover = new Set(tilesCoveringBbox(frame, "medium", planned).map((k) => `${k.row}:${k.col}`));
    expect(tilesCoveringBbox(frame, "medium", view).some((k) => !cover.has(`${k.row}:${k.col}`)), "setup: the larger view needs a cell outside the last plan's cover").toBe(true);
    expect(cover.size, "setup: a plan asks for at most 160 tiles").toBeLessThanOrEqual(MOST_TILES_IN_A_PLAN);
  }

  // RECORDED MUTATION (M4, this form, section 4.5): App's onViewShown does not tell the session.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M4): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, A1: in the app, a larger map after the automatic fit changes the complete sentence to the not-loaded one and asks for nothing", async () => {
    await settledOpen();
    const [planned, asked] = [shown(), tileRequests()];
    resize(800, 600);
    expectOutsideCover(planned, shown());
    expect(line(), "the larger map reads not loaded").toBe(NOT_LOADED);
    expect(tileRequests(), "no tile was asked for").toBe(asked);
  }, 120000);

  // RECORDED MUTATION (M4, this form, section 4.5): App's onViewShown does not tell the session.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M4): AssertionError: the wider map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // Ob … Reverted after observing.
  it("view shown, A2: in the app, a map that grows in width alone after the automatic fit does the same", async () => {
    await settledOpen();
    const [planned, asked] = [shown(), tileRequests()];
    resize(800, 300);
    expectOutsideCover(planned, shown());
    expect(line(), "the wider map reads not loaded").toBe(NOT_LOADED);
    expect(tileRequests(), "no tile was asked for").toBe(asked);
  }, 120000);

  // RECORDED MUTATION (M4, this form, section 4.5): App's onViewShown does not tell the session.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M4): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, A3: in the app, after a Colour-by refill that kept the camera, a larger map gives the not-loaded sentence", async () => {
    await settledOpen();
    act(() => mocks.canvas.props!.onAttributesNotHeld!()); // the not-held fact: the refill keeps the camera
    await colourBy("zone");
    const cases = attributeBatchIpc([1n, 2n], [{ name: "zone", kind: "utf8", values: ["park", "civic"] }, { name: "name", kind: "utf8", values: ["a", "b"] }, { name: "area", kind: "float64", values: [1, 1] }]);
    act(() => {
      mocks.sinks.get(`st_t${mocks.streamCounter}`)!.onBatch(cases.ipc, true); // the apply's one cases query
      mocks.sinks.get(`st_t${mocks.streamCounter}`)!.onTerminal(COMPLETED);
    });
    await flush();
    await flush();
    const looks = mocks.events.filter(isLook).length;
    expect(looks, "setup: the refill issued a second look").toBe(2);
    const look = lookHandle();
    const planned = shown();
    deliverLook(look);
    endLook(look);
    await endTiles();
    expect(shown(), "setup: the refill kept the camera").toEqual(planned);
    expect(line(), "setup: the refilled view reads complete").toMatch(COMPLETE);
    const asked = tileRequests();
    resize(800, 600);
    expectOutsideCover(planned, shown());
    expect(line(), "the larger map reads not loaded").toBe(NOT_LOADED);
    expect(tileRequests(), "no tile was asked for").toBe(asked);
  }, 120000);

  // RECORDED MUTATION (M5, this form, section 4.5): App's onViewportWithinLastQuery does not tell the session.
  // OBSERVED AT 710c099ec2d8a473f06464c8c0c5fb47d8b52091 (mutation M5): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.
  it("view shown, A4: in the app, a map made smaller and then larger inside an area reported but never planned gives the not-loaded sentence", async () => {
    await open("C:/data/a.parquet");
    const look = lookHandle();
    deliverLook(look); // the batch fits the map; the look still runs
    const larger = shown();
    const view = mocks.canvas.handle!.currentView!()!;
    const tick = (x: number, y: number): void =>
      act(() => {
        (mocks.deck.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target: [x, y, 0], zoom: view.zoom }, interactionState: { isDragging: true } });
      });
    tick(0, 0); // a pan, reported
    const [ox, oy] = mocks.canvas.handle!.currentView!()!.centre;
    tick((larger.xmin + larger.xmax) / 2 - ox, (larger.ymin + larger.ymax) / 2 - oy);
    await afterWait(); // the wait ends with no tile frame: nothing is planned
    expect(tileRequests(), "setup: nothing was planned").toBe(0);
    resize(200, 150); // inside the reported area
    const planned = shown();
    endLook(look); // its end plans the smaller view
    await endTiles();
    expect(line(), "setup: the smaller view reads complete").toMatch(COMPLETE);
    const asked = tileRequests();
    resize(400, 300); // inside the reported area again
    expectOutsideCover(planned, shown());
    expect(line(), "the larger map reads not loaded").toBe(NOT_LOADED);
    expect(tileRequests(), "no tile was asked for").toBe(asked);
  }, 120000);

  // RECORDED MUTATION (R2): the class is kept from the last settled status (App latches it at a `settled: "complete"` status and never takes it back).
  // OBSERVED AT 86209bc1a0b99fd6aae0459a04bfc90433016fe8: R2 fails: the plain look went with the sentence: expected true to be false. Reverted after observing.
  it("R2: in the app, the plain look stands with the whole-view sentence and is gone in the commit in which another sentence takes its place", async () => {
    await settledOpen();
    const item = q(".residency-status")!;
    expect(item.classList.contains("residency-status-plain"), "the whole-view sentence is plain").toBe(true);
    resize(800, 600);
    expect(line(), "setup: another sentence stands").toBe(NOT_LOADED);
    expect(q(".residency-status"), "the item still stands").toBe(item);
    expect(item.classList.contains("residency-status-plain"), "the plain look went with the sentence").toBe(false);
  }, 120000);

  // RECORDED MUTATION (M16, the empty map's form, Amendment 1): in App.tsx the class is taken from the last status that carries a `settled` reading.
  it("the plain look goes with a sentence that has no settled reading", async () => {
    await settledOpen();
    expect(q(".residency-status")!.classList.contains("residency-status-plain"), "the whole-view sentence is plain").toBe(true);
    const asked = tileRequests();
    act(() => (mocks.deck.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target: [20, 0, 0], zoom: mocks.canvas.handle!.currentView!()!.zoom }, interactionState: { isDragging: true } }));
    await afterWait();
    expect(tileRequests(), "setup: a fill runs").toBeGreaterThan(asked);
    click(q(".filter-cancel"));
    await flush();
    expect(line(), "setup: the fill was stopped").toMatch(/^Filling stopped/);
    expect(q(".residency-status")!.classList.contains("residency-status-plain"), "no plain look without a settled reading").toBe(false);
  }, 120000);

  // `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md`, section 4.
  // RECORDED MUTATION (M1): the session's onViewportChanged sends nothing.
  // OBSERVED AT 4442f9cfdf925e3a8947f3edfd451ff851169aa5 (mutation M1): AssertionError: the line is taken away before the wait ends: expected <div …(2)></div> to be null. Reverted after observing.
  it("move, C12: in the app, one drag tick beyond the plan takes the line and its plain look away before the wait ends", async () => {
    await settledOpen();
    expect(q(".residency-status")!.classList.contains("residency-status-plain"), "setup: the whole-view sentence is plain").toBe(true);
    const [planned, asked] = [shown(), tileRequests()];
    act(() => (mocks.deck.last!.props.onViewStateChange as (p: unknown) => void)({ viewState: { target: [20, 0, 0], zoom: mocks.canvas.handle!.currentView!()!.zoom }, interactionState: { isDragging: true } }));
    expectOutsideCover(planned, shown());
    expect(q(".residency-status"), "the line is taken away before the wait ends").toBeNull();
    expect(q(".residency-status-plain"), "and its plain look with it").toBeNull();
    expect(tileRequests(), "setup: the wait has not ended").toBe(asked);
  }, 120000);
});
