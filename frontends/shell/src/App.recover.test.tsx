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
  /** The record of each `discardRecoverable` call, in order. */
  discards: [] as string[],
  /** The `publishExport` calls made, and the keys of every `publishCancel`. */
  exports: 0,
  exportCancels: [] as string[],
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
    discardRecoverable: async (record: string) => {
      mocks.discards.push(record);
      return {};
    },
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

vi.mock("./publish/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./publish/client")>()),
  subscribePublishProgress: () => () => {},
  publishSummary: async () => ({
    status: "summary",
    summary: { source_name: "parcels.parquet", source_content_hash: "sha256:a", style_hash: "sha256:b", grantor: "operator", row_scope: "the whole file", filter_scope: null, outcome_summary: "a folder", published_columns: "id", class_words: "words", class_line: "class 3", summary_digest: "sha256:d" },
  }),
  publishExport: () => {
    mocks.exports += 1;
    return new Promise(() => {}); // a run that stands until the test ends
  },
  publishCancel: async (key: string) => {
    mocks.exportCancels.push(key);
    return true;
  },
}));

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
import { consoleRecorder, isGuiActionEntry } from "./console/recorder";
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
    Object.assign(mocks, { listed: [], lists: [], recovers: [], recoverReply: null, reopenReply: null, recorded: [], discards: [], exports: 0, exportCancels: [], requests: [], styles: [], reissueReply: null, realSession: false, deps: [], session: null, queries: [], queryReply: null, sinks: [], viewChanged: null });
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

  /** The question's lines, in the order they are shown. */
  const asked = (): string[] => texts(".discard-ask p");
  const q = (selector: string): HTMLElement | null => container.querySelector<HTMLElement>(selector);
  /** The Console's rows of one action since the mark `from`. */
  const rows = (from: number, action = "recovery.discardAsked") => consoleRecorder.entries().slice(from).filter(isGuiActionEntry).filter((entry) => entry.action === action).length;
  /** A press on a Discard of a list, the first by default, with the focus a button takes with it. */
  async function pressDiscard(index = 0): Promise<void> {
    const button = container.querySelectorAll<HTMLButtonElement>(".recovery-discard")[index]!;
    await act(async () => {
      button.focus();
      button.click();
    });
    await settle();
  }
  const OTHER = `unsaved-${"1".repeat(32)}`;
  const THIRD = `unsaved-${"2".repeat(32)}`;
  /** The start's list holds these records; each is of the same file and time, so their entries have the same words. */
  const startList = (...records: RecoverableRecord[]) => mocks.lists.push(async () => ({ records, more: false }));
  const Q2 = "[P6 placeholder] Discard removes the changes that the app keeps on this computer for this entry. The app has no Undo for that.";

  // RECORDED MUTATION for "T2": in `discard` (RecoveryOffer.tsx) give `discardEntry` the record of the list's first entry in place of the pressed one. Expected failure: the first record is discarded twice.
  // RECORDED MUTATION for "T2, second": in `discard` count the entries that are not answered only. Expected failure: the second question has no "Entry 2 of 2".
  it("the_answer_discards_the_record_of_the_press_after_the_list_has_changed", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER));
    await mount();
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    await click(".discard-ask-go");
    expect(mocks.discards).toEqual([UNSAVED]);
    await pressDiscard(); // the second entry's: the first has no button now
    expect(asked()[0], "the answered entry is counted").toBe("[P6 placeholder] Entry 2 of 2 in this list:");
    const toggle = `.top-bar-toggle[aria-controls="${q(".region-layers")!.id}"]`;
    await click(toggle);
    expect(q(".panel-question")!.hidden, "Layers is closed and the block with it").toBe(true);
    await click(toggle);
    await click(".discard-ask-go");
    expect(mocks.discards).toEqual([UNSAVED, OTHER]);
  });

  // RECORDED MUTATION for "T3": in App.tsx let the question's Keep button answer yes. Expected failure: the record is discarded.
  // RECORDED MUTATION for "T3, second": in `answerDiscard` (App.tsx) do not write the row. Expected failure: no `recovery.discardAsked` row.
  it("keep_and_escape_discard_nothing_and_leave_the_entry_as_it_was", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER));
    await mount();
    const from = consoleRecorder.count();
    const unchanged = (after: string) => {
      expect(mocks.discards, `nothing is sent ${after}`).toEqual([]);
      expect([container.querySelectorAll(".recovery-discard").length, texts(".recovery-answered"), q(".discard-ask")], `the entry is as it was ${after}`).toEqual([2, [], null]);
    };
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect(document.activeElement, "the focus is on the block, not on a button").toBe(q(".panel-question"));
    await click(".discard-ask-keep");
    unchanged("after Keep");
    expect(rows(from), "one row for Keep").toBe(1);
    await pressDiscard();
    await act(async () => void q(".panel-question")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    await settle();
    unchanged("after Escape");
    expect(document.activeElement, "Escape gives the focus back to the pressed Discard").toBe(container.querySelector(".recovery-discard"));
    expect(rows(from), "one row for Escape").toBe(2);
    await pressDiscard();
    await click(".discard-ask-go");
    expect([mocks.discards, rows(from)], "one row for Discard").toEqual([[UNSAVED], 3]);
  });

  // RECORDED MUTATIONS for "T4", each alone: (a) the start's list gives no place line (Q1); (b) a project's entry gives none (Q1b); (c) the question leaves out the entry's words.
  // Expected failure under each: the question's lines differ.
  it("two_entries_with_the_same_words_are_told_apart_by_their_place", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER));
    await mount();
    const [words, twin] = texts(".recovery-entry-text");
    expect(twin, "the two entries have the same words").toBe(words);
    await pressDiscard(0);
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect(asked()).toEqual(["[P6 placeholder] Entry 1 of 2 in this list:", words, Q2]);
    expect(q(".discard-ask")!.getAttribute("aria-label")).toBe("[P6 placeholder] Question before a Discard");
    expect(texts(".discard-ask button")).toEqual(["[P6 placeholder] Keep", "[P6 placeholder] Discard"]);
    await click(".discard-ask-keep");
    await pressDiscard(1);
    expect(asked()).toEqual(["[P6 placeholder] Entry 2 of 2 in this list:", words, Q2]);

    // One later-version entry alone in the start's list, and a project's later-version entry: the same words in both.
    await act(async () => root.unmount());
    root = createRoot(container);
    const later = (record: string): RecoverableRecord => ({ record, file_name: null, last_step_at: null, steps: 0, data: { state: "cannot-be-offered", reason: "later-version" } });
    startList(later(UNSAVED));
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [later(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    const [start, project] = texts(".recovery-entry-text");
    expect(project).toBe(start);
    await pressDiscard(0);
    expect(asked(), "one entry alone shows no place").toEqual([start, Q2]);
    await click(".discard-ask-keep");
    await pressDiscard(1);
    expect(asked(), "a project's entry").toEqual(["[P6 placeholder] The entry of the project that is open:", project, Q2]);
  });

  // RECORDED MUTATION for "T5": in App.tsx's `ask`, answer a standing Discard's question yes. Expected failure: the second press discards.
  // RECORDED MUTATIONS for "T5, second", each alone: (a) App.tsx gives `DiscardAsk` no `key`; (b) `ask` uses the standing question's number again. Expected failure under each: the Discard button is the same element.
  it("a_second_press_on_the_same_discard_asks_anew_and_discards_nothing", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER));
    await mount();
    const from = consoleRecorder.count();
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    const first = q(".discard-ask-go");
    expect(first).not.toBeNull();
    await pressDiscard();
    expect([mocks.discards, rows(from)], "nothing is discarded, and the replaced question writes no row").toEqual([[], 0]);
    expect(q(".discard-ask-go"), "the second question's Discard is another element").not.toBe(first);
    await click(".discard-ask-go");
    expect([mocks.discards, rows(from)], "one yes, one call").toEqual([[UNSAVED], 1]);
  });

  // RECORDED MUTATION for "T6": in `RecoveryOffer` do not call `drop` at unmount. Expected failure: the question still stands.
  it("a_projects_discard_question_goes_when_another_project_takes_its_place", async () => {
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    let release!: (reply: import("./skp/types").OpenProjectResponse) => void;
    mocks.reopenReply = () => new Promise<import("./skp/types").OpenProjectResponse>((resolve) => { release = resolve; });
    await click(".admission-open-project"); // the other project's open is held in flight
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect(q(".discard-ask")).not.toBeNull();
    await act(async () => release(await reopenedWith(null, "ds_00000000000000000000000000000003")()));
    await settle();
    expect(container.querySelector(".working-canvas-stub")?.getAttribute("data-dataset"), "the other project is on the map").toBe("ds_00000000000000000000000000000003");
    expect([q(".panel-question"), mocks.discards], "the question is gone and nothing is removed").toEqual([null, []]);
  });

  // RECORDED MUTATION for "T7": in `recover` (RecoveryOffer.tsx) the project's Recover does not call `drop`. Expected failure: the question still stands.
  it("a_projects_recover_answers_its_standing_discard_question_no", async () => {
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect(q(".discard-ask")).not.toBeNull();
    await click(".recovery-recover");
    expect(mocks.recovers, "the Recover goes on").toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
    expect([q(".panel-question"), mocks.discards], "the question is gone and nothing is removed").toEqual([null, []]);
  });

  // RECORDED MUTATION for "T8": in `confirmOpen` (App.tsx) neither answer nor take down a standing Discard's question. Expected failure: the question still stands.
  it("an_open_that_begins_answers_a_standing_discard_question_no", async () => {
    startList(recordOf(UNSAVED));
    mocks.reopenReply = reopenedWith(null);
    await mount();
    const from = consoleRecorder.count();
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect(q(".discard-ask")).not.toBeNull();
    await click(".admission-open-project");
    expect(container.querySelector(".working-canvas-stub")?.getAttribute("data-dataset"), "the open went on").toBe("ds_00000000000000000000000000000002");
    expect([q(".panel-question"), mocks.discards, rows(from)], "the question is gone, nothing is removed, no row").toEqual([null, [], 0]);
    expect(container.querySelector<HTMLButtonElement>(".recovery-discard")!.disabled, "the entry is as it was").toBe(false);
  });

  // RECORDED MUTATION for "T9": in `dropOpen` (App.tsx) answer the open's question yes. Expected failure: `recover_session` is called for the second entry.
  it("a_press_on_discard_answers_the_question_of_an_open_no_and_then_asks", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER), recordOf(THIRD));
    mocks.recoverReply = recovered(none);
    await mount();
    await click(".recovery-recover"); // nothing is on the map yet, so no question
    await click(".recovery-recover"); // the recovered filter is saved nowhere, so this one asks
    expect(q(".open-over-changes-ask"), "the list's own Recover asks").not.toBeNull();
    await pressDiscard(1);
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect([q(".open-over-changes-ask"), q(".discard-ask") !== null], "that question goes, the Discard's comes").toEqual([null, true]);
    expect(mocks.recovers, "nothing more is recovered").toEqual([{ record: UNSAVED, dataset: null }]);
    await click(".discard-ask-go");
    expect([mocks.discards, mocks.recovers.length]).toEqual([[THIRD], 1]);
  });

  // RECORDED MUTATION for "T9, second case": in App.tsx's `ask`, answer a standing question yes. Expected failure: the project is opened.
  it("a_press_on_discard_answers_the_question_of_an_open_no_and_then_asks, second case: an open of the panel", async () => {
    startList(recordOf(UNSAVED), recordOf(OTHER));
    mocks.recoverReply = recovered(none);
    let reopens = 0;
    const reply = reopenedWith(null);
    mocks.reopenReply = () => ((reopens += 1), reply());
    await mount();
    await click(".recovery-recover");
    await click(".admission-open-project");
    expect(q(".open-over-changes-ask"), "Open project asks about changes").not.toBeNull();
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    expect([q(".open-over-changes-ask"), q(".discard-ask") !== null], "that question goes, the Discard's comes").toEqual([null, true]);
    expect([reopens, container.querySelector(".working-canvas-stub")?.getAttribute("data-dataset")], "no project is opened").toEqual([0, "ds_00000000000000000000000000000001"]);
  });

  // RECORDED MUTATION for "T10": in App.tsx let the question's Discard button answer through `answerOpenAsk`. Expected failure: no discard call.
  // RECORDED MUTATION for "T10, second": keep the question's object as `ask` made it, and in `answerDiscard` compare that object, not the number. Expected failure: no discard call.
  it("an_export_reported_while_a_discards_question_stands_leaves_it_to_be_answered", async () => {
    startList(recordOf(UNSAVED));
    mocks.reopenReply = reopenedWith(null);
    await mount();
    await click(".admission-open-project");
    const from = consoleRecorder.count();
    await pressDiscard();
    expect(mocks.discards, "nothing before the answer").toEqual([]);
    await click(".publish-disclosure");
    await click('input[name="publish-scope"][value="whole"]');
    await click(".publish-open");
    expect(mocks.exports, "an export runs").toBe(1);
    expect(q(".discard-ask"), "the question stands").not.toBeNull();
    await click(".discard-ask-go");
    expect([mocks.discards, mocks.exportCancels], "one discard, no cancel").toEqual([[UNSAVED], []]);
    expect([rows(from), rows(from, "dataset.openDuringExport")], "the Discard's row and no export's").toEqual([1, 0]);
  });

  // RECORDED MUTATION for "T12": in `handleRecovered` (App.tsx) do not write the `null` baseline. Expected failure: no question.
  it("after_a_recover_at_a_start_that_changes_no_value_the_next_open_asks", async () => {
    startList(recordOf(UNSAVED));
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000001",
      opened: { session: "sr_00000000000000000000000000000001", check: none },
      steps: [{ action: "style.set", params: { property: "fillOpacity", value: DEFAULT_STYLE_STATE.fillOpacity } }],
    });
    mocks.reopenReply = reopenedWith(null);
    await mount();
    await click(".recovery-recover");
    expect(mocks.styles.at(-1)?.fillOpacity, "the step changes no value").toBe(DEFAULT_STYLE_STATE.fillOpacity);
    await click(".admission-open-project");
    expect(q(".open-over-changes-ask")).not.toBeNull();
  });

  // RECORDED MUTATION for "T-5": in PanelQuestion.tsx's `onPointerDown` the stored box reads the button as it is at each reading (change L, PanelQuestion.test.tsx). Expected failure: the other button lies under the pointer.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "Keep still lies under the pointer: expected 'discard-ask-go' to be 'discard-ask-keep'". Reverted.
  // RECORDED MUTATION for "T-5, L2": the stored box gives the box of the press while the pointer lies inside it, and the button's box now otherwise. Expected failure: the same.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "Keep still lies under the pointer: expected 'discard-ask-go' to be 'discard-ask-keep'". Reverted.
  it("press place: the pointer rests on the Discard question's Keep, the list moves up, and the click still answers Keep", async () => {
    let entry: [number, number] = [200, 221];
    const observed: [Element, () => void][] = [];
    vi.stubGlobal("ResizeObserver", class {
      report: () => void;
      constructor(report: () => void) {
        this.report = report;
      }
      observe(target: Element) {
        observed.push([target, this.report]);
      }
      unobserve() {}
      disconnect() {}
    });
    // Given boxes: the panel from 40 to 300, the entry's Discard, and the question's buttons above the block's foot, wherever the block's end and height put it.
    const boxes = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const block = this.closest<HTMLElement>(".panel-question");
      const foot = block?.dataset.side === "top" ? 40 + parseFloat(block.style.maxHeight) : 300;
      const [top, bottom] = this.classList.contains("region-layers") ? [40, 300] : this.classList.contains("recovery-discard") ? entry : this.classList.contains("discard-ask-keep") ? [foot - 58, foot - 37] : this.classList.contains("discard-ask-go") ? [foot - 29, foot - 8] : [0, 0];
      return { top, bottom, left: 0, right: 200, width: 200, height: bottom - top, x: 0, y: top } as DOMRect;
    });
    try {
      const pointer = (type: string, selector: string, y: number) => act(async () => void q(selector)!.dispatchEvent(new MouseEvent(type, { bubbles: true, detail: 1, clientX: 100, clientY: y })));
      const under = () => [...container.querySelectorAll<HTMLElement>(".discard-ask button")].find((button) => button.getBoundingClientRect().top <= 144 && 144 < button.getBoundingClientRect().bottom)?.className;
      startList(recordOf(UNSAVED));
      await mount();
      await pointer("pointermove", ".recovery-discard", 210);
      await pointer("pointerdown", ".recovery-discard", 210);
      await pressDiscard();
      await pointer("pointermove", ".discard-ask-keep", 144);
      expect(under(), "the pointer rests on Keep").toBe("discard-ask-keep");
      entry = [171, 192];
      await act(async () => observed.filter(([target]) => target.classList.contains("region-layers")).forEach(([, report]) => report()));
      expect(under(), "Keep still lies under the pointer").toBe("discard-ask-keep");
      await pointer("click", ".discard-ask-keep", 144);
      await settle();
      expect([mocks.discards, q(".discard-ask")], "no record is removed, and the question is gone").toEqual([[], null]);
    } finally {
      boxes.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  // RECORDED MUTATION for "T-10": in App.tsx's `drop`, do not compare the list. Expected failure: the question is gone.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "the question stands: expected null not to be null". Reverted.
  it("press place: a project's Recover leaves the Discard question of the start's list standing", async () => {
    startList(recordOf(UNSAVED));
    mocks.reopenReply = reopenedWith(null);
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    mocks.recoverReply = projectRecordWith(filterOf("zone = 'a'"));
    await pressDiscard();
    await act(async () => container.querySelectorAll<HTMLButtonElement>(".recovery-recover")[1]!.click());
    await settle();
    expect(mocks.recovers, "the project's Recover ran").toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
    expect(q(".discard-ask"), "the question stands").not.toBeNull();
    await click(".discard-ask-go");
    expect(mocks.discards, "it removes the start's record").toEqual([UNSAVED]);
  });
});
