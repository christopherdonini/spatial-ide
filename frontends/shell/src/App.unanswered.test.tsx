// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT, section 9, A1 to A5: a reopen over a changed file through the REAL `App`. The SKP transport,
 * the baseline stream manager, the WebGL canvas, the publish commands and the notices panel (its text is a build-time file) are stand-ins.
 */

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  datasets: 0,
  replies: [] as (() => Promise<import("./skp/types").OpenProjectResponse>)[],
  /** Every `recordStep` the client received, in order. */
  steps: [] as { dataset: string; intent: import("./skp/types").StepIntent }[],
  /** When set, `recordStep` is refused. */
  refuseSteps: false,
  /** When true, each `recordStep` waits for its entry in `held` to be called. */
  holdSteps: false,
  held: [] as (() => void)[],
  /** The map requests, and the camera calls, in order. */
  requests: 0,
  /** When true, a map request is never answered. */
  holdRequests: false,
  cameraCalls: [] as string[],
  sessionEnded: null as null | ((event: import("./skp/types").DatasetSessionEnded) => void),
}));

vi.mock("./skp/client", () => {
  class SkpCallError extends Error {
    readonly skpError: import("./skp/types").SkpError;
    constructor(skpError: import("./skp/types").SkpError) {
      super(`${skpError.message} (${skpError.code})`);
      this.name = "SkpCallError";
      this.skpError = skpError;
    }
  }
  return {
    SkpCallError,
    openProject: async () => mocks.replies.shift()!(),
    describe: async (): Promise<import("./skp/types").DescribeResponse> => ({
      source: { path_display: "C:/data/parcels.parquet", geoparquet_version: "1.1.0" },
      crs: { identifier: "EPSG:2056", definition_json: null, source: "file", asserted_by: null, asserted_at: null, definition_provenance: null, axis_order: "easting,northing", axis_normalization: "none-performed", provenance: "crs:declared", axis_provenance: "axis:declared", display_convention: null, unit: "metre" },
      geometry: { column: "geometry", encoding: "geoarrow.polygon", declared_types: ["Polygon"], coordinate_layout: "interleaved-xy", frame: "authoritative-project-crs" },
      identity: { source: "file:id", uniqueness: "verified-at-open-full-file", verified_rows: "100000", max_value: "99999", js_exact: true, class: "native", session_statement: null },
      schema: [{ name: "id", arrow_type: "UInt64", nullable: false, projectable: false }, { name: "zone", arrow_type: "Utf8", nullable: true, projectable: true }, { name: "geometry", arrow_type: "Binary", nullable: false, projectable: false }],
      covering_bbox: true, row_count: { basis: "identity-uniqueness-scan-full-file", value: "100000" },
      extent: { basis: "not-established-at-open", value: null },
      license: { license: null, attribution: null, redistribution: null, declares_anything: false },
      sanity: { level: "none", reason: "the file declares its own CRS. Not checked" },
      coverage: { state: "watching", reason: null }, checks: { state: "full", components: [] }, session_end: null,
    }),
    closeDataset: async () => ({ cancelled_streams: 0 }),
    cancel: async () => ({ state: "requested" }),
    recordStep: async (dataset: string, intent: import("./skp/types").StepIntent): Promise<Record<string, never>> => {
      mocks.steps.push({ dataset, intent });
      if (mocks.holdSteps) await new Promise<void>((resolve) => mocks.held.push(resolve));
      if (mocks.refuseSteps) throw new SkpCallError({ code: "skp.session_history_stopped", message: "this session history takes no more steps", fields: {} });
      return {};
    },
    saveProject: async () => ({ project: "spatial://project/0000000000000000000000000000000a", history_mark: "written", project_relative: "carried" }),
  };
});

vi.mock("./skp/dialog", () => ({ pickProjectFolder: async () => "C:/projects/parcels", pickFile: async () => null }));

vi.mock("./diagnostics/log", () => ({ logSessionEvent: () => {} }));

vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async (handler: never) => ((mocks.sessionEnded = handler), () => {}) }));

vi.mock("./publish/client", async (original) => ({ ...(await original<object>()), publishSummary: () => new Promise(() => {}), subscribePublishProgress: () => () => {} }));

vi.mock("./notices/NoticesPanel", () => ({ default: () => null }));

vi.mock("./streaming/viewportStreamManager", () => {
  class MockViewportStreamManager {
    constructor(private readonly options: { onSessionEnded: (detail: string) => void }) {}
    requestViewport(): Promise<unknown> {
      mocks.requests += 1;
      return mocks.holdRequests ? new Promise(() => {}) : Promise.resolve({ kind: "issued", streamHandle: "st_1" });
    }
    notifySessionEnded = (detail: string) => this.options.onSessionEnded(detail);
    async cancelStream(): Promise<void> {}
    async stop(): Promise<void> {}
  }
  return { VIEWPORT_QUERY_MIN_INTERVAL_MS: 120, ViewportStreamManager: MockViewportStreamManager };
});

