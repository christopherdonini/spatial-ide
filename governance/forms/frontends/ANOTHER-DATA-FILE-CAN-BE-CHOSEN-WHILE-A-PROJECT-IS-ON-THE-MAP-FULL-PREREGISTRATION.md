# Another data file can be chosen while a project is on the map: preregistration (full form)

- **Authority:** ADV-2026-12-31-36, which replaces ADV-2026-12-31-03 item 2 in one point; ADV-2026-12-31-32 item 5 for the ADR's words.
- **Drafted by:** the architect agent, by reading main at e8e583d06 and the unmerged branch of turn 2 at 58114a101. Nothing was run. This is the second draft: both form gates have read the first (BLOCK and FAIL), and ADV-2026-12-31-53 settles where they differ.
- **Class:** full form, both form gates and both build gates (`governance/AUTONOMY.md` section 40 (ii)): it changes what a lock promises, crosses the shell and the kernel, and needs an ADR amendment.
- **Committed before any code.** Append-only once committed. An amendment made after an outcome has been seen says so in its first line.
- **Built after** four things, from the main of that day: turn 2 of `AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md` has merged; `A-REOPENED-PROJECT-STARTS-FROM-ITS-SAVED-FILTER-FULL-PREREGISTRATION.md` has merged; the human has answered on ADR-036 (2.2); both form gates have passed. The worker reads each symbol again there.

## 0. Disclosure

**The fault.** A user who chooses the wrong data file for a project gets no second choice. Item 131 of KNOWN-LIMITATIONS says so for a project whose file does not hold the place of its data. Two facts, by reading, shape the cure:

- `Projects::open_project` refuses a project that this process has open: `ProjectLock::try_lock` answers `Held`, so the call ends in `OpenFailure::OpenElsewhere`.
- After a save, no notice is left that could carry a choice (2.6, answer a).

**Two cases of a project file,** used below. **A:** the file holds the data's place, by a path from the project folder. **B:** it does not, and this machine's `locations.json` holds it.

**Facts, each by its symbol:**

| Fact | Symbol |
|---|---|
| A re-link writes `locations.json` as soon as the data has opened | `Projects::open_project` |
| The next open in case B uses that record; in case A it uses the file's own place | `data_at` |
| `project.spatial` is read at the start, before any mutex | `Projects::open_project` |
| A save holds the `saved` mutex from start to end, and finds its project by the dataset's name | `Projects::save` |
| An entry goes when its dataset is closed or its session has ended | `Projects::release_ended` |
| The re-link is offered in two states only | `relinkOffer` |
| S10 and S12 show only when `check` names a difference | `reopenApply` |
| A second save while one runs is dropped | `createProjectSaver` |
| A cancel key the kernel does not know yet is not remembered | `OpenRegistry::cancel` |

**Rules of turn 2 that this form rests on.** It is not merged and no gate has read it. If one of these changes, this form is read again before the build:

| Rule | Symbol |
|---|---|
| Every re-link asks before any state is set | `runAdmitPath`, `confirmOpen` |
| The loop reads the view and the exports again after each answer, and takes the place in the same step as its last look | `confirmOpen` in `App.tsx` |
| One run holds the place; only it frees it, at its end or at its own Cancel | `take`, `settle`, `cancel` in `openPlace.ts` |
| A blocked open is dropped with note S6, which never replaces a question | `blocks`; `confirmOpen` |
| A reopen writes the baseline, and a save writes the values it sent | `handleReopened`; `saved` in `ProjectSaverDeps` |
| While the start's list holds the place, the panel's controls are off | `listHolds` in `AdmissionPanel` |
| A dismissed re-link picker sets nothing while a run of the panel is pending | `handleRelink`, `pending` |
| After a run's own Cancel, opens of its side stay blocked until it has settled | `blocks`, `settle` |
| A later open that is not blocked answers a standing question with no | `confirmOpen` |

**Reuse lookup,** run by the custodian for the first draft: no prior art is recorded for a re-link, for choosing the data file again, or for a file that differs from what a project recorded.

**Not established:** see 2.6 and section 6.

## 1. What this form may and may not claim

**It may claim:** while a project opened by Open project is on the map, the user can choose another data file for it, before and after a save, in one step; a refused file leaves the map as it was; every other second open is refused as today.

**It may not claim:** that the app knows which file is right; that a wrong choice can be undone; any time or cancellation figure; that two processes can share a project; anything for a project first saved in this window and not reopened.

