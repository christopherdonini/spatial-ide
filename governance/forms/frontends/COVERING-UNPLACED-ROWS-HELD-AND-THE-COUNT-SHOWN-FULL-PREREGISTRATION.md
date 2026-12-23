**Title:** The covering fix's shell half: the unplaced rows held across views and the count shown (P-B)
**Node:** `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`
**Form:** full. **Branch and pull request:** one, shared with P-A (ADV-2026-12-21-10 item 2)
**File:** `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-07 item 5; ADV-2026-12-22-08; ADV-2026-12-22-21; ADV-2026-12-22-23 (the strings S1, S2a and S2b); ADV-2026-12-22-30 item 2, point 5, and ADV-2026-12-22-33 (the pieces before this one); ADV-2026-12-22-35 items 6, 7 and 9; ADV-2026-12-22-40 (both form gates, and the string S3); ADV-2026-12-22-42 (the four points of the joined list); ADR-034 Decision 4 (b) and its Note; ADR-038; ADR-006 class 1; ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes; docs/01 principles 7 and 8
**Base:** *P-B's base* is one commit: P-A's last commit, made after the branch has taken in a main that holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The first amendment names it before any code. "Red", the build diff and the "Base" of the timed runs all mean this commit. Before the first commit of code the facts of §0 are read again there, by symbol. A fact that no longer holds goes to the advisor.

## §0. Disclosure

**Facts, by symbol:**
- F1. `build_sql`'s area comparisons drop a first-kind row without a word.
- F2. `emitResidencyStatus` sends the complete reading when the tiles are complete. It knows nothing of those rows.
- F3. `pushTileBatch` sets the anchor and starts the one-shot fit for any key.
- F4. The tests of `isFillComplete` and `settledState` are the only gates before the complete sentence.
- F5. `nextResidencyStatus` rebuilds each status from named fields.
- F6. The engine gives a dataset at most four `Stream` leases and four `Admission` leases. Tiles use at most three of each. A query with a filter takes an `Admission` lease first, then its `Stream` lease. The statement is never asked for while a first look runs, so it takes the look's place in that count. A cancelled stream gives its lease back a moment later (§2.9).
- F9. After the B and C repair a tile keeps the ids of the rows it lost, and `markTileComplete` clears the trim mark alone.
- F10. `describe`'s `covering_bbox` is true exactly where the engine holds a usable box column.
- F7. `wire.ts` reads an unknown terminal code as `DecodeFailed`.
- F8. After P-A every other stream still stops by name at a row it cannot read. A file with such a row among the first look's 10,000 rows therefore still fails its first look.

**Hypotheses:**
- H1. The untiled look returns the file's first 10,000 rows in file order. The end-to-end file rests on it; E3 fails by name if it does not hold.
- H2. When the first tiles have ended, at least one lease is free.
- H3. The held rows cost no more a frame than the same number of tile vertices.
- H4. At most twelve existing test files need the default answer.

**What the trial does not show** is said in ADV-2026-12-22-08 item 4. §0 of P-A's form carries that passage, and it holds here unchanged.

**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, or the stream was stopped at the share; in the second case no count is known.

## §1. What this form may and may not claim

| # | Claim | Falsified by |
|---|---|---|
| C1 | At rest, every unplaced row the statement returned within the share and the render budget is drawn | a row absent in S2 or E1 |
| C2 | Those rows stay through pans and zooms, with no second ask | a row gone, or a second statement, in S2 or E2 |
| C3 | The statement is asked for once in a generation, after a plan and after its tiles, however the last tile ended; again only under §2.4 | S1, S2, S8, S9, S17 or U1 |
| C4 | While it is outstanding no complete sentence is shown | S3 |
| C5 | While the count is above zero, or more rows exist than are held, no status line says or implies that every row is drawn | T1, S4, S5 or E3 |
| C6 | While the statement stands answered (§2.4), the count, where it is known, and the limit fact stand in every reading at rest but the one after a Cancel | T2, S4, S5 |
| C7 | The held rows never pass their share; a cut there is said and stops the stream | I1, I2, S6 |
| C8 | A cut by the render budget reads as the render budget and is asked again after each later plan whose tiles ended with the over-budget flag down, at most once a plan | S7 |
| C9 | A statement that failed, was lost, or was refused for any reason but the missing box column (C10) reads as a failed load, never as the budget, and is asked again | S8, S15 |
| C10 | A file with no usable box column ends on today's sentence for areas not loaded. Where describe says the column is not there the statement is not asked for; where only the engine's refusal says so, it is asked for once | S9, A1 |
| C11 | A row lost with its owner forbids the complete sentence, is asked for again and comes back | S13 |
| C12 | The rows feed Zoom to layer, never the frame and never the automatic fit | Z1, S14, E5 |
| C13 | Cancel, also while its ticket is minted, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12, S16 |
| C14 | A code 6 frame of any other length or flag is a decode failure | W1 |

**May not claim:** any docs/08 figure not measured here; any gain of statement B without its limits; that rows past a limit are sound; that every unreadable geometry is counted (P-A's guards leave some out); that an export or a bundle of Current view is mended; anything for the baseline arm (dev only), macOS or Linux.

## §2. The change

**2.1 `streaming/transport.ts`, `streaming/wire.ts`.** `Terminal` becomes a union. The second member is `{ kind: "CompletedCounted"; detail: ""; unread: bigint; rowLimitReached: boolean }`. `decode` tests code 6 before the lookup: exactly 10 bytes; bytes 1 to 8 as a big-endian u64, kept a `bigint`; byte 9 is 0 or 1. Anything else is malformed. `TERMINAL_KINDS` is not edited. The mirror comment is brought up to date.

**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.

**The readers of a completed end,** searched over `frontends/shell/src`: `App.tsx` (the baseline arm), `candidateArmSession.ts` (the tiles' terminal, with lead A's `tilesEndedShort`, and the first look's) and `table/tableSource.ts`. None of them asks for the statement, so none changes. A code 6 end that reached one of them is not a completed end there. The statement's own sink is the only one that accepts it. The type `TerminalKind` gains the member; the lookup `TERMINAL_KINDS` does not.

**2.3 The canvas.**
- `tileGridConstants.ts`: `UNPLACED_ROWS_TILE_KEY`.
- `limits.ts`: `MAX_UNPLACED_ROWS_VERTICES = 1_000_000`, with its reason.
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`, beside the parameter row 34's choice 1 adds. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result then carries `overTileLimit?: true`; this cut by itself never sets `overBudget`. Where what is left still does not fit the render budget, the result carries both. The anchor is still taken from the batch as decoded.
- `WorkingCanvas.tsx`: the key is reserved. `pushTileBatch` passes the limit for this key alone, never starts the automatic fit for it, and returns `overTileLimit`. `applyTileViewportContext` adds the key to its extra protected keys on every call. The session's call is unchanged.
- `tileResidentSet.ts` is not edited.

