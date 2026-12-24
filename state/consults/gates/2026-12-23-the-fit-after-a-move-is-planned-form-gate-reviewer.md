VERDICT: PASS WITH NOTES — the fit after a move is planned, form gate, reviewer: blocking 1; corrections 18; facts of section 0 untrue 0 of 5; orders left open by the repair 2; tests that cannot fail 0; wrong builds that pass 1; clauses of the note untrue 1; item 64 untrue today yes; posture (a) changes nothing (b) changes nothing (c) changes nothing.
REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-form-gate-reviewer.md
Reviewed: form-fit.md (11764 bytes, sha256 11eee58417fb199ea41493b3b029f413c9c1e324d30132775ebbdd55a667e2aa) at main cf85993b26586b15e91ab1a8b8c4c597e649f537

Every test or mutation outcome below is a PREDICTION from reading. Nothing was built or run. No claim about speed.

## Orders the repair leaves open

1. **A window enlarged after the fit, inside the wait or later.** The box is taken at the fit. `lastQueriedRef` is null after an unreported fit, so a resize asks for nothing. The look's end does not read the shown box again, because a plan has run or is pending. The complete sentence can stand over area never asked for. The form leaves this out in four words, and ADV-2026-12-23-13 item 8 gives it a node. R2 names the inside-the-wait half.
2. **A map with no size when the fit comes.** `fitToExtent` then fits at 1 by 1 pixel and still marks the fit done. `shownViewportBbox` answers null, the block does nothing, and today's fault stays. The layout keeps the map at 480 by 320 pixels or more, so no splitter or region reaches this. A minimised window might; I did not verify that. R2 names it.

## What blocks (Evidence; one finding, six pairs: R7, R9, R10, R11, R12, R14)

**A wrong build passes every test as drafted.** Give the wait `outcome.fitAnchor` (the data's extent) instead of the shown box.
- Row 3 lies inside the data's extent, so P1 to P5 find it resident with the complete sentence. P6, P7 and U1 do not look at the box.
- By the grid's arithmetic the extent of rows 1 and 2 covers 16 tiles and the shown view about 80. About 64 tiles of the shown view would never be asked for while the line says complete. That is the fault itself.
- C1 says the fitted view is asked for. No drafted test decides that.

**Correction:** assert in P1 to P5 that every tile of the shown view is whole at rest, and add mutation M8, which the gates repeat. `isTileCompleteInCandidateSet`, `tilesCoveringBbox` and `shownViewportBbox` all exist. A tile that ends clean with no rows counts as whole (`markTileResidentEmpty`), so the assertion can hold on a right build. No redesign.

There are no Correctness findings. The Documentation findings are the pairs marked NOT BLOCKING, to be applied before the form is committed.

## 1. Inputs

- form-fit.md: size and hash as given, before and after my work.
- custodians-pairs.md (3006 bytes, sha256 923098f3239b997d508ee3a4572052d4553eed4711261498490b230ba6b0b905): each of its three NEW blocks stands once in the form. Taken back, the text equals section 7 of the architect's paper. True by script.
- The three changes agree with ADV-2026-12-23-13 items 1, 6 and 7. No difference between the form and the ruling was found.

## 2. The five facts of section 0, at this main

| Fact | Verdict |
|---|---|
| the look's terminal guards (iv) and (viii) | true (`issueUntiledQuery`, the untiled sink's `onTerminal`) |
| `fitToExtent(…, false)` reports nothing to the session | true: it nulls `lastQueriedRef` and calls `onViewShown` only |
| `reissueUnrestricted` keeps the frame | true in other words: the manager's frame stays; the session's own `frameEstablished` is reset and set again at the look's end |
| `isFillComplete` reads the last plan's cover | true in other words: through `isTileWhole`, which since lead A also reads `tilesEndedShort` |
| `onBatch` is the last act of the manager's sink | true |

Lead A did not touch `ingestAndMaybeEstablishFrame` or `WorkingCanvas.tsx`. R1 enters its merge commit.

## 3. The mechanism, walked with the repair

F is the fitted view, V the moved one.

