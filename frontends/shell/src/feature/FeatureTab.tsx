// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import {
  HOVER_BELOW_RESOLUTION_TEXT,
  HOVER_TOO_MANY_TEXT,
  idLine,
  sessionEndedText,
} from "../canvas/HoverReadoutView";
import type { SessionEndReason } from "../canvas/pick";
import { ATTRIBUTE_PROJECTION_MAX } from "../attributes/projection";
import type { ProjectionSummary } from "../attributes/projection";
import { displayValue } from "../attributes/values";
import type { AttributeRow } from "../attributes/values";
import { actionEntry } from "../layout/actionRegistry";
import type { SelectionCounts, SelectionEndReason, SelectionNotice } from "../workspace/selection";
import type { InspectedFeature, InspectedPick } from "../workspace/workspaceState";

/**
 * The Feature tab (SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md §2.6): the Inspector's third tab, in the slot
 * `inspector.feature`. It shows the inspected feature (the id line from HoverReadoutView's exported `idLine`, the pin,
 * whether it is drawn), the last-click line, the selection summary with its counts, Zoom to selection, Clear selection
 * and the notice.
 *
 * A pure view: it holds no state, makes no call and records nothing. Every value is App's, and so is every handler (the
 * class-C rows are written in App's handlers). **It never renders an element with the class `hover-readout`** (§8 item
 * 15): the readout stays over the map (Amendment 1 A8), and this tab is not a second one.
 *
 * **Attributes (milestone 4 PR A, section 2.2 (f)):** under the inspected feature, every projected column in declared order with its value or the NULL marker (ADR-023
 * entry 79 item (2)), a line naming the columns that are not projected, and the not-held state named. The values are the inspected feature's own `row`, copied at the click.
 *
 * Labels: Feature, Pin, Zoom to selection and Clear selection are the human's (Amendment 1 A11), as are the words
 * `Selected, ignoring filter` (the plan's section 3 label; only that count is shown, A9). The two refusals' texts are
 * HoverReadoutView's own constants. Every string here still marked `[P6 placeholder]` is a P6 placeholder; the twelve unmarked under ADV-2026-12-06-10 item 1 are read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3).
 *
 * `NO_COLUMN_PROJECTED_TEXT`, `NOT_HELD_TEXT`, the line `unprojectedLine` builds and `ENDED_BECAUSE`'s coverage-lost reason: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4).
 */

/** Whether the inspected feature is drawn. Decided by App from a current view box only (Amendment 2 item 2 (c)): with
 * no current box App passes `null` and the tab shows no status and no reason. */
export type InspectedStatus = "drawn" | "outside-view" | "in-view-not-drawn";

/** What the last click was, as the tab's last-click line states it. */
export type LastClick =
  /** A click on a feature. `keptPinned` is the pinned feature a Navigate click left inspected (Amendment 1 A5). */
  | { readonly kind: "feature"; readonly pick: InspectedPick; readonly keptPinned: InspectedPick | null }
  | { readonly kind: "nothing" }
  | { readonly kind: "below-pick-resolution" }
  /** A click on several features: `found` is the number listed (N13 for two or more, N14 for one). */
  | { readonly kind: "several"; readonly found: number }
  | { readonly kind: "too-many" }
  | { readonly kind: "session-ended"; readonly reason: SessionEndReason };

/** The label of the count shown: every selected feature, ignoring the filter (the plan's section 3; Amendment 1 A9). */
const SELECTED_LABEL = "Selected, ignoring filter";

const STATUS_TEXT: Record<InspectedStatus, string> = {
  drawn: "Drawn in the view.",
  "outside-view": "Not drawn: outside the view.",
  "in-view-not-drawn": "Not drawn: in the view.",
};

const NO_COLUMN_PROJECTED_TEXT = "No attribute fields are shown for this dataset.";
const NOT_HELD_TEXT = "This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes.";

