VERDICT: FAIL — the form of a Discard that asks first, form gate, reviewer: statements untrue 3; measured presses that still remove a record unasked 0; strings that fail 2 of 6; tests buildable 9 of 9; rules no test holds 1; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read by me, no run: form draft 2 (hash equal) against detached cdaef906028f8b9d47f29bf31476f4ab2e2227f6. The design is right. The one block (F1) is cured by one more string and one more test case.

**1. What stands today.** True, but for three:
- 2.4, "A project's list has at most one entry, with other words." The words are the same for a damaged or later-version record (F1).
- 2.6, "If the list moves while the question stands, the block does not follow." Its height does (F2).
- 2.5, "so it never replaces another question under a pointer that is on the block". A Discard pressed by key does, with the mouse resting on the block. Harmless.

Every plain OLD quote of 2.8 and the three human rules match their sources by script.

**2. The measured presses.** In no case does a record go unasked.

| Case | First press meets | Second press at the point |
|---|---|---|
| D1; D2; D3 at 200 | Discard; the question stands at the roomier end, 8 px clear | the same Discard: first answered no, asked anew |
| D3 at 260; D4 | no Discard | no question from it |
| A1, 200 | b's Discard: asks | asks anew |
| A1, 260 | b's Recover: acts; turn 2 asks, its base being `null` | turn 2's rules |
| A2, A3 | the same entry's Recover | nothing is removed |

By key: the focus is on the block, so a held or second Enter or Space gives no answer.

**3. The answer.** Given once, to its own question. Double click: the answered block's buttons are off. Held key: focus is on the block, and after a key answer the block is gone. Escape: Keep. While the kernel works, `busy` disables that list; the other list can ask for its own record.

**4. Which entry.**
- One file, same minute: only the place differs. The same holds for two not-found records of one file at any time (that text has no time), and for two damaged ones.
- Later version, damaged: a fixed sentence without file or time.
- Two can be read as one across the lists: F1.

**5. Strings.**
- **Q1 fails:** no words for the project's entry (F1). Its number and count are right.
- **Q2 fails on clearness.** It is true: `discard_recoverable` removes history and locations, then the folder. But for an ordinary entry nothing in the block says that changes go. Wording, not blocking:
```
OLD: [P6 placeholder] Discard removes what the app keeps for this entry from this computer. There is no Undo for it.
NEW: [P6 placeholder] Discard removes the changes that the app keeps on this computer for this entry. The app has no Undo for that.
```
Clauses: "changes" are the kept steps, also in a folder a failed save left (comment above `DISCARDED_TEXT`), where the copy alone goes; "on this computer", the recorder's `root`; no Undo, no call restores a record. A project's twins hold only steps that record holds (`is_twin`).
- **Q3, Q4, Q5 pass.** Q4: a refusal is shown.
- **Q6 passes:** the answer sends nothing; `discard_recoverable` is a class A row. The form matches `dataset.openDuringExport`.

**6. Gone, in use, changed.**
- Gone, or held by this run: `unknown`, "These changes can no longer be read."
- In use: `locked`, "in use in another window".
- Cannot be locked or removed: `refused`, the first line again; the table lacks this row.
- Changed: removed as it is.

After a refusal the entry stays with its buttons, as today, also when the record is gone or only its history could be removed.

**7. Tests.** All can be built; by reading, all are red at the base, which the form does not say. Mutations are right, with one condition on T6 (F3). T9 needs no export: turn 2's question serves. **Ruling rule that no test holds:** the question names its entry. The entry's words could be left out with all nine green. Of the form's own rules, none holds the one Console row for an answer, or none for a replaced question.

**8. Evidence.** 20 trials are enough for the claim, and not too many. The run could pass and show nothing if the second press were swallowed (F4), or if the question were an open's: read the group label. The two records can have equal words, so the tester must match the place to the record's folder. `recover.mjs`: as the form says, plus F4. No other suite presses a Discard.

**9. Size, stops, sentences.** With F1, F3 and F4 the ceiling of 520 is short: 560. No file is missing unless F2's cure is taken. Unnamed sentences: F7.

**10. The three rules.** Said for each, and so.

**11. Posture.** (a) docs/09: this piece changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing.

**12. What a build could get wrong.**
1. The question of a project's entry reads like the start's (F1).
2. An export reported while the question stands: `handleExportRunning` replaces the object in `askRef`. Handlers that compare the object, not the id, leave Keep, Escape and Discard dead (F6).
3. A block that grows over the pressed point in a small window (F2).

## Blocking

