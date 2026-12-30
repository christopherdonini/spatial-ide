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

### Amendment 2, 2026-12-23 (class 9, before any code of the session)

By ADV-2026-12-23-26 item 5, ADV-2026-12-23-28 items 2 and 4, ADV-2026-12-23-29 item 5 and ADV-2026-12-23-32 items 4 and 5. The statement gives way to tiles: a plan that asks for a tile cancels a running statement first, and the statement is asked again when the map is at rest. The architect and the reviewer each read it before its commit; each found that it holds with corrections, and their points are made here.

- **The ground.** The rule declared in Amendment 2 of P-A's form was met in both cells of its group (b). One tile's first batch, beside one statement minus alone, 20 trials a cell (`kernel/RESULTS.md`, the section of P-A's added cells):

| Cell of P-A | p50 later by | p95 later by | The statement's own p50 | The rule |
|---|---|---|---|---|
| (a) S, near quarter | 12.201 ms | 19.085 ms | 21.508 ms | not met |
| (a) S, 1/64 a | 9.394 ms | 6.362 ms | 21.069 ms | not met |
| (a) S, 1/64 b | 10.392 ms | 11.037 ms | 20.728 ms | not met |
| (a) S, 1/64 c | 8.102 ms | 7.648 ms | 20.573 ms | not met |
| (b) P, near quarter | 60.844 ms | 77.920 ms | 187.185 ms | met |
| (b) BF, near quarter | 76.050 ms | 72.347 ms | 140.862 ms | met |

  On BF the statement had ended before the tile's first batch in 20 of 20 trials, and the tile was still late. So the tile loses the time in which the two run together, and the cancel goes out before the first tile is asked for.
- **Not measured there:** a tile beside a statement that decodes many rows; a cold cache; another machine.
- **How long the cancelled statement's lease is still out.** The engine gives the lease back before its own consumer sees the cancel. So the first series' figures, cancel requested to cancel observed, bound the engine's part alone, for a reader that takes its batches: p95 7.700 ms on P and 23.097 ms on BA, each the 19th of 20 values, not the longest and no ceiling. The shell cancels by the control plane's `cancel`, which reaches the producer's own token and is answered at once; the producer may then still hold the lease. The shell does not wait for that answer. So it can ask for a tile while the lease is still out, and that tile can be refused at its ticket for want of a connection when the other leases are taken. On this way the stream's terminal comes only after the lease is back. A CANCEL frame is answered by the data plane at once, and there the terminal can come first; the shell does not cancel a running statement by one. This is so for a tile today, after any cancel, and is not new with this piece.
- **What a cancelled statement's connection becomes.** It is discarded and not handed back (`engine/src/pool.rs`, `discard`). The next lease of the file takes an idle connection where one is left; where none is, it opens a new database in memory and runs the configuration statement (`configure_new`). So one of the tiles that follow can carry that cost.
- **How to read the blocks:** as in Amendment 1. Each OLD stands once in the text that Amendment 1 leaves, 45363 bytes, and NEW stands in its place. With all of them made, the sections above are 54149 bytes, sha256 6f3306bc9142c9c218b304e13b448a3229b7240adf5cb18dc0a41d34a19ebfde. The worker gets that text as a file.
- **Amendment 1's sentence on Q4** now reads: on BA the statement is asked again after each plan whose tiles have ended, and cancelled again by the next plan that asks for a tile. Its frame times are therefore not taken at rest and stand as a worst case.
- **The commits:** those that come before the session's in §2.11 go on. The session's waits for this amendment.
- **Every timed cell of this piece prints its longest trial** beside p50 and p95, and the results section records it (Y21).
- **One more document changes,** in the session's commit: `protocol/skp/SKP-V0.md`, the entry `skp/0.20`. Its sentence "The shell sends `false` and nothing in it asks for the rows yet." becomes "The shell sends `true` in a request of its own, after a plan's tiles, and `false` in every other request."
- **No string** is added or changed. One line of the session's log is new; it states a fact of the stream (Y5).
- **Of the words the advisor rules,** two gain a fact: the note for ADR-028 (that a plan that asks for a tile cancels the statement, which is asked again once those tiles have ended: one of its clauses would be untrue and three are silent, and the architect's narrow read proposes the words), and the new item of KNOWN-LIMITATIONS (Y19).

**Y1**, §1, C2

OLD
```
| C2 | Those rows stay through pans and zooms, with no second ask |
```
NEW
```
| C2 | Those rows stay through pans and zooms; once the statement stands answered with none of them lost, there is no second ask |
```

**Y2**, §1, C3

OLD
```
| C3 | The statement is asked for once in a generation, after a plan and after its tiles, however the last tile ended; again only under §2.4 | S1, S2, S8, S9, S17 or U1 |
```
NEW
```
| C3 | The statement is asked for once in a generation, after a plan and after its tiles, however the last tile ended; again only under §2.4 | S1, S2, S8, S9, S17 or U1 |
| C15 | No tile is asked for before the statement has given way: the cancel of a running stream goes out first; a ticket still being minted is given up first, cancelled when it arrives, and its stream never started. In both cases the statement is asked again once those tiles have ended. A plan that asks for no tile leaves it running | S18, S19, G1 |
| C16 | While a tile of the view was refused for want of a connection and has not been loaded since, the complete sentence is not shown | S20 |
```

**Y3**, §2.5, who cancels

OLD
```
A reissue then starts the new generation's state: `due`, or `unavailable` where the box column is not there. After a Cancel nothing is asked for until the next plan.
```
NEW
```
A reissue then starts the new generation's state: `due`, or `unavailable` where the box column is not there. After a Cancel nothing is asked for until the next plan.
- **The statement gives way.** The tile manager's options gain `onBeforeTileIssue?: () => void`, called at the head of `beginIssue`, before the tile's ticket is asked for: `onCameraChange` asks for its tiles before it returns, so a cancel after it would come too late. The session passes a function that, where the state is `running`, calls `cancelUnplacedRows()` and writes the log line on giving way, and does nothing else: no status is sent there, and the end of the plan sends it. It is the fifth caller of `cancelUnplacedRows()`, beside the four named above, and the only one that writes that line. The attempt is compared as soon as the ticket arrives, before the attach, and again after it. It is not a Cancel by the user, so the statement is asked again at the rest that follows. It is not asked for while a camera change waits for its plan (`pendingViewportChange`): the end of that plan asks. The tiles do not wait for the cancel to end. A plan that asks for no tile leaves the statement running. Rows already held stay held, and when they come again they are not held twice. A statement past its share is cancelled in the same way, and its count is read anew.
```

**Y4**, §2.5, one attempt a plan

OLD
```
- Each plan allows one attempt. A new generation starts with none made.
```
NEW
```
- Each plan allows one attempt. A new generation starts with none made. The statement a plan cancels was the attempt of an earlier plan, so that plan's own attempt is still to be made.
```

**Y5**, §2.5, the log lines

OLD
```
- Log lines: `candidate-unplaced-rows-terminal`, `candidate-unplaced-rows-cut`, `candidate-unplaced-rows-refused`.
```
NEW
```
- Log lines: `candidate-unplaced-rows-terminal`, `candidate-unplaced-rows-cut`, `candidate-unplaced-rows-refused`, `candidate-unplaced-rows-gave-way` (cancelled because a tile is asked for; with the stream's handle, or that its ticket was being minted).
```

**Y6**, §2.7

OLD
```
the session; the tile manager; the first look and its limit;
```
NEW
```
the session; the tile manager, but for the one option of §2.5 and its one call; the first look and its limit;
```

**Y7**, §2.9

OLD
```
The statement holds one `Stream` lease. With three tiles of a later plan that is four, the ceiling: the Table, an export or a publish can then be refused by name. With a filter it takes one `Admission` lease first, beside at most three tile checks: four, the ceiling. Inside the round trip
```
NEW
```
The statement holds one `Stream` lease, and no tile is asked for while its state is `running`. After a plan has cancelled it the lease can still be out for the time of the cancel. Where its ticket was still being minted, the lease can be out, and the engine can read for it beside the tiles, until the ticket has come and its cancel has taken effect. "That time" below means either. With the three tiles of that plan that is four, the ceiling, so the plan's own tiles fit. A tile is refused only where something else holds a lease in that time: the Table, an export, a publish, or a tile cancelled a moment before; the Table, an export or a publish that asks in that time can be refused by name in its place.
- **A tile is refused at its ticket,** with `engine.connections_exhausted`: `viewport_query` takes the `Stream` lease before it mints the ticket. The manager asks for the ticket once more by itself, as soon as it has room, which can still be inside that time; not while the over-budget flag is up. A tile refused again, or not asked for once more, is dropped (`onTileDropped`) and is not whole (`isTileWhole`), so the view never ends on the complete sentence: it ends on the sentence for areas not loaded, or on the over-budget or the failure sentence where §2.6's order puts one of them first; the tile is asked for again at the next plan and not before. The statement is asked for at that rest as at any other.
- **At the data plane's own ceiling** of four streams a tile ends with a failed terminal and is recorded as any failed tile (`failedCoveringTerminals`, `tilesEndedShort`): the failure sentence, and asked for again at the next plan.
- **With a filter** the statement takes one `Admission` lease first, while its ticket is minted, beside at most three tile checks: four, the ceiling. A refusal there has the same code and the same end.

Inside the round trip
```

**Y8**, §4, the session's tests

OLD
```
| S17 | `the unplaced rows are asked for when the last tile of a plan is stopped at the render budget` | red |
```
NEW
```
| S17 | `the unplaced rows are asked for when the last tile of a plan is stopped at the render budget` | red |
| S18 | `a plan that asks for a tile cancels the running statement first, and the statement is asked again once the tiles have ended` | red |
| S19 | `a plan that asks for no tile leaves the running statement alone` | red |
| S20 | `a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan` | red at the ask |

G1, in `tileViewportStreamManager.test.ts`: `the owner is told before each tile's ticket is asked for, from a plan, from the queue and after a refusal`. At the base: absent.
```

**Y9**, §4, the set-ups

OLD
```
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
```
NEW
```
- Where a test moves the map and expects no second ask, the statement has ended before the move. E4 counts the queries that carry its filter: E3's pan may have made the statement of the open be asked twice.
- S18 reads one list of the calls at the kernel's boundary: the statement's cancel stands before the first tile's ticket. The plan asks for more than three tiles, and the second ask comes after the last of them has ended. Rows the statement had brought are still drawn while those tiles run, before the second statement brings any, and are drawn once at the end. A late batch of it and its late terminal, a `ProducerFailed` with the engine's cancelled text, change nothing, whether they come while the tiles run or after the second ask. The log line on giving way is written once. A tile that ends while a camera change waits for its plan asks for no statement. No sentence at rest comes before the second statement has ended. In a second part the plan comes while the statement's ticket is minted: that ticket is cancelled when it arrives and its stream never started. In a third part the plan comes past the share: the second statement's count and the limit fact stand at the end.
- S19: the move is to a view whose tiles are all whole. No cancel is sent, and the first statement's answer stands.
- S20: a tile of the plan that cancelled the statement is refused at its ticket with `engine.connections_exhausted`, twice. At rest, with the statement answered, the sentence for areas not loaded stands and not the complete one, and nothing asks for that tile until the next plan. The next plan asks for that tile again, and once it is whole the complete sentence comes. In a second part it is refused once and then served: the complete sentence comes with no further plan.
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
```

**Y10**, §4, the end-to-end steps

OLD
```
| E1 | open the clean file, then pan and zoom to the cluster; at rest
```
NEW
```
| E1 | open the clean file and wait for the first sentence at rest, then pan and zoom to the cluster; at rest
```

**Y11**, §4, the mutations

OLD
```
| M32 | `more` taken from the terminal's row limit alone | S6 |
```
NEW
```
| M32 | `more` taken from the terminal's row limit alone | S6 |
| M33 | `beginIssue` does not call the option | G1, S18 |
| M34 | the statement cancelled when `onCameraChange` has returned, not before the first ticket | S18 |
| M35 | the statement cancelled at the head of every plan | S19 |
| M36 | giving way taken for a Cancel by the user: nothing asked until the next plan | S18 |
| M37 | a tile the manager has dropped counted as whole (in `onTileDropped`) | S20 |
| M38 | the rows held are let go when the statement gives way | S18 |
| M39 | the log line on giving way never written | S18 |
```

**Y12**, §5, the predictions

OLD
```
- P4. No existing assertion changes its meaning.
```
NEW
```
- P4. No existing assertion changes its meaning.
- P5. Q3's stop is not met. On P a stream already running and the tiles run together for no longer than the cancel takes, and its p95 there is 7.700 ms. Where the ticket was still being minted they run together longer; those trials are told apart by the log line.
- P6. In Q3 no tile is refused for want of a connection.
```

**Y13**, §5, the gap on a map that keeps moving

OLD
```
- a user who never stops moving waits for the rows; no complete sentence is shown meanwhile;
```
NEW
```
- a user who never stops moving waits for the rows; no complete sentence is shown meanwhile. Each plan that asks for a tile ends a running statement, which then starts from its beginning at the next rest. Rows it had brought stay. Where the statement takes longer than the user's pauses, its last rows and its count come only once the map is left at rest;
```

**Y14**, §5, the gap on the cost past the share

OLD
```
P-A's row limit bounds those rows and not their bytes. What this costs a tile is not measured;
```
NEW
```
P-A's row limit bounds those rows and not their bytes. No tile runs beside it: the statement gives way there too;
```

**Y15**, §5, the gap on the four connections

OLD
```
- three tiles of a later camera change and the statement hold all four stream connections: the Table or an export may then be refused by name; a tile of a further camera change may be refused while the streams that change cancelled still hold theirs (it is asked for at most once more, and then the view ends on the sentence for areas not loaded); and so may the first look of an Apply pressed at that moment.
```
NEW
```
- for the time of the cancel, three tiles and the statement a plan has cancelled hold all four stream connections. The Table or an export may then be refused by name. So may a tile, where one of those already holds a connection or a further camera change has just cancelled tiles: it is asked for once more, and refused again it leaves the view on the sentence for areas not loaded until the next plan (§2.9). So may the first look of an Apply pressed at that moment.
```

**Y16**, §6, run Q3

OLD
```
| Q3 after a pan | P | camera change, to the first tile batch, with the statement running and without | the p95 with the statement is above the p95 without it by more than one tenth and by more than 50 ms |
```
NEW
```
| Q3 after a pan | P | a camera change that leaves tiles to fetch, to the first tile batch: with a statement running at the change and so cancelled by the plan, and with none. A trial of the first kind counts only where the log line on giving way stands in it with the stream's handle; one that does not is made again and counted, and its time to the first tile batch is printed; more than 20 made again goes to the advisor. Those whose ticket was still being minted are printed apart. Reported with no stop, in either kind: for the plan's first three tiles, from each ticket asked for to the ticket arrived, the longest of the three; the cost of a new connection in place of the discarded one falls there. Both kinds go to the same view, from a new generation. Reported with no stop: from that camera change to the count at rest. Every refusal of a tile for want of a connection is printed, in either kind; one such refusal goes to the advisor before the piece goes on | the p95 with the statement is above the p95 without it by more than one tenth and by more than 50 ms |
```

**Y17**, §6, run Q5

OLD
```
P: 20 times an Apply pressed while the statement and three tiles run |
```
NEW
```
P: 20 times an Apply pressed at once after a plan has cancelled the statement and asked for three tiles; a trial counts only where the log line on giving way and three tile queries come before the Apply's own query and none of those tiles has ended, one that does not is made again and counted, and the time from that line to the Apply's query is printed |
```

**Y18**, §8, sight 3

OLD
```
3. The statement asked with an area, before a frame, or twice after one plan.
```
NEW
```
3. The statement asked with an area, before a frame, or twice after one plan; or left running, or cancelled only afterwards, when a tile is asked for.
```

**Y19**, §9, the new item

OLD
```
that after a Cancel a count already known is not shown until the next reading at rest; the geometries left out
```
NEW
```
that after a Cancel a count already known is not shown until the next reading at rest; that a map moved again and again shows no count until it rests; the geometries left out
```

**Y20**, §6, before the build gates

OLD
```
the 32 mutations;
```
NEW
```
the 39 mutations;
```

**Y21**, §6, the timed runs

OLD
```
warm cache, 20 trials a cell, p50 and p95, recorded in `frontends/shell/RESULTS.md`.
```
NEW
```
warm cache, 20 trials a cell. Every timed cell prints p50, p95 and its longest trial (ADR-018, item 3), and all three are recorded in `frontends/shell/RESULTS.md`.
```

**Y22**, §5, the gap on the count that is not shown

OLD
```
at a cut by the render budget; and on a Cancel or a failure, also past the share.
```
NEW
```
at a cut by the render budget; on a Cancel or a failure, also past the share; and where a plan that asks for a tile has cancelled it, until the statement asked again has ended.
```

**Y23**, §9, what the human is asked

OLD
```
the three endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure)
```
NEW
```
the four endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure, and a plan that asks for a tile, there until the statement asked again has ended)
```

**Y24**, §9, the product callers

OLD
```
the counted terminal and the session's `hasUsableCovering` each have their product caller
```
NEW
```
the counted terminal, the session's `hasUsableCovering` and the tile manager's `onBeforeTileIssue` each have their product caller
```

**Read again and unchanged:** F6 and H2 of §0; §2.4; the five rest points and the readers of §2.5; the order of §2.6; S7, S10, S13 and S17; E3; the gaps on the render budget; Q1, Q2 and Q4.

**Size, against §7's ceilings.** Product: about 30 lines more and one file, `tileViewportStreamManager.ts`: about 487 of 520 lines, 12 files. Tests: 225 to 290 lines more and one existing file, `tileViewportStreamManager.test.ts`: 2,210 to 2,275 by §7's table, to which Amendment 1's third generator and the longer S6 come. So the ceiling of 2,200 will be passed; that is class 8, as §7 says, and §7 is not edited. Files: 45 of 46, with `protocol/skp/SKP-V0.md`.

### Amendment 3, 2026-12-24 (before any code of the session; one test that stands in this piece or in another)

By ADV-2026-12-24-53 item 4 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-53-a-failed-load-says-its-cause-the-one-ruling-after-both-form-gates.md`). The piece of the form `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md`, a failed load says its cause, gives the session a callback `onLoadFailed` for a failed first look and a failed tile. The failure of this piece's own statement is neither and makes no call of it.

