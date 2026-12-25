// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * `reportableLoadFailure` and `loadFailureLead` (`governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md`, sections 2.2 and 2.5; LF-U1 to LF-U3). Pure functions, no mock.
 * The details are the shapes the kernel sends: `<code>: <message>` (`terminal_detail_of`, `kernel/src/skp.rs`), whose message for a wkb refusal is `wkb: <detail>` (`EngineError`'s `Display`, `engine/src/error.rs`).
 */

import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

import type { Terminal, TerminalKind } from "../streaming/transport";
import { REAL_SOURCE_CHANGED_TERMINAL_DETAIL, REAL_SOURCE_COVERAGE_LOST_TERMINAL_DETAIL } from "../testUtils/terminalShapes";
import { loadFailureLead, reportableLoadFailure } from "./loadFailure";

/** The advisor's fenced words, ADV-2026-12-24-53 item 2, as the form's section 4 gives them (the curved apostrophe is U+2019). */
const LF1 = "A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.";
const LF2 = "A load of the map’s data stopped. The app could not tell whether trying again would help.";
const sha256 = (text: string): string => createHash("sha256").update(Buffer.from(text, "utf8")).digest("hex");

const failed = (detail: string, kind: TerminalKind = "ProducerFailed"): Terminal => ({ kind, detail });

describe("loadFailureLead (LF-U1)", () => {
  // RECORDED MUTATION for LF-U1: in `loadFailure.ts` add `engine.query` to the codes that give the first lead. Expected failure: `engine.query` gets LF-1.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LF-U1 fails, both of its tests: engine.query: expected 'A load of the map’s data stopped, bec…' to be 'A load of the map’s data stopped. The…' // Object.is equality. Reverted after observing.
  it("LF-U1: LF-1 for exactly engine.wkb and engine.feature_too_large, LF-2 for every other code of section 2.5", () => {
    expect(loadFailureLead("engine.wkb")).toBe(LF1);
    expect(loadFailureLead("engine.feature_too_large")).toBe(LF1);
    for (const code of ["engine.encoding_mismatch", "engine.query", "engine.arrow", "engine.ceiling_exceeded", "engine.something_new", "stream-failed", "engine.wkb_x", "wkb"]) {
      expect(loadFailureLead(code), code).toBe(LF2);
    }
  });

  // RECORDED MUTATION for this test: the one above it (`engine.query` among the codes of the first lead). Expected failure: the second lead has 184 bytes and not 91.
  it("LF-U1: the two leads are the fenced bytes (184 and 91 bytes, and their sha256)", () => {
    const lf1 = Buffer.from(loadFailureLead("engine.wkb"), "utf8");
    const lf2 = Buffer.from(loadFailureLead("engine.query"), "utf8");
    expect(lf1.length).toBe(184);
    expect(sha256(loadFailureLead("engine.wkb"))).toBe("2086e0790fea1c2611b29d10348e2cd4372595a8dd70aa84a3c7ac8a026a2723");
    expect(lf2.length).toBe(91);
    expect(sha256(loadFailureLead("engine.query"))).toBe("9296763c7a2b94ca5efd9dcada8e7d3c1c3e7396a3bfdf7a00ec14b2672d439b");
  });
});

describe("reportableLoadFailure (LF-U2, LF-U3)", () => {
  it("LF-U2: each of the four failed kinds gives its refusal, the code and the message split", () => {
    for (const kind of ["ProducerFailed", "TransportFailed", "DecodeFailed", "SinkPoisoned"] as const) {
      expect(reportableLoadFailure(failed("engine.wkb: wkb: truncated: wanted 16 bytes at 5", kind)), kind).toEqual({ code: "engine.wkb", message: "wkb: truncated: wanted 16 bytes at 5", fields: [] });
    }
    expect(reportableLoadFailure(failed("the socket closed"))).toEqual({ code: "stream-failed", message: "the socket closed", fields: [] });
  });

  // RECORDED MUTATION for LF-U2: in `loadFailure.ts` write the test of kinds as "not Completed". Expected failure: `Cancelled` and the kind outside the list give a refusal.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LF-U2 fails alone: expected { code: 'engine.wkb', …(2) } to be null. Reverted after observing.
  it("LF-U2: none for Completed, Cancelled, engine.cancelled, both session-ended codes, and a kind outside the list", () => {
    expect(reportableLoadFailure({ kind: "Completed", detail: "" })).toBeNull();
    expect(reportableLoadFailure({ kind: "Cancelled", detail: "engine.wkb: wkb: truncated" })).toBeNull();
    expect(reportableLoadFailure(failed("engine.cancelled: the stream was cancelled"))).toBeNull();
    expect(reportableLoadFailure(failed(REAL_SOURCE_CHANGED_TERMINAL_DETAIL))).toBeNull();
    expect(reportableLoadFailure(failed(REAL_SOURCE_COVERAGE_LOST_TERMINAL_DETAIL))).toBeNull();
    expect(reportableLoadFailure({ kind: "Surprising" as TerminalKind, detail: "engine.wkb: wkb: truncated" })).toBeNull();
  });

  // RECORDED MUTATION for LF-U3: in `loadFailure.ts` return `formatTerminalRefusal(detail)` without `shownRefusal`. Expected failure: the hidden character stands and the long message is not cut.
  // OBSERVED AT 6899776174880cab2be4f3022c8ec33da4da116c (this mutation, applied by one edit, the test files run, then reverted by checkout): LF-U3 fails alone: expected 'query: a\u202eb\u0007c' to be 'query: a\ufffdb\ufffdc' // Object.is equality. Reverted after observing.
  it("LF-U3: a hidden character is replaced, a long message is cut, and a text with no code keeps stream-failed", () => {
    const hidden = reportableLoadFailure(failed("engine.query: query: a‮b\u0007c"))!;
    expect(hidden.message).toBe("query: a�b�c");
    const long = reportableLoadFailure(failed(`engine.query: ${"x".repeat(5000)}`))!;
    expect(long.code).toBe("engine.query");
    expect(long.message.length).toBeLessThanOrEqual(1030);
    expect(long.message.endsWith(" [cut]")).toBe(true);
    const bare = reportableLoadFailure(failed("a b"))!;
    expect(bare).toEqual({ code: "stream-failed", message: "a�b", fields: [] });
  });
});
