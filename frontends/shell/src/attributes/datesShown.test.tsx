// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md section 4, T11: the real `FeatureTab` and the real `TableTab` show a date column as the same text. Only the SKP client, the two streaming clients and the log are
 * replaced (the harness of `table/TableTab.test.tsx`); the batch is the helper's IPC with raw stored days, and both places read it through the real `decodeBatch`, `readRow` and `displayValue`.
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] }) }));
const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", () => ({ startStream: startStreamMock }));
vi.mock("../diagnostics/log", () => ({ logSessionEvent: vi.fn() }));

import { decodeBatch, ENCODING_POLYGON } from "../canvas/decodeBatch";
import { FeatureTab } from "../feature/FeatureTab";
import type { FeatureTabProps } from "../feature/FeatureTab";
import type { StreamSink } from "../streaming/transport";
import TableTab from "../table/TableTab";
import type { TableTabProps } from "../table/TableTab";
import { TableSource } from "../table/tableSource";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import type { SelectionMembers } from "../workspace/selection";
import { ATTRIBUTE_NULL_MARKER, readRow } from "./values";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const flush = (): Promise<void> => act(async () => new Promise<void>((resolve) => setTimeout(resolve, 0)));
const sinkOf = (handle: string): StreamSink => startStreamMock.mock.calls.find((call) => call[0].ticketHandle === handle)![0].sink as StreamSink;
const NO_MEMBERS: SelectionMembers = new Map();

/** Three rows of one date column, as stored: 19797 (2024-03-15), -1 (1969-12-31) and a missing value. */
const IDS = [1n, 2n, 3n];
const DAYS: Array<number | null> = [19797, -1, null];
const SHOWN = ["2024-03-15", "1969-12-31", ATTRIBUTE_NULL_MARKER];

let featureContainer: HTMLDivElement;
let tableContainer: HTMLDivElement;
let featureRoot: Root;
let tableRoot: Root;
let source: TableSource;

beforeEach(() => {
  viewportQueryMock.mockReset().mockImplementation(async () => ({ stream: "sh_1", expires_in_ms: 30_000 }));
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  source = new TableSource({ dataset: "ds_x", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: ["d"], onSessionEnded: vi.fn() });
  featureContainer = document.createElement("div");
  tableContainer = document.createElement("div");
  document.body.append(featureContainer, tableContainer);
  featureRoot = createRoot(featureContainer);
  tableRoot = createRoot(tableContainer);
});
afterEach(() => {
  act(() => {
    featureRoot.unmount();
    tableRoot.unmount();
  });
  source.dispose();
  featureContainer.remove();
  tableContainer.remove();
});

describe("a date column in both places (DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md section 4, T11)", () => {
  // RECORDED MUTATION (M10, this form, section 4): in `readCell` (values.ts), `days: raw as number`. Expected failure: the library's milliseconds are read as days, and neither place shows the date.
  // OBSERVED AT baf555170 (M10, applied alone, run, reverted): T11 red: "the Table's cells: id, then the date: expected [ '1', ...(5) ] to deeply equal [ '1', '2024-03-15', '2', ...(3) ]".
  // RECORDED MUTATION (M11, this form, section 4): in `isReadableAttributeType` (values.ts), remove the date clause. Expected failure: `decodeBatch` throws at the date column, before any text is compared.
  // OBSERVED AT baf555170 (M11, applied alone, run, reverted): T11 red on the decode's error before its comparison: "Cannot read attribute field \"d\": the map does not support its type (Date32<DAY>)."
  // RECORDED MUTATION (M12, this form, section 4): in `displayValue` (values.ts), the `date` case returns `String(value.days)`. Expected failure: both places show the stored day as a number.
  // OBSERVED AT baf555170 (M12, applied alone, run, reverted): T11 red: "the Table's cells: id, then the date: expected [ '1', '19797', '2', '-1', ...(1) ] to deeply equal [ '1', '2024-03-15', '2', ...(3) ]"; T8 red ("day 0: expected '0' to be '1970-01-01'") and T9 red ("day -2147483648: expected '-2147483648' to be 'Day -2147483648, outside the years 1 ...'") in values.test.ts.
  // The recorded mutations M10, M11 and M12 above are the mutations of this test, `the Feature tab and the Table show a date as the same text`.
  it("the Feature tab and the Table show a date as the same text", async () => {
    const { ipc, encoding } = attributeBatchIpc(IDS, [{ name: "d", kind: "date32", values: DAYS }]);

    // The Table: the stream's batch is decoded by the real source and the real grid draws it.
    const table: TableTabProps = {
      source,
      shown: true,
      exportHeld: false,
      sessionEnded: false,
      viewFilter: null,
      members: NO_MEMBERS,
      columns: ["d"],
      residentIdsStreamedUnder: () => new Set<bigint>(),
      mapSettled: true,
      recordScopeSet: vi.fn(),
      recordCancel: vi.fn(),
    };
    act(() => tableRoot.render(<TableTab {...table} />));
    await flush();
    sinkOf("sh_1").onBatch(ipc, true);
    sinkOf("sh_1").onTerminal({ kind: "Completed", detail: "" });
    await flush();
    const cells = [...tableContainer.querySelectorAll('[role="gridcell"]')].map((cell) => cell.textContent ?? "");
    expect(cells, "the Table's cells: id, then the date").toEqual(["1", SHOWN[0], "2", SHOWN[1], "3", SHOWN[2]]);

    // The Feature tab: the same batch through `decodeBatch` and `readRow`, one inspected feature at a time.
    const batch = decodeBatch("sh_f", 0, ipc, "geometry", encoding, ["d"], null);
    const featureShows: string[] = [];
    IDS.forEach((id, row) => {
      const props: FeatureTabProps = {
        inspected: { pick: { streamHandle: "sh_f", batchSeq: 0, id, anchor: null }, bounds: { xmin: 0, ymin: 0, xmax: 1, ymax: 1 }, row: readRow(batch, row) },
        projection: { projected: ["d"], notProjected: [], leftOut: 0 },
        pinned: false,
        inspectedStatus: null,
        lastClick: null,
        counts: { selected: 0, outsideView: null, inViewNotDrawn: null, reason: null },
        notice: null,
        onPin: vi.fn(),
        onZoomToSelection: vi.fn(),
        onClearSelection: vi.fn(),
      };
      act(() => featureRoot.render(<FeatureTab {...props} />));
      featureShows.push(featureContainer.querySelector(".feature-attribute-value")?.textContent ?? "(no value cell)");
    });
    expect(featureShows, "the Feature tab's value for each feature").toEqual(SHOWN);
    expect(featureShows, "the same text in both places").toEqual([cells[1], cells[3], cells[5]]);
  });
});
