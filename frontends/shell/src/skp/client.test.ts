// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const invokeMock = vi.hoisted(() => vi.fn());
vi.mock("@tauri-apps/api/core", () => ({ invoke: invokeMock }));

import { consoleRecorder, isSkpRequestEntry } from "../console/recorder";
import { openDataset, recordStep, SkpCallError, viewportQuery } from "./client";
import { openProject } from "./client";
import { FILTER_DIALECT_DUCKDB_EXPR_0, type SkpError } from "./types";

/**
 * `viewportQuery`'s request shape (NEXT-CUT.md P5, deliverable 1). The Rust side already validates
 * the wire contract (`protocol/skp/tests/fixtures.rs`, `kernel/src/skp.rs`) -- this asserts only
 * that this TS client actually *sends* the right JSON, which no prior test in this repo covered
 * (`CUT-STATE.md` P1/P2 both flagged this as a live gap).
 */
describe("viewportQuery request shape", () => {
  beforeEach(() => {
    invokeMock.mockReset().mockResolvedValue({ stream: "sh_0", expires_in_ms: 30_000 });
  });

  it("sends filter: null when no filter is given (the bbox_crs discipline -- never omitted)", async () => {
    await viewportQuery("ds_x", null, null, null, null, null);

    expect(invokeMock).toHaveBeenCalledWith("viewport_query", {
      request: {
        skp: "skp/0.23",
        dataset: "ds_x",
        bbox: null,
        bbox_crs: null,
        limit: null,
        filter: null,
        columns: null,
        unplaced_rows: false,
      },
    });
  });

  /** S-2: `columns` is sent as an explicit `null`, never omitted -- the `skp/0.6` discipline
   * `bbox_crs`/`filter` already follow. Mutation: omit the key from `client.ts::viewportQuery`.
   * Expected failure: this test fails by name -- the object equality check no longer matches. */
  it("sends columns: null as an explicit null when the caller passes null, never omitted", async () => {
    await viewportQuery("ds_x", null, null, null, null, null);

    const call = invokeMock.mock.calls[0][1] as { request: Record<string, unknown> };
    expect(call.request).toHaveProperty("columns");
    expect(call.request.columns).toBeNull();
  });

  /** T1 (`skp/0.23`): `unplaced_rows` is sent as an explicit `false` on every request, with a filter, with
   * columns and with neither, never omitted, and `false` where the caller does not ask. Mutation: omit the key from
   * `client.ts::viewportQuery`. Expected failure: this test fails by name. */
  // RECORDED MUTATION for T1 (an extra: none of the form's 22 names it), observed at commit 4f0abd950: the line
  // `unplaced_rows: false,` removed from `client.ts::viewportQuery`, this file run by name. Red:
  // "expected { skp: 'skp/0.23', ...(6) } to have property \"unplaced_rows\" with value false". Three other
  // tests of this file go red with it (the request-shape and key-set ones).
  it("viewportQuery sends unplaced_rows false on every request", async () => {
    await viewportQuery("ds_x", null, null, null, null, null);
    await viewportQuery("ds_x", null, null, null, { predicate: "zone = 3", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 }, ["zone"]);
    await viewportQuery("ds_x", null, null, "10", null, ["area", "zone"]);

    const sent = invokeMock.mock.calls.map((c) => (c[1] as { request: Record<string, unknown> }).request);
    expect(sent).toHaveLength(3);
    for (const request of sent) {
      expect(request).toHaveProperty("unplaced_rows", false);
    }
  });

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation X-K1b, the request's member sent false whatever the caller asks: AssertionError: expected [ false, false, false ] to deeply equal [ true, false, false ]
  it("viewportQuery sends unplaced_rows true only when it is asked to", async () => {
    await viewportQuery("ds_x", null, null, null, null, ["zone"], true);
    await viewportQuery("ds_x", null, null, null, null, ["zone"], false);
    await viewportQuery("ds_x", null, null, null, null, ["zone"]);

    const sent = invokeMock.mock.calls.map((c) => (c[1] as { request: Record<string, unknown> }).request.unplaced_rows);
    expect(sent).toEqual([true, false, false]);
  });

  // RECORDED MUTATION for "PA-U2": omit the `columns` key when it is `null` (`...(columns === null ? {} : { columns })`). Expected failure: the key
  // set below no longer equals the committed fixture's.
  it("PA-U2: sends the caller's columns as given, and its key set equals the committed request fixture with columns", async () => {
    const fixture = JSON.parse(readFileSync(join(__dirname, "../../../../protocol/skp/tests/data/v0-viewport_query-request-with-columns.json"), "utf8"));
    await viewportQuery("ds_x", null, null, null, null, ["area", "zone"]);
    await viewportQuery("ds_x", null, null, null, null, null);

    const [given, none] = invokeMock.mock.calls.map((c) => (c[1] as { request: Record<string, unknown> }).request);
    expect(given.columns).toEqual(["area", "zone"]);
    expect(none).toHaveProperty("columns", null);
    expect(Object.keys(given).sort()).toEqual(Object.keys(fixture).sort());
    expect(Object.keys(none).sort()).toEqual(Object.keys(fixture).sort());
  });

  it("sends the caller's filter verbatim -- predicate text untouched, dialect carried through", async () => {
    await viewportQuery("ds_x", null, null, null, { predicate: "zone = 'residential'", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 }, null);

    expect(invokeMock).toHaveBeenCalledWith("viewport_query", {
      request: {
        skp: "skp/0.23",
        dataset: "ds_x",
        bbox: null,
        bbox_crs: null,
        limit: null,
        filter: { predicate: "zone = 'residential'", dialect: "duckdb-expr/0" },
        columns: null,
        unplaced_rows: false,
      },
    });
  });
});

