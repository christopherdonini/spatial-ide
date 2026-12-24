LEAD A FORM DRAFTED AT 3e6e5ffc: the draft of B and C holds yes; ways the failure is forgotten 3, all by one line; terminals after a first batch 12 causes, 5 kinds; remembered in the session (a set of tile keys), cleared by that tile's next clean end or a reissue; asked for again at each camera change whose view covers it, a tile that always fails once per camera change, no loop of its own; told as the render budget never by this piece (only where an earlier budget cut of the same tile also stands, as today); new sentences 0; files 6; product lines about 60; test lines about 735; claims 6; tests 11 and one e2e suite; mutations 9; form full; gates 4; ADR-028 note no (an optional one is drafted); one piece with B and C not better; posture docs/09 changes nothing, admission changes nothing, page calls changes nothing; open points 11

By reading only, at 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b. I ran nothing. Every outcome of a test not yet written is a prediction. "The look" is the untiled first look. "T" is the tile whose stream failed. "The B and C repair" is the draft form for leads B and C, taken as it stands.

---

# ITEM 1. THE READING

## 1.1 The draft's item 4 and the probe against the code

Nothing is otherwise. All seven points of item 4 hold, and A1, A2 and A3 follow from the code. Four things to add:

1. **The B and C field is not needed for A.** Item 4 points 5 and 6 suggest building on `lostUnder`. The session already holds everything the repair needs (item 2).
2. **Two readers go wrong, not one.** `WorkingCanvasHandle.isTileCompleteInCandidateSet` has two product readers, both in `candidateArmSession.ts`:
   - the loop in `isFillComplete`, which decides the sentence;
   - the `residency.isTileResident` accessor, which decides whether `onCameraChange` asks again.
3. **More than the broken row is missing.** The engine drops the rows gathered since its last batch when a row errors (`produce` and `flush` in `engine/src/stream.rs`). In case L of the wrong-values probe, 94,737 of 99,999 good rows came.
4. **"A sound file does not give such a stream" (ADV-2026-12-22-09 item 2) is nearly, not wholly, true by reading.** Two ways need no broken file:
   - a lost connection after a first batch;
   - one valid feature larger than the engine's batch limit (`MAX_BATCH_BYTES`), refused as `engine.feature_too_large`.

   Neither has been shown in a run. See open point 9.

## 1.2 Every path by which a tile's failure is forgotten today

The failure lives only in `failedCoveringTerminals`. A plan clears it in `handleViewportChange`, after `manager.onCameraChange` has already read the tile as complete.

| # | Event | What clears what | What the user reads after it | Honest? |
|---|---|---|---|---|
| 1 | A camera change that keeps T in view | the plan's `failedCoveringTerminals.clear()`; T is not asked for | the complete sentence (probe A2) | **no** |
| 2 | The view leaves T, then returns | the first plan clears; T stays resident, since nothing lets it go without budget pressure | the complete sentence on the return | **no** |
| 3 | T fails, the user presses Cancel on the rest, then moves | the next plan clears; Cancel (`relinquishFill`) clears nothing | the over-budget sentence if a stopped tile is in view, otherwise the complete sentence | **no** |
| – | T is evicted, then covered again | the entry is gone | T is asked for again | yes |
| – | Apply, Clear, a refill, Recover (`reissueUnrestricted`) | everything is cleared, tiles included | a new fill | yes |
| – | The session ends | everything is cleared | the source-changed handling | yes |
| – | The look fails after rows, then a plan runs | its entry (`INITIAL_TILE_KEY`) is cleared | the covering tiles are asked for | yes |

The E-1 re-plan inside `handleViewportChange` adds no further clear.

## 1.3 The terminal the page gets after a first batch

