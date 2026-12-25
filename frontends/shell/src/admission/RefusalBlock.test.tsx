// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import fs from "node:fs";
import path from "node:path";

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { SkpError } from "../skp/types";
import { REAL_SOURCE_CHANGED_TERMINAL_DETAIL, REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL } from "../testUtils/terminalShapes";
import { formatRefusal } from "./formatRefusal";
import RefusalBlock from "./RefusalBlock";

/**
 * **The whole refusal an operator reads on the filter route, checked as one string.**
 *
 * `FilterPanel.tsx:134` renders `<RefusalBlock refusal={refusal} />` inside `.filter-refusal`; this
 * test renders that same component over the same `FormattedRefusal` shape, so what is asserted is
 * what is displayed — `message` **and** `refusalGuidance`'s sentence together, not either half on
 * its own. The half-checked form is what let the engine's text and the owner's guidance say
 * different things about the same event through two separately-green tests.
 *
 * **From the real producer's bytes, not a transcription.** The input is
 * `protocol/skp/tests/data/v0-error-source_changed.json` — the wire fixture the Rust host reads in
 * `protocol/skp/tests/fixtures.rs::the_new_typed_refusal_fixtures_round_trip_with_their_detail_fields`
 * — and the first assertion ties that fixture byte-for-byte to the kernel's own pinned terminal
 * bytes (`kernel/tests/typed_terminal_codes.rs::a_data_plane_terminal_detail_begins_with_the_refusal_s_typed_code`,
 * carried here as `REAL_SOURCE_CHANGED_TERMINAL_DETAIL`). The three copies of this string cannot
 * drift apart without one of them failing.
 */
const FIXTURE_DIR = path.resolve(__dirname, "../../../../protocol/skp/tests/data");

function realSourceChangedRefusal(): SkpError {
  const file = path.join(FIXTURE_DIR, "v0-error-source_changed.json");
  return JSON.parse(fs.readFileSync(file, "utf-8")) as SkpError;
}

