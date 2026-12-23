// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { readRow } from "../attributes/values";
import type { AttributeRow } from "../attributes/values";
import type { Filter } from "../skp/types";
import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import { extentOfBatch } from "./extent";
import type { PickResult } from "./pick";
import { clickAnswer, CLICK_PICK_DEPTH, readPick } from "./pickedHere";
import type { PickCandidate, PickPass } from "./pickedHere";
import type { AuthoritativeBbox } from "./viewportBbox";

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2, "The click" (OPEN-1 (A), ruled): what one tap on the canvas
 * resolves to. Pure -- `WorkingCanvas.tsx` supplies the three dependencies and deck's `onClick` calls this with the
 * tap's event, whose own pixel it computes in the same handler, so no screen coordinate crosses a boundary or a moment (ADR-010 rule 1).
 *
 * **Its dependencies have no readout member, by design (OPEN-1 (A)):** a click never reads the hover readout, which
 * may be stale or labelled, and never reads deck's pointer-down info. It picks afresh at the tap's pixel against the
 * current framebuffer, the way the settle's look does, through the same `readPick` (`pickedHere.ts`), which asks `pickPassAt` (deck's
 * `pickMultipleObjects`, then the batch each picked layer was built from) for the click's depth, `CLICK_PICK_DEPTH` (on a polygon open below the 9 px rule, one object first).
 * `clickAnswer` answers from what it read: no feature is `nothing`; a polygon open below the rule is refused by name on an object of a resident batch; a point or line open
 * below it is refused only where the pick reached its limit; otherwise one feature is acted on alone only when the pick ended, and several are listed. `featureClick` builds each feature's bounds and row.
 */
export interface ClickPickDeps {
  /** The open's kind: whether a pick below the 9 px rule answers by what it found (points, lines) or refuses (polygons). */
  kind: GeometryKind;
  /** deck's `pickMultipleObjects` at a pixel and a depth, then `batchForLayerId` for each object (`pickedHere.ts`'s `PickPass`). */
  pickPassAt: (x: number, y: number, depth: number) => PickPass;
  /** The ADR-028 item 4 threshold at the current zoom (`isBelowPickResolution`). */
  belowPickResolutionNow: () => boolean;
  /** ADR-010 rule 2's indirection: the GPU ordinal to the stable feature id (`resolvePick`). */
  resolveCandidate: (candidate: PickCandidate) => PickResult | null;
}

/** `bounds` is the authoritative f64 box over every part of the picked row (looked up, never unprojected). `row` is that row's projected values (milestone 4 PR A, section 2.2 (e)): a copy
 * read from the same decode pass as the id, `null` when the open projects no column, `"not-held"` when the batch passed the attribute ceiling. `filter` is the candidate batch's
 * own (`ResidentBatch.filter`, milestone 4 PR C): the filter of the stream that delivered the picked row. */
export interface ClickFeature {
  kind: "feature";
  pick: PickResult;
  bounds: AuthoritativeBbox;
  row: AttributeRow | "not-held" | null;
  filter: Filter | null;
}

/** `several` (ADR-028 Amendment 5): the listed features, each as a click on it alone gives it; `complete` is true exactly when the pick neither reached its limit nor left something out;
 * `moreThanListed` is true when 21 distinct ids were found. `too-many`: points or lines below the 9 px rule, where the pick reached its limit. */
export type ClickPick =
  | ClickFeature
  | { kind: "below-pick-resolution" }
  | { kind: "nothing" }
  | { kind: "several"; features: readonly ClickFeature[]; complete: boolean; moreThanListed: boolean }
  | { kind: "too-many" };

/** The box over every ring vertex of every part of one row, or `null` when the row has none. */
function boundsOfRow(batch: ResidentBatch, row: number): AuthoritativeBbox | null {
  return extentOfBatch({ parts: [batch.parts[row]] });
}

/** One feature as a click on it alone gives it, built here for a click on one feature and for each feature of a list alike: `null` when its row has no bounds. */
export function featureClick(candidate: PickCandidate, pick: PickResult): ClickFeature | null {
  const row = candidate.batch.partToRow[candidate.gpuOrdinal];
  const bounds = boundsOfRow(candidate.batch, row);
  return bounds === null ? null : { kind: "feature", pick, bounds, row: readRow(candidate.batch, row), filter: candidate.batch.filter };
}

export function resolveClickPick(deps: ClickPickDeps, x: number, y: number): ClickPick {
  return clickAnswer(readPick(deps, x, y, CLICK_PICK_DEPTH), featureClick);
}

/** What `Deck`'s `onClick` hands over as its second argument that this module reads: the tap's own native event (the `pointerup`), whose client
 * coordinates give its pixel (`tapPixel`). Deck's first argument (its picking info, the pointer-down pick) and `offsetCenter` are never read. */
export interface Tap {
  readonly srcEvent?: { readonly clientX: number; readonly clientY: number };
}

export type PixelBox = Pick<HTMLElement, "offsetWidth" | "offsetHeight" | "clientLeft" | "clientTop"> & { getBoundingClientRect(): Pick<DOMRect, "left" | "top" | "width" | "height"> };

/** The tap's pixel: its client coordinates truncated, as the engine truncates the hover's, then made relative to the canvas by the steps and order of
 * mjolnir.js 3.0.1 `getOffsetPosition` (`dist/utils/event-utils.js`), which gives the hover its pixel: less the rect, less the border, over drawn / layout size. */
export function tapPixel(src: { clientX: number; clientY: number }, canvas: PixelBox): { x: number; y: number } {
  const r = canvas.getBoundingClientRect();
  const scaleX = r.width / canvas.offsetWidth || 1;
  const scaleY = r.height / canvas.offsetHeight || 1;
  return { x: (Math.trunc(src.clientX) - r.left - canvas.clientLeft) / scaleX, y: (Math.trunc(src.clientY) - r.top - canvas.clientTop) / scaleY };
}

/** `Deck`'s `onClick` as one function: pick afresh at the tap's own pixel and emit what it resolves to. A tap that carries no
 * pixel emits nothing, since a pixel invented for it would be a pick nobody made (ADR-010 rule 1). */
export function createTapHandler(deps: ClickPickDeps, emit: (result: ClickPick, pixel: { x: number; y: number }) => void, canvas: PixelBox): (tap: Tap) => void {
  return (tap) => {
    if (tap.srcEvent === undefined) return;
    const pos = tapPixel(tap.srcEvent, canvas);
    emit(resolveClickPick(deps, pos.x, pos.y), pos);
  };
}
