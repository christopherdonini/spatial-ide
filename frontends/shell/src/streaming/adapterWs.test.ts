// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Viewport-residency cut P6d (nit 3): mocked directly, mirroring `tileViewportStreamManager.test.ts`'s
// own precedent for `logSessionEvent` -- the binding-command plumbing itself is `diagnostics/log.test.ts`'s
// own subject, not this module's.
const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));
// The control plane's `cancel`, the other thing `startStream` calls (T1 to T5).
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", () => ({ cancel: cancelMock }));
beforeEach(() => void cancelMock.mockReset().mockResolvedValue({ state: "requested" }));

import { startStream } from "./adapterWs";
import type { StreamSink } from "./transport";
import { controlFrame, TAG } from "./wire";

/**
 * Re-review S9 (viewport-residency cut P6a): "a throw from `pushTileBatch` must not silently stall
 * the stream -- catch at the adapter boundary, record a loud poisoned-stream terminal (typed), credit
 * flow terminated cleanly." `pushTileBatch` itself is reached only through `TileViewportStreamManager`'s
 * own `sink.onBatch` wrapper, several modules away from `adapterWs.ts` -- but every one of those calls
 * is synchronous, so a throw from deep inside propagates, uncaught, all the way back up to exactly
 * this module's own `message` handler. Exercised here directly, at the one place `startStream` itself
 * owns: a `StreamSink` whose `onBatch` throws, standing in for `pushTileBatch`'s own eventual throw
 * without needing the whole tile-ingest call chain live in this test.
 *
 * A minimal fake `WebSocket` -- jsdom (this package's own `vitest.config.ts` environment) does not
 * implement one. Deliberately narrow: only what `adapterWs.ts` itself actually calls.
 */
class FakeWebSocket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;
  static instances: FakeWebSocket[] = [];

  readyState = FakeWebSocket.OPEN; // opens immediately -- this test never exercises the "open" event path
  binaryType = "";
  readonly sent: Uint8Array[] = [];
  closeCalls = 0;
  private readonly listeners = new Map<string, Array<(ev: unknown) => void>>();

  constructor(
    public readonly url: string,
    public readonly protocols: string[]
  ) {
    FakeWebSocket.instances.push(this);
  }

  addEventListener(type: string, fn: (ev: unknown) => void): void {
    const arr = this.listeners.get(type) ?? [];
    arr.push(fn);
    this.listeners.set(type, arr);
  }

  removeEventListener(): void {}

  send(data: Uint8Array): void {
    this.sent.push(data);
  }

  close(): void {
    this.closeCalls++;
    this.readyState = FakeWebSocket.CLOSED;
  }

  emit(type: string, ev: unknown = {}): void {
    for (const fn of this.listeners.get(type) ?? []) fn(ev);
  }
}

function fakeSink(overrides: Partial<StreamSink> = {}): StreamSink {
  return {
    onOpen: vi.fn(),
    onBatch: vi.fn(),
    onProgress: vi.fn(),
    onTerminal: vi.fn(),
    ...overrides,
  };
}

