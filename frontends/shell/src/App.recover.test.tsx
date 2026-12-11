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
    viewportQuery: async (): Promise<never> => {
      throw new Error("viewportQuery must not be reached directly -- ViewportStreamManager is mocked at the module boundary");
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
vi.mock("./residency/candidateArmSession", () => ({
  startCandidateArmSession: () => ({
    manager: { queuedCount: 0, gridFrame: null, activeLevel: 1 },
    onViewportChanged: () => {},
    cancelPendingViewportChange: () => {},
    reissueUnrestricted: (_bbox?: unknown, filter?: { predicate: string } | null): Promise<unknown> => {
      mocks.requests.push(filter ?? null);
      return (mocks.reissueReply ?? (async () => ({ kind: "issued", streamHandle: "st_1" })))();
    },
    stop: async (): Promise<void> => {},
    relinquishFill: () => {},
  }),
}));

vi.mock("./canvas/WorkingCanvas", () => {
  const MockWorkingCanvas = forwardRef<import("./canvas/WorkingCanvas").WorkingCanvasHandle, import("./canvas/WorkingCanvas").WorkingCanvasProps>(function MockWorkingCanvas(props, ref) {
    mocks.styles.push(props.style);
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

import App from "./App";
import { CHANGED_TEXT, PROJECT_OFFER_TEXT } from "./project/RecoveryOffer";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { SkpCallError } from "./skp/client";
import { encodeHexF64 } from "./skp/codec";
import type { Filter, RecoverableRecord, RecoverSessionResponse, ReopenCheck } from "./skp/types";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";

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
/** A reopen of a project whose saved filter is `saved`, on the dataset a project's record binds to. */
const reopenedWith = (saved: Filter): (() => Promise<import("./skp/types").OpenProjectResponse>) => async () => ({
  opened: {
    project: "spatial://project/0000000000000000000000000000000a",
    dataset: "ds_00000000000000000000000000000002",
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

  beforeEach(() => {
    Object.assign(mocks, { listed: [], lists: [], recovers: [], recoverReply: null, reopenReply: null, recorded: [], requests: [], styles: [], reissueReply: null });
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
});
