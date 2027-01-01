// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The rules of a reopen over a changed file (A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT, section 3.5).

import { describe, expect, it } from "vitest";

import type { StepIntent } from "../skp/types";
import { DEFAULT_STYLE_STATE } from "../style/document";
import type { FillMatch } from "../style/document";
import { afterRecorded, answerSteps, standing, unansweredAtReopen } from "./unanswered";

const DS = "ds_a";
const FILTER = { predicate: "zone = 'civic'", dialect: "duckdb-expr/0" } as const;
const MATCH: FillMatch = { column: "zone", cases: [{ when: "park", then: "#00aa00" }], onNull: "#cccccc", onUnmatched: "#999999" };
const BOTH = { dataset: DS, filter: true, colours: true };
const filterStep: StepIntent = { action: "filter.apply", params: { filter: FILTER } };
const matchStep: StepIntent = { action: "style.set", params: { property: "fillColor", value: { match: { column: "zone", cases: [...MATCH.cases], on_null: "#cccccc", on_unmatched: "#999999" } } } };

describe("unanswered", () => {
  // RECORDED MUTATION for U1: `unansweredAtReopen` counts `check.admission` too. Expected failure: the claims-alone case.
  it("U1: a difference in the file leaves both parts unanswered; no difference and claims alone leave none", () => {
    expect(unansweredAtReopen(DS, { observed: [], admission: [] })).toBeNull();
    expect(unansweredAtReopen(DS, { observed: [], admission: ["crs"] })).toBeNull();
    expect(unansweredAtReopen(DS, { observed: ["mtime"], admission: [] })).toEqual(BOTH);
  });

  // RECORDED MUTATION for U2: `afterRecorded` does not compare the dataset. Expected failure: the other dataset's case.
  it("U2: a filter step and a fill colour step end their part; opacity and another dataset do not", () => {
    expect(afterRecorded(BOTH, DS, filterStep)).toEqual({ ...BOTH, filter: false });
    expect(afterRecorded(BOTH, DS, { action: "filter.apply", params: { filter: null } })).toEqual({ ...BOTH, filter: false });
    expect(afterRecorded(BOTH, DS, matchStep)).toEqual({ ...BOTH, colours: false });
    expect(afterRecorded(BOTH, DS, { action: "style.set", params: { property: "fillColor", value: "#112233" } })).toEqual({ ...BOTH, colours: false });
    expect(afterRecorded(BOTH, DS, { action: "style.set", params: { property: "fillOpacity", value: 0.5 } })).toEqual(BOTH);
    expect(afterRecorded(BOTH, "ds_other", filterStep)).toEqual(BOTH);
    expect(afterRecorded(null, DS, filterStep)).toBeNull();
  });

  // RECORDED MUTATION for U3: `standing` does not read what is in force. Expected failure: the case with neither in force.
  it("U3: the line stands only for an unanswered part that is in force", () => {
    expect(standing(BOTH, DS, null, null)).toBe(false);
    expect(standing(BOTH, DS, FILTER, null)).toBe(true);
    expect(standing(BOTH, DS, null, MATCH)).toBe(true);
    expect(standing({ ...BOTH, colours: false }, DS, null, MATCH)).toBe(false);
    expect(standing({ ...BOTH, filter: false }, DS, FILTER, null)).toBe(false);
    expect(standing(BOTH, "ds_other", FILTER, MATCH)).toBe(false);
    expect(standing(null, DS, FILTER, MATCH)).toBe(false);
  });

  // RECORDED MUTATIONS for U4, each alone: (i) `answerSteps` does not read `applied`; (ii) it does not read what is answered.
  it("U4: the button sends the unanswered parts in force, and no filter that is not applied", () => {
    const style = { ...DEFAULT_STYLE_STATE, fillMatch: MATCH };
    expect(answerSteps(BOTH, FILTER, true, style)).toEqual([filterStep, matchStep]);
    expect(answerSteps(BOTH, FILTER, false, style)).toEqual([matchStep]);
    expect(answerSteps({ ...BOTH, filter: false }, FILTER, true, style)).toEqual([matchStep]);
    expect(answerSteps({ ...BOTH, colours: false }, FILTER, false, style)).toEqual([]);
    expect(answerSteps({ ...BOTH, colours: false }, FILTER, true, style)).toEqual([filterStep]);
    expect(answerSteps(BOTH, null, true, DEFAULT_STYLE_STATE)).toEqual([]);
    expect(answerSteps(null, FILTER, true, style)).toEqual([]);
  });
});
