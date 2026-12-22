CHOICE 1 FORM: STOPPED at the claim: a file whose stored boxes are finite and ordered but do not enclose their geometry (all zeros, or too small) still ends in the complete sentence with a cut row missing, and no planned repair closes that; the gap is on main today, choice 1 neither creates nor widens it, and KNOWN-LIMITATIONS item 90 already declares it.

The form is written whole below. Its claim excludes item 90's rows by name, so one word of the advisor on open point 1 decides whether it goes forward. The figures the other first line asks for:

at 3e6e5ffc: the claim with its third ending holds no: only for stored boxes that do not find their row (case 4); cases read 8; rests on the B and C repair yes, on lead A's yes; still worth its own piece yes: its cause is place, not a lost row or a failed stream; new sentences 0; files 6; product lines about 112; test lines about 510; claims 6; tests 12; mutations 9; gates 4; timed series owed no; ADR-028 note no; posture docs/09 changes nothing, admission changes nothing, page calls changes nothing; open points 8

Everything is by reading, at 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b. I ran nothing. Every outcome of a test is a prediction. "The look" is the untiled first look. "The flag" is the over-budget flag the stream manager holds.

---

# ITEM 1. THE CLAIM, CHECKED FIRST

The subject: the look cut rows outside the view, and the view is then moved onto them. The code is main with the B and C draft in it and choice 1 built.

**Names used for the endings**
- **Complete:** `residencyStatusText`, case `candidate-within-budget` with `settled: "complete"`.
- **Over budget:** case `candidate-over-budget`.
- **Not loaded:** `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, the third ending of ADV-2026-12-22-07 item 5.
- **Failed:** `SETTLED_PARTIAL_FAILURE_TEXT`. This is a further honest ending.

**Why the main chain holds.** Complete needs `hasPlanned`, a clear flag, no tracked tile and every covering tile complete (`isFillComplete`, `settledState`). The camera change calls `handleViewportChange`, which asks for every covering tile that is not complete. The look is never counted as a covering tile. So its cut rows are judged by the tiles, whatever choice 1 did.

| # | File or moment | At rest | Holds? | Why |
|---|---|---|---|---|
| 1 | Usable covering column, within budget there | Complete, rows drawn. Not loaded, if a tile lost a given-up row. | Yes, with B and C in | The tile brings the row. If it does not fit, `ingestTileBatch` lets the look and tiles outside the view go. A lost row keeps its tile incomplete. |
| 2 | The same, over budget there | Over budget | Yes | The tile's own trim raises the flag, marks the tile partial and cancels it. Choice 1 does not touch a tile's trim. |
| 3 | No usable covering column | Not loaded | Yes, never complete | Every tile query is refused at the mint (`NoCoveringBbox`). `onTileDropped` settles the view as partial. |
| 4a | Stored box missing, not finite, or inverted | **Complete, row missing** | **No** | The area query never returns the row, and the tile ends cleanly. The covering-value fix closes this. It is **not** one of the two repairs that come first. |
| 4b | Stored box finite and ordered, but not enclosing its geometry | **Complete, row missing** | **No. No repair closes it.** | Same path. The covering design leaves this kind as a limitation, and item 90 states it. |
| 5 | A filter on | As 1 to 4 | As 1 to 4 | Tile queries carry `currentFilter`. A row the filter excludes is not missing. |
| 6 | A pan while the look streams | First open: nothing is shown until the look ends, then as 1 to 4. Reissue: as 1 to 4 once the look ends. | Yes, **only with B, C and A in** | First open: no frame exists, so nothing is planned until the look's terminal plans the shown box. Reissue: the running look blocks settling, and its terminal emits. |
| 7 | The look failed after a batch | Before any plan: failed. After the move: as 1 to 4. | Yes, with A in | The plan clears the failure record and the tiles answer. |

**Case 4 against choice 1.** On main the plan after the move also clears the flag, so the same false sentence shows there today. Choice 1 changes nothing about how often it shows after a move.

**Other endings after the move.** All are honest, and the claim should allow them:
- failed, when a tile fails in the new view. The next small move is lead A, which its own repair closes;
- the "filling stopped" sentence, after a Cancel;
- not loaded, when the cover is truncated or a tile is dropped after its retries.

**What choice 1 changes besides the first open.** On a reissue where the camera moved during the look, main keeps the over-budget sentence after the look ends, until the next camera change. Choice 1 removes it. This is also where leads A, B and C would be uncovered sooner, so both repairs must be on main first.

---

# ITEM 2. THE EXACT SENTENCE

The third ending is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` in `frontends/shell/src/residency/residencyStatus.ts`. Verbatim:

