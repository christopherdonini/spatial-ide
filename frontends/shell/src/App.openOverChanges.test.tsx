// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 4, Q5 to Q11, Q15, Q17, Amendment 1's Q18 to Q20 and Amendment 4's Q21: the question before an open and one open at a time,
 * through the REAL `App`. The SKP transport, the file pickers, the publish client, the baseline stream manager and the WebGL canvas are stand-ins; the comparison,
 * the place, the workspace, the panel and the recovery offer are the product's.
 */

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  /** Every `openDataset`, `recoverSession` and `openProject` the host was handed. */
  opens: [] as string[],
  recovers: [] as string[],
  reopens: 0,
  cancels: [] as string[],
  exportCancels: [] as string[],
  mint: 0,
  /** What the next calls wait for or throw: an entry is taken once; with none the call answers at once. */
  openWaits: [] as Promise<void>[],
  recoverWaits: [] as Promise<void>[],
  saveWaits: [] as Promise<void>[],
  /** What the next file pickers answer. */
  picks: [] as Promise<string | null>[],
  records: [] as import("./skp/types").RecoverableRecord[],
  /** What the next `openProject` calls answer; with none, a project is opened. */
  reopenReplies: [] as import("./skp/types").OpenProjectResponse[],
}));

vi.mock("./skp/client", () => {
  class SkpCallError extends Error {
    readonly skpError: import("./skp/types").SkpError;
    constructor(skpError: import("./skp/types").SkpError) {
      super(skpError.message);
      this.skpError = skpError;
    }
  }
  const mint = () => (mocks.mint += 1).toString(16).padStart(32, "0");
  return {
    SkpCallError,
    openDataset: async (path: string) => {
      mocks.opens.push(path);
      await mocks.openWaits.shift();
      const hex = mint();
      return { dataset: `ds_${hex}`, session: `sr_${hex}` };
    },
    openProject: async () => {
      mocks.reopens += 1;
      const reply = mocks.reopenReplies.shift();
      if (reply !== undefined) return reply;
      const hex = mint();
      return {
        opened: {
          project: "spatial://project/0000000000000000000000000000000a",
          dataset: `ds_${hex}`,
          session: `sr_${hex}`,
          workspace: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'x'" }, clauses: [], style: { ...toStyleDocument({ ...DEFAULT_STYLE_STATE, outlineWidth: 2 }) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
          view: { state: "applies" },
          check: { observed: [], admission: [] },
          lineage: { folder_file: "absent", previous_file: null },
        },
      };
    },
    listRecoverable: async (dataset: string | null) => ({ records: dataset === null ? mocks.records : [], more: false }),
    recoverSession: async (record: string) => {
      mocks.recovers.push(record);
      await mocks.recoverWaits.shift();
      const hex = mint();
      return { dataset: `ds_${hex}`, opened: { session: `sr_${hex}`, check: { observed: [], admission: [] } }, steps: [{ action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } }] };
    },
    discardRecoverable: async () => ({}),
    describe: async (): Promise<import("./skp/types").DescribeResponse> => ({
      source: { path_display: "C:/data/parcels.parquet", geoparquet_version: "1.1.0" },
      crs: { identifier: "EPSG:2056", definition_json: null, source: "file", asserted_by: null, asserted_at: null, definition_provenance: null, axis_order: "easting,northing", axis_normalization: "none-performed", provenance: "crs:declared", axis_provenance: "axis:declared", display_convention: null, unit: "metre" },
      geometry: { column: "geometry", encoding: "geoarrow.polygon", declared_types: ["Polygon"], coordinate_layout: "interleaved-xy", frame: "authoritative-project-crs" },
      identity: { source: "file:id", uniqueness: "verified-at-open-full-file", verified_rows: "100000", max_value: "99999", js_exact: true, class: "native", session_statement: null },
      schema: [{ name: "id", arrow_type: "UInt64", nullable: false, projectable: false }, { name: "geometry", arrow_type: "Binary", nullable: false, projectable: false }],
      covering_bbox: true, row_count: { basis: "identity-uniqueness-scan-full-file", value: "100000" },
      extent: { basis: "not-established-at-open", value: null },
      license: { license: null, attribution: null, redistribution: null, declares_anything: false },
      sanity: { level: "none", reason: "the file declares its own CRS. Not checked" },
      coverage: { state: "watching", reason: null }, checks: { state: "full", components: [] }, session_end: null,
    }),
    closeDataset: async () => ({ cancelled_streams: 0 }),
    cancel: async (key: string) => {
      mocks.cancels.push(key);
      return { state: "requested" };
    },
    viewportQuery: async (): Promise<never> => {
      throw new Error("viewportQuery must not be reached directly -- ViewportStreamManager is mocked at the module boundary");
    },
    recordStep: async () => ({}),
    saveProject: async () => {
      await mocks.saveWaits.shift();
      return { project: "spatial://project/0000000000000000000000000000000a", history_mark: "written", project_relative: "carried" };
    },
  };
});

