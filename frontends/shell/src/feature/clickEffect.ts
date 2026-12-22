// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { AttributeRow } from "../attributes/values";
import type { SessionEndReason } from "../canvas/pick";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import type { Filter } from "../skp/types";
import { applySelectionMode } from "../workspace/selection";
import {
  viewInspected,
  viewPinned,
  viewSelection,
  viewSelectionMode,
  viewTool,
} from "../workspace/viewTransitions";
import type { ViewTransition } from "../workspace/viewTransitions";
import type { InspectedPick, ViewState } from "../workspace/workspaceState";
import type { LastClick } from "./FeatureTab";

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2, "The click", with Amendment 1 A4, A5 and B1: what one click
 * resolved by the canvas (`canvas/clickPick.ts`'s `ClickPick`, which this type mirrors member for member) does to a view,
 * by the tool, the mode and the pin. Pure: `App.tsx` dispatches the transitions, records the class-C row and sets the
 * last-click line. The pick is never taken from the hover readout (section 8 item 3).
 *
 * - **Session ended:** the click is the named session-ended state and changes nothing (the latch the hover has).
 * - **Several features, or too many (ADR-028 Amendment 5):** nothing changes in any tool, mode or pin and no row is recorded; the last-click line says so. A
 *   feature chosen from the list arrives afterwards as one `feature`, and is handled exactly as a click on it alone.
 * - **Below the 9 px rule:** nothing changes in any tool; the last-click line carries the refusal's own text.
 * - **A click on nothing:** changes no selection in any tool or mode. In Navigate it clears an inspected feature that is
 *   not pinned; in Select it does nothing (B1).
 * - **Select, on a feature:** the selection changes by the mode and the inspected feature is untouched (A4).
 * - **Navigate, on a feature:** it inspects and the selection is untouched, unless a feature is pinned: then the pinned one
 *   is kept and the last-click line names the clicked one and says so (A5).
 */
export type ClickInput =
  | { readonly kind: "feature"; readonly pick: InspectedPick; readonly bounds: AuthoritativeBbox; readonly row: AttributeRow | "not-held" | null; readonly filter: Filter | null }
  | { readonly kind: "below-pick-resolution" }
  | { readonly kind: "nothing" }
  | { readonly kind: "several"; readonly features: readonly unknown[] }
  | { readonly kind: "too-many" };

interface ClickEffect {
  readonly lastClick: LastClick;
  readonly transitions: readonly ViewTransition[];
  /** The class-C row to record, when the click applied something. */
  readonly row: "feature.inspect" | "selection.change" | null;
}

export function clickEffect(view: ViewState, click: ClickInput, endedBy: SessionEndReason | null): ClickEffect {
  if (endedBy !== null) return { lastClick: { kind: "session-ended", reason: endedBy }, transitions: [], row: null };
  if (click.kind === "below-pick-resolution") return { lastClick: click, transitions: [], row: null };
  if (click.kind === "several") return { lastClick: { kind: "several", found: click.features.length }, transitions: [], row: null };
  if (click.kind === "too-many") return { lastClick: click, transitions: [], row: null };
  const navigate = viewTool(view) === "navigate";
  if (click.kind === "nothing") {
    const clears = navigate && !viewPinned(view) && viewInspected(view) !== null;
    return {
      lastClick: click,
      transitions: clears ? [{ action: "inspect.set", params: null }] : [],
      row: clears ? "feature.inspect" : null,
    };
  }
  const { pick, bounds, row, filter } = click;
  if (!navigate) {
    const mode = viewSelectionMode(view);
    const changed = applySelectionMode(viewSelection(view), mode, pick.id, { bounds, row, filter }).kind === "changed";
    return {
      lastClick: { kind: "feature", pick, keptPinned: null },
      transitions: [{ action: "selection.apply", params: { mode, id: pick.id, bounds, row, filter } }],
      row: changed ? "selection.change" : null,
    };
  }
  const kept = viewPinned(view) ? (viewInspected(view)?.pick ?? null) : null;
  if (kept !== null) return { lastClick: { kind: "feature", pick, keptPinned: kept }, transitions: [], row: null };
  return {
    lastClick: { kind: "feature", pick, keptPinned: null },
    transitions: [{ action: "inspect.set", params: { pick, bounds, row } }],
    row: "feature.inspect",
  };
}

/**
 * The line the pick list shows above its buttons: what choosing one does in this tool, mode and pin, or `null` once the session ended (no list opens then).
 * It is App's sentence, never the canvas's. A change of this line closes an open list (`WorkingCanvas.tsx`).
 *
 * With a full selection the add is refused by today's notice, so the sentences for Add / remove and Add only are then not what happens.
 */
export function choiceConsequence(view: ViewState, endedBy: SessionEndReason | null): string | null {
  if (endedBy !== null) return null;
  if (viewTool(view) === "navigate") {
    return viewPinned(view) ? "Choose one to show it as the last click. The pinned feature stays inspected." : "Choose one to inspect it.";
  }
  switch (viewSelectionMode(view)) {
    case "toggle":
      return "Choose one to add it to the selection, or to remove it if it is selected.";
    case "replace":
      return "Choose one to make it the whole selection.";
    case "add":
      return "Choose one to add it to the selection.";
    case "remove":
      return "Choose one to remove it from the selection.";
  }
}
