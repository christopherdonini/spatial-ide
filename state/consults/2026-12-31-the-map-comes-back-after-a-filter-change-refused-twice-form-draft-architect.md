FORM DRAFT — the map comes back after a filter change refused twice, architect: 10 files, ceiling 624 lines, 8 points for the advisor

REPORT PATH: state/consults/2026-12-31-the-map-comes-back-after-a-filter-change-refused-twice-form-draft-architect.md

Nothing was run. The stop on a new command, wire member or engine limit was not met.

<<<FORM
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
- **C4.** Nothing asks without an act of the user. One settled move starts at most one plan or one look.

**It may not say:**

- that a cancelled look's connection is free at once, or how long it takes;
- that two refusals cannot happen any more, or that a pan always succeeds;
- that this was met in ordinary use, unless a run of section 6 meets it;
- anything about speed or `docs/08`, or about macOS or Linux;
- that a file with no usable box column is cured. Its second refusal has another code (limitation 101).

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

In every row, the change is refused with `engine.connections_exhausted` and the filter before stays in force. The app asks once for that filter. If that is refused too, sections 2.4 and 2.5 apply.

| # | Who holds the four | Today | After | What the user sees |
|---|---|---|---|---|
| 1 | Replaced first looks of quick changes | each holds one until its end | each is cancelled at the next change; at most the last moments of one or two remain | normally a filled map |
| 2 | The look and three tiles, after a pan | tiles cancelled, look not | all four cancelled; the new request can still come first | a filled map, or W2 after two refusals |
| 3 | Three tiles and the request for rows with no place yet | all cancelled | unchanged | as row 2 |
| 4 | The Table's reading beside row 2 or 3 | the Table keeps its connection | unchanged | as row 2; the Table shows its own refusal |
| 5 | An export beside row 2, 3 or 4 | the export keeps its connection to its end | unchanged | as row 2; repeated refusals are possible while it runs |
| 6 | Table requests replaced before their tickets arrived | each holds one until its cancel lands | unchanged (limitation 56) | as row 2 |
| 7 | A stream the page counts as ended while its ticket still holds a place | possible for a moment | unchanged | as row 2 |
| 8 | A connection that neither opens nor fails | held for as long as the ticket lives | freed at the next change, for a look or a tile; not for the Table | the held run of section 0 no longer refuses |
| 9 | A second window, or the command line, on the same file | nothing here | nothing here | no effect: each open has its own four connections (`Dataset` in `engine/src/dataset.rs`) |

An export reads the open dataset itself (`export_inputs` in `src-tauri/src/commands.rs`), so row 5 is real. Four further connections check filters. When they run out, the code and the course are the same.

### 2.4 What the user is told

**W2 stands** (`FIRST_LOOK_FAILED_TEXT` in `residency/residencyStatus.ts`). It is the human's sentence and is not changed. It gains one more occasion.

- `endRefusedLook` sends `candidate-first-look-failed` when all of these hold: the look is current, no view was planned since, the code is `engine.connections_exhausted`, and the session has not stopped or ended.
- The event and the status gain one optional member, `refused?: true`.
- `residencyStatusText` gives W2 when `frame` or `refused` is set.

Clause by clause, for the new occasion:

| Clause of W2 | True because |
|---|---|
| the data for this view was not loaded | `reissueUnrestricted` emptied the map, and the request for it was refused |
| a pan or zoom tries again | with a tile grid, `onCameraChange` plans tiles; without one, section 2.5 asks for the look |