/** The line naming what the open leaves out: the columns the kernel does not admit for projection, and the projectable ones over the cap. */
function unprojectedLine(summary: ProjectionSummary): string | null {
  const parts = [
    summary.notProjected.length > 0 ? `Fields not shown in this view: ${summary.notProjected.join(", ")}.` : null,
    summary.leftOut > 0 ? `Additional fields left out: ${summary.leftOut}. The map can show up to ${ATTRIBUTE_PROJECTION_MAX} attribute fields at a time.` : null,
  ].filter((part) => part !== null);
  return parts.length === 0 ? null : parts.join(" ");
}

function attributesSection(row: AttributeRow | "not-held" | null, summary: ProjectionSummary): JSX.Element {
  const unprojected = unprojectedLine(summary);
  return (
    <section className="feature-attributes" aria-label="Attributes">
      {row === "not-held" && <p className="feature-attributes-not-held">{NOT_HELD_TEXT}</p>}
      {row === null && <p className="feature-attributes-none">{NO_COLUMN_PROJECTED_TEXT}</p>}
      {row !== null && row !== "not-held" && (
        <dl className="feature-attributes-list">
          {row.map((cell) => (
            <div className="feature-attribute" key={cell.name}>
              <dt className="feature-attribute-name">{cell.name}</dt>
              <dd className="feature-attribute-value">{displayValue(cell.value)}</dd>
            </div>
          ))}
        </dl>
      )}
      {unprojected !== null && <p className="feature-attributes-unprojected">{unprojected}</p>}
    </section>
  );
}

/** The tab's two sentences for a click on several features, held once: the tab's last-click line and the status bar's answer both read them. */
const SEVERAL_TEXT = "Last click: several features there.";
const MAYBE_SEVERAL_TEXT = "Last click: there may be several features there.";

/** The status bar's answer to the last click while the Feature tab is out of sight, and whether the button that opens the tab stands beside it. */
export interface ClickAnswer {
  readonly text: string;
  readonly more: boolean;
}

/**
 * The words of the status bar's answer to the last click (the click's answer preregistration, section 2.1): the id alone, no coordinate; past tense where a later pin, pan or zoom would change
 * what is true. `null` once the session ended: the typed status says it. `more` is true only where the Feature tab shows what the answer names.
 * Not covered (AUTONOMY section 31): between a batch leaving the map and the next draw, a feature still on the screen can give the sentence for nothing (the comment of `hoverAnswer`, canvas/pickedHere.ts).
 */
export function clickAnswerOf(click: LastClick): ClickAnswer | null {
  switch (click.kind) {
    case "feature": {
      const id = click.pick.id.toString();
      const kept = click.keptPinned;
      if (kept === null || kept.id === click.pick.id) return { text: `Last click: id ${id}.`, more: true };
      return { text: `Last click: id ${id}. Id ${kept.id.toString()} was pinned and stayed inspected.`, more: true };
    }
    case "nothing":
      return { text: "Last click: no drawn feature was found there.", more: false };
    case "several":
      return { text: click.found >= 2 ? SEVERAL_TEXT : MAYBE_SEVERAL_TEXT, more: false };
    case "below-pick-resolution":
      return { text: "Last click: nothing was picked. At that zoom the features the map holds were, on average, too small on the screen. Zooming in helps.", more: false };
    case "too-many":
      return { text: "Last click: too many features or parts were drawn there for the app to list them. Zooming in can help where they lie apart.", more: false };
    case "session-ended":
      return null;
  }
}

