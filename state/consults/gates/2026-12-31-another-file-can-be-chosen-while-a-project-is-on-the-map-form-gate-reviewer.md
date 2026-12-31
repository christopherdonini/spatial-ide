VERDICT: FAIL - the shared lock is sound, but the wait for a save is silent and endless and can open the wrong file, a dismissed picker wipes the panel, and three statements about loss are untrue; words for each are below (form read against main at e8e583d06 and turn 2 at 58114a101).

REPORT PATH: state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-form-gate-reviewer.md

All of this is by reading. Nothing was run.

**1. After a save, is a notice left?** None that carries a choice. `Projects::save` (`kernel/src/project/mod.rs`) builds the reference from the open file, so `DatasetRef::check` is empty at the next open. `reopenApply` (`openProject.ts`) then raises neither S10 nor S12. `relinkOffer` (`AdmissionPanel.tsx`) answers null in the state `admitted`.

**2. Can anything be lost?** The question covers the filter and the style.
- 1, 3, 5, 11: nothing beyond F4's list.
- 2, 4: the save itself can drop the saved Colour by and view (F4).
- 6: a refusal, or a form with typed text, is lost at a dismissed picker (F3).
- 7: nothing. Kernel files, entry and lock stand.
- 8, 9, 10: refused before any write.
- 12: nothing if the wait works; see F1 and F2.

**3. Can a save still land after the read?** On main, yes: the new save is on disk, older values are on the map, and the next save writes them back. With the three rules I found no order without a Cancel. Two orders remain:
- A re-link is admitted after its own Cancel, and a save runs beside it. If the choice is pressed again then, `running` is asked about the new dataset and misses that save.
- Not through this choice: a save runs, other data is opened, then Open project reopens the first project (F5).

The wait can last for ever: a save that never answers never ends it. Meanwhile the user sees nothing (F1).

**4. The shared lock.** Every row of the table holds.
- Refusal, cancel, failed write: the clone drops. `write_machine_file` replaces whole or not at all.
- Success and close: each entry holds a clone. `release_ended` drops only the ended one.
- Ended session: `release_ended` drops that entry before the look, so `try_lock` decides and a later refusal leaves the lock free. The table does not say so (F8).
- I found no way for the lock to be free while a live open stands, or held when none does.
- The look comes first. Another thread can come between a look that finds nothing and `try_lock`; the result is only today's refusal.

**5. The words.** None is the human's wording; items 69 and 131 are the advisor's.
- P1: true, but "this project" is unclear while the panel shows another project's question. P2: its second sentence goes stale once other data is opened. New words in F7.
- Item 131: two clauses fail (F6).
- Item 69: passes. `open_project` uses a `relink` before `data_at`, so `check_inside` is not called.
- S1: errs on the side of warning. Here the saved filter and Colour by come back and only unsaved changes go. Its advice to save also records the wrong file. For the human's sitting, not a block. Possible words: "[P6 placeholder] When this question came up, the filter or the style on the map could hold changes that are not saved in this project. If the file you chose opens, the saved filter and style are applied again and those changes are gone; the app has no Undo for that. To keep them, choose Keep this view and save the project. The save also records the data file that is on the map now."

**6. The ADR amendment.** True in substance, with one clause too wide (F9). I found no other sentence of ADR-036 or docs/09 made untrue. In the protocol document, only the sentences section 2.3 names.

**7. The version literal.** Right. Section 4 item 13 ties a new version to a field change; the note of 2026-10-09 rests on no key, no code and no wider value domain. Closer precedents than the one cited: F10.

**8. The rules of turn 2.** All seven stand at 58114a101. One is missing from the list and matters: after its own Cancel, a run's side stays blocked until it settles (`blocks`).

**9. The tests.** By reading, each mutation turns its test red where named. What all of them let through: F11. I found no assertion of today that must change: K-O4, K-O26, W-4, W-9 and `project_lock_crash.rs` send no `relink` over a held lock. A comment in `e2e-test-surface.ts` must change (F12).

