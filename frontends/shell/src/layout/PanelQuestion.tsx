// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// A question that stands in the visible Layers panel, at the end away from the last button pressed in it, or at the bottom when no press is held (AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.1).
// StudioLayout draws it directly after the Layers aside, outside the panel's scroller, so that nothing in the panel moves.
//
// A question that follows while an answered block stands takes its place: the same end and at least the same height, so that the pressed spot stays covered.
// Its buttons are off until the pointer has left the box of the pressed button or a key is pressed, so that the second click of a double click answers nothing.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

import { placeQuestion, type QuestionPlace, type Span } from "./placeQuestion";

export interface PanelQuestionSpec {
  /** Each question's own: a new one places, focuses and enables anew. */
  id: number;
  /** The answer that keeps, which Escape gives. */
  keep: () => void;
  /** A note and not a question: it asks nothing, so it takes no focus. */
  note?: boolean;
  /** The question itself. `answered`: it was answered with the pointer and the block still stands, its buttons off. */
  render: (answered: boolean) => ReactNode;
}

interface PanelQuestionProps {
  question: PanelQuestionSpec | null;
  panelRef: RefObject<HTMLElement | null>;
  /** The Layers panel is closed: the question is hidden with it. */
  hidden: boolean;
  /** Gives the focus back to what held it when the question came. */
  returnFocus: (held: Element | null) => void;
}

/** A press in the panel: the control, its box then, and where the panel began then. */
interface Press {
  control: Element;
  box: Span;
  panelTop: number;
}

/** An answer given with the pointer, for a question that may follow: the block's end and height then, and the pressed button's box. */
interface Answer {
  side: QuestionPlace["side"];
  height: number;
  spot: DOMRect;
}

const within = (box: DOMRect, at: { clientX: number; clientY: number }) => at.clientX >= box.left && at.clientX < box.right && at.clientY >= box.top && at.clientY < box.bottom;

/** The pressed control's box now; if it is gone or out of the panel's view, where it stood under the panel's top. */
function pressedSpan(press: Press | null, panel: Span): Span | null {
  if (press === null) return null;
  const now = press.control.getBoundingClientRect();
  if (press.control.isConnected && now.bottom > panel.top && now.top < panel.bottom) return now;
  const shift = panel.top - press.panelTop;
  return { top: press.box.top + shift, bottom: press.box.bottom + shift };
}

