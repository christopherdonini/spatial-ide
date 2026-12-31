VERDICT: FAIL — the form of the question before a second Recover, form gate, reviewer: statements untrue 5; cases missing 4; tests buildable 11 of 11; mutations red as named 10 of 11; a click can reach what was not aimed at yes; blocking findings 4; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at main cb4e8621a, form draft 2 (ecb2ae79). The way is sound. The four blocking findings each have words below; taken as written, I see no need for another form gate. All is by reading; nothing was run.

**1. What stands today.** Every fact of section 0 and every "as today" of section 3 is true. I found no admission that skips `handleAdmitted` (one dispatch of `resource.admitted`) and no save that skips the saver's `save` (one caller of `saveProject`). `judge` gives a record with no kept step Discard only.

**2. The change.** It can be built in the seven files.

| Moment | Lines | Enabled | Calls |
|---|---|---|---|
| Press | question under the entry | Keep, Go on, other entries | none |
| Keep | question gone, height kept | all | none |
| Go on | question gone, Cancel below the list | Cancel | `recover_session`, `describe` |
| admitted | entry answered | other entries | the old open closes |
| refused or cancelled | refusal or note below the list | all | none more |
| export running | export question below the list | all, as today | none until answered |
| state ends | question gone | all | none |

Missing: F4.

**3. The second click.**
- **At the press:** the point holds the same Recover, disabled.
- **After Keep and Go on:** the entry's empty area.
- **"Yes" is for one narrow case, by arithmetic from the tester's boxes.**
  - The question can bring the panel's scroll bar. At 200 px each entry was then 21 px taller (pitch 201 against 180), so the pressed entry moves down.
  - With about seven or eight entries that all fitted before (a window about 1600 px high or more), the point meets the previous entry's enabled Discard; with nine or ten, its Recover.
  - Two or three entries at 1366 x 768 do not reach it. B1 cannot show it, since its bar stands from the start.
  - The Cancel line can bring the bar today too. Not blocking; it goes in section 2.6 and the source comment.
- **Go on is never reached unaimed.**
- **After Go on on the last entry** the list leaves, and "Zoom to layer" or a button above can come under the pointer. No Recover or Discard is left there.
- **Focus:** Keep. Enter and Space there send nothing. After Keep or Go on the focused button is gone, focus falls to the page, and both keys reach no button. The form does not say so.

**4. The height.** The form does not say when it is read. A refusal or note stands below the list and does not matter. A narrower panel makes the question taller than a height read earlier. An answered entry takes the height read at Go on's press, which is right. See F5.

**5. The state.** Set and ended at the right moments. React 18 batches `handleAdmitted`'s null and `handleRecovered`'s new object into one render, so the old question leaves. The project's arm returns before the set.
- The set must stand before `handleRecovered`'s later return for a check with no difference. P1 catches it if not.
- No old value is drawn beyond one render.
- Section 2.6's gap can be closed: end the state only if it is still the object held when the save was sent.

**6. The tests.** All can be built.
- P5 is wrong twice (F3). The other "before" colours and mutations are right.
- P4 must pick the project's Recover by index, since the start's list is drawn first.

**7. The run.** Finding the entry by folder order holds (`folder_names` sorts), as do width, window and save. B1 proves the outline width stays, once it waits for the second's filter. No existing step changes; `makeRecord` gains parameters with today's values as defaults.
- **Not said:** A2 leaves two record folders, so "three folders" fails unless B1 and B2 empty the suite's own store first.
- **Not said:** at 200 px a lower entry is outside the window, so the step must scroll before a mouse press.
- **Prediction:** the question is about 370 characters. At the tester's 72 characters in five lines that is about 23 lines, near 480 px, before two wrapped buttons. The whole will not fit at 200 px, so expect the report of ADV-2026-12-30-26 item 4.

**8. Claims, size, stops.** No file is missing and the lines are enough. No bound test name changes.
- Without a test: focus, "without scrolling", the cancelled picker, a withheld mark, later edits, the question moving to another entry.
- A long file name with no break overflows: only `.recovery-entry-text` wraps anywhere. Give the question that class, and no CSS is needed.

**9. The three rules.** Quoted byte for byte, and each says how it is kept. True for all three.

**10. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**11. What a build could get wrong and this form would let through.**
1. Focus on Go on, or a focus that scrolls: no test reads it, and a second Enter would then replace the changes.
2. Go on live while a Discard is under way (F4).
3. A height read once, when the question opens (F5).

**FINDINGS**

