// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2 and 2.6: what `StudioLayout` gains for milestone 2 -- the
 * `topBar.tools` slot, the Inspector's third tab with its `inspector.feature` slot, and the bare tool keys -- rendered
 * through the REAL `StudioLayout` with plain nodes in the slots. (The frame as a whole is `App.layout.test.tsx`'s,
 * through the real `App`; this file needs no `App` and mocks nothing.)
 */

import { act } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { moreInProblemsText, PROBLEMS_LABEL } from "../conditions/conditionsConstants";
import { consoleRecorder, isGuiActionEntry } from "../console/recorder";
import type { Tool } from "../workspace/workspaceState";
import type { Slots } from "./contributions";
import { STATUS_BAR_HEIGHT_PX } from "./layoutConstants";
import StudioLayout from "./StudioLayout";
import type { StudioLayoutProps } from "./StudioLayout";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const NO_SLOTS: Slots = {
  "topBar.tools": null,
  "region.layers": null,
  "region.map": null,
  "section.source": null,
  "section.filter": null,
  "section.export": null,
  "inspector.style": null,
  "inspector.feature": null,
  "activity.console": null,
  "activity.notices": null,
  "activity.problems": null,
  "activity.jobs": null,
  "activity.table": null,
  "attention.top": null,
  "status.residency": null,
  "status.scanLiveness": null,
  "status.scanIncomplete": null,
  "status.sourceWatch": null,
  "status.scale": null,
};

