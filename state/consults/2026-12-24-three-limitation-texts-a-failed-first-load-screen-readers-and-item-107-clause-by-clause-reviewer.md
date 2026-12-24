THREE LIMITATION TEXTS, CLAUSE BY CLAUSE: text A clauses 26, untrue 1, not settled by reading 0; text B clauses 8, untrue 1, not settled 0; pairs 24; said twice 7; made untrue by the piece in hand 0

Read at main @ 1a303000 (D:/wt/read-main-1a303000) and main @ 096831fba1e7ea32e46438341dee129bf655de01 (D:/wt/read-main-096831fb).

The 24 pairs are 14 for A, 3 for B, 5 for item 107, 1 for item 56 and 1 for item 31. A script checked that each Old is in its text exactly once, that all 34 clauses are byte-copied from the two papers, and that both quoted status sentences equal their constants in `residency/residencyStatus.ts`.

**Limit of these signatures.** READ means read in the code. No clause of A was seen in the running app. The only RUN behind A is run Z, on the engine alone. Paths below are under frontends/shell/src unless they start with kernel, engine or state.

"Loose" means true, but a user would take it for more or less than the code does. Each loose clause has a pair, except A13, A17 and A21, whose narrow gaps go in the comment.

## 1. Text A

| # | Clause (byte-copied) | Verdict | Proof | Pair |
|---|---|---|---|---|
| 1 | When the map's first load fails, the status bar does not say why, and what it advises does not always help. | true | READ: `candidateArmSession.ts`, untiled sink `onTerminal`; `residencyStatus.ts`, the three sentences | none |
| 2 | The map's first load runs when a file or a project is opened, and again after an Apply or a Clear. | true, loose: also after a filter card change and in the Colour by case of item 56 | READ: `App.tsx`, `applyFilterWith`, `changeClauses`, the `colourColumn` effect | A-1 |
| 3 | If it is started and then fails, the status bar says so, | **untrue as worded**, three cases: after Cancel it says filling stopped; over the render budget it says only that; when the session's end stops the load it says nothing | READ: `candidateArmSession.ts`, `onTerminal` (`notifySessionEnded` returns first; `lastEmittedRelinquishedUntiled`), `emitResidencyStatus` (`candidate-over-budget` first) | A-2, A-3, A-11 |
| 4 | but it gives no cause, | true | READ: the three sentences in `residencyStatus.ts` | none |
| 5 | and neither the attention strip nor Problems lists the failure, unless the session has ended. | true, loose: "the session has ended" is not explained | READ: `conditions/conditions.ts` routes; `stream-terminal` is raised only in `App.tsx`'s dev-only baseline arm; `endSession` raises `session-ended` | A-3 |
| 6 | The code and the message are written to the session log. | loose: a broken connection has no code | READ: log line `candidate-untiled-terminal` (kind and detail); `diagnostics/log.ts`; kernel/src/skp.rs, `terminal_detail_of` | A-4 |
| 7 | The Table tab, with its scope on Filtered, shows a code and a message if its own reading fails too. | true; said again in item 107 | READ: `table/TableTab.tsx`, phase `refused`; `streaming/formatTerminalRefusal.ts` | A-5 |
| 8 | *"The map couldn’t load data from this file. Reopen the file to try again."* | true, equal to `FIRST_LOOK_FAILED_NO_FRAME_TEXT` | READ, by script | none |
| 9 | Opening the file again starts a new load. | true | READ: `App.tsx`, `admitAndResetStaleUiState`, then a new candidate session | none |
| 10 | It helps when the cause has passed, such as a lost connection. | true, loose: it is the connection inside the app, not a network | READ: the data-plane socket; terminal detail "connection error" | A-6 |
| 11 | It does not make a row readable that the app cannot read (item 31). | true, but item 107 names more such rows | READ: engine/src/wkb.rs | A-7 |
| 12 | A filter on another column that leaves such a row out can let the map load. | true, loose: another column than which? Said again in item 107 | READ: engine/src/stream.rs, the predicate in the `WHERE`; RUN, engine only: run Z in state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md | A-7 |
| 13 | In a session opened from a project, opening the same project again is refused, because it is already open. | true. Code `skp.project_open_elsewhere`; the window says "This project is already open in this window. It was left unchanged." Not refused once the session has ended | READ: kernel/src/project/mod.rs, `Projects::open_project`, `release_ended`, `OpenFailure::OpenElsewhere`; `project/reopenNotices.ts`; kernel/tests/project_reopen_skp.rs | comment |
| 14 | Clear in the Filter section starts a new load and keeps the project open, | true | READ: `filter/FilterPanel.tsx`, `submit("")` | none |
| 15 | but takes the project's filter off the map. | true, loose: it also loses the filter cards and the saved place, because the map fits itself to what arrives | READ: `workspace/viewTransitions.ts`, `filter.apply` with null; `canvas/WorkingCanvas.tsx`, `resetFitForNewGeneration` and the one-shot fit in `pushTileBatch`; `project/saveProject.ts` | A-8 |
| 16 | Opening another file or project first, and then this project again, also starts a new load; | true | READ: `App.tsx`, the close of a replaced dataset; kernel, `release_ended` | none |
| 17 | changes that were not saved are lost. | true in the same run: recovery does not offer them back | READ: kernel, `list_recoverable` | comment |
| 18 | After a filter was applied or cleared and the map was moved before the first load ended, the status bar can say | loose: the order is right, but it does not say that the load then **fails**, and a zoom counts too. It needs a map that had loaded before | READ: `candidateArmSession.ts`, `handleViewportChange` clears `failedCoveringTerminals`; the later terminal sets it again under `INITIAL_TILE_KEY`; then `emitResidencyStatus` | A-9 |
| 19 | *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* | true, equal to `SETTLED_PARTIAL_FAILURE_TEXT` | READ, by script | none |
| 20 | although everything in view was loaded. | true for the areas in view, loose | READ: `isFillComplete` and the settled branches | A-10 |
| 21 | The next pan or zoom takes the sentence away. | true for a move that makes a plan; a very small move may not | READ: `handleViewportChange`, `standingWithinBudgetComplete` | comment |
| 22 | If you press Cancel during the first load after an open and that load then fails, the status bar says only that filling stopped. | true, loose: it also gives the number of features and says the rest was not loaded | READ: `relinquishFill`, `lastEmittedRelinquishedUntiled`, `relinquishedText` | A-11 |
| 23 | If the file changes, or the watch on it is lost, while one of these sentences stands, the sentence stays, | true only once the app has noticed (items 19 and 23), loose | READ: `App.tsx`, `endSession` sets no residency status; slot `status.residency` does not ask whether the session ended | A-12 |
| 24 | and a pan or zoom then loads nothing. | true | READ: `endCandidateSession`; `reissueUnrestricted` returns `session-ended` | none |
| 25 | The attention strip says that the session has ended. | loose: it shows a code, what happened, and to reopen the dataset. No sentence says "the session has ended" | READ: `admission/formatRefusal.ts`, `refusalGuidance` for `engine.source_changed` and `engine.source_coverage_lost` | A-13 |
| 26 | This is read from the code; the app was not run for it. | true; brought to the form of the other items, with a date | READ | A-14 |

