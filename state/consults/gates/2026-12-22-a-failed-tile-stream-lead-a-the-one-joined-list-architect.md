VERDICT: ONE LIST — lead A, a failed tile stream, both form gates joined: pairs 37; blocking 24; new to the reviewer 26; places where the gates differed in substance 9; tests 13; mutations 14; files 8; total 917; stop 980.

Reviewed: form-a.md (the fixed bytes; hash not recomputed) at main 21cc26f3. ADV-2026-12-22-33 is in the list.

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-the-one-joined-list-architect.md

**Every outcome of a test or a mutation is a PREDICTION, by reading. I ran nothing.** "Uniqueness" of the OLD blocks is also by reading; the script check is owed.

# WHERE THE GATES DIFFERED

`cas` is candidateArmSession.ts, `mgr` is tileViewportStreamManager.ts.

1. **F-5.** I said it holds; the reviewer said inexact. The reviewer is right: the latch also tests the plan's vertex total (`!plan.overBudget && !anyPartialInViewNow`).
2. **C3 after a clean end.** Mine was too wide. A tile let go later is asked for again (`mgr` 622-633).
3. **When T fails.** The reviewer is right that it must be after the move to S. Before it, the move itself asks again (`mgr` 625).
4. **A's rows in the default scene.** I had [2], the reviewer none. None works: a clean end without a batch marks the tile resident-empty (`cas` 1052-1070). Reviewer's taken, since it was modelled.
5. **F7's rows.** Both scenes give 16 of 19. The reviewer's holds because the trim does not count a row another tile owns (`tileIngest.ts` 170-178). Reviewer's taken, since it was modelled.
6. **M2, M4, M7.** I read the lists as least lists; the reviewer modelled them in full. Reviewer's taken.
7. **One product file or two.** The reviewer is right, and I agree to the comment: `mgr` 54-55 says the accessor is wired to `isTileCompleteInCandidateSet`, which stops being the whole truth.
8. **§2.4, the standing sentence.** R9 kept it and Y6 cleared it. Settled by ADV-2026-12-22-33 item 1.
9. **Walkthrough L6.** Settled by the same ruling, item 5: corrected elsewhere.

**One numbering for the mutations**

| Now | Was | Mutation |
|---|---|---|
| M9 | both M9 | the loop reads the set alone |
| M10 | both M10 | the failure clears the tile |
| M11 | the reviewer's M11 | asks again by itself |
| M12 | my M11 | Cancel marks every stopped tile |
| M13 | my M12 | the failure branch's flag |
| M14 | my M13 | the first look's flag |

Tests F1 to F13 have no clash.

# THE PAIRS

**J1** — §0.1 (from R1, A1, ADV-33). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 items 2 and 3 (S2; the order).
- ADR-028: clarification 2, Amendment 2(c) and its reopen condition 2, Amendment 3, the note of 2026-09-13.
```
NEW
```
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 item 3 (the order).
- ADV-2026-12-22-26 item 1: the grade is S1. It replaces the S2 of ADV-2026-12-22-09 item 2.
- ADV-2026-12-22-20: the session remembers the failed tile; it is asked for once at each camera change and never by itself; the end-to-end suite is in this piece; nothing of the release branch.
- ADV-2026-12-22-33, which changes points 3 and 6 of ADV-2026-12-22-20: the failure sentence is cleared when a fill starts, in this piece; a Cancel during the new ask does not mark the failed tile partial; this piece appends its own short note to ADR-028, in the advisor's words; the worker does not touch `KNOWN-LIMITATIONS.md` item 31.
- ADR-028: clarification 2, Amendment 2(c) and its reopen condition 2, Amendment 3, the note of 2026-09-13, and the note that lands with the B and C repair.
```

**J2** — §0.2 (from R2, A2). NOT BLOCKING
OLD
```
**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date).
```
NEW
```
**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date). One run of the app (`state/consults/2026-12-22-two-leads-to-a-false-complete-sentence-one-run-of-the-app-tester-report.md`): after the failure, one drag of 8 pixels turned the failure sentence into the complete one, with rows not drawn.
```

**J3** — §0.4, F-5 (from R3). NOT BLOCKING
OLD
```
- **F-5.** The over-budget latch in `applyTileViewportContext` reads only the resident set's own marks.
```
NEW
```
- **F-5.** The over-budget latch in `applyTileViewportContext` reads only the resident set: its vertex total against the cap and, after the B and C repair, its partial marks alone (`isTileCutShort`). It reads nothing of the session's.
```

**J4** — §1, first line (from Y1). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
C1 to C5 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.
```
NEW
```
C1 to C5 and C7 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.
```