- **Test LB7,** in `candidateArmSession.loadFailed.test.ts`: a statement that starts and fails makes no call of `onLoadFailed`. Mutation: put the call in the statement's sink. It is written by whichever of the two pieces lands second, so it is this piece's only if that one has merged first.
- **Whether the statement's own failure is told with its cause** is not settled here. When both pieces stand, the build gates of the later one say what the screen shows for that failure, and the advisor rules then. This piece's node keeps the point.

### Amendment 4, 2026-12-27 (class 9, before any code of the session; gate line G and P-B's base)

By ADV-2026-12-26-62 item 5, section 9 of `governance/forms/frontends/AN-AREA-CUT-AT-THE-RENDER-BUDGET-IS-ASKED-FOR-AGAIN-FULL-PREREGISTRATION.md` (below: the repair), and answer 10 of `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-architect.md`.

- **Gate line G, in the words of the repair's form:** *of this piece and the covering piece, the one that merges second settles the covering piece's share of the protected sum: its rows do not count, or give way to a cut area in view, or the gap is declared with figures. The second does not merge without it.* This piece is the second, because its base holds the repair.
- **The fact.** The repair lowers the over-budget latch at a plan while the vertices of the protected tiles stay under nine tenths of the render budget. §2.3 puts the unplaced rows' key among the protected keys at every plan, with up to 1,000,000 of the 2,000,000 vertices. Counted there, they would weigh on every view, and with a large first look the latch would stay up as before the repair.
- **The settlement: the rows do not count.** They stay protected and still take room. Only the sum that the latch compares leaves them out. Giving way is not taken: it breaks C2, and rows let go with their key would not read as lost (§2.5), so the complete sentence could stand without them. Declaring the gap alone is not taken: it would bring back most of the fault the repair removes.
- **How to read the blocks:** as in Amendment 1. Each OLD stands once in the text that Amendment 2 leaves, 54149 bytes, and NEW stands in its place. With all of them made, the sections above are 57559 bytes, sha256 623f1bf14e480b6d97b659df9bc441a980831596566a405523fc271c73e4b9c3.
- **The base** is named by a record line appended under this amendment once the commit exists, and before any code of the session.
- **What the build gates read before the base.** Main was taken in after P-A's last gate. Those merges lie outside `<P-B's base>...<head>`. The build gates read them for the lines where the branch differs from main.
- **LB7** (Amendment 3) is this piece's: the piece it waited for has merged. Its mutation: `tellLoadFailure(terminal);` put into the terminal of `issueUnplacedRows()`.
- **Amendment 2's bullet on `protocol/skp/SKP-V0.md`** names P-A's entry by a number that has since moved. Read it as P-A's own entry at the base.
- **No string** is added or changed.

**Z1**, the head, Base

OLD
```
*P-B's base* is one commit: P-A's last commit, made after the branch has taken in a main that holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The first amendment names it before any code.
```
NEW
```
*P-B's base* is one commit on the branch of pull request 474: the one by which that branch takes in a main that holds the repair of an area cut at the render budget. That main also holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The record line under Amendment 4 names it by its full id before any code.
```

**Z2**, §2.3, `WorkingCanvas.tsx`

OLD
```
`applyTileViewportContext` adds the key to its extra protected keys on every call. The session's call is unchanged.
```
NEW
```
`applyTileViewportContext` adds the key to its extra protected keys on every call. The session's call is unchanged. The sum it compares for the over-budget latch leaves this key out: `protectedVertices` is given the resident keys without it, and its signature does not change. The rows still take room and are still never let go for room. Each comment that calls that sum the sum of all protected tiles says so in the same commit: in this file, at `HEADROOM_REFETCH_FRACTION` in `limits.ts`, at `traceViewBudget` in `diagnostics/renderTrace.ts`, and at the call in the session.
```

**Z3**, §2.6, row 5 (ADV-2026-12-24-32; both build gates read this row)

OLD
```
| 5 | a tile, the look or the statement failed |
```
NEW
```
| 5 | a tile or the statement failed |
```

**Z4**, §2.7

OLD
```
exports and bundles; the over-budget latch;
```
NEW
```
exports and bundles; the over-budget latch, but that its sum leaves the unplaced rows out (§2.3);
```

**Z5**, §2.10

OLD
```
This form holds no text of it.
```
NEW
```
This form holds no text of it. The note names the note of the repair of an area cut at the render budget, and says that the unplaced rows are protected but left out of the sum by which that note lowers the latch.
```

**Z6**, §4, the session's tests

OLD
```
| S20 | `a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan` | red at the ask |
```
NEW
```
| S20 | `a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan` | red at the ask |
| S21 | `a cut tile in view is asked for again while the unplaced rows are held, and those rows stay` | red at its set-up: the statement is never asked for |
```

**Z7**, §4, the set-ups

OLD
```
In a second part it is refused once and then served: the complete sentence comes with no further plan.
```
NEW
```
In a second part it is refused once and then served: the complete sentence comes with no further plan.
- S21: the budget is lowered to 40 vertices, so the declared part is 36, and the share to 20. Every row has 4 vertices; the look has one row. The first plan covers A, T and V. V and every other tile of that plan but A and T end empty; A sends six rows and ends; T sends four, three fit, and T is cut. The statement is asked for at that rest and is held. The map moves inside V, whose tiles are whole: the latch goes down and no tile is asked for. The statement then sends five rows, A is let go, and it ends with a count of zero and no limit: the complete sentence stands. The map moves over A and T: both are asked for. A answers first with its six rows, one fits, and A is cut; T sends its four again and is cut at the fourth: the latch is up and the budget line stands at rest. The map moves inside T. There the look and T hold 16 and the five rows 20. T is asked for, its third query. It sends its four rows and ends. Asserted: three queries for T; its four rows held; the five unplaced rows held at each step after they came; one statement in all; the complete sentence, with no further move.
```

**Z8**, §4, the mutations

OLD
```
| M39 | the log line on giving way never written | S18 |
```
NEW
```
| M39 | the log line on giving way never written | S18 |
| M40 | the unplaced rows' key left in the sum that the over-budget latch compares | S21 |
```

**Z9**, §5, the first invalidator

OLD
```
- the probe of §6 finds more existing tests to change than §7 allows;
```
NEW
```
- the probe of §6 finds more existing tests to change than §7 allows, beyond five files that came to main after §7 was written: `candidateArmSession.cutArea.test.tsx`, `candidateArmSession.viewShown.test.tsx`, `candidateArmSession.fitAfterMove.test.tsx` and `App.viewShown.test.tsx`, which need the shared default answer, and `candidateArmSession.loadFailed.test.ts`, which LB7 goes into;
```

**Z10**, §5, the gap on held rows

OLD
```
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay;
```
NEW
```
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay. While the tiles of the view and the look hold less than the declared part of the budget, such a tile is asked for again once at each plan. It takes what room there is and can be cut again, and the budget line then stands after that move. Where the look and the held rows leave less room than that tile's rows need, zooming in does not fill it for as long as the view meets the look; where the held rows alone leave less, zooming in does not fill it at all. Nothing is asked for at rest because of it;
```

**Z11**, §5, the gap on the statement cut again

OLD
```
- in a view whose own tiles fill the budget, the statement is read and cut again after each camera change;
```
NEW
```
- where the tiles of the view and the look leave less room than the statement's rows need up to their share, the statement is read and cut again after each camera change whose tiles end with the over-budget flag down;
```

**Z12**, §6, before the build gates

OLD
```
the 39 mutations;
```
NEW
```
the 40 mutations and LB7's;
```

**Z13**, §8

OLD
```
13. The pull request made ready before every line of §9's last list is met.
```
NEW
```
13. The pull request made ready before every line of §9's last list is met.
14. The unplaced rows counted in the sum that the over-budget latch compares, or let go to make room for a cut tile.
```

**Z14**, §9, before the pull request leaves draft

OLD
```
- the new suite is green on both files, from a real code 6 frame;
```
NEW
```
- the new suite is green on both files, from a real code 6 frame;
- gate line G is met by "its rows do not count": S21 green at the head, and M40 seen red;
```

**Z15**, §9, what the new item of KNOWN-LIMITATIONS says

OLD
```
- **The new item says:** the row limit and the vertex share;
```
NEW
```
- **The new item says:** the row limit and the vertex share; that these rows take room in every view, so that an area in view can stay cut after zooming in (§5's gaps);
```

**Read again and unchanged:** §2.4; S7 and S17; C8; P3; Q4; the gap on a queue stalled over budget; the gap on sentences that stand for rows outside the view.

**Size, against §7's ceilings.** Product: 14 to 18 lines more and one file, `renderTrace.ts`: about 505 of 520 lines, 13 files. Tests: 110 to 155 lines more and five existing files: about 2,320 to 2,430, and what Amendment 1 added; the ceiling of 2,200 is passed, as Amendment 2 said. Files: 51 against 46. Both are class 8, recorded in the closing amendment, and §7 is not edited.

**Record under Amendment 4, 2026-12-27, before any code of the session.** P-B's base is `4667f654b2499802feceafd78138bfc125cfc5b7`, on the branch of pull request 474. By it the branch takes in main at `eed70f6ab3b7e0aeefcb858525fdd7b1683d19b7`, the merge of pull request 505, which holds the repair of an area cut at the render budget. The report of that merge: `state/consults/gates/2026-12-27-covering-unplaced-rows-main-taken-in-with-the-cut-area-repair-worker-report.md`.

### Amendment 5, 2026-12-27 (class 3, before any more code of the session; a wait in two existing test files)

By ADV-2026-12-27-29 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-29-the-covering-piece-stage-a-a-wait-in-sixteen-existing-tests.md`), on the stop that the worker reported in stage A of the build (`state/consults/gates/2026-12-27-covering-piece-p-b-build-stage-a-worker-report.md`).