| Cause | What the page gets | By |
|---|---|---|
| A broken or null geometry | `ProducerFailed`, detail beginning `engine.wkb: ` | `push_wkb`, `binary_value`; `EngineSource::next_into`; `terminal_detail_of` |
| A coordinate that is not finite | the same, but only for NaN in a point, or NaN at a ring's first or last position. **Any other NaN or infinity gives no terminal: the row streams on** | `engine/src/wkb.rs` |
| An identity value that cannot be read | `ProducerFailed`, `engine.query: …`. Normally refused at open; after a first batch only if the file changed or the check was skipped | `column_u64`, `admit_identity` |
| One feature over the engine's batch limit | `ProducerFailed`, `engine.feature_too_large: …` | `flush`, `error_of` |
| A batch over the frame limit | `ProducerFailed`, plain text with no code. The engine's lower limit normally comes first | `pump.rs` `spawn`, `MAX_FRAME_BYTES` |
| Another failure while reading rows | `ProducerFailed`, `engine.query: …` | `produce` |
| A lost connection | `TransportFailed`, made on the page | `adapterWs.ts` `startStream` |
| The kernel's stop or close | `ProducerFailed`, `engine.cancelled: …`; `TransportFailed` if the socket goes first | `EngineSource`, `adapter_ws.rs` `drive` |
| The file changed under the session | `ProducerFailed`, `engine.source_changed: …`; ends the session | `isSessionEndedTerminal` |
| A cancel by the session itself | nothing: the manager drops it | `selfCancelledHandles` |
| A batch the page cannot take in | `SinkPoisoned`, made on the page | `adapterWs.ts` |
| A frame the page cannot read | `DecodeFailed`, made on the page | `adapterWs.ts` |

Apart from the cancel, each row reaches the same line in the session's manager `onTerminal`: `if (terminal.kind !== "Completed") failedCoveringTerminals.set(...)`. The refusals that come *before* a first batch give the honest case A3.

---

# ITEM 2. THE CHOICES

Common to all but choices 5 and 7: a tile that always fails is asked for once per camera change, never by itself. The delivered part stays drawn, and its rows are dropped as duplicates when they come again (`ownerOf`). Costs are readings; I claim nothing about speed.

**1. The session remembers it. RECOMMENDED.** A set of tile keys beside `failedCoveringTerminals`, which a plan does not clear.
- **Added** at any terminal that is not `Completed`. **Removed** at that tile's next `Completed`, and wholesale at a reissue.
- **Read** through one helper, "the canvas holds it complete and its last stream did not fail", at both sites of 1.1 point 2.
- **Always-failing tile:** each camera change over it sends one query, uses one of the three stream slots, and brings the delivered rows again to be dropped. This is already today's behaviour for a tile that fails before its first batch (A3).
- **Lost connection or refusal:** not told apart. Both are asked again; the first can succeed.
- **Cost:** one product file, about 12 code lines. The canvas interface does not change, so none of the roughly 25 hand-written test canvases changes.
- **Against:** what is known of a tile lives in two places, the resident set and the session.

**2. The tile's entry remembers it, in the B and C field.** `lostUnder` is set at the failure through a new canvas method.
- **For:** one field for both causes.
- **Cost:** a new member on the canvas interface and every test canvas; it depends on the advisor's word on B and C; a clean end with no rows does not clear it, since `markTileResidentEmpty` leaves an existing entry's fields alone.

**3. Mark the tile partial at the failure.** The smallest edit, and **the trap**: the next plan tells the user it is the render budget and stops the queue. Not a repair.

**4. One record in place of two: a plan no longer clears `failedCoveringTerminals`.** The failure state then counts covering tiles only.
- **For:** no second set.
- **Cost:** it changes what every existing reader of the record means. The look's own failure still needs a clear at each plan, and a tile that failed outside the view must be filtered out at each read.

**5. Choice 1, but a tile refused for a lasting reason is not asked again.** `TransportFailed` is asked again; `engine.wkb` and `engine.feature_too_large` are not.
- **For:** no repeated query for a row that will never succeed.
- **Cost:** `SETTLED_PARTIAL_FAILURE_TEXT` says "pan or zoom to retry", which would then be untrue. It needs a new sentence and a list of lasting codes on the page.

**6. The stream manager remembers and retries by itself.** The manager keeps no residency today, so this is a new retry path. A broken row would be asked for without an end unless a bound is added.

**7. Let the tile go at the failure.** It is asked for again with no new state, but drawn features vanish from a tile in view, against ADR-028 Amendment 3.

**Why 1.** It changes the two readers that are wrong and nothing else. It cannot reach the over-budget latch. It holds whatever the advisor rules on B and C.

**If the advisor rules otherwise on the B and C draft:**

