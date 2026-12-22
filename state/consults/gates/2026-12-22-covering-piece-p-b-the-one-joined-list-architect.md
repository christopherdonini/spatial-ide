VERDICT: ONE LIST — piece P-B: pairs 60, blocking 34; from the architect's 36: used 10, merged 26, left out 0; from the reviewer's 33: used 14, merged 19, left out 0; places where a fact gave way 10; tests 28 (and the five end-to-end steps E1 to E5); mutations 30; timed cells 14 (in the five runs Q1 to Q5); files 42; lines 2,625; ruled texts found true yes; ADR-034 Decision 4 (b) kept in its letter no; ADR-028 note clauses 24, changed by the join 7; points for the advisor 4
Reviewed: form-pb.md (sha256 e02be886… as given, not recomputed) against main @ bdda7907416ef8874230cef80e1da09614a70425

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-b-the-one-joined-list-architect.md

Every outcome of a test or a mutation below is a PREDICTION. I read only; nothing was run. No ceiling is passed: product 457 of 520, tests 1,985 of 2,200, files 42 of 46. Every choice of ADV-2026-12-22-40 could be carried out as it says. The form names no protocol number, so no pair was needed for that.

# 1. Places where a fact gave way

1. **The base (J2).** The reviewer's base is a merge commit made after P-A's last commit. Choice 5 has main taken in first and P-A's last commit after it. Choice 5 stands.
2. **When a budget cut is asked again (J9, J15).** R5 says "after the next plan". Choice 4 says after each later plan, at most once a plan. Choice 4 stands.
3. **A refusal for want of the box column (J17).** A11 gives `failed` for any refusal. Choice 3 gives `unavailable`.
4. **S9 and M15 (J31, J40).** A19 says "never asks", and A20 takes the refusal's mutation out. The refusal stays as a second guard, so both halves of S9 and both mutations stand.
5. **The state after a reissue (J20).** A14 sends every state to `due`. The reviewer's fact stands: a file without the column starts at `unavailable`.
6. **When the statement's own cut is told as over budget (J21, J23).** R9 and R10 tell it at any time. Every batch of a later fill would then bring the sentence back, against A15. It is told at rest only. The manager's flag is told at any time, as today.
7. **M14 (J38).** The architect names U1. The reviewer is right: U1 is handed `attemptAllowed` and stays green.
8. **M17 (J39).** R22 takes out two tests in the sink. A12 adds a third, the attempt, and that alone would drop the batch, so M17 would stay green. All three go.
9. **The refusal inside a reissue's round trip (J25).** R12 says it reads as §2.5 says. That holds for the statement only. The first look can be refused too, and that is told on the canvas (A25, A35).
10. **Two line counts (J50, J52).** `App.tsx` 6 (the reviewer's), not 2. `kernel/README.md` 12, not 8.

# 2. The sixty-nine blocks

None is left out. "Used" means one gate's block carries the pair. "Merged" means both gates' blocks, or two of one gate, meet in it.

| Block | Fate | Pair | | Block | Fate | Pair |
|---|---|---|---|---|---|---|
| A1 | merged | J1 | | R1 | merged | J1, J2 |
| A2 | merged | J2 | | R2 | merged | J3 |
| A3 | merged | J3 | | R3 | used | J4 |
| A4 | merged | J5 | | R4 | merged | J5 |
| A5 | used | J13 | | R5 | used | J9 |
| A6 | used | J7 | | R6 | used | J11 |
| A7 | used | J12 | | R7 | merged | J15 |
| A8 | used | J14 | | R8 | merged | J16 |
| A9 | merged | J15 | | R9 | merged | J17 to J22 |
| A10 | merged | J16 | | R10 | merged | J23 |
| A11 | merged | J17 | | R11 | merged | J24 |
| A12 | merged | J18 | | R12 | used | J25 |
| A13 | merged | J19 | | R13 | used | J26 |
| A14 | merged | J20 | | R14 | used | J27 |
| A15 | merged | J21, J23 | | R15 | merged | J32 (same case as S17, counted once) |
| A16 | merged | J22 | | R16 | merged | J31 |
| A17 | merged | J24 | | R17 | used | J34 |
| A18 | used | J28 | | R18 | used | J35 |
| A19 | merged | J31 | | R19 | used | J36 |
| A20 | merged | J40, as M29 | | R20 | used | J37 |
| A21 | merged | J29, J32 | | R21 | merged | J38 |
| A22 | merged | J38 | | R22 | used | J39 |
| A23 | merged | J40 | | R23 | merged | J40 |
| A24 | merged | J42 | | R24 | merged | J42 |
| A25 | used | J43 | | R25 | merged | J45 |
| A26 | used | J49 | | R26 | used | J46 |
| A27 | merged | J45, J57 | | R27 | merged | J50 |
| A28 | merged | J53 | | R28 | merged | J51 |
| A29 | used | J55 | | R29 | merged | J52 |
| A30 | merged | J58 | | R30 | merged | J53 |
| A31 | merged | J58 | | R31 | used | J56 |
| A32, first | merged | J50 | | R32 | merged | J58 |
| A32, second | merged | J51 | | R33 | used | J59 |
| A32, third | merged | J52 | | | | |
| A34 | used | J47 | | | | |
| A35 | used | J48 | | | | |

- **From the join alone** (rulings, or contradictions of section 5): J6, J8, J10, J30, J33, J41, J44, J54, J60.
- **R23's M23**, "describe's fact not read", fits two code lines. One is the page's (A23's M28, held by A1). The other is the session's (A20's, held by S9). Each stands once, as M28 and M29.
- **One sentence of A16 is not carried:** that the engine's refusal speaks of a viewport filter. It argued for not asking, and the refusal now stays as a guard.

# 3. The pairs

**J1** — line "Authority"; from architect 1, reviewer 1. BLOCKING

OLD
````
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-08; ADV-2026-12-22-07 item 5; ADR-034 Decision 4 (b); ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes
````
NEW
````
**File:** `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-07 item 5; ADV-2026-12-22-08; ADV-2026-12-22-21; ADV-2026-12-22-23 (the strings S1, S2a and S2b); ADV-2026-12-22-30 item 2, point 5, and ADV-2026-12-22-33 (the pieces before this one); ADV-2026-12-22-35 items 6, 7 and 9; ADV-2026-12-22-40 (both form gates, and the string S3); ADR-034 Decision 4 (b) and its Note; ADR-038; ADR-006 class 1; ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes; docs/01 principles 7 and 8
````

**J2** — line "Base"; from architect 2, reviewer 1. BLOCKING

OLD
````
**Base:** main with the B and C repair, lead A's repair and pull request 466 in it, then P-A's last commit
````
NEW
````
**Base:** *P-B's base* is one commit: P-A's last commit, made after the branch has taken in a main that holds the B and C repair, lead A's repair, pull request 466 and row 34's choice 1. The first amendment names it before any code. "Red", the build diff and the "Base" of the timed runs all mean this commit. Before the first commit of code the facts of §0 are read again there, by symbol. A fact that no longer holds goes to the advisor.
````

**J3** — §0, F6; from architect 3, reviewer 2. NOT BLOCKING

OLD
````
- F6. The kernel gives at most four streams a lease. Tiles use at most three.
````
NEW
````
- F6. The engine gives a dataset at most four `Stream` leases and four `Admission` leases. Tiles use at most three of each. A query with a filter takes an `Admission` lease first, then its `Stream` lease. The statement is never asked for while a first look runs, so it takes the look's place in that count. A cancelled stream gives its lease back a moment later (§2.9).
- F9. After the B and C repair a tile keeps the ids of the rows it lost, and `markTileComplete` clears the trim mark alone.
- F10. `describe`'s `covering_bbox` is true exactly where the engine holds a usable box column.
````

**J4** — §0, H4; from reviewer 3. NOT BLOCKING

OLD
````
- H4. At most ten existing test files need the default answer.
````
NEW
````
- H4. At most twelve existing test files need the default answer.
````

**J5** — §0, the trial; from architect 4, reviewer 4. NOT BLOCKING

OLD
````
**What the trial does not show** stays said here, by the block quoted in section 2 of the covering report (ADV-2026-12-22-08 item 4). *The committer copies that block here by script.*
````
NEW
````
**What the trial does not show** is said in ADV-2026-12-22-08 item 4. §0 of P-A's form carries that passage, and it holds here unchanged.
````

**J6** — §0, Terms; from the join (section 5, item 1). NOT BLOCKING

OLD
````
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived.
````
NEW
````
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, or the stream was stopped at the share; in the second case no count is known.
````

**J7** — §1, C3; from architect 6. NOT BLOCKING

OLD
````
| C3 | The statement is asked for once in a generation, after a plan and after its tiles; again only under §2.4 | S1, S2, S8, S9 or U1 |
````
NEW
````
| C3 | The statement is asked for once in a generation, after a plan and after its tiles, however the last tile ended; again only under §2.4 | S1, S2, S8, S9, S17 or U1 |
````

**J8** — §1, C6; from the join (section 5, item 1). NOT BLOCKING

OLD
````
| C6 | The count and the limit fact stand in every reading at rest that is not "filling stopped" | T2, S4 |
````
NEW
````
| C6 | Once the statement is answered, the count, where it is known, and the limit fact stand in every reading at rest but the one after a Cancel | T2, S4, S5 |
````

**J9** — §1, C8; from reviewer 5. BLOCKING

OLD
````
| C8 | A cut by the render budget reads as the render budget and is asked again when there is room | S7 |
````
NEW
````
| C8 | A cut by the render budget reads as the render budget and is asked again after each later plan whose tiles ended with the over-budget flag down, at most once a plan | S7 |
````

**J10** — §1, C9; from the join (section 5, item 2). NOT BLOCKING

OLD
````
| C9 | A failed, refused or lost statement reads as a failed load, never as the budget, and is asked again | S8, S15 |
````
NEW
````
| C9 | A statement that failed, was lost, or was refused for any reason but the missing box column (C10) reads as a failed load, never as the budget, and is asked again | S8, S15 |
````

**J11** — §1, C10; from reviewer 6. BLOCKING

OLD
````
| C10 | A file with no usable box column ends on "some areas were not loaded" | S9 |
````
NEW
````
| C10 | A file with no usable box column ends on today's sentence for areas not loaded. Where describe says the column is not there the statement is not asked for; where only the engine's refusal says so, it is asked for once | S9, A1 |
````

**J12** — §1, C13; from architect 7. NOT BLOCKING

OLD
````
| C13 | Cancel, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12 |
````
NEW
````
| C13 | Cancel, also while its ticket is minted, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12, S16 |
````

**J13** — §2.2; from architect 5, with the reviewer's facts on readers. NOT BLOCKING

OLD
````
**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.
````
NEW
````
**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.

**The readers of a completed end,** searched over `frontends/shell/src`: `App.tsx` (the baseline arm), `candidateArmSession.ts` (the tiles' terminal, with lead A's `tilesEndedShort`, and the first look's) and `table/tableSource.ts`. None of them asks for the statement, so none changes. A code 6 end that reached one of them is not a completed end there. The statement's own sink is the only one that accepts it. The type `TerminalKind` gains the member; the lookup `TERMINAL_KINDS` does not.
````

**J14** — §2.3, `tileIngest.ts`; from architect 8. BLOCKING

OLD
````
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result carries `overTileLimit?: true`, never `overBudget`. The anchor is still taken from the batch as decoded.
````
NEW
````
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`, beside the parameter row 34's choice 1 adds. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result then carries `overTileLimit?: true`; this cut by itself never sets `overBudget`. Where what is left still does not fit the render budget, the result carries both. The anchor is still taken from the batch as decoded.
````

**J15** — §2.4, when it is due; from architect 9, reviewer 7. BLOCKING

OLD
````
- `isUnplacedRowsDue(state, { lost, headroom, attemptAllowed })`: true for `due`, for `failed`, for `cut-by-budget` with headroom, and for an answered state that lost a row and has no `more`;
````
NEW
````
- `isUnplacedRowsDue(state, { lost, overBudget, attemptAllowed })`: false without `attemptAllowed`; else true for `due`, for `failed`, for `cut-by-budget` while the manager's over-budget flag is down, and for an answered state that lost a row and has no `more`. `hasHeadroom` is not read: tiles out of view stay held until room is needed, so the total can stay near the ceiling for good after a cut, although those tiles can be let go. The price is one more statement after each such plan;
````

**J16** — §2.5, the ask and the five rest points; from architect 10, reviewer 8. BLOCKING

OLD
````
- `askUnplacedRowsIfDue()`, called at the four rest points before `syncScanLiveness` and `emitResidencyStatus`. It sets `running` before any await, so the status and the scan see it at once.
````
NEW
````
- `askUnplacedRowsIfDue()`, called at the five rest points before `syncScanLiveness` and `emitResidencyStatus`: the end of a plan; a tile's terminal; a dropped tile (`onTileDropped`); the end of a look that followed a plan; and the end of `ingestAndMaybeEstablishFrame`, where the session may just have stopped the last tracked tile at the render budget by its own `cancelTile`, which brings no terminal. It asks only when all of these hold: a plan has run in this generation, and no Cancel since; no tile is tracked; no look is running or being minted; the session is neither stopped nor ended; the state is due. It sets `running` before any await, so the status and the scan see it at once.
````

**J17** — §2.5, the issue; from architect 11, reviewer 9. BLOCKING

OLD
````
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation); then the sink.
````
NEW
````
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation) and, last, the attempt; then the sink. The attempt is a number that every ask and every `cancelUnplacedRows` raises. A ticket whose attempt is no longer the current one is cancelled and its stream never started.
- **A refusal of the current attempt,** at the mint or the attach: one that says the session ended goes to `manager.notifySessionEnded`; `engine.no_covering_bbox` gives `unavailable`; any other gives `failed`.
````

