P-B FORM DRAFTED AT 3e6e5ffc: P-A's interface suffices yes; asked for once a generation, when the first plan's tiles have ended; held under one new reserved key with its own vertex share, eviction prevented for the key itself and marked partial for a shared row lost with its owner; readers of a completed end 9, that change 1; new readings of the status line 1 (and the same facts added to 3 existing ones); strings owed 3; files 38; product lines about 430; test lines about 1,830; claims 14; tests 25 and one end-to-end suite of 5 steps; mutations 22; gates 4; gateable with P-A yes, each on its own range; must be on main first the B and C repair, lead A's repair and pull request 466; posture docs/09 nothing, admission nothing, page calls nothing beyond P-A's; open points 12

A draft by reading only. Nothing was run and nothing was changed. Papers in D:/wt-data/pb-1222 are named by their file; everything else is at 3e6e5ffc.

---

# 1. The reading first

## 1.1 What I found otherwise

**Against the packet's P-B:**

1. **"Protected whenever its held extent meets the view" leaves a gap.** Protection is refreshed only at a plan, in `applyTileViewportContext`. The statement's rows arrive after a plan. Between two plans the key would be unprotected, and its own batch could choose it for eviction, because `ingestTileBatch` offers every resident key. The form therefore protects the key at every plan, inside the canvas.
2. **The key would also feed two session fields.** `ingestAndMaybeEstablishFrame` writes `latestUnionedExtent` for every key. Its else-branch writes `tileGenerationUntrimmed`. The statement needs its own path.
3. **The packet does not name the automatic fit.** `pushTileBatch` fires the one-shot fit on the first batch of any key. After a first look that failed with no batch, a later statement batch would move the map. A guard is needed.
4. **The packet has no ceiling for a protected key.** The trial's file BA holds about 10 million vertices of first-kind rows. `MAX_RESIDENT_VERTICES` is 2,000,000. A protected key could fill all of it and leave no room for sound tiles. That is worse than main.

**Against P-A's §7 and its interface:** it suffices. Two consequences for P-B:

- `Terminal` in `transport.ts` carries only text. Code 6 needs a typed branch before the lookup in `TERMINAL_KINDS`, because index 5 there is the client-local `SinkPoisoned`.
- A stream the shell cancels itself carries no count. When P-B stops the statement at its own share, the count is not known.

**Against the B and C draft:** nothing that contradicts it. P-B depends on two of its results:

- a row lost with its owner is a fact of its own (`lostUnder`), and it does not feed the over-budget latch;
- `clearTile` passes a protection predicate. P-B's key is in that predicate because the canvas puts it there.

**In the tests:** the candidate session's tests answer every `viewportQuery` alike and read the last started stream. Four test files hold 134 lines that count calls or read that last stream. A second untiled stream in each generation will disturb some of them. How many cannot be read (item 9).

## 1.2 Readers of a completed end

| # | Reader | Today | With code 6 |
|---|---|---|---|
| 1 | `App.tsx`, `makeManagerCallbacks` (baseline arm) | records the delivery complete | unchanged: never asks for the statement |
| 2 | `candidateArmSession.ts`, manager `onTerminal`: `markTileComplete` | tile complete if untrimmed | unchanged |
| 3 | the same: `markTileResidentEmpty` | an empty tile is resident | unchanged |
| 4 | the same: the failure record | any other kind is a failure | unchanged. A code 6 on a tile breaks the contract and is recorded as a failure |
| 5 | untiled sink: the failure record | as 4 | unchanged |
| 6 | untiled sink: the settling block | recomputes the status after a plan | the kind test is unchanged. It becomes one of the rest points of item 2 |
| 7 | untiled sink: the first-look plan | plans the shown view | unchanged |
| 8 | `table/tableSource.ts` | phase completed | unchanged: the Table asks with no area and gets code 0 |
| 9 | `streaming/wire.ts`, `decode` | code to kind, the rest as text | **changes:** code 6 becomes `CompletedCounted` with its two facts |

`adapterWs.ts` forwards a terminal and reads no kind. The new statement's own sink is the only consumer of `CompletedCounted`.

## 1.3 Readers of the settled state

| Reader | Today | With P-B |
|---|---|---|
| `settledState` | six inputs | the function is unchanged; two inputs are fed more (next row) |
| `currentSettledState` | an untiled look running means not settled; a recorded failure means partial failure | also true while the statement is being minted or is running; a failed statement counts as a failure |
| `isFillComplete` | plan, budget, tiles, truncation, failures | also needs the statement answered and no row of it lost |
| `emitResidencyStatus`, complete branch | the complete sentence | with a count above zero or more rows not held, the new reading |
| the same, partial and partial-failure branches | their sentences | the sentence stands; the facts stand beside it |
| the same, over-budget branch | the over-budget sentence | also reached at rest when the statement was cut by the render budget; the facts stand beside it |
| `hasOutstandingWork`, `syncScanLiveness` | look or tiles | also the statement. Cancel, the Jobs row and the liveness text follow with no change in `App.tsx` |
| `mapSettled` in `App.tsx` | the scan is not in flight | no code change; the Table re-reads after the statement too |
| `nextResidencyStatus` | builds each status anew, field by field | must carry the new field, or it is lost |
| `residencyStatusText` | one sentence per state | the new sentence and the added clauses |

