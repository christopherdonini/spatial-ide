// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/** T5 to T8 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4: the two instrument lines' shape. Each test loads the module afresh, so the carried emission cost starts at 0. */

import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";

type Trace = typeof import("./stallTrace");
let trace: Trace;
let debug: MockInstance<typeof console.debug>;
let clock: MockInstance<() => number>;

const texts = (): unknown[] => debug.mock.calls.map((c) => c[0]);
const fields = { updateAttributesCount: 7, updateAttributesTime: 12.5, framesRedrawn: 3, setPropsTime: 0.25 };

beforeEach(async () => {
  vi.resetModules();
  trace = await import("./stallTrace");
  debug = vi.spyOn(console, "debug").mockImplementation(() => {});
  clock = vi.spyOn(performance, "now");
});
afterEach(() => {
  debug.mockRestore();
  clock.mockRestore();
});

describe("the [stall-obs] lines", () => {
  it("T5: the span line is a single string argument carrying t0=, t1= and prevEmitMs=", () => {
    clock.mockReturnValue(5);
    trace.emitSpanLine(10, 20);
    expect(debug.mock.calls).toHaveLength(1);
    expect(debug.mock.calls[0]).toHaveLength(1);
    const text = debug.mock.calls[0][0];
    expect(typeof text).toBe("string");
    expect(text).toMatch(/^\[stall-obs\] span t0=10 t1=20 prevEmitMs=\d/);
  });

  it("T6: the second line carries the first line's measured emit cost", () => {
    clock.mockReturnValueOnce(100).mockReturnValueOnce(104); // the first emission is timed at 4 ms
    trace.emitSpanLine(1, 2);
    clock.mockReturnValue(200);
    trace.emitSpanLine(3, 4);
    expect(texts()[0]).toContain("prevEmitMs=0");
    expect(texts()[1]).toContain("prevEmitMs=4");
  });

  it("T7: the metrics line carries exactly S0's fields, in S0's order", () => {
    clock.mockReturnValue(9);
    trace.emitMetricsLine({ ...fields, fps: 60 } as never); // deck's whole object: the extra fields are not copied
    const text = String(texts()[0]);
    expect(text).toMatch(/^\[stall-obs\] metrics /);
    expect([...text.matchAll(/(\w+)=/g)].map((m) => m[1])).toEqual(["t", "updateAttributesCount", "updateAttributesTime", "framesRedrawn", "setPropsTime"]);
    expect(text).toContain("t=9 updateAttributesCount=7 updateAttributesTime=12.5 framesRedrawn=3 setPropsTime=0.25");
  });

  it("T8: no new line's text contains [render-trace] or view-state", () => {
    clock.mockReturnValue(1);
    trace.emitSpanLine(1, 2);
    trace.emitMetricsLine(fields);
    expect(texts()).toHaveLength(2);
    for (const text of texts()) {
      expect(String(text)).not.toContain("[render-trace]");
      expect(String(text)).not.toContain("view-state");
    }
  });
});
