# The map comes back after a filter change refused twice: full form, both gates

- **Path when filed:** `governance/forms/frontends/THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md`
- **Node:** `a-new-filter-is-refused-while-earlier-first-looks-still-scan-and-the-map-can-stay-empty`
- **Drafted by** an architect, 2026-12-31, by reading alone, at 6d760972ccadb665208074353e2cb4f907b35798 (main).
- **Gates:** the reviewer, and an architect who did not draft it, on this form and on the build.
- **Authority:** ADV-2026-12-31-63 (grade S2, place, two leads); `governance/AUTONOMY.md` section 40. Full form, because it changes cancellation and what the user is told of their data.
- **Committed before any code.** Append only.
- Paths without a folder are under `frontends/shell/src`.

## 0. Disclosure

**Seen before this form:** the tester's report `state/consults/gates/2026-12-31-the-map-after-a-filter-change-refused-twice-tester-report.md`.

- Its held run: two refusals, an empty map, no status sentence, and nothing asked again.
- Its other run: no refusal in four sets of five changes, and ten replaced looks that ran to their end.

**Earlier pieces this one builds on:**

| What | Where it came from |
|---|---|
| The one request for the earlier filter after a refused change | `applyFilter` in `App.tsx`. Its comment names the P6 review of `NEXT-CUT.md`, item B2. No form of its own was found. `SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` describes it |
| The log line in `endRefusedLook` | `A-CLEAR-OF-THE-MAP-ASKS-FOR-NO-TILE-FULL-PREREGISTRATION.md` (pull request 535) |
| A replaced look is left running | A choice of `UNTILED-REISSUE-MINT-WINDOW-PREREGISTRATION.md`, OPEN-1. Cancelling it would have turned one test red. Section 2.2 keeps that test green |

**Already there and used:** `cancelUntiledStream`, the SKP `cancel`, the status `candidate-first-look-failed`, the sentence W2, and the session's 120 ms wait after a move.

## 1. What may and may not be said

**It may claim:**

- **C1.** A change that replaces a running first look asks for that look's cancel before it asks for the new look.
- **C2.** When the look in force is refused for want of a connection, and no view was planned since, the status bar shows W2.
- **C3.** While W2 stands after such a refusal, a settled pan or zoom asks again, also on a map that never drew a feature.
- **C4.** After the second refusal, with no view planned since, the map asks for nothing until its view changes (a pan, a zoom, Zoom to selection, or a larger map area once a view was reported after the change) or a new first look is asked for (a filter change, Colour by, Recover). One settled change of the view starts at most one look.

**It may not say:**

- that a cancelled look's connection is free at once, or how long it takes;
- that two refusals cannot happen any more, or that a pan always succeeds;
- that this was met in ordinary use, unless a run of section 6 meets it;
- anything about speed or `docs/08`, or about macOS or Linux;
- that a file with no usable box column is cured in every case. If the map was panned or zoomed before the change, the second refusal has another code and no sentence follows (limitation 101). If not, the second request has no area, and 2.4 and 2.5 apply.

## 2. The change

### 2.1 What is stopped, when, by whom

| Event | Replaced look today | After |
|---|---|---|
| Apply, Clear, a card change | runs to its end | cancelled by the session |
| The request for the earlier filter after a refusal | runs on, if one runs | the same cancel; mostly nothing is left to cancel |
| Colour by, when it fills the map again | runs to its end | cancelled by the session |
| Open or reopen of a file or project | cancelled by `stop()`; the dataset is closed | unchanged |
| A look whose ticket is still being made | cancelled when the ticket arrives (`issueUntiledQuery`) | unchanged |

**The one call.** `reissueUnrestricted` in `residency/candidateArmSession.ts` calls the existing `cancelUntiledStream()`. It does so directly after it raises `untiledLookGeneration`, before `manager.clearAll()` and before the new request.

**What the kernel and the engine do with it:**

| State of the ticket | Place | What happens |
|---|---|---|
| Not yet redeemed | `StreamRegistry::cancel`, `kernel/src/skp.rs` | the ticket becomes cancelled; its source is dropped, which cancels the producer and does not wait for it |
| Redeemed, no batch yet | same | the cancel flag is set and DuckDB is interrupted; the answer comes at once |
| Redeemed, a batch on its way | same; `drive`, `protocol/data-plane/src/adapter_ws.rs` | the stream ends on the source's own end; a late batch is dropped by `onBatch`, which reads the generation |

**When the connection is free.** The producer's thread in `engine/src/stream.rs` gives its lease back when its statement has ended, before it sends its last message. The reply to `cancel` comes earlier. So a cancel frees the connection soon, and not before the next request for certain. `engine/src/pool.rs` says this of its own cancel path. `acquire` there refuses and never queues.