| Order | What is planned | Line at rest | False complete? |
|---|---|---|---|
| Apply, V planned, then the look's batch fits | F, one wait after the fit; the look's end inside the wait is silent | complete only when F is whole | no |
| Apply, V still waiting | F takes V's place in the one timer; guard (viii) stops the look's own plan | as above | no |
| V's tile delivers before the look and takes the fit | F | as above | no |
| Clear, filter card, Recover | as Apply | as above, or over budget | no |
| First open, wait ends before the look | `no-frame`, pending cleared; the look's end plans the shown box | as above | no |
| First open, batch and end inside one wait | F, the grid then standing | as above | no |
| Cancel or failed look with a grid, before any batch, then a move | V, then F when V's tile fits the map | as above | no |
| Cancel between a reissue and its mint, or before any grid, and no move | nothing; guard (vii) | the stopped sentence | no |
| Cancel pressed inside the wait, after the fit | F still runs, because `relinquishFill` leaves the wait alone | F's own answer | no, but filling restarts after a Cancel |
| Second reset inside one Apply | at most two fits, each followed by its plan or by the look's end | as above | no |
| Move after the fit, inside the wait | the later box; shown equals planned | as above | no |
| Resize before the fit | F at the new size | as above | no |
| Resize after the fit, larger | F at the old size | can be complete | **yes, open 1** |
| No size at the fit | nothing | as main | **yes, open 2** |
| Reopen with a saved view | no fit (`applyView` marks it done); the look's end plans | as main | no |
| Refill with `keepCamera` | no fit if one was already made | as main | no |

**To record in the comment at the block.** These are timing cases and do not block:
- the Cancel inside the wait (R6);
- the Cancel between a reissue and its mint, where the fit starts no plan and the stopped sentence stands.

**A detail in the tester's report.** g04 and g07 are noted as rest view equal to V, yet show the full 25,600 cells in view and only 16 and 12 requests. My reading is that the driver read V after the fit had already come, so both are the waiting case. The report does not say so, and its logs are off limits to me. The repair covers either reading, since both boxes come from `cameraRef`. R13 makes the next run record it.

## 4. What the block can break

- **Two waits in flight:** cannot happen. There is one debounce, and `call` replaces.
- **`debounced.call` while a plan runs:** cannot happen. A plan is synchronous and no batch is ingested inside it.
- **Torn-down or replaced session:** `stop` cancels the wait and `handleViewportChange` returns on `stopped`. After a session end the manager refuses the plan. A reissue cancels the wait.
- **Box null or stale:** `fitToExtent` writes `cameraRef` synchronously, before the block reads it. The box does not depend on the canvas having drawn. Null only as in open 2.
- **Moved view's tiles cancelled:** tiles of V outside F go through the ordinary supersede path. The protection and lost-row marks of leads B and C hold. Tiles inside F are kept.
- **Lead A's requests:** a failed tile of V inside F is asked for once more at F's plan, as after any small drag.
- **Render budget and latch:** recomputed at F's plan like any other.
- **Endless plans:** none. A plan never writes the camera, and the fit runs once per reset.

## 5. Tests and mutations

- **Red on the base for its own reason:** P1 to P5 yes, U1 yes (field absent). P6 and P7 are green there, as the form says.
- **P5** can be set up. `WorkingCanvas.wiring.test.tsx` already drives `onViewStateChange` on a stand-in Deck. The rig of `candidateArmSession.lostRows.test.tsx` does not expose its Deck, so the new file must keep the instance.
- **U1** reaches the real canvas. The wiring test already pushes through the real `pushTileBatch` and resets both ways (RK-C1 to RK-C5).
- **P6** can fail. Under M4 the pending mark stops the look's own plan by guard (viii), so its log line is missing.
- **P7** can fail under M7, but only where a grid stands. R8 says so.
- **P4** depends on V's first answering tile carrying row 4. The form's setup assertion guards this.
- **Waits:** P1, P2 and P5 need events inside a 120 ms wait. R7 adds the setup assertion. Fake timers are used in four other session test files.

| Mutation | Red for its named tests, by its change |
|---|---|
| M1 | yes |
| M2 | yes |
| M3 | yes |
| M4 | yes |
| M5 | yes |
| M6 | yes; may also fail P4 |
| M7 | yes; may also fail P1's plan count |
| M8 (new) | P1 to P5, at the new assertion only |

- **Second, conditional wrong build:** plan F at once and leave V's timer running. P2 and P5 catch it only if the tiles are answered after V's wait. The new assertion closes it.
- **Claims without a test:** none of C1 to C5.
- **Reached by reading only:** a failed look, a second fit after a second reset, a move after the fit inside the wait, a Cancel inside the wait.

