VERDICT: BLOCK - the kernel's way holds and nothing in the design has to change, but seven places of the form would leave a fault, let a test pass over a fault, or claim what is not so; replacement words for all are below.

Reviewed: the form as handed in, against `main @ e8e583d06` and turn 2's branch at `58114a101`. By reading alone.

REPORT PATH: state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-form-gate-architect.md

## Answers

**1. After a save, is no notice, and so no choice, left?** Yes. `Projects::save` (`kernel/src/project/mod.rs`) builds the reference from the open file, by `DatasetRef::linked`. So `check` is empty at the next open, `reopenApply` (`openProject.ts`) raises neither S10 nor S12, and `relinkOffer` (`AdmissionPanel.tsx`) gives nothing in `admitted`.

**2. Can anything be lost unnamed on the twelve cases?**
- 1 to 5: no, beyond what 2.6 (b) lists. One item of that list is untrue (F6).
- 6: yes. A dismissed picker wipes what stands in the panel (F2).
- 7: no. For the lock after an ended session see F8.
- 8 to 10: no. They are refused before anything is written.
- 11: no, by itself.
- 12: yes. An open that came and ended during the wait is replaced (F3).

**3. Can a running save land after the reopen has read the file?**
- On main, yes. The user then has the new save on disk and the older filter, style and view on the map. The next save writes the older ones back.
- With the three rules it cannot happen through this choice, except after the re-link's own Cancel, which 2.7 names.
- One other order stays, not through this choice. A save of the project runs slowly, other data is opened, and the project is opened again with Open project. That open is unmarked and reads `project.spatial` before it waits in `release_ended`. It is so on main today (F4).
- Two re-links that wait for one save: the first goes on, the second is dropped.
- The wait can last for ever, if the save never answers. The user sees nothing and has no Cancel. Another open ends it (F9).

**4. The shared lock.** 2.1 holds for refusal, cancel, failed write, success and close of the earlier dataset. A clone of the `Arc` keeps the lock until the last one goes.
- Ended session: `release_ended` drops the entry before the look, so row 1 needs an exception (F8).
- The lock is not free while a live open stands. It can be held for a moment after the last close, until `release_ended` has run, as today.
- The entry is looked for before the lock is tried. Another thread can add an entry between the two. `try_lock` then refuses, which harms nothing.

**5. The words.**
- P1 fails (F1). P2 can be better (F10).
- Item 131: sentence 2 fails (F1). The other clauses are true. The last sentence is about Open project and is true.
- Item 69's last sentence: true. The relink is used before `data_at` and `check_inside`.
- S1 does not mislead into a loss. It says more is gone than is, since the saved filter comes back. No change is needed.

**6. The ADR-036 amendment.** Item 1 says more than 2.1 does (F5). Item 2 is true. No other sentence of ADR-036 or docs/09 becomes untrue. ADR-037's table says that a refusal frees its lock. That stays true of the call's own share. In `SKP-V0.md`, the two bullets of 12.3 and the row of 12.4 that the form names are the ones to change.

**7. The version literal.** Right. By that document's rule a literal moves for a new key, a new code or a wider value domain. None comes here. The note of 2026-11-14 on `save_project` is a second precedent.

**8. Turn 2's rules.** All seven stand in code at 58114a101, as stated.

**9. The tests.** K1, K2, K4, K5, S1 to S5 and R11 turn red on the assertion named. K3 does not (F7). What a build could get wrong unseen:
- the wiped panel (F2) and the open that came and ended (F3);
- the mark lost when the re-link is tried again by row position;
- the command bar's Save left on;
- rule 3's check reading a rendered value and not the place itself.

A lock shared without a `relink` is caught by K-O26's control. No existing assertion has to change: T-4, Q20, K-O4, K-O26, R4 and R10 stay. The new button needs its own class name, so that R10 and Q20 still find the old button.

**10. Neighbours and order.** Right. Row 8 of the saved-filter form gives the withheld line, as this form says. The page on the renumbered file keeps the earlier facts through an unanswered save. The right file chosen later then shows no difference, which is what one wants. Either order works for that one.

**11. Class, ceilings, stops, blocks.** The class is right. No stop fires for nothing. The 17 files add up to 740 lines. An 18th is certain, `e2e-test-surface.ts` (F11).

**12. The human's three rules.** Kept, once P1 names the project on the map (F1). The other two are kept as written.