## 2. The change

### 2.1 Kernel: the lock already held is shared

`SavedProject` keeps its lock as `Arc<ProjectLock>`. In `open_project`, after `release_ended` and only when the call carries a `relink`, the kernel looks under the `saved` mutex for an entry of the same identity whose folder is the same, compared as `is_known` compares folders. If there is one, the new open takes a clone of its lock. If there is none, `try_lock` decides as today.

| Moment | Rule |
|---|---|
| Refusal, cancel or failed write | only the clone goes; the earlier entry and its lock stand. If the earlier open's session has ended, `release_ended` has dropped its entry before the look: the call then takes the lock itself, and a refusal frees it, as today |
| Success | both entries stand, each under its dataset's name, so a save of either finds its project |
| The page closes the earlier dataset, as at every open | `release_ended` drops that entry; the later one keeps the lock |
| Neither stands | the lock is free |

The look comes before `try_lock`, so another thread cannot remove the entry between a refusal and the look. The mutex is not held during the engine's open. An entry whose session has ended is dropped by `release_ended` before the look, as today: then `try_lock` decides, and a refusal leaves the lock free. The doc comments that say a refusal, a close or a dropped entry frees the lock, or that one open holds it, say that it goes when no other open of the project holds it. They are, in `kernel/src/project/mod.rs`: the module header, `_lock`, `release_ended`, `OpenFailure`, `OpenElsewhere`, `open_project` (step 3 and the last paragraph), `open_project_command`, `reply_of` and its guard. In the shell: `close_dataset` and `save_project` in `commands.rs`, and `admitProject` in `openProject.ts`.

**The way without a kernel change is not taken:** by the ruling, it opens every file twice and can leave the chosen file on the map without the project.

**Portability:** the sharing is inside one process. No second lock is asked of the operating system, so no platform rule on locking one file twice is met.

### 2.2 ADR-036: a draft for the human

ADR-036 is accepted and is only appended to. **The human alone answers this text,** in one draft with the matter of the renumbered file (ADV-2026-12-31-32 item 5). **Nothing of this piece is built before that answer.** The number is the one free on that day.

```
## Amendment __ — a reopen with a data file the user chose, while the project is open (____-__-__)

Appended after acceptance. It is read with Amendment 1, item 3, on `open.lock`, and makes one exception to it.

1. A reopen that carries a data file the user chose is not refused for the reason that the same process already has that project open from the same folder. It can still be refused for any other reason, and the earlier open then keeps the lock. When it succeeds, both opens hold the one lock together and each can save. The lock is freed when neither open stands.
2. Every other second open of the identity, in this process or in another, is refused by name as before.
```

### 2.3 Protocol

`SKP-V0.md`: section 12.3's bullet on `relink` gains the third case in which a client sends one; its bullet on the open, and the row of `skp.project_open_elsewhere` in 12.4, gain the exception; section 8 gains a dated note. **The version literal does not change:** no key, value, code or message is added. The note says openly that one answer of the kernel changes, from a refusal to an open. The section 8 note of 2026-12-26, by which a filter refused until then is admitted, is the precedent for a refusal that becomes an answer with no new literal. The doc comments of `OpenProjectRequest` and `project_open_elsewhere` follow. The data plane is untouched.

### 2.4 Shell

**The place** is that of ADV-2026-12-31-36 item 3, in place of "beside the notice": the Layers panel, whether or not the data differs.

- `AdmissionPanel` keeps `standing: {dataset, folder} | null`, set when a reopen is admitted, apart from the panel's `state`. A refusal, a Cancel and a dismissed picker do not clear it.
- A pure function `standingRelink(state, standing, datasetOnMap)` gives the offer, with `answer` and `relink` both null as its base. It gives none when another dataset is on the map, or when `relinkOffer(state)` already gives one: never two choices of a data file at once.
- It is drawn last in the panel: P1, then a button with today's `RELINK_CHOICE`. The button is off while an open is in flight or the list holds the place.
- The press calls `handleRelink`, so picker, question, open, liveness and Cancel are those of today, but for one thing: a dismissed picker of this choice sets nothing, so a refusal, a form or a question in the panel stays. The button has a class of its own, so that R10 still finds the refused block's button and no other. The hook `e2eRelinkFile` reads this offer when `relinkOffer` gives none, and its comment in `e2e-test-surface.ts` says so.
- For a run of this choice, P2 stands where `REOPEN_REFUSAL_NOTICE` stands at the start of a refusal's line; the rest of the line stays. S-PANIC does not begin with that sentence and stays whole.

