// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * T9 to T11 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4: the one effect in `WorkingCanvas.tsx` that sets deck's `_onMetrics`. The REAL `WorkingCanvas` runs; only `Deck` is
 * replaced, by a fake that models the one deck rule the effect rests on (Amendment 2 items 5 and 7, read from `@deck.gl/core` 9.3.9, untracked: evidence, not Authority). The fake cannot see a
 * change in deck: the e2e runs, with the real deck, are the end-to-end proof.
 *
 * RECORDED MUTATIONS: M9 removes the effect (T9 fails); M10 drops its gate (T10 fails); M11 also sets `onAfterRender` in its `setProps` call (T11 fails).
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";

const decks = vi.hoisted(() => [] as unknown[]);
const gate = vi.hoisted(() => ({ on: true }));
vi.mock("../isInstrumentedBuild", () => ({ isInstrumentedBuild: () => gate.on }));

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    setPropsCalls: Array<Record<string, unknown>> = [];
    metrics = { updateAttributesCount: 0, updateAttributesTime: 0, framesRedrawn: 0, setPropsTime: 0 };
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
      decks.push(this);
    }
    setProps(props: Record<string, unknown>): void {
      this.setPropsCalls.push(props);
      Object.assign(this.props, props);
    }
    /** `@deck.gl/core` 9.3.9, `dist/lib/deck.js`, lines 1024 and 1025 (`_onRenderFrame`): when the prop is set, a window's emission calls it with deck's one metrics object, mutated in place. */
    emitWindow(fields: Partial<FakeDeck["metrics"]>): void {
      Object.assign(this.metrics, fields);
      const onMetrics = this.props._onMetrics as ((m: unknown) => void) | undefined | null;
      if (onMetrics) onMetrics(this.metrics);
    }
    pickObject(): unknown {
      return null;
    }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

import { DEFAULT_STYLE_STATE } from "../style/document";
import { ENCODING_POLYGON } from "./decodeBatch";
import WorkingCanvas from "./WorkingCanvas";
import type { WorkingCanvasProps } from "./WorkingCanvas";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

interface FakeDeckLike {
  props: Record<string, unknown>;
  setPropsCalls: Array<Record<string, unknown>>;
  emitWindow(fields: { updateAttributesCount?: number; framesRedrawn?: number }): void;
}
const theDeck = (): FakeDeckLike => decks[0] as FakeDeckLike;

let container: HTMLDivElement;
let root: Root;
let debug: MockInstance<typeof console.debug>;
const metricsLines = (): string[] =>
  debug.mock.calls.map((c) => c[0]).filter((t): t is string => typeof t === "string" && t.startsWith("[stall-obs] metrics"));

beforeEach(() => {
  decks.length = 0;
  gate.on = true;
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  debug = vi.spyOn(console, "debug").mockImplementation(() => {});
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  debug.mockRestore();
});

function mount(): void {
  const props = {
    dataset: "d1", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre",
    onHover: vi.fn(), onCanvasRefusal: vi.fn(), onResidentCeilingExceeded: vi.fn(), onViewportChanged: vi.fn(), onViewportWithinLastQuery: vi.fn(),
    style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas {...props} />));
}

describe("the metrics effect (section 2.2)", () => {
  it("T9: with the gate true, after mount deck's props carry an _onMetrics function, and calling it emits exactly one metrics line", () => {
    mount();
    expect(typeof theDeck().props._onMetrics).toBe("function");
    expect(metricsLines()).toEqual([]);
    theDeck().emitWindow({ updateAttributesCount: 4, framesRedrawn: 2 });
    expect(metricsLines()).toHaveLength(1);
    expect(metricsLines()[0]).toContain("updateAttributesCount=4");
  });

  it("T10: with the gate false, _onMetrics is never set", () => {
    gate.on = false;
    mount();
    expect(theDeck().props._onMetrics).toBeUndefined();
    expect(theDeck().setPropsCalls.filter((c) => "_onMetrics" in c)).toEqual([]);
  });

  it("T11: the effect's setProps call carries only _onMetrics", () => {
    mount();
    const calls = theDeck().setPropsCalls.filter((c) => "_onMetrics" in c);
    expect(calls).toHaveLength(1);
    expect(Object.keys(calls[0])).toEqual(["_onMetrics"]);
  });
});