vi.mock("./publish/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./publish/client")>()),
  subscribePublishProgress: () => () => {},
  publishSummary: async () => ({
    status: "summary",
    summary: { source_name: "parcels.parquet", source_content_hash: "sha256:a", style_hash: "sha256:b", grantor: "operator", row_scope: "the whole file", filter_scope: null, outcome_summary: "a folder", published_columns: "id", class_words: "words", class_line: "class 3", summary_digest: "sha256:d" },
  }),
  publishExport: () => new Promise(() => {}), // a run that stands until the test ends
  publishCancel: async (key: string) => {
    mocks.exportCancels.push(key);
    return true;
  },
}));

vi.mock("./skp/dialog", () => ({ pickProjectFolder: async () => "C:/projects/parcels", pickFile: () => mocks.picks.shift() ?? Promise.resolve(null) }));
vi.mock("./diagnostics/log", () => ({ logSessionEvent: () => {} }));
vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async () => () => {} }));

vi.mock("./streaming/viewportStreamManager", () => {
  class MockViewportStreamManager {
    async requestViewport(): Promise<unknown> {
      return { kind: "issued", streamHandle: "st_1" };
    }
    async cancelStream(): Promise<void> {}
    async stop(): Promise<void> {}
  }
  return { VIEWPORT_QUERY_MIN_INTERVAL_MS: 120, ViewportStreamManager: MockViewportStreamManager };
});

vi.mock("./canvas/WorkingCanvas", () => {
  const MockWorkingCanvas = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, import("./canvas/WorkingCanvas").WorkingCanvasProps>(function MockWorkingCanvas(props, ref) {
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
        currentView: () => ({ centre: [2_600_050.5, 1_200_050.25], zoom: 7.5 }),
        applyView: () => {},
      }),
      []
    );
    return <div className="working-canvas-stub" data-dataset={props.dataset} />;
  });
  return { default: MockWorkingCanvas };
});

import { CANCELLED_REFUSAL_CODE } from "./admission/AdmissionPanel";
import App from "./App";
import { COMMAND_BUSY_NOTE } from "./command/CommandBar";
import { consoleRecorder, isGuiActionEntry } from "./console/recorder";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { SkpCallError } from "./skp/client";
import { encodeHexF64 } from "./skp/codec";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// The form's section 2.6, S1, S4 and S6, under the P6 mark.
const S1 = "[P6 placeholder] When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values stay unless what you open sets them. To keep the changes, choose Keep this view and save a project while the file is still open.";
const S4 = "[P6 placeholder] Open while changes may not be saved";
const S6 = "[P6 placeholder] Not opened: another open had not ended yet.";

const ASK = ".open-over-changes-ask";
const EXPORT_ASK = ".open-during-export-ask";
const NOTE = ".open-not-done-note";
const OPEN_FILE = ".admission-panel > button:first-child";
const OPEN_PROJECT = ".admission-open-project";
const RECOVER = ".recovery-recover";

function deferred<T = void>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((yes, no) => ((resolve = yes), (reject = no)));
  return { promise, resolve, reject };
}
const cancelledReply = () => new SkpCallError({ code: CANCELLED_REFUSAL_CODE, message: "cancelled", fields: {} });
const entry = (digit: string): import("./skp/types").RecoverableRecord => ({ record: `unsaved-${digit.repeat(32)}`, file_name: "parcels.parquet", last_step_at: "2026-11-27T10:15:30.000Z", steps: 1, data: { state: "found" } });