**No save crosses the re-link.** `OpenRun` gains an optional mark for a run that re-links the project on the map. The press of the choice makes it. After such a run, the press of the choice by row position makes it again if the project is still on the map; if not, that is an ordinary reopen, as today.

1. `ProjectSaver` gains `running(dataset)`: a promise that ends with the running save of that dataset, or null.
2. For a marked run, `confirmOpen` looks at it at the head of each pass of its loop. If a save runs, it waits for it and starts the pass again. After a save that was written, the pass starts once the values it sent can be read as the view's baseline, so no question comes up for what was just saved. After a save that was refused or wrote nothing, or when the data of the press is no longer on the map, the pass starts at once. During the wait the panel shows P3 with a button Cancel; no place is held, so nothing else is locked. That Cancel ends the wait and drops this open. So does any later open or re-link that passes the first step of `confirmOpen`, also when it has ended before the save does: the last press counts, as while a question stands. A second press of this choice ends the wait of the first at that press, before its own picker opens: a save that ends meanwhile then cannot open the first file while the user chooses the second. If that picker is dismissed, no re-link is left waiting. The mark also carries the dataset that was on the map at the press: at every pass a marked run looks whether it is still there, and is dropped if not, whatever took it off the map. Such a drop shows no note, since S6 would say that the other open had not ended. P3 goes when the wait ends, however it ends. A waiting run has not taken the place, so it leaves nothing there. The wait has no bound of its own.
3. While a marked run holds the place, Save project is off: the button is disabled; App passes no `onSaveProject`, so the command bar's entry is unavailable and `StudioLayout` does not change; and `handleSaveProject` asks `openPlace` itself and starts nothing. It reads no rendered value, since the save hook's effect keeps the function of the first render. After its own Cancel, or at its end, Save is back.

A wait for a save of another dataset is not made: its folder picker could stand open.

### 2.5 Words

**P1, P2 and P3 are placeholders,** in the advisor's words until the human has seen them (ADV-2026-12-31-53, items 2 and 4). Item 131's words are ruled there (item 5). Item 69's sentence passed both form gates and is not ruled.

| | Where | Words | Clause check |
|---|---|---|---|
| P1 | above the button | "[P6 placeholder] To open the project on the map again with another data file:" | the press sends the same folder with a `relink` |
| P2 | start of a refusal's line | "[P6 placeholder] The project was not opened with the file you chose. The map was left as it was." | a refusal leaves App's `admitted` as it was |
| P3 | in the panel, during the wait | "[P6 placeholder] The project is being saved. The file you chose is not opened before that save has ended." | no `open_project` goes out before `running(dataset)` has ended |

**Item 131, proposed whole:** "**When you choose another data file for a project, nothing asks whether it is the right one.** While a project that you opened with Open project is on the map, the Layers panel offers the choice again, before and after a save, except while it offers to choose the data file of another project. A save over a wrong file records that file, with the map view and the style shown then: if that file has no column for the saved Colour by, the saved Colour by is lost, and choosing the right file does not bring it back. When the project's file does not hold the place of its data, as when the data is outside the project folder, this computer keeps your choice as soon as the project opens, saved or not, and uses it for every folder you said is the same project. While the chosen file is opening, the project cannot be saved. If the file that Open project would use is there but cannot be opened, no choice of another file is offered: move or rename that file, and open the project again."

Clause check, in order: `confirmOpen` asks about changes and exports alone, and S12 comes after the open; `standing` and `standingRelink`, which gives none beside `relinkOffer`; `DatasetRef::linked` in `Projects::save`, with the view and the style that `handleSaveProject` sends; `readStyleDocument` drops a Colour by whose column the file lacks, so the save writes a plain fill; `open_project` writes `locations.json` before it replies, `data_at` reads it in case B, and `record_dir` keeps it by identity; rule 3 of 2.4; `relinkOffer` gives none for `ENGINE_REFUSAL_NOTICE`. For the source comment: a recorded place whose metadata cannot be read is refused as missing, and there the choice is offered.

**Item 69, last sentence, proposed:** "A data file that you choose for a project is opened as you chose it, with no check of the names on its path." `check_inside` is not called with a `relink`.

