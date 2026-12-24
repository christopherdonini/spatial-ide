// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2 and Amendments 2 and 3: the canvas's phase B wiring, through the REAL
 * `WorkingCanvas` with a stand-in for deck's `Deck` class only. This is RB18's canvas side (Amendment 3 item 3: a call of
 * `onViewShown` issues no query and writes no last-asked area), and the wiring of the click, the highlight, the cursor and
 * `fitToBbox` that `clickPick.test.ts`, `highlightLayers.test.ts` and `pickResolution.test.ts` prove as pure functions.
 *
 * **The seam to deck is written against the interface deck has** (`@deck.gl/core` 9.3.9, `dist/lib/deck.js`, read from node_modules, which is
 * untracked: evidence, not Authority): `onClick(info, event)` is the root handler `_dispatchPickingEvent` calls, and `event.srcEvent` is the tap's native
 * `pointerup` (mjolnir.js 3.0.1 `dist/hammerjs/inputs/pointerevent.js`, passed on by deck's `_onEvent`), whose client coordinates give its pixel (`tapPixel`); `getCursor(cursorState)` is re-run by `_updateCursor` from `_onRenderFrame`; `onResize` is a prop the
 * canvas reads no argument from; `setProps` merges; `pickMultipleObjects({x, y, radius?, depth})` answers a list of picking infos. Real deck is proven
 * by the e2e suites; here only the WebGL boundary is replaced (`Deck`), and the engine's own committed batch is decoded for real.
 */

import fs from "node:fs";
import path from "node:path";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

interface FakePickingInfo {
  index: number;
  layer: { id: string } | null;
}
interface FakeDeckLike {
  props: Record<string, any>;
  setPropsCalls: Array<Record<string, any>>;
  pickReturn: FakePickingInfo | null;
  /** What `pickMultipleObjects` answers when set: the whole list, in deck's order. Unset, it answers `pickReturn` as a list of one, or none. */
  pickReturns: FakePickingInfo[] | null;
  pickCalls: Array<{ x: number; y: number; radius?: number; depth?: number }>;
  /** Run inside every `pickMultipleObjects`, as deck asks `layerFilter` once per layer in each picking pass. */
  duringPick: (() => void) | null;
  layerManager: unknown;
  redrawDue: unknown;
  redrawCalls: Array<{ clearRedrawFlags: boolean }>;
}

const decks = vi.hoisted(() => [] as unknown[]);
vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    setPropsCalls: Array<Record<string, unknown>> = [];
    pickReturn: unknown = null;
    pickReturns: unknown[] | null = null;
    pickCalls: Array<{ x: number; y: number; radius?: number; depth?: number }> = [];
    duringPick: (() => void) | null = null;
    /** The stand-in for deck's `layerManager` and for `needsRedraw`, set only by the tests that name them (Amendment 5, part G): unset, a look takes the whole batches. */
    layerManager: unknown = undefined;
    redrawDue: unknown = false;
    redrawCalls: Array<{ clearRedrawFlags: boolean }> = [];
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
      decks.push(this);
    }
    setProps(props: Record<string, unknown>): void {
      this.setPropsCalls.push(props);
      Object.assign(this.props, props);
    }
    pickObject(options: { x: number; y: number; radius?: number }): unknown {
      this.pickCalls.push(options);
      return this.pickReturn;
    }
    pickMultipleObjects(options: { x: number; y: number; radius?: number; depth?: number }): unknown[] {
      this.pickCalls.push(options);
      this.duringPick?.();
      if (this.pickReturns !== null) return this.pickReturns;
      return this.pickReturn === null ? [] : [this.pickReturn];
    }
    needsRedraw(options: { clearRedrawFlags: boolean }): unknown {
      this.redrawCalls.push(options);
      return this.redrawDue;
    }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

/**
 * C-K2 (SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md Amendment 4, N-1): the `./limits` mock passes every call through to the original unless
 * armed. Once armed, the next `checkPickCeiling` call -- `ResidentSet.addBatch`'s own (`residentSet.ts:73`) -- throws the original module's
 * `PickCeilingExceeded` or `ResidentVertexCeilingExceeded`, and the throw reaches `WorkingCanvas`'s catch from `addBatch`.
 */
const ceilingArm = vi.hoisted(() => ({ next: null as "pick" | "vertex" | null }));
vi.mock("./limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./limits")>();
  return {
    ...actual,
    checkPickCeiling: (pickOrdinalCount: number): void => {
      const armed = ceilingArm.next;
      if (armed === null) return actual.checkPickCeiling(pickOrdinalCount);
      ceilingArm.next = null;
      throw armed === "pick" ? new actual.PickCeilingExceeded(pickOrdinalCount) : new actual.ResidentVertexCeilingExceeded(pickOrdinalCount);
    },
  };
});

const logged = vi.hoisted(() => [] as Array<[string, string]>);
vi.mock("../diagnostics/log", () => ({ logSessionEvent: (level: string, message: string): void => void logged.push([level, message]) }));

import { __resetResidencyArmForTests, setResidencyArm } from "../residency/residencyArm";
import { FILTER_DIALECT_DUCKDB_EXPR_0 } from "../skp/types";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { loadBatchFixture } from "../testUtils/batchFixtures";
import { PICK_PARTS_ID as SMALL } from "./buildLayers";
import { decodeBatch, ENCODING_LINESTRING, ENCODING_MULTILINESTRING, ENCODING_POINT, ENCODING_POLYGON } from "./decodeBatch";
import { extentOfBatch } from "./extent";
import { HOVER_REPICK_SETTLE_MS } from "./hoverRepickConstants";
import { partsAt } from "./pickParts";
import type { AuthoritativeBbox } from "./viewportBbox";
import WorkingCanvas from "./WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "./WorkingCanvas";
import { INITIAL_TILE_KEY } from "./tileGridConstants";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const theDeck = (): FakeDeckLike => decks[0] as FakeDeckLike;
const layerIdsOfLastRender = (): string[] =>
  (theDeck().setPropsCalls.filter((c) => c.layers).at(-1)?.layers as Array<{ id: string }>).map((l) => l.id);
const frames = async (n: number): Promise<void> => {
  for (let i = 0; i < n; i++) await act(async () => new Promise<void>((r) => requestAnimationFrame(() => r())));
};

let size = { w: 400, h: 300 };
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  ceilingArm.next = null;
  logged.length = 0;
  decks.length = 0;
  size = { w: 400, h: 300 };
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => size.w });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => size.h });
  __resetResidencyArmForTests();
  setResidencyArm("baseline");
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function mount(extra: Partial<WorkingCanvasProps> = {}) {
  const ref = createRef<WorkingCanvasHandle>();
  const base = {
    dataset: "d1",
    geometryColumn: "geometry",
    geometryEncoding: ENCODING_POLYGON,
    projection: null,
    crsUnit: "metre",
    onHover: vi.fn(),
    onCanvasRefusal: vi.fn(),
    onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: vi.fn(),
    onViewportWithinLastQuery: vi.fn(),
    style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  const render = (more: Partial<WorkingCanvasProps>): void => {
    act(() => root.render(<WorkingCanvas ref={ref} {...base} {...extra} {...more} />));
  };
  render({});
  const push = (): void => {
    act(() => {
      ref.current!.pushBatch("sh_a", 0, loadBatchFixture("lv95-polygon-batch"), null);
    });
  };
  return { ref, base, render, push };
}

describe("RB18 (canvas side): onViewShown is called in exactly two places, and neither asks for anything", () => {
  // RECORDED MUTATION for "RB18 (canvas)" (the auto-fit): in `fitToExtent` (WorkingCanvas.tsx) route the unreported write's box into
  // `reportViewport` instead of `onViewShown` (Amendment 3 item 3's mutation). Expected failure: `onViewShown` is not called and a query is.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "the auto-fit's unreported camera write calls onViewShown once with the box it shows, and issues no query":
  //   AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times. Reverted after observing.
  it("the auto-fit's unreported camera write calls onViewShown once with the box it shows, and issues no query", () => {
    const onViewShown = vi.fn();
    const { base, push } = mount({ onViewShown });
    push();
    expect(onViewShown).toHaveBeenCalledTimes(1);
    const shown = onViewShown.mock.calls[0][0];
    expect(shown.xmax).toBeGreaterThan(shown.xmin);
    expect(shown.ymax).toBeGreaterThan(shown.ymin);
    expect(base.onViewportChanged).not.toHaveBeenCalled();
  });

  // RECORDED MUTATION for "RB18 (canvas)" (a size change): in `onResize` (WorkingCanvas.tsx) route the box into `reportViewport` instead of
  // `onViewShown`. Expected failure: `onViewShown` is not called for the size change, and `onViewportChanged` is.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "a change of size while no area is last asked for calls onViewShown with the box now shown, and asks nothing":
  //   AssertionError: expected "vi.fn()" to be called 2 times, but got 1 times. Reverted after observing.
  it("a change of size while no area is last asked for calls onViewShown with the box now shown, and asks nothing", () => {
    const onViewShown = vi.fn();
    const { base, push } = mount({ onViewShown });
    push();
    const before = onViewShown.mock.calls[0][0];
    size = { w: 800, h: 600 };
    theDeck().props.onResize();
    expect(onViewShown).toHaveBeenCalledTimes(2);
    const after = onViewShown.mock.calls[1][0];
    expect(after.xmax - after.xmin).toBeGreaterThan(before.xmax - before.xmin);
    expect(base.onViewportChanged).not.toHaveBeenCalled();
    expect(base.onViewportWithinLastQuery).not.toHaveBeenCalled();
    size = { w: 1600, h: 1200 };
    theDeck().props.onResize();
    expect(onViewShown, "still no area asked for, so shown again").toHaveBeenCalledTimes(3);
    expect(base.onViewportChanged, "and still no query").not.toHaveBeenCalled();
  });

  // RECORDED MUTATION for "RB18 (canvas)" (with an area last asked for): in `onResize` (WorkingCanvas.tsx) also call `onViewShownRef.current?.(decision.bbox)`
  // in the `within` branch. Expected failure: a shrink inside the area last asked for also calls `onViewShown`.
  // (Dropping the `lastQueriedRef.current === null` condition of the new branch is an equivalent mutation, not a failing one: `viewportAfterResize`
  // answers none with a camera and a usable size only when no area was asked for, so that condition is a guard, and no test can tell it apart.)
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "once an area is asked for, a size change reports as it did and shows nothing; Reset un-asks it":
  //   AssertionError: expected "vi.fn()" to be called 1 times, but got 2 times. Reverted after observing.
  it("once an area is asked for, a size change reports as it did and shows nothing; Reset un-asks it", () => {
    const onViewShown = vi.fn();
    const { ref, base, push } = mount({ onViewShown });
    push();
    act(() => ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }));
    expect(base.onViewportChanged, "the fit's own report").toHaveBeenCalledTimes(1);
    expect(onViewShown, "only the auto-fit").toHaveBeenCalledTimes(1);
    size = { w: 1600, h: 1200 };
    theDeck().props.onResize();
    expect(base.onViewportChanged, "a growth asks").toHaveBeenCalledTimes(2);
    size = { w: 100, h: 100 };
    theDeck().props.onResize();
    expect(base.onViewportWithinLastQuery, "a shrink inside it reports within").toHaveBeenCalledTimes(1);
    expect(onViewShown).toHaveBeenCalledTimes(1);
    ref.current!.resetFitForNewGeneration();
    size = { w: 300, h: 300 };
    theDeck().props.onResize();
    expect(onViewShown, "after the reset no area is asked for").toHaveBeenCalledTimes(2);
  });

  // RECORDED MUTATION for "RB18 (canvas)" (no camera yet): in `onResize` (WorkingCanvas.tsx) drop the `cameraRef.current !== null` condition.
  // Expected failure: a size change before any camera write calls `onViewShown` (with a box computed from nothing).
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "a change of size before any camera write shows nothing":
  //   AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times. Reverted after observing.
  it("a change of size before any camera write shows nothing", () => {
    const onViewShown = vi.fn();
    mount({ onViewShown });
    size = { w: 800, h: 600 };
    theDeck().props.onResize();
    expect(onViewShown).not.toHaveBeenCalled();
  });
});

