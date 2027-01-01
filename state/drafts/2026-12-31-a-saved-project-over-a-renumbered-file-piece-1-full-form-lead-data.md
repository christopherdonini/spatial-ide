DRAFT: a save keeps the earlier facts of a changed file until the user has answered — files 20, ceiling 1100 lines, tests 720 of them; cases 24, changed 17; the kept facts live in memory, on the recorder's `Open`; new member of the project file none; protocol literal unchanged; tests 18; strings proposed 3; posture (a) changes nothing (b) changes nothing (c) changes nothing; waits for the human 2; questions for the advisor 0

# A save keeps the earlier facts of a changed file until the user has answered: full preregistration

- **Path when filed:** `governance/forms/kernel/A-SAVE-KEEPS-THE-EARLIER-FACTS-OF-A-CHANGED-FILE-FULL-PREREGISTRATION.md`.
- **Authority:** ADV-2026-12-31-32. The design is way (b) of `state/consults/2026-12-31-a-saved-project-over-a-renumbered-file-what-the-app-keeps-and-says-architect.md` ("the page"). This is its piece 1.
- **Drafted by** lead-data on the custodian's brief, from `main` at 0832f1d21. No test or build was run.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.
- **Nothing is built before the human has answered both points of section 15.**

## 0. Disclosure

**Node:** `a-saved-project-reopened-over-a-renumbered-edition-of-its-file`. **Grade: S2.**

**The fault.** `Projects::save` (`kernel/src/project/mod.rs`) builds the dataset entry with `DatasetRef::linked` from the open file. The first save after a reopen over a changed file thus replaces the facts that differed. The next `DatasetRef::check` finds nothing, and no line stands over a filter or colours that may name other features.

| Shown by a run (`state/consults/gates/2026-12-31-a-saved-project-over-a-renumbered-file-the-runs-tester-report.md`) | Only read |
|---|---|
| Filter, card and colours fall on other features after a renumbered edition | Every "after" in section 2 |
| The general sentence stands at the first reopen, and not at the next one after a save | Cases 11, 13 to 18 and 20 to 24 |
| The renumbered edition differed by its time stamp alone | How L1 looks in the strip |

**Prior art,** the lookup as it came:
```
No prior art recorded for "keep earlier file fingerprint until user confirms changed source data in saved project". Research it before planning an implementation.
```
From knowledge, not from a source: the desktop GIS programs I know of keep a path and read the file afresh at each open, and I know of none that keeps a fingerprint until the user confirms.

## 1. What this form does not claim

It does not claim to tell a renumbered file from an honest update, or to see an edition that keeps its size, time stamp and footer. It gives no performance number. It adds no command, no refusal and no OS-dependent feature. Recover and the session record's header are piece 2. All that the page's section 10 leaves out stays out.

## 2. The cases

"Kept": the save writes the facts that the project file held at the reopen. "Current": those of the open file. S10 and S12 are today's two sentences (`reopenNotices.ts`). "Reopen" is over a file whose `observed` differs, unless the row says otherwise.

