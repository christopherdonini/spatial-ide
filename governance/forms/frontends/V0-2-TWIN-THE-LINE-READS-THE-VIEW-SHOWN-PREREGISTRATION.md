# The status line reads the view shown, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today on `release/v0.2` a user opens a file, the map fits itself to the data, and the user makes the window larger. The map then shows ground the app never asked for, and the status line still says "Showing all features in view." In the run of the app on this branch's code, 34,219 of the 72,593 features in view were not drawn, and no request was sent. With this twin the line says there: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." A small pan or zoom loads them, and the line then speaks of the whole view.
- **What it does not do.** The larger map does not ask for the added ground by itself. That is another piece, for main only (ADV-2026-12-24-02), and it is not taken.
- **Authority.** PLAN node `twin-v0-2-the-line-reads-the-view-shown`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 and 15 say how the twins are made. ADV-2026-12-24-34 item 5 lets this form be drafted. This is the fifth and last of the five.
- **The piece on main,** called "the piece" below: pull request 479, node `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence`. Its form is `governance/forms/frontends/THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md`, called "the piece's form". The twin is made from the repaired head b0fc9cfe7 and from no earlier one (ADV-2026-12-24-07 item 7).
- **The earlier twins:** 1, a tile that loses rows; 2, a failed tile that is asked for again; 3, the file with its own row-number column; 4, the fit after a move.
- **Grounds** (ADV-2026-11-18-02 item 2): concurrency. The sentence is judged from the view shown, the last plan and the first look, and these change in an order this branch does not share with main in every point.
- **Drafted by** the architect, by reading. Nothing was run for this form.
- **Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-v0-2-twin-5-the-line-reads-the-view-shown-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-v0-2-twin-5-the-line-reads-the-view-shown-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-48 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-48-the-fifth-v0-2-twin-the-one-ruling-after-both-form-gates.md`) takes their pairs; at four places both gave one. The architect's stand on test A3 and on what a failure of R6 is; on line (a) both additions stand, with the two source comments in the architect's words; and the pull request's body names the architect's three items and carries the reviewer's list. It answers the four questions of this draft yes, as both gates do. What it says beside the words below:
  - **Item 110** takes main's present first sentence, the clause on the refill and the line on how it was found, as they stand in §2.4. Item 15 of ADV-2026-12-24-21, which kept the paragraph as first fenced, gives way for these. The advisor fences the item after the build gates.
  - **Line (a), with V21 and M22,** is the fifth repair made true for this branch, and can only take an exemption away.
  - **The declared case of §2.1 (b)** is a timing case under `governance/AUTONOMY.md` §31, declared and not repaired. The reopen clause of ADR-028's note stands beside it: the clause says what is a defect when it is met, and the declared case names one known way to it. If a run meets it, it is a finding under that clause and gets a piece of its own.
  - **ADR-028's note** is byte for byte, the heading 147 bytes and the note 2339 bytes, at the hashes this form names. It is a commit of its own, after the notes of the first, second and fourth twin. Both build gates sign it clause by clause on the branch's code, and say of the reopen clause what the point above says.
  - **When `release/v0.2` is merged into main after the tag,** main's side stands, as §9 step 9 has it, for item 68 and for ADR-028 where main has appended since too.
  - **An overrun of the App test file's figure** after the change of A3 is class 8 and no stop.
- **Base.** The branch is cut from the tip of `release/v0.2` after twin 4 has merged there. An amendment names that commit before any code is written. "The ground" below is that tip. It was read as 514f9e11f640ec9a53b3dcfa6528020263ee4bed with twin 1's product change on it, and twins 2 and 4 as git merges them. Twin 3 was not read. At the base, the custodian or a reader reads again the twelve facts of the piece's form, §0, and the rows of §2.2. If one of them reads otherwise, stop.
- **Where things go.** This form, its amendments and the reports go on main. The branch carries code, tests and words only. Main is never merged into it.
- **v0.2.0 is neither tagged nor released.** The fault is the branch's until this twin. No word of this piece says that v0.2.0 as released has it, or that later builds repair it.
- **Append-only,** with the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.

The short names "session", "canvas", "the first look", "the complete sentence" and "the not-loaded sentence" are those of the piece's form, its paragraph before §0.

## §0 Disclosure

### 0.1 Known before this form
- The piece's results on main are known: its tests, its mutations, and its run of the app.
- **The fault was seen in the app on this branch's own code,** at 514f9e11f640ec9a53b3dcfa6528020263ee4bed, in 3 of 3 tries with the same figures (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`):

| Step | The line | In view | Drawn | Not drawn | Requests |
|---|---|---|---|---|---|
| window 900 by 700, open, fit, rest | complete, 38370 loaded | 31428 | 31428 | 0 | 55, of them 54 with an area |
| window 1500 by 950 | **the same sentence**, 38370 loaded | 72593 | 38374 | **34219** | 0 |
| one drag of 6 px | complete, 80518 loaded | 72593 | 72593 | 0 | 115 |

- By reading and tests, and not by a run of the app on this branch: a saved project's view, a refill after Colour by, a closed region, a map made smaller and larger again.
- The results of twins 2, 3 and 4 are not known to this form.
- Git merges the piece onto twins 1, 2 and 4 with one conflict, in `KNOWN-LIMITATIONS.md`. That is not evidence that the twin is right. §2.2 is the reading that answers it.

### 0.2 The piece's commits that the twin carries
Merged on main by 096831fba1e7ea32e46438341dee129bf655de01. "Main at the piece's base" below is the first parent of that merge.

| Commit | What it holds | In the twin |
|---|---|---|
| 2bc90465b569d1a52504b98dd130827c8f73b3b5 | the tests, red on the base | yes, with the lines of §4.2 |
| 710c099ec2d8a473f06464c8c0c5fb47d8b52091 | the repair, four product files | yes |
| de8db9d060717795b9b69c99938ee579d807336d | V6 made stronger | yes |
| 422b01060596d776ac93715da0f3e27e703e614a | the recorded mutations, comments only | the comments' form, yes; the OBSERVED lines are made new on the branch |
| 16237d748113a09d46638430b85f4e6b774b0293 | ADR-028's note and the limitation, first wording | only as 0583e0a42 left them |
| fedc2b08c076ef65f061a2044ba12f793c518816 | the repair of the exemption (`lookRowsLetGo`), V20a, V20b | yes, with the line of §2.1 |
| 0583e0a42b18f7b5d6fe4695cee23233651511b8 | the ruled words, the places of two comments | yes |
| 08baf03d0 | main taken in, and by hand in the same commit: the two source comments split and reworded, and the item's number 110 | the merge, **no**; the two comments and the number, yes, as b0fc9cfe7 has them |
| b0fc9cfe7 | two source comments corrected (ADV-2026-12-24-22 item 1) | yes |

