VERDICT: PASS WITH NOTES - all my findings are closed and the design holds, provided Q1 and Q2 are entered: rule 2 as written can wait for ever after a save that failed, and can open the first file while the user is choosing the second; words cure both.

Reviewed: form-draft-2.md against `main @ e8e583d06` and turn 2 at `58114a101`. By reading alone.

REPORT PATH: state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-narrow-read-architect.md

## The eight answers

**1. My findings.**
- F1 closed: P1 and item 131 in 2.5, the first row of the table in section 9.
- F2 closed: 2.4, the bullet on the press; S2.
- F3 closed: 2.4, rule 2, the comparison of the dataset; S5 (d).
- F4 closed: 2.6 (c).
- F5 closed: 2.2, item 1.
- F6 closed: 2.6 (b), the bullet on an earlier run's offer.
- F7 closed: K3.
- F8 closed: 2.1, first row, and the paragraph below the table.
- F9 closed: P3 and its Cancel take the place of my sentence.
- F10 closed: P2.
- F11 closed: S4, rule 3, section 7, the comments in 2.1, the class name in 2.4.

**2. What the author chose alone.**
- **The wait for the new baseline:** right in aim. `workspaceRef` is written at a render, so a pass begun as the save answers can read the old baseline. It is buildable. But only a save that succeeded writes a baseline: the `saved` dependency is not called after a refusal. Read as written, a refused save leaves the run waiting for values that never come (Q1).
- **The mark made again by row position:** right and buildable. The refused state holds the folder and the `relink`, and `standing` holds the dataset. If other data is on the map, an ordinary reopen is today's behaviour.
- **S5 (b) with a refused open:** right. After an admission, the comparison of the dataset would hide the mutation.

**3. Rule 2 whole.**
- **Wrong file: one order is left.** A re-link waits. The user presses the choice again and is still in the picker when the save ends. The second press has not reached `confirmOpen`, so the first run goes on and opens the first file. The second choice then finds another dataset on the map and is dropped with no note. Q2 cures it.
- **A mark left on the place:** none. A waiting run has not called `take`. A run that has taken it is freed by `settle` in `runAdmitPath`, or by its own Cancel.
- **P3 left after the wait:** only after a save that failed (Q1).
- A later open, P3's Cancel, a second save begun at once, and the start's list all behave as the rule says. The list's Recover passes `confirmOpen` too.
- A project's own Recover does not. It can be in its call when the re-link goes out. That is timing inside one round trip, so I give it for the source comments (Q5). It does not block.

**4. The tests.**
- S2: red for its own reasons, both mutations.
- S3: red in the second case, as named. The question about saved values has no mutation, and no case has a failed save (Q3).
- S4: both red. The hook's effect keeps the first render's function, so a rendered value lets the save out.
- S5: (a), (b) and (d) are red, each alone. (c) is red, but it does not reach the order of answer 3 (Q4).
- K3: red. Once `release_ended` has run, the new entry alone holds the lock.
- K5: both red. **Its last clause agrees with my finding on K3:** it runs `release_ended` on the same `Projects` before it looks at the lock.

**5. Item 131, clause by clause: true, no change.**
- Nothing asks: `confirmOpen` asks about changes and exports alone.
- The choice, before and after a save, and its exception: `standing`, `standingRelink`, `relinkOffer`.
- A save records the file, the view and the style on the map: `DatasetRef::linked`, `handleSaveProject`.
- The saved Colour by is lost: `readStyleDocument` answers with none for a missing column, and `toStyleDocument` writes the plain fill. The right file then finds no Colour by in the project.
- This computer keeps the choice, for every folder of the project: `open_project`, `data_at`, `record_dir`.
- No save while it opens: rule 3. The moment after its own Cancel is in 2.7.
- No choice for a file that cannot be opened: `relinkOffer` gives none for an engine refusal.

One case for the source comment: if the session of the project on the map has ended and its file is gone, Open project offers a file for that same project. The choice is then still there, as S11's.

