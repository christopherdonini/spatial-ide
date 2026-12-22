// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { readRow } from "../attributes/values";
import { decodeBatch } from "../canvas/decodeBatch";
import { FILTER_DIALECT_DUCKDB_EXPR_0 } from "../skp/types";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { applyViewTransition, viewInspected, viewSelection } from "../workspace/viewTransitions";
import type { ViewState } from "../workspace/workspaceState";
import { choiceConsequence, clickEffect } from "./clickEffect";

describe("clickEffect: the inspected feature's attributes (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md section 2.2 (e))", () => {
  // RECORDED MUTATION for "PA-U11": in `clickEffect`'s Navigate branch send `row: null` in `inspect.set`'s params. Expected failure: the transition's row is null where row 1's values were expected.
  it("a Navigate click on a feature carries its row into inspect.set, and the reducer keeps it on the inspected feature", () => {
    const { ipc, encoding } = attributeBatchIpc([1n, 2n], [{ name: "tag", kind: "utf8", values: ["a", "b"] }]);
    const batch = decodeBatch("sh_c", 0, ipc, "geometry", encoding, ["tag"], null);
    const row = readRow(batch, 1);
    expect(row).toEqual([{ name: "tag", value: { kind: "text", text: "b" } }]);

    const view: ViewState = { id: "view-1", resource: "ds_x", filter: null, style: DEFAULT_STYLE_STATE };
    const pick = { streamHandle: "sh_c", batchSeq: 0, id: 2n, anchor: null };
    const bounds = { xmin: 10, ymin: 0, xmax: 11, ymax: 1 };
    const effect = clickEffect(view, { kind: "feature", pick, bounds, row, filter: null }, null);

    expect(effect.transitions).toEqual([{ action: "inspect.set", params: { pick, bounds, row } }]);
    expect(effect.row).toBe("feature.inspect");
    expect(viewInspected(applyViewTransition(view, effect.transitions[0]))).toEqual({ pick, bounds, row });
  });

  // RECORDED MUTATION for "PC-U10": in `clickEffect`'s Select branch send `filter: null` in `selection.apply`'s params. Expected failure: the transition's filter is null where the click's filter object was expected.
  it("PC-U10: a Select click on a feature carries its row and filter into selection.apply, and the reducer keeps them on the member", () => {
    const filter = { predicate: "zone = 'residential'", dialect: FILTER_DIALECT_DUCKDB_EXPR_0 };
    const { ipc, encoding } = attributeBatchIpc([1n, 2n], [{ name: "tag", kind: "utf8", values: ["a", "b"] }]);
    const batch = decodeBatch("sh_c", 0, ipc, "geometry", encoding, ["tag"], filter);
    const row = readRow(batch, 1);
    const view: ViewState = { id: "view-1", resource: "ds_x", filter, style: DEFAULT_STYLE_STATE, tool: "select" };
    const pick = { streamHandle: "sh_c", batchSeq: 0, id: 2n, anchor: null };
    const bounds = { xmin: 10, ymin: 0, xmax: 11, ymax: 1 };
    const effect = clickEffect(view, { kind: "feature", pick, bounds, row, filter: batch.filter }, null);

    expect(effect.transitions).toEqual([{ action: "selection.apply", params: { mode: "toggle", id: 2n, bounds, row, filter } }]);
    const member = viewSelection(applyViewTransition(view, effect.transitions[0])).get(2n);
    expect(member).toEqual({ bounds, row, filter });
    expect(member?.filter).toBe(filter);
  });
});

describe("clickEffect: several features under the click (ADR-028 Amendment 5)", () => {
  const pick = { streamHandle: "sh_c", batchSeq: 0, id: 2n, anchor: null };
  const bounds = { xmin: 10, ymin: 0, xmax: 11, ymax: 1 };
  const inspected = { pick, bounds, row: null };
  const baseView: ViewState = { id: "view-1", resource: "ds_x", filter: null, style: DEFAULT_STYLE_STATE };
  const views: Array<[string, ViewState]> = [
    ["Navigate", baseView],
    ["Navigate, pinned", { ...baseView, inspected, pinned: true }],
    ["Select, toggle", { ...baseView, tool: "select", selectionMode: "toggle" }],
    ["Select, replace", { ...baseView, tool: "select", selectionMode: "replace" }],
    ["Select, add", { ...baseView, tool: "select", selectionMode: "add" }],
    ["Select, remove", { ...baseView, tool: "select", selectionMode: "remove" }],
  ];

  // RECORDED MUTATION for "SF18: several features there, or too many, changes nothing in either tool, in any mode, pinned or not, and records no row": in `clickEffect` (clickEffect.ts) let `several` fall through as the `nothing` input (`click = { kind: "nothing" };` in place of its early return).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF18": AssertionError: Navigate: expected { Object (lastClick, transitions, ...) } to deeply equal { lastClick: { …(2) }, …(2) }. Reverted after observing.
  it("SF18: several features there, or too many, changes nothing in either tool, in any mode, pinned or not, and records no row", () => {
    const two = { kind: "several" as const, features: [{}, {}] };
    const one = { kind: "several" as const, features: [{}] };
    for (const [name, view] of views) {
      const several = clickEffect(view, two, null);
      expect(several, name).toEqual({ lastClick: { kind: "several", found: 2 }, transitions: [], row: null });
      expect(clickEffect(view, one, null).lastClick, `${name}, one found`).toEqual({ kind: "several", found: 1 });
      expect(clickEffect(view, { kind: "too-many" }, null), name).toEqual({ lastClick: { kind: "too-many" }, transitions: [], row: null });
      expect(clickEffect(view, two, "source-changed").lastClick, `${name}, the session ended first`).toEqual({ kind: "session-ended", reason: "source-changed" });
    }
  });

  // RECORDED MUTATION for "SF19: the consequence line says what the next choice does for each tool, mode and pin, and is absent once the session ended": in `choiceConsequence` (clickEffect.ts) return the Navigate line for Select (`if (viewTool(view) === "navigate") {` becomes `if (true) {`).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF19": AssertionError: expected [ 'Choose one to inspect it.', …(5) ] to deeply equal [ 'Choose one to inspect it.', …(5) ]. Reverted after observing.
  it("SF19: the consequence line says what the next choice does for each tool, mode and pin, and is absent once the session ended", () => {
    const lines = views.map(([, view]) => choiceConsequence(view, null));
    expect(lines).toEqual([
      "Choose one to inspect it.",
      "Choose one to show it as the last click. The pinned feature stays inspected.",
      "Choose one to add it to the selection, or to remove it if it is selected.",
      "Choose one to make it the whole selection.",
      "Choose one to add it to the selection.",
      "Choose one to remove it from the selection.",
    ]);
    for (const [name, view] of views) expect(choiceConsequence(view, "coverage-lost"), `${name}, ended`).toBeNull();
  });
});