describe("StudioLayout: what milestone 2 adds to the frame", () => {
  let container: HTMLDivElement;
  let root: Root;
  const tools: Tool[] = [];

  beforeEach(() => {
    tools.length = 0;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function mount(slots: Partial<Slots>, withHandler = true): void {
    act(() => {
      root.render(
        <StudioLayout
          overlays={null}
          attentionOthers={0}
          slots={{ ...NO_SLOTS, ...slots }}
          layersRow={null}
          onZoomToLayer={() => {}}
          onSelectTool={withHandler ? (tool) => tools.push(tool) : undefined}
        />
      );
    });
  }

  /** A bare key, dispatched where a real one lands: on `target`, bubbling to the window listener. Returns whether the
   * listener consumed it. */
  function pressBare(key: string, target: EventTarget = window): boolean {
    const event = new KeyboardEvent("keydown", { key, code: `Key${key.toUpperCase()}`, bubbles: true, cancelable: true });
    act(() => {
      target.dispatchEvent(event);
    });
    return event.defaultPrevented;
  }

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const isHidden = (element: Element | null) => element?.hasAttribute("hidden") === true;

  // RECORDED MUTATION for "the top bar's tools slot": in StudioLayout.tsx move the `topBar.tools` line out of the `<header>` and into the
  // map region (`<main>`). Expected failure: the content is not inside the top bar.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "the topBar.tools slot renders inside the top bar, before the toggles, and nothing is rendered for an empty slot":
  //   AssertionError: expected false to be true // Object.is equality. Reverted after observing.
  it("the topBar.tools slot renders inside the top bar, before the toggles, and nothing is rendered for an empty slot", () => {
    mount({});
    expect(q(".top-bar-tools")).toBeNull();

    mount({ "topBar.tools": <span data-testid="tools">the tool switch</span> });
    const header = q("header.top-bar")!;
    const switchNode = q('[data-testid="tools"]')!;
    expect(header.contains(switchNode)).toBe(true);
    expect(q("main")!.contains(switchNode)).toBe(false);
    expect(q(".top-bar-tools")!.compareDocumentPosition(q(".top-bar-toggles")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  // RECORDED MUTATION for "the Feature tab": in StudioLayout.tsx render `slots["inspector.style"]` in every slot tab's panel (replace
  // `slots[`inspector.${tab.id}`]` by `slots["inspector.style"]`). Expected failure: the Feature panel does not hold the Feature slot.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "the Feature tab is the Inspector's third tab; its panel holds the inspector.feature slot and is hidden until the tab is selected":
  //   AssertionError: expected 'the style panel' to contain 'the feature panel'. Reverted after observing.
  it("the Feature tab is the Inspector's third tab; its panel holds the inspector.feature slot and is hidden until the tab is selected", () => {
    mount({ "inspector.style": <span>the style panel</span>, "inspector.feature": <span>the feature panel</span> });
    const tabs = [...container.querySelectorAll('#region-inspector [role="tab"]')];
    expect(tabs.map((tab) => tab.id)).toEqual(["inspector-tab-layer", "inspector-tab-style", "inspector-tab-feature"]);
    const panel = q("#inspector-panel-feature")!;
    expect(panel.getAttribute("aria-labelledby")).toBe("inspector-tab-feature");
    expect(panel.textContent).toContain("the feature panel");
    expect(q("#inspector-panel-style")!.textContent).not.toContain("the feature panel");
    expect(isHidden(panel)).toBe(true);

    const before = consoleRecorder.entries().length;
    act(() => {
      q("#inspector-tab-feature")!.click();
    });
    expect([isHidden(q("#inspector-panel-layer")), isHidden(q("#inspector-panel-style")), isHidden(panel)]).toEqual([true, true, false]);
    const rows = consoleRecorder.entries().slice(before).filter(isGuiActionEntry).map((entry) => entry.action);
    expect(rows).toEqual(["layout.selectInspectorTab"]);
  });

  // RECORDED MUTATION for "the empty-Inspector text": in contributions.ts leave `inspector.feature` out of `INSPECTOR_SLOT_IDS` (filter
  // `INSPECTOR_SLOT_TABS` to the Style tab there). Expected failure: the text still shows with the Feature slot filled.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "the empty-Inspector text shows in every Inspector panel until any Inspector slot, the Feature slot included, has content":
  //   AssertionError: expected <p class="inspector-empty"></p> …(2) to have a length of +0 but got 3. Reverted after observing.
  it("the empty-Inspector text shows in every Inspector panel until any Inspector slot, the Feature slot included, has content", () => {
    mount({});
    expect([...container.querySelectorAll(".inspector-empty")]).toHaveLength(3);
    mount({ "inspector.feature": <span>the feature panel</span> });
    expect(container.querySelectorAll(".inspector-empty")).toHaveLength(0);
  });

  // RECORDED MUTATION for "the tool keys": in StudioLayout.tsx swap `TOOL_OF_ACTION`'s values (`"tool.navigate": "select"`, `"tool.select": "navigate"`).
  // Expected failure: a bare N hands over select where navigate was expected.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "a bare N or S hands the tool to onSelectTool and the key is consumed":
  //   AssertionError: expected [ 'select', 'navigate' ] to deeply equal [ 'navigate', 'select' ]. Reverted after observing.
  it("a bare N or S hands the tool to onSelectTool and the key is consumed", () => {
    mount({});
    expect(pressBare("n")).toBe(true);
    expect(pressBare("s")).toBe(true);
    expect(tools).toEqual(["navigate", "select"]);
  });

  // RECORDED MUTATION for "the text-field guard": in StudioLayout.tsx's listener pass no element to the matcher (`matchToolKey(event, null)`). Expected
  // failure: a key typed in the input hands over a tool.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "a bare key typed in an input does nothing, whether the event lands on it or the window while it has the focus":
  //   AssertionError: expected true to be false // Object.is equality. Reverted after observing.
  it("a bare key typed in an input does nothing, whether the event lands on it or the window while it has the focus", () => {
    mount({ "section.filter": <input data-testid="field" /> });
    const field = q<HTMLInputElement>('[data-testid="field"]')!;
    expect(pressBare("n", field)).toBe(false);
    act(() => {
      field.focus();
    });
    expect(pressBare("s", window)).toBe(false);
    expect(tools).toEqual([]);
    act(() => {
      field.blur();
    });
    expect(pressBare("s", window)).toBe(true);
    expect(tools).toEqual(["select"]);
  });

  // RECORDED MUTATION for "a bare key with no handler": in StudioLayout.tsx's listener call `event.preventDefault()` before the `selectTool === undefined`
  // check. Expected failure: the key is consumed although nothing handles it.
  // OBSERVED AT f49599353db52445c07e941e326c73f0c44a8925: FAILED -- "with no onSelectTool, a bare tool key is left alone":
  //   AssertionError: expected true to be false // Object.is equality. Reverted after observing.
  it("with no onSelectTool, a bare tool key is left alone", () => {
    mount({}, false);
    expect(pressBare("n")).toBe(false);
    expect(tools).toEqual([]);
  });
});

describe("StudioLayout: the status bar keeps one height (SHELL-STATUS-BAR-ONE-HEIGHT-PREREGISTRATION.md Amendment 1, SB1 and SB2)", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function mount(slots: Partial<Slots>): void {
    act(() => {
      root.render(<StudioLayout overlays={null} attentionOthers={0} slots={{ ...NO_SLOTS, ...slots }} layersRow={null} onZoomToLayer={() => {}} />);
    });
  }

  const app = () => container.querySelector<HTMLElement>(".app")!;
  const statusH = () => app().style.getPropertyValue("--status-h");

  // RECORDED MUTATION for SB1: in StudioLayout.tsx set `--status-h` from `TOP_BAR_HEIGHT_PX` instead of `STATUS_BAR_HEIGHT_PX`. Expected failure: the value is 40px, not 48px.
  // OBSERVED AT 5bea403c26f4af3ddbaa58f26d12a74f61b7ab0b: FAILED -- "SB1: .app carries --status-h at the status bar's fixed height and no --status-max-h":
  //   AssertionError: expected '40px' to be '48px' // Object.is equality. Reverted after observing.
  it("SB1: .app carries --status-h at the status bar's fixed height and no --status-max-h", () => {
    mount({});
    expect(statusH()).toBe(`${STATUS_BAR_HEIGHT_PX}px`);
    expect(statusH()).toBe("48px");
    expect(app().style.getPropertyValue("--status-max-h")).toBe("");
  });

  // RECORDED MUTATION for SB2: in StudioLayout.tsx set `--status-h` to 48 px when `hasContent(slots["status.selectionEnded"])` and to 24 px otherwise. Expected failure: the value
  // differs between the three renders.
  // OBSERVED AT 5bea403c26f4af3ddbaa58f26d12a74f61b7ab0b: FAILED -- "SB2: --status-h is the same with the ended-selection notice absent, present and absent again":
  //   AssertionError: expected '48px' to be '24px' // Object.is equality (the same mutation also fails SB1 on '24px'). Reverted after observing.
  it("SB2: --status-h is the same with the ended-selection notice absent, present and absent again", () => {
    mount({});
    const absent = statusH();
    expect(container.querySelector(".selection-ended")).toBeNull();

    mount({ "status.selectionEnded": <div className="selection-ended">the selection ended</div> });
    expect(container.querySelector("footer .selection-ended")).not.toBeNull();
    expect(statusH()).toBe(absent);

    mount({});
    expect(container.querySelector(".selection-ended")).toBeNull();
    expect(statusH()).toBe(absent);
  });
});

describe("StudioLayout: the reveal entries (milestone 4 PR B, section 2.3 (j))", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function mount(dataset: boolean): void {
    act(() => {
      root.render(<StudioLayout overlays={null} attentionOthers={0} slots={{ ...NO_SLOTS, "inspector.style": <span>the style panel</span>, "activity.table": <span>the table</span> }} layersRow={dataset ? { pathDisplay: "C:/data/a.parquet" } : null} onZoomToLayer={() => {}} />);
    });
  }

  const q = <T extends Element = HTMLElement>(selector: string): T => container.querySelector<T>(selector)!;
  const shown = (selector: string) => !q(selector).hasAttribute("hidden");

  /** Types `draft` into the command bar and presses Enter on it, as a person would. */
  function runBar(draft: string): void {
    const input = q<HTMLInputElement>(".command-input");
    act(() => input.focus());
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, draft);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    act(() => {
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }));
    });
  }

  // RECORDED MUTATION for the /colour entry, applied alone: in `StudioLayout` (layout/StudioLayout.tsx) `layer.revealStyle` selects the Inspector's Layer tab in place of its Style tab.
  // Expected failure: the Style panel is not shown.
  // OBSERVED AT 572bb917d93dd759196be47ddd218762abae1810: FAILED -- "/colour opens the Inspector if it is closed and selects its Style tab, with a dataset open and not without one": AssertionError: the Inspector, its Style panel and its Layer panel: expected [ true, false, true ] to deeply equal [ true, true, false ]. Reverted after observing.
  it("/colour opens the Inspector if it is closed and selects its Style tab, with a dataset open and not without one", () => {
    mount(false);
    runBar("/colour");
    expect(shown("#inspector-panel-layer"), "with no dataset the entry is not offered, so the Layer tab stays").toBe(true);

    mount(true);
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "i", code: "KeyI", ctrlKey: true, bubbles: true, cancelable: true }));
    });
    expect(shown("#region-inspector"), "the Inspector after its chord").toBe(false);
    runBar("/colour");
    expect([shown("#region-inspector"), shown("#inspector-panel-style"), shown("#inspector-panel-layer")], "the Inspector, its Style panel and its Layer panel").toEqual([true, true, false]);
  });

  // RECORDED MUTATION for the /table entry, applied alone: in `StudioLayout` (layout/StudioLayout.tsx) `layer.revealTable` selects Activity's Console tab in place of its Table tab.
  // Expected failure: the Table panel is not shown.
  // OBSERVED AT 572bb917d93dd759196be47ddd218762abae1810: FAILED -- "/table opens Activity if it is closed and selects its Table tab": AssertionError: Activity, its Table panel and its Console panel: expected [ true, false, true ] to deeply equal [ true, true, false ]. Reverted after observing.
  it("/table opens Activity if it is closed and selects its Table tab", () => {
    mount(true);
    expect(shown("#region-activity"), "Activity at the first layout").toBe(false);
    runBar("/table");
    expect([shown("#region-activity"), shown("#activity-panel-table"), shown("#activity-panel-console")], "Activity, its Table panel and its Console panel").toEqual([true, true, false]);
  });
});

