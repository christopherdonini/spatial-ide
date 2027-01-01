VERDICT: PASS WITH NOTES — read over main @ 0832f1d21, the rule closes the fault with no second silent row; ten findings, none blocking, each with words to enter before the form is committed.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-form-gate-architect.md

All of this is from reading. Nothing was run.

**1. Second silent row.** None found; I went through all 26.
- The rule changes one recorded value, the time. After a marked save, any file with a time is named, so only a file that reports none can pass, which is row 25.
- Recover filters: row 18. No difference means silent, as on main.
- Second open in the same run: a new handle and new marks.
- Undo: there is none. Reset is a written `fillColor` step when it changes the colour or ends a match.
- Card off and on, or an unrelated card: answers the whole filter, as ruled; main says nothing there either.
- Earlier file put back, or a colleague's other edition: named, if it has a time.
- Save to a second folder: does not exist. A later save ignores `folder`.

**2. Asked for ever, or no way to answer.** Two cases remain, both named in the form: two computers that give different times, and a history that cannot be written.
- Button absent because the filter is not applied: Clear, Apply or a card answers.
- Style not shown: no match is in force, so nothing is asked.
- User wants nothing changed: the button.
- Session ended: reopen.
- Unwritable history: clearing the filter and ending Colour by leaves nothing to ask about.
- The button may lie below the strip's height cap (F9).

**3. Does a step mean the user looked?** No. It means a press or a change, and the form claims no more.
- I found no step of the two kinds sent without a press. `App.tsx` queues steps in two places, `commitFilterChange` and `handleStyleCommit`.
- `StylePanel` commits only from a control's `change` event, Apply Colour by, One colour and Reset.
- Reopen and Recover queue none.

**4. Save beside a step.**
- Save first: the time is left out although all was answered, and the line comes once more. This is harmless. The button can queue two steps, so this window can be two round trips.
- Step first, with a save already sent: the old value is written with current facts. This is one round trip, and main does the same. AUTONOMY section 31 covers it, and it is named in the comments.

**5. Kernel and shell disagreeing.** Both start from one `check`. They part only when a step was written and its reply was lost: the line stands and the time is written. That direction hides nothing.

**6. Readers of `observed`.** The form's table is complete for the product.
- `open_project` is the only comparer of the project file. `adopt_new` compares a history header, which the rule does not touch.
- Re-link and `same` go through the same check; `copy` keeps the gap.
- Export does not read it. I found no command-line reader.
- The suites' literals carry a time and stay valid.
- v0.2.0 rests on the custodian's comparison, which I did not repeat.

**7. The words, against every row.**

| Sentence | Rows where untrue or misleading |
|---|---|
| L1, first | 10 and 22, new value whose step was refused: the user just set it here. A notice stands too |
| L1, second | none |
| L1, third and fourth | 18 and others with a filter not applied: it cannot be checked on the map; the Filter section says so |
| Button | none |
| L2 | 10 and 22, as L1 first |
| Basis text | none |
| Comment in 3.2 | none |
| Question, opening and last paragraph | none |
| Question, "Yes" | 1, 9 to 13, 16, 18, 20: a consequence is not told (F1) |
| Question, "No" | none |
| Amendment 1, 2, 4 | none |
| Amendment 3 | 25, if a claim also differs (F6) |
| Item 132 | 10: a refused change is not a change (F5) |
| Item 76, added | none |
| SKP sentence | 10, when an earlier step was written (F4) |
| docs/09, first and second | none |
| docs/09, third | 12, 13: misleading (F3) |
| Section 4, "still true" | 1, 9, 12 after an unconfirmed save (F2) |

A sentence is missing in one case: the refused answer, in item 132 (F5). The other silent rows are named there, except row 26, where main is silent too.

**8. The amendment.** True and whole with F6. Section 5's description of `observed` is excepted by item 1, and the Consequences sentence by item 3. SKP 12.2's sentence on `check` stays true. I found no sentence of docs/01, docs/05, docs/09 or docs/11 that becomes untrue.

**9. The literal.** Right. No key, command, code or word is added. The state word exists, and its basis is free text to the reader.

**10. Both answers of the human.** They hold without a second gate once F1 and F8 are in. The suite's existing changed-file step saves no filter, so S10 stands there under either answer.

**11. Tests.** Each mutation reaches its assertion, by reading.
- Gap: a build in which the match step ends both parts passes K3 (F7).
- K1's last clause, the first file put back, cannot turn red under K1's mutation. It is a witness only.
- Held by reading alone: row 18, both orders of row 24, and L2 after another dataset is opened.
- No test of today changes. None pins the basis text, and `reopened` in the recorder has one caller.
- The window step is enough for the seam. It does not use a renumbered edition, only a later time stamp; the form says so, and K1 carries the different values.
- K6 rests on the reviewer's probe.

**12. Left of the old design.** The third docs/09 sentence, which only answers the old rule (F3), and the mention in section 15 item 3. Section 2.2 is a record and may stay.

**13. Sums.**
- 311 lines in 14 files and 627 in 6 files make 938 in 20. Both groupings agree.
- With both allowed files the total is 983 lines, 672 of them tests, in 22 files. That is under every ceiling.
- 17 tests and one window step is right.
- No stop is missing. The stylesheet stop may be met (F9).

**14. The three rules of 2026-12-17.** Kept. The button reads no records, L2 changes no scope, no closed control changes, and no camera or request follows a press.

