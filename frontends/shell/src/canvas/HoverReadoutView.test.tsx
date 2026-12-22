// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { act } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { HoverReadoutView, HOVER_CONFIRMING_MARKER_TEXT, sessionEndedText } from "./HoverReadoutView";
import { confirmingReadout, type PickResult, type PickSessionEnded } from "./pick";

// React 18.3's own `act` (not `react-dom/test-utils`'s deprecated re-export), exactly as
// `OriginMismatchState.test.tsx` sets it up -- this suite renders the real component into a real
// jsdom tree, which is what makes "cannot render without the marker" a RENDER-level assertion
// rather than a claim about a helper's return value.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const ID_WITH_ANCHOR: PickResult = {
  streamHandle: "sh_test",
  batchSeq: 1,
  id: 6430n,
  anchor: [2600000.5, 1200000.25],
};
const ID_WITHOUT_ANCHOR: PickResult = { streamHandle: "sh_test", batchSeq: 1, id: 6430n, anchor: null };

/**
 * DECISIONS-PENDING entry 88 / 75 (3), RULED 2026-09-14 (question set B, B1); the tests the ruling
 * itself names, in `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` §6 (1) and (2).
 */
describe("HoverReadoutView (B1's labelled state, at the render)", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function render(readout: Parameters<typeof HoverReadoutView>[0]["readout"]): void {
    act(() => {
      root.render(<HoverReadoutView readout={readout} />);
    });
  }

  it("the labelled state cannot render without the marker", () => {
    // Both shapes a standing id can have -- with and without its authoritative anchor -- because the
    // marker's presence may not depend on anything about the id it labels.
    for (const standing of [ID_WITH_ANCHOR, ID_WITHOUT_ANCHOR]) {
      render(confirmingReadout(standing));
      const readout = container.querySelector(".hover-readout");
      expect(readout).not.toBeNull();
      // The id the operator was already shown is still there (B1: "the standing id stays visible")...
      expect(readout?.textContent).toContain("id 6430");
      // ...and it is NEVER there alone: the marker is its own element, rendered by the same return.
      const marker = container.querySelector(".hover-readout-confirming-marker");
      expect(marker).not.toBeNull();
      expect(marker?.textContent).toBe(HOVER_CONFIRMING_MARKER_TEXT);
      // Structurally distinguishable, not merely dimmer: the container names the state too.
      expect(container.querySelector(".hover-readout-confirming")).not.toBeNull();
      // And the marker is never concatenated into the id: removing the marker element's own text
      // from the line leaves exactly the confirmed id line, unchanged.
      expect(readout?.textContent?.replace(HOVER_CONFIRMING_MARKER_TEXT, "")).not.toContain("confirming");
    }

    // The other two states are untouched by this piece and carry no marker at all.
    render(ID_WITH_ANCHOR);
    expect(container.querySelector(".hover-readout")?.textContent).toBe("id 6430 @ (2600000.500, 1200000.250)");
    expect(container.querySelector(".hover-readout-confirming-marker")).toBeNull();
    expect(container.querySelector(".hover-readout-confirming")).toBeNull();

    render({ kind: "below-pick-resolution" });
    expect(container.querySelector(".hover-readout-below-resolution")?.textContent).toBe(
      "Features here are below pick resolution — zoom in to inspect them."
    );
    expect(container.querySelector(".hover-readout-confirming-marker")).toBeNull();

    render(null);
    expect(container.querySelector(".hover-readout")).toBeNull();
  });

  it("the bare id is never rendered for a labelled state -- the type carries no id of its own", () => {
    // The type-level half of invariant 3 (`HOVER-CONFIRMING-MARKER-PREREGISTRATION.md` §4): the
    // labelled state is not a `PickResult` and has no `id` to reach for, so a render path that shows
    // a bare id cannot accept it. Both directives below are checked by `npm run typecheck`: if the
    // variant ever gained an `id`, or became assignable to `PickResult`, tsc fails here on the unused
    // `@ts-expect-error` -- and the runtime assertion fails in this test by name too.
    const labelled = confirmingReadout(ID_WITH_ANCHOR);

    // @ts-expect-error -- `PickConfirming` has no `id` of its own; the id lives in `standing`.
    const bypassed = labelled.id;
    expect(bypassed).toBeUndefined();

    const bareIdLine = (pick: PickResult): string => `id ${pick.id.toString()}`;
    // @ts-expect-error -- the labelled state cannot stand in for a confirmed pick.
    expect(() => bareIdLine(labelled)).toThrow();

    // The id it labels is reachable only by naming the variant -- which is the branch that renders
    // the marker beside it.
    expect(bareIdLine(labelled.standing)).toBe("id 6430");
  });
});

