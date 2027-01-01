VERDICT: FAIL - the design holds and needs no change, but row 18 claims that a save keeps the earlier facts on a path where it does not (F1, a 25th case); the words below repair it. Read: the uncommitted draft form, against `main` @ 0832f1d21.

REPORT PATH: state/consults/gates/2026-12-31-a-save-keeps-the-earlier-facts-of-a-changed-file-form-gate-architect.md

F1 is the only blocking finding, and it is a sentence, not code. None of the replaced sentences is the human's wording. Under `governance/AUTONOMY.md` §31 the words can be applied without a re-gate. The amendment in section 7 is different: the human alone answers that text. Everything here was read, nothing was run.

## The 14 answers

**1. Lost without the user's word on a path not named as open?** Yes, on one path: F1. Rows 1 to 17 and 19 to 23 are right as I read the code. Row 24 has a reverse order (F2).
- Recover: never calls `record_step`, so it ends no part. But it can bring a part the project file never held (F1).
- A second open in the same run: gets a new handle and a new `Open`, set from the file. Sound.
- Undo: I found no undo of these steps in the shell. Reset sends a `fillColor` step only when it changes the fill, and that is a user's act.
- A card off, then on: switching it off is a filter step, so it answers for the whole filter (F4).

**2. Asked for ever, or left with the line and no way?** Not for ever.
- After an answer and a save, the comparison in `engine/src/descriptor.rs` (`differing_components`) finds two absent time stamps equal, and it reports no footer hash that was not taken. So a file without them does not bring the line back.
- Button absent because the filter is not applied: Clear or a changed filter ends it, but L1 does not say so (F3).
- History that cannot be written: every answer is refused and the record notice says so. The form names it. Clearing the filter and ending Colour by still ends the line, since nothing doubtful is then in force.
- Style not shown: no match in the shell, no line for it, and none is saved. Sound.
- The line cannot be dismissed by accident: `reopen-notice` ends only at the next open (`conditions/conditions.ts`).

**3. Does a recorded step mean the user looked?** It means the user acted. The shell sends none of the two kinds by itself after a reopen.
- `stepQueue.enqueue` in `App.tsx` has two call places: `commitFilterChange` and `handleStyleCommit`. Their callers are Apply, Clear, the cards and bar, and the controls of `style/StylePanel.tsx`. Two hooks for development builds also reach the first.
- `handleReopened`, `handleRecovered` and the Colour by refill record nothing.
- Choosing the same Colour by with the same cases sends no step (`styleTransitions` in `workspace/viewTransitions.ts`), so L1 stays. The button is then the way.

**4. A save beside the step.** Row 24 is right for the order it names.
- Lock order: true as written. `save` holds `saved` and then takes the recorder's state, as it does today for `dataset_uri`. `record_step` takes the state alone. I found nothing that takes them in the other order, so no deadlock.
- One order writes current facts with an unanswered filter in the file: F2. It lies inside one request round trip.

**5. Can `earlier_kept` and `standing` disagree?** Yes, in three ways, none of which loses the trace.
- Case 22, when the user then sets a Colour by whose step is refused: the kernel keeps the facts and L1 does not stand. The record notice does, and the next open asks.
- A step written whose reply is lost: L1 stands and the save writes current facts. The user did answer.
- F2, during the round trip.

**6. Who reads `observed`?** One product reader: `DatasetRef::check`, called in `open_project`. `save` and the check for the same project or a copy read the file for identity and lineage only. Recover checks its own record's header, not the project file. A re-link goes through the same check. I found no reader in export, publish or the command line. No reader takes it for the state at the save.

**7. The words.**
- L1, first sentence: true, with the exceptions the form lists. "Or both" is needed, because the file cannot say which part was answered.
- L1, second sentence: true. It says what the app does not know.
- L1, third sentence: cannot be done for a filter that is not on the map, and it names no way when the answer is no (F3).
- Button: true. A filter that is not applied is neither shown nor sent.
- L2: true, and it blocks nothing.
- Item 132: true except for Recover and the off card (F1, F4).
- Together, with F3, they tell the user what to do and what is not known.

**8. The ADR-036 amendment.** True to section 3 and whole. Item 2's last clause is slightly too wide (F10). It rightly makes an exception to §5's definition of `observed`. I found no other sentence of ADR-036, `docs/` or the protocol made untrue beyond those the form edits. The ADR's Status line does not change, so its row in `docs/README.md` needs no edit. The human alone answers this text.

