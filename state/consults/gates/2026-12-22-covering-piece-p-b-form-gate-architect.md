VERDICT: PASS WITH NOTES — covering fix P-B, the shell's half, form gate, architect: blocking 5; corrections 33; ADR-028 clauses touched 5, a note is enough yes; seam values equal to P-A's 8 of 8; states with a false or missing sentence 4; limits not named 7; posture (a) changes nothing (b) changes nothing (c) changes nothing beyond P-A
Reviewed: form-pb.md (sha256 e02be886… as given, not recomputed) at main bdda7907

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-b-form-gate-architect.md

Every test or mutation outcome below is a PREDICTION. I read only and ran nothing. Paths are in `D:/wt/read-main-bdda7907/` unless said otherwise.

The design holds. The five blocking findings are closed by pairs, with no redesign and no second full gate.

# 1. What blocks (all Correctness)

**B1. The way out of a budget cut does not open.** §2.4 asks again "with headroom". `hasHeadroom` is a resident total under nine tenths of the ceiling. A cut leaves the total at the ceiling. A camera change frees nothing (`planTileEviction` with `incomingVertices: 0`), and later tiles evict only what they need. Main says this at its E-1 comment in `handleViewportChange`: "headroom is not the route out". The user pans and the over-budget sentence stays, though the tiles left behind could be let go. C8 fails. Pairs A9, A21, A23.

**B2. A rest point is missing, and the statement's own end says nothing.**
- When the last tracked tile is stopped by its own budget cut, `ingestAndMaybeEstablishFrame` cancels it with the nested emit suppressed, then calls `emitResidencyStatus` and `syncScanLiveness`. None of the four rest points runs. The statement is not asked for, and the count is missing at rest (C3, C6).
- §2.5 never says that the statement's terminal, cut or refusal recomputes the scan and the status.
- Pairs A10, A13, A21, A23.

**B3. A Cancel during the mint is lost.** The checks after the mint are stopped, ended and generation. A Cancel moves none of them, and `cancelUnplacedRows` has no handle yet. The statement then starts after the user stopped it (C13; docs/01 principle 7), and a later ask can run beside it. Pairs A11, A14, A21, A23.

**B4. One batch can meet both cuts, and which wins is not said.** If the share wins, rows cut by the render budget are told as past the share and never asked for again. The budget must win. Pairs A8, A12, A21, A23.

**B5. "Lost" catches every limited answer.** §2.5 marks the key partial when `more` holds, and reads *lost* as "the key is resident and not complete". Every answer with the limit fact is then lost, `isFillComplete` is false, and the "not loaded" sentence shows in place of S1. The user reads that a pan loads what is missing, and in the next sentence that it does not. Pairs A15, A21, A23.

# 2. The ruling, item by item (ADV-2026-12-22-21)

| Item | In the form |
|---|---|
| 1, order of gates | yes |
| 2, points 1 to 4 | yes; C3, §2.3, §2.5 |
| 2, point 10, the note is the advisor's | **no**: "typed by the human". A31 |
| 2, points 5, 6, 7, 9, 11, 12 | yes |
| 3, strings | by reference only; ADV-2026-12-22-23 is not cited. A1 |
| 4, the diff to the human before the merge | **no**: only "After the merge". A26 |
| 5, order | the repairs yes; choice 1 missing. A2 |
| 6, posture | asked of the gates, not answered by the form. A29 |

# 3. ADR-028

| Clause | Touched | How |
|---|---|---|
| Decision 1, tiles bounded by the view | yes | one key with no place, held for a generation |
| Decision 2, eviction by distance | yes | that key stands outside it |
| Decisions 3, 4, 5; clarification 1 | no | |
| Clarification 2, asked again when room returns | yes | not after a cut at the share |
| Clarification 3, the cascade | no | the key is a protected suppressor like any other |
| Amendment 2 (b), (c) | yes | completeness and settled also need the statement |
| Amendment 3, consequence 1 and reopen condition 1 | yes | a tile in view may be trimmed for rows outside it; a share cut that no pan clears |
| Amendment 4; notes of 09-09 and 09-13; the B and C note | no | the latch cannot see the key: `coverMembershipFor` answers false for a key that is not row:col |

