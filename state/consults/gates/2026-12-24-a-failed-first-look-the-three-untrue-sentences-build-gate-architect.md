VERDICT: PASS WITH NOTES — a failed first look, repair A at 35a09b311, architect: beyond the approved piece nothing; orders as the table says 14 of 14, that end complete over a tile not whole 0; untrue clauses: the note 1, item 113 4, item 107 1; changes not saved are lost in part; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-failed-first-look @ 35a09b3110089b863a1b62aa9050584bac3eec9f

By reading alone: I ran nothing, so the worker's runs are its claims and the reviewer repeats them. Text in code marks or quotation marks is copied from the named file; the rest is paraphrase. My proposed words are marked as proposed.

## 1. What the range changes beyond the approved piece

**Nothing.** There are three product files and no fourth.

| File | Code lines changed | Ordered by |
|---|---|---|
| `candidateArmSession.ts` | In the untiled sink's `onTerminal`, the three lines that wrote `failedCoveringTerminals.set(INITIAL_TILE_KEY, terminal.kind)` are deleted | form 2.2, 2.3 |
| `residencyStatus.ts` | The constant `FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT` (PS); `residencyStatusText` gains `openedFromProject: boolean = false`; the case `candidate-first-look-failed` answers W2 with a frame, else PS or W1 | form 2.1 |
| `App.tsx` | `shownResidencyStatus`, which is null once `sessionEnded` is set, used in the slot; the call passes `projectOffer === admitted.dataset` | form 2.1, 2.4 |

- All else in these files is comment. One new string, no other string changed.
- No command, field, permission, wire or literal. The class and `role="status"` are unchanged.
- No new `pub` or exported item without a product caller.

## 2. The fourteen orders of section 2.2

All fourteen match. "Sink" is `issueUntiledQuery`'s `onTerminal`.

| Row | What decides it at HEAD |
|---|---|
| 1 fails, no plan, no grid | Sink, `hasPlanned` false, `gridFrame` null: `candidate-first-look-failed`, `frame` false: W1 or PS |
| 2 no plan, grid, no row | Same branch, `untiledRowsSeen` 0: W2 |
| 3 no plan, rows drawn | `gridFrame !== null && untiledRowsSeen > 0`: `partial-failure`, P1. `firstLookFailureStanding` lets the next plan clear it |
| 4 between the plan and its tiles | `emitResidencyStatus`; `trackedTileCount` above 0, so nothing is said until the last tile |
| 5 after every tile whole | `failedCoveringTerminals` empty, `isTileWhole` true for all: complete |
| 6 a tile failed too | The manager's own `onTerminal` wrote the tile's key: P1 |
| 7 a tile refused or not asked for | No failure is written and `isTileWhole` is false: not loaded |
| 8 over the budget | The `overBudget` branch comes first |
| 9 Cancel, with a grid | `cancelUntiledStream` cleared the handle, so `wasCurrent` is false: "Filling stopped" stays |
| 10 Cancel, no grid, then fails | `relinquishedReEmitted`: the ordinary "Filling stopped" |
| 11 a second Apply, then the earlier look fails | `lookGeneration` differs, so `wasCurrent` is false: nothing |
| 12 a move waits | `pendingViewportChange` keeps it from rest; that plan decides |
| 13 the map fitted itself elsewhere | The fitted box waits as a move; otherwise `shownViewIsPlanned` is false: not loaded |
| 14 failed after a plan, then a larger window | `shownViewIsPlanned` decides; `lookDeliveredAll` is false for a look that did not end `Completed` |

**My own search for a falsely complete rest: none found.** `isFillComplete` needs all of these: a plan, no budget latch, no tracked tile, an uncut cover, no failed tile, the shown view inside the cover, and every covering tile whole.
- A tile that failed stays in `tilesEndedShort` past the next plan.
- A tile refused, cut short or never asked for is not whole.

**The rows of section 2.3 are the only ones I found:** rows only the look would bring, because their box is missing, damaged or not enclosing (items 31 and 90).

Two older edges are unchanged by this piece:
- The Cancel between a reissue and its mint. The code comment names it as timing inside one round trip.
- A tile batch that cannot be read, followed by a clean end. I did not trace this one.

## 3. The one test at the render

- **Every route by which an open ends is covered.** `sessionEnded` is written only through `endSession` and `endSessionForDataset`. The tile, look, refused mint, event, table and pre-check routes all reach it.
- **A status that arrives after the end** is reduced into state but not shown.
- **An open that has not ended is never hidden.** `endSessionForDataset` drops an end for a dataset that is not the current one, and an admission clears `sessionEnded` together with the residency status.
- **No state is left with an empty line and nothing else telling the user.** Whenever this test hides the line, the `session-ended` condition stands in the attention strip and in Problems until the next open. That fits ADR-010 rule 5 (stale state is signalled, never silently served).