describe("fitToBbox (Amendment 2 item 3)", () => {
  // RECORDED MUTATION for "fitToBbox": in `fitToBbox` (WorkingCanvas.tsx) call `fitToExtent(bbox, false)`. Expected failure: no view is reported.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "reuses the fit with notification: the fitted view is reported as a query, and it is not onViewShown's":
  //   AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times. Reverted after observing.
  it("reuses the fit with notification: the fitted view is reported as a query, and it is not onViewShown's", () => {
    const onViewShown = vi.fn();
    const { ref, base } = mount({ onViewShown });
    act(() => ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }));
    expect(base.onViewportChanged).toHaveBeenCalledTimes(1);
    const box = (base.onViewportChanged as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(box.xmin).toBeLessThan(2_600_000);
    expect(box.xmax).toBeGreaterThan(2_600_100);
    expect(onViewShown).not.toHaveBeenCalled();
  });
});

describe("the cursor per tool (Amendment 2 item 6)", () => {
  // RECORDED MUTATION for "the cursor": in the Deck's `getCursor` (WorkingCanvas.tsx) call `cursorForPointerState(isDragging)` without the tool.
  // Expected failure: the cursor in Select is crosshair where default was expected.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "deck's getCursor answers the tool the prop has now, and grabbing while dragging in both":
  //   AssertionError: expected 'crosshair' to be 'default' // Object.is equality. Reverted after observing.
  it("deck's getCursor answers the tool the prop has now, and grabbing while dragging in both", () => {
    const { render } = mount({ tool: "navigate" });
    expect(theDeck().props.getCursor({ isDragging: false })).toBe("crosshair");
    render({ tool: "select" });
    expect(theDeck().props.getCursor({ isDragging: false })).toBe("default");
    expect(theDeck().props.getCursor({ isDragging: true })).toBe("grabbing");
    render({ tool: "navigate" });
    expect(theDeck().props.getCursor({ isDragging: false })).toBe("crosshair");
  });

  // RECORDED MUTATION for "the cursor" (no prop): in the component's parameters (WorkingCanvas.tsx) default `tool` to `"select"`.
  // Expected failure: a canvas given no tool answers default where crosshair was expected.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "a canvas given no tool is in Navigate, as it was before the prop existed":
  //   AssertionError: expected 'default' to be 'crosshair' // Object.is equality. Reverted after observing.
  it("a canvas given no tool is in Navigate, as it was before the prop existed", () => {
    mount();
    expect(theDeck().props.getCursor({ isDragging: false })).toBe("crosshair");
  });
});

describe("the tap (UB7's wiring, OPEN-1 (A))", () => {
  // RECORDED MUTATION for "the tap" (deck's info): in the Deck's `onClick` (WorkingCanvas.tsx) return early when deck's picking info has no
  // feature (`if (info.index < 0) return;`). Expected failure: no pick runs at the tap's pixel, because the info given is the pointer-down one.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "picks afresh at the tap's own pixel and emits the feature with its bounds, whatever deck's own info says":
  //   AssertionError: expected undefined to match object { x: 12, y: 34 }. Reverted after observing.
  it("picks afresh at the tap's own pixel and emits the feature with its bounds, whatever deck's own info says", () => {
    const onClickPick = vi.fn();
    const { push } = mount({ onClickPick });
    push();
    theDeck().pickReturn = { index: 0, layer: { id: layerIdsOfLastRender()[0] } };
    theDeck().props.onClick({ index: -1, layer: null }, { type: "click", srcEvent: { clientX: 12, clientY: 34 } });
    expect(theDeck().pickCalls.at(-1)).toMatchObject({ x: 12, y: 34 });
    expect(onClickPick).toHaveBeenCalledTimes(1);
    const result = onClickPick.mock.calls[0][0];
    expect(result.kind).toBe("feature");
    expect(result.bounds.xmax).toBeGreaterThan(result.bounds.xmin);
  });

  // RECORDED MUTATION for "the tap" (a double-click, OPEN-14): in the Deck's `onClick` (WorkingCanvas.tsx) remove the early return on `event.type === "dblclick"`.
  // Expected failure: the double-click picks and emits a result, where nothing was expected.
  // OBSERVED AT 41f270b4896642e3c6a05dd61397cb0b48409481: FAILED -- "a double-click event neither picks nor emits, and a click event at the same pixel still does":
  //   AssertionError: no inspection and no selection change: nothing is emitted: expected "vi.fn()" to not be called at all, but actually been called 1 times. The file's other 13 tests passed. Reverted after observing.
  it("a double-click event neither picks nor emits, and a click event at the same pixel still does", () => {
    const onClickPick = vi.fn();
    const { push } = mount({ onClickPick });
    push();
    theDeck().pickReturn = { index: 0, layer: { id: layerIdsOfLastRender()[0] } };
    const picksBefore = theDeck().pickCalls.length;
    theDeck().props.onClick({ index: -1, layer: null }, { type: "dblclick", srcEvent: { clientX: 12, clientY: 34 } });
    expect(onClickPick, "no inspection and no selection change: nothing is emitted").not.toHaveBeenCalled();
    expect(theDeck().pickCalls.length, "no pick").toBe(picksBefore);
    theDeck().props.onClick({ index: -1, layer: null }, { type: "click", srcEvent: { clientX: 12, clientY: 34 } });
    expect(onClickPick, "a click still emits").toHaveBeenCalledTimes(1);
    expect(onClickPick.mock.calls[0][0].kind).toBe("feature");
  });

  // RECORDED MUTATION for "the tap" (nothing under it): in the Deck's `onClick` (WorkingCanvas.tsx) never call `onTap` (delete the call).
  // Expected failure: no result is emitted for a tap on nothing.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "a tap on nothing emits nothing-kind, and a tap without a pixel emits no result":
  //   AssertionError: expected [] to deeply equal [ [ { kind: 'nothing' } ] ]. Reverted after observing.
  it("a tap on nothing emits nothing-kind, and a tap without a pixel emits no result", () => {
    const onClickPick = vi.fn();
    const { push } = mount({ onClickPick });
    push();
    theDeck().pickReturn = null;
    theDeck().props.onClick({}, { type: "click", srcEvent: { clientX: 1, clientY: 2 } });
    expect(onClickPick.mock.calls).toEqual([[{ kind: "nothing" }]]);
    theDeck().props.onClick({}, { type: "click" });
    expect(onClickPick).toHaveBeenCalledTimes(1);
  });

  // RECORDED MUTATION for "the tap" (the shared pick): in `pickCandidateAt` (WorkingCanvas.tsx) call `deck.pickObject({ x, y })` without the line
  // open's radius. Expected failure: the pick at the tap's pixel carries no radius.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "on a line open the tap's pick carries the line open's radius, as the settle re-pick's does":
  //   TypeError: actual value must be number or bigint, received "undefined". Reverted after observing.
  it("on a line open the tap's pick carries the line open's radius, as the settle re-pick's does", () => {
    const onClickPick = vi.fn();
    const { ref } = mount({ onClickPick, geometryEncoding: "geoarrow.linestring" });
    act(() => {
      ref.current!.pushBatch("sh_l", 0, loadBatchFixture("lv95-linestring-batch"), null);
    });
    theDeck().props.onClick({}, { type: "click", srcEvent: { clientX: 3, clientY: 4 } });
    expect(theDeck().pickCalls.at(-1)).toMatchObject({ x: 3, y: 4 });
    expect(theDeck().pickCalls.at(-1)?.radius).toBeGreaterThan(0);
  });
});

describe("the highlight prop (section 2.2)", () => {
  const firstId = (): bigint =>
    decodeBatch("sh_a", 0, loadBatchFixture("lv95-polygon-batch"), "geometry", ENCODING_POLYGON, null, null).ids[0];

  // RECORDED MUTATION for "the highlight" (order): in `render()` (WorkingCanvas.tsx) put the highlight layers before the data layers
  // (`[...highlightResult.layers, ...layers]`). Expected failure: the last layer is the data layer.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "the highlight layers come after the data layers, and nothing highlighted adds none":
  //   AssertionError: expected 'highlight:selected:sh_a:0' to be 'sh_a:0' // Object.is equality. Reverted after observing.
  it("the highlight layers come after the data layers, and nothing highlighted adds none", async () => {
    const { render, push } = mount();
    push();
    expect(layerIdsOfLastRender().some((id) => id.startsWith("highlight:"))).toBe(false);
    render({ highlight: { selected: new Set([firstId()]), inspected: null } });
    await frames(2);
    const ids = layerIdsOfLastRender();
    expect(ids[0]).toBe("sh_a:0");
    expect(ids.at(-1)).toBe("highlight:selected:sh_a:0");
  });

  // RECORDED MUTATION for "the highlight" (a prop change): in the highlight effect (WorkingCanvas.tsx) schedule nothing (empty effect body).
  // Expected failure: a new highlight draws nothing.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "a highlight change schedules the coalesced render, and a clear removes the layers":
  //   AssertionError: expected 3 to be greater than 3. Reverted after observing.
  it("a highlight change schedules the coalesced render, and a clear removes the layers", async () => {
    const { render, push } = mount();
    push();
    await frames(2); // the render the mount scheduled is flushed first, so that it cannot stand in for the highlight's own
    const calls = (): number => theDeck().setPropsCalls.filter((c) => c.layers).length;
    const before = calls();
    render({ highlight: { selected: new Set([firstId()]), inspected: null } });
    await frames(2);
    expect(calls()).toBeGreaterThan(before);
    render({ highlight: { selected: new Set(), inspected: null } });
    await frames(2);
    expect(layerIdsOfLastRender()).toEqual(["sh_a:0"]);
  });

  // RECORDED MUTATION for "the highlight" (emission): in `render()` (WorkingCanvas.tsx) call `onSelectionDrawnChangeRef.current?.(drawn)` on every pass
  // instead of the change-only emitter. Expected failure: the pass that drew the data (nothing highlighted) already emitted.
  // OBSERVED AT 6488360ffa1f58bf392e731f605e5a7255d24260: FAILED -- "onSelectionDrawnChange gets the drawn set once when it changes, and the empty set when it clears":
  //   AssertionError: nothing highlighted, nothing drawn: expected "vi.fn()" to not be called at all, but actually been called 2 times. Reverted after observing.
  it("onSelectionDrawnChange gets the drawn set once when it changes, and the empty set when it clears", async () => {
    const onSelectionDrawnChange = vi.fn();
    const { render, push } = mount({ onSelectionDrawnChange });
    push();
    expect(onSelectionDrawnChange, "nothing highlighted, nothing drawn").not.toHaveBeenCalled();
    const selected = new Set([firstId()]);
    render({ highlight: { selected, inspected: null } });
    await frames(2);
    expect(onSelectionDrawnChange).toHaveBeenCalledTimes(1);
    expect([...onSelectionDrawnChange.mock.calls[0][0]]).toEqual([firstId()]);
    render({ highlight: { selected, inspected: null } });
    await frames(2);
    expect(onSelectionDrawnChange, "a new wrapper with the same members").toHaveBeenCalledTimes(1);
    render({ highlight: { selected: new Set(), inspected: null } });
    await frames(2);
    expect(onSelectionDrawnChange).toHaveBeenCalledTimes(2);
    expect(onSelectionDrawnChange.mock.calls[1][0].size).toBe(0);
  });
});