describe("App: the question before an open over changes, and one open at a time", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    Object.assign(mocks, { opens: [], recovers: [], reopens: 0, cancels: [], exportCancels: [], mint: 0, openWaits: [], recoverWaits: [], saveWaits: [], picks: [], records: [], reopenReplies: [] });
    setResidencyArm("baseline");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    window.__SPATIAL_E2E__ = undefined;
    __resetResidencyArmForTests();
  });

  const settle = () => act(async () => { for (let i = 0; i < 4; i += 1) await new Promise((resolve) => setTimeout(resolve, 0)); });
  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  async function mount(records: import("./skp/types").RecoverableRecord[] = []): Promise<void> {
    mocks.records = records;
    await act(async () => root.render(<App />));
    await settle();
  }
  async function click(selector: string): Promise<void> {
    const element = q<HTMLElement>(selector);
    if (element === null) throw new Error(`no element matches ${selector}`);
    await act(async () => element.click());
    await settle();
  }
  async function type(selector: string, value: string): Promise<void> {
    const input = q<HTMLInputElement>(selector)!;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    await act(async () => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  async function applyFilter(predicate: string): Promise<void> {
    await type(".filter-predicate", predicate);
    await click(".filter-apply");
  }
  async function setOutline(width: string): Promise<void> {
    await click("#inspector-tab-style");
    if (q(".style-outline-width") === null) await click(".style-disclosure");
    await type(".style-outline-width", width);
    await click("#inspector-tab-layer");
  }
  async function startExport(): Promise<void> {
    await click(".publish-disclosure");
    await click('input[name="publish-scope"][value="whole"]');
    await click(".publish-open");
  }
  /** The open hook, started and not awaited: it resolves once the open ends or is dropped. */
  async function startOpen(path: string): Promise<{ done: Promise<unknown> }> {
    let done!: Promise<unknown>;
    await act(async () => void (done = window.__SPATIAL_E2E__!.openPath!(path)));
    await settle();
    return { done };
  }
  const disabled = (selector: string): boolean[] => [...container.querySelectorAll<HTMLButtonElement>(selector)].map((b) => b.disabled);
  const rows = (from: number) => consoleRecorder.entries().slice(from).filter(isGuiActionEntry).map((e) => e.action).filter((a) => a === "dataset.openOverChanges");

  // RECORDED MUTATION for "Q5": in `handleRecovered` (App.tsx) write the view as it is in place of `null`. Expected failure: the second Recover does not ask.
  it("Q5 (C4): after a Recover, a Recover of a second entry asks first", async () => {
    await mount([entry("0"), entry("1")]);
    await click(RECOVER);
    expect([mocks.recovers.length, q(ASK)], "the first asks nothing").toEqual([1, null]);
    await click(RECOVER);
    expect(q(ASK), "the second Recover asks").not.toBeNull();
    expect(mocks.recovers, "and has sent nothing").toHaveLength(1);
    await click(".open-over-changes-go");
    expect(mocks.recovers).toHaveLength(2);
  });

  // RECORDED MUTATION for "Q6": in `handleReopened` (App.tsx) write no baseline. Expected failure: the open over an untouched project asks.
  it("Q6 (C6): a project opened and not changed is left without a question; an edit after it asks", async () => {
    await mount();
    await click(OPEN_PROJECT);
    await startOpen("C:/data/b.parquet");
    expect([q(ASK), mocks.opens.length], "no question").toEqual([null, 1]);
    await click(OPEN_PROJECT);
    expect(mocks.reopens).toBe(2);
    await setOutline("7");
    await startOpen("C:/data/c.parquet");
    expect(q(ASK), "an edit, then it asks").not.toBeNull();
    expect(mocks.opens).toHaveLength(1);
  });

  // RECORDED MUTATION for "Q7": in App.tsx's `saved` for the project saver, write the view as it is at the reply. Expected failure: the edit made after Save was pressed is not asked about.
  it("Q7 (W6): a save clears the question for the values it sent; an edit after Save was pressed asks", async () => {
    await mount();
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    await click(".save-project");
    await startOpen("C:/data/b.parquet");
    expect([q(ASK), mocks.opens.length], "saved: no question").toEqual([null, 2]);

    const held = deferred();
    mocks.saveWaits.push(held.promise);
    await applyFilter("zone = 's'");
    await click(".save-project");
    await setOutline("6");
    await act(async () => held.resolve());
    await settle();
    await startOpen("C:/data/c.parquet");
    expect(q(ASK), "the later edit is asked about").not.toBeNull();
    expect(mocks.opens).toHaveLength(2);
  });

  // RECORDED MUTATIONS for "Q8": (a) in `confirmOpen` (App.tsx) end the loop after the export's answer. Expected failure: the change made while the export's question stood is not asked about.
  // (b) in `confirmOpen` keep that the changes question was answered, not the values it was answered for. Expected failure: the second case's later edit is not asked about.
  it("Q8 (W3): a change made while the export's question stands is asked about before the open", async () => {
    await mount();
    await startOpen("C:/data/a.parquet");
    await startExport();
    await startOpen("C:/data/b.parquet");
    expect([q(ASK), q(EXPORT_ASK) !== null]).toEqual([null, true]);
    await setOutline("3");
    await click(".open-during-export-cancel");
    expect(q(ASK), "the change is asked about").not.toBeNull();
    expect([mocks.opens.length, mocks.exportCancels.length], "nothing is opened; the export has been asked to stop").toEqual([1, 1]);
    await click(".open-over-changes-go");
    expect(mocks.opens).toHaveLength(2);
  });

  it("Q8, second case: after the changes are answered and the export's question stands, another edit is asked about again", async () => {
    await mount();
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    await startExport();
    await startOpen("C:/data/b.parquet");
    await click(".open-over-changes-go");
    expect([q(ASK), q(EXPORT_ASK) !== null]).toEqual([null, true]);
    await setOutline("3");
    await click(".open-during-export-cancel");
    expect(q(ASK), "asked again").not.toBeNull();
    expect(mocks.opens).toHaveLength(1);
    await click(".open-over-changes-go");
    expect(mocks.opens).toHaveLength(2);
  });

  // RECORDED MUTATION for "Q9": in `confirmOpen` (App.tsx) ask about the export before the changes. Expected failure: the export's question comes first.
  it("Q9 (C7, C8): the changes are asked about first, and no export is cancelled before both answers", async () => {
    await mount();
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    await startExport();
    const first = await startOpen("C:/data/b.parquet");
    expect([q(ASK) !== null, q(EXPORT_ASK)], "the changes first").toEqual([true, null]);
    await click(".open-over-changes-keep");
    expect(await first.done).toMatchObject({ code: "open.dropped" });
    expect([mocks.exportCancels, mocks.opens.length, q(EXPORT_ASK)], "Keep at the first: the export runs on").toEqual([[], 1, null]);

    await startOpen("C:/data/b.parquet");
    await click(".open-over-changes-go");
    expect([q(EXPORT_ASK) !== null, mocks.exportCancels], "then the export's question, with no cancel yet").toEqual([true, []]);
    await click(".open-during-export-cancel");
    expect([mocks.exportCancels.length, mocks.opens.length]).toEqual([1, 2]);
  });

  // RECORDED MUTATION for "Q10": in `answerOpenAsk` (App.tsx) answer the open true on "Keep this view". Expected failure: the host is called.
  it("Q10: Keep this view sends nothing to the host, for a file, a project and a recovery, and records one row", async () => {
    await mount([entry("0")]);
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    const from = consoleRecorder.count();
    const dropped = await startOpen("C:/data/b.parquet");
    expect(q(ASK)?.getAttribute("aria-label")).toBe(S4);
    expect(q(`${ASK} p`)?.textContent).toBe(S1);
    expect([...container.querySelectorAll(`${ASK} button`)].map((b) => b.textContent)).toEqual(["[P6 placeholder] Keep this view", "[P6 placeholder] Open anyway"]);
    await click(".open-over-changes-keep");
    expect(await dropped.done).toMatchObject({ code: "open.dropped" });
    expect(rows(from), "one row for the answer").toEqual(["dataset.openOverChanges"]);
    await click(OPEN_PROJECT);
    await click(".open-over-changes-keep");
    await click(RECOVER);
    await click(".open-over-changes-keep");
    expect([mocks.opens.length, mocks.reopens, mocks.recovers.length, q(ASK)]).toEqual([1, 0, 0, null]);
  });

  // RECORDED MUTATION for "Q11": in `confirmOpen` (App.tsx) do not look at the place. Expected failure: the second open reaches the host and no note shows.
  it("Q11 (C9, C10): while an open holds the place, Recover is disabled and another open is dropped with the note; its Cancel enables at once, and a refused open leaves Recover enabled", async () => {
    await mount([entry("0")]);
    const slow = deferred();
    mocks.openWaits.push(slow.promise);
    await startOpen("C:/data/a.parquet");
    expect(disabled(RECOVER)).toEqual([true]);
    const second = await startOpen("C:/data/b.parquet");
    expect(await second.done).toMatchObject({ code: "open.dropped" });
    expect([q(NOTE)?.textContent, mocks.opens.length]).toEqual([S6, 1]);
    await act(async () => void document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Shift", bubbles: true })));
    expect(q(NOTE), "gone at the next key").toBeNull();

    await click(".admission-open-cancel");
    expect([mocks.cancels.length, disabled(RECOVER)], "enabled at once").toEqual([1, [false]]);
    await act(async () => slow.reject(cancelledReply()));
    await settle();

    const refused = Promise.reject(new SkpCallError({ code: "engine.query", message: "refused", fields: {} }));
    refused.catch(() => {}); // taken by the next `openDataset`
    mocks.openWaits.push(refused);
    await startOpen("C:/data/c.parquet");
    expect([mocks.opens.length, disabled(RECOVER)]).toEqual([2, [false]]);
  });

  // RECORDED MUTATIONS for "Q15": (a) in openPlace.ts `blocks` look at the other side only. Expected failure: the second pick from the panel reaches the host.
  // (b) in openPlace.ts `blocks` look at the holder only. Expected failure: the second case's pick reaches the host while the cancelled run has not settled.
  it("Q15 (C13): of two picks from the panel the second is dropped with the note, and Recover stays disabled until the first run ends", async () => {
    await mount([entry("0")]);
    const [one, two, slow] = [deferred<string | null>(), deferred<string | null>(), deferred()];
    mocks.picks.push(one.promise, two.promise);
    mocks.openWaits.push(slow.promise);
    await click(OPEN_FILE);
    await click(OPEN_FILE);
    await act(async () => one.resolve("C:/data/a.parquet"));
    await settle();
    await act(async () => two.resolve("C:/data/b.parquet"));
    await settle();
    expect([mocks.opens, q(NOTE)?.textContent, disabled(RECOVER)]).toEqual([["C:/data/a.parquet"], S6, [true]]);
    await act(async () => slow.resolve());
    await settle();
    expect([mocks.opens.length, disabled(RECOVER)]).toEqual([1, [false]]);
  });

  it("Q15, second case: after the first run's Cancel, and before it has settled, a second pick of the panel is dropped with the note", async () => {
    await mount();
    const [one, two, slow] = [deferred<string | null>(), deferred<string | null>(), deferred()];
    mocks.picks.push(one.promise, two.promise);
    mocks.openWaits.push(slow.promise);
    await click(OPEN_FILE);
    await click(OPEN_FILE);
    await act(async () => one.resolve("C:/data/a.parquet"));
    await settle();
    await click(".admission-open-cancel");
    await act(async () => two.resolve("C:/data/b.parquet"));
    await settle();
    expect([mocks.opens, q(NOTE)?.textContent]).toEqual([["C:/data/a.parquet"], S6]);
    await act(async () => slow.reject(cancelledReply()));
    await settle();
    await startOpen("C:/data/c.parquet");
    expect(mocks.opens, "settled: its side opens again").toEqual(["C:/data/a.parquet", "C:/data/c.parquet"]);
  });

  // RECORDED MUTATION for "Q17": in AdmissionPanel.tsx do not read the place. Expected failure: Open is enabled while the list's run holds it.
  it("Q17 (C15): while the list's Recover runs, Open and Open project are disabled and /open answers busy; the list's Cancel frees the place", async () => {
    await mount([entry("0")]);
    mocks.recoverWaits.push(deferred().promise);
    await click(RECOVER);
    expect([...disabled(OPEN_FILE), ...disabled(OPEN_PROJECT)]).toEqual([true, true]);
    await act(async () => q<HTMLInputElement>(".command-input")!.focus());
    await type(".command-input", "/open");
    await act(async () => void q(".command-input")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true })));
    expect(q(".command-note")?.textContent).toBe(COMMAND_BUSY_NOTE);
    await click(".recovery-cancel");
    expect([...disabled(OPEN_FILE), ...disabled(OPEN_PROJECT)], "freed at the press").toEqual([false, false]);
  });

  // RECORDED MUTATION for "Q18": in `confirmOpen` (App.tsx) read `agreed` after the answer. Expected failure: the edit made while the question stood is not asked about.
  it("Q18: an edit made while the question about changes stands is asked about again after Open anyway", async () => {
    await mount();
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    await startOpen("C:/data/b.parquet");
    expect(q(ASK)).not.toBeNull();
    await setOutline("3");
    await click(".open-over-changes-go");
    expect([q(ASK) !== null, mocks.opens.length], "asked again, and no further open reached the host").toEqual([true, 1]);
    await click(".open-over-changes-go");
    expect([q(ASK), mocks.opens.length], "then it opens").toEqual([null, 2]);
  });

  // RECORDED MUTATIONS for "Q19": (a) in PanelQuestion.tsx focus a note as a question. Expected failure: the focus leaves the text field.
  // (b) in App.tsx add no `pointerdown` listener for the note. Expected failure: the note stands after the press.
  it("Q19: the note of a dropped open takes no focus, and goes at a press", async () => {
    await mount();
    const slow = deferred();
    mocks.openWaits.push(slow.promise);
    await startOpen("C:/data/a.parquet");
    const field = q<HTMLInputElement>(".command-input")!;
    await act(async () => field.focus());
    await startOpen("C:/data/b.parquet");
    expect([q(NOTE)?.textContent, q(NOTE)?.getAttribute("role")]).toEqual([S6, "status"]);
    expect(document.activeElement, "the focus stays in the text field").toBe(field);
    await act(async () => void document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true })));
    expect(q(NOTE), "gone at the press").toBeNull();
    await act(async () => slow.resolve());
    await settle();
  });

  // RECORDED MUTATIONS for "Q20": (a) in AdmissionPanel.tsx do not read the list's hold at re-link and the copy question. Expected failure: their buttons are live while the list's run holds.
  // (b) in `handleRelink` write the cancelled note whatever holds. Expected failure: the panel's run loses its Cancel button.
  it("Q20: while the list's run holds the place, re-link and the copy question are off; a re-link picker dismissed while a run of the panel holds leaves that run's Cancel", async () => {
    await mount([entry("0")]);
    const COPY = ".admission-reopen-question button", RELINK = ".admission-reopen-relink";
    mocks.reopenReplies.push({ question: { kind: "copy-or-same" } }, { not_found: { file_name: "parcels.parquet" } }, { not_found: { file_name: "parcels.parquet" } });
    await click(OPEN_PROJECT);
    expect(disabled(COPY)).toEqual([false, false, false]);
    const held = deferred();
    mocks.recoverWaits.push(held.promise);
    await click(RECOVER);
    expect(disabled(COPY), "the copy question, while the list's run holds").toEqual([true, true, true]);
    await click(".recovery-cancel");
    await act(async () => held.reject(cancelledReply()));
    await settle();

    await click(".admission-reopen-cancel");
    await click(OPEN_PROJECT);
    const again = deferred();
    mocks.recoverWaits.push(again.promise);
    await click(RECOVER);
    expect(disabled(RELINK), "re-link, while the list's run holds").toEqual([true]);
    await click(".recovery-cancel");
    await act(async () => again.reject(cancelledReply()));
    await settle();

    const picker = deferred<string | null>();
    mocks.picks.push(picker.promise);
    await click(RELINK);
    mocks.openWaits.push(deferred().promise);
    await startOpen("C:/data/a.parquet");
    await act(async () => picker.resolve(null));
    await settle();
    expect(q(".admission-open-cancel"), "the panel's run keeps its Cancel button").not.toBeNull();
  });

  // RECORDED MUTATION for "Q21": in `confirmOpen` (App.tsx) set the note whatever stands. Expected failure: the question is gone.
  it("Q21: a dropped open shows no note over a standing question", async () => {
    await mount([entry("0")]);
    await startOpen("C:/data/a.parquet");
    await applyFilter("zone = 'r'");
    const [one, two, slow] = [deferred<string | null>(), deferred<string | null>(), deferred()];
    mocks.picks.push(one.promise, two.promise);
    await click(OPEN_FILE);
    await click(OPEN_FILE);
    mocks.openWaits.push(slow.promise);
    await act(async () => one.resolve("C:/data/b.parquet"));
    await settle();
    await click(".open-over-changes-go");
    await click(".admission-open-cancel"); // the panel's run is cancelled and has not settled
    await click(RECOVER);
    expect(q(ASK), "the list's Recover asks").not.toBeNull();
    await act(async () => two.resolve("C:/data/c.parquet"));
    await settle();
    expect([q(ASK) !== null, q(NOTE), mocks.opens.length, mocks.recovers.length], "the question stands, no note, no further open").toEqual([true, null, 2, 0]);
    await act(async () => slow.reject(cancelledReply()));
    await settle();
  });
});
