VERDICT: FAIL — the form of the answered record that keeps its place, form gate, reviewer: statements untrue 1; cases missing 3; tests buildable 7 of 7; mutations red as named 5 of 7; a later button can still come under the pointer yes; sentences untrue in a case 0; blocking findings 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

form-2.md (sha256 9ac8f79b…, checked) against 761c293f45ee34b9ecea2835e8a1196f92a8f363. All by reading. The road holds; the fences below close the three blocking findings.

**1. What stands today.** Section 1 is true (`discard`, `drop`; kernel `discard_recoverable`, which keeps no copy). The table is true but short.
- AI1 and AI4 ("The heading and the entry are gone") and AI3 (d) also speak of the offer leaving. Each has one entry, so each holds.
- `e2e/README.md`, recovery section: holds. `App.recover.test.tsx`: no test has two entries; holds. KNOWN-LIMITATIONS 43, 70, 76 and 89: hold.
- "once in a run" is true of one page; a reload would ask again.

**2. The change.** It can be built in `RecoveryOffer.tsx` alone.

| Case | Lines | Buttons | Sentence |
|---|---|---|---|
| Discard succeeds | all | gone from the answered one | discarded |
| Discard refused | all | all | none; refusal below |
| Discard never answers | all | all, switched off (`busy` stays) | none |
| Recover succeeds | all | gone from the answered one | recovered |
| Recover refused, or data gone at the press | all | all | none; refusal below |
| Recover cancelled | all | all | none; the note "Open cancelled" |
| Data already gone at the listing | all | Discard only | — |

Missing from the form: a cancelled Recover; a call never answered; the list with `more` true (today the heading and footer stay after the last entry).

**3. The place.** The least height holds against the entry's own wrapping, a taller sentence, and refusals or notes, which stand below the list. A width change after the press re-wraps everything, but the pointer has then moved. A later button can still rise:
- **The identity offer leaves.** `identityDeclarationOffer` stands above the list while the open file has no identity column. A Recover changes `datasetOnMap`, so the offer goes and the list rises by its height. Closed, it is about 42 px by the style rules: too little. Opened, it holds a paragraph and a form and may be enough.
- **The scroll bar goes.** Each press runs `setShown(null)`. If a refusal block leaves and the panel stops overflowing, the text above re-wraps wider. CAPTURES.md shows the effect at the base at 200 px (client width 185, then 200; Recover 64 px higher).
- **Two lists:** ruled, left.

An earlier entry's buttons can also come down when Save project appears (37 px). By the measured boxes they stay clear of the pressed place, by the height of the entry's text less about 21 px.

**4. The second click.** During the call: nothing, every button is off. One exception: while an export runs, `confirmOpen` waits before any state is set, so a second click on the same Recover asks the question again and drops the first; no other record is reached. After the answer, today: the next record's button. With the piece: the answered line's empty place. Focus: no code moves it when the button leaves, so Enter or Space reaches no record. Tab first would; not run.

**5. The two sentences.** Neither is untrue in a case.
- Discarded: the kernel answers after both files are gone.
- Recovered: the kernel keeps the record as this run's own; a normal close removes it, saved or not, as for any session. A refused filter reads "Recovered, not applied to the map", which agrees. After a second Recover the first sentence is still true as past tense, though those changes have left the map.
- A dropped reply for a project's record (item 89) shows no sentence, since that offer has left.

**6. The tests.** U1 to U5 can be built and are red as named; U5's stand-in must answer by whether the buttons are there. A1 and A2 can be built: one run that opens the file twice with a change each time, then a kill, leaves two records, listed in folder-name order. A2 can have Save project there through `openPath`; `filter-zoned.parquet` has an `id` column, so no identity offer disturbs it. A1 does prove that the folder is still on disk.
- **A1 as written can be green with the piece taken out:** two clicks without a wait put the second on a switched-off button.
- **A2's folder check cannot turn red:** a Recover keeps the folder. Only its buttons check can.

**7. Claims, size, stops.** D1 and D2 speak of calls to the kernel, but no test counts calls. D3 names two widths and no test sets one. No code file is missing. With the fences I expect about 245 lines: recover.mjs 110, unit test 100, inside 260. Two stops are missing (F5).

**8. The three rules.** All three quotations match the human's message byte for byte. The form says how each is kept, and it is so.

**9. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**10. What a build could get wrong**
1. A refused or cancelled Recover is marked "recovered" and loses its buttons; U1 to U5 stay green.
2. The suite clicks twice too fast and proves nothing.
3. The height is read with `offsetHeight`, which rounds; the next entry can rise by a fraction of a pixel. Use `getBoundingClientRect`.

## Findings