/**
 * `recordStep`'s request shape (B2-1B-RECORDING-PREREGISTRATION.md section 4, C1). The kernel validates the intent; this asserts
 * only that the client sends the version and the typed intent as given, with `filter` present as `null` for no filter, and
 * nothing else (no id, time, actor or effect: ADR-004 Amendment 4).
 */
describe("recordStep request shape", () => {
  // RECORDED MUTATION for "C1": omit `skp: SKP_VERSION` from `recordStep` (client.ts). Expected failure: the object equality
  // below no longer matches.
  it("C1: recordStep sends record_step with the version and the typed intent", async () => {
    invokeMock.mockReset().mockResolvedValue({});

    await recordStep("ds_x", { action: "filter.apply", params: { filter: null } });
    await recordStep("ds_x", { action: "style.set", params: { property: "outlineWidth", value: { value: 2, unit: "px" } } });

    expect(invokeMock.mock.calls).toEqual([
      ["record_step", { request: { skp: "skp/0.23", dataset: "ds_x", intent: { action: "filter.apply", params: { filter: null } } } }],
      [
        "record_step",
        {
          request: {
            skp: "skp/0.23",
            dataset: "ds_x",
            intent: { action: "style.set", params: { property: "outlineWidth", value: { value: 2, unit: "px" } } },
          },
        },
      ],
    ]);
  });
});

/**
 * NEXT-CUT.md P0/I1/I2: `call()` is the console's one capture site. `consoleRecorder` is a
 * module-level singleton (`console/recorder.ts`), so these tests read only the entry each `it`
 * itself appended -- `consoleRecorder.entries().length` before the call marks where to look,
 * since other test files sharing this module registry may also have recorded entries by the time
 * any one test runs.
 */
describe("call() records every SKP request at the console's one capture site", () => {
  beforeEach(() => {
    invokeMock.mockReset();
  });

  it("records the exact request object reference handed to invoke (I2, toBe not toEqual)", async () => {
    invokeMock.mockResolvedValueOnce({ stream: "sh_0", expires_in_ms: 30_000 });
    const before = consoleRecorder.entries().length;

    await viewportQuery("ds_x", null, null, null, null, null);

    const entry = consoleRecorder.entries()[before]!;
    expect(entry.kind).toBe("skp-request");
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    const sentRequest = invokeMock.mock.calls[invokeMock.mock.calls.length - 1]![1].request;
    expect(entry.request).toBe(sentRequest);
  });

  it("records the command name on the entry (P3: the class-A command-name header's own source)", async () => {
    invokeMock.mockResolvedValueOnce({ stream: "sh_0", expires_in_ms: 30_000 });
    const before = consoleRecorder.entries().length;

    await viewportQuery("ds_x", null, null, null, null, null);

    const entry = consoleRecorder.entries()[before]!;
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    expect(entry.command).toBe("viewport_query");
  });

  it("records outcome ok after a resolved invoke, and rethrows nothing (the happy path)", async () => {
    invokeMock.mockResolvedValueOnce({ stream: "sh_0", expires_in_ms: 30_000 });
    const before = consoleRecorder.entries().length;

    await viewportQuery("ds_x", null, null, null, null, null);

    const entry = consoleRecorder.entries()[before]!;
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    expect(entry.outcome).toBe("ok");
  });

  it("records outcome refused with the typed SkpError, and rethrows an SkpCallError unchanged", async () => {
    const skpError: SkpError = { code: "skp.filter_unknown_column", message: "refused: bad column", fields: {} };
    invokeMock.mockRejectedValueOnce(skpError);
    const before = consoleRecorder.entries().length;

    await expect(viewportQuery("ds_x", null, null, null, null, null)).rejects.toBeInstanceOf(SkpCallError);

    const entry = consoleRecorder.entries()[before]!;
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    expect(entry.outcome).toBe("refused");
    expect(entry.refusal).toEqual(skpError);
    expect(entry.error).toBeUndefined();
  });

  it("records outcome threw for an untyped transport failure, and rethrows the original error unchanged", async () => {
    const transportError = new Error("network unreachable");
    invokeMock.mockRejectedValueOnce(transportError);
    const before = consoleRecorder.entries().length;

    await expect(viewportQuery("ds_x", null, null, null, null, null)).rejects.toBe(transportError);

    const entry = consoleRecorder.entries()[before]!;
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    expect(entry.outcome).toBe("threw");
    expect(entry.error).toBe("network unreachable");
    expect(entry.refusal).toBeUndefined();
  });
});