**J5** — §1, C1 (from R4). BLOCKING
OLD
```
1. **C1.** After a tile's stream delivered rows and then failed, no later camera change shows the complete sentence for a view that covers it, until a later stream of that tile ends clean. *Falsified by* F1, F2, F8 or F9 showing it.
```
NEW
```
1. **C1.** After a tile's stream delivered rows and then failed, no later camera change shows the complete sentence for a view that covers it, until a later stream of that tile ends clean or a reissue lets every tile go. *Falsified by* F1, F2, F8 or F9 showing it.
```

**J6** — §1, C3 to C6, with C7 (from R5, A3, A4, R6, A5, Y2). BLOCKING. NEW TO THE REVIEWER: C4, C5's Cancel, C7
OLD
```
3. **C3.** It is asked for at most once per camera change, and not again after a clean end. *Falsified by* F3 or F4.
4. **C4.** The rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
5. **C5.** A failure raises no over-budget status. *Falsified by* F6 receiving a `candidate-over-budget` event.
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.
```
NEW
```
3. **C3.** It is asked for at most once per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`, and never without a camera change. After a clean end it is not asked for again while it stays whole on the map. *Falsified by* F3 or F4.
4. **C4.** While the tile stays in view, the rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
5. **C5.** A failure by itself raises no over-budget status, and neither does a Cancel while the failed tile is asked for again. A tile the budget had already cut keeps its own (F7). *Falsified by* F6 or F12 receiving a `candidate-over-budget` event.
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.
7. **C7.** Within the render budget, a standing failure sentence goes when a plan leaves tiles to fetch, whether a tile or the first look had failed. *Falsified by* F1, F3 or F13, at the status line during the fill.
```

**J7** — §2.1, heading (from R7). NOT BLOCKING
OLD
```
**2.1 `frontends/shell/src/residency/candidateArmSession.ts`, the only product file.**
```
NEW
```
**2.1 `frontends/shell/src/residency/candidateArmSession.ts`, the only product file whose code changes.**
```

**J8** — §2.1, the reissue bullet (from A6). BLOCKING. NEW TO THE REVIEWER
OLD
```
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
```
NEW
```
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
- `relinquishFill` (Cancel) calls `markTilePartial` only for a stopped tile whose key is not in the set. The key already keeps such a tile incomplete and asked for again; the mark would tell its failure as the render budget at the next plan. One code line; its comment says why.
```

**J9** — §2.1, last bullet (from R8, Y3). BLOCKING. NEW TO THE REVIEWER: the two flags
OLD
```
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.
```
NEW
```
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.
- `emitResidencyStatus`, the `settled-partial-failure` branch: `standingWithinBudgetComplete` is set to true in place of false. The function's existing send of `candidate-fill-progress` then clears the failure sentence when a plan leaves tiles to fetch.
- The first look's `onTerminal`: after its own send of the failure sentence, before any plan, `firstLookFailureStanding` is set to true, as it is after the other first-look failure. The next plan's existing send clears it.
- The doc comments of both flags, and the comment above the clearing send, name the failure sentence too. Both flags keep their names.
- In `frontends/shell/src/streaming/tileViewportStreamManager.ts`, one comment and no code: the doc comment of `TileResidencyAccessor.isTileResident` says that the accessor is wired to `isTileCompleteInCandidateSet`. It is corrected to name the session's `isTileWhole`, which reads that method and the new set.
```

**J10** — §2.2 (from Y4). BLOCKING. NEW TO THE REVIEWER
OLD
```
**2.2 What the user is told.** No string changes, and no code that builds a line changes. `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.
```
NEW
```
**2.2 What the user is told.** No string changes, and no code that builds a line changes. At rest, `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. It goes when a plan leaves tiles to fetch; nothing takes its place until the fill comes to rest or another status is sent. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.
```

**J11** — §2.3 (from A7). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
**2.3 A tile that always fails** is asked for once at each camera change over it. It uses one of the three stream slots for that time, and the failure sentence returns. A tile that fails before its first batch already behaves so.
```
NEW
```
**2.3 A tile that always fails** is asked for once at each camera change over it, and never by itself. It uses one of the three stream slots for that time, its rows are streamed and decoded again and dropped as duplicates, and the failure sentence returns. A tile that fails before its first batch is already asked for again so.
```