/**
 * **T8's second half (P3b §4): the session-ended readout, at the render.**
 *
 * The property is structural: whatever the operator reads, it is a refusal and it is never an id.
 * The source-changed wording is the human's at P6 (§9), and nothing here asserts it verbatim; the
 * coverage-lost wording is the human's own wording at their sitting (AC10; approved with
 * ADV-2026-12-06-14 item 4), and the reason test below asserts it verbatim.
 */
describe("HoverReadoutView, boundary 4's session-ended refusal", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  function render(readout: Parameters<typeof HoverReadoutView>[0]["readout"]): void {
    act(() => {
      root.render(<HoverReadoutView readout={readout} />);
    });
  }

  // RECORDED MUTATION for "renders the refusal in the hover slot, and never a bare or standing id":
  // delete the `isPickSessionEnded` branch from `HoverReadoutView.tsx`, so the readout falls through
  // to the bare-id line. Expected failure: that test fails on the class assertion -- the slot
  // renders an id line for a readout that carries no id, which is the silent-service ADR-010 rule 5
  // forbids, in its worst form.
  // OBSERVED: FAILED -- `TypeError: Cannot read properties of undefined (reading 'toString')`, i.e.
  // the id line reaching for an id that does not exist.
  it("renders the refusal in the hover slot, and never a bare or standing id", () => {
    render({ kind: "session-ended", reason: "source-changed" });

    const el = container.querySelector(".hover-readout");
    expect(el).not.toBeNull();
    expect(el!.className).toContain("hover-readout-session-ended");
    // It says something -- silence is the one answer boundary 4 and ADR-010 rule 5 forbid here.
    expect(el!.textContent!.trim().length).toBeGreaterThan(0);
    // And it is not an identity, in any of the three forms this slot can otherwise take.
    expect(container.textContent).not.toMatch(/\bid \d/);
    expect(container.textContent).not.toContain(HOVER_CONFIRMING_MARKER_TEXT);
    expect(container.querySelector(".hover-readout-confirming-marker")).toBeNull();
  });

  // RECORDED MUTATION for "the refusal replaces a standing id rather than sitting beside it":
  // return `null` from the session-ended branch -- silence instead of a named refusal, which is
  // exactly the answer boundary 4 and ADR-010 rule 5 forbid. Expected failure: that test fails on
  // the single-element assertion (nothing renders at all).
  // OBSERVED: FAILED -- `AssertionError: expected  to have a length of 1 but got +0` (and the first
  // test of this block on `expected null not to be null`).
  it("the refusal replaces a standing id rather than sitting beside it", () => {
    render(confirmingReadout(ID_WITH_ANCHOR));
    expect(container.textContent).toContain("id 6430");

    render({ kind: "session-ended", reason: "source-changed" });
    expect(container.querySelectorAll(".hover-readout")).toHaveLength(1);
    expect(container.textContent).not.toContain("6430");
  });

  // RECORDED MUTATION for "SE-U2": `sessionEndedText` (HoverReadoutView.tsx) ignores its reason and returns the source-changed text. Expected failure: the coverage-lost readout carries the source-changed sentence.
  // OBSERVED AT 0b247f2903d580c55b7c037b8728e7edb4e22730: FAILED -- "a session-ended readout names its reason: coverage-lost and source-changed each their own sentence, no id in either":
  //   AssertionError: the coverage-lost readout names the lost watch: expected 'The source file changed while it was …' to contain 'lost coverage'. Reverted after observing.
  it("a session-ended readout names its reason: coverage-lost and source-changed each their own sentence, no id in either", () => {
    const sentence = (reason: PickSessionEnded["reason"]) => {
      render({ kind: "session-ended", reason });
      return container.querySelector(".hover-readout-session-ended")?.textContent ?? "(no session-ended readout)";
    };
    expect(sentence("coverage-lost"), "the coverage-lost readout against its own sentence").toBe(sessionEndedText("coverage-lost"));
    expect(sentence("coverage-lost"), "the coverage-lost readout verbatim").toBe("The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.");
    expect(sentence("source-changed"), "the source-changed readout against its own sentence").toBe(sessionEndedText("source-changed"));
    expect(sentence("source-changed"), "the source-changed readout names the changed file").toContain("The source file changed");
    expect(sessionEndedText("coverage-lost"), "the two sentences differ").not.toBe(sessionEndedText("source-changed"));
    expect(container.textContent, "no id in the readout").not.toMatch(/\bid \d/);
  });

  // RECORDED MUTATION naming its test:
  // "the type carries no identity for a render path to reach"
  // -- give `PickSessionEnded` an `id: bigint` field in `pick.ts`. Expected failure: the two
  // `@ts-expect-error` directives below become unused and `npm run typecheck` fails on them, which
  // is where a type-level property has to fail. The same discipline the labelled state's own
  // `@ts-expect-error` pair above already uses.
  // OBSERVED (performed once on this branch, then reverted): FAILED --
  // `src/canvas/HoverReadoutView.test.tsx(185,5): error TS2578: Unused '@ts-expect-error' directive.`
  // and the same at `(187,5)`; plus `WorkingCanvas.test.ts(473,5): error TS2322`, since the widened
  // variant also stops being assignable where only a `PickResult` may go.
  it("the type carries no identity for a render path to reach", () => {
    // Typed as the variant itself, not as a literal, so the two directives below are assertions
    // about `PickSessionEnded` and fail when that type gains a field.
    const refused: PickSessionEnded = { kind: "session-ended", reason: "source-changed" };
    // @ts-expect-error -- `PickSessionEnded` has no `id`; there is nothing to render as one.
    expect(refused.id).toBeUndefined();
    // @ts-expect-error -- and no `standing` either, unlike the labelled state.
    expect(refused.standing).toBeUndefined();
  });
});

