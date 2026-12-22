// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { useEffect, useLayoutEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

import type { ClickFeature } from "./clickPick";
import { idLine } from "./HoverReadoutView";

/**
 * The list a click on several features opens (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` sections 2.3 and 2.5): a header, the
 * line App gives for what a choice does (`choiceLine`, never worded here), and one button per feature, each showing the existing `idLine`. It holds no state about
 * the map: `WorkingCanvas.tsx` owns it open or closed and closes it on every event of section 2.5; this component only says when the user closes it (a press outside,
 * the focus moving away, Escape) and which feature was chosen.
 *
 * The list is absolutely positioned inside `.canvas-container`, over the map, at the tap's pixel, moved just far enough that it lies whole inside the map. It scrolls
 * inside itself and contains its overscroll (`styles.css`), and it takes the focus without scrolling anything outside it. It is not a child of the canvas element, so
 * a wheel over it never reaches deck.
 */

/** N15: the list's name for a screen reader. */
const LIST_NAME = "Features at this place";
/** N4, N5 and N6. */
const FOUND_HERE = (n: number): string => `${n} features found here`;
const MORE_HERE = "There are more features here than this list shows.";
const MAYBE_MORE_HERE = "There may be more features here than this list shows.";

const GAP_PX = 8;
const EDGE_PX = 4;

/** The open list: what the tap found, and the tap's pixel, which never leaves the canvas module (ADR-010 rule 1). */
export interface PickListData {
  features: readonly ClickFeature[];
  complete: boolean;
  moreThanListed: boolean;
  anchor: { x: number; y: number };
}

export interface PickListProps {
  list: PickListData;
  choiceLine: string;
  onChoose: (feature: ClickFeature) => void;
  /** The user closed it: `restoreFocus` is true when the focus should go back to where it was (Escape). */
  onClose: (restoreFocus: boolean) => void;
}

function headerText(list: PickListData): string {
  if (list.complete) return FOUND_HERE(list.features.length);
  return list.moreThanListed ? MORE_HERE : MAYBE_MORE_HERE;
}

export default function PickList({ list, choiceLine, onChoose, onClose }: PickListProps): JSX.Element {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const buttons = (): HTMLButtonElement[] => Array.from(rootRef.current?.querySelectorAll("button") ?? []);

  // Lie whole inside the map at every edge and corner: measured once the list has its size.
  useLayoutEffect(() => {
    const el = rootRef.current;
    const parent = el?.offsetParent;
    if (!el || !(parent instanceof HTMLElement)) return;
    const left = Math.max(EDGE_PX, Math.min(list.anchor.x + GAP_PX, parent.clientWidth - el.offsetWidth - EDGE_PX));
    const top = Math.max(EDGE_PX, Math.min(list.anchor.y + GAP_PX, parent.clientHeight - el.offsetHeight - EDGE_PX));
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }, [list]);

  // The list takes the focus, and scrolls nothing outside itself to do it.
  useEffect(() => {
    buttons()[0]?.focus({ preventScroll: true });
  }, []);

  // A press anywhere outside it closes it; if the press is on the map, the click that follows is a new click.
  useEffect(() => {
    const onDown = (event: Event): void => {
      if (!rootRef.current?.contains(event.target as Node | null)) onCloseRef.current(false);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, []);

  function focusAt(index: number): void {
    const all = buttons();
    const root = rootRef.current;
    const target = all[(index + all.length) % all.length];
    if (!target || !root) return;
    target.focus({ preventScroll: true });
    if (target.offsetTop < root.scrollTop) root.scrollTop = target.offsetTop;
    else if (target.offsetTop + target.offsetHeight > root.scrollTop + root.clientHeight) root.scrollTop = target.offsetTop + target.offsetHeight - root.clientHeight;
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const all = buttons();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    const handled = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Tab", "Home", "End", "Enter", "Escape"];
    if (!handled.includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        return focusAt(at + 1);
      case "ArrowUp":
      case "ArrowLeft":
        return focusAt(at - 1);
      case "Tab":
        return focusAt(event.shiftKey ? at - 1 : at + 1);
      case "Home":
        return focusAt(0);
      case "End":
        return focusAt(all.length - 1);
      case "Enter":
        if (at >= 0) onChoose(list.features[at]);
        return;
      case "Escape":
        return onClose(true);
    }
  }

  return (
    <div
      ref={rootRef}
      className="pick-list"
      role="dialog"
      aria-label={LIST_NAME}
      style={{ left: list.anchor.x + GAP_PX, top: list.anchor.y + GAP_PX }}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && !event.currentTarget.contains(next)) onClose(false);
      }}
    >
      <p className="pick-list-header">{headerText(list)}</p>
      <p className="pick-list-choice">{choiceLine}</p>
      <ul className="pick-list-items">
        {list.features.map((feature) => (
          <li key={feature.pick.id.toString()}>
            <button type="button" className="pick-list-item" onClick={() => onChoose(feature)}>
              {idLine(feature.pick)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
