# frontends/shell: a tile whose stream failed part-way is asked for again and does not read complete (a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan) — full form, all four gates

*File: `governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`. PLAN node: `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan`.*
*Drafted by the architect, by reading only, at main 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b, on the code as the B and C repair's draft form leaves it. Nothing was run by the drafter; every outcome of a test named here is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates. The piece changes when the map tells the user that a view is complete.*
*Every sentence about a ruling is a paraphrase. Text marked verbatim is copied from the file named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 item 3 (the order).
- ADV-2026-12-22-26 item 1: the grade is S1. It replaces the S2 of ADV-2026-12-22-09 item 2.
- ADV-2026-12-22-20: the session remembers the failed tile; it is asked for once at each camera change and never by itself; the end-to-end suite is in this piece; nothing of the release branch.
- ADV-2026-12-22-33, which changes points 3 and 6 of ADV-2026-12-22-20: the failure sentence is cleared when a fill starts, in this piece; a Cancel during the new ask does not mark the failed tile partial; this piece appends its own short note to ADR-028, in the advisor's words; the worker does not touch `KNOWN-LIMITATIONS.md` item 31.
- ADR-028: clarification 2, Amendment 2(c) and its reopen condition 2, Amendment 3, the note of 2026-09-13, and the note that lands with the B and C repair.
- docs/01 principles 7 and 8; ADR-006 class 1; ADR-010 rules 5 and 7.

**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date). One run of the app (`state/consults/2026-12-22-two-leads-to-a-false-complete-sentence-one-run-of-the-app-tester-report.md`): after the failure, one drag of 8 pixels turned the failure sentence into the complete one, with rows not drawn.

**0.3 Known to the drafter before writing.** A2 fails on main: one query, the complete sentence, a row absent. A3 is honest.

**0.4 Facts to confirm at the base, by symbol.**
- **F-1.** The session's manager `onTerminal` writes `failedCoveringTerminals` for every terminal that is not `Completed`. A stream the session cancelled itself never reaches it.
- **F-2.** `handleViewportChange` clears that record after `manager.onCameraChange` returns "planned".
- **F-3.** `isTileCompleteInCandidateSet` has two product readers, both in `candidateArmSession.ts`: `isFillComplete` and the `residency.isTileResident` accessor.
- **F-4.** `onCameraChange` asks for a covering tile that is not tracked and for which that accessor is false.
- **F-5.** The over-budget latch in `applyTileViewportContext` reads only the resident set: its vertex total against the cap and, after the B and C repair, its partial marks alone (`isTileCutShort`). It reads nothing of the session's.
- **F-6.** `addBatch` drops a row its own tile already owns.
- **F-7.** `onTileDropped` records no failure.

**0.5 Hypotheses.**
- **H-1.** A row that cannot be read, after a first batch, reaches the page as `ProducerFailed` with a detail beginning `engine.wkb: `. Settled by §4.2.
- **H-2.** No existing test asserts that a failed tile with rows is not asked for again. Settled by R4.

**0.6 Not read by the drafter.** `release/v0.2`; whether the engine sends a tile's rows in file order.

## §1 Claims

C1 to C5 and C7 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.