/** The text a reader sees: the rendered markup with its tags removed. */
function renderedText(error: SkpError): string {
  return renderToStaticMarkup(<RefusalBlock refusal={formatRefusal(error)} />)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

describe("RefusalBlock, engine.source_changed", () => {
  // RECORDED MUTATION for "the rendered refusal states the engine's fact and the owner's sentence, and no consequence the shell did not perform":
  // restore the deleted consequence sentence ("Everything read for this session is discarded and
  // the identities it handed out no longer refer to anything; reopen the file to continue.") to the
  // engine's message in BOTH copies this test reads -- the SKP fixture
  // `v0-error-source_changed.json` and the kernel-pinned `REAL_SOURCE_CHANGED_TERMINAL_DETAIL` --
  // so the byte-equality assertion still passes and only the class assertion bites. Expected
  // failure: that test fails on the `discard` sweep, which is the assertion that would have caught
  // P3a attempt 2's over-claim (guidance clean, message not).
  //
  // **P3b re-aimed that sweep at `error.message` rather than the whole rendered block**, because
  // the consequence half is now the owner's sentence and is now true. The mutation above still
  // fails by name: it puts the consequence in the ENGINE's message, which is exactly what the sweep
  // still reads.
  it("the rendered refusal states the engine's fact and the owner's sentence, and no consequence the shell did not perform", () => {
    const error = realSourceChangedRefusal();

    // The fixture, the kernel's pinned bytes and this component's input are one string.
    expect(`engine.source_changed: ${error.message}`).toBe(REAL_SOURCE_CHANGED_TERMINAL_DETAIL);

    const text = renderedText(error);

    // The ENGINE's fact: what differed, and what the check does not establish (boundary 4's own
    // words). Both are properties of the engine's check and belong in the engine's message.
    expect(text).toContain("the source file changed while it was open");
    expect(text).toContain("does not establish snapshot consistency");
    // The OWNER's sentence, rendered beside it, now stating the consequence P3b performs -- the
    // second half of the same round-5 ruling ("P3b restores the stronger sentence when it becomes
    // true"). `formatRefusal.test.ts` asserts its wording verbatim at its source; what is asserted
    // HERE is that an operator reading the whole block reads both halves.
    expect(text).toContain("reopen the dataset to continue");
    expect(text).toContain("has been cleared");
    expect(text).toContain("can no longer be identified");

    // **The class this test exists for** (the human's ruling of 2026-09-16, round 7: "Engine
    // messages state engine facts; owners state consequences"). The sweep is now on the ENGINE's
    // own words alone, because the consequence half moved -- it is the owner's sentence and, since
    // P3b, is true. An engine message that stated it would be the engine speaking for the shell,
    // which is the direction the ruling actually forbids.
    expect(error.message).not.toMatch(/discard/i);
    expect(error.message).not.toMatch(/no longer refer/i);
    expect(error.message).not.toMatch(/reopen the/i);
    expect(error.message).not.toMatch(/cleared/i);

    // "snapshot" survives in exactly one place: boundary 4's DENIAL of a snapshot claim (A1). An
    // affirmative one anywhere would be the other half of the same over-claim.
    expect(text.match(/snapshot/gi) ?? []).toHaveLength(1);
    expect(text).not.toMatch(/reads one snapshot/i);
  });
});

describe("RefusalBlock at a reopen (Amendment 54 item 5 (g); Amendment 56 item 4; T-11)", () => {
  const conflict: SkpError = { code: "engine.crs_assertion_conflict", message: "the file declares a CRS", fields: {} };
  const axis: SkpError = { code: "engine.axis_order_unestablished", message: "no axis order", fields: {} };
  const markup = (error: SkpError, props: Record<string, unknown> = {}) => renderToStaticMarkup(<RefusalBlock refusal={formatRefusal(error)} {...props} />);

  // RECORDED MUTATION for T-11's two sides: in `RefusalBlock.tsx` the guidance is withheld at a reopen for every code. Expected failure: the
  // axis-order guidance is missing at a reopen.
  it("T-11: at a reopen the guidance that names the user's own assertion is withheld, every other code keeps its own, and without the props the block is as before", () => {
    expect(markup(conflict), "a dataset open shows it").toContain("admission-refusal-guidance");
    expect(markup(conflict, { reopen: true }), "a reopen withholds it").not.toContain("admission-refusal-guidance");
    expect(markup(axis, { reopen: true }), "another code keeps its guidance at a reopen").toContain("admission-refusal-guidance");
    expect(markup(axis, { reopen: true, owner: "the owner's line" }), "the owner's place, inside the block").toContain('<p class="admission-refusal-owner">the owner&#x27;s line</p>');
    expect(markup(axis, { reopen: false, owner: null })).toBe(markup(axis));
  });

  // RECORDED MUTATION for T-11's Console case: in `ConsolePanel.tsx` the row passes no reopen prop. Expected failure: the open_project row shows the guidance.
  it("T-11, the Console: an open_project row withholds the same guidance, and an open_dataset row keeps it", async () => {
    const { act } = await import("react");
    const { createRoot } = await import("react-dom/client");
    const { consoleRecorder } = await import("../console/recorder");
    const { default: ConsolePanel } = await import("../console/ConsolePanel");
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    consoleRecorder.record({ skp: "skp/0.21", folder: "C:/p", cancel_key: "k1", answer: null, relink: null }, "open_project").resolveRefused(conflict);
    consoleRecorder.record({ skp: "skp/0.21", path: "C:/d.parquet", cancel_key: "k2", crs_assertion: null, identity: null }, "open_dataset").resolveRefused(conflict);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(<ConsolePanel />));
    act(() => container.querySelector<HTMLButtonElement>(".console-disclosure")!.click());
    const row = (command: string) => [...container.querySelectorAll(".console-entry-class-a")].find((el) => el.querySelector(".console-entry-header")?.textContent === command);
    expect(row("open_project")?.querySelector(".admission-refusal-code")?.textContent).toBe(conflict.code);
    expect(row("open_project")?.querySelector(".admission-refusal-guidance"), "withheld on the reopen's row").toBeNull();
    expect(row("open_dataset")?.querySelector(".admission-refusal-guidance"), "kept on a dataset open's row").not.toBeNull();
    act(() => root.unmount());
    container.remove();
  });
});

