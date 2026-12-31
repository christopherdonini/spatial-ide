// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import type { Admitted } from "../admission/admitDataset";
import { FILTER_DIALECT_DUCKDB_EXPR_0 } from "../skp/types";
import { DEFAULT_STYLE_STATE } from "../style/document";
import {
  viewClauses,
  viewInspected,
  viewNextClauseNumber,
  viewPinned,
  viewSelection,
  viewSelectionMode,
  viewSelectionNotice,
  viewTool,
} from "./viewTransitions";
import {
  initialWorkspaceState,
  selectAdmitted,
  selectClosable,
  selectDrawnViews,
  workspaceReducer,
  type ConsumerId,
  type ViewId,
  type WorkspaceAction,
  type WorkspaceState,
} from "./workspaceState";

/** SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md section 4, UA1 to UA3: the workspace reducer, phase A. */
const admittedOf = (n: string): Admitted =>
  ({ dataset: `ds_${n}`, session: `sr_${n}`, describe: { source: { path_display: `C:/data/${n}.parquet` } } }) as unknown as Admitted;
const run = (state: WorkspaceState, ...actions: WorkspaceAction[]): WorkspaceState => actions.reduce(workspaceReducer, state);
const admit = (n: string): WorkspaceAction => ({ type: "resource.admitted", admitted: admittedOf(n) });
const filterOf = (predicate: string) => ({ predicate, dialect: FILTER_DIALECT_DUCKDB_EXPR_0 });

// RECORDED MUTATION for "UA1": in `admit` (workspaceState.ts) take the mint branch on every admission, not only the first.
// Expected failure: after the second admission there are two views.
// OBSERVED AT deab7dc96d06bf3e329527d3ae95415dcd65152b: FAILED -- "one view across three admissions, rebound each time, with the filter reset and the style kept":
//   AssertionError: the view count after the reopen: expected [ 'view-1', 'view-2' ] to deeply equal [ 'view-1' ]. Reverted after observing.
describe("UA1: the view is minted once and rebound on a reopen; the filter resets and the style is kept", () => {
  it("one view across three admissions, rebound each time, with the filter reset and the style kept", () => {
    const a = admit("a");
    let state = run(initialWorkspaceState, a);
    expect(state.drawOrder).toEqual(["view-1"]);
    expect(Object.keys(state.views)).toEqual(["view-1"]);
    expect(state.views["view-1"]).toEqual({ id: "view-1", resource: "ds_a", filter: null, style: DEFAULT_STYLE_STATE });
    expect(state.resources.ds_a.consumers).toEqual(["view-1"]);

    state = run(
      state,
      { type: "view.transition", view: "view-1", transition: { action: "filter.apply", params: { filter: filterOf("zone = 'r'") } } },
      { type: "view.transition", view: "view-1", transition: { action: "style.set", params: { property: "fillColor", value: "#112233" } } }
    );
    const b = admittedOf("b");
    state = workspaceReducer(state, { type: "resource.admitted", admitted: b });
    expect(Object.keys(state.views), "the view count after the reopen").toEqual(["view-1"]);
    expect(state.drawOrder).toEqual(["view-1"]);
    expect(state.views["view-1"].resource).toBe("ds_b");
    expect(state.views["view-1"].filter, "the filter is reset").toBeNull();
    expect(state.views["view-1"].style.fillColor, "the style is kept").toBe("#112233");
    expect(state.resources.ds_a.consumers, "the old resource lost its consumer").toEqual([]);
    expect(state.resources.ds_b.consumers).toEqual(["view-1"]);
    expect(state.resources.ds_b.admitted, "the same Admitted object is stored").toBe(b);

    state = run(state, admit("c"));
    expect(Object.keys(state.views)).toEqual(["view-1"]);
    expect(state.nextViewNumber).toBe(2);
  });
});