**F1. Correctness.** `entryOf` returns `UNREADABLE_TEXT` or `LATER_VERSION_TEXT` before it looks at `project`. After a downgrade the start's one entry and the opened project's entry have the same words, and neither shows a place. ADV-2026-12-31-15 item 3 forbids that.
```
OLD: A project's list has at most one entry, with other words.
NEW: A project's list has at most one entry. A damaged or later-version record has the same words in both lists, so the question on a project's entry always begins with Q1b: "[P6 placeholder] The entry of the project that is open:".
```
Clause: App draws that list only while `projectOffer === admitted.dataset`, and the question goes at its unmount. Add to T4: a start's and a project's later-version entry give two different questions, and each question holds its entry's words and Q2. Mutations: Q1b left out; the entry's words left out.

## Must be fixed, not blocking

**F2. Correctness.** `PanelQuestion` observes the panel's size. When a scroll bar comes, it reads the height again from the control's present box. If the list moves down then (D4 at 200 px: 21 px, 104 ms after the open's end) and the text is cut, a block at the top grows towards the pressed point, its buttons first. By estimate the text is not cut at 1366 x 768; the window has no least size. It needs a double click across one request, so I do not block.
```
OLD: If the list moves while the question stands, the block does not follow. A second press can then meet another button of the list: a Discard asks anew, a Recover acts as a Recover. It does not meet an answer.
NEW: If the list moves while the question stands, the block stays at its end, but its height is read again when the panel's inner size changes. A second press can then meet another button of the list: a Discard asks anew, a Recover acts as a Recover. In a window so small that the question's text is cut, a list that moves down as its scroll bar comes can let the block grow over the pressed point.
```
Cure, if the advisor wants it: the height never exceeds the room beside the control's box at the press. One line in `PanelQuestion.tsx` and one test; turn 2 edits both files.

**F3. Evidence, T6.** `confirmOpen` drops a question asked before the open, so the mutation would stay green. Add to T6: "(the press comes while the other project's open is held in flight)". The test "N-1's fix: while another open is in flight" has the harness.

**F4. Evidence, `recover.mjs` and the app run.** Two questions on one entry have the same words in the same element. After the second press, read that `document.activeElement` is the block: the press gives the focus to the list's button, and only a new question takes it back.

**F5. Wording, row 3.** No measured press aimed at a Recover met another entry's Recover; A1 aimed at Cancel. Not the human's wording.
```
OLD: A press aimed at an entry's Recover can then meet a Discard, which asks before it removes anything and names its entry, or the Recover of another entry.
NEW: A press aimed at an entry's Recover can then meet a Discard, which asks before it removes anything and names its entry. A press aimed at the Cancel of a running Recover can meet another entry's Discard or Recover, and one aimed at a Discard can meet the same entry's Recover.
```
Clauses: D1 to D3; A1 at 200 and 260 px; A2 and A3.

**F6. Correctness, 2.2 and 2.5.**
```
OLD: each handler holds the question it was drawn for and does nothing if another one stands.
NEW: each handler holds the id of the question it was drawn for and does nothing if another id stands. An export reported while a Discard's question stands changes nothing of it.
```
Add to 2.2: turn 2's own "no" at a press on Discard (its Q13) stays, and `ask` comes after it. Otherwise the second worker stop is met.

**F7. Documentation.** Sentences not named:
- `e2e/README.md`, the first sentence on `recover.mjs`: "and Discard removes it". Row 13 changes its twin.
- `recover.mjs`, the comment above `stepSecondClick`: a second press only "once the page shows its answer".
- `StudioLayout.tsx`, the comment on `question`: "Consumer: App, with the ask of an open during an export." That file is declared unchanged: add it, or record the comment as stale.
- AI2 names no string for sight; Q2 to Q4 show there.

**F8. Evidence.** Add to T3: Keep and Discard each write one `recovery.discardAsked` row, and a replaced question writes none.

**Not established:** any run; turn 2's code; the block's real height (estimated); the four queries of the reuse index; whether other layouts let an aimed Recover meet another entry's Recover.

**Files read.** In D:/wt-data/dn-form-1231/in: the form, ADV-2026-12-31-15, answer 8 and the reviewer's report from answer 12, the tester's report, ADV-2026-12-30-21, -36, -37, the bullet file, the shared files. In D:/wt/read-ask-cdaef906: whole, `RecoveryOffer.tsx` and test, `PanelQuestion.tsx`, `placeQuestion.ts` and tests, `OpenDuringExportAsk.tsx`, `recover.mjs`, `open-over-changes.mjs`, ADR-006, turn 2's form from 2.1 to its end. In parts: `App.tsx`, `App.recover.test.tsx`, `StudioLayout.tsx`, `look.css`, `styles.css`, `surfaceRegistry.ts`, `AdmissionPanel.tsx`, `formatRefusal.ts`, `recovery.rs`, `session_history.rs`, `KNOWN-LIMITATIONS.md` items 43, 70, 76, Part AI, `e2e/README.md`, AUTONOMY section 40. By search only: docs/01, docs/02, docs/09, ADR-036, the template, the human's message. ADR-019 and ADR-020 were not opened.

REPORT PATH: state/consults/gates/2026-12-31-a-discard-asks-first-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