- **The stop.** With the session's change and the shared default in place, sixteen existing tests stay red: fourteen in `candidateArmSession.test.ts` and two in `candidateArmSession.refusal.test.ts`. By the report they read the settled state in the same turn as the last stream's end. By §2.5 nothing is complete until the count of the unplaced rows is answered, and that answer cannot arrive in that turn.
- **What is allowed,** in these two files and in no other: the wait of block Z16 below. The helper is the function `flush` of the second file; the first file gets the same function.
- **What these tests no longer say:** that the view is complete in the very turn of the last end. §2.5 took that away.
- **Bounds.** The sixteen tests that the report names, and the readings of "not complete" after a last end in the same two files. An assertion that still fails after the wait, a seventeenth test or a third file stops the piece again.
- **The record.** The worker lists each test with the place of each wait. Both build gates read every one against the block and say so in so many words. Sight 7 of §8 stands as it is.
- **How to read the block:** as in Amendment 1. OLD stands once in the text that Amendment 4 leaves, 57559 bytes, and NEW stands in its place. With it made, the sections above are 58145 bytes, sha256 8600dc3f2fd579645f72b8570b6048a4adddc3f2e01a590ca5065a71858cc02e.
- **No string** is added or changed.

**Z16**, §4, "Existing tests"

OLD
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged.
```
NEW
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. In `candidateArmSession.test.ts` and `candidateArmSession.refusal.test.ts` a wait may also stand between the last stream's end and an assertion: one fixed flush of the work already pending, the same helper at every place. It goes before a reading of "not complete" after a last end too, so that such a test passes or fails for its own reason. It is no retry until the assertion holds, moves no timer further than the test already does, and adds no answer of its own. No assertion is changed, removed, reordered or moved to another case, and no set-up is changed to avoid the statement. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged.
```