describe("PC-U7: the filter a stream was issued with is on the resident batch (milestone 4 PR C, section 2.4 (c))", () => {
  // RECORDED MUTATION for "PC-U7": in `pushBatch` pass `null` to `decodeBatch` in place of `filter`. Expected failure: no resident batch was streamed under the filter object.
  it("PC-U7: a batch pushed through pushBatch, and one through pushTileBatch, under filter F is resident with filter F", () => {
    const filter = { predicate: "zone = 'residential'", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
    const streamedUnder = (f: unknown): boolean => f === filter;
    const { ref } = mount();
    act(() => {
      ref.current!.pushBatch("sh_a", 0, loadBatchFixture("lv95-polygon-batch"), filter);
    });
    expect(ref.current!.residentIdsStreamedUnder(streamedUnder).size).toBeGreaterThan(0);
    expect(ref.current!.residentIdsStreamedUnder((f) => f === null).size).toBe(0);

    act(() => root.unmount());
    root = createRoot(container);
    __resetResidencyArmForTests();
    setResidencyArm("candidate");
    const tiled = mount();
    act(() => {
      tiled.ref.current!.pushTileBatch("0:0", "sh_t", 0, loadBatchFixture("lv95-polygon-batch"), filter);
    });
    expect(tiled.ref.current!.residentIdsStreamedUnder(streamedUnder).size).toBeGreaterThan(0);
  });
});

describe("V-C1: the canvas's current view (B2 piece 1c, Amendment 12 item 2)", () => {
  const tick = (target: [number, number], zoom: number, isDragging: boolean): void => {
    act(() => {
      theDeck().props.onViewStateChange({ viewState: { target: [target[0], target[1], 0], zoom }, interactionState: { isDragging } });
    });
  };

  // RECORDED MUTATION for "V-C1": in `currentView` (WorkingCanvas.tsx) return `camera.targetX` and `camera.targetY` as the centre, without the origin.
  // Expected failure: after a gesture tick the centre is the local target and not the dataset-space point.
  it("the canvas's current view is its camera's target plus the frame origin and its held zoom, bit for bit, and null before any camera write", () => {
    const { ref } = mount();
    expect(ref.current!.currentView!(), "nothing written to the camera yet").toBeNull();

    // The fit puts the frame origin at the box's midpoint, (2_600_050, 1_200_050).
    act(() => ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }));
    const target: [number, number] = [123.45678901234567, -67.89012345678901];
    const zoom = 7.123456789012345;
    tick(target, zoom, true);
    const held = ref.current!.currentView!()!;
    expect(Object.is(held.centre[0], target[0] + 2_600_050), "centre x is the local target plus the origin").toBe(true);
    expect(Object.is(held.centre[1], target[1] + 1_200_050), "centre y is the local target plus the origin").toBe(true);
    expect(Object.is(held.zoom, zoom), "the held zoom, unchanged").toBe(true);

    // A settled tick far from the origin moves the origin to that world point; a tick at the local target (0, 0) then answers that point.
    tick([1_000_000, -500_000.25], zoom, false);
    tick([0, 0], zoom, true);
    const moved = ref.current!.currentView!()!;
    expect(Object.is(moved.centre[0], 1_000_000 + 2_600_050), "x is the dataset-space point after the origin moved").toBe(true);
    expect(Object.is(moved.centre[1], -500_000.25 + 1_200_050), "y is the dataset-space point after the origin moved").toBe(true);
  });
});

describe("U-FL4: the view the canvas shows (open-first-look-fills-fit-view, the form's §2.1 and §4)", () => {
  const tick = (target: [number, number], zoom: number, isDragging: boolean): void => {
    act(() => {
      theDeck().props.onViewStateChange({ viewState: { target: [target[0], target[1], 0], zoom }, interactionState: { isDragging } });
    });
  };

  // M-U4 (the form's §4): in `shownViewportBbox` (WorkingCanvas.tsx) drop the origin. Expected failure: at the fit, whose
  // `forceRecenter` moves the origin to the fitted box's midpoint.
  it("U-FL4: shownViewportBbox is null before any camera write, the box onViewShown received after the one-shot fit, and the box onViewportChanged received after an interactive tick", () => {
    __resetResidencyArmForTests();
    setResidencyArm("candidate"); // the tile arm's one-shot fit, as the first look's batches reach it
    const onViewShown = vi.fn<NonNullable<WorkingCanvasProps["onViewShown"]>>();
    const onViewportChanged = vi.fn<WorkingCanvasProps["onViewportChanged"]>();
    const { ref } = mount({ onViewShown, onViewportChanged });
    const shown = () => ref.current!.shownViewportBbox!();
    expect(shown(), "nothing written to the camera yet").toBeNull();

    act(() => {
      ref.current!.pushTileBatch(INITIAL_TILE_KEY, "sh_fl", 0, loadBatchFixture("lv95-polygon-batch"), null);
    });
    expect(onViewShown, "the one-shot fit").toHaveBeenCalledTimes(1);
    expect(onViewportChanged, "the fit reports nothing").not.toHaveBeenCalled();
    expect(shown(), "after the fit").toEqual(onViewShown.mock.calls[0][0]);

    tick([123.45678901234567, -67.89012345678901], 7.5, true);
    expect(onViewportChanged).toHaveBeenCalledTimes(1);
    expect(shown(), "after a drag tick").toEqual(onViewportChanged.mock.calls[0][0]);
    tick([1_000_000, -500_000.25], 7.5, false); // a settled tick far from the origin moves it
    expect(onViewportChanged).toHaveBeenCalledTimes(2);
    expect(shown(), "after a settled tick that moved the origin").toEqual(onViewportChanged.mock.calls[1][0]);
  });
});

describe("T-17: the camera write (B2 piece 1c, Amendment 54 O-17)", () => {
  // RECORDED MUTATION for T-17: in `applyView` (WorkingCanvas.tsx) the camera's target is the saved centre as it stands, the frame origin not subtracted.
  // Expected failure: `currentView` answers the centre plus the origin, not the saved centre.
  it("the camera write applies the saved view through the frame origin and marks the fit done", () => {
    const onViewportChanged = vi.fn<WorkingCanvasProps["onViewportChanged"]>();
    const onViewShown = vi.fn<NonNullable<WorkingCanvasProps["onViewShown"]>>();
    const { ref, push } = mount({ onViewportChanged, onViewShown });
    // A fit first, so that the frame origin is not the saved centre's.
    act(() => ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }));
    onViewportChanged.mockClear();
    onViewShown.mockClear();

    const centre: [number, number] = [2_600_321.123456789, 1_200_654.987654321];
    const zoom = 6.123456789012345;
    act(() => ref.current!.applyView!({ centre, zoom }));

    const held = ref.current!.currentView!()!;
    expect(Object.is(held.centre[0], centre[0]), "centre x, bit for bit").toBe(true);
    expect(Object.is(held.centre[1], centre[1]), "centre y, bit for bit").toBe(true);
    expect(Object.is(held.zoom, zoom), "zoom, bit for bit").toBe(true);
    expect(onViewportChanged, "the write reports no viewport").not.toHaveBeenCalled();
    expect(onViewShown, "the box it shows goes to onViewShown, as an unreported fit's does").toHaveBeenCalledTimes(1);

    push(); // the first look's data arrives: no auto-fit follows the write
    const after = ref.current!.currentView!()!;
    expect(Object.is(after.centre[0], centre[0]) && Object.is(after.centre[1], centre[1]) && Object.is(after.zoom, zoom), "no auto-fit after it").toBe(true);
  });
});

// colour-by-refill-keeps-the-view (the form's §4, Amendment 2 items 1 to 3, Amendment 4 items 2 and 3): the canvas's reset with `{ keepCamera: true }`, on the
// candidate arm (U-FL4's shape), batches through `pushTileBatch`, and `clearAllTiles()` before each reset as the session does. A fit is observed through
// `onViewShown`, which only an unreported camera write calls. Batch A is the default fixture (LV95 coordinates in the millions); batch B is
// `attributeBatchIpc([10n], [])`, whose ring lies at (0..1, 0..1) in the batch's own coordinates (`ring`, `attributeBatchIpc.ts`), far from A.
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";

describe("RK-C: the canvas's reset keeps the camera when asked (colour-by-refill-keeps-the-view)", () => {
  const tick = (target: [number, number], zoom: number, isDragging: boolean): void => {
    act(() => {
      theDeck().props.onViewStateChange({ viewState: { target: [target[0], target[1], 0], zoom }, interactionState: { isDragging } });
    });
  };
  const batchA = (): Uint8Array => loadBatchFixture("lv95-polygon-batch");
  const batchB = (): Uint8Array => attributeBatchIpc([10n], []).ipc;
  /** The candidate arm mounted, with batch A pushed: the open's one-shot auto-fit. */
  const fitted = (extra: Partial<WorkingCanvasProps> = {}) => {
    __resetResidencyArmForTests();
    setResidencyArm("candidate");
    const onViewShown = vi.fn<NonNullable<WorkingCanvasProps["onViewShown"]>>();
    const mounted = mount({ onViewShown, ...extra });
    const push = (handle: string, ipc: Uint8Array): ReturnType<WorkingCanvasHandle["pushTileBatch"]> => {
      let outcome: ReturnType<WorkingCanvasHandle["pushTileBatch"]> | undefined;
      act(() => {
        outcome = mounted.ref.current!.pushTileBatch(INITIAL_TILE_KEY, handle, 0, ipc, null);
      });
      return outcome!;
    };
    /** What the session does at a reissue: the clear, then the reset. */
    const reset = (options?: { keepCamera: true }): void => {
      act(() => {
        mounted.ref.current!.clearAllTiles();
        if (options === undefined) mounted.ref.current!.resetFitForNewGeneration();
        else mounted.ref.current!.resetFitForNewGeneration(options);
      });
    };
    return { ...mounted, onViewShown, push, reset, a: push("sh_a", batchA()) };
  };

  // RECORDED MUTATION for "RK-C1: after the auto-fit and a settled tick, a keepCamera reset then a batch elsewhere leaves the view and calls onViewShown no more" (M-C1): in
  // `resetFitForNewGeneration` (WorkingCanvas.tsx) ignore the option and clear `hasAutoFitRef`. Expected failure: batch B refits.
  it("RK-C1: after the auto-fit and a settled tick, a keepCamera reset then a batch elsewhere leaves the view and calls onViewShown no more", () => {
    const { ref, onViewShown, push, reset } = fitted();
    expect(onViewShown, "the auto-fit on batch A").toHaveBeenCalledTimes(1);
    tick([1_000_000, -500_000.25], 7.5, false); // a settled tick that moves the camera off the fit
    const before = ref.current!.currentView!()!;
    reset({ keepCamera: true });
    push("sh_b", batchB());
    const after = ref.current!.currentView!()!;
    expect(Object.is(after.centre[0], before.centre[0]) && Object.is(after.centre[1], before.centre[1]) && Object.is(after.zoom, before.zoom), "the view, bit for bit").toBe(true);
    expect(onViewShown, "no fit after the reset").toHaveBeenCalledTimes(1);
  });

  // RECORDED MUTATION for "RK-C2: a keepCamera reset still restarts the fit anchor: batch B's anchor is its own extent, and Zoom to layer reports the box fitToBbox reports for it" (M-C2): in
  // `resetFitForNewGeneration` (WorkingCanvas.tsx) leave `fitAnchorRef` when `keepCamera` is passed. Expected failure: the anchor is the union with batch A's extent.
  it("RK-C2: a keepCamera reset still restarts the fit anchor: batch B's anchor is its own extent, and Zoom to layer reports the box fitToBbox reports for it", () => {
    const onViewportChanged = vi.fn<WorkingCanvasProps["onViewportChanged"]>();
    const { ref, a, push, reset } = fitted({ onViewportChanged });
    reset({ keepCamera: true });
    const b = push("sh_b", batchB());
    const [ea, eb] = [a.batchExtent!, b.batchExtent!];
    expect(ea.xmin >= eb.xmin && ea.ymin >= eb.ymin && ea.xmax <= eb.xmax && ea.ymax <= eb.ymax, "A's extent is not inside B's, or the union with A would be B's extent").toBe(false);
    expect(b.fitAnchor, "B's anchor is its own extent").toEqual(b.batchExtent);
    onViewportChanged.mockClear();
    expect(ref.current!.fitToBounds()).toBe(true);
    expect(onViewportChanged).toHaveBeenCalledTimes(1);
    const zoomed = onViewportChanged.mock.calls[0][0];
    act(() => ref.current!.fitToBbox!(eb));
    expect(onViewportChanged).toHaveBeenCalledTimes(2);
    expect(zoomed, "Zoom to layer frames batch B alone").toEqual(onViewportChanged.mock.calls[1][0]);
  });

  // RECORDED MUTATION for "RK-C3: after a keepCamera reset, a size change that shrinks inside the area last reported goes to onViewShown, not onViewportWithinLastQuery" (M-C3): in
  // `resetFitForNewGeneration` (WorkingCanvas.tsx) leave `lastQueriedRef` when `keepCamera` is passed. Expected failure: the shrink is reported as within the last query.
  it("RK-C3: after a keepCamera reset, a size change that shrinks inside the area last reported goes to onViewShown, not onViewportWithinLastQuery", () => {
    const onViewportChanged = vi.fn<WorkingCanvasProps["onViewportChanged"]>();
    const onViewportWithinLastQuery = vi.fn();
    const { ref, onViewShown, reset } = fitted({ onViewportChanged, onViewportWithinLastQuery });
    act(() => ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }));
    expect(onViewportChanged, "the fit reports an area").toHaveBeenCalledTimes(1);
    reset({ keepCamera: true });
    size = { w: 100, h: 100 };
    theDeck().props.onResize();
    expect(onViewportWithinLastQuery, "no area is asked for after the reset").not.toHaveBeenCalled();
    expect(onViewShown, "the auto-fit, then the size change").toHaveBeenCalledTimes(2);
  });

  // RECORDED MUTATION for "RK-C4: a keepCamera reset before an Apply's first batch leaves the waiting fit armed" (M-C4): in `resetFitForNewGeneration` (WorkingCanvas.tsx)
  // set `hasAutoFitRef` true when `keepCamera` is passed. Expected failure: batch B does not fit.
  it("RK-C4: a keepCamera reset before an Apply's first batch leaves the waiting fit armed", () => {
    const { ref, onViewShown, push, reset } = fitted();
    expect(onViewShown, "the auto-fit on batch A").toHaveBeenCalledTimes(1);
    reset(); // an Apply's
    reset({ keepCamera: true }); // a refill before the Apply's first batch
    push("sh_b", batchB());
    expect(onViewShown, "batch B fits").toHaveBeenCalledTimes(2);
    expect(onViewShown.mock.calls[1][0], "the box now shown").toEqual(ref.current!.shownViewportBbox!());
  });

  // RECORDED MUTATION for "RK-C5: a plain reset after the auto-fit still arms the fit: the next batch fits" (M-C5): in `resetFitForNewGeneration` (WorkingCanvas.tsx) leave
  // `hasAutoFitRef` on a plain reset. Expected failure: batch B does not fit.
  it("RK-C5: a plain reset after the auto-fit still arms the fit: the next batch fits", () => {
    const { onViewShown, push, reset } = fitted();
    reset();
    push("sh_b", batchB());
    expect(onViewShown, "the auto-fit, then batch B's").toHaveBeenCalledTimes(2);
  });
});