| # | Case | Today | After | Decided by |
|---|---|---|---|---|
| 1 | reopen, save, open | current; next open silent | kept; S10 with L1 at both opens | `StepRecorder::earlier_kept` |
| 2 | reopen, press, save, open | as 1 | L1 goes at the press; current; next open silent | `record_step` |
| 3 | pressed, not saved | S10 at the next open | S10 with L1 again: the file was not written | `open_project` |
| 4 | filter changed or cleared alone, save | current | kept if a saved Colour by is still unanswered, else current | `record_step`, `earlier_kept` |
| 5 | Colour by changed or ended alone, save | current | the same, the other way round | same |
| 6 | both changed, save | current | current; L1 goes with the second | same |
| 7 | project with a filter only, or with colours only | current | 1 and 2 for that one part | `open_project` |
| 8 | project with neither, also with cards that are all off | S10; current | the same | `open_project` |
| 9 | two saves, unanswered | current | kept both times; a save ends nothing | `earlier_kept` |
| 10 | zoom, opacity, outline, a refused step, then save | current | kept: none of them ends a part | `record_step` |
| 11 | second folder. A later save ignores `folder`, so this is a hand copy answered `same` or `copy` | current at its first save | as 1: the copy carries the file's facts | `open_project` |
| 12 | same file, new time stamp alone | S10; current | as 1. One press and a save end it | `DatasetRef::check` |
| 13 | changed twice between saves | compared with the last save | compared with the kept facts; if the first file is put back, silence, and rightly | `check` |
| 14 | re-link to another file | S12; current | S12 with L1; kept until answered | `open_project` |
| 15 | another file chosen while the project is open (piece not built) | no such step | as 14: it is a reopen with a `relink` and gets its own `Open` | `open_project` |
| 16 | reopen in the same run | S10 or silence | new handle, new `Open`, set from the file | `StepRecorder::reopened` |
| 17 | the file changes while it is open | session ends; save and steps refused | the same; the next open checks the file's facts | `require_live` |
| 18 | Recover of the project's own record | current | L1 stays; recovered steps are no answer; kept | `recovery.rs` never calls `record_step` |
| 19 | Recover at a start | R-S4 once; the first save writes current | **the same until piece 2** | `adopt_new` |
| 20 | edition with the old size, time stamp and footer | silence | the same, **not covered** | `check` |
| 21 | only the CRS or identity claim differs | S10; current | the same | `open_project` |
| 22 | saved Colour by not restored (O-18), or style not shown (W-STYLE) | current | colours do not count: the workspace saved holds no match | `earlier_kept`, `earlierAtReopen` |
| 23 | an earlier version of the app saves the project | current | the same: the trace goes | that version |
| 24 | Save pressed before the answer's step has replied | current | may be kept; then L1 comes once more. AUTONOMY section 31, no test | `record_step` |

**After case 4 or 5 is saved, both parts are asked about again.** The file cannot say which was answered, since that would be a new member. L1 therefore says "or both".

## 3. The change

### 3.1 `kernel/src/dataset_ref.rs`

Two `pub(crate)` methods on `DatasetRef`: `observed(&self) -> &SourceObservation`, and `with_observed(self, observed: SourceObservation) -> DatasetRef`, which replaces that member and nothing else. Locators and admission are written as today.

### 3.2 `kernel/src/session_history.rs`

1. `pub(crate) struct Earlier { observed: SourceObservation, filter: bool, colours: bool }`. Each bool is true while that part is unanswered.
2. `Open` gains `earlier: Option<Earlier>`, memory only, `None` in `State::open`.
3. `reopened` gains a last parameter `earlier: Option<Earlier>` and stores it.
4. `record_step`: directly after `rec.reached.note(..)`, so only for a step that was written, `StepIntent::FilterApply` sets `filter = false`, and `FillColor` or `FillColorMatch` sets `colours = false`, on `state.open(name).earlier`. Nothing else ends a part.
5. `pub(crate) fn earlier_kept(&self, open: &str, filter: bool, colours: bool) -> Option<SourceObservation>`. The arguments say what the workspace being saved holds. It answers the facts when (`earlier.filter && filter`) or (`earlier.colours && colours`), else `None`. It changes nothing.

### 3.3 `kernel/src/project/mod.rs`