## 6. Runs and stops

- `e2e:regression`, `e2e:selection` and `e2e:open-fills-fit-view` stand in `package.json` by these names.
- Every stop is reachable. One case has none: R6 ending on an honest partial sentence, against its prediction. R15 adds it.
- R6 names a file and driver "of 2026-12-23", but the run's report is of 2026-12-22. R13 names them by that report. They are `H.parquet` (sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41) and `drive.mjs` (sha256 d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c).
- R6 must record, per attempt: planned or waiting when the fit came; requests with an area after the fit; the shown view in numbers; cells in view, drawn and not drawn; the sentence. R13 says so.

## 7. Ceilings, files not edited, block on sight

- **Comments that become untrue:** three, in files the piece already edits (R3).
  - The doc of `shownViewportBbox?` names one product caller.
  - The top comment of the session names two moments at which planning begins.
  - The doc of `pendingViewportChange` names one place that sets it.
- **Ceilings:** 10 lines are enough for the canvas. 18 is tight for the session once those comments are in. R16 and R17 propose 26 and 503. The stop at 540 stays.
- **Files not edited:** the list agrees with the change.
- **Block on sight:** "a plan where no fit replaced a move" is too narrow. After a second reset, a fit can replace a view the look's own end planned. The block then rightly plans, with no move made. R18.

## 8. The ADR-028 note, clause by clause

| Clause | True against the design? |
|---|---|
| reopen condition (2) is met by a run of the app | true |
| the fitted view is planned after the ordinary wait | **not true as written**: a later move takes its place, and on a first open with no grid the look's end plans it |
| no completeness claim until it is planned | true for the fitted view; a window enlarged afterwards is outside it |
| the latch, the protection, the cover and the fit are unchanged | true |
| ADR-006 class 1; no wire change; no performance claim | true |

R4 holds my words, marked here as a **PROPOSAL** for the advisor's fence. R5 holds the rows they rest on. Checked against the code:
- "takes that view's place": `debounced.call` replaces the box.
- "unless a later move": `onViewportChanged` uses the same wait.
- "when the first look completes": guards (iv), (v) and (viii).
- "No completeness claim": `settledState` with a pending change or no plan.
- Not in the words, for the source comment: a Cancel or a new reissue in between, a failed first look, and a map with no size.

Both notes of 2026-12-22 end with a Reopen paragraph and this one has none. **PROPOSAL:** "**Reopen.** The complete sentence over a view that an automatic fit placed and that no plan asked for, at the size the map had at the fit, reopens this as a defect."

## 9. Item 64 and the operator documents

**Untrue on main today in the narrow case: yes.** On a first open, the user moves the map, then the first data and the load's end both fall inside the move's 120 ms wait. The map then asks for the moved view, not for the view it shows. Two clauses are touched:
- "the map asks for the tiles of the view it then shows" is untrue there.
- "the status line says whether everything in view is shown" is untrue there only when the first look was cut at its limit of 10,000 rows. Otherwise every row is already on the map.

With the repair both hold. It is a timing case, so it does not block. The words are the advisor's, not the human's.

**PROPOSAL**, needed only if the repair does not land within the three days of ruling item 7:

~~~text
64. **Retired by open-first-look-fills-fit-view.** When the first data load of an open completes, the map asks for the tiles of the view it then shows, with no pan or zoom. When that filling settles, the status line says whether everything in view is shown. One narrow exception: if you pan or zoom just before the first data is drawn, and the load ends at almost the same moment, the map can fit itself to the data and ask only for the area you had moved to. In a file of more than 10,000 features the status line can then say that all features in view are shown while some are missing. Pan or zoom a little, and the map asks for the rest. The number is kept so that references to it still resolve.
~~~

**Other sentences the piece makes untrue:** none found in KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md or `frontends/shell/MANUAL-WALKTHROUGH.md`. I searched them for the fit, the filter, Cancel and the status sentences and read the hits; I did not read them whole. Item 39, the human's words, stays true: after a fit a change of size still asks for nothing. Items 42 and 68 are not affected.

## 10. Posture

