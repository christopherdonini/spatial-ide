// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { beforeEach, describe, expect, it, vi } from "vitest";

// The table ceiling's measurement (PLAN node table-max-attribute-bytes-measurement; its form,
// governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md, §4). Each test feeds one declared dataset of
// synthetic batches to a real `TableSource` up to TABLE_MAX_ATTRIBUTE_BYTES and prints one TMAB-RECORD line: the rows added, the sum
// the check counts, and the byte lengths of the buffers the source keeps. Only the transport is mocked, as in tableSource.test.ts;
// the source decodes through the real `decodeBatch`, and the batches are `attributeBatchIpc`'s. The record line is a recording, and
// no figure in it is asserted; the assertions are the count's own. Nothing is timed. The figures are byte lengths read in this
// runner: not a heap or process reading, and not a figure of the app's window.
const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});
const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));
const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", () => ({ startStream: startStreamMock }));
const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import { tableFromIPC } from "apache-arrow";
import type { Table } from "apache-arrow";

import { ENCODING_POLYGON, decodeBatch } from "../canvas/decodeBatch";
import type { BatchAttributes } from "../canvas/decodeBatch";
import type { StreamSink } from "../streaming/transport";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import type { AttributeColumn } from "../testUtils/attributeBatchIpc";
import { TABLE_MAX_ATTRIBUTE_BYTES } from "./tableConstants";
import { TableSource } from "./tableSource";

const ROWS_PER_BATCH = 100;
const BATCHES = 10;
const NAMES = Array.from({ length: 32 }, (_, c) => `c${String(c).padStart(2, "0")}`);
const isNull = (row: number): boolean => row % 10 === 9;

/** D1 and D2: every column utf8, every value `valueBytes` ASCII bytes, no null. */
const utf8Columns = (valueBytes: number) => (): AttributeColumn[] => {
  const value = "x".repeat(valueBytes);
  return NAMES.map((name): AttributeColumn => ({ name, kind: "utf8", values: Array.from({ length: ROWS_PER_BATCH }, () => value) }));
};

/** D3: by column index mod 4, utf8 (64 ASCII bytes), int64, float64 and bool; in every column the rows whose index ends in 9 are null. */
const mixedColumns = (): AttributeColumn[] =>
  NAMES.map((name, c): AttributeColumn => {
    const rows = Array.from({ length: ROWS_PER_BATCH }, (_, r) => r);
    switch (c % 4) {
      case 0:
        return { name, kind: "utf8", values: rows.map((r) => (isNull(r) ? null : "y".repeat(64))) };
      case 1:
        return { name, kind: "int64", values: rows.map((r) => (isNull(r) ? null : BigInt(r))) };
      case 2:
        return { name, kind: "float64", values: rows.map((r) => (isNull(r) ? null : r + 0.5)) };
      default:
        return { name, kind: "bool", values: rows.map((r) => (isNull(r) ? null : r % 2 === 0)) };
    }
  });

interface Dataset {
  readonly name: string;
  readonly columns: () => AttributeColumn[];
}

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

/** Feeds `dataset`'s batches in order to one real `TableSource` until it stops or all are added, then completes it if it did not stop. */
async function feed(dataset: Dataset): Promise<{ source: TableSource; offered: number; stopBatchBytes: number | null }> {
  const source = new TableSource({ dataset: "ds_tmab", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: NAMES, onSessionEnded: vi.fn() });
  await source.start(null);
  await flush();
  const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;
  let offered = 0;
  let stopBatchBytes: number | null = null;
  for (let b = 0; b < BATCHES; b++) {
    const ids = Array.from({ length: ROWS_PER_BATCH }, (_, r) => BigInt(b * ROWS_PER_BATCH + r + 1));
    const { ipc } = attributeBatchIpc(ids, dataset.columns());
    sink.onBatch(ipc, true);
    offered++;
    if (source.getSnapshot().phase === "stopped") {
      // The batch that stopped it is not kept by the source: its count is read from a decode of the same bytes.
      stopBatchBytes = (decodeBatch("tmab", b, ipc, "geometry", ENCODING_POLYGON, NAMES, null).attributes as BatchAttributes).bytes;
      break;
    }
  }
  if (source.getSnapshot().phase === "loading") sink.onTerminal({ kind: "Completed", detail: "" });
  return { source, offered, stopBatchBytes };
}

type DataLike = {
  values?: ArrayBufferView | null;
  valueOffsets?: ArrayBufferView | null;
  nullBitmap?: ArrayBufferView | null;
  typeIds?: ArrayBufferView | null;
  children: DataLike[];
};