vi.mock("./canvas/WorkingCanvas", () => {
  const camera = (call: string) => () => (mocks.cameraCalls.push(call), true);
  const nothing = () => {};
  const no = () => false;
  const handle = {
    pushBatch: () => 0, clearStream: nothing, fitToBounds: camera("fitToBounds"), resetFitForNewGeneration: camera("resetFit"), applyView: camera("applyView"),
    getResidentCounts: () => ({ totalResidentVertices: 0, totalResidentFeatures: 0 }), armFirstPixelRenderHook: no, disarmFirstPixelRenderHook: () => true,
    pushTileBatch: () => ({ rowsAdmitted: 0, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: null, batchExtent: null }),
    clearTile: nothing, clearAllTiles: nothing, residentIdsStreamedUnder: () => new Set<bigint>(), isTileResidentInCandidateSet: no, isTileCompleteInCandidateSet: no,
    markTilePartial: nothing, markTileComplete: nothing, markTileResidentEmpty: nothing, establishTileGridContext: nothing, applyTileViewportContext: no,
    currentView: () => ({ centre: [2_600_050.5, 1_200_050.25], zoom: 7.5 }),
  };
  const MockWorkingCanvas = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, object>(function MockWorkingCanvas(_props, ref) {
    useImperativeHandle(ref, () => handle as unknown as import("./canvas/WorkingCanvas").WorkingCanvasHandle, []);
    return <div className="working-canvas-stub" />;
  });
  return { default: MockWorkingCanvas };
});

import App from "./App";
import { changedFileNotice } from "./project/reopenNotices";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { encodeHexF64 } from "./skp/codec";
import type { StepIntent } from "./skp/types";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// The three texts of section 4, written out: the tests do not take them from the code they test.
const L1 = "[P6 placeholder] It is not certain that this project's filter, its Colour by, or both were set for this data file. The app cannot tell whether numbers or codes in the file were given out anew. Check on the map that they still stand for the features you meant. If they do not, change or clear them.";
const BUTTON = "[P6 placeholder] Use what the map shows with this file";
const L2 = "[P6 placeholder] It is not certain that this project's Colour by was set for this data file. Check the colours on the map before you export.";

const CHECK = { observed: ["mtime" as const], admission: [] };
const FILTER = { predicate: "zone = 'civic'", dialect: "duckdb-expr/0" as const };
const MATCH = { column: "zone", cases: [{ when: "civic", then: "#ff0000" }], onNull: "#cccccc", onUnmatched: "#999999" };
const FILTER_STEP: StepIntent = { action: "filter.apply", params: { filter: FILTER } };
const MATCH_STEP: StepIntent = { action: "style.set", params: { property: "fillColor", value: { match: { column: "zone", cases: MATCH.cases, on_null: "#cccccc", on_unmatched: "#999999" } } } };