Items 62, 71, 72 and 73, read again: each stays true, no change. Item 76's two bullets on a recovery list that moves were measured without this control, which stands above that list and goes when other data is opened: the build measures them again with it, or the item says that they were measured without it.

**The question S1 stays as it is** (ADV-2026-12-31-53, item 10). It says that the filter of the data on the map is gone. At this re-link the project's saved filter is applied again (`handleReopened`). The unsaved changes are gone, so the warning holds.

### 2.6 The ruling's three questions, answered from the code

**(a) After a save, is no notice, and so no choice, left? Yes, on main.** `Projects::save` builds the reference from the open dataset (`DatasetRef::linked`), so the wrong file's facts become the recorded ones. At the next open `check` is empty and `reopenApply` raises neither S10 nor S12. `relinkOffer` gives nothing in the state `admitted`. In the same open, the earlier notice stays in Problems and has no button. After piece 1 of the renumbered file, a save not yet answered keeps the earlier facts, so a line does stand at the next open; it still offers no other file. The standing choice holds in both worlds.

**(b) Can anything the user has be lost on the twelve cases? Nothing that the question has not named first,** but for what this list says openly:

- Changes made after the open began are lost, as at any open. Item N of turn 2 says so.
- In case B the machine's note of the earlier file's place is replaced at once. The file is untouched and can be chosen again.
- A save after a wrong choice writes the wrong file's place and facts into `project.spatial`, as every save does. The filter is kept. The style and the view are those on the map at the save: where the wrong file has no column for the saved Colour by, or the saved view did not apply, the saved ones are replaced, and the right file does not bring them back. Notice O-18 says so for the Colour by before the save; no line says it for the view.
- The selection, the camera, filter text not applied and a filter still being checked go without a question, as at any open.
- If `describe` fails after the open, the refusal shows, yet in case B this machine has already noted the chosen file (`admitProject`). That is so for every re-link today.
- An unanswered offer of an earlier run's changes stays. It is made again after the re-link. The kernel knows the data by its identity in the project file, which a chosen file takes over (`bindable`), so Recover works over a wrong file too, and that Recover names no difference; only S12, at the open, does. This run then holds those changes: a later re-link asks first where they differ from the project's values, and after Open anyway they are not offered again in this run, and a normal close removes them.

**(c) Can a running save land after the reopen has read the project file? On main's code, yes. With this form, no save of this window can in a re-link made by this choice, but for what 2.7 names.** Open project keeps the fault: while a save of a project still runs, other data is opened and then the project again. That is not cured here. `open_project` reads `project.spatial` first and only later waits, in `release_ended`, for the mutex that `save` holds. The shell runs both commands on blocking threads. The user would then have the new save on disk, and the filter, style and view from before it on the map; the next save would write the older ones over the newer. The same follows from a save that begins during a slow re-link. Rule 2 of 2.4 ends the first way, rule 3 the second. What is left is in 2.7.

No question needs a run to be answered. S3 and S4 show (c) and R11 shows (a) in the built app.

### 2.7 What stays open, and what is given up

**Source comments, `governance/AUTONOMY.md` section 31:** after its own Cancel, an open can still be admitted (L9 of turn 2), and a save begun in that moment can cross it; that moment is the whole open when the Cancel arrives before the kernel has registered the key; a save of the earlier dataset that still runs after such an admission is not seen by `running`, which is asked about the new one; when a cancelled Recover of the start's list is admitted during the wait, P3 stands over that data until the save has answered, and the re-link is then dropped; a project's Recover pressed during the wait does not pass `confirmOpen`, so it can be in its call when the re-link goes out, and its reply is then dropped, as the comment of `handleRecovered` says of any open; another client of the kernel could save without rule 3, and the shipped app has none.

**Given up:**
- A place beside the notice: after a save there is none.
- A second read of `project.spatial` inside the kernel: it would catch a save that began earlier and miss one that begins later.
- A choice for a project first saved in this window: it gets one after Open project.
- A choice where the recorded file is there and cannot be opened: item 131 says what to do.
- Asking whether the chosen file is right: S12 names what differs, after the open.

### 2.8 Where it meets its neighbours

