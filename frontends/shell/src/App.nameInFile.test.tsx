// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * W2 to W6 and W8 to W10 of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` section 4: the six places that show a column's own name in the file beside the name the app reads it under, through the REAL `App`. The harness is
 * `App.colour.test.tsx`'s (the SKP transport, the baseline stream manager, the WebGL canvas and the export panel are the stand-ins), with the transport's `describe` answering what the test sets, its `openDataset` keeping the identity it was sent
 * and refusing when the test queues a refusal. The describe answer of W2 to W6 and W9 is the wire fixture of a file whose columns are read under other names, `v0-describe-response-renamed-columns.json`, the bytes the Rust host is held to in
 * `kernel/tests/name_in_file_skp.rs`. The Feature tab, the table source, `decodeBatch`, `readRow` and the identity form are the real ones (I5), and the batches are the helper's IPC.
 * The words are the advisor's (ADV-2026-12-23-07 item 2), copied below by a script and not typed. W8's reference strings are the markup of the six places and of the line on fields not shown as the shell drew them at stage A's head, before the first change to the shell;
 * a script copied them.
 */

import { readFileSync } from "node:fs";

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ExportRunReport, PublishPanelHandle, PublishPanelProps } from "./publish/PublishPanel";

const mocks = vi.hoisted(() => ({
  mintCounter: 0,
  streamCounter: 0,
  queries: [] as unknown[][],
  recorded: [] as { dataset: string; intent: unknown }[],
  /** What each `openDataset` was sent: the path and the identity declaration. */
  opened: [] as { path: string; identity: unknown }[],
  /** What the next `openDataset` refuses with, in order. */
  refusals: [] as import("./skp/types").SkpError[],
  /** What `describe` answers. */
  describe: (() => { throw new Error("the test sets what describe answers"); }) as () => import("./skp/types").DescribeResponse,
  sinks: new Map<string, { onBatch: (payload: Uint8Array, contiguous: boolean) => void; onTerminal: (terminal: { kind: string; detail: string }) => void }>(),
  exportRunning: null as null | ((run: ExportRunReport) => void),
  canvas: { props: null as import("./canvas/WorkingCanvas").WorkingCanvasProps | null },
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
    openDataset: async (path: string, _cancelKey: string, _crsAssertion: unknown, identity: unknown): Promise<import("./skp/types").OpenDatasetResponse> => {
      mocks.opened.push({ path, identity });
      const refusal = mocks.refusals.shift();
      if (refusal !== undefined) throw new SkpCallError(refusal);
      mocks.mintCounter += 1;
      const hex = mocks.mintCounter.toString(16).padStart(32, "0");
      return { dataset: `ds_${hex}`, session: `sr_${hex}` };
    },
    describe: async (): Promise<import("./skp/types").DescribeResponse> => mocks.describe(),
    closeDataset: async (): Promise<import("./skp/types").CloseDatasetResponse> => ({ cancelled_streams: 0 }),
    cancel: async (): Promise<import("./skp/types").CancelResponse> => ({ state: "requested" }),
    viewportQuery: async (...args: unknown[]): Promise<import("./skp/types").ViewportQueryResponse> => {
      mocks.queries.push(args);
      return { stream: `st_t${++mocks.streamCounter}`, expires_in_ms: 30_000 };
    },
    recordStep: async (dataset: string, intent: unknown): Promise<Record<string, never>> => {
      mocks.recorded.push({ dataset, intent });
      return {};
    },
  };
});

vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async () => () => {} }));
vi.mock("./streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] }) }));
vi.mock("./streaming/adapterWs", () => ({
  startStream: (opts: { ticketHandle: string; sink: { onBatch: (payload: Uint8Array, contiguous: boolean) => void; onTerminal: (terminal: { kind: string; detail: string }) => void } }) => {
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
  const MockPublishPanel = forwardRef<PublishPanelHandle, Pick<PublishPanelProps, "onExportRunning">>(function MockPublishPanel(props, ref) {
    mocks.exportRunning = props.onExportRunning;
    useImperativeHandle(ref, () => ({ reveal: () => {} }), []);
    return null;
  });
  return { default: MockPublishPanel };
});

vi.mock("./canvas/WorkingCanvas", () => {
  const MockWorkingCanvas = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, import("./canvas/WorkingCanvas").WorkingCanvasProps>(function MockWorkingCanvas(props, ref) {
    mocks.canvas.props = props;
    useImperativeHandle(
      ref,
      () => ({
        pushBatch: () => 0,
        clearStream: () => {},
        fitToBounds: () => true,
        resetFitForNewGeneration: () => {},
        getResidentCounts: () => ({ totalResidentVertices: 0, totalResidentFeatures: 0 }),
        armFirstPixelRenderHook: () => false,
        disarmFirstPixelRenderHook: () => true,
        pushTileBatch: () => ({ rowsAdmitted: 0, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: null, batchExtent: null }),
        clearTile: () => {},
        clearAllTiles: () => {},
        residentIdsStreamedUnder: () => new Set<bigint>(),
        isTileResidentInCandidateSet: () => false,
        isTileCompleteInCandidateSet: () => false,
        markTilePartial: () => {},
        markTileComplete: () => {},
        markTileResidentEmpty: () => {},
        establishTileGridContext: () => {},
        applyTileViewportContext: () => false,
      }),
      []
    );
    return <div className="working-canvas-stub" data-dataset={props.dataset} />;
  });
  return { default: MockWorkingCanvas };
});

import App from "./App";
import { resolveClickPick } from "./canvas/clickPick";
import { decodeBatch } from "./canvas/decodeBatch";
import { resolvePick } from "./canvas/pick";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import type { DescribeResponse, SkpError } from "./skp/types";
import { attributeBatchIpc } from "./testUtils/attributeBatchIpc";
import type { AttributeColumn } from "./testUtils/attributeBatchIpc";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// BEGIN RULED WORDS (byte-copied by a script from the fence of ADV-2026-12-23-07 item 2: 257 bytes, sha256 6153f0f7a77f5892df4ab4a4e60ee6965411da89536c4abf781fc9ae325ff8c8) USE S1 S2
const S1 = ["(in the file: `", "`)"] as const;
const S2 = "(its name in the file is empty)";
// END RULED WORDS

// BEGIN W8 REFERENCE (byte-copied by a script from the 22 files of stage A recorded in w8-sums.txt, 2229 bytes, sha256 8eae536ea7bec367b926961536fe385e73ae91b0f5526c02f960a8e49e2124ea)
const REFERENCE: Record<string, { selector: string | null; markup: string }> = {
  "fixture-1-feature-tab-attributes": { selector: ".feature-attributes", markup: "<section class=\"feature-attributes\" aria-label=\"Attributes\"><p class=\"feature-attributes-none\">No attribute fields are shown for this dataset.</p></section>" },
  "fixture-2-feature-tab-unprojected": { selector: ".feature-attributes-unprojected", markup: "(absent)" },
  "fixture-3-table-heads": { selector: ".table-grid-head", markup: "<div role=\"row\" aria-rowindex=\"1\" class=\"table-grid-row table-grid-head\" style=\"grid-template-columns: repeat(1, 10rem); width: 10rem;\"><div role=\"columnheader\" aria-colindex=\"1\" class=\"table-grid-cell\">id</div></div>" },
  "fixture-3-table-stream-handle": { selector: null, markup: "st_t1" },
  "fixture-3-table-tab": { selector: ".table-tab", markup: "<div class=\"table-tab\"><div class=\"table-head\"><h3 class=\"table-heading\">features</h3><label class=\"table-scope\">[P6 placeholder] Scope <select><option value=\"filtered\">Filtered</option><option value=\"selected\">Selected</option><option value=\"selected-ignoring-filter\">Selected, ignoring filter</option></select></label></div><p class=\"table-line\" role=\"status\">[P6 placeholder] Showing all 2 features.</p><div role=\"grid\" aria-label=\"[P6 placeholder] features\" aria-rowcount=\"3\" aria-colcount=\"1\" class=\"table-grid\"><div role=\"row\" aria-rowindex=\"1\" class=\"table-grid-row table-grid-head\" style=\"grid-template-columns: repeat(1, 10rem); width: 10rem;\"><div role=\"columnheader\" aria-colindex=\"1\" class=\"table-grid-cell\">id</div></div><div role=\"rowgroup\" class=\"table-grid-body\" style=\"height: 48px; width: 10rem;\"><div role=\"row\" aria-rowindex=\"2\" class=\"table-grid-row\" style=\"top: 0px; height: 24px; grid-template-columns: repeat(1, 10rem); width: 10rem;\"><div role=\"gridcell\" aria-colindex=\"1\" data-cell=\"0:0\" tabindex=\"0\" class=\"table-grid-cell\">1</div></div><div role=\"row\" aria-rowindex=\"3\" class=\"table-grid-row\" style=\"top: 24px; height: 24px; grid-template-columns: repeat(1, 10rem); width: 10rem;\"><div role=\"gridcell\" aria-colindex=\"1\" data-cell=\"1:0\" tabindex=\"-1\" class=\"table-grid-cell\">2</div></div></div></div></div>" },
  "fixture-4-command-bar-at-list": { selector: ".command-list", markup: "<ul id=\"command-list\" class=\"command-list\" role=\"listbox\" style=\"left: 0px; max-height: 320px;\"><li id=\"command-list-option-0\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">id</span><span class=\"command-field-type\">UInt64</span></li></ul>" },
  "fixture-5-style-colour-by-section": { selector: ".style-colour-by", markup: "<div class=\"style-colour-by\"><label>[P6 placeholder] Colour by<select class=\"style-colour-column\"><option value=\"\">[P6 placeholder] Choose a column</option></select></label><button type=\"button\" class=\"style-colour-apply\" disabled=\"\">[P6 placeholder] Apply</button><button type=\"button\" class=\"style-one-colour\" disabled=\"\">[P6 placeholder] One colour</button><p class=\"style-colour-line\" role=\"status\">[P6 placeholder] No column of this file can colour the map.</p></div>" },
  "fixture-5-style-colour-by-select": { selector: ".style-colour-column", markup: "<select class=\"style-colour-column\"><option value=\"\">[P6 placeholder] Choose a column</option></select>" },
  "fixture-6-identity-candidate-list": { selector: ".identity-declaration-candidate-list", markup: "<fieldset class=\"identity-declaration-candidate-list\"><legend>Integer columns, schema order, unranked</legend><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">id</label><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">zone</label></fieldset>" },
  "fixture-6-identity-form": { selector: ".admission-declare-identity", markup: "<details class=\"admission-declare-identity\" open=\"\"><summary>Declare an identity column…</summary><p class=\"admission-declare-identity-first-line\">Declaring opens this file again with the column you choose. The filter and the selection are cleared and Colour by ends; the rest of the style is kept. If the column is refused, the file stays open as it is now.</p><form class=\"identity-declaration-form\"><p class=\"identity-declaration-cost-notice\">Declaring an integer column checks it across the whole file for uniqueness when the file is opened. A column whose values repeat, or that holds a negative value, is refused only after that scan, so a retry is not free. The declaration lasts while the file is open; a project saved afterwards records it, and opening that project checks the column again.</p><fieldset class=\"identity-declaration-candidate-list\"><legend>Integer columns, schema order, unranked</legend><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">id</label><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">zone</label></fieldset><fieldset><legend>Or type a column name</legend><p class=\"identity-declaration-free-text-hint\">A column not listed above can still be typed by name; it is checked when the file is opened.</p><label><input type=\"radio\" name=\"identity-declaration-route\"><input type=\"text\" class=\"identity-declaration-free-text\" value=\"\"></label></fieldset><button type=\"submit\" disabled=\"\">Declare this column</button></form></details>" },
  "fixture-7-source-describe-summary": { selector: ".describe-summary", markup: "<div class=\"describe-summary\"><dl><dt>CRS</dt><dd>EPSG:2056 — file, axis order easting,northing</dd><dt>[P6 placeholder] Geometry (encoding chosen by the engine)</dt><dd>geometry (geoarrow.polygon)</dd><dt>[P6 placeholder] Geometry types declared by the file</dt><dd>Polygon</dd><dt>Identity</dt><dd>file:id — verified-at-open-full-file</dd><dt>Row count</dt><dd>100000 (identity-uniqueness-scan-full-file)</dd><dt>Extent</dt><dd>not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)</dd><dt>Schema</dt><dd>2 columns</dd><dt>License</dt><dd>not declared</dd><dt>CRS provenance</dt><dd>crs:declared, axis:declared</dd></dl></div>" },
  "rich-1-feature-tab-attributes": { selector: ".feature-attributes", markup: "<section class=\"feature-attributes\" aria-label=\"Attributes\"><dl class=\"feature-attributes-list\"><div class=\"feature-attribute\"><dt class=\"feature-attribute-name\">zone</dt><dd class=\"feature-attribute-value\">north</dd></div><div class=\"feature-attribute\"><dt class=\"feature-attribute-name\">name</dt><dd class=\"feature-attribute-value\">a</dd></div><div class=\"feature-attribute\"><dt class=\"feature-attribute-name\">area</dt><dd class=\"feature-attribute-value\">10.5</dd></div></dl><p class=\"feature-attributes-unprojected\">Fields not shown in this view: d32.</p></section>" },
  "rich-2-feature-tab-unprojected": { selector: ".feature-attributes-unprojected", markup: "<p class=\"feature-attributes-unprojected\">Fields not shown in this view: d32.</p>" },
  "rich-3-table-heads": { selector: ".table-grid-head", markup: "<div role=\"row\" aria-rowindex=\"1\" class=\"table-grid-row table-grid-head\" style=\"grid-template-columns: repeat(4, 10rem); width: 40rem;\"><div role=\"columnheader\" aria-colindex=\"1\" class=\"table-grid-cell\">id</div><div role=\"columnheader\" aria-colindex=\"2\" class=\"table-grid-cell\">zone</div><div role=\"columnheader\" aria-colindex=\"3\" class=\"table-grid-cell\">name</div><div role=\"columnheader\" aria-colindex=\"4\" class=\"table-grid-cell\">area</div></div>" },
  "rich-3-table-stream-handle": { selector: null, markup: "st_t1" },
  "rich-3-table-tab": { selector: ".table-tab", markup: "<div class=\"table-tab\"><div class=\"table-head\"><h3 class=\"table-heading\">features</h3><label class=\"table-scope\">[P6 placeholder] Scope <select><option value=\"filtered\">Filtered</option><option value=\"selected\">Selected</option><option value=\"selected-ignoring-filter\">Selected, ignoring filter</option></select></label></div><p class=\"table-line\" role=\"status\">[P6 placeholder] Showing all 2 features.</p><div role=\"grid\" aria-label=\"[P6 placeholder] features\" aria-rowcount=\"3\" aria-colcount=\"4\" class=\"table-grid\"><div role=\"row\" aria-rowindex=\"1\" class=\"table-grid-row table-grid-head\" style=\"grid-template-columns: repeat(4, 10rem); width: 40rem;\"><div role=\"columnheader\" aria-colindex=\"1\" class=\"table-grid-cell\">id</div><div role=\"columnheader\" aria-colindex=\"2\" class=\"table-grid-cell\">zone</div><div role=\"columnheader\" aria-colindex=\"3\" class=\"table-grid-cell\">name</div><div role=\"columnheader\" aria-colindex=\"4\" class=\"table-grid-cell\">area</div></div><div role=\"rowgroup\" class=\"table-grid-body\" style=\"height: 48px; width: 40rem;\"><div role=\"row\" aria-rowindex=\"2\" class=\"table-grid-row\" style=\"top: 0px; height: 24px; grid-template-columns: repeat(4, 10rem); width: 40rem;\"><div role=\"gridcell\" aria-colindex=\"1\" data-cell=\"0:0\" tabindex=\"0\" class=\"table-grid-cell\">1</div><div role=\"gridcell\" aria-colindex=\"2\" data-cell=\"0:1\" tabindex=\"-1\" class=\"table-grid-cell\">north</div><div role=\"gridcell\" aria-colindex=\"3\" data-cell=\"0:2\" tabindex=\"-1\" class=\"table-grid-cell\">a</div><div role=\"gridcell\" aria-colindex=\"4\" data-cell=\"0:3\" tabindex=\"-1\" class=\"table-grid-cell\">10.5</div></div><div role=\"row\" aria-rowindex=\"3\" class=\"table-grid-row\" style=\"top: 24px; height: 24px; grid-template-columns: repeat(4, 10rem); width: 40rem;\"><div role=\"gridcell\" aria-colindex=\"1\" data-cell=\"1:0\" tabindex=\"-1\" class=\"table-grid-cell\">2</div><div role=\"gridcell\" aria-colindex=\"2\" data-cell=\"1:1\" tabindex=\"-1\" class=\"table-grid-cell\">south</div><div role=\"gridcell\" aria-colindex=\"3\" data-cell=\"1:2\" tabindex=\"-1\" class=\"table-grid-cell\">b</div><div role=\"gridcell\" aria-colindex=\"4\" data-cell=\"1:3\" tabindex=\"-1\" class=\"table-grid-cell\">20.25</div></div></div></div></div>" },
  "rich-4-command-bar-at-list": { selector: ".command-list", markup: "<ul id=\"command-list\" class=\"command-list\" role=\"listbox\" style=\"left: 0px; max-height: 320px;\"><li id=\"command-list-option-0\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">id</span><span class=\"command-field-type\">UInt64</span></li><li id=\"command-list-option-1\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">zone</span><span class=\"command-field-type\">Utf8</span></li><li id=\"command-list-option-2\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">name</span><span class=\"command-field-type\">Utf8</span></li><li id=\"command-list-option-3\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">area</span><span class=\"command-field-type\">Float64</span></li><li id=\"command-list-option-4\" class=\"command-option\" role=\"option\" aria-selected=\"false\"><span class=\"command-field-name\">d32</span><span class=\"command-field-type\">Date32</span></li></ul>" },
  "rich-5-style-colour-by-section": { selector: ".style-colour-by", markup: "<div class=\"style-colour-by\"><label>[P6 placeholder] Colour by<select class=\"style-colour-column\"><option value=\"\">[P6 placeholder] Choose a column</option><option value=\"zone\">zone</option><option value=\"name\">name</option></select></label><button type=\"button\" class=\"style-colour-apply\" disabled=\"\">[P6 placeholder] Apply</button><button type=\"button\" class=\"style-one-colour\" disabled=\"\">[P6 placeholder] One colour</button><p class=\"style-colour-line\" role=\"status\"></p></div>" },
  "rich-5-style-colour-by-select": { selector: ".style-colour-column", markup: "<select class=\"style-colour-column\"><option value=\"\">[P6 placeholder] Choose a column</option><option value=\"zone\">zone</option><option value=\"name\">name</option></select>" },
  "rich-6-identity-candidate-list": { selector: ".identity-declaration-candidate-list", markup: "<fieldset class=\"identity-declaration-candidate-list\"><legend>Integer columns, schema order, unranked</legend><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">id</label><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">zone</label></fieldset>" },
  "rich-6-identity-form": { selector: ".admission-declare-identity", markup: "<details class=\"admission-declare-identity\" open=\"\"><summary>Declare an identity column…</summary><p class=\"admission-declare-identity-first-line\">Declaring opens this file again with the column you choose. The filter and the selection are cleared and Colour by ends; the rest of the style is kept. If the column is refused, the file stays open as it is now.</p><form class=\"identity-declaration-form\"><p class=\"identity-declaration-cost-notice\">Declaring an integer column checks it across the whole file for uniqueness when the file is opened. A column whose values repeat, or that holds a negative value, is refused only after that scan, so a retry is not free. The declaration lasts while the file is open; a project saved afterwards records it, and opening that project checks the column again.</p><fieldset class=\"identity-declaration-candidate-list\"><legend>Integer columns, schema order, unranked</legend><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">id</label><label class=\"identity-declaration-candidate\"><input type=\"radio\" name=\"identity-declaration-route\">zone</label></fieldset><fieldset><legend>Or type a column name</legend><p class=\"identity-declaration-free-text-hint\">A column not listed above can still be typed by name; it is checked when the file is opened.</p><label><input type=\"radio\" name=\"identity-declaration-route\"><input type=\"text\" class=\"identity-declaration-free-text\" value=\"\"></label></fieldset><button type=\"submit\" disabled=\"\">Declare this column</button></form></details>" },
  "rich-7-source-describe-summary": { selector: ".describe-summary", markup: "<div class=\"describe-summary\"><dl><dt>CRS</dt><dd>EPSG:2056 — file, axis order easting,northing</dd><dt>[P6 placeholder] Geometry (encoding chosen by the engine)</dt><dd>geometry (geoarrow.polygon)</dd><dt>[P6 placeholder] Geometry types declared by the file</dt><dd>Polygon</dd><dt>Identity</dt><dd>file:id — verified-at-open-full-file</dd><dt>Row count</dt><dd>100000 (identity-uniqueness-scan-full-file)</dd><dt>Extent</dt><dd>not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)</dd><dt>Schema</dt><dd>6 columns</dd><dt>License</dt><dd>not declared</dd><dt>CRS provenance</dt><dd>crs:declared, axis:declared</dd></dl></div>" },
};
// END W8 REFERENCE

const DATA = "../../protocol/skp/tests/data/";
const wire = (name: string): DescribeResponse => JSON.parse(readFileSync(`${DATA}${name}.json`, "utf8")) as DescribeResponse;
const SEAM = (): DescribeResponse => wire("v0-describe-response-renamed-columns");
/** The same file opened on the session tier: the identity block of the session-tier wire fixture, over this schema, with the engine's list of integer columns. */
const SEAM_SESSION_TIER = (candidates: string[]): DescribeResponse => ({ ...SEAM(), identity: { ...wire("v0-describe-response-session-ordinal").identity, candidate_columns: candidates } });
const s1 = (name: string): string => `${S1[0]}${name}${S1[1]}`;
const flush = (): Promise<void> => act(async () => new Promise<void>((resolve) => setTimeout(resolve, 0)));

/** The seam file's six projected columns, two rows, each text value naming its column and row so that a misread is seen. */
const SEAM_COLUMNS: AttributeColumn[] = [
  { name: "name", kind: "utf8", values: ["name-r0", "name-r1"] },
  { name: "name_1", kind: "utf8", values: ["name_1-r0", "name_1-r1"] },
  { name: "name_1_1", kind: "utf8", values: ["name_1_1-r0", "name_1_1-r1"] },
  { name: "C5", kind: "utf8", values: ["C5-r0", "C5-r1"] },
  { name: "cell", kind: "int64", values: [10n, 11n] },
  { name: "CELL_1", kind: "int64", values: [20n, 21n] },
];

/** W8's two files with nothing renamed: the shared wire fixture, and a richer one with the four projected columns the Feature tab and the table show. `member` is how the member stands on each row. */
function nothingRenamed(scenario: "fixture" | "rich", member: "null" | "absent", sessionTier: boolean): DescribeResponse {
  const base = wire("v0-describe-response");
  const row = (name: string, arrow_type: string, projectable: boolean) => ({ name, arrow_type, nullable: projectable, projectable, ...(member === "null" ? { name_in_file: null } : {}) });
  const schema =
    scenario === "fixture"
      ? base.schema.map((f) => ({ name: f.name, arrow_type: f.arrow_type, nullable: f.nullable, projectable: f.projectable, ...(member === "null" ? { name_in_file: null } : {}) }))
      : [row("id", "UInt64", false), row("zone", "Utf8", true), row("name", "Utf8", true), row("area", "Float64", true), row("d32", "Date32", false), row("geometry", "Binary", false)];
  const identity = sessionTier ? { ...wire("v0-describe-response-session-ordinal").identity, candidate_columns: ["id", "zone"] } : base.identity;
  return { ...base, schema, identity };
}
const RICH_COLUMNS: AttributeColumn[] = [
  { name: "zone", kind: "utf8", values: ["north", "south"] },
  { name: "name", kind: "utf8", values: ["a", "b"] },
  { name: "area", kind: "float64", values: [10.5, 20.25] },
];

describe("App: a column's own name in the file, beside the name the app reads it under, in six places (through the real App)", () => {
  let container: HTMLDivElement;
  let root: Root;

  function mountApp(): void {
    mocks.canvas.props = null;
    setResidencyArm("baseline");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(<App />);
    });
  }
  function unmountApp(): void {
    act(() => {
      root.unmount();
    });
    container.remove();
    window.__SPATIAL_E2E__ = undefined;
    __resetResidencyArmForTests();
  }

  beforeEach(() => {
    Object.assign(mocks, { mintCounter: 0, streamCounter: 0, queries: [], recorded: [], opened: [], refusals: [], exportRunning: null });
    mocks.sinks.clear();
    mountApp();
  });
  afterEach(() => unmountApp());

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const qa = (selector: string): Element[] => [...container.querySelectorAll(selector)];
  const texts = (selector: string): string[] => qa(selector).map((e) => e.textContent ?? "");
  const click = (element: Element | null) => act(() => (element as HTMLElement).click());
  const props = () => mocks.canvas.props!;

  async function open(path: string): Promise<void> {
    const hook = window.__SPATIAL_E2E__?.openPath;
    if (!hook) throw new Error("openPath E2E hook is not registered -- isInstrumentedBuild() must be true under vitest");
    await act(async () => {
      await hook(path);
    });
  }
  /** A click on the first feature of a real batch of ids 1 and 2 with `columns`, resolved by the real `resolveClickPick`, handed to the `onClickPick` that `App` passed. */
  function clickFeature(columns: AttributeColumn[]): void {
    const { ipc, encoding } = attributeBatchIpc([1n, 2n], columns);
    const batch = decodeBatch("st_1", 0, ipc, "geometry", encoding, props().projection, null);
    const pick = resolveClickPick({ pickCandidateAt: () => ({ batch, gpuOrdinal: 0 }), belowPickResolutionNow: () => false, resolveCandidate: (c) => resolvePick(c.batch, c.gpuOrdinal) }, 1, 1);
    act(() => props().onClickPick!(pick));
  }
  /** The Table tab, shown, with one complete batch of ids 1 and 2 on its stream. */
  async function showTable(columns: AttributeColumn[], handle = "st_t1", toggleRegion = true): Promise<void> {
    if (toggleRegion) click(q('.top-bar-toggle[aria-controls="region-activity"]'));
    click(q("#activity-tab-table"));
    await flush();
    const { ipc } = attributeBatchIpc([1n, 2n], columns);
    act(() => {
      mocks.sinks.get(handle)!.onBatch(ipc, true);
      mocks.sinks.get(handle)!.onTerminal({ kind: "Completed", detail: "" });
    });
    await flush();
  }
  const bar = () => q<HTMLInputElement>(".command-input")!;
  function setValue(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    act(() => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  const options = () => qa(".command-list [role=option]");

  // RECORDED MUTATION for "W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged" (M7): in `FeatureTab` (feature/FeatureTab.tsx) draw no note beside a field's name.
  // Expected failure: the field names are the shown names alone.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged": AssertionError: the shown name, a space, then S-1 or S-2 where the names differ: expected [ 'name', 'name_1', 'name_1_1', ...(3) ] to deeply equal [ 'name', ...(5) ]. Reverted after observing.
  it("W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    expect(props().projection, "the open's projection set, in schema order").toEqual(["name", "name_1", "name_1_1", "C5", "cell", "CELL_1"]);
    click(q("#inspector-tab-feature"));
    clickFeature(SEAM_COLUMNS);
    expect(texts(".feature-attribute-name"), "the shown name, a space, then S-1 or S-2 where the names differ").toEqual([
      "name",
      `name_1 ${s1("name")}`,
      `name_1_1 ${s1("name_1")}`,
      `C5 ${S2}`,
      "cell",
      `CELL_1 ${s1("CELL")}`,
    ]);
    expect(qa(".feature-attribute-name").map((dt) => dt.querySelector(".file-name-note")?.textContent ?? null), "the note is its own span").toEqual([null, s1("name"), s1("name_1"), S2, null, s1("CELL")]);
    expect(texts(".feature-attribute-value"), "no value changed").toEqual(["name-r0", "name_1-r0", "name_1_1-r0", "C5-r0", "10", "20"]);
    // RECORDED MUTATION for "W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged" (M8): in `unprojectedLine` (feature/FeatureTab.tsx) give the entry `S_1` the note (`" (in the file: `S`)"` after it). Expected failure: the line on fields not shown names `S_1` with a note.
    // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged": AssertionError: the line on fields not shown: the shown names alone, a renamed column (S_1) among them: expected [ Array(1) ] to deeply equal [ Array(1) ]. Reverted after observing.
    expect(texts(".feature-attributes-unprojected"), "the line on fields not shown: the shown names alone, a renamed column (S_1) among them").toEqual(["Fields not shown in this view: s, S_1."]);
  });

  // RECORDED MUTATION for "W3 Table heads: text and title; the cells under name_1 are that column's" (M10): in `App` (App.tsx) give the Table no lookup.
  // Expected failure: the heads are the shown names alone.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W3 Table heads: text and title; the cells under name_1 are that column's": AssertionError: the shown name, a space, then S-1 or S-2: expected [ 'id', 'name', 'name_1', ...(4) ] to deeply equal [ 'id', 'name', ...(5) ]. Reverted after observing.
  it("W3 Table heads: text and title; the cells under name_1 are that column's", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    await showTable(SEAM_COLUMNS);
    const heads = qa('.table-grid-head [role="columnheader"]');
    expect(heads.map((h) => h.textContent), "the shown name, a space, then S-1 or S-2").toEqual(["id", "name", `name_1 ${s1("name")}`, `name_1_1 ${s1("name_1")}`, `C5 ${S2}`, "cell", `CELL_1 ${s1("CELL")}`]);
    expect(heads.map((h) => h.getAttribute("title")), "the title holds the whole text where a note is drawn, and no title is set otherwise").toEqual([null, null, `name_1 ${s1("name")}`, `name_1_1 ${s1("name_1")}`, `C5 ${S2}`, null, `CELL_1 ${s1("CELL")}`]);
    // RECORDED MUTATION for "W3 Table heads: text and title; the cells under name_1 are that column's" (M9): in `TableTab` (table/TableTab.tsx) look a cell up by the shown name plus the note's text. Expected failure: the cells under name_1 are not its values.
    // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W3 Table heads: text and title; the cells under name_1 are that column's": AssertionError: the cells under name_1 are that column's: expected [ '', '' ] to deeply equal [ 'name_1-r0', 'name_1-r1' ]. Reverted after observing.
    expect(["0:2", "1:2"].map((cell) => q(`[data-cell="${cell}"]`)!.textContent), "the cells under name_1 are that column's").toEqual(["name_1-r0", "name_1-r1"]);
    expect(["0:1", "0:3", "0:4", "0:5", "0:6"].map((cell) => q(`[data-cell="${cell}"]`)!.textContent), "the other columns' cells").toEqual(["name-r0", "name_1_1-r0", "C5-r0", "10", "20"]);
  });

  // RECORDED MUTATION for "W4 the @ list: the option's text, and choosing a renamed column inserts the shown name, double-quoted" (M11): in `CommandBar` (command/CommandBar.tsx) complete with the long text.
  // Expected failure: the bar holds the long text.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W4 the @ list: the option's text, and choosing a renamed column inserts the shown name, double-quoted": AssertionError: choosing the option inserts the shown name: expected '/filter "name_1 (in the file: `name`)"' to be '/filter "name_1"'. Reverted after observing.
  it("W4 the @ list: the option's text, and choosing a renamed column inserts the shown name, double-quoted", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    act(() => bar().focus());
    setValue(bar(), "/filter @");
    expect(options().map((o) => o.textContent), "the schema in order without the geometry column; the shown name, S-1 or S-2, then the type").toEqual([
      "idUInt64",
      "nameUtf8",
      `name_1 ${s1("name")}Utf8`,
      `name_1_1 ${s1("name_1")}Utf8`,
      `C5 ${S2}Utf8`,
      "cellInt64",
      `CELL_1 ${s1("CELL")}Int64`,
      `sStruct("f": Int64, "f_1": Int64)`,
      `S_1 ${s1("S")}Struct("f": Int64)`,
    ]);
    setValue(bar(), "/filter @name_1");
    expect(options().map((o) => o.querySelector(".command-field-name")!.textContent), "the name span holds the shown name alone").toEqual(["name_1", "name_1_1"]);
    click(options()[0]);
    expect(bar().value, "choosing the option inserts the shown name").toBe('/filter "name_1"');
  });

  // RECORDED MUTATION for "W5 Colour by: the option's text, its value is the shown name, and the applied style names name_1" (M12): in `StylePanel` (style/StylePanel.tsx) give the option the long text as its value.
  // Expected failure: the option's value is the long text, and the applied style names it.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W5 Colour by: the option's text, its value is the shown name, and the applied style names name_1": AssertionError: each value is the shown name: expected [ 'name', ...(3) ] to deeply equal [ 'name', 'name_1', 'name_1_1', 'C5' ]. Reverted after observing.
  it("W5 Colour by: the option's text, its value is the shown name, and the applied style names name_1", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    click(q("#inspector-tab-style"));
    const select = q<HTMLSelectElement>(".style-colour-column")!;
    const choices = [...select.options].filter((o) => o.value !== "");
    expect(choices.map((o) => o.textContent), "the text columns, the shown name, a space, then S-1 or S-2").toEqual(["name", `name_1 ${s1("name")}`, `name_1_1 ${s1("name_1")}`, `C5 ${S2}`]);
    expect(choices.map((o) => o.value), "each value is the shown name").toEqual(["name", "name_1", "name_1_1", "C5"]);
    act(() => {
      select.value = "name_1";
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    click(q(".style-colour-apply"));
    await flush();
    const { ipc } = attributeBatchIpc([1n, 2n], SEAM_COLUMNS);
    act(() => {
      mocks.sinks.get("st_t1")!.onBatch(ipc, true);
      mocks.sinks.get("st_t1")!.onTerminal({ kind: "Completed", detail: "" });
    });
    await flush();
    await flush();
    expect(mocks.canvas.props!.style.fillMatch?.column, "the style the canvas draws names the shown name").toBe("name_1");
  });

  // RECORDED MUTATION for "W6 identity choice after a session-tier open: the label for CELL_1, and the declaration sends CELL_1" (M13): in `AdmissionPanel` (admission/AdmissionPanel.tsx) give the identity form no lookup.
  // Expected failure: the label is the shown name alone.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W6 identity choice after a session-tier open: the label for CELL_1, and the declaration sends CELL_1": AssertionError: the list is the engine's, the label of a renamed column carries its note: expected [ 'cell', 'CELL_1' ] to deeply equal [ 'cell', ...(1) ]. Reverted after observing.
  it("W6 identity choice after a session-tier open: the label for CELL_1, and the declaration sends CELL_1", async () => {
    mocks.describe = () => SEAM_SESSION_TIER(["cell", "CELL_1"]);
    await open("C:/data/a.parquet");
    expect(texts(".identity-declaration-candidate"), "the list is the engine's, the label of a renamed column carries its note").toEqual(["cell", `CELL_1 ${s1("CELL")}`]);
    expect(qa(".identity-declaration-candidate").map((l) => l.querySelector(".file-name-note")?.textContent ?? null)).toEqual([null, s1("CELL")]);
    click(qa(".identity-declaration-candidate input")[1]);
    click(q('.identity-declaration-form button[type="submit"]'));
    await flush();
    expect(mocks.opened.map((o) => o.identity), "the first open declares nothing; the declaration sends the shown name").toEqual([null, { column: "CELL_1" }]);
  });

  // RECORDED MUTATION for "W9 identity choice of a refused open: with the seam file on the map, each label is the shown name alone" (M17): in `AdmissionPanel` (admission/AdmissionPanel.tsx) give the refused open's identity form the lookup of the dataset on the map.
  // Expected failure: the labels of `name_1` and `CELL_1` carry notes. The mutation hands that form a lookup built by hand (`name_1` to `name`, `CELL_1` to `CELL`), since the panel holds no lookup of the map's dataset.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W9 identity choice of a refused open: with the seam file on the map, each label is the shown name alone": AssertionError: no lookup: the refused file's names are not the file on the map's: expected [ Array(2) ] to deeply equal [ 'name_1', 'CELL_1' ]. Reverted after observing.
  it("W9 identity choice of a refused open: with the seam file on the map, each label is the shown name alone", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    mocks.refusals.push({ code: "engine.identity_unusable", message: "the file's own id column cannot serve", fields: { candidate_columns: "name_1,CELL_1" } } satisfies SkpError);
    await open("C:/data/other.parquet");
    expect(q(".admission-refusal-code")?.textContent, "the second open was refused").toBe("engine.identity_unusable");
    expect(texts(".identity-declaration-candidate"), "no lookup: the refused file's names are not the file on the map's").toEqual(["name_1", "CELL_1"]);
    expect(qa(".identity-declaration-candidate .file-name-note")).toEqual([]);
  });

  // RECORDED MUTATION for "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (M18): one of the six places draws its note's element empty when nothing was renamed; applied to each place in turn and once as a `title` on a Table head.
  // Expected failure: the place's markup differs from its reference string.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 1 (FeatureTab): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W2 Feature tab: the field names carry S-1 or S-2, the line on fields not shown holds the shown names alone, a renamed column among them, and the values are unchanged" where named): AssertionError: place 1 and the line on fields not shown, rich describe, member null: expected '<section class="feature-attributes" a...' to be '<section class="feature-attributes" a...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 3 (TableGrid): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W3 Table heads: text and title; the cells under name_1 are that column's" where named): AssertionError: place 3, the heads, fixture describe, member null: expected '<div role="row" aria-rowindex="1" cla...' to be '<div role="row" aria-rowindex="1" cla...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 3 as a title on a head: FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W3 Table heads: text and title; the cells under name_1 are that column's" where named): AssertionError: the title holds the whole text where a note is drawn, and no title is set otherwise: expected [ '', '', ...(5) ] to deeply equal [ null, null, ...(5) ]; and W8's place 3, the heads, fixture describe, member null: expected '<div role="row" aria-rowindex="1" cla...' to be '<div role="row" aria-rowindex="1" cla...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 4 (CommandBar): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W4 the @ list: the option's text, and choosing a renamed column inserts the shown name, double-quoted" where named): AssertionError: place 4, fixture describe, member null: expected '<ul id="command-list" class="command-...' to be '<ul id="command-list" class="command-...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 5 (StylePanel): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W5 Colour by: the option's text, its value is the shown name, and the applied style names name_1" where named): AssertionError: place 5, the section, rich describe, member null: expected '<div class="style-colour-by"><label>[...' to be '<div class="style-colour-by"><label>[...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 6 (IdentityDeclarationForm): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W6 identity choice after a session-tier open: the label for CELL_1, and the declaration sends CELL_1" where named): AssertionError: place 6, the form, fixture describe, member null: expected '<details class="admission-declare-ide...' to be '<details class="admission-declare-ide...'. Reverted after observing.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: M18 place 7 (DescribeSummary): FAILED "W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent" (and "W7 Schema row: a file with no renamed column has the count alone, with no second line" where named): AssertionError: place 7, fixture describe, member null: expected '<div class="describe-summary"><dl><dt...' to be '<div class="describe-summary"><dl><dt...'. Reverted after observing.
  it("W8 nothing renamed: the markup of the six places and of the line on fields not shown is the base's, with the member null and with it absent", async () => {
    const ref = (key: string) => REFERENCE[key];
    const markup = (key: string): string => q(ref(key).selector!)?.outerHTML ?? "(absent)";
    for (const scenario of ["fixture", "rich"] as const) {
      for (const member of ["null", "absent"] as const) {
        const where = `${scenario} describe, member ${member}`;
        const columns = scenario === "rich" ? RICH_COLUMNS : [];
        unmountApp();
        mocks.opened = [];
        mocks.mintCounter = 0;
        mocks.streamCounter = 0;
        mocks.sinks.clear();
        mountApp();
        mocks.describe = () => nothingRenamed(scenario, member, false);
        await open("C:/data/a.parquet");
        click(q("#inspector-tab-feature"));
        clickFeature(columns);
        expect(markup(`${scenario}-1-feature-tab-attributes`), `place 1 and the line on fields not shown, ${where}`).toBe(ref(`${scenario}-1-feature-tab-attributes`).markup);
        expect(markup(`${scenario}-2-feature-tab-unprojected`), `the line on fields not shown, ${where}`).toBe(ref(`${scenario}-2-feature-tab-unprojected`).markup);
        expect(markup(`${scenario}-7-source-describe-summary`), `place 7, ${where}`).toBe(ref(`${scenario}-7-source-describe-summary`).markup);
        click(q("#inspector-tab-style"));
        expect(markup(`${scenario}-5-style-colour-by-section`), `place 5, the section, ${where}`).toBe(ref(`${scenario}-5-style-colour-by-section`).markup);
        expect(markup(`${scenario}-5-style-colour-by-select`), `place 5, the chooser, ${where}`).toBe(ref(`${scenario}-5-style-colour-by-select`).markup);
        await showTable(columns);
        expect([...mocks.sinks.keys()], `the table's stream, ${where}`).toEqual([ref(`${scenario}-3-table-stream-handle`).markup]);
        expect(markup(`${scenario}-3-table-heads`), `place 3, the heads, ${where}`).toBe(ref(`${scenario}-3-table-heads`).markup);
        expect(markup(`${scenario}-3-table-tab`), `place 3, the whole tab, ${where}`).toBe(ref(`${scenario}-3-table-tab`).markup);
        act(() => bar().focus());
        setValue(bar(), "/filter @");
        expect(markup(`${scenario}-4-command-bar-at-list`), `place 4, ${where}`).toBe(ref(`${scenario}-4-command-bar-at-list`).markup);

        unmountApp();
        mocks.opened = [];
        mocks.mintCounter = 0;
        mocks.streamCounter = 0;
        mocks.sinks.clear();
        mountApp();
        mocks.describe = () => nothingRenamed(scenario, member, true);
        await open("C:/data/a.parquet");
        act(() => {
          q<HTMLDetailsElement>(".admission-declare-identity")!.open = true;
        });
        expect(markup(`${scenario}-6-identity-form`), `place 6, the form, ${where}`).toBe(ref(`${scenario}-6-identity-form`).markup);
        expect(markup(`${scenario}-6-identity-candidate-list`), `place 6, the list, ${where}`).toBe(ref(`${scenario}-6-identity-candidate-list`).markup);
      }
    }
  });

  // RECORDED MUTATION for "W10 a second file with nothing renamed, opened after the seam file: no note in the Feature tab and none in the Table's heads" (M20): in `App` (App.tsx) the lookup is not refreshed at the second open, the dependency `[admitted === null]` in place of `[admitted]` on `fileNames`.
  // Expected failure: the second file's field names and heads carry the notes of the first file's lookup.
  // OBSERVED AT 0ce2edaf4a568434f96f3de3a99e69242668b40d: FAILED "W10 a second file with nothing renamed, opened after the seam file: no note in the Feature tab and none in the Table's heads": AssertionError: second file: the names shown are the names alone: expected [ 'name', …(5) ] to deeply equal [ 'name', 'name_1', 'name_1_1', …(3) ]. Reverted after observing.
  it("W10 a second file with nothing renamed, opened after the seam file: no note in the Feature tab and none in the Table's heads", async () => {
    mocks.describe = SEAM;
    await open("C:/data/a.parquet");
    click(q("#inspector-tab-feature"));
    clickFeature(SEAM_COLUMNS);
    expect(qa(".feature-attribute-name .file-name-note").length, "setup: the seam file's Feature tab carries notes").toBe(4);
    await showTable(SEAM_COLUMNS);
    expect(qa('.table-grid-head [role="columnheader"]').map((h) => h.textContent), "setup: the seam file's heads carry notes").toEqual(["id", "name", `name_1 ${s1("name")}`, `name_1_1 ${s1("name_1")}`, `C5 ${S2}`, "cell", `CELL_1 ${s1("CELL")}`]);
    // The second file really writes the same shown names, each with `name_in_file` null.
    mocks.describe = () => {
      const d = SEAM();
      return { ...d, schema: d.schema.map((f) => ({ ...f, name_in_file: null })) };
    };
    await open("C:/data/second.parquet");
    expect(mocks.opened.length, "the second file was opened").toBe(2);
    click(q("#inspector-tab-feature"));
    clickFeature(SEAM_COLUMNS);
    expect(texts(".feature-attribute-name"), "second file: the names shown are the names alone").toEqual(["name", "name_1", "name_1_1", "C5", "cell", "CELL_1"]);
    expect(qa(".feature-attribute-name .file-name-note"), "second file: no note in the Feature tab").toEqual([]);
    await showTable(SEAM_COLUMNS, "st_t2", false);
    const heads = qa('.table-grid-head [role="columnheader"]');
    expect(heads.map((h) => h.textContent), "second file: the heads are the names alone").toEqual(["id", "name", "name_1", "name_1_1", "C5", "cell", "CELL_1"]);
    expect(qa(".table-grid-head .file-name-note"), "second file: no note in the Table's heads").toEqual([]);
    expect(heads.map((h) => h.getAttribute("title")), "second file: no head has a title").toEqual([null, null, null, null, null, null, null]);
  });
});