A note is enough. Every touch adds one declared exception and takes back no decision. The note of 2026-09-09 is the precedent.

**The note whole** (the advisor rules the words; I did not count its bytes):

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows that no area can find are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order has no place a tile can be asked for. One statement now reads such rows for the whole file under the active filter (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, and the statement is asked again after a later plan, unless it had already reached a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. At the share the stream is stopped, the status says that more such rows exist, and they are not asked for again in that generation. The count of unread rows is then not known. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** It reads as the render budget and does not raise the over-budget latch. The statement is asked again after a later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. No wire change beyond ADR-038. No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; or a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down, reopens this as a defect.
```

Held by: *Holding* Z2, S2, S11, S12, S13. *Share* I1, S6. *Completeness* S3 to S5, T1. *Cut* S7. *What it costs a tile* is existing behaviour of the budget check, with no test of its own.

# 4. ADR-034 and ADR-038

- **T1 holds clause 5 for the words.** Name: `no status line claims every feature while a row is unread or more rows exist than are held`. File: `frontends/shell/src/residency/residencyStatus.test.ts`. It must run over every status kind and settled value. S4 and S5 hold it for the session, E3 for the app. A30 writes this in.
- "the ADR-034 Note is appended, naming T1" cannot be met: the Note's text is fixed (ADV-2026-12-22-35 item 6) and names no test. A30.
- The Note's path names P-A's form, as P-A has it. P-B's path is another file. No conflict.
- **One thing neither text says.** At the share stop, rows the decoder already refused are neither counted nor shown as a count. ADR-034 Decision 4 (b) asks for a shown count. The user is still told that more such rows are not loaded, so nothing is dropped in silence. To the advisor (§11, item 6).
- ADR-038 (Text A): no contradiction. Its point 9 is met by `wire.ts`. Its consequence, that every reader of "completed" must look at the count, is met by A5.

# 5. ADR-010, docs/01, docs/02, ADR-006

- **Rule 5:** the rows are derived and die with the generation. **Rule 6:** the share is declared with its reason. **Rule 7:** a failure is shown and logged, and recovery is one attempt a plan.
- **Late rows and the frame:** the statement needs a plan, a plan needs a frame, and the path does not write `latestUnionedExtent`. The automatic fit is guarded.
- **The anchor** is taken before the trim, as today. A row cut or badly placed therefore widens Zoom to layer (named in A25).
- **A dropped batch** has no dead end: stale batches drop by stream, generation and, with A11, attempt.
- **Principle 7:** Cancel holds once B3 is closed. **Principle 8:** each ending has a log line.
- **Modules (docs/02):** the engine chooses and counts, the data plane carries, the shell holds and speaks. Right. ADR-006 class 1.

# 6. Seams

**With P-A, 8 of 8 equal:** member `unplaced_rows`; code 6; 10 bytes; big-endian u64; flag 0 or 1 at byte 9; plain code 0 a fault; `engine.no_covering_bbox`; P-A's row limit not repeated.

| §0 fact | After B/C, A and choice 1 |
|---|---|
| F1, F5, F7, F8 | hold |
| F2, F4 | hold in other words: `isFillComplete` calls lead A's `isTileWhole`; a loss is B/C's `lostIds` |
| F3 | holds; choice 1 adds a ref beside it |
| F6 | badly worded; A3 |

- **Order:** choice 1 first (ADV-2026-12-22-30 item 2, point 5). P-B, as second, owes: main taken in; §0 re-read by symbol; choice 1's parameter and `tileVertexLimit` side by side in `ingestTileBatch`; the fit guard not touching choice 1's ref.
- **Lead A:** a failed statement must write neither `failedCoveringTerminals` nor `tilesEndedShort`. Its failed-load sentence then goes through lead A's own send of `candidate-fill-progress`, both when tiles are left to fetch and when the statement alone is asked again. A15 says so.
- **Fact (i), ask only where describe has the column:** not held. `covering_bbox` is `ds.covering().is_some()`, the fact the refusal rests on. One line in `App.tsx` is needed, which §2.7, §5 and §8 forbid. Pairs A16, A17, A19, A24, A28. Not blocking: the refusal's text reaches only the log.
- **Fact (ii), readers of a completed end:** true but not in the form. I found no other product reader than those named in A5.

# 7. What is shown

| The statement | Shown at rest | True? |
|---|---|---|
| not asked, or running | nothing; over budget B; after Cancel R | yes |
| 0, no limit | complete | yes, but for rows left out uncounted (named limit) |
| above 0 | S1 S2 | yes. A counted row stops every other stream that reads it, so it is not drawn |
| row limit reached | S1 (S2) S3 | **S3 untrue:** 100,000 rows stopped it, not what the map can hold. **And B5** |
| cut at the share | S1 S3 | true once B5 is closed |
| cut by the budget | B, settled ending | true at rest; **stands through the next fill** (A15 closes it) |
| last tile stopped at the budget, statement not asked | B | **count and limit missing** (B2) |
| failed or refused | F | true of the load; the rows may lie outside the view (limit) |
| a row lost | P | ruled |
| no usable column | P | first half yes; the second half has its own node |

- **S2 with S3:** "n rows could not be read" (paraphrase) does not claim the whole file.
- **S3, "panning or zooming does not load them":** until P-C lands, a tile may bring some rows with a reversed box.
- **S3, "a narrower filter may":** true. The filter is in the statement (P-A's U3).
- **Nothing is shown:** before the first rest; during each fill; while the statement runs (the trial's drain p95 was 30.890 ms on S and 250.632 ms on P); and without end for a user who never stops moving. During a drag and the 120 ms after it the old sentence stands, as today.
- **The complete sentence with a row missing or not asked for:** none found once B2 and B5 are closed. The ask sets `running` before any emit.

# 8. The design's own choices

| Choice | Consequence said? |
|---|---|
| once a generation, after the tiles | yes |
| half the ceiling | in the code's reason only; the cost to a tile in view is not. A25 |
| protected at every plan | same |
| stopped at the share, no count | yes; refused rows already read are not. A25 |
| one attempt a plan | yes |

**A file whose rows all have a broken box** is usable, and better than main. It shows up to 100,000 rows or 1,000,000 vertices, the same rows whatever the view, with S1 and S3. Zooming brings no more. Only a filter does. The new KNOWN-LIMITATIONS item must say this.

# 9. Tests, runs, size

- Each claim has a failing test, but for the five blocking findings. S16, S17 and A1 are added.
- S7 as named could pass while B1 stands, so its set-up is fixed in A21.
- The probe before code is right. P-A's test name `viewportQuery sends unplaced_rows false on every request` misleads once the argument exists; P-B may retitle it.
- **Q4** does not test H3 unless the vertex counts are alike. A34.
- **Q5** misses a real case. A pan while the statement runs, then Apply: four streams are being cancelled and the new first look is the fifth. It could be refused by name on the canvas. A35.
- **Size:** the form's sums are right. With my pairs: product 448 in 11 files, tests 1,935 in 22, documents 179 in 7; total 2,562 in 40. Within the ceilings.

| KNOWN-LIMITATIONS | After P-B | Whose words |
|---|---|---|
| 7 | incomplete: S1 is one more reading within budget | not settled by me |
| 31 | untrue: "Nothing is skipped and no row is counted as unread: the stream ends at that row."; also its sentence that a null geometry stops any stream that reads it | the human's |
| 56 | incomplete: one more stream; its refusal reads as F | the human's, but for named spans |
| 90 | untrue for the map: "Nothing says that a feature was left out"; title too wide | the advisor's |
| 105 | incomplete: under such a filter one more whole read | the advisor's |

Walkthrough rows L1, L5, L6, M7, M15 and M16 stay true on their own fixtures; the settled sentence comes a little later.

# 10. The human's words

**Places where a new fact stands beside a sentence the human has sat,** all in `.residency-status`:
1. the "not loaded" sentence, with S2, S3 or both;
2. the "failed to load" sentence, the same;
3. the over-budget sentence with its settled ending, the same;
4. the over-budget sentence with its paused ending, the same;
5. the complete sentence, shown less often and replaced by S1.

The "filling stopped" sentence stays alone. Beside these: items 31 and 56.

**The three rules.** Record: `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, its item 5. §2.8's three quotes agree word by word. Kept: 1 (no operation changes), 2 (only the status line changes), 3 (no fit starts; Z1, E5).

**Posture.**
- (a) docs/09: changes nothing.
- (b) Data-plane admission (ADR-019, ADR-020): changes nothing. Same ticket, origin and session checks.
- (c) What the page may call: changes nothing beyond P-A. It now sends P-A's member as true. No command, nothing under `capabilities/`.

# 11. To the advisor, each with my default

1. The ADR-028 note: as in §3.
2. S3's words. Default: "There are more rows with a missing or broken bounding box than the map loads. Panning or zooming does not ask for the rest; a narrower filter may load them." Clause check: *than the map loads* is true at the row limit and at the share; *does not ask for the rest* is true before and after P-C; *a narrower filter may* rests on U3. These are not the human's words.
3. One line in `App.tsx` for describe's fact: yes.
4. Choice 1 before P-B: yes.
5. B and F for rows that may lie outside the view: keep, named as limits.
6. Refused rows not counted at a share stop: accept, named here and in the new item. The ADR-034 Note stays as fixed.
7. A first look refused after Apply with four streams ending: a gap and a Q5 cell. A refusal there comes to you.

# 12. To the human, before the merge

The five places of §10 with each joined text as shown, and the sentences of items 31 and 56.

# 13. The pairs

**A1** — line 4. NOT BLOCKING
OLD
```
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-08; ADV-2026-12-22-07 item 5; ADR-034 Decision 4 (b); ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes
```
NEW
```
**File:** `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-08; ADV-2026-12-22-07 item 5; ADV-2026-12-22-21; ADV-2026-12-22-23 (the strings); ADV-2026-12-22-30 item 2, point 5; ADV-2026-12-22-33; ADV-2026-12-22-35 items 6 and 7; ADR-034 Decision 4 (b) and its Note; ADR-038; ADR-006 class 1; ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes; docs/01 principles 7 and 8
```

**A2** — line 5. NOT BLOCKING
OLD
```
**Base:** main with the B and C repair, lead A's repair and pull request 466 in it, then P-A's last commit
```
NEW
```
**Base:** main with the B and C repair, lead A's repair, pull request 466 and row 34's choice 1 in it, then P-A's last commit. Before the first commit the facts of §0 are read again there, by symbol. A fact that no longer holds goes to the advisor.
```

**A3** — F6. NOT BLOCKING
OLD
```
- F6. The kernel gives at most four streams a lease. Tiles use at most three.
```
NEW
```
- F6. The engine has four stream connections and four for checking filters. Tiles use at most three of each. The statement never runs beside a first look, so it takes the look's place in that count.
- F9. After the B and C repair a tile keeps the ids of the rows it lost, and `markTileComplete` clears the trim mark alone.
- F10. `describe`'s `covering_bbox` is true exactly where the engine holds a usable box column.
```

**A4** — line 25. NOT BLOCKING
OLD
```
**What the trial does not show** stays said here, by the block quoted in section 2 of the covering report (ADV-2026-12-22-08 item 4). *The committer copies that block here by script.*
```
NEW
```
**What the trial does not show** is said in ADV-2026-12-22-08 item 4 and in §0 of P-A's form. It holds here.
```

**A5** — §2.2. NOT BLOCKING
OLD
```
**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.
```
NEW
```
**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.

**The readers of a completed end,** searched over `frontends/shell/src`: `App.tsx` (the baseline arm), `candidateArmSession.ts` (the tiles' terminal and the first look's) and `table/tableSource.ts`. None of them asks for the statement, so none changes. A code 6 end that reached one of them is not a completed end there. The statement's own sink is the only one that accepts it. The type `TerminalKind` gains the member; the lookup `TERMINAL_KINDS` does not.
```

**A6** — C3. NOT BLOCKING
OLD
```
| C3 | The statement is asked for once in a generation, after a plan and after its tiles; again only under §2.4 | S1, S2, S8, S9 or U1 |
```
NEW
```
| C3 | The statement is asked for once in a generation, after a plan and after its tiles, however the last tile ended; again only under §2.4 | S1, S2, S8, S9, S17 or U1 |
```

**A7** — C13. NOT BLOCKING
OLD
```
| C13 | Cancel, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12 |
```
NEW
```
| C13 | Cancel, also while its ticket is minted, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12, S16 |
```

**A8** — §2.3, `tileIngest.ts`. BLOCKING (B4)
OLD
```
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result carries `overTileLimit?: true`, never `overBudget`. The anchor is still taken from the batch as decoded.
```
NEW
```
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`, beside the parameter row 34's choice 1 adds. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result then carries `overTileLimit?: true`; this cut by itself never sets `overBudget`. Where what is left still does not fit the render budget, the result carries both. The anchor is still taken from the batch as decoded.
```

**A9** — §2.4, when it is due. BLOCKING (B1)
OLD
```
- `isUnplacedRowsDue(state, { lost, headroom, attemptAllowed })`: true for `due`, for `failed`, for `cut-by-budget` with headroom, and for an answered state that lost a row and has no `more`;
```
NEW
```
- `isUnplacedRowsDue(state, { lost, overBudget, attemptAllowed })`: false without `attemptAllowed`; else true for `due`, for `failed`, for `cut-by-budget` while the manager's over-budget flag is down, and for an answered state that lost a row and has no `more`. `hasHeadroom` is not read: the canvas ordinarily frees nothing at a camera change, so the total stays near the ceiling after a cut although tiles out of view can be let go;
```

**A10** — §2.5, the ask. BLOCKING (B2)
OLD
```
- `askUnplacedRowsIfDue()`, called at the four rest points before `syncScanLiveness` and `emitResidencyStatus`. It sets `running` before any await, so the status and the scan see it at once.
```
NEW
```
- `askUnplacedRowsIfDue()`, called at the five rest points before `syncScanLiveness` and `emitResidencyStatus`: the end of a plan; a tile's terminal; a dropped tile; the end of a look that followed a plan; and the end of `ingestAndMaybeEstablishFrame`, where the last tracked tile may just have been stopped at the render budget. It asks only when a plan has run, no tile is tracked, no look is running, and the session is neither stopped nor ended. It sets `running` before any await, so the status and the scan see it at once.
```

**A11** — §2.5, the issue. BLOCKING (B3)
OLD
```
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation); then the sink.
```
NEW
```
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation) and, last, the attempt; then the sink. The attempt is a number that every ask and every `cancelUnplacedRows` raises. A ticket whose attempt is no longer the current one is cancelled and its stream never started. A refused mint or a failed attach of the current attempt gives `failed`; a refusal that says the session ended goes to `manager.notifySessionEnded`.
```

**A12** — §2.5, the sink. BLOCKING (B4)
OLD
```
- **The sink.** A batch of another stream or generation is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overTileLimit` cancels the stream and gives `answered` with no count and `more`. `overBudget` cancels it and gives `cut-by-budget`. The manager's budget flag is not touched.
```
NEW
```
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone cancels the stream and gives `answered` with no count and `more`. The manager's budget flag is not touched.
```

**A13** — §2.5, the terminal. BLOCKING (B2)
OLD
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`.
```
NEW
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`. A terminal of an earlier attempt changes no state.
- **After its terminal, either cut and a refusal** the session calls `emitResidencyStatus` and `syncScanLiveness`: this is the settling moment, and no tile will bring another.
```

**A14** — §2.5, the cancel. BLOCKING (B3)
OLD
```
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`.
```
NEW
```
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`. It raises the attempt also while a ticket is being minted. A running state goes back to `due`; on a reissue every state does.
```

**A15** — §2.5, the readers. BLOCKING (B5)
OLD
```
- `hasOutstandingWork`, `currentSettledState` and `isFillComplete` read the state as §1.3 of the covering report says. *Lost* is read from the canvas: the key is resident and not complete.
```
NEW
```
- **The readers.** `hasOutstandingWork` is also true while the state is `running`. `currentSettledState` takes `running` as an untiled stream running, and `failed` as a failure. `isFillComplete` also needs `answered` and no row lost. At rest a `cut-by-budget` state sends the over-budget status.
- ***Lost*:** the state is `answered` without `more`, and the canvas holds the key resident and not complete. With `more` the key is partial by the limit, and nothing is read as lost.
- **Not written:** a failed statement writes neither `failedCoveringTerminals` nor `tilesEndedShort`, and no mark on the canvas.
- **No sentence outlives its cause.** The new reading and an over-budget status sent for the statement's cut alone set `standingWithinBudgetComplete`, as lead A's repair does for the failure sentence. The existing send of `candidate-fill-progress` then clears them when a plan leaves tiles to fetch or the statement is asked again.
```

**A16** — §2.5, one attempt. NOT BLOCKING (fact (i))
OLD
```
- Each plan allows one attempt.
```
NEW
```
- Each plan allows one attempt.
- **Only where the column is there.** `CandidateArmSessionDeps` gains `hasUsableCovering?: boolean`; absent reads as true. `App.tsx` passes `describe`'s `covering_bbox`. Where it is false the state is `unavailable` from the start of every generation and the statement is never asked for. The engine's refusal speaks of a viewport filter, which this statement has not.
```

**A17** — §2.7. NOT BLOCKING
OLD
```
**2.7 Declared unchanged:** `App.tsx`; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; every sentence shown today; commands and `capabilities/`.
```
NEW
```
**2.7 Declared unchanged:** `App.tsx`, but for the one fact of §2.5 it passes to the session; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; the words of every sentence shown today; commands and `capabilities/`.
```

**A18** — T1. NOT BLOCKING
OLD
```
| T1 | `residencyStatus.test.ts` | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
```
NEW
```
| T1 | `residencyStatus.test.ts` (every status kind and every settled value, each with every pair of facts) | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
```

**A19** — S9. NOT BLOCKING
OLD
```
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded and asks once` | red at the ask |
```
NEW
```
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded and never asks` | the worker says it from a run |
```

**A20** — M15. NOT BLOCKING
OLD
```
| M15 | `engine.no_covering_bbox` read as a failure | S9 |
```
NEW
```
| M15 | `hasUsableCovering` not read by the session | S9 |
```

**A21** — S15 and the set-ups. BLOCKING (B1 to B5)
OLD
```
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |
```
NEW
```
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |
| S16 | `a Cancel while the ticket of the unplaced rows is minted starts no stream, and the next plan asks once` | red |
| S17 | `the unplaced rows are asked for when the last tile of a plan is stopped at the render budget` | red |

**Set-ups that decide the result:**
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
- S7: the cut leaves the resident total at the ceiling. The camera then moves so that tiles left behind can be let go, and the total is still at or above nine tenths of the ceiling when the statement is asked for again. The over-budget sentence is gone while that ask runs. A second part sends one batch that passes both the share and the render budget: it reads as the render budget and is asked for again.
- S8 asserts that no over-budget status is sent, and that the failure sentence is gone while the new ask runs.

**In `App.lateResult.test.tsx`:** A1, `the session asks for the unplaced rows only where describe says the box column can be used`.
```

**A22** — M14. NOT BLOCKING
OLD
```
| M14 | no new attempt after a plan | U1, S8, S10 |
```
NEW
```
| M14 | no new attempt after a plan | U1, S7, S8, S10 |
```

**A23** — M22 and new mutations. BLOCKING (B1 to B5)
OLD
```
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |
```
NEW
```
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |
| M23 | a budget cut asked again only with `hasHeadroom` | S7 |
| M24 | no ask at the end of `ingestAndMaybeEstablishFrame` | S17 |
| M25 | the attempt not compared after the mint | S16 |
| M26 | `overTileLimit` tested before `overBudget` | S7, second part |
| M27 | *lost* read although `more` holds | S5, S6 |
| M28 | `App.tsx` passes true whatever describe says | A1 |
```

**A24** — §5, invalidator. NOT BLOCKING
OLD
```
- `App.tsx` or `tileResidentSet.ts` must change;
```
NEW
```
- `App.tsx` must change beyond the one fact of §2.5, or `tileResidentSet.ts` must change;
```

**A25** — §5, gaps. NOT BLOCKING
OLD
```
- while the queue is stalled over budget the statement waits;
```
NEW
```
- while the queue is stalled over budget the statement waits;
- where every row's box is broken, the map shows the first rows up to the limits, the same ones whatever the view; only a filter brings others;
- the held rows count against the render budget, so a tile in view may be cut while such rows outside the view stay;
- in a view whose own tiles fill the budget, the statement is read and cut again after each camera change;
- rows the decoder refused before a cut at the share are not told as a count;
- the over-budget and the failure sentences speak of this view, and the rows they then stand for may lie outside it;
- Zoom to layer reaches further once the rows have come, and a row with wrong coordinates widens it;
- three tiles of a later camera change and the statement hold all four stream connections: the Table or an export may then be refused by name, and so may the first look of an Apply pressed at that moment;
```

**A26** — §6, the human's sight. NOT BLOCKING, before the commit
OLD
```
**After the merge:** the new sentences at the human's next sitting.
```
NEW
```
**Before the merge** the diff goes to the human with each sentence as it would then be shown (ADV-2026-12-22-21 item 4). **After it,** the new sentences are at their next sitting.
```

**A27** — §9, suites. NOT BLOCKING
OLD
```
- **Suites:** §6. **Operator:** the three sentences at a sitting.
```
NEW
```
- **Suites:** §6, with 28 mutations in place of the 22 named there. **Operator:** the three sentences at a sitting, after the human's sight before the merge.
```

**A28** — §8 item 5. NOT BLOCKING
OLD
```
5. `App.tsx`, `tileResidentSet.ts` or the cascade edited.
```
NEW
```
5. `App.tsx` edited beyond the one fact of §2.5, or `tileResidentSet.ts` or the cascade edited.
```

**A29** — §9, posture. NOT BLOCKING
OLD
```
- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
```
NEW
```
- **Posture, by this form:** nothing changes in what docs/09 covers; nothing changes in how the data plane admits a consumer; what the page may call changes by nothing beyond P-A's one member, which the page now also sends as true. No command, and no file under `capabilities/`.
- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
```

**A30** — §9, the ADR-034 Note. NOT BLOCKING, before the commit
OLD
```
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended, naming T1;
```
NEW
```
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended as ADV-2026-12-22-35 item 6 fixes it. Its clause 5 is held by T1, `no status line claims every feature while a row is unread or more rows exist than are held`, in `frontends/shell/src/residency/residencyStatus.test.ts`; S4 and S5 hold it for the session and E3 for the app;
- the human has seen the diff with each sentence as shown, and has answered on items 31 and 56 (ADV-2026-12-22-21 item 4; ADV-2026-12-22-35 item 7);
```

**A31** — §9, the ADR-028 note. NOT BLOCKING, before the commit
OLD
```
- the ADR-028 note is typed by the human or refused;
```
NEW
```
- the ADR-028 note is appended in the advisor's words (ADV-2026-12-22-21 item 2, point 10);
```

**A32** — §7, six rows. NOT BLOCKING
OLD
```
| `unplacedRows.ts` 70, `candidateArmSession.ts` 150, `residencyStatus.ts` 60 | 3 | 280 |
| **Product** | **10** | **431** |
| the new session test 520, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 640 |
```
NEW
```
| `unplacedRows.ts` 70, `candidateArmSession.ts` 165, `residencyStatus.ts` 60, `App.tsx` 2 | 4 | 297 |
| **Product** | **11** | **448** |
| the new session test 600, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 720 |
```
OLD
```
| the default in existing files (at most five of the session's and `lostRows`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`) | 10 | 200 |
```
NEW
```
| the default in existing files (at most five of the session's and `lostRows`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`), and A1 in `App.lateResult` | 10 | 225 |
```
OLD
```
| **Tests** | **22** | **1,830** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20 | 6 | 171 |
| **Total** | **38** | **2,432** |
```
NEW
```
| **Tests** | **22** | **1,935** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20, `kernel/README.md` 8 (the statement in its count of connections) | 7 | 179 |
| **Total** | **40** | **2,562** |
```

**A34** — Q4. NOT BLOCKING
OLD
```
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95 | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
```
NEW
```
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95, with the resident vertices of each; H3 is spoken of only where the two counts are within one tenth | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
```

**A35** — Q5. NOT BLOCKING
OLD
```
| Q5 pool | S | 20 opens | any refusal for want of a connection |
```
NEW
```
| Q5 pool | S; P | S: 20 opens. P: 20 times an Apply pressed while the statement and three tiles run | S: any refusal for want of a connection. P: a first look refused for it goes to the advisor |
```

There is no A33. A32 holds three OLD and NEW blocks.

# 14. Files read

- From `D:/wt-data/pb-fgate-1222/a/`: form-pb, draft-pb, adv-21, adv-23, adv-33, adv-35, form-pa, form-bc, form-a, form-c1.
- Code, whole: `candidateArmSession.ts`, `residencyStatus.ts`, `tileIngest.ts`, `tileResidentSet.ts`, `limits.ts`, `wire.ts`, `transport.ts`.
- Code, in part: `WorkingCanvas.tsx`, `App.tsx`; by search `tileGrid.ts`, `tileViewportStreamManager.ts`, `skp/types.ts`, `engine/src` and `kernel/src/skp.rs` (covering).
- Documents: ADR-028 whole; ADR-010 rules 5 to 7; ADR-034 Decisions 3 to 5; ADR-038 as Text A in P-A's architect gate report; KNOWN-LIMITATIONS 7 in part, 31, 56, 90, 105; walkthrough rows L1 to L9 and M5 to M16; the message of 2026-12-17.
- Folders searched: `frontends/shell`, `docs`, `docs/adr`, `kernel`, `engine/src`, `protocol/skp`, `state/directives`, `state/consults/gates`, `state/drafts`.

# 15. Not read

`tableSource.ts` and the e2e suites, beyond search hits; the walkthrough's other rows that hold the sentences; ADR-019, ADR-020 and docs/09, so posture (a) and (b) rest on the form touching no such code; docs/08 beyond its list of measures; the trial's report; `release/v0.2`. The other gate's report was not looked for.

# 16. Departures from the brief

- A32 holds three blocks under one number, and A33 is not used. The count of 33 is of whole numbered pairs besides A32's extra blocks: A1 to A32, A34 and A35 are 34 headings, of which A27 only carries the mutation count into §9, so that §6's long line stays as it is.
- Blocking pairs: A8 to A15, A21 and A23.

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived, its lines without the two-space indent the message frame adds (38703 bytes, sha256 c0b38249f75ee1f47a952fce00a8858ce4cf3fd4a3d566c3ead6b065dc6d166f). The architect wrote no file. The thirty-six old and new blocks, under thirty-four headings, apply to the gated bytes, each old text once, by the custodian's script; twenty lines of the form are changed by both gates, and one joined list settles them. Words of the third string of ADV-2026-12-22-23 stand in it only where it judges them.*
