VERDICT: FAIL — the form of the answered record that keeps its place, form gate, architect: the place right yes; sentences untrue in a case 0; cases missing 3; records or items that must change 1; blocking findings 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-2.md (no commit; hash not recomputed), against the Layers branch at 761c293f45ee34b9ecea2835e8a1196f92a8f363. The road is right. All three blocking findings are on the form's text and close if fences B1 to B3 are taken; I ask for no second form gate then.

**1. The place.** Yes, `RecoveryOffer`. The list is already the component's own copy, asked for once at mount (`listed`). An answered line is the page's memory of a reply it received, not a claim on the kernel's store. docs/02 ("Clients only — no logic") holds: the kernel still decides what is offered. App.tsx would only gain state it has no use for. The kernel has no answered state and needs none.

**2. ADR-006.** The sentence after Discard is right: it promises no return, and principle 01's rule "Users are never told something is undoable when it isn't" holds. Unsaid: nothing on an ordinary entry, before or after the press, says the removal is for good. That is so today, and walkthrough row AI2 asks the human about it. The form should say it (N1).

**3. The two sentences: both true in every case found.**
- **Discard:** `discard_recoverable` replies only after both files are removed or already absent. A folder that cannot be removed is ignored, but it then holds no history. A record another run holds gives `recoverable_record_locked`; one already gone gives unknown. Both are refusals, so no sentence stands.
- **Recover:** the reply comes after the cut and the push into this run's records. Keeping the record until a save or a normal end does not make "were recovered" untrue. If the map refuses the recovered filter, the Filter section says so on its own line.
- **A project's offer** holds one record at most, so it never shows an answered line. The case where `handleRecovered` drops a project's reply therefore cannot show the sentence.

**4. When the lines leave.** Two records: one line answered, one with buttons. Then none: the list goes.
- An open does not renew the start's list, and a Recover does not end it. If the user never answers the second record, the first line stays until the page ends, also after other files were opened. It stays true, being past tense, but the form does not say this (B3 fence).
- The list is asked for at each load of the page, not once in a run: ADR-037 says F5 and Ctrl+R replace the page (N2).
- With "More unsaved sessions are kept" on the list, today's heading and footer stay after the last answer. The form does not name this (B1).