1. **C1.** After a tile's stream delivered rows and then failed, no later camera change shows the complete sentence for a view that covers it, until a later stream of that tile ends clean or a reissue lets every tile go. *Falsified by* F1, F2, F8 or F9 showing it.
2. **C2.** Such a tile is asked for again at the next camera change that covers it, unless the over-budget flag or the queue's limit holds it back. *Falsified by* the query count of F1, F2 or F8.
3. **C3.** It is asked for at most once per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`, and never without a camera change. After a clean end it is not asked for again while it stays whole on the map. *Falsified by* F3 or F4.
4. **C4.** While the tile stays in view, the rows it holds stay on the map through the next ask and a second failure. *Falsified by* F5. A row it delivered that another tile holds goes when that tile is let go, as the B and C repair has it.
5. **C5.** A failure by itself raises no over-budget status, and neither does a Cancel's stop of the failed tile's new stream. A tile the budget had already cut keeps its own (F7), and so does another tile the same Cancel stops with no failure standing (§2.4). *Falsified by* F6 or F12 receiving a `candidate-over-budget` event.
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.
7. **C7.** Within the render budget, a standing failure sentence goes when a plan leaves tiles to fetch, whether a tile or the first look had failed. *Falsified by* F1, F3 or F13, at the status line during the fill.

**May not be claimed:** how often a stream fails; any speed; that a broken row is ever read; that the user is told which row is broken; anything about leads B and C, row 34 or `release/v0.2`; macOS or Linux; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/residency/candidateArmSession.ts`, the only product file whose code changes.**
- New local `tilesEndedShort: Set<string>`, beside `failedCoveringTerminals`: tiles whose latest stream to end did not end `Completed`.
- The manager's `onTerminal`: on `Completed` the key is deleted; on any other terminal it is added, beside the existing record.
- New local function `isTileWhole(tileKey)`: true when `canvas.isTileCompleteInCandidateSet(tileKey)` is true and the key is not in the set; false with no canvas.
- `isFillComplete`'s loop and the `residency.isTileResident` accessor both call `isTileWhole` in place of the canvas.
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
- `relinquishFill` (Cancel) calls `markTilePartial` only for a stopped tile whose key is not in the set. The key already keeps such a tile incomplete and asked for again; the mark would tell its failure as the render budget at the next plan. One code line; its comment says why.
- `failedCoveringTerminals` keeps its writes, its clears and its readers. Its doc comment gains one sentence naming the new set and why a plan does not clear it.
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.
- `emitResidencyStatus`, the `settled-partial-failure` branch: `standingWithinBudgetComplete` is set to true in place of false. The function's existing send of `candidate-fill-progress` then clears the failure sentence when a plan leaves tiles to fetch.
- The first look's `onTerminal`: after its own send of the failure sentence, before any plan, `firstLookFailureStanding` is set to true, as it is after the other first-look failure. The next plan's existing send clears it.
- The doc comments of both flags, and the comment above the clearing send, name the failure sentence too. Both flags keep their names.
- In `frontends/shell/src/streaming/tileViewportStreamManager.ts`, one comment and no code: the doc comment of `TileResidencyAccessor.isTileResident` says that the accessor is wired to `isTileCompleteInCandidateSet`. It is corrected to name the session's `isTileWhole`, which reads that method and the new set.