### The pairs for A

**A-1**
Old: `and again after an Apply or a Clear.`
New: `and again after an Apply, a Clear or a change to a filter card, and in the Colour by case that item 56 names.`

**A-2**
Old: `If it is started and then fails, the status bar says so, but it gives no cause,`
New: `If it starts and then fails, the status bar in most cases says so, but it gives no cause,`

**A-3**
Old: `neither the attention strip nor Problems lists the failure, unless the session has ended.`
New: `neither the attention strip nor Problems (item 77) lists the failure. Only when the load fails because the file changed or can no longer be watched does the attention strip say so (item 23), and then the status bar does not.`

**A-4**
Old: `The code and the message are written to the session log.`
New: `What the app knows of the cause is written to the session log, with a code when the engine gave one.`

**A-5**
Old: `The Table tab, with its scope on Filtered, shows a code and a message if its own reading fails too.`
New: `The Table tab can show a code and a message, if its own reading fails too (item 107).`

**A-6**
Old: `such as a lost connection.`
New: `such as a broken connection inside the app.`

**A-7**
Old: `that the app cannot read (item 31). A filter on another column that leaves such a row out can let the map load.`
New: `that the app cannot read (items 31 and 107). A filter can keep such a row out, as item 107 says.`

**A-8**
Old: `but takes the project's filter off the map.`
New: `but the session then has no filter, and the map moves to the features that arrive and not to the place saved with the project. The project file keeps both until you save.`

**A-9**
Old: `After a filter was applied or cleared and the map was moved before the first load ended, the status bar can say`
New: `If the filter is applied, changed or cleared, you pan or zoom before the new first load has ended, and that load then fails, the status bar can say`