**F1. Blocks. Evidence.** A1 and A2 (answers 6 and 7).
OLD
```
| A1, the app: two records in one store; two real clicks at one point on the first Discard; the second record's folder is still on disk and its buttons stand | the change of the piece taken out |
| A2, the app: the same on the first Recover, with Save project in the panel before the press | the same |
```
NEW
```
| A1, the app, Layers at 260 px: two records in one store; a real click on the first Discard; once the page shows its answer (one Discard is left and it is switched on), a second real click at the same point; then, with no call under way, the Console has one `discard_recoverable` row and no `recover_session` row, the second record's folder is on disk, its buttons stand, and none of them stands higher than before the first click | the change of the piece taken out: a second `discard_recoverable` row |
| A2, the app, Layers at 200 px: the same on the first Recover, with Save project in the panel before the press; the Console has one `recover_session` row and no `discard_recoverable` row (a Recover keeps the folder, so the folder proves nothing here) | the change of the piece taken out: a second `recover_session` row |
```

**F2. Blocks. Correctness (a guarantee wider than the code).** Section 2 item 2.
OLD
```
So the entries below it can move down, away from the pointer, and never up under it.
```
NEW
```
So the answer itself moves no entry below it up. What leaves above the list, and the panel's scroll bar, still can (section 10).
```
D3. OLD
```
unless something above the list has left or the case
```
NEW
```
unless something above the list has left, the panel's scroll bar has come or gone, or the case
```
Section 10, added at its end. NEW
```
- **What leaves above the list.** While the open file has no identity column, the offer to declare one stands above the list. A Recover opens another file, that offer leaves, and the whole list moves up by its height. When that offer was opened, a later entry's button may come to the pressed place. The list can also move up when a refusal leaves and the panel no longer needs its scroll bar. Both are read in the code, not run, and this piece does not hold them.
```

**F3. Blocks. Evidence.** Point 4 speaks of Recover, and no test has a refused or cancelled one.
OLD
```
4. A refused Discard or Recover changes nothing: the entry keeps its buttons, and the refusal stands where it stands today.
```
NEW
```
4. A refused Discard, a refused Recover and a cancelled Recover change nothing: the entry keeps its buttons, and the refusal or the note stands where it stands today. A call that is never answered leaves the list switched off, as today. Where more records are kept than are shown, the heading and the footer stay after the last answer, as today, and the answered lines leave.
```
OLD
```
| U3, unit: when the last entry with a button is answered, the offer is gone | the condition of point 3 counts every entry |
| U4, unit: a refused Discard leaves both buttons and no sentence | the entry is marked before the reply is read |
```
NEW
```
| U3, unit: when the last entry with a button is answered, the offer is gone; with `more` true the heading and the footer stay and no answered line does | the condition of point 3 counts every entry |
| U4, unit: a refused Discard, a refused Recover and a cancelled Recover each leave both buttons and no sentence | the entry is marked whatever the reply is |
```

**F4. Does not block. Evidence.** I found no duration of a call in the Console's code.
OLD
```
The suite then says how long the kernel took to answer the first Discard, as a fact and not against a target.
```
NEW
```
The suite then says how long it was from the first click to the answer on the page, the shell's own time included, as a fact and not against a target.
```

**F5. Does not block. Wording.** Section 7, added. NEW
```
- With the change taken out, A1 or A2 stays green: stop, the test proves nothing.
- A button of a later entry stands higher after an answer in A1 or A2: stop.
```

**F6. Does not block. Wording.** After the piece the recorded mutation above `an_entry_leaves_the_list_once_recover_succeeds` ("Expected failure: both entries stand.") describes the correct state.
OLD
```
| test `an_entry_leaves_the_list_once_recover_succeeds` | the same for Recover | the same |
```
NEW
```
| test `an_entry_leaves_the_list_once_recover_succeeds` | the same for Recover | the same; its recorded mutation is written again: the entry keeps its buttons |
```

**F7. Does not block. Wording.** Add AI1, AI3 (d) and AI4 to the table. No walkthrough row has two entries, and AI8, for strings that no row shows, will lack the two sentences: put them in the later light batch. Section 10's 1 px and 16 px were measured without this piece; say so.

**Not established:** whether a double click outruns the kernel; the opened identity offer's height, and whether the browser's scroll anchoring absorbs it; focus in the running app.

**Files read:** the form; adv-28-19.md; ADV-2026-12-28-17 part B; the custodian's reading; CAPTURES.md (parts); RecoveryOffer.tsx and its test, recover.mjs, whole; parts of App.tsx, App.recover.test.tsx, AdmissionPanel.tsx, StudioLayout.tsx, bootstrap.tsx, look.css, styles.css, lib.mjs, e2e/README.md, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md, recovery.rs, session_history.rs (search only), the fixture generator; ADR-006 (first part); searches of ADR-036, ADR-037, ADR-019, ADR-020, docs/01, 02 and 09; AUTONOMY section 40; the template (first part); the human's message of 2026-12-17; the recovery form's test names.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