| B and C ruling | What changes here |
|---|---|
| its choice 1, or its choice 6 | nothing |
| its choice 3 | test F10 expects the over-budget sentence |
| its choice 5 (asked again at once) | open whether A should use the same path; the form is read again before dispatch |
| its open points 2 to 9 | nothing |
| B and C come later than A | F10 moves to the B and C repair |

---

# ITEM 3. THE TRAP

**The latch by symbol.** `handleViewportChange` calls `manager.setOverBudget(!fits, …)`. `fits` is `applyTileViewportContext`'s `!plan.overBudget && !anyPartialInViewNow`. `anyPartialInView` reads only `TileResidentSet` marks (`isTilePartial` today, `isTileCutShort` after the B and C repair). The new set is a local of `startCandidateArmSession`. It is never passed to the canvas and calls no mark, so a failure cannot raise the flag.

**Trimmed as well as failed.** A trimmed batch makes the session cancel that stream itself, so one stream cannot be both. It arises only so: T is trimmed under one stream, asked for again, and that second stream fails.
- The `partial` mark is the trim's. It raises the latch as today; the failure adds nothing.
- `emitResidencyStatus` takes its over-budget branch first, so the over-budget sentence with `SETTLED_PARTIAL_SUFFIX` shows.
- After the budget cut is gone and T has failed again, `SETTLED_PARTIAL_FAILURE_TEXT` shows.
- **One caution.** The suffix says the render budget is full. If other tiles were let go since the trim, that may no longer be so when the second stream fails. This is today's behaviour, the piece neither causes nor mends it, and it is open point 5.

---

# ITEM 4. WHAT IS SHOWN

| State | Sentence | Changed? |
|---|---|---|
| Before the failure, the fill running | none new; the sentence that stood stays | no |
| After the failure, all tiles ended | `SETTLED_PARTIAL_FAILURE_TEXT` | no |
| After a camera change that keeps the tiles | `SETTLED_PARTIAL_FAILURE_TEXT` still stands, and T is asked for | **yes**, today the complete sentence |
| While T is asked for again | the same; the session sends nothing while a tile is tracked | **yes** |
| T fails again | `SETTLED_PARTIAL_FAILURE_TEXT` | **yes** |
| The ask is refused before a stream starts, twice | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | **yes** |
| T ends clean | the complete sentence, now true | no |
| T leaves the view, the rest is whole | the complete sentence, true of that view | no |
| T is covered again, still resident | cleared by `candidate-fill-progress`, then as "while T is asked for again" | **yes** |
| T was let go, then covered again | asked for as a new tile | no |
| Another tile lost rows for B's or C's reason, and T failed since the last plan | `SETTLED_PARTIAL_FAILURE_TEXT` | no |
| The same, and T has since ended clean | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | no, given B and C |
| The over-budget flag stands and T cannot be asked for | the over-budget sentence, with `SETTLED_PARTIAL_SUFFIX` once settled | no |

**No new sentence is needed.** While T is asked for again, the standing sentence still says that filling has finished, as in A3 today (open point 6).

---

# ITEM 5. THE FORM

**Which form.** Full. AUTONOMY section 21a: it changes when a view is told as complete, a stated guarantee (ADR-028 Amendment 2(c)) and a property under test. Section 21c: over 150 changed lines, and what the user sees changes.

Everything between the two rulers is the form.

---

# frontends/shell: a tile whose stream failed part-way is asked for again and does not read complete (a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan) — full form, all four gates

*File: `governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`. PLAN node: `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan`.*
*Drafted by the architect, by reading only, at main 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b, on the code as the B and C repair's draft form leaves it. Nothing was run by the drafter; every outcome of a test named here is a prediction.*
*Committed before any code. Append-only once committed. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates. The piece changes when the map tells the user that a view is complete.*
*Every sentence about a ruling is a paraphrase. Text marked verbatim is copied from the file named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 items 2 and 3 (S2; the order).
- ADR-028: clarification 2, Amendment 2(c) and its reopen condition 2, Amendment 3, the note of 2026-09-13.
- docs/01 principles 7 and 8; ADR-006 class 1; ADR-010 rules 5 and 7.

**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date).

**0.3 Known to the drafter before writing.** A2 fails on main: one query, the complete sentence, a row absent. A3 is honest.