**2.2 What the user is told.** No string changes, and no code that builds a line changes. At rest, `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. It goes when a plan leaves tiles to fetch; nothing takes its place until the fill comes to rest or another status is sent. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.

**2.3 A tile that always fails** is asked for once at each camera change over it, and never by itself. It uses one of the three stream slots for that time, its rows are streamed and decoded again and dropped as duplicates, and the failure sentence returns. A tile that fails before its first batch is already asked for again so.

**2.4 Left undone.**
- A lost connection and a lasting refusal are not told apart.
- While a failed tile is fetched again, nothing in the status line says that part of the view is still missing. The sentence returns if the tile fails again.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream. Recorded on the node over-budget-sentence-stays-up-through-a-fill.
- The good rows the engine drops with the broken one stay missing.
- Cancel still marks a stopped tile partial when it had delivered and no failure of it stands, and the next plan over it then shows the over-budget sentence, as today.

**2.5 ADR-028.** No accepted text is edited. Amendment 2(c) forbids a completeness claim while a covering failure stands unreplanned. The code read any plan as the end of a failure, though that plan did not ask for the tile. Now it does. Reopen condition 2 names evidence such as the probe's A2; this piece is the answer to it for a failed tile.
- **A short note is owed** (ADV-2026-12-22-33 item 4). It says what this piece changes in what the over-budget latch counts and in when the failure sentence goes.
- Its words are the advisor's. An amendment enters them before the note is written. The note is appended at the end of the ADR in this piece's own pull request.
- Both build gates check it clause by clause against the code. A clause found untrue goes to the advisor before the merge.

**2.6 Constitution.** Shell only (docs/02). No control-plane, data-plane or MCP surface changes. ADR-006 class 1, no undo. No new constant. No docs/08 claim. No OS-dependent code.

**2.7 The human's three rules of 2026-12-17** (each verbatim from the filed message, item 5).
- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation or button is touched.
- "Scrolling never changes a control that is not open." Kept: no control or scrolling is touched.
- "Opening a tool never moves the map." Kept: the camera is read and never written.

**2.8 Posture.**
- (a) docs/09: this piece changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): this piece changes nothing. Each new ask is an ordinary ticket under the existing limits.
- (c) The page's calls, its commands and `capabilities/`: this piece changes nothing. The same `viewport_query` and `data_plane_attach` are called; they can be called more often.
- (d) Rust: one ignored fixture generator in the kernel's test file; no product Rust.

**2.9 Not edited.** `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `residencyStatus.ts`, `App.tsx`, any code line of `tileViewportStreamManager.ts` (one comment only, §2.1), every existing test, `engine/`, `kernel/src/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.

## §3 Fixtures

**3.1 The scene in the test process.** The harness and rows of `candidateArmSession.lostRows.test.tsx`: its mocks, its cap of 19, its tiles A (`7:7`), T (`7:8`) and V (`7:9`), its views S (inside T) and S2 (T and V, not A). Rows are 4 vertices each: row 1 is the look's; row 2 lies across A and T; rows 3 and 4 are in T only; rows 7 and 8 in V only. A failure is a terminal given to the tile's sink. If a shared helper would need an edit to that file, the new file repeats it.

**3.2 One file fixture, `broken-last-row.parquet`,** written to `target/fixtures/manual-walkthrough` by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. `declared_types` is `DeclaredTypes::Json` with `["Point"]`: the writer's default declares Polygon, and the first row would then be refused before any batch. `row_group_rows` stays at its default, so the file has one row group. No attribute column. Points, declared LV95, in this row order:
- 10,000 spread evenly over a box of 10 km by 10 km. The look reads these and no more;
- 40,000 inside one square of 20 m near the middle of that box;
- last, one row whose WKB is a point cut short, its box 1 m wide at the centre of the square.

Why it reaches the fault: whatever tile edges cross the square, the tile that holds the broken row holds at least about 10,000 good rows before it, more than one first batch (`FIRST_TARGET_BATCH_BYTES`). The generator asserts the counts and that only the last row is broken. The count per tile and the row order are predictions; the suite's precondition decides.

## §4 Tests

**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, the set-up is, in this order: the first plan covers A, T and V, and every other tile is drained; A ends clean with no rows; T and V are held in flight; the view moves to S, which lets V go; T sends [2, 3] and then `ProducerFailed`. T fails after the move to S, not before it: before it, the move itself asks for T again and every query count is one higher. A "small move" stays inside T. Query counts are of T from the first plan on. No test but F7 may pass the cap of 19.

- **F1**, "failed tile, F1: after a small move the tile is asked for again and the view does not read complete".
  - Expected: two queries for T; the status line shows nothing while T is fetched again; `isFillComplete` false. T fails: the failure sentence.
- **F2**, "failed tile, F2: a lost connection after rows is treated the same way".
  - As F1 with `TransportFailed`.
- **F3**, "failed tile, F3: a tile that fails every time is asked for once per camera change and the failure sentence returns".
  - Three small moves, T failing each time. Expected: four queries in all, none between moves; the failure sentence after each failure, and nothing in the status line from each move's plan to the next failure.
- **F4**, "failed tile, F4: a clean end makes the view complete with every row there, and the tile is not asked for again".
  - One small move; T sends [2, 3, 4] and completes. Expected: the complete sentence; ids 1, 2, 3, 4. Two more small moves: still two queries.
- **F5**, "failed tile, F5: the rows it delivered stay on the map through the next ask and a second failure".
  - Expected: two queries; rows 2 and 3 resident after the failure, after the move and after the second failure.
- **F6**, "failed tile, F6: a failure raises no over-budget status".
  - As F3 with one move. Expected first: two queries. Then: no `candidate-over-budget` event over the run.
- **F7**, "failed tile, F7: a tile the budget had cut, whose next stream fails, shows the over-budget sentence".
  - In the first plan's view: V and every other tile end clean with no rows; A sends [2, 5] and ends clean; T sends [2, 3, 4], and the cap cuts it to [2, 3], so the total is 16 vertices of 19, under nine tenths. The view moves to S, which asks for T again; that stream sends [2, 3] and fails.
  - Expected: a `candidate-over-budget` event before the second stream; two queries for T; after its failure, the over-budget sentence with its settled ending.
- **F8**, "failed tile, F8: a tile that failed, left the view and came back is asked for again".
  - T fails; the view moves over V only, which asks for V again; V completes with [7] (with [7, 8] the total would be 20 and the cap would let T go). Expected: the complete sentence, and T still resident.
  - The view returns to S. Expected: two queries for T. T fails: the failure sentence.
- **F9**, "failed tile, F9: when the new ask is refused before a stream starts, the view does not read complete".
  - One small move; T's ticket is refused twice with `engine.connections_exhausted`. Expected: three asks for T in all, the third being the manager's own retry; the "some areas were not loaded" sentence; `isFillComplete` false.
- **F10**, "failed tile, F10: a clean end after a failure does not hide another tile's lost row".
  - The first view meets A, T and V. A sends [2] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails (16 vertices; were A to send row 5 too, the cap would cut V's batch and V would not fail). The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes.
  - Expected: two queries for V; the "some areas were not loaded" sentence.
- **F11**, the control, "failed tile, F11: a tile that ended clean is not asked for again".
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
- **F12**, "failed tile, F12: a Cancel during the new ask does not turn the failure into the over-budget sentence".
  - T fails; one small move; T's second stream sends [2, 3] and is still running; `relinquishFill` is called, as the app's Cancel does; one more small move. Expected first: three queries for T. T fails: the failure sentence; rows 2 and 3 resident; no `candidate-over-budget` event over the run.
- **F13**, "failed tile, F13: the failure sentence of a first look goes when the next plan starts a fill".
  - The look sends row 1 and then `ProducerFailed`, before any plan. Expected: the failure sentence. The view moves to S. Expected: one query for T, and the status line shows nothing. T sends [2, 3, 4] and completes: the complete sentence.

**4.2 New suite `frontends/shell/e2e/broken-row.mjs`** (`npm run e2e:broken-row`), its own launch through `lib.mjs` and `openPath`, in the shape of `colour-refill.mjs`.
- **Steps:** open the file of §3.2; wait, within a stated bound, for a `candidate-tile-terminal` line of a kind other than `Completed` in the session log, then until the render trace is quiet; drag by a small distance that keeps the square in view; wait, within a stated bound, until the session log holds such a line for K written after the drag, or the status line is the complete sentence, then until quiet again. If that second wait runs out, (c) fails; it is not VOID.
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile with a kind other than `Completed`, and the render trace shows at least one batch for that same stream; K is the first tile for which both hold, since more than one may fail; after the drag, the square is still in view.
- **Asserts:**
  - (a) that line's kind is `ProducerFailed` and its detail begins `engine.wkb: `;
  - (b) before the drag, the status line is the failure sentence;
  - (c) after the drag, a second `candidate-tile-terminal` line names K with another stream, its detail beginning `engine.wkb: ` again. That detail is made only when the engine reads the row, so this shows that the app's backend asked the engine again (ADV-2026-12-22-26 item 2);
  - (d) at no reading after the drag, polled until quiet, is the status line the complete sentence, and at quiet it is the failure sentence;
  - (e) the file's sha256 is the same before and after.
- **Not proved:** any timing, any other file, macOS or Linux.

This is the end-to-end proof from the real shape: the engine's own refusal through the kernel and the data plane to the page.

**4.3 Existing tests.** None changes. Read for this form and predicted green: the B1 test of a tile that fails with no batch and is asked for again, the failed-terminal test beside it, and the stream-refusal tests SR-B3 and SR-A-apply-failed.

**4.4 Mutations.** Each is applied alone, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals` | F8, F9; F12 |
| M2 | the accessor reads the canvas alone | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, each at its query count or where it needs the second stream |
| M3 | `isFillComplete` reads the canvas alone | F9 |
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6, at its no-over-budget assertion; F1, F2, F3, F4, F8, F9, F10, F12 |
| M5 | a `Completed` terminal does not delete the key | F4 |
| M6 | only `ProducerFailed` adds the key | F2 |
| M7 | every terminal adds the key and none deletes it | F11; F4, F8, F13 |
| M8 | `emitResidencyStatus` tests the failure before the over-budget flag | F7 |
| M9 | `isFillComplete`'s loop reads the set alone and not the canvas; the accessor still calls `isTileWhole` | F10, at the status words |
| M10 | a failure also calls `canvas.clearTile` for the tile | F5, at the rows after the failure; F8, at "T still resident"; F12 |
| M11 | a failure plans the shown view again by itself when no tile is tracked | F3, at its query count; F1, F2, F7, F8, F12 |
| M12 | `relinquishFill` marks every stopped tile partial, as on the base | F12 |
| M13 | the `settled-partial-failure` branch of `emitResidencyStatus` sets the flag to false, as on the base | F1, F2, F3, each at "the status line shows nothing" |
| M14 | the first look's own send of the failure sentence does not set `firstLookFailureStanding`, as on the base | F13 |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M13 for F1, with M2 in a second comment above it, the two `RECORDED` lines next to the test and their `OBSERVED` lines above them, so that both `RECORDED` lines stay within the 500; M6 for F2; M11 for F3; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M12 for F12; M14 for F13. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**The base.** Main after the merge of the B and C repair, its commit named in the first amendment. If the code there differs from that repair's form in either `onTerminal`, `isFillComplete`, `emitResidencyStatus`, `relinquishFill`, `handleViewportChange` or the latch, stop.