## 4. The kind of open

`setProjectOffer(next.dataset)` is called only in `handleReopened`, in the same turn as the admission.

| Case | Line |
|---|---|
| File opened directly | W1 |
| Direct open, then saved as a project | W1: a save writes only `heldProjectRef`. True, since the file can be opened again |
| Project opened | PS |
| Project opened, then saved | PS |
| Recovered at a start | W1: it goes through `handleAdmitted` alone and opens the data file |
| Recovered inside an open project | PS: same dataset, same open |
| Refused reopen | `handleReopened` is not called; the open on the map keeps its kind |
| An older open's `projectOffer` | Never matches: each open has its own handle |

## 5. The boundaries

**Kept.** The session reports facts and does not learn the kind of open. The text function gets a boolean. The app, which owns the open, binds it. That is docs/02's split. No kernel or protocol contract is crossed. The interface PS leans on is real: the kernel frees a closed open's project lock before it tries the lock.

**What the covering piece meets when it takes this one in:**
- **The sink.** The lines `if (wasCurrent && terminal.kind !== "Completed") { failedCoveringTerminals.set(INITIAL_TILE_KEY, terminal.kind); }` are gone and must not come back in the merge.
- **`currentSettledState`.** `hasCoveringFailure: failedCoveringTerminals.size > 0` now means tiles only. That piece adds its statement's own `failed` beside it.
- **Its form's section 2.6, row 5.** Proposed first cell: `a tile or the statement failed`. The other cells stay.
- **`residencyStatusText(status, openedFromProject = false)`.** Its new cases must keep the second parameter.
- **The app's slot.** It must read `shownResidencyStatus`, not `residencyStatus`.
- **Comments both pieces touch:** those at `failedCoveringTerminals`, `isFillComplete`, `emitResidencyStatus` and the S-1 comment in the sink.

A text merge may take all this without a conflict, so the gate on row 5 must read it. ADR-038 has no file in docs/adr on MAIN.

## 6. The clause tables

### 6a. ADR-028's note

| Clause (paraphrase of the form) | Judgement | Shown by |
|---|---|---|
| Trigger: the partial-failure sentence stood over views whose every tile was whole, because the look had failed elsewhere | True. It is **not** Amendment 2's reopen condition (2), which speaks of a false completeness claim; the note must not say that it is | The deleted lines |
| Once a plan has run, that plan's tiles **alone** decide between failed, not loaded and complete | **Untrue as written: "alone" is too wide.** The cut cover, the shown view and the budget latch also decide, as before, and a running look still withholds rest. True words: a failed first look no longer decides; a failure among the plan's tiles does | `isFillComplete`, `emitResidencyStatus`, `untiledStreamRunning` |
| A look that fails before any plan keeps its own sentences | True, with PS in the place of W1 in an open from a project | The sink's branch without a plan |
| After the open has ended the line is not shown | True | `shownResidencyStatus` |
| Unchanged: latch, protection, order of sentences, accounting of tiles, log line | True | The diff; `candidate-untiled-terminal` unchanged |
| Left: a failed look with whole tiles is told only in the session log and the Console | True | The sink's log line; no condition is raised |
| Left: rows no area request finds, items 31 and 90 | True | Section 2.3 |
| No wire change, no claim of speed | True | The diff |
| Reopen conditions | True, and both are held by the code today | Answer 2 |

Against ADR-028's own text:
- **Amendment 2 (c) is kept.** No completeness claim is made while a stream or a plan is outstanding or a covering tile's failure stands.
- **The note of 2026-12-24 on the shown view** says the failed-load sentence stands "where a load failed". From here that means a tile's load after a plan. The new note must say so.

**The whole note, as I would write it (proposed):**

```
## Appended note, 2026-12-24 (the advisor's ruling under the delegation of 2026-11-13): once a plan has run, a failed first look no longer gives the failed-load sentence

> **Trigger.** The failed-load sentence could stand over a view whose every tile was whole, because the generation's first look had failed elsewhere in the file. This was read in the code, not seen in a run, and it is not Amendment 2's reopen condition (2), which speaks of a completeness claim. The piece `a-failed-first-look-the-three-untrue-sentences` is the answer. **What changes.** Once a plan has run, a failure of the first look is not counted among the failures of the covering tiles: the failed-load sentence then needs a tile of that plan that failed, and where the note above says "where a load failed", it means such a tile. A look that fails before any plan has run keeps its own sentences; in an open that came from a project, the one shown where no tile frame exists says how that project can be opened again. After an open has ended, no residency sentence is shown. **What does not.** The latch, the protection, the cover, the order of the sentences, the accounting of the tiles and the log line of the look's end are unchanged. No rest is declared while the look still runs. **What is left.** A failed look over tiles that are all whole is told only in the session log and the Console. Rows that no request for an area finds stay as items 31 and 90 of `KNOWN-LIMITATIONS.md` say. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a tile that failed or is not whole, or the failed-load sentence after a plan where only the first look failed, reopens this as a defect.
```