describe("startStream: a throw from a StreamSink callback (re-review S9)", () => {
  const originalWebSocket = globalThis.WebSocket;

  afterEach(() => {
    (globalThis as { WebSocket: unknown }).WebSocket = originalWebSocket;
    FakeWebSocket.instances = [];
    logSessionEventMock.mockClear();
  });

  it("a throw from onBatch is caught at the adapter boundary -- a typed SinkPoisoned terminal, the connection closes, no further credit is granted", () => {
    (globalThis as { WebSocket: unknown }).WebSocket = FakeWebSocket;
    const onBatch = vi.fn(() => {
      throw new Error("boom -- pushTileBatch's own bug");
    });
    const sink = fakeSink({ onBatch });

    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle: "sh_1", sink });
    const ws = FakeWebSocket.instances.at(-1)!;
    ws.sent.length = 0; // drop the START/initial-CREDIT bytes `begin()` already sent -- not this test's subject

    const batchFrame = controlFrame(TAG.BATCH, new Uint8Array([1, 2, 3]));
    ws.emit("message", { data: batchFrame.buffer });

    expect(sink.onTerminal).toHaveBeenCalledTimes(1);
    expect(sink.onTerminal).toHaveBeenCalledWith({ kind: "SinkPoisoned", detail: "boom -- pushTileBatch's own bug" });
    // Never silently stalled: the connection is torn down (a cancel frame sent, then closed) --
    // never left open and waiting for more frames that would only be discarded on arrival.
    expect(ws.closeCalls).toBe(1);
    expect(ws.readyState).toBe(FakeWebSocket.CLOSED);
  });

  it("a poisoned sink never grants further credit for the batch that poisoned it", () => {
    (globalThis as { WebSocket: unknown }).WebSocket = FakeWebSocket;
    const onBatch = vi.fn(() => {
      throw new Error("boom");
    });
    const sink = fakeSink({ onBatch });

    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle: "sh_1", sink });
    const ws = FakeWebSocket.instances.at(-1)!;
    const sentBeforePoison = ws.sent.length;

    ws.emit("message", { data: controlFrame(TAG.BATCH, new Uint8Array([1])).buffer });

    // `grant()` (a CREDIT control frame) is only ever sent by `send()` -- the cancel frame IS one
    // more `send()` call (part of the clean shutdown, asserted separately below), so this checks
    // nothing NEW beyond that one expected cancel landed on the wire.
    expect(ws.sent.length).toBe(sentBeforePoison + 1);
  });

  // Viewport-residency cut P6d (nit 3, rule 7 -- "nothing escapes uncaught"): the poisoned sink's OWN
  // `onTerminal` callback is exactly as suspect as its `onBatch` -- a second throw, delivering the
  // very terminal that reports the sink is broken, must not itself escape `abandonStream` uncaught
  // (which would ALSO skip the cancel/close cleanup right below it, leaking the connection open).
  it("if the poisoned sink's own onTerminal ALSO throws, it is caught, logged, and cleanup still runs", () => {
    (globalThis as { WebSocket: unknown }).WebSocket = FakeWebSocket;
    const onBatch = vi.fn(() => {
      throw new Error("boom -- pushTileBatch's own bug");
    });
    const onTerminal = vi.fn(() => {
      throw new Error("onTerminal itself is broken too");
    });
    const sink = fakeSink({ onBatch, onTerminal });

    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle: "sh_1", sink });
    const ws = FakeWebSocket.instances.at(-1)!;

    expect(() =>
      ws.emit("message", { data: controlFrame(TAG.BATCH, new Uint8Array([1, 2, 3])).buffer })
    ).not.toThrow(); // the second throw never escapes the message handler uncaught

    expect(onTerminal).toHaveBeenCalledTimes(1);
    expect(onTerminal).toHaveBeenCalledWith({ kind: "SinkPoisoned", detail: "boom -- pushTileBatch's own bug" });
    expect(logSessionEventMock).toHaveBeenCalledWith(
      "stream-sink-onterminal-threw",
      expect.stringContaining("onTerminal itself is broken too")
    );
    // Cleanup still ran despite the second throw -- never left open, waiting for frames that would
    // only be discarded on arrival.
    expect(ws.closeCalls).toBe(1);
    expect(ws.readyState).toBe(FakeWebSocket.CLOSED);
  });

  it("SinkPoisoned is distinct from DecodeFailed -- a genuine frame-decode fault (not a sink throw) still reports DecodeFailed", () => {
    (globalThis as { WebSocket: unknown }).WebSocket = FakeWebSocket;
    const sink = fakeSink();

    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle: "sh_1", sink });
    const ws = FakeWebSocket.instances.at(-1)!;

    // A malformed OPEN frame (missing one of its two required ids) -- a wire/framing fault the
    // decoder itself raises, never reaching any `StreamSink` callback at all.
    const malformedOpen = controlFrame(TAG.OPEN, new TextEncoder().encode("op_abc"));
    ws.emit("message", { data: malformedOpen.buffer });

    expect(sink.onBatch).not.toHaveBeenCalled();
    expect(sink.onTerminal).toHaveBeenCalledTimes(1);
    const [terminal] = (sink.onTerminal as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(terminal.kind).toBe("DecodeFailed");
  });

  it("a well-formed batch, ordinarily consumed, never reports SinkPoisoned -- only a real throw does", () => {
    (globalThis as { WebSocket: unknown }).WebSocket = FakeWebSocket;
    const sink = fakeSink();

    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle: "sh_1", sink });
    const ws = FakeWebSocket.instances.at(-1)!;

    ws.emit("message", { data: controlFrame(TAG.BATCH, new Uint8Array([9, 8, 7])).buffer });

    expect(sink.onBatch).toHaveBeenCalledTimes(1);
    expect(sink.onTerminal).not.toHaveBeenCalled();
    expect(ws.closeCalls).toBe(0);
  });
});

/** A socket that starts unopened, as a real one does. */
class UnopenedWebSocket extends FakeWebSocket {
  constructor(url: string, protocols: string[]) {
    super(url, protocols);
    this.readyState = FakeWebSocket.CONNECTING;
  }
  open(): void {
    this.readyState = FakeWebSocket.OPEN;
    this.emit("open");
  }
}