describe("the producer passes the ceiling's kind (SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md OPEN-2 (a), C-K2)", () => {
  // RECORDED MUTATION for C-K2: in `WorkingCanvas.tsx`'s catch pass the constant "vertex-ceiling" as the kind, not `ceilingKindOf(e)`. Expected failure: the pick class's kind.
  // OBSERVED AT a17db128abecd0764977cf0ba5bfc44e48ae898f: FAILED -- "C-K2: a pick ceiling reaches onCanvasRefusal with pick-ceiling, and a vertex ceiling with vertex-ceiling": AssertionError: expected 'vertex-ceiling' to be 'pick-ceiling' // Object.is equality. Reverted after observing.
  it("C-K2: a pick ceiling reaches onCanvasRefusal with pick-ceiling, and a vertex ceiling with vertex-ceiling", () => {
    const onCanvasRefusal = vi.fn();
    const { push } = mount({ onCanvasRefusal });
    ceilingArm.next = "pick";
    push();
    expect(onCanvasRefusal).toHaveBeenCalledTimes(1);
    expect(onCanvasRefusal.mock.calls[0][0]).toBe("sh_a");
    expect(onCanvasRefusal.mock.calls[0][2]).toBe("pick-ceiling");
    expect(onCanvasRefusal.mock.calls[0][1], "the message is the class's own").toContain(
      "The map can identify at most 16,777,215 per batch, so this batch was not drawn."
    );

    ceilingArm.next = "vertex";
    push();
    expect(onCanvasRefusal).toHaveBeenCalledTimes(2);
    expect(onCanvasRefusal.mock.calls[1][2]).toBe("vertex-ceiling");
    expect(onCanvasRefusal.mock.calls[1][1]).toContain("MAX_RESIDENT_VERTICES");
  });

  // RECORDED MUTATION for "C-K2: an unarmed push calls through to the original ceiling check and refuses nothing": in `pushBatch` (WorkingCanvas.tsx) call `onCanvasRefusalRef.current` after every batch that was added.
  // Expected failure: an unarmed push refuses a batch it admitted.
  // OBSERVED AT b9594a2f78b6dfdcdca4bf9345fee1c6acfb955e: FAILED -- "C-K2: an unarmed push calls through to the original ceiling check and refuses nothing": AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times. Reverted after observing.
  it("C-K2: an unarmed push calls through to the original ceiling check and refuses nothing", () => {
    const onCanvasRefusal = vi.fn();
    const { push } = mount({ onCanvasRefusal });
    push();
    expect(onCanvasRefusal).not.toHaveBeenCalled();
  });
});

