// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { isUnplacedRowsDue, unplacedFacts } from "./unplacedRows";
import type { UnplacedRows } from "./unplacedRows";

const answered = (unread: bigint, more: boolean): UnplacedRows => ({ kind: "answered", unread, more });

describe("the state of the unplaced rows", () => {
  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation X-U1, a budget cut due again with the over-budget flag up: AssertionError: cut, the flag up: expected true to be false // Object.is equality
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

  // OBSERVED AT 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 (each mutation applied alone, its test files run, then reverted by checkout):
  // Mutation X-U2, the facts given for a count of zero with no limit: AssertionError: expected { unread: 0n, more: false } to be undefined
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