**2.4 `residency/unplacedRows.ts`, new, pure.** The state of one generation:

```
type UnplacedRows =
  | { kind: "due" }
  | { kind: "running"; stream: string | null }              // null while the ticket is minted
  | { kind: "answered"; unread: bigint | null; more: boolean } // null: stopped at the share, no count
  | { kind: "cut-by-budget" }
  | { kind: "failed" }                                       // failed, refused or lost
  | { kind: "unavailable" };                                 // no usable box column
```

and two functions:
- `isUnplacedRowsDue(state, { lost, overBudget, attemptAllowed })`: false without `attemptAllowed`; else true for `due`, for `failed`, for `cut-by-budget` while the manager's over-budget flag is down, and for an answered state that lost a row and has no `more`. `hasHeadroom` is not read: tiles out of view stay held until room is needed, so the total can stay near the ceiling for good after a cut, although those tiles can be let go. The price is one more statement after each such plan;
- `unplacedFacts(state)`: the count and `more`, or nothing.

**2.5 `residency/candidateArmSession.ts`.**
- `askUnplacedRowsIfDue()`, called at the five rest points before `syncScanLiveness` and `emitResidencyStatus`: the end of a plan; a tile's terminal; a dropped tile (`onTileDropped`); the end of a look that followed a plan, a refusal at its mint or its attach included; and the end of `ingestAndMaybeEstablishFrame`, where the session may just have stopped the last tracked tile at the render budget by its own `cancelTile`, which brings no terminal. It asks only when all of these hold: a plan has run in this generation, and no Cancel since; no tile is tracked; no look is running or being minted; the session is neither stopped nor ended; the state is due. It sets `running` before any await, so the status and the scan see it at once.
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation) and, last, the attempt; then the sink. The attempt is a number that every ask and every `cancelUnplacedRows` raises. A ticket whose attempt is no longer the current one is cancelled and its stream never started.
- **A refusal of the current attempt,** at the mint or the attach: one that says the session ended goes to `manager.notifySessionEnded`; `engine.no_covering_bbox` gives `unavailable`; any other gives `failed`.
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone cancels the stream and gives `answered` with no count and `more`. The manager's budget flag is not touched.
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`. A terminal of an earlier attempt changes no state.
- **After each change of state,** by its terminal, by either cut or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another.
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`. It raises the attempt, also while a ticket is being minted. It takes `running` back to `due` and leaves every other state. A reissue then starts the new generation's state: `due`, or `unavailable` where the box column is not there. After a Cancel nothing is asked for until the next plan.
- **The readers.** `hasOutstandingWork` is also true while the state is `running`. `currentSettledState` is not settled in `running`, nor in a `due` that may still be asked, and takes `failed` as a failure. `isFillComplete` also needs `answered` and no row lost. `emitResidencyStatus` follows the order of §2.6: the manager's over-budget flag is told at any time, as today; a `cut-by-budget` state sends the over-budget status only at rest, with its settled ending.
- ***Lost*:** the state is `answered` without `more`, and the canvas holds the key resident (`isTileResidentInCandidateSet`) and not complete. With `more` the key is partial by the limit, nothing is read as lost, and the limit fact stands.
- **Not written:** a failed statement writes neither `failedCoveringTerminals` nor `tilesEndedShort`, and no mark on the canvas.
- **No sentence outlives its cause.** The new reading, and an over-budget status sent for the statement's cut alone, set `standingWithinBudgetComplete`, as lead A's repair does for the failure sentence. The existing send of `candidate-fill-progress` then clears them when a plan leaves tiles to fetch or the statement is asked again. The send that follows a plan which took the over-budget flag down is made when that plan leaves tiles tracked, as today, and also when it leaves the statement running. Where a look was still running at that plan, the same send is made when the statement is asked for at the end of that look, if the flag is still down.
- Each plan allows one attempt. A new generation starts with none made.
- **Only where the column is there.** `CandidateArmSessionDeps` gains `hasUsableCovering?: boolean`; absent reads as true. `App.tsx` passes `describe`'s `covering_bbox`. Where it is false the state is `unavailable` from the start of every generation and the statement is never asked for. The engine's refusal `engine.no_covering_bbox` stays as a second guard and gives `unavailable` too; it is then not asked for again in that generation.
- Log lines: `candidate-unplaced-rows-terminal`, `candidate-unplaced-rows-cut`, `candidate-unplaced-rows-refused`. They state facts of the stream only.