"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."

| Where it shows | "some areas were not loaded" | "pan or zoom to load them" |
|---|---|---|
| Truncated cover | true | true: a nearer view has fewer tiles |
| Tile dropped after its retries | true | true: the next plan asks again |
| A lost row (B and C repair) | true: the row is not on the map | true |
| **No usable covering column** | true | **not true: no pan or zoom ever loads them** |

The last row is on main today. Choice 1 does not create it or make it show more often.

**What is needed:** the human's word on what the status line says for a file with no usable covering column, and a line beside KNOWN-LIMITATIONS item 9. I word neither. It is not this piece's work (open point 2).

---

# ITEM 3. THE FORM

Everything between the two rulers is the form.

---

# frontends/shell: the first look raises the over-budget flag only when a row it cut meets the shown view (C-3, row 34, choice 1) — full form, all four gates

*File: `governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md`. PLAN node: `c3-row-34-the-partial-flag-does-not-know-place`.*
*Drafted by the architect, by reading only, at main 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b, on the drafted form of the B and C repair. Nothing was run by the drafter; every outcome of a test named here is a prediction.*
*Committed before any code. Append-only once committed. An amendment written after an outcome was seen says so in its first line. Self-references are by section, amendment and item, never by line. §10 opens empty.*
*Form: full, all four gates. The piece changes when the map tells the user that parts of the view are not drawn: a stated guarantee.*
*Every sentence about a ruling is a paraphrase. Text marked verbatim is copied from the file named.*

## §0 Disclosure

**0.1 Authority.**
- ADV-2026-12-22-04: choice 1, and what it must show.
- ADV-2026-12-22-07 items 2, 5 and 6: the repairs of leads B and C and of lead A go first; the third ending; choice 2 waits.
- The advisor's word on the narrowed claim (§1, C2), to be entered here by its identifier before this form is committed.
- docs/01 principles 7 and 8; ADR-006 class 1; ADR-010 rules 5 and 6; ADR-028 with its amendments and notes, kept and not amended.

**0.2 Evidence, not Authority.** The architect's two reports on row 34 and the tester's probe of the leads beside it, all dated 2026-12-22, in `state/drafts/` and `state/consults/`.

**0.3 Must be beneath this branch, on main.**
- The repair of leads B and C, node `a-streaming-tile-that-loses-rows-still-reads-complete`.
- The repair of lead A, node `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan`.
- Their merge commits are entered here as two lines of record before the first commit of code. The architect re-reads §0.4 at the later of the two. A fact that no longer holds stops the piece.

**0.4 Facts to confirm at the base, by symbol.**
- **F1.** `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`): when the rows a batch would add pass the cap, it lets tiles go if a grid exists. If the batch still does not fit, it keeps a prefix by `trimBatchToVertexBudget` and returns `overBudget: true`. A held row costs nothing.
- **F2.** `ingestAndMaybeEstablishFrame` (`frontends/shell/src/residency/candidateArmSession.ts`): on `outcome.overBudget` it calls `manager.setOverBudget(true, …)` for any key, and cancels the tile for any key but `INITIAL_TILE_KEY`.
- **F3.** `handleViewportChange` sets the flag again from `applyTileViewportContext` at every plan. `anyPartialInView` never names `INITIAL_TILE_KEY`.
- **F4.** The look's terminal, when a plan has already run, calls `emitResidencyStatus()` and does not plan. The flag then stands until the next camera change.
- **F5.** `pushTileBatch` (`frontends/shell/src/canvas/WorkingCanvas.tsx`) calls `ingestTileBatch` before its one-shot auto-fit. The auto-fit fits the extent of the batch before its trim, cut rows included.
- **F6.** `resetFitForNewGeneration` clears `hasAutoFitRef` unless `keepCamera` is given, and leaves the camera where it stands.
- **F7.** `shownViewportBbox` answers from the camera as it stands, in the dataset's own CRS. The decoded `parts` are in the same CRS.
- **F8.** Complete is sent only when `isFillComplete()` holds, no change is pending and no look is running.