**J12** — §2.4, second to fifth bullets (from R9, Y6, A9). BLOCKING. NEW TO THE REVIEWER
OLD
```
- While the tile is asked for again, the standing sentence still says that filling has finished.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream.
- The good rows the engine drops with the broken one stay missing.
- Cancel still marks stopped tiles partial.
```
NEW
```
- While a failed tile is fetched again, nothing in the status line says that part of the view is still missing. The sentence returns if the tile fails again.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream. Recorded on the node over-budget-sentence-stays-up-through-a-fill.
- The good rows the engine drops with the broken one stay missing.
- Cancel still marks a stopped tile partial when no failure of that tile stands, and the next plan then shows the over-budget sentence, as today.
```

**J13** — §2.5 (from ADV-33 item 4). BLOCKING. NEW TO THE REVIEWER
OLD
```
**2.5 ADR-028.** No text is changed. Amendment 2(c) forbids a completeness claim while a covering failure stands unreplanned. The code read any plan as the end of a failure, though that plan did not ask for the tile. Now it does. Reopen condition 2 names evidence such as the probe's A2; this piece is the answer to it for a failed tile.
```
NEW
```
**2.5 ADR-028.** No accepted text is edited. Amendment 2(c) forbids a completeness claim while a covering failure stands unreplanned. The code read any plan as the end of a failure, though that plan did not ask for the tile. Now it does. Reopen condition 2 names evidence such as the probe's A2; this piece is the answer to it for a failed tile.
- **A short note is owed** (ADV-2026-12-22-33 item 4). It says what this piece changes in what the over-budget latch counts and in when the failure sentence goes.
- Its words are the advisor's. An amendment enters them before the note is written. The note is appended at the end of the ADR in this piece's own pull request.
- Both build gates check it clause by clause against the code. A clause found untrue goes to the advisor before the merge.
```

**J14** — §2.9 (from R10). NOT BLOCKING
OLD
```
**2.9 Not edited.** `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, every existing test, `engine/`, `kernel/src/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.
```
NEW
```
**2.9 Not edited.** `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts`, `App.tsx`, any code line of `tileViewportStreamManager.ts` (one comment only, §2.1), every existing test, `engine/`, `kernel/src/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.
```

**J15** — §3.2, first line (from R11, A10). BLOCKING. NEW TO THE REVIEWER: the folder
OLD
```
**3.2 One file fixture, `broken-last-row.parquet`,** made by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. Points, declared LV95, in this row order:
```
NEW
```
**3.2 One file fixture, `broken-last-row.parquet`,** written to `target/fixtures/manual-walkthrough` by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. `declared_types` is `DeclaredTypes::Json` with `["Point"]`: the writer's default declares Polygon, and the first row would then be refused before any batch. `row_group_rows` stays at its default, so the file has one row group. No attribute column. Points, declared LV95, in this row order:
```

**J16** — §4.1, the default (from R12, A11). BLOCKING. NEW TO THE REVIEWER: the cap's sentence
OLD
```
**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, T sends [2, 3] and then `ProducerFailed`, A has ended clean, the view is S, and a "small move" stays inside T.
```
NEW
```
**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, the set-up is, in this order: the first plan covers A, T and V, and every other tile is drained; A ends clean with no rows; T and V are held in flight; the view moves to S, which lets V go; T sends [2, 3] and then `ProducerFailed`. T fails after the move to S, not before it: before it, the move itself asks for T again and every query count is one higher. A "small move" stays inside T. Query counts are of T from the first plan on. No test but F7 may pass the cap of 19.
```

**J17** — F1 (from Y7). BLOCKING. NEW TO THE REVIEWER
OLD
```
  - Expected: two queries for T; the failure sentence; `isFillComplete` false.