### Amendment 6, 2026-12-27 (class 9, scope addition by ADV-2026-12-27-34, before any more code of the session; two existing tests whose readings change)

By ADV-2026-12-27-34 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-34-the-covering-piece-stage-a-two-tests-that-read-while-a-look-is-open.md`), on the second stop of stage A (`state/consults/gates/2026-12-27-covering-piece-p-b-build-stage-a-second-part-worker-report.md`). It adds to Amendment 5, which stands.

- **The stop.** Fourteen of the sixteen tests pass behind the wait of block Z16. Two do not, and no wait can serve them: at their assertions a first look is still open on purpose. By §2.5 the statement for the unplaced rows is not asked for while a look runs, and nothing is complete until it is answered.
- **What is allowed,** for these two tests of `candidateArmSession.test.ts` and for no other: the changes that block Z17 names, reading by reading. §2.5 does not change.
- **What a user is shown** does not change by it: the one product reader of `isFillComplete` is `currentSettledState`, which is not settled while a look runs.
- **Bounds.** No third test and no other expected value. A further assertion that fails stops the piece again.
- **Both build gates** read the two tests by name and say in so many words: that each changed value states what §2.5 makes true; that each test still proves its title; that nothing a user is shown changes, the status line among them; and whether any ADR, form or limitation says that the fill reads complete while a look runs. If one does, it goes to the advisor before the merge request.
- **How to read the block:** as in Amendment 1. OLD stands once in the text that Amendment 5 leaves, 58145 bytes, and NEW stands in its place. With it made, the sections above are 59578 bytes, sha256 2efd41d54398853a05103e83efe87c7822082eb8994621a512bc7264b9039321.
- **No string** is added or changed.

**Z17**, §4, "Existing tests"

OLD
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. In `candidateArmSession.test.ts` and `candidateArmSession.refusal.test.ts` a wait may also stand between the last stream's end and an assertion: one fixed flush of the work already pending, the same helper at every place. It goes before a reading of "not complete" after a last end too, so that such a test passes or fails for its own reason. It is no retry until the assertion holds, moves no timer further than the test already does, and adds no answer of its own. No assertion is changed, removed, reordered or moved to another case, and no set-up is changed to avoid the statement. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged.
```
NEW
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. In `candidateArmSession.test.ts` and `candidateArmSession.refusal.test.ts` a wait may also stand between the last stream's end and an assertion: one fixed flush of the work already pending, the same helper at every place. It goes before a reading of "not complete" after a last end too, so that such a test passes or fails for its own reason. It is no retry until the assertion holds, moves no timer further than the test already does, and adds no answer of its own. But for the two tests named at the end of this paragraph, no assertion is changed, removed, reordered or moved to another case, and no set-up is changed to avoid the statement. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged. **Two tests of `candidateArmSession.test.ts` read the fill while a first look is open, and say what §2.5 makes true.** (1) `a GENUINE untiled failure (never self-cancelled), recorded after the last plan, is logged and leaves the fill complete: the plan's own tiles decide`: its first reading of `isFillComplete()` becomes false, since the look is still open; the second, after the look's failure, and the third, after the new plan, stay true, each behind the wait. The mutation recorded at that test (the write to `failedCoveringTerminals` put back in the look's `onTerminal`) is made again on the changed test and must turn the second reading red; if it does not, the piece stops. (2) `an orphaned previous-generation untiled stream's late failed terminal is superseded -- no failure accounting lands in the CURRENT generation, log line present labelled superseded (S-1)`: both readings become false while the current look runs, and one reading is added at the end: the current look ends clean, the wait, and the fill reads complete. The mutation of the guard on the generation (`wasCurrent` in the look's `onTerminal`) is made and what it turns red is recorded; the check of the log line carries that guard, and it is no stop if the added reading stays green. The comments of both tests are brought to what is then true. No third test and no other expected value changes.
```

### Amendment 7, 2026-12-27 (class 9, scope addition by ADV-2026-12-27-58, before any timed run; the cells on the file P; block Z22 is class 5, and the record on P2 is class 2)

By ADV-2026-12-27-58 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-58-the-covering-piece-the-timed-cells-on-the-file-p.md`), after a stop of the timing script at a short trial (`state/consults/gates/2026-12-27-covering-piece-p-b-the-stop-at-the-short-trials-custodian-record.md`), a probe that read the status line there (`state/consults/gates/2026-12-27-covering-piece-p-b-a-probe-of-rest-on-the-file-p-tester-report.md`), and two probes of a place (`state/consults/gates/2026-12-27-covering-piece-p-b-a-second-probe-a-place-that-fits-on-the-file-p-tester-report.md`; `state/consults/gates/2026-12-27-covering-piece-p-b-a-third-probe-a-place-north-of-the-first-view-tester-report.md`). ADV-2026-12-27-63 items 1 and 2 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-63-the-place-on-p-and-a-first-connection-that-failed.md`) and ADV-2026-12-27-67 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-67-the-place-on-p-stands-and-how-a-cell-ends-at-its-limit.md`) rule the place and how a cell ends at its limit, and ADV-2026-12-27-65 item 5 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-65-the-reading-of-the-failed-connection-taken-and-the-shell-piece-that-follows.md`) a trial whose first connection fails.

- **The stop.** Q2 on P at the base did not come to rest. The render budget is two million vertices. At the view the app opens P in it is full, and ten tiles stay queued until the next pan or zoom, at the base and at the head. The script waited for an empty queue. The status line says that parts of the view are not drawn and that filling is paused; it is true of the screen. No fault of the product.
- **P2 did not hold for P, at the base.** It stays as it was registered. The probe read the same sentence at the head. On S the short trials at the head showed the complete sentence; they are no result, and whether it comes later than before is still to be read.
- **P6 is touched, against it, and stays as registered.** On the way to the place or at the change, the third probe saw two tiles refused for want of a connection at the base, where there is no statement. So camera changes alone can cause such a refusal.
- **What was not seen when §6 was registered:** the rows of P and the render budget were not put side by side, by the form or by its gates. §5's gap that the statement waits while the queue is stalled over budget was known, and nobody drew from it that Q3 and Q5 on P would then find no statement at the opening view.
- **What changes:** the script's rule for rest; one cell more, its stop fixed by the ruling before any figure; the place from which Q3 and Q5 on P start. Q1, Q2 at the open, Q4 and every stop stay as registered. No smaller file takes P's place.
- **Two places were tried.** At the first, two wheel events inwards from the opening view, the view fits the budget, but the tiles of the open cover it and the wider view after the change, so no tile is asked for and Q3 and Q5 cannot start from it. The second lies north of what the open loads: at the base and at the head tiles are asked for there, the view fits the budget, and the complete sentence comes at rest. It is the place that block Z21 names.
- **After the change outwards** that Q3 and Q5 make from the place, both sides asked for five tiles in the probe and came to the complete sentence at rest. At the head three of the five were asked for before the first had ended, in each of three opens; at the base the probe did not read that order.
- **The statement gives way there only sometimes.** At the head it gave way in one of three opens of the probe, which is not a rate. In the other two it had ended before the change reached it. So Q3 with a statement running, and Q5 on P, may end at the limit of trials made again with fewer than 20 counted. The limit stays as registered; block Z22 says what a cell gives that ends there. If Q3 with a statement ends so, P5 is undecided, and P6 is undecided for those trials. If Q5 on P ends so, the results file does not speak of twenty trials.
- **A trial whose first connection fails.** In a short trial of Q2 on BA at the head the connection of the first look failed right after the open, so nothing was planned and the trial did not come to rest in the 90 seconds of the short mode. It is a finding of its own, read in the code (`state/consults/2026-12-27-a-first-connection-that-fails-and-its-producer-architect-reading.md`); this piece has no part in it. Block Z21 says how a timed trial that meets it is recorded.
- **Both form gates ended FAIL on words alone** (`state/consults/gates/2026-12-27-covering-piece-p-b-amendment-7-form-gate-architect.md`; `state/consults/gates/2026-12-27-covering-piece-p-b-amendment-7-form-gate-reviewer.md`); the words were ruled by ADV-2026-12-27-68 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-68-amendment-7-of-the-covering-form-the-words-of-both-gates.md`) and applied exactly, and no second read was made.
- **No timed cell has run** when this is written, and none runs before this amendment has passed the form's gates. The script changes only after them. The twelve suites of the app ran at f646f76c1 and are not run again for a change of the timing script alone.
- **How to read the blocks:** as in Amendment 1. Each OLD stands once in the text that Amendment 6 leaves, 59578 bytes, and NEW stands in its place. With all of them made, the sections above are 63078 bytes, sha256 32e72e34a165fd3bc3133537bde2f9534bdebb8df28cc83425a9562ef5be1cc5.
- **No string** is added or changed. §2, §4, §7, §8 and §9 stand. The timing script has no test and no mutation of its own; its added lines go to §7's count of tests, whose overrun the closing amendment records as class 8.

