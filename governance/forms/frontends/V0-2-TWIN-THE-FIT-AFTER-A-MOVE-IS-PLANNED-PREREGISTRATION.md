# The fit after a move is planned, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today on `release/v0.2` a user applies a filter and drags or zooms before the first data has come. The map then fits itself to that data, asks for nothing in the view it now shows, and the status line still says "Showing all features in view." In the two runs of the app on this branch's code, 6,686 to 14,571 of the 25,600 cells in view were not drawn, and one small drag drew them all. With this twin the map asks for the view it fitted itself to, with no further drag, and says that all features are shown only when that view is filled.
- **Authority.** PLAN node `twin-v0-2-the-fit-after-a-move-is-planned`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 say how the twins are made. ADV-2026-12-24-34 item 5 lets this form be drafted. This is the fourth of the five.
- **The piece on main**, called "the piece" below: pull request 472, node `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned`. Its form is `governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md`, called "the piece's form".
- **The earlier twins:** twin 1 (`governance/forms/frontends/V0-2-TWIN-A-TILE-THAT-LOSES-ROWS-READS-INCOMPLETE-PREREGISTRATION.md`), twin 2 (the failed tile that is asked for again) and twin 3 (the file with its own row-number column).
- **Grounds** (ADV-2026-11-18-02 item 2): concurrency. The repair stands on the order of a camera change, a first load, a fit and a plan, and this branch plans differently from main.
- **Drafted by** the architect, by reading. Nothing was run for this form.
- **Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-v0-2-twin-4-the-fit-after-a-move-is-planned-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-v0-2-twin-4-the-fit-after-a-move-is-planned-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-47 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-47-the-fourth-v0-2-twin-the-one-ruling-after-both-form-gates.md`) takes their pairs; at seven places both gave one. The reviewer's stand on C7, on the note's two sentences on the earlier look, on the row of the complete sentence and on the six waiting attempts of main; the architect's on item 68's comment; and the row on Clear has a cell of each. It answers the eight questions of this draft yes, as both gates do. What it says beside the words below:
  - **Item 68 and test P9** belong to this twin: they make the fourth repair true for this branch. The words of item 68 are proposals; the advisor fences them after the build gates, from the clause tables of both.
  - **R6b is made in two starts.** No deadline of the driver is raised.
  - **The second twin's pull request** says of item 68 that this twin, when it merges, answers its first half, by reading and not run. If that pull request has merged before it says so, this twin's body says it.
  - **The doc comment of `pendingViewportChange`** stays as on main. **Walkthrough row AC12** is not this twin's, and nothing goes to `release/v0.2` for it.
  - **ADR-028's note** is byte for byte the fence of ADV-2026-12-23-16 item 3: the heading 156 bytes, sha256 d4b47cc1a7f11a1f237ae6df8e8a73190de8846de1ad570425a6917a6bd1a841; the note 1793 bytes, sha256 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a. It is a commit of its own, after the notes of the first and second twin, and both build gates sign it clause by clause on the branch's code.
  - **When `release/v0.2` is merged into main after the tag,** main's words for item 68 stand.
- **Base.** The twin's branch is cut from the tip of `release/v0.2` after twin 3 has merged there. An amendment names that commit before any code is written. "The ground" below is that tip. It was read as 514f9e11f640ec9a53b3dcfa6528020263ee4bed with twin 1's product change on it and twin 2's as git merges it. Twin 3 was not read; by its list of files it changes neither product file of this twin. At the base, the custodian or a reader reads again the five facts of the piece's form, §0, and the places D1 to D6 of §2.2. If one of them reads otherwise, stop.
- **Where things go.** This form, its amendments and the reports go on main. The branch carries code, tests and words only. Main is never merged into it.
- **v0.2.0 is neither tagged nor released.** The fault is the branch's until this twin. No word of this piece says that v0.2.0 as released has it, or that later builds repair it.
- **Append-only**, with the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.

## §0 Disclosure

### 0.1 Known before this form
- The piece's results on main are known: its tests, its eight mutations, and its run of the app at main's head. There all 20 attempts with a drag or a wheel ended with 25,600 of 25,600 cells drawn and no further drag. The moved view was already planned in 14 of them and still waiting in 6.
- **The fault was seen in the app on this branch's own code**, at 514f9e11f640ec9a53b3dcfa6528020263ee4bed, in two starts of one debug build. Their reports, called A1 and A2:
  - A1: `state/consults/2026-12-23-apply-then-a-pan-the-same-run-on-the-release-branch-tester-report.md`. It ended after 8 of 22 attempts because the app's window was gone. The cause is not known.
  - A2: `state/consults/2026-12-23-apply-then-a-pan-the-release-branch-the-second-start-tester-report.md`. It made the other 14, and the window stayed.

| Attempts on the branch | The line said "Showing all features in view." | Cells of 25,600 not drawn | Reached by the repair? |
|---|---|---|---|
| Filter, then a drag; the planned order held: 10 (g01, g02, g04, g05, g08, g11, g12, g14, g15, g16) | 10 of 10 | 11,601 to 12,595 | yes |
| Filter, then a drag; the order did not hold: 6 (g03, g06, g07, g09, g10, g13) | 6 of 6 | 11,601 to 12,595 | **yes** |
| Filter, then the wheel: 4 (z1, z2 in; z3, z4 out) | 4 of 4 | 14,571 in, 6,686 out | yes |
| Clear, then a drag: 2 (c1, c2) | **0 of 2**; the line said that parts of the view are not drawn, to stay within the render budget | 22,080 of the 22,080 then in view, and 15,128 of 15,128 (not of 25,600) | by reading the block acts there too, but its plan can ask for nothing while the render budget is full; the line is true |

- **Why the order does not matter to the repair.** The new code asks one question when the map fits itself: was a view planned since the filter was applied (`hasPlanned`), or is one waiting to be planned (`pendingViewportChange`)? In the attempts whose order held the first is true. In the others the second is, or the first. Both lead to the same wait and the same plan. On main six attempts were the "waiting" ones too (g02, g03, g04, g06, g07 and g10; four of them are among the branch's six), and all were filled.
- **Clear with this file** loads more than the render budget holds. The line says so before and after this twin.
- Results of twins 1, 2 and 3 are not known to this form.
- Git merges the piece onto twins 1 and 2 with one conflict, in `WorkingCanvas.wiring.test.tsx`. That is not evidence that the twin is right. §2.2 is the reading that answers it.

### 0.2 The piece's commits that the twin carries
Merged on main by e9d80ef05. "Main at the piece's base" below is the first parent of that merge.

| Commit | What it holds | In the twin |
|---|---|---|
| afd87d0ea9f83c38581712d22aebef59ffc78a1f | the repair in the two product files; the new test file; the test U1 | yes; U1 with the lines of §4.2 |
| f241b61e8856def28c9b088166900134f0b76bbf | two test lines: the set-up `settled` waits out a plan the session still holds | yes |
| 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8 | the recorded mutations, comments only | the comments' form, yes; the OBSERVED lines are made new on the branch |
| c545854d492821da26f9ab127d499a7882b7f9f8 | ADR-028's note | yes, byte for byte |
| 6fbc27846b3e0f659cff859a8c82aad59ba9410c | item 64's source comment, first wording | only as 6aa0b8edf left it |
| 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2 | main taken in | **no** |
| 6aa0b8edf98b5caf086fb57c81990e2f3d1b1613 | the comment words both gates asked for | yes |

### 0.3 The later commits of main in the same files

| Commit | Did it repair a line of this piece? | In this twin |
|---|---|---|
| 19be24792 (row 34, choice 1) | No. | No. Not one of the five; it stays on main. |
| 710c099ec (the line reads the view shown) | No. | No. Twin 5's. |
| 16237d748, fedc2b08c, 0583e0a42, 08baf03d0, b0fc9cfe7 (the same piece: its note, tests, comments, words) | No. | No. Twin 5's. |

By search in main's tree at 97125785, the piece's block, its comments and `cameraFitted` stand as the piece wrote them. So the twin carries no state that main has since corrected. **No line of this piece rests on the larger window's piece.** The other way round it does: twin 5 stands on this one.

## §1 Claims

The claims are the piece's C1 to C6 (the piece's form, §1). They hold in the harness of §3, on this branch.

- **C1 to C6:** as the piece's form, §1, with the same tests that falsify them. By reading, C1 and C2 also cover a move made before the first data of a Colour by refill, since on this branch such a refill fits the map again (D11). No test or run of this form shows that case.
- **C7, on this branch only.** A filter is changed while the previous first load is just finishing, and that load's end plans the old view. When the new load's data then fits the map, the fitted view is asked for too, unless a Cancel came first, and no complete sentence comes between that fit and that plan. *Falsified by* P9.

**Not covered,** beside the piece's own list (the piece's form, §1 "Not claimed" and §2 "Named and left"):
- a second plan after the render budget has room again (item 97). If the over-budget flag still stands when the fitted view is planned, that plan can ask for nothing until the next pan. The line then does not say that all features are shown;
- the way this branch counts rows it already holds near the budget (item 98);
- the grid that is set from part of the data (item 68, its second part);
- a window made larger after a fit, and a saved project's view: twin 5;
- a Cancel inside the fitted view's wait, which does not stop its plan.

**May not be claimed:** any speed; how often this happened; any behaviour at the shipped render budget; that the false sentence is gone from the branch in every case (twin 5 is not made); that a test passed before its run is filed.

## §2 The change

### 2.1 The product change
As the piece's form, §2, line for line, in two files:
1. `frontends/shell/src/canvas/WorkingCanvas.tsx`: `TileBatchIngestOutcome` gains the optional `cameraFitted`; `pushTileBatch` answers it from `renderedByAutoFit`; the doc of `shownViewportBbox` names its two callers.
2. `frontends/shell/src/residency/candidateArmSession.ts`: the one block in `ingestAndMaybeEstablishFrame`, just before its last `emitResidencyStatus()`, and the comments the piece changed with it.

**Two comments more, which this branch needs and main did not.** No code line. Both speak of the moment between a new first load's start and its stream (item 68), which main has repaired and this branch has not. With this twin both would say something untrue.
- In `candidateArmSession.ts`, in the comment above the first look's own plan, the sentence that begins "That plan sets `hasPlanned`, so the new look's own terminal plans nothing". Proposed in its place:

> That plan sets `hasPlanned`, so the new look's own terminal plans nothing: the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame` (the fit after a move), unless a Cancel came first, and no complete sentence comes between that fit and that plan.