**Can the cancel come too late?** Yes. `cancel` and `viewport_query` are two commands with no order between them. Waiting for the reply would not free the lease either. That matters only when all four connections are held, so 2.3 to 2.5 stay needed.

**Does the first look need what pull request 535 did for tiles?** No. `clearAll` had to empty a queue, because a cancelled tile started the next one. The first look has no queue.

### 2.2 The log keeps a line for a replaced look

A look the session cancels itself writes no `candidate-untiled-terminal` line today. The condition gains one term: the line is also written when the look's generation is no longer the current one. The words of the line do not change.

This keeps limitation 113 true, keeps the test S-1 green, and gives the runs of section 6 something to count.

### 2.3 Is stopping enough? The orders in which four connections can still be held

In every row, the change is refused with `engine.connections_exhausted` and the filter before stays in force. The app asks once for that filter. If that is refused too, sections 2.4 and 2.5 apply. Colour by, a Recover and the first load of an open make no second request: they apply after one refusal, and the attention strip shows that refusal too, also after a pan has brought the map back.

| # | Who holds the four | Today | After | What the user sees |
|---|---|---|---|---|
| 1 | Replaced first looks of quick changes | each holds one until its end | each is cancelled at the next change; what remains is the last moments of looks just stopped | normally a filled map |
| 2 | The look and three tiles, after a pan | tiles cancelled, look not | all four cancelled; the new request can still come first | a filled map, or W2 after two refusals |
| 3 | Three tiles and the request for rows with no place yet | all cancelled | unchanged | as row 2 |
| 4 | The Table's reading beside row 2 or 3 | the Table keeps its connection | unchanged | as row 2; the Table shows its own refusal |
| 5 | An export beside row 2, 3 or 4 | the export keeps its connection to its end | unchanged | as row 2; repeated refusals are possible while it runs |
| 6 | Table requests replaced before their tickets arrived | each holds one until its cancel lands | unchanged (limitation 56) | as row 2 |
| 7 | A stream the page counts as ended while its ticket still holds a place | possible for a moment | unchanged | as row 2 |
| 8 | A connection that neither opens nor fails | held for as long as the ticket lives | freed at the next change, for a look or a tile; not for the Table | the held run of section 0 no longer refuses |
| 9 | A second window, or the command line, on the same file | nothing here | nothing here | no effect: each open has its own four connections (`Dataset` in `engine/src/dataset.rs`) |
| 10 | Looks, tiles or the request for rows with no place, replaced before their tickets arrived (Clear can be pressed while an Apply is being asked for) | each holds one until its cancel lands | unchanged | as row 2 |

An export reads the open dataset itself (`export_inputs` in `src-tauri/src/commands.rs`), so row 5 is real. Four further connections check filters. When they run out, the code and the course are the same.

### 2.4 What the user is told

**W2 stands** (`FIRST_LOOK_FAILED_TEXT` in `residency/residencyStatus.ts`). It is the human's sentence and is not changed. It gains one more occasion. Before the merge the human is shown this new occasion (their approved ADV-2026-12-06-14, item 6).

- `endRefusedLook` sends `candidate-first-look-failed` when all of these hold: the look is current, no view was planned since, the code is `engine.connections_exhausted`, and the session has not stopped or ended.
- The event and the status gain one optional member, `refused?: true`.
- `residencyStatusText` gives W2 when `frame` or `refused` is set.

Clause by clause, for the new occasion:

| Clause of W2 | True because |
|---|---|
| the data for this view was not loaded | `reissueUnrestricted` emptied the map, and the request for it was refused |
| a pan or zoom tries again | with a tile grid and a usable box column, `onCameraChange` plans tiles; in every other case section 2.5 asks for the look |