function lastClickLine(click: LastClick): JSX.Element {
  switch (click.kind) {
    case "feature":
      return (
        <p className="feature-last-click">
          {click.keptPinned === null
            ? `[P6 placeholder] Last click: ${idLine(click.pick)}.`
            : `[P6 placeholder] Last click: ${idLine(click.pick)}. The pinned feature, id ${click.keptPinned.id.toString()}, stays inspected.`}
        </p>
      );
    case "nothing":
      return <p className="feature-last-click">Last click: no feature there.</p>;
    case "below-pick-resolution":
      return <p className="feature-last-click feature-last-click-below-resolution">{HOVER_BELOW_RESOLUTION_TEXT}</p>;
    case "several":
      return <p className="feature-last-click">{click.found >= 2 ? SEVERAL_TEXT : MAYBE_SEVERAL_TEXT}</p>;
    case "too-many":
      return <p className="feature-last-click feature-last-click-too-many">{HOVER_TOO_MANY_TEXT}</p>;
    case "session-ended":
      return <p className="feature-last-click feature-last-click-session-ended">{sessionEndedText(click.reason)}</p>;
  }
}

const ENDED_BECAUSE: Record<SelectionEndReason, string> = {
  "source-changed": "the source file changed",
  "coverage-lost": "the app could no longer monitor the source file",
  reopened: "a dataset was opened",
};

/** The notice's words: the Feature tab shows them, and so does the status bar item for an ended selection (App). */
export function noticeText(notice: SelectionNotice): string {
  if (notice.kind === "refused") {
    return `The selection holds at most ${notice.refusal.max} features: this one was not added.`;
  }
  const because = ENDED_BECAUSE[notice.reason];
  const dropped = `${notice.dropped} selected ${notice.dropped === 1 ? "feature was" : "features were"} dropped`;
  return `The selection ended: ${dropped}, because ${because}.`;
}

export interface FeatureTabProps {
  inspected: InspectedFeature | null;
  /** What the open projects and leaves out (`attributes/projection.ts`'s `projectionSummary`), fixed for the open. */
  projection: ProjectionSummary;
  pinned: boolean;
  inspectedStatus: InspectedStatus | null;
  lastClick: LastClick | null;
  counts: SelectionCounts;
  notice: SelectionNotice | null;
  onPin: (pinned: boolean) => void;
  onZoomToSelection: () => void;
  onClearSelection: () => void;
}

export function FeatureTab({
  inspected,
  projection,
  pinned,
  inspectedStatus,
  lastClick,
  counts,
  notice,
  onPin,
  onZoomToSelection,
  onClearSelection,
}: FeatureTabProps) {
  const zoom = actionEntry("selection.zoomTo");
  const clear = actionEntry("selection.clear");
  const nothingSelected = counts.selected === 0;
  return (
    <div className="feature-tab">
      <section className="feature-inspected" aria-label="Inspected feature">
        {inspected === null ? (
          <p className="feature-empty">No feature is inspected.</p>
        ) : (
          <>
            <div className="feature-id">{idLine(inspected.pick)}</div>
            <button type="button" className="feature-pin" aria-pressed={pinned} onClick={() => onPin(!pinned)}>
              Pin
            </button>
            {inspectedStatus !== null && <p className="feature-status">{STATUS_TEXT[inspectedStatus]}</p>}
            {attributesSection(inspected.row, projection)}
          </>
        )}
        {lastClick !== null && lastClickLine(lastClick)}
      </section>
      <section className="feature-selection" aria-label="Selection">
        <p className="feature-selected">{`${SELECTED_LABEL}: ${counts.selected}`}</p>
        {counts.outsideView !== null && (
          <p className="feature-outside-view">{`Outside the view: ${counts.outsideView}`}</p>
        )}
        {counts.inViewNotDrawn !== null && (
          <p className="feature-in-view-not-drawn">{`In the view, not drawn: ${counts.inViewNotDrawn}`}</p>
        )}
        {notice !== null && (
          <p className="feature-notice" role="status">
            {noticeText(notice)}
          </p>
        )}
        <div className="feature-actions">
          <button type="button" disabled={nothingSelected} onClick={onZoomToSelection}>
            {zoom.label}
          </button>
          <button type="button" disabled={nothingSelected} onClick={onClearSelection}>
            {clear.label}
          </button>
        </div>
        <p className="feature-scope">{`${zoom.label} acts on: ${zoom.scopeWords}`}</p>
      </section>
    </div>
  );
}
