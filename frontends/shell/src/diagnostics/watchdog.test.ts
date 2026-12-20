// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";

const invokeMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
vi.mock("@tauri-apps/api/core", () => ({ invoke: invokeMock }));
const gate = vi.hoisted(() => ({ on: true }));
vi.mock("../isInstrumentedBuild", () => ({ isInstrumentedBuild: () => gate.on }));

import {
  __checkForTests,
  __resetForTests,
  begin,
  end,
  setStallHandler,
  WATCHDOG_PHASE_TIMEOUT_MS,
} from "./watchdog";

describe("watchdog (ADR-010 rule 7's BEGIN/END clause)", () => {
  beforeEach(() => {
    invokeMock.mockClear();
    __resetForTests();
    setStallHandler(null);
  });

  it("a phase that ends before the timeout never stalls", () => {
    const stalls: string[] = [];
    setStallHandler((phase) => stalls.push(phase));
    begin("open_dataset");
    end("open_dataset");
    __checkForTests(performance.now() + WATCHDOG_PHASE_TIMEOUT_MS + 1);
    expect(stalls).toEqual([]);
  });

  it("a phase with no matching end() past the declared timeout is named as the stall", () => {
    const stalls: string[] = [];
    setStallHandler((phase) => stalls.push(phase));
    const start = performance.now();
    begin("viewport_query");
    __checkForTests(start + WATCHDOG_PHASE_TIMEOUT_MS + 1);
    expect(stalls).toEqual(["viewport_query"]);
    expect(invokeMock).toHaveBeenCalledWith(
      "binding_log_session_event",
      expect.objectContaining({ level: "watchdog" })
    );
  });

  it("a phase just under the declared timeout does not stall", () => {
    const stalls: string[] = [];
    setStallHandler((phase) => stalls.push(phase));
    const start = performance.now();
    begin("ws-connect");
    __checkForTests(start + WATCHDOG_PHASE_TIMEOUT_MS - 1);
    expect(stalls).toEqual([]);
  });
});

describe("the layer-construct span line (RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 2.1, T1 to T4 and T33)", () => {
  let debug: MockInstance<typeof console.debug>;
  let clock: MockInstance<() => number>;
  const spanLines = (): string[] =>
    debug.mock.calls.map((c) => c[0]).filter((t): t is string => typeof t === "string" && t.startsWith("[stall-obs]"));
  beforeEach(() => {
    __resetForTests();
    gate.on = true;
    debug = vi.spyOn(console, "debug").mockImplementation(() => {});
    // begin's read, end's first read (t1), then the two reads that time the emission.
    clock = vi.spyOn(performance, "now").mockReturnValueOnce(100).mockReturnValueOnce(250).mockReturnValueOnce(251).mockReturnValueOnce(252);
  });
  afterEach(() => {
    debug.mockRestore();
    clock.mockRestore();
  });

  it("T1: begin then end(layer-construct) emit exactly one span line, t0 begin's read and t1 end's first read", () => {
    begin("layer-construct");
    end("layer-construct");
    const lines = spanLines();
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(/^\[stall-obs\] span t0=100 t1=250 prevEmitMs=/);
  });

  it("T2: begin then end(viewport_query) emit nothing", () => {
    begin("viewport_query");
    end("viewport_query");
    expect(spanLines()).toEqual([]);
  });

  it("T3: end(layer-construct) with no begin emits nothing and does not throw", () => {
    expect(() => end("layer-construct")).not.toThrow();
    expect(spanLines()).toEqual([]);
  });

  it("T4: with the gate false, nothing is emitted", () => {
    gate.on = false;
    begin("layer-construct");
    end("layer-construct");
    expect(spanLines()).toEqual([]);
  });

  it("T33: with the gate true, begin then end(layer-construct) leaves no open phase: a check later than the timeout names no stall", () => {
    const stalls: string[] = [];
    setStallHandler((phase) => stalls.push(phase));
    begin("layer-construct"); // reads 100
    end("layer-construct");
    __checkForTests(100 + WATCHDOG_PHASE_TIMEOUT_MS + 1);
    setStallHandler(null);
    expect(stalls).toEqual([]);
  });
});
