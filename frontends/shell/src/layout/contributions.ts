// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { ReactNode } from "react";
import { PROBLEMS_LABEL } from "../conditions/conditionsConstants";
import { JOBS_LABEL } from "../jobs/jobs";

/**
 * Registered contributions (SHELL-MIGRATION-MILESTONE-1-PREREGISTRATION.md §2.3 (b), plan seam 7):
 * static typed lists, no loader and no plugin mechanism. `SlotId` is derived from them, so
 * `App.tsx`'s `slots: Record<SlotId, ReactNode>` makes a missing slot a `tsc` error.
 *
 * The labels of REGIONS, INSPECTOR_TABS, LAYER_SECTIONS and ACTIVITY_TABS are the eleven headings the
 * human sighted (question round 66, item 4): Layers, Map, Inspector, Layer, Style, Source, Filter,
 * Export, Activity, Console, Notices. The Table tab's label is a P6 placeholder and not one of them (milestone 4 PR C, section 2.4 (a)).
 */

/** The regions the layout names. The map is a region and has a slot, but no toggle (§2.1: it cannot
 * be closed). */
export const REGIONS = [
  { id: "layers", label: "Layers" },
  { id: "map", label: "Map" },
  { id: "inspector", label: "Inspector" },
  { id: "activity", label: "Activity" },
] as const;

/** The Feature tab is the third (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md §2.6; its label is approved, Amendment 1 A11). */
export const INSPECTOR_TABS = [
  { id: "layer", label: "Layer" },
  { id: "style", label: "Style" },
  { id: "feature", label: "Feature" },
] as const;

/** `headingOwner: "layout"` sections get a layout-owned heading button with `aria-expanded`;
 * `"panel"` is Export, whose heading is `PublishPanel`'s own disclosure (§2.1). */
export const LAYER_SECTIONS = [
  { id: "source", label: "Source", headingOwner: "layout" },
  { id: "filter", label: "Filter", headingOwner: "layout" },
  { id: "export", label: "Export", headingOwner: "panel" },
] as const;

export const ACTIVITY_TABS = [
  { id: "console", label: "Console" },
  { id: "notices", label: "Notices" },
  { id: "table", label: "[P6 placeholder] Table" },
  { id: "problems", label: PROBLEMS_LABEL },
  { id: "jobs", label: JOBS_LABEL },
] as const;

/** The strip has one place, the top condition (milestone 5 section 2.3); the conditions below it are rows of the Problems tab. */
export const ATTENTION_ITEMS = [{ id: "top" }] as const;

/** In §2.5 order. */
export const STATUS_ITEMS = [
  { id: "residency" },
  { id: "scanLiveness" },
  { id: "scanIncomplete" },
  { id: "sourceWatch" },
  { id: "selectionEnded" },
  { id: "scale" },
] as const;

export type RegionId = (typeof REGIONS)[number]["id"];
export type InspectorTabId = (typeof INSPECTOR_TABS)[number]["id"];
export type LayerSectionId = (typeof LAYER_SECTIONS)[number]["id"];
/** The sections whose heading the layout owns: exactly the keys of `LayoutState["sections"]`. */
export type LayoutOwnedSectionId = Extract<(typeof LAYER_SECTIONS)[number], { headingOwner: "layout" }>["id"];
export type ActivityTabId = (typeof ACTIVITY_TABS)[number]["id"];
export type AttentionItemId = (typeof ATTENTION_ITEMS)[number]["id"];
export type StatusItemId = (typeof STATUS_ITEMS)[number]["id"];

/** Every place the layout accepts content from `App.tsx`. The Layers and Map regions take one node
 * each; the Inspector's Layer tab takes one per section and each of its other tabs one; the Activity
 * region one per tab; the attention strip and the status bar one per item; the top bar's tools slot
 * one (the tool switch, milestone 2 §2.2). */
export type SlotId =
  | "topBar.tools"
  | `region.${Exclude<RegionId, "inspector" | "activity">}`
  | `section.${LayerSectionId}`
  | `inspector.${Exclude<InspectorTabId, "layer">}`
  | `activity.${ActivityTabId}`
  | `attention.${AttentionItemId}`
  | `status.${StatusItemId}`;

/** The one slot a caller may leave out: a layout with no selection has no end-of-selection notice to show
 * (`status.selectionEnded`, milestone 2 section 2.3). Every other slot is required, so a missing one is still a tsc error. */
type OptionalSlotId = "status.selectionEnded";

export type Slots = Record<Exclude<SlotId, OptionalSlotId>, ReactNode> & Partial<Record<OptionalSlotId, ReactNode>>;

/** The Inspector tabs whose panel is one slot: every tab but Layer, whose panel holds the sections. */
export const INSPECTOR_SLOT_TABS = INSPECTOR_TABS.filter(
  (tab): tab is Exclude<(typeof INSPECTOR_TABS)[number], { readonly id: "layer" }> => tab.id !== "layer"
);

/** The slots the Inspector draws from: empty exactly when none has content (the empty-Inspector text). */
export const INSPECTOR_SLOT_IDS: readonly SlotId[] = [
  ...LAYER_SECTIONS.map((section) => `section.${section.id}` as const),
  ...INSPECTOR_SLOT_TABS.map((tab) => `inspector.${tab.id}` as const),
];

/** The attention items' slot ids, in order -- the strip is empty exactly when none has content. */
export const ATTENTION_SLOT_IDS: readonly SlotId[] = ATTENTION_ITEMS.map((item) => `attention.${item.id}` as const);