**9. No member, literal unchanged.** Right. The shape is the same and an older version reads the file. SKP-V0 already has a dated note for a change of behaviour with no literal change, about a reopened project's first steps. The amendment and the note are the correct place for the changed meaning.

**10. Both answers of the human.** Both hold without a second gate. "No" is section 3 as written. "Yes" needs `ConditionView` to be told to leave out S10's text, the exported builder and A1's changed expectation, all within the 21 files. Their question should show one more effect of "no" (F7).

**11. Tests.** Each mutation reaches what its test asserts.
- What a build could still get wrong: writing old locators beside the old facts after a re-link (F9).
- No test of today must change. E-CHANGED looks for a part of the notice's text, so L1 inside the same element does not break it.
- E-KEPT with a time stamp alone is enough. The check compares facts and never values, and K1 uses really different values.

**12. Neighbours, order, ceilings, stops.** Neighbours and order are right. Ceilings are sound: 312 and 587 lines make 899. The test count is wrong (F8). The class C table of `console/surfaceRegistry.ts` needs no row, because the press shows as `record_step`. No stop is missing and none is needless. Two sentences of section 6 need repair (F5, F6).

**13. The human's three rules of 2026-12-17.** Kept. The button names what it uses and gives no count, because none is known. It holds no value that scrolling could change. A press sends no map request.

**14. Posture.**
- (a) docs/09: changes nothing in kind; a shared project file may carry the size, time stamp and footer hash of an earlier file instead of the current one.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

## Findings

**F1. BLOCKS. Correctness: Recover can bring a part that the project file never held.**
Path: save a project with no filter; set a filter over the old file; the app crashes; the file is replaced; open the project. S10 stands, and `earlier` is `None` because the file holds no part. Recover brings the filter. `adopt_bound` in `kernel/src/recovery.rs` compares identities and not file facts, and it replies with no check. The first save writes current facts, and the next open is silent. That is the form's own fault, on a path that row 18 calls "kept". Mending it belongs to piece 2; this form must name it as open.

OLD:
```
| 18 | Recover of the project's own record | current | L1 stays; recovered steps are no answer; kept | `recovery.rs` never calls `record_step` |
```
NEW:
```
| 18 | Recover of the project's own record | current | where the file held that part: L1 stays; recovered steps are no answer; kept. A filter or a match that the file did not hold and Recover brings: S10 or S12 alone, and the first save writes current, **the same until piece 2** | `recovery.rs` never calls `record_step`; `open_project` sets `earlier` from the file alone |
```
OLD:
```
What remains is cases 19, 20 and 23, and a project that was already saved over the new file by an earlier version.
```
NEW:
```
What remains is cases 19, 20 and 23, the second half of case 18, and a project that was already saved over the new file by an earlier version.
```
OLD:
```
| 17, 18, 24 | the next press ends it | nothing is written, or it is kept | by reading |
| 19, 20, 23 | never asked | **open**, named in item 132 | none |
```
NEW:
```
| 17, 18 where the file held the part, 24 | the next press ends it | nothing is written, or it is kept; for 24 see its row | by reading |
| 18 where it did not, 19, 20, 23 | never asked | **open**, named in item 132 | none |
```
Item 132, with F4's change in the same sentence:

OLD:
```
for a filter card that is off when nothing else is saved, for changes that Recover brings back when the app starts, or when
```
NEW:
```
for a filter card that is off, for a filter or a Colour by that only Recover brought back, or when
```
Clause check: off cards are not in `workspace.filter`, which is all `earlier` reads. "Only Recover" covers a Recover at a start and the path above. Where the file held a part of the same kind, the line does come.

**F2. Does not block (§31, timing inside one round trip). Correctness: row 24 names one order of two.**
Save is sent with the saved filter in its workspace. Clear is pressed, and its step is recorded before the save asks `earlier_kept`. The file then holds the unanswered filter with current facts, and the next open is silent.

