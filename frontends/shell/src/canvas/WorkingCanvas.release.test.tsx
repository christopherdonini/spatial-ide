// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * THE-CANVAS-GIVES-ITS-MEMORY-BACK-FULL-PREREGISTRATION.md section 4, and for this branch `governance/forms/frontends/V0-2-TWIN-THE-CANVAS-GIVES-ITS-MEMORY-BACK-PREREGISTRATION.md`, section 4: the canvas's end, through the REAL `WorkingCanvas` and the real React.
 *
 * The library's part is the installed one: each context is an instance of `@luma.gl/core`'s `CanvasContext` (9.3.6), in a subclass that fills
 * in only its abstract members, so `destroy` and the watchers of `CanvasObserver` are the installed code. Stand-ins: deck's `Deck`, which
 * makes the context, starts its watchers as `WebGLDevice`'s constructor does, then hands a small device to `onDeviceInitialized` (at once
 * here, later in the library) and gives a canvas the same context again; and the page's `matchMedia`, `ResizeObserver` and
 * `IntersectionObserver`, none of which jsdom has. Not shown here: what the real `Deck` does, anything of WebGL or of the collector.
 */

import { act, StrictMode, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const rig = vi.hoisted(() => ({
  /** The `change` listeners that stand on the page's media queries: only the installed library's watchers set any. */
  listeners: new Set<() => void>(),
  decks: [] as Array<{ finalizes: number; listenersAtFinalize: number }>,
  /** One device for each time `onDeviceInitialized` was called; `heard` is its `onDevicePixelRatioChange`. */
  handedOver: [] as Array<{ heard: ReturnType<typeof vi.fn> }>,
  handsOverDevice: true,
}));

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  const { CanvasContext } = await import("@luma.gl/core");
  type Device = import("@luma.gl/core").Device;

  class PageCanvasContext extends CanvasContext {
    readonly handle = null;
    constructor(canvas: HTMLCanvasElement, readonly device: Device) { super({ canvas }); }
    get [Symbol.toStringTag](): string { return "PageCanvasContext"; }
    protected _configureDevice(): void {}
    protected _getCurrentFramebuffer(): never {
      throw new Error("no framebuffer in this rig");
    }
  }

  const devices = new WeakMap<HTMLCanvasElement, { heard: ReturnType<typeof vi.fn>; device: Device }>();
  function deviceFor(canvas: HTMLCanvasElement) {
    let entry = devices.get(canvas);
    if (entry) return entry;
    const heard = vi.fn();
    let context: PageCanvasContext | null = null;
    const device = { props: { onDevicePixelRatioChange: heard }, getDefaultCanvasContext: () => context } as unknown as Device;
    context = new PageCanvasContext(canvas, device);
    context._startObservers();
    entry = { heard, device };
    devices.set(canvas, entry);
    return entry;
  }

  class StandInDeck {
    finalizes = 0;
    listenersAtFinalize = -1;
    constructor(props: { canvas: HTMLCanvasElement; onDeviceInitialized?: (device: Device) => void }) {
      rig.decks.push(this);
      if (!rig.handsOverDevice) return;
      const { heard, device } = deviceFor(props.canvas);
      rig.handedOver.push({ heard });
      props.onDeviceInitialized?.(device);
    }
    setProps(): void {}
    finalize(): void {
      this.finalizes += 1;
      this.listenersAtFinalize = rig.listeners.size;
    }
  }
  return { ...actual, Deck: StandInDeck };
});

import { DEFAULT_STYLE_STATE } from "../style/document";
import { ENCODING_POLYGON } from "./decodeBatch";
import WorkingCanvas from "./WorkingCanvas";
import type { WorkingCanvasProps } from "./WorkingCanvas";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Under the test runner the library takes itself to be outside a browser and makes no watchers (`isBrowser` of `@probe.gl/env`).
const nodeProcess = (globalThis as unknown as { process: { browser?: boolean } }).process;
const browserBefore = Object.getOwnPropertyDescriptor(nodeProcess, "browser");
beforeAll(() => {
  nodeProcess.browser = true;
});
afterAll(() => {
  if (browserBefore) Object.defineProperty(nodeProcess, "browser", browserBefore);
  else delete nodeProcess.browser;
});

