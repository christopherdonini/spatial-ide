// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A failed load says its cause (`governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md`, section 5; AB1 to AB4): the seam's end-to-end test from the real shape. The REAL `App`, the REAL candidate session
 * and tile manager, the real condition store, `ConditionView` and `ProblemsTab`, opened through the `openPath` hook. The harness is `App.streamFailure.test.tsx`'s (the SKP transport, the data plane with each stream's sink kept,
 * the baseline stream manager, the publish panel and the WebGL canvas are mocked), except that a tile's query is answered with a stream as a look's is. The terminals are the shapes the kernel sends:
 * `<code>: <message>`, whose message for a wkb refusal is `wkb: <detail>`. AB4's wrapper round `startCandidateArmSession` calls through to the real one and keeps its deps.
 */

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PublishPanelHandle } from "./publish/PublishPanel";
import type { AuthoritativeBbox } from "./canvas/viewportBbox";

type Sink = { onBatch: (payload: Uint8Array, contiguous: boolean) => void; onTerminal: (terminal: { kind: string; detail: string }) => void };

const mocks = vi.hoisted(() => ({
  mintCounter: 0,
  streamCounter: 0,
  queries: [] as unknown[][],
  /** A look's query (`bbox` null) with a filter whose predicate holds this text is refused with `engine.query`; `null` refuses none. */
  refuseFilterText: null as string | null,
  /** The deps of every candidate session the App started, in order (kept by the wrapper of `startCandidateArmSession`). */
  sessionDeps: [] as Array<{ onLoadFailed?: (refusal: { code: string; message: string; fields: Array<[string, string]> }) => void }>,
  sinks: new Map<string, { onBatch: (payload: Uint8Array, contiguous: boolean) => void; onTerminal: (terminal: { kind: string; detail: string }) => void }>(),
  canvas: { props: null as import("./canvas/WorkingCanvas").WorkingCanvasProps | null },
  grid: null as null | { frame: import("./canvas/tileGrid").TileGridFrame; level: import("./canvas/tileGridConstants").TileGridLevel },
  /** The `saveProject` calls the client stand-in received. */
  saves: 0,
}));

function workspaceFixture(): import("./skp/types").ProjectWorkspace {
  return {
    filter: null,
    clauses: [],
    style: { ...toStyleDocument(DEFAULT_STYLE_STATE) },
    view: { centre: [encodeHexF64(2_600_321.5), encodeHexF64(1_200_654.5)], zoom: encodeHexF64(6.5) },
  };
}

function describeFixture(): import("./skp/types").DescribeResponse {
  const field = (name: string, arrow_type: string, projectable: boolean) => ({ name, arrow_type, nullable: projectable, projectable });
  return {
    source: { path_display: "C:/data/parcels.parquet", geoparquet_version: "1.1.0" },
    crs: {
      identifier: "EPSG:2056", definition_json: null, source: "file", asserted_by: null, asserted_at: null,
      definition_provenance: null, axis_order: "easting,northing", axis_normalization: "none-performed",
      provenance: "crs:declared", axis_provenance: "axis:declared", display_convention: null, unit: "metre",
    },
    geometry: { column: "geometry", encoding: "geoarrow.polygon", declared_types: ["Polygon"], coordinate_layout: "interleaved-xy", frame: "authoritative-project-crs" },
    identity: {
      source: "file:id", uniqueness: "verified-at-open-full-file", verified_rows: "100000",
      max_value: "99999", js_exact: true, class: "native", session_statement: null,
    },
    schema: [field("id", "UInt64", false), field("zone", "Utf8", true), field("geometry", "Binary", false)],
    covering_bbox: true, row_count: { basis: "identity-uniqueness-scan-full-file", value: "100000" },
    extent: { basis: "not-established-at-open", value: null },
    license: { license: null, attribution: null, redistribution: null, declares_anything: false },
    sanity: { level: "none", reason: "the file declares its own CRS, so no format rule was applied and there is nothing assumed to check. Not checked" },
    coverage: { state: "watching", reason: null },
    checks: { state: "full", components: [] },
    session_end: null,
  };
}