| Neighbour | Where the two meet | Which first |
|---|---|---|
| The saved-here mark | Both edit `open_project` in `kernel/src/project/mod.rs`: that form its call of `reopened`, this one the lock above it and the entry below it. Different lines. This piece makes its row 8 easy to reach: recorded changes, a re-link over them, then a save, shows the line that the save has no saved-here mark, and after a crash the next open can offer the changes left behind | that one, as ordered |
| Piece 1 of the renumbered file | Its rule in `Projects::save` keeps the earlier facts until the user answers. A re-link here is a reopen like any other and must pass that rule with its own entry. Its line L1 stands in the strip and in Problems by the design page, with a button; this order places line and button in Layers. If in Layers, two buttons stand near each other: one takes this file, one takes another. They go to the same sitting | either; the later reads the other again. If this one is second, answer (a) is tested with L1 present, and item 131's sentence on a save over a wrong file is read again, since that rule keeps the earlier facts |

## 3. Cases and predicted outcomes

| # | Step | Today | After |
|---|---|---|---|
| 1 | B, wrong file, not saved, choose the right one | no choice | opens; this machine notes the right file |
| 2 | B, wrong file, saved, opened again | no choice, no line | the choice stands; opens |
| 3 | A, wrong file, not saved | Open project again, after other data | the choice stands; opens |
| 4 | A, wrong file, saved | no choice | the choice stands; the next save records the right place |
| 5 | wrong file, no difference seen | no line, no choice | the choice stands |
| 6 | picker dismissed, or Keep this view | no such step | nothing changes, the choice stays |
| 7 | the chosen file is refused, or Cancel | no such step | map and project stay, and so does the lock, but for the ended session of 2.1; the choice stays |
| 8 | Open project on the project already open | refused, S9 | the same |
| 9 | a re-link while another process holds the project | refused | the same |
| 10 | a re-link from another folder of the identity | refused | the same |
| 11 | other data is opened | no choice | the choice goes |
| 12 | a save runs at the press; a save is tried during the re-link | the two can cross | the open waits for the first, under P3, and is dropped by P3's Cancel or by a later open; Save is off for the second |

In cases 1 to 5 the question of turn 2 stands first if the view holds unsaved changes.

**Fixtures:** the kernel tests write their own (`f1`). R11 copies the suite's fixture into its own folder with a later time stamp, so that S12 must name the time.

## 4. Tests, each with the mutation that makes it red

The line a test fails on is named by its assertion; the worker writes file and line into the test's comment.

| Test | Holds | Mutation | Fails on |
|---|---|---|---|
| **`kernel/tests/project_reopen.rs`** | | | |
| K1 | cases 1, 3: with the project open, a re-link from the same folder opens; `locations.json` names the new file; both opens then save | the look for the own entry gives none | `opened(...)` around the second call: it meets `OpenElsewhere` |
| K2 | the earlier open still saves after the re-link | the earlier entry is removed when its lock is shared | the save of the first open: it answers `FolderRequired` |
| K3 | after the first is closed and `release_ended` has run on the same `Projects`, another `Projects` is still refused; after the second is closed and `release_ended` has run again, `lock_free` | the new entry is not kept | the assertion that the other `Projects` meets `OpenElsewhere` after the first close |
| K4 | cases 9, 10: another `Projects` with a `relink`, and a copy answered `same` with a `relink`, are refused | the folder is not compared | the assertion on the copy |
| K5 | case 7: a chosen file that is missing is refused; `locations.json` is byte for byte as before; the first open saves; another `Projects` is still refused; once the first open is closed and `release_ended` has run on the same `Projects`, `lock_free` | `locations.json` is written before the host's open; for the last clause, a refused re-link keeps its clone | the comparison of its bytes; for the last clause, `lock_free` |
| **`AdmissionPanel.test.ts`** | | | |
| S1 | `standingRelink`: offered over its own dataset; none over other data, with none standing, or beside `relinkOffer`'s | the dataset is not compared | the null for other data |
| **`App.reopen.test.tsx`** | | | |
| S2 | cases 6, 7: with another file's refusal in the panel, a dismissed picker sends nothing and the refusal stays (its own mutation: the cancelled note is written as for S11); the call carries folder and file; after a refusal P2 stands with the rest of the line, the dataset is the same, the choice is there; with another file's refusal and form in the panel, a dismissed picker leaves both | `standing` is cleared at a refusal | the assertion that the button is there after the refusal |
| S3 | case 12: with a save held, no `open_project` goes out until the save has answered: once with the save begun before the press, once with it begun while the question stands. P3 stands until the save has answered and is gone after it, and what was saved brings up no question. A held save that is then refused ends the wait too: P3 goes, and the question about the changes comes up | `running` is looked at only before the first question; for the saved values, the pass starts as soon as the save answers; for the refused save, the wait ends only at a new baseline | the count of re-link calls before the release, second case: expected none; for the saved values, that no question is on the screen; for the refused save, that P3 is gone |
| S4 | case 12: during the re-link, and during its retry by row position, Save is disabled, the command bar's entry is not available and the hook sends nothing; after Cancel it is enabled | the retry is taken without its mark; for the hook, `handleSaveProject` reads a rendered value | the assertion that the button is disabled during the retry; for the hook, the count of saves sent: expected none |
| S5 | P3 and its Cancel stand during the wait; the re-link is dropped (a) by that Cancel, after which P3 is gone and Save and the choice are on; (b) by a later open that has ended in a refusal before the save answers (after an admission, (d) would drop it too and hide the mutation); (c) by the press of a second re-link: the save answers while the second picker stands, no re-link goes out until that picker has answered, and its file is the one opened; (d) when other data was opened while its own picker stood | (a) the Cancel takes P3 away and the wait goes on; (b) a later open does not drop the waiting run; (c) the second re-link drops it only once its picker has answered; (d) the dataset on the map is not compared | (a), (b) the count of re-link calls after the save has answered: expected none; (c) the file of the first re-link call; (d) the count of re-link calls after the picker has answered: expected none |
| **App window, `e2e/reopen.mjs`** | | | |
| R11, after R9 | cases 1 and 2 from the real shape: P2 is open; the hook re-links it to another file, S12 names the time; it is saved; other data and P2 are opened, no such line stands, the choice does; the right file is chosen, and `locations.json` names it | K1's mutation | `expectAnswer` on the first re-link: it reads `skp.project_open_elsewhere` |

