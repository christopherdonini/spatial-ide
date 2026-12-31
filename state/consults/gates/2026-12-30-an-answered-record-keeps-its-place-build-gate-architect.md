VERDICT: PASS WITH NOTES — the recovery list at a107b9948, architect: beyond the form nothing; the two sentences true in every case no; section 10 true yes, complete no; the case of ADV-2026-12-30-11 item 1 cured yes; the second Recover better; stops met none; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/an-answered-record-keeps-its-place @ a107b9948c73d9f882c6585071b72684f017d7f1. The first "no" is a case outside ordinary use, so by AUTONOMY section 31 it does not block. The second is a gap in the record; the base behaves alike.

**CI.** At my last read, `ci-head.txt` still said that the checks at a107b9948 were running. I rest on no CI result, and the merge check must read their end. The run results below are the worker's reports. I ran nothing.

## 1. Beyond the form: nothing
- **Point 1:** `answer` marks the entry; the render drops both buttons and adds the sentence below the words.
- **Point 2:** `heightOf` reads the `li` in the click handler, before any state changes; it is written back as `minHeight`.
- **Point 3:** `entries.every(answered)` empties the list; the old test on `more` then decides the heading.
- **Point 4:** `answer` runs only on a null refusal, an `applied` or an `admitted` outcome.
- **"What does not change" holds:** `discardEntry`, `admitRecovered`, `runAdmitPath`, the log calls and the `disabled` conditions are untouched, and `onRecovered` still runs first.
- **The suite:** its longer watchdog and changed head are in a file the form names.
- **Size:** 258 of 260 lines, three files (worker's numstat).

## 2. Are the two sentences true?
`list_recoverable` returns at most one record for an opened project (`at_open` gives one or none). That entry is always the last with a button, so **neither sentence is ever shown for a project's record**. Both show only in the start's list, for `unsaved-` records.

**Discarded** (`discard_recoverable`)
- Both files removed: true.
- The folder could not be removed: ignored by the kernel. The changes are gone and an empty folder stays: true.
- A file could not be removed: a refusal, so no sentence.
- **One untrue case.** A save moved the record to the project and the removal of the old history failed; the page was then reloaded. The start's list shows the leftover, and Discard removes that copy alone, while the project's record keeps the same changes. The comment in SKP-V0 section 13.3 names this leftover. It needs a failed file removal, so ordinary use does not reach it.

**Recovered** (`recover_session`, `adopt_new`, then `handleRecovered`)
- On success the data is open, the history is cut to its kept steps, this run holds the record, and the page has applied filter and style.
- The check named a difference: applied all the same, and the strip says what differs. True.
- The filter was not applied to the map: the Filter section says "Recovered, not applied to the map". The two agree. True.
- The changes were made in a reopened project: the record holds only those, and they are applied. True.
- Describe refused after the open: `refused`, so no sentence.
- **Only a part came back:** `judge` offers a start's record whose history has a damaged line in its middle, and the steps after it are dropped and cut off. The reply does not say so. The entry's time is that of the last kept step, so "these changes" read as the entry's own is true. Someone who remembers later steps is not told. It needs a damaged file.

Whole sentences true in those cases too, if the advisor wants them:
- `[P6 placeholder] This kept copy of the changes was discarded.`
- `[P6 placeholder] The changes listed here were recovered.`

I would keep the ruled words and name both cases in the source comment (finding D1).

## 3. ADR-006
Nothing is worse. The new sentence comes after the act, in the past tense, and promises no way back, so docs/01's last derived rule holds. That Discard is irreversible is still unsaid before the press, as today. Row AI2 has one entry, so the human never sees the new sentence there; it needs row AI8 or the sitting.

## 4. An answered line that stays
- **Another file on the map:** the line still says "recovered". It is true as history, but it names a file that may no longer be shown. It does not say that a normal close removes the changes unless they were saved.
- **The second Recover: better.** The unasked road, a double click, is closed (A2; section 10's cases excepted). A chosen second Recover does what it did before. With three or more entries, two lines can then say "recovered" while only the last one's changes are on the map. The node's run should use three records as well as two.

## 5. The two lists
True at HEAD: the project's offer stands below the start's list, and rises when that list goes. Not complete:
- The answered lines now leave together with the last one, so the offer rises by their height too.
- The other direction: when the project's offer is answered and leaves in a panel scrolled to its end, the start's entries come down.
- What can be hit is the Discard of a saved project's changes. It is switched on throughout, since each list has its own `busy`.

## 6. Section 10
- **What a Recover brings above:** true (`admitted &&` before Save project). The Layers row comes in below the list.
- **What leaves above:** true (`identityDeclarationOffer` asks for the panel's dataset to be the one on the map). The refusal inside the offer leaves at the press (`setShown(null)`).
- **Scrolled to its end:** true by the layout (`overflow: auto`).
- **How long a line stays:** true; the start's list is asked for once and is not keyed.
- **The entry's own words:** true (`NOT_FOUND_TEXT`, `UNREADABLE_TEXT`, `LATER_VERSION_TEXT`).

**Cases it does not name** (read in the code, not run; the base has them too):
- **a. The first click is on a control above the list that then leaves.** "Do not open", "A copy" or "The same project" in the reopen question takes the whole card away at once. The list rises, and a second click can meet a Recover or a Discard.
- **b. An open that runs in the panel above ends between two clicks in the list.** Its Cancel and "Opening…" line leave, or the form it was sent from. These buttons stay on meanwhile, since the start's list does not ask about that open.
- **c. The two lists,** as in answer 5. Section 3 names them, section 10 does not.

## 7. The place in the design
Acceptable, also as the lasting shape. The height is read once, from the entry itself, and needs no number that must follow the font, the width or the words. A fixed row would cut long file names, and a style rule cannot know the old height once the buttons are gone. Its one weakness: after the panel is made wider, an answered line keeps its old height and shows some empty space. Hiding the buttons with their space kept would follow the width, but adds the sentence's height to every line. Look at it again only when the list gets a new layout. No decision is broken.

## 8. What else became untrue
No sentence of docs/ or of an ADR (ADR-036 section 9, "declining clears the record", stands). AI1 to AI4, AI6 and AI7 hold, each with one entry. AI5 shows no offer.

The form's three places are right, but **not the only ones**:
- The suite's README needs a correction, not only an addition: it says the app is launched "three times".
- The walkthrough's result log has its own AI8 line with a list of strings.
- `look.css`, the comment above `.save-project`: "Save plus its gap must clear the full height of a wrapped Recover." After Recover of the first entry the next Recover no longer rises, so that reason lapses. Whoever next moves Save project should know it.
- The names of two unit tests still say "drops" and "leaves the list"; the form keeps them on purpose.

## 9. The case of ADV-2026-12-30-11 item 1
**Cured, by the code and the measured boxes; that exact press was not made.**
- At 200 px, 1366 x 768, Save project there before: the first entry's Recover stood at y 375, the second entry's two buttons at 555 and 599. With the change out they moved to 375 and 419. At HEAD they stayed.
- That was measured after Recover (A2). Discard uses the same `answer` and the same height, and admits no file, so nothing above the list changes.
- At 260 px it was measured after Discard itself (A1): 425 and 454 before and after.

## 10. Stops
None met at HEAD. No other file changed. A1 and A2 reach one record; no later button stands higher; the three older steps pass. With the change out, A1 and A2 are red as named, after the helper's repair in a107b9948.

## 11. The human's three rules
- **Which records, and how many:** each button acts on one record, whose words stand directly above it. An answered entry has no button left to ask about.
- **Scrolling changes nothing:** nothing in the list listens to scrolling, and the kept height is set by a press alone.
- **Opening a tool does not move the map:** the list opens no tool. Only Recover changes the map, because it opens that record's data, as before.

## 12. Posture
Posture (a): changes nothing. No network access, grant, credential, socket or logged text of docs/09 is touched.
Posture (b): changes nothing. No ticket, origin or stream is touched; what the data plane admits is as ADR-019 and ADR-020 have it.
Posture (c): changes nothing. The page calls the same three recovery commands with the same requests, and no command is added.

## Findings
None blocks. None of these words is the human's.

**D1, Documentation, must be fixed before the merge** (`RecoveryOffer.tsx`, comments only; stays within 260 lines). "so that no button of another entry comes under the pointer" says more than the piece does. I read it as a purpose, not a guarantee, but section 10 names the exceptions. Replace that bullet with:

`- **An answered entry keeps its place** after a Discard or a Recover that succeeded: its words, at least the height it had at the press, no button, and one of the two sentences, so that the answer itself moves no later entry up. What leaves above the list, or the panel's scroll bar, still can (section 10 of the form AN-ANSWERED-RECORD-KEEPS-ITS-PLACE-IN-THE-RECOVERY-LIST). Once no entry with a button is left, the answered entries leave.`

Clauses: words, height, no button, sentence: the render and `minHeight`. The answer moves none up: the least height, and A1 and A2. What still can: answer 6. The last: `every` in `answer`.

And the comment above `DISCARDED_TEXT` becomes:

`/** An entry after a Discard or a Recover that succeeded. "These changes" are the steps the kernel kept for this entry. Two cases outside ordinary use: a history damaged in its middle gives back the steps before the damage alone; a folder left by a save whose removal of it failed, listed after a reload of the page, is a second copy, and Discard removes that copy alone. */`

Clauses: `judge` with `adopt_new`; the comment in SKP-V0 section 13.3 with `discard_recoverable`.

**D2, Documentation, same commit.** The head says that the other strings are ADV-2026-11-23-39 item 1; the comment on `CANCEL_LABEL` gives another source. The base had this too. Words: `The two sentences of an answered entry are ADV-2026-12-28-19 A item 2, Cancel is ADV-2026-11-28-17 item 3, the others ADV-2026-11-23-39 item 1.`

**D3, Documentation, for the later light batch.**
- Suite README: `launches its own app eight times on that store when every step passes`. Count: three first steps, two records and A1, one record and A2.
- Its steps: `A1` (two records, Layers at 260 px: the first Discard is pressed, and once the page shows the answer the same point is pressed again; the Console has one `discard_recoverable` row and no `recover_session` row, and the second record's folder stands); `A2` (the same on the first Recover, with Layers at 200 px and a file open before; one `recover_session` row and no `discard_recoverable` row).
- Comment under limitation item 76: `recover in RecoveryOffer (marks an entry as recovered, and takes its buttons away, only for an admitted outcome)`.
- The AI8 line of the result log gets the two new strings when row AI8 does.

**D4, Documentation, the form's closing amendment.** Section 10 lacks cases a to c of answer 6. Words: `Three more cases, read in the code and not run, are not held by this piece: a click on a control above the list that then leaves, such as an answer to the reopen question; an open in the panel above that ends between two clicks in the list; and the start's list and a project's offer, when one of the two leaves.`

**Evidence, open and not blocking:** CI at a107b9948, as said at the top.

## To the advisor
1. The two sentences: keep them, with the two cases in the source comment, or take the words of answer 2.
2. A node for cases a and c of answer 6. Ordinary use reaches both, and the second click can remove a record for good. I propose S2 until measured, as for the first fault.
3. A damaged history: the app does not say that later steps were lost. This is older than the piece; a lead.
4. The node on a second Recover: run it with three records too.
5. Row AI8's words, with its line in the result log.

## Files read
- **Whole:** the diff, both worker reports, the form, the four rulings, the custodian's reading, `RecoveryOffer.tsx`, docs/01, docs/09, ADR-006.
- **In part:** `kernel/src/recovery.rs` (to `adopt_bound`); `App.tsx` (admission, reopen, recover, the Layers slot); `AdmissionPanel.tsx`; the shell's `commands.rs` (the three recovery commands); `styles.css`, `look.css`, `StudioLayout.tsx`; ADR-036 (section 9 to the note of 2026-12-10); ADR-019 and ADR-020 (first 90 lines each); SKP-V0 sections 13 and 14; limitation items 76 and 89; walkthrough Part AI; the suite's README section; the three plan nodes, without their long lines.
- **Not read:** the body of `session_history.rs`, `App.recover.test.tsx` beyond a search, the previews of Layers, the logs behind the worker's reports, the commit history.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