// RECORDED MUTATION for "UA2": in `selectClosable` (workspaceState.ts) drop the `!entry.closed` guard.
// Expected failure: a resource already closed is closable again, so the second drain closes it a second time.
// OBSERVED AT deab7dc96d06bf3e329527d3ae95415dcd65152b: FAILED -- "a live resource is never closable; a replaced one closes once however often the effect runs":
//   AssertionError: closes after two drains: expected [ 'ds_a', 'ds_a' ] to deeply equal [ 'ds_a' ]. Reverted after observing.
describe("UA2: a resource is closable only when its consumer set is empty, and is closed once", () => {
  /** What App's close effect does: close each closable resource, then write `resource.closed`. */
  function drain(state: WorkspaceState, closes: string[]): WorkspaceState {
    let next = state;
    for (const key of selectClosable(state)) {
      closes.push(key);
      next = workspaceReducer(next, { type: "resource.closed", resource: key });
    }
    return next;
  }

  it("a live resource is never closable; a replaced one closes once however often the effect runs", () => {
    const closes: string[] = [];
    let state = run(initialWorkspaceState, admit("a"));
    expect(selectClosable(state), "a resource with a consumer").toEqual([]);

    state = run(state, admit("b"));
    expect(selectClosable(state)).toEqual(["ds_a"]);
    state = drain(state, closes);
    state = drain(state, closes);
    expect(closes, "closes after two drains").toEqual(["ds_a"]);
    expect(workspaceReducer(state, { type: "resource.closed", resource: "ds_a" }), "a second close write changes nothing").toBe(state);
    expect(selectClosable(state), "the live resource is still open").toEqual([]);
  });

  it("a consumer released without a rebind makes the resource closable, and releasing twice changes nothing", () => {
    let state = run(initialWorkspaceState, admit("a"));
    state = workspaceReducer(state, { type: "consumer.released", resource: "ds_a", consumer: "view-1" });
    expect(selectClosable(state)).toEqual(["ds_a"]);
    expect(workspaceReducer(state, { type: "consumer.released", resource: "ds_a", consumer: "view-1" })).toBe(state);
    expect(workspaceReducer(state, { type: "resource.generationEnded", resource: "ds_a", reason: "source-changed" }).resources.ds_a.generationEnded).toBe(true);
  });
});

// RECORDED MUTATION for "UA3": in `selectAdmitted` (workspaceState.ts) read the view at `drawOrder[0]` instead of the view id given.
// Expected failure: after the permutation the first view reads the second view's resource. (The form's mutation names
// `resolveScope`, which is phase B's; in phase A the selector that resolves a view's resource is `selectAdmitted`.)
// OBSERVED AT deab7dc96d06bf3e329527d3ae95415dcd65152b: FAILED -- "each view resolves to its own resource and keeps its own filter, in either order":
//   AssertionError: expected { dataset: 'ds_b', …(2) } to be { dataset: 'ds_a', …(2) } // Object.is equality. Reverted after observing.
describe("UA3: permuting drawOrder leaves every view's filter and resource binding alone", () => {
  const view = (id: ViewId, n: string, predicate: string | null) => ({
    id,
    resource: `ds_${n}`,
    filter: predicate === null ? null : filterOf(predicate),
    style: DEFAULT_STYLE_STATE,
  });
  const entry = (n: string, id: ViewId) => ({ admitted: admittedOf(n), generationEnded: false, consumers: [id], closed: false });
  const twoViews: WorkspaceState = {
    views: { "view-1": view("view-1", "a", "id > 1"), "view-2": view("view-2", "b", null) },
    resources: { ds_a: entry("a", "view-1"), ds_b: entry("b", "view-2") },
    drawOrder: ["view-1", "view-2"],
    nextViewNumber: 3,
  };
  const swapped: WorkspaceState = { ...twoViews, drawOrder: ["view-2", "view-1"] };

  it("each view resolves to its own resource and keeps its own filter, in either order", () => {
    for (const id of ["view-1", "view-2"] as const) {
      expect(selectAdmitted(swapped, id)).toBe(selectAdmitted(twoViews, id));
      expect(swapped.views[id]).toEqual(twoViews.views[id]);
    }
    expect(selectAdmitted(swapped, "view-1")).toBe(twoViews.resources.ds_a.admitted);
    expect(selectDrawnViews(swapped).map((v) => v.id)).toEqual(["view-2", "view-1"]);
  });

  it("a transition addresses a view by its id, whatever its place in the draw order", () => {
    const next = workspaceReducer(swapped, {
      type: "view.transition",
      view: "view-1",
      transition: { action: "filter.apply", params: { filter: null } },
    });
    expect(next.views["view-1"].filter).toBeNull();
    expect(next.views["view-2"]).toBe(swapped.views["view-2"]);
  });
});

// RECORDED MUTATION for "UB12": make the default mode replace (selectionConstants.ts: `DEFAULT_SELECTION_MODE: SelectionMode = "replace"`).
// Expected failure: a minted view reads replace.
// OBSERVED AT feaa43d329e6d900b6ae672547569f1b591e3052: FAILED -- "reads its section 7 defaults, and the view minted is still the four-member object phase A's UA1 pins":
//   AssertionError: expected 'replace' to be 'toggle' // Object.is equality. Reverted after observing.
describe("UB12 (Amendment 1 B6): a minted view starts in Navigate, in toggle, with nothing selected, inspected or pinned", () => {
  it("reads its section 7 defaults, and the view minted is still the four-member object phase A's UA1 pins", () => {
    const view = run(initialWorkspaceState, admit("a")).views["view-1"];
    expect(viewTool(view)).toBe("navigate");
    expect(viewSelectionMode(view)).toBe("toggle");
    expect(viewSelection(view).size).toBe(0);
    expect(viewSelectionNotice(view)).toBeNull();
    expect(viewInspected(view)).toBeNull();
    expect(viewPinned(view)).toBe(false);
    expect(Object.keys(view).sort()).toEqual(["filter", "id", "resource", "style"]);
  });
});