**0.5 Hypothesis, with its discriminator.** *That the false sentence outlasts the look only on a reissue where a plan ran during the look.* Discriminator: S7 fails on the base at its final sentence, and S1 fails there only at its no-over-budget assertion.

**0.6 Not read by the drafter.** `release/v0.2`; the engine's row order in a first look; the bodies of the e2e suites; lead A's form, which was being drafted at the same time.

## §1 Claims

Each holds in the harness of §3: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered to 7.

1. **C1, the false sentence.** When every row the look cut and the map does not hold lies outside the shown view, the look raises no over-budget status. *Falsified by* S1 or S7 receiving a `candidate-over-budget` event.
2. **C2, the move.** After a move onto rows the look cut, the view at rest shows one of these: the rows with the complete sentence; the over-budget sentence; `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; or another honest sentence of incompleteness (a failure, or a fill the user stopped). It never shows the complete sentence while a row that a query of the area returns is missing. *Falsified by* S2, S3 or S4 ending otherwise.
   - **Excluded by name:** a row whose stored box does not find it. The area query does not return it, so the complete sentence can stand without it. That is KNOWN-LIMITATIONS item 90, on main before this piece and unchanged by it.
3. **C3, a cut row in view.** When a cut row the map does not hold meets the shown view, the look raises the flag as before. *Falsified by* U2.
4. **C4, an unknown view.** While the canvas has no camera, no size, or an auto-fit still to come, the look raises the flag as before. *Falsified by* U3 or S6.
5. **C5, tiles.** A covering tile's cut raises the flag, marks the tile partial and cancels it wherever its cut rows lie, as before. *Falsified by* S3 or S5.
6. **C6, a failed look.** On a reissue after a plan, a look that cut rows only outside the view and then failed ends in `SETTLED_PARTIAL_FAILURE_TEXT`, not in the over-budget sentence. *Falsified by* S8.

**May not be claimed:** anything at the shipped cap or on the real engine; how often the false sentence showed or for how long; any speed; anything about choice 2, lead A, B or C, item 90 or `release/v0.2`; that `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` is right in its second half for a file with no usable covering column; that a test passed before its run is filed.

## §2 The change

**2.1 `frontends/shell/src/canvas/extent.ts`**
- `bboxesIntersect` moves here from the session, unchanged. Touching edges meet.

**2.2 `frontends/shell/src/canvas/tileIngest.ts`**
- `ingestTileBatch` takes one new optional parameter, `viewBox?: () => AuthoritativeBbox | null`. It is called at most once, and only when a trim cut a row.
- `TileBatchIngestResult` gains `cutOnlyOutsideView: boolean`. It is true only when all of these hold:
  - a trim cut at least one row;
  - `viewBox` was given and answered a box;
  - no cut row meets that box, among the cut rows the set does not hold.
- The rows are judged after the trim and before `addBatch`. Each row's own extent is taken with the injected `extentOfBatch`. A row with no geometry draws nothing and does not count. A cut row the set holds is on the map and does not count.
- `overBudget`, `trimmed`, the partial mark, the order of admission and the cap do not change.

**2.3 `frontends/shell/src/canvas/WorkingCanvas.tsx`**
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when `hasAutoFitRef.current` is true, and null otherwise.
- The body of `shownViewportBbox` becomes one local function that both callers use. Its answer does not change.
- `TileBatchIngestOutcome` gains `cutOnlyOutsideView?: boolean`, passed on from the result. It is optional: a stub that leaves it out keeps today's meaning.

**Why the auto-fit guard.** After an Apply or a Clear the camera still shows the old view while the new look's first batch is judged. The auto-fit then moves the camera onto that batch's whole extent, cut rows included. Judged against the old view, the flag would stay down with cut rows in the new one.

**2.4 `frontends/shell/src/residency/candidateArmSession.ts`**
- In `ingestAndMaybeEstablishFrame`, the block under `if (outcome.overBudget)` runs only when `outcome.cutOnlyOutsideView !== true`. The field is never true for a tile, so a tile's path does not change.
- `bboxesIntersect` is imported from `extent.ts` and still exported here, where the existing test imports it.
- The comment at that block says why.

**2.5 What the user is told.**
- No string changes, and no code that builds a line changes. `residencyStatus.ts` is not in the diff.
- During a first open the over-budget sentence no longer shows for rows cut outside the view. Nothing shows in its place until the look ends, as when nothing was cut.
- On a reissue with a plan during the look, the line at the look's end is the tiles' own answer.

**2.6 What this piece leaves.**
- **Choice 2:** a tile's trim that falls only outside the view.
- A look's cut **inside** the view on a reissue after a plan: the flag stands until the next camera change, as today.
- A cut row just outside the view whose stroke or symbol would reach into it.
- KNOWN-LIMITATIONS item 90, and the second half of the third ending for a file with no usable covering column.
- The nodes `complete-sentence-does-not-outlive-an-accepted-camera-change` and `over-budget-sentence-stays-up-through-a-fill`.

**2.7 Constitution.**
- Shell only (docs/02). No control-plane, data-plane or MCP surface. ADR-006 class 1: no undo.
- ADR-010 rule 5: a cut that matters to the view is still told. Rule 6: no new constant.
- **ADR-028:** no note. The look is not part of the cover. The latch, the protection of tiles in view, durable partiality and Amendment 2's reopen condition are not touched.
- docs/08: no claim. No OS-dependent code.

**2.8 The human's three rules of 2026-12-17** (verbatim).
- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation or button is touched.
- "Scrolling never changes a control that is not open." Kept: no control or scrolling is touched.
- "Opening a tool never moves the map." Kept: the camera is read and never written.

**2.9 Posture.**
- (a) docs/09: this piece changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): this piece changes nothing.
- (c) The page's calls, its commands and `capabilities/`: this piece changes nothing. The same commands are called; the number of tile queries can differ.
- (d) It reaches no integration binary: TypeScript in frontends/shell only.

**2.10 Declared unchanged and not edited.** `tileResidentSet.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `App.tsx`, `KNOWN-LIMITATIONS.md`, every existing test, `engine/`, `kernel/`, `protocol/`, `renderer/`, `src-tauri`, lockfiles.