```
NEW
```
  - Expected: two queries for T; the status line shows nothing while T is fetched again; `isFillComplete` false. T fails: the failure sentence.
```

**J18** — F3 (from Y8). BLOCKING. NEW TO THE REVIEWER
OLD
```
  - Three small moves, T failing each time. Expected: four queries in all, none between moves, the failure sentence after each failure.
```
NEW
```
  - Three small moves, T failing each time. Expected: four queries in all, none between moves; the failure sentence after each failure, and nothing in the status line from each move's plan to the next failure.
```

**J19** — F7 (from R13; A12 not taken). BLOCKING
OLD
```
  - T is cut by the cap under its first stream, with the resident total left under nine tenths of the cap. A small move asks again; that stream fails.
  - Expected: a `candidate-over-budget` event before the second stream; after its failure, the over-budget sentence with its settled ending.
```
NEW
```
  - In the first plan's view: V and every other tile end clean with no rows; A sends [2, 5] and ends clean; T sends [2, 3, 4], and the cap cuts it to [2, 3], so the total is 16 vertices of 19, under nine tenths. The view moves to S, which asks for T again; that stream sends [2, 3] and fails.
  - Expected: a `candidate-over-budget` event before the second stream; two queries for T; after its failure, the over-budget sentence with its settled ending.
```

**J20** — F8 (from R14, A13). BLOCKING
OLD
```
  - T fails; the view moves over V only; V completes with [7, 8]. Expected: the complete sentence, and T still resident.
```
NEW
```
  - T fails; the view moves over V only, which asks for V again; V completes with [7] (with [7, 8] the total would be 20 and the cap would let T go). Expected: the complete sentence, and T still resident.
```

**J21** — F9 (from R15). BLOCKING
OLD
```
  - One small move; T's ticket is refused twice with `engine.connections_exhausted`. Expected: the "some areas were not loaded" sentence; `isFillComplete` false.
```
NEW
```
  - One small move; T's ticket is refused twice with `engine.connections_exhausted`. Expected: three asks for T in all, the third being the manager's own retry; the "some areas were not loaded" sentence; `isFillComplete` false.
```

**J22** — F10 (from R16, A14). BLOCKING
OLD
```
  - A sends [2, 5] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails. The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes.