**Before the commit, by the worker**
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13. F7 and F11 pass.
- **R2, the head.** The new file passes in full.
- **R3, M1 to M14** as §4.4 predicts. After each, the product file matches the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.
- **R6, the fixture.** The generator runs once; its counts, bytes and sha256 are printed and recorded.

**After the commit, one at a time**
- **E1.** The suite of §4.2 at the head. Predicted: all pass.
- **E2.** The same suite with the product file at the base. Predicted: (a), (b) and (e) pass, (c) and (d) fail.
- **E3.** `npm run e2e:regression` and `npm run e2e:selection`, for their pass or fail.

**How each run is made:** in the project's machine hold, start and end by `date -u`, the exit code recorded, a bound on time and log size, the app's logs under the run's folder.

**The gate repeats** R1, R2, M1, M3, M4, M9, M11, M12, M13 and M14, and reads the reports of E1 and E2.

**Stops that go to the advisor**
- R1 fails any other set, or an existing test fails at the head.
- E1 or E2 is VOID for want of a batch before the failure: the fixture does not reach the fault.
- (a) gives another kind or code, or no failure at all.
- A sentence is shown when it is untrue and was not shown there before.

**A timed series is not owed:** the change claims no speed. Its own code is one set read each time a tile's completeness is read, one write per terminal and one read per tile a Cancel stops, and none per frame. Its effect costs more: each new ask of a failed tile streams and decodes that tile's rows again, at most as §7's bound allows. If a cost is ever suspected, the count of tile queries per camera change would show it.