**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint | null; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives S1 in place of the complete sentence and adds S2a or S2b, and S3.

**The strings.** The words are the advisor's and stand here only; the rest of this form names them by label. Each is the text between its two fence lines, with no line break at its end. `<n>` stands for a number the code supplies.

S1, the reading in place of the complete sentence (ADV-2026-12-22-23):
```
Filling has finished for this view. <n> features loaded, including any outside the view.
```

S2a, the count, when it is 1 (ADV-2026-12-22-23):
```
1 row could not be read and is not drawn.
```

S2b, the count, when it is above 1 (ADV-2026-12-22-23):
```
<n> rows could not be read and are not drawn.
```

S3, the limit fact (ADV-2026-12-22-40 item 2):
```
More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
```

S2a, S2b and S3 each follow the sentence before them after one space. Where a count and the limit fact both stand, the count comes first. S1 never stands alone.

**The order.** The first line that holds is taken. Before any plan the readings are today's.

| # | At | Shown | The facts beside it |
|---|---|---|---|
| 1 | after a Cancel, until the next plan | today's sentence for a stopped fill | no |
| 2 | the manager's over-budget flag is up, at any time | today's over-budget sentence, with its ending where it has one | yes, when answered |
| 3 | work outstanding: a tile, the look or the statement, or a camera change not yet planned | nothing new; a standing sentence of §2.5's last rule on sentences is withdrawn when the session next works out the status; a camera change alone does not do so before its plan | no |
| 4 | `cut-by-budget` | today's over-budget sentence with its settled ending | none to say |
| 5 | a tile, the look or the statement failed | `SETTLED_PARTIAL_FAILURE_TEXT` | yes, when answered |
| 6 | a tile not whole, a row lost, or `unavailable` | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | yes, when answered |
| 7 | answered, with a count above zero or `more` | S1 | yes |
| 8 | answered, a count of zero, no `more` | today's complete sentence | none to say |

**2.7 Declared unchanged:** `App.tsx`, but for the one member of §2.5 that hands describe's `covering_bbox` to the session; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; the words of every sentence shown today; commands and `capabilities/`.