describe("StudioLayout: the attention strip's one slot, and the count of the others (SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md section 2.3, C-R3)", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function mount(others: number, top: boolean): void {
    act(() => {
      root.render(
        <StudioLayout
          overlays={null}
          attentionOthers={others}
          slots={{ ...NO_SLOTS, "attention.top": top ? <div className="the-top">the top</div> : null, "activity.problems": <span>the problems</span> }}
          layersRow={null}
          onZoomToLayer={() => {}}
        />
      );
    });
  }

  const q = <T extends Element = HTMLElement>(selector: string): T => container.querySelector<T>(selector)!;
  const shown = (selector: string) => !q(selector).hasAttribute("hidden");

  // RECORDED MUTATION for C-R3: in `StudioLayout.tsx` the S-3 button selects Activity's Console tab in place of its Problems tab. Expected failure: the Problems panel is not shown.
  // OBSERVED AT a17db128abecd0764977cf0ba5bfc44e48ae898f: FAILED -- "C-R3: S-3 shows when attentionOthers is above 0 and its button opens Activity on Problems": AssertionError: Activity, its Problems panel and its Console panel: expected [ true, false, true ] to deeply equal [ true, true, false ]. Reverted after observing.
  it("C-R3: S-3 shows when attentionOthers is above 0 and its button opens Activity on Problems", () => {
    mount(2, true);
    const strip = q(".attention-strip");
    expect(strip.hasAttribute("hidden"), "the strip shows with a top").toBe(false);
    expect(strip.querySelectorAll(".the-top"), "the one slot").toHaveLength(1);
    const button = strip.querySelector<HTMLButtonElement>("button.attention-others")!;
    expect(button.textContent).toBe(moreInProblemsText(2));
    expect(shown("#region-activity"), "Activity at the first layout").toBe(false);
    act(() => button.click());
    expect([shown("#region-activity"), shown("#activity-panel-problems"), shown("#activity-panel-console")], "Activity, its Problems panel and its Console panel").toEqual([true, true, false]);
    expect(container.querySelector("#activity-panel-problems")!.textContent).toBe("the problems");
  });

  // RECORDED MUTATION for "C-R3: with attentionOthers 0 there is no button, and with no top the strip is hidden": in `StudioLayout.tsx` render the S-3 button from `attentionOthers >= 0`.
  // Expected failure: a button shows with attentionOthers 0.
  // OBSERVED AT b9594a2f78b6dfdcdca4bf9345fee1c6acfb955e: FAILED -- "C-R3: with attentionOthers 0 there is no button, and with no top the strip is hidden": AssertionError: expected <button type="button" …(1)></button> to be null. Reverted after observing.
  it("C-R3: with attentionOthers 0 there is no button, and with no top the strip is hidden", () => {
    mount(0, true);
    expect(container.querySelector("button.attention-others")).toBeNull();
    expect(shown(".attention-strip")).toBe(true);
    mount(0, false);
    expect(shown(".attention-strip")).toBe(false);
  });

  // RECORDED MUTATION for "C-R3: the Problems tab is a tab of Activity, labelled S-1, after Table (S-12 names them in that order)": in `ACTIVITY_TABS` (contributions.ts) put Problems before Table.
  // Expected failure: the tab order is not Console, Notices, Table, Problems.
  // OBSERVED AT b9594a2f78b6dfdcdca4bf9345fee1c6acfb955e: FAILED -- "C-R3: the Problems tab is a tab of Activity, labelled S-1, after Table (S-12 names them in that order)": AssertionError: expected [ 'Console', 'Notices', …(2) ] to deeply equal [ 'Console', 'Notices', …(2) ]. Reverted after observing.
  // RECORDED MUTATION M15-1 (Amendment 15 item 5): in `ACTIVITY_TABS` (contributions.ts) put Jobs before Problems. Expected failure: the tab order is not Console, Notices, Table, Problems, Jobs; App.table.test.tsx's tab-list assertion fails with it.
  // OBSERVED AT 12f326aa0004fc112a0ecfb37c10d710653f2a9c (2026-11-28): FAILED -- "C-R3: the Problems tab is a tab of Activity, labelled S-1, after Table (S-12 names them in that order)": AssertionError: expected [ 'Console', 'Notices', …(3) ] to deeply equal [ 'Console', 'Notices', …(3) ]. Also failed: App.table.test.tsx "the Table tab is third in Activity; …" (the same assertion). Reverted after observing.
  it("C-R3: the Problems tab is a tab of Activity, labelled S-1, after Table (S-12 names them in that order)", () => {
    mount(0, false);
    const tabs = [...container.querySelectorAll('#region-activity [role="tab"]')].map((tab) => tab.textContent);
    expect(tabs).toEqual(["Console", "Notices", "[P6 placeholder] Table", PROBLEMS_LABEL, "Jobs"]);
  });
});