**Z18**, §6, a cell after Q2

OLD
```
| Q2 stable view | S, P; `unplaced-share.parquet` | open, to the first sentence at rest; S and P head against base; the third file at the head alone, where the statement is read past the share to its end. A trial of it counts only where the limit fact stands at that rest and no over-budget sentence was sent | head's p95 is above base's by more than 150 ms on S or 600 ms on P; the third file has no stop and is reported |
```
NEW
```
| Q2 stable view | S, P; `unplaced-share.parquet` | open, to the first sentence at rest; S and P head against base; the third file at the head alone, where the statement is read past the share to its end. A trial of it counts only where the limit fact stands at that rest and no over-budget sentence was sent | head's p95 is above base's by more than 150 ms on S or 600 ms on P; the third file has no stop and is reported |
| Q2b stable view at a place that fits | P | from the camera change to the place named below, to the complete sentence at rest; head against base. The script waits for that sentence: a quiet time with no sentence is not rest here. A trial counts only where that sentence stands at the rest and, at the head, the statement was asked for after the time started; one that does not is printed with its sentence and made again within the limit of Q3. Every refusal of a tile for want of a connection is printed, at both sides | head's p95 is above base's by more than 600 ms |
```

**Z19**, §6, run Q3

OLD
```
| Q3 after a pan | P | a camera change that leaves tiles to fetch,
```
NEW
```
| Q3 after a pan | P, from the place named below | a camera change that leaves tiles to fetch,
```