OLD:
```
| 24 | Save pressed before the answer's step has replied | current | may be kept; then L1 comes once more. AUTONOMY section 31, no test | `record_step` |
```
NEW:
```
| 24 | Save and an answer's step under way together | current | Save first: may be kept, and L1 comes once more. A Clear or a change whose step is recorded while a save sent just before it is still under way: that save can write the old filter or match with current facts, and the next open is silent unless the project is saved again. Both lie inside one request round trip: AUTONOMY section 31, no test | `record_step`, `earlier_kept` |
```
The source comment of `earlier_kept` should name it too.

**F3. Does not block. Wording: L1 names no way when the answer is no, or when there is no button.**

OLD:
```
Check on the map that they still stand for the features you meant.
```
NEW:
```
Check on the map that they still stand for the features you meant. If they do not, change or clear them.
```
Clause check: Apply, Clear, a card, a new Colour by and One colour each send a step that ends its part. If the step is refused, the record notice says so.

**F4. Does not block. Correctness: what one filter step answers for is not said.**
A step from any card carries the whole filter. Adding an unrelated card therefore answers for the old one. Switching a card off is also an answer, and after a save that card can be switched on later with no line. The page rules this acceptable; the form must say it.

OLD:
```
L1 therefore says "or both".
```
NEW:
```
L1 therefore says "or both".

**All cards are one filter.** Any step from a card, the bar, Apply or Clear answers for the whole filter, also when it adds an unrelated card or switches one off. A card that is off is never asked about, also when it is switched on later.
```

**F5. Does not block. Evidence: section 6 on a crash after a press is not what the code does.**
Unless this run held the project's record, the press lies in a record of the open. That record is offered at the next start, where Recover opens the data file and not the project (item 76 of `KNOWN-LIMITATIONS.md`).

OLD:
```
A crash after a press and before a save makes the next open offer to recover a step that changes nothing; that offer is harmless.
```
NEW:
```
After a crash between a press and a save, the step is offered back: at the project's next open when this run held the project's record, and otherwise at the next start as changes in no project, where Recover opens the data file and not the project (`KNOWN-LIMITATIONS.md` item 76). Either way the project file still holds the earlier facts, so its next open asks again.
```

**F6. Does not block. Correctness: a press closes a standing Recover offer.**
With a crashed run's project record on disk, L1 and the Recover offer stand together. A press records a step, so Recover is then refused for this open and offered again at the next one. Any edit does the same today, but this press looks as if it changes nothing.

OLD:
```
**The saved-here mark:** `differs` compares filter and style only.
```
NEW:
```
**The project's Recover offer:** a press is a change, so Recover is refused after it and offered again at the next open, as after any edit (`KNOWN-LIMITATIONS.md` item 76). The operator's row says to answer that offer first.

**The saved-here mark:** `differs` compares filter and style only.
```

**F7. Does not block. Evidence for the human: one effect of "no" is missing from their question.**

OLD:
```
If not, it stays where it is, with L1 beside it.
```
NEW:
```
If not, it stays where it is, with L1 beside it. It then also stands at an open after a save made without an answer, where it can be read as saying that the file changed since that save.
```

**F8. Does not block. Evidence: the test count.** K1 to K5, U1 to U4, A1 to A5, C1 and P1 are 16.

OLD:
```
That is 17 tests and one window step.
```
NEW:
```
That is 16 tests and one window step.
```

**F9. Does not block. Evidence: K5 should show that only the facts are old.**

OLD:
```
after a re-link, and after the answer `copy`, a save keeps the facts
```
NEW:
```
after a re-link, and after the answer `copy`, a save keeps the facts; after the re-link the saved locators are those of the new file
```

**F10. Does not block. Wording, in the text the human answers: propose this before they see it.** A file may hold one part only, and then only that one is asked about.

OLD:
```
a later open whose check names a difference asks about both again.
```
NEW:
```
a later open whose check names a difference asks again about each part the file then holds.
```

**F11. Does not block. Documentation.** The header comment of `kernel/src/dataset_ref.rs` describes `observed` as belonging to the open the reference was bound to. It needs the same exception as the ADR, within that file's lines.

## What I did not establish

- Nothing was run. F1, F2, F5 and F6 are read from the code.
- How L1 and the button sit in the strip. It is capped in height and scrolls (`styles.css`), so the button may need a scroll in a small window. The pictures of section 10 will show it.
- That the listed open pull requests touch only the files named in section 12.
- The search over `governance/forms/` and `kernel/RESULTS.md`, which the form leaves to the worker.
- The tester's report behind section 0 was not read again here.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