- In `frontends/shell/src/residency/residencyStatus.ts`, in the doc comment that names KNOWN-LIMITATIONS item 68, the words from "is read as current and can plan the view shown then" to the end of that sentence. Proposed in their place:

> is read as current and can plan the view shown then; when the new look's data then fits the map, the fitted view is asked for in its turn, unless a Cancel came first, and the first clause is not sent between that fit and that plan.

| Clause | Code |
|---|---|
| that plan sets `hasPlanned` | `handleViewportChange`, called from the look's terminal |
| the new look's own terminal plans nothing | its guard reads `!hasPlanned` |
| the fitted view is asked for by the block | `cameraFitted` true and `hasPlanned` true; the wait gets the shown box |
| no complete sentence between that fit and that plan | `pendingViewportChange` is set in the block, and `settledState` answers no settled state while it stands. Before the fit the line can say, truly, that all of the earlier view is shown |
| unless a Cancel came first | `relinquishFill` sets `hasPlanned` to false, so with no view waiting the block is passed over; the line is then the stopped one, never the complete one |

The comment on the status just above the first of the two, which says that the status can read settled until the new look's first batch, stays true and is not changed.

If the ground is as read, `WorkingCanvas.tsx` goes from blob 33d0a0743 to 7a8f40740. `candidateArmSession.ts` would go from 8ad7abdc2 to b376502b8 by git's own merge, and ends as another blob here because of the comment above. Another blob is not a fault by itself; each differing line is then named.