**Z20**, §6, run Q5

OLD
```
P: 20 times an Apply pressed at once after a plan
```
NEW
```
P, from the place named below: 20 times an Apply pressed at once after a plan
```

**Z21**, §6, after the table

OLD
```
- A stop met is not tuned away.
```
NEW
```
- A stop met is not tuned away.
- **Rest, for the script:** nothing in flight, and either nothing queued or the app's own state of a queue stalled over the render budget, read from its status line; and no new trace line for the script's quiet time. At the head, where a cell waits for the statement's end, it waits for the end of the one asked for last; where the queue is stalled it does not wait, since no statement is asked there (§5's gaps). In Q5 an Apply that drops tiles while their tickets are minted leaves the reading of streams in flight above zero for as long as the app runs. There the rest after the Apply is read without it, and at the next open nothing in flight means that it is back at the value it had at the end of the trial before.
- **P fills the render budget at the view the app opens it in.** So the first sentence at rest of Q2 on P is the budget sentence at both sides. The results file says in one sentence that the statement is not asked there and that this cell says nothing of its cost.
- **A trial of Q2 at whose rest another sentence stands** than the complete one on S, or the budget one on P, is printed with it, does not count and is made again within the limit of Q3.
- **A trial whose first connection fails** is not timed and is not hidden. It is recorded as an occurrence of the finding, with what the run's own copy of the session log shows, and one new trial takes its place. Each occurrence goes to the advisor at once, and a third in one cell stops that cell. Two more things go there at once, also from a cell that ended at its limit: a first look refused for want of a connection, in a trial that counts or not, and a counted reading over its cell's stop.
- **The place on P:** centre 2640940 / 1288254, zoom -4.4697, in a window of 1280 x 800, as the third probe measured it. A trial goes there from the open, after rest, by the probe's own input: one drag of the pointer from (600, 76) to (600, 716) in ten steps, which moves the view northwards, then three wheel events of 300 inwards at (600, 396), with no wait between them. In Q2b the time starts at the last wheel event. Q3 and Q5 make their change from there by one wheel event outwards. A tile refused for want of a connection before that change is printed apart, goes to its own node and is not Q3's refusal; where the statement had given way before it in that trial, it goes to the advisor all the same. The script prints centre and zoom at the place in every trial; a trial that stands more than 10 screen pixels from it, or at another zoom, does not count and is made again within the same limit.
```