**Not used:** W1 (the human's) and its form for a project. Both advise opening the file again, which is not needed here.

**Where it stands.** In the status bar, which does not scroll with the Filter panel. After the first of two refusals the event is sent and taken back in the same chain of promises. No sentence is meant to be read there.

**Does the Filter panel name the right filter?** Yes. It names the filter in force, which the next pan carries. It does not say that the map is empty; W2 does. The panel is not changed.

**After another code** the app stays silent, as today. For a filter naming a missing column, W2 would advise something that cannot help (limitation 95).

### 2.5 What follows a second refusal

**The next settled pan or zoom asks again.**

- **With a tile grid and a usable box column:** as today, `handleViewportChange` plans the view under the filter in force, and that plan takes W2 away.
- **Without a grid, or where `deps.hasUsableCovering` is false:** while the mark of a refused look stands, `handleViewportChange` calls a new local function, `askRefusedLookAgain`, in place of a plan. It asks for the whole first look under the filter in force, with no area. The box of a map that never drew names no place in the data, and a file with no usable box column refuses every area.

| Question | Answer |
|---|---|
| How often? | once for each settled move; none while a look or its ticket is outstanding |
| What ends it? | its own request, once the look is issued (its ticket granted, the attach answered, its stream started; cleared in `askRefusedLookAgain`, not in `issueUntiledQuery`), a plan, a new change (cleared in `reissueUnrestricted`), `stop`, or the end of the session |
| A third refusal, or a failed attach? | whatever the code, unless it ends the session: the mark and W2 stay, one more log line, and the next move asks again. For want of a connection 2.4 sends its event again, which changes nothing on the screen; for another code no event is sent |
| A new change meanwhile? | an ordinary change; `reissueUnrestricted` clears the mark |
| Cancel meanwhile? | no Cancel button, because nothing runs; it returns once the request is granted |
| The session has ended? | the refusal goes to `manager.notifySessionEnded`, as `issueUnplacedRows` does it |

When the look is issued, W2 goes and the scan reads as running. `deps.onTileRequestIssued` is called with the filter, so that `App.tsx` ends the "not applied" mark, as for a tile.

A failed look, as distinct from a refused one, keeps today's course. W1 stays, and a pan asks nothing (test SR-B2-open).

**Where Cancel changes.** Between a change and the new look's ticket, the scan now reads idle, as it does at an open. Today the button stays up there and stops only the replaced look.

### 2.6 Weighed and not taken

- **Asking again by itself when a connection frees.** The session hears only of its own look and of the rows with no place. It hears nothing of a cancelled tile, the Table or an export. It would need a new seam, and for a ticket never redeemed the end comes before the lease is back. It is looked at again if run R4 meets two refusals.
- **A timer.** The user could not see its end.
- **Waiting for `cancel` before the new request.** It adds a round trip to each change and does not free the lease.
- **A limit on changes that run at once.** With 2.1 only one look is wanted at a time, and card changes already go one by one (`changeClauses`). A limit would make the user wait for a load they no longer want. Recommended: none.

### 2.7 The human's three rules for a tool of the shell

| Rule | How it is kept |
|---|---|
| An operation says which records it will use, and how many when known, beside its button | no button and no operation is added |
| Scrolling never changes a control that is not open | no control is added; a zoom over the map asks for data, as today |
| Opening a tool never moves the map | nothing here moves the map; the first rows after a change fit it, as today |

### 2.8 Security posture, after opening the texts

- **(a) `docs/09`:** changes nothing. The log gains no field, and `endRefusedLook` still writes no filter text.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. Tickets are made, redeemed and cancelled by the same calls.
- **(c) What the page may call:** changes nothing. `viewport_query` and `cancel` are called today.

ADR-006 (operation class) and ADR-018 (cancel vocabulary) are applied, not amended. ADR-028 gets an appended note, in words the advisor rules. ADR-014's reserved question, the order of cancel and request, stays open.

### 2.9 Declared unchanged

`App.tsx`, the kernel, the engine, the protocol, `capabilities/`, tile planning, the row limit, and every sentence shown today.

The older map path, without tiles, is unchanged too. So is this: after a refused change, the first rows that arrive fit the map, even when they come from one tile after a pan.

Portability: nothing depends on the operating system.

### 2.10 Comments that become untrue and are corrected

- **`candidateArmSession.ts`:** the interface doc of `reissueUnrestricted`; the docs of `untiledStreamHandle`, `selfCancelledUntiledStreams`, `firstLookFailureStanding`, `cancelUntiledStream`, `endRefusedLook` and `onTileRequestIssued`; and the notes in `onBatch` and `onTerminal` that a reissue leaves the look alone, with the section 31 note there on a Cancel between a reissue and its ticket.
- **`residencyStatus.ts`:** the docs of the kind, and the clause checks of W1 and W2.
- **`tileViewportStreamManager.ts`:** the caller list of `notifySessionEnded`.
- **`candidateArmSession.test.ts` and `candidateArmSession.mintWindow.test.ts`:** comments that say the earlier look is never cancelled.

**The recorded mutations of the mint-window form.** Several remove a generation term. With the handle cleared at the reissue, such a mutation may turn no test red any more. The worker tries M-1 to M-7 again, and the dropped `wasCurrent` that U-FL2 (d) guards, and corrects each comment to what is seen. **No generation term is removed.**

## 3. Fixtures

- Unit tests use the real session, the real `applyFilter` and the probe of `candidateArmSession.refusal.test.ts`. The refusal has the engine's own shape: code, class and capacity.
- Runs use file BA of `failed-connection.mjs`, checked by its hash.

## 4. Tests, first, each with its mutation

In `residency/candidateArmSession.refusal.test.ts`, unless said otherwise. Each is seen red on the base, except T5, T6 and T10, which guard today's course.

| Test | What it asserts | Mutation that turns it red |
|---|---|---|
| **T1** `a_change_stops_the_look_it_replaces` | with and without a grid, and with `keepCamera`: the cancel of the running look comes before the new request; its late batch is not drawn; its end gives no status and one "superseded" line | M1: delete `cancelUntiledStream();` in `reissueUnrestricted`. M2: take the generation term off the log condition (T1 goes red, and S-1 with it) |
| **T2** `two_refusals_leave_a_sentence_and_a_pan_brings_the_map_back` | through the real `applyFilter`, with a grid: two refusals; W2; no request in 60 s of fake time; a pan asks for tiles under the earlier filter; W2 goes | M3: delete the emission in `endRefusedLook` |
| **T3** `a_map_that_never_drew_asks_for_the_look_again_after_a_pan` | no grid: W2, not W1; a pan gives one request with no area, the earlier filter and the look's limit; when granted, W2 goes and the mark's callback has the filter; the end plans the view | M4: drop `refused` from the condition in `residencyStatusText`. M5: delete the call of `askRefusedLookAgain`. M6: delete the call of `onTileRequestIssued` |
| **T4** `a_third_refusal_keeps_the_sentence_and_one_move_asks_once` | no grid. Refused again for want of a connection, then with another code, then granted with the attach failing: each time W2 stays, no request goes out without a move, and the next move asks once; two moves during one held ticket give one request | M7: drop the `lookMintingGeneration` term from the guard. M14: clear the mark when the ticket is granted, before the attach is answered |
| **T5** `another_refusal_says_nothing_new` | no grid: two refusals with a filter code: no status, and a pan asks nothing | M8: drop the comparison of the code |
| **T6** `an_accepted_second_request_leaves_no_sentence` | no grid: refused for want of a connection, then granted, and the look ends with no rows: no W2, and a later pan asks nothing | M9: do not clear the mark in `reissueUnrestricted` |
| **T7** `a_session_that_ended_is_told_once` | the pan's request is refused because the source changed: the owner is told once, with no unhandled rejection | M10: delete the call of `notifySessionEnded` |
| **T8** in `residencyStatus.test.ts` | the text for each of `frame`, `refused` and opened from a project | M4 |
| **T9** `a_file_without_a_usable_box_column_asks_for_the_look_again` | a grid, `hasUsableCovering` false, no move before: two refusals; W2; a pan gives one request with no area and no tile request; when the look is issued, W2 goes | M11: drop the `hasUsableCovering` term |
| **T10** `a_look_refused_late_says_nothing` | an older look refused after a newer one began; a look refused after a view was planned: in neither is `candidate-first-look-failed` sent at any moment | M12: move the emission above the generation return. M13: drop the `hasPlanned` condition |

**The seam.** T2 and T3 go through `applyFilter` as `App.tsx` calls it. The other side of `onTileRequestIssued` is already tested in `App.recover.test.tsx`.

## 5. Predictions and what would falsify them

**Predicted red among old tests:** none. The worker stops if one turns red for a reason other than a comment named in 2.10.

**The four sentences of falsification:**

- **C1 is false** if a change leaves a running look without a cancel, or sends the cancel after the new request.
- **C2 is false** if the current look is refused for want of a connection, nothing was planned since, and the status bar does not show W2.
- **C3 is false** if W2 stands after such a refusal and a settled move sends no request, unless one is already on its way.
- **C4 is false** if, after the second refusal and with no view planned since, the map sends a request before its view changes or a new first look is asked for, or if one settled change starts two looks.

**Tried against the code before filing:**

| Condition | Found |
|---|---|
| A replaced look keeps no handle, so no cancel reaches it | the handle is cleared only by its own end or a cancel. A look still at its ticket is cancelled on arrival. C1 holds |
| Between the cancel and `clearAll`, the request for unplaced rows starts | no: `onTileSuperseded` does not call `askUnplacedRowsIfDue` |
| The cancelled look's end freezes the grid, shows a status or reports a failure | no: each of the three reads the generation or `wasCurrent` |
| A plan was made while the look was refused | then no W2; the settled sentence for that view speaks. C2 is worded for it |
| The app drops the status | only for another dataset or an ended session (`App.tsx`) |
| A pan on a map that never drew reports nothing | `WorkingCanvas` reports every change of the view. Seen in code only; run R2 shows it |
| Two moves within one ticket ask twice | the ticket mark blocks the second, and that move is lost. If the request is then refused, W2 still stands and the next move asks |
| A granted request leaves the "not applied" mark standing | it would, after a Recover. This was a hole in the first draft; 2.5 closes it |
| The second request, for the earlier filter, is granted with an area on a map that never drew | the map stays empty and no sentence stands. **Not covered**, see section 11 |

## 6. Runs in the app

By `e2e/failed-connection.mjs`, on Windows and file BA, at the base and at the head. No timing is claimed.

**How four connections are held.** At the head, E3's own hold no longer works: each change cancels the look before it. So R1 and R2 hold them another way. The suite asks for four tickets with the page's own `viewport_query`, does not redeem them, and gives them back with `cancel`. Each asks as the first look does: no area, no filter, at most 10,000 rows. A small result would not do: its producer ends and frees the connection while the ticket still stands. The product is not changed.

**First step for the tester:** show that the suite can make that call and read the dataset's handle from the Console. If it cannot, stop and report.

| Run | Course | Base | Head |
|---|---|---|---|
| **R0** (`--e3`, which the suite then takes at the base too) | the tester's held run: the open, then four changes | the fourth change, the fifth load, is refused | **not refused**; the Console has a `cancel` at ok for each of the four replaced looks. Their connections never answer, so no "superseded" line is due |
| **R1** (`--e4`, new) | open, let the map fill under `id >= 0`; hold four; Apply `id >= 1`; wait 5 s; give the four back; one pan | two refusals, no sentence, empty map; what the pan brings is recorded | two refusals; W2; "Applied" names `id >= 0`; no request in the 5 s; after the pan the map fills and W2 goes |
| **R2** (`--e5`, new) | the first connection fails, so the map never drew; then as R1 | after the pan no request, and the map stays empty | W2; the pan sends one request with no area; the map fills |
| **R3** | the window at 1280 by 800 in R1 | no sentence visible | W2 visible without scrolling, in a picture |
| **R4** | nothing held: four sets of five quick changes, as the tester's run A | not run again | refusals are counted; every replaced look that still ran has a "superseded" line whose end is not Completed; for one already streaming it is `ProducerFailed` with `engine.cancelled` |

**What would show the form wrong:**

- R0 is refused at the head.
- R1 or R2 shows another sentence or none.
- A request goes out before the pan.
- After the pan and with the four free, the map stays empty.
- In R4 a replaced look still running at the change ends as Completed. An end within a moment of the press is listed, not judged.

**VOID:** fewer than four tickets granted; the change not refused in R1 or R2, since the hold had then gone; more than 25 s from the first ticket to the second refusal; the log not copied. Run once more, and report both.

**If R4 meets two refusals for one change:** that is a result. The piece stops, and 2.6's first point goes to the advisor.

**What cannot be shown without connections the test holds:** W2 after two refusals, and the pan that follows it. R4 can show only that they were not met there.

**Other suites, once on the final head:** `npm run verify` in `frontends/shell`, then `regression.mjs`, `filter-panel.mjs`, `colour.mjs`, `failed-first-look.mjs`, and E1 and E2 of `failed-connection.mjs`.

## 7. Values and ceilings

No new constant. Lines are added plus removed, without this form.

| File | Estimate | Ceiling |
|---|---|---|
| `residency/candidateArmSession.ts` | 81 | 110 |
| `residency/residencyStatus.ts` | 14 | 20 |
| `streaming/tileViewportStreamManager.ts` (comment) | 2 | 4 |
| `residency/candidateArmSession.refusal.test.ts` | 235 | 300 |
| `residency/residencyStatus.test.ts` | 14 | 20 |
| `residency/candidateArmSession.test.ts` (comments) | 10 | 16 |
| `residency/candidateArmSession.mintWindow.test.ts` (comments) | 10 | 20 |
| `e2e/failed-connection.mjs` | 130 | 175 |
| `e2e/README.md` | 8 | 12 |
| `KNOWN-LIMITATIONS.md` | 18 | 24 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (appended note) | 3 | 4 |
| **11 files** | **525** | **705** |

**Stop at 705.** A file may pass its own ceiling by a third inside that sum.

**The worker stops if** the cure needs a line in `App.tsx`, the kernel, the engine or the protocol; if an old test turns red as section 5 says; or if a new string seems needed.

## 8. Block on sight

1. A refused first look asked for again by a timer, by the end of a stream, or by a refusal, other than by the one request `applyFilter` makes today. What the end of a granted load starts today is not meant.
2. A generation term removed because the cancel seems to make it needless.
3. The cancel placed after the new request, or awaited before it.
4. W2 sent for a code other than `engine.connections_exhausted`.
5. A pan without a tile grid that asks with an area.
6. A pan that asks again after a look that failed and was not refused.
7. A changed word in W1, W2 or the project's form of W1.
8. Filter text in a log line.
9. A sentence, in a comment or a document, that a cancel frees the connection at once.
10. A test that builds its own `applyFilter` instead of using the real one.

## 9. Pieces on the same files

| Piece | Where it meets this one | Which first |
|---|---|---|
| The three looks | `residencyStatus.ts` and its test. Its look is chosen by kind, and no kind is added here. W2 then takes the look of a warning | that one, as planned |
| Four lines of the session log | `candidateArmSession.ts` in `issueUnplacedRows`; `tileViewportStreamManager.ts`; `KNOWN-LIMITATIONS.md`. No common line of code | that one; its form is in force |
| The question before an open | `KNOWN-LIMITATIONS.md` only; no line of `App.tsx` here | either |
| The larger map asks for its added ground | `candidateArmSession.ts`, near `viewShown` and `handleViewportChange`. Its form must say whether a larger map counts as a move while W2 stands | this one |
| The complete-sentence node | depends on this node in the plan | this one |

After each of them merges, main is taken in and the common places are read again.

## 10. Order, gates and models

1. Both form gates, then the commit of this form. On the first draft the architect's gate ended with BLOCK and the reviewer's with FAIL. Their words, and the choices of ADV-2026-12-31-81 where they differed, made this second draft. It is committed only after both gates have passed it in a narrow read.
2. The three looks merge. The branch is cut from main after that.
3. T1 to T10 on the base, red but for the three that guard today's course, then the change, then each mutation.
4. Both build gates.
5. R0 to R4 at the head that will merge, then the words of section 11 as the advisor rules them.
6. The closing amendment, with one line on holds.

Worker: worker-high, for cancellation. Runs: tester-high.

## 11. What is not cured, and the documents

**Not cured:**

- A change can still be refused in the moment in which stopped loads give their connections back.
- An export or the Table can keep a connection throughout.
- For a file with no usable box column whose map was panned or zoomed before the change, the second request is refused with another code, and no sentence follows (limitation 101).
- On a map that never drew and was moved, the request for the earlier filter carries a box that names no place. If it is granted, the map stays empty.
- After a refused change and a pan, the map can fit itself to the first tile that arrives.

**Limitation 126,** read with the sentence of ADV-2026-12-31-74, item 5, in it. Proposed words, for the advisor:

> **When the filter is changed while the map still loads, the change can be refused, and the map can then stay empty until you act.**
> A change of the filter stops the loads of the map that still run, and starts a new first load. A stopped load gives its connection back a moment later. The app can run only a few loads of a file at once, and the Table and an export use the same connections (item 56). So an Apply or a Clear in that moment can be refused.

The sentences on the code, the emptied map, the second request and the Filter section stay. After them, in place of the advice and of all that follows it:

> The status bar then says that the data for this view was not loaded, and that a pan or a zoom tries again. The app does not ask again by itself. A pan or a zoom asks for the filter named as applied. It can be refused too, while other loads still hold the connections. If the file has no usable box column and you had panned or zoomed before the change, the second request is refused for another reason: no such sentence stands, and a pan or a zoom does not help (item 101). If the map had drawn nothing yet and you had panned or zoomed it, the second request can be accepted and bring nothing: the map then stays empty, nothing says so, and a pan or a zoom does not help. In both cases, apply the change again.

A last sentence says what R1, R2 and R4 showed, once they are made.

| Clause | True because |
|---|---|
| stops the loads that run | `cancelUntiledStream`, `clearAll`, `cancelUnplacedRows` |
| a moment later | `engine/src/pool.rs` |
| the status bar says so | section 2.4 |
| not by itself | section 2.5 |
| the filter named as applied | `currentFilter` and the app's filter are both the earlier one |
| no usable box column, moved before | the second request carries the last view reported (`getLastViewportBbox`), and is refused with another code |
| nothing drawn yet, moved before | the second request carries the same view, a box that names no place in the data |

**No longer true in 126:** that a change does not stop the load before; that a pan can load nothing, but for the cases just named; that Cancel does not stop a replaced load; and that it was met in no run.

**Limitation 56:** its sentences stay true, and the item, which is the human's wording, is not changed. That a refused first look brings the status bar's sentence is said in item 126.

**Limitation 113:** its text stays. Its source comment gains the new cause of W2. **Limitation 95** stays as it is. **Limitation 101:** to its sentence that a pan or a zoom brings no more rows, the words "except while the status bar advises it after a request refused for want of a connection (item 126)" are proposed. **Limitation 68:** its text stays; its source comment, that a Cancel between a change and the new ticket stops the replaced load, is corrected.

**Walkthrough:** no row changes and none is added. A person cannot bring about two refusals on purpose. `e2e/README.md` gains the two steps and E3's new column.

## 12. Amendments

None. Append only.

### Amendment 1, 2027-01-01: two tests of the looks of a status join this piece

scope addition, on ADV-2027-01-01-05 items 3 and 4 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-05-the-three-looks-two-walkthrough-rows-and-the-gates-open-points.md`). Written before any code of this piece. It adds two tests and no product code. It is class 9 and has no gate read of its own, as ADV-2027-01-01-07 rules (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-07-the-empty-maps-cure-the-class-of-its-first-amendment.md`). Both build gates read the two tests with the rest and make each mutation.