**J18** — §2.5, the sink; from architect 12, reviewer 9. BLOCKING

OLD
````
- **The sink.** A batch of another stream or generation is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overTileLimit` cancels the stream and gives `answered` with no count and `more`. `overBudget` cancels it and gives `cut-by-budget`. The manager's budget flag is not touched.
````
NEW
````
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone cancels the stream and gives `answered` with no count and `more`. The manager's budget flag is not touched.
````

**J19** — §2.5, the terminal; from architect 13, reviewer 9. BLOCKING

OLD
````
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`.
````
NEW
````
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`. A terminal of an earlier attempt changes no state.
- **After each change of state,** by its terminal, by either cut or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another.
````

**J20** — §2.5, the cancel, and the state after it; from architect 14, reviewer 9. BLOCKING

OLD
````
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`.
````
NEW
````
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`. It raises the attempt, also while a ticket is being minted. It takes `running` back to `due` and leaves every other state. A reissue then starts the new generation's state: `due`, or `unavailable` where the box column is not there. After a Cancel nothing is asked for until the next plan.
````

**J21** — §2.5, the readers; from architect 15, reviewer 9, and the join (section 5, item 4). BLOCKING

OLD
````
- `hasOutstandingWork`, `currentSettledState` and `isFillComplete` read the state as §1.3 of the covering report says. *Lost* is read from the canvas: the key is resident and not complete.
````
NEW
````
- **The readers.** `hasOutstandingWork` is also true while the state is `running`. `currentSettledState` is not settled in `running`, nor in a `due` that may still be asked, and takes `failed` as a failure. `isFillComplete` also needs `answered` and no row lost. `emitResidencyStatus` follows the order of §2.6: the manager's over-budget flag is told at any time, as today; a `cut-by-budget` state sends the over-budget status only at rest, with its settled ending.
- ***Lost*:** the state is `answered` without `more`, and the canvas holds the key resident (`isTileResidentInCandidateSet`) and not complete. With `more` the key is partial by the limit, nothing is read as lost, and the limit fact stands.
- **Not written:** a failed statement writes neither `failedCoveringTerminals` nor `tilesEndedShort`, and no mark on the canvas.
- **No sentence outlives its cause.** The new reading, and an over-budget status sent for the statement's cut alone, set `standingWithinBudgetComplete`, as lead A's repair does for the failure sentence. The existing send of `candidate-fill-progress` then clears them when a plan leaves tiles to fetch or the statement is asked again. The send that follows a plan which took the over-budget flag down is made when that plan leaves tiles tracked, as today, and also when it leaves the statement running.
````

**J22** — §2.5, one attempt and the column; from architect 16, reviewer 9. BLOCKING

OLD
````
- Each plan allows one attempt.
````
NEW
````
- Each plan allows one attempt. A new generation starts with none made.
- **Only where the column is there.** `CandidateArmSessionDeps` gains `hasUsableCovering?: boolean`; absent reads as true. `App.tsx` passes `describe`'s `covering_bbox`. Where it is false the state is `unavailable` from the start of every generation and the statement is never asked for. The engine's refusal `engine.no_covering_bbox` stays as a second guard and gives `unavailable` too; it is then not asked for again in that generation.
````

**J23** — §2.6, the strings and the order of the readings; from reviewer 10, architect 15, ADV-2026-12-22-23 and ADV-2026-12-22-40 item 2. BLOCKING

OLD
````
**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint | null; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives string 1 in place of the complete sentence and adds strings 2 and 3. The words come from the advisor's ruling on this form.
````
NEW
````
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
| 3 | work outstanding: a tile, the look or the statement, or a camera change not yet planned | nothing new; a standing sentence of §2.5's last rule on sentences is withdrawn | no |
| 4 | `cut-by-budget` | today's over-budget sentence with its settled ending | none to say |
| 5 | a tile, the look or the statement failed | `SETTLED_PARTIAL_FAILURE_TEXT` | yes, when answered |
| 6 | a tile not whole, a row lost, or `unavailable` | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | yes, when answered |
| 7 | answered, with a count above zero or `more` | S1 | yes |
| 8 | answered, a count of zero, no `more` | today's complete sentence | none to say |
````

**J24** — §2.7; from architect 17, reviewer 11. BLOCKING

OLD
````
**2.7 Declared unchanged:** `App.tsx`; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; every sentence shown today; commands and `capabilities/`.
````
NEW
````
**2.7 Declared unchanged:** `App.tsx`, but for the one member of §2.5 that hands describe's `covering_bbox` to the session; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; the words of every sentence shown today; commands and `capabilities/`.
````

**J25** — end of §2.8, new §2.9, §2.10 and §2.11; from reviewer 12, architect 31, and ADV-2026-12-22-40 item 3, point 4. NOT BLOCKING

OLD
````
- "Opening a tool never moves the map." Kept: no tool is opened, and the late rows never start the automatic fit (Z1, E5).
````
NEW
````
- "Opening a tool never moves the map." Kept: no tool is opened, and the late rows never start the automatic fit (Z1, E5).

**2.9 The leases.** The statement holds one `Stream` lease. With three tiles of a later plan that is four, the ceiling: the Table, an export or a publish can then be refused by name. With a filter it takes one `Admission` lease first, beside at most three tile checks: four, the ceiling. Inside the round trip of a reissue the leases of the cancelled streams can still be held while the new look asks for its own, and the new look can then be refused by name (§5's gaps, Q5). A refusal of the statement itself gives `failed`. `kernel/README.md` takes the statement into its count of both classes.

**2.10 ADR-028.** A note is enough: the piece adds declared exceptions and takes back no decision. The note's words are the advisor's, ruled as a fence before the merge request from the architect's report with the joined list. This form holds no text of it.

**2.11 The order of the commits.** This form, before any code; the amendment that names P-B's base; `transport.ts` and `wire.ts` with W1; the client and the canvas with their tests; `unplacedRows.ts`, `residencyStatus.ts`, the session and the one member of `App.tsx` together with their tests; the generators, the new suite and `console.mjs`; `kernel/README.md`, the walkthrough and the KNOWN-LIMITATIONS drafts; the timed runs' record; then ADR-028's note at the end of that file, once its words are ruled and before the build gates. Both build gates check the note clause by clause against the code. A clause found untrue goes to the advisor.
````

**J26** — §3, the two end-to-end files; from reviewer 13. BLOCKING

OLD
````
| `unplaced-clean.parquet` | 12,000 polygons. The first 11,000 are sound. The last 1,000 are first-kind in five forms (a NULL struct, a NULL member, NaN, infinite, reversed), with sound geometry in one cluster | count 0; the cluster is drawn |
| `unplaced-counted.parquet` | the same, and 3 more first-kind rows whose geometry the polygon decoder refuses | count 3 |
````
NEW
````
| `unplaced-clean.parquet` | 12,000 polygons with an `id` column; no two overlap. The first 11,000 are sound. The last 1,000 are first-kind in five forms (a NULL struct, a NULL member, NaN, infinite, reversed), with sound geometry in one cluster outside the extent of the others. NaN and plus infinity stand in the smallest x, so main's comparisons leave those rows out | count 0; the cluster is drawn |
| `unplaced-counted.parquet` | the same, and 3 more rows with a NULL struct whose geometry the polygon decoder refuses, so no tile meets them | count 3 |
````

**J27** — §4, "Red"; from reviewer 14. BLOCKING

OLD
````
"Red" is the predicted result of the test's body at P-A's last commit.
````
NEW
````
"Red" is the predicted result of the test's body at P-B's base. "Absent" means that what the test calls is not there.
````

**J28** — §4, T1; from architect 18. NOT BLOCKING

OLD
````
| T1 | `residencyStatus.test.ts` | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
````
NEW
````
| T1 | `residencyStatus.test.ts` (every status kind and every settled value, each with every pair of facts) | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
````

**J29** — §4, after T2, the test A1; from architect 21. BLOCKING

OLD
````
| T2 | `residencyStatus.test.ts` | `the count and the limit fact pass the reducer and stand beside the over-budget and the partial readings` | absent |
````
NEW
````
| T2 | `residencyStatus.test.ts` | `the count and the limit fact pass the reducer and stand beside the over-budget and the partial readings` | absent |
| A1 | `App.lateResult.test.tsx` | `the session asks for the unplaced rows only where describe says the box column can be used` | red |
````

**J30** — §4, S7's name; from the join (section 5, item 3). NOT BLOCKING

OLD
````
| S7 | `a cut by the render budget reads as the render budget and is asked again when there is room` | red |
````
NEW
````
| S7 | `a cut by the render budget reads as the render budget and is asked again after a later plan whose tiles fit` | red |
````

**J31** — §4, S9; from architect 19, reviewer 16. BLOCKING

OLD
````
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded and asks once` | red at the ask |
````
NEW
````
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded, asks nothing when describe says so and asks once when only the refusal does` | red at its second half |
````

**J32** — §4, after S15: S16, S17 and the set-ups; from architect 21, reviewer 15, and the join (section 5, item 4). BLOCKING

OLD
````
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |
````
NEW
````
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |
| S16 | `a Cancel while the ticket of the unplaced rows is minted starts no stream, and the next plan asks once` | red |
| S17 | `the unplaced rows are asked for when the last tile of a plan is stopped at the render budget` | red |

**Set-ups that decide the result:**
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
- S7: the cut leaves the resident total at the ceiling. The camera then moves so that tiles left behind can be let go, and the total is still at or above nine tenths of the ceiling when the statement is asked for again. The over-budget sentence is gone while that ask runs. A second part sends one batch that passes both the share and the render budget: it reads as the render budget and is asked for again.
- S8 asserts that no over-budget status is sent, and that the failure sentence is gone while the new ask runs.
- S9: in its first half the session is given `hasUsableCovering` false; in its second half it is given true and the mint is refused with `engine.no_covering_bbox`.
- S17: the session itself cancels the last tile, so no terminal comes. In a second part the statement is cut by the budget too. The view then moves to one whose tiles are all whole, so the plan takes the over-budget flag down with no tile to fetch, and the statement is asked for again. The over-budget sentence is gone while that ask runs.
````

**J33** — §4, head of the end-to-end table; from the join (choice 5). NOT BLOCKING

OLD
````
| Step | What | On main |
````
NEW
````
| Step | What | At P-B's base |
````

**J34** — §4, E1; from reviewer 17. BLOCKING

OLD
````
| E1 | open the clean file; at rest a pointer over the cluster reads one of its ids; the complete sentence stands | **red**: the sentence stands with no row there |
````
NEW
````
| E1 | open the clean file, then pan and zoom to the cluster; at rest a pointer over a row whose struct is NULL reads its id; the complete sentence stands | **red**: the sentence stands with no row there |
````

**J35** — §4, E4; from reviewer 18. BLOCKING

OLD
````
| E4 | apply a filter that keeps the cluster and one refused row: a second such query with the filter; the count reads 1 | red |
````
NEW
````
| E4 | on the counted file apply a filter on `id` that leaves out two of the three refused rows and nothing else, so the look's 10,000 rows stay sound: a second such query with the filter; the count reads 1 | red |
````

**J36** — §4, head of the mutations; from reviewer 19. NOT BLOCKING

OLD
````
**Mutations,** one at a time, each with its changed line in the report:
````
NEW
````
**Mutations,** one at a time, each with its changed line in the report. "Red" names the tests that must turn red. Others may; the report names each:
````

**J37** — §4, M6; from reviewer 20. BLOCKING

OLD
````
| M6 | `running` not read by `currentSettledState` | S3 |
````
NEW
````
| M6 | `running` taken for an answer of 0 by `currentSettledState` and `isFillComplete` | S3 |
````

**J38** — §4, M14; from architect 22, reviewer 21. BLOCKING

OLD
````
| M14 | no new attempt after a plan | U1, S8, S10 |
````
NEW
````
| M14 | no new attempt after a plan | S7, S8, S10, S13 |
````

**J39** — §4, M17; from reviewer 22, with architect 12's attempt. BLOCKING

OLD
````
| M17 | the generation not tested in the sink | S11 |
````
NEW
````
| M17 | none of the stream, the generation and the attempt tested in the sink | S11 |
````

**J40** — §4, after M22: M23 to M30; from architect 20 and 23, reviewer 23, and the join (section 5, item 4). BLOCKING

OLD
````
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |
````
NEW
````
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |
| M23 | a budget cut asked again only with `hasHeadroom` | S7 |
| M24 | no ask at the end of `ingestAndMaybeEstablishFrame` | S17 |
| M25 | the attempt not compared after the mint | S16 |
| M26 | `overTileLimit` tested before `overBudget` | S7, second part |
| M27 | *lost* read although `more` holds | S5, S6 |
| M28 | `App.tsx` passes true whatever describe says | A1 |
| M29 | `hasUsableCovering` not read by the session | S9, first half |
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |
````

**J41** — §5, P1; from the join (choice 5). NOT BLOCKING

OLD
````
- P1. E1 and E3 are red on main at their named assertions and green at the head.
````
NEW
````
- P1. E1 and E3 are red at P-B's base at their named assertions and green at the head.
````

**J42** — §5, the invalidator; from architect 24, reviewer 24. BLOCKING

OLD
````
- `App.tsx` or `tileResidentSet.ts` must change;
````
NEW
````
- `tileResidentSet.ts` must change, or `App.tsx` beyond the one member of §2.5;
````

**J43** — §5, the gaps; from architect 25, ADV-2026-12-22-40 item 3, points 5 to 7, and the reviewer's list of what no test covers. NOT BLOCKING

OLD
````
- while the queue is stalled over budget the statement waits;
- after a cut at the share the count is not known;
````
NEW
````
- while the queue is stalled over budget the statement waits;
- where the read is stopped at the share, no count is shown of the rows the decoder had refused up to then, and the user is told only that more such rows were found than are loaded. ADR-034 Decision 4 (b) is not kept in its letter there; the note for that case is the advisor's to rule;
- where every row's box is broken, the map shows the first rows up to the limits, the same ones whatever the view; only a filter brings others;
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay;
- in a view whose own tiles fill the budget, the statement is read and cut again after each camera change;
- the over-budget sentence and the failure sentence speak of this view, and the rows they then stand for may lie outside it; each of the two is also named on a node;
- after a Cancel of the statement alone, the sentence for a stopped fill says that the rest of the view was not loaded, though every tile of it was;
- a statement that fails at every plan, as at a NULL id, reads the file again each time;
- Zoom to layer reaches further once the rows have come, and a row with wrong coordinates widens it;
- three tiles of a later camera change and the statement hold all four stream connections: the Table or an export may then be refused by name, and so may the first look of an Apply pressed at that moment. The cell of twenty trials in Q5 looks for the last. A first look refused there goes to the advisor before the piece goes on;
- no test covers a first look let go by a batch of the statement;
````

**J44** — §6, the probe; from the reviewer's topic 9, by choice 5. NOT BLOCKING

OLD
````
**Before the code, one probe in a throwaway worktree, committed nowhere:** the ask is put in at the rest points and the shell's tests are run once. The list of red tests fixes the share of §7 for existing files.
````
NEW
````
**Before the code, one probe at P-B's base, in a throwaway worktree, committed nowhere:** the ask is put in at the rest points and the shell's tests are run once. The list of red tests fixes the share of §7 for existing files.
````

**J45** — §6, before the build gates; from reviewer 25, architect 27. NOT BLOCKING

OLD
````
**Before the build gates:** the shell's tests, type check and build; the 22 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
````
NEW
````
**Before the build gates:** the shell's tests, type check and build; the 30 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
````

**J46** — §6, the timed base; from reviewer 26. BLOCKING

OLD
````
**Timed runs,** by a tester, measure build, inside one shared hold, warm cache, 20 trials a cell, p50 and p95, recorded in `frontends/shell/RESULTS.md`. "Base" is a measure build at P-A's last commit.
````
NEW
````
**Timed runs,** by a tester, measure build, inside one shared hold, warm cache, 20 trials a cell, p50 and p95, recorded in `frontends/shell/RESULTS.md`. "Base" is a measure build at P-B's base.
````

**J47** — §6, Q4; from architect 34. NOT BLOCKING

OLD
````
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95 | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
````
NEW
````
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95, with the resident vertices of each; H3 is spoken of only where the two counts are within one tenth | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
````

**J48** — §6, Q5; from architect 35, with ADV-2026-12-22-40 item 3, point 6. NOT BLOCKING

OLD
````
| Q5 pool | S | 20 opens | any refusal for want of a connection |
````
NEW
````
| Q5 pool | S; P | S: 20 opens. P: 20 times an Apply pressed while the statement and three tiles run | S: any refusal for want of a connection. P: any first look refused for it; it goes to the advisor before the piece goes on |
````

**J49** — §6, the human's sight; from architect 26, with ADV-2026-12-22-40 item 4. NOT BLOCKING

OLD
````
**After the merge:** the new sentences at the human's next sitting.
````
NEW
````
**Before the merge** the human sees, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, and the sentences of KNOWN-LIMITATIONS items 31 and 56. Both build gates give that list from the code, with each line whole. **After the merge,** the new sentences are at their next sitting.
````

**J50** — §7, the product; from architect 32 (first block), reviewer 27. BLOCKING

OLD
````
| `unplacedRows.ts` 70, `candidateArmSession.ts` 150, `residencyStatus.ts` 60 | 3 | 280 |
| **Product** | **10** | **431** |
| the new session test 520, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 640 |
````
NEW
````
| `unplacedRows.ts` 70, `candidateArmSession.ts` 170, `residencyStatus.ts` 60, `App.tsx` 6 | 4 | 306 |
| **Product** | **11** | **457** |
| the new session test 610, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 730 |
````

**J51** — §7, the existing test files; from architect 32 (second block), reviewer 28. NOT BLOCKING

OLD
````
| the default in existing files (at most five of the session's and `lostRows`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`) | 10 | 200 |
````
NEW
````
| the default in existing files (at most five of the session's; `lostRows`, `failedTile`, `firstLookPlace`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`) 240, and the test A1 in `App.lateResult` 25 | 12 | 265 |
````

**J52** — §7, the sums and the ceilings; from architect 32 (third block), reviewer 29. BLOCKING

OLD
````
| **Tests** | **22** | **1,830** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20 | 6 | 171 |
| **Total** | **38** | **2,432** |

**Ceilings:** product 520, tests 2,200, files 42. Over any of them is class 8, and this section is not edited.
````
NEW
````
| **Tests** | **24** | **1,985** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20, `kernel/README.md` 12 | 7 | 183 |
| **Total** | **42** | **2,625** |

**Ceilings:** product 520, tests 2,200, files 46. Over any of them is class 8, and this section is not edited.
````

**J53** — §8 item 5; from architect 28, reviewer 30. BLOCKING

OLD
````
5. `App.tsx`, `tileResidentSet.ts` or the cascade edited.
````
NEW
````
5. `tileResidentSet.ts` or the cascade edited, or `App.tsx` beyond the one member of §2.5.
````

**J54** — §8 item 8; from the join (section 5, item 5). NOT BLOCKING

OLD
````
8. A sentence for a user written by the worker.
````
NEW
````
8. A sentence for a user written by the worker, but for the KNOWN-LIMITATIONS drafts §9 names; a string that differs from its fence in §2.6; or a line of KNOWN-LIMITATIONS items 31 or 56 touched.
````

**J55** — §9, posture and form gates; from architect 29, with ADV-2026-12-22-35 item 9. NOT BLOCKING

OLD
````
- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
````
NEW
````
- **Posture, by this form:** nothing changes in what docs/09 covers; nothing changes in how the data plane admits a consumer; what the page may call changes by nothing beyond P-A's one member, which the page now also sends as true. No command, and no file under `capabilities/`.
- **No worker** is dispatched before the human's word on ADV-2026-12-22-13 is filed.
- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
````

**J56** — §9, the range of the build gates; from reviewer 31. BLOCKING

OLD
````
- **Build gates (2):** architect, reviewer. They read `<P-A's last commit>...<head>` in full. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
````
NEW
````
- **Build gates (2):** architect, reviewer. They read `<P-B's base>...<head>` in full. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
````

**J57** — §9, suites and operator; from architect 27. NOT BLOCKING

OLD
````
- **Suites:** §6. **Operator:** the three sentences at a sitting.
````
NEW
````
- **Suites:** §6. **Operator:** the strings of §2.6 at a sitting, after the human's sight before the merge.
````

**J58** — §9, what stands before the pull request leaves draft; from architect 30 and 31, reviewer 32, and ADV-2026-12-22-40 items 3 and 4. BLOCKING

OLD
````
- the unplaced entry, the member's true value and the counted terminal each have their product caller, named by line in the closing amendment;
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended, naming T1;
- the ADR-028 note is typed by the human or refused;
- the KNOWN-LIMITATIONS items are changed in this range;
- continuous integration is green on the head with main in.
````
NEW
````
- the unplaced entry, the member's true value, the counted terminal and the session's `hasUsableCovering` each have their product caller, named by line in the closing amendment;
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended in P-A's range as ADV-2026-12-22-35 item 6 fixes it, its text unchanged. The Note names no test. The test that holds its clause 5 is T1, `no status line claims every feature while a row is unread or more rows exist than are held`, in `frontends/shell/src/residency/residencyStatus.test.ts`; S4 and S5 hold it for the session and E3 for the app;
- the advisor has ruled on ADR-034 Decision 4 (b) at the share (§5's gaps);
- the ADR-028 note is appended in the words the advisor rules (ADV-2026-12-22-21 item 2, point 10; ADV-2026-12-22-40 item 3, point 4), and both build gates have checked it clause by clause;
- the human has had, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, and the sentences of KNOWN-LIMITATIONS items 31 and 56, from the list both build gates give (ADV-2026-12-22-40 item 4; ADV-2026-12-22-35 item 7), and the answer is recorded;
- the words of KNOWN-LIMITATIONS items 7, 90 and 105 and of the new item are ruled by the advisor and stand in this range;
- continuous integration is green on the head with main in.
````

**J59** — §9, KNOWN-LIMITATIONS; from reviewer 33, with ADV-2026-12-22-40 item 3, points 5, 7 and 9. BLOCKING

OLD
````
**KNOWN-LIMITATIONS:** 7, 31, 56, 90 and 105 change. One new item is owed: the row limit, the vertex share, and the geometries left out without a count. Not worded here.
````
NEW
````
**KNOWN-LIMITATIONS:** 7, 31, 56, 90 and 105 change, and one new item is owed. Not worded here.
- **Items 7, 90, 105 and the new one** are the worker's drafts in the branch. Both build gates check each sentence, and the advisor rules the words before the merge request.
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that at the share no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
- **Items 31 and 56** are the human's wording. The worker touches neither.
````

**J60** — §10; from the brief. NOT BLOCKING

OLD
````
None.
````
NEW
````
None yet.
````

# 4. The sums, counted again from the joined text

| What | Count |
|---|---|
| Tests | W1, K1b, I1, I2, U1, U2, Z1, Z2, T1, T2 (10), A1 (1), S1 to S17 (17): **28**; and the steps E1 to E5 |
| Mutations | M1 to M30: **30** |
| Timed cells | Q1: S and P, head and base, 4. Q2: the same, 4. Q3: P with and without, 2. Q4: BA and P, 2. Q5: S and P, 2. **14** |
| Product | 3 files 63, 4 files 88, 4 files 306: **11 files, 457 lines** |
| Tests | 3 files 730, 5 files 365, 12 files 265, 3 files 515, 1 file 110: **24 files, 1,985 lines** |
| Documents | **7 files, 183 lines** |
| Total | **42 files, 2,625 lines** |
| Ceilings | product 520, tests 2,200, files 46: none passed |

# 5. Contradictions, from one reading of the joined form

1. **"Answered."** The Terms said that a code 6 end arrived, but §2.4 also calls the stop at the share `answered`. Closed by J6 and J8.
2. **"Refused" in C9 against `unavailable` in C10.** Closed by J10.
3. **S7's name** still spoke of room, the rule both gates took out. Closed by J30.
4. **A sentence that outlives its cause.**
   - Take a view with the over-budget flag up and the statement cut. The user moves, the plan takes the flag down, and there is no tile to fetch. The statement is asked for.
   - On main the clearing send needs a tracked tile. The over-budget sentence would then stand while the statement runs, although nothing is cut any more. Ordinary use reaches this.
   - Neither gate has it. Closed by one more condition in J21, S17's second part (J32) and M30 (J40).
5. **§8 item 8 against the drafts ADV-2026-12-22-40 orders.** Closed by J54.
6. **R10 against A15 on the order of the readings.** Closed by J23: the manager's flag before outstanding work, the statement's own cut after it.
7. **"Red on main" against P-B's base.** Closed by J33 and J41.

**The four things you asked me to look at:**
- **The order in R10:** as item 6. A lost row, a failure and `unavailable` keep the reviewer's order.
- **The state after a Cancel:** `running` goes to `due`, any other state stays, and nothing is asked before the next plan (J16, J20). S10 and S16 hold it.
- **The five rest points:** the same five in both gates, listed once in J16.
- **The tests each claim names:** each exists in the joined form. S16 stands under C13, S17 under C3, A1 under C10.

One wording is left as it is, harmless: in §2.4's code block the comment at `failed` says "failed, refused or lost". J17 gives the one refusal that is not in it.

# 6. ADR-034 Decision 4 (b)

**Answer: no, not in its letter.** The clause, copied from the ADR: "(b) it is counted as unread, and the count is shown." At the share the shell stops the stream. The engine has counted the refused rows it met, but the count travels only on the completed terminal, which never comes. So those rows are counted and the count is not shown.

What is kept is the clause that no row count or extent may imply that every row is drawn (paraphrase). S3 says that some may not be drawn, so the rows are not dropped in silence. The same gap is there at a budget cut, a Cancel and a failure, each with its own honest sentence.

**One sentence proposed for a note:**

````
Where the statement of the Note of 2026-12-22 ends without its completed terminal, because the shell stopped it at its vertex share, at the render budget or on a Cancel, or because it failed, no count is shown of the rows refused up to then, and the status line says instead that rows may be missing, that part of the view is not drawn or loaded, or that it failed to load: a declared exception to the shown count of Decision 4 (b).
````

The rider under Decision 4 is the human's own words in that ADR: "refused by name or counted as unread and shown, never silently dropped". Whether an exception to it is the advisor's to rule or the human's is point 1 of section 9.

# 7. The note for ADR-028, for the advisor's fence

I did not count its bytes.

````
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows whose stored box cannot place them are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order cannot be relied on to answer a tile's area. One statement now reads such rows of the whole file under the active filter, up to its row limit (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, and the statement is asked again after a later plan, unless it had already reached a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. At the share the stream is stopped, the status at rest says that more such rows were found than the map loads, and they are not asked for again in that generation. The count of unread rows is then not known, and none is shown. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** At rest it reads as the render budget, also where the rows that were cut lie outside the view, and it does not raise the over-budget latch. The statement is asked again after each later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. No wire change beyond ADR-038. No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; or a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down, reopens this as a defect.
````

**Changes by the join**

| Clause | Change | Why |
|---|---|---|
| title and 1 | "rows that no area can find" and "has no place a tile can be asked for" are replaced | until piece P-C lands a tile can still bring a row with a reversed box |
| 2 | "up to its row limit" added | P-A stops at 100,000 rows |
| 11 | "more such rows exist" becomes "more such rows were found than the map loads" and "at rest" is added | the new S3; and after a Cancel no fact stands |
| 13 | "and none is shown" added | ADV-2026-12-22-40 item 3, point 5 |
| 19 | "At rest" added | J21 and J23 tell the statement's own cut at rest only |
| 20 | "a later plan" becomes "each later plan" | choice 4 |
| 21 | new: the sentence stands also for rows outside the view | ADV-2026-12-22-40 item 3, point 7 |

**The note, clause by clause**

| # | It says | Fixed in the joined form | Held by |
|---|---|---|---|
| 1 | such a row cannot be relied on to answer an area | F1; P-A §2.1 | E1, at the base |
| 2 | one statement, whole file, active filter, row limit | §2.2, §2.5 | S2, S11; the limit by P-A's U9 |
| 3 | Decisions 1 and 2 speak of tiles alone | a reading of the ADR | no test |
| 4 | one reserved key, not a cell | §2.3 | S2 |
| 5 | protected at every plan | §2.3 | Z2, S2 |
| 6 | when it goes | §2.5 (J20) | S11, S12 |
| 7 | a row brought first stays the other tile's | the existing de-duplication | S13 |
| 8 | the loss is recorded on the key | §2.5, *Lost* | S13 |
| 9 | asked again, unless at a limit | §2.4 (J15) | S13, U1 |
| 10 | the share is half the ceiling | §2.3, §7 | I1 and S6 for the cut; no test of the value |
| 11 | stopped; the status says so at rest | §2.5 (J18), §2.6 | S6, T1 |
| 12 | not asked again in that generation | §2.4 | S6, U1 |
| 13 | the count is not known, none is shown | §2.4, §2.6 | S6, U2 |
| 14 | a declared limit; a new filter starts again | §2.5 (J20) | S11 for the new filter; the rest no test |
| 15 | same ceiling; a tile in view may be trimmed | §5's gaps | no test of its own; today's budget check |
| 16 | that view reads as over budget | §2.6, line 2 | no test of its own |
| 17 | not settled while asked for or running | §2.5 (J21) | S3 |
| 18 | what the complete sentence needs | §2.5, §2.6 | S3, S4, S5, S13, T1 |
| 19 | a cut reads as the budget at rest; no latch | §2.5 (J18, J21) | S7 |
| 20 | asked again after each later plan, once a plan | §2.4 (J15) | S7, U1 |
| 21 | also for rows outside the view | §5's gaps | no test |
| 22 | cut again in a full view | §5's gaps | no test |
| 23 | class 1; no wire change beyond ADR-038; no claim; comparison declared | J1; the file list of §7 | no test |
| 24 | what reopens it | §8 items 1 and 6; C8 | S3 to S5, S7, T1 |

# 8. The strings, and what the reviewer should read narrowly

**The four strings are true of the joined design.**
- **S1** stands only on line 7 of §2.6, where every tile is whole.
- **S2a, S2b:** a counted row is one the decoder refused, and no stream can draw it.
- **S3:** at the row limit and at the share a further row was found. "Some may not be drawn" holds before and after P-C. The filter is part of the statement.

**Read narrowly, by pair:**
- J2: the base.
- J16 to J22: §2.5 as one text. In J21 the last sentence is new.
- J23: the fences byte for byte, and the order, lines 2 to 4.
- J32: S17's second part. Can the scene be set up with the cap lowered?
- J39 and J40: M17, M29 and M30.
- J43 and J58: the limits, and the list before a merge request.
- J50 to J52: the sums.
- Section 7: the note, clause by clause.

# 9. Points for the advisor, each with my default

1. **ADR-034 Decision 4 (b)** is not kept in its letter at the share. My sentence is in section 6. It makes an exception to the human's own rider, so say whether it is yours to rule or theirs. Default: your sentence as its own note, and the case told to the human in the draft of ADV-2026-12-22-40 item 4.
2. **The note for ADR-028:** the text of section 7.
3. **One condition the join adds** (section 5, item 4): the clearing send also when the statement is asked. It is a few lines in the session, one test part and one mutation. Default: yes. Without it the gap would have to be named in §5.
4. **A limit neither ruling names.** After a Cancel of the statement alone, today's stopped sentence says that the rest of the view was not loaded (paraphrase), though every tile was. Default: keep it, as with the two sentences of your point 7. It is named in J43 and wants a node.

# 10. Files

**Read whole:** from `D:/wt-data/pb-join-1222/a/`: form-pb.md, adv-40.md, gate-architect.md, gate-reviewer.md, side-by-side.md, adv-21.md, adv-23.md, adv-33.md, adv-35.md, form-pa.md, form-bc.md, form-a.md, form-c1.md. From `D:/wt/read-main-bdda7907/`: ADR-034, `residencyStatus.ts`, `tileIngest.ts`.
**Read in part:** `candidateArmSession.ts` (all but its last lines, the end of `relinquishFill`); ADR-028 (Amendment 3, the notes of 2026-09-09 and 2026-09-13, the start of Amendment 4, and its headings); `kernel/README.md` (its section on connections).
**By search only:** `App.tsx`, `WorkingCanvas.tsx`, `kernel/src/skp.rs`, `engine/src`, and `covering_bbox` over the shell's sources.
**Not read:** the end-to-end suites and the existing tests' bodies; the trial's report; KNOWN-LIMITATIONS and the walkthrough themselves; `tileResidentSet.ts` and `tileViewportStreamManager.ts`. What I say of those rests on the two gates and on comments in files I read. The ADR-028 clauses outside the parts named rest on the architect's gate.

**Departures from the brief:**
- The addition of the coordinator's later message (the ADR-028 note and one more field in the first line) is carried here in one part, not as a PART 2.
- Nine pairs come from neither gate; section 2 names them.
- I did not recompute a hash or check by script that each OLD stands once. By reading, each does, and no two pairs name the same line.

No call was refused. One read was declined for its size and was narrowed.

---

*Filed by the custodian on 2026-12-22 as it arrived (59907 bytes, sha256 6ad4ac0316b3abeb673231262d8f5ca99ba03fa1dd822afcc2192079f29b1ad2). The architect wrote no file. By the custodian's script the sixty old texts each stand once in the gated form text and no two pairs name one line. The form is committed with this list and the reviewer's narrow read of it.*
