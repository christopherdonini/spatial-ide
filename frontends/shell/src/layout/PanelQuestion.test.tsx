// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 4, P2, P3, P5 and P6, and Amendment 2, P7 to P9: the question in the Layers panel, through the real `StudioLayout`, with the export's question in it.
// Turn 2: Q14, and Amendment 4, item 3 (a question that follows, and P11), also with the question about changes and the note.

import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { OpenDuringExportAsk } from "../feature/OpenDuringExportAsk";
import { OpenNotDoneNote, OpenOverChangesAsk } from "../feature/OpenOverChangesAsk";
import type { Slots } from "./contributions";
import StudioLayout from "./StudioLayout";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The boxes jsdom does not lay out: the panel, a control near its top and one near its end (by class name). */
const SPANS: Record<string, [number, number]> = { "region-layers": [40, 720], high: [90, 115], low: [576, 601] };

let container: HTMLDivElement;
let root: Root;
let keeps: number;
/** Clicks that reached a button of the panel. */
let pressed: number;
/** Puts a question up, or takes it away: the export's, unless `kind` says the one about changes or the note of a dropped open. */
let ask: (id: number | null, kind?: "changes" | "note") => void;

function Host() {
  const [asked, setAsked] = useState<{ id: number; kind?: "changes" | "note" } | null>(null);
  ask = (id, kind) => act(() => setAsked(id === null ? null : { id, kind }));
  const keep = () => {
    keeps += 1;
    setAsked(null);
  };
  const used = () => void (pressed += 1);
  const slots = { "region.layers": <><button type="button" className="high" onClick={used}>Open</button><button type="button" className="low" onClick={used}>Recover</button></> } as unknown as Slots;
  const render = (answered: boolean) =>
    asked?.kind === "note" ? <OpenNotDoneNote /> : asked?.kind === "changes" ? <OpenOverChangesAsk answered={answered} onKeep={keep} onGo={() => {}} /> : <OpenDuringExportAsk answered={answered} onKeep={keep} onCancelAndGo={() => {}} />;
  const question = asked === null ? null : { id: asked.id, keep, note: asked.kind === "note", render };
  return <StudioLayout overlays={null} attentionOthers={0} layersRow={null} onZoomToLayer={() => {}} slots={slots} question={question} />;
}

beforeEach(() => {
  keeps = 0;
  pressed = 0;
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    const [top, bottom] = SPANS[this.className] ?? [0, 0];
    return { top, bottom, left: 0, right: 200, width: 200, height: bottom - top, x: 0, y: top } as DOMRect;
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<Host />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
});

const q = <T extends Element = HTMLElement>(selector: string) => container.querySelector<T>(selector)!;
const send = (target: Element, event: Event) => act(() => void target.dispatchEvent(event));
/** A press: `pointerdown`, and the focus a button takes with it. */
const press = (selector: string) => {
  send(q(selector), new MouseEvent("pointerdown", { bubbles: true }));
  act(() => q<HTMLElement>(selector).focus());
};
const key = (target: Element, name: string) => send(target, new KeyboardEvent("keydown", { key: name, bubbles: true }));
/** `detail` 1: a click of the pointer; 0: one from the keyboard. */
const click = (selector: string, detail: number) => send(q(selector), new MouseEvent("click", { bubbles: true, detail }));
const placed = () => [q(".panel-question")?.getAttribute("data-side"), q<HTMLElement>(".panel-question")?.style.maxHeight];
const off = () => [...container.querySelectorAll(".open-during-export-choices button")].map((b) => b.getAttribute("aria-disabled"));
/** The block's least height, and where its content lies. */
const least = () => q<HTMLElement>(".panel-question").style.minHeight;
const content = () => q<HTMLElement>(".panel-question").style.justifyContent;
/** A pointer event at `y`, in the buttons' width. */
const pointerAt = (type: string, selector: string, y: number) => send(q(selector), new MouseEvent(type, { bubbles: true, detail: 1, clientX: 100, clientY: y }));
const windowResized = () => act(() => void window.dispatchEvent(new Event("resize")));
/** Runs `body` with `added` laid out beside the boxes above, and puts every box back. */
const laidOut = (added: Record<string, [number, number]>, body: () => void) => {
  const boxes = { ...SPANS };
  Object.assign(SPANS, added);
  try {
    body();
  } finally {
    for (const name of Object.keys(SPANS)) if (!(name in boxes)) delete SPANS[name];
    Object.assign(SPANS, boxes);
  }
};
/** A block 212 px high, and the spot of its first button from 640 to 660. */
const LOW_SPOT: Record<string, [number, number]> = { "panel-question": [500, 712], "open-during-export-keep": [640, 660] };

