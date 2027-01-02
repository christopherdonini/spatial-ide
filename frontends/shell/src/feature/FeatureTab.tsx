// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import {
  HOVER_BELOW_RESOLUTION_TEXT,
  idLine,
  sessionEndedText,
} from "../canvas/HoverReadoutView";
import type { SessionEndReason } from "../canvas/pick";
import { ATTRIBUTE_PROJECTION_MAX } from "../attributes/projection";
import type { ProjectionSummary } from "../attributes/projection";
import { noteOf } from "../attributes/fileName";
import type { FileNames } from "../attributes/fileName";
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
 * The unmarked line for `nothing-not-loaded` is not one of the twelve: its words are the advisor's (ADV-2027-01-01-98 item 1), not the human's, and the human's yes to the change is asked before the merge.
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
  | { readonly kind: "nothing-not-loaded" }
  | { readonly kind: "below-pick-resolution" }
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

function attributesSection(row: AttributeRow | "not-held" | null, summary: ProjectionSummary, fileNames: FileNames | null): JSX.Element {
  const unprojected = unprojectedLine(summary);
  return (
    <section className="feature-attributes" aria-label="Attributes">
      {row === "not-held" && <p className="feature-attributes-not-held">{NOT_HELD_TEXT}</p>}
      {row === null && <p className="feature-attributes-none">{NO_COLUMN_PROJECTED_TEXT}</p>}
      {row !== null && row !== "not-held" && (
        <dl className="feature-attributes-list">
          {row.map((cell) => {
            const note = noteOf(fileNames, cell.name);
            return (
            <div className="feature-attribute" key={cell.name}>
              <dt className="feature-attribute-name">
                {cell.name}
                {note !== null && (
                  <>
                    {" "}
                    <span className="file-name-note">{note}</span>
                  </>
                )}
              </dt>
              <dd className="feature-attribute-value">{displayValue(cell.value)}</dd>
            </div>
            );
          })}
        </dl>
      )}
      {unprojected !== null && <p className="feature-attributes-unprojected">{unprojected}</p>}
    </section>
  );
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
    case "nothing-not-loaded":
      return <p className="feature-last-click">Last click: no drawn feature was found there. The map may not have shown everything at that place.</p>;
    case "below-pick-resolution":
      return <p className="feature-last-click feature-last-click-below-resolution">{HOVER_BELOW_RESOLUTION_TEXT}</p>;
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
  /** The columns of this dataset that are read under another name (`attributes/fileName.ts`); the tab draws the file's own name beside each such field's name. The line on fields not shown does not (the human's sentence). */
  fileNames?: FileNames | null;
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
  fileNames = null,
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
            {attributesSection(inspected.row, projection, fileNames)}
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