---

# 2. When the statement is asked for

**Settled by reading: after the first plan's tiles have ended, once in a generation.**

| Moment | For | Against |
|---|---|---|
| at the start | the rows come early | it takes a lease beside the look. It runs before the grid frame exists, and its extent would then reach the frame |
| at the look's end, beside the first tiles | the view settles a little sooner | three tiles and the statement hold all four stream leases, so opening the Table during a fill would be refused, which today it is not. It also mints when the look's lease may not be free yet; the tiles have a bounded requeue for that refusal and the statement would need one |
| **when the tiles have ended** | the first look and the first tiles never meet it; one lease of four; no second requeue | its rows appear last; the view settles later by its length; a user who never stops moving waits for it |

The trial does show the statement beside tiles. The first batch's p95 alone was 92.517 ms (one tile) and 116.459 ms (three tiles). Beside statement B it was 113.080 and 114.986 ms. By ADV-2026-12-22-08 item 4, verbatim:

> What the trial does not show stays said wherever B's gain is spoken of, and P-A's form carries it: no gain where every row group holds rows of the first kind or where the filter is on the float column; nothing for a file in no spatial order; a warm cache only; no cancel latency and no lease occupancy; the filters and the NaN pattern did not pass admission. These are consult figures and make no claim on a budget.

**The rule.** The statement is asked for when all of these hold:

- a plan has run in this generation;
- no tile is tracked, and no look is running or being minted;
- the session is neither stopped nor ended;
- the statement is due, and no attempt was made since the last plan.

**Where the rule is tested:** at the end of a plan, at a tile's terminal, at a dropped tile, and at the end of a look that followed a plan. Each time it is tested before the scan state and the status are sent, so no false rest is shown between the tiles and the statement. It is not tested in `onTileSuperseded`: the only unguarded route there is the session's end, before `sessionEnded` is set.

| Event | What happens |
|---|---|
| **A slow reader** | The credit window (4 batches) stops the engine, and the lease stays held. The first tiles are done by then. Tiles of a later camera change run beside it: three tiles and the statement hold four leases. The Table, an export or a publish may then be refused by name. KNOWN-LIMITATIONS 56 is owed |
| **A full pool at the mint** | Refused, never queued. Read as a failed load, and asked again at the next plan |
| **A new filter, Clear, the Colour-by refill, Recover** | The reissue raises the generation, cancels a running statement and starts at "due". A ticket minted late is cancelled unstarted. The new statement carries the new filter |
| **A new open** | A new session; the old one's `stop` cancels the statement |
| **A refused mint** | As a full pool. A refusal that says the session has ended goes to `manager.notifySessionEnded` |
| **No usable box** (`engine.no_covering_bbox`) | Every tile is refused too. The statement is not asked again in this generation |
| **A lost connection, a failed end** | Rows already held stay. Read as a failed load, and asked again at the next plan |
| **A cancel** | `relinquishFill` cancels it. Rows held stay. Asked again after the next plan's tiles |
| **A plain completed end, code 0** | P-A calls this a fault. Read as a failed load, with a log line |

**Asked again, and when.** Only after a later plan, and only after a failure, a refusal, a cancel, a lost row, or a cut by the render budget with room again (`hasHeadroom`). The two sentences that tell the user to pan or zoom therefore stay true. It is never asked again after a counted answer or a cut at its share, until a new generation.

**One gap, stated.** While the tile queue is stalled over budget the tiles never end, so the statement waits. The over-budget sentence stands and is true.

---

# 3. How the rows are held

**The key.** `UNPLACED_ROWS_TILE_KEY` in `tileGridConstants.ts`. It is not a "row:col" key. It joins `RESERVED_TILE_KEYS` in `tileIngest.ts` and `WorkingCanvas.tsx`. No plan names it and no camera change removes it. Only a new generation or the session's end clears it.

**Its place against the ceilings.**

- `MAX_RESIDENT_VERTICES` counts it like any tile.
- It has a share of its own: `MAX_UNPLACED_ROWS_VERTICES` = 1,000,000, half the ceiling. The reason: sound rows keep at least the other half in every view. It is a choice, not a measurement.
- A row past the share is not held. The session cancels the statement, as it does for a tile whose remainder cannot fit, and the key is marked partial (ADV-2026-12-21-10 item 8).
- A repeat of a held row costs nothing, by the count C-3's repair introduced.

**What is evicted first.** Tiles out of view, farthest first; then the first look, when it is out of view; the new key never. A batch that still does not fit is trimmed. A tile's own batch trimmed this way reads as over budget, as today.

**The cascade (item 9): marked, not prevented.**

- The key itself is never evicted. The canvas protects it at every plan.
- A shared row is stored under whichever key brought it first. First-kind rows among the first 10,000 belong to the first look. Before P-C, some belong to a tile.
- When that owner is evicted, the shared row goes with it. By the B and C repair the key then carries a loss.
- The complete sentence is then refused, and the statement is asked again after the next plan. The key then owns the row, so that row is not lost this way again in that generation.
- **Why not prevented:** the row's geometry would have to move to the key when the repeat arrives. `TileResidentSet`'s own account rejects moving geometry, and it is not a few lines. The cascade's rule for a tile's own rows stays as it is.
- Test S13 proves it.