R11 is the end-to-end test of the seam between shell and kernel. K-O4, K-O26, W-4 and W-9 send no `relink` over a held lock and stay as they are; so do T-4 and R4, and `relinkOffer` itself.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; every test green at the final commit; every mutation red on the assertion named.

**Declared unchanged:** the engine; the project file's format and the session record; every other refusal of a second open; what a reopen applies; the words S1 to S12; `capabilities/` and the Tauri commands; the data plane.

**Each of these stops the build and goes to the custodian:**
1. A second open without a `relink`, or from another folder or process, is admitted.
2. The lock is free while an open of the project stands, or held when none does.
3. The `saved` mutex would have to be held during the engine's open.
4. A save lands between the reopen's read and the admission in S3 or S4.
5. Turn 2 as merged lacks a rule of section 0.
6. An existing assertion would have to change.
7. The wire needs a new key, value or code.
8. The human's answer on ADR-036 differs from 2.2 in meaning.

**Falsification.** The form is wrong if, with the project open from its folder in the shipped app, a user can lose saved or unsaved work through this choice in a way that 2.6 and 2.7 do not name.

## 6. Instruments

All are assertions: calls, replies, bytes, elements. No timing is measured and none is claimed. Not shown by any test: how the control looks at the panel's width, which is the operator's row; and a truly slow save on a network folder, which S3 imitates with a held reply.

## 7. Declared values and ceilings

No constant is added. Lines are added plus removed, by `git diff --numstat origin/main...HEAD`, without this form.

| File | Lines |
|---|---|
| `kernel/src/project/mod.rs` | 60 |
| `kernel/tests/project_reopen.rs` | 195 |
| `protocol/skp/SKP-V0.md` | 22 |
| `protocol/skp/src/v0/commands.rs`, `error.rs` | 4, 3 |
| `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` | 12 |
| `frontends/shell/src/admission/AdmissionPanel.tsx`, `openPlace.ts` | 105, 16 |
| `frontends/shell/src/project/saveProject.ts`, `reopenNotices.ts` | 18, 13 |
| `frontends/shell/src/App.tsx` | 62 |
| `frontends/shell/src/admission/AdmissionPanel.test.ts` | 40 |
| `frontends/shell/src/App.reopen.test.tsx` | 205 |
| `frontends/shell/e2e/reopen.mjs`, `e2e/README.md` | 60, 6 |
| `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` | 11, 8 |
| `frontends/shell/src/e2e-test-surface.ts` | 3 |
| **18 files** | **843** |

