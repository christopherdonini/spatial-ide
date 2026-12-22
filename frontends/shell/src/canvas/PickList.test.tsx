// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { act } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ClickFeature } from "./clickPick";
import { idLine } from "./HoverReadoutView";
import PickList from "./PickList";
import type { PickListData } from "./PickList";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The list a click on several features opens (ADR-028 Amendment 5; form section 2.3): this file proves the view and its keys, `WorkingCanvas.wiring.test.tsx` proves when it opens and closes. */
const feature = (id: bigint, anchor: [number, number] | null): ClickFeature => ({
  kind: "feature",
  pick: { streamHandle: "sh_list", batchSeq: 0, id, anchor },
  bounds: { xmin: 0, ymin: 0, xmax: 1, ymax: 1 } as ClickFeature["bounds"],
  row: null,
  filter: null,
});
const THREE = [feature(11n, [1.5, 2.5]), feature(12n, null), feature(13n, [3, 4])];
const CHOICE = "Choose one to inspect it.";
const data = (over: Partial<PickListData> = {}): PickListData => ({ features: THREE, complete: true, moreThanListed: false, anchor: { x: 10, y: 20 }, ...over });

describe("PickList", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function show(list: PickListData, handlers: { onChoose?: (f: ClickFeature) => void; onClose?: (restoreFocus: boolean) => void } = {}): void {
    act(() =>
      root.render(<PickList list={list} choiceLine={CHOICE} onChoose={handlers.onChoose ?? (() => {})} onClose={handlers.onClose ?? (() => {})} />)
    );
  }
  const q = (selector: string): Element | null => container.querySelector(selector);
  const buttons = (): HTMLButtonElement[] => Array.from(container.querySelectorAll("button"));
  const press = (key: string, init: KeyboardEventInit = {}): void => {
    act(() => {
      (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init }));
    });
  };

  // RECORDED MUTATION for "SF12: the list says how many features were found only when the pick ended, names one feature on each button, and says what a choice does": in `headerText` (PickList.tsx) always print the number (`return FOUND_HERE(list.features.length);`).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF12": AssertionError: expected '3 features found here' to be 'There are more features here than thi…' // Object.is equality. Reverted after observing.
  it("SF12: the list says how many features were found only when the pick ended, names one feature on each button, and says what a choice does", () => {
    const headerOf = (list: PickListData): string | undefined => {
      show(list);
      return q(".pick-list-header")?.textContent ?? undefined;
    };
    expect(headerOf(data())).toBe("3 features found here");
    expect(q(".pick-list")?.getAttribute("aria-label"), "the list's name, complete").toBe("Features at this place");
    expect(headerOf(data({ complete: false, moreThanListed: true }))).toBe("There are more features here than this list shows.");
    expect(q(".pick-list")?.getAttribute("aria-label"), "the list's name, more").toBe("Features at this place");
    expect(headerOf(data({ complete: false, moreThanListed: false, features: [THREE[0]] }))).toBe("There may be more features here than this list shows.");
    expect(q(".pick-list")?.getAttribute("aria-label"), "the list's name, may be more").toBe("Features at this place");
    show(data({ complete: false, moreThanListed: true }));
    expect(q(".pick-list-header")?.textContent, "no number when the pick did not end").not.toMatch(/\d/);
    show(data());
    expect(buttons().map((b) => b.textContent)).toEqual(THREE.map((f) => idLine(f.pick)));
    expect(q(".pick-list-choice")?.textContent).toBe(CHOICE);
  });

  // RECORDED MUTATION for "SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window": in `onKeyDown` (PickList.tsx) drop `event.stopPropagation();`.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF13": AssertionError: none of the nine keys reached the window: expected "vi.fn()" to not be called at all, but actually been called 12 times. Reverted after observing.
  it("SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window", () => {
    const onChoose = vi.fn();
    const onClose = vi.fn();
    const reachedWindow = vi.fn();
    window.addEventListener("keydown", reachedWindow);
    try {
      show(data(), { onChoose, onClose });
      const at = (): number => buttons().indexOf(document.activeElement as HTMLButtonElement);
      expect(at(), "the list takes the focus on its first button").toBe(0);
      press("ArrowDown");
      expect(at()).toBe(1);
      press("ArrowRight");
      expect(at()).toBe(2);
      press("ArrowDown");
      expect(at(), "round").toBe(0);
      press("ArrowUp");
      expect(at(), "round the other way").toBe(2);
      press("ArrowLeft");
      expect(at()).toBe(1);
      press("Tab");
      expect(at(), "Tab goes on").toBe(2);
      press("Tab");
      expect(at(), "and round").toBe(0);
      press("Tab", { shiftKey: true });
      expect(at(), "Shift+Tab goes back, round").toBe(2);
      press("Home");
      expect(at()).toBe(0);
      press("End");
      expect(at()).toBe(2);
      press("Enter");
      expect(onChoose).toHaveBeenCalledTimes(1);
      expect(onChoose.mock.calls[0][0]).toBe(THREE[2]);
      expect(onClose, "a choice is the parent's to close").not.toHaveBeenCalled();
      press("Escape");
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onClose.mock.calls[0][0], "Escape asks for the focus back").toBe(true);
      expect(reachedWindow, "none of the nine keys reached the window").not.toHaveBeenCalled();
      press("a");
      expect(reachedWindow, "a key the list does not use still does").toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener("keydown", reachedWindow);
    }
  });
});
