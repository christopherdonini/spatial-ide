// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import type { ClickFeature, ClickPick } from "./clickPick";
import type { GeometryKind, ResidentBatch } from "./decodeBatch";
import type { HoverReadout, PickResult } from "./pick";
import { clickAnswer, CLICK_PICK_DEPTH, HOVER_PICK_DEPTH, hoverAnswer, PICK_LIST_MAX, readPick } from "./pickedHere";
import type { PickCandidate, PickedHereDeps } from "./pickedHere";

/**
 * Several features under the pointer (`governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md` sections 2.2 and 2.4; ADR-028 Amendment 5): the one pick the
 * hover and the click share, with the one deck call replaced by a stack of objects. An object is `{ id, resident }`: its layer has a resident batch unless it says otherwise. The ordinal
 * a candidate carries is the id itself, so the resolver is a pure function of it and the pick's order is observable.
 */
interface Obj {
  id: number;
  resident?: boolean;
}
const FAKE_BATCH = {} as ResidentBatch;
const pickOf = (id: number): PickResult => ({ streamHandle: "sh_test", batchSeq: 0, id: BigInt(id), anchor: [id, id] });
const featureOf = (_c: PickCandidate, pick: PickResult): ClickFeature => ({
  kind: "feature",
  pick,
  bounds: { xmin: Number(pick.id), ymin: 0, xmax: Number(pick.id) + 1, ymax: 1 } as ClickFeature["bounds"],
  row: null,
  filter: null,
});

interface World {
  deps: PickedHereDeps;
  depths: number[];
  resolved: number[];
}

function world(stack: readonly Obj[], kind: GeometryKind, below: boolean): World {
  const depths: number[] = [];
  const resolved: number[] = [];
  const deps: PickedHereDeps = {
    kind,
    pickPassAt: (_x, _y, depth) => {
      depths.push(depth);
      const returned = stack.slice(0, depth);
      return {
        candidates: returned.filter((o) => o.resident !== false).map((o) => ({ batch: FAKE_BATCH, gpuOrdinal: o.id })),
        atLimit: returned.length >= depth,
        leftOut: returned.some((o) => o.resident === false),
      };
    },
    belowPickResolutionNow: () => below,
    resolveCandidate: (c) => {
      resolved.push(c.gpuOrdinal);
      return pickOf(c.gpuOrdinal);
    },
  };
  return { deps, depths, resolved };
}

const objs = (...ids: number[]): Obj[] => ids.map((id) => ({ id }));
const range = (n: number, from = 1): Obj[] => Array.from({ length: n }, (_, i) => ({ id: from + i }));
const hoverAt = (stack: readonly Obj[], kind: GeometryKind, below: boolean): HoverReadout => hoverAnswer(readPick(world(stack, kind, below).deps, 5, 6, HOVER_PICK_DEPTH));
const clickAt = (stack: readonly Obj[], kind: GeometryKind, below: boolean): ClickPick => clickAnswer(readPick(world(stack, kind, below).deps, 5, 6, CLICK_PICK_DEPTH), featureOf);
const idsOf = (features: readonly ClickFeature[]): number[] => features.map((f) => Number(f.pick.id));