ADV-2026-12-31-53, item 9, says 840; the rows add up to three more. Two files stand outside the rows, changed in comments alone for 2.1: the shell's `commands.rs` and `openProject.ts`, about 8 lines. With them the piece has 20 files.

**Ceiling: 1,010 lines and 21 files.** The 21st is `frontends/shell/src/look.css`, if the new block needs a line there. That line is entered only while no other open piece changes that file, or after that piece has merged; the piece of three looks changes it (ADV-2026-12-31-54). A file may pass its line by a third inside the sum. An overrun is recorded as class 8, and no line of this table is edited to match.

## 8. Block on sight

1. Any code before the human's answer on ADR-036, or a changed line in its accepted text.
2. A lock shared without a `relink`, across folders, or by a second lock on the file.
3. The earlier entry changed or removed by the re-link itself.
4. A re-link of the project on the map that goes out while a save of it runs, or a save that starts while that re-link holds the place.
5. A wait for a save that holds the place, that shows nothing or has no Cancel, or that goes on after a later open, ended or not.
6. An open that does not pass `confirmOpen`.
7. Two choices of a data file on the screen at once; the choice shown over other data.
8. P1, P2 or P3 without its placeholder mark, or called the human's words; item 131 in other words than the ruled ones.
9. A sentence of the human's changed; an existing assertion weakened.
10. A new version literal without a new key, value, code or message.

## 9. Gates

**Form gates,** architect and reviewer. Both have read the first draft. Each reads the changed places once more, against its own findings (ADV-2026-12-31-53, item 1). The advisor then takes the amendment to the human.

**Build gates,** both, after: `cargo test` for the kernel and the protocol, fmt, clippy; typecheck, vitest, lint; `verify-cites`; section 4's mutations; `reopen.mjs`, `open-over-changes.mjs` and `recover.mjs`. The full set runs once, on the final candidate.

**Operator, one walkthrough row with a blank log:** open a project whose data is outside its folder, choose a wrong file through the real picker, save, open the project again, choose the right one. Is the choice found without help? Is it clear which file is on the map? Owed on macOS too.

| The human's rule of 2026-12-17 | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | P1, beside the button, says that the project on the map is opened with another data file. How many records that file holds is not known before it is opened, so no count is shown |
| "Scrolling never changes a control that is not open." | The piece adds two buttons, the choice and the Cancel beside P3. Neither holds a value that scrolling could change |
| "Opening a tool never moves the map." | The button and the picker leave the map as it is. Only an admitted project sets the view, as every reopen does |

**Posture.** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, which is Proposed, and ADR-020): changes nothing. What the page may call: changes nothing, since `open_project` with a `relink` is a call the page has today, and only the kernel's answer to one case of it changes.

**Other decisions, none changed:** ADR-006 (no step is recorded for an open, and no way back is promised); ADR-016 (a re-link refused for the file's `id` offers the choice by row position, with the file kept); ADR-018 (no figure for a Cancel); ADR-037 section 4 (both opens are opens of the page and end with it). docs/01: the wait does not block the canvas, says what it waits for and can be cancelled (principle 7); the kernel alone decides on the lock.

## 10. Amendments

### Amendment 1, 2026-12-31: the form gates and their closing, before any code

- **The text above is the third draft,** 34042 bytes, sha256 `d7ca9ce0634e846b1983c1539b8d82638641259b2cabde32b7e90978ef9a1992` with the words "None. Append only." in this section. The header and section 9 still speak of the second draft and of the reads to come; both reads have been made.
- **The first draft:** the architect BLOCK, the reviewer FAIL, two in all. ADV-2026-12-31-53 rules where they differ.
- **The second draft:** each gate read the changed places once. Both PASS WITH NOTES, and each closes every finding of its first gate. The reports: state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-narrow-read-architect.md and state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-narrow-read-reviewer.md.
- **What the third draft changes in the second:** eight places, in the words of those two reads, chosen by ADV-2026-12-31-55, and for `look.css` the condition of ADV-2026-12-31-54.
- **For both build gates:** a second press of the choice ends the wait of the first at that press, before its own picker opens (section 2.4, row S5). This rests on one reading, the architect's. The briefs of both build gates name it, and each gate says whether the build holds it (ADV-2026-12-31-55 item 4).
- **The amendment to ADR-036** goes to the human in one draft with the words for the renumbered file, or alone once the second turn of the question at an open has merged, whichever comes first (item 9 of the same ruling). Nothing is built before their word.