vi.mock("./skp/client", () => {
  class SkpCallError extends Error {
    readonly skpError: import("./skp/types").SkpError;
    constructor(skpError: import("./skp/types").SkpError) {
      super(`${skpError.message} (${skpError.code})`);
      this.skpError = skpError;
    }
  }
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
    openProject: async (): Promise<import("./skp/types").OpenProjectResponse> => {
      mocks.mintCounter += 1;
      const hex = mocks.mintCounter.toString(16).padStart(32, "0");
      return {
        opened: {
          project: "spatial://project/0000000000000000000000000000000a", dataset: `ds_${hex}`, session: `sr_${hex}`, workspace: workspaceFixture(), view: { state: "applies" },
          check: { observed: [], admission: [] }, lineage: { folder_file: "absent", previous_file: null },
        },
      };
    },
    recordStep: async (): Promise<Record<string, never>> => ({}),
    saveProject: async (): Promise<import("./skp/types").SaveProjectResponse> => {
      mocks.saves += 1;
      return { project: "spatial://project/0000000000000000000000000000000a", history_mark: "written", project_relative: "carried" };
    },
    viewportQuery: (...args: unknown[]): Promise<import("./skp/types").ViewportQueryResponse> => {
      mocks.queries.push(args);
      const filter = args[4] as { predicate: string } | null;
      if (mocks.refuseFilterText !== null && filter !== null && filter.predicate.includes(mocks.refuseFilterText)) {
        return Promise.reject(new SkpCallError({ code: "engine.query", message: "the filter was refused for the test", fields: {} }));
      }
      return Promise.resolve({ stream: `st_t${++mocks.streamCounter}`, expires_in_ms: 30_000 }); // a look or a tile: the test ends the stream
    },
  };
});

vi.mock("./residency/candidateArmSession", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./residency/candidateArmSession")>();
  return {
    ...actual,
    startCandidateArmSession: (deps: Parameters<typeof actual.startCandidateArmSession>[0]) => {
      mocks.sessionDeps.push(deps as unknown as (typeof mocks.sessionDeps)[number]);
      return actual.startCandidateArmSession(deps);
    },
  };
});

vi.mock("./skp/events", () => ({
  listenDatasetSessionEnded: async () => () => {},
}));

vi.mock("./skp/dialog", () => ({
  pickProjectFolder: async (): Promise<string | null> => "C:/projects/parcels",
  pickFile: async (): Promise<string | null> => null,
}));

vi.mock("./streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] }) }));
vi.mock("./streaming/adapterWs", () => ({
  startStream: (opts: { ticketHandle: string; sink: Sink }) => {
    mocks.sinks.set(opts.ticketHandle, opts.sink);
    return { cancel: () => {}, stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } };
  },
}));

vi.mock("./streaming/viewportStreamManager", () => {
  class MockViewportStreamManager {
    requestViewport(): Promise<unknown> {
      return Promise.resolve({ kind: "issued", streamHandle: "st_1" });
    }
    async cancelStream(): Promise<void> {}
    async stop(): Promise<void> {}
  }
  return { VIEWPORT_QUERY_MIN_INTERVAL_MS: 120, ViewportStreamManager: MockViewportStreamManager };
});

vi.mock("./publish/PublishPanel", () => {
  const MockPublishPanel = forwardRef<PublishPanelHandle, object>(function MockPublishPanel(_props, ref) {
    useImperativeHandle(ref, () => ({ reveal: () => {} }), []);
    return null;
  });
  return { default: MockPublishPanel };
});

vi.mock("./canvas/WorkingCanvas", () => {
  const ANCHOR = { xmin: 2_600_000, ymin: 1_200_000, xmax: 2_601_000, ymax: 1_201_000 };
  const MockWorkingCanvas = forwardRef<
    import("./canvas/WorkingCanvas").WorkingCanvasHandle,
    import("./canvas/WorkingCanvas").WorkingCanvasProps
  >(function MockWorkingCanvas(props, ref) {
    mocks.canvas.props = props;
    useImperativeHandle(
      ref,
      () => ({
        pushBatch: () => 0,
        clearStream: () => {},
        fitToBounds: () => true,
        resetFitForNewGeneration: () => {},
        getResidentCounts: () => ({ totalResidentVertices: 30, totalResidentFeatures: 3 }),
        armFirstPixelRenderHook: () => false,
        disarmFirstPixelRenderHook: () => true,
        pushTileBatch: () => ({ rowsAdmitted: 1, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: ANCHOR, batchExtent: ANCHOR }),
        clearTile: () => {},
        clearAllTiles: () => {},
        residentIdsStreamedUnder: () => new Set<bigint>(),
        isTileResidentInCandidateSet: () => false,
        isTileCompleteInCandidateSet: () => false,
        markTilePartial: () => {},
        markTileComplete: () => {},
        markTileResidentEmpty: () => {},
        establishTileGridContext: (frame, level) => {
          mocks.grid = { frame, level };
        },
        applyTileViewportContext: () => true,
        currentView: () => ({ centre: [2_600_050.5, 1_200_050.25], zoom: 7.5 }),
        applyView: () => {},
      }),
      []
    );
    return <div className="working-canvas-stub" data-dataset={props.dataset} />;
  });
  return { default: MockWorkingCanvas };
});
import App from "./App";
import { tileBbox } from "./canvas/tileGrid";
import { __resetResidencyArmForTests } from "./residency/residencyArm";
import { encodeHexF64 } from "./skp/codec";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The advisor's fenced words, ADV-2026-12-24-53 item 2, as the form's section 4 gives them (the curved apostrophe is U+2019). */
const LF1 = "A load of the map\u2019s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.";
const LF2 = "A load of the map\u2019s data stopped. The app could not tell whether trying again would help.";
/** W1, the human's line, as in `App.streamFailure.test.tsx`: the status line of a failed first look of a file opened directly. */
const W1 = "The map couldn\u2019t load data from this file. Reopen the file to try again.";
const WKB_MESSAGE = "wkb: truncated: wanted 16 bytes at 5";
const WKB = { kind: "ProducerFailed", detail: `engine.wkb: ${WKB_MESSAGE}` };
const NO_CODE = { kind: "TransportFailed", detail: "the socket closed before an end frame" };
const LF1_REPORT = `${LF1}engine.wkb${WKB_MESSAGE}Dismiss`;