**Repeats** are dropped by id in `addBatch`, unchanged.

**The anchor and the frame (item 13).**

- *Anchor of Zoom to layer:* the statement's rows feed it, through the existing `fitAnchorRef`. As today, the anchor takes each batch before the trim, so it may include a row that was cut.
- *Frame:* never. The statement runs only after a plan, a plan needs a frame, and the statement's path does not write `latestUnionedExtent`.
- *Automatic fit:* never started by this key.

---

# 4. What is shown

A = today's complete sentence. P = "some areas were not loaded". F = "part of this view failed to load". B = the over-budget sentence, with its suffix at rest. R = the "filling stopped" sentence. **N = the new reading.** "+facts" = the count and the limit fact stand beside the sentence.

| The statement | All tiles complete | A tile partial or cut off | A tile failed | Over budget | After Cancel |
|---|---|---|---|---|---|
| not yet asked, or running | nothing is said; a standing A is withdrawn | nothing | nothing | B | R |
| answered, 0, no limit | A | P | F | B | R |
| answered, above 0, no limit | **N** with the count | P +facts | F +facts | B +facts | R |
| answered, limit reached | **N** with the limit fact, and the count if above 0 | P +facts | F +facts | B +facts | R |
| cut at the share | **N** with the limit fact; the count is not known | P +facts | F +facts | B +facts | R |
| cut by the render budget | B | B | B | B | R |
| failed, refused or lost | F | F | F | B | R |
| a held row lost with its owner | P | P | F | B | R |
| no usable box | P | P | F | B | R |

**No state has two readings.** The order is fixed: R, then B, then F, then P, then N, then A. The first that holds is the one shown.

**The third ending (ADV-2026-12-22-07 item 5).** After a move the view shows the rows (A or N), or B, or, for a file with no usable box column, P. Never A with rows missing. N adds a true ending to the first of the three. Choice 1's form must name it if P-B lands first.

**The B and C repair.** A lost row reads P there and P here. It never reads B.

**Lead A's trap.** A failed statement reads F and never raises the budget flag.

**Strings owed: 3.** All in `residencyStatus.ts`, shown in `.residency-status`. The words are the advisor's (item 15).

| # | Place | Purpose | Facts it may state |
|---|---|---|---|
| 1 | in place of A | the view is filled, and it may not say that everything is shown | every tile of this view was loaded; N features are loaded, some perhaps outside the view; some rows of the file, or of the filtered rows, are not drawn. The place of those rows is not known, so it may not say they are in this view |
| 2 | after 1, P, F or B | the count | n rows could not be read and are not drawn; one form for 1 and one for more. With the limit, n counts only the rows that were read |
| 3 | after 1, P, F or B | the limit fact | more rows whose stored box cannot place them exist than the map holds. How many is not known. Panning does not bring them; a narrower filter may |

Two existing sentences are used for new causes. Please check the words against them:

- F for a refused statement: "but part of this view failed to load; pan or zoom to retry" (verbatim span). True: it is asked again.
- P for a lost row: "some areas were not loaded" (verbatim span). The missing thing is a row, not an area. The B and C draft accepts the same reading.

---

# 5. The form

**Path:** `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`

---

**Title:** The covering fix's shell half: the unplaced rows held across views and the count shown (P-B)
**Node:** `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`
**Form:** full. **Branch and pull request:** one, shared with P-A (ADV-2026-12-21-10 item 2)
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-08; ADV-2026-12-22-07 item 5; ADR-034 Decision 4 (b); ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes
**Base:** main with the B and C repair, lead A's repair and pull request 466 in it, then P-A's last commit

## §0. Disclosure

**Facts, by symbol:**
- F1. `build_sql`'s area comparisons drop a first-kind row without a word.
- F2. `emitResidencyStatus` sends the complete reading when the tiles are complete. It knows nothing of those rows.
- F3. `pushTileBatch` sets the anchor and starts the one-shot fit for any key.
- F4. The tests of `isFillComplete` and `settledState` are the only gates before the complete sentence.
- F5. `nextResidencyStatus` rebuilds each status from named fields.
- F6. The kernel gives at most four streams a lease. Tiles use at most three.
- F7. `wire.ts` reads an unknown terminal code as `DecodeFailed`.
- F8. After P-A every other stream still stops by name at a row it cannot read. A file with such a row among the first look's 10,000 rows therefore still fails its first look.

**Hypotheses:**
- H1. The untiled look returns the file's first 10,000 rows in file order. The end-to-end file rests on it; E3 fails by name if it does not hold.
- H2. When the first tiles have ended, at least one lease is free.
- H3. The held rows cost no more a frame than the same number of tile vertices.
- H4. At most ten existing test files need the default answer.

**What the trial does not show** stays said here, by the block quoted in section 2 of the covering report (ADV-2026-12-22-08 item 4). *The committer copies that block here by script.*

**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived.

## §1. What this form may and may not claim

