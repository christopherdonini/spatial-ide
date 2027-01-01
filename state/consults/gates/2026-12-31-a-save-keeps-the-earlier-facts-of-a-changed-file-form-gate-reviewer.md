VERDICT: FAIL - The kernel rule, the lock order and the answer by a recorded step hold against the code (read at main @ 0832f1d21), but the form calls the trace safe in four ordinary cases where it is lost or where a stated limit becomes false; all four can be cured with words.

REPORT PATH: state/consults/gates/2026-12-31-a-save-keeps-the-earlier-facts-of-a-changed-file-form-gate-reviewer.md

Read, not run. No build or test was run.

## Answers

**1. Can the facts be lost without the user's word? Yes, in three ways the form does not name.**
- Recover of a project's own record, where the project file held no such part (F1).
- One part changed over the new file and the earlier file put back (F2).
- A change of one filter card (F3).

I followed the 24 cases through `open_project`, `reopened`, `record_step`, `save`, `handleReopened` and `handleRecovered`. Cases 1 to 3, 5 to 12, 14 to 17, 19 to 21 and 23 are as the table says. Cases 4, 13, 18, 22 and 24 need words.
- **Second open in the same run:** safe. It has a new handle and a new `Open`, and its facts come from the file.
- **Undo:** the shell has none.
- **Reset to default:** it sends a fill colour step when a match was set, so it is an answer by the user.
- **Card switched off, then on:** two filter steps. The first already ends the filter part.

**2. Asked for ever?** No, except as section 5 names.
- **Button absent, filter not applied:** Clear or a new Apply records a step and ends it. `prepare` takes an empty filter always.
- **History not writable:** `History` takes no step after a failed write, so every press in that run is refused. The save still works and keeps the facts. This is named.
- **Style not shown, or Colour by not restored:** no match is saved, so nothing is asked.
- **A match the kernel refuses as a step:** One colour ends it.
- As written, `answerSteps` could show a button that answers nothing (F5).

**3. Does a step mean the user looked?** No step is sent without a press. `stepQueue.enqueue` has two callers in `App.tsx`: `commitFilterChange` (Apply, Clear, cards) and `handleStyleCommit` (the controls of `StylePanel`). `handleReopened` and `handleRecovered` only dispatch. The re-issue after a refused Apply commits nothing. But a step does not always mean that the user looked at the saved filter (F3).

**4. The save beside the step.** The lock order is right: `saved`, then the recorder's state. Nothing takes `saved` while it holds the state. `reopened` frees the state before `saved` is taken.
- One bad order exists. A save is sent with the old filter, and the step of a new filter is written before that save asks `earlier_kept`. The old filter then stands with the current facts, and L1 is gone. It needs an Apply inside the save's own round trip, so by AUTONOMY section 31 it is named and does not block (F7).
- A reopen that read the file before a running save replaced it can only ask once too often.

**5. Can the two rules disagree?** At the reopen they agree, because the project file's reader refuses a filter that is not what the enabled cards combine to. Later they can differ in one direction: L1 is absent and the facts are kept, after a Colour by was not restored and a new match arrived without a written step (F9). The next open then asks. L1 standing while current facts are written happens only between the kernel's write and the reply, or when that reply is lost. Both are harmless.

**6. Who reads `observed`?**
- Of a project file, only `DatasetRef::check` in `open_project`. A re-link goes through the same check. `same` and `copy` carry the entry over unchanged.
- Recover at a start reads the header of the session record, which is built from the open file.
- I found no use of `DatasetRef` or of the project file's reader in the export or in the shell's Rust binding.
- No reader takes it for the state at the save. F2 is the one place where its age misleads.

**7. The words.**
- **L1:** true in cases 1 to 18, but for the exception in its table. "Check on the map" cannot be followed while the filter is not applied (F10).
- **Button:** true as the table says. The Colour by column is kept past the attribute ceiling (`withinAttributeCeiling`), so the colours are on the map then too.
- **L2:** true if a match is in force (F6).
- **Item 132:** not whole (F1, F2, F3).
- L1 is needed and does not stand in the three cases of answer 1.

**8. The amendment.** Items 1, 2 and 4 say what section 3 does. Item 3 lacks one consequence (F2). The Consequences sentence of ADR-036 on differences stays true to the letter. I found nothing in docs/01, docs/09 or the protocol document that becomes untrue beyond what the form edits.

