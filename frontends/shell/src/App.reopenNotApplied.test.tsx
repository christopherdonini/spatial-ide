// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md §4 (T-R1 to T-R6): the Filter section after a reopen, through the REAL `App`,
 * `AdmissionPanel`, `FilterPanel` and `ClauseCards`. The harness is `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins, with
 * `openProject` answering from a queue. The two request boundaries are the form's §3 stand-ins, in the shape App calls: the baseline
 * `ViewportStreamManager.requestViewport(bbox, bboxCrs, undefined, filter)` and the candidate session's `reissueUnrestricted(bbox, filter)`. Each request is a
 * deferred that the test settles, recording the filter object it carried.
 */

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Four times the runner's own limit: beside a compile that keeps every processor busy, one of these tests was cut off at 5 seconds in three runs of five, with no assertion failed
// (state/consults/2027-01-02-the-test-of-the-not-applied-line-timed-on-a-quiet-machine-custodian-run.md, its second part).
vi.setConfig({ testTimeout: 20_000 });

type Reply = () => Promise<import("./skp/types").OpenProjectResponse>;
type Filter = import("./skp/types").Filter;
/** One request a stand-in received, in order: the filter object it carried, and the settle handles the test holds. */
type Req = { filter: Filter | null; resolve: (outcome: unknown) => void; fail: (error: unknown) => void };

const mocks = vi.hoisted(() => {
  const requests: Req[] = [];
  return {
    opens: 0,
    datasets: 0,
    /** What the next `openProject` answers, in order. */
    replies: [] as (() => Promise<import("./skp/types").OpenProjectResponse>)[],
    logs: [] as { level: string; message: string }[],
    requests,
    /** When set, `recordStep` fails with it. */
    recordStepFails: null as unknown,
    /** Both stand-ins' one request: a deferred that the test settles. */
    issue(filter: Filter | null | undefined): Promise<unknown> {
      return new Promise((resolve, fail) => {
        requests.push({ filter: filter ?? null, resolve, fail });
      });
    },
  };
});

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
    openDataset: async (): Promise<import("./skp/types").OpenDatasetResponse> => {
      mocks.opens += 1;
      const hex = mocks.opens.toString(16).padStart(32, "0");
      return { dataset: `ds_${hex}`, session: `sr_${hex}` };
    },
    openProject: async () => {
      const reply = mocks.replies.shift();
      if (reply === undefined) throw new Error("no reply queued for openProject");
      return reply();
    },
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
    closeDataset: async (): Promise<import("./skp/types").CloseDatasetResponse> => ({ cancelled_streams: 0 }),
    cancel: async (): Promise<import("./skp/types").CancelResponse> => ({ state: "requested" }),
    viewportQuery: async (): Promise<never> => {
      throw new Error("viewportQuery must not be reached directly -- both request boundaries are stood in for");
    },
    recordStep: async (): Promise<Record<string, never>> => {
      if (mocks.recordStepFails !== null) throw mocks.recordStepFails;
      return {};
    },
    saveProject: async (): Promise<import("./skp/types").SaveProjectResponse> => ({ project: "spatial://project/0000000000000000000000000000000a", history_mark: "written", project_relative: "carried" }),
  };
});

vi.mock("./skp/dialog", () => ({
  pickProjectFolder: async (): Promise<string | null> => "C:/projects/parcels",
  pickFile: async (): Promise<string | null> => null,
}));

vi.mock("./diagnostics/log", () => ({
  logSessionEvent: (level: string, message: string) => {
    mocks.logs.push({ level, message });
  },
}));

vi.mock("./skp/events", () => ({ listenDatasetSessionEnded: async () => () => {} }));

// The baseline boundary: `requestViewport(bbox, bboxCrs, undefined, filter)`, as `issueViewportQuery` calls it (App.tsx).
vi.mock("./streaming/viewportStreamManager", () => {
  class MockViewportStreamManager {
    requestViewport(_bbox?: unknown, _bboxCrs?: unknown, _nowMs?: unknown, filter?: Filter | null): Promise<unknown> {
      return mocks.issue(filter);
    }
    async cancelStream(): Promise<void> {}
    async stop(): Promise<void> {}
  }
  return { VIEWPORT_QUERY_MIN_INTERVAL_MS: 120, ViewportStreamManager: MockViewportStreamManager };
});

// The candidate boundary: `startCandidateArmSession(deps)` and the session's `reissueUnrestricted(bbox, filter)`, as App.tsx calls them.
vi.mock("./residency/candidateArmSession", () => ({
  startCandidateArmSession: () => ({
    manager: { queuedCount: 0, gridFrame: null, activeLevel: 1 },
    onViewportChanged: () => {},
    cancelPendingViewportChange: () => {},
    reissueUnrestricted: (_bbox: unknown, filter: Filter | null): Promise<unknown> => mocks.issue(filter),
    stop: async (): Promise<void> => {},
    relinquishFill: () => {},
  }),
}));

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

import App from "./App";
import { __resetResidencyArmForTests, setResidencyArm } from "./residency/residencyArm";
import { SkpCallError } from "./skp/client";
import { encodeHexF64 } from "./skp/codec";
import type { OpenedProject, ProjectWorkspace } from "./skp/types";
import { DEFAULT_STYLE_STATE, toStyleDocument } from "./style/document";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Arm = "baseline" | "candidate";
const ARMS: Arm[] = ["baseline", "candidate"];
const PROJECT = "spatial://project/0000000000000000000000000000000a";
const DIALECT = "duckdb-expr/0";
const filterOf = (predicate: string): Filter => ({ predicate, dialect: DIALECT });
/** §2.3's line, as ADV-2026-12-04-05 item 3 gives it. */
const notApplied = (predicate: string): string => `Saved with the project, not applied to the map: ${predicate}`;
const applied = (predicate: string): string => `Applied: ${predicate}`;

const A = `"zone" = 'a'`;
const B = `"zone" = 'b'`;
const C = `"id" > 5`;
const OFF_CARD = `"id" > 3`;

function workspace(over: Partial<ProjectWorkspace>): ProjectWorkspace {
  return {
    filter: null,
    clauses: [],
    style: { ...toStyleDocument(DEFAULT_STYLE_STATE) },
    view: { centre: [encodeHexF64(2_600_321.5), encodeHexF64(1_200_654.5)], zoom: encodeHexF64(6.5) },
    ...over,
  };
}

/** The saved states a reopen carries: the card branch (one card on, one off), the filter-only branch, and cards of which none is on. */
const CARDS = { name: "cards", shown: A as string | null, workspace: workspace({ filter: filterOf(A), clauses: [{ text: A, enabled: true }, { text: OFF_CARD, enabled: false }] }) };
const FILTER_ONLY = { name: "filter alone", shown: B as string | null, workspace: workspace({ filter: filterOf(B), clauses: [] }) };
const NONE_ENABLED = { name: "no card on", shown: null as string | null, workspace: workspace({ filter: null, clauses: [{ text: A, enabled: false }] }) };

/** An `opened` reply on a new dataset handle. */
function opened(over: Partial<OpenedProject>): Reply {
  return async () => {
    mocks.datasets += 1;
    const hex = (0x100 + mocks.datasets).toString(16).padStart(32, "0");
    return {
      opened: { project: PROJECT, dataset: `ds_${hex}`, session: `sr_${hex}`, workspace: workspace({}), view: { state: "applies" }, check: { observed: [], admission: [] }, lineage: { folder_file: "absent", previous_file: null }, ...over },
    };
  };
}

describe("App: the Filter section after a reopen says Applied only for a filter whose map request was issued, through the real App", () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;

  /** Mounts App on `arm` (the arm is fixed for a mounted App, as `setResidencyArm` says). */
  function start(arm: Arm): void {
    stop();
    expect(setResidencyArm(arm)).toEqual({ ok: true });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(<App />);
    });
  }
  function stop(): void {
    if (root === null || container === null) return;
    act(() => {
      root!.unmount();
    });
    container.remove();
    root = null;
    container = null;
    window.__SPATIAL_E2E__ = undefined;
    __resetResidencyArmForTests();
  }

  beforeEach(() => {
    Object.assign(mocks, { opens: 0, datasets: 0, recordStepFails: null });
    mocks.replies.length = 0;
    mocks.logs.length = 0;
    mocks.requests.length = 0;
  });
  afterEach(stop);

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container!.querySelector<T>(selector);
  /** The two lines, in order: the not-applied line and the Applied line, each as its text or null. */
  const lines = (): (string | null)[] => [q(".filter-not-applied")?.textContent ?? null, q(".filter-active")?.textContent ?? null];
  const settle = () => act(async () => {
    for (let i = 0; i < 4; i += 1) await new Promise((resolve) => setTimeout(resolve, 0));
  });
  async function click(selector: string): Promise<void> {
    const button = q<HTMLButtonElement>(selector);
    if (button === null) throw new Error(`no element matches ${selector}`);
    await act(async () => button.click());
    await settle();
  }
  function setValue(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    act(() => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  /** The panel's Apply, with `text` typed in its input. */
  async function applyText(text: string): Promise<void> {
    setValue(q<HTMLInputElement>(".filter-predicate")!, text);
    await click(".filter-apply");
  }
  /** One `/filter` sent from the command bar: a card added. */
  async function addCard(condition: string): Promise<void> {
    const bar = q<HTMLInputElement>(".command-input")!;
    act(() => bar.focus());
    setValue(bar, `/filter ${condition}`);
    await act(async () => {
      bar.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }));
    });
    await settle();
  }
  const last = (): Req => mocks.requests[mocks.requests.length - 1];
  /** Reopens `saved` and answers its first look's request (the request the reopen's admission issued). `asks`: the view holds changes, so a question is expected and answered Open anyway; the click fails if none came. */
  async function reopenTo(saved: { workspace: ProjectWorkspace }, asks = false): Promise<Req> {
    const before = mocks.requests.length;
    mocks.replies.push(opened({ workspace: saved.workspace }));
    await click(".admission-open-project");
    if (asks) await click(".open-over-changes-go");
    expect(mocks.requests.length, "the reopen's first look was issued").toBe(before + 1);
    return mocks.requests[before];
  }
  async function issue(request: Req): Promise<void> {
    await act(async () => request.resolve({ kind: "issued", streamHandle: "st_1" }));
    await settle();
  }
  async function refuse(request: Req, code: string): Promise<void> {
    await act(async () => request.fail(new SkpCallError({ code, message: `refused: ${code}`, fields: {} })));
    await settle();
  }
  const linesOf = (shown: string | null): (string | null)[] => (shown === null ? [null, null] : [notApplied(shown), null]);

  // RECORDED MUTATION for T-R1 (M1): `FilterPanel` renders the Applied line whenever `appliedFilter` is not null, ignoring the new prop. Expected failure: `.filter-active` is present.
  it("T-R1 (baseline arm): a reopen whose first look is refused shows the not-applied line and no Applied line, with saved cards and with a saved filter alone", async () => {
    start("baseline");
    for (const saved of [CARDS, FILTER_ONLY, NONE_ENABLED]) {
      const first = await reopenTo(saved);
      expect(first.filter?.predicate ?? null, `${saved.name}: the first look carries the saved filter`).toBe(saved.shown);
      await refuse(first, "skp.filter_unknown_column");
      expect(lines(), saved.name).toEqual(linesOf(saved.shown));
    }
  });

  // RECORDED MUTATION for T-R2 (M2): `handleReopened` sets no mark. Expected failure: `.filter-not-applied` is null.
  it("T-R2 (candidate arm): the same, through the session's first look", async () => {
    start("candidate");
    for (const saved of [CARDS, FILTER_ONLY]) {
      const first = await reopenTo(saved);
      expect(first.filter?.predicate ?? null, `${saved.name}: the first look carries the saved filter`).toBe(saved.shown);
      await refuse(first, "skp.filter_unknown_column");
      expect(lines(), saved.name).toEqual(linesOf(saved.shown));
    }
  });

  // RECORDED MUTATION for T-R3 (M3): neither the baseline seam (`issueViewportQuery`'s `.then`) nor the candidate wrapper around `reissueUnrestricted` clears the mark.
  // Expected failure: the not-applied line after `issued`.
  it("T-R3 (both arms): the not-applied line stands while the first look is in flight, and its issued outcome turns it into Applied", async () => {
    for (const arm of ARMS) {
      start(arm);
      for (const saved of [CARDS, FILTER_ONLY]) {
        const first = await reopenTo(saved);
        expect(lines(), `${arm}, ${saved.name}: in flight`).toEqual(linesOf(saved.shown));
        await issue(first);
        expect(lines(), `${arm}, ${saved.name}: issued`).toEqual([null, applied(saved.shown!)]);
      }
    }
  });

  // RECORDED MUTATION for T-R4 (M4): `commitFilterChange` does not clear the mark. Expected failure: the Apply case shows the not-applied line with the new predicate.
  it("T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line", async () => {
    start("candidate");
    const refusedReopen = async (asks = false): Promise<void> => refuse(await reopenTo(CARDS, asks), "skp.filter_unknown_column");

    await refusedReopen();
    await click(".filter-clear");
    expect(last().filter, "Clear sends no filter").toBeNull();
    await issue(last());
    expect(lines(), "Clear, issued").toEqual([null, null]);

    await refusedReopen(true);
    await applyText(`"zone" = 'z'`);
    expect(last().filter?.predicate, "Apply sends its text").toBe(`"zone" = 'z'`);
    await issue(last());
    expect(lines(), "Apply, issued").toEqual([null, applied(`"zone" = 'z'`)]);

    await refusedReopen(true);
    await click(".clause-switch");
    expect(last().filter, "the one card off sends no filter").toBeNull();
    await issue(last());
    expect(lines(), "card change, issued").toEqual([null, null]);
  });

  // RECORDED MUTATION for T-R5 (M5): at the candidate arm's `issueQueryRef`, App binds `session.reissueUnrestricted` directly, as at the base, not the wrapper.
  // Expected failure: candidate, the not-applied line after an issued recovery.
  it("T-R5 (both arms): a refused Apply's recovery re-issue of the saved filter, when issued, turns the line into Applied; when refused, the line stands", async () => {
    for (const arm of ARMS) {
      start(arm);
      mocks.logs.length = 0;
      // The recovery issued: the saved filter was never carried to an issued outcome, so the line stands until the recovery is issued.
      const first = await reopenTo(CARDS);
      await refuse(first, "skp.too_many_pending_streams");
      expect(lines(), `${arm}: the first look refused`).toEqual([notApplied(A), null]);
      await applyText(`"nope" = 1`);
      expect(last().filter?.predicate, `${arm}: the Apply's own request`).toBe(`"nope" = 1`);
      await refuse(last(), "skp.filter_unknown_column");
      const recovery = last();
      expect(recovery.filter, `${arm}: the recovery sends the marked object`).toBe(first.filter);
      expect(lines(), `${arm}: the recovery in flight`).toEqual([notApplied(A), null]);
      await issue(recovery);
      expect(lines(), `${arm}: the recovery issued`).toEqual([null, applied(A)]);

      // The recovery refused: the line stands, and the recovery's failure is logged.
      const second = await reopenTo(FILTER_ONLY);
      await refuse(second, "skp.too_many_pending_streams");
      await applyText(`"nope" = 1`);
      await refuse(last(), "skp.filter_unknown_column");
      expect(last().filter, `${arm}: the recovery sends the second reopen's marked object`).toBe(second.filter);
      await refuse(last(), "skp.too_many_pending_streams");
      expect(lines(), `${arm}: the recovery refused`).toEqual([notApplied(B), null]);
      expect(mocks.logs.filter((l) => l.level === "filter-recovery-failed"), `${arm}: the recovery's failure is logged`).toHaveLength(1);
    }
  });

  // RECORDED MUTATION for T-R6 (M6): `commitFilterChange` clears the mark only when the committed filter `===` the marked object. Expected failure: the same-text Apply shows the not-applied line.
  it("T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line", async () => {
    for (const arm of ARMS) {
      start(arm);
      // A reopen whose first look is issued.
      await issue(await reopenTo(CARDS));
      expect(lines(), `${arm}: first look issued`).toEqual([null, applied(A)]);

      // The first look refused, then an Apply of the saved predicate's exact text: a new object with an equal predicate.
      const first = await reopenTo(CARDS);
      await refuse(first, "skp.filter_unknown_column");
      await applyText(A);
      expect(last().filter?.predicate, `${arm}: the Apply sends the saved text`).toBe(A);
      expect(last().filter, `${arm}: and a new object`).not.toBe(first.filter);
      await issue(last());
      expect(lines(), `${arm}: same-text Apply issued`).toEqual([null, applied(A)]);

      // The first look held, then a second card added through the bar: the cards' combination is issued.
      await reopenTo(CARDS, true);
      await addCard(C);
      expect(last().filter?.predicate, `${arm}: the bar's request carries the combination`).toBe(`(${A}) AND (${C})`);
      await issue(last());
      expect(lines(), `${arm}: card change issued`).toEqual([null, applied(`(${A}) AND (${C})`)]);
    }
  });

  const MARK = "qzMARKqz";
  const markedRefusal = (code: string): SkpCallError => new SkpCallError({ code, message: `${MARK} message`, fields: { column: MARK, detail: MARK } });
  const logged = (level: string): string[] => mocks.logs.filter((l) => l.level === level).map((l) => l.message);

  // RECORDED MUTATION for "T5": `applyFilter`'s recovery line takes `recoveryError.message` again. Expected failure: the marked word is in the line.
  it("a_failed_recovery_leaves_its_code_and_no_text", async () => {
    const start5 = "re-issuing the last successfully-issued query after a refused Apply also failed: ";
    for (const arm of ARMS) {
      for (const [error, kept] of [
        [markedRefusal("skp.filter_unknown_column"), "skp.filter_unknown_column {}"],
        [new Error(`invalid argument ${MARK}`), "unknown {}"],
      ] as const) {
        start(arm);
        mocks.logs.length = 0;
        await refuse(await reopenTo(FILTER_ONLY), "skp.too_many_pending_streams");
        await applyText(`"nope" = 1`);
        await refuse(last(), "skp.filter_unknown_column");
        await act(async () => last().fail(error));
        await settle();
        expect(logged("filter-recovery-failed"), arm).toEqual([start5 + kept]);
      }
    }
  });

  // RECORDED MUTATION for "T6": the step queue's log call in App takes `text` again. Expected failure: the marked word is in the line.
  it("a_step_that_was_not_recorded_leaves_its_action_and_code_and_the_screen_keeps_the_text", async () => {
    start("baseline");
    await issue(await reopenTo(FILTER_ONLY));
    for (const [error, predicate, kept] of [
      [markedRefusal("skp.session_history_unwritable"), A, "skp.session_history_unwritable {}"],
      [new Error(`disk ${MARK}`), C, "unknown {}"],
    ] as const) {
      mocks.logs.length = 0;
      mocks.recordStepFails = error;
      await applyText(predicate);
      await issue(last());
      expect(logged("step-record-not-confirmed")).toEqual([`filter.apply: ${kept}`]);
      expect(q(".record-notice")?.textContent, "the screen keeps the text").toContain(MARK);
    }
  });
});