// ------------------------------------------------------------------------------------------------
// Several features under the pointer (ADR-028 Amendment 5; form sections 2.3 to 2.5). Fake Deck stacks of picking infos over the engine's committed polygon batch.
// ------------------------------------------------------------------------------------------------
describe("several features under the pointer: the hover and the list", () => {
  const CHOICE_LINE = "Choose one to inspect it.";
  const decoded = decodeBatch("sh_a", 0, loadBatchFixture("lv95-polygon-batch"), "geometry", ENCODING_POLYGON, null, null);
  /** A part ordinal of row 0 and one of the first other row: two features of the fixture. */
  const ORDINAL_A = 0;
  const ORDINAL_B = decoded.partToRow.findIndex((row) => row !== decoded.partToRow[0]);
  const info = (index: number): FakePickingInfo => ({ index, layer: { id: layerIdsOfLastRender()[0] } });
  const twoFeatures = (): FakePickingInfo[] => [info(ORDINAL_A), info(ORDINAL_B)];
  const click = (x = 12, y = 34): void => {
    act(() => theDeck().props.onClick({ index: -1, layer: null }, { type: "click", srcEvent: { clientX: x, clientY: y } }));
  };
  const listIn = (): Element | null => container.querySelector(".pick-list");
  const cameraWrites = (): number => theDeck().setPropsCalls.filter((c) => c.initialViewState !== undefined).length;

  // RECORDED MUTATION for "SF14: a hover over two features emits several with no id, and over one feature emits its id": in the Deck's `onHover` (WorkingCanvas.tsx) give the readout of deck's own `info` at once (resolve `info.index` and `info.layer` and emit the id); applied apart: drop every on-canvas test between `onHover` and the pick (`isPointerOnCanvas` in `onHover` and in the settle).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED, each apart. (1) the readout of deck's own `info` emitted in `onHover`: "SF14": AssertionError: before the settle nothing but an empty readout was given: expected false to be true // Object.is equality (and "SF26" fails too). (2) the on-canvas tests kept in their places and made always true (`isPointerOnCanvas(capture) || true` at both; the plain removal did not compile: `isPointerOnCanvas` was then never read): "SF14": AssertionError: and after the settle: expected [ { kind: 'several' } ] to deeply equal [ null ]. Reverted after observing.
  it("SF14: a hover over two features emits several with no id, and over one feature emits its id", () => {
    const onHover = vi.fn();
    const { push } = mount({ onHover });
    push();
    vi.useFakeTimers();
    try {
      const picksBefore = theDeck().pickCalls.length;
      theDeck().pickReturns = twoFeatures();
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      expect(theDeck().pickCalls.length, "before the settle: no pick of ours").toBe(picksBefore);
      expect(onHover.mock.calls.every(([readout]) => readout === null), "before the settle nothing but an empty readout was given").toBe(true);
      settle();
      expect(onHover.mock.calls.at(-1)).toEqual([{ kind: "several" }]);
      expect(theDeck().pickCalls.at(-1), "asked for two objects at the pointer's own pixel").toMatchObject({ x: 50, y: 60, depth: 2 });

      theDeck().pickReturns = [info(ORDINAL_B)];
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_B, layer: info(ORDINAL_B).layer });
      settle();
      const one = onHover.mock.calls.at(-1)?.[0];
      expect(one.id, "one feature, its id").toBe(decoded.ids[decoded.partToRow[ORDINAL_B]]);

      const picksBeforeOff = theDeck().pickCalls.length;
      theDeck().pickReturns = twoFeatures();
      theDeck().props.onHover({ x: -1, y: -1, index: -1, layer: null });
      expect(onHover.mock.calls.at(-1), "a pointer off the canvas over a stack emits null at once").toEqual([null]);
      settle();
      expect(onHover.mock.calls.at(-1), "and after the settle").toEqual([null]);
      expect(theDeck().pickCalls.length, "and calls no pick").toBe(picksBeforeOff);

      theDeck().pickReturns = [info(-1)];
      theDeck().props.onHover({ x: 50, y: 60, index: -1, layer: null });
      settle();
      expect(onHover.mock.calls.at(-1), "an answer whose only object has index -1 emits null").toEqual([null]);

      theDeck().pickReturns = [info(-1), ...twoFeatures()];
      theDeck().props.onHover({ x: 50, y: 60, index: -1, layer: null });
      settle();
      expect(onHover.mock.calls.at(-1), "an object of index -1 on top of two features still gives several").toEqual([{ kind: "several" }]);
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION for "SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen": in the tap's emit (WorkingCanvas.tsx) call `fitToExtent(residentExtentRef.current, false)` on opening; applied apart: emit the choice without `bounds`.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF15": (a) AssertionError: no camera was written: expected 2 to be 1 // Object.is equality; (b) AssertionError: the choice is what a click on that feature alone emits, bounds, row and filter included: expected { kind: 'feature', …(4) } to deeply equal { kind: 'feature', …(4) }. Reverted after observing.
  it("SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen", () => {
    const onClickPick = vi.fn();
    const { push } = mount({ onClickPick, choiceLine: CHOICE_LINE });
    push();
    const writesBefore = cameraWrites();
    const queriesBefore = (theDeck().setPropsCalls.length);
    theDeck().pickReturns = twoFeatures();
    click();
    expect(onClickPick).toHaveBeenCalledTimes(1);
    expect(onClickPick.mock.calls[0][0].kind).toBe("several");
    expect(onClickPick.mock.calls[0][0].features).toHaveLength(2);
    expect(listIn(), "the list is open").not.toBeNull();
    expect(listIn()?.querySelector(".pick-list-choice")?.textContent).toBe(CHOICE_LINE);
    expect(cameraWrites(), "no camera was written").toBe(writesBefore);
    expect(theDeck().setPropsCalls.length, "and nothing else was set on deck").toBe(queriesBefore);
    expect(onClickPick.mock.calls.filter(([r]) => r.kind === "feature"), "no feature until one is chosen").toHaveLength(0);

    const buttons = Array.from(listIn()!.querySelectorAll("button"));
    expect(buttons).toHaveLength(2);
    act(() => buttons[1].click());
    expect(listIn(), "a choice closes the list").toBeNull();
    expect(onClickPick).toHaveBeenCalledTimes(2);
    const chosen = onClickPick.mock.calls[1][0];

    theDeck().pickReturns = [info(ORDINAL_B)];
    click();
    expect(onClickPick).toHaveBeenCalledTimes(3);
    expect(chosen.kind).toBe("feature");
    expect(chosen, "the choice is what a click on that feature alone emits, bounds, row and filter included").toEqual(onClickPick.mock.calls[2][0]);
    expect(chosen.bounds).toBeDefined();
    expect(listIn(), "one feature opens no list").toBeNull();
  });

  // RECORDED MUTATION for "SF16: the list closes on each event that ends it, and a list closed by one emits nothing": in `clearAllTiles` (WorkingCanvas.tsx) remove the `closeList()` call.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF16": AssertionError: a refill (clearAllTiles): the list closed: expected <div class="pick-list" …(3)>…(3)</div> to be null. Reverted after observing.
  it("SF16: the list closes on each event that ends it, and a list closed by one emits nothing", () => {
    type Mounted = ReturnType<typeof mount>;
    const matchMediaListeners: Array<() => void> = [];
    const matchMediaCalls: string[] = [];
    (window as unknown as { matchMedia: unknown }).matchMedia = (query: string) => {
      matchMediaCalls.push(query);
      return {
        addEventListener: (_type: string, listener: () => void) => matchMediaListeners.push(listener),
        removeEventListener: (_type: string, listener: () => void) => {
          const at = matchMediaListeners.indexOf(listener);
          if (at >= 0) matchMediaListeners.splice(at, 1);
        },
      };
    };
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    try {
      const go = (fn: () => void): void => {
        act(() => {
          fn();
        });
      };
      const cases: Array<[string, (m: Mounted) => void]> = [
        ["a camera change from deck", () => go(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: 3 }, interactionState: {} }))],
        ["a fit", (m) => go(() => m.ref.current!.fitToBbox!({ xmin: 2_600_000, ymin: 1_200_000, xmax: 2_600_100, ymax: 1_200_100 }))],
        ["a resize", () => go(() => { size = { w: 800, h: 600 }; theDeck().props.onResize(); })],
        ["a change of device pixel ratio", () => go(() => matchMediaListeners.slice().forEach((l) => l()))],
        ["a refill (clearAllTiles)", (m) => go(() => m.ref.current!.clearAllTiles())],
        ["a refill (clearStream)", (m) => go(() => m.ref.current!.clearStream("sh_a"))],
        ["a new generation", (m) => go(() => m.ref.current!.resetFitForNewGeneration())],
        ["a change of what a choice does", (m) => m.render({ choiceLine: "Choose one to make it the whole selection." })],
        ["the end of the session", (m) => m.render({ choiceLine: null })],
        ["Escape", () => go(() => { document.activeElement?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })); })],
        ["a press outside", () => go(() => { outside.dispatchEvent(new Event("pointerdown", { bubbles: true })); })],
        ["the focus moving to another control", () => go(() => { document.activeElement?.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: outside })); })],
      ];
      for (const [name, event] of cases) {
        act(() => root.unmount());
        container.remove();
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
        decks.length = 0;
        size = { w: 400, h: 300 };
        matchMediaListeners.length = 0;
        const onClickPick = vi.fn();
        const m = mount({ onClickPick, choiceLine: CHOICE_LINE });
        m.push();
        outside.focus();
        theDeck().pickReturns = twoFeatures();
        click();
        expect(listIn(), `${name}: the list opened`).not.toBeNull();
        const emitted = onClickPick.mock.calls.length;
        event(m);
        expect(listIn(), `${name}: the list closed`).toBeNull();
        expect(onClickPick.mock.calls.length, `${name}: closing emitted nothing`).toBe(emitted);
        if (name === "Escape") expect(document.activeElement, "Escape gives the focus back").toBe(outside);
      }
      expect(matchMediaCalls.length, "the device pixel ratio query is made again after each change").toBeGreaterThan(cases.length);

      // A dropped tile does not close it; another open replaces it; a click with no line for it opens none; the unmount takes it.
      const onClickPick = vi.fn();
      act(() => root.unmount());
      container.remove();
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);
      decks.length = 0;
      const m = mount({ onClickPick, choiceLine: CHOICE_LINE });
      m.push();
      theDeck().pickReturns = twoFeatures();
      click();
      act(() => { m.ref.current!.clearTile("not-resident"); });
      expect(listIn(), "a dropped tile does not close it").not.toBeNull();
      click(70, 80);
      expect(container.querySelectorAll(".pick-list"), "another open leaves one list").toHaveLength(1);
      expect(onClickPick.mock.calls.map(([r]) => r.kind), "each click emits its answer once").toEqual(["several", "several"]);
      m.render({ choiceLine: null });
      click();
      expect(listIn(), "no line for a choice: no list").toBeNull();
      expect(onClickPick.mock.calls.at(-1)?.[0].kind, "yet the answer is emitted").toBe("several");
      m.render({ choiceLine: CHOICE_LINE });
      click();
      expect(listIn()).not.toBeNull();
      act(() => root.unmount());
      expect(container.querySelector(".pick-list"), "the unmount takes it").toBeNull();
      root = createRoot(container);
    } finally {
      outside.remove();
      delete (window as unknown as { matchMedia?: unknown }).matchMedia;
    }
  });

  // RECORDED MUTATION for "SF17: a double click on a pile opens no list": in the Deck's `onClick` (WorkingCanvas.tsx) remove the `if (event.type === "dblclick") return;` line.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF17": AssertionError: expected <div class="pick-list" …(3)>…(3)</div> to be null. Reverted after observing.
  it("SF17: a double click on a pile opens no list", () => {
    const onClickPick = vi.fn();
    const { push } = mount({ onClickPick, choiceLine: CHOICE_LINE });
    push();
    theDeck().pickReturns = twoFeatures();
    act(() => theDeck().props.onClick({ index: -1, layer: null }, { type: "dblclick", srcEvent: { clientX: 12, clientY: 34 } }));
    expect(listIn()).toBeNull();
    expect(onClickPick).not.toHaveBeenCalled();
    click();
    expect(listIn(), "a single click on the same pile does").not.toBeNull();
  });

  const settle = (): void => {
    act(() => {
      vi.advanceTimersByTime(HOVER_REPICK_SETTLE_MS);
    });
  };
  const canvasEl = (): HTMLCanvasElement => container.querySelector("canvas")!;
  const fire = (target: EventTarget, type: string, x = 0, y = 0): void => {
    act(() => {
      target.dispatchEvent(new MouseEvent(type, { clientX: x, clientY: y, bubbles: true }));
    });
  };
  const layerAsked = (id: string, isPicking = true): boolean => theDeck().props.layerFilter({ layer: { id }, isPicking });
  /** What the layer filter answers for `ids` during a pick of ours at (x, y): the fake deck asks it while `pickMultipleObjects` runs, and a tap picks at its own pixel. */
  const askedDuringOurPick = (ids: string[], x: number, y: number): Record<string, boolean> => {
    const answers: Record<string, boolean> = {};
    theDeck().duringPick = () => {
      for (const id of ids) answers[id] = layerAsked(id);
    };
    click(x, y);
    theDeck().duringPick = null;
    return answers;
  };
  const remount = (extra: Partial<WorkingCanvasProps>): ReturnType<typeof mount> => {
    act(() => root.unmount());
    container.remove();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    decks.length = 0;
    size = { w: 400, h: 300 };
    return mount(extra);
  };
  interface Scene {
    id: string;
    box: AuthoritativeBbox;
    /** The canvas pixel of a place of the dataset's frame, at the fitted camera. */
    px: (x: number) => number;
    py: (y: number) => number;
    ref: ReturnType<typeof mount>["ref"];
  }
  /** One batch, small in the middle of a wide view: its box is a few pixels across, so that a pixel can lie well outside it. */
  const scene = (encoding: string, fixture: Parameters<typeof loadBatchFixture>[0], extra: Partial<WorkingCanvasProps> = {}): Scene => {
    const m = remount({ geometryEncoding: encoding, ...extra } as Partial<WorkingCanvasProps>);
    act(() => {
      m.ref.current!.pushBatch("sh_a", 0, loadBatchFixture(fixture), null);
    });
    const box = extentOfBatch(decodeBatch("sh_a", 0, loadBatchFixture(fixture), "geometry", encoding as never, null, null))!;
    const cx = (box.xmin + box.xmax) / 2;
    const cy = (box.ymin + box.ymax) / 2;
    const half = Math.max(box.xmax - box.xmin, box.ymax - box.ymin, 1) * 60;
    act(() => m.ref.current!.fitToBbox!({ xmin: cx - half, ymin: cy - half, xmax: cx + half, ymax: cy + half }));
    const view = theDeck().setPropsCalls.filter((c) => c.initialViewState !== undefined).at(-1)!.initialViewState as { zoom: number };
    const s = 2 ** view.zoom;
    return { id: layerIdsOfLastRender()[0], box, ref: m.ref, px: (x) => Math.round(size.w / 2 + (x - cx) * s), py: (y) => Math.round(size.h / 2 - (y - cy) * s) };
  };

  // RECORDED MUTATION for "SF23: a look draws only the batches whose widened box holds the pointer, and every layer with no resident batch": in the layer filter (WorkingCanvas.tsx) let every layer through (`return true;` for a picking pass); applied apart: drop a layer with no resident batch (`if (batch === undefined) return false;`); applied apart: give the reach an outline width of 0 (`pointOutlineWidthPx: 0`); applied apart: judge a pick of ours at the last `pointermove` pixel (`place = lastMovePxRef.current ?? ours`).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED, each apart, "SF23". (1) `draws = place === null || layerMayDrawAt(layer.id, place) || true;` (a plain `draws = true;` did not compile: two names were then never read): AssertionError: six pixels beyond its box: not drawn there: expected true to be false // Object.is equality. (2) `return false` for a layer with no resident batch: AssertionError: no resident batch: drawn: expected false to be true // Object.is equality. (3) `pointOutlineWidthPx: 0`: AssertionError: ten pixels from a point with a 6 px outline: its outline is drawn there: expected false to be true // Object.is equality. (4) `place = lastMovePxRef.current ?? ours`: AssertionError: ours: its own pixel, though the pointer last moved far away: expected false to be true // Object.is equality. Reverted after observing.
  it("SF23: a look draws only the batches whose widened box holds the pointer, and every layer with no resident batch", () => {
    // Polygons: drawn from their coordinates and no further; the margin of 2 px and nothing else.
    const polygon = scene(ENCODING_POLYGON, "lv95-polygon-batch");
    expect(typeof theDeck().props.layerFilter, "given once, at construction").toBe("function");
    const rightEdge = polygon.px(polygon.box.xmax);
    const midY = polygon.py((polygon.box.ymin + polygon.box.ymax) / 2);
    expect(askedDuringOurPick([polygon.id], polygon.px((polygon.box.xmin + polygon.box.xmax) / 2), midY)[polygon.id], "the pointer is over the batch").toBe(true);
    expect(askedDuringOurPick([polygon.id], rightEdge + 1, midY)[polygon.id], "one pixel beyond its box: within the margin").toBe(true);
    expect(askedDuringOurPick([polygon.id], rightEdge + 6, midY)[polygon.id], "six pixels beyond its box: not drawn there").toBe(false);
    expect(askedDuringOurPick([polygon.id], 2, 2)[polygon.id], "at a corner of the canvas").toBe(false);
    // A layer with no resident batch is drawn wherever the pointer is: a pick that finds it must be able to say it left it out.
    expect(askedDuringOurPick(["sh_gone:9"], 2, 2)["sh_gone:9"], "no resident batch: drawn").toBe(true);
    // A pick of ours is judged at its own pixel, never at the last pointermove's; deck's own pick is judged at the last pointermove's.
    fire(canvasEl(), "pointermove", 2, 2);
    expect(askedDuringOurPick([polygon.id], polygon.px((polygon.box.xmin + polygon.box.xmax) / 2), midY)[polygon.id], "ours: its own pixel, though the pointer last moved far away").toBe(true);
    expect(layerAsked(polygon.id), "deck's own pick: the pointer last moved far away").toBe(false);
    fire(canvasEl(), "pointermove", polygon.px((polygon.box.xmin + polygon.box.xmax) / 2), midY);
    expect(layerAsked(polygon.id), "deck's own pick: the pointer last moved over the batch").toBe(true);
    expect(askedDuringOurPick([polygon.id], 2, 2)[polygon.id], "ours at the corner, though the pointer last moved over the batch").toBe(false);

    // Points: the disc and the whole width of the outline are drawn beyond the coordinates (radius 4 px, outline 6 px, margin 2 px).
    const outlined = scene(ENCODING_POINT, "lv95-point-batch", { style: { ...DEFAULT_STYLE_STATE, outlineWidth: 6 } });
    const pointEdge = outlined.px(outlined.box.xmax);
    const pointY = outlined.py((outlined.box.ymin + outlined.box.ymax) / 2);
    expect(askedDuringOurPick([outlined.id], pointEdge + 10, pointY)[outlined.id], "ten pixels from a point with a 6 px outline: its outline is drawn there").toBe(true);
    expect(askedDuringOurPick([outlined.id], pointEdge + 16, pointY)[outlined.id], "sixteen pixels: not").toBe(false);
    const plain = scene(ENCODING_POINT, "lv95-point-batch");
    expect(askedDuringOurPick([plain.id], plain.px(plain.box.xmax) + 4, plain.py((plain.box.ymin + plain.box.ymax) / 2))[plain.id], "four pixels from a point without an outline").toBe(true);
    expect(askedDuringOurPick([plain.id], plain.px(plain.box.xmax) + 10, plain.py((plain.box.ymin + plain.box.ymax) / 2))[plain.id], "ten pixels from a point without an outline: not").toBe(false);

    // Lines: half the line's width and the pick radius of 4 px, and the margin.
    const line = scene(ENCODING_LINESTRING, "lv95-linestring-batch");
    const lineY = line.py((line.box.ymin + line.box.ymax) / 2);
    expect(askedDuringOurPick([line.id], line.px(line.box.xmax) + 5, lineY)[line.id], "five pixels from a line: inside the pick radius").toBe(true);
    expect(askedDuringOurPick([line.id], line.px(line.box.xmax) + 12, lineY)[line.id], "twelve pixels: not").toBe(false);
  });

  // RECORDED MUTATION for "SF24: drawing the map lets every layer through, and a pick that is not ours draws none while a button is down": in the layer filter (WorkingCanvas.tsx) drop the test for a picking pass (remove `if (!isPicking) return true;`); applied apart: drop the test for the button (remove the `pointerButtonDownRef.current` condition).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED, each apart, "SF24". (1) the line `if (!isPicking) return true;` replaced by `void isPicking;` (its plain removal did not compile: `isPicking` was then never read): AssertionError: drawing the map: every layer, wherever the pointer is: expected false to be true // Object.is equality. (2) the button condition removed: AssertionError: a button is down: a pick that is not ours draws none: expected true to be false // Object.is equality. Reverted after observing.
  it("SF24: drawing the map lets every layer through, and a pick that is not ours draws none while a button is down", () => {
    const sc = scene(ENCODING_POLYGON, "lv95-polygon-batch");
    const overX = sc.px((sc.box.xmin + sc.box.xmax) / 2);
    const overY = sc.py((sc.box.ymin + sc.box.ymax) / 2);
    fire(canvasEl(), "pointermove", 2, 2);
    expect(layerAsked(sc.id, false), "drawing the map: every layer, wherever the pointer is").toBe(true);
    expect(layerAsked("sh_gone:9", false)).toBe(true);
    fire(canvasEl(), "pointermove", overX, overY);
    expect(layerAsked(sc.id), "no button: a pick that is not ours draws what lies at the pointer").toBe(true);
    fire(canvasEl(), "pointerdown", overX, overY);
    expect(layerAsked(sc.id), "a button is down: a pick that is not ours draws none").toBe(false);
    expect(layerAsked("sh_gone:9"), "none, also a layer with no resident batch").toBe(false);
    expect(layerAsked(sc.id, false), "the map is still drawn").toBe(true);
    expect(askedDuringOurPick([sc.id], overX, overY)[sc.id], "a pick of ours is judged by its own pixel while a button is down").toBe(true);
    fire(document.body, "pointerup", overX, overY);
    expect(layerAsked(sc.id), "the button is up").toBe(true);
  });

  // RECORDED MUTATION for "SF26: a moving pointer makes no pick of ours, and one settle after it stops answers once": in the Deck's `onHover` (WorkingCanvas.tsx) make the look there (`hoverAnswer(readPick(...))` and `emitHoverReadout`, as before this amendment).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- "SF26": AssertionError: twelve moves, each nearer than the settle time to the last: no pick of ours: expected 12 to be +0 // Object.is equality; also "SF14": AssertionError: before the settle: no pick of ours: expected 1 to be +0, and "SF28": AssertionError: before any pick: expected 7 to be 6. Reverted after observing.
  it("SF26: a moving pointer makes no pick of ours, and one settle after it stops answers once", () => {
    const onHover = vi.fn();
    const { push } = mount({ onHover });
    push();
    vi.useFakeTimers();
    try {
      theDeck().pickReturns = twoFeatures();
      const picksBefore = theDeck().pickCalls.length;
      for (let i = 0; i < 12; i++) {
        theDeck().props.onHover({ x: 50 + i, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
        act(() => {
          vi.advanceTimersByTime(Math.floor(HOVER_REPICK_SETTLE_MS / 3));
        });
      }
      expect(theDeck().pickCalls.length, "twelve moves, each nearer than the settle time to the last: no pick of ours").toBe(picksBefore);
      expect(onHover.mock.calls.every(([readout]) => readout === null), "and no answer").toBe(true);
      settle();
      expect(theDeck().pickCalls.length - picksBefore, "one settle, one look").toBe(1);
      expect(theDeck().pickCalls.at(-1), "at the last pixel, for two objects").toMatchObject({ x: 61, y: 60, depth: 2 });
      expect(onHover.mock.calls.filter(([readout]) => readout !== null), "answered once").toEqual([[{ kind: "several" }]]);
      settle();
      settle();
      expect(theDeck().pickCalls.length - picksBefore, "and no look after it").toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION for "SF28: a pointer that rests over nothing on a polygon open below the pixel rule says nothing, and a camera that settles there refuses as before (the mounted canvas)": in the Deck's `onHover` (WorkingCanvas.tsx) arm the settle as a camera change does (`hoverRepick.schedule()` in place of `hoverRepick.schedule("pointer")`).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- "SF28": AssertionError: over nothing: nothing, never the refusal: expected false to be true // Object.is equality. Reverted after observing.
  it("SF28: a pointer that rests over nothing on a polygon open below the pixel rule says nothing, and a camera that settles there refuses as before (the mounted canvas)", () => {
    const onHover = vi.fn();
    const { push } = mount({ onHover });
    push();
    vi.useFakeTimers();
    try {
      // A feature rests under the pointer at the fitted camera: its id stands.
      theDeck().pickReturns = [info(ORDINAL_A)];
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      settle();
      expect(onHover.mock.calls.at(-1)?.[0].id, "an id stands").toBeDefined();
      const farOut = (zoom: number): void => {
        act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom }, interactionState: {} }));
      };
      // The camera goes far out and settles: below the pixel rule a polygon open refuses, with no pick (as before).
      const picksAtCamera = theDeck().pickCalls.length;
      farOut(-12);
      settle();
      expect(onHover.mock.calls.at(-1), "a camera that settles there refuses").toEqual([{ kind: "below-pick-resolution" }]);
      expect(theDeck().pickCalls.length, "before any pick").toBe(picksAtCamera);

      // The pointer moves and rests over nothing: the refusal clears at once and the look says nothing.
      theDeck().pickReturns = null;
      const callsBefore = onHover.mock.calls.length;
      theDeck().props.onHover({ x: 70, y: 80, index: -1, layer: null });
      settle();
      const given = onHover.mock.calls.slice(callsBefore).map(([readout]) => readout);
      expect(given.length, "something was emitted").toBeGreaterThan(0);
      expect(given.every((readout) => readout === null), "over nothing: nothing, never the refusal").toBe(true);
      expect(theDeck().pickCalls.at(-1), "the look asked for one object").toMatchObject({ x: 70, y: 80, depth: 1 });

      // Over a feature of the same open: today's refusal, from what the look found.
      theDeck().pickReturns = [info(ORDINAL_A)];
      theDeck().props.onHover({ x: 71, y: 80, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      settle();
      expect(onHover.mock.calls.at(-1)).toEqual([{ kind: "below-pick-resolution" }]);

      // Both armed one settle -- a camera change, then a move over nothing: the camera's rule holds.
      theDeck().pickReturns = null;
      const picksBeforeBoth = theDeck().pickCalls.length;
      farOut(-12.5);
      theDeck().props.onHover({ x: 72, y: 80, index: -1, layer: null });
      settle();
      expect(onHover.mock.calls.at(-1), "both armed it: refused").toEqual([{ kind: "below-pick-resolution" }]);
      expect(theDeck().pickCalls.length, "before any pick").toBe(picksBeforeBoth);
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION for "SF28: a camera change that armed nothing leaves its settle a pointer's, so a move over nothing at once after it says nothing (the mounted canvas)": in `scheduleHoverRepick` (WorkingCanvas.tsx) put off the settle as the camera's whichever answer `hoverRepickActionForCameraChange` gave (`hoverRepick.schedule()` for both answers, in place of `hoverRepick.schedule("pointer")` where it answered "schedule").
  // OBSERVED AT 09bf4cf1470ebda8759ad1df485472cc9546189e (the product code of that commit, with this case added; the line then not yet changed, which is this mutation): FAILED -- "SF28": AssertionError: over nothing after a camera change that armed nothing: nothing, never the refusal: expected false to be true // Object.is equality. The line was then made.
  it("SF28: a camera change that armed nothing leaves its settle a pointer's, so a move over nothing at once after it says nothing (the mounted canvas)", () => {
    const onHover = vi.fn();
    const { push } = mount({ onHover });
    push();
    vi.useFakeTimers();
    try {
      // Nothing stands: no hover has been given. The camera goes far out, below the pixel rule of a polygon open, and at once the pointer moves over empty ground and rests.
      theDeck().pickReturns = null;
      const callsBefore = onHover.mock.calls.length;
      act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: -12 }, interactionState: {} }));
      theDeck().props.onHover({ x: 70, y: 80, index: -1, layer: null });
      settle();
      const given = onHover.mock.calls.slice(callsBefore).map(([readout]) => readout);
      expect(given.every((readout) => readout === null), "over nothing after a camera change that armed nothing: nothing, never the refusal").toBe(true);
      expect(theDeck().pickCalls.at(-1), "the look asked for one object").toMatchObject({ x: 70, y: 80, depth: 1 });
    } finally {
      vi.useRealTimers();
    }
  });

  // RECORDED MUTATION for "SF30: the release of a click arms one look at its own pixel, and no other release arms one": in the release listener (WorkingCanvas.tsx) drop the arming at the release (no `hoverRepick.schedule("pointer")`); applied apart: keep the stored pixel after a drag (no `lastPointerPxRef.current = null` on a release that arms nothing).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93, each apart. (1) the arming at the release dropped: FAILED -- "SF30": AssertionError: one look after the release: expected +0 to be 1 // Object.is equality. (2) the stored pixel kept after a drag (no `lastPointerPxRef.current = null`): GREEN on the test of 45046beec711a631c95add41a56525257ea6fe93 and on three stronger tries that were not committed, then FAILED on the test of 9403710308094b219b5f7b82ade62763a9eff050, which counts the `camera-settle-repick` trace lines: AssertionError: and no settle look: a stored pixel would leave the trace line again, as in regression.mjs K6 (v): expected 2 to be 1 // Object.is equality. Reverted after observing.
  it("SF30: the release of a click arms one look at its own pixel, and no other release arms one", () => {
    const onClickPick = vi.fn();
    const onHover = vi.fn();
    const debug = vi.spyOn(console, "debug").mockImplementation(() => undefined);
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    const { push } = mount({ onClickPick, onHover, choiceLine: CHOICE_LINE });
    push();
    vi.useFakeTimers();
    try {
      const canvas = canvasEl();
      const tap = (x: number, y: number): void => {
        theDeck().pickReturns = twoFeatures();
        act(() => theDeck().props.onClick({ index: -1, layer: null }, { type: "click", srcEvent: { clientX: x, clientY: y } }));
      };
      // The real order: a move, a press inside the settle time, the release one pixel away -- the settle (120 ms) comes before the renderer's click (about 300 ms).
      theDeck().pickReturns = twoFeatures();
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      const picksBeforePress = theDeck().pickCalls.length;
      fire(canvas, "pointerdown", 50, 60);
      fire(canvas, "pointerup", 51, 60);
      const picksAtRelease = theDeck().pickCalls.length;
      expect(picksAtRelease, "the press and the release made no pick").toBe(picksBeforePress);
      settle();
      expect(theDeck().pickCalls.length - picksAtRelease, "one look after the release").toBe(1);
      expect(theDeck().pickCalls.at(-1), "of depth 2, at the release's own pixel").toMatchObject({ x: 51, y: 60, depth: 2 });
      expect(onHover.mock.calls.at(-1), "it says several").toEqual([{ kind: "several" }]);
      tap(51, 60);
      expect(onClickPick, "the click emits once").toHaveBeenCalledTimes(1);
      expect(listIn(), "and the list opens").not.toBeNull();
      expect(onHover.mock.calls.at(-1), "the readout still says several").toEqual([{ kind: "several" }]);
      settle();
      expect(listIn(), "the list is still open").not.toBeNull();
      act(() => (listIn()!.querySelector("button") as HTMLButtonElement).click());
      expect(listIn(), "a choice closes it").toBeNull();

      // The renderer's click before the settle: the list opens, the look follows, and the list stays open.
      onClickPick.mockClear();
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      fire(canvas, "pointerdown", 50, 60);
      fire(canvas, "pointerup", 51, 60);
      const picksBeforeLook = theDeck().pickCalls.length;
      tap(51, 60);
      expect(listIn(), "the list opens").not.toBeNull();
      const picksAfterClick = theDeck().pickCalls.length;
      settle();
      expect(theDeck().pickCalls.length - picksAfterClick, "one look after the click").toBe(1);
      expect(picksAfterClick - picksBeforeLook, "the click's own pick").toBe(1);
      expect(listIn(), "the list is still open").not.toBeNull();
      expect(onClickPick, "the click emitted once").toHaveBeenCalledTimes(1);
      act(() => (listIn()!.querySelector("button") as HTMLButtonElement).click());

      // No other release arms a look and none emits: a drag that moved the map, a release off the canvas, a press that began elsewhere, a pointercancel.
      const quiet = (name: string, gesture: () => void): void => {
        settle();
        gesture();
        const picks = theDeck().pickCalls.length;
        const emitted = onHover.mock.calls.length;
        settle();
        settle();
        expect(theDeck().pickCalls.length, `${name}: no pick`).toBe(picks);
        expect(onHover.mock.calls.length, `${name}: no new readout`).toBe(emitted);
      };
      quiet("a drag that moved the map", () => {
        fire(canvas, "pointerdown", 50, 60);
        act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: 3 }, interactionState: { isDragging: true } }));
        fire(canvas, "pointerup", 80, 90);
      });
      quiet("a release off the canvas", () => {
        fire(canvas, "pointerdown", 50, 60);
        fire(document.body, "pointerup", 50, 60);
      });
      quiet("a release beyond the canvas's edge", () => {
        fire(canvas, "pointerdown", 50, 60);
        fire(canvas, "pointerup", size.w + 40, 60);
      });
      quiet("a press that began elsewhere", () => {
        fire(outside, "pointerdown", 50, 60);
        fire(canvas, "pointerup", 50, 60);
      });
      quiet("a pointercancel", () => {
        fire(canvas, "pointerdown", 50, 60);
        fire(canvas, "pointercancel", 50, 60);
      });

      // A refusal stands; a drag moves the map and drops the stored pixel; a camera change after it makes no pick.
      const settleLines = (): number => debug.mock.calls.filter((c) => c.includes("camera-settle-repick")).length;
      theDeck().pickReturns = [info(ORDINAL_A)];
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      settle();
      const linesBeforeCamera = settleLines();
      act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: -12 }, interactionState: {} }));
      settle();
      expect(settleLines() - linesBeforeCamera, "a camera change with a pixel stored by a move: its settle leaves its trace line").toBe(1);
      expect(onHover.mock.calls.at(-1), "a refusal stands").toEqual([{ kind: "below-pick-resolution" }]);
      theDeck().props.onHover({ x: 50, y: 60, index: ORDINAL_A, layer: info(ORDINAL_A).layer });
      settle();
      expect(onHover.mock.calls.at(-1)).toEqual([{ kind: "below-pick-resolution" }]);
      fire(canvas, "pointerdown", 50, 60);
      act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: -12.5 }, interactionState: { isDragging: true } }));
      fire(canvas, "pointerup", 90, 100);
      const picksAfterDrag = theDeck().pickCalls.length;
      const linesAfterDrag = settleLines();
      act(() => theDeck().props.onViewStateChange({ viewState: { target: [0, 0, 0], zoom: -13 }, interactionState: {} }));
      settle();
      expect(theDeck().pickCalls.length, "a camera change after a drag: no pick, at no pixel").toBe(picksAfterDrag);
      expect(settleLines(), "and no settle look: a stored pixel would leave the trace line again, as in regression.mjs K6 (v)").toBe(linesAfterDrag);
    } finally {
      vi.useRealTimers();
      debug.mockRestore();
      outside.remove();
    }
  });

  // ---------------------------------------------------------------------------------------------
  // The parts at the pointer (Amendment 5 of the form, part B): a look of ours on points and lines draws one small layer. The stand-in for deck's `layerManager` is set only here.
  // ---------------------------------------------------------------------------------------------
  const FA = { predicate: "a", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
  const FB = { predicate: "b", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
  const ML = decodeBatch("sh_a", 0, loadBatchFixture("lv95-multilinestring-batch"), "geometry", ENCODING_MULTILINESTRING, null, null);
  const mlPart = (ordinal: number): [number, number] => ML.parts.flat()[ordinal][0][0];
  interface StandIn {
    due: unknown;
    updates: number;
    onUpdate: (() => void) | null;
    needsUpdate: () => unknown;
    updateLayers: () => void;
  }
  const standIn = (): StandIn => {
    const st: StandIn = { due: false, updates: 0, onUpdate: null, needsUpdate: (): unknown => st.due, updateLayers: (): void => { st.updates += 1; st.onUpdate?.(); } };
    theDeck().layerManager = st;
    return st;
  };
  type SmallLayer = { id: string; props: { data: number[][][]; onError: (error: Error) => boolean } };
  const smallLayer = (): SmallLayer | undefined => (theDeck().props.layers as SmallLayer[]).find((l) => l.id === SMALL);
  /** Two batches of the multilinestring fixture under two filters, the camera fitted to a window of `windowM` metres round their middle. */
  const world = (windowM: number) => {
    const onClickPick = vi.fn();
    const m = remount({ geometryEncoding: ENCODING_MULTILINESTRING, onClickPick } as Partial<WorkingCanvasProps>);
    act(() => {
      m.ref.current!.pushBatch("sh_a", 0, loadBatchFixture("lv95-multilinestring-batch"), FA);
      m.ref.current!.pushBatch("sh_b", 0, loadBatchFixture("lv95-multilinestring-batch"), FB);
    });
    const box = extentOfBatch(ML)!;
    const cx = (box.xmin + box.xmax) / 2;
    const cy = (box.ymin + box.ymax) / 2;
    act(() => m.ref.current!.fitToBbox!({ xmin: cx - windowM / 2, ymin: cy - windowM / 2, xmax: cx + windowM / 2, ymax: cy + windowM / 2 }));
    const s = 2 ** (theDeck().setPropsCalls.filter((c) => c.initialViewState !== undefined).at(-1)!.initialViewState as { zoom: number }).zoom;
    const px = (x: number): number => Math.round(size.w / 2 + (x - cx) * s);
    const py = (y: number): number => Math.round(size.h / 2 - (y - cy) * s);
    return { onClickPick, s, cx, cy, px, py };
  };
  /** A deck that answers what the layer filter lets it draw: the first part of the small layer when that is drawn, else the part 3 of the first batch's own layer: the same feature either way. */
  const drawing = { small: false, whole: false, sawSmall: false, passes: 0 };
  const smartDeck = (): void => {
    drawing.passes = 0;
    theDeck().duringPick = () => {
      drawing.passes += 1;
      drawing.small = layerAsked(SMALL);
      drawing.sawSmall ||= drawing.small;
      drawing.whole = layerAsked("sh_a:0");
      theDeck().pickReturns = drawing.small ? [{ index: 0, layer: { id: SMALL } }] : [{ index: 3, layer: { id: "sh_a:0" } }];
    };
  };

  // RECORDED MUTATION for "SF33: a look finds the batch and ordinal of each part across batches and rows of several parts, and its table is checked against the pick ceiling": in `pickPassAt` (WorkingCanvas.tsx) take the small layer's index as the ordinal (`gpuOrdinal: info.index`); applied apart: drop the `checkPickCeiling` call.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- index as ordinal: "part 3 is the first part of row 2: its ordinal is not its row: expected [ 0n, 0n ] to deeply equal [ 2n, 2n ]"; no ceiling check: "the table was checked against the ceiling: expected 'pick' to be null". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF33: a look finds the batch and ordinal of each part across batches and rows of several parts, and its table is checked against the pick ceiling", () => {
    const w = world(200);
    const st = standIn();
    const [x3, y3] = mlPart(3);
    const pickIndex = (index: number) => {
      w.onClickPick.mockClear();
      theDeck().pickReturns = [{ index, layer: { id: SMALL } }];
      click(w.px(x3), w.py(y3));
      return w.onClickPick.mock.calls.at(-1)?.[0];
    };
    const a = pickIndex(0);
    const b = pickIndex(1);
    expect(st.updates, "the small layer was made").toBeGreaterThan(0);
    expect([a?.kind, b?.kind]).toEqual(["feature", "feature"]);
    expect(a.filter, "entry 0 of the table is the first batch's").toBe(FA);
    expect(b.filter, "entry 1 is the second batch's").toBe(FB);
    expect([a.pick.id, b.pick.id], "part 3 is the first part of row 2: its ordinal is not its row").toEqual([ML.ids[2], ML.ids[2]]);
    expect(smallLayer()?.props.data, "one datum for each part of the table").toHaveLength(2);
    const picks = theDeck().pickCalls.length;
    ceilingArm.next = "pick";
    try {
      click(w.px(x3), w.py(y3));
    } catch {
      // the refusal may reach the caller; what is asked is that the table was checked
    }
    expect(ceilingArm.next, "the table was checked against the ceiling").toBeNull();
    expect(theDeck().pickCalls.length, "and a refused table made no pick").toBe(picks);
  });

  // RECORDED MUTATION for "SF34: the small layer is drawn in a look of ours and nowhere else, and a polygon open makes none": in the layer filter (WorkingCanvas.tsx) let `pick-parts` through in the map's drawing; applied apart: in deck's own pick; applied apart: with every layer let through; applied apart: refuse a layer with no resident batch beside it.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- in the map: "the map's drawing: not the small layer: expected true to be false"; in deck's own pick: "deck's own pick: not the small layer: expected true to be false"; every layer let through: "every layer let through: not the small layer: expected { 'pick-parts': true, ... } to deeply equal { 'pick-parts': false, ... }"; a layer with no resident batch refused: "a look of ours: the small layer and a layer with no resident batch: expected { 'pick-parts': true, ... } to deeply equal { 'pick-parts': true, ... }". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF34: the small layer is drawn in a look of ours and nowhere else, and a polygon open makes none", () => {
    const w = world(200);
    standIn();
    const [x3, y3] = mlPart(3);
    const ids = [SMALL, "sh_a:0", "sh_b:0", "sh_gone:9"];
    expect(askedDuringOurPick(ids, w.px(x3), w.py(y3)), "a look of ours: the small layer and a layer with no resident batch").toEqual({ [SMALL]: true, "sh_a:0": false, "sh_b:0": false, "sh_gone:9": true });
    expect(layerAsked(SMALL, false), "the map's drawing: not the small layer").toBe(false);
    expect(layerAsked("sh_a:0", false), "and every other").toBe(true);
    fire(canvasEl(), "pointermove", w.px(x3), w.py(y3));
    expect(layerAsked(SMALL), "deck's own pick: not the small layer").toBe(false);
    const hook = (window as unknown as { __SPATIAL_E2E__: { severalFeaturesCost: (c: string) => Promise<unknown> } }).__SPATIAL_E2E__.severalFeaturesCost;
    void hook("every-layer");
    expect(askedDuringOurPick(ids, w.px(x3), w.py(y3)), "every layer let through: not the small layer").toEqual({ [SMALL]: false, "sh_a:0": true, "sh_b:0": true, "sh_gone:9": true });
    void hook("filtered");
    expect(layerAsked(SMALL), "and not between looks").toBe(false);

    const polygon = scene(ENCODING_POLYGON, "lv95-polygon-batch");
    const st = standIn();
    theDeck().pickReturns = [];
    click(polygon.px((polygon.box.xmin + polygon.box.xmax) / 2), polygon.py((polygon.box.ymin + polygon.box.ymax) / 2));
    expect(st.updates, "a polygon open: no update").toBe(0);
    expect(theDeck().setPropsCalls.some((c) => (c.layers as Array<{ id: string }> | undefined)?.some((l) => l.id === SMALL)), "and no small layer").toBe(false);
  });

  // RECORDED MUTATION for "SF35: the installed library has layerManager, updateLayers and needsUpdate, on the real LayerManager class and on the text of deck.js, since a Deck needs a graphics context": give the check a class without `updateLayers` (`class { needsUpdate() {} }`); applied apart: a class without `needsUpdate`; applied apart: a text that sets no `layerManager`.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- class without updateLayers and class without needsUpdate: the assertion labelled "deck 9.3.9: the names the look reads" expected true and got false; a text with no layerManager set (every occurrence renamed): the same assertion with the same label, expected true and got false. Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF35: the installed library has layerManager, updateLayers and needsUpdate, on the real LayerManager class and on the text of deck.js, since a Deck needs a graphics context", async () => {
    const { LayerManager } = await import("@deck.gl/core");
    const text = fs.readFileSync(path.resolve(__dirname, "../../node_modules/@deck.gl/core/dist/lib/deck.js"), "utf8");
    const holds = (cls: { prototype: object }, source: string): boolean =>
      typeof (cls.prototype as { needsUpdate?: unknown }).needsUpdate === "function" &&
      typeof (cls.prototype as { updateLayers?: unknown }).updateLayers === "function" &&
      /this\.layerManager\s*=\s*new LayerManager\(/.test(source);
    expect(holds(LayerManager as unknown as { prototype: object }, text), "deck 9.3.9: the names the look reads").toBe(true);
  });

  // RECORDED MUTATION for "SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start or to draw, when an update still stands after it was made, and when the internal is missing, and gives their answer; a whole-batch look made after a look with parts gives it too": in `pickPassAt` (WorkingCanvas.tsx) drop each of the five conditions, each apart; applied apart: keep the first answer when the failure comes while deck picks; applied apart: keep the table after the look.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- internal-missing dropped: "TypeError: manager.needsUpdate is not a function"; update-due dropped: "and the look set no layers: expected 6 to be 5"; no-camera dropped: "no camera: no throw: expected [Function] to not throw an error"; small-layer-failed dropped (after the one strengthening, which adds what was drawn in any pass): "the small layer fails to start: which layers were drawn, and in no pass the small layer when it is not to be used: expected [ false, true, true ] to deeply equal [ false, true, false ]"; still-due dropped: "an update still stands after it was made: ... expected [ true, false, true ] to deeply equal [ false, true, false ]"; failure while deck picks kept: "TypeError: Cannot read properties of undefined (reading 'id')". The table kept after the look stayed green: the table is read only while a pick of ours stands and each pick sets it, so no pick can tell it (equivalent; one assertion added, still green). Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF36: a look takes the whole batches when an update is due, when there is no camera, when the small layer fails to start or to draw, when an update still stands after it was made, and when the internal is missing, and gives their answer; a whole-batch look made after a look with parts gives it too", () => {
    const w = world(200);
    const st = standIn();
    smartDeck();
    const [x3, y3] = mlPart(3);
    const look = (): { small: boolean; whole: boolean; sawSmall: boolean; passes: number; feature: { filter: unknown; pick: { id: bigint } } | undefined } => {
      w.onClickPick.mockClear();
      drawing.small = false;
      drawing.whole = false;
      drawing.sawSmall = false;
      click(w.px(x3), w.py(y3));
      return { small: drawing.small, whole: drawing.whole, sawSmall: drawing.sawSmall, passes: drawing.passes, feature: w.onClickPick.mock.calls.at(-1)?.[0] };
    };
    const same = (name: string, r: ReturnType<typeof look>, small: boolean): void => {
      expect([r.small, r.whole, r.sawSmall], `${name}: which layers were drawn, and in no pass the small layer when it is not to be used`).toEqual([small, !small, small]);
      expect([r.feature?.filter, r.feature?.pick.id], `${name}: the answer`).toEqual([FA, ML.ids[2]]);
    };
    same("nothing wrong", look(), true);
    st.due = "layers changed";
    const layersBefore = theDeck().setPropsCalls.filter((c) => c.layers).length;
    same("an update is due", look(), false);
    expect(theDeck().setPropsCalls.filter((c) => c.layers).length, "and the look set no layers").toBe(layersBefore);
    st.due = false;
    same("nothing wrong again, after a look with whole batches", look(), true);
    st.onUpdate = () => smallLayer()!.props.onError(new Error("the small layer would not start"));
    same("the small layer fails to start", look(), false);
    expect(logged.at(-1), "the failure is logged").toEqual(["deckgl-error", "the small layer would not start"]);
    st.onUpdate = () => {
      st.due = "stuck";
    };
    same("an update still stands after it was made", look(), false);
    st.onUpdate = null;
    st.due = false;
    // It fails while deck picks: the answer of that pick is thrown away and the pick is made once more with the whole batches.
    theDeck().duringPick = () => {
      drawing.passes += 1;
      drawing.small = layerAsked(SMALL);
      drawing.whole = layerAsked("sh_a:0");
      if (drawing.small) {
        smallLayer()!.props.onError(new Error("the small layer would not draw"));
        theDeck().pickReturns = [];
      } else theDeck().pickReturns = [{ index: 3, layer: { id: "sh_a:0" } }];
    };
    const picks = theDeck().pickCalls.length;
    const late = look();
    expect([late.whole, late.feature?.filter, late.feature?.pick.id], "it fails while deck picks: the pick is made again with whole batches").toEqual([true, FA, ML.ids[2]]);
    expect(theDeck().pickCalls.length - picks, "two picks for one look").toBeGreaterThanOrEqual(2);
    smartDeck();
    theDeck().layerManager = { needsUpdate: 1 };
    same("the internal is missing", look(), false);
    theDeck().layerManager = undefined;
    same("no internal at all", look(), false);
    expect(layerAsked(SMALL), "after the looks no pick that is not ours draws the small layer").toBe(false);

    remount({ geometryEncoding: ENCODING_MULTILINESTRING } as Partial<WorkingCanvasProps>);
    const bareStand = standIn();
    theDeck().pickReturns = [];
    smartDeck();
    expect(() => click(200, 150), "no camera: no throw").not.toThrow();
    expect([bareStand.updates, drawing.small], "no camera: the whole batches").toEqual([0, false]);
  });

  // RECORDED MUTATION for "SF37: a look leaves the redraw flag as it found it": in `pickPassAt` (WorkingCanvas.tsx) clear the flags whether or not a redraw was due; applied apart: never clear them.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- always cleared: "one due: nothing is cleared: expected 1 to be 0"; never cleared: "none due: the flags the look set are cleared, once for each pass: expected 0 to be 1". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF37: a look leaves the redraw flag as it found it", () => {
    const w = world(200);
    const st = standIn();
    smartDeck();
    const [x3, y3] = mlPart(3);
    const count = (clear: boolean): number => theDeck().redrawCalls.filter((c) => c.clearRedrawFlags === clear).length;
    click(w.px(x3), w.py(y3));
    expect(count(false), "none due: it was read before the look").toBeGreaterThan(0);
    expect(count(true), "none due: the flags the look set are cleared, once for each pass").toBe(count(false));
    theDeck().redrawCalls.length = 0;
    theDeck().redrawDue = true;
    click(w.px(x3), w.py(y3));
    expect(count(false), "one due: read").toBeGreaterThan(0);
    expect(count(true), "one due: nothing is cleared").toBe(0);
    theDeck().redrawCalls.length = 0;
    theDeck().redrawDue = false;
    st.onUpdate = () => smallLayer()!.props.onError(new Error("would not start"));
    click(w.px(x3), w.py(y3));
    expect(count(true), "the second fallback clears them as well").toBe(count(false));
  });

  // RECORDED MUTATION for "SF38: the small layer holds its parts in the order the map draws them": in `pickPassAt` (WorkingCanvas.tsx) go through the layers in the reverse order.
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- batches reversed: "table entry 0: expected [ { predicate: 'b', ... }, 0n ] to deeply equal [ { predicate: 'a', ... }, 0n ]". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF38: the small layer holds its parts in the order the map draws them", () => {
    const w = world(2000);
    standIn();
    const [cx, cy] = [w.cx, w.cy];
    const reach = 7; // 1 (half the width) + 4 (the pick radius) + 2 (the margin), as SF31 works it out
    const chosen = partsAt(ML, "line", reach, w.s, cx, cy);
    expect(chosen.length, "several parts at the middle").toBeGreaterThanOrEqual(4);
    const expected = [FA, FB].flatMap((filter) => chosen.map((ordinal) => ({ filter, ordinal })));
    theDeck().pickReturns = [];
    click(w.px(cx), w.py(cy));
    const data = smallLayer()!.props.data;
    expect(data, "one datum for each part, over both batches").toHaveLength(expected.length);
    const origin = data[0][0][0] - mlPart(expected[0].ordinal)[0];
    expected.forEach(({ filter, ordinal }, k) => {
      expect(data[k][0][0] - mlPart(ordinal)[0], `datum ${k} is part ${ordinal}`).toBeCloseTo(origin, 6);
      w.onClickPick.mockClear();
      theDeck().pickReturns = [{ index: k, layer: { id: SMALL } }];
      click(w.px(cx), w.py(cy));
      const feature = w.onClickPick.mock.calls.at(-1)?.[0];
      expect([feature.filter, feature.pick.id], `table entry ${k}`).toEqual([filter, ML.ids[ML.partToRow[ordinal]]]);
    });
  });

  // RECORDED MUTATION for "SF39: on points and lines deck's own pick draws no layer while no answer stands, and draws as before while one stands or on polygons": in the layer filter (WorkingCanvas.tsx) drop the `lastHoverReadoutRef.current === null` condition; applied apart: apply it also while an answer stands (drop the `=== null`); applied apart: apply it to polygons (drop the kind test).
  // OBSERVED AT a484029dbf00d54b7d7d52f82f40ec031638aec3: FAILED -- condition dropped: "geoarrow.linestring, no answer stands: deck's own pick draws none: expected true to be false"; also while an answer stands: "geoarrow.linestring, an answer stands: as before: expected false to be true"; on polygons: "a polygon open: as before, with no answer standing: expected false to be true". Reverted after observing (each applied apart, on the uncommitted tree).
  it("SF39: on points and lines deck's own pick draws no layer while no answer stands, and draws as before while one stands or on polygons", () => {
    vi.useFakeTimers();
    try {
      for (const [encoding, fixture] of [[ENCODING_LINESTRING, "lv95-linestring-batch"], [ENCODING_POINT, "lv95-point-batch"]] as const) {
        const sc = scene(encoding, fixture);
        const x = sc.px((sc.box.xmin + sc.box.xmax) / 2);
        const y = sc.py((sc.box.ymin + sc.box.ymax) / 2);
        fire(canvasEl(), "pointermove", x, y);
        expect(layerAsked(sc.id), `${encoding}, no answer stands: deck's own pick draws none`).toBe(false);
        expect(layerAsked(sc.id, false), "the map is still drawn").toBe(true);
        expect(askedDuringOurPick([sc.id], x, y)[sc.id], "a pick of ours is as it was").toBe(true);
        theDeck().pickReturns = [{ index: 0, layer: { id: sc.id } }];
        theDeck().props.onHover({ x, y, index: 0, layer: { id: sc.id } });
        settle();
        expect(layerAsked(sc.id), `${encoding}, an answer stands: as before`).toBe(true);
        theDeck().pickReturns = [];
        theDeck().props.onHover({ x, y, index: -1, layer: null });
        settle();
        expect(layerAsked(sc.id), `${encoding}, the answer cleared: none again`).toBe(false);
      }
      const polygon = scene(ENCODING_POLYGON, "lv95-polygon-batch");
      fire(canvasEl(), "pointermove", polygon.px((polygon.box.xmin + polygon.box.xmax) / 2), polygon.py((polygon.box.ymin + polygon.box.ymax) / 2));
      expect(layerAsked(polygon.id), "a polygon open: as before, with no answer standing").toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