### 2.2 What the repair stands on: the branch against main

"Main" is main at the piece's base. "Same" means the same by reading.

| # | Place | On the ground | On main | Does the twin hold? |
|---|---|---|---|---|
| D1 | How the canvas answers a batch | `pushTileBatch` fits the camera once (`renderedByAutoFit`) and does not report it. | The same. | **Holds.** The field is added as on main. |
| D2 | How the session takes the answer | `ingestAndMaybeEstablishFrame` reads the outcome, then sends the status last. It is called for the first load's batches and for tiles. | The same. | **Holds.** The block has the same place. |
| D3 | The pending change and the wait | One debounce of 120 ms; the last box wins; `handleViewportChange` clears the flag first. | The same. | **Holds.** |
| D4 | `hasPlanned`, and the second plan | One plan per camera change (item 97). | A second plan after the over-budget flag clears. | **Holds.** The repair needs one plan. Item 97's pause can reach the fitted view too; the line does not say complete then. |
| D5 | The first load, its tiles, and the moment before its stream | An earlier load that ends in that moment is read as the current one and plans the view shown (item 68). Its batches in that moment are taken in too, and can make the map fit. | Repaired, by `untiledLookGeneration`. | **Holds, and answers more:** a fit by such a batch is planned by the block or by the end of a look; the fitted view is planned after it (C7). **Two comments and item 68 would be untrue** (§2.1, §2.4). |
| D6 | The shown box | `shownViewportBbox`: the camera last written, the frame's origin, the canvas's size; null before a camera or at no size. | The same. | **Holds.** Its doc names one caller, and the piece's words name two. |
| D7 | The stopped sentence | `nextResidencyStatus` refuses a within-budget or an over-budget status over a standing `candidate-relinquished`. | The same. | **Holds.** P8. |
| D8 | The budget count | A batch is counted whole, rows already held included (item 98). | Only rows not yet held. | **Holds.** The repair reads no count, and the tests use the shipped cap, which their few rows never reach. |
| D9 | Twin 2's failed tiles | Asked for again at the next plan that covers them. | The same. | **Holds. A fit that replaced a move now counts as a camera change:** it leads to a plan, and that plan asks for a failed tile of the fitted view again. A fit with no move is planned by the first load's end, as before. |
| D10 | `resetFitForNewGeneration` | It takes no option. | It takes `keepCamera`. | **The product holds.** The piece does not call it. **U1 needs other lines** (§4.2). |
| D11 | A refill after Colour by | The map fits itself again. | It keeps the view. | **Holds, and covers more:** a move before that refill's first data is answered too. **Twin 5's form must read this row.** |
| D12 | `shownViewIsPlanned` | Absent. | Absent at the piece's base; added later. | **Holds.** It is twin 5's. |
| D13 | `WorkingCanvas.wiring.test.tsx`, its end | It ends before main's tests of the ceiling and of the kept view, and does not import `attributeBatchIpc`. | Those tests stand there. | **Needs other lines** (§4.2). |
| D14 | The engine, a request with an area | No setting for rows whose stored bounds are NaN. | It has one. | **Holds.** The run's file has no such row, and both runs on the branch drew every cell after one small drag. |
| D15 | `KNOWN-LIMITATIONS.md` | Item 64's comment has the clause the piece corrected. Item 68 is live. | Item 68 is no longer a limitation. | **Item 64's comment takes main's words. Item 68 needs other words** (§2.4). |
| D16 | ADR-028's end | After twins 1 and 2: the same as main's before the piece. | The same. | **Holds.** §2.3. |

The rows that differ from main are D4, D5, D8, D10, D11, D13, D14 and D15: eight.

**The five places with other lines:** U1; the comment in `candidateArmSession.ts`; the comment in `residencyStatus.ts`; item 68; and one added test, P9.