**10. Neighbours and order.** Right. One consequence is unnamed (F13).

**11. Class, ceilings, stops, blocks.** The class is right. No stop halts the piece for nothing. Block 5 needs F2's words. By file: F12.

**12. The three rules of 2026-12-17.** Each is kept. The choice names the file's role, no count is known, nothing scrolls into a value, and neither picker nor button moves the map.

**13. Posture.** (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) What the page may call: changes nothing; one answer of `open_project` changes.

## Findings

**F1. BLOCKS. Correctness: the wait shows nothing, has no Cancel and can last for ever.** docs/01 principle 7 asks that every operation be cancellable and report progress. The user picks a file, the dialog closes and nothing happens.

**F2. BLOCKS. Correctness: the look after the wait misses a later open.** Nothing is locked during the wait, so two ordinary orders fail:
- Other data is opened and has ended before the save does. The place is free and nobody asks, so the old re-link goes out and replaces that data.
- The user presses again and chooses a second file. The first run resumes first, and the first file is opened.

One rule cures F1 and F2. OLD:
```
After the wait it first looks whether another open holds the place or is asking; then this open is dropped, as a blocked one is. No state is set and no place is held during the wait, so nothing else is locked.
```
NEW:
```
During the wait the panel shows P3 with a button Cancel; no place is held, so nothing else is locked. That Cancel ends the wait and drops this open. So does any later open or re-link that passes the first step of `confirmOpen`, also when it has ended before the save does: the last press counts, as while a question stands. Such a drop shows no note.
```
Add below P2's row in 2.5:
```
| P3 | in the panel, during the wait | "[P6 placeholder] The project is being saved. The file you chose is not opened before that save has ended." | no `open_project` goes out before `running(dataset)` has ended |
```
OLD:
```
5. A wait for a save that holds the place, or that ignores an open which came meanwhile.
```
NEW:
```
5. A wait for a save that holds the place, that shows nothing or has no Cancel, or that goes on after a later open, ended or not.
```

**F3. BLOCKS. Correctness: a dismissed picker does not leave things as they were.** `handleRelink` sets the panel to idle when no run is pending. With the project on the map and another file refused, that removes the refusal and its form with the text typed in it. Case 6 says that nothing changes. OLD:
```
so picker, question, open, liveness and Cancel are those of today.
```
NEW:
```
so picker, question, open, liveness and Cancel are those of today, but for one thing: a dismissed picker of this choice sets nothing, so a refusal, a form or a question in the panel stays. The button has a class of its own, so that R10 still finds the refused block's button and no other.
```

**F4. BLOCKS. Evidence: the list of losses in 2.6(b) is wrong twice and short once.**
- A save sends the style and view on the map (`handleSaveProject`). If the wrong file lacks the Colour by column, `reopenApply` has dropped the colouring, and the save writes that. The right file does not bring it back.
- `bindable` (`kernel/src/recovery.rs`) compares the dataset's identity, which a chosen file takes over from the project file. So Recover works over a wrong file.
- Selection, camera and unapplied filter text are not compared (`savedView.ts`).

By the form's own falsification clause, the first makes it wrong. OLD:
```
The filter, style and view are kept. The right file can be chosen, and saved, again.
```
NEW:
```
The filter is kept. The style and the view are those on the map at the save: where the wrong file has no column for the saved Colour by, or the saved view did not apply, the saved ones are replaced, and the right file does not bring them back. Notice O-18 says so for the Colour by before the save; no line says it for the view.
- The selection, the camera, filter text not applied and a filter still being checked go without a question, as at any open.
```
OLD:
```
It can be recovered only on the data it was recorded for (item 76), so on a wrong file it waits.
```
NEW:
```
It is made again after the re-link. The kernel knows the data by its identity in the project file, which a chosen file takes over (`bindable`), so Recover works over a wrong file too. This run then holds those changes: a later re-link asks first where they differ from the project's values, and after Open anyway they are not offered again in this run, and a normal close removes them.
```

