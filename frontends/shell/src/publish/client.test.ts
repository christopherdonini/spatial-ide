// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { beforeEach, describe, expect, it, vi } from "vitest";

const invokeMock = vi.hoisted(() => vi.fn());
vi.mock("@tauri-apps/api/core", () => ({ invoke: invokeMock }));

const listenMock = vi.hoisted(() => vi.fn());
vi.mock("@tauri-apps/api/event", () => ({ listen: listenMock }));

import { consoleRecorder, isBindingCommandEntry } from "../console/recorder";
import {
  publishCancel,
  publishExport,
  publishExportWithDestination,
  publishSummary,
  subscribePublishProgress,
} from "./client";

/**
 * `publishSummary`/`publishExport`/`publishCancel`'s own request shape -- the Rust side already
 * validates the wire contract (`publish.rs`'s own tests); this asserts only that this TS client
 * actually SENDS the right invoke args (`skp/client.test.ts`'s own established precedent, same
 * reasoning). Argument NAMES are camelCase (Tauri's `#[tauri::command]` macro default,
 * `ArgumentCase::Camel`, unmodified anywhere in this crate) -- distinct from `skp/client.ts`'s own
 * `{request: {...snake_case}}` shape, since these commands take several loose parameters, not one
 * pre-shaped request struct.
 */
const BBOX_SCOPE = { kind: "viewport-bbox" as const, bbox: { xmin: 1, ymin: 2, xmax: 3, ymax: 4 } };

// RECORDED MUTATION for "C1": `filterActive` is left out of the invoke arguments of `publishSummary` (client.ts). Expected failure: the toEqual on the arguments.
// OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "publishSummary request shape (C1) > sends exactly datasetHandle/styleDoc/scope/filterActive, as camelCase invoke args": AssertionError: expected { datasetHandle: 'ds_x', …(2) } to deeply equal { datasetHandle: 'ds_x', …(3) }. Reverted after observing.
describe("publishSummary request shape (C1)", () => {
  beforeEach(() => {
    invokeMock.mockReset().mockResolvedValue({ status: "refused", message: "m" });
  });

  it("sends exactly datasetHandle/styleDoc/scope/filterActive, as camelCase invoke args", async () => {
    await publishSummary("ds_x", '{"style_version":1}', BBOX_SCOPE, true);

    expect(invokeMock).toHaveBeenCalledTimes(1);
    const [command, args] = invokeMock.mock.calls[0]!;
    expect(command).toBe("binding_publish_summary");
    expect(args).toEqual({ datasetHandle: "ds_x", styleDoc: '{"style_version":1}', scope: BBOX_SCOPE, filterActive: true });
    expect(Object.keys(args).sort()).toEqual(["datasetHandle", "filterActive", "scope", "styleDoc"]);
  });
});

// RECORDED MUTATION for "C2": a `destination: ""` key is added to the invoke arguments of `publishExport` (client.ts). Expected failure: the toEqual on the arguments.
// OBSERVED AT c8810488412f344d42b8afdaba216fcc8058c02e: FAILED -- "publishExport request shape (C2) > sends the four inputs and the digest, and no typed value and no destination key (exact key set)": AssertionError: expected { datasetHandle: 'ds_x', …(5) } to deeply equal { datasetHandle: 'ds_x', …(4) }. Reverted after observing.
describe("publishExport request shape (C2)", () => {
  beforeEach(() => {
    invokeMock.mockReset().mockResolvedValue({ status: "picker-cancelled" });
  });

  it("sends the four inputs and the digest, and no typed value and no destination key (exact key set)", async () => {
    await publishExport("ds_x", "{}", { kind: "whole-file" }, false, "sha256:digest");

    expect(invokeMock).toHaveBeenCalledTimes(1);
    const [command, args] = invokeMock.mock.calls[0]!;
    expect(command).toBe("binding_publish_export");
    expect(args).toEqual({ datasetHandle: "ds_x", styleDoc: "{}", scope: { kind: "whole-file" }, filterActive: false, summaryDigest: "sha256:digest" });
    expect(Object.keys(args).sort()).toEqual(["datasetHandle", "filterActive", "scope", "styleDoc", "summaryDigest"]);
  });

  it("publishCancel sends attemptId", async () => {
    invokeMock.mockResolvedValue(true);
    const result = await publishCancel("prepare:ds_x");
    expect(invokeMock).toHaveBeenCalledWith("binding_publish_cancel", { attemptId: "prepare:ds_x" });
    expect(result).toBe(true);
  });
});