**9. No member, no new literal: right.** The protocol's rule on schema evolution is about fields, and ADR-036 section 3 is about shape. The note of 2026-11-14 is a precedent: behaviour changed with no literal change.

**10. Both answers of the human.** The form holds for each without a second gate, once F11 is entered. With yes, C1 and E-KEPT differ too.

**11. The tests.**
- Each named mutation should turn its test red on the assertion named.
- **What a build could get wrong and pass:** ending the part before the history's append, so that an unwritable history loses the facts. K2 refuses in `prepare`, which is earlier. The build gate must read that line. The new match in F9 is also untested.
- **Tests that must change:** none found. No kernel test and no step of `reopen.mjs` saves after a reopen over a changed file.
- **E-KEPT:** a later time stamp is enough, because the check never reads a value. K1 uses really different values. It proves the filter alone in the window (F8).

**12. Neighbours, order, ceilings.** The order is right. My count by file agrees: 13 and 6 files, 899 lines. Item 76 of the limitations list is missing (F4). No stop is missing, and none stops the piece for nothing.

**13. The three rules of 2026-12-17:** each is kept. The button names what it takes and moves nothing.

**14. Security posture.** (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) What the page may call: changes nothing.

## Findings

**F1. BLOCKS.** Correctness, a claim. Row 18 says a Recover keeps the facts.
- `open_project` sets `earlier` only for parts the project file held. `adopt_bound` returns recovered steps, and `handleRecovered` applies them without recording.
- Project saved with no filter, a filter applied, a crash, the file renumbered, project opened, Recover: S10 stands once, no L1 comes, and the save writes current facts.
- If the project file already holds the new file's facts, no line comes at all: the reply for a project's record carries no check.
- The cure can stay in piece 2, but it must be named.

OLD:
```
L1 stays; recovered steps are no answer; kept | `recovery.rs` never calls `record_step` |
```
NEW:
```
where the project file held a filter or a match and its facts differ: L1 stays while that part or a recovered one of its kind is in force; recovered steps are no answer; kept. **Else the same as today until piece 2:** no L1 for what Recover brought, and current is written | `recovery.rs` never calls `record_step`; `open_project` |
```
OLD:
```
What remains is cases 19, 20 and 23, and a project
```
NEW:
```
What remains is cases 19, 20 and 23, the second half of case 18, one changed card in case 4, the earlier file put back in case 13, and a project
```
OLD:
```
| 19, 20, 23 | never asked | **open**, named in item 132 | none |
```
NEW:
```
| 19, 20, 23; the named halves of 4, 13 and 18 | never asked | **open**, named in item 132 | none |
```
OLD:
```
for changes that Recover brings back when the app starts, or when an earlier version of the app has already saved the project over the new file.
```
NEW:
```
or when an earlier version of the app has already saved the project over the new file. It can stay away for changes that Recover brings back. It also stays away when the earlier version of the file is put back after you had changed only the filter or only the Colour by over the newer one and saved; what you changed was then meant for the newer one.
```

**F2. BLOCKS.** Correctness, a new silent case. Row 13 calls the silence right.
- Reopen over the new edition, change the filter for it, leave the colours unanswered, save. The earlier facts are kept.
- The user puts the earlier file back. The check names nothing, S10 and L1 stay away, and the new filter names other features.
- Today S10 stands there. A project with a filter only, given a Colour by over the new file, does the same.
- One `observed` cannot serve two parts, so without a new member this can only be named. Item 132's words are in F1.

OLD:
```
if the first file is put back, silence, and rightly |
```
NEW:
```
if the first file is put back, silence: rightly when nothing was changed over the other file. **Not covered:** when only one part was set over the other file and saved, that part now stands over a file it was not meant for, and no line comes (today S10 does) |
```
OLD:
```
It stays a change detector and raises no grade.
```
NEW:
```
When only the filter or only the colours were set over the open file, the `observed` written back is not that of the file they were set over, and a later open of the earlier file then names no difference. It stays a change detector and raises no grade.
```