const wait = (ms: number): Promise<void> => act(async () => new Promise<void>((resolve) => setTimeout(resolve, ms)));
const flush = (): Promise<void> => wait(0);

describe("App: a failed load says its cause (AB1 to AB4)", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    mocks.mintCounter = 0;
    mocks.streamCounter = 0;
    mocks.queries = [];
    mocks.sinks.clear();
    mocks.canvas.props = null;
    mocks.grid = null;
    mocks.saves = 0;
    mocks.refuseFilterText = null;
    mocks.sessionDeps = [];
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

  const q = <E extends HTMLElement = HTMLElement>(selector: string): E | null => container.querySelector<E>(selector);
  const qa = (selector: string): HTMLElement[] => [...container.querySelectorAll<HTMLElement>(selector)];
  const click = (element: Element | null) => act(() => (element as HTMLElement).click());
  const sinkOf = (handle: string): Sink => {
    const sink = mocks.sinks.get(handle);
    if (!sink) throw new Error(`no stream started for ${handle}`);
    return sink;
  };
  /** The stream the newest query got. */
  const newest = (): string => `st_t${mocks.streamCounter}`;
  /** The texts of the strip's elements that are a failed-load report: the lead, the code, the message, then the button's text. */
  const reports = (): string[] => qa(".attention-strip .canvas-refusal").map((el) => el.textContent ?? "").filter((text) => text.startsWith("A load of the map"));
  const problemRows = (): HTMLElement[] => qa("#activity-panel-problems .problem-row");
  function setValue(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    act(() => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  async function open(path: string): Promise<void> {
    const hook = window.__SPATIAL_E2E__?.openPath;
    if (!hook) throw new Error("openPath E2E hook is not registered -- isInstrumentedBuild() must be true under vitest");
    await act(async () => {
      await hook(path);
    });
    await flush();
  }
  /** The open's first look delivers a row and ends clean: the grid frame is set. */
  async function lookCompletes(handle: string): Promise<void> {
    act(() => {
      sinkOf(handle).onBatch(new Uint8Array([1]), true);
      sinkOf(handle).onTerminal({ kind: "Completed", detail: "" });
    });
    await flush();
    expect(mocks.grid, "setup: the look's end froze the grid frame").not.toBeNull();
  }
  /** A pan to the inner half of tile 0:`col`, then past the session's debounce; the tile's stream is `newest()`. */
  async function panTo(col: number): Promise<void> {
    const cell: AuthoritativeBbox = tileBbox(mocks.grid!.frame, mocks.grid!.level, { row: 0, col });
    const qx = (cell.xmax - cell.xmin) / 4;
    const qy = (cell.ymax - cell.ymin) / 4;
    act(() => mocks.canvas.props!.onViewportChanged({ xmin: cell.xmin + qx, ymin: cell.ymin + qy, xmax: cell.xmax - qx, ymax: cell.ymax - qy }));
    await wait(200);
  }

  // RECORDED MUTATION for AB1: in `loadFailureLead` (loadFailure.ts) pass LF-2 for every code. Expected failure: the strip's text begins with LF-2, where LF-1 is expected.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): AB1, AB2, AB3 and LF-U1 (both) fail: expected 'A load of the map’s data stopped. The…' to be 'A load of the map’s data stopped, bec…' // Object.is equality (LF-U1). Reverted after observing.
  it("AB1: a look fails with engine.wkb: the strip shows LF-1, the code and the message, the status line is today's, and Problems lists one row", async () => {
    await open("C:/data/a.parquet");
    act(() => sinkOf("st_t1").onTerminal(WKB));
    await flush();

    expect(reports()).toEqual([LF1_REPORT]);
    expect(q(".residency-status")?.textContent, "the status line is byte for byte today's").toBe(W1);
    expect(qa(".attention-strip .canvas-refusal")[0].getAttribute("role")).toBe("alert");
    click(q("#activity-tab-problems"));
    expect(problemRows(), "Problems lists one row (the top condition's row points to the strip, as for every report)").toHaveLength(1);
  });

  // RECORDED MUTATION for AB2: in `candidateArmSession.ts` tell every failure the tiles report, without the session's set of told codes. Expected failure: after Dismiss the second tile's failure shows the report again.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LB4 and AB2 fail: expected [ Array(1) ] to deeply equal []. Reverted after observing.
  it("AB2: Dismiss, then another tile fails with that code: the strip stays empty", async () => {
    await open("C:/data/a.parquet");
    await lookCompletes("st_t1");
    await panTo(0);
    act(() => sinkOf(newest()).onTerminal(WKB));
    await flush();
    expect(reports(), "setup: the tile's failure is told").toEqual([LF1_REPORT]);
    click(q(".attention-strip .canvas-refusal button"));
    expect(reports(), "setup: Dismiss took it away").toEqual([]);

    const before = mocks.streamCounter;
    await panTo(3);
    expect(mocks.streamCounter, "setup: the pan asked for another tile").toBeGreaterThan(before);
    act(() => sinkOf(newest()).onTerminal(WKB));
    await flush();
    expect(reports()).toEqual([]);
    click(q("#activity-tab-problems"));
    expect(problemRows(), "nor does Problems hold it").toHaveLength(0);
  });

  // RECORDED MUTATION for AB3: in `App.tsx` do not send `ownerClear` at `query-issued`. Expected failure: the report stands after the Apply.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): AB3 fails alone, the condition written `event.kind === "never-issued"`: the Apply took the report away before the new outcome: expected [ Array(1) ] to deeply equal []. Reverted after observing.
  it("AB3: an Apply takes the report away before the new outcome; a refused Apply too, and the earlier filter's look failing again shows it once; a failure with no code shows LF-2", async () => {
    await open("C:/data/a.parquet");
    act(() => sinkOf("st_t1").onTerminal(WKB));
    await flush();
    expect(reports(), "setup: the open's look failed").toEqual([LF1_REPORT]);

    setValue(q<HTMLInputElement>(".filter-predicate")!, "zone = 'residential'");
    click(q(".filter-apply"));
    await flush();
    expect(reports(), "the Apply took the report away before the new outcome").toEqual([]);
    act(() => sinkOf(newest()).onTerminal(WKB));
    await flush();
    expect(reports(), "the Apply's look failed too: told once").toEqual([LF1_REPORT]);

    mocks.refuseFilterText = "boom";
    setValue(q<HTMLInputElement>(".filter-predicate")!, "zone = 'boom'");
    click(q(".filter-apply"));
    await wait(400);
    expect(reports(), "a refused Apply took it away too").toEqual([]);
    expect((mocks.queries.at(-1)![4] as { predicate: string }).predicate, "setup: the earlier filter's look was asked for").toBe("zone = 'residential'");
    act(() => sinkOf(newest()).onTerminal(WKB));
    await flush();
    expect(reports(), "the earlier filter's look failed again: told once").toEqual([LF1_REPORT]);

    click(q(".filter-clear"));
    await flush();
    expect(reports(), "a Clear took it away").toEqual([]);
    act(() => sinkOf(newest()).onTerminal(NO_CODE));
    await flush();
    expect(reports()).toEqual([`${LF2}stream-failed${NO_CODE.detail}Dismiss`]);
  });

  // RECORDED MUTATION for AB4: in `App.tsx` take the generation of the raise from the ref of the open now shown (`admittedDatasetRef.current`), not the open that made the session. Expected failure: the first open's late call shows the report.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): AB4 fails alone: expected [ Array(1) ] to deeply equal []. Reverted after observing.
  it("AB4: the first open's own onLoadFailed, called after a second open was admitted: nothing shows", async () => {
    await open("C:/data/a.parquet");
    const first = mocks.sessionDeps[mocks.sessionDeps.length - 1];
    expect(first, "setup: the first open's session was started with its deps").toBeDefined();
    await open("C:/data/b.parquet");
    expect(mocks.sessionDeps.length, "setup: the second open started a session of its own").toBeGreaterThan(mocks.sessionDeps.indexOf(first) + 1);
    // Direct: the first session has stopped by now and tells nothing itself.
    act(() => first.onLoadFailed?.({ code: "engine.wkb", message: WKB_MESSAGE, fields: [] }));
    await flush();

    expect(reports()).toEqual([]);
    click(q("#activity-tab-problems"));
    expect(problemRows()).toHaveLength(0);
  });
});