**F5. BLOCKS. Evidence: the bold answer in 2.6(c) claims too much.** `open_project` reads the file before it waits in `release_ended`, for every open, not only a re-link. OLD:
```
With this form, no save of this window can.**
```
NEW:
```
With this form, no save of this window can in a re-link made by this choice, but for what 2.7 names.** Open project keeps the fault: while a save of a project still runs, other data is opened and then the project again. That is not cured here.
```
In 2.7, OLD:
```
and a save begun in that moment can cross it;
```
NEW:
```
and a save begun in that moment can cross it; that moment is the whole open when the Cancel arrives before the kernel has registered the key; a save of the earlier dataset that still runs after such an admission is not seen by `running`, which is asked about the new one;
```
The Open project order deserves a node of its own. I did not look whether the plan has one.

**F6. BLOCKS. Wording: item 131, two clauses.**
- "offers the choice again": not while the panel offers another project's data file (`standingRelink` gives none beside `relinkOffer`). Ordinary use reaches that.
- "before and after a save" reads as if a save over the wrong file cost nothing; see F4.

Checked and true: nothing asks (S12 comes after the open); the choice is kept as soon as the project opens (`open_project`, `data_at`); no choice after an engine refusal (`relinkOffer`). OLD:
```
the Layers panel offers the choice again, before and after a save.
```
NEW:
```
the Layers panel offers the choice again, before and after a save, except while it offers to choose the data file of another project. A save over a wrong file records that file, with the map view and the style shown then: if that file has no column for the saved Colour by, the saved Colour by is lost, and choosing the right file does not bring it back.
```
Clauses: `standingRelink`; `DatasetRef::linked` in `Projects::save`; `handleSaveProject`; `readStyleDocument`. For the source comment: a recorded place whose metadata cannot be read is refused as missing, and there the choice is offered.

**F7. Does not block. Wording: P1 and P2.** P1, OLD:
```
"[P6 placeholder] To open this project with another data file:"
```
NEW:
```
"[P6 placeholder] To open the project on the map again with another data file:"
```
P2, OLD:
```
"[P6 placeholder] The file you chose was not opened. What was on the map is still there."
```
NEW:
```
"[P6 placeholder] The file you chose was not opened. The map was left as it was."
```
The rest of each line of `reopenNotices.ts` that begins with the replaced sentence still reads true after it. For the source comment: if `describe` fails, the file was opened and closed again.

**F8. Does not block. Evidence: the ended session, and comments that assume one entry for one lock.** OLD:
```
The mutex is not held during the engine's open.
```
NEW:
```
The mutex is not held during the engine's open. An entry whose session has ended is dropped by `release_ended` before the look, as today: then `try_lock` decides, and a refusal leaves the lock free. The doc comments that say a refusal, a close or a dropped entry frees the lock (`open_project`, `release_ended`, `_lock`, `reply_of`; `close_dataset` in the shell's `commands.rs`) say that it goes when no other open of the project holds it.
```

**F9. Does not block. Wording: the amendment's item 1.** Such a reopen can still be refused for other reasons, and "It" is unclear. OLD:
```
is not refused when the same process already has that project open from the same folder. Both opens then hold the one lock together. It is freed when neither open stands.
```
NEW:
```
is not refused as a second open when the same process already has that project open from the same folder. Both opens then hold the one lock together, and each can save. The lock is freed when neither open stands.
```

**F10. Does not block. Evidence: the precedent.** The 2026-10-26 note turned an open into a refusal; this change goes the other way. OLD:
```
The note of 2026-10-26 on `open_dataset` is the precedent for a changed answer with no new literal.
```
NEW:
```
The section 8 note of 2026-12-26, by which a filter refused until then is admitted, is the precedent for a refusal that becomes an answer with no new literal.
```

