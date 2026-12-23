// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { ClickFeature, ClickPick } from "./clickPick";
import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import type { HoverReadout, PickResult } from "./pick";
import { answersBelowPickResolution } from "./pickResolution";

/**
 * The shared pick behind both the hover and the click (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` section 2.2 and its
 * rule table, section 2.4; ADR-028 Amendment 5). Pure: `WorkingCanvas.tsx` supplies the one deck call (`pickPassAt`), and both answers are made from what it
 * read, so at one pixel they cannot disagree. The pixel never leaves the module (ADR-010 rule 1).
 *
 * A pick at a pixel asks deck for at most `depth` objects. It **reached its limit** when deck returned that many, and it **left something out** when an object
 * belongs to a layer with no resident batch. It has **ended** when it did neither. `n` is the number of distinct ids among the objects of resident batches.
 */
export const HOVER_PICK_DEPTH = 2;
/** The longest list a click offers. Declared, not measured: a list a person can read at one place. */
export const PICK_LIST_MAX = 20;
/** One past the list, so that "there are more" is known. */
export const CLICK_PICK_DEPTH = PICK_LIST_MAX + 1;

/** One picked object whose layer has a resident batch: the batch and the raw GPU ordinal within it. The ordinal never leaves this pair (`pick.ts`'s `resolvePick`). */
export interface PickCandidate {
  batch: ResidentBatch;
  gpuOrdinal: number;
}

export interface PickPass {
  /** The objects of resident batches, in deck's order. */
  candidates: readonly PickCandidate[];
  /** deck returned as many objects as were asked for, counted before an object with no index or layer is dropped. */
  atLimit: boolean;
  /** An object belonged to a layer with no resident batch. */
  leftOut: boolean;
}

export interface PickedHereDeps {
  kind: GeometryKind;
  /** `deck.pickMultipleObjects` at a pixel, then `batchForLayerId` for each object (`WorkingCanvas.tsx`'s `pickPassAt`). */
  pickPassAt: (x: number, y: number, depth: number) => PickPass;
  /** The ADR-028 item 4 threshold at the current zoom (`isBelowPickResolution`). */
  belowPickResolutionNow: () => boolean;
  /** ADR-010 rule 2's indirection: the GPU ordinal to the stable feature id (`resolvePick`). */
  resolveCandidate: (candidate: PickCandidate) => PickResult | null;
}

export interface PickedFeature {
  candidate: PickCandidate;
  pick: PickResult;
}

export interface PickRead {
  /** A polygon open below the pixel rule with an object of a resident batch: the refusal as today, no ordinal resolved. */
  refused: boolean;
  /** The distinct features, in the pick's order. */
  features: readonly PickedFeature[];
  atLimit: boolean;
  leftOut: boolean;
  /** A point or line open below the pixel rule, which answers by what the pick found. */
  belowAnswered: boolean;
}

function look(deps: PickedHereDeps, x: number, y: number, depth: number): PickRead {
  const pass = deps.pickPassAt(x, y, depth);
  const below = deps.belowPickResolutionNow();
  const answers = answersBelowPickResolution(deps.kind);
  const base = { atLimit: pass.atLimit, leftOut: pass.leftOut, belowAnswered: answers && below };
  if (!answers && below && pass.candidates.length > 0) return { ...base, refused: true, features: [] };
  const seen = new Set<bigint>();
  const features: PickedFeature[] = [];
  for (const candidate of pass.candidates) {
    const pick = deps.resolveCandidate(candidate);
    if (pick === null || seen.has(pick.id)) continue;
    seen.add(pick.id);
    features.push({ candidate, pick });
  }
  return { ...base, refused: false, features };
}

/**
 * The distinct features at a pixel and how the pick ended. When a pass at the hover's depth reached its limit and holds fewer than two ids it picks again at
 * the click's depth, and that second look is the one the hover answers from: two objects of one id are one feature with two parts, and objects of a layer with
 * no resident batch name nothing. A polygon open below the pixel rule refuses on one object of a resident batch and resolves no ordinal, so its first look asks
 * for one object only (Amendment 3 of the form, part A item 7); it looks again, at the click's depth, only when that one object is left out.
 */
export function readPick(deps: PickedHereDeps, x: number, y: number, depth: number): PickRead {
  if (!answersBelowPickResolution(deps.kind) && deps.belowPickResolutionNow()) {
    const one = look(deps, x, y, 1);
    if (one.refused || !one.leftOut) return one;
    return look(deps, x, y, CLICK_PICK_DEPTH);
  }
  const first = look(deps, x, y, depth);
  if (first.refused || !first.atLimit || first.features.length >= 2 || depth >= CLICK_PICK_DEPTH) return first;
  return look(deps, x, y, CLICK_PICK_DEPTH);
}

const ended = (read: PickRead): boolean => !read.atLimit && !read.leftOut;

/**
 * The hover's column of the rule table, on the last look. A bare id only when the pick ended with one feature.
 *
 * One instant is recorded here: between a batch leaving the map and the next draw, every object a pick returns can belong to a layer with no resident batch.
 * Then n is 0, and the hover and the click say nothing, as today, also where the limit was reached.
 */
export function hoverAnswer(read: PickRead): HoverReadout {
  if (read.refused) return { kind: "below-pick-resolution" };
  const n = read.features.length;
  if (n === 0) return null;
  if (ended(read)) return n === 1 ? read.features[0].pick : { kind: "several" };
  if (read.belowAnswered && read.atLimit) return n >= 2 ? { kind: "several" } : { kind: "too-many" };
  return n >= 2 ? { kind: "several" } : { kind: "maybe-several" };
}

/**
 * The click's column of the rule table. `build` is the click's own builder of one feature (`clickPick.ts`'s `featureClick`), the same for a click on one
 * feature and for each listed one; a feature it cannot build is no feature. `complete` is true exactly when the pass has neither reached its limit nor left
 * something out, and it is worked out here and nowhere else.
 */
export function clickAnswer(read: PickRead, build: (candidate: PickCandidate, pick: PickResult) => ClickFeature | null): ClickPick {
  if (read.refused) return { kind: "below-pick-resolution" };
  const found = read.features.flatMap((f) => build(f.candidate, f.pick) ?? []);
  const n = found.length;
  if (n === 0) return { kind: "nothing" };
  if (ended(read)) return n === 1 ? found[0] : { kind: "several", features: found.slice(0, PICK_LIST_MAX), complete: true, moreThanListed: false };
  if (read.belowAnswered && read.atLimit) return { kind: "too-many" };
  return { kind: "several", features: found.slice(0, PICK_LIST_MAX), complete: false, moreThanListed: n > PICK_LIST_MAX };
}