describe("the question in the Layers panel", () => {
  // RECORDED MUTATION for "P2": in StudioLayout.tsx draw PanelQuestion inside the Layers aside, after the `region.layers` slot. Expected failure: it is inside the scroller.
  // OBSERVED AT fc214da0ecfb5ab67001c5627f2f432fd9a72885: FAILED -- "outside the scroller: expected <aside id="region-layers" …(2)>…(4)</aside> to be null". Reverted.
  it("P2: it stands after the Layers aside, outside the scroller, takes the focus without scrolling, writes no scrollTop, and Escape keeps", () => {
    const aside = q("aside.region-layers");
    const wrote = vi.fn();
    Object.defineProperty(aside, "scrollTop", { configurable: true, get: () => 0, set: wrote });
    press(".low");
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    ask(1);
    const block = q<HTMLElement>(".panel-question");
    expect(block.closest(".region-layers"), "outside the scroller").toBeNull();
    expect(aside.nextElementSibling, "directly after the Layers aside").toBe(block);
    expect(placed(), "over the end of the panel away from the pressed control").toEqual(["top", "528px"]);
    expect(document.activeElement, "the focus is on the block").toBe(block);
    expect(focus.mock.calls.at(-1), "taken without scrolling").toEqual([{ preventScroll: true }]);
    expect(q(".open-during-export-text").getAttribute("tabindex"), "the text is no stop for Tab").toBe("-1");
    key(block, "Escape");
    expect([keeps, q(".panel-question")], "Escape keeps").toEqual([1, null]);
    expect(document.activeElement, "the focus goes back").toBe(q(".low"));
    expect(wrote).not.toHaveBeenCalled();
  });

  // RECORDED MUTATION for "P3": in PanelQuestion.tsx remove the block at the answer (`const spec = question;`). Expected failure: no block stands after the click.
  // OBSERVED AT fc214da0ecfb5ab67001c5627f2f432fd9a72885: FAILED -- "the answered block stands: expected null not to be null" (P5 also failed, at its off buttons). Reverted.
  it("P3: answered with the pointer it stays, off and without its class, until the pointer has left the block; a key ends it", () => {
    press(".low");
    ask(1);
    click(".open-during-export-keep", 1);
    expect(keeps).toBe(1);
    expect(q(".panel-question"), "the answered block stands").not.toBeNull();
    expect(placed()).toEqual(["top", "528px"]);
    expect(q(".open-during-export-ask"), "without the class of a standing question").toBeNull();
    expect(off(), "its buttons are off").toEqual(["true", "true"]);
    click(".open-during-export-keep", 1);
    expect(keeps, "a handler that does nothing").toBe(1);
    send(q(".open-during-export-keep"), new MouseEvent("pointermove", { bubbles: true }));
    expect(q(".panel-question"), "a move inside the block").not.toBeNull();
    send(document.body, new MouseEvent("pointermove", { bubbles: true }));
    expect(q(".panel-question"), "the pointer has left it").toBeNull();
    for (const [id, end] of [[2, () => key(document.body, "Shift")], [3, () => send(document.body, new MouseEvent("pointerdown", { bubbles: true }))]] as const) {
      ask(id);
      click(".open-during-export-keep", 1);
      expect(q(".panel-question")).not.toBeNull();
      end();
      expect(q(".panel-question"), "a key, or a press outside").toBeNull();
    }
    ask(4);
    click(".open-during-export-keep", 0);
    expect(q(".panel-question"), "answered by keyboard it goes at once").toBeNull();
  });

  // RECORDED MUTATION for "P5": in PanelQuestion.tsx do not compare the id (`placedRef.current === null`). Expected failure: the second question keeps the first's end.
  // OBSERVED AT fc214da0ecfb5ab67001c5627f2f432fd9a72885: FAILED -- "placed from the control pressed last: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '597px' ]" (P6 also failed). Reverted.
  it("P5: another control pressed while a question stands: the new question takes its side, the focus and live buttons", () => {
    press(".low");
    ask(1);
    expect(placed()).toEqual(["top", "528px"]);
    press(".high");
    ask(2); // the second press: the app answers question 1 no and asks question 2
    expect(placed(), "placed from the control pressed last").toEqual(["bottom", "597px"]);
    expect(document.activeElement, "focused anew").toBe(q(".panel-question"));
    click(".open-during-export-keep", 1);
    expect(off()).toEqual(["true", "true"]);
    ask(3);
    expect(off(), "a question that follows an answered one has live buttons when the pointer is not on the pressed spot").toEqual([null, null]);
  });

  // RECORDED MUTATION for "P6": in PanelQuestion.tsx keep the last press (neither a key nor a press outside the panel forgets it). Expected failure: the old press places the question.
  // OBSERVED AT fc214da0ecfb5ab67001c5627f2f432fd9a72885: FAILED -- "after a key: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '672px' ]". Reverted.
  it("P6: after a key, or a press outside the panel, the question stands at the bottom", () => {
    press(".low");
    key(document.body, "Shift");
    ask(1);
    expect(placed(), "after a key").toEqual(["bottom", "672px"]);
    ask(null);
    press(".low");
    send(q(".top-bar"), new MouseEvent("pointerdown", { bubbles: true }));
    ask(2);
    expect(placed(), "after a press outside the panel").toEqual(["bottom", "672px"]);
    ask(null);
    press(".low");
    ask(3);
    expect(placed(), "a press alone").toEqual(["top", "528px"]);
  });

  // RECORDED MUTATION for "P7": in PanelQuestion.tsx take any pressed element for the control again; second: a press on no button forgets the press. Expected failure: the panel's ground places the question.
  it("P7: a press on the panel's ground changes nothing of the last pressed button", () => {
    press(".low");
    send(q("aside.region-layers"), new MouseEvent("pointerdown", { bubbles: true }));
    ask(1);
    expect(placed(), "placed from the button, not from the ground").toEqual(["top", "528px"]);
  });

  // RECORDED MUTATION for "P8": in StudioLayout.tsx give PanelQuestion `hidden={false}`. Expected failure: the block shows while Layers is closed.
  // Second: L (above "placed from the box of the press"). Expected failure: top, 568 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0 (the second): FAILED -- "the button has moved while Layers was closed: expected [ 'top', '568px' ] to deeply equal [ 'top', '528px' ]". Reverted.
  it("P8: Layers closed under a question: the block is hidden and nothing is answered; opened again, the same block at the same place", () => {
    press(".low");
    ask(1);
    const block = q<HTMLElement>(".panel-question");
    const toggle = q<HTMLButtonElement>(`[aria-controls="${q("aside.region-layers").id}"]`);
    act(() => toggle.click());
    expect([block.hidden, keeps], "hidden, and nothing answered").toEqual([true, 0]);
    act(() => toggle.click());
    expect(q(".panel-question"), "the same block").toBe(block);
    expect([block.hidden, ...placed()], "at the same place").toEqual([false, "top", "528px"]);
    laidOut({}, () => {
      act(() => toggle.click());
      SPANS.low = [616, 641];
      act(() => toggle.click());
      expect(placed(), "the button has moved while Layers was closed").toEqual(["top", "528px"]);
    });
  });

  // RECORDED MUTATION for "P9": in PanelQuestion.tsx keep the standing question's end at a change of size (the two listeners, of `resize` and of the panel's observer, call a function that works out the height for the end it has).
  // Expected failure: the old end. Second: L. Expected failure: top, 348 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "the window is lower: expected [ 'bottom', '66px' ] to deeply equal [ 'top', '285px' ]" under the first and "the button has moved and the panel's observer reports: nothing changes: expected [ 'top', '348px' ] to deeply equal [ 'bottom', '354px' ]" under L. Reverted.
  it("P9: end and height are worked out again when the window or the panel changes size", () => {
    const boxes = { ...SPANS };
    const observed = new Map<Element, () => void>(); // a stand-in that reports only for an element handed to `observe`
    vi.stubGlobal("ResizeObserver", class {
      report: () => void;
      constructor(report: () => void) {
        this.report = report;
      }
      observe(target: Element) {
        observed.set(target, this.report);
      }
      disconnect() {}
    });
    try {
      SPANS.low = [333, 358];
      press(".low");
      ask(1);
      expect(placed(), "more room below").toEqual(["bottom", "354px"]);
      SPANS["region-layers"] = [40, 432];
      windowResized();
      expect(placed(), "the window is lower").toEqual(["top", "285px"]);
      SPANS["region-layers"] = [40, 720];
      windowResized();
      expect(placed(), "the window is high again").toEqual(["bottom", "354px"]);
      SPANS.low = [396, 421]; // as in a narrower Layers
      act(() => observed.get(q("aside.region-layers"))?.());
      expect(placed(), "the button has moved and the panel's observer reports: nothing changes").toEqual(["bottom", "354px"]);
    } finally {
      Object.assign(SPANS, boxes);
      vi.unstubAllGlobals();
    }
  });

  // RECORDED MUTATION for "Q14": in PanelQuestion.tsx give a following question its buttons at once (mark no button off, and stop no click on the spot). Expected failure: they are not off.
  // RECORDED MUTATION for "Q14" (Amendment 4, item 3): L (above "placed from the box of the press"). Expected failure: the other end, bottom.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0 (under L): FAILED -- "the same end: expected 'bottom' to be 'top'". Reverted.
  it("Q14: a question that follows an answered one takes its end and height, and its buttons are off until the pointer has left the pressed spot or a key is pressed", () => {
    const added = { "panel-question": [500, 712], "open-during-export-keep": [640, 660] } as const;
    for (const [name, span] of Object.entries(added)) SPANS[name] = [...span];
    const low = SPANS.low;
    /** A pointer event at `y`, in the button's width. */
    const at = (type: string, selector: string, y: number) => send(q(selector), new MouseEvent(type, { bubbles: true, detail: 1, clientX: 100, clientY: y }));
    const standing = () => q(".panel-question").querySelector(".open-during-export-ask") !== null;
    try {
      press(".low");
      ask(1);
      at("click", ".open-during-export-keep", 650);
      expect(keeps).toBe(1);
      SPANS.low = [300, 320]; // the pressed control has moved since: read anew, the end would be the other one
      ask(2);
      expect(placed()[0], "the same end").toBe("top");
      expect(q<HTMLElement>(".panel-question").style.minHeight, "at least the same height").toBe("212px");
      expect(off(), "off under the pointer").toEqual(["true", "true"]);
      expect(standing(), "it stands").toBe(true);
      at("click", ".open-during-export-keep", 650);
      expect(keeps, "a button that is off answers nothing").toBe(1);
      at("pointermove", ".open-during-export-keep", 655);
      expect(off(), "a move inside the pressed spot").toEqual(["true", "true"]);
      at("pointermove", ".panel-question", 600);
      expect(off(), "the pointer has left the spot").toEqual([null, null]);

      at("click", ".open-during-export-keep", 650);
      expect(keeps, "live").toBe(2);
      ask(3);
      expect(off()).toEqual(["true", "true"]);
      key(document.body, "Shift");
      expect(off(), "a key").toEqual([null, null]);

      at("click", ".open-during-export-keep", 650);
      at("pointermove", ".panel-question", 600); // off the button, still in the block
      ask(4);
      expect(off(), "the pointer had left the spot before the question came").toEqual([null, null]);
    } finally {
      for (const name of Object.keys(added)) delete SPANS[name];
      SPANS.low = low;
    }
  });

  // RECORDED MUTATION for "Q14, second case": in PanelQuestion.tsx `(placedRef.current?.press ?? null)` becomes `lastPressRef.current`. Expected failure: bottom, 597 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "placed from the button pressed before the answered question: expected [ 'bottom', '597px' ] to deeply equal [ 'top', '528px' ]" (T-9 and both Q24 also failed). Reverted.
  it("Q14, second case: a following question stands where the answered one stood, whatever was pressed since", () => {
    press(".low");
    ask(1);
    press(".high");
    pointerAt("click", ".open-during-export-keep", 650);
    ask(2);
    expect(placed(), "placed from the button pressed before the answered question").toEqual(["top", "528px"]);
  });

  // RECORDED MUTATIONS for "Q14, third case": (a) in PanelQuestion.tsx keep the least height in `place`. Expected failure: none after the `resize`.
  // (b) keep it when the buttons are live. Expected failure: 212 px at the end.
  it("Q14, third case: the least height holds while the buttons are off, through a change of size, and no longer", () => {
    laidOut(LOW_SPOT, () => {
      press(".low");
      ask(1);
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2);
      expect(least(), "as high as the answered block").toBe("212px");
      windowResized();
      expect(least(), "after a `resize` that changes nothing").toBe("212px");
      pointerAt("pointermove", ".panel-question", 600);
      expect(least(), "the pointer has left the spot").toBe("");
    });
  });

  // RECORDED MUTATION for "Q14, fourth case": in PanelQuestion.tsx let the off effect not listen for `pointerdown`. Expected failure: still off.
  it("Q14, fourth case: a tap on the spot leaves the buttons off, a tap elsewhere makes them live", () => {
    laidOut(LOW_SPOT, () => {
      press(".low");
      ask(1);
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2);
      expect(off()).toEqual(["true", "true"]);
      pointerAt("pointerdown", ".open-during-export-keep", 650);
      expect(off(), "a tap on the spot").toEqual(["true", "true"]);
      pointerAt("pointerdown", ".panel-question", 600);
      expect(off(), "a tap elsewhere").toEqual([null, null]);
    });
  });

  // RECORDED MUTATIONS for "Q22": in PanelQuestion.tsx (a) do not hold the least height to the greatest. Expected failure: 242 px where the panel ends at 300.
  // (b) stop no click on the document. Expected failure: the panel's button is pressed once. (c) set no `justifyContent`. Expected failure: it is empty.
  it("Q22: size change while the buttons are off: end and height are worked out anew, and a click on the spot presses nothing where the block no longer covers it", () => {
    laidOut({ "region-layers": [40, 500], "panel-question": [258, 500], "open-during-export-keep": [440, 460] }, () => {
      press(".high");
      ask(1);
      pointerAt("click", ".open-during-export-keep", 450);
      ask(2);
      expect([...placed(), least()], "the following question").toEqual(["bottom", "377px", "242px"]);
      SPANS["region-layers"] = [40, 300];
      windowResized();
      expect([...placed(), least()], "the panel is lower").toEqual(["bottom", "177px", "177px"]);
      expect(content(), "the content lies at the lower edge").toBe("flex-end");
      SPANS["region-layers"] = [40, 720];
      windowResized();
      expect([...placed(), least()], "the panel is high again").toEqual(["bottom", "597px", "242px"]);
      pointerAt("click", ".low", 450);
      expect([pressed, off()], "a click on the spot, on a button of the panel").toEqual([0, ["true", "true"]]);
      pointerAt("pointermove", ".high", 100);
      expect([off(), least()], "the pointer has left the spot").toEqual([[null, null], ""]);
    });
  });

  // RECORDED MUTATION for "Q23": L (above "placed from the box of the press"). Expected failure: bottom, 672 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "the button is gone: expected [ 'bottom', '672px' ] to deeply equal [ 'top', '528px' ]". Reverted.
  it("Q23: the pressed button is gone: the question, and the one that follows it, stand by where it stood under the panel's top", () => {
    laidOut({}, () => {
      press(".low");
      ask(1);
      q(".low").remove();
      SPANS.low = [0, 0];
      windowResized();
      expect(placed(), "the button is gone").toEqual(["top", "528px"]);
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2);
      expect(placed(), "the following question").toEqual(["top", "528px"]);
      SPANS["region-layers"] = [40, 432];
      windowResized();
      expect(placed(), "the panel is lower").toEqual(["top", "384px"]);
    });
  });

  // RECORDED MUTATIONS for "Q24": in PanelQuestion.tsx (a) let a question that follows no answer end the off state. Expected failure: no least height, and live buttons.
  // (b) place that question from the last press. Expected failure: bottom, 597 px. (c) do not run the off effect again for a new question. Expected failure: live buttons.
  // (d) hold the spot only while a question stands. Expected failure: the panel's button is pressed once too early.
  it("Q24: a following question is replaced and then goes, the pointer unmoved: the spot presses nothing until the pointer has left it", () => {
    laidOut(LOW_SPOT, () => {
      press(".low");
      ask(1);
      press(".high");
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2);
      ask(3, "changes");
      expect([...placed(), least(), off()], "the third question").toEqual(["top", "528px", "212px", ["true", "true"]]);
      pointerAt("click", ".open-over-changes-keep", 650);
      expect(keeps, "a click on the spot answers nothing").toBe(1);
      ask(null);
      pointerAt("click", ".low", 650);
      expect(pressed, "the question is gone").toBe(0);
      pointerAt("pointermove", ".high", 100);
      pointerAt("click", ".low", 650);
      expect(pressed, "after the pointer has left the spot").toBe(1);
    });
  });

  // RECORDED MUTATION for "Q24, second case": in PanelQuestion.tsx set no off state for a note. Expected failure: no least height.
  it("Q24, second case: the note after an answer stands there too, and the spot presses nothing until the pointer has left it", () => {
    laidOut(LOW_SPOT, () => {
      press(".low");
      ask(1);
      press(".high");
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2, "note");
      expect([...placed(), least()], "the note").toEqual(["top", "528px", "212px"]);
      pointerAt("pointerdown", ".open-not-done-note", 650);
      ask(null); // the app takes the note away at a press
      pointerAt("click", ".low", 650);
      expect(pressed, "a press on the note, then a click on the spot").toBe(0);
      ask(3);
      expect([...placed(), least(), off()], "a question that comes then").toEqual(["top", "528px", "212px", ["true", "true"]]);
    });
  });

  // RECORDED MUTATION for "P11": in PanelQuestion.tsx take out `onPointerDown`'s early return for the block. Expected failure: bottom, 672 px.
  it("P11: a press inside the block changes nothing of the last pressed button", () => {
    press(".low");
    ask(1);
    press(".open-during-export-keep");
    click(".open-during-export-keep", 1);
    send(document.body, new MouseEvent("pointermove", { bubbles: true }));
    ask(2);
    expect(placed(), "placed from the button of the panel").toEqual(["top", "528px"]);
  });
});

