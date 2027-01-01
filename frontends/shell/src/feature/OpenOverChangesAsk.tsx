// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * Turn 2 of AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md: the question before an open replaces a filter or a style that may
 * not be saved, and the note of a dropped open. App renders both through StudioLayout's `question`, at the question's place in the Layers panel. The
 * strings are S1 to S4 and S6 of section 2.6, under the P6 marking. The text and the choices take the export question's layout classes (`look.css`).
 */

/** `answered`: the block still stands after an answer of the pointer (PanelQuestion): its buttons are off, and the class that means a question stands is gone. */
export function OpenOverChangesAsk({ answered, onKeep, onGo }: { answered: boolean; onKeep: () => void; onGo: () => void }) {
  return (
    <div className={answered ? undefined : "open-over-changes-ask"} role="group" aria-label="[P6 placeholder] Open while changes may not be saved">
      <p className="open-during-export-text" tabIndex={-1}>
        [P6 placeholder] When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If
        the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values
        stay unless what you open sets them. To keep the changes, choose Keep this view and save a project while the file is still open.
      </p>
      <div className="open-during-export-choices">
        <button type="button" className="open-over-changes-keep" aria-disabled={answered || undefined} onClick={answered ? () => {} : onKeep}>
          [P6 placeholder] Keep this view
        </button>
        <button type="button" className="open-over-changes-go" aria-disabled={answered || undefined} onClick={answered ? () => {} : onGo}>
          [P6 placeholder] Open anyway
        </button>
      </div>
    </div>
  );
}

/** S6: an open was dropped because another had not ended. */
export function OpenNotDoneNote() {
  return (
    <div>
      <p className="open-during-export-text open-not-done-note" role="status">
        [P6 placeholder] Not opened: another open had not ended yet.
      </p>
    </div>
  );
}