**2.8 The three design rules** (the human's message of 2026-12-17, verbatim; ADV-2026-12-17-39 item 4):
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button changes.
- "Scrolling never changes a control that is not open." Kept: only the status line's text changes, after the work a pan already starts. No control changes.
- "Opening a tool never moves the map." Kept: no tool is opened, and the late rows never start the automatic fit (Z1, E5).

**2.9 The leases.** The statement holds one `Stream` lease. With three tiles of a later plan that is four, the ceiling: the Table, an export or a publish can then be refused by name. With a filter it takes one `Admission` lease first, beside at most three tile checks: four, the ceiling. Inside the round trip of a reissue the leases of the cancelled streams can still be held while the new look asks for its own, and the new look can then be refused by name (§5's gaps, Q5). A refusal of the statement itself gives `failed`. `kernel/README.md` takes the statement into its count of both classes.

**2.10 ADR-028.** A note is enough: the piece adds declared exceptions and takes back no decision. The note's words are the advisor's, ruled as a fence before the merge request from the architect's report with the joined list. This form holds no text of it.

**2.11 The order of the commits.** This form, before any code; the amendment that names P-B's base; `transport.ts` and `wire.ts` with W1; the client and the canvas with their tests; `unplacedRows.ts`, `residencyStatus.ts`, the session and the one member of `App.tsx` together with their tests; the generators, the new suite and `console.mjs`; `kernel/README.md`, the walkthrough and the KNOWN-LIMITATIONS drafts; the timed runs' record; then ADR-028's note at the end of that file, once its words are ruled and before the build gates. Both build gates check the note clause by clause against the code. A clause found untrue goes to the advisor.

## §3. Fixtures

| Fixture | Content | Expected |
|---|---|---|
| in tests | batches by `attributeBatchIpc`, both ceilings lowered in the file as `candidateArmSession.realIngest.test.tsx` does | written beside each step |
| the terminal in tests | the 10 bytes of P-A's §2.4, through the real `FrameDecoder` | the two facts |
| `unplaced-clean.parquet` | 12,000 polygons with an `id` column; no two overlap. The first 11,000 are sound. The last 1,000 are first-kind in five forms (a NULL struct, a NULL member, NaN, infinite, reversed), with sound geometry in one cluster outside the extent of the others. NaN and plus infinity stand in the smallest x, so main's comparisons leave those rows out | count 0; the cluster is drawn |
| `unplaced-counted.parquet` | the same, and 3 more rows with a NULL struct whose geometry the polygon decoder refuses, so no tile meets them | count 3 |
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |

The two end-to-end files come from ignored generators in `kernel/tests/manual_walkthrough_fixtures.rs`, on drive D:. The suite checks their sha256 before and after.

## §4. Tests and mutations

"Red" is the predicted result of the test's body at P-B's base. "Absent" means that something the test names is not there: a function, a parameter, a field or a constant. A result at the base then says nothing.

| # | File | Name | There |
|---|---|---|---|
| W1 | `wire.test.ts` | `a terminal frame of code six decodes to its count and its limit fact, and any other length or flag is a decode failure` | red |
| K1b | `client.test.ts` | `viewportQuery sends unplaced_rows true only when it is asked to` | red |
| I1 | `tileIngest.test.ts` | `a tile limit cuts a batch at a whole row, says so and raises no budget flag` | absent |
| I2 | `tileIngest.test.ts` | `a row already held costs nothing against the tile limit` | absent |
| U1 | `unplacedRows.test.ts` | `the unplaced rows are due once, and again only after a later plan and for a stated reason` | absent |
| U2 | `unplacedRows.test.ts` | `the facts are absent for a count of zero with no limit and present otherwise` | absent |
| Z1 | `WorkingCanvas.wiring.test.tsx` | `the unplaced rows never start the automatic fit and Zoom to layer reaches them` | absent |
| Z2 | `WorkingCanvas.wiring.test.tsx` | `the unplaced rows are protected at every plan` | absent |
| T1 | `residencyStatus.test.ts` (every status kind and every settled value, each with every pair of facts) | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
| T2 | `residencyStatus.test.ts` | `the count and the limit fact pass the reducer and stand beside the over-budget and the partial readings` | absent |
| A1 | `App.lateResult.test.tsx` | `the session asks for the unplaced rows only where describe says the box column can be used` | red |

**New file `candidateArmSession.unplacedRows.test.tsx`,** the real session, manager and canvas; only the kernel's boundary, the log and the instrument are mocked:

| # | Name | There |
|---|---|---|
| S1 | `the unplaced rows are asked for once, after the first plan's tiles have ended` | red |
| S2 | `a row with no usable box is drawn, stays through pans and zooms and is not asked for again` | red |
| S3 | `no complete sentence is sent while the unplaced rows are outstanding` | red |
| S4 | `a count above zero replaces the complete sentence at every rest, through pans and a new filter` | red |
| S5 | `the row limit does the same with a count of zero` | red |
| S6 | `the unplaced rows are cut at their share, stopped and said to be more than are held` | red |
| S7 | `a cut by the render budget reads as the render budget and is asked again after a later plan whose tiles fit` | red |
| S8 | `a failed, a refused and a lost statement each read as a failed load and are asked again after the next plan` | red |
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded, asks nothing when describe says so and asks once when only the refusal does` | red at its second half |
| S10 | `a Cancel stops the unplaced rows and the next camera change asks again` | red |
| S11 | `a new filter stops the running statement, drops its late batches and asks with the new filter` | red |
| S12 | `the session ended through the unplaced rows ends once` | red |
| S13 | `a repeated row is drawn once, and a row lost with its owner is asked for again and comes back` | red |
| S14 | `the unplaced rows never move the grid frame` | red at the ask |
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |
| S16 | `a Cancel while the ticket of the unplaced rows is minted starts no stream, and the next plan asks once` | red |
| S17 | `the unplaced rows are asked for when the last tile of a plan is stopped at the render budget` | red |

**Set-ups that decide the result:**
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
- S7: the cut leaves the resident total at the ceiling. The camera then moves so that tiles left behind can be let go, and the total is still at or above nine tenths of the ceiling when the statement is asked for again. The over-budget sentence is gone while that ask runs. A second part sends one batch that passes both the share and the render budget: it reads as the render budget and is asked for again.
- S8 asserts that no over-budget status is sent, and that the failure sentence is gone while the new ask runs.
- S9: in its first half the session is given `hasUsableCovering` false; in its second half it is given true and the mint is refused with `engine.no_covering_bbox`.
- S17: the session itself cancels the last tile, so no terminal comes. In a second part the statement is cut by the budget too. The view then moves to one whose tiles are all whole, so the plan takes the over-budget flag down with no tile to fetch, and the statement is asked for again. The over-budget sentence is gone while that ask runs. In a third part a look still runs when that plan is made; the sentence is gone once the look has ended and the statement runs.

**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged.

**End to end, `e2e/unplaced-rows.mjs`,** by the suite's own launch, through the real kernel and a real terminal frame:

| Step | What | At P-B's base |
|---|---|---|
| E1 | open the clean file, then pan and zoom to the cluster; at rest a pointer over a row whose struct is NULL reads its id; the complete sentence stands | **red**: the sentence stands with no row there |
| E2 | zoom in elsewhere, zoom back: the row reads again. The Console holds exactly one `viewport_query` with `unplaced_rows` true | red |
| E3 | open the counted file. From the open, through a pan and a zoom, an observer on `.residency-status` never sees the complete sentence; at rest the count reads 3 | **red** |
| E4 | on the counted file apply a filter on `id` that leaves out two of the three refused rows and nothing else, so the look's 10,000 rows stay sound: a second such query with the filter; the count reads 1 | red |
| E5 | on the clean file the shown view is the same before and after the statement's rows arrive; Zoom to layer then takes in the cluster | red at its second half |

**Mutations,** one at a time, each with its changed line in the report. "Red" names the tests that must turn red. Others may; the report names each:

| # | Change | Red |
|---|---|---|
| M1 | bytes 1 to 8 read little-endian | W1, E3 |
| M2 | the length not tested | W1 |
| M3 | the last argument of the statement's query dropped | S1, S2 |
| M4 | asked before the tiles have ended | S1 |
| M5 | `askUnplacedRowsIfDue` not called at a tile's terminal | S1, S2 |
| M6 | `running` taken for an answer of 0 by `currentSettledState` and `isFillComplete` | S3 |
| M7 | the facts not read before the complete branch | S4, S5 |
| M8 | the field not carried by `nextResidencyStatus` | T2, S4 |
| M9 | `more` ignored when the count is zero | T1, S5 |
| M10 | the tile limit not passed | S6 |
| M11 | the stream not cancelled at the share | S6 |
| M12 | a budget cut read as `answered` | S7 |
| M13 | a failure read as `answered` with 0 | S8, S15 |
| M14 | no new attempt after a plan | S7, S8, S10, S13 |
| M15 | `engine.no_covering_bbox` read as a failure | S9 |
| M16 | not cancelled in `relinquishFill` | S10 |
| M17 | none of the stream, the generation and the attempt tested in the sink | S11 |
| M18 | the session-ended test removed from the sink | S12 |
| M19 | *lost* not read | S13 |
| M20 | the key not added to the protection | Z2 |
| M21 | the fit guard removed | Z1 |
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |
| M23 | a budget cut asked again only with `hasHeadroom` | S7 |
| M24 | no ask at the end of `ingestAndMaybeEstablishFrame` | S17 |
| M25 | the attempt not compared after the mint | S16 |
| M26 | `overTileLimit` tested before `overBudget` | S7, second part |
| M27 | *lost* read although `more` holds | S5, S6 |
| M28 | `App.tsx` passes true whatever describe says | A1 |
| M29 | `hasUsableCovering` not read by the session | S9, first half |
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |

## §5. Predictions, invalidators, gaps

**Predictions:**
- P1. E1 and E3 are red at P-B's base at their named assertions and green at the head.
- P2. S and P show today's complete sentence at rest, later than before.
- P3. BA ends on the new reading with the limit fact: its rows pass the share.
- P4. No existing assertion changes its meaning.

**Invalidators (stop, to the advisor):**
- the probe of §6 finds more existing tests to change than §7 allows;
- a statement is refused for want of a connection on an ordinary open with nothing else running;
- `tileResidentSet.ts` must change, or `App.tsx` beyond the one member of §2.5;
- a stop condition of §6 is met.

**Gaps, stated:**
- a user who never stops moving waits for the rows; no complete sentence is shown meanwhile;
- while the queue is stalled over budget the statement waits;
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at the share, where the user is told only that more such rows were found than are loaded; at a cut by the render budget; on a Cancel; and on a failure. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
- where every row's box is broken, the map shows the first rows up to the limits, the same ones whatever the view; only a filter brings others;
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay;
- in a view whose own tiles fill the budget, the statement is read and cut again after each camera change;
- the over-budget sentence and the failure sentence speak of this view, and the rows they then stand for may lie outside it; each of the two is also named on a node;
- after a Cancel of the statement alone, the sentence for a stopped fill says that the rest of the view was not loaded, though every tile of it was; the sentence is kept, and this limit is also named on a node (ADV-2026-12-22-42 item 4);
- a statement that fails at every plan, as at a NULL id, reads the file again each time;
- Zoom to layer reaches further once the rows have come, and a row with wrong coordinates widens it;
- three tiles of a later camera change and the statement hold all four stream connections: the Table or an export may then be refused by name, and so may the first look of an Apply pressed at that moment. The cell of twenty trials in Q5 looks for the last. A first look refused there goes to the advisor before the piece goes on;
- no test covers a first look let go by a batch of the statement;
- a first look that meets an unreadable row still fails (F8);
- a loss after the limit was reached is not asked for again; the limit fact already stands;
- macOS and Linux are not covered.

## §6. Instruments and runs

**Before the code, one probe at P-B's base, in a throwaway worktree, committed nowhere:** the ask is put in at the rest points and the shell's tests are run once. The list of red tests fixes the share of §7 for existing files.

**Before the build gates:** the shell's tests, type check and build; the 30 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.

**Timed runs,** by a tester, measure build, inside one shared hold, warm cache, 20 trials a cell, p50 and p95, recorded in `frontends/shell/RESULTS.md`. "Base" is a measure build at P-B's base.

| Run | File | From, to | Stop when |
|---|---|---|---|
| Q1 first pixels | S, P | open, to the first rendered batch; head against base | head's p95 is above base's by more than one tenth and by more than 50 ms |
| Q2 stable view | S, P | open, to the first sentence at rest; head against base | head's p95 is above base's by more than 150 ms on S or 600 ms on P |
| Q3 after a pan | P | camera change, to the first tile batch, with the statement running and without | the p95 with the statement is above the p95 without it by more than one tenth and by more than 50 ms |
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95, with the resident vertices of each; H3 is spoken of only where the two counts are within one tenth | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
| Q5 pool | S; P | S: 20 opens. P: 20 times an Apply pressed while the statement and three tiles run | S: any refusal for want of a connection. P: any first look refused for it; it goes to the advisor before the piece goes on |

- The figures 150 and 600 are choices, set above twice the trial's drain p95 (30.890 and 250.632 ms). They are not budgets.
- Q1, Q2 and Q4 are read against docs/08's first meaningful pixels, stable view and frame time. No claim is made where a cell is missing.
- Cancel latency is P-A's R1. No figure for it is claimed here.
- A stop met is not tuned away.

**Before the merge** the human sees, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, the sentences of KNOWN-LIMITATIONS items 31 and 56, and the exception to ADR-034 Decision 4 (b) of §5's gaps. Both build gates give the list of places from the code, with each line whole; the sentence for a stopped fill after a Cancel of the statement alone is on it. **After the merge,** the new sentences are at their next sitting.

## §7. Declared values and ceilings

Values: `MAX_UNPLACED_ROWS_VERTICES` 1,000,000; one attempt a plan; terminal code 6 with 10 bytes. P-A's row limit is used and not repeated.

| Area | Files | Lines |
|---|---|---|
| `transport.ts` 25, `wire.ts` 30, `client.ts` 8 | 3 | 63 |
| `tileGridConstants.ts` 14, `limits.ts` 14, `tileIngest.ts` 30, `WorkingCanvas.tsx` 30 | 4 | 88 |
| `unplacedRows.ts` 70, `candidateArmSession.ts` 170, `residencyStatus.ts` 60, `App.tsx` 6 | 4 | 306 |
| **Product** | **11** | **457** |
| the new session test 610, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 730 |
| `wire`, `client`, `tileIngest`, `WorkingCanvas.wiring`, `residencyStatus` tests | 5 | 365 |
| the default in existing files (at most five of the session's; `lostRows`, `failedTile`, `firstLookPlace`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`) 240, and the test A1 in `App.lateResult` 25 | 12 | 265 |
| `e2e/unplaced-rows.mjs` 330, the timing script 180, `console.mjs` 5 | 3 | 515 |
| the generators in `manual_walkthrough_fixtures.rs` | 1 | 110 |
| **Tests** | **24** | **1,985** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20, `kernel/README.md` 12 | 7 | 183 |
| **Total** | **42** | **2,625** |

**Ceilings:** product 520, tests 2,200, files 46. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. The complete sentence reachable with a count above zero, a limit reached, a lost row or the statement outstanding.
2. A failed or refused statement told as the render budget.
3. The statement asked with an area, before a frame, or twice after one plan.
4. The rows feeding the frame or starting the automatic fit.
5. `tileResidentSet.ts` or the cascade edited, or `App.tsx` beyond the one member of §2.5.
6. A cut at the share or the budget that is not said.
7. An existing assertion weakened to pass.
8. A sentence for a user written by the worker, but for the KNOWN-LIMITATIONS drafts §9 names; a string that differs from its fence in §2.6; or a line of KNOWN-LIMITATIONS items 31 or 56 touched.
9. A log line that states what the map shows or drops.
10. The trial's gain given without its limits.
11. A test that imagines the terminal instead of decoding its bytes.
12. A new command, a file under `capabilities/`, or a change to ticket, origin, session or token.
13. The pull request made ready before every line of §9's last list is met.

## §9. Gates

- **Posture, by this form:** nothing changes in what docs/09 covers; nothing changes in how the data plane admits a consumer; what the page may call changes by nothing beyond P-A's one member, which the page now also sends as true. No command, and no file under `capabilities/`.
- **No worker** is dispatched before the human's word on ADV-2026-12-22-13 is filed.
- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
- **Build gates (2):** architect, reviewer. They read `<P-B's base>...<head>` in full. What a later taking-in of main brought into that range is named and left out of that reading. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
- **Suites:** §6. **Operator:** the strings of §2.6 at a sitting, after the human's sight before the merge.

**Before the pull request leaves draft:**
- P-A's build gates passed at P-A's last commit, and P-B's at the head;
- both timed series are recorded, with no stop met;
- the new suite is green on both files, from a real code 6 frame;
- the unplaced entry, the member's true value, the counted terminal and the session's `hasUsableCovering` each have their product caller, named by line in the closing amendment;
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended in P-A's range as ADV-2026-12-22-35 item 6 fixes it, its text unchanged. The Note names no test. The test that holds its clause 5 is T1, `no status line claims every feature while a row is unread or more rows exist than are held`, in `frontends/shell/src/residency/residencyStatus.test.ts`; S4 and S5 hold it for the session and E3 for the app;
- the human has answered on the exception to ADR-034 Decision 4 (b) (§5's gaps), put to them in the one draft named below. Nothing is appended to ADR-034 for it before their word. It holds up the merge and no code (ADV-2026-12-22-42 item 1);
- the ADR-028 note is appended in the words the advisor rules (ADV-2026-12-22-21 item 2, point 10; ADV-2026-12-22-40 item 3, point 4), and both build gates have checked it clause by clause;
- the human has had, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, the sentence for a stopped fill after a Cancel of the statement alone among them, the sentences of KNOWN-LIMITATIONS items 31 and 56, and the exception to ADR-034 Decision 4 (b), from the list both build gates give (ADV-2026-12-22-40 item 4; ADV-2026-12-22-42 items 1 and 4; ADV-2026-12-22-35 item 7), and the answer is recorded;
- the words of KNOWN-LIMITATIONS items 7, 90 and 105 and of the new item are ruled by the advisor and stand in this range;
- continuous integration is green on the head with main in.

**KNOWN-LIMITATIONS:** 7, 31, 56, 90 and 105 change, and one new item is owed. Not worded here.
- **Items 7, 90, 105 and the new one** are the worker's drafts in the branch. Both build gates check each sentence, and the advisor rules the words before the merge request.
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
- **Items 31 and 56** are the human's wording. The worker touches neither.

## The custodian's note at the commit

The text above is the text of the joined list with the reviewer's sixteen pairs (40725 bytes, sha256 940472d4104ab2e05f7f6ec690ae58b54ac5e22ab9962e046ea4a0ca3a76d080), but for this note, which stands before §10. The output of the read-only reuse index, byte for byte; no gate read it, and it changes nothing in the piece:

```
$ node tools/reuse.mjs missing bbox
No prior art recorded for "missing bbox". Research it before planning an implementation.
$ node tools/reuse.mjs null geometry
capability: geoparquet-conformance-files → GeoParquet spec repo [ADOPT], geoarrow-data [ADOPT], gpq [CONCEPTUAL]   (do-not-reinvent, P0)
$ node tools/reuse.mjs status message
No prior art recorded for "status message". Research it before planning an implementation.
$ node tools/reuse.mjs partial results
No prior art recorded for "partial results". Research it before planning an implementation.
$ node tools/reuse.mjs row count
capability: stale-range-cancellation → VS Code [PORT]   (do-not-reinvent, P0)
$ node tools/reuse.mjs tile cache pin
No prior art recorded for "tile cache pin". Research it before planning an implementation.
```

## §10. Amendments

None yet.

### Amendment 1, 2026-12-23 (class 9, before any code of this piece)

By ADV-2026-12-22-48, items 1 to 6. At its share the shell stops holding rows and lets the statement run to its end, so the count arrives and is shown. The human's rider on ADR-034 adds this work.

- **Where the texts come from:** the fifteen blocks K1 to K15 of the architect's paper (`state/consults/2026-12-22-covering-piece-p-b-the-statement-at-its-share-and-the-count-shown-architect-paper.md`) and the eleven pairs N1 to N11 of the reviewer's narrow read (`state/consults/gates/2026-12-22-covering-piece-p-b-the-share-blocks-and-the-note-narrow-read-reviewer.md`). N5 is inside K12 and N3 is inside K14, so 24 changes stand below.
- **How to read them:** each OLD stands once in the sections above as committed, and NEW stands in its place. With all of them made, the sections above and the line that opens this one are 45363 bytes, sha256 d6eafc14ac7b2c672bee95d4e8341f681917ab5c0638a43dac0b2c631741ec82. The worker gets that text as a file.
- **Q4 also uses BA.** There the statement is asked again after each plan of the camera trace. The results file says in one sentence that these frame times are therefore not taken at rest and stand as a worst case. The run is unchanged.
- **The note for ADR-028:** the fence of ADV-2026-12-22-45 is appended nowhere. The advisor gives a new one, from the paper and the narrow read.
- **The new item in KNOWN-LIMITATIONS** names, as built, the cases that §5 and §9 name after this amendment, and the rows the guards leave out.
- **Both build gates** open docs/09, ADR-019 and ADR-020 for their three posture lines.
- **What does not change:** the ceilings of §7, the one shared hold, the order in which the pieces merge.

**K1**, Terms

OLD
```
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, or the stream was stopped at the share; in the second case no count is known.
```
NEW
```
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, so the count is known.
```

**N7**, §1, C1

OLD
```
every unplaced row the statement returned within the share and the render budget is drawn
```
NEW
```
every unplaced row the statement returned before a cut at the share or at the render budget is drawn
```

**N8**, §1, C6

OLD
```
the count, where it is known, and the limit fact stand in every reading at rest
```
NEW
```
the count, where it is above zero, and the limit fact, where a limit was reached, stand in every reading at rest
```

**K2**, §1

OLD
```
| C7 | The held rows never pass their share; a cut there is said and stops the stream | I1, I2, S6 |
```
NEW
```
| C7 | The held rows never pass their share; a cut there is said, and the rest of the statement is read to its end for its count and not held | I1, I2, S6 |
```

**K3**, §2.4

OLD
```
  | { kind: "running"; stream: string | null }              // null while the ticket is minted
  | { kind: "answered"; unread: bigint | null; more: boolean } // null: stopped at the share, no count
```
NEW
```
  | { kind: "running"; stream: string | null; atShare: boolean } // stream null while the ticket is minted; atShare: the rest is read and not held
  | { kind: "answered"; unread: bigint; more: boolean }     // more: the share or the row limit was reached
```

**K4**, §2.5

OLD
```
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone cancels the stream and gives `answered` with no count and `more`. The manager's budget flag is not touched.
```
NEW
```
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone sets `atShare` and leaves the state `running`: the stream is not cancelled, and each later batch of it is dropped before `pushTileBatch`, neither decoded nor held, while credit is given as for any batch. The manager's budget flag is not touched.
```

**K5**, §2.5

OLD
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`. A terminal of an earlier attempt changes no state.
```
NEW
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered` with its count; `more` is true where `atShare` was set or the terminal says that the row limit was reached. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`, also past the share. A terminal of an earlier attempt changes no state.
```

**K6**, §2.5

OLD
```
- **After each change of state,** by its terminal, by either cut or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another.
```
NEW
```
- **After each change of state,** by its terminal, by the cut at the render budget or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another. The cut at the share is not one: the state stays `running` until the terminal.
```

**N9**, §2.5, the log lines

OLD
```
They state facts of the stream only.
```
NEW
```
They state facts of the stream only: at the share, that the stream goes on and that its later batches are not decoded.
```

**K7**, §2.6

OLD
```
**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint | null; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives S1 in place of the complete sentence and adds S2a or S2b, and S3.
```
NEW
```
**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives S1 in place of the complete sentence and adds S2a or S2b, and S3.
```

**N11**, §2.10

OLD
```
ruled as a fence before the merge request from the architect's report with the joined list.
```
NEW
```
ruled again as a fence before the merge request, from the architect's paper on the share and the narrow read of it (ADV-2026-12-22-48 item 4).
```

**N2**, §3, the fixtures

OLD
```
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |
```
NEW
```
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |
| `unplaced-share.parquet` | made by a third ignored generator beside the two of the end-to-end files: 100,000 polygons with the writer and the settings of S, but `avg_vertices` 40, and the smallest x of every box NaN, as in BA. By the writer's arithmetic the first look's rows hold 419,885 vertices, and the share is passed near row 34,000, before the render budget | count 0; no row limit; the limit fact, from the share |
```

**K8**, §4

OLD
```
| S6 | `the unplaced rows are cut at their share, stopped and said to be more than are held` | red |
```
NEW
```
| S6 | `the unplaced rows are cut at their share, read to their end, counted and said to be more than are held` | red |
```

**K9**, §4

OLD
```
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
```
NEW
```
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
- S6: after the cut comes one more batch, with a row small enough for the room left under the share; it is not drawn. No cancel is sent, and no sentence at rest comes before the terminal. The terminal gives a count of 2 and no row limit; the count and the limit fact then both stand, and a later plan asks nothing. In a second part a Cancel comes between the cut and the terminal: the stream is cancelled, and the next plan asks again. In a third part the stream fails there: it reads as a failed load, and the next plan asks again.
```

**K10**, §4

OLD
```
| M11 | the stream not cancelled at the share | S6 |
```
NEW
```
| M11 | the stream cancelled at the share | S6 |
```

**K11**, §4

OLD
```
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |
```
NEW
```
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |
| M31 | a batch after the cut at the share still handed to `pushTileBatch` | S6 |
| M32 | `more` taken from the terminal's row limit alone | S6 |
```

**N1**, §5, prediction P3

OLD
```
- P3. BA ends on the new reading with the limit fact: its rows pass the share.
```
NEW
```
- P3. BA ends on the over-budget reading: the first look's rows are held already, and the render budget then leaves less than the share. `unplaced-share.parquet` ends on the new reading with the limit fact: its rows pass the share.
```

**K12 with N5**, §5

OLD
```
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at the share, where the user is told only that more such rows were found than are loaded; at a cut by the render budget; on a Cancel; and on a failure. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
```
NEW
```
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at a cut by the render budget; and on a Cancel or a failure, also past the share. After a Cancel of later work a count already known is not shown either, until the next reading at rest. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
- past P-A's row limit no further row is read, so a row there that the decoder would refuse is neither refused nor counted; the count is of the rows read, and the limit fact stands beside it;
- past the share the statement is read to its end for its count alone: the rows are sent and thrown away, the view comes to rest later, and the connection is held as long. P-A's row limit bounds those rows and not their bytes. What this costs a tile is not measured;
- a failure past the share, as at a NULL id there, reads as a failed load, and the statement is read again after each plan;
```

**N10**, §5, the gap on the four connections

OLD
```
the Table or an export may then be refused by name, and so may the first look of an Apply pressed at that moment.
```
NEW
```
the Table or an export may then be refused by name; a tile of a further camera change may be refused while the streams that change cancelled still hold theirs (it is asked for at most once more, and then the view ends on the sentence for areas not loaded); and so may the first look of an Apply pressed at that moment.
```

**N6**, §5, the gap on a loss at a limit

OLD
```
- a loss after the limit was reached is not asked for again; the limit fact already stands;
```
NEW
```
- once the statement has ended with a limit reached, a row lost from the map is not asked for again, whenever it was lost; the limit fact stands;
```

**K13**, §6

OLD
```
**Before the build gates:** the shell's tests, type check and build; the 30 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
```
NEW
```
**Before the build gates:** the shell's tests, type check and build; the 32 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
```

**K14 with N3**, §6

OLD
```
| Q2 stable view | S, P | open, to the first sentence at rest; head against base | head's p95 is above base's by more than 150 ms on S or 600 ms on P |
```
NEW
```
| Q2 stable view | S, P; `unplaced-share.parquet` | open, to the first sentence at rest; S and P head against base; the third file at the head alone, where the statement is read past the share to its end. A trial of it counts only where the limit fact stands at that rest and no over-budget sentence was sent | head's p95 is above base's by more than 150 ms on S or 600 ms on P; the third file has no stop and is reported |
```

**N4**, §9, the waiting line on the human's answer

OLD
```
put to them in the one draft named below. Nothing is appended to ADR-034
```
NEW
```
put to them in the one draft named below: the three endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure), each with the sentence the user then sees; a count already known that is not shown after a later Cancel until the next reading at rest; and the rows past P-A's row limit, which are never read and so neither refused nor counted (ADV-2026-12-22-48 item 5). Nothing is appended to ADR-034
```

**K15**, §9

OLD
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```
NEW
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; that after a Cancel a count already known is not shown until the next reading at rest; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```