## §3 Fixtures

No file fixture. The scene is the probe's, rebuilt in the new test file.
- **Mocks:** those of `candidateArmSession.realIngest.test.tsx`, with `MAX_RESIDENT_VERTICES` at 7. Canvas 400 by 300. One plan per camera change, after the session's own debounce.
- **Rows:** 4 vertices each, each with its own box, built by a local builder like the probe's. A one-row batch of the shared `attributeBatchIpc` always lies at (0..1, 0..1), so it cannot place a row elsewhere.
  - row 1 at (0..1, 0..1);
  - row 2 at (10..11, 0..1);
  - row 3 beside row 2, placed by each test.
- **The kernel's part:** a tile query is answered with the scene's rows whose boxes meet the tile's box, then a clean end, unless a test says otherwise.
- **Setup assertions:** after the look's first batch the shown view meets row 1 and not row 2; after the move it meets row 2 and not row 1.
- **Tile counts are not asserted,** since the frame comes from the look's whole extent.

## §4 Tests

**4.1 In `frontends/shell/src/canvas/tileIngest.test.ts`**, new describe "ingestTileBatch: where the cut rows lie (row 34, choice 1)".
- **U1**, `row 34, U1: a trim whose cut rows all lie outside the view says so`. Row 1 in view is kept, row 2 is cut. Expected: `overBudget` true, `cutOnlyOutsideView` true.
- **U2**, `row 34, U2: a trim that cuts one row in the view does not say so`. Two rows cut, one of them in view. Expected: false.
- **U3**, `row 34, U3: with no view known, a trim does not say its cut rows are outside`. `viewBox` answers null, then is left out. Expected: false both times.
- **U4**, `row 34, U4: a cut row the map already holds does not count as missing from the view`. A new row outside the view does not fit; a held row in view follows it and is cut with it. Expected: true.