1. **Shape (section 2).** Nothing of section 2 changes. Both tests hold what stands on `main` once the three looks of a status have merged (pull request 546).
2. **Tests (section 4).**

| Test | What it asserts | Mutation that turns it red |
|---|---|---|
| **T11** `a_refused_look_after_a_whole_one_does_not_vouch_for_the_next_view`, in `residency/candidateArmSession.refusal.test.ts` | with a grid: a first look without an area ends with all its rows, and the whole-view sentence stands; a new filter's look is refused; a pan asks for tiles and one of them is refused twice: the bar says that some areas were not loaded, and the whole-view sentence comes at no moment after the refusal. In a second run every tile ends whole: the whole-view sentence comes at the last tile's end and not before | M15: delete `lookDeliveredAll = false;` in `reissueUnrestricted` |
| **T12** `the plain look goes with a sentence that has no settled reading`, in `App.viewShown.test.tsx` | through the real App: the whole-view sentence stands and is plain; then a fill is stopped by the app's own control: when "Filling stopped" stands, its element has no plain class | M16: in `App.tsx` the class is taken from the last status that carries a `settled` reading |

3. **Predictions (section 5).** Both are green on the base, like T5, T6 and T10: they guard today's course. **If T11 is red on the base, the cause that both gates of pull request 546 read as closed is not closed:** the worker stops, and the run goes to the advisor. **If it is red on the built code,** that is a fault found in the product and goes to the advisor before anything is changed for it; it is no gate's verdict. Either of the two invalidates this amendment. M15 and M16 each turn their own test red, by name.
4. **Declared unchanged.** Every line of product code that section 2 does not name; `residencyStatusLook`; the sentences; the older steps of `App.viewShown.test.tsx`.
5. **Sizes (section 7).** `residency/candidateArmSession.refusal.test.ts` gains about 45 lines, its ceiling becomes 350. `App.viewShown.test.tsx` is the twelfth file: about 15 lines, ceiling 24. The estimate becomes 585 lines in 12 files and the stop 780.
6. **Block on sight (section 8), item 11.** A test that sets the status or `lookDeliveredAll` by hand in place of a look and a refusal that the session received.
7. **Other pieces (section 9).** This piece is built on a `main` that holds pull request 546.
8. **What it closes.** When T11 is on `main`, the node `after-a-refused-first-load-the-status-can-say-all-is-shown-with-rows-thrown-away` closes on it, by item 4 of that ruling.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 554 at 013d20085842380d07acb27167295c3c7468b5ab

