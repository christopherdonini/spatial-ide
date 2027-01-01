// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// A question that stands in the visible Layers panel, at the end away from the last button pressed in it, or at the bottom when no press is held (AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.1).
// StudioLayout draws it directly after the Layers aside, outside the panel's scroller, so that nothing in the panel moves.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

import { placeQuestion, type QuestionPlace, type Span } from "./placeQuestion";

export interface PanelQuestionSpec {
  /** Each question's own: a new one places, focuses and enables anew. */
  id: number;
  /** The answer that keeps, which Escape gives. */
  keep: () => void;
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
  const [place, setPlace] = useState<QuestionPlace>({ side: "bottom", maxHeight: 0 });
  const [answeredId, setAnsweredId] = useState<number | null>(null);
  if (question !== null) lastRef.current = question;
  const spec = question ?? (lastRef.current?.id === answeredId ? lastRef.current : null);
  const answered = question === null && spec !== null;
  const id = question?.id;

  // The last pressed button: read on the panel, forgotten at a key or a press outside it. A press on anything else in it, or inside the block, changes nothing.
  useEffect(() => {
    const onPointerDown = (event: Event) => {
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
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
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
      setPlace(placeQuestion(box, pressedSpan(press, box)));
      if (!block.contains(document.activeElement)) heldRef.current = document.activeElement;
      block.focus({ preventScroll: true });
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
  }, [id, hidden, panelRef]);

  // An answered block goes when the pointer has left it, by a move or a press outside it, or at a key.
  useEffect(() => {
    if (!answered) return;
    const away = (event: Event) => {
      if (!blockRef.current?.contains(event.target as Node)) setAnsweredId(null);
    };
    const gone = () => setAnsweredId(null);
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
      style={{ maxHeight: place.maxHeight }}
      hidden={hidden}
      tabIndex={-1}
      onClickCapture={(event) => {
        // `detail` is 0 for a click from the keyboard: the block then goes with the answer.
        if (question !== null && (event.target as Element).closest("button") !== null) setAnsweredId(event.detail > 0 ? question.id : null);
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
