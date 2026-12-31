// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, sections 2.3 and 4, Q1: whether the view holds changes that are not saved, case by case.

import { describe, expect, it } from "vitest";

import { DEFAULT_STYLE_STATE, type FillMatch, type StyleState } from "../style/document";
import { baselineOf, holdsUnsavedChanges, savedViewOf, type SavedView } from "./savedView";
import type { ViewState } from "./workspaceState";

const a = { text: "area > 1", enabled: true };
const b = { text: "zone = 'r'", enabled: true };
const byZone: FillMatch = { column: "zone", cases: [{ when: "r", then: "#112233" }], onNull: "#000000", onUnmatched: "#ffffff" };
const style = (over: Partial<StyleState> = {}): StyleState => ({ ...DEFAULT_STYLE_STATE, ...over });
const view = (cards: SavedView["cards"] = [], over: Partial<StyleState> = {}): SavedView => ({ cards, style: style(over) });
const nothing = view();
const two = view([a, b]);

// RECORDED MUTATIONS for "Q1": (a) in savedView.ts compare the two card lists sorted by their text. Expected failure: case 6.
// (b) in savedView.ts compare `now` with no cards and the default style in place of `base`. Expected failure: case 2.
describe("Q1: holdsUnsavedChanges, the cases of the form's section 2.3", () => {
  it.each<[string, SavedView, SavedView | null, boolean]>([
    ["case 1: nothing differs", two, two, false],
    ["case 2: base is null, also when the view equals the default", nothing, null, true],
    ["case 3: a card added", view([a, b]), view([a]), true],
    ["case 4: a card switched off", view([{ ...a, enabled: false }]), view([a]), true],
    ["case 5: a card removed", view([a]), view([a, b]), true],
    ["case 6: the same cards in another order", view([b, a]), two, true],
    ["case 8: one style value differs", view([], { outlineWidth: 3 }), nothing, true],
    ["case 9: a style value changed and set back", view([], { outlineWidth: DEFAULT_STYLE_STATE.outlineWidth }), nothing, false],
    ["case 10: a value equal to the default where base has another", nothing, view([], { fillOpacity: 0.25 }), true],
    ["case 11: Colour by set", view([], { fillMatch: byZone }), nothing, true],
    ["case 12: the same Colour by, another hidden fill colour", view([], { fillMatch: byZone, fillColor: "#ff0000" }), view([], { fillMatch: byZone }), false],
    ["case 13: Colour by ended where base had it", nothing, view([], { fillMatch: byZone }), true],
    ["case 14: a style carried over from the earlier file, not touched since", view([], { outlineWidth: 5 }), view([], { outlineWidth: 5 }), false],
  ])("%s", (_case, now, base, holds) => {
    expect(holdsUnsavedChanges(now, base)).toBe(holds);
  });

  it("case 7: the same cards under other ids do not differ, and a view with no member `saved` is compared with no cards and the default style", () => {
    const of = (first: number): ViewState => ({
      id: "view-1", resource: "ds_1", filter: { predicate: "area > 1", dialect: "duckdb-expr/0" }, style: DEFAULT_STYLE_STATE,
      clauses: [{ id: `clause-${first}`, text: "area > 1", enabled: true }],
    });
    expect(savedViewOf(of(1))).toEqual({ cards: [a], style: DEFAULT_STYLE_STATE });
    expect(holdsUnsavedChanges(savedViewOf(of(7)), savedViewOf(of(1)))).toBe(false);
    expect(baselineOf(of(1)), "absent: no cards and the default style").toEqual(nothing);
    expect(baselineOf({ ...of(1), saved: null }), "null stays null").toBeNull();
    expect(baselineOf({ ...of(1), saved: two })).toBe(two);
  });
});