describe("StudioLayout: the click's answer in the status bar", () => {
  let container: HTMLDivElement;
  let root: Root;
  const ANSWER = { text: "Last click: id 7.", more: true };
  const SLOTS: Slots = { ...NO_SLOTS, "status.residency": <span>residency</span>, "status.scale": <span>scale</span> };

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function mount(clickAnswer: StudioLayoutProps["clickAnswer"]): void {
    act(() => {
      root.render(<StudioLayout overlays={null} attentionOthers={0} slots={SLOTS} layersRow={null} onZoomToLayer={() => {}} clickAnswer={clickAnswer} />);
    });
  }

  const q = <T extends Element = HTMLElement>(selector: string): T | null => container.querySelector<T>(selector);
  const answerText = () => q(".click-answer")?.textContent ?? "(no answer element)";
  const answerButton = () => [...container.querySelectorAll("button")].find((b) => b.textContent === "Open the Feature tab") ?? null;
  const tab = (id: string) => act(() => q(`#inspector-tab-${id}`)!.click());
  const toggleInspector = () => act(() => q('button.top-bar-toggle[aria-controls="region-inspector"]')!.click());
  const rowsSince = (mark: number) => consoleRecorder.entries().slice(mark).filter(isGuiActionEntry).map((entry) => entry.action);
  const frameSizes = () => {
    const style = q(".app")!.style;
    return Array.from({ length: style.length }, (_, i) => style.item(i)).filter((name) => name.startsWith("--")).map((name) => `${name}=${style.getPropertyValue(name)}`);
  };

  // RECORDED MUTATION M2: in StudioLayout.tsx `featureShown` drops its first term (`state.inspector.tab === "feature"` alone). OBSERVED AT 8f9ab892f: FAILED -- "CA2": AssertionError: closed with Feature selected: the answer: expected '' to be 'Last click: id 7.'. Reverted after observing.
  // RECORDED MUTATION M13: `featureShown` is the constant `false`. OBSERVED AT 8f9ab892f: FAILED -- "CA2": AssertionError: open on Feature: the answer: expected 'Last click: id 7.' to be ''. Reverted after observing.
  it("CA2: the status bar shows the click's answer while the Feature tab is out of sight, and neither answer nor button while it shows", () => {
    mount(ANSWER);
    const states: Array<[string, () => void, boolean]> = [
      ["open on Layer", () => {}, true],
      ["open on Style", () => tab("style"), true],
      ["closed on Style", toggleInspector, true],
      ["closed on Layer", () => tab("layer"), true],
      ["closed with Feature selected", () => tab("feature"), true],
      ["open on Feature", toggleInspector, false],
    ];
    for (const [name, step, shown] of states) {
      step();
      expect(answerText(), `${name}: the answer`).toBe(shown ? ANSWER.text : "");
      expect(answerButton() !== null, `${name}: the button`).toBe(shown);
    }
    tab("style");
    mount({ text: "Last click: no drawn feature was found there.", more: false });
    expect(answerText(), "more false: the text").toBe("Last click: no drawn feature was found there.");
    expect(answerButton(), "more false: no button").toBeNull();
  });

  // RECORDED MUTATION M3: the effect that focuses the Feature tab's head (`document.getElementById("inspector-tab-feature")?.focus();`) is removed. OBSERVED AT 8f9ab892f: FAILED -- "CA3": AssertionError: the focus is on the Feature tab's head: expected <body><div>…(1)</div></body> to be <button type="button" …(5)></button> // Object.is equality. Reverted after observing.
  // RECORDED MUTATION M11: the button's reveal no longer opens a closed Inspector (`if (!state.inspector.open) apply({ kind: "toggle", region: "inspector" });` removed). OBSERVED AT 8f9ab892f: FAILED -- "CA3": AssertionError: closed: two rows: expected [ 'layout.selectInspectorTab' ] to deeply equal [ 'layout.toggleInspector', …(1) ]. Reverted after observing.
  it("CA3: the answer's button opens a closed Inspector, selects the Feature tab, records the layout rows and takes the focus to the tab", () => {
    mount(ANSWER);
    toggleInspector();
    expect(q(".region-inspector")!.hasAttribute("hidden")).toBe(true);
    const closed = consoleRecorder.entries().length;
    act(() => answerButton()!.focus());
    act(() => answerButton()!.click());
    expect(rowsSince(closed), "closed: two rows").toEqual(["layout.toggleInspector", "layout.selectInspectorTab"]);
    expect(q(".region-inspector")!.hasAttribute("hidden"), "the Inspector is open").toBe(false);
    expect(q("#inspector-tab-feature")!.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement, "the focus is on the Feature tab's head").toBe(q("#inspector-tab-feature"));

    tab("style");
    const onStyle = consoleRecorder.entries().length;
    act(() => answerButton()!.click());
    expect(rowsSince(onStyle), "open on Style: one row").toEqual(["layout.selectInspectorTab"]);
    expect(document.activeElement).toBe(q("#inspector-tab-feature"));
  });

  // RECORDED MUTATION M4: the answer's live region is rendered only when `answerText !== ""`. OBSERVED AT 8f9ab892f: FAILED -- "CA4": TypeError: Cannot read properties of null (reading 'textContent'); CA2 also failed: open on Feature: the answer: expected '(no answer element)' to be ''. Reverted after observing.
  // RECORDED MUTATION M12: the answer group is rendered before the STATUS_ITEMS map and not after it. OBSERVED AT 8f9ab892f: FAILED -- "CA4": AssertionError: before the first answer: expected [ '', false, null ] to deeply equal [ '', true, null ]. Reverted after observing.
  it("CA4: the answer's live region is on the page before the first answer, empty, and is the same element when the answer comes", () => {
    mount(null);
    const region = q('.click-answer[role="status"]')!;
    const group = () => q(".status-bar")!.lastElementChild!;
    expect([region.textContent, group().contains(region), answerButton()], "before the first answer").toEqual(["", true, null]);
    mount(ANSWER);
    expect(q(".click-answer"), "the same element").toBe(region);
    expect([region.textContent, group().contains(region), group().contains(answerButton()), region.contains(answerButton())], "with an answer").toEqual([ANSWER.text, true, true, false]);
    mount(null);
    expect([q(".click-answer") === region, region.textContent, group().contains(region), answerButton()], "none again").toEqual([true, "", true, null]);
  });

  // RECORDED MUTATION M5: `--status-h` is 72 px while an answer stands (`${answerText === "" ? STATUS_BAR_HEIGHT_PX : 72}px`). OBSERVED AT 8f9ab892f: FAILED -- "CA5": AssertionError: during: expected [ '--layers-w=226px', …(8) ] to deeply equal [ '--layers-w=226px', …(8) ]. Reverted after observing.
  it("CA5: the answer coming and going changes none of the frame's sizes", () => {
    mount(null);
    const before = frameSizes();
    expect(before).toContain("--status-h=48px");
    mount(ANSWER);
    expect(answerText(), "during, the answer is on the page").toBe(ANSWER.text);
    expect(frameSizes(), "during").toEqual(before);
    mount(null);
    expect(frameSizes(), "after").toEqual(before);
  });
});