/**
 * NEXT-CUT.md P3 item B: every binding command in this file -- including the dev-only E2E seam --
 * records name-only, pre-invoke, resolved post-invoke, rethrown unchanged. `consoleRecorder` is a
 * module-level singleton (`skp/client.test.ts`'s own established "before" marker pattern, reused).
 */
describe("publish/client.ts records every binding command name-only (NEXT-CUT.md P3)", () => {
  beforeEach(() => {
    invokeMock.mockReset();
  });

  async function recorded(call: () => Promise<unknown>): Promise<{ command: string; outcome: string }> {
    const before = consoleRecorder.entries().length;
    await call();
    const entry = consoleRecorder.entries()[before]!;
    if (!isBindingCommandEntry(entry)) throw new Error("expected binding-command entry");
    return { command: entry.command, outcome: entry.outcome };
  }

  it("each command records its own name, outcome ok -- the dev-only E2E seam too: it is never hidden from the console", async () => {
    invokeMock.mockResolvedValue({ status: "picker-cancelled" });
    expect(await recorded(() => publishSummary("ds_x", "{}", { kind: "whole-file" }, false))).toEqual({ command: "binding_publish_summary", outcome: "ok" });
    expect(await recorded(() => publishExport("ds_x", "{}", { kind: "whole-file" }, false, "d"))).toEqual({ command: "binding_publish_export", outcome: "ok" });
    expect(await recorded(() => publishCancel("prepare:ds_x"))).toEqual({ command: "binding_publish_cancel", outcome: "ok" });
    expect(await recorded(() => publishExportWithDestination("ds_x", "{}", { kind: "whole-file" }, false, "d", "/tmp/out"))).toEqual({
      command: "binding_publish_export_e2e_destination",
      outcome: "ok",
    });
  });

  it("a rejected invoke records outcome threw and rethrows unchanged", async () => {
    const transportError = new Error("ipc failure");
    invokeMock.mockRejectedValueOnce(transportError);
    const before = consoleRecorder.entries().length;

    await expect(publishExport("ds_x", "{}", { kind: "whole-file" }, false, "d")).rejects.toBe(transportError);

    const entry = consoleRecorder.entries()[before]!;
    if (!isBindingCommandEntry(entry)) throw new Error("expected binding-command entry");
    expect(entry.outcome).toBe("threw");
  });
});

type ProgressHandler = (event: { payload: { attempt_id: string; phase: string } }) => void;

describe("subscribePublishProgress", () => {
  it("filters events to the given attemptId only", async () => {
    // A boxed `const`, deliberately NOT a captured `let` reassigned inside the mock's own closure
    // -- TypeScript does not reliably narrow a `let` that is mutated only inside a nested closure
    // (a known TS control-flow limitation), which manifested here as `NonNullable<typeof handler>`
    // resolving to `never` at the call sites below even after an explicit `if (!handler) throw`
    // guard. Reading `box.handler` into a fresh, never-reassigned `const` sidesteps that entirely.
    const box: { handler: ProgressHandler | null } = { handler: null };
    const unlistenSpy = vi.fn();
    listenMock.mockReset().mockImplementation((_event: string, cb: ProgressHandler) => {
      box.handler = cb;
      return Promise.resolve(unlistenSpy);
    });

    const onPhase = vi.fn();
    const unsubscribe = subscribePublishProgress("att_1", onPhase);
    // `listen` resolves asynchronously (it registers over IPC) -- let that microtask settle before
    // the handler is usable, mirroring the same async-registration shape the real Tauri API has.
    await Promise.resolve();
    await Promise.resolve();

    const handler = box.handler;
    if (!handler) throw new Error("listen() callback was never captured");
    handler({ payload: { attempt_id: "att_1", phase: "querying" } });
    handler({ payload: { attempt_id: "att_OTHER", phase: "finalizing" } });

    expect(onPhase).toHaveBeenCalledTimes(1);
    expect(onPhase).toHaveBeenCalledWith("querying");

    unsubscribe();
    expect(unlistenSpy).toHaveBeenCalledTimes(1);
  });

  it("unsubscribing before listen() resolves does not leak a live listener", async () => {
    const unlistenSpy = vi.fn();
    let resolveListen: ((fn: () => void) => void) | null = null;
    listenMock.mockReset().mockImplementation(
      () =>
        new Promise<() => void>((resolve) => {
          resolveListen = resolve;
        })
    );

    const unsubscribe = subscribePublishProgress("att_1", vi.fn());
    unsubscribe(); // before listen() has resolved at all
    (resolveListen as unknown as (fn: () => void) => void)(unlistenSpy);
    await Promise.resolve();
    await Promise.resolve();

    expect(unlistenSpy).toHaveBeenCalledTimes(1); // the late-arriving unlisten fn is disposed, not held
  });
});