**A-10**
Old: `although everything in view was loaded.`
New: `although every area in view was loaded.`

**A-11**
Old: `If you press Cancel during the first load after an open and that load then fails, the status bar says only that filling stopped.`
New: `In two cases the status bar does not say that the load failed. If you press Cancel during the first load after an open, it says that filling stopped and that the rest of the view was not loaded. If you pan or zoom before a later first load has ended, and the view is then over the render budget, it says that parts of the view are not drawn, to stay within that budget.`

**A-12**
Old: `If the file changes, or the watch on it is lost, while one of these sentences stands,`
New: `If the app ends the session, because the file changed or can no longer be watched, while one of these sentences stands,`

**A-13**
Old: `The attention strip says that the session has ended.`
New: `The attention strip says what happened and that the file must be opened again (item 23).`

**A-14**
Old: `    This is read from the code; the app was not run for it.`
New: `    *Read from the code of `main` on 2026-12-24; the app was not run for it.*`

### For A's comment (narrow cases, not for the text)
- The Cancel case also holds after an Apply or a Clear, if the map has loaded nothing since the open.
- A Cancel pressed before the load's request is granted leaves the "Reopen the file" sentence standing.
- Once the session has ended, the same project can be opened again.
- Unsaved changes stay in the kernel's record and would be offered only after a crash.
- A move too small to make a plan does not take the sentence away.

## 2. Text B

| # | Clause (byte-copied) | Verdict | Proof | Pair |
|---|---|---|---|---|
| 1 | Whether a screen reader reads the app's messages aloud is not established, and one message was not read. | true | READ: the two sittings' records | none |
| 2 | The app marks many of its messages in the way screen readers use to find news on a page. | true, hard to follow | READ: list below | B-1 |
| 3 | That mark does not show that a message is spoken. | true, hard to follow | READ: the mark is `role="status"` or `role="alert"`; the marked line `.selection-ended` was not read | B-1 |
| 4 | In the one run with Windows Narrator recorded so far, on an earlier build, | **untrue as worded**: two sittings recorded an answer to this row, and only in the second is Narrator known to have been on; "an earlier build" does not name it | READ: state/consults/2026-12-17-v0-2-sitting-rows-of-2026-12-16-table-evidence-reader.md, row Z3; state/consults/2026-12-07-block-vi-answers-table-evidence-reader.md; the human's filed answers of 2026-12-16 | B-2 |
| 5 | the same file was opened again over a selection, | true by the row's step; "over a selection" is not plain | READ: `MANUAL-WALKTHROUGH.md`, row Z3 | B-2 |
| 6 | and Narrator did not read the status bar's line that the selection had ended. | true. The human wrote that it "didn't read the status"; that "status" is this line is the advisor's reading (ADV-2026-12-17-21 item 3), which the comment should say | READ | comment |
| 7 | The cause is not known. | true | READ: the Narrator paper | none |
| 8 | Do not rely on hearing that a file failed to load, that an open was refused, or that a view is incomplete. | sound advice; all three messages carry the mark. The first is the map's failure | READ: `.residency-status`, `RefusalBlock`, `.scan-incomplete` | B-3 |

**"Many of its messages" is right; "all" would be wrong.** 32 elements carry `role="status"` or `role="alert"`; none uses `aria-live`.
- **Marked:** the status bar's loading, attributes, incomplete-scan and selection-ended lines; the source watch line; the attention strip; refusal blocks; the error banner; the open, filter and recovery progress lines; the Table's and Publish's messages; the Colour by line; the origin-mismatch screen; the CRS form's error.
- **Not marked:** rows in Problems; the note after a cancelled open; the recovery note; Jobs' not-cancelled line; the filter panel's "Applied" and "Saved with the project" lines; "Exported." in Publish.

### The pairs for B

**B-1**
Old: `The app marks many of its messages in the way screen readers use to find news on a page. That mark does not show that a message is spoken.`
New: `The app marks many of its messages, but not all, so that a screen reader can speak them when they appear. The mark does not make sure that a message is spoken.`

**B-2, the sentence on the run**
Old: `In the one run with Windows Narrator recorded so far, on an earlier build, the same file was opened again over a selection,`
New: `In the one recorded run in which Windows Narrator is known to have been on, with the build for version 0.2 that was tried on 2026-12-16, the file was opened again while features were selected,`

**B-3**
Old: `Do not rely on hearing that a file failed to load,`
New: `Do not rely on hearing that the map failed to load,`