/** Every buffer view a parse holds: each record batch's columns, their values, offsets and validity, and their children. */
function bufferViews(table: Table): ArrayBufferView[] {
  const views: ArrayBufferView[] = [];
  const walk = (data: DataLike): void => {
    for (const view of [data.values, data.valueOffsets, data.nullBitmap, data.typeIds]) if (view) views.push(view);
    for (const child of data.children) walk(child);
  };
  for (const batch of table.batches) walk(batch.data as unknown as DataLike);
  return views;
}

/** Reads what the source keeps, prints one TMAB-RECORD line (a recording: no figure in it is asserted), and returns what the assertions compare. */
function record(dataset: Dataset, fed: Awaited<ReturnType<typeof feed>>): { held: number; counted: number; phase: string } {
  const { source } = fed;
  const snapshot = source.getSnapshot();
  const blocks = source["blocks"];
  const held = source["held"];
  const attributeBuffers = new Set<ArrayBufferLike>();
  const idBuffers = new Set<ArrayBufferLike>();
  let counted = 0;
  let idBytes = 0;
  let parseViewBytes = 0;
  let parseCopiedBytes = 0;
  for (const block of blocks) {
    idBytes += block.ids.byteLength;
    idBuffers.add(block.ids.buffer);
    const attributes = block.attributes;
    if (attributes === null) continue;
    counted += attributes.bytes;
    attributeBuffers.add(attributes.data.buffer);
    // The same call on the same bytes as `readRow`'s parse (attributes/values.ts, `tableOf`); its cache is not reachable from here.
    for (const view of bufferViews(tableFromIPC(attributes.data))) {
      if (view.buffer === attributes.data.buffer) parseViewBytes += view.byteLength;
      else parseCopiedBytes += view.byteLength;
    }
  }
  const total = (buffers: Set<ArrayBufferLike>): number => [...buffers].reduce((sum, buffer) => sum + buffer.byteLength, 0);
  const first = blocks.length > 0 ? blocks[0].attributes : null;
  const fields: Record<string, string | number | null> = {
    dataset: dataset.name,
    rowsPerBatch: ROWS_PER_BATCH,
    offeredBatches: fed.offered,
    phase: snapshot.phase,
    rows: snapshot.count,
    keptBatches: blocks.length,
    ceiling: TABLE_MAX_ATTRIBUTE_BYTES,
    held,
    counted,
    firstBatchBytes: first === null ? null : first.bytes,
    stopBatchBytes: fed.stopBatchBytes,
    attributeBufferBytes: total(attributeBuffers),
    idBytes,
    idBufferBytes: total(idBuffers),
    parseViewBytes,
    parseCopiedBytes,
    idSetSize: source["idSet"].size,
    snapshotIdsSize: snapshot.ids.size,
  };
  console.log(`TMAB-RECORD ${Object.entries(fields).map(([key, value]) => `${key}=${value}`).join(" ")}`);
  return { held, counted, phase: snapshot.phase };
}

beforeEach(() => {
  viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1", expires_in_ms: 30_000 });
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  logSessionEventMock.mockReset();
});

describe("the table ceiling's measurement (table-max-attribute-bytes-measurement)", () => {
  const D1: Dataset = { name: "D1", columns: utf8Columns(2_097) };
  const D2: Dataset = { name: "D2", columns: utf8Columns(2_048) };
  const D3: Dataset = { name: "D3", columns: mixedColumns };

  // RECORDED MUTATION for "TM-1" (M1), observed at 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18: in `add` (tableSource.ts) `this.held += bytes;` became
  // `this.held += 0;`. Failure: `expect(held).toBe(counted)` received 0; reverted.
  it("TM-1: D1, 32 utf8 columns of 2,097-byte values in 100-row batches, fed up to the ceiling: the count equals the kept blocks' bytes and is within it", async () => {
    const { held, counted, phase } = record(D1, await feed(D1));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);

  // RECORDED MUTATION for "TM-2" (M1), observed at 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18: in `add` (tableSource.ts) `this.held += bytes;` became
  // `this.held += 0;`. Failure: `expect(held).toBe(counted)` received 0; reverted.
  it("TM-2: D2, 32 utf8 columns of 2,048-byte values in 100-row batches: the count equals the kept blocks' bytes and is within the ceiling", async () => {
    const { held, counted, phase } = record(D2, await feed(D2));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);

  // RECORDED MUTATION for "TM-3" (M1), observed at 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18: in `add` (tableSource.ts) `this.held += bytes;` became
  // `this.held += 0;`. Failure: `expect(held).toBe(counted)` received 0; reverted.
  it("TM-3: D3, 8 utf8, 8 int64, 8 float64 and 8 bool columns, 1 value in 10 null, in 100-row batches: the count equals the kept blocks' bytes and is within the ceiling", async () => {
    const { held, counted, phase } = record(D3, await feed(D3));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);
});