**F3. BLOCKS.** Correctness, a claim. One card answers for all.
- `changeClauses` always ends in `commitFilterChange`, which records `filter.apply` with the combined filter. Removing a card that is off records the unchanged filter.
- A user with "id = 8" on, who removes an unrelated card that is off and saves, loses the trace without having said anything of "id = 8".
- The page counts a change of the filter as an answer, so naming it is enough. If the advisor does not want this, the rule must change instead.

OLD:
```
kept if a saved Colour by is still unanswered, else current |
```
NEW:
```
kept if a saved Colour by is still unanswered, else current. A change of one card answers for every card, also the removal of a card that is off: each records one step with the whole filter |
```
OLD:
```
or have changed them, and have saved.
```
NEW:
```
or have changed them, and have saved. A change of one filter card, also the removal of a card that is off, counts for the whole filter.
```

**F4. BLOCKS.** Correctness, a limit that becomes false. The press can block Recover.
- After a crash over a changed file, L1's button and the project's offer stand together. The press records a step, so the open holds a record and `bindable` refuses Recover.
- Item 76 says that a Recover refused before any change means the changes can only be discarded. A user who only pressed the button changed nothing that they can see, and would discard good changes.

OLD:
```
Item 131 stays true.
```
NEW:
```
Item 131 stays true. Item 76 does not: in its bullet on a project's offered changes, after the sentence that says the offer comes again when the project is next opened, it gains "The press that says you use the filter and the colours with this file counts as such a change, although nothing on the map changes: recover first, then press."
```
OLD:
```
any; this piece changes item 132 alone
```
NEW:
```
any; this piece changes items 132 and 76
```

**F5. Does not block.** Wording. As written, the button also sends a part already answered. With the filter not applied and the colours answered, it would stand and answer nothing.

OLD:
```
the steps the button sends: the filter in force unless it is marked as not applied; the match in force,
```
NEW:
```
the steps the button sends, for unanswered parts alone: the filter in force unless it is marked as not applied; the match in force,
```

**F6. Does not block.** Wording. L2 is untrue once no match is in force.

OLD:
```
gains `coloursUnanswered` and shows L2
```
NEW:
```
gains `coloursUnanswered`, true while the colours are unanswered and a match is in force, and shows L2
```

**F7. Does not block.** Correctness, inside one round trip.

OLD:
```
may be kept; then L1 comes once more. AUTONOMY section 31, no test |
```
NEW:
```
may be kept; then L1 comes once more. The other way round, a save sent with the old filter or match can meet the step of a new one written before it asks: the old one then stands with current facts and no L1. AUTONOMY section 31: no test, named in the comment of `save` |
```

**F8. Does not block.** Evidence. The path of the match from the button to the kernel has no run in the window.

OLD:
```
copy the fixture, open it, apply a filter, save, open another file
```
NEW:
```
copy the fixture, open it, apply a filter and a Colour by, save, open another file
```
OLD:
```
L1 goes and a `record_step` row is `ok`.
```
NEW:
```
L1 goes and two new `record_step` rows are `ok`, the filter's and the match's.
```

**F9. Does not block.** Correctness, the harmless direction of answer 5.

OLD:
```
colours do not count: the workspace saved holds no match |
```
NEW:
```
colours do not count: the workspace saved holds no match. If a new match then comes without a written step (refused, or by Recover), the kernel keeps the facts while no L1 stands for it, and the next open asks |
```

**F10. Does not block.** Wording.

OLD:
```
with its step refused (the record notice then stands too) |
```
NEW:
```
with its step refused (the record notice then stands too). Its last sentence cannot be followed for a filter that is not applied to the map; the Filter section says so then |
```

**F11. Does not block.** Wording.

OLD:
```
No other test differs |
```
NEW:
```
C1 gains the case without S10's text, and E-KEPT looks for L1 with the parts in place of "L1 under S10". No other test differs |
```

**F12. Does not block.** Wording, a count: K1 to K5, U1 to U4, A1 to A5, C1 and P1 are 16.

OLD:
```
That is 17 tests and one window step.
```
NEW:
```
That is 16 tests and one window step.
```

Each OLD was checked by script to stand once in the form.

## Not established
- How L1 looks in the strip. The strip has a capped height and scrolls, so the button may lie below its edge.
- That the mutations turn red, since nothing was run.
- How often a user puts an earlier file back.
- The two neighbour forms were searched for the seams named, not read whole.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