Changed values and shapes:
- one optional boolean on an in-page TypeScript type;
- two writes of existing session state (the pending mark, the wait's box);
- one more plan's tile requests, in the existing form.

(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing.

## The pairs

Script output (D:/wt-data/fit-fgate-1223/r/w/check.mjs), each OLD as whole lines of form-fit.md:

~~~text
R1 OLD 1 line(s), stands 1 time(s), form line 12 ok
R2 OLD 1 line(s), stands 1 time(s), form line 20 ok
R3 OLD 1 line(s), stands 1 time(s), form line 22 ok
R4 OLD 1 line(s), stands 1 time(s), form line 38 ok
R5 OLD 1 line(s), stands 1 time(s), form line 43 ok
R6 OLD 1 line(s), stands 1 time(s), form line 54 ok
R7 OLD 1 line(s), stands 1 time(s), form line 64 ok
R8 OLD 1 line(s), stands 1 time(s), form line 71 ok
R9 OLD 1 line(s), stands 1 time(s), form line 74 ok
R10 OLD 1 line(s), stands 1 time(s), form line 92 ok
R11 OLD 1 line(s), stands 1 time(s), form line 94 ok
R12 OLD 1 line(s), stands 1 time(s), form line 100 ok
R13 OLD 1 line(s), stands 1 time(s), form line 103 ok
R14 OLD 1 line(s), stands 1 time(s), form line 106 ok
R15 OLD 1 line(s), stands 1 time(s), form line 108 ok
R16 OLD 1 line(s), stands 1 time(s), form line 119 ok
R17 OLD 1 line(s), stands 1 time(s), form line 123 ok
R18 OLD 1 line(s), stands 1 time(s), form line 127 ok
pairs 18, bad 0
~~~

**R1** — section 0, its last line — NOT BLOCKING
OLD
~~~text
A fact that no longer holds stops the piece.
~~~
NEW
~~~text
A fact that no longer holds stops the piece.

Lead A's merge is cf85993b26586b15e91ab1a8b8c4c597e649f537. At it the five facts hold, two in other words: `isFillComplete` reads the last plan's cover through `isTileWhole`, which adds `tilesEndedShort`; and it is the manager's frame that a reissue keeps.
~~~

**R2** — section 1, Not claimed — NOT BLOCKING
OLD
~~~text
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a resize after a fit; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.
~~~
NEW
~~~text
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a window enlarged after a fit, inside the wait or later (its node is the first of ADV-2026-12-23-13 item 8); a map that has no size when the fit comes; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.
~~~

**R3** — section 2, first line — NOT BLOCKING
OLD
~~~text
**§2 The change.** Two blocks of code and the ADR-028 note.
~~~
NEW
~~~text
**§2 The change.** Two blocks of code, the comments they make untrue, and the ADR-028 note. The comments: `shownViewportBbox?` in `WorkingCanvasHandle` ("Its one product caller"); and in `candidateArmSession.ts` the top comment on the moments at which planning begins, and the one on `pendingViewportChange`, which names one place that sets it.
~~~

**R4** — section 2, the note, a PROPOSAL — NOT BLOCKING
OLD
~~~text
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app, a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view is planned after the session's ordinary wait, and no completeness claim is made until it is. **What does not.** The latch, the protection, the cover and the fit are unchanged. ADR-006 class 1; no wire change; no performance claim.
~~~
NEW
~~~text
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app, a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes that view's place in the session's ordinary wait, unless a later move takes its place in turn. It is planned when the wait ends or, on a first open that has no tile grid yet, when the first look completes. No completeness claim is made before that plan has run. A window enlarged after the fit is not covered. **What does not.** The latch, the protection, the cover and the fit are unchanged. ADR-006 class 1; no wire change; no performance claim.
~~~

**R5** — section 2, the clause table — NOT BLOCKING
OLD
~~~text
| the fitted view is planned after the ordinary wait | the block above |
~~~
NEW
~~~text
| the fitted view takes the replaced view's place in the wait, unless a later move does | the block above; `debounced.call` keeps the last box |
| on a first open with no grid, the look's end plans it | the plan then answers `no-frame` and clears the pending mark, so guards (iv) and (viii) let the look's end plan |
| a window enlarged after the fit is not covered | `lastQueriedRef` is null after a fit, so a resize asks for nothing |
~~~

**R6** — section 2, Named and left — NOT BLOCKING
OLD
~~~text
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.
~~~
NEW
~~~text
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan. A Cancel pressed inside that wait does not stop the waiting plan, so filling starts again after it, as after any pan today: `relinquishFill` leaves the wait alone. The comment at the block says so.
~~~

**R7** — section 4, first lines — BLOCKING
OLD
~~~text
**§4 Tests.** New file `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`, describe "the fit after a move is planned". In P1 to P5 the expectations are soft: row 3 is resident; the last sentence is the complete one; no complete event came while row 3 was missing.
~~~
NEW
~~~text
**§4 Tests.** New file `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`, describe "the fit after a move is planned". In P1 to P5 the expectations are soft: row 3 is resident; every tile of the shown view is whole at rest (`isTileCompleteInCandidateSet` is true for each key of `tilesCoveringBbox` at the box `shownViewportBbox` answers); the last sentence is the complete one; no complete event came while row 3 was missing. Where a test needs events inside the wait, a setup assertion shows that no plan ran between the fit and the last of them.
~~~

**R8** — section 4, P7 — NOT BLOCKING
OLD
~~~text
- **P7**, `fit after a move, P7: a later batch that does not fit the map starts no plan`. The look's batch fits; a move to V is planned; a second look batch comes. Expected: no more calls of `applyTileViewportContext` after a full wait.
~~~
NEW
~~~text
- **P7**, `fit after a move, P7: a later batch that does not fit the map starts no plan`. On a reissue, so that a grid stands: the look's batch fits; a move to V is planned; a second look batch comes. Expected: no more calls of `applyTileViewportContext` after a full wait.
~~~

**R9** — section 4, On the base — BLOCKING
OLD
~~~text
**On the base:** P1 to P5 fail, at row 3 and at "no complete event while row 3 was missing": V alone was planned. U1 fails, the field being absent. P6 and P7 pass.
~~~
NEW
~~~text
**On the base:** P1 to P5 fail, at row 3, at the tiles of the shown view, and at "no complete event while row 3 was missing": V alone was planned. U1 fails, the field being absent. P6 and P7 pass.
~~~

**R10** — section 4, the mutation table — BLOCKING
OLD
~~~text
| M7 | the canvas answers `cameraFitted: true` for every batch | U1, P7 |
~~~
NEW
~~~text
| M7 | the canvas answers `cameraFitted: true` for every batch | U1, P7 |
| M8 | the wait is given `outcome.fitAnchor`, the data's extent, and not the shown box | P1 to P5, at the tiles of the shown view |

"Must fail" means at least these; any other failure is recorded by name.
~~~

**R11** — section 4, the recorded mutations — BLOCKING
OLD
~~~text
Above each new test: `// RECORDED MUTATION (M<n>, this form, section 4): …`, later `// OBSERVED AT <commit> …`. They name M1 for P1, M2 for P2 and P5, M6 for P3, M3 for P4, M4 for P6, M7 for P7 and U1. `verify-mutation` checks names only; it observes nothing.
~~~
NEW
~~~text
Above each new test: `// RECORDED MUTATION (M<n>, this form, section 4): …`, later `// OBSERVED AT <commit> …`. They name M1 and M8 for P1, M2 for P2 and P5, M6 for P3, M3 for P4, M4 for P6, M7 for P7 and U1. `verify-mutation` checks names only; it observes nothing.
~~~

**R12** — section 5, R3 — BLOCKING
OLD
~~~text
- **R3.** M1 to M7.
~~~
NEW
~~~text
- **R3.** M1 to M8.
~~~

**R13** — section 5, R6 — NOT BLOCKING
OLD
~~~text
- **R6, the app, from the real shape.** The tester's file and driver of 2026-12-23 at the head: at least ten drags and four zooms before the first batch. Predicted: each ends with every cell of the shown view drawn and the complete sentence, with no small drag. The report states the shown view at rest in numbers.
~~~
NEW
~~~text
- **R6, the app, from the real shape.** The file and driver of the tester's run of 2026-12-22 (`H.parquet` and `drive.mjs`, with the sha256 its report gives) at the head: at least ten drags and four zooms before the first batch. Predicted: each ends with every cell of the shown view drawn and the complete sentence, with no small drag. The report states the shown view at rest in numbers. For each attempt it also states: whether the moved view was planned or still waiting when the fit came; the requests with an area after the fit; the cells in view, drawn and not drawn; the sentence. Both cases must occur.
~~~

**R14** — section 5, the gates' repeats — BLOCKING
OLD
~~~text
Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4 and M7, and read R6.
~~~
NEW
~~~text
Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4, M7 and M8, and read R6.
~~~

**R15** — section 5, Stops — NOT BLOCKING
OLD
~~~text
**Stops, to the advisor:** R1 fails another set; an existing test fails at the head; P5 cannot be set up through an interactive camera change; a plan asks for more than 160 tiles in the harness; R6 shows the complete sentence with a cell of the shown view not drawn; a second fit or an unbounded run of plans.
~~~
NEW
~~~text
**Stops, to the advisor:** R1 fails another set; an existing test fails at the head; P5 cannot be set up through an interactive camera change; a plan asks for more than 160 tiles in the harness; R6 shows the complete sentence with a cell of the shown view not drawn, ends an attempt in any other way than predicted, or does not reach both cases in the attempts it counts; a second fit or an unbounded run of plans.
~~~

**R16** — section 7, the session — NOT BLOCKING
OLD
~~~text
| `candidateArmSession.ts` | 18 |
~~~
NEW
~~~text
| `candidateArmSession.ts` | 26 |
~~~

**R17** — section 7, the sum — NOT BLOCKING
OLD
~~~text
| **In all, 5 files** | **495** |
~~~
NEW
~~~text
| **In all, 5 files** | **503** |
~~~

**R18** — section 8 — NOT BLOCKING
OLD
~~~text
**§8 Block on sight:** a write of the camera; a change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards; a plan where no fit replaced a move; a changed string; a file of the not-edited list in the diff; a claim of speed.
~~~
NEW
~~~text
**§8 Block on sight:** a write of the camera; a change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards; a plan started by a batch whose fit replaced no planned or waiting view; a changed string; a file of the not-edited list in the diff; a claim of speed.
~~~

## To the advisor

1. The blocking finding: the assertion on the tiles of the shown view, and M8.
2. The words of the ADR-028 note (R4), and whether it takes a Reopen paragraph (topic 8).
3. Item 64's words, only if the repair does not land in the three days.
4. A Cancel pressed inside the wait restarts filling, as after a pan on main today. R6 names it; the piece does not repair it.
5. The map with no size at the fit (open 2): whether it joins the node on the enlarged window.
6. Attempts g04 and g07 of the tester's run (topic 3): a reader of that run's log can settle them. Nothing waits on it.

## To the human

Nothing.

## Files read

- D:/wt-data/fit-fgate-1223/r: form-fit.md, custodians-pairs.md, ruling-13.md, whole.
- D:/wt/read-main-cf85993b/state/consults: the architect's paper and the tester's run report of 2026-12-22, whole.
- D:/wt/read-main-cf85993b/frontends/shell/src, in part unless said:
  - residency: `candidateArmSession.ts` (from `startCandidateArmSession` to its end), `residencyStatus.ts`, `candidateArmSession.lostRows.test.tsx`; names only in the mintWindow, refillKeepsView and session tests.
  - canvas: `WorkingCanvas.tsx`, `WorkingCanvas.wiring.test.tsx`, `tileIngest.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `extent.ts`, `viewportBbox.ts`.
  - streaming: `debounce.ts`, `tileViewportStreamManager.ts`.
  - `App.tsx`, `styles.css`; layout: `StudioLayout.tsx`, `layoutConstants.ts`, `layoutState.ts`.
- `frontends/shell/package.json` (scripts); ADR-028 and ADR-010 (in part); docs/01 principles 7 and 8; the form of row 34's choice 1; the four operator documents by search.

## Departures

- Two outputs were longer than the tool shows or than I needed; I cut and reran, and opened no saved copy.
- One command of mine began with a directory change to the null device, against the brief's "Do not cd". It failed and had no effect; every path used was full.
- I wrote four files in D:/wt-data/fit-fgate-1223/r/w: pairs.mjs, gen.mjs, check.mjs and pairs.md. Nothing changed in any checkout; the read checkout is clean at its commit.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's form gate of the fit piece, as it arrived (27749 bytes, sha256 df773def6651f64eb118951dd8397d412d3f76c55ad639fd7a6d5d8c6f833bcd). The form it read is a draft on no branch; its eighteen pairs were applied to that draft by a script, each OLD found once. They wait for the architect's form gate, for one joined list and for the advisor's ruling.*