**4.2 New file `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx`**, describe "row 34, choice 1: the first look judges place". "No over-budget event" means none over the whole run.
- **S1**, `row 34, S1: a first look that cuts rows only outside the view shows no over-budget status`. The look sends [1], then [1, 2], and ends; the tiles answer. Expected: no over-budget event; complete; row 1 resident.
- **S2**, `row 34, S2: a move onto the cut row, within the budget, ends complete with the row there`. As S1, then the view moves onto row 2. Expected: row 2 resident; complete; no over-budget event.
- **S3**, `row 34, S3: a move onto the cut row where the view is over the budget ends on the over-budget sentence`. Rows 2 and 3 both lie in the new view. Expected: over budget at rest; rows 2 and 3 not both resident.
- **S4**, `row 34, S4: in a file with no usable covering column, a move onto the cut row ends on the some-areas-not-loaded sentence`. Every tile query is refused with the kernel's code `no_covering_bbox`. Expected: at rest after the move, exactly `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; row 2 not resident; no over-budget event.
- **S5**, `row 34, S5: a covering tile that cuts a row outside the view still raises the over-budget status`. The look sends [1] only. The view moves inside one tile. That tile sends [2, 3], with row 3 in the tile and outside the view. Expected: an over-budget event.
- **S6**, `row 34, S6: after an Apply, a first batch cut before the auto-fit raises the over-budget status`. A settled open on row 1, then a reissue without `keepCamera`, whose first batch is [1, 2]. Expected: the last event after that batch is over budget.
- **S7**, `row 34, S7: a refill whose look cuts rows outside the view after a pan ends on the tiles' own answer`. A settled open, then a reissue; its look sends [1]; a small camera change plans and the tiles end; the look sends [1, 2] and ends. Expected: complete; no over-budget event.
- **S8**, `row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence`. As S7, with the look ending in `ProducerFailed`. Expected: exactly `SETTLED_PARTIAL_FAILURE_TEXT`; no over-budget event.

**4.3 On the base.** U1 to U4 fail (the field does not exist). S1, S2, S4, S7 and S8 fail, each at its no-over-budget assertion, and S7 and S8 also at the final sentence. **S3, S5 and S6 pass:** they hold what must not change.

**4.4 Existing tests.** None changes. Stubs that give the look `overBudget: true` leave the new field out and keep today's result.

**4.5 Mutations.** Each is applied alone in the worker's tree, observed, then reverted. "Must fail" is the prediction. Any other failure is recorded by name and is not a stop.

| # | Mutation | Must fail |
|---|---|---|
| M1 | the session ignores `cutOnlyOutsideView` | S1, S2, S4, S7, S8 |
| M2 | the ingest answers true whenever a trim cut a row | U2, U3 |
| M3 | the ingest judges the whole batch's extent and not the cut rows' | U1, S1 |
| M4 | a cut row the set holds counts | U4 |
| M5 | an unknown view counts as "outside" | U3, S6 |
| M6 | the canvas passes `viewBox` for every key | S5 |
| M7 | the canvas answers the shown box while an auto-fit is still to come | S6 |
| M8 | the session never raises the flag at an ingest | S3, S5, S6 |
| M9 | `isFillComplete` skips its check of each covering tile | S4 |

Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, row 34 choice 1's form, section 4.5): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M3 for U1; M2 for U2; M5 for U3; M4 for U4; M1 for S1, S2, S7 and S8; M8 for S3; M9 for S4; M6 for S5; M7 for S6. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.