Two points to settle before fencing:
- "This was read in the code, not seen in a run" holds unless the reviewer or the tester has seen that order in the app. The new suite does not run it.
- The piece's name must match its node in the plan.

### 6b. "Changes not saved are lost on the way round that PS advises"

**True of the user's session. Too wide as a statement about the machine.**

| Case | What happens |
|---|---|
| The second open | `admitAndResetStaleUiState` resets the filter and `handleReopened` puts back what the project file holds. No warning: `confirmOpen` asks only about a running export |
| The kernel's record of the steps | `close_dataset` does not remove it. `list_recoverable` skips records this run holds, so the app does not offer it when the project is opened again |
| A normal close of the app | `end_session` removes the run's records |
| A crash or an end from outside | The record stays and can be offered at a later start or at the project's next open, within item 76's limits |

**True words (proposed):** "changes that were not saved are gone from the screen; the app does not warn first, and it offers them again only after a crash." PS's comment and item 113's present clause may stand for a user who does not crash; my words are more exact.

**PS's other limit is confirmed from the code:** `selectClosable` closes an open only when it has no consumer. An export releases its consumer only at `report.ended`. So a cancelled export that has not ended keeps the open, and with it the project.

### 6c. Item 113, as ADV-2026-12-24-33 fences it

| Part | With this piece | Why |
|---|---|---|
| Title | Stays true | No cause is given, and trying again does not repair a row |
| Introduction | Stays true | "in most cases" carries it; the last point below names the exceptions |
| Point 1, W1 | Stays true for a file opened directly | It should say that it is for such a file |
| Point 2, project | **Untrue by omission** | The bar no longer advises what is refused; it shows PS |
| Point 3, filter then pan | **Untrue** | A failed look no longer gives P1 after a plan |
| Point 4, "In two cases" | **Untrue as a count.** The ruling did not list this one | After a plan, a failed look is told in no case, not only over the budget |
| Point 5, session's end | **Untrue** | The line goes |

**Replacing words (proposed).** Points 3 and 4 become one point, which also carries the form's new point:

```
    - *"The map couldn’t load data from this file. Reopen the file to try again."* This is shown for a file opened directly, also after it was saved as a project. Opening the file again starts a new load. It helps when the cause has passed, such as a broken connection inside the app. It does not make a row readable that the app cannot read (items 31 and 107). A filter can keep such a row out, as item 107 says.
    - *"The map couldn’t load data from this file. To try again, open another file or project, then open this project again."* This is shown in a session opened from a project, because opening the same project again is refused while it is open. Following it starts a new load, with the same limits as above. Changes that were not saved are gone from the screen; the app does not warn first, and it offers them again only after a crash. If an export was cancelled on the way, the project can be opened again only once that export has ended. Clear in the Filter section also starts a new load and keeps the project open, but the session then has no filter, and the map moves to the features that arrive and not to the place saved with the project. The project file keeps both until you save.
    - In two cases the status bar does not say that the first load failed. If you press Cancel during the first load after an open, it says that filling stopped and that the rest of the view was not loaded. If you pan or zoom before a later first load has ended, it speaks only of the areas in view. Where they were all loaded, it says *"Showing all features in view"*, and only the session log and the Console tell of the failed load.
    - If the app ends the session, because the file changed or can no longer be watched, the status bar shows no sentence on loading until the next file or project is opened. The attention strip says what happened and that the file must be opened again (item 23).
```

Clause checks:
- "a later first load": before the first look after an open has ended there is no tile frame, `onCameraChange` answers `no-frame` and `hasPlanned` stays false. A pan there changes nothing.
- "Clear … starts a new load" and "The project file keeps both until you save" are kept from the ruling's text.
- The item's source comment must lose two clauses: the one on the complete sentence staying after an end, and the one saying the repair will change the points.

### 6d. The sentence of item 107

"If rows have reached the map first, they stay on it, the status line says that part of this view failed to load, and a later pan or zoom asks for the areas in view." **Untrue where a pan or zoom made a plan before a later first load failed.** Proposed:

"If rows have reached the map first, they stay on it, and a later pan or zoom asks for the areas in view. The status line says that part of this view failed to load, unless this was a load after the one that opened the file or project and you panned or zoomed before it stopped; then it speaks only of the areas in view."

The sentence before it stays true.

### 6e. The new point of the form's section 7

"Once everything in view is loaded, a failed first load is told only in the session log and the Console": **true** after a plan. It is the third point of 6c. Before any plan the look's own sentences stand, so the words "if you pan or zoom before a later first load has ended" are needed.

### 6f. The walkthrough's new Part (proposed)

The next free letters on MAIN are AN. The steps follow the suite's steps E1 to E5, plus one refused reopen. I ran none of them.

```
## Part AN — what the status bar says after a first load that failed: a file opened directly, the same data in a project, and a file that changed on disk (a-failed-first-look-the-three-untrue-sentences)

This Part is the Operator gate of `governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md` §7, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). The sentence of AN1 and AN2 is the human's (ADV-2026-12-06-14 item 4). The sentence of AN3 has the human's first sentence and the advisor's second (ADV-2026-12-06-19 item 2). This Part is run on Windows.

**Before AN1:** read the form's section 10, the last amendment first, and record its number below. The fixture is `broken-first-row.parquet`: 5,000 points, the first one cut short so that the app cannot read it. Make it once with `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_first_row_fixture -- --ignored --nocapture`; it lands in `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`. Make a new folder `C:\dev\spatial-ide\target\scratch-partAN\project` and copy the fixture into it as `first-row.parquet`. Use the copy in every row. The other file is `filter-zoned.parquet` in the fixtures folder.

| # | Step | Expected outcome |
|---|---|---|
| AN1 | Open `first-row.parquet` with the file picker. Read the status bar. | **Watch:** nothing is drawn, and the line reads "The map couldn’t load data from this file. Reopen the file to try again." |
| AN2 | Open the same file again, as the line says. Then type `id > 0` in the Filter section and press Apply. Wait until the map is still. Press Clear. | **Watch:** the second open is admitted and shows AN1's line again, because the row is still broken. After Apply the points are drawn and the line reads "Showing all features in view. 4999 features loaded, including any outside the view." After Clear it reads "The map couldn’t load data for this view. Pan or zoom to try again." |
| AN3 | Do not pan. Press **Save project** and choose the folder `project`. When it is saved, open `filter-zoned.parquet`. Then press **Open project…** and choose the folder `project`. | **Watch:** the project opens, nothing is drawn, and the line reads "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." **The finding:** the line says to reopen the file. |
| AN4 | Press **Open project…** and choose the same folder again. Then do what the line says: open `filter-zoned.parquet`, then open the project. | **Watch:** the first try is refused with "This project is already open in this window. It was left unchanged.", and AN3's line still stands. After the other file, the project opens. **Recorded, not the finding:** AN3's line comes back, because the row is still broken; the line promises a new try, not that it will work. |
| AN5 | With AN3's line standing, and without touching the map, run in PowerShell: `(Get-Item 'C:\dev\spatial-ide\target\scratch-partAN\project\first-row.parquet').LastWriteTime = (Get-Date).AddMinutes(2)`. Wait for the attention strip. | **Watch:** the strip shows a block that says the file changed and must be opened again, with the code `engine.source_changed`, and the status bar's sentence on loading is gone. **The finding:** a sentence on loading still stands beside the block. |

## Result log

Fill in after running Part AN. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AN1:**
- **AN2:**
- **AN3:**
- **AN4:**
- **AN5:**
```

"When it is saved" should become the app's own words for a finished save, which I did not read.

### 6g. Anything else made untrue

- **Limitation items: none beyond 107 and 113.** Items 7, 23, 28, 31, 32, 33, 56, 76, 90 and 110 stay true. Item 56's visible text stays true, but its source comment names W1's constant alone; PS's constant belongs beside it.
- **Walkthrough rows: none.** L4, L6, T6 (c), AD5 and AL1 stay true. P1 can still come from a tile.
- **ADRs:** only the words "where a load failed" in ADR-028's note of 2026-12-24 narrow. The new note says so.

## 7. Section 8, sight by sight