describe("App: a reopen over a changed file, through the real App", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    Object.assign(mocks, { datasets: 0, replies: [], steps: [], refuseSteps: false, holdSteps: false, held: [], requests: 0, holdRequests: false, cameraCalls: [], sessionEnded: null });
    setResidencyArm("baseline");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<App />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    window.__SPATIAL_E2E__ = undefined;
    __resetResidencyArmForTests();
  });

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const page = (): string => container.textContent ?? "";
  const times = (text: string): number => page().split(text).length - 1;
  const button = (): HTMLButtonElement | null => [...container.querySelectorAll("button")].find((b) => b.textContent === BUTTON) ?? null;
  const exportText = (): string => q(".publish-panel")?.textContent ?? "";
  const settle = () => act(async () => {
    for (let i = 0; i < 4; i += 1) await new Promise((resolve) => setTimeout(resolve, 0));
  });
  async function press(element: HTMLElement | null): Promise<void> {
    if (element === null) throw new Error("no element to press");
    await act(async () => element.click());
    await settle();
  }
  const click = (selector: string) => press(q(selector));
  /** Lets the oldest held `recordStep` answer. */
  async function release(): Promise<void> {
    await act(async () => mocks.held.shift()!());
    await settle();
  }
  function setValue(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    act(() => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  /** Reopens a project that saved `FILTER` and, unless told not, the Colour by, over a file whose time stamp differs; returns the open's dataset. */
  async function reopen(match = true): Promise<string> {
    mocks.datasets += 1;
    const hex = mocks.datasets.toString(16).padStart(32, "0");
    const style = { ...toStyleDocument({ ...DEFAULT_STYLE_STATE, fillMatch: match ? MATCH : null }) };
    mocks.replies.push(async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a", dataset: `ds_${hex}`, session: `sr_${hex}`,
        workspace: { filter: FILTER, clauses: [{ text: FILTER.predicate, enabled: true }], style, view: { centre: [encodeHexF64(2_600_000), encodeHexF64(1_200_000)], zoom: encodeHexF64(6) } },
        view: { state: "applies" }, check: CHECK, lineage: { folder_file: "absent", previous_file: null },
      },
    }));
    await click(".admission-open-project");
    return `ds_${hex}`;
  }

  // RECORDED MUTATION for A1: `ProblemsTab` does not pass `beside`. Expected failure: Problems holds the line about the data without L1.
  it("A1: the line stands with the line about the data in one element, once in the page, in the strip and then in Problems", async () => {
    await reopen();
    const strip = q(".reopen-notice")!;
    expect(strip.textContent).toContain(changedFileNotice(CHECK));
    expect(strip.textContent).toContain(L1);
    expect(times(L1)).toBe(1);
    await click(".save-project");
    const row = q("#activity-panel-problems .reopen-notice")!;
    expect(row.textContent).toContain(changedFileNotice(CHECK));
    expect(row.textContent).toContain(L1);
    expect(times(L1)).toBe(1);
  });

  // RECORDED MUTATION for A2: the button's handler ends both parts at the press. Expected failure: L1 is gone while the replies are held.
  it("A2: the press sends the filter and then the match, and the line goes after the replies, with no map request and no camera call", async () => {
    const dataset = await reopen();
    const before = { requests: mocks.requests, camera: mocks.cameraCalls.length };
    mocks.holdSteps = true;
    await press(button());
    expect(mocks.steps).toEqual([{ dataset, intent: FILTER_STEP }]);
    expect(times(L1), "while the first reply is held").toBe(1);
    await release();
    expect(mocks.steps).toEqual([{ dataset, intent: FILTER_STEP }, { dataset, intent: MATCH_STEP }]);
    expect(times(L1), "while the second reply is held").toBe(1);
    await release();
    expect(times(L1)).toBe(0);
    expect(button()).toBeNull();
    expect(q(".reopen-notice")!.textContent).toContain(changedFileNotice(CHECK));
    expect({ requests: mocks.requests, camera: mocks.cameraCalls.length }).toEqual(before);
  });

  // RECORDED MUTATION for A3: the queue's `send` ends the part in a `finally`. Expected failure: L1 is gone after the refusals.
  it("A3: a refused step leaves the line, and the record notice stands", async () => {
    await reopen();
    mocks.refuseSteps = true;
    await press(button());
    expect(mocks.steps).toHaveLength(2);
    expect(times(L1)).toBe(1);
    expect(q(".record-notice")).not.toBeNull();
  });

  // RECORDED MUTATIONS for A4, each alone, in `App.tsx`: (i) the filter counts as applied always; (ii) `sessionEnded` is not read.
  it("A4: no button for a filter that is not applied alone, the colours alone beside one, and none once the session has ended", async () => {
    mocks.holdRequests = true;
    await reopen(false);
    expect(times(L1)).toBe(1);
    expect(button(), "only a filter that is not applied").toBeNull();

    const dataset = await reopen();
    await press(button());
    expect(mocks.steps).toEqual([{ dataset, intent: MATCH_STEP }]);

    mocks.holdRequests = false;
    await reopen();
    expect(button()).not.toBeNull();
    const session = `sr_${mocks.datasets.toString(16).padStart(32, "0")}`;
    act(() => mocks.sessionEnded!({ session, reason: "observed-change" }));
    await settle();
    expect(times(L1), "the line stays").toBe(1);
    expect(button(), "the session has ended").toBeNull();
  });

  // RECORDED MUTATIONS for A5, each alone, in `App.tsx`: (i) `send` does not call `afterRecorded`; (ii) `coloursUnanswered` does not read the match in force.
  it("A5: Clear leaves the lines while the colours stand, a refused One colour leaves no export line, a written one ends both, and opacity ends nothing", async () => {
    await reopen();
    await click("#inspector-tab-style");
    await click(".style-disclosure");
    await click(".publish-disclosure");
    const range = q<HTMLInputElement>(".style-fill-opacity")!;
    setValue(range, "0.30");
    await act(async () => {
      range.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await settle();
    expect(mocks.steps, "one opacity step").toHaveLength(1);
    expect([times(L1), exportText().includes(L2)], "after an opacity change").toEqual([1, true]);
    await click(".filter-clear");
    expect([times(L1), exportText().includes(L2)], "after Clear").toEqual([1, true]);
    mocks.refuseSteps = true;
    await click(".style-one-colour");
    expect(exportText().includes(L2), "after a refused One colour").toBe(false);

    mocks.refuseSteps = false;
    await reopen();
    await click(".open-over-changes-go");
    await click(".style-disclosure");
    await click(".publish-disclosure");
    await click(".filter-clear");
    expect([times(L1), exportText().includes(L2)]).toEqual([1, true]);
    await click(".style-one-colour");
    expect([times(L1), exportText().includes(L2)], "after a written One colour").toEqual([0, false]);
    mocks.holdSteps = true;
    setValue(q<HTMLInputElement>(".filter-predicate")!, "zone = 'park'");
    await click(".filter-apply");
    expect(times(L1), "the filter part was ended by the Clear").toBe(0);
  });
});