**6. Places that differ, and the count.**
- No two places of the form contradict each other. 2.1 says the ended session twice, with one meaning.
- 843 is the right sum, and 18 files is right. With the two files of comments the piece has 20.
- `look.css` is a likely 21st. Its rules for the panel's buttons fit a button that follows a button, or one inside a named block. The new control follows a paragraph, and P3 has its own Cancel. The file ceiling should be 21, if the advisor agrees (Q6).

**7. The amendment, item 1.** It says what the design does, no more and no less. One reason for refusal falls away, every other stays, the earlier open keeps the lock at a refusal, both can save after a success, and the last to go frees the lock.

**8. Posture.**
- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing; one answer of the kernel changes.

## The pairs

None of these is the human's wording. Q1 and Q2 must be entered. Q3 and Q4 are their tests and go with them. Q5 and Q6 do not block.

**Q1, section 2.4, correctness.**

OLD
```
If a save runs, it waits for it and starts the pass again, once the values that save sent can be read as the view's baseline: no question comes up for what was just saved.
```
NEW
```
If a save runs, it waits for it and starts the pass again: after a save that succeeded, once the values it sent can be read as the view's baseline, so that no question comes up for what was just saved; after a save that was refused or failed, at once, since no baseline comes from it.
```
Clause check: `createProjectSaver` calls `saved` only after a save that resolved; its `finally` ends every save.

**Q2, section 2.4, correctness.**

OLD
```
the last press counts, as while a question stands.
```
NEW
```
the last press counts, as while a question stands. A second press of this choice ends the wait of the first at that press, before its own picker opens: a save that ends meanwhile then cannot open the first file while the user chooses the second. If that picker is dismissed, no re-link is left waiting.
```
Clause check: `handleRelink` awaits the picker before `reopenPath`, and so before `confirmOpen`. This is within the ruling's rule that a later re-link drops the waiting one; it says from when.

**Q3, section 4, evidence.**

OLD
```
and what was saved brings up no question | `running` is looked at only before the first question | the count of re-link calls before the release, second case: expected none |
```
NEW
```
and what was saved brings up no question. A save that is refused ends the wait too: P3 goes, and with no unsaved change on the map the re-link goes out | `running` is looked at only before the first question; for the question, the pass starts before the saved values can be read; for the refused save, the run waits for a baseline all the same | the count of re-link calls before the release, second case: expected none; for the question, that none stands; for the refused save, the count of re-link calls after its answer: expected one |
```

**Q4, section 4, evidence.** Two spans of row S5.

OLD
```
(c) by a second re-link, whose file is the one opened;
```
NEW
```
(c) by the press of a second re-link: the save answers while the second picker stands, no re-link goes out until that picker has answered, and its file is the one opened;
```
OLD
```
(b), (c) a later open does not drop the waiting run;
```
NEW
```
(b) a later open does not drop the waiting run; (c) the second re-link drops it only once its picker has answered;
```

**Q5, section 2.7, evidence.**

OLD
```
another client of the kernel could save without rule 3, and the shipped app has none.
```
NEW
```
a project's Recover pressed during the wait does not pass `confirmOpen`, so it can be in its call when the re-link goes out, and its reply is then dropped, as the comment of `handleRecovered` says of any open; another client of the kernel could save without rule 3, and the shipped app has none.
```

**Q6, section 7, evidence.** Only if the advisor agrees, since the ruling set the number.

OLD
```
**Ceiling: 1,010 lines and 20 files.**
```
NEW
```
**Ceiling: 1,010 lines and 21 files,** the 21st being `frontends/shell/src/look.css`, if the new control needs a rule there.
```

## Note, outside the changed places

A choice whose picker stood while the data on the map changed is dropped with no note, by the ruling. The user has then chosen a file and sees nothing. Nothing is lost, and the choice is offered again if the project is still on the map. The operator's row could watch for it.

## Not established

- Nothing was built or run; every mutation was judged by reading.
- Whether the test's rendering shows the old baseline when the pass starts too early (Q3's second mutation). If it stays green, the worker says so and does not weaken the rule.
- Whether the native file picker locks the window. `binding_pick_file` gives it no parent. Q2 holds either way.
- How the control and P3 look at the panel's narrow width.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