**0.4 Facts to confirm at the base, by symbol.**
- **F-1.** The session's manager `onTerminal` writes `failedCoveringTerminals` for every terminal that is not `Completed`. A stream the session cancelled itself never reaches it.
- **F-2.** `handleViewportChange` clears that record after `manager.onCameraChange` returns "planned".
- **F-3.** `isTileCompleteInCandidateSet` has two product readers, both in `candidateArmSession.ts`: `isFillComplete` and the `residency.isTileResident` accessor.
- **F-4.** `onCameraChange` asks for a covering tile that is not tracked and for which that accessor is false.
- **F-5.** The over-budget latch in `applyTileViewportContext` reads only the resident set's own marks.
- **F-6.** `addBatch` drops a row its own tile already owns.
- **F-7.** `onTileDropped` records no failure.

**0.5 Hypotheses.**
- **H-1.** A row that cannot be read, after a first batch, reaches the page as `ProducerFailed` with a detail beginning `engine.wkb: `. Settled by §4.2.
- **H-2.** No existing test asserts that a failed tile with rows is not asked for again. Settled by R4.

**0.6 Not read by the drafter.** `release/v0.2`; whether the engine sends a tile's rows in file order.

## §1 Claims

C1 to C5 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.

1. **C1.** After a tile's stream delivered rows and then failed, no later camera change shows the complete sentence for a view that covers it, until a later stream of that tile ends clean. *Falsified by* F1, F2, F8 or F9 showing it.
2. **C2.** Such a tile is asked for again at the next camera change that covers it, unless the over-budget flag or the queue's limit holds it back. *Falsified by* the query count of F1, F2 or F8.
3. **C3.** It is asked for at most once per camera change, and not again after a clean end. *Falsified by* F3 or F4.
4. **C4.** The rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
5. **C5.** A failure raises no over-budget status. *Falsified by* F6 receiving a `candidate-over-budget` event.
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.

**May not be claimed:** how often a stream fails; any speed; that a broken row is ever read; that the user is told which row is broken; anything about leads B and C, row 34 or `release/v0.2`; macOS or Linux; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/residency/candidateArmSession.ts`, the only product file.**
- New local `tilesEndedShort: Set<string>`, beside `failedCoveringTerminals`: tiles whose latest stream to end did not end `Completed`.
- The manager's `onTerminal`: on `Completed` the key is deleted; on any other terminal it is added, beside the existing record.
- New local function `isTileWhole(tileKey)`: true when `canvas.isTileCompleteInCandidateSet(tileKey)` is true and the key is not in the set; false with no canvas.
- `isFillComplete`'s loop and the `residency.isTileResident` accessor both call `isTileWhole` in place of the canvas.
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
- `failedCoveringTerminals` keeps its writes, its clears and its readers. Its doc comment gains one sentence naming the new set and why a plan does not clear it.
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.

**2.2 What the user is told.** No string changes, and no code that builds a line changes. `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.

**2.3 A tile that always fails** is asked for once at each camera change over it. It uses one of the three stream slots for that time, and the failure sentence returns. A tile that fails before its first batch already behaves so.

**2.4 Left undone.**
- A lost connection and a lasting refusal are not told apart.
- While the tile is asked for again, the standing sentence still says that filling has finished.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream.
- The good rows the engine drops with the broken one stay missing.
- Cancel still marks stopped tiles partial.

**2.5 ADR-028.** No text is changed. Amendment 2(c) forbids a completeness claim while a covering failure stands unreplanned. The code read any plan as the end of a failure, though that plan did not ask for the tile. Now it does. Reopen condition 2 names evidence such as the probe's A2; this piece is the answer to it for a failed tile.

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

**2.9 Not edited.** `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileIngest.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, every existing test, `engine/`, `kernel/src/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.

## §3 Fixtures

**3.1 The scene in the test process.** The harness and rows of `candidateArmSession.lostRows.test.tsx`: its mocks, its cap of 19, its tiles A (`7:7`), T (`7:8`) and V (`7:9`), its views S (inside T) and S2 (T and V, not A). Rows are 4 vertices each: row 1 is the look's; row 2 lies across A and T; rows 3 and 4 are in T only; rows 7 and 8 in V only. A failure is a terminal given to the tile's sink. If a shared helper would need an edit to that file, the new file repeats it.

