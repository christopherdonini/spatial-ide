// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md section 4: S-4, S-5 and S-6, the recovery offer through the REAL `App`. The harness is `App.reopen.test.tsx`'s (the SKP transport, the stream
 * manager and the WebGL canvas are stand-ins), with the client's three recovery commands answering from the test and `recordStep` logged.
 */

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  /** Each `listRecoverable` call's argument, in order, and what the next calls answer. */
  listed: [] as (string | null)[],
  lists: [] as (() => Promise<import("./skp/types").ListRecoverableResponse>)[],
  recovers: [] as { record: string; dataset: string | null }[],
  recoverReply: null as null | (() => Promise<import("./skp/types").RecoverSessionResponse>),
  reopenReply: null as null | (() => Promise<import("./skp/types").OpenProjectResponse>),
  recorded: [] as unknown[],
  requests: [] as ({ predicate: string } | null)[],
  styles: [] as import("./style/document").StyleState[],
  /** The reply the candidate-arm stand-in's `reissueUnrestricted` gives for a request: `null` is an issued reply. */
  reissueReply: null as null | (() => Promise<unknown>),
  /** T5 to T7 (Amendment 86): `true` gives App the real candidate session, over the kernel boundary below; `deps` is each session App constructed was given, `session` the real one. */
  realSession: false,
  deps: [] as Parameters<typeof import("./residency/candidateArmSession").startCandidateArmSession>[0][],
  session: null as null | import("./residency/candidateArmSession").CandidateArmSession,
  /** The real session's requests (a tile's has a null row limit) and the answer each gets; `sinks` are the streams it started, `viewChanged` the canvas's report of a camera change. */
  queries: [] as { tile: boolean; filter: { predicate: string } | null }[],
  queryReply: null as null | ((tile: boolean) => Promise<{ stream: string }>),
  sinks: [] as { handle: string; sink: import("./streaming/transport").StreamSink }[],
  viewChanged: null as null | ((bbox: import("./canvas/viewportBbox").AuthoritativeBbox) => void),
}));

vi.mock("./skp/client", () => {
  class SkpCallError extends Error {
    readonly skpError: import("./skp/types").SkpError;
    constructor(skpError: import("./skp/types").SkpError) {
      super(skpError.message);
      this.skpError = skpError;
    }
  }
  return {
    SkpCallError,
    listRecoverable: async (dataset: string | null) => {
      mocks.listed.push(dataset);
      return (mocks.lists.shift() ?? (async () => ({ records: [], more: false })))();
    },
    recoverSession: async (record: string, _cancelKey: string, dataset: string | null) => {
      mocks.recovers.push({ record, dataset });
      return mocks.recoverReply!();
    },
    discardRecoverable: async () => ({}),
    openProject: async () => mocks.reopenReply!(),
    openDataset: async () => ({ dataset: "ds_x", session: "sr_x" }),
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
    viewportQuery: async (_dataset: string, _bbox: unknown, _crs: unknown, limit: unknown, filter: { predicate: string } | null) => {
      if (mocks.queryReply === null) throw new Error("viewportQuery must not be reached directly -- ViewportStreamManager is mocked at the module boundary");
      mocks.queries.push({ tile: limit === null, filter });
      return mocks.queryReply(limit === null);
    },
    recordStep: async (dataset: string, intent: unknown) => {
      mocks.recorded.push({ dataset, intent });
      return {};
    },
    saveProject: async () => ({ project: "spatial://project/0000000000000000000000000000000a", history_mark: "written", project_relative: "carried" }),
  };
});

vi.mock("./skp/dialog", () => ({ pickProjectFolder: async () => "C:/projects/parcels", pickFile: async () => null }));
vi.mock("./diagnostics/log", () => ({ logSessionEvent: () => {} }));
vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async () => () => {} }));
vi.mock("./streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] }) }));
vi.mock("./streaming/adapterWs", () => ({
  startStream: (opts: { ticketHandle: string; sink: import("./streaming/transport").StreamSink }) => {
    mocks.sinks.push({ handle: opts.ticketHandle, sink: opts.sink });
    return { cancel: () => {}, stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } };
  },
}));