*Class 1, post-result; with it class 8, budget overrun, §7 not edited. It opens no gate route.*

- **Size:** 616 lines added plus removed in twelve files, against main at 8ec5557f6. Section 7 with Amendment 1 declares 585 lines in twelve files and a stop at 780. No file stands above its ceiling. Above their estimate: the refusal tests (295 of 280), the comments of the mint-window tests (14 of 10), `residencyStatus.ts` (16 of 14) with its test (18 of 14), `candidateArmSession.ts` (93 of 81), and the comment in `tileViewportStreamManager.ts` (4 of 2). The reasons: the two tests that the reviewer's findings E1 and E2 asked for after the build, and comments brought to what both build gates found.
- **Gates without a pass in all: two,** both form gates of the first draft, the architect's BLOCK and the reviewer's FAIL, before any code. Every later read has passed: both narrow reads of the second draft; both build gates at 117209188 (`state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-build-gate-architect.md`, `state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-build-gate-reviewer.md`), PASS WITH NOTES, nothing blocking; the reviewer's read of run R4 (`state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-run-r4-read-reviewer.md`); the reviewer's read of the entry and of main taken in, at 7593fcc07 (`state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-entry-read-reviewer.md`), PASS WITH NOTES.
- **The runs of section 6** at 117209188 (`state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-runs-tester-report.md`): R0, R1 and R2 as foretold, at the base and at the head; R3, the sentence visible at 1280 by 800; R4, no refusal in twenty changes. No run was void.
- **Beside R4's row, the form unchanged.** Twelve replaced looks still ran by the tester's stamp, and each was sent its cancel before the new request. Nine ended with `engine.cancelled`. One (change 2.4) ended by discard, after its production had ended: it is not Completed and it is not `engine.cancelled`. Two (2.3 and 2.5) ended Completed: they were whole before the cancel took effect, by the reviewer's read of the log and of the code. So no sign of section 6 that would show the form wrong was met. The other eight looks had ended before the press, those of set 1 among them, and tried no cancel.
- **After the build gates:** main taken in once more, at 8ec5557f6, without a conflict; two tests (`a_replaced_ask_for_the_look_takes_nothing_away`, `a_look_refused_after_the_end_says_nothing`); comments; the ruled words of items 126, 101 and 113 and the note in ADR-028. Then one commit of words alone, 013d20085, for a sentence of item 56 and an older sentence of its comment. No line of product code changed after the gates but comments.
- **The suites again at 013d20085, and the whole check of section 6 there:** run on 2027-01-01 (`state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-second-runs-tester-report.md`). E1 to E5 of `e2e/failed-connection.mjs`, regression, filter-panel, colour and failed-first-look ran once each, and each ended with exit 0. No run was void. E4 and E5 ran at the head alone; the base and run R4 were not run again. The five pictures of E3, E4 and E5 are byte for byte those of the first runs at the head. Then `npm run verify` ran whole and ended with exit 0: 165 test files, 2071 tests, and the four checks after them.
- **Checks at 013d20085:** all 16 rows completed with success, the workspace on three systems among them.
- **The sentence of the map that could not load** is the human's and keeps its words; this use of it is a new occasion. They accepted it on 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-46-39-30-22-and-20-approved.md`), by approving ADV-2027-01-01-30 (`state/consults/2027-01-01-advisor-draft-adv-2027-01-01-30-for-the-humans-approval-the-new-occasion-of-the-maps-sentence-not-the-humans-words.md`).
- **Not shown:** a Clear refused twice, and the sentence after a Colour by, a Recover or the first load of an open, in the app's window; the sentence after two refusals that no held connection brought about; the two cases of item 126 in which a pan does not help, both read in the code; macOS and Linux in the app's window.
- **Carried on:** the session log's line `candidate-untiled-terminal`, which can hold an engine's detail text, is now also written for a replaced look: it goes to the later piece on the log's lines (ADV-2027-01-01-25 item 12). The comments in `App.tsx` that speak of tiles alone at `onTileRequestIssued` go to the next piece that opens that file. What a larger map asks for while this sentence stands goes into that piece's form.
- **Posture:** both build gates say "changes nothing" for each of the three.
- **Holds:** each hold of this piece was asked for through the machine's script and given back; the floor was held at every reading.
- **It closes** the node of this form, and with test T11 the node `after-a-refused-first-load-the-status-can-say-all-is-shown-with-rows-thrown-away` (Amendment 1, item 8), both at the merge.

### Amendment 3, 2027-01-01 (two titles of tests, with the node closed)

*Class 3, references only. Pull request 554 has merged at 58de8efac and the node of this form is closed, so the names of its tests bind. Two of them run as a table of cases and carry the case at the end of their title; the test is the one that this form names, in `frontends/shell/src/residency/candidateArmSession.refusal.test.ts`. No test changes, and no sentence above is edited.*

- `governance/forms/frontends/THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md:194` @ 58de8efacb8a3a0531b58956f0bca7c7d9b7d1aa sha256:745473379d38449b42cfa5bdcf19503ffe2daec286065285a5294faf74d5b270 — superseded: the title stands in the code as a_change_stops_the_look_it_replaces (%s).
- `governance/forms/frontends/THE-MAP-COMES-BACK-AFTER-A-FILTER-CHANGE-REFUSED-TWICE-FULL-PREREGISTRATION.md:393` @ 58de8efacb8a3a0531b58956f0bca7c7d9b7d1aa sha256:4fea8403c35eb348461c2f8a709ec62415f99adc955d3669ff9d236cfbddf62c — superseded: the title stands in the code as a_look_refused_after_the_end_says_nothing (%s).
