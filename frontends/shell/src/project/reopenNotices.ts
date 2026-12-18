// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * B2 piece 1c, Amendment 54 item 12: the owner's places for a reopen, and the builders that fill their slots. The texts of S9-own, S10, the file's
 * part and the admission's part of `{parts}`, S11, S11-none, S16, S17, S19, S-PANIC, O-18 and W-STYLE are the human's words, typed at the
 * sitting of 2026-12-05 (Part AD) and approved with ADV-2026-12-06-14 item 4, which keeps the space that joins each part to the sentence before it.
 * R-ENG's words are the human's of 2026-12-06 (ADV-2026-12-06-34 item 2), and S-8's are those of ADV-2026-12-11-01 item 3, which the human
 * approved. Each of these is copied by script from the filed source that the form of the strings piece G-AD names for it (`strings-g-ad-part-ad-seventeen-strings`). S12's words
 * are named in its own doc comment, and W-TEXT's in its own. Every other text is the advisor's wording under the human's delegation of 2026-11-13: S8's by the human's
 * approval of ADV-2026-11-21-12, filed at
 * state/directives/2026-11-21-the-humans-message-four-drafts-approved-s8s-words-to-the-advisor-the-ci-change-v0-2-without-the-console-and-mint-window-nodes-the-stop-alarms-check-d.md;
 * R-CODE's for the data's locator as its own doc comment names; and the rest from ADV-2026-11-20-05 item 2, which ADV-2026-11-21-14 item 2 takes
 * as the app's words.
 *
 * - **A builder takes its slot values as given.** None of them is bounded here. The bound on text read from a file (Amendment 54 item 5 (j))
 *   is applied by the caller to `{file_name}`, `{column}`, `basis` and every refusal's message and fields before they reach a builder.
 * - **Which place shows where is the caller's routing**, not this file's (ADV-2026-11-20-05 item 4): `reopenRefusalPlace`, `lineagePlaces`
 *   (Amendment 55's table) and `reopenApply` in `project/openProject.ts`.
 * - **Every export has its product caller** there, or in the panel's question and re-link (`admission/AdmissionPanel.tsx`).
 */

import type { AdmissionChange, LineageRefusal, ObservedChange } from "../skp/types";

/** S8: the question a reopen asks when the machine remembers the project in another folder. */
export const QUESTION_TEXT = "This machine remembers this project in another folder. Is the project in this folder a copy, or the same project? A copy gets a new identity, written to the project file in this folder, and its data links become its own. The same project: this folder is remembered for it, and the question is not asked here again.";
/** S8, the first choice (the answer `copy`). */
export const QUESTION_COPY = "A copy";
/** S8, the second choice (the answer `same`). */
export const QUESTION_SAME = "The same project";
/** S8, the third choice, which ends the run. */
export const QUESTION_CANCEL = "Do not open";

/** S9-own: shown with `skp.project_open_elsewhere` when the refusal's `project` is the identity this window holds. */
export const OPEN_ELSEWHERE_OWN_NOTICE = "This project is already open in this window. It was left unchanged.";
/** S9-other: shown with the same code for any other holder. It promises no time and does not say where the project is open. */
export const OPEN_ELSEWHERE_OTHER_NOTICE = "The project was not opened in this window. Close it where it is open, then try again.";

const CHANGED_FILE = "The project opened with the current data. The data differs from what the project recorded when it was saved.{parts}";
/**
 * S12, after a re-link. Its words are those of ADV-2026-12-14-02 item 2, which the human approved; they are copied by script from that filed draft, which the
 * form of the strings piece `strings-3-and-19-on-main` names. Its first sentence is true for both routes to a re-link: the data file not found where this machine
 * recorded it, and a refusal at the place the project file records (`relinkOffer` in `admission/AdmissionPanel.tsx`). The open is on the file chosen, and its
 * place is recorded when the project is saved. The case a gate gave as not ordinary use: a save that is refused records nothing
 * (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71).
 */
const RELINKED_FILE = "The project opened with the file you chose, and it records that file's place when you save it. That file differs from what the project recorded when it was saved.{parts}";
const FILE_PART = " File differences: {observed}.";
const ADMISSION_PART = " Differences in how the data was opened: {admission}.";

/** The wire's own words of a `check`, as it came. */
export interface CheckWords {
  readonly observed: readonly ObservedChange[];
  readonly admission: readonly AdmissionChange[];
}

/** `{parts}`: the file's part when `observed` is not empty, then the admission's part when `admission` is not empty; each list joined by a comma and a space. */
function partsOf(check: CheckWords): string {
  const file = check.observed.length > 0 ? FILE_PART.replace("{observed}", () => check.observed.join(", ")) : "";
  const admission = check.admission.length > 0 ? ADMISSION_PART.replace("{admission}", () => check.admission.join(", ")) : "";
  return file + admission;
}

/** S10: the data differs from what the project recorded, after a reopen without a re-link. */
export function changedFileNotice(check: CheckWords): string {
  return CHANGED_FILE.replace("{parts}", () => partsOf(check));
}

/** S12: the same, after a re-link. */
export function relinkedFileNotice(check: CheckWords): string {
  return RELINKED_FILE.replace("{parts}", () => partsOf(check));
}

const NOT_FOUND = "The data file was not found at its recorded location on this machine: {file_name}. Choose the data file to reconnect it to the project.";
const NOT_FOUND_NONE = "This machine has no recorded location for the project’s data. Choose the data file to reconnect it to the project.";
/** S11, the choice: opens the file picker for a re-link. */
export const RELINK_CHOICE = "Choose the data file…";

/** S11 (S11-none when `fileName` is `null`): the data file was not found, or no location is recorded for it. */
export function fileNotFoundNotice(fileName: string | null): string {
  return fileName === null ? NOT_FOUND_NONE : NOT_FOUND.replace("{file_name}", () => fileName);
}

/** S16: a history file of this project is not the one the project file records. */
export const LINEAGE_NOT_RECORDED_NOTICE = "A history file was found in the project folder or on this machine. It does not match the history recorded in the project file, so it was not read as this project’s history.";
/** S17: the project file records a history this version does not keep. */
export const LINEAGE_NOT_KEPT_NOTICE = "This version cannot preserve the history recorded in the project file. You cannot save this project in this version.";
const LINEAGE_FILE_REFUSED = "A history file of this project was refused: {reason}.";

/** `{reason}`: the wire's word, followed by `, line ` and the number where the refusal carries a line. */
function reasonOf(refusal: LineageRefusal): string {
  return "line" in refusal && refusal.line !== null ? `${refusal.reason}, line ${refusal.line}` : refusal.reason;
}

/** S17's refused line, for one refused history file. It shows before S17, once for each refused file. */
export function lineageFileRefusedNotice(refusal: LineageRefusal): string {
  return LINEAGE_FILE_REFUSED.replace("{reason}", () => reasonOf(refusal));
}

const VIEW_NOT_APPLIED = "The saved view was not restored because it uses a different coordinate space from the current data. The view was fitted to the data instead.";

/** S19: the saved view was saved in another coordinate space and was not applied. `basis` is shown after it, as given. */
export function viewNotAppliedNotice(basis: string): string {
  return `${VIEW_NOT_APPLIED} ${basis}`;
}

/** S20: shown with `skp.project_known_folders_full`; its fields show as the refusal block shows them. */
export const KNOWN_FOLDERS_FULL_NOTICE = "The project was not opened in this window. The folders this machine remembers for it are unchanged.";
/** S21: shown with `skp.project_machine_record_refused`; its fields show as the refusal block shows them. */
export const MACHINE_RECORD_REFUSED_NOTICE = "The project was not opened in this window. The record was left as it is.";
/** R-ENG: beside every `engine.*` refusal at a reopen but `engine.cancelled`, for a reopen attempt that carries no choice to open the file by row position. An attempt that carries it takes `SET_ASIDE_REFUSAL_NOTICE` (S-8) instead (`admitProject` in `project/openProject.ts`). Its words are the human's of 2026-12-06 (ADV-2026-12-06-34 item 2). Its second sentence says where any statements about the data came from, and not what the refusal names, because a refusal can name a fact of the file, as the refusal of the file's own `id` column does. */
export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window.";
/** S-8 (`text-id-opens-for-the-session-by-row-position`, ADV-2026-11-24-05 item 2 (b)): beside an `engine.*` refusal at a reopen attempt that carried the user's choice to open the file by row position, in place of R-ENG, because that attempt carried a choice made in this window, which S-8's last sentence names. Its words are those of ADV-2026-12-11-01 item 3, which the human approved. Its one product caller is `admitProject` in `project/openProject.ts`. */
export const SET_ASIDE_REFUSAL_NOTICE = "The project was not opened in this window. Any statements about the data came from the project file. You chose in this window to open the file by row position.";
/** R-CODE: beside a reopen refusal that has no line of its own. */
export const REOPEN_REFUSAL_NOTICE = "The project was not opened in this window.";
/** R-CODE, the data's locator: replaces R-CODE for `skp.project_target_unresolvable` when the refusal carries a `locator` field. Its words are the advisor's under the human's delegation of 2026-11-13, approved in ADV-2026-11-22-44 item 3 as RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md section 2 item 5 drafts them, and not the human's. It is also the owner place that `relinkOffer` in `admission/AdmissionPanel.tsx` reads to offer `RELINK_CHOICE` beside the refusal. */
export const REOPEN_LOCATOR_REFUSAL_NOTICE = "The project was not opened in this window. If its data file was moved or renamed, put it back where the project recorded it and open the project again, or choose the file where it is now. The project records the new place when you save it.";
/** S-PANIC: shown with `skp.open_project_panicked`. It promises no free lock. */
export const OPEN_PANICKED_NOTICE = "An application error prevented the project from opening in this window. The application may still be holding the project open until you close it.";

const WORKSPACE_TEXT = "Saved text in {members} contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains.";

/** W-TEXT: saved text holds characters that do not show or that change the direction of text. `members` are one or more of `filter`, `filter clauses` and `style`. Its words are those of ADV-2026-12-14-07 item 2, which the human approved; they are copied by script from that filed draft, which the form of the strings piece `strings-3-and-19-on-main` names. Its second sentence says the text was not changed, which holds whether or not the text reaches the map: `hiddenTextMembers` in `project/openProject.ts` only tests it, `handleReopened` in `App.tsx` gives the saved filter and the clauses' texts to the view as they are and a refused first look commits no filter change, and `readStyleDocument` in `style/document.ts` re-normalises no value of the saved style, whether it applies the style whole, without its Colour by (O-18) or not at all (W-STYLE). */
export function workspaceTextNotice(members: readonly string[]): string {
  return WORKSPACE_TEXT.replace("{members}", () => members.join(", "));
}

const COLOUR_BY_NOT_RESTORED = "Colour by was not restored because the column {column} is no longer available for colouring. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.";

/** O-18: a Colour by was not restored because the data does not offer its column. `column` is shown as given. */
export function colourByNotRestoredNotice(column: string): string {
  return COLOUR_BY_NOT_RESTORED.replace("{column}", () => column);
}

/** W-STYLE (Amendment 57 item 1): the saved style was not applied, because the shell's reader answers with none for it, and the default is shown. It shows no text of the file. */
export const STYLE_NOT_APPLIED_NOTICE = "This version cannot display the saved style. The default style is shown instead. If you save now, the default style will replace the saved style.";