vi.mock("./streaming/viewportStreamManager", () => {
  class MockViewportStreamManager {
    requestViewport(_bbox?: unknown, _bboxCrs?: unknown, _nowMs?: unknown, filter?: { predicate: string } | null): Promise<unknown> {
      mocks.requests.push(filter ?? null);
      return Promise.resolve({ kind: "issued", streamHandle: "st_1" });
    }
    async cancelStream(): Promise<void> {}
    async stop(): Promise<void> {}
  }
  return { VIEWPORT_QUERY_MIN_INTERVAL_MS: 120, ViewportStreamManager: MockViewportStreamManager };
});

// The candidate-arm session boundary, for S-15, S-16 and Amendment 85's T1, T2 and T4 (the file's `beforeEach` keeps the baseline arm). A stand-in on the model of `App.lateResult.test.tsx`'s: it is not the real candidate session, and what that
// session does around a refused request is not under this test. Its `reissueUnrestricted` records the request's filter as the baseline manager's mock does and gives the reply `mocks.reissueReply` holds.
// With `mocks.realSession` set (Amendment 86's T5 and T6, whose point is the real session's own issue of a tile request) it hands App the real session; every other test runs the stand-in. `mocks.deps` keeps what each construction was given.
vi.mock("./residency/candidateArmSession", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./residency/candidateArmSession")>();
  return {
    ...actual,
    startCandidateArmSession: (deps: Parameters<typeof actual.startCandidateArmSession>[0]) => {
      mocks.deps.push(deps);
      if (mocks.realSession) return (mocks.session = actual.startCandidateArmSession(deps));
      return {
        manager: { queuedCount: 0, gridFrame: null, activeLevel: 1 },
        onViewportChanged: () => {},
        cancelPendingViewportChange: () => {},
        reissueUnrestricted: (_bbox?: unknown, filter?: { predicate: string } | null): Promise<unknown> => {
          mocks.requests.push(filter ?? null);
          return (mocks.reissueReply ?? (async () => ({ kind: "issued", streamHandle: "st_1" })))();
        },
        stop: async (): Promise<void> => {},
        relinquishFill: () => {},
      };
    },
  };
});