describe("pickedHere (the pick the hover and the click share)", () => {
  // RECORDED MUTATION for "SF1: two features whose pick ended are several, in the pick's own order, and one is one": in `clickAnswer` (pickedHere.ts) return the first found feature only (`return found[0];` for any n above 0).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF1": AssertionError: expected 'feature' to be 'several' // Object.is equality. Reverted after observing.
  it("SF1: two features whose pick ended are several, in the pick's own order, and one is one", () => {
    expect(hoverAt(objs(7), "polygonal", false)).toEqual(pickOf(7));
    expect(clickAt(objs(7), "polygonal", false)).toEqual(featureOf({} as PickCandidate, pickOf(7)));
    const two = objs(7, 3);
    expect(hoverAt(two, "polygonal", false)).toEqual({ kind: "several" });
    const click = clickAt(two, "polygonal", false);
    expect(click.kind).toBe("several");
    if (click.kind !== "several") return;
    expect(idsOf(click.features), "the pick's own order, not sorted").toEqual([7, 3]);
    expect(click.complete).toBe(true);
    expect(click.moreThanListed).toBe(false);
  });

  // RECORDED MUTATION for "SF2: one feature picked twice is one feature, read again at the click's depth before the hover answers": in `look` (pickedHere.ts) skip the `seen` test, so objects are counted and not ids.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF2": AssertionError: expected { kind: 'several' } to deeply equal { streamHandle: 'sh_test', …(3) }. Reverted after observing.
  it("SF2: one feature picked twice is one feature, read again at the click's depth before the hover answers", () => {
    const w = world(objs(5, 5), "polygonal", false);
    expect(hoverAnswer(readPick(w.deps, 1, 2, HOVER_PICK_DEPTH))).toEqual(pickOf(5));
    expect(w.depths, "the hover's pass reached its limit with one id, so it looked again at the click's depth").toEqual([HOVER_PICK_DEPTH, CLICK_PICK_DEPTH]);
    const click = clickAt(objs(5, 5, 5), "polygonal", false);
    expect(click).toEqual(featureOf({} as PickCandidate, pickOf(5)));
    expect(clickAt(objs(5, 5), "point", true)).toEqual(featureOf({} as PickCandidate, pickOf(5)));
  });

  // RECORDED MUTATION for "SF3: the hover and the click answer alike at one pixel over every stack of up to 25 objects, on both sides of the pixel rule and for all three kinds": in `readPick` (pickedHere.ts) return `first` always (skip the second look).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF3": AssertionError: point, below true, [{"id":1,"resident":true},{"id":2,"resident":false}]: expected { kind: 'several', …(3) } to deeply equal { kind: 'too-many' }. Reverted after observing.
  it("SF3: the hover and the click answer alike at one pixel over every stack of up to 25 objects, on both sides of the pixel rule and for all three kinds", () => {
    let seed = 12345;
    const next = (n: number): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed % n;
    };
    const kinds: GeometryKind[] = ["polygonal", "point", "line"];
    let compared = 0;
    for (let length = 0; length <= 25; length++) {
      for (const repeats of [false, true]) {
        for (let variant = 0; variant < 3; variant++) {
          const stack: Obj[] = Array.from({ length }, (_, i) => ({ id: repeats ? 1 + next(Math.max(1, Math.ceil(length / 3))) : i + 1, resident: variant === 0 ? true : next(6) !== 0 }));
          for (const kind of kinds) {
            for (const below of [false, true]) {
              const hover = hoverAt(stack, kind, below);
              const click = clickAt(stack, kind, below);
              const label = `${kind}, below ${below}, ${JSON.stringify(stack)}`;
              compared += 1;
              if (hover === null) expect(click, label).toEqual({ kind: "nothing" });
              else if ("id" in hover) expect(click, label).toEqual(featureOf({} as PickCandidate, hover));
              else if (hover.kind === "below-pick-resolution") expect(click, label).toEqual({ kind: "below-pick-resolution" });
              else if (hover.kind === "several") expect(["several", "too-many"], label).toContain(click.kind);
              else if (hover.kind === "maybe-several") expect(click.kind === "several" && click.features.length === 1, label).toBe(true);
              else if (hover.kind === "too-many") expect(click, label).toEqual({ kind: "too-many" });
              else throw new Error(`${label}: the hover said ${JSON.stringify(hover)}`);
            }
          }
        }
      }
    }
    expect(compared, "stacks compared").toBe(26 * 2 * 3 * 3 * 2);
  });

  // RECORDED MUTATION for "SF4: a polygon open below the pixel rule is the refusal, and no ordinal is resolved": in `answersBelowPickResolution` (pickResolution.ts) return true for every kind, so polygons answer below the rule.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF4": AssertionError: expected { kind: 'several' } to deeply equal { kind: 'below-pick-resolution' }. Reverted after observing.
  it("SF4: a polygon open below the pixel rule is the refusal, and no ordinal is resolved", () => {
    const w = world(objs(1, 2), "polygonal", true);
    expect(hoverAnswer(readPick(w.deps, 1, 2, HOVER_PICK_DEPTH))).toEqual({ kind: "below-pick-resolution" });
    expect(clickAnswer(readPick(w.deps, 1, 2, CLICK_PICK_DEPTH), featureOf)).toEqual({ kind: "below-pick-resolution" });
    expect(w.resolved, "no ordinal resolved").toEqual([]);
    expect(w.depths, "no second look: one pass each, asking for one object").toEqual([1, 1]);
    expect(hoverAt([], "polygonal", true), "nothing under the pointer is nothing, as today").toBeNull();
    expect(clickAt([], "polygonal", true)).toEqual({ kind: "nothing" });
  });

  // RECORDED MUTATION for "SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out": in `readPick` (pickedHere.ts) make the first look ask for the depth given (`look(deps, x, y, depth)` in place of `look(deps, x, y, 1)`).
  // OBSERVED AT 45046beec711a631c95add41a56525257ea6fe93 (the product code of that commit): FAILED -- "SF29": AssertionError: one object asked for, by the hover and by the click: expected [ 2, 21 ] to deeply equal [ 1, 1 ]; also "SF4": AssertionError: no second look: one pass each, asking for one object: expected [ 2, 21 ] to deeply equal [ 1, 1 ]. Reverted after observing.
  it("SF29: a polygon open below the pixel rule refuses after asking for one object, and looks on only when that one is left out", () => {
    const refused = world(range(25), "polygonal", true);
    expect(hoverAnswer(readPick(refused.deps, 1, 2, HOVER_PICK_DEPTH))).toEqual({ kind: "below-pick-resolution" });
    expect(clickAnswer(readPick(refused.deps, 1, 2, CLICK_PICK_DEPTH), featureOf)).toEqual({ kind: "below-pick-resolution" });
    expect(refused.depths, "one object asked for, by the hover and by the click").toEqual([1, 1]);
    expect(refused.resolved, "no ordinal resolved").toEqual([]);

    // The one object is left out (its layer has no resident batch): look again at the click's depth, and refuse on what that finds.
    const leftOut: Obj[] = [{ id: 1, resident: false }, { id: 2 }, { id: 3 }];
    const again = world(leftOut, "polygonal", true);
    expect(hoverAnswer(readPick(again.deps, 1, 2, HOVER_PICK_DEPTH))).toEqual({ kind: "below-pick-resolution" });
    expect(again.depths, "asked for one, then at the click's depth").toEqual([1, CLICK_PICK_DEPTH]);
    expect(again.resolved, "no ordinal resolved").toEqual([]);
    const allOut = world([{ id: 1, resident: false }, { id: 2, resident: false }], "polygonal", true);
    expect(hoverAnswer(readPick(allOut.deps, 1, 2, HOVER_PICK_DEPTH)), "left out and nothing else: nothing").toBeNull();
    expect(allOut.depths).toEqual([1, CLICK_PICK_DEPTH]);

    // Above the rule, and for points and lines below it, the first look still asks at the depth given.
    const above = world(range(25), "polygonal", false);
    readPick(above.deps, 1, 2, HOVER_PICK_DEPTH);
    expect(above.depths[0]).toBe(HOVER_PICK_DEPTH);
    const point = world(range(25), "point", true);
    readPick(point.deps, 1, 2, HOVER_PICK_DEPTH);
    expect(point.depths[0]).toBe(HOVER_PICK_DEPTH);
  });

  // RECORDED MUTATION for "SF5: below the pixel rule a point or line pile whose pick ended is answered, and a click whose pick reached its limit is refused": in `look` (pickedHere.ts) set `answers` to false for every kind (refuse by the average for points and lines too).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF5": AssertionError: point: expected { kind: 'below-pick-resolution' } to deeply equal { kind: 'several' }. Reverted after observing.
  it("SF5: below the pixel rule a point or line pile whose pick ended is answered, and a click whose pick reached its limit is refused", () => {
    for (const kind of ["point", "line"] as const) {
      expect(hoverAt(range(20), kind, true), kind).toEqual({ kind: "several" });
      const twenty = clickAt(range(20), kind, true);
      expect(twenty.kind, kind).toBe("several");
      if (twenty.kind === "several") {
        expect(twenty.features).toHaveLength(20);
        expect(twenty.complete).toBe(true);
      }
      expect(hoverAt(range(21), kind, true), `${kind}, 21 objects`).toEqual({ kind: "several" });
      expect(clickAt(range(21), kind, true), `${kind}, 21 objects`).toEqual({ kind: "too-many" });
      expect(hoverAt(objs(...Array(21).fill(4)), kind, true), `${kind}, 21 objects of one id`).toEqual({ kind: "too-many" });
      expect(clickAt(objs(...Array(21).fill(4)), kind, true), `${kind}, 21 objects of one id`).toEqual({ kind: "too-many" });
      expect(hoverAt(objs(4), kind, true), `${kind}, one`).toEqual(pickOf(4));
    }
  });

  // RECORDED MUTATION for "SF6: above the pixel rule a pick at its limit lists what it found and never says how many there are": in `clickAnswer` (pickedHere.ts) set `complete` to true on the last return.
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF6": AssertionError: expected true to be false // Object.is equality. Reverted after observing.
  it("SF6: above the pixel rule a pick at its limit lists what it found and never says how many there are", () => {
    const many = clickAt(range(21), "polygonal", false);
    expect(many.kind).toBe("several");
    if (many.kind !== "several") return;
    expect(many.features, `at most ${PICK_LIST_MAX} listed`).toHaveLength(PICK_LIST_MAX);
    expect(many.complete).toBe(false);
    expect(many.moreThanListed, "21 distinct ids").toBe(true);
    expect(hoverAt(range(21), "polygonal", false)).toEqual({ kind: "several" });
    const one = clickAt(objs(...Array(21).fill(9)), "polygonal", false);
    expect(one.kind === "several" && one.features.length === 1 && !one.complete && !one.moreThanListed, "21 objects of one id: the one feature, and there may be more").toBe(true);
    const oneAndLeftOut = clickAt([...objs(9), ...Array.from({ length: 20 }, () => ({ id: 8, resident: false }))], "polygonal", false);
    expect(oneAndLeftOut.kind === "several" && oneAndLeftOut.features.length === 1 && !oneAndLeftOut.complete && !oneAndLeftOut.moreThanListed).toBe(true);
    expect(hoverAt(objs(...Array(21).fill(9)), "polygonal", false), "the hover: one id, not ended").toEqual({ kind: "maybe-several" });
  });

  // RECORDED MUTATION for "SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended": in `ended` (pickedHere.ts) return `!read.atLimit` (deck's number alone).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF7": AssertionError: polygonal, below false: expected { streamHandle: 'sh_test', …(3) } to deeply equal { kind: 'maybe-several' }. Reverted after observing.
  it("SF7: a picked layer with no resident batch is left out, and the pick no longer counts as ended", () => {
    const oneOfTwo: Obj[] = [{ id: 1 }, { id: 2, resident: false }];
    for (const [kind, below] of [["polygonal", false], ["point", false], ["point", true], ["line", false], ["line", true]] as const) {
      const label = `${kind}, below ${below}`;
      expect(hoverAt(oneOfTwo, kind, below), label).toEqual({ kind: "maybe-several" });
      const click = clickAt(oneOfTwo, kind, below);
      expect(click.kind === "several" && click.features.length === 1 && !click.complete && !click.moreThanListed, label).toBe(true);
    }
    const twoOutOverOne: Obj[] = [{ id: 1, resident: false }, { id: 2, resident: false }, { id: 3 }];
    for (const kind of ["polygonal", "point", "line"] as const) {
      const hover = hoverAt(twoOutOverOne, kind, false);
      const click = clickAt(twoOutOverOne, kind, false);
      expect(hover, kind).toEqual({ kind: "maybe-several" });
      expect(click.kind === "several" && !click.complete, kind).toBe(true);
    }
    expect(hoverAt(twoOutOverOne, "polygonal", true), "a polygon open below the rule is refused as today").toEqual({ kind: "below-pick-resolution" });
    expect(clickAt(twoOutOverOne, "polygonal", true)).toEqual({ kind: "below-pick-resolution" });
    expect(hoverAt([{ id: 1, resident: false }], "point", false), "only a left-out object names nothing").toBeNull();
  });
});