/**
 * B2 piece 1c, Amendment 54 T-1: `openProject` (`skp/0.14`, the eighth command) goes through `call()`, the console's one capture site.
 * RECORDED MUTATION for T-1: `openProject` calls `invoke` directly. Expected failure: no console entry follows the call.
 */
describe("openProject (Amendment 54 T-1)", () => {
  it("openProject sends the eighth command through the one capture site", async () => {
    invokeMock.mockReset().mockResolvedValueOnce({ question: { kind: "copy-or-same" } });
    const before = consoleRecorder.entries().length;

    const reply = await openProject("C:/projects/parcels", "k_1", null, null);

    expect(reply).toEqual({ question: { kind: "copy-or-same" } });
    expect(invokeMock).toHaveBeenCalledWith("open_project", {
      request: { skp: "skp/0.23", folder: "C:/projects/parcels", cancel_key: "k_1", answer: null, relink: null, set_aside_file_id: false },
    });
    const entry = consoleRecorder.entries()[before]!;
    if (!isSkpRequestEntry(entry)) throw new Error("expected skp-request entry");
    expect(entry.command).toBe("open_project");
    expect(entry.request).toBe(invokeMock.mock.calls[0]![1].request);
    expect(entry.outcome).toBe("ok");
  });

  it("an answer and a relink are sent as given, and the keys are never omitted", async () => {
    invokeMock.mockReset().mockResolvedValueOnce({ not_found: { file_name: null } });
    await openProject("C:/projects/parcels", "k_2", "copy", "C:/data/a.parquet");
    const request = invokeMock.mock.calls[0]![1].request as Record<string, unknown>;
    expect(request.answer).toBe("copy");
    expect(request.relink).toBe("C:/data/a.parquet");
  });
});

/**
 * `text-id-opens-for-the-session-by-row-position`, T-1: the user's choice to open a file by row position (`skp/0.16`). `openDataset` and `openProject` send the member
 * `set_aside_file_id`, always present, `false` unless the caller asks, `true` when it does.
 * RECORDED MUTATION for T-1 (M-24): the parameter's default is `true`. Expected failure: the default call sends `true`.
 */
describe("the set_aside_file_id member (T-1)", () => {
  it("openDataset sends set_aside_file_id false by default and true when asked", async () => {
    invokeMock.mockReset().mockResolvedValue({ dataset: "ds_x", session: "s_x" });
    await openDataset("C:/data/a.parquet", "k_1");
    await openDataset("C:/data/a.parquet", "k_2", null, null, true);
    const sent = invokeMock.mock.calls.map((c) => (c[1] as { request: Record<string, unknown> }).request);
    expect(sent[0]).toHaveProperty("set_aside_file_id", false);
    expect(sent[1]).toHaveProperty("set_aside_file_id", true);
    expect(sent[1]!.identity).toBeNull();
  });

  it("openProject sends set_aside_file_id false by default and true when asked", async () => {
    invokeMock.mockReset().mockResolvedValue({ not_found: { file_name: null } });
    await openProject("C:/projects/parcels", "k_3", null, null);
    await openProject("C:/projects/parcels", "k_4", null, null, true);
    const sent = invokeMock.mock.calls.map((c) => (c[1] as { request: Record<string, unknown> }).request);
    expect(sent[0]).toHaveProperty("set_aside_file_id", false);
    expect(sent[1]).toHaveProperty("set_aside_file_id", true);
  });
});
