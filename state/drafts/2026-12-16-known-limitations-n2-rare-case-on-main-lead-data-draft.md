KL N2 ON MAIN: CASE bears out; PLACE new item; OPEN POINTS: 7

No file was written. The custodian files this message, so it has no sha256.

## 1. The case against the code

**Limit on what I read.** I have no shell tool in this run, only Read, Grep and Glob, so I could not run `git show 3dc446a6:<path>`. I did not read N2 or W11 from their blobs at 3dc446a6:
- **N2** is taken from G-N2's form, §0.1, the N2 New fence. The reviewer's byte check, step 2, found the product literal equal to that fence at 3dc446a6.
- **W11** is pieced together: the form's §2.5 New, set in the rest of the W11 row as main holds it. ADV-2026-12-15-08 item 3 says where the span goes: after "are read again here. ".

See open point 1.

**N2 as 3dc446a6 holds it.** Verbatim, from the form's fence:
```
An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is closed once the export has ended.
```
At 7e89c22a, `OpenDuringExportAsk` still shows the Old text with its mark, so the piece brings N2 back.

**The steps of the approved draft's item 2, checked against the code at 7e89c22a.** A, B and C are the first, second and third datasets.

1. **"I cancel an export to open another dataset": bears out.**
   - `handleExportRunning` (`frontends/shell/src/App.tsx`) binds the run to `admittedDatasetRef.current`, which is A, and gives A the consumer `export-<n>`.
   - `confirmOpen` raises the ask because `exportRunsRef.current.size !== 0`.
   - `answerOpenAsk(true)` sets `cancelChosen` and calls `run.cancel()`. Then `runAdmitPath` (`frontends/shell/src/admission/AdmissionPanel.tsx`) admits B.
   - `handleAdmitted` and the reducer's `admit` (`frontends/shell/src/workspace/workspaceState.ts`) move the one view from A to B. A keeps only its export consumer, so `selectClosable` does not return A yet.
2. **"I ask for a third open while that export is still stopping": bears out.**
   - A's run leaves `exportRunsRef` only in `report.ended.then`, inside `handleExportRunning`. `ended` is `settleExportOutcome(send())` in `PublishPanel.runExport` (`frontends/shell/src/publish/PublishPanel.tsx`).
   - `AdmissionPanel` gates a new pick only on its own open being in flight. `RecoveryOffer` calls `confirmOpen` after one click.
   - So a third open can be asked for before A's run has ended.
3. **"The ask then comes up again": bears out.** `confirmOpen` counts runs and never compares a run's dataset with the one on the map.
4. **"Its first sentence speaks of an export of the open dataset, though the export is of the dataset before it": bears out,** with one condition the draft does not state.
   - The only run standing is A's, and B is on the map.
   - The condition is that no export of B is running. `run_exclusive` (`frontends/shell/src-tauri/src/publish.rs`) keys a run by its dataset, and `PublishPanel` is keyed `publish-${admitted.dataset}`, so B can export while A's run is still ending.
   - If B has an export running, the first sentence is true and the last clause holds for B. See open point 4.
5. **"Its last clause is untrue there: the dataset that the third open replaces is closed at once": bears out** when "Cancel the export and go on" is chosen and C is admitted.
   - `admit` leaves B with no consumer. The close effect in `App.tsx` (the `useEffect` over `selectClosable(workspace)`) calls `closeDataset(B)` and dispatches `resource.closed` on the commit that admits C. That is at once, not when the export ends.
   - A is closed when its run's `ended` resolves and `consumer.released` is dispatched.
   - If C's open is refused, nothing is replaced and nothing is closed.
6. **"The old line said the same in that case": bears out.** Verbatim from `OpenDuringExportAsk` at 7e89c22a, lines joined: `An export of the open dataset is still running.` and `the open dataset is closed once the export has ended.`

**The other parts of N2 in the case:**
- **"Keep exporting, and the new dataset is not opened":** true. `answerOpenAsk(false)` leads to `ask.answer(false)`, and `runAdmitPath` returns null.
- **"an export still running is asked to stop":** true. A's run is in the union over `ask.runs` and `exportRunsRef`, and its `cancel()` is called again.
- **"the new dataset is opened if its open is admitted":** true.

**What I could not settle:**
- Whether ordinary use reaches the case. Both gates say "cannot say".
- Whether the page takes input while the Save picker is open. During the picker a cancel finds no token and stops nothing, and the export then runs to its end. The draft's "still stopping" would not fit that sub-case. My words say "before it has ended", which covers both.

