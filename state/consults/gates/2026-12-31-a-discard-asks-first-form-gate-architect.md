VERDICT: PASS WITH NOTES — the form of a Discard that asks first, form gate, architect: the ruling held yes; pairs of questions not settled 1; ways to another record 0; the least change yes; claims wider than their evidence 3; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-2.md (hash not recomputed), against detached @ cdaef906028f8b9d47f29bf31476f4ab2e2227f6. By reading only; nothing was run.

**1. The ruling's item 3.** Every sentence is held.
- Removes nothing: T1. Goes only at the answer: T1, T3.
- Names its entry: T4. Holds the record: T2.
- A second press asks anew: T5.
- The block clear of the pressed control: turn 1's tests and the app run, not T1 to T9.

Of answer 8, two limits are not repeated: turn 2 does not ask over an unchanged file, and a recovered record is not offered again after a normal close. Neither belongs to this piece. For the advisor: two same-worded entries are told apart only by counting; a numbered list would show the numbers.

**2. One block.**
- An open's question stands, a Discard comes: answered no, the Discard asks.
- A Discard's question stands, an open or a start's Recover comes: answered no.
- Discard after Discard: the first no, the second asked anew.
- Turn 2's S6: the question stays.
- A project's Recover drops only its own list's question.

No press or key answers two: answered buttons are off, and focus is on the block. Not settled: an open's question that replaces a standing Discard's question (F5). A question nobody can answer comes only from a build error beside an export (F1).

**3. The record.** It is a parameter of `discard(entry, height)`, so no answer reaches another record.
- Record gone, held by this run, or in use elsewhere: refused, with today's line.
- Recovered elsewhere, changed, then crashed: removed as it then is; only a source comment says so.
- Project replaced or list unmounted: the question goes, nothing is removed, the user reads nothing. Acceptable, since nothing happened.
- Layers closed and opened: same question, same record.

**4. The least change.** Yes. App holds the question, the list holds the record; no state is in two places. The seam is like `confirmOpen` and stays inside docs/02's `frontends`. A question inside the entry would move entries. A button that changes in place would let the second press answer.

**5. ADRs.** ADR-006: approval and the irreversible declaration are met; the audit log is not, today or after (F6). ADR-036's rule that declining clears the record stays true, since the decline is now the answer. No ADR is owed.

**6. What stays open.** Said plainly: buttons still move (2.9, items 1 and 2), and a Recover can be met (item 3). The nodes match the ruling's item 6. The node's closing is right; the end of the version condition is missing (F7).

**7. The order.** Right: seven shared files. If turn 2 is built otherwise, section 8's second and third stops cover it. If turn 2 is dropped, no stop speaks; that goes to the advisor.

**8. The three rules.** Stated, and so: one entry named above its button; only text scrolls; no region changes size.

**9. Posture.**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer: changes nothing.
(c) What the page may call: changes nothing.

**10. What a build could get wrong, worst first.**
1. The third kind goes through the export's code (F1).
2. T6 stays green under its own mutation (F2).
3. The app run reports every row as not shown and still ends without a fail (F10).

## Findings. None blocks.

**F1, correctness; the nearest to blocking.** An export that starts while a Discard's question stands is not in 2.5, and no test has one. In `App.tsx`:
```
if (askRef.current !== null) askRef.current = { ...askRef.current, runs: [...askRef.current.runs, run] };
```
This replaces the object. A handler that compares objects, one reading of 2.2's "each handler holds the question it was drawn for", would then answer nothing. A yes sent through `answerOpenAsk(true)` would cancel the export. It does not block, because 2.2 can be built rightly. Add to 2.5:
```
| a Discard's question | an export begins, or runs on | the question stands and can be answered; neither answer cancels an export or writes `dataset.openDuringExport` |
```
Add T10: ask, report an export, answer Discard; one discard, no cancel. Mutation: the answer goes through `answerOpenAsk`. Compare by the question's number. The export harness is in `App.selection.test.tsx`, outside the table: build it in `App.recover.test.tsx`, or add the file. The ceiling has 15 spare lines; raise it before the commit.

**F2, evidence.** `confirmOpen` answers no when the other open begins, so T6 can pass without `drop`.
OLD
```
`a_projects_discard_question_goes_when_another_project_takes_its_place`
```
NEW
```
`a_projects_discard_question_goes_when_another_project_takes_its_place` (asked while the other project's open runs, after its `confirmOpen`)
```