### 0.3 The later commits of main in the same files

| Commit | Did it repair a line of this piece? | In this twin |
|---|---|---|
| 7c82ff311, d5ecda40f (pull request 466) | No. | No. |
| pull request 480, merge 214af36f9 (item 39's added sentence, and the first sentence of main's item 110) | No code. **It corrected one sentence of this piece:** the first sentence of the item's paragraph no longer gives the Colour by refill as an example. | **The corrected first sentence, yes** (§2.4). Item 39's added sentence does not go to this branch (ADV-2026-12-24-21 item 15). |
| pull request 478 (items 111 and 112, `KNOWN-LIMITATIONS.md` alone) | No. | No. |

**What the piece rests on that only main has:** nothing it needs. It stands on twin 4, which is on the ground. Main has beside it the second half of the first-look guard, the eviction list without empty entries, and the mark that tells an earlier look from the present one. Rows D6, D7 and D8 say what their absence does.

## §1 Claims

Each holds in the harness of §3, for a session within the render budget unless it says otherwise.

- **C1 to C7:** as the piece's form, §1, with the same tests that falsify them; for C1 also V20a and V20b.
- **C8, on this branch only.** A first look that had to cut a row to stay within the render budget gives no exemption, although the map has let its entry go since. *Falsified by* V21.