export function PanelQuestion({ question, panelRef, hidden, returnFocus }: PanelQuestionProps) {
  const blockRef = useRef<HTMLDivElement>(null);
  const lastPressRef = useRef<Press | null>(null);
  /** The question that is placed, and the press it was placed from. */
  const placedRef = useRef<{ id: number; press: Press | null } | null>(null);
  const heldRef = useRef<Element | null>(null);
  const lastRef = useRef<PanelQuestionSpec | null>(null);
  const [place, setPlace] = useState<QuestionPlace & { minHeight?: number }>({ side: "bottom", maxHeight: 0 });
  /** The answer of the pointer whose block still stands, and where the pointer was last seen. */
  const answeredRef = useRef<Answer | null>(null);
  const pointerRef = useRef({ clientX: -1, clientY: -1 });
  /** The following question whose buttons are off, and the spot the pointer has to leave. */
  const [off, setOff] = useState<{ id: number; spot: DOMRect } | null>(null);
  const [answeredId, setAnsweredId] = useState<number | null>(null);
  if (question !== null) lastRef.current = question;
  const spec = question ?? (lastRef.current?.id === answeredId ? lastRef.current : null);
  const answered = question === null && spec !== null;
  const id = question?.id;
  const isNote = question?.note === true;
  const offSpot = off !== null && off.id === id ? off.spot : null;

  // The last pressed button: read on the panel, forgotten at a key or a press outside it. A press on anything else in it, or inside the block, changes nothing.
  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      pointerRef.current = { clientX: event.clientX, clientY: event.clientY };
    };
    const onPointerDown = (event: MouseEvent) => {
      onPointer(event);
      const target = event.target as Element;
      const panel = panelRef.current;
      if (blockRef.current?.contains(target)) return;
      if (panel === null || !panel.contains(target)) {
        lastPressRef.current = null;
        return;
      }
      const control = target.closest("button");
      if (control === null) return;
      lastPressRef.current = { control, box: control.getBoundingClientRect(), panelTop: panel.getBoundingClientRect().top };
    };
    const onKeyDown = () => {
      lastPressRef.current = null;
    };
    document.addEventListener("pointermove", onPointer, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointermove", onPointer, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [panelRef]);

  // Place and focus a new question; work its end and height out again when the window or the panel changes size.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const block = blockRef.current;
    if (id === undefined || hidden || panel === null || block === null) return;
    const read = () => {
      const box = panel.getBoundingClientRect();
      const press = placedRef.current?.press ?? null;
      setPlace(placeQuestion(box, pressedSpan(press, box)));
    };
    if (placedRef.current?.id !== id) {
      const press = lastPressRef.current;
      const box = panel.getBoundingClientRect();
      placedRef.current = { id, press };
      const followed = answeredRef.current;
      answeredRef.current = null;
      setPlace({ ...placeQuestion(box, pressedSpan(press, box)), minHeight: followed?.height });
      setOff(followed !== null && within(followed.spot, pointerRef.current) ? { id, spot: followed.spot } : null);
      if (!isNote) {
        if (!block.contains(document.activeElement)) heldRef.current = document.activeElement;
        block.focus({ preventScroll: true });
      }
    } else {
      read();
    }
    window.addEventListener("resize", read);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(read);
    observer?.observe(panel);
    return () => {
      window.removeEventListener("resize", read);
      observer?.disconnect();
    };
  }, [id, isNote, hidden, panelRef]);

  // A following question's buttons stay off until the pointer has left the spot, or a key.
  useLayoutEffect(() => {
    if (offSpot === null) return;
    const buttons = blockRef.current?.querySelectorAll("button") ?? [];
    buttons.forEach((button) => button.setAttribute("aria-disabled", "true"));
    const left = (event: MouseEvent) => {
      if (!within(offSpot, event)) setOff(null);
    };
    const key = () => setOff(null);
    document.addEventListener("pointermove", left, true);
    document.addEventListener("pointerdown", left, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointermove", left, true);
      document.removeEventListener("pointerdown", left, true);
      document.removeEventListener("keydown", key, true);
      buttons.forEach((button) => button.removeAttribute("aria-disabled"));
    };
  }, [offSpot]);

  // An answered block goes when the pointer has left it, by a move or a press outside it, or at a key.
  useEffect(() => {
    if (!answered) return;
    const gone = () => {
      answeredRef.current = null;
      setAnsweredId(null);
    };
    const away = (event: Event) => {
      if (!blockRef.current?.contains(event.target as Node)) gone();
    };
    document.addEventListener("pointermove", away, true);
    document.addEventListener("pointerdown", away, true);
    document.addEventListener("keydown", gone, true);
    return () => {
      document.removeEventListener("pointermove", away, true);
      document.removeEventListener("pointerdown", away, true);
      document.removeEventListener("keydown", gone, true);
    };
  }, [answered]);

  if (spec === null) return null;
  return (
    <div
      ref={blockRef}
      className="panel-question"
      data-side={place.side}
      style={{ maxHeight: place.maxHeight, minHeight: place.minHeight }}
      hidden={hidden}
      tabIndex={-1}
      onClickCapture={(event) => {
        const button = (event.target as Element).closest("button");
        if (question === null || button === null) return;
        if (offSpot !== null) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        // `detail` is 0 for a click from the keyboard: the block then goes with the answer.
        const byPointer = event.detail > 0;
        setAnsweredId(byPointer ? question.id : null);
        if (byPointer) pointerRef.current = { clientX: event.clientX, clientY: event.clientY };
        answeredRef.current = byPointer ? { side: place.side, height: event.currentTarget.getBoundingClientRect().height, spot: button.getBoundingClientRect() } : null;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || question === null) return;
        event.preventDefault();
        event.stopPropagation();
        question.keep();
        returnFocus(heldRef.current);
      }}
    >
      {spec.render(answered)}
    </div>
  );
}