## §5 Predictions, runs, invalidators

**Preparation, in the piece's own worktree:** `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then the shell's `npm run build`.

**Before the commit, by the worker**
- **The base check.** Both merges of §0.3 are ancestors of the base. `git diff --quiet <later merge> <base> --` over the five existing files of §7, `tileResidentSet.ts`, `tileViewportStreamManager.ts` and `residencyStatus.ts` exits 0. If not, stop.
- **R1, red on the base.** All test changes, the four product files at `<base>`. Predicted to fail exactly as §4.3 says.
- **R2, the head.** Both test files pass in full, and so does the B and C repair's session test file.
- **R3, M1 to M9** as §4.5 predicts. After each, the product files match the head again.
- **R4, the whole shell.** `npx vitest run` and `npx tsc --noEmit`, each exit 0.
- **R5, from the root.** `verify-cites`, `verify-mutation --base <base> --head HEAD`, `verify-test-claims`, each exit 0.

**After the commit, one at a time**
- `npm run e2e:regression` and `npm run e2e:selection`.
- `npm run e2e:open-fills-fit-view -- --measure-build <exe>`, run for its pass or fail and not for its numbers. It asserts the complete sentence after an open.
- These show nothing broken. None is claimed to reach a look that cuts rows.

**How each run is made:** in the project's machine hold, with its start and end by `date -u`, its exit code recorded, and a bound on time and log size.

**The gate repeats** R1, R2, M1, M5, M6 and M7.

**Stops that go to the advisor**
- R1 fails any other set.
- An existing test fails at the head.
- S2, S3 or S4 ends complete with row 2 missing.
- A plan asks for more than 160 tiles in the harness.
- A string is shown at a moment when it is untrue and was not shown there before.
- Lead A's repair on main changed a symbol that §2 edits.

**A timed series is not owed.** The added work is one pass over the cut rows of a look's batch, only when a trim cut something. No work is added per frame, per tile batch or per row that is kept. On a reissue the tile queue is no longer held back by the look's flag, so more tile queries can run beside the look. That is a reading, not a measurement. What would show either: the time of `ingestTileBatch` for a trimmed look batch, and the tile queries counted during a look, both in the residency harness on the declared large dataset.

## §6 Instruments

Assertions only: the session's events reduced to the shown sentence, the resident ids, and the ingest's result. No measurement.

## §7 Declared values and ceilings

- **No new product constant.** Test-only values: cap 7; at most 160 tiles in one plan.
- **Size**, insertions plus deletions by `git diff --numstat <base> HEAD`:

| File | At most |
|---|---|
| `frontends/shell/src/canvas/tileIngest.ts` | 40 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 35 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 25 |
| `frontends/shell/src/canvas/extent.ts` | 12 |
| `frontends/shell/src/canvas/tileIngest.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.firstLookPlace.test.tsx` | 420 |
| **In all, 6 files: product 112, tests 510** | **622** |

- An overrun is recorded as class 8, with this section not edited. Past 700, stop.

## §8 Block on sight

1. Any line of `residencyStatus.ts`, `App.tsx`, `tileResidentSet.ts`, `tileViewportStreamManager.ts` or `KNOWN-LIMITATIONS.md` is in the diff.
2. A word of a string, or code that builds a shown line, changes.
3. A tile's trim is judged by place.
4. An unknown view, or an auto-fit still to come, is read as "outside".
5. `overBudget`, the partial mark, the cap or the order of admission changes.
6. The repair of leads B and C, or of lead A, is not beneath the branch.
7. An existing test is changed or removed, or any `skip`, `todo` or `fails` is added.
8. A new parameter or field has no product caller or reader.
9. The new session test calls `ingestTileBatch` or `TileResidentSet` itself, or replaces more than §3's mocks.
10. Anything of choice 2, of item 90 or of `release/v0.2`.
11. A claim beyond §1, a performance claim, or a `verify-mutation` run called an observation.

## §9 Gates