// RECORDED MUTATION for "UB14": in the reducer's `consumer.acquired` case (workspaceState.ts) append without the presence check
// (`withResource(state, action.resource, (e) => ({ ...e, consumers: [...e.consumers, action.consumer] }))`).
// Expected failure: acquired twice, one release leaves a consumer behind, so the resource is not closable.
// OBSERVED AT feaa43d329e6d900b6ae672547569f1b591e3052: FAILED -- "acquired twice and released once leaves the resource closable exactly once":
//   AssertionError: expected [ 'view-1', 'export-1', 'export-1' ] to deeply equal [ 'view-1', 'export-1' ]. Reverted after observing.
describe("UB14 (Amendment 7 item 6): consumer.acquired is idempotent, and an export consumer holds a resource open", () => {
  const acquire = (consumer: ConsumerId): WorkspaceAction => ({ type: "consumer.acquired", resource: "ds_a", consumer });
  const release = (consumer: ConsumerId): WorkspaceAction => ({ type: "consumer.released", resource: "ds_a", consumer });

  it("acquired twice and released once leaves the resource closable exactly once", () => {
    let state = run(initialWorkspaceState, admit("a"), acquire("export-1"), acquire("export-1"));
    expect(state.resources.ds_a.consumers).toEqual(["view-1", "export-1"]);
    expect(workspaceReducer(state, acquire("export-1")), "an acquire of a present consumer changes nothing").toBe(state);
    state = run(state, release("export-1"), release("view-1"));
    expect(selectClosable(state)).toEqual(["ds_a"]);
    state = workspaceReducer(state, { type: "resource.closed", resource: "ds_a" });
    expect(selectClosable(state)).toEqual([]);
  });

  // RECORDED MUTATION for "UB14": in `admit` (workspaceState.ts) the rebind empties the old resource's consumers (`resources[view.resource] = { ...old, consumers: [] };`).
  // Expected failure: the export consumer is gone with the view.
  // OBSERVED AT feaa43d329e6d900b6ae672547569f1b591e3052: FAILED -- "an export consumer keeps a resource the view has left out of selectClosable until it is released":
  //   AssertionError: the view left; the export stayed: expected [] to deeply equal [ 'export-1' ]. Reverted after observing.
  it("an export consumer keeps a resource the view has left out of selectClosable until it is released", () => {
    const state = run(initialWorkspaceState, admit("a"), acquire("export-1"), admit("b"));
    expect(state.resources.ds_a.consumers, "the view left; the export stayed").toEqual(["export-1"]);
    expect(selectClosable(state)).toEqual([]);
    expect(selectClosable(workspaceReducer(state, release("export-1")))).toEqual(["ds_a"]);
  });

  // RECORDED MUTATION for "UB14": in the reducer's `consumer.acquired` case (workspaceState.ts) acquire nothing (the updater returns `e`).
  // Expected failure: the re-acquired view does not hold the resource, so it stays closable.
  // OBSERVED AT feaa43d329e6d900b6ae672547569f1b591e3052: FAILED -- "re-acquiring the view after its release keeps a live resource out of selectClosable":
  //   AssertionError: expected [ 'ds_a' ] to deeply equal []. Reverted after observing.
  it("re-acquiring the view after its release keeps a live resource out of selectClosable", () => {
    const released = run(initialWorkspaceState, admit("a"), release("view-1"));
    expect(selectClosable(released)).toEqual(["ds_a"]);
    expect(selectClosable(workspaceReducer(released, acquire("view-1")))).toEqual([]);
  });
});