**Not covered,** beside the piece's own list (the piece's form, §1):
- **a filter change made while the previous first load is just finishing, and then a Cancel or a new load that never starts** (item 68's moment, row D8). The earlier load's end can be taken for the new load's. If the new load then never ends by itself, because a Cancel stopped it or because it could not be started, and a fitted view is planned, by the short wait already running or after a later move, and the map is made larger, the complete sentence can stand over ground not asked for. It needs that end inside one request round trip. It is no worse than on the ground, and the source comment names it;
- a second plan after the render budget has room again (item 97);
- how this branch counts rows it already holds near the budget (item 98);
- the grid set from part of the data (item 68, its second part);
- the change of the display scale (not made; ADV-2026-12-24-01 item 8).

**May not be claimed:** any speed; how often this happened; that the added ground is filled; that the false sentence is gone in every case; that a test passed before its run is filed; that macOS was green.

## §2 The change

### 2.1 The product change
As the piece's form, §2.1 to §2.3, with its Amendment 2, line for line, in four files:
1. `frontends/shell/src/canvas/tileGrid.ts`: `coverContains`.
2. `frontends/shell/src/residency/candidateArmSession.ts`: `plannedBox`, `shownBox`, `lookDeliveredAll`, `lookRowsLetGo`, `shownViewIsPlanned`, `viewShown`, and their places.
3. `frontends/shell/src/App.tsx`: the two handlers tell the session, behind the guard `showBox` has.
4. `frontends/shell/src/residency/residencyStatus.ts`: comment lines only.

**Two places in `candidateArmSession.ts` that this branch needs and main did not:**

**(a) One code line** (row D7). The check that stands after a batch of the look has gone to the map becomes:

```ts
if (tileKey === INITIAL_TILE_KEY && (outcome.overBudget || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true;
```

Main's line has no `outcome.overBudget`. The added condition can only take the exemption away. It can never give it, so it can never bring a false complete sentence. It also covers a look whose only batch was cut whole and whose entry was then let go: no row counts as seen and no entry stands, so without the line that look would pass as one with no row. V21 tests the order with a second batch; this one is by reading. It takes the exemption from a look that kept every row only where the canvas called the budget passed and letting tiles go then made room after all; the line is then the over-budget one first, and one pan or zoom ends it.

Two comments change with the line and belong to (a), since both speak only of rows let go. The comment at the end of the line becomes: "rows of this batch were cut for want of room, or it made the map let the look's entry go". The first sentence of the doc comment of `lookRowsLetGo` becomes: "Rows of the running first look were let go (Amendment 2 of the view-shown form) or cut for want of room (this branch's twin, section 2.1): its next batch can start an entry that would read whole."

**(b) One source comment** (row D8), beside the line in the look's terminal that sets `lookDeliveredAll`. Proposed:

> On release/v0.2 an earlier look that ends before the new look's ticket is read as the current one (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again; a new look that a Cancel stops, or that never starts, does not. Once a fitted view is then planned, by the wait already running or after a later move, a larger map can keep the complete sentence. It needs that end inside one request round trip: declared, not repaired.

| Clause | Code |
|---|---|
| read as the current one | the terminal's `wasCurrent`; the hold on the look changes only once the new ticket has come |
| can set this | `reissueUnrestricted` has already cleared `lookDeliveredAll` and `untiledRowsSeen`, so the late end counts only the rows that came after the reissue: none, or fewer than the limit |
| the new look's own end writes it again | the same line, at that end |
| a Cancel does not | a stopped look's terminal is not `wasCurrent`, and `relinquishFill` leaves the variable alone |
| a fitted view is then planned | the new look's first batch, or a tile's, brings the fit; twin 4 puts the fitted view in the wait, which `relinquishFill` does not stop; a later move does the same |

By git's own merge `App.tsx` goes from blob 67f408796 to 0666a9c4d, `tileGrid.ts` from 1713aa84e to 3defa08f1, and `tileGrid.test.ts` from d8d6ba535 to 386dde51e, the last two as on main. The session and `residencyStatus.ts` end as other blobs, because of twin 4's comments and of (a) and (b). Another blob is not a fault by itself; each differing line is then named.

### 2.2 What the repair stands on: the branch against main

"Main" is main at the piece's base. "Same" means the same by reading.

| # | Place | On the ground | On main | Does the twin hold? |
|---|---|---|---|---|
| D1 | The shown box | `shownViewportBbox`: the camera last written, the frame's origin, the canvas's client size; null before a camera or at no size. | The same. | **Holds.** |
| D2 | What a change of size reports | `onResize` with `viewportAfterResize`: a query, or `within`, or only `onViewShown`; a size of zero tells nothing. A closed region or a dragged splitter comes the same way. An automatic fit clears `lastQueriedRef`. The line stands in the status bar at the foot of the window and not in the map; in the run the map's size was the same at each step of one window size. | The same. | **Holds.** |
| D3 | The cover of the last plan | There is no function named `coverOf`. The plan's outcome gives the cells, `lastCoveringTileKeys` keeps them, and `coveringIndexRanges` gives a box's cells. | The same. | **Holds.** `coverContains` compares ranges from that function. |
| D4 | The pending change and the wait | One wait of 120 ms, the last box wins, and no settled state while a change waits. | The same. | **Holds.** V6, V16, V18 and V19 stand on twin 4's plan of the fitted view. |
| D5 | The first look, its row limit and its mark | It asks for no area, but for an Apply that was refused, which asks for the last box. At 10,000 rows its entry is marked partial. | The same. | **Holds.** |
| D6 | The guard of the first look, its second half (row 34, choice 1) | Absent. A cut batch of the look always raises the over-budget flag. | Present: the flag is not raised where the cut rows lie outside the view. | **Holds, and is more cautious.** The piece's form, §2.11, does not apply. M19 and the observation beside it fall away; M19b stands in their place (§4.4). The guard is not taken. |
| D7 | The rows the map had to cut from the look, and the list of what may be let go | The list holds every entry of the map, also one with no row. A look batch cut whole leaves such an entry, marked partial. A later tile's batch near the budget can let that entry go. The look's next batch then makes a new, whole entry. | Entries with no vertices are left out of the list, so this cannot happen. | **Needs another line:** §2.1 (a). Without it, a look that lost rows could still give the exemption, and the ADR note's clause on whole rows would be untrue. |
| D8 | An earlier look that ends before the new look's ticket (item 68) | It is read as the current one. | Repaired. | **Holds, with one declared case and a comment:** §2.1 (b). |
| D9 | A refill after Colour by | The effect in `App.tsx` issues a new first look and keeps no camera. **The map fits itself again.** | It keeps the view. | **The product holds.** On this branch this way in is the same as an automatic fit: the new data fits the map, the look's end plans the fitted view, and a larger map then gets the not-loaded sentence. **A3 needs other words** (§4.2). The refit itself stays as it is; it is not one of the five. |
| D10 | One plan per camera change (item 97) | A plan the budget paused is not made again until the next camera change. | A second plan follows. | **Holds.** The paused plan sets `plannedBox`, but tiles that were not asked for are not whole, so the line stays cautious. |
| D11 | How a batch is counted (item 98) | Whole, rows already held included. | Only rows not yet held. | **The product holds.** **V18 needs another cap** (§4.2). |
| D12 | Twin 1: a tile that lost rows | `isTileComplete` answers false for it. | The same. | **Holds.** The first look with a lost row gives no exemption, and a cover with such a tile is not complete, whatever the new clause says. |
| D13 | Twin 2: a failed tile | It is held as failed, asked for again at the next plan, and told by the failed-load sentence. | The same. | **Holds.** That sentence is decided before the new clause (V10). |
| D14 | Twin 4: the planned fit | The fitted view is asked for after a fit that replaced a move. | The same. | **Holds, and is needed.** |
| D15 | The strings of the status bar and their order | Over budget, failed, not loaded, not at rest, complete. | The same. | **Holds.** No string changes. |
| D16 | The engine, a request with an area | No setting for rows whose stored bounds are NaN. | It has one. | **Holds.** Not touched. |
| D17 | The end of `KNOWN-LIMITATIONS.md` | It ends at item 107, or later if an earlier twin adds an item. | Items 108 and 109 follow. | **Needs its own place and words** (§2.4). |
| D18 | The end of ADR-028 | After twins 1, 2 and 4: the same as main's before the piece. | The same. | **Holds.** §2.3. |
| D19 | `App.colourRefill.test.tsx`, named in two comments of the App test file | Absent. `App.colour.test.tsx` holds the same mocks and helpers. | Present. | **Two comments need the other name.** The test copies its helpers and imports nothing from that file. |

The rows that differ from main are D6, D7, D8, D9, D10, D11, D16, D17 and D19: nine.

**The five places with other lines:** the code line (a); the comment (b); test A3 with the two comments of D19; test V18; one added test, V21. The limitation's words are a sixth text, a proposal (§2.4).

**Seam** (the human's rule of 2026-09-16): canvas to App to session. The product caller of `viewShown` is `App.tsx`. A1 to A4 prove it through the real App, canvas and session, and R6 in the app.

### 2.3 ADR-028's note
The twin appends the piece's heading and note, after the notes of twins 1, 2 and 4:
- the heading is "## Appended note, ", the piece's date, and then 147 bytes, sha256 6ce321c403b8e8559e802c0f185d96da9da4750df312b8bb98c45c439c4d0b46;
- the note, 2339 bytes, sha256 54c4d33861da6d9d01224e5acde9807cb7ad2c6b809d974a0b0ecc033cdd08f0.

The ADR file is blob a53203702 before it and must be 42243dfdd after it, as on main. Amendments 2 and 3, which the note names, are on the branch.

Clause check on the ground with this twin (clauses named in paraphrase):

| Clause | On the branch |
|---|---|
| Trigger: Amendment 2's reopen condition (2) was met in two runs of the app | True as a pointer to main's record. Both reports are on main and not on the branch. One of them is the run on this branch. |
| The named piece is the answer | True: the twin is that piece. |
| At rest and within the budget, the complete sentence also needs every cell of the view shown in the last plan's cover | True (`isFillComplete`, `shownViewIsPlanned`). |
| It does not need this where the first look asked for no area, ended clean below its limit, and its rows are whole | True with the line of §2.1 (a), but for the case of §2.1 (b). |
| Else the not-loaded sentence, or the failed-load sentence | True (D13, D15). |
| The complete sentence comes back when the view lies in the cover again and every tile is whole | True (V1, V15). |
| No request is added; latch, protection, cover, fit and order are unchanged | True: none is in the diff. |
| What is left: the ground is not asked for until a move or a new first look; the sentence can stand past the data's edge and over tiles still held | True. |
| During a move the sentence that stood stays, unless the size changes in that time | True. |
| Class 1; no wire change; no performance claim; Amendment 3's consequence 5 | True. |
| Reopen: the complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit | True as a rule. The case of §2.1 (b) would meet it, since its new look was stopped. The note says what counts as a defect when it is met; the comment names one known way to it. The advisor is asked (question 2). |

The note waits for the advisor's ruling that the branch takes it. It is its own commit. Both build gates sign it clause by clause on the branch's code. A clause found untrue goes to the advisor before anything changes.

### 2.4 Limitation items and the walkthrough
Words are proposals. The advisor rules them after the build gates (ADV-2026-12-24-21 item 10).

**Item 39** is the human's. Its third sentence says that after an open, after a filter change and after the map fits itself, a change of size asks for nothing until the next pan or zoom. With this twin that stays true. No word of it changes, and the sentence main has since added does not come here.

**A new item, number 110,** at the end of the file. Main has the same item under that number, so both branches then speak of one number; 108 and 109 stay free here. The title is the piece's fence: 164 bytes, sha256 4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468. The paragraph is the piece's fence (1130 bytes, sha256 76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4) with two changes. The first sentence is main's present one (main at 214af36f9), since on this branch a refill fits the map again and so is a case item 39 already names: "In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom." And, for the same reason, the clause that begins "after a filter was applied, cleared or changed and the map was panned or zoomed" gives way to:

> after a filter was applied, cleared or changed, or a new Colour by column made the map load its features again, and the map was panned or zoomed before those features arrived, the map can still hold ground from before it fitted itself.

The line on how it was found differs, since "This change" says nothing in the file of a release. Proposed:

> *Found 2026-12-23 in runs of the app on `main` and on the v0.2 branch before its tag: after an open, the line said that all features in view were shown over ground that a larger map had never asked for. v0.2.0 does not say so there; its larger map still asks for nothing until the next pan or zoom.*

| Clause of the item | Code on the ground, with this twin |
|---|---|
| in item 39's cases and a few others, a larger map asks for nothing new until the next pan or zoom | D2; `resetFitForNewGeneration` clears `lastQueriedRef` before a refill's data comes |
| over ground outside the area asked for last, the not-loaded sentence can show | `shownViewIsPlanned` |
| the app does not check whether features lie there | the check reads cells alone |
| it can show where the added ground is loaded, after a filter or a Colour by refill and an early move | an automatic fit replaced a wider planned view; its tiles are still held |
| it does not show for this reason where the first load asked for the whole file, ended with fewer than 10,000 passing features, and the map holds them all | the exemption, with `UNTILED_FIRST_LOOK_ROW_LIMIT` |
| a small pan or zoom loads what is missing | every move is reported and planned |
| back to the size it had, the earlier sentence comes back | V1; R6 |

Its source comment is the piece's, with four changes: it names this form beside the piece's; it gives the refill alone as one more order behind the sentence on loaded ground; it names the case of §2.1 (b); and it says that near the render budget rows already held are counted again (item 98), so that a first load whose features the map still holds can read as cut and give no exemption. The same fact goes into the item's text as one clause with a pointer to item 98, since an ordinary user can meet it (ADV-2026-12-24-48 item 5). These words are the proposal for both places.

The item stands below one line at column 0 in the file's own form, so that it renders as 110 (ADV-2026-12-24-48 item 6).

**Not made untrue, and not changed:** items 7, 56, 64, 68 (as twin 4 leaves it), 77, 97, 98, 101 to 103 and 107, and the items twins 2 and 3 add or change, which the build gates read. In items 7 and 77 the complete sentence is quoted as one the line can say, which stays so.

**The walkthrough and the e2e README** do not change. Of the rows that quote one of the two sentences, L1, L5, L6, M15 and M16 were read: each judges the line after an open, a zoom or a pan and none after a change of size. Part V's rows that name a resize start after a zoom. The build gates read the remaining rows that quote them.

### 2.5 Class, posture, the three rules
- ADR-006 class 1: display state only; nothing in the workspace changes.
- No protocol literal, no string the app shows, no dependency, no workflow, no Rust, no constant.
- **Posture (a), (b) and (c):** expected to change nothing. No page command, no `capabilities/` entry and no data-plane admission is touched. No request is added. Both build gates say so in their own words.
- **docs/01, principle 7:** as the piece's form, §2.4. The check stands before the loop over tiles, and a change of size sends a status only when the answer changes.
- **The human's three rules** (2026-12-17). No operation, count or button changes. Scrolling changes no control that is not open: no control is touched. Opening a tool never moves the map: opening or closing a region changes the map's size, the session is told the box, and the camera is only read and never written.

## §3 Fixtures

- **In the test process:** as the piece's form, §3, and its Amendment 2. `MAX_RESIDENT_VERTICES` is lowered in V11, V18, V20b and V21 alone; `UNTILED_FIRST_LOOK_ROW_LIMIT` is 2, but 10 in V20a, V20b and V21. The branch has every helper the two new files import.
- **For the app,** the file and drivers of the earlier runs, if the custodian still has them:

| File | sha256 |
|---|---|
| `100k-happy-path.parquet` | fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 |
| the driver of the run on this branch, 25,359 bytes | 1f4b507d8360183d9e1adb8f568ad42e727d2bea372b501439b7d8a5f7137c04 |
| the driver of the piece's run at its head, 26,440 bytes: the first five steps of R6 | e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db |
| its variant for the sixth step, the filter, 28,583 bytes (`drive3b.mjs`) | 1f75efad93f45b64ce8332984af5008f636aae9c536bb3985b43d87650abf285 |

The custodian confirms by command, before the base's amendment, that the file and the last two drivers are there with these hashes. If one of the two is not, its steps are added to the first driver, and the advisor is told before the run.

## §4 Tests

### 4.1 The piece's tests
27 tests with the names, the order and the assertions of the piece's form, §4.1 to §4.3 and Amendment 2: A1 to A4 in `frontends/shell/src/App.viewShown.test.tsx`; V1 to V19, V20a and V20b in `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx`; U1 and U2 in `frontends/shell/src/canvas/tileGrid.test.ts`. The files are main's at b0fc9cfe7 but for the headers, which name this form beside the piece's; in the session's test file the words in the header and above the two mocks that name the tests which raise the row limit or lower the cap, which gain V21; the OBSERVED lines, made new at the twin's own commit; and §4.2.

### 4.2 The tests with other lines

**A3.** On this branch the refill keeps no camera, so main's name for it would be untrue. Its name here, in plain type: view shown, A3: in the app, after a Colour by refill fitted the map again, a larger map gives the not-loaded sentence. The refill sends the same rows as the open, so the fitted view is the same box both times. So the test moves the map after the settled open, as A4 makes its moves, waits for that plan and ends its tiles, and only then chooses the column. Its set-up asserts three things: the moved view differs from the fitted one; after the refill's data the view shown is the fitted one again, and not the moved one; and tiles were asked for after the refill's look ended. Without a fit the second of these fails. The larger view is compared with the cover of the fitted one. Its last assertions are main's. In the same file, the two comments that name `App.colourRefill.test.tsx` name `App.colour.test.tsx`.

**V18.** The cap is 8 in place of 7, with the name and assertions unchanged. At 7 the first open is not complete here: a tile that brings a row the map already holds counts it again, 4 and 4, and 8 is over 7 (D11). At 8 every such tile just fits. The look's batch of two rows counts 4 and 8, which is 12, so its second row is cut and the over-budget flag is raised (D6). The last line is the over-budget one, not the complete one.

**V21,** a test of this branch only. Its name in plain type: view shown, V21: a look that had to cut a row gives no exemption, although its entry was let go since. The order, in the piece's rig:
1. row limit 10; a settled open on rows 1 and 2, which makes the tile frame;
2. a reissue; a saved view beside row 1 (centre 2.2 and 0.5, width 1.5); the cap set to 3;
3. the look's first batch, row 1, which is cut whole. Set-up assertions: an over-budget event came, and no row is resident;
4. the cap set to 7; `clearTile` of the look's key stands for the tile's batch that lets the empty entry go;
5. the look's second batch, row 2; the look ends clean; the plan runs and its tiles end. Set-up assertions: the complete sentence stands; the look's entry reads whole; the resident ids are row 2 alone;
6. the larger size, at which row 1 is in view and lies outside the planned cells. The last line is the not-loaded sentence.

Without line (a) it ends under the complete sentence while row 1 is in view and not drawn. The helper of V20a and V20b that ends such a look asserts that no over-budget event came, so V21 does not use it. If the order cannot be set up, stop.

### 4.3 Existing tests
None changes but for the two tests added to `tileGrid.test.ts`. All are predicted green, the files of twins 1, 2 and 4 among them. They were not each walked line by line.

### 4.4 Mutations
M1 to M18 as the piece's form, §4.5; M20 and M21 as its Amendment 2. Each is applied alone, observed, then reverted. Two are this branch's own:
- **M19b,** in place of M19, whose guard is not here: the session raises no over-budget flag for a batch of the first look.
- **M22:** the line of §2.1 (a) without `outcome.overBudget`, as on main.

Predicted red, by a walk through the ground's code:

| Mutation | Red |
|---|---|
| M1, the completeness check does not ask | A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, V20a, V20b, V21 |
| M2, the box is stored and nothing sent | A1 to A4, V1, V3, V4, V7, V8, V15, V16, V19, V20a, V20b, V21 |
| M3, a status at every call | V5, V15; also V2, V9 |
| M4, App's `onViewShown` does not tell | A1, A2, A3 |
| M5, App's `onViewportWithinLastQuery` does not tell | A4 |
| M6, no exemption | V2, V9 |
| M7, the exemption ignores the area | V7 |
| M8, it ignores how the look ended | V16 |
| M9, it ignores the row limit, and the mark is not set | A1 to A4, V1, V3, V4, V6, V13, V15; also V5 |
| M10, it ignores whether the look's rows are whole | V8 |
| M11, it leaves out the look with no row | V9 |
| M12, a plan clears the shown box | V6 |
| M13, a report leaves the shown box | V17 |
| M14, a reissue leaves `lookDeliveredAll` | V19 |
| M15, an ended session is not asked about | V14 |
| M16, boxes compared, not cells | U1, V5 |
| M17, the comparison turned round | U2 |
| M18, `viewShown` itself sends the not-loaded event | V10, V11, V12, V13; also V15 |
| M19b, no over-budget flag for the look | V18 and V21, each at its set-up line |
| M20, the check before the batch is left out | V20a |
| M21, the whole check after the batch is left out | V20b, V21 |
| M22, that check without the cut | V21 |

M18 is made without a guard on `hasPlanned`. **V18 is weak, and the report says so:** no mutation of this form reddens its last sentence, as on main (the piece's form, Amendment 3). It stays as a check of the order.

A red test beyond the table is recorded by name and is not a stop. A predicted red that stays green is a stop.

Above each new test stands its RECORDED MUTATION comment, later its OBSERVED line, as the piece's form says.

## §5 Predictions, runs, invalidators

Every run is made inside the shared machine hold, with the floor check first in each hold. Each has its start and end by `date -u`, its exit code, and the time limit and log bound the brief gives. The order is R0 to R7.

**R0, preparation.** A worktree cut from the base; `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, both from the lockfiles; the shell's `npm run build`, **before any test is added**; a debug build of the app's crate with `--locked`. `git status` shows no lockfile changed.

**R1, red on the ground.** The tests, with the four product files at the base. Predicted to fail exactly 19: A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, V20a, V20b, V21, U1 and U2. Predicted to pass 9: V2, V5, V9, V10, V11, V12, V14, V17 and V18. Each red test but U1 and U2 fails at its last sentence and not at a set-up line.

**R2, the head.** The two new files and `tileGrid.test.ts` pass in full, and so do the lost-rows file of twin 1, the failed-tile file of twin 2 and the fit-after-a-move file of twin 4.

**R3.** M1 to M18, M19b, M20, M21 and M22, as §4.4. After each, the files match the head again.

**R4, the whole shell.** `npx vitest run`, `npx tsc --noEmit`, `npm run verify`, each exit 0. No count of tests is predicted.

**R5, from the root.** `verify-cites`, `verify-quotes`, `verify-test-claims` and `verify-mutation`, each exit 0; the last checks names and is not an observation of a mutation. Three comparisons by script: the changed lines of `App.tsx` and `tileGrid.ts` equal the piece's at b0fc9cfe7; those of `candidateArmSession.ts` equal the piece's but for (a) and (b) of §2.1; `residencyStatus.ts` differs from the base in comment lines only.

**R6, the app, on the branch's own build.** The debug build answers on the debug port only when it was made with the suites' window overlay: either `npm run e2e:selection` has built it so, or it is rebuilt with that overlay in `TAURI_CONFIG`. No app may listen on the port; a check of the ports stands before each launch, in the same hold. The report shows that the page the app ran was the checkout's. The drivers are the two of the piece's run (§3), one for the first five steps and one for the sixth, paths changed only; their new sha256 are recorded. They assert nothing, so exit 0 is no pass: the result is read from their table lines. The window's size is changed while the app runs. For each of the two: **one try on the ground,** the four product files at the base; **three at the head.**

| Step | The line, on the ground | The line, at the head | Requests | Drawn |
|---|---|---|---|---|
| 900 by 700, open, fit, rest | complete, 38370 loaded | the same | 55, of them 54 with an area | all 31428 in view |
| 1500 by 950 | **complete**, 38370 loaded | **the not-loaded sentence** | 0 | 38374 of 72593 |
| back to 900 by 700 | complete | complete, 38370 loaded | 0 | all in view |
| 1500 by 950 again | **complete** | **the not-loaded sentence** | 0 | as at the second step |
| one drag of 6 px, rest | complete, 80518 loaded | the same | more than 0 | all 72593 |
| the exemption: `id < 5000` applied at the small size, then the larger one | complete, 5000 loaded | complete, 5000 loaded | 0 for the change of size | all in view |

- The claim is the line and "0 requests". A figure a few cells off is recorded and is no failure.
- **What is a failure at the head,** at any step of any try: a sentence other than the table's, or no sentence, its figures aside; the complete sentence with a feature in view not drawn; a request sent by a change of size; no request after the drag. All three tries must hold: a failure in one of them is a failure of R6.
- **On the ground,** the fault missing at the second step is a stop: the run then shows nothing.
- **If the window is gone** part-way: the steps made are reported, those not made are named, and there is no second start before the advisor answers.
- **The display scale** is recorded as not made.

**R7, the suites beside, one at a time,** each after a check of the ports, since most of them leave an app running. They are run at the head for pass or fail and not for numbers; none needs an input from the environment:
1. `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, the exe made on the branch by `npm run build:measure`: the complete sentence after an open with no input;
2. `npm run e2e:layout`: it changes the map's size and counts the requests;
3. `npm run e2e:export-view`: it makes the map smaller after a refit, through a handler this twin edits;
4. `npm run e2e:regression`: open, filter, pan;
5. `npm run e2e:selection`: it reads the same view-box handlers. It may run before R6, where it makes the build with the port.

They read fixtures from the fixed folder their files name, which is the main checkout's; the files are checked to be there first.

**The test that ran past its own time limit** (ADV-2026-12-24-36). The shell's whole suite holds one test that ran past its own limit on twin 1. The ledger's entry of that finding names it. This twin changes nothing that test is known to read. If it fails here, in R4, in a gate or on the pull request:
- it goes to the advisor at once, with the log; the run stands as it ended;
- nobody runs the suite again to have a green run to show, and the limit is not raised;
- the piece does not go on to its merge before the advisor answers. At the head that merges, the shell workflow's own run is green.

**On the pull request.** The shell workflow starts, on Windows, and so do the governance checks, by the ADR's path, and the checks that have no path filter. **The workflow with the macOS job does not start:** its path filters name `kernel/`, `engine/`, `renderer/`, two protocol folders, the Cargo files and itself, and this twin touches none. So no macOS result is waited for, item 2 of ADV-2026-12-22-16 is not needed, and nothing says that macOS was green. If that workflow starts after all, the diff holds a file it should not: stop.

**The reviewer's build gate repeats** R1, R2, M1, M2, M5, M7, M12, M14, M19b, M20, M21 and M22, and reads R6.

**What stops the work and goes to the advisor**
1. A fact of the piece's form, §0, or a row of §2.2 reads otherwise at the base.
2. R1 gives another set, or a red test fails at a set-up line.
3. The product change needs a line that is not the piece's or §2.1's, or the twin needs another change of main.
4. V18 at cap 8 or V21 cannot be set up, or a plan in the harness asks for more than 160 tiles.
5. A change of size sends a request that the base does not send.
6. A failure of R6 as defined above, a file with another hash, or a run that is VOID.
7. A new or existing test, or one of R7's suites, fails at the head. No bound is raised.
8. A predicted red of §4.4 stays green.

**No timed series is owed.** A change of size adds a comparison of ranges, and one status when the answer changes. No speed is claimed (docs/08).

**Falsified as a whole** if the app shows the complete sentence at the larger size at the head, at the second or the fourth step.

## §6 Instruments

Assertions, and R6's driver, which stays out of the diff. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: the caps 7, 8 and 3, and the row limits 2 and 10.
- **Size,** added plus removed, by `git diff --numstat` from the base to the head:

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 41 | 48 |
| `frontends/shell/src/canvas/tileGrid.ts` | 10 | 14 |
| `frontends/shell/src/App.tsx` | 9 | 12 |
| `frontends/shell/src/residency/residencyStatus.ts`, comments | 4 | 4 |
| **Product** | **64** | **78** |
| `frontends/shell/src/App.viewShown.test.tsx` | 329 | 340 |
| `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx` | 715 | 745 |
| `frontends/shell/src/canvas/tileGrid.test.ts` | 19 | 25 |
| **Tests** | **1063** | **1110** |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 5 | 8 |
| `KNOWN-LIMITATIONS.md` | 6 | 7 |
| **Words** | **11** | **15** |
| **In all, 9 files** | **1138** | **1203** |

- An overrun is recorded as class 8, and this section is not edited. Past 90 product lines, or past 1230 in all, stop.
- **Shared with the earlier twins:** `candidateArmSession.ts` (1, 2 and 4), `residencyStatus.ts` (4, one comment elsewhere in the file), ADR-028 (1, 2 and 4), `KNOWN-LIMITATIONS.md` (1 to 4). The other five files are this twin's alone. That asks two things at its turn: the branch is cut only after twin 4 has merged, and the rows of §2.2 are read again at that commit.

## §8 Block on sight

1. Another change of main than this piece's: the second half of the first-look guard, the mark of item 68's repair, the camera kept over a refill, the second plan (item 97), the budget count (item 98), the engine's NaN setting, or §0.3's commits.
2. A merge of main into the branch, or a base other than the commit the first amendment names.
3. A change of the protocol's literal.
4. A changed word of the human's, or of any string the app shows, or code that builds a shown line.
5. A dependency, a lockfile, a workflow or an installed version changed, or any Rust file.
6. A product line that differs from the piece's, but for the two places of §2.1; any code line in `residencyStatus.ts`.
7. A request, a plan or a camera write added by a change of size.
8. The exemption, or any part of it, decided anywhere but in `shownViewIsPlanned` and the variables it reads; a loop over tiles before the new check or in `viewShown`; `lastQueriedRef` kept across a refill.
9. `viewShown` without its caller in `App.tsx`, or A1 to A4 with a stand-in for the canvas or the session.
10. A file outside §7's table, among them `WorkingCanvas.tsx`, `tileIngest.ts`, `tileResidentSet.ts`, `viewportBbox.ts`, `tileViewportStreamManager.ts` and the test files of twins 1, 2 and 4.
11. A test's name or assertion that differs from main's, or a line of the tests that differs and is not in §4.1 or §4.2.
12. An OBSERVED line copied from main, or one that names a commit at which the mutation was not observed; a `verify-mutation` run called an observation.
13. A git conflict marker anywhere; a driver, a log or a fixture of R6 in the diff.
14. Main's items 108 and 109, or the sentence main added to item 39.
15. Limitation words, or ADR-028's note, that the advisor has not ruled for this branch.
16. A changed tag message or changed release notes.
17. Words that say v0.2.0 as released has this fault, or that builds after v0.2.0 repair it.
18. The words "the false sentence is gone in every case" or their like; a claim of speed.

## §9 Order and gates

1. **Form gates, narrow:** the architect and the reviewer each read the draft: §0.2, §0.3, §2.1's two places, §2.2, §2.3, §4.2, §4.4, the runs and the files. The architect who gates did not draft this form.
2. This form is committed on main, with the gates' pairs, before any code. After twin 4 has merged, an amendment names the base, with the facts and rows read again and the custodian's check of R6's files.
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R5 come before the build gates. If a code line of a product file changes after R6, then R2, R4, R6's three tries at the head and R7 are made again at the new head, and so are the mutations of the lines that changed.
4. **R6 and R7,** then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says in its own words what the twin changes of posture (a), (b) and (c), that no shown string changed, that every product line is the piece's or one of the two places, that line (a) can only make the line more cautious, and that A3, V18 and V21 can fail and at which line. Each brings a clause table for the limitation item, the comment (b) and the note.
5. **The words.** The advisor rules the item. It goes in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes.
7. **The pull request's body** says in plain words, near its top, what a user sees now, that this is the last of the five, and what is left.
   - **What it closes of the earlier four's lists:** the line over ground not asked for after the map is made larger, seen in the app; and, shown by tests and not by a run of the app, the same with a saved project's view and after a refill for Colour by, where the map fits itself again on this branch.
   - **What stays, of this repair:** a larger map still asks for nothing by itself after an automatic fit (item 39); the line then can say that some areas were not loaded although every feature in view is drawn (the new item).
   - **What still differs from main for a user after all five,** as far as this form's reading goes:
     - after a view that the render budget paused, the map can wait for one more pan (item 97);
     - near the render budget a tile can be cut short because rows already held are counted again (item 98), and the line can speak of the budget although the rows cut lie outside the view;
     - a filter change made while the previous load is finishing: the grid can be set from part of the data, and part of the view then stays unfilled under a line that does not say all (item 68); followed by a Cancel, §1's first case not covered;
     - a new Colour by column that makes the map load again also moves the map to fit the data;
     - a filter on a column that holds NaN can return the wrong rows with no message (item 105 of the branch); a session's history that an earlier run left is not offered back (item 70); a project whose data file has moved is refused with no offer to link it again (item 73);
     - what else the branch's own `KNOWN-LIMITATIONS.md` lists and main has since repaired. The form gate's comparison named these for the build gates to check: items 3, 5, 8, 42, 66, 67, 70, 73, 76, 85, 95, 104 and 105 of the branch, whose texts main has changed or no longer has, and main's 108 and 109. The build gates compare the two files again by their text, since some numbers name different items on the two sides, and name any item this list lacks.
8. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. It is the last of the five: the custodian tells the advisor that all five are in. The advisor then brings the human new texts for the tag message and the release notes where the old ones no longer fit (ADV-2026-12-24-21 item 10), and the tag is the human's.
9. **For the later merge of `release/v0.2` into main,** which the human ordered once, after the tag: main's text stands for A3, V18, the headers and OBSERVED lines of the two new test files, item 110 and ADR-028. V21 does not go to main as it stands, since main raises no over-budget event for rows cut outside the view. Line (a) and comment (b) are read against main's code at that merge, and the advisor rules them.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row. R6 shows it in the app.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-26 (before any code; it names the base, as the Base line of this form's head orders)

1. **The base** is `03ac70f5cbaffb59cf384c5bc53a38c67ea138ba`, the tip of `release/v0.2`: the merge of the fourth twin, pull request 494 (`state/consults/merge-checks/PR-494-63a616b3615f.md`). Its first parent is `319db2a22f071ae56935af4712faaacaab6e36de`, the merge of the third twin, so nothing else came onto the branch, and its tree is that of the fourth twin's head `63a616b3615f6f4a2af74d543ffbda8e5a89dc96`.
2. **The ground is the one this form read.** By a script: at the base `App.tsx` is blob 67f408796, `tileGrid.ts` 1713aa84e and `tileGrid.test.ts` d8d6ba535, the three that §2.1 names. The third twin, which this form had not read, changed the engine, its tests and one of the kernel, the protocol's words, a fixture and its test, three documents and ADR-016, and one test of the shell, `frontends/shell/src/skp/__tests__/fixtures.test.ts`; of the files this form changes, `KNOWN-LIMITATIONS.md` alone.
3. **The twelve facts of the piece's form,** §0, read again there by the custodian, by symbol; each holds.
   - 1 to 3: `fitToExtent` without a report and `resetFitForNewGeneration` set `lastQueriedRef` to null, and `reportViewport` alone writes a box into it; `viewportAfterResize` then answers `none`, and `onResize` calls `onViewShown` alone, not at a size of zero; a box inside the area last asked for answers `within`.
   - 4 and 12: `App.tsx` gives `onViewShown` the function `showBox`, and the call for `within` runs it too; neither tells the session. `candidateSessionRef.current` is set before the first look is issued, and is null on the baseline arm.
   - 5 and 6: `isFillComplete` loops over `lastCoveringTileKeys` and never reads the view shown; `emitResidencyStatus` decides in the order the fact gives; `settledState` needs the four things it names.
   - 7 to 9: at `UNTILED_FIRST_LOOK_ROW_LIMIT` rows the look's entry is marked partial; `reissueUnrestricted` can carry an area, which `App.tsx` takes from the last viewport box; `relinquishFill` sets `hasPlanned` to false.
   - 10 and 11: `coveringIndexRanges` is arithmetic alone; a throw of the sink in `adapterWs.ts` ends the stream with another kind than `Completed`.
4. **D1 to D19 of §2.2,** read again there; each reads as the table has it. The nine that differ from main:
   - D6: a batch of the look that was cut always raises the over-budget flag. D7: the list of what may be let go is filtered by the view and the reserved keys alone, so an entry with no row is on it. D8: the look's terminal is current while the session still holds the earlier stream, and `reissueUnrestricted` clears `untiledRowsSeen` before the new ticket comes.
   - D9: the effect in `App.tsx` that follows the Colour by column issues a new look, and no `keepCamera` exists on the branch. D10: one plan for each change of the camera. D11: a batch is counted whole, rows already held included.
   - D16: the engine's stream has no setting for rows whose stored bounds are NaN. D17: `KNOWN-LIMITATIONS.md` ends at item 107. D19: `App.colourRefill.test.tsx` is absent, `App.colour.test.tsx` is there.
   - D14 is now on the ground as merged: the block of the fourth twin in `ingestAndMaybeEstablishFrame` puts the box of `shownViewportBbox` into the ordinary wait. D18: ADR-028 ends with the note of that twin.
5. **R6's files are there,** checked by command: `100k-happy-path.parquet`, 29,933,646 bytes, `drive.mjs`, 26,440 bytes, and `drive3b.mjs`, 28,583 bytes, each with the sha256 of §3.
6. **One order for both build gates,** by ADV-2026-12-26-05 item 10 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-05-v0-2-twin-4-the-words-of-items-64-and-68-after-both-build-gates.md`): the fit tells `onViewShown` before the fourth twin's block marks the change as pending. This twin makes that call reach the session, so a status can be sent in between. Each gate says whether that status can be untrue.

### Amendment 2, 2026-12-26 (class 9, `scope addition`, ordered by `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-24-the-words-of-the-fifth-repair-of-v0-2-after-both-build-gates.md`, item 2; written after both build gates and before the commit of words)

1. **What is added to §2.1: a third place in `candidateArmSession.ts` that differs from the piece's, (c), a comment only.** In the doc comment of `lookDeliveredAll`, which stands on one line, the clause

   ```
   never true in a generation where `lookRowsLetGo` is.
   ```

   becomes

   ```
   outside item 68's moment, never true in a generation where `lookRowsLetGo` is.
   ```

2. **Why.** The reviewer's build gate, finding D-4 (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-reviewer.md`): on this branch the end of an earlier look can set `lookDeliveredAll`, and a batch of the new look can then set `lookRowsLetGo`, so the clause is not whole as main has it.
3. **§4 and §5.** No test and no mutation: the place holds no code, and a script shows in the narrow read that no line of code changes with the commit of words. Every prediction of §5 stands. The addition would be wrong if a line of code changed with it, or if the clause were untrue of the branch's code; the narrow read says both.
4. **§8, item 6, and §9, item 9, are read with it:** the places are three, (a), (b) and (c), and at the later merge of `release/v0.2` into main (c) is read against main's code beside (a) and (b). §7 is not edited; the count of lines does not change.
5. **Comment (b)** goes in with the words that item 1 of the same ruling fences, which take the place of those §2.1 proposed.

### Amendment 3, 2026-12-26 (the closing amendment, written after the results were seen; pull request 495 at `a5f1f99b3b0117d2bac25576e84dd568dfff6699`; class 8, `budget overrun, §7 not edited`)

References, hashes and figures only. No code and no test changes with this amendment.

- **The overrun.** `frontends/shell/src/App.viewShown.test.tsx` is 346 lines, added plus removed, against at most 340. ADV-2026-12-24-48 item 9 foresaw it. The tests in all are 1078 of 1110, the product 66 of 78.
- **The commits,** on the base `03ac70f5cbaffb59cf384c5bc53a38c67ea138ba`: 7a440509f the change with its tests, bad0096c2 the lines of the observed mutations, 56154908e the ruled words, 057c28774 the corrected comments, a5f1f99b3 the note at ADR-028. Both build gates read the range up to bad0096c2.
- **The words.** ADV-2026-12-26-24 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-24-the-words-of-the-fifth-repair-of-v0-2-after-both-build-gates.md`) rules the comments in the session file and item 110 of `KNOWN-LIMITATIONS.md`, from the custodian's paper (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-both-build-gates-joined-for-the-advisor.md`). Its item 2 takes the clause beside `lookDeliveredAll`, which Amendment 2 of this form names as a third place, (c). It also gives the word that the branch takes the note at ADR-028; the file is blob 42243dfdd.
- **The corrected comments.** ADV-2026-12-26-26 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-26-the-fifth-repair-of-v0-2-four-clauses-of-comments-and-the-readme-sentence.md`), after the narrow read of the words.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-reviewer.md`). No finding blocked. The reviewer's bounds script ended with three failing lines: the overrun above, and two that counted an import path as a shown string; it was not edited or run again. The narrow read of the words at 56154908e, reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-narrow-read-reviewer.md`); it signs all but four clauses, all in comments. ADV-2026-12-26-26 takes its words for the four, so place (c) of Amendment 2 of this form now holds the words of item 2 of that ruling. By its item 5 no further read follows; a script shows that each new text stands once with its bytes and hash, that the commit changes those four places and nothing else, and that every changed line of the session file is a comment line.
- **The runs.** R0 to R5: the worker's report (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-worker-report.md`). R6 and R7, in the app: the tester's report (`state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-the-app-tester-report.md`); no stop of §5 was met. Its build logs lack the start and end times that §5 asks of each run; the logs of the runs have them. The app was not run again after bad0096c2, since only words changed.
- **Not made in the app:** a changed display scale, a saved view, the refill for Colour by, a closed region, a filter other than `id < 5000`.
- **V18.** No mutation reddens its last sentence, as §4.4 discloses.
- **The five notice files of ADV-2026-12-25-14:** no time-out in any run of this twin.
- **The size,** added plus removed from the base to the head: product 66, tests 1078, words 11, in all 1155 in 9 files.
- **The checks at the head.** All 12 jobs are green, the shell workflow's own run among them; no macOS job is owed, since no Rust, Cargo or workflow file changes. The runs: DCO sign-off (pull_request) 51929013531; Exposure scan (pull_request) 51929013541; Governance CI — plan, queue, site (pull_request) 51929013513; Governance CI — plan, queue, site (push) 51929006441; Ported notices (pull_request) 51929013549; Ported notices (push) 51929006518; Product CI — shell (pull_request) 51929013566; Product CI — shell (push) 51929006577.
- **For the later merge** of `release/v0.2` into main: §9 item 9 stands, and by ADV-2026-12-24-48 main's side stands for items 110 and 68, for ADR-028 and for the three tests written on the branch.