**Not used:** W1 (the human's) and its form for a project. Both advise opening the file again, which is not needed here.

**Where it stands.** In the status bar, which does not scroll with the Filter panel. After the first of two refusals the event is sent and taken back in the same chain of promises. No sentence is meant to be read there.

**Does the Filter panel name the right filter?** Yes. It names the filter in force, which the next pan carries. It does not say that the map is empty; W2 does. The panel is not changed.

**After another code** the app stays silent, as today. For a filter naming a missing column, W2 would advise something that cannot help (limitation 95).

### 2.5 What follows a second refusal

**The next settled pan or zoom asks again.**

- **With a tile grid:** as today, `handleViewportChange` plans the view under the filter in force, and that plan takes W2 away.
- **Without one:** its `no-frame` branch calls a new local function, `askRefusedLookAgain`. It asks for the whole first look under the filter in force, with no area. The box of a map that never drew names no place in the data.

| Question | Answer |
|---|---|
| How often? | once for each settled move; none while a look or its ticket is outstanding |
| What ends it? | a granted request, a new change, `stop`, or the end of the session |
| A third refusal? | W2 stays, one more log line, and the next move asks again |
| A new change meanwhile? | an ordinary change; `reissueUnrestricted` clears the mark |
| Cancel meanwhile? | no Cancel button, because nothing runs; it returns once the request is granted |
| The session has ended? | the refusal goes to `manager.notifySessionEnded`, as `issueUnplacedRows` does it |

When the request is granted, W2 goes and the scan reads as running. `deps.onTileRequestIssued` is called with the filter, so that `App.tsx` ends the "not applied" mark, as for a tile.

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

ADR-006 (operation class) and ADR-018 (cancel vocabulary) are applied, not amended. ADR-014's reserved question, the order of cancel and request, stays open.

### 2.9 Declared unchanged

`App.tsx`, the kernel, the engine, the protocol, `capabilities/`, tile planning, the row limit, and every sentence shown today.

The older map path, without tiles, is unchanged too. So is this: after a refused change, the first rows that arrive fit the map, even when they come from one tile after a pan.

Portability: nothing depends on the operating system.

### 2.10 Comments that become untrue and are corrected

- **`candidateArmSession.ts`:** the interface doc of `reissueUnrestricted`; the docs of `untiledStreamHandle`, `selfCancelledUntiledStreams`, `firstLookFailureStanding`, `cancelUntiledStream`, `endRefusedLook` and `onTileRequestIssued`; and the notes in `onBatch` and `onTerminal` that a reissue leaves the look alone.
- **`residencyStatus.ts`:** the docs of the kind, and the clause checks of W1 and W2.
- **`tileViewportStreamManager.ts`:** the caller list of `notifySessionEnded`.
- **`candidateArmSession.test.ts` and `candidateArmSession.mintWindow.test.ts`:** comments that say the earlier look is never cancelled.

**The recorded mutations of the mint-window form.** Several remove a generation term. With the handle cleared at the reissue, such a mutation may turn no test red any more. The worker tries M-1 to M-7 again and corrects each comment to what is seen. **No generation term is removed.**

## 3. Fixtures

- Unit tests use the real session, the real `applyFilter` and the probe of `candidateArmSession.refusal.test.ts`. The refusal has the engine's own shape: code, class and capacity.
- Runs use file BA of `failed-connection.mjs`, checked by its hash.

## 4. Tests, first, each with its mutation

In `residency/candidateArmSession.refusal.test.ts`, unless said otherwise. Each is seen red on the base, except T5, which guards today's course.

| Test | What it asserts | Mutation that turns it red |
|---|---|---|
| **T1** `a_change_stops_the_look_it_replaces` | with and without a grid, and with `keepCamera`: the cancel of the running look comes before the new request; its late batch is not drawn; its end gives no status and one "superseded" line | M1: delete `cancelUntiledStream();` in `reissueUnrestricted`. M2: take the generation term off the log condition (S-1 stays green, T1 goes red) |
| **T2** `two_refusals_leave_a_sentence_and_a_pan_brings_the_map_back` | through the real `applyFilter`, with a grid: two refusals; W2; no request in 60 s of fake time; a pan asks for tiles under the earlier filter; W2 goes | M3: delete the emission in `endRefusedLook` |
| **T3** `a_map_that_never_drew_asks_for_the_look_again_after_a_pan` | no grid: W2, not W1; a pan gives one request with no area, the earlier filter and the look's limit; when granted, W2 goes and the mark's callback has the filter; the end plans the view | M4: drop `refused` from the condition in `residencyStatusText`. M5: delete the call in the `no-frame` branch. M6: delete the call of `onTileRequestIssued` |
| **T4** `a_third_refusal_keeps_the_sentence_and_one_move_asks_once` | refused again: W2 stays, no request without a move, the next move asks once; two moves during one held ticket give one request | M7: drop the `lookMintingGeneration` term from the guard |
| **T5** `another_refusal_says_nothing_new` | two refusals with a filter code: no status, and a pan asks nothing | M8: drop the comparison of the code |
| **T6** `an_accepted_second_request_leaves_no_sentence` | refused, then granted, and the look ends with no rows: no W2, and a later pan asks nothing | M9: do not clear the mark in `reissueUnrestricted` |
| **T7** `a_session_that_ended_is_told_once` | the pan's request is refused because the source changed: the owner is told once, with no unhandled rejection | M10: delete the call of `notifySessionEnded` |
| **T8** in `residencyStatus.test.ts` | the text for each of `frame`, `refused` and opened from a project | M4 |

**The seam.** T2 and T3 go through `applyFilter` as `App.tsx` calls it. The other side of `onTileRequestIssued` is already tested in `App.recover.test.tsx`.

## 5. Predictions and what would falsify them

**Predicted red among old tests:** none. The worker stops if one turns red for a reason other than a comment named in 2.10.

**The four sentences of falsification:**

- **C1 is false** if a change leaves a running look without a cancel, or sends the cancel after the new request.
- **C2 is false** if the current look is refused for want of a connection, nothing was planned since, and the status bar does not show W2.
- **C3 is false** if W2 stands after such a refusal and a settled move sends no request.
- **C4 is false** if a request goes out with no act of the user, or one settled move starts two looks.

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

**How four connections are held.** At the head, E3's own hold no longer works: each change cancels the look before it. So R1 and R2 hold them another way. The suite asks for four tickets with the page's own `viewport_query`, does not redeem them, and gives them back with `cancel`. The product is not changed.

**First step for the tester:** show that the suite can make that call and read the dataset's handle from the Console. If it cannot, stop and report.

| Run | Course | Base | Head |
|---|---|---|---|
| **R0** (`--e3`) | the tester's held run, unchanged | the fifth change is refused | **not refused**; the replaced looks are cancelled |
| **R1** (`--e4`, new) | open, let the map fill under `id >= 0`; hold four; Apply `id >= 1`; wait 5 s; give the four back; one pan | two refusals, no sentence, empty map; what the pan brings is recorded | two refusals; W2; "Applied" names `id >= 0`; no request in the 5 s; after the pan the map fills and W2 goes |
| **R2** (`--e5`, new) | the first connection fails, so the map never drew; then as R1 | after the pan no request, and the map stays empty | W2; the pan sends one request with no area; the map fills |
| **R3** | the window at 1280 by 800 in R1 | no sentence visible | W2 visible without scrolling, in a picture |
| **R4** | nothing held: four sets of five quick changes, as the tester's run A | not run again | refusals are counted; every replaced look that still ran has a "superseded" line that says Cancelled |

**What would show the form wrong:**

- R0 is refused at the head.
- R1 or R2 shows another sentence or none.
- A request goes out before the pan.
- After the pan and with the four free, the map stays empty.
- In R4 a replaced look still running at the change ends as Completed. An end within a moment of the press is listed, not judged.

**VOID:** fewer than four tickets granted; more than 25 s from the first ticket to the second refusal; the log not copied. Run once more, and report both.

**If R4 meets two refusals for one change:** that is a result. The piece stops, and 2.6's first point goes to the advisor.

**What cannot be shown without connections the test holds:** W2 after two refusals, and the pan that follows it. R4 can show only that they were not met there.

**Other suites, once on the final head:** `npm run verify` in `frontends/shell`, then `regression.mjs`, `filter-panel.mjs`, `colour.mjs`, `failed-first-look.mjs`, and E1 and E2 of `failed-connection.mjs`.

## 7. Values and ceilings

No new constant. Lines are added plus removed, without this form.

| File | Estimate | Ceiling |
|---|---|---|
| `residency/candidateArmSession.ts` | 75 | 105 |
| `residency/residencyStatus.ts` | 14 | 20 |
| `streaming/tileViewportStreamManager.ts` (comment) | 2 | 4 |
| `residency/candidateArmSession.refusal.test.ts` | 190 | 240 |
| `residency/residencyStatus.test.ts` | 14 | 20 |
| `residency/candidateArmSession.test.ts` (comments) | 10 | 16 |
| `residency/candidateArmSession.mintWindow.test.ts` (comments) | 10 | 20 |
| `e2e/failed-connection.mjs` | 130 | 175 |
| `e2e/README.md` | 8 | 12 |
| `KNOWN-LIMITATIONS.md` | 8 | 12 |
| **10 files** | **461** | **624** |

**Stop at 624.** A file may pass its own ceiling by a third inside that sum.

**The worker stops if** the cure needs a line in `App.tsx`, the kernel, the engine or the protocol; if an old test turns red as section 5 says; or if a new string seems needed.

## 8. Block on sight

1. A request sent by a timer, by the end of a stream, or by a refusal, other than the one request `applyFilter` makes today.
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

1. Both form gates, then the commit of this form.
2. The three looks merge. The branch is cut from main after that.
3. T1 to T8 red on the base, then the change, then each mutation.
4. Both build gates.
5. R0 to R4 at the head that will merge, then the words of section 11 as the advisor rules them.
6. The closing amendment, with one line on holds.

Worker: worker-high, for cancellation. Runs: tester-high.

## 11. What is not cured, and the documents

**Not cured:**

- A change can still be refused in the moment in which stopped loads give their connections back.
- An export or the Table can keep a connection throughout.
- For a file with no usable box column, the second request is refused with another code, and no sentence follows (limitation 101).
- On a map that never drew and was moved, the request for the earlier filter carries a box that names no place. If it is granted, the map stays empty.
- After a refused change and a pan, the map can fit itself to the first tile that arrives.

**Limitation 126,** read with the sentence of ADV-2026-12-31-74, item 5, in it. Proposed words, for the advisor:

> **When the filter is changed while the map still loads, the change can be refused, and the map can then stay empty until you act.**
> A change of the filter stops the loads of the map that still run, and starts a new first load. A stopped load gives its connection back a moment later. The app can run only a few loads of a file at once, and the Table and an export use the same connections (item 56). So an Apply or a Clear in that moment can be refused.

The sentences on the code, the emptied map, the second request and the Filter section stay. After them, in place of the advice and of all that follows it:

> The status bar then says that the data for this view was not loaded, and that a pan or a zoom tries again. The app does not ask again by itself. A pan or a zoom asks for the filter named as applied. It can be refused too, for example while an export runs. If the file has no usable box column, no such sentence stands and a pan does not help (item 101).

A last sentence says what R1, R2 and R4 showed, once they are made.

| Clause | True because |
|---|---|
| stops the loads that run | `cancelUntiledStream`, `clearAll`, `cancelUnplacedRows` |
| a moment later | `engine/src/pool.rs` |
| the status bar says so | section 2.4 |
| not by itself | section 2.5 |
| the filter named as applied | `currentFilter` and the app's filter are both the earlier one |
| the last sentence | the code is then another one |

**No longer true in 126:** that a change does not stop the load before; that a pan can load nothing; that Cancel does not stop a replaced load; and that it was met in no run.

**Limitation 56:** its sentences stay true. One addition, proposed after its sentence on a first look whose stream fails: "If that request is refused for want of a connection, and nothing was asked for after it, the status bar says that the data for this view failed to load." The human's sentences there are not touched.

**Limitation 113:** its text stays. Its source comment gains the new cause of W2. **Limitations 95 and 101** stay as they are.

**Walkthrough:** no row changes and none is added. A person cannot bring about two refusals on purpose. `e2e/README.md` gains the two steps and E3's new column.

## 12. Amendments

None. Append only.
FORM>>>

**Points for the advisor**

1. **No automatic request when a connection frees** (2.6). Recommend: accept. Reopen only if R4 meets two refusals.
2. **No limit on changes at once** (2.6). Recommend: accept.
3. **W2, the human's sentence, gains an occasion,** also in a project and on a map that never drew. Its words do not change. Recommend: accept, and tell the human in the next daily list.
4. **The words for 126 and 56** (section 11) are proposals. Recommend: rule on them after both build gates and the runs.
5. **Two gaps left out:** a file with no usable box column, and a request that carries a meaningless box. Recommend: a note on the node of limitation 101. The second could be one line, but it turns row (c) of an old test red.
6. **E3 changes its meaning,** and R1 and R2 hold tickets through the page's own command. Recommend: accept. E3 then shows the cure itself.
7. **The four lines of the log go first.** Recommend: yes, since that form is in force.
8. **After a refused change and a pan, the map can fit itself to one tile.** By reading, and older than this piece. Recommend: R1 records where the map ends up; grade it from that.

**New or changed strings of the app:** none. No log line changes its words. The document proposals are in section 11.

**Not established by reading**

- Whether a test can call `viewport_query` from the page: the first step of section 6.
- Whether a pan on a map that never drew reports a view in the running app: R2.
- How often a cancelled look's connection is back before the next request: R4 shows only whether refusals occur.
- Whether every old test stays green, and which mint-window mutations still turn one red: the vitest run and the worker's trial.
- Whether W2 is ever painted between the two refusals.
- A form for the first re-request: I found only the comment that names `NEXT-CUT.md`.

**Files read, whole or in part,** under `D:/wt/read-main-6d760972`:

- Shell source: `candidateArmSession.ts`, `residencyStatus.ts`, `tileViewportStreamManager.ts`, `adapterWs.ts`, `client.ts`, `App.tsx`, `WorkingCanvas.tsx`, `tableSource.ts`, `commands.rs`.
- Tests: `candidateArmSession` (main, refusal, mintWindow), `failedConnection`; others by search.
- Rust: `skp.rs`, `stream.rs`, `pool.rs`, `dataset.rs`, `adapter_ws.rs`.
- `e2e/failed-connection.mjs`; `KNOWN-LIMITATIONS.md` 56, 95, 101, 113, 126; the walkthrough by search.
- `docs/09`; ADR-019 and ADR-020 by search; `AUTONOMY.md` section 40; the template.
- `PLAN.yaml`; the three rulings and the tester's report; the forms named above, most by search.

One search used a wrong path and was repeated with the right one. No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