| # | Claim | Falsified by |
|---|---|---|
| C1 | At rest, every unplaced row the statement returned within the share and the render budget is drawn | a row absent in S2 or E1 |
| C2 | Those rows stay through pans and zooms, with no second ask | a row gone, or a second statement, in S2 or E2 |
| C3 | The statement is asked for once in a generation, after a plan and after its tiles; again only under §2.4 | S1, S2, S8, S9 or U1 |
| C4 | While it is outstanding no complete sentence is shown | S3 |
| C5 | While the count is above zero, or more rows exist than are held, no status line says or implies that every row is drawn | T1, S4, S5 or E3 |
| C6 | The count and the limit fact stand in every reading at rest that is not "filling stopped" | T2, S4 |
| C7 | The held rows never pass their share; a cut there is said and stops the stream | I1, I2, S6 |
| C8 | A cut by the render budget reads as the render budget and is asked again when there is room | S7 |
| C9 | A failed, refused or lost statement reads as a failed load, never as the budget, and is asked again | S8, S15 |
| C10 | A file with no usable box column ends on "some areas were not loaded" | S9 |
| C11 | A row lost with its owner forbids the complete sentence, is asked for again and comes back | S13 |
| C12 | The rows feed Zoom to layer, never the frame and never the automatic fit | Z1, S14, E5 |
| C13 | Cancel, a new filter and the session's end each stop it, and no late batch is drawn | S10, S11, S12 |
| C14 | A code 6 frame of any other length or flag is a decode failure | W1 |