**13. Security posture.**
- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing. Only the kernel's answer to one case of a call it has today changes.

## Findings

**F1. BLOCKS.** Wording. `standing` outlives a refusal. When another project's refusal or copy question stands in the panel, "this project" above the button reads as that one. The press then opens the project on the map with the other project's file, and notes that file for it. Item 131 has the matching fault: while `relinkOffer` offers a file for another project, the standing choice is hidden.

Section 2.5, P1, OLD:
```
"[P6 placeholder] To open this project with another data file:"
```
NEW:
```
"[P6 placeholder] To open the project on the map with another data file:"
```
Item 131, OLD:
```
the Layers panel offers the choice again, before and after a save.
```
NEW:
```
the Layers panel offers the choice again, before and after a save, except while it offers a data file for another project.
```
Section 9, OLD:
```
P1, beside the button, says that this project is opened with another data file.
```
NEW:
```
P1, beside the button, says that the project on the map is opened with another data file.
```
Clause check: the press sends `standing.folder`, offered only while its dataset is on the map; `standingRelink` gives none beside `relinkOffer`. None of these is the human's wording yet.

**F2. BLOCKS.** Correctness. `handleRelink` sets the panel to idle, with the cancelled note, when its picker is dismissed. Today that ends a block that asked for a file. With a button that always stands, it wipes another file's refusal, a copy question, a half-filled form, or the offer to declare an identity column. Case 6 says that nothing changes.

Section 2.4, OLD:
```
The press calls `handleRelink`, so picker, question, open, liveness and Cancel are those of today.
```
NEW:
```
The press calls `handleRelink`, so picker, question, open, liveness and Cancel are those of today, but for one thing: when the picker of this choice is dismissed, no state is set, so a refusal, a question, a form or an offer that stands in the panel stays.
```
Section 4, S2, OLD:
```
| S2 | cases 6, 7: the call carries folder and file;
```
NEW:
```
| S2 | cases 6, 7: with another file's refusal in the panel, a dismissed picker sends nothing and the refusal stays (its own mutation: the cancelled note is written as for S11); the call carries folder and file;
```

**F3. BLOCKS.** Correctness. After the wait, rule 2 looks only for an open that holds the place or is asking. An open of other data that began and was admitted during the wait does neither any more. The older re-link then replaces the newer data, unasked. A slow save is enough to reach this.

Section 2.4, rule 2, OLD:
```
After the wait it first looks whether another open holds the place or is asking; then this open is dropped, as a blocked one is.
```
NEW:
```
After the wait it first looks whether another open holds the place or is asking; then this open is dropped, as a blocked one is. The mark carries the dataset that was on the map at the press. At every pass a marked run also looks whether that dataset is still on the map; if not, it is dropped with no note, since S6 would say that the other open had not ended.
```
Section 4, S5, OLD:
```
| S5 | a re-link that waits for a save is dropped when another open asks or runs by then | the place is not looked at after the wait | the count of opens sent: expected one |
```
NEW:
```
| S5 | a re-link that waits for a save is dropped (a) when another open asks or runs by then, (b) when another open has been admitted by then: its data stays on the map | (a) the place is not looked at after the wait; (b) the dataset on the map is not compared | the count of opens sent: expected one in (a), and no re-link in (b) |
```

**F4. BLOCKS.** Evidence. 2.6 (c) claims it for every save of this window. Answer 3 gives an order that still crosses, with no part of this choice in it.

Section 2.6 (c), OLD:
```
With this form, no save of this window can.
```
NEW:
```
With this form, no save of this window can cross this re-link, but for the case after its own Cancel in 2.7. One other order stays as on main and is not changed here: a save of the project still runs, other data is opened, and the project is then opened again with Open project.
```
That other order deserves its own entry in the custodian's queue.

**F5. BLOCKS.** Wording, in a text only the human answers. A reopen with a chosen file can still be refused for other reasons: the file is missing, the engine refuses it, or a machine record cannot be written. The draft says that it is not refused.

Section 2.2, OLD:
```
1. A reopen that carries a data file the user chose is not refused when the same process already has that project open from the same folder. Both opens then hold the one lock together. It is freed when neither open stands.
```
NEW:
```
1. A reopen that carries a data file the user chose is not refused for the reason that the same process already has that project open from the same folder. It can still be refused for any other reason, and the earlier open then keeps the lock. When it succeeds, both opens hold the one lock together, and it is freed when neither open stands.
```
Clause check: `OpenElsewhere` alone is lifted; every later refusal drops only the clone; both entries hold a clone.