**5. The case left as it is** is stated exactly. Two others are not named:
- **Recover itself can take something away above the list.** `identityDeclarationOffer` shows "Declare an identity column…" only while the panel's file is on the map. A Recover puts another file there, the block goes, and the list moves up. Opened out, the block is tall enough that the next record's buttons could reach the pointer (read, not measured).
- **A panel scrolled to its end.** `.region-layers` scrolls. If something below the pressed line leaves (a refusal, a project's offer), the content moves down, and a button of an entry above can come under the pointer.

**6. Predictions and stops.** D1 is sound. D2 is untrue in the first case of answer 5. D3 has no test at either width. D4 is untrue when the footer stands. A1 and A2 do not say when the second click falls; made while the buttons are off, it proves nothing. The stops suffice.

**7. Limitations and walkthrough.** No text a user reads must change; AI2, AI4 and AI6 have one entry each and hold. One source comment goes stale: under item 76 of KNOWN-LIMITATIONS, "recover in RecoveryOffer (drops an entry only for an admitted outcome)". It can go with the README batch. No walkthrough row shows the two new sentences; AI8 is the row for such strings, or the sitting list alone, as the advisor chooses.

**8. The three rules.** Each is quoted as the human wrote it, each has its line, and each is so.

**9. Postures.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing; the same three commands, with the same arguments.

**10. What a build could get wrong and this form would let through.**
1. With the footer standing, it removes the heading and footer after the last answer, so the user is no longer told that more sessions are kept; or it keeps the answered lines there for good.
2. A1 and A2 pass because the second click fell on switched-off buttons.
3. The sentence is an inline element and runs on from the entry's words, since no style file may change. U1 looks only for its presence.

**FINDINGS**

**B1. Blocks. Correctness.** The footer case. Section 2, point 3.
OLD
```
3. **The list leaves as it does today once no entry with a button is left** (ADV-2026-12-28-19 A item 1). With one entry the list behaves as today.
```
NEW
```
3. **The answered lines leave once no entry with a button is left** (ADV-2026-12-28-19 A item 1), and the list then stands or goes as it does today: it goes, unless the line on more unsaved sessions is on it, and then the heading and that line stay. With one entry the list behaves as today.
```
D4, OLD
```
It fails if a line or the heading stays.
```
NEW
```
It fails if an answered line stays, if the heading stays with no line on more sessions, or if the heading or that line goes where it stands today.
```
U3 gets a second case: the same list with `more` true; the answered lines are gone, and the heading and footer stand.

**B2. Blocks. Evidence.** A1 and A2 cannot be relied on to show D1 to D3. A recovered record's folder stays on the disk, so A2's disk check proves nothing.
OLD
```
Each click is a mouse press at coordinates read before the first one.
```
NEW
```
Each click is a mouse press at coordinates read before the first one. The second is made only once the list holds one Discard and it is switched on, a state that comes with and without the piece. After it the suite waits a stated time and counts the Console's rows: one `discard_recoverable` and no `recover_session` in A1; one `recover_session` and no `discard_recoverable` in A2. The folder on disk is checked in A1 alone, since a recovered record's folder stays. A1 runs at 200 px and A2 at 260 px, set by the splitter; judged last, no button of the second record stands higher than before the first press. The file opened before A2 shows no "Declare an identity column…".
```

**B3. Blocks. Correctness.** D2 is untrue in a case ordinary use reaches, and section 10 names only what a Recover brings.
D2, OLD
```
a second click at the same point touches no record. It fails as D1 does.
```
NEW
```
a second click at the same point touches no record, unless the Recover took something away above the list (section 10). It fails as D1 does.
```
Section 10, NEW, appended:
```
- **What a Recover takes away above the list.** "Declare an identity column…" stands only while its file is on the map. A Recover puts another file there, the block goes, and the list moves up. Read in the code, not measured.
- **A panel scrolled to its end.** When something below the pressed line leaves, the content moves down, and a button of an entry above can come under the pointer. Read in the code, not measured.
- **How long an answered line stays.** While another entry keeps its buttons, it stays until the page ends, also after other files were opened.
- **The entry's own words stay as they were.** An entry that could only be discarded still says "Discard removes them from this computer." above the new sentence, with no Discard beside it.
```

**N1. Does not block. Wording.** Section 1.
OLD
```
Discard asks nothing first, and nothing brings the record back.
```
NEW
```
Discard asks nothing first, and nothing brings the record back: it is irreversible in ADR-006's sense, and neither the button nor the new sentence says so (walkthrough row AI2 asks the human about it).
```

**N2. Does not block. Wording.** Section 3.
OLD
```
the app asks for the start's list once in a run.
```
NEW
```
the app asks for the start's list once for each load of its page.
```
and, in the same paragraph, "until the app is started again" becomes "until the page is loaded again".

**N3. Does not block. Evidence.** In `RecoveryOffer.test.tsx` the recorded mutation of `an_entry_leaves_the_list_once_recover_succeeds` reads "the entry stays after a Recover that succeeded", which becomes the product's behaviour. The form should say it is restated as "the entry keeps its buttons" and run again. The header of `RecoveryOffer.tsx` gives one ruling as the source of every string; the two new ones need theirs.

**N4. Does not block. For the advisor, outside this piece.** By the code, a second Recover puts the first session's changes off the map with no question. Their record is then held by this run, is not offered again in it, and goes at a normal end unless saved. I found no sentence for this in item 76.

**Not established:** any run; how tall the block of B3 is beside the entries; the identity class of the suite's fixture; whether F5 works in the installed build.

**Files read.** Whole: the form, the ruling, ADV-2026-12-28-17, the custodian's reading, `RecoveryOffer.tsx` and its test, `recover.mjs`, ADR-006, docs/01, the template, the message of 2026-12-17. In part, or by search: `recovery.rs`, `session_history.rs`, `App.tsx`, `App.recover.test.tsx`, `AdmissionPanel.tsx`, `regionParts.tsx`, `FilterPanel.tsx`, `ConsolePanel.tsx`, both style files, `lib.mjs`, CAPTURES.md, KNOWN-LIMITATIONS, the walkthrough, AUTONOMY section 40, docs/02, ADR-036, ADR-037, the recovery offer's form. docs/09 was located, not read; posture (a) rests on the unchanged commands.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