**F1. Blocking, wording. The question** (the advisor's words, not the human's). Two clauses are untrue in ordinary use.
- "are on the map": the state outlives later edits, so the user may have cleared or replaced the recovered filter. A refused recovered filter shows as not applied.
- "in their place": a style value the second does not set stays (case C3).

OLD:
```
The changes recovered from {file} are on the map and are not saved in a project. If you go on, this entry's data and changes are put on the map in their place, and the earlier changes are not offered again once the app has been closed.
```
NEW:
```
Changes were recovered from {file}, and no project has been saved since. If you go on, this entry is recovered in their place, except a style value it does not set, which stays unless it is Colour by. The earlier changes are not offered again once the app has been closed.
```
Clause check: set in `handleRecovered`, ended by a save or an admission; `current` there and `admit` keep the style and drop Colour by; `end_session` removes the record. The last sentence stays. The two labels, the group's label and the Console row are true.

**F2. Blocking, wording. Item 76's bullet** (the advisor's words). "Nothing else asks" is untrue while an export runs (`confirmOpen`). "the same way" is untrue for another file: it keeps every style value but Colour by, recovered ones included (item 4).

OLD:
```
Nothing else asks: opening another file or a project takes recovered changes that are not saved off the map the same way, and Recover does so with changes that were made in the session and not recovered.
```
NEW:
```
Nothing else asks about such changes: opening another file or a project also takes recovered changes that are not saved off the map, except that another file keeps the style values other than Colour by, and Recover replaces changes that were made in the session and not recovered without asking.
```
Clause check: `admit`; `handleReopened` applies the project's own style; `handleRecovered`. The other clauses are true.

**F3. Blocking, evidence. P5.**
- **Before the change it is red, not green:** its path needs the Go on button.
- **Its mutation can stay green:** with `current` set to the default style, `styleTransitions` sends only the second's values, and the workspace keeps the first's width through `admit`.

OLD:
```
`handleRecovered` starts from the default style | green |
```
NEW:
```
In `handleRecovered`, the reduce that makes `target` starts from `DEFAULT_STYLE_STATE`, and `current` stays as it is | red, at the missing question |
```

**F4. Blocking, correctness. A call under way.** Discard on another entry stays live while the question stands. During that call today's buttons are all off, but the form does not say so of Go on, so a Recover could start beside it. Add to section 2.2, and one assertion to R3:
```
- While a call of this list is under way, Go on is disabled, as Recover and Discard are. Keep stays enabled.
```

**F5. Not blocking, correctness. The height sentence.** Untrue once the last entry with a button is answered, or when the panel's width changes.

OLD:
```
So no button takes the place of Keep or Go on, and no entry below moves up.
```
NEW:
```
It is read at the press of Keep or Go on, and, for a state that ends, while the question stands. So, at the same panel width and until the last entry with a button is answered, no button takes the place of Keep or Go on, and no entry below moves up.
```

**F6. Not blocking, evidence. Focus.** R1 also asserts that Keep has the focus and that it was asked for with `preventScroll`. Section 2.2 adds that after either choice no button is given the focus. P3 adds the cancelled picker.

**F7. Not blocking, evidence. The run.** Section 6 says that B1 and B2 start from an emptied store and scroll the entry into view before a press.

Cases missing: a call under way; recovered changes edited, or their filter refused, before the second press; Go on on the last entry; focus after a choice.

Statements untrue: two clauses of the question, item 76's sentence, P5's "green", the height sentence.

**Not established:** anything by a run; the scroll-bar case in an app; how long a save takes, so whether section 2.6's window is short on a large file; the claims on pull requests 469, 477 and 493; the lookups of section 0.

**Files read.**
- Whole: the form, ADV-2026-12-30-26, the reviewer's reading, the tester's report (long lines cut), `RecoveryOffer.tsx` and its test, `recover.mjs`, `saveProject.ts`, `OpenDuringExportAsk.tsx`.
- In part, at the named symbols: `App.tsx`, `App.recover.test.tsx`, `AdmissionPanel.tsx`, `workspaceState.ts`, `viewTransitions.ts`, `openProject.ts`, `shownText.ts`, `surfaceRegistry.ts` and its tests, `look.css`, `styles.css`, `regionParts.tsx`, `lib.mjs`, `recovery.rs`, `session_history.rs`.
- In part, by search: docs/09, ADR-006, ADR-019, ADR-020, ADR-036 section 9, ADR-037, AUTONOMY section 40, limitation items 4 and 76, the five earlier rulings, the design message, the recovery list's form.
- Not read: docs/01, the preregistration template, limitation item 43 and the older form of the recovery offer.

The checkout is unchanged; the floor held at start and end.

REPORT PATH: state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it was given, unchanged.*
