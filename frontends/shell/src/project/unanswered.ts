// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * A reopen over a changed file (A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT, sections 3.5 and 4): which of the filter and the colours the user has not yet
 * set, and what the shell then says and sends. The kernel holds the same two parts for what a save writes (`kernel/src/session_history.rs`, `Unanswered`); this
 * file decides only what the shell shows and sends. The three texts are placeholders.
 */

import type { Filter, StepIntent } from "../skp/types";
import type { FillMatch, StyleState } from "../style/document";
import { styleTransitions } from "../workspace/viewTransitions";
import type { CheckWords } from "./reopenNotices";

/** Below the line about the data, in the strip and in Problems. */
export const UNCONFIRMED_TEXT = "[P6 placeholder] It is not certain that this project's filter, its Colour by, or both were set for this data file. The app cannot tell whether numbers or codes in the file were given out anew. Check on the map that they still stand for the features you meant. If they do not, change or clear them.";
/** Under `UNCONFIRMED_TEXT`. */
export const UNCONFIRMED_BUTTON = "[P6 placeholder] Use what the map shows with this file";
/** In Export, below the sentence on the selection. */
export const UNCONFIRMED_EXPORT_TEXT = "[P6 placeholder] It is not certain that this project's Colour by was set for this data file. Check the colours on the map before you export.";

/** What is not yet set, and the open it is for. */
export interface Unanswered {
  readonly dataset: string;
  readonly filter: boolean;
  readonly colours: boolean;
}

/** What a reopen leaves unanswered: both parts when its check names a difference in the file, and nothing else. */
export function unansweredAtReopen(dataset: string, check: CheckWords): Unanswered | null {
  return check.observed.length === 0 ? null : { dataset, filter: true, colours: true };
}

/** `state` after a step the kernel recorded for `dataset`: a filter step ends the filter's part, a step on the fill colour the colours'. */
export function afterRecorded(state: Unanswered | null, dataset: string, intent: StepIntent): Unanswered | null {
  if (state === null || state.dataset !== dataset) return state;
  if (intent.action === "filter.apply") return { ...state, filter: false };
  return intent.params.property === "fillColor" ? { ...state, colours: false } : state;
}

/** Whether a part of `dataset`'s workspace is unanswered and in force: the kernel's rule at a save. */
export function standing(state: Unanswered | null, dataset: string, filter: Filter | null, fillMatch: FillMatch | null): boolean {
  return state !== null && state.dataset === dataset && ((state.filter && filter !== null) || (state.colours && fillMatch !== null));
}

/** The steps the button sends, for unanswered parts alone: the filter in force, unless it is marked as not applied, then the match in force. */
export function answerSteps(state: Unanswered | null, filter: Filter | null, applied: boolean, style: StyleState): StepIntent[] {
  if (state === null) return [];
  const steps: StepIntent[] = state.filter && filter !== null && applied ? [{ action: "filter.apply", params: { filter } }] : [];
  return state.colours && style.fillMatch !== null ? [...steps, ...styleTransitions({ ...style, fillMatch: null }, style)] : steps;
}