Four: two on this form, two on the build.
- **Architect, on the form:** §1 against §2; ADR-028 and ADR-010 rules 5 and 6; the facts of §0.4 at the base; §8's list as complete.
- **Reviewer, on the form:** each test against its claim; each mutation against its test; the red set of §4.3; the area sum of §7.
- **Architect, on the build:** docs/01 principles 7 and 8, ADR-006, ADR-010, ADR-028, and §8 item by item. The seam from ingest to canvas to session is read on both sides, and S1 is its test from the real shape.
- **Reviewer, on the build:** the full diff and each test; the repeats of §5; the four posture lines; the three rules.
- **Both build gates** say in so many words: no word of a string changed, and no code that builds a shown line changed.
- **Operator:** no walkthrough row. The case needs a look past the render budget whose cut rows all lie outside the view, which a person cannot set up on purpose.

## §10 Amendments

*Opens empty; append-only.*

---

End of the form.

**KNOWN-LIMITATIONS.**
- **This piece changes none.** Item 7's sentences stay true. Item 90 already states case 4.
- **Owed by main, not by this piece:** a line beside item 9, on what the status line says after a view query is refused. Named, not worded.

---

# ITEM 4. THE POSTURE

| Part | Word | Reason |
|---|---|---|
| docs/09 | changes nothing | No grant, socket, credential, predicate or log is touched. The change is a comparison of boxes already in the page's memory. |
| Admission of a consumer (ADR-019, ADR-020) | changes nothing | No ticket, origin, token or handshake is touched. Every tile query still goes through the same mint and redemption. |
| The page's calls, commands, `capabilities/` | changes nothing | No command or permission is added, removed or given another argument. The number of tile queries can differ on a reissue. |

---

# ITEM 5. THE ORDER WITH THE OTHER PIECES

| Piece | Files shared with choice 1 | Order |
|---|---|---|
| B and C repair | `WorkingCanvas.tsx`, `candidateArmSession.ts` | On main first. Required for the claim. |
| Lead A's repair | Not known, its form is not written. By reading, probably the same two. | On main second. Required for the claim. |
| **Choice 1** | — | Third |
| Covering-value fix, the shell's half | `WorkingCanvas.tsx`, `candidateArmSession.ts`, `tileIngest.ts` | After choice 1. It adds held rows on the ingest path, and choice 1 is the smaller change there. |
| Several features under the pointer | `WorkingCanvas.tsx` only | Independent. Whichever merges second takes main in and gets a narrow read. |

The covering fix's first piece (engine, protocol, kernel) shares no file with choice 1 and can go at any time. If the advisor puts the covering fix's shell half before choice 1, case 4a closes earlier, but §0.4 must then be read again in full.

**Is choice 1 still worth its own piece? Yes.**
- The B and C repair does not end row 34's false sentence. It changes tiles, and this sentence comes from the look.
- Lead A's cause is a terminal that is forgotten. Choice 1's cause is a trim that does not know place. They share files, not a cause, a test or a claim.
- Joined, one gate would read two changes to the status path at once, against the one-piece-at-a-time rule of ADV-2026-12-22-07 item 2.

The case for joining is only one fewer main-in and one fewer pair of gates. The choice is the advisor's.

---

# ITEM 6. WHAT A READING CANNOT SETTLE

| Question | What settles it | Before the code? |
|---|---|---|
| Whether the predicted reds and greens hold | R1 to R3 | No, with it |
| Whether lead A's repair leaves §0.4 true | The architect's re-read at its merge | **Yes** |
| Whether S5 and S6 can be set up with a cap of 7 as described | Their first run on the base, where both must pass | **Yes**, as the worker's first step |
| How often real files meet this, and how long the sentence stays | An instrumented open of the declared large dataset, logging each look batch's cut rows against the view | No, not owed. No claim rests on it. |
| How much work the extra tile queries on a reissue are | The residency harness's query count during a look | No, not owed |
| Whether `release/v0.2` has the same fault | A reading of that branch | No, outside this piece |

---

# ITEM 7. OPEN POINTS

