VERDICT: FAIL — the form of the question before a second Recover, form gate, architect: the place right yes; sentences untrue in a case 4; ways to lose recovered changes left unsaid 3; cases missing 6; blocking findings 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: form draft 2 against main @ cb4e8621a3dbc5304ada554d88645b282486c859. From the code only; nothing was run. All three blocking findings close by the words below in draft 3; I ask for no second form gate.

**1. The place: right.** What stands on the map is the page's workspace. The state only remembers two replies the page itself got, `recover_session` and `save_project`, and decides only whether to ask. The kernel still lists, holds and removes records (docs/01 principle 6; docs/02, frontends row). It is not an authority: any other client's second recover is taken unasked, which the source comment should say. The two can come apart: after a reload (page empty, kernel still holds the record; F4); after a save whose reply was lost (one question too many). After a save with a withheld mark nothing is lost: the file holds it.

**2. The way: right.** Nothing is kept longer, so ADR-036 section 9 and ADR-037 Amendment 1 item 2 stand. What can still be lost:
- another file or project opened; a normal end; changes made and not recovered; a project's save in flight: said (sections 1 and 2.6).
- a reload of the page: unsaid. The run holds the record, the list skips it, a normal end removes it.
- the session of the recovered file ends: unsaid. `Projects::save` then refuses, so nothing can keep the changes.
- a start's Recover pressed while the project's own Recover call is in flight: unsaid. The start's list is not told of that call; its reply sets the state, and the other admission ends it unasked. One round trip, so comment only (AUTONOMY section 31).

**3. Undo.** No way back is promised. Left out: changes made after the first Recover go too (F1). For the advisor, not blocking: "not offered again once the app has been closed" is true, but while the app runs they are not offered either (`held_names`).

**4. The words.**
- Sentence 1 is untrue when the recovered filter was cleared or changed since, when it was refused (the Filter section then says it is not applied to the map), and before the first data is drawn (C8).
- Sentence 2 is untrue in the form's own C3: a style value stays.
- Sentence 3 is untrue once the file's session has ended: the save is refused.
- Withheld mark: true, no question comes. A project's record: true, the save goes to its own folder. A record cut before a damaged step: true, only the kept steps were recovered.
- Item 76, "Nothing else asks": untrue while an export runs (`confirmOpen`).
- The two buttons, the Console row and the label: true.

**5. Begin and end.** Every admission passes `handleAdmitted`; every save passes the saver's `save`. Stands with nothing at stake: a filter set and then cleared, or a save whose reply was lost; one question too many, harmless with F1. Gone while something is: section 2.6, a reload, the crossing of answer 2. A lost data channel does not touch it.

**6. Predictions and stops.** Each red and green in section 4 falls where the form says, by reading. Two remarks: existing unit tests mount `RecoveryOffer` without the new prop, so they stay unchanged only if it is optional; the row in `surfaceRegistry.ts` needs an `owner`, which the form does not give (take that of `dataset.openDuringExport`). Missing stop: the state ended by a save of another dataset (F5). Missing cases: a second click after Go on; the file's session ended; a filter cleared or refused before the press; a save of another dataset resolving; the project's call in flight; a reload.

**7. Limitations.** Item 76's bullet is the right one; its comment becomes untrue and the form gives no text (F6). Items 4, 43 and 89 stay true. No row of walkthrough Part AI has a second Recover.

**8. The three rules.** Quoted right. The second and third are kept. The first is kept for "which"; on "how many" the form is silent and should say that no count is shown.

**9. Posture.**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing; `recover_session` and `save_project` are called today.

**10. What a build could get wrong,** worst first:
1. After Go on the entry shrinks, and a second click meets the next entry's Discard: a record gone for good (F3).
2. Any save that resolves ends the state, whatever its dataset (F5).
3. Go on stays enabled while a Discard on another entry runs; today no Recover can start then. The form should say that both new buttons follow the rule of the entry's own.

**FINDINGS**

