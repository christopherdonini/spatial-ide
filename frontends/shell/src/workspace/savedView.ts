// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.3: whether the view holds changes that are not saved in a
 * project, found by comparing its values with its baseline. It is not remembered from events. Not compared: filter text that is not applied, a
 * filter change that is being checked, the camera, the tool and the selection.
 */

import { DEFAULT_STYLE_STATE, type StyleState } from "../style/document";
import { styleTransitions, viewClauses } from "./viewTransitions";
import type { ViewState } from "./workspaceState";

/** The cards, as ordered pairs of text and on or off, and the style. A card's id is no part of it. */
export interface SavedView {
  readonly cards: readonly { readonly text: string; readonly enabled: boolean }[];
  readonly style: StyleState;
}

export const savedViewOf = (view: ViewState): SavedView => ({ cards: viewClauses(view).map(({ text, enabled }) => ({ text, enabled })), style: view.style });

/** A view's baseline. A member that is absent holds no cards and the default style; `null` (from a session in no project) is kept as it is. */
export const baselineOf = (view: ViewState): SavedView | null => (view.saved === undefined ? { cards: [], style: DEFAULT_STYLE_STATE } : view.saved);

/** Whether `now` differs from `base`. A `null` base is held by no project, so it always does. */
export function holdsUnsavedChanges(now: SavedView, base: SavedView | null): boolean {
  if (base === null) return true;
  if (now.cards.length !== base.cards.length) return true;
  if (now.cards.some((card, i) => card.text !== base.cards[i]!.text || card.enabled !== base.cards[i]!.enabled)) return true;
  return styleTransitions(base.style, now.style).length > 0;
}