**For B's comment:** the build is release/v0.2 at 2e3cb4a0. At the sitting of 2026-12-06 the same row was answered with doubt whether Narrator was on. `main` puts the line and its mark on screen together, as that build did. "The one recorded run" rests on the custodian's search; I checked the two sittings' records and a few rulings, not the whole of the records.

**The same fact on the v0.2 branch:** item 93 of KNOWN-LIMITATIONS.md on release/v0.2 already tells it, in agreement with B. It has no item on `main`.

## 3. Item 107: zero bytes and the filter

**C-1**
Old: `A row whose stored geometry is cut short stops it too.`
New: `A row whose stored geometry is cut short, or has no bytes at all, stops it too.`

**C-2** (puts both kinds in the filter's sentence)
Old: `leaves out every row whose geometry is empty or null keeps those rows`
New: `leaves out every such row keeps those rows`

**C-3, the comment's clause on the evidence**
Old: `ruled in ADV-2026-12-24-14 (item 6). -->`
New: `ruled in ADV-2026-12-24-14 (item 6). That a row of zero bytes stops the stream, and that a filter on another column keeps such a row out, a row cut short and one of zero bytes among them, rests on run Z of state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md: eleven small files, the engine and not the app. -->`

If "such row" reads as too far from its noun, C-2's longer form is: `leaves out every row whose geometry is empty, null, cut short or without bytes keeps those rows`.

## 4. Said twice, and who keeps it

1. **The "Reopen the file" sentence.** A keeps it. Item 107 loses its quote and gets a pointer.
   **C-4** Old: `nothing is drawn, a pan or a zoom loads nothing, and the status line says *"The map couldn’t load data from this file. Reopen the file to try again."*`
   New: `nothing is drawn and a pan or a zoom loads nothing; item N gives what the status line says and what helps.`
2. **The Cancel case.** A keeps it. Item 107 has it only in its comment and loses it there.
   **C-5** Old: ` If Cancel is pressed during the first load after an open and that load then fails, the status line says that filling stopped, not the sentence quoted.` (with its leading space)
   New: nothing.
3. **The Table shows a code and a message.** Item 107 keeps it; A gets the pointer (A-5).
4. **A filter that leaves the row out.** Item 107 keeps it; A gets the pointer (A-7).
5. **Opening again meets the same row.** Item 107 keeps the reason; A keeps its short sentence with the pointer (A-7).
6. **Item 56's sentence on a first look whose stream fails.** Item 56 keeps it, but it is untrue in A-11's cases, so it gets a pointer.
   **K-1** Old: `or that part of this view failed to load. The Table cancels`
   New: `or that part of this view failed to load, except in the cases item N names. The Table cancels`
7. **Problems does not list the status bar's items** (item 77), and **the strip at a session's end** (item 23). Those items keep them; A points there (A-3, A-13).

**Item 31's pointer to A,** one new sentence after the human's own.
**K-2** Old: `(item 9 stays true of the v0.1.0 artifact).`
New: `(item 9 stays true of the v0.1.0 artifact). Item N says what the status bar shows when such a row stops the map's first load, and what helps.`

A and item 107 do not contradict each other. B repeats no item on `main`. Items 8, 54, 65, 70, 72 and 110 are near A, but do not say the same thing.

## 5. What pull request 479 makes untrue

**No clause of A.** It adds `viewShown`, `shownViewIsPlanned` and `lookDeliveredAll` in `candidateArmSession.ts`, which decide whether the line may say a view is complete. A recorded failure is judged before that, so the choice among the failure sentences is unchanged. `viewShown` emits only after a plan and returns after a session's end. `FilterPanel.tsx`, `TableTab.tsx`, `tableSource.ts`, `conditions.ts`, kernel/src/project/mod.rs and engine/src/wkb.rs are the same on both commits.

Later work will change A. From the first-look paper, not checked against any code: repair A, ordered by ADV-2026-12-24-18 item 1, would change the project, filter-then-move and session-end bullets; repair B would change the no-cause sentences and the Cancel bullet. Whoever lands them must reopen A.

## 6. Plain words

| Words | Simpler | Pair |
|---|---|---|
| "a lost connection" | "a broken connection inside the app" | A-6 |
| "another column" | item 107's "a column other than the geometry" | A-7 |
| "the watch on it is lost" | "can no longer be watched" | A-12 |
| "the session has ended" | the reason, in the file's terms | A-3, A-13 |
| "in the way screen readers use to find news on a page" | "so that a screen reader can speak them when they appear" | B-1 |
| "over a selection" | "while features were selected" | B-2 |

## 7. The texts whole, pairs applied

Text A:
```
N. **When the map's first load fails, the status bar does not say why, and what it advises does not always help.**
    The map's first load runs when a file or a project is opened, and again after an Apply, a Clear or a change to a filter card, and in the Colour by case that item 56 names. If it starts and then fails, the status bar in most cases says so, but it gives no cause, and neither the attention strip nor Problems (item 77) lists the failure. Only when the load fails because the file changed or can no longer be watched does the attention strip say so (item 23), and then the status bar does not. What the app knows of the cause is written to the session log, with a code when the engine gave one. The Table tab can show a code and a message, if its own reading fails too (item 107).
    - *"The map couldn’t load data from this file. Reopen the file to try again."* Opening the file again starts a new load. It helps when the cause has passed, such as a broken connection inside the app. It does not make a row readable that the app cannot read (items 31 and 107). A filter can keep such a row out, as item 107 says.
    - In a session opened from a project, opening the same project again is refused, because it is already open. Clear in the Filter section starts a new load and keeps the project open, but the session then has no filter, and the map moves to the features that arrive and not to the place saved with the project. The project file keeps both until you save. Opening another file or project first, and then this project again, also starts a new load; changes that were not saved are lost.
    - If the filter is applied, changed or cleared, you pan or zoom before the new first load has ended, and that load then fails, the status bar can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* although every area in view was loaded. The next pan or zoom takes the sentence away.
    - In two cases the status bar does not say that the load failed. If you press Cancel during the first load after an open, it says that filling stopped and that the rest of the view was not loaded. If you pan or zoom before a later first load has ended, and the view is then over the render budget, it says that parts of the view are not drawn, to stay within that budget.
    - If the app ends the session, because the file changed or can no longer be watched, while one of these sentences stands, the sentence stays, and a pan or zoom then loads nothing. The attention strip says what happened and that the file must be opened again (item 23).
    *Read from the code of `main` on 2026-12-24; the app was not run for it.*
```

Text B:
```
**Whether a screen reader reads the app's messages aloud is not established, and one message was not read.**
    The app marks many of its messages, but not all, so that a screen reader can speak them when they appear. The mark does not make sure that a message is spoken. In the one recorded run in which Windows Narrator is known to have been on, with the build for version 0.2 that was tried on 2026-12-16, the file was opened again while features were selected, and Narrator did not read the status bar's line that the selection had ended. The cause is not known. Do not rely on hearing that the map failed to load, that an open was refused, or that a view is incomplete.
```

`N` stands for A's number wherever it occurs, in items 31, 56 and 107 too. B still needs a number of its own.

## 8. Leads, not for these texts
- A second failure sentence exists that A does not quote: "The map couldn’t load data for this view. Pan or zoom to try again." It shows after an Apply or a Clear when no row arrived and the map had loaded before. Its advice does make a new request, so A's title stays true.
- By the same reading as clause 23, "Showing all features in view. …" would also stay over a cleared map after a session ends. I found no item that says so.

## 9. Departures
- Several single prints went over 200 lines (parts of `candidateArmSession.ts`, `residencyStatus.ts` and `App.tsx`, and table and condition files). One print of KNOWN-LIMITATIONS items was too long for the tool, which saved a copy; I did not open it, and cut and reran the command.
- A search for "Narrator" ran over every .md file of the reader checkout, and I looked into a few directives beyond the READ list. I read item 93 of release/v0.2 with `git show` from the reader checkout.
- I counted 26 clauses in A where a coarser cut gives 24: the Clear sentence and the session-end sentence are each split in two.
- My files are in D:/wt-data/kltexts-1224/r: pairs.mjs, clauses.txt, A-new.md, B-new.md, C-new.md. No repository file was changed.
- No build, test, app run, hold, install or commit.

## 10. Not read
- Item 107's own clauses, except where A meets them, as the brief said.
- macOS and Linux behaviour, and how WebView2 passes the marks to Narrator.
- The code at 2e3cb4a0, except the selection-ended line and its words.
- Items 111 and 112, which are not on `main` at these commits.

REPORT PATH: state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (24483 bytes, sha256 17c7baa792b9f57082109386879e4d5e7639ec631c8fa8ec3c54cd9f98e7f4b3). A read of proposed words, no gate. The words are fenced by the advisor in one ruling (ADV-2026-12-24-18); nothing of KNOWN-LIMITATIONS.md changes before it.*