1. **The stop.** Is the claim accepted with item 90's rows excluded by name? *Default: yes.* Otherwise choice 1 waits for a repair nobody has planned, for a gap that is the same with and without it.
2. **The third ending's second half** is not true for a file with no usable covering column. *Default: its own small node, the words the human's, not in this piece.*
3. **The further honest endings** (failed; filling stopped). *Default: allow them in the claim, as §1 C2 is written.* ADV-2026-12-22-07 item 5 names three endings only.
4. **Own piece, or one with lead A's repair?** *Default: own piece, after it.*
5. **Before or after the covering fix's shell half?** *Default: before.*
6. **During a first open nothing is shown** where main shows the false sentence. *Default: accept. It is what the user sees today when nothing is cut.*
7. **Strokes and symbols that reach into the view** from a cut row outside it. *Default: accept, named in §2.6. The view's own tiles then decide what is said.*
8. **ADR-028.** *Default: no note for this piece.* The note the B and C draft proposes concerns the latch over covering tiles. It does not alter this answer, and it stays the human's to type.

---

# FILES READ

All at 3e6e5ffc in the reader worktree unless said otherwise.

**Whole**
- `state/directives/`: ADV-2026-12-22-04, -06, -07; ADV-2026-12-17-39; the human's message of 2026-12-17 on the design direction
- `D:/wt-data/c1-1222/adv-09.md`; `D:/wt-data/c1-1222/bc-form-draft.md`
- both earlier row 34 drafts of 2026-12-22 in `state/drafts/`
- `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`
- `docs/PREREGISTRATION-TEMPLATE.md`; `docs/01_Principles.md`; `docs/09_Security_and_Privacy.md`; ADR-010; ADR-028
- `frontends/shell/src/residency/`: `candidateArmSession.ts`, `residencyStatus.ts`, `candidateArmSession.realIngest.test.tsx`
- `frontends/shell/src/canvas/`: `tileIngest.ts`, `tileResidentSet.ts`, `extent.ts`, `viewportBbox.ts`, `tileGridConstants.ts`
- `frontends/shell/src/streaming/tileViewportStreamManager.ts`; `frontends/shell/src/testUtils/attributeBatchIpc.ts`

**In part**
- the probe report on the leads beside row 34 (all but a middle stretch of its first test source)
- `frontends/shell/src/canvas/WorkingCanvas.tsx` (the handle's interface, `anyPartialInView`, and `fitToBounds` to `applyTileViewportContext`)
- ADR-019 and ADR-020 (each to the start of its decision)
- `engine/src/stream.rs` (`build_sql`)
- `KNOWN-LIMITATIONS.md` (items 7, 8, 9, 64, 90, 105, and the headings)
- `governance/PLAN.yaml` (the nodes named here and the covering nodes)
- the covering-value design packet of 2026-12-21 (sections 1, 2 and most of 3)

**By search only**
- `kernel/src/skp.rs`; `frontends/shell/src/canvas/decodeBatch.ts`; `frontends/shell/src/streaming/transport.ts`; `frontends/shell/package.json`; the e2e scripts
- the names and stubs in `candidateArmSession.test.ts`, `candidateArmSession.refusal.test.ts` and `tileIngest.test.ts`
- the consult on the covering fix's fourth block

**Files changed:** none. **Commands and tests run:** none.

REPORT PATH: state/drafts/2026-12-22-c3-row-34-choice-1-the-first-look-judges-place-with-the-third-ending-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's second form for row 34's choice 1, with the third ending of ADV-2026-12-22-07 item 5, whole as it arrived, its lines without the two-space indent the message frame adds (33997 bytes, sha256 ae834401445eb5f886a99a4c69c382a977daf291dc01d125cb45a3734dd52da8). It stops at its claim for the rows KNOWN-LIMITATIONS item 90 already declares, and its form is written whole with those rows left out of the claim by name. A draft for the advisor: nothing of it is committed as a form and no gate has read it. By reading alone, at 3e6e5ffc, on the drafts of the two repairs that come before it.*