**F3, wording; not the human's.** Row 3. The 32 presses that met another entry's Recover were aimed at the list's Cancel, not at a Recover.
OLD
```
A press aimed at an entry's Recover can then meet a Discard, which asks before it removes anything and names its entry, or the Recover of another entry.
```
NEW
```
A press aimed at an entry's Recover can then meet a Discard, which asks before it removes anything and names its entry. A press aimed at the list's Cancel as its Recover ends can meet such a Discard, or the Recover of another entry.
```
Clauses: Recover meets Discard, D1 to D3; asks and names, T1 and T4; Cancel meets Discard, A1 at 200; Cancel meets Recover, A1 at 260.

**F4, wording; not the human's.** Section 1. The kernel also clears records unasked, at a project's open and at a normal close.
OLD
```
in the app's window no record is discarded without an answer to a question that names its entry, and the answer discards the record of the press.
```
NEW
```
in the app's window no press on a Discard of a recovery list removes a record without an answer to a question that names its entry, and the answer removes the record of the press; a project's record takes its twins with it, as today.
```
Clauses: T1; T4; T2; twins, `discard_recoverable`.

**F5, wording; not the human's.** Section 2.9, item 4. Turn 2 holds buttons off only after an answered block; a replaced standing one gives live buttons at once. Reachable when a picker returns while the pointer is on the block.
OLD
```
A Discard there asks; an open's question has turn 2's rules.
```
NEW
```
A Discard there asks; an open's question that takes this one's place has live buttons at once, since turn 2 holds them off only after an answered block.
```

**F6, wording; not the human's.** Section 5. docs/09 says "Every action by a user, plugin, or AI agent is attributable and logged." The gap is older than this piece; a plan node could carry it.
OLD
```
The record of the act stays as today: a Console row for the command, and a session log line only when it is refused.
```
NEW
```
The record of the act stays as today, and it is no lasting audit record: a Console row for the command, and a session log line only when it is refused.
```

**F7, wording.** Section 2.9, last line.
OLD
```
`a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list` closes.
```
NEW
```
`a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list` closes, and with it the standing condition on a version that names it (ADV-2026-12-31-15 item 6).
```

**F8, evidence.** No test pins `recovery.discardAsked`. Add to T3 and T5: one row for each answer, none for a replaced or dropped question.

**F9, wording.** The result-log lines of AI2 and AI8 must follow their new steps. The comment on `question` in `StudioLayout.tsx` names only the export's ask and goes stale, while that file is declared unchanged: allow that one comment line, or record it.

**F10, evidence.** Section 6: state that a row with no shown trial supports no claim for that row, and that spots are read anew from the boxes at the build head. Section 2.2: say that `ask` and `drop` keep their identity between renders, or an unmount effect that depends on them drops the question early. Say whether turn 2's own call from Discard, and its test Q13, stay or give way to `ask`.

**Files read.** Whole: the form, ADV-2026-12-31-15, both earlier gate reports, the tester's report, ADV-2026-12-30-21, -36 and -37, bullet 13, the shared-files list; `RecoveryOffer.tsx`, `PanelQuestion.tsx` and their tests, `placeQuestion.ts`, `OpenDuringExportAsk.tsx`, `look.css`, `recover.mjs`, `open-over-changes.mjs`; `consoleLanguage.test.ts`, `surfaceCompleteness.test.ts`; turn 2's form; ADR-006, ADR-036; the human's message of 2026-12-17; docs/01, docs/02, docs/09; the preregistration template. In part: `App.tsx`, `StudioLayout.tsx`, `AdmissionPanel.tsx`, `surfaceRegistry.ts`, `App.recover.test.tsx`, `styles.css`, `formatRefusal.ts`, `recovery.rs`, the walkthrough's Part AI, the limitations, the e2e README, AUTONOMY sections 39 and 40, ADR-037.

**Not established.** Anything in the running app; turn 2's code, which does not exist; the input files' hashes; the texts of ADR-019 and ADR-020, read only as docs/02 and docs/09 state them. (b) rests on the form adding no data-plane code.

REPORT PATH: state/consults/gates/2026-12-31-a-discard-asks-first-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