**3.2 One file fixture, `broken-last-row.parquet`,** made by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. Points, declared LV95, in this row order:
- 10,000 spread evenly over a box of 10 km by 10 km. The look reads these and no more;
- 40,000 inside one square of 20 m near the middle of that box;
- last, one row whose WKB is a point cut short, its box 1 m wide at the centre of the square.

Why it reaches the fault: whatever tile edges cross the square, the tile that holds the broken row holds at least about 10,000 good rows before it, more than one first batch (`FIRST_TARGET_BATCH_BYTES`). The generator asserts the counts and that only the last row is broken. The count per tile and the row order are predictions; the suite's precondition decides.

## §4 Tests

**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, T sends [2, 3] and then `ProducerFailed`, A has ended clean, the view is S, and a "small move" stays inside T.

- **F1**, "failed tile, F1: after a small move the tile is asked for again and the view does not read complete".
  - Expected: two queries for T; the failure sentence; `isFillComplete` false.
- **F2**, "failed tile, F2: a lost connection after rows is treated the same way".
  - As F1 with `TransportFailed`.
- **F3**, "failed tile, F3: a tile that fails every time is asked for once per camera change and the failure sentence returns".
  - Three small moves, T failing each time. Expected: four queries in all, none between moves, the failure sentence after each failure.
- **F4**, "failed tile, F4: a clean end makes the view complete with every row there, and the tile is not asked for again".
  - One small move; T sends [2, 3, 4] and completes. Expected: the complete sentence; ids 1, 2, 3, 4. Two more small moves: still two queries.
- **F5**, "failed tile, F5: the rows it delivered stay on the map through the next ask and a second failure".
  - Expected: two queries; rows 2 and 3 resident after the failure, after the move and after the second failure.
- **F6**, "failed tile, F6: a failure raises no over-budget status".
  - As F3 with one move. Expected first: two queries. Then: no `candidate-over-budget` event over the run.
- **F7**, "failed tile, F7: a tile the budget had cut, whose next stream fails, shows the over-budget sentence".
  - T is cut by the cap under its first stream, with the resident total left under nine tenths of the cap. A small move asks again; that stream fails.
  - Expected: a `candidate-over-budget` event before the second stream; after its failure, the over-budget sentence with its settled ending.
- **F8**, "failed tile, F8: a tile that failed, left the view and came back is asked for again".
  - T fails; the view moves over V only; V completes with [7, 8]. Expected: the complete sentence, and T still resident.
  - The view returns to S. Expected: two queries for T. T fails: the failure sentence.
- **F9**, "failed tile, F9: when the new ask is refused before a stream starts, the view does not read complete".
  - One small move; T's ticket is refused twice with `engine.connections_exhausted`. Expected: the "some areas were not loaded" sentence; `isFillComplete` false.
- **F10**, "failed tile, F10: a clean end after a failure does not hide another tile's lost row".
  - A sends [2, 5] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails. The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes.
  - Expected: two queries for V; the "some areas were not loaded" sentence.
- **F11**, the control, "failed tile, F11: a tile that ended clean is not asked for again".
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.

**4.2 New suite `frontends/shell/e2e/broken-row.mjs`** (`npm run e2e:broken-row`), its own launch through `lib.mjs` and `openPath`, in the shape of `colour-refill.mjs`.
- **Steps:** open the file of §3.2; wait until the render trace is quiet; drag by a small distance that keeps the square in view; wait until quiet again.
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile K with a kind other than `Completed`; the render trace shows at least one batch for that stream; after the drag, the square is still in view.
- **Asserts:**
  - (a) that line's kind is `ProducerFailed` and its detail begins `engine.wkb: `;
  - (b) before the drag, the status line is the failure sentence;
  - (c) after the drag, a second `candidate-tile-terminal` line names K with another stream;
  - (d) at no reading after the drag, polled until quiet, is the status line the complete sentence, and at quiet it is the failure sentence;
  - (e) the file's sha256 is the same before and after.
- **Not proved:** any timing, any other file, macOS or Linux.

This is the end-to-end proof from the real shape: the engine's own refusal through the kernel and the data plane to the page.