```
NEW
```
  - The first view meets A, T and V. A sends [2] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails (16 vertices; were A to send row 5 too, the cap would cut V's batch and V would not fail). The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes.
```

**J23** — F11, with F12 and F13 (from Y9). BLOCKING. NEW TO THE REVIEWER
OLD
```
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
```
NEW
```
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
- **F12**, "failed tile, F12: a Cancel during the new ask does not turn the failure into the over-budget sentence".
  - T fails; one small move; T's second stream sends [2, 3] and is still running; `relinquishFill` is called, as the app's Cancel does; one more small move. Expected first: three queries for T. T fails: the failure sentence; rows 2 and 3 resident; no `candidate-over-budget` event over the run.
- **F13**, "failed tile, F13: the failure sentence of a first look goes when the next plan starts a fill".
  - The look sends row 1 and then `ProducerFailed`, before any plan. Expected: the failure sentence. The view moves to S. Expected: one query for T, and the status line shows nothing. T sends [2, 3, 4] and completes: the complete sentence.
```

**J24** — §4.2, steps and preconditions (from R17, A16). BLOCKING. NEW TO THE REVIEWER: K
OLD
```
- **Steps:** open the file of §3.2; wait until the render trace is quiet; drag by a small distance that keeps the square in view; wait until quiet again.
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile K with a kind other than `Completed`; the render trace shows at least one batch for that stream; after the drag, the square is still in view.
```
NEW
```
- **Steps:** open the file of §3.2; wait, within a stated bound, for a `candidate-tile-terminal` line of a kind other than `Completed` in the session log, then until the render trace is quiet; drag by a small distance that keeps the square in view; wait, within a stated bound, until the session log holds a second such line for K or the status line is the complete sentence, then until quiet again. If that second wait runs out, (c) fails; it is not VOID.
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile with a kind other than `Completed`, and the render trace shows at least one batch for that same stream; K is the first tile for which both hold, since more than one may fail; after the drag, the square is still in view.
```

**J25** — §4.2 (c) (from R18). NOT BLOCKING
OLD
```
  - (c) after the drag, a second `candidate-tile-terminal` line names K with another stream;
```
NEW
```
  - (c) after the drag, a second `candidate-tile-terminal` line names K with another stream, its detail beginning `engine.wkb: ` again. That detail is made only when the engine reads the row, so this shows that the app's backend asked the engine again (ADV-2026-12-22-26 item 2);
```

**J26** — §4.4, M2 to M9 (from R19, R20, R21, R22, Y10). BLOCKING. NEW TO THE REVIEWER: M12 to M14
OLD
```
| M2 | the accessor reads the canvas alone | F1, F2, F3, F5 |
| M3 | `isFillComplete` reads the canvas alone | F9 |
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6 |
| M5 | a `Completed` terminal does not delete the key | F4 |
| M6 | only `ProducerFailed` adds the key | F2 |
| M7 | every terminal adds the key and none deletes it | F11 |
| M8 | `emitResidencyStatus` tests the failure before the over-budget flag | F7 |
| M9 | `isTileWhole` reads the set alone | F10 |
```
NEW
```
| M2 | the accessor reads the canvas alone | F1, F2, F3, F4, F5, F6, F8, F9, F10, each at its query count or where it needs the second stream |
| M3 | `isFillComplete` reads the canvas alone | F9 |
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6, at its no-over-budget assertion; F1, F2, F3, F4, F8, F9, F10 |
| M5 | a `Completed` terminal does not delete the key | F4 |
| M6 | only `ProducerFailed` adds the key | F2 |
| M7 | every terminal adds the key and none deletes it | F11; F4, F8 |
| M8 | `emitResidencyStatus` tests the failure before the over-budget flag | F7 |
| M9 | `isFillComplete`'s loop reads the set alone and not the canvas; the accessor still calls `isTileWhole` | F10, at the status words |
| M10 | a failure also calls `canvas.clearTile` for the tile | F5, at the rows after the failure; F8, at "T still resident" |
| M11 | a failure plans the shown view again by itself when no tile is tracked | F3, at its query count; F1, F2, F7, F8 |
| M12 | `relinquishFill` marks every stopped tile partial, as on the base | F12 |
| M13 | the `settled-partial-failure` branch of `emitResidencyStatus` sets the flag to false, as on the base | F1, F2, F3, each at "the status line shows nothing" |
| M14 | the first look's own send of the failure sentence does not set `firstLookFailureStanding`, as on the base | F13 |
```

**J27** — §4.4, the comment line (from R23, Y11). BLOCKING. NEW TO THE REVIEWER
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1, F3 and F5; M6 for F2; M5 for F4; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M13 for F1, with M2 in a second comment above it; M6 for F2; M11 for F3; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M12 for F12; M14 for F13. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```

**J28** — §5, the base (new here: the places J8 and J9 now edit). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
**The base.** Main after the merge of the B and C repair, its commit named in the first amendment. If the code there differs from that repair's form in `onTerminal`, `isFillComplete`, `handleViewportChange` or the latch, stop.
```
NEW
```
**The base.** Main after the merge of the B and C repair, its commit named in the first amendment. If the code there differs from that repair's form in either `onTerminal`, `isFillComplete`, `emitResidencyStatus`, `relinquishFill`, `handleViewportChange` or the latch, stop.
```

**J29** — §5, R1 to R3 (from R24, Y12, Y13). BLOCKING. NEW TO THE REVIEWER
OLD
```
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10. F7 and F11 pass.
- **R2, the head.** The new file passes in full.
- **R3, M1 to M9** as §4.4 predicts. After each, the product file matches the head again.
```
NEW
```
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13. F7 and F11 pass.
- **R2, the head.** The new file passes in full.
- **R3, M1 to M14** as §4.4 predicts. After each, the product file matches the head again.
```

**J30** — §5, the repeats (from Y14). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
**The gate repeats** R1, R2, M1, M3 and M4, and reads the reports of E1 and E2.
```
NEW
```
**The gate repeats** R1, R2, M1, M3, M4, M9, M11, M12, M13 and M14, and reads the reports of E1 and E2.
```

**J31** — §5, the timed series (from A22). BLOCKING. NEW TO THE REVIEWER
OLD
```
**A timed series is not owed:** the change is one set read per covering tile per plan and one write per terminal. It adds no work per frame or per row, and it claims no speed.
```
NEW
```
**A timed series is not owed:** the change claims no speed. Its own code is one set read each time a tile's completeness is read, one write per terminal and one read per tile a Cancel stops, and none per frame. Its effect costs more: each new ask of a failed tile streams and decodes that tile's rows again, at most as §7's bound allows. If a cost is ever suspected, the count of tile queries per camera change would show it.
```

**J32** — §7, the bound (from R25, A23). BLOCKING
OLD
```
- **Declared bound:** at most one ask per tile per camera change. The set holds at most one key per tile that failed since the last reissue.
```
NEW
```
- **Declared bound:** at most one ask per tile per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`. The set holds at most one key per tile that failed since the last reissue.
```

**J33** — §7, two sizes (from Y15). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
| `frontends/shell/src/residency/candidateArmSession.ts` | 60 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 450 |
```
NEW
```
| `frontends/shell/src/residency/candidateArmSession.ts` | 74 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 530 |
```

**J34** — §7, last rows (from R26, Y16, ADV-33). BLOCKING. NEW TO THE REVIEWER: the ADR's row
OLD
```
| `frontends/shell/package.json` | 1 |
| **In all, 6 files** | **795** |
```
NEW
```
| `frontends/shell/package.json` | 1 |
| `frontends/shell/src/streaming/tileViewportStreamManager.ts`, one comment | 8 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, the appended note of §2.5 | 20 |
| **In all, 8 files** | **917** |
```

**J35** — §7, last bullets (from R27, A26, Y17, ADV-33 item 7). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
- A `KNOWN-LIMITATIONS.md` change, if ruled, is added by an amendment before its line is written.
- An overrun is recorded as class 8, with this section not edited. Past 900, stop.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: the worker does not touch item 31, whose words are the human's. The advisor drafts its change for the human, and the merge waits for their word (ADV-2026-12-22-33 item 7). What this piece makes true can stand as an item of its own, in the advisor's words; an item for this fault goes, if one is on main by then. An amendment adds the file, its size and the words before a line of it is written.
- An overrun is recorded as class 8, with this section not edited. Past 980, stop.
```

**J36** — §8, items 1 and 2 (from R28, A27). BLOCKING. NEW TO THE REVIEWER: item 2
OLD
```
1. A file outside §7's table, or any line of `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileViewportStreamManager.ts` or `residencyStatus.ts`, is in the diff.
2. A failure sets a mark of the resident set, or reaches `setOverBudget`.
```
NEW
```
1. A file outside §7's table, any line of `WorkingCanvas.tsx`, `tileResidentSet.ts` or `residencyStatus.ts`, or any code line of `tileViewportStreamManager.ts`, is in the diff.
2. A failure sets a mark of the resident set, or reaches `setOverBudget`; or a Cancel marks partial a tile whose key the new set holds.
```

**J37** — §9, both build gates (from Y5, ADV-33 item 4). NOT BLOCKING. NEW TO THE REVIEWER
OLD
```
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed.
```
NEW
```
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed; by the two flag lines of §2.1 only the failure sentence goes at another moment than before; each clause of ADR-028's note is true of the code.
```

No pair changes text the app shows.

# THE NOTE FOR ADR-028

proposed, the advisor's words
```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, case A2) showed the complete sentence over a view in which a tile's stream had delivered rows and then failed: the next plan did not ask for the tile again. The piece `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan` is the answer.