**Seam** (the human's rule of 2026-09-16): the one product caller of `cameraFitted` is the session. P1 proves it through the real canvas, and R6 in the app.

### 2.3 ADR-028's note
The twin appends the piece's heading and note byte for byte, after the notes of twins 1 and 2:
- the heading, one line of 156 bytes, sha256 d4b47cc1a7f11a1f237ae6df8e8a73190de8846de1ad570425a6917a6bd1a841;
- the note, one line of 1793 bytes, sha256 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a (ADV-2026-12-23-16 item 3).

The ADR file is blob 945fcbb49 before it and must be a53203702 after it, as on main.

Clause check on the ground (clauses named in paraphrase):

| Clause | On the branch |
|---|---|
| The trigger: Amendment 2's reopen condition was met in a run of the app | True as a pointer to main's record. That report is on main and not on the branch. A1 and A2 show the same on the branch's code. |
| The named piece is the answer | True: the twin is that piece. |
| The fitted view takes the replaced view's place in the ordinary wait and is planned as a move is | True (the block; D3). |
| A later move or a new look takes its place | True (`onViewportChanged` gives the wait a new box; `reissueUnrestricted` cancels it). |
| With no tile frame at the wait's end, the look's clean end plans the shown view, unless a Cancel came first | True (the look's terminal and its guards). |
| No completeness claim while it waits | True (`settledState` with a pending change). |
| Latch, protection, cover and fit unchanged | True: none is in the diff. |
| A window enlarged after a fit can show area not asked for until the next move | True until twin 5, and after it: twin 5 changes the line and adds no request. |
| A Cancel in the wait does not stop the plan if a frame exists | True (`relinquishFill` leaves the wait alone). |
| A map of no size: the fitted view is not planned | True (D6). |
| Class 1; no wire change; no performance claim | True. |
| A later comparison of arms declares it (Amendment 3, consequence 5) | True: Amendment 3 stands on the branch. |
| Reopen | True. Near the budget, item 97's pause can leave the fitted view's plan with nothing asked for; the line is then the over-budget one or the one that says some areas were not loaded, never the complete one over a part not drawn. |

The note waits for the advisor's ruling that the branch takes it. It is its own commit. Both build gates sign it clause by clause on the branch's code. A clause found untrue goes to the advisor before anything changes.

### 2.4 Limitation items and the walkthrough
Words are proposals. The advisor rules them after the build gates (ADV-2026-12-24-21 item 10).

**No item is removed:** no item of the branch describes the fault this twin repairs.

**Item 64, its source comment.** After "no plan runs until the next pan or zoom" the branch takes main's bracket, byte for byte: 219 bytes, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b. No shown word changes. The comment's timing case at its end stays true.

**Item 68.** Its title and the first half of its paragraph say that after such a filter change the new view stays unfilled until the next pan or zoom, under a line that can say all features are shown. With this twin that is untrue. Its second half, on the grid, stays true, and there the line does not say that all features are shown. The item's words are the architect's and the advisor's, not the human's. Proposed title:

> **A filter change made while the previous data load is finishing can leave part of the new view unfilled, and the status line then does not say that all features in view are shown.**

In the paragraph, the two sentences before "When the previous load completes inside that moment" stay. The sentences from there to "it has not been seen in the running app." give way to:

> When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries. When the new load's data then makes the map fit itself, the map asks for the tiles of the view it then shows, with no pan or zoom.

After that the paragraph stays, with one change: "This second effect was met once" becomes "This effect of the grid was met once".

| Clause | Code on the ground, with this twin |
|---|---|
| the map can ask for tiles of the view shown at that instant | the earlier look's terminal passes its guards while the new look's ticket is awaited in `issueUntiledQuery` |
| under the filter the new load carries | `reissueUnrestricted` sets the filter before it asks |
| the new load's data makes the map fit itself | `resetFitForNewGeneration` arms the fit at each reissue |
| the map asks for the tiles of that view, with no pan or zoom | the block; P9 |
| part of the view can be left unfilled, and the line then does not say all | the item's own second half, unchanged |

Its comment names this form and P9, and says which words are replaced and by whose ruling. Its clause that the next plan comes at a camera change is corrected: the next plan is the one the block asks for when the new look's data fits the map. The comment also names two cases that need the same moment and are not in the item (`governance/AUTONOMY.md` §31): a Cancel pressed before that fit, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and item 97's pause, in which the fitted view's plan can ask for nothing and the line does not say that all features are shown.

**Items 7, 39, 61, 97, 98, 101 and 102** stay true and are not changed; so does the item that twin 2 adds. **The walkthrough and the e2e README** do not change: by search, neither names this fault or item 68.

### 2.5 Class, posture, the three rules
- ADR-006 class 1: display state only; nothing in the workspace changes.
- No protocol literal, no string the app shows, no dependency, no workflow, no Rust, no constant.
- **Posture (a), (b) and (c):** expected to change nothing. No page command, no `capabilities/` entry and no data-plane admission is touched. The same request is made, at most one plan more per fit that replaced a move. Both build gates say so in their own words.
- **The human's three rules** (2026-12-17). No operation, count or button changes. Scrolling changes no control that is not open: no control is touched, and the wheel over the map is no control. Opening a tool never moves the map: the block reads the camera through `shownViewportBbox` and never writes it.

## §3 Fixtures

- **In the test process:** as the piece's form, §3, with the shipped vertex cap. The branch has every helper the test file imports. U1 also uses `frontends/shell/src/testUtils/attributeBatchIpc.ts`, which is on the branch.
- **For the app,** the file and drivers of A1 and A2, if the custodian still has them:

| File | Bytes | sha256 |
|---|---|---|
| `H.parquet` (200,025,600 rows, 25,600 of them under the filter, EPSG:2056) | 1,025,956,625 | d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41 |
| `drive.mjs`, the run on main | 26,887 | d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c |
| its copy of A1, paths changed only | 26,910 | 36d8ec6cbb9f3a2df59f725d07d4ce8459b84a1e6d04782b3397ea6ceae5f3e4 |
| `drive-2.mjs` of A2 | 29,357 | f4dc3618f768ec5525d15f4d8a926267dc18f0d8f044f1a94bd0a5cbd0f32e84 |
| `apply_pan_file.rs`, the file's maker | 13,247 | 64143975ee4bef39134e1e8341193da532c10e895b30124fcde03f8e4ef25a19 |

The custodian confirms by command, before the base's amendment, that `H.parquet` and `drive-2.mjs` are there with these hashes. If not, stop: the advisor says whether the maker makes the file again.

## §4 Tests

### 4.1 The piece's tests
P1 to P8, with the same names, order and assertions (the piece's form, §4), in `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`. The file is main's at 6aa0b8edf but for: the header, which names this form beside the piece's; the OBSERVED lines, made new at the twin's own commit; and P9.

### 4.2 The two places with other lines

**U1,** `cameraFitted is true for the batch that fits the map and for no other`, in `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`. Its first two steps are main's: the first batch reads true, a second reads false. Its third step on main resets the fit with `keepCamera`, which this branch does not have; a plain reset would arm the fit, and the batch would rightly read true. On the branch the third step is: `clearAllTiles()`, then `resetFitForNewGeneration()`, then `applyView` with a centre and a zoom, as the app does for a saved view, which marks the fit as done; then a batch, which reads false. Its message is: a batch after a saved view was set does not.

What git's conflict in that file holds: only the last describe, the one with U1, is this piece's. The tests of the ceiling and of the kept view beside it are other pieces of main and are **not** taken. The file gains one import line, `attributeBatchIpc`.

**P9,** a test of this branch only. Its name in plain type: fit after a move, P9: an earlier look that ends before the new look's ticket plans the old view, and the new look's fit still ends with the fitted view filled. The order, in the piece's rig:
1. a settled open; a reissue with the filter, whose look (A) sends its batch and fits, and does not end; a move to V, planned; V's tiles end;
2. a second reissue, with no filter, whose `viewportQuery` answer is held by a once-only promise with a stream name of its own (B); the test starts this reissue and does not await it before step 4, since the rig's own helper would wait for the held answer;
3. A ends, Completed. Set-up assertion: exactly one plan came, and it asked for V;
4. the held answer is let through; the canvas's `resetFitForNewGeneration` once more, as `applyFilter` does; V's new tiles are held;
5. B's batch comes and fits the map. Set-up assertions: the fit came, and `expectFitSetup`;
6. V's tiles end; B ends; set-up assertion: no plan ran inside the wait;
7. a full wait; every tile ends; `expectFilled`; exactly one plan after B's batch.

On the ground it fails: row 3 is missing, tiles of the shown view are not whole, and a complete event came while row 3 was missing. If the order cannot be set up in the rig, stop.

### 4.3 Existing tests
None changes. All are predicted green: `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, `residencyStatus.test.ts`, the wiring test, and the test files of twins 1 and 2. They were not each walked line by line. The three main tests that the piece's form names for the kept view and for item 68's moment are not on the branch, and nothing here rests on them.

### 4.4 Mutations
M1 to M8 as the piece's form, §4: the same change, each alone, observed, then reverted. The comments name the same mutations as on main; P9's names M3. Predicted red, by a walk through the ground's code:

| Mutation | Red |
|---|---|
| M1, the session ignores `cameraFitted` | P1, P2, P3, P4, P5, P8, P9 |
| M2, only a planned view counts | P2, P5 |
| M3, only a waiting view counts | P1, P3, P4, P8, P9 |
| M4, every fit counts | P6 |
| M5, marked pending, no box given to the wait | P1, P2, P3, P4, P5, P8, P9 |
| M6, the box given, not marked pending | P1, P3, P4, P9 |
| M7, the canvas answers true for every batch | U1, P7; also P1 to P6, P8 and P9 |
| M8, the data's extent in place of the shown box | P1, P2, P3, P4, P5, P8, P9 |

The walk, for the two that carry most. **M3:** in P1 the move to V has been planned, so nothing waits when the fit comes; the block is passed over, the look's end finds `hasPlanned` true and plans nothing, and row 3 is never asked for. P9 is the same with V planned by A's end. **M6:** the plan still comes, but V's tiles and the look end first; the view planned last is whole, nothing is pending, and the complete sentence is sent while row 3 is missing.

A red test beyond the table is recorded by name and is not a stop; M4 and M7 may also redden the real-canvas files of twins 1 and 2. A predicted red that stays green is a stop.

## §5 Predictions, runs, invalidators

Every run is made inside the shared machine hold, with the floor check first in each hold. Each has its start and end by `date -u`, its exit code, and the time limit and log bound the brief gives. The order is R0 to R7.

**R0, preparation.** A worktree cut from the base; `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, both from the lockfiles; the shell's `npm run build`, **before any test is added** (with U1 in place and the field absent the build fails and leaves a provisional notice that reddens the notice tests); a debug build of the app's crate with `--locked`. `git status` shows no lockfile changed.

**R1, red on the ground.** The tests, with the two product files at the base. Predicted to fail exactly: P1, P2, P3, P4, P5, P8, P9 and U1. P6 and P7 pass.

**R2, the head.** The new file and the wiring test pass in full, and so do the lost-rows file of twin 1 and the failed-tile file of twin 2.

**R3.** M1 to M8, as §4.4. After each, the files match the head again.

**R4, the whole shell.** `npx vitest run`, `npx tsc --noEmit`, `npm run verify`, each exit 0. No count of tests is predicted.

**R5, from the root.** `verify-cites`, `verify-quotes`, `verify-test-claims` and `verify-mutation`, each exit 0; the last checks names and is not an observation of a mutation. Three comparisons by script: the changed lines of `WorkingCanvas.tsx` equal the piece's at 6aa0b8edf; those of `candidateArmSession.ts` equal the piece's but for the one comment of §2.1; `residencyStatus.ts` differs from the base in comment lines only.

**R6, the app, on the branch's own build.** The recipe is A2's. The debug build answers on the debug port only when it was made with the suites' window overlay: either `npm run e2e:selection` has built it so, or it is rebuilt with that overlay in `TAURI_CONFIG`. No app may listen on the port; a check of the ports stands before each launch, in the same hold. The report shows that the page the app ran was the checkout's.
- **R6a, on the ground:** the two product files at the base; `drive-2.mjs`, paths changed only; the control and 14 attempts.

| Attempts | Predicted |
|---|---|
| control | 25,600 of 25,600 drawn |
| 8 drags, 4 wheels | the complete sentence in 12 of 12, with 11,601 to 12,595 (drag) or 6,686 to 14,571 (wheel) cells not drawn |
| 2 Clears | the over-budget sentence, and no complete one |

- **R6b, at the head, in two starts,** each in a run folder of its own, since the driver writes its pictures and logs under fixed names. The first start: `drive-2.mjs` as in R6a (g09 to g16, z1 to z4, c1, c2). The second: the same driver with one line changed, the loop from 0 to 8 in place of 8 to 16 (g01 to g08, and z1 to z4, c1 and c2 once more); its new sha256 is recorded. One start cannot be counted on for all 22 attempts: the driver begins no attempt later than 2,350 s after its start, and in A2 the last of 14 attempts ended more than 2,030 s after the control's file was open. Every attempt of both starts is reported.

| Attempts | Predicted |
|---|---|
| control | 25,600 of 25,600 drawn |
| 16 drags, and 4 wheels in each start | 24 of 24 end with 25,600 drawn, 0 not drawn and the complete sentence, **before** the small drag |
| 2 Clears | the over-budget sentence, cells not drawn, and no complete sentence |

- For each attempt the report says whether the moved view was planned or still waiting at the fit. The driver's order line and its request lines tell, by the page's clock: with the gesture's end before the first batch, a request with an area before that batch means planned, and the first such request about one wait after it means waiting. An attempt whose gesture ended after the first batch is neither, and is named. Both must occur among the 24.
- **What is a failure:** at the head, any complete sentence with a cell of the shown view not drawn; any of the 24 that ends otherwise, or one of the 22 attempts not made; one of the two cases missing. On the ground, any of the 12 without the fault. 23 of 24 is a failure.
- **If the window is gone** part-way, as in A1: the attempts made are reported, those not made are named, and there is no further start before the advisor answers.

**R7, the suites beside, one at a time,** each after a check of the ports, since the first two leave an app running: `npm run e2e:regression`; `npm run e2e:selection`; `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, the exe made on the branch by `npm run build:measure`. They are run for pass or fail and not for numbers. They read fixtures from the fixed folder their files name, which is the main checkout's; the files are checked to be there first. `e2e:selection` may run before R6, where it makes the build with the port.

**The test that ran past its own time limit** (ADV-2026-12-24-36). The shell's whole suite holds one test that ran past its own limit of 30 seconds on twin 1, with no assertion failed. The ledger's entry of that finding names it. This twin changes nothing that test reads. If it fails here, in R4, in a gate or on the pull request:
- it goes to the advisor at once, with the log; the run stands as it ended;
- nobody runs the suite again to have a green run to show, and the limit is not raised;
- the piece does not go on to its merge before the advisor answers. At the head that merges, the shell workflow's own run is green.

**On the pull request.** The shell workflow starts, on Windows, with its two jobs (the tests, and the build of the installer), and so do the governance checks, by the ADR's path. The sign-off check, the exposure scan and the ported-notices check start on every pull request. **The workflow with the macOS job does not start:** its path filters name `kernel/`, `engine/`, `renderer/`, two protocol folders, the Cargo files and itself, and this twin touches none. So no macOS result is waited for, item 2 of ADV-2026-12-22-16 is not needed, and nothing says that macOS was green. If the job starts after all, the diff holds a file it should not: stop.

**The reviewer's build gate repeats** R1, R2, M1, M2, M3, M4, M6, M7 and M8, and reads R6a and R6b.

**What stops the work and goes to the advisor**
1. R1 fails any other set, or P6 or P7 fails on the ground.
2. The product change needs a line that is not the piece's or §2.1's, or the twin needs another change of main, or it needs twin 5.
3. P5 cannot be set up through an interactive camera change, P9 cannot be set up, or a plan in the harness asks for more than 160 tiles.
4. A failure of R6 as defined above, a file with another hash, or a run that is VOID.
5. A second fit after the first data, or plans that follow each other without a move.
6. A new or existing test, or one of R7's suites, fails at the head. No bound is raised.
7. A predicted red of §4.4 stays green.

**No timed series is owed.** One plan is added per fit that replaced a move, and none per batch or per camera change. No speed is claimed (docs/08).

## §6 Instruments

Assertions, the session log, and R6's driver, which stays out of the diff. No measurement.

## §7 Declared values and ceilings

- **No new constant**, in the product or in the tests beyond the piece's.
- **Size**, added plus removed, by `git diff --numstat` from the base to the head:

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 10 | 16 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 29 | 34 |
| `frontends/shell/src/residency/residencyStatus.ts`, one comment | 2 | 4 |
| **Product** | **41** | **54** |
| `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx` | 500 | 520 |
| `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | 28 | 35 |
| **Tests** | **528** | **555** |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 4 | 4 |
| `KNOWN-LIMITATIONS.md` | 8 | 10 |
| **Words** | **12** | **14** |
| **In all, 7 files** | **581** | **623** |

- An overrun is recorded as class 8, and this section is not edited. Past 650 in all, stop.
- **Shared with the earlier twins:** `candidateArmSession.ts` (1 and 2), `WorkingCanvas.tsx` (1), ADR-028 (1 and 2), `KNOWN-LIMITATIONS.md` (1, 2 and 3). The other three files are this twin's alone. That asks two things at its turn: the branch is cut only after twin 3 has merged, and the places of §2.2 are read again at that commit.

## §8 Block on sight

1. Another change of main than this piece's: `untiledLookGeneration`, `keepCamera`, the second plan (item 97), the budget count (item 98), `shownViewIsPlanned`, the engine's NaN setting, or §0.3's commits. Git's merge of the wiring test brings such lines along; none is taken.
2. A merge of main into the branch, or a base other than the commit the first amendment names.
3. A change of the protocol's literal.
4. A changed word of the human's, or of any string the app shows, or code that builds a shown line.
5. A dependency, a lockfile, a workflow or an installed version changed, or any Rust file.
6. A product line that differs from the piece's, but for the two comments of §2.1; any code line in `residencyStatus.ts`.
7. What the piece's form, §8, lists: a write of the camera; a change to `fitToExtent`, `lastQueriedRef` or the guards of the first look's end; a plan started by a batch whose fit replaced no planned or waiting view; a claim of speed.
8. A file outside §7's table, among them `App.tsx`, `tileViewportStreamManager.ts`, `tileIngest.ts`, `tileResidentSet.ts` and the test files of twins 1 and 2.
9. A name or an assertion of P1 to P8 that differs from main's, or a line of the tests that differs and is not in §4.1 or §4.2.
10. An OBSERVED line copied from main, or one that names a commit at which the mutation was not observed.
11. A git conflict marker anywhere; a driver, a log or a fixture of R6 in the diff.
12. Limitation words, or ADR-028's note, that the advisor has not ruled for this branch.
13. A changed tag message or changed release notes.
14. Words that say v0.2.0 as released has this fault, or that builds after v0.2.0 repair it.
15. The words "the false sentence is gone" or their like, while twin 5 is not on the branch.

## §9 Order and gates

1. **Form gates, narrow:** the architect and the reviewer each read the draft: §0.1's table, §0.2, §0.3, §2.1's two comments, §2.2, §2.3, §4.2, §4.4, the runs and the files.
2. This form is committed on main, with the gates' pairs, before any code. After twin 3 has merged, an amendment names the base, with the five facts read again and the custodian's check of R6's files.
3. **One worker builds.** Commits, in order: the product change with the comments and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R5 come before the build gates.
4. **R6 and R7**, then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says in its own words what the twin changes of posture (a), (b) and (c), that no shown string changed, that every product line is the piece's or one of the two comments, and whether P8 and P9 can fail. Each brings a clause table for item 64's comment, item 68, the two comments and the note.
5. **The words.** The advisor rules items 64 and 68. They go in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes. **The pull request's body** says in plain words, near its top, what a user sees now, and what is left after four twins:
   - the line can still say that all features are shown over a part that was not asked for: after the window is made larger, and, by reading and not run, with a saved project's view. Twin 5 answers these, and says what of a refill after Colour by is left on this branch, where the map fits itself again;
   - a filter change made while the previous load is finishing no longer leaves the fitted view unasked; the grid can still be set from part of the data, and part of the view then stays unfilled, under a line that does not say all (item 68);
   - a Cancel pressed in the short wait after such a fit does not stop the filling; a second Cancel does;
   - after a paused view the new ask can wait one more pan (item 97), and near the render budget a tile can be cut short (item 98);
   - Clear on a file larger than the render budget ends as before, with the line that says parts are not drawn.
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. Twin 5's branch is cut from the tip after it.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row. R6 shows it in the app.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-25 (before any code; it names the base, as the Base line of this form's head orders)

1. **The base** is `319db2a22f071ae56935af4712faaacaab6e36de`, the tip of `release/v0.2`: the merge of the third twin, pull request 490 (`state/consults/merge-checks/PR-490-97de090b1b51.md`). Its first parent is `b4ce48ea49fb838d2a75999988086c60863b69d7`, the merge of the second twin, so nothing else came onto the branch.
2. **The ground is the one this form read.** By a script: at the base `WorkingCanvas.tsx` is blob 33d0a0743, `candidateArmSession.ts` is blob 8ad7abdc2 and ADR-028 is blob 945fcbb49, the three that §2.1 and §2.3 name. `residencyStatus.ts` and `WorkingCanvas.wiring.test.tsx` are as they were at `514f9e11f640ec9a53b3dcfa6528020263ee4bed`. The third twin changed one file of the shell, the test `frontends/shell/src/skp/__tests__/fixtures.test.ts`, which this form names nowhere.
3. **The five facts of the piece's form,** read again there by the custodian, by symbol; each holds. The guards of the first look's end read `!hasPlanned` and `!pendingViewportChange`. `fitToExtent` with `false` clears `lastQueriedRef` and tells only `onViewShown`, never `reportViewport`, so the session is told nothing. `reissueUnrestricted` sets `frameEstablished` to false and calls `manager.clearAll`, which leaves the manager's frame. `isFillComplete` reads `hasPlanned`, the budget flag, the tracked count, the truncation, the recorded failures and each tile of the last cover through `isTileWhole`. The manager's sink ends its `onBatch` with the session's `onBatch`.
4. **D1 to D6 of §2.2,** read again there; each reads as the table has it. `TileBatchIngestOutcome` has no field for the fit (D1); `ingestAndMaybeEstablishFrame` sends the status last but for the scan's own bookkeeping (D2); `onViewportChanged` sets `pendingViewportChange` before the wait (D3); a plan comes from one camera change (D4); the comment above the first look's own plan still names the moment before the stream (D5); `shownViewportBbox` answers null with no camera or no size (D6).
5. **R6's files are there,** checked by command: `H.parquet`, 1,025,956,625 bytes, and `drive-2.mjs`, 29,357 bytes, each with the sha256 of §3.

### Amendment 2, 2026-12-26 (the closing amendment, written after the results were seen; pull request 494 at `63a616b3615f6f4a2af74d543ffbda8e5a89dc96`; class 8, `budget overrun, §7 not edited`)

References, hashes and figures only. No code and no test changes with this amendment.

- **The overrun.** `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx` is 528 lines, added plus removed, against at most 520: P9 and its set-up assertions are longer than planned. The tests in all are 555 of 555, the product 37 of 54, code and tests together 592.
- **The commits,** on the base `319db2a22f071ae56935af4712faaacaab6e36de`: 6c7b8243d the change with its tests, 27658cb65 the lines of the observed mutations, 18036c1ea one mark in P9's set-up, 33a347b8a the ruled words, 4074c4f03 the note at ADR-028, 63a616b36 one clause of the source comment of item 68. Both build gates read the range up to 18036c1ea.
- **The words.** ADV-2026-12-26-05 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-05-v0-2-twin-4-the-words-of-items-64-and-68-after-both-build-gates.md`) rules items 64 and 68 of `KNOWN-LIMITATIONS.md`, from the custodian's paper (`state/consults/gates/2026-12-26-v0-2-twin-4-the-fit-after-a-move-is-planned-both-build-gates-joined-for-the-advisor.md`). ADV-2026-12-24-47 rules the note at ADR-028: heading 156 bytes, note 1793 bytes; the file is blob a5320370286ed06e389b942ca2472a82769a2b20.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-reviewer.md`). No finding blocked. The reviewer's narrow read of the words and the note, at 4074c4f03: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-4-the-fit-after-a-move-is-planned-the-words-and-the-note-narrow-read-reviewer.md`); 12 of 13 new clauses signed, and the last is corrected at 63a616b36 with the reviewer's words.
- **The runs.** R0 to R5: the worker's report (`state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-worker-report.md`). R6a, R6b in two starts and R7, in the app: the tester's report (`state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-the-app-tester-report.md`); no stop of §5 was met. The reviewer's build gate read that report with its logs, which is what the architect's gate left open as E1. For the suites `selection` and `open-fills-fit-view` the window is shown by the last check that used it, not by a line on the window. The app was not run again after 18036c1ea, since only words changed.
- **A finding of the worker's first whole run,** at 27658cb65: `duckdbAmalgamation.test.ts` ran 39,904 ms and `noticeByteIdentity.test.ts` 34,864 ms, past their own limit of 30,000 ms, with no assertion failed. Both are among the five files of ADV-2026-12-25-14. None did in the reviewer's whole run at 18036c1ea; the slowest was `noticeDeterminism.test.ts`, 24,763 ms. The type check failed at 27658cb65 on one line of P9; 18036c1ea repairs it.
- **The size,** added plus removed from the base to the head: product 37, tests 555, words 12, in all 604 in 7 files.
- **The checks at the head.** All 8 jobs are green, the shell workflow's own run among them; no macOS job is owed, since no Rust, Cargo or workflow file changes. The runs: DCO sign-off (pull_request) 51880851207; Exposure scan (pull_request) 51880851206; Governance CI — plan, queue, site (pull_request) 51880851269; Ported notices (pull_request) 51880851282; Ported notices (push) 51880846722; Product CI — shell (pull_request) 51880851264.
- **One clause corrected.** ADV-2026-12-26-07 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-07-one-clause-of-the-comment-of-item-68-on-the-release-branch-and-a-check-refused-by-a-rate-limit.md`) replaces the first comment text of item 4 of ADV-2026-12-26-05: the new clause is 502 bytes, sha256 ee0ca53d3072ee5667c6ff2d91e29832096ad5bf3a8fc1214ea14e608f3f18fc.
- **A check refused,** at 4074c4f03: one of two Governance CI runs (51879227563) failed because GitHub refused eight look-ups of the plan check with a rate limit. No check of the content failed; it was not run again at that head.
- **For the later merge** of `release/v0.2` into main: main's words stand for item 68 and for the note at ADR-028, by ADV-2026-12-24-47; so do main's for the source comment of item 64.