**Z22**, §6, run Q3

OLD
```
more than 20 made again goes to the advisor.
```
NEW
```
when more than 20 have been made again the cell ends: its counted trials are given with their number, as readings, and no claim on a time is made for it, and neither the results file nor §9 says of it that its stop was not met. A trial that did not count says nothing of the case its cell asks about. This holds for Q2b and for Q5 on P too.
```

### Amendment 8, 2026-12-30 (the closing: after both build gates and the words commits, before the merge request; class 8, budget overrun, §7 not edited; classes 1 to 3 where a line says so)

References and counts only.

- **Commits of P-B,** on its base `4667f654b2499802feceafd78138bfc125cfc5b7`: `4dcef20c915fbd20403f14c11280ed00fdc49ed1` (the counted end is read, and the request can ask), `225010bfb213178c32360b324dd8c1d06c8f25b5` (the reserved tile and its share), `7350025c8b435f4ce7fe1c01fe8e1f779902c0a0` (the session and the status line), `892babce4ba4c6eff0dfae54424d958c9d4ae5fd`, `af8e3f9af87f7b6ef6a92a1ad10f27a4540a3acc` and `050e54d8a8960f693b1cc304b30076ab30bfe763` (tests and the recorded mutations), `855c08884341aad5e675a19b2ec540d31cfdb226` (main at b88cc0939 taken in), `841481ab86e5e33b097ca0dbf60784621fc4e2fa` (the suite of the app), `4bc5056c5ed2058eabdf2c2fc87c90fc022b2f69` (the documents), `f646f76c1f2478cf2337d33b4fdb8550172d78ea` (the recorded mutations of the suite and the generators), `5448f47b039726bc2f545e1bff4ae296d1d19b54` (the timing script after Amendment 7), `4a6ce6875d016bf1b88765f93d1a263205857628` (the timed runs' record, the note at ADR-028, one row of the walkthrough), `82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf` (the two further readings; the head that both gates read).
- **Build gates,** both PASS WITH NOTES, nothing blocking: `state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-reviewer.md` and `state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-architect.md`, with its addendum `state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-architect-addendum.md`. Both say of the three postures: (a) and (b) change nothing, (c) changes by the one member that ADV-2026-12-22-13 approved. Gate line G is met.
- **After the gates, main taken in by two merges:** `499589364e5aa9ee0458729996e4e45d31ab782e` (main at 4e023913a83aafacbaf4588c98e8dbb7697659e5) and `d6a38c623703d9568db0777ee3d458c822d22f2f` (main at 47bc22f073c652e1ebfb1de013283708ba53e972). No conflict, and no path changed on both sides. A first try as one merge was refused by the repository's commit hook: its path scan takes in at most 67108864 bytes and this merge gave it more, so it aborted with no result. By ADV-2026-12-28-15 the same hook then read each of the two merges whole. The report of the stop: `state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-and-the-ruled-words-worker-report.md`.
- **Before the merge request, main taken in once more and five corrections of the words,** by ADV-2026-12-28-17 items 1 to 5: `467386611a5204c83fed649ca3dee586562655b6` (main at 11afdf86b9ae6d1f60d8fce0159f79b5d8623131) and `ff3bb5da43974e4299aaeb46c2feb52d30c7d44c` (one more paragraph at the end of ADR-038, one sentence moved within limitation item 107, one clause in the results file, two comments), `12` lines added plus removed. The report: `state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-once-more-and-five-corrections-worker-report.md`.
- **After the gates, words alone,** with no second gate, by ADV-2026-12-28-11, ADV-2026-12-28-12 and ADV-2026-12-28-14: `9e60ca49246fe5bc85323ce1f81a1373cddfb04f` (the records), `011a8d356245eb88e7fe63e3a4414474fb193329` (one sentence each at the end of limitation items 31 and 56), `257ac9452666d91d3fb3b686933ddc340e6380e3` (comments). `116` lines added plus removed; no line of code, no test and no printed line changes. The report: `state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-in-two-steps-and-the-ruled-words-worker-report.md`.
- **ADR-038's row in `docs/README.md` stays as it was.** The sentence of ADV-2026-12-28-11 was put in at `9e60ca49246fe5bc85323ce1f81a1373cddfb04f` and taken out at `ff3bb5da43974e4299aaeb46c2feb52d30c7d44c`: the shell's check of the index of decisions holds the row equal to the status line, and the shell's job in CI was red for it at `257ac9452666d91d3fb3b686933ddc340e6380e3`, before its build and its tests. The ruling names that case and says that the row then stays.
- **The product callers,** by line at the head `ff3bb5da43974e4299aaeb46c2feb52d30c7d44c`:
  - the unplaced entry and the member's true value: `frontends/shell/src/residency/candidateArmSession.ts:1718`, with the member true at `:1727`, asked from `frontends/shell/src/residency/candidateArmSession.ts:1700`;
  - the counted terminal: `frontends/shell/src/streaming/wire.ts:175`;
  - the session's `hasUsableCovering`: set at `frontends/shell/src/App.tsx:1894`, read at `frontends/shell/src/residency/candidateArmSession.ts:585`;
  - `onBeforeTileIssue`: set at `frontends/shell/src/residency/candidateArmSession.ts:1181`, called at `frontends/shell/src/streaming/tileViewportStreamManager.ts:896`.
- **One stop of §6 was met, and stands as met** (class 1): Q2 on S, p95 of the head 3465.6 ms against 3304.6 ms at the base, 161.0 ms more; the stop is 150. So §9's "both timed series are recorded, with no stop met" is not met and is not reworded; the piece goes on by ADV-2026-12-28-06, and the stop is an item of its own in the draft for the human. A further reading of sixty opens a side gave 3373.8 ms at the head and 3815.4 ms at the base; it takes the place of nothing.
- **What the timed runs do not say** (class 1): Q3 with a statement running and Q5 on P ended at their limit of trials, since the statement gave way in none of 44; no claim is made from them. P2 and P6 are not held as registered, P3 is held, P5 is undecided. The figures stand in `frontends/shell/RESULTS.md`, the reports in `state/consults/gates/2026-12-28-covering-piece-p-b-the-timed-cells-tester-report.md` and `state/consults/gates/2026-12-28-covering-piece-p-b-two-further-readings-tester-report.md`.
- **Departures in the timed runs** (class 2):
  - a quiet reading before the first cell and four conditions before each later one, by ADV-2026-12-27-69; the form asks for none, so this is stricter. The conditions did not hold at the first asking before cells 3, 9 and 15, and each was asked again;
  - the hold was announced at 150 minutes and ran for about three and a half hours;
  - the first start of the cells was stopped by a refusal before any cell ran (ADV-2026-12-28-02);
  - nine lines of an interrupted statement in the app's output of the first Q4 cell on P, where a stream was cancelled; counted, no stop.
- **Departures in the build** (class 2):
  - in stage A a worker read the end of a log and copied a file back before the run's notice (ADV-2026-12-27-34 item 8); that run closes nothing;
  - two source-scan files were run again alone after a time-out with no build beside them (see the last line but one);
  - the first M22 and M36 used wrong instruments and were made again; five more mutations and one commit, `af8e3f9af`, go beyond the brief;
  - in stage B the documents were committed before the mutations, and the first commit before the run at the base;
  - one log event is not in the form: `candidate-unplaced-rows-cancel-rejected`.
- **`verify-mutation`** ends with exit code 1 at the head that the gates read, against main at b88cc0939: eleven tests have no recorded mutation by its rule. All eleven are P-A's, in Rust, and none is of the shell's half:
  - `engine/tests/unplaced_rows_statement.rs`: `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes`, `a_filter_on_a_float_column_holding_nan_keeps_the_right_unplaced_rows`, `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name`, `cancelling_the_unplaced_rows_ends_them_cancelled_with_no_outcome`, `a_file_with_no_usable_covering_refuses_the_unplaced_rows_by_name`, `every_other_stream_still_stops_at_a_row_it_cannot_read`, `the_publish_entry_leaves_out_a_first_kind_box_row_as_today`;
  - `engine/tests/unplaced_rows_timing.rs`: `the_unplaced_rows_timed_series`, `the_unplaced_rows_beside_one_statement_timed_series`;
  - `kernel/tests/unplaced_rows_skp.rs`: `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count`, `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it`.
- **Tests:** 41 mutations of 41 red as named; twelve suites of the app at `f646f76c1`, each once and green (`state/consults/gates/2026-12-27-covering-piece-p-b-the-suites-and-the-timed-runs-tester-report.md`); the reviewer ran the shell's whole suite.
- **Class 8, the counts of §7** at the head that the gates read, by the reviewer's count; the advisor accepts them (ADV-2026-12-28-11 item 11):
  - product 414 lines of 520;
  - tests 2,340 lines, over the ceiling of 2,200; the rows over are the new session tests 1,079 of 730, the suite with the timing script and the console 629 of 515, the generators 253 of 110;
  - files 48, over the ceiling of 46;
  - documents 183 of 183; `RESULTS.md` 91 of 60 and the walkthrough 28 of 24. The words commits come on top of these.
- **Two tests past their time limit** on the laptop, `noCut2Language.test.ts` and `noCoordinateLeak.test.ts`: a finding that stays open in the node `the-notice-determinism-test-runs-past-its-own-time-limit`; the piece is not held for it (ADV-2026-12-28-11 item 8).
- **The human's word** on the one draft that §9 asks for: approved on 2026-12-30, `state/directives/2026-12-30-the-humans-message-adv-2026-12-28-13-approved.md`. Its item 5 accepts the stop above as recorded, and its item 3 the exception to ADR-034, whose note goes in with the first light batch after the merge.
- **Checks at the head** `ff3bb5da43974e4299aaeb46c2feb52d30c7d44c`, all green: 16 rows, each once and at its first attempt. One is macOS, `L1 portable correctness · cargo test --workspace (macos-latest)`, begun at 10:45:32Z and ended at 10:57:20Z on 2026-12-28, with its build and its ordinary suite run. The shell's job, `typecheck · build · vitest · cargo test`, stands there twice, each with the frontend's build and tests and the backend's tests run. The other thirteen: the two Rust test jobs on Ubuntu and Windows, two builds of the installer, the format check, the notices twice, the plan's checks twice, the check of the platform boundary twice, the sign-off, the path scan. The last commits changed no Rust file, so the Rust jobs did not start a second time beside them.