## 2. Where the words go

**A new item 88, at the end of the "On main since v0.1.0" list.** Its last item is 87, and there is no 88 at 7e89c22a.

Reasons:
- No item covers the open-during-export question.
- Item 82 mentions the question only in its source comment. Its text is about the two Cancel buttons, and it is the advisor's KL-C, copied byte for byte. Adding the case there would mix two subjects into a ruled text.
- Item 86's comment sets the precedent of taking the last number so that no other number moves.

## 3. The draft words

Proposed item:
```
88. **An open asked for before an export cancelled by the previous open has ended asks about that export again, and the question's first sentence and last clause are then untrue.**
    You open a second dataset while an export of the first is running, choose Cancel the export and go on, and the second dataset is opened. The export has been asked to stop, but the app treats it as running until it has ended, and it stays listed in Jobs until then. If you ask to open a third dataset in that time, while no export of the second dataset is running, the same question comes up. Its first sentence, "An export of the open dataset was running when this open was asked for.", is then untrue: the export is of the first dataset, not of the second, which is the one on the map. If you choose Cancel the export and go on and the third dataset is opened, the second dataset is closed as soon as the third has opened, and not once the export has ended, as the question's last clause, "the dataset it replaces is closed once the export has ended", says. If you choose Keep exporting, the third dataset is not opened, the second stays on the map, and the earlier request to stop the export is not taken back. Whichever you choose, the first dataset is closed when its export has ended. This is read from the code.
```
The two quoted spans are byte-copied from N2 as above.