**May not claim:** any docs/08 figure not measured here; any gain of statement B without its limits; that rows past a limit are sound; that every unreadable geometry is counted (P-A's guards leave some out); that an export or a bundle of Current view is mended; anything for the baseline arm (dev only), macOS or Linux.

## §2. The change

**2.1 `streaming/transport.ts`, `streaming/wire.ts`.** `Terminal` becomes a union. The second member is `{ kind: "CompletedCounted"; detail: ""; unread: bigint; rowLimitReached: boolean }`. `decode` tests code 6 before the lookup: exactly 10 bytes; bytes 1 to 8 as a big-endian u64, kept a `bigint`; byte 9 is 0 or 1. Anything else is malformed. `TERMINAL_KINDS` is not edited. The mirror comment is brought up to date.

**2.2 `skp/client.ts`.** `viewportQuery` gains a last parameter, `unplacedRows = false`, sent as `unplaced_rows`. Its one caller with `true` is the session. No other caller changes.

**2.3 The canvas.**
- `tileGridConstants.ts`: `UNPLACED_ROWS_TILE_KEY`.
- `limits.ts`: `MAX_UNPLACED_ROWS_VERTICES = 1_000_000`, with its reason.
- `tileIngest.ts`: the key is reserved. `ingestTileBatch` takes an optional `tileVertexLimit`. Where the key's vertices and the batch's rows not yet held pass it, the batch is cut at a whole row, before the budget check. The result carries `overTileLimit?: true`, never `overBudget`. The anchor is still taken from the batch as decoded.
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
- `isUnplacedRowsDue(state, { lost, headroom, attemptAllowed })`: true for `due`, for `failed`, for `cut-by-budget` with headroom, and for an answered state that lost a row and has no `more`;
- `unplacedFacts(state)`: the count and `more`, or nothing.

**2.5 `residency/candidateArmSession.ts`.**
- `askUnplacedRowsIfDue()`, called at the four rest points before `syncScanLiveness` and `emitResidencyStatus`. It sets `running` before any await, so the status and the scan see it at once.
- `issueUnplacedRows()`, on the pattern of `issueUntiledQuery`: mint with no area, no limit, the current filter, the session's columns and `true`; attach; then the checks in the same order (stopped, session ended, generation); then the sink.
- **The sink.** A batch of another stream or generation is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overTileLimit` cancels the stream and gives `answered` with no count and `more`. `overBudget` cancels it and gives `cut-by-budget`. The manager's budget flag is not touched.
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`.
- `cancelUnplacedRows()`, with its own set of self-cancelled handles, called from `relinquishFill`, `reissueUnrestricted`, `endCandidateSession` and `stop`.
- `hasOutstandingWork`, `currentSettledState` and `isFillComplete` read the state as §1.3 of the covering report says. *Lost* is read from the canvas: the key is resident and not complete.
- Each plan allows one attempt.
- Log lines: `candidate-unplaced-rows-terminal`, `candidate-unplaced-rows-cut`, `candidate-unplaced-rows-refused`. They state facts of the stream only.

**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint | null; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives string 1 in place of the complete sentence and adds strings 2 and 3. The words come from the advisor's ruling on this form.

**2.7 Declared unchanged:** `App.tsx`; the tile manager; the first look and its limit; the frame; eviction order; the cascade; the Table's statement; exports and bundles; the over-budget latch; every sentence shown today; commands and `capabilities/`.

**2.8 The three design rules** (the human's message of 2026-12-17, verbatim; ADV-2026-12-17-39 item 4):
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button changes.
- "Scrolling never changes a control that is not open." Kept: only the status line's text changes, after the work a pan already starts. No control changes.
- "Opening a tool never moves the map." Kept: no tool is opened, and the late rows never start the automatic fit (Z1, E5).

## §3. Fixtures

| Fixture | Content | Expected |
|---|---|---|
| in tests | batches by `attributeBatchIpc`, both ceilings lowered in the file as `candidateArmSession.realIngest.test.tsx` does | written beside each step |
| the terminal in tests | the 10 bytes of P-A's §2.4, through the real `FrameDecoder` | the two facts |
| `unplaced-clean.parquet` | 12,000 polygons. The first 11,000 are sound. The last 1,000 are first-kind in five forms (a NULL struct, a NULL member, NaN, infinite, reversed), with sound geometry in one cluster | count 0; the cluster is drawn |
| `unplaced-counted.parquet` | the same, and 3 more first-kind rows whose geometry the polygon decoder refuses | count 3 |
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |

The two end-to-end files come from ignored generators in `kernel/tests/manual_walkthrough_fixtures.rs`, on drive D:. The suite checks their sha256 before and after.

## §4. Tests and mutations

"Red" is the predicted result of the test's body at P-A's last commit.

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
| T1 | `residencyStatus.test.ts` | `no status line claims every feature while a row is unread or more rows exist than are held` | absent |
| T2 | `residencyStatus.test.ts` | `the count and the limit fact pass the reducer and stand beside the over-budget and the partial readings` | absent |

**New file `candidateArmSession.unplacedRows.test.tsx`,** the real session, manager and canvas; only the kernel's boundary, the log and the instrument are mocked:

| # | Name | There |
|---|---|---|
| S1 | `the unplaced rows are asked for once, after the first plan's tiles have ended` | red |
| S2 | `a row with no usable box is drawn, stays through pans and zooms and is not asked for again` | red |
| S3 | `no complete sentence is sent while the unplaced rows are outstanding` | red |
| S4 | `a count above zero replaces the complete sentence at every rest, through pans and a new filter` | red |
| S5 | `the row limit does the same with a count of zero` | red |
| S6 | `the unplaced rows are cut at their share, stopped and said to be more than are held` | red |
| S7 | `a cut by the render budget reads as the render budget and is asked again when there is room` | red |
| S8 | `a failed, a refused and a lost statement each read as a failed load and are asked again after the next plan` | red |
| S9 | `a file with no usable box column ends on the sentence that some areas were not loaded and asks once` | red at the ask |
| S10 | `a Cancel stops the unplaced rows and the next camera change asks again` | red |
| S11 | `a new filter stops the running statement, drops its late batches and asks with the new filter` | red |
| S12 | `the session ended through the unplaced rows ends once` | red |
| S13 | `a repeated row is drawn once, and a row lost with its owner is asked for again and comes back` | red |
| S14 | `the unplaced rows never move the grid frame` | red at the ask |
| S15 | `a plain completed end of the unplaced rows is a failure and not a count` | red |

**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. No existing assertion is weakened. If one must be, the piece stops.

**End to end, `e2e/unplaced-rows.mjs`,** by the suite's own launch, through the real kernel and a real terminal frame:

| Step | What | On main |
|---|---|---|
| E1 | open the clean file; at rest a pointer over the cluster reads one of its ids; the complete sentence stands | **red**: the sentence stands with no row there |
| E2 | zoom in elsewhere, zoom back: the row reads again. The Console holds exactly one `viewport_query` with `unplaced_rows` true | red |
| E3 | open the counted file. From the open, through a pan and a zoom, an observer on `.residency-status` never sees the complete sentence; at rest the count reads 3 | **red** |
| E4 | apply a filter that keeps the cluster and one refused row: a second such query with the filter; the count reads 1 | red |
| E5 | on the clean file the shown view is the same before and after the statement's rows arrive; Zoom to layer then takes in the cluster | red at its second half |

**Mutations,** one at a time, each with its changed line in the report:

| # | Change | Red |
|---|---|---|
| M1 | bytes 1 to 8 read little-endian | W1, E3 |
| M2 | the length not tested | W1 |
| M3 | the last argument of the statement's query dropped | S1, S2 |
| M4 | asked before the tiles have ended | S1 |
| M5 | `askUnplacedRowsIfDue` not called at a tile's terminal | S1, S2 |
| M6 | `running` not read by `currentSettledState` | S3 |
| M7 | the facts not read before the complete branch | S4, S5 |
| M8 | the field not carried by `nextResidencyStatus` | T2, S4 |
| M9 | `more` ignored when the count is zero | T1, S5 |
| M10 | the tile limit not passed | S6 |
| M11 | the stream not cancelled at the share | S6 |
| M12 | a budget cut read as `answered` | S7 |
| M13 | a failure read as `answered` with 0 | S8, S15 |
| M14 | no new attempt after a plan | U1, S8, S10 |
| M15 | `engine.no_covering_bbox` read as a failure | S9 |
| M16 | not cancelled in `relinquishFill` | S10 |
| M17 | the generation not tested in the sink | S11 |
| M18 | the session-ended test removed from the sink | S12 |
| M19 | *lost* not read | S13 |
| M20 | the key not added to the protection | Z2 |
| M21 | the fit guard removed | Z1 |
| M22 | the batch routed through `ingestAndMaybeEstablishFrame` with asking moved to the start of a generation | S14 |

## §5. Predictions, invalidators, gaps

**Predictions:**
- P1. E1 and E3 are red on main at their named assertions and green at the head.
- P2. S and P show today's complete sentence at rest, later than before.
- P3. BA ends on the new reading with the limit fact: its rows pass the share.
- P4. No existing assertion changes its meaning.

**Invalidators (stop, to the advisor):**
- the probe of §6 finds more existing tests to change than §7 allows;
- a statement is refused for want of a connection on an ordinary open with nothing else running;
- `App.tsx` or `tileResidentSet.ts` must change;
- a stop condition of §6 is met.

**Gaps, stated:**
- a user who never stops moving waits for the rows; no complete sentence is shown meanwhile;
- while the queue is stalled over budget the statement waits;
- after a cut at the share the count is not known;
- a first look that meets an unreadable row still fails (F8);
- a loss after the limit was reached is not asked for again; the limit fact already stands;
- macOS and Linux are not covered.

## §6. Instruments and runs

**Before the code, one probe in a throwaway worktree, committed nowhere:** the ask is put in at the rest points and the shell's tests are run once. The list of red tests fixes the share of §7 for existing files.

**Before the build gates:** the shell's tests, type check and build; the 22 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.

**Timed runs,** by a tester, measure build, inside one shared hold, warm cache, 20 trials a cell, p50 and p95, recorded in `frontends/shell/RESULTS.md`. "Base" is a measure build at P-A's last commit.

| Run | File | From, to | Stop when |
|---|---|---|---|
| Q1 first pixels | S, P | open, to the first rendered batch; head against base | head's p95 is above base's by more than one tenth and by more than 50 ms |
| Q2 stable view | S, P | open, to the first sentence at rest; head against base | head's p95 is above base's by more than 150 ms on S or 600 ms on P |
| Q3 after a pan | P | camera change, to the first tile batch, with the statement running and without | as Q1 |
| Q4 frame time | BA, every box of the first kind; control P | the harness's camera trace at rest; frame time p50 and p95 | BA's p95 is above the display's vsync interval and above P's by more than one tenth |
| Q5 pool | S | 20 opens | any refusal for want of a connection |

- The figures 150 and 600 are choices, set above twice the trial's drain p95 (30.890 and 250.632 ms). They are not budgets.
- Q1, Q2 and Q4 are read against docs/08's first meaningful pixels, stable view and frame time. No claim is made where a cell is missing.
- Cancel latency is P-A's R1. No figure for it is claimed here.
- A stop met is not tuned away.

**After the merge:** the new sentences at the human's next sitting.

## §7. Declared values and ceilings

Values: `MAX_UNPLACED_ROWS_VERTICES` 1,000,000; one attempt a plan; terminal code 6 with 10 bytes. P-A's row limit is used and not repeated.

| Area | Files | Lines |
|---|---|---|
| `transport.ts` 25, `wire.ts` 30, `client.ts` 8 | 3 | 63 |
| `tileGridConstants.ts` 14, `limits.ts` 14, `tileIngest.ts` 30, `WorkingCanvas.tsx` 30 | 4 | 88 |
| `unplacedRows.ts` 70, `candidateArmSession.ts` 150, `residencyStatus.ts` 60 | 3 | 280 |
| **Product** | **10** | **431** |
| the new session test 520, `unplacedRows.test.ts` 80, `unplacedAnswer.ts` 40 | 3 | 640 |
| `wire`, `client`, `tileIngest`, `WorkingCanvas.wiring`, `residencyStatus` tests | 5 | 365 |
| the default in existing files (at most five of the session's and `lostRows`; `App.recover`, `App.reopen`, `App.lateResult`, `App.colourRefill`) | 10 | 200 |
| `e2e/unplaced-rows.mjs` 330, the timing script 180, `console.mjs` 5 | 3 | 515 |
| the generators in `manual_walkthrough_fixtures.rs` | 1 | 110 |
| **Tests** | **22** | **1,830** |
| `package.json` 2, `e2e/README.md` 25, KNOWN-LIMITATIONS 40, MANUAL-WALKTHROUGH 24, `RESULTS.md` 60, ADR-028's note 20 | 6 | 171 |
| **Total** | **38** | **2,432** |

**Ceilings:** product 520, tests 2,200, files 42. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. The complete sentence reachable with a count above zero, a limit reached, a lost row or the statement outstanding.
2. A failed or refused statement told as the render budget.
3. The statement asked with an area, before a frame, or twice after one plan.
4. The rows feeding the frame or starting the automatic fit.
5. `App.tsx`, `tileResidentSet.ts` or the cascade edited.
6. A cut at the share or the budget that is not said.
7. An existing assertion weakened to pass.
8. A sentence for a user written by the worker.
9. A log line that states what the map shows or drops.
10. The trial's gain given without its limits.
11. A test that imagines the terminal instead of decoding its bytes.
12. A new command, a file under `capabilities/`, or a change to ticket, origin, session or token.
13. The pull request made ready before every line of §9's last list is met.

## §9. Gates

- **Form gates (2):** architect, reviewer. Each says the posture part by part (ADV-2026-12-21-10 item 4) and reads the three rules (ADV-2026-12-17-39 item 4). Before code.
- **Build gates (2):** architect, reviewer. They read `<P-A's last commit>...<head>` in full. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
- **Suites:** §6. **Operator:** the three sentences at a sitting.

**Before the pull request leaves draft:**
- P-A's build gates passed at P-A's last commit, and P-B's at the head;
- both timed series are recorded, with no stop met;
- the new suite is green on both files, from a real code 6 frame;
- the unplaced entry, the member's true value and the counted terminal each have their product caller, named by line in the closing amendment;
- the human's word on P-A is recorded, ADR-038 is accepted, and the ADR-034 Note is appended, naming T1;
- the ADR-028 note is typed by the human or refused;
- the KNOWN-LIMITATIONS items are changed in this range;
- continuous integration is green on the head with main in.

**KNOWN-LIMITATIONS:** 7, 31, 56, 90 and 105 change. One new item is owed: the row limit, the vertex share, and the geometries left out without a count. Not worded here.

## §10. Amendments

None.

---

# 6. The test that holds clause 4

P-A's drafted Note, clause 4, verbatim:

> **What it may not imply.** Decision 4's (b) binds the client: while the count is above zero, or the statement stopped at its row limit, nothing shown may imply that every row is drawn.

**Its test:** `no status line claims every feature while a row is unread or more rows exist than are held`, in `frontends/shell/src/residency/residencyStatus.test.ts` (T1). It walks every status kind and settled value with every pair of facts.

T1 proves the words. S4 and S5 prove that the session reaches them from decoded bytes. E3 proves it in the app. The Note can name T1 and be appended once T1 exists.

By my search, the status line is the only product surface that says all features are shown.

---

# 7. The posture, part by part

| Part | P-B | Reason |
|---|---|---|
| docs/09 | changes nothing | no listener, secret, file access or network path; the same loopback socket and token |
| admission, ADR-019 and ADR-020 | changes nothing | the statement is a ticket minted by `viewport_query` and redeemed once, with the same origin test. It is one more ticket a generation under the same ceilings. (ADR-019 is Proposed and binds nothing; ADR-020 is accepted) |
| the page's calls, commands, `capabilities/` | changes nothing beyond P-A | no new command. P-B sends the member P-A adds, with `true` |

**What P-B adds to what the human is asked for P-A:**
1. Each open, filter and refill makes one more query and one more stream.
2. At most half of the map's vertex ceiling may be held by rows whose stored box cannot place them.
3. Three new sentences are shown at a sitting; the complete sentence appears less often.
4. One appended note for ADR-028, typed by the human or refused.
5. No new permission, command or connection is asked for.

**Draft of the ADR-028 note (proposed; the human's to type or refuse):**
- *Context.* The residency contract speaks of tiles and the first look. Rows whose stored box cannot place them belong to no tile. Which view they lie in is known only once they are read.
- *Decision.* They are held under one reserved key for the whole generation and are never evicted. They hold at most `MAX_UNPLACED_ROWS_VERTICES` of the ceiling. Past that they are not held, and the status line says so.
- *Consequences.* Rows outside the view may stay while a tile in view is trimmed; that tile then reads as over budget. A cut at the share is a declared limit and not a stuck partial state: no pan clears it, and a new filter starts again.

---

# 8. The order with the other pieces

| Piece | Files shared with P-B | Order |
|---|---|---|
| B and C repair | `candidateArmSession.ts` (comments), `WorkingCanvas.tsx`, its new test file; `tileResidentSet.ts` is read, not edited | **on main first** |
| Lead A's repair (no form yet) | very likely `candidateArmSession.ts`; perhaps `residencyStatus.ts` | **on main first**: both rule how a failure reads |
| Pull request 466 | `KNOWN-LIMITATIONS.md` and, by the consult on several features, App tests | **on main first**; textual only |
| Choice 1 of row 34, third ending | `candidateArmSession.ts`; perhaps `residencyStatus.ts` | default: before P-B, because P-B reuses `hasHeadroom` and the reading of a view that will not fit. The second takes main in, with a narrow read |
| Several features under the pointer | `WorkingCanvas.tsx`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | either order; the second takes main in |
| P-A | the same branch | its range first |
| P-C, item 90's node | after both | – |

**Before P-B's first commit:** the B and C repair, lead A's repair and pull request 466 are in main, and the branch has taken main in. P-A's range does not wait for the first two. The shared branch may be cut for P-A earlier and take main in between the ranges. P-A's gates then read to its last commit before that merge.

**What changes in P-B if P-A's open points go otherwise:**

| P-A's point | Change here |
|---|---|
| 2, the member's name | one word in `client.ts`, the tests and the suite |
| 3, a limit of 20,000 rows | the share stays, since the limit does not bound vertices; the limit fact is met more often |
| 5, guards counted | nothing in code; the count is above zero for more files, and string 2 must cover empty geometry |
| 7, another code | one constant in `wire.ts` and W1 |
| 1 or 12, the human or the Note later | the pull request waits; no line changes |

---

# 9. What a reading cannot settle

| Question | Settled by | Before the code |
|---|---|---|
| How many existing tests the new ask turns red | the probe of §6 | **yes** |
| Whether the untiled look returns the first 10,000 rows in file order (H1) | the generator's first run and E3 | before the suite is written |
| Whether a file with a refused geometry past row 10,000 opens at all | the same run | the same |
| Whether a lease is free when the first tiles have ended (H2) | Q5 | no; a refusal stops the piece |
| What the statement adds to a stable view, and to tiles after a pan | Q2, Q3 | no |
| Frame time with every box of the first kind (H3) | Q4 | no |
| How often a first look owns first-kind rows and is evicted under them | the log lines on a large file; reported, not gated | no |
| Whether the union in `transport.ts` type-checks at every reader with no edit | the first type check | no |
| Lead A's final shape | its form | the seam is read again before P-B's form gates |

---

# 10. Open points for the advisor

1. **When asked.** Default: when the first plan's tiles have ended. Alternative: beside them, at the cost of the fourth lease.
2. **The share.** Default: 1,000,000 vertices, half the ceiling. Alternatives: no share, or a smaller one. Without one, sound rows can be crowded out.
3. **Protection at every plan,** where the packet says only while the rows' extent meets the view. Default: every plan, because protection is refreshed only there.
4. **At the share, stop the stream,** and lose the count. Default: stop. Alternative: read on to the end for the count, and decode rows only to drop them.
5. **Item 9.** Default: marked and asked for again, not prevented.
6. **A cut by the render budget reads as the existing over-budget sentence.** Default: yes, with no new string.
7. **A refused statement reads as a failed load,** where a refused tile reads "some areas were not loaded". Default: yes. Only a file with no usable box keeps the second sentence.
8. **The three strings,** and whether P may stand for a lost row. The words are yours, with this form.
9. **The facts beside R.** Default: not shown after a Cancel. That sentence already says the rest was not loaded.
10. **The ADR-028 note.** Default: owed, with the B and C note as its precedent, before the pull request leaves draft.
11. **No second try within one plan** when a connection is refused. Default: none; Q5 stops the piece if an ordinary open meets it. Alternative: one requeue, as tiles have.
12. **Size.** Default: gateable with P-A. P-A is about 2,400 lines and P-B about 2,430, each read in full once, and the whole only at the seams. If you want P-B smaller, split it by moving `transport.ts`, `wire.ts`, the argument in `client.ts`, W1 and K1b into P-A's range. That is about 140 lines, and P-A then proves the frame's bytes on both sides. I advise against splitting the held rows from the count: main would then show rows without the count that ADR-034 asks for.

---

# Files read

**D:/wt-data/pb-1222, whole:** `pa-form-draft.md`, `bc-form-draft.md`, `adv-08.md`, `adv-09.md`.

**D:/wt/read-main-3e6e5ffc, whole:**
- ADR-028; ADR-010; docs/08_Testing.md; docs/PREREGISTRATION-TEMPLATE.md; the packet; the trial's report
- in `frontends/shell/src`: `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `residency/candidateArmSession.realIngest.test.tsx`; `streaming/tileViewportStreamManager.ts`, `transport.ts`, `wire.ts`, `adapterWs.ts`, `liveTicketSet.ts`; `canvas/tileResidentSet.ts`, `tileIngest.ts`, `tileGridConstants.ts`, `limits.ts`

**In part:**
- `canvas/WorkingCanvas.tsx` (interface and candidate-arm methods), `canvas/tileGrid.ts` and `canvas/residentSet.ts` (by search only), `skp/client.ts`, `streaming/viewportStreamManager.ts`, `table/tableSource.ts`, `table/TableTab.tsx`, `App.tsx`
- `candidateArmSession.test.ts` (its head and test names); the test names of `residencyStatus.test.ts` and `wire.test.ts`; other shell tests by search
- `e2e/`: `console.mjs`, `residency-harness.mjs`, `table.mjs`, `open-fills-fit-view.mjs`, `wide-decimal.mjs`; `frontends/shell/package.json`
- `kernel/tests/manual_walkthrough_fixtures.rs` (names); `src-tauri/capabilities/default.json` (by search)
- ADR-034 Decision 4; ADR-019 (head and Decision); ADR-020 (status); docs/09_Security_and_Privacy.md (by search)
- `KNOWN-LIMITATIONS.md` items 7, 31, 56, 90, 105, and the status line by search; `governance/PLAN.yaml`, the nodes named here
- ADV-2026-12-21-10, ADV-2026-12-17-09, ADV-2026-12-17-39, ADV-2026-12-22-07; the human's message of 2026-12-17 with the three rules
- the consult on several features under the pointer

**Not opened:** `skp/types.ts`; ADR-011 beyond its name. I cite nothing from either beyond P-A's draft and the brief.

REPORT PATH: state/drafts/2026-12-22-covering-value-fault-piece-p-b-the-shells-half-the-rows-held-and-the-count-shown-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's full form for piece P-B, the shell's half of the covering fix, with a note for ADR-028 as a draft, whole as it arrived, its lines without the two-space indent the message frame adds (47266 bytes, sha256 b02562a97d71f1f42597d7242b76e72a53d14650f9be8cd9a5c4e0aec9c458e5). A draft for the advisor by ADV-2026-12-21-10 item 2 and ADV-2026-12-22-08: nothing of it is committed as a form, no string is worded, and no gate has read it. By reading alone, at 3e6e5ffc, on the drafts of P-A's form and of the repair of leads B and C.*
