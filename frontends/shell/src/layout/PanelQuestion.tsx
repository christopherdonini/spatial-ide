// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// A question that stands in the visible Layers panel, at the end away from the last button pressed in it, or at the bottom when no press is held (AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.1).
// StudioLayout draws it directly after the Layers aside, outside the panel's scroller, so that nothing in the panel moves.
//
// A question that follows while an answered block stands, the note among them, stands where that one stood: it is placed from the same box, that of the button pressed before the answered question.
// If the pointer then stands in the box of the button that answered, the buttons are off and a click there presses nothing until the pointer is seen outside that box, or a key is pressed, so that the
// second click of a double click answers nothing. Until then the block is also at least as high as the answered one was, within its greatest height (Amendment 4).
// A live question that nobody has answered and that another replaces when a picker returns is another matter: the new one is live at once. After an answer by pointer, a following question of the other kind has new buttons, so Escape at it gives the focus to the map (Amendment 4, item 2 (h)).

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

/** A press in the panel: the control, its box then, and where the panel began then. With no control: the box a question was last placed from, for the one that follows it. */
interface Press {
  control: Element | null;
  box: Span;
  panelTop: number;
}

/** An answer given with the pointer, for what may follow: the answered block's height then, and the box of the button that answered. */
interface Answer {
  height: number;
  spot: DOMRect;
}

const within = (box: DOMRect, at: { clientX: number; clientY: number }) => at.clientX >= box.left && at.clientX < box.right && at.clientY >= box.top && at.clientY < box.bottom;

/** The pressed control's box now; if it is gone or out of the panel's view, or there is no control to ask, where the box stood under the panel's top. */
function pressedSpan(press: Press | null, panel: Span): Span | null {
  if (press === null) return null;
  const now = press.control?.isConnected ? press.control.getBoundingClientRect() : null;
  if (now !== null && now.bottom > panel.top && now.top < panel.bottom) return now;
  const shift = panel.top - press.panelTop;
  return { top: press.box.top + shift, bottom: press.box.bottom + shift };
}

export function PanelQuestion({ question, panelRef, hidden, returnFocus }: PanelQuestionProps) {
  const blockRef = useRef<HTMLDivElement>(null);
  const lastPressRef = useRef<Press | null>(null);
  /** The question that is placed, the press it was placed from, and the box last used for it, with the panel's top then. */
  const placedRef = useRef<{ id: number; press: Press | null; used: Press | null } | null>(null);
  const heldRef = useRef<Element | null>(null);
  const lastRef = useRef<PanelQuestionSpec | null>(null);
  const [place, setPlace] = useState<QuestionPlace>({ side: "bottom", maxHeight: 0 });
  /** The answer of the pointer whose block still stands, and where the pointer was last seen. */
  const answeredRef = useRef<Answer | null>(null);
  const pointerRef = useRef({ clientX: -1, clientY: -1 });
  /** The spot the pointer has to leave and the answered block's height, until the pointer is seen outside the spot or a key is pressed. It carries no question's number: it belongs to the spot. */
  const [off, setOff] = useState<Answer | null>(null);
  const [answeredId, setAnsweredId] = useState<number | null>(null);
  if (question !== null) lastRef.current = question;
  const spec = question ?? (lastRef.current?.id === answeredId ? lastRef.current : null);
  const answered = question === null && spec !== null;
  const id = question?.id;
  const isNote = question?.note === true;
  const offSpot = off?.spot ?? null;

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
      const placed = placedRef.current;
      if (placed === null) return;
      const box = panel.getBoundingClientRect();
      const span = pressedSpan(placed.press, box);
      placed.used = span === null ? null : { control: null, box: span, panelTop: box.top };
      setPlace(placeQuestion(box, span));
    };
    if (placedRef.current?.id !== id) {
      const followed = answeredRef.current;
      answeredRef.current = null;
      // One that follows an answered block, or comes while the spot is still off, takes the box last used; any other, the last press.
      placedRef.current = { id, press: followed === null && off === null ? lastPressRef.current : (placedRef.current?.used ?? null), used: null };
      read();
      if (followed !== null) setOff(within(followed.spot, pointerRef.current) ? followed : null);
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

  // While the spot is off, the buttons of whatever question stands are off, and every click on the spot is stopped on the document, whatever lies there: a change of size can uncover it, and its question
  // can go. It ends when the page sees the pointer outside the spot, or a key. Limit (Amendment 4, item 2 (g)): a click that a script or an assistive tool sends, with no pointer and no key before it,
  // does not end it; nor does a second tap of a finger on the same spot, or the pointer going from the spot straight out of the window, or a picker coming up under it, and coming back with no move seen
  // outside it. Once the question has gone, nothing shows that the spot is still dead. Nothing is pressed by it, and a move or a tap outside the spot, or any key, ends it.
  // Run again for each question, since its buttons can be new elements.
  useLayoutEffect(() => {
    if (offSpot === null) return;
    const buttons = blockRef.current?.querySelectorAll("button") ?? [];
    buttons.forEach((button) => button.setAttribute("aria-disabled", "true"));
    const stop = (event: MouseEvent) => {
      if (!within(offSpot, event)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const left = (event: MouseEvent) => {
      if (!within(offSpot, event)) setOff(null);
    };
    const key = () => setOff(null);
    document.addEventListener("click", stop, true);
    document.addEventListener("pointermove", left, true);
    document.addEventListener("pointerdown", left, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("click", stop, true);
      document.removeEventListener("pointermove", left, true);
      document.removeEventListener("pointerdown", left, true);
      document.removeEventListener("keydown", key, true);
      buttons.forEach((button) => button.removeAttribute("aria-disabled"));
    };
  }, [offSpot, id]);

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
      // The least height holds only while the spot is off. At the bottom end the block then shrinks from above, so its content lies at its lower edge: going live moves no button.
      style={{ maxHeight: place.maxHeight, minHeight: off === null ? undefined : Math.min(off.height, place.maxHeight), justifyContent: place.side === "bottom" ? "flex-end" : undefined }}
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
        answeredRef.current = byPointer ? { height: event.currentTarget.getBoundingClientRect().height, spot: button.getBoundingClientRect() } : null;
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