let container: HTMLDivElement;
let root: Root;
beforeEach(() => {
  rig.listeners.clear();
  rig.decks.length = 0;
  rig.handedOver.length = 0;
  rig.handsOverDevice = true;
  vi.stubGlobal("matchMedia", () => ({
    addEventListener: (_type: "change", listener: () => void) => rig.listeners.add(listener),
    removeEventListener: (_type: "change", listener: () => void) => rig.listeners.delete(listener),
  }));
  class Observer { observe(): void {} disconnect(): void {} }
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("IntersectionObserver", Observer);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

const canvasOf = (dataset: string) => {
  const given = { dataset, geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: null, crsUnit: "metre" };
  const props = { ...given, onHover: vi.fn(), onViewportChanged: vi.fn(), style: DEFAULT_STYLE_STATE } as unknown as WorkingCanvasProps;
  return <WorkingCanvas key={dataset} {...props} />;
};
/** Renders, then lets the library's zero-delay timer, which sets its listener, fire. */
const show = async (element: ReactNode): Promise<void> => {
  await act(async () => {
    root.render(element);
  });
  await act(() => new Promise<void>((done) => setTimeout(done, 0)));
};
const takeAway = (): void => act(() => root.unmount());
/** A change of the pixel ratio: every listener that stands now hears it once. */
const changePixelRatio = (): void => {
  const standing = [...rig.listeners];
  rig.listeners.clear();
  for (const listener of standing) listener();
};

describe("the canvas's end", () => {
  // Mutations OBSERVED at 385cc81d3. MA: "after the unmount: expected 1 to be +0". MC: "when finalize was called: expected +0 to be 1".
  // MD, by the set-up line: "stands before the unmount: expected +0 to be 1".
  it("canvas release, R1: when the canvas is taken away, the library's listener on the pixel ratio leaves the page, after the deck was finalized", async () => {
    await show(canvasOf("a"));
    expect(rig.listeners.size, "set-up: the library's listener stands before the unmount").toBe(1);

    takeAway();

    expect(rig.listeners.size, "listeners standing after the unmount").toBe(0);
    expect(rig.decks[0].listenersAtFinalize, "listeners standing when finalize was called").toBe(1);
  });

  // Mutations OBSERVED at 385cc81d3. MA: "after the unmount: expected 1 to be +0". MB and MD: "after the second effect: expected +0 to be 1".
  it("canvas release, R2: an effect that runs again on the same canvas keeps the listener, and the real unmount takes it away", async () => {
    await show(<StrictMode>{canvasOf("a")}</StrictMode>);
    expect(rig.decks.length, "set-up: the effect ran twice").toBe(2);
    expect(rig.listeners.size, "listeners standing after the second effect").toBe(1);

    takeAway();

    expect(rig.listeners.size, "listeners standing after the unmount").toBe(0);
  });

  // Mutations OBSERVED at 385cc81d3. MA: "after the replacement: expected 2 to be 1". MD: "reaches the second device", called 0 times, not 1.
  it("canvas release, R3: after a replacement by another dataset, the living canvas still hears a change of the pixel ratio", async () => {
    await show(canvasOf("a"));
    await show(canvasOf("b"));
    expect(rig.handedOver.length, "set-up: two devices were handed over").toBe(2);
    const [first, second] = rig.handedOver;
    first.heard.mockClear();
    second.heard.mockClear();

    changePixelRatio();

    expect(second.heard, "the change reaches the second device").toHaveBeenCalledTimes(1);
    expect(rig.listeners.size, "listeners standing after the replacement").toBe(1);
    expect(first.heard, "the change does not reach the first device").not.toHaveBeenCalled();
  });

  // Mutation OBSERVED at 385cc81d3. ME: the unmount throws "TypeError: Cannot read properties of null (reading 'destroy')".
  it("canvas release, R4: a canvas taken away before it had a device is finalized once and nothing is thrown", async () => {
    rig.handsOverDevice = false;
    await show(canvasOf("a"));

    expect(takeAway, "the unmount of a canvas that had no device").not.toThrow();

    expect(rig.decks.map((deck) => deck.finalizes), "calls of finalize, deck by deck").toEqual([1]);
  });
});