**Completeness.** A tile whose stream failed is incomplete, and is asked for again as any incomplete tile is, until a later stream of it ends clean or a reissue lets every tile go. The session keeps this beside the resident set. It is not a partial mark, and a failure by itself does not reach the over-budget latch.

**The latch.** The note on a row lost with its owner says that the latch counts tiles trimmed at the budget or stopped before their end. From this note on, a tile the user stopped while a failure of it stood is not counted for that stop. A partial mark it already carried stays, and is counted.

**The failed-load sentence.** Within the render budget, the sentence for a part of the view that failed to load is cleared when a plan leaves tiles to fetch, as the complete and "not loaded" sentences are, so it does not outlive its premise (Amendment 2(c)). Nothing takes its place until the fill comes to rest or another status is sent.

**Consequences.** ADR-006 class 1; no wire change; no performance claim. A tile that always fails is asked for at each camera change over it. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view with a covering tile whose stream failed and has not since ended clean, or the over-budget sentence raised by a failure or by stopping such a tile alone, reopens this as a defect.
```

| Clause | Code |
|---|---|
| not asked again | the probe's A2 lines: queries 1 to 1, then the complete sentence |
| incomplete until clean or reissue | §2.1's set, `isTileWhole`, `reissueUnrestricted` |
| failure does not reach the latch | `cas` 1081 writes a session record only; §8 item 2 |
| the stop is not counted; an older mark is | J8 skips the call; it clears no mark |
| the sentence goes | `cas` 873-877 by the first flag, 1618-1621 by the second |
| nothing takes its place | the `candidate-fill-progress` event reduces to no status |

I cannot compute its size or hash. The custodian does, once the words are ruled.

# KNOWN-LIMITATIONS ITEM 31: WHOSE WORDS

**All its visible words are the human's.** The worker does not touch it.

| Sentences | Record |
|---|---|
| The bold line to "the stream ends at that row", and the last sentence ("This replaces …") | its comment opens "The human's wording, approved in" the undeclared-behaviours form, Amendment 2; that amendment says of the rows "stands as the head wrote it, its DRAFT mark removed" |
| "A row whose geometry is null stops …" and "A stream for an area of the map …" | the same amendment, C-2: the human's yes to the reviewer's words |
| "The row number in that refusal …" | the same form, row R-31 |
| The sentence on mixed kinds | once draft wording (the lines form, §10); covered since by the next line |
| The whole visible text | ADV-2026-12-21-08 item 4: "Item 31's visible words are the human's and do not change."; the G-VI form says the same |

By search, `governance/DECISIONS-PENDING.md` does not name item 31. My first report called later parts the advisor's or placeholders. That is true of the messages the item describes, not of the item's words.

**For the advisor's draft to the human,** after "the stream ends at that row.":
```
proposed, the advisor's words
What that stream had not yet delivered for its area of the map is not drawn, and that can include rows before the one it stopped at. The status line then says that part of this view failed to load.
```

**As an item of its own, meanwhile:**
```
proposed, the advisor's words
**When a row that cannot be read stops the loading of an area of the map, rows that come before it can be missing from the map too.**
    Item 31 says which rows stop a stream. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest with that area in view, within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. The status line is empty while it loads, and the sentence comes back when the same row stops it again.