1. `open_project`, before its call of `reopened`: `earlier` is `Some` when `check` is `RefCheck::Differs` with a non-empty `observed` and the file holds at least one part. `filter` is `workspace.filter.is_some()`. `colours` is whether the style's `fill_color` is a `style::Value::Match`. `observed` is cloned from `file.dataset`. No branch for a re-link, `same` or `copy`.
2. `save`: `DatasetRef::linked` stays and keeps its refusals. Then `earlier_kept(name, ..)` is asked with the same two questions about `workspace`. On `Some(o)` the reference becomes `reference.with_observed(o)`. Then `judge`, as today. The lock order (`saved`, then the recorder's state) is that of `dataset_uri` in the same function.
3. The doc comments of `save` and `reopened` say so.

**The answer** is one `filter.apply` step or one `fillColor` step with the value in force, through `record_step`. The kernel knows it by the step. A script answers in the same way.

### 3.4 Shell

New file `frontends/shell/src/project/earlierFile.ts`: the three strings and four pure functions.

| Function | Rule |
|---|---|
| `earlierAtReopen(dataset, reopened, style)` | `{dataset, filter, colours}`, or `null` when `check.observed` is empty or both parts are absent. `filter`: the saved filter is not null. `colours`: the applied style has a `fillMatch` |
| `afterRecorded(state, dataset, intent)` | ends the part as 3.2 item 4 does; another dataset changes nothing |
| `standing(state, dataset, filter, fillMatch)` | L1 stands when (filter unanswered and a filter in force) or (colours unanswered and a match in force): the kernel's rule at a save |
| `answerSteps(state, filter, applied, style)` | the steps the button sends: the filter in force unless it is marked as not applied; the match in force, as `styleTransitions` spells it |

`App.tsx`:
1. State `earlier`, set in `handleReopened`. It holds its dataset, so any other open hides it.
2. The step queue's `send` awaits `recordStep(..)` and then calls `setEarlier` with `afterRecorded`. This one place serves the button, Apply, Clear, the cards and Colour by. A refused or unsent step leaves L1, and the record notice stands as today.
3. The button enqueues `answerSteps` on the existing queue. It reads `notAppliedMarkRef` at the press. It issues no map request and changes no view value.
4. The button is absent when `answerSteps` is empty or the session has ended. L1 stays.

`ConditionView` and `ProblemsTab` gain an optional prop `beside`, a function from a condition to a node, drawn below the condition's text. App gives a node only for the condition of route `reopen-notice`, ordinal 0, of `earlier.dataset`. `reopenApply` pushes S10 or S12 first, so that is always its element. No route is added and the order does not change: a save's line takes the strip as today, and the pair moves to Problems. `ConditionView`'s head comment, "It adds no remedy and no button but the owner's Dismiss", gains this exception.

`PublishControls` gains `coloursUnanswered` and shows L2 below the selection sentence. It disables nothing.

### 3.5 The page's two points

**A filter that is marked as not applied is not sent by the button** (`answerSteps`). **The line names at least one of the two** ("its filter, its Colour by, or both").

## 4. What the user reads

All three are placeholders for the human's sight. The reviewer tries them against the code before they are ruled.

| | Where | Proposed words | Untrue when |
|---|---|---|---|
| L1 | below S10 or S12, strip and Problems | "[P6 placeholder] This project's filter, its Colour by, or both were saved when the project recorded other facts of its data file than this file has. The app cannot tell whether numbers or codes in the file were given out anew. Check on the map that they still stand for the features you meant." | the only unanswered part in force is a filter or match that was never saved: brought by the project's Recover, or changed here with its step refused (the record notice then stands too) |
| button | under L1 | "[P6 placeholder] Use what the map shows with this file" | the map has not drawn yet. It is true where "use these" is not: a filter not applied is not on the map and is not sent |
| L2 | Export, while the colours are unanswered | "[P6 placeholder] This project's Colour by was saved when the project recorded other facts of its data file than this file has. Check the colours on the map before you export." | as L1, for a match |

L1 does not say "an earlier version of the file": that is untrue after a re-link and after a new time stamp alone.

**The human's sentence** "The project opened with the current data. The data differs from what the project recorded when it was saved." stands where it stands today, whole, with L1 beside it. The form holds for both answers:

| | No: it stays (built unless they say yes) | Yes: L1 takes its place |
|---|---|---|
| Code | as section 3 | after an open without a re-link, while L1 stands, `ConditionView` leaves out S10's text, and L1 ends with S10's `{parts}`. `reopenNotices.ts` exports its builder for them (file 21) |
| After the answer, before a save | S10 stands alone | S10 comes back: it is still true |
| No saved part, or a re-link | S10, or S12 | the same |
| Tests | A1 expects both texts | A1 expects L1 with the parts and no S10, and S10 again after the press. No other test differs |

## 5. The two opposite errors

**(a) Asked for ever although all is well.** One press and one save end it (K2). A change of the part ends it too. A project with neither part is never asked (K4). What remains:
- two computers that give one shared file different time stamps ask each other again after each save;
- a session history that cannot be written refuses every answer, and the record notice says so;
- cases 4 and 5 ask once more about the part already answered.

**(b) The trace is lost without the user's word.** Only a written step of the two kinds ends a part (K1, K2). What remains is cases 19, 20 and 23, and a project that was already saved over the new file by an earlier version.

| Cases | Why not (a) | Why not (b) | Test |
|---|---|---|---|
| 1, 3, 9, 10, 13 | a press ends it; an equal file is silent | a save ends nothing | K1, A5, E-KEPT |
| 2, 6, 7, 12 | current facts are written | only after the step | K2, A2, E-KEPT |
| 4, 5 | the second answer ends it | the other part holds the facts | K3 |
| 8, 21, 22 | nothing is kept | nothing doubtful is saved | K4, U1 |
| 11, 14, 15, 16 | the same press | the facts come from the file at each reopen | K5 |
| 17, 18, 24 | the next press ends it | nothing is written, or it is kept | by reading |
| 19, 20, 23 | never asked | **open**, named in item 132 | none |

## 6. The neighbours

**The question before an open** (`AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md`, second turn) compares cards and style with a baseline. It reads no file facts. **A project with an unanswered line is not "changed"**, and a press changes no view value, so neither brings that question up. An unasked open loses nothing: the file still holds the facts. If that turn never comes, nothing here changes. If it merges first, this piece's app tests that open over an edit answer its question.

**The saved-here mark:** `differs` compares filter and style only. After a press the steps equal the saved values, so the mark is written. A crash after a press and before a save makes the next open offer to recover a step that changes nothing; that offer is harmless.

**`ANOTHER-DATA-FILE-CAN-BE-CHOSEN-WHILE-A-PROJECT-IS-ON-THE-MAP-FULL-PREREGISTRATION.md`:** either may go first. If this piece is first, that one takes in two things: its R11 expects no line at an open after a save over the wrong file, which holds only when the project has neither part or the user answered; and its words for item 131 on such a save are read again. If it is first, this piece reads its `open_project` again and changes R11 by an amendment before the edit.

**Order:** after the saved-filter piece (merged), before the form of the project lost before a save, which takes in piece 2.

## 7. The amendment to ADR-036

Appended at the end of the file. Nothing above it changes. The number is the one free on that day.

```
## Amendment __ — a save after a reopen over a changed file keeps the earlier observation until the user has answered (____-__-__)

Appended after acceptance. It is read with §5, on `observed`, and makes one exception to it.

1. When a project is opened from its folder and the check names a difference in `observed`, a save of that open writes back the `observed` that the project file held at that open, as long as the saved workspace holds a filter that the file held a filter for, or a fill colour by a match that the file held a match for, and no step of that open has been recorded that set it. Every other save writes the observation of the open file, as §5 says.
2. The filter is answered by a recorded `filter.apply` step, and the colours by a recorded `style.set` step on `fillColor`, also when the step sets the value already in force. No other step and no save is an answer. What was answered is not written to the project file: a later open whose check names a difference asks about both again.
3. So `observed` in a project file can be that of an earlier open than the one saved. It stays a change detector and raises no grade. `resource` and `admission` are written as before, and a session history carries the observation of the open file, as before.
4. No member is added and `version` stays 1. A version that does not know this amendment reads the file, and its own save writes the observation of the open file.
```

**The other amendment that waits** (2.2 of the form on another data file) speaks of `open.lock` and Amendment 1 item 3. This one speaks of §5. They share no sentence and can stand side by side in either order; the first to land takes the lower number.

## 8. The documents

**Item 132 of `KNOWN-LIMITATIONS.md`,** clause by clause:

| Its words | After |
|---|---|
| "**When a saved project's data file is replaced by a version whose features carry new numbers or codes in the same column, a filter, a filter card or a Colour by saved on that column can then stand for other features, or for fewer**" | true |
| "Open project uses them as they were saved, without saying so, and about the replacement it says at most that the data differs from what the project recorded when it was saved" | first clause true, the rest not |
| "saving the project then records the new file, so that the next open of that file, unchanged, says nothing" | not true until answered |
| "before you save, check the filter, the cards and the colours against the new file, and change those that no longer mean what you meant." | good advice; "before you answer" |

**Proposed after the bold clause, for the advisor's ruling:** "Open project uses them as they were saved. When the size, the time stamp or the footer of the file is not what the project recorded, a line asks you to check them on the map. It comes again at each open until you have said that you use them with this file, or have changed them, and have saved. It also comes when only the time stamp differs. It does not come when the new version keeps the old size, time stamp and footer, for a filter card that is off when nothing else is saved, for changes that Recover brings back when the app starts, or when an earlier version of the app has already saved the project over the new file. Before you answer, check the filter, the cards and the colours against the new file, and change those that no longer mean what you meant." Its source comment names the new symbols.

**`protocol/skp/SKP-V0.md`:** the bullet "**Every save**" in 11.3 gains: "After an open whose `check` named a difference in `observed`, the recorded facts of the data stay those the file held at that open until a recorded step has set the filter and the `fillColor` match it held, as far as the saved workspace still holds them (ADR-036 §5)." Section 8 gains a dated note, no literal change, that says the same and that no key, value or command is added.

**Also:** `frontends/shell/e2e/README.md` (one step) and `frontends/shell/MANUAL-WALKTHROUGH.md` (one row, section 10).

**Searched for the words of S10, "renumber" and "data differs":** `docs/*.md`, `QUICKSTART.md`, the walkthrough, `kernel/README.md`. No other sentence there becomes untrue. ADR-036's Consequences sentence "no difference passes silently" stays true. Item 131 stays true. A search of the whole tree stopped at its time limit; the worker repeats it over `governance/forms/` and `kernel/RESULTS.md`, where the hits seen are records and are not edited.

**The human's, not touched:** S10 and its two parts. S12 is the advisor's, approved by the human, and is not touched either.

## 9. Tests

Each is seen red under its mutation and then restored; the worker records both.

| Test | Holds | The one change that turns it red |
|---|---|---|
| **`kernel/tests/project_reopen.rs`** | | |
| **K1, red today** | saved with a filter, file replaced by an edition with another seed, reopened, an opacity step, two saves: `observed` is the earlier one and the next `check` differs; with the first file and its time stamp put back, `NoChangeDetected` | `save` does not ask `earlier_kept` |
| K2 | a refused filter step ends nothing; the same filter recorded, save: current facts, next `check` silent | the filter part is not ended; second: it is ended before `prepare` |
| K3 | both parts saved: the filter's step alone keeps the facts; the match step as well makes them current | one step ends both |
| K4 | (i) the workspace saved no longer holds the part, no step: current; (ii) the file held neither, a filter without a step is saved: current | (i) `earlier_kept` ignores its arguments; (ii) `open_project` sets both parts always |
| K5 | after a re-link, and after the answer `copy`, a save keeps the facts | `earlier` is set only without a `relink`; second: only without an answer |
| **`earlierFile.test.ts`, new** | | |
| U1 | `earlierAtReopen`: no difference, claims alone, neither, each part, a match not restored | the saved style is read in place of the applied one |
| U2 | `afterRecorded`: both kinds end their part; opacity and another dataset do not | the dataset is not compared |
| U3 | `standing`: a part answered, a part no longer in force | what is in force is not read |
| U4 | `answerSteps`: a filter not applied is not sent; the match is the one in force | the mark is not read |
| **`App.earlierFile.test.tsx`, new** | | |
| A1 | S10 whole with L1 in one element, once in the page; after an unanswered save both are in Problems | `ProblemsTab` does not pass `beside` |
| A2 | the press sends the filter, then the match, on this dataset; L1 goes after the replies, S10 stays; no map request, no fit | L1 goes at the press (the replies are held) |
| A3 | a refused step: L1 stays, with the record notice | `send` ends the part in a `finally` |
| A4 | filter not applied and the only part: no button, L1 stands; with colours: the colours alone are sent; session ended: no button | `App` passes the filter as applied always; second: `sessionEnded` is not read |
| A5 | Clear alone leaves L1 and L2 while colours stand; One colour then ends both; an opacity change ends nothing | `send` does not call `afterRecorded` |
| **Existing files** | | |
| C1 `ConditionView.test.tsx` | `beside` stands under the text in both places; without it the element is as it was | `beside` is drawn in the strip only |
| P1 `PublishPanel.test.ts` | L2 shows only when told, and Export stays enabled | the prop is not read |
| **App window, `e2e/reopen.mjs`** | | |
| E-KEPT | section 10; the end-to-end test of the seam | K1's mutation |

That is 17 tests and one window step.

**Existing tests that touch today's behaviour.** None saves after a reopen over a changed file, so none pins the fault, and all stay as they are: `a_changed_file_is_reopened_with_each_differing_component_named`, `a_relinked_file_is_checked_against_the_observation_and_each_difference_named`, `a_copy_gets_a_new_identity_in_the_new_folder_and_its_own_links`, `a_save_after_a_reopen_keeps_the_project_and_dataset_identities_and_the_folder` (unchanged file) and, in `project_save.rs`, `a_saved_project_reads_back_in_the_line_oriented_form_from_a_real_open` (first save). In the shell, `App.reopen.test.tsx` lists notices only where no file fact differs, and the changed-file test of `reopenNotices.test.ts` stays. If one must change, the build stops.

## 10. Evidence in the app's window

**E-KEPT,** after E-REFUSED, in a folder of its own: copy the fixture, open it, apply a filter, save, open another file, move the copy's time stamp 60 s on, open the project. **L1 stands under S10.** Save; the file's `observed` is unchanged. Open the other file, then the project: **L1 stands again.** Press the real button; L1 goes and a `record_step` row is `ok`. Save, the other file, the project: **no notice.**

**The edition** is that copy with a later time stamp. In the runs the renumbered edition differed from the first by the time stamp alone, so the check sees the same. K1 uses an edition with really different values. No fixture on `main` changes; the suite copies its own, as E-CHANGED does.

**Also needed:** one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight; the whole of `reopen.mjs` and `recover.mjs` once on the final commit. **Not needed:** the six earlier runs again, a timing, a new suite.

**Operator, one walkthrough row, blank log:** two projects, one over an honest update and one over a renumbered edition, without saying which. What does the user look at before pressing? Owed on macOS too.

## 11. What would show the way wrong

| Met | What the project does |
|---|---|
| The trace does not survive: E-KEPT or K1 fails on the final build | the build stops; no merge; the form is read again |
| People press without looking: both projects of the operator's row are pressed alike | the result goes to the advisor; the page's way (e), which reads what each saved key finds, is due; item 132 stays |
| The time stamp alone makes the line routine: synced folders, two computers | the first report opens a piece on the time stamp; nothing is weakened here |
| An edition keeps its old time stamp and footer | item 132 names it; if it proves ordinary, only a way that reads columns helps, and the page is opened again |

**Each of these also stops the build:** a new member of the project file or a new literal is needed; a part ends without a written step; `styles.css`, `look.css` or the condition store must change; a sentence of the human's would change.

## 12. Scope and ceilings

Lines added plus removed, by `git diff --numstat origin/main...HEAD`, without this form.

| File | Lines |
|---|---|
| `kernel/src/dataset_ref.rs`, `session_history.rs`, `project/mod.rs` | 14, 50, 35 |
| `protocol/skp/SKP-V0.md`; `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` | 8; 14 |
| `frontends/shell/src/project/earlierFile.ts`, new; `App.tsx` | 95; 45 |
| `conditions/ConditionView.tsx`, `ProblemsTab.tsx`; `publish/PublishPanel.tsx` | 14, 5; 14 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, `e2e/README.md` | 4, 10, 4 |
| **13 files, product and documents** | **312** |
| `kernel/tests/project_reopen.rs` | 190 |
| `earlierFile.test.ts`, `App.earlierFile.test.tsx`, new | 75, 230 |
| `ConditionView.test.tsx`, `PublishPanel.test.ts` | 18, 14 |
| `e2e/reopen.mjs` | 60 |
| **6 files, tests** | **587** |

The sum is 899 lines in 19 files. File 20 is `ProblemsTab.test.tsx`, about 15 lines, if A1's mutation cannot be shown through App. **Ceiling: 1,100 lines, 720 of them tests, and 20 files; 21 if the human says yes.** Stop at the ceiling with work left, or at a further file.

| Also in open work | Which first |
|---|---|
| `App.tsx`: 547, 546, 477, 469, both turns of the question at an open | whichever is ready; the later takes `main` in. This piece changes `send`, one line of `handleReopened` and three render places, and no line of the map slot |
| `KNOWN-LIMITATIONS.md`: 547, 493, 477, 469, both turns | any; this piece changes item 132 alone |
| `MANUAL-WALKTHROUGH.md`, `e2e/README.md`: 477, 469, both turns | any; one row and one step |

No other file of the table is in open work. `stepRecorder.ts`, which 547 changes, is not touched.

## 13. The gate's sentences

| The human's rule of 2026-12-17 | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | The button computes nothing over records. L1, above it, names what it answers for; the button says that this is what the map shows. No count is known without a read, so none is shown. L2 stands beside Export and changes no scope |
| "Scrolling never changes a control that is not open." | One button is added. It holds no value |
| "Opening a tool never moves the map." | No tool is opened. A press sends steps only: no request, no camera (A2) |

**Posture.** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, which is Proposed, and ADR-020): changes nothing. What the page may call: changes nothing; `record_step` with these two intents is sent today.

**ADR-006:** an answer is a recorded workspace step, and nothing here is called undoable. **docs/01, principle 4:** a script answers as the button does.

## 14. Gates

Form: architect and reviewer. Build: both, after `cargo test` for the kernel and the protocol, fmt, clippy, typecheck, vitest, lint, `verify-cites`, the mutations of section 9 and the window runs of section 10.

## 15. What waits for the human

In one draft, after both form gates. **Until their word nothing of this piece is built.**

1. **The place of their sentence** "The project opened with the current data. The data differs from what the project recorded when it was saved." May L1 stand in its place while the filter or the colours are unanswered? If not, it stays where it is, with L1 beside it.
2. **The amendment to ADR-036,** in the words of section 7.

L1, the button and L2 go to their sight as placeholders and hold nothing up.

## 16. Amendments

None.

REPORT PATH: state/drafts/2026-12-31-a-saved-project-over-a-renumbered-file-piece-1-full-form-lead-data.md

No call was refused.

---

*Filed by the custodian as the data lead gave it, unchanged. It is a draft: both form gates read it before anything is committed as a form.*