**15. Security posture.**
- (a) docs/09 exposure: a shared file can now tell, by the gap and its basis text, that something may be unconfirmed; it tells no new fact of the data.
- (b) Data plane admission: changes nothing.
- (c) What the page may call: changes nothing.

**16. The accepted row.** Yes, a cure exists, for the next piece: a state word of its own for a time that a save left out, so that the check can tell it from a time never reported; it needs a `version` step.

## Findings

Apply all ten before the form is committed. F1, F3 and F6 are texts that the human decides; the others are not the human's wording.

**F1. Does not block.** Wording. "Yes" does not say that the list of differences goes, nor that their sentence later names a time stamp on an unchanged file. "No" does say it. Checked: the list is S10's `{parts}`; rows 1 and 9 give the return; row 26 needs "a file that has a time stamp"; row 23 needs "this version".
OLD:
```
Yes: the new line stands alone. Once they are confirmed, your sentence stands again until the next open. After an open for which the user chose another data file, the sentence for that case stays, with the new line below it.
```
NEW:
```
Yes: the new line stands alone and does not list what differs. Once they are confirmed, your sentence stands again, with its list, until the next open. After this version saved the project unconfirmed, that is also so at a later open of a file that has a time stamp, even if the file has not changed since that save: your sentence then names the time stamp as a difference because the save left it out. After an open for which the user chose another data file, the sentence for that case stays, with the new line below it.
```

**F2. Does not block.** Wording. The same point in section 4's table.
OLD:
```
S10 comes back: it is still true
```
NEW:
```
S10 comes back with its list. After an unconfirmed save it names the time stamp also when the file has not changed since
```

**F3. Does not block.** Wording. A denial that answers the old rule. With the same file or the first file put back, the facts written are those of a file known earlier. Checked: `linked` reads the open file, and `without_time` keeps its size and footer facts.
OLD:
```
Such a save writes no size, time stamp or footer fact of an earlier data file.
```
NEW:
```
The size and the footer facts that such a save writes are those of the data file that is open.
```

**F4. Does not block.** Wording. Any written step ends the part. If a first filter was recorded and a later one's step was refused, the saved filter is one that no step set, and the time is still written. Only a history that stops taking steps reaches this, which is not ordinary use. The new words are amendment item 1's own.
OLD:
```
while the saved workspace holds a filter, or a `fillColor` match, that no recorded step has set since that open (ADR-036 §5).
```
NEW:
```
while the saved workspace holds a filter and no `filter.apply` step has been recorded since that open, or holds a `fillColor` match and no `style.set` step on `fillColor` has been recorded since that open (ADR-036 §5).
```

**F5. Does not block.** Wording. Item 132 lets a reader think that a changed filter always counts. Checked: the mark ends after the append; a step not kept raises the record notice; a refused Clear leaves nothing to ask about, so Clear is not named.
OLD:
```
until you have answered and saved. If the file opened later reports no time stamp,
```
NEW:
```
until you have answered and saved. An answer, or a new filter or Colour by, counts only once the app has kept it in the session history; when that did not happen, a line says so. If the file opened later reports no time stamp,
```

**F6. Does not block.** Wording. A CRS or identity claim can still be named there.
OLD:
```
if that file has the recorded size and footer, nothing is named, and there the words
```
NEW:
```
if that file has the recorded size and footer, nothing in `observed` is named, and there the words
```

**F7. Does not block.** Evidence. K3 proves one order only. A match step that ended both parts would lose the trace in case 5 and pass every kernel test.
OLD:
```
| K3 | both parts saved: the filter's step alone leaves the time out; the match step as well writes it | one step ends both |
```
NEW:
```
| K3 | both parts saved, in both orders: the filter's step alone leaves the time out, and the match step as well writes it; the match step alone leaves it out, and the filter's step as well writes it | the filter's step ends both; second: the match step ends both |
```

**F8. Does not block.** Correctness of the plan under "Yes". The shell state in 3.5 does not hold whether the open was a re-link, which the "Yes" code needs. `handleReopened` receives it.
OLD:
```
after an open without a re-link, while L1 stands,
```
NEW:
```
the state of 3.5 then also holds whether the open was a re-link (`relinked`, which `handleReopened` receives); after an open without a re-link, while L1 stands,
```

**F9. Does not block.** Evidence. The strip is capped in height and scrolls; its comment gives 128 px. By my estimate from the lengths of the texts, S10, L1 and the button together can pass that. The button would then stand below the edge, and the window step would not notice if its click scrolls the button into view.
OLD:
```
one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight;
```
NEW:
```
one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight; the strip's is taken at 1366 x 768 with Layers and the Inspector open, and the report says whether the button is seen without scrolling the strip; if it is not, the advisor is told before the sight;
```

**F10. Does not block.** Documentation. The doc of `SourceObservation::modified_nanos` says that no value means the file system reported none. A left-out time makes that untrue of a recorded observation, and section 12 allows that file only for E1.
OLD:
```
`engine/src/descriptor.rs`, about 30 lines, if E1 stands;
```
NEW:
```
`engine/src/descriptor.rs`, two comment lines in any case (the doc of `SourceObservation::modified_nanos` gains "or, in a recorded observation, when a save left it out"), and about 30 lines more if E1 stands;
```

## Not established

- The three facts of 3.4 and K6's path, by a run. Answers 1, 9 and 11 rest on them as read; they are the reviewer's probe.
- How high L1 stands in the strip (F9).
- That v0.2.0's two files are the same blobs.
- Whether the "prior art" lookup was complete.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