**4.3 Existing tests.** None changes. Read for this form and predicted green: the B1 test of a tile that fails with no batch and is asked for again, the failed-terminal test beside it, and the stream-refusal tests SR-B3 and SR-A-apply-failed.

**4.4 Mutations.** Each is applied alone, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals` | F8, F9 |
| M2 | the accessor reads the canvas alone | F1, F2, F3, F5 |
| M3 | `isFillComplete` reads the canvas alone | F9 |
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6 |
| M5 | a `Completed` terminal does not delete the key | F4 |
| M6 | only `ProducerFailed` adds the key | F2 |
| M7 | every terminal adds the key and none deletes it | F11 |
| M8 | `emitResidencyStatus` tests the failure before the over-budget flag | F7 |
| M9 | `isTileWhole` reads the set alone | F10 |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1, F3 and F5; M6 for F2; M5 for F4; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**The base.** Main after the merge of the B and C repair, its commit named in the first amendment. If the code there differs from that repair's form in `onTerminal`, `isFillComplete`, `handleViewportChange` or the latch, stop.

**Before the commit, by the worker**
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10. F7 and F11 pass.
- **R2, the head.** The new file passes in full.
- **R3, M1 to M9** as §4.4 predicts. After each, the product file matches the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.
- **R6, the fixture.** The generator runs once; its counts, bytes and sha256 are printed and recorded.

**After the commit, one at a time**
- **E1.** The suite of §4.2 at the head. Predicted: all pass.
- **E2.** The same suite with the product file at the base. Predicted: (a), (b) and (e) pass, (c) and (d) fail.
- **E3.** `npm run e2e:regression` and `npm run e2e:selection`, for their pass or fail.

**How each run is made:** in the project's machine hold, start and end by `date -u`, the exit code recorded, a bound on time and log size, the app's logs under the run's folder.

**The gate repeats** R1, R2, M1, M3 and M4, and reads the reports of E1 and E2.

**Stops that go to the advisor**
- R1 fails any other set, or an existing test fails at the head.
- E1 or E2 is VOID for want of a batch before the failure: the fixture does not reach the fault.
- (a) gives another kind or code, or no failure at all.
- A sentence is shown when it is untrue and was not shown there before.

**A timed series is not owed:** the change is one set read per covering tile per plan and one write per terminal. It adds no work per frame or per row, and it claims no speed.

## §6 Instruments

Assertions; the session log and the render trace, both existing. No measurement and no new trace line.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: cap 19; 10,000 and 40,000 rows; a square of 20 m.
- **Declared bound:** at most one ask per tile per camera change. The set holds at most one key per tile that failed since the last reissue.
- **Size**, insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `frontends/shell/src/residency/candidateArmSession.ts` | 60 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 450 |
| `frontends/shell/e2e/broken-row.mjs` | 190 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 80 |
| `frontends/shell/e2e/README.md` | 14 |
| `frontends/shell/package.json` | 1 |
| **In all, 6 files** | **795** |

- A `KNOWN-LIMITATIONS.md` change, if ruled, is added by an amendment before its line is written.
- An overrun is recorded as class 8, with this section not edited. Past 900, stop.

## §8 Block on sight

1. A file outside §7's table, or any line of `WorkingCanvas.tsx`, `tileResidentSet.ts`, `tileViewportStreamManager.ts` or `residencyStatus.ts`, is in the diff.
2. A failure sets a mark of the resident set, or reaches `setOverBudget`.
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
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed.
- **Operator:** no walkthrough row. The suite shows it on the real app.

**Beneath the branch:** the merged B and C repair. Nothing else.

## §10 Amendments

*Opens empty; append-only.*

---

End of the form.

**KNOWN-LIMITATIONS, named and not worded.**
- **The item for lead A while it stands** (owed by the B and C draft). If it is on main by then, this piece takes it out, or changes it if a release still has the fault.
- **Item 31.** It says a stream stops at a row that cannot be read and that nothing is skipped. After this piece two facts are missing there: good rows shortly before that row can be missing as well; and the view then says part of it failed to load, at every camera change over that place, since the row never succeeds. Place: item 31, or one new item after the last. The words are the human's or the advisor's.

**ADR-028, optional text if the advisor wants one** (default: none; it can join the note already proposed for B and C):
- **Context:** a covering failure counted as re-planned at the next plan, though that plan read the failed tile as complete and did not ask for it.
- **Decision:** a failure of a tile stands until a later stream of that tile ends clean, or a reissue. A plan that covers the tile asks for it again, within the existing limits. A failure does not count in the over-budget latch.
- **Consequences:** a tile that can never load is asked for once per camera change, and its view never reads complete.

---

# ITEM 6. THE POSTURE, PART BY PART

| Part | Word | Reason |
|---|---|---|
| docs/09 | changes nothing | no listener, credential, path or stored datum changes |
| Admission of a consumer (ADR-019, ADR-020) | changes nothing | each new ask is an ordinary ticket under the existing limits, by the same origin and token; three tile streams at most |
| The page's calls, its commands, `capabilities/` | changes nothing | the same commands with the same shapes; `capabilities/default.json` is untouched. What rises is how often they are called: at most one more `viewport_query` and attach per failed tile per camera change. That is a count, not a new right |

---

# ITEM 7. THE ORDER WITH THE OTHER PIECES

| Piece | Files shared with this one | Order |
|---|---|---|
| The B and C repair | `candidateArmSession.ts` (one comment at `onTerminal`, where this piece edits); its new test file is this one's model | **first, on main** |
| Row 34, choice 1 with its third ending | `candidateArmSession.ts` | after this piece. Its stop draft says lead A becomes reachable in one more place with choice 1 |
| The shell's half of the covering-value fix | `candidateArmSession.ts` (`emitResidencyStatus`, `isFillComplete`, a new sink's `onTerminal`) | after this piece. Its sink should record into, or say why it does not record into, the same accounting |
| Several features under the pointer | none by its consult's file list; `KNOWN-LIMITATIONS.md` if an item is ruled here | either |
| Pull request 466 | none; `KNOWN-LIMITATIONS.md` if an item is ruled here | either |

**One piece with B and C? Not better, by my reading.**
- The causes differ: there a row leaves the resident set, here a stream ends badly. The two diffs meet at one comment.
- B and C are S1 and their form is ready for its gates. Joining would reopen it and roughly double it, with an e2e suite and a Rust fixture B and C do not need.
- For joining: one gate round fewer, and one harness file.
- The choice is the advisor's.

---

# ITEM 8. WHAT A READING CANNOT SETTLE

| Question | What settles it | Before the code? |
|---|---|---|
| Which terminal the engine's real refusal gives the page, after a batch | the app run under way; then the suite's (a) | yes, the app run |
| Whether a tile's rows arrive in file order, so that good rows come first | the app run in part; then E1's precondition | no; the suite is VOID otherwise |
| Whether the look stays clear of the broken row | the same | no |
| Whether the reds and greens hold | R1 to R3 | no |
| Whether any existing test holds today's behaviour | R4 | no |
| Whether `release/v0.2` has the fault | the run ordered by ADV-2026-12-22-09 item 4 | no |

**What the app run beside me could change in this draft**
- **No batch before the failure.** The default grid is 16 by 16. If the limit file's 100,000 rows are spread evenly, a tile holds a few hundred, which may not fill a first batch. The run would then show the honest case A3 and say nothing against lead A. §3.2 is built to avoid this.
- **Another kind or code.** (a) of §4.2 changes; the product change does not, since every kind but `Completed` is treated the same.
- **`Completed` in place of a failure.** Then the cause is not this one, and the piece stops.
- **The look itself fails on the broken row.** The fixture's first 10,000 rows must then be kept further from it.
- **The complete sentence shows without a camera change.** That is another path, and table 1.2 is short by one.

---

# ITEM 9. OPEN POINTS

1. **Which choice?** Default: choice 1, the session remembers.
2. **Is a `KNOWN-LIMITATIONS` change part of this piece?** Default: yes, the two named in item 5, by an amendment once the words are given.
3. **Does ADR-028 need a note?** Default: no. The accepted text already forbids what the code did. If one is wanted, it joins the note for B and C.
4. **A tile that can never load is asked for at every camera change.** Default: accept. It is so today before a first batch, and the sentence promises a retry. Choice 5 would need a new sentence.
5. **A tile once trimmed whose later stream fails shows the over-budget sentence, whose ending may no longer be true.** Default: leave it as today and record it on the node over-budget-sentence-stays-up-through-a-fill.
6. **While the tile is asked for again, the line still says filling has finished.** Default: leave it, as A3 today, on the same node.
7. **When the new ask is refused before a stream starts, the line says some areas were not loaded, not that part failed.** Default: accept; it is true and offers the same act.
8. **Is the end-to-end suite in this piece?** Default: yes. It is about a third of the size, and the only proof from the engine's real refusal. It could instead follow as its own small piece.
9. **Does the grade stand?** ADV-2026-12-22-09 item 2 rests S2 on a sound file not giving such a stream. By reading, a lost connection or one very large valid feature can. Default: S2 stays, both being rare and unshown, with a line in the node's record.
10. **One piece with B and C, or two?** Default: two.
11. **`release/v0.2`.** Default: nothing goes there in this piece.

---

**Files read.** Paths are in the reader worktree `D:/wt/read-main-3e6e5ffc` unless a drive is given.
- **Whole:**
  - `D:/wt-data/leada-1222/bc-form-draft.md`; `D:/wt-data/leada-1222/adv-09.md`
  - ADV-2026-12-22-04 and ADV-2026-12-22-07 in `state/directives/`
  - both row 34 drafts of 2026-12-22 in `state/drafts/`
  - `frontends/shell/src/residency/candidateArmSession.ts`, `residencyStatus.ts`
  - `frontends/shell/src/streaming/tileViewportStreamManager.ts`
  - `frontends/shell/src/canvas/tileResidentSet.ts`, `tileIngest.ts`
  - ADR-028; `docs/PREREGISTRATION-TEMPLATE.md`
  - `frontends/shell/e2e/colour-refill.mjs`, `open-fills-fit-view.mjs`
- **In part:**
  - the probe on the leads beside row 34: the report to the start of lead C's test file; the rest of that test file not read
  - the wrong-values probe at the open group: case L and the limit file
  - `frontends/shell/src/canvas/WorkingCanvas.tsx` (the handle's interface, the candidate-arm methods, `protectionSetFor`, `anyPartialInView`); `tileGridConstants.ts`; `limits.ts` (search); `decodeBatch.ts` (its refusals)
  - `frontends/shell/src/streaming/transport.ts`, `adapterWs.ts` (`startStream`), `liveTicketSet.ts`
  - `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts`, `candidateArmSession.mintWindow.test.ts`, `candidateArmSession.realIngest.test.tsx` (the failure tests and the harness)
  - `protocol/data-plane/src/adapter_ws.rs`, `pump.rs`, `server.rs`
  - `kernel/src/lib.rs` (`EngineSource`), `kernel/src/skp.rs` (`error_of`), `kernel/tests/manual_walkthrough_fixtures.rs` (four generators)
  - `engine/src/stream.rs`, `engine/src/wkb.rs`, `engine/src/fixture.rs`
  - `docs/01_Principles.md` (principles 7 and 8, by search); ADR-010 rules 5 to 7; ADR-019, ADR-020 and docs/09 (headings and search)
  - `governance/AUTONOMY.md` sections 21 to 22; `governance/PLAN.yaml` (the nodes named here)
  - `KNOWN-LIMITATIONS.md` items 7, 31, 56, 90 and 105
  - the human's message of 2026-12-17, item 5; ADV-2026-12-17-39 item 4
  - by search: the covering-value design packet, the consult on several features under the pointer, `lib.mjs`, `e2e/README.md`, `frontends/shell/package.json`, `state/CUT-STATE.md`

REPORT PATH: state/drafts/2026-12-22-a-tile-whose-stream-failed-part-way-is-not-asked-for-again-and-reads-complete-lead-a-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's full form for the repair of lead A, whole as it arrived, its lines without the two-space indent the message frame adds (40847 bytes, sha256 bc8077a203c85f5c16ffd39231036f2f56b04e0e4dd8f366ff4352f30ca0edfd). A draft for the advisor by ADV-2026-12-22-07 item 4 and ADV-2026-12-22-09 item 3: nothing of it is committed as a form and no gate has read it. By reading alone, at 3e6e5ffc, on the draft of the repair of leads B and C. Its first line gives the test lines as about 735, which is the area sum of its section 7 less the product file; a run of the app on this lead was under way beside it.*