**F6. BLOCKS.** Evidence. 2.6 (b) says that an earlier run's changes can be recovered only on the data they were recorded for, so on a wrong file they wait. `bindable` (`kernel/src/recovery.rs`) compares the project and the dataset's identity, not the file. A re-link keeps that identity. `adopt_bound` runs no check and its reply names no difference. So they can be recovered on a wrong file.

Section 2.6 (b), OLD:
```
- An unanswered offer of an earlier run's changes stays. It can be recovered only on the data it was recorded for (item 76), so on a wrong file it waits.
```
NEW:
```
- An unanswered offer of an earlier run's changes stays. The kernel compares the project and the dataset's identity, which a re-link keeps, and not the file (`bindable`). So the changes can be recovered on a wrong file too, and that Recover names no difference; only S12, at the open, does. What was recovered is then an unsaved change, and the question of turn 2 stands before another file is opened.
```
Clause check: a project's Recover writes no baseline (`handleRecovered`), so `holdsUnsavedChanges` answers yes where the values differ.

**F7. BLOCKS.** Evidence. K3 stays green under its own mutation. A close by the host does not free a lock. The first entry stays in its `Projects` until `release_ended` runs on it, and a second `Projects` does not run that. So the second one is refused with or without the new entry.

Section 4, K3, OLD:
```
| K3 | after the first is closed, another `Projects` is still refused; after the second, `lock_free` |
```
NEW:
```
| K3 | after the first is closed and `release_ended` has run on the same `Projects`, another `Projects` is still refused; after the second is closed and `release_ended` has run again, `lock_free` |
```

**F8. Does not block.** Correctness, to be entered. The ended session, in 2.1's first row.

OLD:
```
| Refusal, cancel or failed write | only the clone goes; the earlier entry and its lock stand |
```
NEW:
```
| Refusal, cancel or failed write | only the clone goes; the earlier entry and its lock stand. If the earlier open's session has ended, `release_ended` has dropped its entry before the look: the call then takes the lock itself, and a refusal frees it, as today |
```

**F9. Does not block.** Correctness, against docs/01, principle 7. The wait is silent, has no Cancel and has no bound. A save has none of the three either today (`SKP-V0.md` 11.3), so the cause is older, but the user now waits in an open. The least is to say so. Better is a line in the panel while it waits, with words for the human's sight.

Section 2.7, add under the source comments:
```
The wait of 2.4 shows nothing and has no Cancel, as a save has none. It ends when the save has answered. If the save never answers, the re-link never starts; another open drops it, and the map can be used meanwhile.
```

**F10. Does not block.** Wording, P2. When `describe` or the machine note fails after the engine's open, the file was opened and closed again. These words are true there too.

OLD:
```
"[P6 placeholder] The file you chose was not opened. What was on the map is still there."
```
NEW:
```
"[P6 placeholder] The project was not opened with the file you chose. What was on the map is still there."
```

**F11. Does not block.** Evidence, small holes to enter.
- S4: also assert that the bar's Save entry is unavailable, and that Save stays off when the re-link is tried again by row position. App can pass no `onSaveProject`; `StudioLayout` then needs no change.
- Rule 3: `handleSaveProject` reads the place itself. The save hook's effect keeps an old closure.
- Section 7: the comment of `e2eRelinkFile` in `e2e-test-surface.ts` ties the hook to `not_found` alone, which stops being true. Add a row of 4 lines: 18 files, 744 lines. Make the file ceiling 19.
- Doc comments in `kernel/src/project/mod.rs` to correct in the same change: the module header on who holds the lock, `SavedProject`'s `_lock`, `OpenFailure` and `OpenElsewhere`, `open_project`'s steps, and `reply_of`. They say that a refusal leaves no lock held, or that one open holds it.
- Give the new button its own class name.

After the blocking words are entered, none of these needs a new design. F2 and F3 change what the build does, so I should read those two again, narrowly.

## Not established

- Nothing was built or run. Every mutation was judged by reading.
- How the button and P1 look at the panel's narrow width.
- Whether the native picker keeps other opens from being pressed while it stands. F3's comparison covers it either way.
- Turn 2 is unmerged. Answers 8 and 9 hold for 58114a101 alone.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
