// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The question before a Discard of a recovery list (governance/forms/frontends/A-DISCARD-ASKS-FIRST-FULL-PREREGISTRATION.md, sections 2.1, 2.2, 2.4 and 2.7).
 * App owns the one question and renders it through StudioLayout's `question`, at the question's place in the Layers panel; `RecoveryOffer` asks it and says
 * which entry. The strings are Q2, Q3 and Q5 of section 2.7, under the P6 marking; Q4 is the list's own `DISCARD_LABEL`. The text and the choices take the
 * export question's layout classes (`look.css`).
 */

import { DISCARD_LABEL } from "./RecoveryOffer";

/** What the question says of its entry: which entry of which list (`null` for one entry alone at a start), and the entry's own words. */
export interface DiscardWords {
  readonly place: string | null;
  readonly entry: string;
}

/** App's question, as a recovery list sees it. `list` is the list's `projectDataset`. Both functions keep their identity. */
export interface DiscardQuestion {
  /** Puts this question in the place of any standing one, which is answered no. `true` at Discard; `false` at Keep, at Escape, or when it is replaced or dropped. */
  readonly ask: (list: string | null, words: DiscardWords) => Promise<boolean>;
  /** Answers no to a Discard's question of that list. */
  readonly drop: (list: string | null) => void;
}

/** `answered`: the block still stands after an answer of the pointer (PanelQuestion): its buttons are off, and the class that means a question stands is gone. */
export function DiscardAsk({ answered, words, onKeep, onDiscard }: { answered: boolean; words: DiscardWords; onKeep: () => void; onDiscard: () => void }) {
  return (
    <div className={answered ? undefined : "discard-ask"} role="group" aria-label="[P6 placeholder] Question before a Discard">
      <div className="open-during-export-text discard-ask-text" tabIndex={-1}>
        {words.place !== null && <p>{words.place}</p>}
        <p>{words.entry}</p>
        <p>[P6 placeholder] Discard removes the changes that the app keeps on this computer for this entry. The app has no Undo for that.</p>
      </div>
      <div className="open-during-export-choices">
        <button type="button" className="discard-ask-keep" aria-disabled={answered || undefined} onClick={answered ? () => {} : onKeep}>
          [P6 placeholder] Keep
        </button>
        <button type="button" className="discard-ask-go" aria-disabled={answered || undefined} onClick={answered ? () => {} : onDiscard}>
          {DISCARD_LABEL}
        </button>
      </div>
    </div>
  );
}
