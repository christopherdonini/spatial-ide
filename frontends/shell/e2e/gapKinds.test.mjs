// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Plain Node tests of gapKinds.mjs, run by hand: `node --test e2e/gapKinds.test.mjs`. Each mutation is applied alone to gapKinds.mjs, its test run, then reverted.
import assert from "node:assert/strict";
import { test } from "node:test";
import { kindFigures, splitGaps } from "./gapKinds.mjs";

const split = (stamps, ...lines) => splitGaps({ step: "pan", stamps, lines: lines.map(([event, at]) => ({ event, at })), spans: [] });
const kinds = (...args) => split(...args).map((g) => g.kind);

// Mutation: the kind `move` is given to a gap with no line.
test("a gap that holds a view line alone is a move", () => {
  assert.deepEqual(kinds([0, 10, 20], ["view-state", 5]), ["move", "silent"]);
});

// Mutation: `move` is asked before `arrival`.
test("a gap with a batch line is an arrival, also beside view lines", () => {
  assert.deepEqual(kinds([0, 10], ["view-state", 2], ["batch", 5], ["view-state", 8]), ["arrival"]);
});

// Mutation: the comparison at the end is made strict.
test("a line at the later end of a gap counts in that gap and not in the next", () => {
  assert.deepEqual(kinds([0, 10, 20], ["batch", 10]), ["arrival", "silent"]);
});

// Mutation: the silent gaps are left out of the sum.
test("the shares of all kinds add up to the whole time", () => {
  const figures = kindFigures(split([0, 10, 40, 100], ["batch", 5], ["view-state", 20]));
  assert.equal(figures.reduce((sum, f) => sum + f.share, 0).toFixed(9), "1.000000000");
});

// Mutations: the condition as first written (no line but view lines and arrivals); `other` is given as `move`.
test("a plan's lines leave a gap a move, a layers line does not", () => {
  assert.deepEqual(kinds([0, 10, 20], ["view-state", 1], ["tile-view-budget", 5], ["candidate-residency-status", 6], ["view-state", 11], ["layers", 15]), ["move", "other"]);
});