describe("startStream: a connection that fails or closes with no end for its stream", () => {
  const originalWebSocket = globalThis.WebSocket;
  const REFUSED = { code: 1006, wasClean: false, reason: "a reason text" };

  afterEach(() => {
    (globalThis as { WebSocket: unknown }).WebSocket = originalWebSocket;
    FakeWebSocket.instances = [];
    logSessionEventMock.mockClear();
  });

  function startUnopened(ticketHandle: string, sink: StreamSink = fakeSink()) {
    (globalThis as { WebSocket: unknown }).WebSocket = UnopenedWebSocket;
    startStream({ url: "ws://x", subprotocols: ["spatial-dp.v0", "tok.x"], ticketHandle, sink });
    const ws = FakeWebSocket.instances.at(-1) as UnopenedWebSocket;
    return { ws, told: sink.onTerminal as ReturnType<typeof vi.fn> };
  }

  // RECORDED MUTATION for T1 (i): in `connectionFailed` (adapterWs.ts) remove the call of `skpCancel`. Expected failure: no cancel where ["sh_t1"] was expected.
  // RECORDED MUTATION for T1 (ii): move that call after `opts.sink.onTerminal`. Expected failure: the order assertion, the cancel's call number is the greater.
  it("T1: error before open, then close: one cancel with the ticket, before the one onTerminal", () => {
    const { ws, told } = startUnopened("sh_t1");
    expect(ws.readyState).toBe(FakeWebSocket.CONNECTING);
    ws.emit("error");
    ws.emit("close", REFUSED);
    expect(told.mock.calls).toEqual([[{ kind: "TransportFailed", detail: "connection error" }]]);
    expect(cancelMock.mock.calls).toEqual([["sh_t1"]]);
    expect(cancelMock.mock.invocationCallOrder[0]).toBeLessThan(told.mock.invocationCallOrder[0]);
  });

  // RECORDED MUTATION for T2: give the `close` listener its base body again (the `finished` guard and the sink's call). Expected failure: no cancel where ["sh_t2"] was expected.
  it("T2: close alone, before and after open: one cancel with the ticket, before the one onTerminal", () => {
    for (const opens of [false, true]) {
      cancelMock.mockClear();
      const { ws, told } = startUnopened("sh_t2");
      if (opens) ws.open();
      ws.emit("close", REFUSED);
      expect(told.mock.calls, `opened: ${opens}`).toEqual([[{ kind: "TransportFailed", detail: "the stream ended without a terminal frame" }]]);
      expect(cancelMock.mock.calls, `opened: ${opens}`).toEqual([["sh_t2"]]);
      expect(cancelMock.mock.invocationCallOrder[0]).toBeLessThan(told.mock.invocationCallOrder[0]);
    }
  });

  // RECORDED MUTATION for T3 (i): send the cancel from `abandonStream` too. Expected failure: a cancel where none was expected.
  // RECORDED MUTATION for T3 (ii): write the close line at every close (drop its condition). Expected failure: a `stream-connection-closed` line after the end frame.
  it("T3: an end frame, a poisoned sink and a decode failure, each followed by close: no cancel and no close line", () => {
    const poisoned = vi.fn(() => {
      throw new Error("boom");
    });
    const cases: Array<[string, string, Uint8Array, Partial<StreamSink>]> = [
      ["an end frame", "Completed", controlFrame(TAG.TERMINAL, new Uint8Array([0])), {}],
      ["a poisoned sink", "SinkPoisoned", controlFrame(TAG.BATCH, new Uint8Array([1])), { onBatch: poisoned }],
      ["a decode failure", "DecodeFailed", controlFrame(TAG.OPEN, new TextEncoder().encode("op_abc")), {}],
    ];
    for (const [name, kind, frame, overrides] of cases) {
      const { ws, told } = startUnopened("sh_t3", fakeSink(overrides));
      ws.open();
      ws.emit("message", { data: frame.buffer });
      ws.emit("close", { code: 1000, wasClean: true, reason: "" });
      expect(told.mock.calls.map((call) => call[0].kind), name).toEqual([kind]);
      expect(cancelMock.mock.calls, name).toEqual([]);
      expect(logSessionEventMock.mock.calls, name).toEqual([]);
    }
  });

  // RECORDED MUTATION for T4: swallow the rejection (`.catch(() => {})` in `connectionFailed`). Expected failure: no log line where one was expected.
  it("T4: a rejected cancel is logged once, with the error's message and no handle, and the sink is told once", async () => {
    cancelMock.mockRejectedValueOnce(new Error("the control channel is gone"));
    const { ws, told } = startUnopened("sh_t4");
    expect(() => ws.emit("error")).not.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(told).toHaveBeenCalledTimes(1);
    expect(logSessionEventMock.mock.calls).toEqual([["failed-connection-cancel-rejected", "the control channel is gone"]]);
  });

  // RECORDED MUTATION for T5 (i): never set `opened`. Expected failure: "opened=no" where "opened=yes" was expected.
  // RECORDED MUTATION for T5 (ii): add the close reason to the line. Expected failure: the line ends with the reason text.
  // RECORDED MUTATION for T5 (iii): guard the line by `finished` alone. Expected failure: no line after error then close.
  it("T5: one close line, whole, for a connection that had opened and one that had not, by close alone and by error then close", () => {
    for (const [opens, errs] of [[false, false], [false, true], [true, false], [true, true]]) {
      logSessionEventMock.mockClear();
      const { ws } = startUnopened("sh_t5");
      if (opens) ws.open();
      if (errs) ws.emit("error");
      ws.emit("close", opens ? { code: 1001, wasClean: true, reason: "a reason text" } : REFUSED);
      expect(logSessionEventMock.mock.calls, `opened ${opens}, error first ${errs}`).toEqual([
        ["stream-connection-closed", opens ? "opened=yes code=1001 clean=yes" : "opened=no code=1006 clean=no"],
      ]);
    }
  });
});