// RECORDED MUTATION for "UC7 (resource.admitted)": in `admit` (workspaceState.ts) keep the clauses across a rebind (spread `bound` whole where `rebound` is spread, so that `clauses` stays). Expected failure: the reopened view still holds a card.
// OBSERVED AT 9a9d1849f3dead11891642b95fe4a4ff0bffc76c: FAILED -- "a reopen leaves no clause and a null filter, and the clause counter is kept so that an id is never minted twice":
//   AssertionError: expected [ null, [ { id: 'clause-1', …(2) } ] ] to deeply equal [ null, [] ]. Reverted after observing.
describe("UC7 (SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md section 4): resource.admitted resets the clauses with the filter", () => {
  it("a reopen leaves no clause and a null filter, and the clause counter is kept so that an id is never minted twice", () => {
    let state = run(initialWorkspaceState, admit("a"));
    expect(Object.keys(state.views["view-1"]).sort(), "a minted view has no clause member").toEqual(["filter", "id", "resource", "style"]);
    state = run(state, { type: "view.transition", view: "view-1", transition: { action: "filter.apply", params: { filter: filterOf("zone = 'r'") } } });
    expect(viewClauses(state.views["view-1"]).map((c) => c.text)).toEqual(["zone = 'r'"]);
    state = run(state, admit("b"));
    expect([state.views["view-1"].filter, viewClauses(state.views["view-1"])]).toEqual([null, []]);
    expect(viewNextClauseNumber(state.views["view-1"]), "the counter survives the reopen").toBe(2);
  });
});

// RECORDED MUTATION for PB-U14, applied alone: in `admit` (workspaceState.ts) keep the view's `fillMatch` on a later admission.
// Expected failure: the style after a later admission still holds the match.
describe("PB-U14 (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md Amendment 25 item 5): a later admission ends Colour by", () => {
  it("PB-U14: a later admission, under the same dataset key and under another, ends Colour by and keeps the four other style properties", () => {
    const set = (property: string, value: unknown): WorkspaceAction =>
      ({ type: "view.transition", view: "view-1", transition: { action: "style.set", params: { property, value } } }) as WorkspaceAction;
    const match = { match: { column: "zone", cases: [{ when: "a", then: "#112233" }], on_null: "#aaaaaa", on_unmatched: "#bbbbbb" } };
    const styled = [set("fillColor", "#123456"), set("fillOpacity", 0.5), set("outlineColor", "#445566"), set("outlineWidth", { value: 3, unit: "px" }), set("fillColor", match)];
    for (const [later, where] of [["a", "under the same dataset key"], ["b", "under another"]]) {
      let state = run(initialWorkspaceState, admit("a"), ...styled);
      expect(state.views["view-1"].style.fillMatch?.column, `the match before the admission ${where}`).toBe("zone");
      state = run(state, admit(later));
      expect(state.views["view-1"].style, `the style after a later admission ${where}`).toEqual({ fillColor: "#123456", fillOpacity: 0.5, outlineColor: "#445566", outlineWidth: 3, fillMatch: null });
    }
  });
});

// RECORDED MUTATION for "Q2": in the `view.saved` arm (workspaceState.ts) do not compare the resource. Expected failure: a save of another resource writes the baseline.
describe("Q2 (AN-OPEN-OVER-CHANGES, section 2.3): view.saved writes the baseline of the view that shows its resource", () => {
  it("a save of the view's resource writes it, and a save of another resource changes nothing", () => {
    const state = run(initialWorkspaceState, admit("a"));
    const values = { cards: [{ text: "zone = 'r'", enabled: true }], style: DEFAULT_STYLE_STATE };
    const written = workspaceReducer(state, { type: "view.saved", resource: "ds_a", values });
    expect(written.views["view-1"].saved, "written for the resource on the view").toEqual(values);
    expect(workspaceReducer(written, { type: "view.saved", resource: "ds_b", values: null }), "another resource").toBe(written);
    expect(workspaceReducer(written, { type: "view.saved", resource: "ds_a", values: null }).views["view-1"].saved, "null is written as null").toBeNull();
  });
});

// RECORDED MUTATION for "Q3": in `admit` (workspaceState.ts) write no baseline on a rebind. Expected failure: the rebound view has no member `saved`.
describe("Q3 (AN-OPEN-OVER-CHANGES, section 2.3): a rebind writes what the open begins with", () => {
  it("the first view keeps its four members, and a rebind's baseline holds no cards and the kept style", () => {
    let state = run(initialWorkspaceState, admit("a"));
    expect(Object.keys(state.views["view-1"]).sort(), "the first view").toEqual(["filter", "id", "resource", "style"]);
    state = run(
      state,
      { type: "view.transition", view: "view-1", transition: { action: "filter.apply", params: { filter: filterOf("zone = 'r'") } } },
      { type: "view.transition", view: "view-1", transition: { action: "style.set", params: { property: "outlineWidth", value: { value: 5, unit: "px" } } } },
      admit("b")
    );
    expect(state.views["view-1"].saved).toEqual({ cards: [], style: { ...DEFAULT_STYLE_STATE, outlineWidth: 5 } });
  });
});