| Sight | Result |
|---|---|
| 1 class, role, live region | Clear |
| 2 bytes of the other strings | Clear |
| 3 W1 in a project, or PS elsewhere | Clear, answer 4 |
| 4 complete over a tile that failed or is not whole, or past the plan | Clear, answer 2 |
| 5 `heldProjectRef` as the source; the kind of open in the session or an event | Clear |
| 6 a single clear at the end instead of the test at the render | Clear |
| 7 the kernel's refused-reopen test; W-9 | Clear by reading; the reviewer runs them |
| 8 T6 (c), items 31, 56, 90, 107, 110 | Clear: not in the range |
| 9 says trying again will work, or that the cause is shown | Clear |
| 10 new command, field, permission or product file; `release/v0.2` | Clear |
| 11 a row of 2.2 that differs | Clear, 14 of 14 |
| 12 ADR-028's note | Clear by ADV-2026-12-24-32 item 3: it is fenced after the gates. It must be in before the merge |

## 8. The human's three rules of 2026-12-17

- "An operation says which records it will use, and how many when that is known, beside its button." **Kept:** no operation or button is added or changed.
- "Scrolling never changes a control that is not open." **Kept:** no control is touched.
- "Opening a tool never moves the map." **Kept:** no tool is added, and nothing in the range moves the map.

## 9. Posture

Posture (a): changes nothing. No network use, grant, credential or logging rule of docs/09 is touched.

(b): changes nothing. Tokens, origins and tickets are as before (ADR-020 Accepted; ADR-019 Proposed, binds nothing).

(c): changes nothing. The page makes no new call; `capabilities/` and the commands are not in the range.

## Findings

No Correctness or Architecture finding. None blocks.

**D1. Documentation, must be fixed before the merge.** `candidateArmSession.ts`, the untiled sink's `onTerminal`, the S-1 comment: "`wasCurrent` is what lets the accounting below (and the M-1 re-emit) tell". No accounting follows any more. Replace those words, re-wrapped, with: "`wasCurrent` is what lets the status sent below (`lookDeliveredAll`, the M-1 re-emit, the look's own sentences and the settled status after a plan) tell". A comment, not the human's wording.

**D2. Documentation, must be fixed before the merge.** The worker reports that verify-mutation exits 1 with two misses.
- **`residencyStatus.test.ts`, RS-F2:** the comments M1 and M2 stand above the `describe` and say "this test", so the tool does not tie them to the `it`. The worker's report shows both mutations red. In both comments replace "this test fails" with: `"reads PS only with no frame and the flag; …" fails`, with the `it`'s title written whole.
- **The ignored fixture generator:** it guards no behaviour. The pull request's body should say: "verify-mutation names `generate_the_broken_first_row_fixture` as having no recorded mutation; it is an ignored generator of a fixture and guards no product behaviour."
- The check itself is not edited.

**D3. Documentation, for the advisor.** Item 113 has four untrue points, not three (6c).

## What goes to the advisor, in one place

1. ADR-028's note: "alone" is untrue; the whole note is in 6a. It must not claim Amendment 2's reopen condition.
2. "Changes not saved are lost": in part; true words in 6b.
3. Item 113: four points untrue, the fourth new; replacing words in 6c, and its source comment changes too.
4. Item 107: one sentence, words in 6d.
5. Item 56's source comment: name PS's constant beside W1's.
6. Part AN, in 6f.
7. The covering form's section 2.6, row 5: "a tile or the statement failed", when that piece takes this one in.

None of the words I propose changes a sentence of the human's.

## Files read

**Read:**
- The diff package.
- The form, the rulings 32 and 33, the approval and the draft of 31, and the architect's form gate.
- ADR-028 whole and docs/09 whole.
- `residencyStatus.ts`; the parts of `candidateArmSession.ts` and `App.tsx` this turns on; `RecoveryOffer.tsx`.
- The kernel's project, recovery, session history and `close_dataset` parts.
- `failed-first-look.mjs` and the fixture's generator.
- The limitation items and walkthrough Parts named above, and the covering form's sections 2.5 and 2.6.

**Read in part, by search:** the reviewer's form gate (verdict and list only), docs/01, docs/02, ADR-010, the status lines of ADR-019 and ADR-020.

**Not read:** the covering form's other sections; anything of ADR-038; the new tests line by line at HEAD (I read them in the diff).

My context was condensed during the work, so part of the code reading above rests on my own notes; I read again the sink, `isFillComplete`, `handleViewportChange` and `residencyStatusText`. A few searches named a path that does not exist and one read was over the size limit; I asked again with the right path or a narrower range.

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (25978 bytes, sha256 6284c5ab8a29dc225c0b383d4f7f383cd9026ba11ba736bb5f7d3f89e1e04161). No word of the piece changes by this record: the note of ADR-028, the two limitation items and the walkthrough's Part wait for the reviewer's gate and then for the advisor. What the gate calls "the worker's report" stands beside this one.*