vi.mock("./canvas/WorkingCanvas", () => {
  const MockWorkingCanvas = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, import("./canvas/WorkingCanvas").WorkingCanvasProps>(function MockWorkingCanvas(props, ref) {
    mocks.styles.push(props.style);
    mocks.viewChanged = props.onViewportChanged;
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
        pushTileBatch: () => ({ rowsAdmitted: 0, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: { xmin: 0, ymin: 0, xmax: 0, ymax: 0 }, batchExtent: null }),
        clearTile: () => {},
        clearAllTiles: () => {},
        residentIdsStreamedUnder: () => new Set<bigint>(),
        isTileResidentInCandidateSet: () => false,
        isTileCompleteInCandidateSet: () => false,
        markTilePartial: () => {},
        markTileComplete: () => {},
        markTileResidentEmpty: () => {},
        establishTileGridContext: () => {},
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
import { CHANGED_TEXT, PROJECT_OFFER_TEXT } from "./project/RecoveryOffer";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { SkpCallError } from "./skp/client";
import { encodeHexF64 } from "./skp/codec";
import type { Filter, RecoverableRecord, RecoverSessionResponse, ReopenCheck } from "./skp/types";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";
import { tileBbox } from "./canvas/tileGrid";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const UNSAVED = `unsaved-${"0".repeat(32)}`;
const PROJECT_RECORD = "0".repeat(32);
const AT = "2026-11-27T10:15:30.000Z";
const recordOf = (record: string): RecoverableRecord => ({ record, file_name: "parcels.parquet", last_step_at: AT, steps: 2, data: { state: "found" } });
const recovered = (check: ReopenCheck): (() => Promise<RecoverSessionResponse>) => async () => ({
  dataset: "ds_00000000000000000000000000000001",
  opened: { session: "sr_00000000000000000000000000000001", check },
  steps: [
    { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } },
    { action: "style.set", params: { property: "fillOpacity", value: 0.5 } },
  ],
});
const none: ReopenCheck = { observed: [], admission: [] };
const filterOf = (predicate: string): Filter => ({ dialect: "duckdb-expr/0", predicate });
/** A reopen of a project whose saved filter is `saved` (none for `null`), on the dataset a project's record binds to (`dataset`, by default the one the record tests use). */
const reopenedWith = (saved: Filter | null, dataset = "ds_00000000000000000000000000000002"): (() => Promise<import("./skp/types").OpenProjectResponse>) => async () => ({
  opened: {
    project: "spatial://project/0000000000000000000000000000000a",
    dataset,
    session: "sr_00000000000000000000000000000002",
    workspace: { filter: saved, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
    view: { state: "applies" },
    check: { observed: [], admission: [] },
    lineage: { folder_file: "absent", previous_file: null },
  },
});
/** A project's record (`opened: null`) whose one step applies `filter`. */
const projectRecordWith = (filter: Filter): (() => Promise<RecoverSessionResponse>) => async () => ({
  dataset: "ds_00000000000000000000000000000002",
  opened: null,
  steps: [{ action: "filter.apply", params: { filter } }],
});
/** A request that is refused, as the candidate-arm stand-in's `reissueReply` gives it. */
const refusedRequest = async (): Promise<never> => {
  throw new SkpCallError({ code: "skp.filter_unknown_column", message: "no such column", fields: { column: "zone" } });
};
const RECOVERED_NOT_APPLIED = "Recovered, not applied to the map: zone = 'a'";

describe("App: the recovery offer (the recovery offer's Part 1), through the real App", () => {
  let container: HTMLDivElement;
  let root: Root;
  let streams = 0;

  beforeEach(() => {
    Object.assign(mocks, { listed: [], lists: [], recovers: [], recoverReply: null, reopenReply: null, recorded: [], requests: [], styles: [], reissueReply: null, realSession: false, deps: [], session: null, queries: [], queryReply: null, sinks: [], viewChanged: null });
    streams = 0;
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
  const texts = (selector: string): string[] => [...container.querySelectorAll(selector)].map((el) => el.textContent ?? "");
  async function mount(): Promise<void> {
    await act(async () => root.render(<App />));
    await settle();
  }
  async function click(selector: string): Promise<void> {
    const button = container.querySelector<HTMLButtonElement>(selector);
    if (button === null) throw new Error(`no element matches ${selector}`);
    await act(async () => button.click());
    await settle();
  }

  // RECORDED MUTATION for S-4: in `handleRecovered` each returned step is also sent through `recordStep`. Expected failure: a step was recorded.
  it("recover_applies_the_steps_and_records_none", async () => {
    mocks.lists.push(async () => ({ records: [recordOf(UNSAVED)], more: false }));
    mocks.recoverReply = recovered(none);
    await mount();
    await click(".recovery-recover");
    expect(mocks.recovers).toEqual([{ record: UNSAVED, dataset: null }]);
    expect(mocks.requests.at(-1), "the first look runs under the recovered filter").toEqual({ dialect: "duckdb-expr/0", predicate: "zone = 'a'" });
    expect(mocks.styles.at(-1)?.fillOpacity, "the recovered style applies").toBe(0.5);
    expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
  });

  // RECORDED MUTATION for S-5: App asks for the project's record only at mount (no call after an `opened` reopen). Expected failure: the second list call is absent.
  it("a_reopen_asks_for_its_projects_record", async () => {
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    expect(mocks.listed).toEqual([null, "ds_00000000000000000000000000000002"]);
    expect(texts(".recovery-entry-text")).toEqual([PROJECT_OFFER_TEXT.replace("{time}", new Date(AT).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }))]);
  });

  // RECORDED MUTATION for S-6: the check a recover returns is not raised as a notice. Expected failure: no notice shows.
  it("recover_shows_the_check_it_returns", async () => {
    mocks.lists.push(async () => ({ records: [recordOf(UNSAVED)], more: false }));
    mocks.recoverReply = recovered({ observed: ["size"], admission: ["crs"] });
    await mount();
    await click(".recovery-recover");
    expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.replace("{file}", "parcels.parquet").replace("{components}", "size, crs")]);
  });

  // RECORDED MUTATION for S-14: in `handleRecovered`, the `commit(...)` call guarded by `next !== null`, so the `next === null` arm does not make the recovered filter the view's active filter. Expected failure: the last request carries no recovered filter.
  it("recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none", async () => {
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000002",
      opened: null,
      steps: [
        { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } },
        { action: "style.set", params: { property: "fillOpacity", value: 0.5 } },
      ],
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    await click(".recovery-recover");
    expect(mocks.recovers).toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
    expect(mocks.requests.at(-1), "the recovered filter is queried on the open").toEqual({ dialect: "duckdb-expr/0", predicate: "zone = 'a'" });
    expect(mocks.styles.at(-1)?.fillOpacity, "the recovered style applies").toBe(0.5);
    expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
  });

  // RECORDED MUTATION for T3 (Amendment 85): the mark for a recovered filter is written with the origin of a reopen. Expected failure: the "Saved with the project" words in place of the new line.
  // RECORDED MUTATION for S-15: in `handleRecovered`, the `next === null` arm issues its query and does not report the outcome (`reportViewportOutcome(` replaced by `void (`). Expected failure: no `viewport-refusal` condition stands.
  it("a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000002",
      opened: null,
      steps: [{ action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } }],
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    mocks.reissueReply = async () => {
      throw new SkpCallError({ code: "skp.filter_unknown_column", message: "no such column", fields: { column: "zone" } });
    };
    await click(".recovery-recover");
    expect(container.querySelector(".canvas-refusal .admission-refusal-code")?.textContent, "the refusal stands as a viewport-refusal condition").toBe("skp.filter_unknown_column");
    expect(texts(".filter-not-applied"), "the recovered filter stays the view's filter, shown as not applied").toEqual([RECOVERED_NOT_APPLIED]);
    expect(texts(".filter-active"), "and no Applied line stands").toEqual([]);
    expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
  });

  // RECORDED MUTATION for S-16: in `handleRecovered`, the `next === null` arm issues its query inside the loop again, once for each `filter.apply` step. Expected failure: the count of requests made after Recover (two where one is asserted).
  it("a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000002",
      opened: null,
      steps: [
        { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } },
        { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'b'" } } },
      ],
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    mocks.reissueReply = async () => {
      throw new SkpCallError({ code: "skp.filter_unknown_column", message: "no such column", fields: { column: "zone" } });
    };
    const before = mocks.requests.length;
    await click(".recovery-recover");
    const after = mocks.requests.slice(before);
    expect(after, "one request is made after Recover, not one for each filter step").toHaveLength(1);
    expect(after[0], "the request is under the last step's filter").toEqual({ dialect: "duckdb-expr/0", predicate: "zone = 'b'" });
    expect(container.querySelector(".canvas-refusal .admission-refusal-code")?.textContent, "the refusal stands as a viewport-refusal condition").toBe("skp.filter_unknown_column");
  });

  // RECORDED MUTATION for T1 (Amendment 85): the mark's write for a recovered filter removed from `handleRecovered`'s project's-record arm. Expected failure: the "Saved with the project" line is there.
  it("a_recovered_filter_issued_after_a_reopen_whose_saved_filter_was_refused_is_applied_and_not_called_saved_with_the_project", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(filterOf("zone = 'x'"));
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    mocks.reissueReply = refusedRequest;
    await click(".admission-open-project");
    expect(texts(".filter-not-applied"), "the reopen's first look was refused: the saved filter is shown as not applied").toEqual(["Saved with the project, not applied to the map: zone = 'x'"]);
    mocks.reissueReply = null;
    await click(".recovery-recover");
    expect(mocks.requests.at(-1), "the recovered filter's request is issued").toEqual(filterOf("zone = 'a'"));
    expect(texts(".filter-not-applied"), "no \"Saved with the project\" line stands").toEqual([]);
    expect(texts(".filter-active"), "the recovered filter is applied").toEqual(["Applied: zone = 'a'"]);
  });

  // RECORDED MUTATION for T2 (Amendment 85): the panel shows the "Applied:" line for a recovery's mark, as for no mark. Expected failure: no "Recovered, not applied to the map:" line.
  it("a_refused_recovered_filter_after_a_refused_reopen_is_shown_as_recovered_and_not_as_saved_with_the_project", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(filterOf("zone = 'x'"));
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    mocks.reissueReply = refusedRequest;
    await click(".admission-open-project");
    await click(".recovery-recover");
    expect(mocks.requests.at(-1), "the recovered filter's request is issued, and refused").toEqual(filterOf("zone = 'a'"));
    expect(texts(".filter-not-applied"), "the recovered filter is shown under the recovery's line").toEqual([RECOVERED_NOT_APPLIED]);
    expect(container.textContent, "no \"Saved with the project\" line stands").not.toContain("Saved with the project");
    expect(texts(".filter-active"), "and no Applied line stands").toEqual([]);
  });

  // RECORDED MUTATION for T4 (Amendment 85): the mark's write removed from the arm that opens its own data (`next !== null`). Expected failure: no "Recovered, not applied to the map:" line (the panel shows "Applied:" in its place).
  it("a_recovery_that_opens_its_own_data_shows_a_refused_first_look_as_not_applied", async () => {
    setResidencyArm("candidate");
    mocks.lists.push(async () => ({ records: [recordOf(UNSAVED)], more: false }));
    mocks.recoverReply = recovered(none);
    mocks.reissueReply = refusedRequest;
    await mount();
    await click(".recovery-recover");
    expect(texts(".filter-not-applied"), "the refused first look is shown under the recovery's line").toEqual([RECOVERED_NOT_APPLIED]);
    expect(texts(".filter-active"), "and no Applied line stands").toEqual([]);
  });

  it("a_recovery_that_opens_its_own_data_shows_an_issued_first_look_as_applied", async () => {
    setResidencyArm("candidate");
    mocks.lists.push(async () => ({ records: [recordOf(UNSAVED)], more: false }));
    mocks.recoverReply = recovered(none);
    await mount();
    await click(".recovery-recover");
    expect(mocks.requests.at(-1), "the first look runs under the recovered filter").toEqual(filterOf("zone = 'a'"));
    expect(texts(".filter-active"), "the issued first look is shown as applied").toEqual(["Applied: zone = 'a'"]);
    expect(texts(".filter-not-applied"), "and no not-applied line stands").toEqual([]);
  });

  // Amendment 86 (F1 of PR 370's narrow read at 16e91a5f): the mark's end rule at the tile requests. T5 and T6 run the REAL candidate session (`mocks.realSession`) over the mocked kernel boundary.
  const exhausted = () => new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: { class: "admission", capacity: "4" } });
  /** What the real session's requests get: a ticket, or `engine.connections_exhausted`, for the untiled looks and for the tile requests. */
  function answerQueries(untiled: "issued" | "refused", tiles: "issued" | "refused"): void {
    mocks.queryReply = async (tile) => {
      if ((tile ? tiles : untiled) === "refused") throw exhausted();
      return { stream: `sh_${(streams += 1)}` };
    };
  }
  const sinkOf = (handle: string) => mocks.sinks.find((s) => s.handle === handle)!.sink;
  /** A project is opened, its first look (stream `sh_1`) delivers a batch and completes: the open has its grid frame, and no filter. */
  async function openWithFrame(): Promise<void> {
    mocks.realSession = true;
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(null);
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    answerQueries("issued", "issued");
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    await act(async () => {
      sinkOf("sh_1").onBatch(new Uint8Array([1]), true);
      sinkOf("sh_1").onTerminal({ kind: "Completed", detail: "" });
    });
    expect(mocks.session?.manager.gridFrame, "the open has its grid frame").not.toBeNull();
  }
  /** A camera change: the canvas reports a box inside one tile of the frame, and the session's debounce runs out. */
  async function panWithinATile(): Promise<void> {
    const { manager } = mocks.session!;
    const box = tileBbox(manager.gridFrame!, manager.activeLevel, { row: 0, col: 0 });
    const [qx, qy] = [(box.xmax - box.xmin) / 4, (box.ymax - box.ymin) / 4];
    await act(async () => {
      mocks.viewChanged!({ xmin: box.xmin + qx, ymin: box.ymin + qy, xmax: box.xmax - qx, ymax: box.ymax - qy });
      await new Promise((resolve) => setTimeout(resolve, 200));
    });
    await settle();
  }

  // RECORDED MUTATION for T5 (Amendment 86): the tile site's report removed (App's `onTileRequestIssued` passed no more). Expected failure: the not-applied line still stands.
  it("a_tile_request_issued_under_a_recovered_filter_whose_look_was_refused_ends_the_not_applied_line", async () => {
    await openWithFrame();
    answerQueries("refused", "issued");
    await click(".recovery-recover");
    expect(texts(".filter-not-applied"), "the refused request leaves the recovered filter shown as not applied").toEqual([RECOVERED_NOT_APPLIED]);
    await panWithinATile();
    expect(mocks.queries.filter((q) => q.tile).at(-1)?.filter, "the camera change issues a tile request under the recovered filter").toEqual(filterOf("zone = 'a'"));
    await act(async () => sinkOf(`sh_${streams}`).onBatch(new Uint8Array([2]), true));
    expect(texts(".filter-not-applied"), "the issued tile request ends the not-applied line").toEqual([]);
    expect(texts(".filter-active"), "and the Applied line shows the filter").toEqual(["Applied: zone = 'a'"]);
  });

  // RECORDED MUTATION for T8 (Amendment 87): the call in the stream manager's terminal callback that reports the issued tile request, removed. Expected failure: the not-applied line still stands.
  it("a_tile_stream_that_completes_with_no_batch_under_a_recovered_filter_ends_the_not_applied_line", async () => {
    await openWithFrame();
    answerQueries("refused", "issued");
    await click(".recovery-recover");
    expect(texts(".filter-not-applied"), "the refused request leaves the recovered filter shown as not applied").toEqual([RECOVERED_NOT_APPLIED]);
    await panWithinATile();
    expect(mocks.queries.filter((q) => q.tile).at(-1)?.filter, "the camera change issues a tile request under the recovered filter").toEqual(filterOf("zone = 'a'"));
    await act(async () => sinkOf(`sh_${streams}`).onTerminal({ kind: "Completed", detail: "" }));
    expect(texts(".filter-not-applied"), "the tile stream's terminal, with no batch, ends the not-applied line").toEqual([]);
    expect(texts(".filter-active"), "and the Applied line shows the filter").toEqual(["Applied: zone = 'a'"]);
  });

  // RECORDED MUTATION for T6 (Amendment 86): the report moved from the issue (the manager's batch and terminal callbacks) to the plan (the loop over the plan's issued tiles). Expected failure: the not-applied line is gone.
  it("tile_requests_that_are_all_refused_leave_the_not_applied_line_standing", async () => {
    await openWithFrame();
    answerQueries("refused", "refused");
    await click(".recovery-recover");
    await panWithinATile();
    expect(mocks.queries.filter((q) => q.tile).length, "the camera change asks for tiles under the recovered filter, and each is refused").toBeGreaterThan(0);
    expect(texts(".filter-not-applied"), "no tile was issued: the line stands").toEqual([RECOVERED_NOT_APPLIED]);
    expect(texts(".filter-active"), "and no Applied line stands").toEqual([]);
  });

  // RECORDED MUTATION for T7 (Amendment 86): the tile site's report gives the mark's own filter in place of the filter its request carried. Expected failure: in the other-filter case the not-applied line is gone.
  it("a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing", async () => {
    setResidencyArm("candidate");
    mocks.reissueReply = refusedRequest;
    mocks.reopenReply = reopenedWith(null);
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    const first = mocks.deps.at(-1)!;
    await click(".recovery-recover");
    expect(texts(".filter-not-applied"), "the recovered filter is shown as not applied").toEqual([RECOVERED_NOT_APPLIED]);
    await act(async () => first.onTileRequestIssued!(filterOf("zone = 'a'")));
    expect(texts(".filter-not-applied"), "a tile request carrying another filter object, equal in value, ends nothing").toEqual([RECOVERED_NOT_APPLIED]);

    mocks.reopenReply = reopenedWith(null, "ds_00000000000000000000000000000003");
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    await click(".open-over-changes-go"); // the first project's recovered filter is in no project, so the app asks
    await click(".recovery-recover");
    expect(texts(".filter-not-applied"), "the second open's recovered filter is shown as not applied").toEqual([RECOVERED_NOT_APPLIED]);
    await act(async () => first.onTileRequestIssued!(mocks.requests.at(-1)! as Filter));
    expect(texts(".filter-not-applied"), "the marked filter object, reported by the first open's session, ends nothing").toEqual([RECOVERED_NOT_APPLIED]);
    expect(texts(".filter-active"), "and no Applied line stands").toEqual([]);
  });

  // History: red when run without a mark at 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1 by the seam piece, at "the second open's filter is untouched by the late reply"; the fix removes the expected-failure mark.
  // RECORDED MUTATION M1: delete the guard `if (next === null && askedFor !== admittedDatasetRef.current) return;` from `handleRecovered`.
  // OBSERVED AT d5ecda40f7e7cd4e08ef6d055a10be62a61f13bb (the product commit, this test's text in the working tree): this test FAILED, AssertionError: the second open's filter is untouched by the late reply: expected [ 'Applied: zone = \'a\'' ] to deeply equal [ 'Applied: zone = \'q\'' ]. Reverted after observing.
  it("N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    let release!: (reply: RecoverSessionResponse) => void;
    mocks.recoverReply = () => new Promise<RecoverSessionResponse>((resolve) => { release = resolve; });
    await click(".recovery-recover");
    expect(mocks.recovers, "the first project's Recover is held in flight").toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000b",
        dataset: "ds_00000000000000000000000000000003",
        session: "sr_00000000000000000000000000000003",
        workspace: { filter: filterOf("zone = 'q'"), clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    await click(".admission-open-project");
    expect(container.querySelector(".working-canvas-stub")?.getAttribute("data-dataset"), "the second open is on the map").toBe("ds_00000000000000000000000000000003");
    expect(container.querySelector(".recovery-recover"), "the first project's offer is gone").toBeNull();
    expect(texts(".filter-active"), "the second open's own filter is applied").toEqual(["Applied: zone = 'q'"]);
    const styleBefore = mocks.styles.at(-1);
    const requestsBefore = mocks.requests.length;
    await act(async () =>
      release({
        dataset: "ds_00000000000000000000000000000002",
        opened: null,
        steps: [
          { action: "filter.apply", params: { filter: filterOf("zone = 'a'") } },
          { action: "style.set", params: { property: "fillOpacity", value: 0.5 } },
        ],
      })
    );
    await settle();
    expect(mocks.recorded, "no step is recorded for the late reply").toEqual([]);
    expect(texts(".filter-active"), "the second open's filter is untouched by the late reply").toEqual(["Applied: zone = 'q'"]);
    expect(texts(".filter-not-applied"), "no recovered filter is shown on the second open").toEqual([]);
    expect(mocks.styles.at(-1), "the second open's style is untouched by the late reply").toEqual(styleBefore);
    expect(mocks.requests.slice(requestsBefore), "no query is issued for the second open under the first project's filter").not.toContainEqual(filterOf("zone = 'a'"));
  });

  /** The second project, Q, whose saved filter is `zone = 'q'`, on the dataset after the first project's. */
  const reopenedQ = reopenedWith(filterOf("zone = 'q'"), "ds_00000000000000000000000000000003");
  const recoverButtons = (): HTMLButtonElement[] => [...container.querySelectorAll<HTMLButtonElement>(".recovery-recover")];

  // RECORDED MUTATION M2 (delete `if (openInFlight) return;` and the `openInFlight` term of Recover's `disabled` in `RecoveryOffer`) and M3 (delete `AdmissionPanel`'s report effect).
  // OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its first disabled assertion under each (w-23-m2.log and w-24-m3.log). Reverted after observing.
  it("N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    let release!: (reply: import("./skp/types").OpenProjectResponse) => void;
    mocks.reopenReply = () => new Promise<import("./skp/types").OpenProjectResponse>((resolve) => { release = resolve; });
    await click(".admission-open-project");
    expect(recoverButtons().map((button) => button.disabled), "Recover cannot be clicked while another open is in flight").toEqual([true]);
    await click(".recovery-recover");
    expect(mocks.recovers, "no record is asked for while the other open is in flight").toEqual([]);
    await act(async () => release(await reopenedQ()));
    await settle();
    expect(container.querySelector(".recovery-recover"), "the first project's offer is gone").toBeNull();
    expect(texts(".filter-active"), "the second open shows its own filter").toEqual(["Applied: zone = 'q'"]);
    expect(mocks.recovers, "the record is still not asked for").toEqual([]);
  });

  // RECORDED MUTATION M2 (delete `if (openInFlight) return;` and the `openInFlight` term of Recover's `disabled` in `RecoveryOffer`), M4 (delete the start offer's report effect in `RecoveryOffer`) and M6 (`App` gives the project's offer the start offer's report).
  // OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its disabled assertion under each (w-23-m2.log, w-25-m4.log and w-27-m6.log). Reverted after observing.
  it("N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(null);
    mocks.lists.push(async () => ({ records: [recordOf(UNSAVED)], more: false }));
    await mount();
    let release!: (reply: RecoverSessionResponse) => void;
    mocks.recoverReply = () => new Promise<RecoverSessionResponse>((resolve) => { release = resolve; });
    await click(".recovery-recover");
    expect(mocks.recovers, "the start offer's Recover is held in flight").toEqual([{ record: UNSAVED, dataset: null }]);
    // The list's run holds the one place, so Open project is disabled until its Cancel; the run has still not settled.
    await click(".recovery-cancel");
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    expect(recoverButtons().length, "the start offer's entry and the project's offer both show Recover").toBe(2);
    expect(recoverButtons()[1]!.disabled, "the project's Recover cannot be clicked while the start offer's open is in flight").toBe(true);
    await act(async () => recoverButtons()[1]!.click());
    await settle();
    await act(async () => release(await recovered(none)()));
    await settle();
    expect(mocks.recovers, "only the start record was asked for").toEqual([{ record: UNSAVED, dataset: null }]);
  });

  // RECORDED MUTATION M2 (delete `if (openInFlight) return;` and the `openInFlight` term of Recover's `disabled` in `RecoveryOffer`), M3 (delete `AdmissionPanel`'s report effect) and M5 (`AdmissionPanel`'s report effect returns while `state.kind === "refused"`).
  // RECORDED MUTATION M2, M3 and M5, OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its first disabled assertion under M2 and M3, and at "Recover can be clicked again after the other open is refused" under M5 (w-23-m2.log, w-24-m3.log and w-26-m5.log). Reverted after observing.
  it("N-1's fix: when the other open is refused, the project's Recover can be clicked again", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    let refuse!: (error: Error) => void;
    mocks.reopenReply = () => new Promise<import("./skp/types").OpenProjectResponse>((_resolve, reject) => { refuse = reject; });
    await click(".admission-open-project");
    expect(recoverButtons().map((button) => button.disabled), "Recover cannot be clicked while another open is in flight").toEqual([true]);
    await act(async () => refuse(new SkpCallError({ code: "skp.open_project_panicked", message: "the open failed", fields: {} })));
    await settle();
    expect(container.querySelector(".working-canvas-stub")?.getAttribute("data-dataset"), "the first project is still on the map").toBe("ds_00000000000000000000000000000002");
    expect(recoverButtons().map((button) => button.disabled), "Recover can be clicked again after the other open is refused").toEqual([false]);
  });
});
