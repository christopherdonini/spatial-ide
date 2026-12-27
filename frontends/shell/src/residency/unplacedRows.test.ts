// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { isUnplacedRowsDue, unplacedFacts } from "./unplacedRows";
import type { UnplacedRows } from "./unplacedRows";

const answered = (unread: bigint, more: boolean): UnplacedRows => ({ kind: "answered", unread, more });

describe("the state of the unplaced rows", () => {
  it("the unplaced rows are due once, and again only after a later plan and for a stated reason", () => {
    const due = (state: UnplacedRows, lost = false, overBudget = false, attemptAllowed = true): boolean => isUnplacedRowsDue(state, { lost, overBudget, attemptAllowed });
    expect(due({ kind: "due" }), "never asked").toBe(true);
    expect(due({ kind: "running", stream: "sh", atShare: false }), "running").toBe(false);
    expect(due({ kind: "running", stream: null, atShare: false }), "being minted").toBe(false);
    expect(due({ kind: "unavailable" }, true), "no usable box column").toBe(false);
    expect(due({ kind: "failed" }), "failed").toBe(true);
    expect(due({ kind: "cut-by-budget" }), "cut, the flag down").toBe(true);
    expect(due({ kind: "cut-by-budget" }, false, true), "cut, the flag up").toBe(false);
    expect(due(answered(0n, false)), "answered, nothing lost").toBe(false);
    expect(due(answered(0n, false), true), "answered, a row lost").toBe(true);
    expect(due(answered(0n, true), true), "a row lost where more exist than are held").toBe(false);
    for (const state of [{ kind: "due" }, { kind: "failed" }, { kind: "cut-by-budget" }, answered(0n, false)] as UnplacedRows[]) {
      expect(due(state, true, false, false), `${state.kind}, no attempt before a later plan`).toBe(false);
    }
  });

  it("the facts are absent for a count of zero with no limit and present otherwise", () => {
    expect(unplacedFacts(answered(0n, false))).toBeUndefined();
    expect(unplacedFacts(answered(3n, false))).toEqual({ unread: 3n, more: false });
    expect(unplacedFacts(answered(0n, true))).toEqual({ unread: 0n, more: true });
    expect(unplacedFacts(answered(1n, true))).toEqual({ unread: 1n, more: true });
    for (const state of [{ kind: "due" }, { kind: "running", stream: "sh", atShare: true }, { kind: "cut-by-budget" }, { kind: "failed" }, { kind: "unavailable" }] as UnplacedRows[]) {
      expect(unplacedFacts(state), state.kind).toBeUndefined();
    }
  });
});