describe("HoverReadoutView: several features (ADR-028 Amendment 5)", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  // RECORDED MUTATION for "SF11: a readout of several features names no id, and the marker stands beside it when labelled": in `HoverReadoutView` (HoverReadoutView.tsx) render `idLine` of a fixed pick after the sentence (`{standingText(readout)}{idLine(FIXED_PICK)}`).
  // OBSERVED AT 9b362baa3f630b864e7114a4e24d83e6f3766e45: FAILED -- "SF11": AssertionError: bare several: expected 'Several features are here.id 7' to be 'Several features are here.' // Object.is equality. Reverted after observing.
  it("SF11: a readout of several features names no id, and the marker stands beside it when labelled", () => {
    const sentences = [
      [{ kind: "several" as const }, "Several features are here."],
      [{ kind: "maybe-several" as const }, "There may be several features here."],
      [{ kind: "too-many" as const }, "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart."],
    ] as const;
    for (const [state, sentence] of sentences) {
      act(() => root.render(<HoverReadoutView readout={state} />));
      const bare = container.querySelector(".hover-readout");
      expect(bare?.textContent, `bare ${state.kind}`).toBe(sentence);
      expect(bare?.textContent).not.toMatch(/\bid\b|\d/);
      expect(container.querySelector(".hover-readout-confirming-marker"), `bare ${state.kind} has no marker`).toBeNull();

      act(() => root.render(<HoverReadoutView readout={confirmingReadout(state)} />));
      const labelled = container.querySelector(".hover-readout-confirming");
      expect(labelled?.textContent, `labelled ${state.kind}`).toBe(`${sentence}${HOVER_CONFIRMING_MARKER_TEXT}`);
      expect(labelled?.querySelector(".hover-readout-confirming-marker")?.textContent).toBe(HOVER_CONFIRMING_MARKER_TEXT);
      expect(labelled?.textContent).not.toMatch(/\bid\b|\d/);
    }
  });
});