```
- **Clause check:** `produce` in `engine/src/stream.rs` returns at `binary_value(…)?` or `push_wkb(…)?` with the collected rows unsent. The sentence is `SETTLED_PARTIAL_FAILURE_TEXT`. Asking again is F-4 with the new set. The empty line is J9.
- **For its comment, not the text:** a full tile queue can put the ask off.
- **New and true before this piece:** the first four sentences. The last two are true only with it.

# THE FORM'S NUMBERS

- Tests 13 (F1 to F13); predicted red on the base 11 (all but F7 and F11). Mutations 14.
- Files 8: session 74, test file 530, suite 190, fixture generator 80, e2e README 14, package.json 1, manager comment 8, ADR-028 20. Total 917, stop 980. A KNOWN-LIMITATIONS item comes on top, by amendment.

# FOR THE REVIEWER, NARROWLY

1. J8 with F12 and M12: the Cancel.
2. J9, J10, J17, J18, F13, M13 and M14: the two flags. Does M11's list still hold with them?
3. J6's C4, C5 and C7; J12; J31.
4. J13 and the note, clause by clause.
5. J24's K, and J27's two comments above F1 (both within 500 characters of its name?).

# TO THE ADVISOR

1. **The note's words:** rule them, or change them. Default: as proposed.
2. **Does the merge still wait for the human's word on item 31 if the item of its own lands with the piece?** ADV-2026-12-22-33 item 7 can be read both ways; J35 says it waits.
3. **Walkthrough L5:** the B and C form has the custodian correct its clause on silence during a fill. After this piece the failure sentence is a third exception. Default: name it in that same correction.

# FILES READ

- D:/wt-data/leada-fgate-1222/a/, whole: form-a.md, gate-reviewer.md, gate-architect-part1.md, gate-architect-part2.md, adv-31.md, adv-33.md, form-bc-final.md; adv-20.md by search (whole earlier); adv-26.md earlier.
- D:/wt/read-main-21cc26f3/, in part or by search:
  - frontends/shell/src/residency/: candidateArmSession.ts, residencyStatus.ts
  - frontends/shell/src/streaming/tileViewportStreamManager.ts; frontends/shell/src/canvas/: tileIngest.ts, WorkingCanvas.tsx
  - engine/src/: stream.rs, fixture.rs; scripts/plan/verify-mutation.mjs
  - docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md from Amendment 2 to its end
  - KNOWN-LIMITATIONS.md items 31, 88, 90, 105; frontends/shell/MANUAL-WALKTHROUGH.md and e2e/README.md by search
  - governance/: DECISIONS-PENDING.md and PLAN.yaml by search; the undeclared-behaviours form; the MULTIPOLYGON, POINTS, LINES and G-VI forms by search
  - state/directives/ by search; the item 31 gate report of 2026-11-06; the leads' probe report, case A2

# DEPARTURES

- No shell and no clock: hashes, sizes, uniqueness of the OLD blocks, the 50 minutes and the 30,000 characters are not measured.
- My context was cut once before this task; I read every input of the list again whole, except adv-20.md and adv-26.md.
- Walkthrough L5's text came back too long to show; what I say of it rests on the B and C form.
- One search named an engine path that has moved, and returned an error.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's one joined list for lead A, ordered by ADV-2026-12-22-33 item 6, as it arrived, its lines without the two-space indent the message frame adds (38782 bytes, sha256 46f8fea6211b30d16d15be6204ecd596f86c75fdd268d90aea043fd6652abb96). The custodian checked by script that each of the thirty-seven old blocks stands once in the form text both gates read (19703 bytes, sha256 2f1f68c076df9c214a8e82cbfa38a9cfe572e4d9e09f0ae47a5c0d66e161378d), that no two pairs name one line, and applied them: 28168 bytes, sha256 485cf07a3199da47d7b14bd5db3ab704a29ca067eded9b4afcf21767c67d4fcc. The note it proposes for ADR-028 is 2241 bytes, sha256 875462dea6d86fcb76d908184e8cd9738ce2fc8be5838df7b8aae40459e0d3ef; its words are the advisor's to rule.*