describe("RefusalBlock at an open (finding D's shell half; S-1, S-1b, S-4)", () => {
  /** An `engine.source_coverage_lost` refusal: the code and message from the kernel's pinned bytes of the refusal a `viewport_query` gets after admission, split at the first ": "; no fields. The decision reads the code alone. */
  const coverageLost = (): SkpError => {
    const at = REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL.indexOf(": ");
    return { code: REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL.slice(0, at), message: REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL.slice(at + 2), fields: {} };
  };
  const markup = (error: SkpError, props: Record<string, unknown> = {}) => renderToStaticMarkup(<RefusalBlock refusal={formatRefusal(error)} {...props} />);
  const keptCodes = ["engine.axis_order_unestablished", "engine.crs_assertion_conflict", "engine.identity_ordinal_partitioned_unsupported", "engine.internal_inconsistency"];

  // RECORDED MUTATION for S-1: in `RefusalBlock.tsx` the set holds `engine.source_changed` alone. Expected failure: the coverage-lost assertion.
  it("at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld", () => {
    expect(coverageLost().code).toBe("engine.source_coverage_lost");
    expect(markup(realSourceChangedRefusal(), { atOpen: true }), "engine.source_changed at an open").not.toContain("admission-refusal-guidance");
    expect(markup(coverageLost(), { atOpen: true }), "engine.source_coverage_lost at an open").not.toContain("admission-refusal-guidance");
  });

  // RECORDED MUTATION for S-1b: in `RefusalBlock.tsx` the guidance is withheld at an open for every code. Expected failure: the axis-order assertion.
  it("at an open every other code keeps its guidance, and without atOpen the block is as before", () => {
    for (const code of keptCodes) {
      const error: SkpError = { code, message: `refused: ${code}`, fields: {} };
      expect(markup(error, { atOpen: true }), `${code} keeps its guidance at an open`).toContain("admission-refusal-guidance");
      expect(markup(error, { atOpen: false }), `${code}: atOpen false is as without it`).toBe(markup(error));
    }
    expect(markup(realSourceChangedRefusal()), "without atOpen the session-ended block keeps it").toContain("admission-refusal-guidance");
    expect(markup(coverageLost()), "without atOpen the coverage-lost block keeps it").toContain("admission-refusal-guidance");
    expect(markup(realSourceChangedRefusal(), { atOpen: false })).toBe(markup(realSourceChangedRefusal()));
  });

  // RECORDED MUTATION for S-4: in `ConsolePanel.tsx` the row passes `atOpen` for `open_project` only. Expected failure: the `open_dataset` row's assertion.
  it("the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's", async () => {
    const { act } = await import("react");
    const { createRoot } = await import("react-dom/client");
    const { consoleRecorder } = await import("../console/recorder");
    const { default: ConsolePanel } = await import("../console/ConsolePanel");
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const changed = realSourceChangedRefusal();
    const axis: SkpError = { code: "engine.axis_order_unestablished", message: "no axis order", fields: {} };
    consoleRecorder.record({ skp: "skp/0.21", path: "C:/d.parquet", cancel_key: "s4a", crs_assertion: null, identity: null }, "open_dataset").resolveRefused(changed);
    consoleRecorder.record({ skp: "skp/0.21", folder: "C:/p", cancel_key: "s4b", answer: null, relink: null }, "open_project").resolveRefused(changed);
    consoleRecorder.record({ skp: "skp/0.21", path: "C:/e.parquet", cancel_key: "s4c", crs_assertion: null, identity: null }, "open_dataset").resolveRefused(axis);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(<ConsolePanel />));
    act(() => container.querySelector<HTMLButtonElement>(".console-disclosure")!.click());
    const row = (command: string, code: string) =>
      [...container.querySelectorAll(".console-entry-class-a")].find((el) => el.querySelector(".console-entry-header")?.textContent === command && el.querySelector(".admission-refusal-code")?.textContent === code);
    expect(row("open_dataset", changed.code), "the open_dataset row exists").toBeDefined();
    expect(row("open_dataset", changed.code)?.querySelector(".admission-refusal-guidance"), "withheld on an open_dataset row").toBeNull();
    expect(row("open_project", changed.code), "the open_project row exists").toBeDefined();
    expect(row("open_project", changed.code)?.querySelector(".admission-refusal-guidance"), "withheld on an open_project row").toBeNull();
    expect(row("open_dataset", axis.code)?.querySelector(".admission-refusal-guidance"), "another code keeps its guidance on an open_dataset row").not.toBeNull();
    act(() => root.unmount());
    container.remove();
  });
});

describe("RefusalBlock, a refusal that tells of another geo key", () => {
  // The text is a copy of the first whole string of the form's section 2.5 and of the `detail` that goes with it; the proof of the text is
  // `kernel/tests/two_geo_keys_skp.rs`'s K1, which reads what the host answers. This test shows that the block holds both whole.
  const detail =
    "no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column";
  const message = `refused: the file declares no CRS and none was asserted by the caller (${detail}). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)`;

  // RECORDED MUTATION: in `RefusalBlock.tsx` the message is left out. Expected failure: this test, on the message.
  it("the refusal that tells of another geo key is shown whole", async () => {
    const { act } = await import("react");
    const { createRoot } = await import("react-dom/client");
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const error: SkpError = { code: "engine.crs_undeclared", message, fields: { detail } };
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(<RefusalBlock refusal={formatRefusal(error)} />));
    const alert = container.querySelector('[role="alert"]');
    expect(alert, "the block has role alert").not.toBeNull();
    const text = alert?.textContent ?? "";
    expect(text, "the message, uncut").toContain(message);
    expect(text, "the detail, uncut").toContain(`detail${detail}`);
    act(() => root.unmount());
    container.remove();
  });
});