**F1. Blocks. Correctness, closed by words.** The question (the advisor's words, not the human's).
```
OLD: The changes recovered from {file} are on the map and are not saved in a project. If you go on, this entry's data and changes are put on the map in their place, and the earlier changes are not offered again once the app has been closed. To keep the earlier changes, save a project once their data is on the map, then recover this entry.
NEW: The changes recovered from {file}, and any made since, are not saved in a project. If you go on, this entry's data and changes are put on the map in their place, except a style value that this entry does not set, which stays unless it is Colour by. The earlier changes are not offered again once the app has been closed. To keep the earlier changes, save a project once their data is on the map, and recover this entry only when the app says that the project was saved.
```
Clause check: the state stands until a save resolves; `handleRecovered` starts from the prior style without `fillMatch`; `end_session`; `SAVED_NOTICE` comes only after a save that resolved. I read the sense as the same; if the custodian does not, it goes to the advisor.

**F2. Blocks. Correctness, closed by words.** Item 76's bullet.
```
OLD: Nothing else asks: opening another file
NEW: Nothing else asks about changes that are not saved: opening another file
```
Clause check: `confirmOpen` asks about a running export alone.

**F3. Blocks. Evidence.** Section 2.2 claims that no button takes the place of Go on; R6 and B1 test Keep alone.
```
OLD: Least height after Keep and after the state ends, with a stand-in for the layout
NEW: Least height after Keep, after the state ends, and after Go on, both in flight and answered, with a stand-in for the layout
```
At the end of B1 step 5 add: click Go on's point again once the answer shows; no new `recover_session` and no `discard_recoverable` row. Section 2.2 should add that the entries leave together once none has a button.

**F4. Does not block. Wording of the form.** Section 1's first "may not" adds: a reload of the page, and a file whose session has ended. Section 2.6 adds the crossing of answer 2. Section 3 adds the six cases.

**F5. Does not block. Evidence.** P2 gains a second mutation: the dataset is not compared. Its step: a save of the open on the map is held, a start's entry is recovered, the save resolves; the next Recover still asks.

**F6. Does not block. Documentation, to fix before the merge.** Item 76's comment, bullet 11, whose ruling becomes ADV-2026-12-30-26 item 3:
```
OLD: (admits the second session's data as any open, with no question about the changes on the map, only confirmOpen's about a running export; keeps
NEW: (asks first while App's recoveredUnsaved is set, which handleRecovered sets and handleAdmitted or a save that resolved for that dataset ends; then admits the second session's data as any open, with confirmOpen's question about a running export; keeps
```
The head comment of `RecoveryOffer.tsx` on Recover needs the same fact. `e2e/README.md` says the suite launches its app three times; B1 and B2 add launches, and the form should name the batch that corrects it.

**F7. Does not block. Evidence.** B1 step 3 will very likely send the piece to the advisor. The tester's report has the second entry's buttons at 555 and 599 px with a file open, Layers at 200 px, in a window 768 px high; a question about four times as long as the entry's text, with two buttons under it, does not fit (my estimate, not measured). The form should predict this, run that step first, and say how the script reaches a button outside the window.

**Not established:** anything by a run; whether B1 step 7's save gets a withheld mark (the state ends either way); what a reload key does in an installed build; the files' hashes.

**Files read.** Whole: the form, the ruling, the reviewer's reading, item 76 as given, `RecoveryOffer.tsx` and its test, `App.recover.test.tsx`, `saveProject.ts`, `recover.mjs`, the tester's report, ADV-2026-12-28-17 and -19, ADV-2026-12-30-11, -18 and -21, the form of the answered entries, docs/01, docs/02, docs/09, ADR-006, the human's design message. In part: `App.tsx`, `AdmissionPanel.tsx`, `workspaceState.ts`, `surfaceRegistry.ts`, `surfaceCompleteness.test.ts`, `look.css`, `lib.mjs`, `e2e/README.md`, `recovery.rs`, `session_history.rs`, `project/mod.rs`, ADR-036, ADR-037, KNOWN-LIMITATIONS, AUTONOMY, the template, the walkthrough. Searched only: the form of the recovery offer (B2-1C step 3). Not read: `styles.css`.

REPORT PATH: state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as it was given, unchanged.*