## §6 Instruments

Assertions; the session log and the render trace, both existing. No measurement and no new trace line.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: cap 19; 10,000 and 40,000 rows; a square of 20 m.
- **Declared bound:** at most one ask per tile per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`. The set holds at most one key per tile that failed since the last reissue.
- **Size**, insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 74 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 530 |
| `frontends/shell/e2e/broken-row.mjs` | 190 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 80 |
| `frontends/shell/e2e/README.md` | 14 |
| `frontends/shell/package.json` | 1 |
| `frontends/shell/src/streaming/tileViewportStreamManager.ts`, one comment | 8 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, the appended note of §2.5 | 20 |
| **In all, 8 files** | **917** |

- `KNOWN-LIMITATIONS.md`: the worker does not touch item 31, whose words are the human's. No sentence of it becomes untrue with this piece. What this piece makes true lands as an item of its own, in the advisor's words, and the merge then does not wait for the human (ADV-2026-12-22-37 item 4, which settles ADV-2026-12-22-33 item 7). The two sentences proposed for item 31 are kept on the plan's node for a later batch and are not asked now. An item for this fault goes, if one is on main by then. An amendment adds the file, its size and the words before a line of it is written.
- An overrun is recorded as class 8, with this section not edited. Past 980, stop.

## §8 Block on sight

1. A file outside §7's table, any line of `WorkingCanvas.tsx`, `tileResidentSet.ts` or `residencyStatus.ts`, or any code line of `tileViewportStreamManager.ts`, is in the diff.
2. A failure sets a mark of the resident set, or reaches `setOverBudget`; or a Cancel marks partial a tile whose key the new set holds.
3. The new set is cleared by a plan, or by anything but that tile's clean end or a reissue.
4. One of the two readers still asks the canvas directly.
5. A word of a string, or code that builds a shown line, changes.
6. A retry starts without a camera change.
7. A failed tile's drawn rows are let go because it failed.
8. An existing test is changed or removed, or any `skip`, `todo` or `fails` is added.
9. The new test file calls `ingestTileBatch` or `TileResidentSet` itself, or replaces more than §3.1's mocks.
10. A VOID run is recorded as a pass, a claim goes beyond §1, or a `verify-mutation` run is called an observation.

## §9 Gates

Four: two on this form, two on the build.
- **Architect, form and build:** docs/01 principles 7 and 8, ADR-006, ADR-010 rules 5 and 7, ADR-028 with §2.5, and §8 item by item.
- **Reviewer, form and build:** the full diff and each test; the repeats of §5; the fixture's row order; the four posture lines; the three rules.
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed; by the two flag lines of §2.1 only the failure sentence goes at another moment than before; each clause of ADR-028's note is true of the code.
- **Operator:** no walkthrough row. The suite shows it on the real app.

**Beneath the branch:** the merged B and C repair. Nothing else.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-22 (words and one file, written before any code)

- **What it enters.** ADV-2026-12-22-37 (`state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-37-lead-a-the-one-ruling-the-note-for-adr-028-the-limitations-item-item-31-not-touched.md`) gives the two texts that §2.5 and §7 leave to an amendment. The worker takes each from the ruling by a script, never typed.
- **The note for ADR-028** is the fence of the ruling's item 2: 2305 bytes, sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08. It is appended at the end of the ADR, after the note of the repair of leads B and C.
- **The limitation's own item** is the fence of the ruling's item 3: 766 bytes, sha256 dddac56e4f37f9b53893ec690f4e5aec44fd5743110f4c059522b10ddea14642. It stands at the end of the list "On main since v0.1.0" of `KNOWN-LIMITATIONS.md`, at the next number free when the branch last takes main in. Its comment names this form and the ruling, and says that a full tile queue can put the new ask off.
- **One file more in §7's table:** `KNOWN-LIMITATIONS.md`, at most 14 lines. In all, 9 files, at most 931 lines. The stop at 980 stands. §8 item 1 reads the table with this file in it.
- **What does not change.** Item 31 is not touched. No claim, no rule, no string, no test, no mutation. No gate reads this again (item 1 of the ruling); both build gates check each clause of both texts against the code.

### Amendment 2, 2026-12-23 (the closing amendment, written after the results were seen)

- **The size** is within §7 with Amendment 1: 854 lines added and removed, in nine files, against main at b47de7625, where 931 are allowed. No file is over its own ceiling, and class 8 is not needed.
- **R5 differs from its prediction.** `verify-mutation` exits 1 at the head and not 0. Its one miss is `generate_the_broken_last_row_fixture`, an ignored generator that asserts nothing about the product. The tests of the new file are all found.
- **Two mutations differ from §4.4's words.** Under M10, F5 and F8 fail at a set-up assertion, and under M11 F3 does. M10 turns F1, F2, F3, F4, F6, F9 and F10 red too, and M11 turns F4, F5, F6 and F9. Every test §4.4 names is red. The comments beside F5 and F3 hold the set-up messages.
- **E1.** Its attempts that did not count, one VOID and one refused before any check, are in the worker's report (`state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-worker-report.md`). The suite takes the first failed terminal and ends VOID where that stream had no batch, which is narrower than §4.2; by the architect's reading that can void a run and cannot pass one falsely. An app already on the debug port ends the run in exit 1, and in exit 2 only when one of the two store words is set; `frontends/shell/e2e/README.md` says so now.
- **A limit of the repair, read by the reviewer.** A camera change that comes while the failed tile's stream still runs makes no new ask for that tile. The first one over that area after the stream has failed does, unless the queue's limit or the over-budget flag holds it back.
- **The search of the model.** The reviewer's model of the session searched ten configurations and random walks at e732a01f3: no complete sentence over a missing row, no new ask without a camera change, and no latch raised by a failure. Two of the ten stopped at the limit of states and were not searched whole. The alarms left are faults of the model's script, but for one kind, which is older than this piece and errs on the cautious side; it has a proposed node of its own (`state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-reviewer-check-3-completed.md`).
- **The words after the gates.** The commit d03e9ce51 changes comments and documents only: the limitation item and the last sentence of its comment by ADV-2026-12-23-06, three comments of `candidateArmSession.ts`, the order of four comment lines in the new test file, and one entry of `frontends/shell/e2e/README.md`, the ruling's texts byte for byte and the rest from the findings of the two build gates; the item's comment names the second ruling too (`state/consults/gates/2026-12-23-a-failed-tile-stream-lead-a-the-words-after-the-build-gates-worker-report.md`).
- **Main taken in** once, at 419a20f18, from b47de7625. One file conflicted, `KNOWN-LIMITATIONS.md`, by the item of the pull request merged just before; this piece's item is 107.
- **The gates.** Architect at e732a01f3: PASS WITH NOTES (`state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-architect.md`). Reviewer at e732a01f3: PASS WITH NOTES (`state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-reviewer.md`). The reviewer's narrow read at d03e9ce51: PASS WITH NOTES (`state/consults/gates/2026-12-23-a-failed-tile-stream-lead-a-the-words-narrow-read-reviewer.md`); its five corrections of this amendment are in it.
- **The checks at d03e9ce51:** all twenty entries ended in success, the macOS jobs among them, read on 2026-12-23.
- Row F7, `governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md:126 @ dc6e70c7d13ddc01dd4a2b85c4cfb6741e688d42 sha256:f98dec1933983d52877fac76e62f01765f7d797da2bcc18ebc22d6dcbbb49ef0`, is superseded by the form of an area cut at the render budget, section 4.2: the test is now `failed tile, F7: a tile the budget had cut, whose next stream fails, shows the failed sentence where the view has room`.
