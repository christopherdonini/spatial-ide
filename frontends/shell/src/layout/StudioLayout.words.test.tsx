// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The six strings of `StudioLayout` are among the twenty strings of block (v), which go in "without their mark" by item 4 of the human's approved ADV-2026-12-06-14; they have no draft mark.
 * The real `StudioLayout` is mounted with empty slots, nothing mocked, and each string is compared whole. See
 * `governance/forms/frontends/P6-MARKS-STUDIO-LAYOUT-PREREGISTRATION.md`, whose table gives the rows named below.
 */

import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";

import type { Slots } from "./contributions";
import StudioLayout from "./StudioLayout";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const NO_SLOTS: Slots = {
  "topBar.tools": null,
  "region.layers": null,
  "region.map": null,
  "section.source": null,
  "section.filter": null,
  "section.export": null,
  "inspector.style": null,
  "inspector.feature": null,
  "activity.console": null,
  "activity.notices": null,
  "activity.problems": null,
  "activity.table": null,
  "activity.jobs": null,
  "attention.top": null,
  "status.residency": null,
  "status.scanLiveness": null,
  "status.scanIncomplete": null,
  "status.sourceWatch": null,
  "status.scale": null,
};

// Each dated line below was observed 2026-12-10 in the working tree over the base commit d05e51dd4809f3932bbbd119a6b2a4f40949359e (this commit did not yet exist).
// 2026-12-10 red first: with StudioLayout.tsx unchanged. Expected: fails at row 182. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 182: expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…'.
// RECORDED MUTATION M-182 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the inspector-empty line of StudioLayout.tsx, alone. Expected: fails at row 182. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 182: expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…'. Reverted after observing.
// RECORDED MUTATION M-183 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the top-bar-toggle label line of StudioLayout.tsx, alone. Expected: fails at row 183. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 183: expected [ …(3) ] to deeply equal [ 'Layers (Ctrl+B)', …(2) ]. Reverted after observing.
// RECORDED MUTATION M-184 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the Layers splitter line of StudioLayout.tsx, alone. Expected: fails at row 184. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 184: expected '[P6 placeholder] Resize Layers' to be 'Resize Layers'. Reverted after observing.
// RECORDED MUTATION M-185 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the attention-strip line of StudioLayout.tsx, alone. Expected: fails at row 185. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 185: expected '[P6 placeholder] Attention' to be 'Attention'. Reverted after observing.
// RECORDED MUTATION M-186 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the Inspector splitter line of StudioLayout.tsx, alone. Expected: fails at row 186. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 186: expected '[P6 placeholder] Resize Inspector' to be 'Resize Inspector'. Reverted after observing.
// RECORDED MUTATION M-187 for "the six approved strings of the frame show without the draft mark": put `[P6 placeholder] ` back on the Activity splitter line of StudioLayout.tsx, alone. Expected: fails at row 187. OBSERVED: FAILED -- "the six approved strings of the frame show without the draft mark": AssertionError: row 187: expected '[P6 placeholder] Resize Activity' to be 'Resize Activity'. Reverted after observing.
it("the six approved strings of the frame show without the draft mark", () => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      <StudioLayout overlays={null} attentionOthers={0} slots={NO_SLOTS} layersRow={null} onZoomToLayer={() => {}} />
    );
  });
  const texts = (selector: string) => Array.from(container.querySelectorAll(selector)).map((e) => e.textContent);
  const label = (selector: string) => container.querySelector(selector)?.getAttribute("aria-label");

  expect(texts(".inspector-empty").length, "row 182").toBeGreaterThan(0);
  for (const text of texts(".inspector-empty")) expect(text, "row 182").toBe("Nothing to show until a dataset is on the map.");
  expect(texts(".top-bar-toggle"), "row 183").toEqual(["Layers (Ctrl+B)", "Inspector (Ctrl+I)", "Activity (Ctrl+J)"]);
  expect(label("#splitter-layers"), "row 184").toBe("Resize Layers");
  expect(label(".attention-strip"), "row 185").toBe("Attention");
  expect(label("#splitter-inspector"), "row 186").toBe("Resize Inspector");
  expect(label("#splitter-activity"), "row 187").toBe("Resize Activity");

  act(() => {
    root.unmount();
  });
  container.remove();
});