Proposed source comment, in the file's form. `<the advisor's ruling>` is a placeholder:
```
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <the advisor's ruling> on lead-data's draft, for the case the human accepted in approving ADV-2026-12-15-09 (state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md; the approved draft, item 2, at state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-for-the-humans-approval-n2-goes-in-as-approved-the-rare-case-into-known-limitations.md), placed by ADV-2026-12-15-10 item 6. The edge is D-1 of governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md, read by both build gates at 3dc446a6 (state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md, its section 2 and finding 2; state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md, its section 3). The bold first sentence and the line break after it are this file's form for an item. Where the code does each clause, by symbol: the question is OpenDuringExportAsk in frontends/shell/src/feature/OpenDuringExportAsk.tsx; confirmOpen in frontends/shell/src/App.tsx asks whenever exportRunsRef holds a run and never compares a run's dataset with the one on the map; handleExportRunning in the same file binds each run to admittedDatasetRef.current when the run is reported, and removes it from exportRunsRef and from exportJobs (the Jobs row, item 81) and releases its consumer only when its ended resolves; answerOpenAsk(true) marks the ask's runs and the standing ones and calls each run's cancel, and answerOpenAsk(false) calls none and withdraws nothing; admit in frontends/shell/src/workspace/workspaceState.ts moves the one view to the new dataset, so the dataset on the map, which has no export, is left with no consumer, and the close effect in App.tsx closes at once each dataset selectClosable returns, while the dataset whose export is ending keeps that export's consumer until its ended resolves. An export of the dataset on the map can run beside it, since run_exclusive in frontends/shell/src-tauri/src/publish.rs keys a run by its dataset; with one running, the first sentence is true and the last clause holds for the dataset on the map. Not covered: nothing in the code bounds how long an export takes to end after it is asked to stop, and a cancel late in a large export is not measured (the reviewer's section 3); whether the window takes input while the Save picker is open, during which a cancel finds no token and stops nothing, is not settled (both gates; the node of ADV-2026-12-15-08 item 7). -->
```
No existing item changes.

## 4. Every other place the words touch

**N2's sentences:**
- **"An export of the open dataset was running when this open was asked for."** True outside the case. In the case it is untrue, and the new item says so.
- **"Keep exporting, and the new dataset is not opened."** True, in the case too.
- **"Cancel the export and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is closed once the export has ended."** The first two clauses are true in the case. The last clause is untrue in the case, and the new item says so. It is true outside the case.

**W11 as 3dc446a6 holds it (pieced together):**
- **The first cell,** listing the strings to sight, the ask among them: stays true.
- **"Record the wording you approve or replace."** Stays true.
- **The two late-cancel statements sentence:** stays true. The new item does not touch them.
- **"The ask's line and the tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N2, N3), with no mark."** Stays true. The item declares a case and changes no line.

**KNOWN-LIMITATIONS items on export or open, at 7e89c22a:**
- **Item 10, v0.1.0 text** ("opening another replaces it"): stays true.
- **Item 10, its On-main paragraph.** Verbatim: `The app still holds one dataset at a time, and opening a project replaces the dataset as opening a file does.` The new words do not change how it reads. But a dataset kept open by its export already sits against "holds one dataset at a time", and that predates N2. See open point 6.
- **Item 30** (exit during a publish): stays true, a separate path.
- **Item 54** (the Table is cancelled when an export starts): stays true.
- **Item 56** (an export needs a connection): stays true.
- **Item 78** (Problems is emptied at every successful open): stays true. Opening C dispatches `opened`.
- **Item 81** (Jobs lists an export run): stays true. The new item relies on it for "it stays listed in Jobs".
- **Item 82** (separate Cancel buttons): stays true, text and comment. In the case, A's row still reads Cancel until the run ends.
- **Item 86** (an open refused after two tries): stays true. The new item's "and the third dataset is opened" leaves a refused open out.
- **Item 87** (Save picker across a reload): stays true, a separate path.

**engine/ and kernel/:** no interface, test, ADR or KNOWN-LIMITATIONS pointer in either owner's index is touched. The item is a shell limit.

## 5. Open points

1. **N2 and W11 at 3dc446a6 were not read from the blobs.** I had no shell tool, so `git show` could not run. N2 is the form's §0.1 fence. W11 is the form's §2.5 New set in main's row. The custodian's script should check both against 3dc446a6 before the words are relied on.
2. **The words leave out "rare" and any claim of how often the case happens.** Both gates say reach in ordinary use is "cannot say", and nothing bounds the time a cancelled export takes to end.
3. **The Keep exporting sentence goes beyond the advisor's item 2.** It is true by `answerOpenAsk(false)`, which calls no cancel and takes back nothing. The advisor may drop it.
4. **I added the condition "while no export of the second dataset is running".** Without it the case does not hold, because of `run_exclusive`'s per-dataset key and `PublishPanel`'s per-dataset key.
5. **Number 88 could collide.** Any other piece on main that adds an item before this one commits, or the merge of `release/v0.2` into main that item 86's comment expects, could take 88. Check at the commit.
6. **Item 10's On-main sentence "The app still holds one dataset at a time"** reads against a dataset kept open by its export. That predates N2, is outside this piece, and is noted for the advisor.
7. **The source comment is a proposal.** Its ruling id is a placeholder, and its "Not covered" sentences rest on the gates' readings.

## Files read

All under D:/wt/read-klb9-1215 at 7e89c22a.
- **engine/README.md and kernel/README.md:** the owner's index sections.
- **Read whole:**
  - state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-…md
  - state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md
  - both build gates at 3dc446a6 (architect, reviewer)
  - ADV-2026-12-15-08
  - ADV-2026-12-15-12
  - frontends/shell/src/feature/OpenDuringExportAsk.tsx
  - frontends/shell/src/workspace/workspaceState.ts (lines 1 to 228)
- **Read in part:**
  - ADV-2026-12-15-03, item 2, by grep
  - ADV-2026-12-15-10, items 4 to 7
  - governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md: §0.1 N2, §2.1 N2 with D-1, §2.5 W11, and by grep, Amendments 3 and 4 and invalidator 2
  - frontends/shell/src/App.tsx: `handleAdmitted`, `handleReopened`, `handleRecovered`, the export block (`exportRunsRef`, `handleExportRunning`, `confirmOpen`, `answerOpenAsk`), the close effect, the `PublishPanel` and `RecoveryOffer` mounts
  - frontends/shell/src/admission/AdmissionPanel.tsx: `runAdmitPath`
  - frontends/shell/src/publish/PublishPanel.tsx: `ExportRunReport`, `runExport`
  - frontends/shell/src-tauri/src/publish.rs: `run_exclusive`
  - frontends/shell/MANUAL-WALKTHROUGH.md: row W11
  - KNOWN-LIMITATIONS.md: header, items 10, 30, 54 to 56, 77, 78, 81 to 87, the On-main section's heading, and the item headings by grep
- **By grep only:** `confirmOpen` callers in frontends/shell/src.

REPORT PATH: state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md

No call was refused.