// Change L, for the tests that name it: in PanelQuestion.tsx's `onPointerDown` the stored box reads the button as it is at each reading,
// `box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }`.
describe("placed from the box of the press", () => {
  /** A stand-in for the panel's `ResizeObserver` that reports only for an element handed to `observe`. */
  const observed = new Map<Element, () => void>();
  beforeEach(() => {
    observed.clear();
    vi.stubGlobal("ResizeObserver", class {
      report: () => void;
      constructor(report: () => void) {
        this.report = report;
      }
      observe(target: Element) {
        observed.set(target, this.report);
      }
      disconnect() {}
    });
  });
  afterEach(() => void vi.unstubAllGlobals());
  /** The panel's observer reports, and nothing else happens. */
  const report = () => act(() => observed.get(q("aside.region-layers"))?.());
  /** A press by pointer at `y`: the pointer comes there and goes down, and the button takes the focus. */
  const pressAt = (selector: string, y: number) => {
    pointerAt("pointermove", selector, y);
    pointerAt("pointerdown", selector, y);
    act(() => q<HTMLElement>(selector).focus());
  };
  /** The block, by its end and its greatest height in the panel as it now is, leaves `y` free. */
  const uncovered = (y: number) => {
    const [top, bottom] = SPANS["region-layers"]!;
    const [side, most] = placed();
    const [from, to] = side === "top" ? [top, top + parseFloat(most!)] : [bottom - parseFloat(most!), bottom];
    expect(y >= from && y <= to, `${y} uncovered: block ${from} to ${to}`).toBe(false);
  };

  // RECORDED MUTATION for "T-1": L. Expected failure: block 40 to 213.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "205 uncovered: block 40 to 213: expected true to be false". Reverted.
  it("press place: small panel: a button that moved before the block was placed leaves the place of the press uncovered", () => {
    laidOut({ "region-layers": [40, 300], low: [200, 221] }, () => {
      pressAt(".low", 205);
      SPANS.low = [221, 242];
      ask(1);
      uncovered(205);
      expect(placed()).toEqual(["top", "152px"]);
    });
  });

  // RECORDED MUTATION for "T-2": L. Expected failure: top, 325.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "the button has moved down: expected [ 'top', '325px' ] to deeply equal [ 'bottom', '339px' ]". Reverted.
  it("press place: ordinary panel: a button that moved down under a standing question changes neither its end nor its height", () => {
    laidOut({ low: [352, 373] }, () => {
      pressAt(".low", 362);
      ask(1);
      expect(placed()).toEqual(["bottom", "339px"]);
      SPANS.low = [373, 394];
      report();
      expect(placed(), "the button has moved down").toEqual(["bottom", "339px"]);
    });
  });

  // RECORDED MUTATION for "T-3": L. Expected failure: block 113 to 720.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "588 uncovered: block 113 to 720: expected true to be false". Reverted.
  it("press place: a button that moved up under a standing question leaves the place of the press uncovered", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      ask(1);
      SPANS.low = [80, 105];
      report();
      uncovered(588);
      expect(placed()).toEqual(["top", "528px"]);
    });
  });

  // RECORDED MUTATION for "T-4": L. Expected failure: top, 592.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'top', '592px' ] to deeply equal [ 'top', '528px' ]". Reverted.
  // RECORDED MUTATION for "T-4, L2": the stored box gives the box of the press while the pointer lies inside it, and the button's box now otherwise. Expected failure: top, 592.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'top', '592px' ] to deeply equal [ 'top', '528px' ]". Reverted.
  it("press place: the block does not jump at a report after the pointer has left and the list has moved", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      ask(1);
      pointerAt("pointermove", ".panel-question", 300);
      SPANS.low = [640, 665];
      report();
      expect(placed()).toEqual(["top", "528px"]);
    });
  });

  // RECORDED MUTATION for "T-6": L. Expected failure: block 40 to 424.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "362 uncovered: block 40 to 424: expected true to be false". Reverted.
  it("press place: a question about changes, with the list moved before it came, is placed from the press", () => {
    laidOut({ low: [352, 373] }, () => {
      pressAt(".low", 362);
      SPANS.low = [432, 453];
      ask(1, "changes");
      uncovered(362);
      expect(placed()).toEqual(["bottom", "339px"]);
    });
  });

  // RECORDED MUTATION for "T-7": in `pressedSpan`, `const shift = 0`. Expected failure: top, 468 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'top', '468px' ] to deeply equal [ 'top', '528px' ]". Reverted.
  it("press place: the block goes with the panel's own top when the window moves it", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      ask(1);
      SPANS["region-layers"] = [100, 720];
      SPANS.low = [636, 661];
      windowResized();
      expect(placed()).toEqual(["top", "528px"]);
    });
  });

  // RECORDED MUTATION for "T-8": in PanelQuestion.tsx add no listener for `keydown` to the one that forgets the press. Expected failure: top, 528 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'top', '528px' ] to deeply equal [ 'bottom', '672px' ]" (P6 also failed). Reverted.
  it("press place: a press by key still puts the question at the bottom, through a report", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      key(q(".low"), "Enter");
      ask(1);
      expect(placed()).toEqual(["bottom", "672px"]);
      SPANS.low = [80, 105];
      report();
      expect(placed(), "after the report").toEqual(["bottom", "672px"]);
    });
  });

  // RECORDED MUTATION for "T-9": in PanelQuestion.tsx place a following question from `lastPressRef.current`. Expected failure: bottom, 597 px.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'bottom', '597px' ] to deeply equal [ 'top', '528px' ]" (Q14's second case and both Q24 also failed). Reverted.
  it("press place: a question that follows an answered one stays put when the list then moves", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      ask(1);
      pressAt(".high", 100);
      pointerAt("click", ".open-during-export-keep", 650);
      ask(2);
      expect(placed()).toEqual(["top", "528px"]);
      SPANS.low = [80, 105];
      report();
      expect(placed(), "after the report").toEqual(["top", "528px"]);
    });
  });

  // RECORDED MUTATION for "T-11": in PanelQuestion.tsx do not observe the panel. Expected failure: top, 528 px.
  // It is also P9's second recorded change.
  // OBSERVED AT 11da4e75b67521edf3ee15994d363e6321452ec0: FAILED -- "expected [ 'top', '528px' ] to deeply equal [ 'top', '452px' ]". Reverted.
  it("press place: a lower panel reported by its observer alone gives the block a new height", () => {
    laidOut({}, () => {
      pressAt(".low", 588);
      ask(1);
      SPANS["region-layers"] = [40, 500];
      report();
      expect(placed()).toEqual(["top", "452px"]);
    });
  });
});