**F11. BLOCKS. Evidence: the tests let F1 to F3 through, and more.** A build passes them all if it looks for a save only once, before the question; if the retry by row position carries no mark; if the command bar can still save; or if a refusal leaks the clone. S3, OLD:
```
| S3 | case 12: with a save held, no `open_project` goes out until the save has answered | `running` is not looked at | the count of re-link calls before the release: expected none |
```
NEW:
```
| S3 | case 12: with a save held, no `open_project` goes out until the save has answered: once with the save begun before the press, once with it begun while the question stands | `running` is looked at only before the first question | the count of re-link calls before the release, second case: expected none |
```
S4, OLD:
```
| S4 | case 12: during the re-link Save is disabled and its hook sends nothing; after Cancel it is enabled | the run is taken without its mark | the assertion that the button is disabled |
```
NEW:
```
| S4 | case 12: during the re-link, and during its retry by row position, Save is disabled, the command bar's entry is not available and the hook sends nothing; after Cancel it is enabled | the retry is taken without its mark | the assertion that the button is disabled during the retry |
```
S5, OLD:
```
| S5 | a re-link that waits for a save is dropped when another open asks or runs by then | the place is not looked at after the wait | the count of opens sent: expected one |
```
NEW:
```
| S5 | P3 and its Cancel stand during the wait; the waiting re-link is dropped by that Cancel, by a later open that asks, runs or has ended, and by a second re-link, whose file is the one opened | only the place is looked at after the wait | the count of opens sent, after the later open has ended: expected one |
```
S2, OLD:
```
the choice is there | `standing` is cleared at a refusal |
```
NEW:
```
the choice is there; with another file's refusal and form in the panel, a dismissed picker leaves both | `standing` is cleared at a refusal |
```
K5, OLD:
```
another `Projects` is still refused | `locations.json` is written before the host's open |
```
NEW:
```
another `Projects` is still refused; once the first open is closed, `lock_free` | `locations.json` is written before the host's open |
```

**F12. Does not block. Evidence: the count of files and lines.** `e2e-test-surface.ts` is missing: its comment says when `e2eRelinkFile` answers `not-asked`, and that changes. The command bar needs no file: `StudioLayout` already treats an absent `onSaveProject` as not available. My estimate with F1 to F3 and F11: panel 105, `App.tsx` 62, `App.reopen.test.tsx` 205, `reopenNotices.ts` 13, kernel test 195, item 131 and its comment 3 more, `e2e-test-surface.ts` 3; the others as they are. OLD:
```
| **17 files** | **740** |
```
NEW:
```
| `frontends/shell/src/e2e-test-surface.ts` | 3 |
| **18 files** | **840**, with the panel at 105, `App.tsx` 62, its test 205, `reopenNotices.ts` 13, the kernel test 195, KNOWN-LIMITATIONS.md 11 |
```
OLD:
```
**Ceiling: 890 lines and 18 files.**
```
NEW:
```
**Ceiling: 1,010 lines and 20 files.**
```

**F13. Does not block. Evidence: two effects on neighbours.** OLD:
```
shows the line that the save has no saved-here mark
```
NEW:
```
shows the line that the save has no saved-here mark, and after a crash the next open can offer the changes left behind
```
The choice stands above the recovery list and goes when other data is admitted, so the list moves up then. Item 76 names buttons met by such moves, measured without this control. OLD:
```
Items 62, 71, 72 and 73, read again: each stays true, no change.
```
NEW:
```
Items 62, 71, 72 and 73, read again: each stays true, no change. Item 76's two bullets on a recovery list that moves were measured without this control, which stands above that list and goes when other data is opened: the build measures them again with it, or the item says that they were measured without it.
```

**What I did not establish.** How far the recovery list moves with the new control, or whether turn 2's height handling absorbs it. Whether the plan already holds a node for F5's order. How long a save on a slow folder takes in practice. The gates of turn 2, which are still to come.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
