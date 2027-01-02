// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { readRow } from "../attributes/values";
import type { AttributeRow } from "../attributes/values";
import type { Filter } from "../skp/types";
import type { ResidentBatch } from "./decodeBatch";
import { extentOfBatch } from "./extent";
import type { PickResult } from "./pick";
import type { AuthoritativeBbox } from "./viewportBbox";

/**
 * SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 2.2, "The click" (OPEN-1 (A), ruled): what one tap on the canvas
 * resolves to. Pure -- `WorkingCanvas.tsx` supplies the three dependencies and deck's `onClick` calls this with the
 * tap's event, whose own pixel it computes in the same handler, so no screen coordinate crosses a boundary or a moment (ADR-010 rule 1).
 *
 * **Its dependencies have no readout member, by design (OPEN-1 (A)):** a click never reads the hover readout, which
 * may be stale or labelled, and never reads deck's pointer-down info. It picks afresh at the tap's pixel against the
 * current framebuffer, the way the settle re-pick does, through the same `pickCandidateAt` (deck's `pickObject`, then
 * the batch the picked layer was built from). Its steps are the settle re-pick's, in `onHover`'s order: no candidate is
 * `nothing`; then the threshold, which refuses by name; only above it are the pick and the row's bounds computed.
 * A tap's `nothing` says that the place is known to be whole: where it is not, the tap gives `nothing-not-loaded`.
 */
export interface ClickPickDeps {
  /** deck's `pickObject` at a pixel, then `batchForLayerId`: the candidate batch and the GPU ordinal, or `null`. */
  pickCandidateAt: (x: number, y: number) => { batch: ResidentBatch; gpuOrdinal: number } | null;
  /** The ADR-028 item 4 threshold at the current zoom (`isBelowPickResolution`). */
  belowPickResolutionNow: () => boolean;
  /** ADR-010 rule 2's indirection: the GPU ordinal to the stable feature id (`resolvePick`). */
  resolveCandidate: (candidate: { batch: ResidentBatch; gpuOrdinal: number }) => PickResult | null;
}

/** `bounds` is the authoritative f64 box over every part of the picked row (looked up, never unprojected). `row` is that row's projected values (milestone 4 PR A, section 2.2 (e)): a copy
 * read from the same decode pass as the id, `null` when the open projects no column, `"not-held"` when the batch passed the attribute ceiling. `filter` is the candidate batch's
 * own (`ResidentBatch.filter`, milestone 4 PR C): the filter of the stream that delivered the picked row. */
export type ClickPick =
  | { kind: "feature"; pick: PickResult; bounds: AuthoritativeBbox; row: AttributeRow | "not-held" | null; filter: Filter | null }
  | { kind: "below-pick-resolution" }
  | { kind: "nothing" }
  | { kind: "nothing-not-loaded" };

/** The box over every ring vertex of every part of one row, or `null` when the row has none. */
function boundsOfRow(batch: ResidentBatch, row: number): AuthoritativeBbox | null {
  return extentOfBatch({ parts: [batch.parts[row]] });
}

export function resolveClickPick(deps: ClickPickDeps, x: number, y: number): ClickPick {
  const candidate = deps.pickCandidateAt(x, y);
  if (candidate === null) return { kind: "nothing" };
  if (deps.belowPickResolutionNow()) return { kind: "below-pick-resolution" };
  const pick = deps.resolveCandidate(candidate);
  if (pick === null) return { kind: "nothing" };
  const row = candidate.batch.partToRow[candidate.gpuOrdinal];
  const bounds = boundsOfRow(candidate.batch, row);
  return bounds === null ? { kind: "nothing" } : { kind: "feature", pick, bounds, row: readRow(candidate.batch, row), filter: candidate.batch.filter };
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
export function createTapHandler(deps: ClickPickDeps, emit: (result: ClickPick) => void, canvas: PixelBox, isPlaceWholeAt: (x: number, y: number) => boolean): (tap: Tap) => void {
  return (tap) => {
    if (tap.srcEvent === undefined) return;
    const pos = tapPixel(tap.srcEvent, canvas);
    const result = resolveClickPick(deps, pos.x, pos.y);
    emit(result.kind === "nothing" && !isPlaceWholeAt(pos.x, pos.y) ? { kind: "nothing-not-loaded" } : result);
  };
}
