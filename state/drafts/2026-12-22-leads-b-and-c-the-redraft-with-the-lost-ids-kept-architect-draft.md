REDRAFT: way 2, the lost ids kept; places of the form changed 19; signatures changed 0; a bound needed no; false complete by any order found no; the not-loaded sentence shown while every row is on the map by any order found yes (never at rest from a lost row; only while a later fill runs, a hold that exists today, point 1); points for the advisor 5

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b (checkout D:/wt/read-main-fe42488c), and form-bc.md as given. I ran nothing: its sha256 is the brief's, and every test or mutation outcome is a prediction. Text in OLD fences is copied from form-bc.md. Everything else about a file is a paraphrase.

## 1. The rule

A tile keeps the ids of the rows it lost (`lostIds`).
- **Added:** when `evictTile` lets a row's owner go and this tile, a protected suppressor, had given the row up.
- **Removed:** when a batch of this same tile brings the id, or with the tile's entry. Never because another tile brings it.
- **Complete:** the partial mark is clear and every lost id is on the map (in `knownIds`), read at the moment of asking.

Why no order gives a false complete: each row a resident tile's streams delivered, and no trim cut, is in one of three states. The tile owns it, the tile is recorded as its suppressor, or it is in `lostIds`. `addBatch` puts it in the first or second. Only the owner's let-go moves it to the third, or lets the tile go. A stream that fails stays outside this (lead A).

Files below: **S** = `frontends/shell/src/canvas/tileResidentSet.ts`, **C** = `frontends/shell/src/residency/candidateArmSession.ts`, **M** = `frontends/shell/src/streaming/tileViewportStreamManager.ts`.

| Case | Answer | Rests on | Asked at the next plan; without end? |
|---|---|---|---|
| Back through this tile's later stream | The id is removed. The tile owns the row, or is again its suppressor. | S:189-222, S:272-275 | No, once that stream ends clean; no |
| Back through another tile, which is then let go | Complete while the row is there. Incomplete again when that tile goes, because the id was kept. | S:398-399 | Only while the row is missing; no |
| Lost twice, or given up again under a later stream | A set holds the id once. A later delivery removes it and records the tile as suppressor; the next let-go adds it again. | S:205-218, S:402-409 | Yes while missing; no |
| A later stream ends clean and never brings the id | The tile stays incomplete. I found no way to it: a filter change clears every tile, and a source change ends the session. | C:1800, C:1136, M:976 (`limit` is null) | Yes; once per camera change for as long as it lasts |
| Let go, or cleared | The ids go with the entry. | S:373, S:425 | Yes, if covered: the tile is absent; no |
| Marked resident and empty | A new entry has no lost ids. An existing one keeps them. | S:293-299 | As its lost ids say; no |
| A complete tile loses a row | It reads incomplete at once. | S:402-409 | In the same plan when the prune caused it (M:608, then M:622-632), else at the next; no |
| Partial mark, with lost ids | A clean untrimmed end clears the mark (C:1050-1051). The lost ids are judged by the map alone. Only the mark counts in the latch. | S:323-326 | Yes; no |
| Partial mark, without lost ids | As today. | S:323-326 | Yes; no |

"Yes" always means at most once per tile per camera change. Two things put an ask off, as today: the over-budget flag without headroom (M:668) and the queue's bound (M:644-656).

**F-1's order:** A's second stream brings row 2 back, so T reads complete at its clean end and the complete sentence shows. It is true.

**"Not loaded" with every row there.** At rest, never from a lost row. Two older causes can still do it and are untouched: a covering tile dropped without a stream, and a cover cut at a declared bound. In both, some area really was not loaded. While a later fill runs, see point 1.

## 2. The changed places

Pairs R6 and R16 depend on point 1. R2, R7, R11, R14 and R16 share a line with a gate's correction (part 5).

**R1, §1**
OLD
```
2. **C2, the loss.** A tile that loses a given-up row under its latest stream stays incomplete after that stream's clean end. *Falsified by* U1's first half.
```
NEW
```
2. **C2, the loss.** A tile that loses a given-up row reads incomplete while that row is not on the map, its own stream's clean end included. *Falsified by* U1's first half, or by U3.
```

**R2, §1**
OLD
```
3. **C3, recovery.** Such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
```
NEW
```
3. **C3, recovery.** While the row is not on the map, such a tile is asked for again at the next camera change that covers it. If its rows fit, it reads complete with the rows resident. *Falsified by* S6.
```

**R3, §1**
OLD
```
6. **C6, the sentence.** A lost row alone raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event.
```
NEW
```
6. **C6, the sentence.** A lost row alone raises no over-budget status. *Falsified by* S6 or S7 receiving a `candidate-over-budget` event.
7. **C7, no untrue "not loaded" at rest.** When the fill has come to rest and every row a tile lost is on the map again, by whichever tile, the loss does not hold the "not loaded" sentence. *Falsified by* S9.
```

**R4, §2.1**
OLD
```
- `TileEntry` gains two fields:
  - `stream: string | null`: the stream whose batch this tile last ingested;
  - `lostUnder: string | null`: that stream at the moment the tile last lost a given-up row; null when nothing is lost.
- `addBatch` sets `stream` to `batch.streamHandle`, whatever it keeps.
- `markTileResidentEmpty` creates entries with both fields null.
- `evictTile`, at a protected suppressor: sets `lostUnder = stream` on that entry in place of calling `markTilePartial`. Nothing else in the cascade changes.
- `isTilePartial` becomes true for the partial mark **or** a loss. `isTileComplete` reads it, so a protected suppressor is still marked partial in ADR-028's sense, and `isTilePartial` keeps a product caller.
- New `isTileCutShort(tileKey): boolean`: true for the partial mark alone (a trimmed batch, or a stream stopped before its end). Its product caller is §2.2's latch.
- `markTileComplete` clears the partial mark as today. It clears `lostUnder` only when `lostUnder` differs from `stream`, that is, when a later stream has delivered the tile again.
- The doc comments of these members say the above.

**Why a later stream clears it.** A tile's stream re-sends everything in its box. A loss before a later stream's first batch is therefore repaired by that stream. A loss after it may or may not be, so the tile stays incomplete and is asked for once more. The rule can cost one extra ask; it cannot give a false completion.
```
NEW
```
- `TileEntry` gains one field, `lostIds: Set<bigint>`: the ids of the rows this tile gave up as duplicates and then lost when their owner was let go, and has not itself delivered again since.
- `markTileResidentEmpty` creates entries with an empty set. On an existing entry it leaves the set as it is.
- `evictTile`, at a protected suppressor: adds the id to that entry's `lostIds` in place of calling `markTilePartial`. Nothing else in the cascade changes.
- `addBatch(tileKey, …)`: takes each id of the batch off the `lostIds` of `tileKey`, and of no other tile. It does so whether the row is kept or dropped as a duplicate.
- `isTilePartial` becomes true for the partial mark **or** while an id in `lostIds` is not in `knownIds`, read at the call. `isTileComplete` reads it, so a protected suppressor is still partial in ADR-028's sense, and `isTilePartial` keeps a product caller.
- New `isTileCutShort(tileKey): boolean`: true for the partial mark alone (a trimmed batch, or a stream stopped before its end). Its product caller is §2.2's latch.
- `markTileComplete`: no code line changes. It clears the partial mark alone, so a tile with a lost row still reads incomplete after it.
- The doc comments of these members say the above.

**Why the map decides, and no stream.** What makes a tile incomplete is a row that is not there. A row that another tile brings back is there, so the tile that lost it reads complete. The id is kept all the same: if that other tile is let go in its turn, the row is missing again and the tile reads incomplete again. Only the tile's own delivery takes the id off, because the tile then owns the row or is recorded once more as its suppressor.

**What the removal is for.** It keeps the set small and changes no answer: an id the tile has delivered again is either on the map or added again by `evictTile`. So no test can fail when that one line is deleted, and none is claimed to.
```

**R5, §2.3**
OLD
```
**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, comments only.** The comment at the manager's `onTerminal` calls the untrimmed clean end exactly the proof needed. One line is added: the set also declines while a row was lost under that same stream. No code line changes.
```
NEW
```
**2.3 `frontends/shell/src/residency/candidateArmSession.ts`, comments only.** The comment at the manager's `onTerminal` calls the untrimmed clean end exactly the proof needed. One line is added: that end clears the partial mark alone, and the tile still reads incomplete while a row it lost is not on the map. No code line changes.
```

**R6, §2.5 (point 1)**
OLD
```
- A tile in the new view but outside the last one, sharing a row with a cancelled tile, is let go whole and asked for in the same plan, as today.
```
NEW
```
- A tile in the new view but outside the last one, sharing a row with a cancelled tile, is let go whole and asked for in the same plan, as today.
- **The "not loaded" sentence stands through the next fill.** Once shown, it stays until that fill comes to rest, because the session sends no status while tiles are tracked. That is so today for every cause of the sentence; with this piece a lost row is one more cause. During such a fill "Filling has finished for this view" is not true, and once the lost row has arrived neither is "some areas were not loaded".
- A row that its own tile's later clean stream does not send again would keep the tile incomplete, and asked for once per camera change. By reading there is no way to it: a changed filter clears every tile, and a changed source ends the session.
```

**R7, §2.6**
OLD
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking, and does not count in the latch.
```
NEW
```
  - **Decision:** the latch counts a covering tile that was trimmed or stopped before its end. A tile that lost a row it had given up is partial for completeness and for re-asking while that row is not on the map, whichever tile brings it back, and does not count in the latch.
```

**R8, §4.1**
OLD
```
- **U1**, "lost rows, U1: a row lost under the tile's latest stream outlives that stream's completion, and a later stream's completion clears it".
```
NEW
```
- **U1**, "lost rows, U1: a row lost under the tile's latest stream outlives that stream's completion, and the tile's own later delivery of it ends the loss".
```

**R9, §4.1**
OLD
```
  - Expected after `markTileComplete`: `isTileCutShort` false, `isTilePartial` true, `isTileComplete` false.
```
NEW
```
  - Expected after `markTileComplete`: `isTileCutShort` false, `isTilePartial` true, `isTileComplete` false.
- **U3**, "lost rows, U3: a lost row that another tile brings back leaves the tile complete, and is lost again when that tile is let go".
  - As U1's first half: `T` not complete. Then `B` delivers 2 under `sh_b`. Expected: `T` complete.
  - `B` is let go with `T` protected. Expected: `T` not complete.
  - `B` delivers 2 again; `T` delivers 2 and 3 under `sh_t2`; `B` is let go with `T` protected; `markTileComplete("T")`. Expected: `T` not complete.
```

**R10, §4.2**
OLD
```
  - A failure names its order.
```
NEW
```
  - A failure names its order.
- **S9**, "lost rows, the pan back: a lost row that another tile brings back does not keep the view from reading complete".
  - A sends [2, 5]; T sends [2, 3]; the view moves to S, then back to the view of the first plan. Expected, asserted first: two queries for A, one for T.
  - A sends [2, 5] and completes; T completes with no further batch.
  - Expected: the complete sentence; ids 1, 2, 3, 5 (16 vertices); no over-budget event.
```

**R11, §4.4, the six rows**
OLD
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, S1, S2, S3, S8 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion |
| M4 | `markTileComplete` never clears `lostUnder` | U1 (second half), S6, S7, S8 |
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident" |
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |
```
NEW
```
| M1 | `evictTile` calls `markTilePartial` on the protected suppressor and records no loss | U1, U2, U3, S1, S2, S3, S8, S9 |
| M2 | `clearTile` calls `evictTile(tileKey)` with no protection | S3, S5, S7, S8, S9 |
| M3 | the latch reads `isTilePartial` in place of `isTileCutShort` | S6, S7, each at its no-over-budget assertion; S9, at the status words |
| M4 | `isTilePartial` counts every id in `lostIds` as missing and does not ask whether it is on the map | U3, at "`T` complete"; S9, at the status words |
| M5 | `clearTile` does not except the named tile from the protection | S4, at "A is not resident"; S9, at "two queries for A" |
| M6 | `markTileComplete` returns before clearing the partial mark while a loss stands | U2 |
| M7 | `addBatch` takes a delivered id off the `lostIds` of every tile, not only of the tile it delivers for | U3, after `B` is first let go |
```

**R12, §4.4**
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M5 for S4; M2 for S5; M4 for S6; M3 for S7. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the lost-rows form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M1 for U1, S1, S2, S3 and S8; M6 for U2; M7 for U3; M5 for S4; M2 for S5; M3 for S6 and S7; M4 for S9. `scripts/plan/verify-mutation.mjs` checks the names only; a run of it is not an observation of a mutation.
```

**R13, §5**
OLD
```
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, S1, S2, S3, S5, S6, S7, S8. S4 passes.
```
NEW
```
- **R1, red on the base.** All test changes, the three product files at `<base>`. Predicted to fail exactly: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9. S4 passes.
```

**R14, §5**
OLD
```
- **R3, M1 to M6** as §4.4 predicts. After each, the product files match the head again.
```
NEW
```
- **R3, M1 to M7** as §4.4 predicts. After each, the product files match the head again.
```

**R15, §5**
OLD
```
**The gate repeats** R1, R2, M1, M2 and M3.
```
NEW
```
**The gate repeats** R1, R2, M1, M2, M3, M4 and M7.
```

**R16, §5 (point 1)**
OLD
```
- A string is shown at a moment when it is untrue and was not shown there before.
```
NEW
```
- A string is shown at a moment when it is untrue and was not shown there before, other than the "not loaded" sentence standing through a later fill, which §2.5 names.
```

**R17, §5**
OLD
```
**A timed series is not owed:** the change adds one field write per batch and no work per frame or per row, and it claims no speed. If a cost is ever suspected, the count of tile queries per camera change on the declared large dataset would show it.
```
NEW
```
**A timed series is not owed:** the change adds no work per frame, and it claims no speed. It adds one set insert per lost row; one removal per row of a batch, only while that batch's tile holds lost ids; and a walk over a tile's lost ids, ending at the first one missing, when its completeness is read at a plan or once no tile is tracked. If a cost is ever suspected, the count of tile queries per camera change on the declared large dataset would show the extra asks, and the size of `lostIds` at a plan would show the walk.
```

**R18, §7**
OLD
```
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 70 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 454 |
| **In all, 5 files** | **640** |
```
NEW
```
| `frontends/shell/src/canvas/tileResidentSet.test.ts` | 90 |
| `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` | 480 |
| **In all, 5 files** | **686** |
```

**R19, §8**
OLD
```
5. `lostUnder` is cleared by anything but a clean end of a later stream, a let-go of the tile, or a whole clear.
```
NEW
```
5. An id leaves a tile's `lostIds` by anything but that tile's own delivery of it, a let-go of the tile, or a whole clear; or a tile reads complete while an id in its `lostIds` is not on the map.
```

**What stays**
- §2.2 to the letter (its "loss recorded" fits), §2.4, §2.7 (no new constant), §2.10 and §3.
- S1 to S8 with their expected results, and the 34 orders.
- §4.3: both B1 tests leave the lost rows off the map at their assertions, so `isTilePartial` still reads true there.
- §7's stop at 720.
- **Choice 4:** the partial mark feeds the latch and lost ids never do.
- **U1's second half** is now a control. No mutation in the table turns it red.

**S9 by hand at cap 19:** 16 vertices before the move, 8 after it (rows 1 and 3), 16 again after A's second batch. On the base, T is let go whole at the move, so row 3 is missing and the "not loaded" sentence shows: S9 is red there.

## 3. The ADR-028 note

Two paragraphs change. **Trigger, Protection, The latch, What is left** and **Consequences**, with the heading and the italic line, stay as the architect's gate gave them.

```
**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.
```

```
**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence at rest over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.
```

Reopen had to change because its old words made a defect of a correct complete sentence: a tile that lost a row which is back.

## 4. The cost of keeping the ids, by reading

This is an estimate by reading. It is no performance claim under docs/08.

**What an id is.** A JavaScript `bigint`, read from the batch's `BigUint64Array`. A `Set<bigint>` entry holds one reference and its share of the table, and the bigint is a small object of its own. I assume 64 bytes per entry in all, with room for the table's growth. That figure is my assumption about the engine, not from the repository.

**How many.** A row must be resident under another tile at the moment it is lost, so one let-go loses at most what the owner held.

| Limit | Where | Lost ids at most | At 64 bytes |
|---|---|---|---|
| `MAX_RESIDENT_VERTICES`, 2,000,000, rows of one vertex | `limits.ts:73` | 2,000,000 | 128 MB |
| The same, closed rings of four positions | `limits.ts:73` | 500,000 | 32 MB |
| `UNTILED_FIRST_LOOK_ROW_LIMIT`, 10,000, the look as owner | `tileGridConstants.ts:185` | 10,000 | 0.64 MB |

- The first row needs one owner to hold the whole budget, every row of it shared with the losing tile. Between two grid tiles, only rows that touch both can be shared.
- Assumed: every resident row has at least one vertex. A null geometry has none; I cannot say whether a tile's query can return one.
- Over a tile's whole life, no constant limits the set. The limit is the distinct rows its own streams delivered.

**Against today.** For the same row, the set held an entry in `suppressedIdsByTile` and a `Set` of its own in `suppressorsOf`. Both are deleted at the moment the id is added. So a tile holds one record per row it gave up, as before, and the new one is the smaller.

**What `isTileComplete` costs.** Nothing extra for a tile with no lost ids. Otherwise it walks them and stops at the first one missing. The whole set is walked only when every lost row is back through other tiles. It is called from:
- the planner's accessor (C:969, M:625), once per untracked covering tile per plan, twice when the plan runs again;
- `isFillComplete` (C:719-720), reached only with nothing tracked, no over-budget flag and no failure (C:703-718).

It is never called per frame, nor per batch while a tile is tracked. A look that streams with no tile tracked does reach it once per batch. The latch reads `isTileCutShort`, which walks nothing.

**Is a bound needed? No.** The set replaces a larger record that has no bound of its own today. A bound would add a constant, a second kind of incomplete tile and a test, against a case limited per let-go by the vertex budget. Past any bound the tile would have to read incomplete with every row there, which is F-1 again.

## 5. The gates' other corrections

**The architect's gate**

| # | Result |
|---|---|
| K1 | Stands |
| K2 | Stands. The reviewer's K5 gives other words for the same line; I choose neither |
| K3 | Other words: R7, then K3's last sentence ("A supersede keeps …"). Its "It stays so until a later stream …" falls away |
| K4 | Stands |
| K5 | Stands. The reviewer's K9 gives other words for the same line; I choose neither |
| K6 | Stands |
| K7 | Needs U3 and S9 as well: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9 |
| K8 | Needs S9 as well: S3, S5, S6, S7, S8, S9 |
| K9 | Needs "S9, at the status words". K4c gives other words for the same line; I choose neither |
| K10 | Needs "S9, at two queries for A". It differs from K4d in substance: K10 adds S3 and S6, K4d does not. The model's output lists S4, S5 and S7 as red |
| K11 | Stands |
| K12 | Stands |
| K13 | Its added sentence stands, after R2's line |
| K14 | Stands. The comment of `markTileComplete` says it clears the partial mark alone. The reviewer's K7 gives other words for the same line; I choose neither |
| K15 | Stands |

**The reviewer's gate**

| # | Result |
|---|---|
| K1a | Falls away: F-1's case no longer happens |
| K1b | Falls away for F-1. The same line takes R16 if point 1 is taken as recommended |
| K2a | Other words: U3's last bullet carries it |
| K2b | Falls away: there is no `lostUnder` to keep. M7 is now another mutation |
| K2c | Stands as written; the same words as R14 |
| K3 | Stands |
| K4a | As the architect's K7 |
| K4b | As the architect's K8 |
| K4c | As the architect's K9 |
| K4d | As the architect's K10 |
| K5 | Stands; see the architect's K2 |
| K6 | Stands |
| K7 | Stands; see the architect's K14 |
| K8 | Stands |
| K9 | Stands; see the architect's K5 |

The sentence K5 and K9 have signed is now true at rest for a returned row as well. §0.1 lists neither ADV-2026-12-22-11 nor -17; that is the custodian's script.

## 6. What way 2 does not repair

- **Lead A** is untouched: a stream that fails after delivering leaves rows the tile never saw, and no id of theirs is known. It needs a mark of its own, cleared at `markTileComplete`. The architect's gate said it could reuse this piece's kept fact; with ids it cannot. That is no harder, since the clearing site exists. It must choose whether its mark feeds the latch.
- **Row 34, choice 1:** the latch's input is the same as in the form as drafted, `isTileCutShort`. Beyond that, cannot say: I did not read row 34's draft.
- `relinquishFill`'s mark, the let-go tile outside the last view, and the wait for a camera change stay as §2.5 has them.

## 7. Posture

(a) docs/09: changes nothing.
(b) The data plane's admission of a consumer, ADR-019 and ADR-020: changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing.

## 8. Points for the advisor

1. **The "not loaded" sentence stands through the next fill.** Ordinary use reaches it: a row is lost, the fill rests, the sentence shows rightly; the user pans, the tile is asked for again, and the sentence stays until that fill rests.
   - *Cause:* `emitResidencyStatus` clears only a standing complete sentence while tiles are tracked (C:873-878), and the partial branch records nothing as standing (C:843).
   - *Why the model did not count it:* `r-05-explore.mjs` checks the sentence only with nothing tracked.
   - *Status today:* it already happens for the sentence's other causes. A lost row is a new way to it, and §5's stop would fire.
   - **I recommend** declaring it (R6, R16) and naming it on the node `over-budget-sentence-stays-up-through-a-fill`.
   - *Otherwise:* one code line in `candidateArmSession.ts`, so that a standing partial sentence is cleared too. That changes the bar for every cause, needs a test, and changes §2.3, §8 item 1 and the "every changed line is a comment" line of §9. I cannot say whether an existing test pins today's silence.
2. **The removal line has no test that can fail.** **I recommend** keeping it, said openly in §2.1. Without it, a repaired tile walks its whole old set at every plan and holds it until let go. Choosing otherwise saves one line.
3. **No bound.** **I recommend** none, for part 4's reasons. A bound costs a constant, a test, and an untrue "not loaded" past it.
4. **A row its tile's later clean stream never sends again** keeps the tile incomplete. **I recommend** accepting it, as R6 says. Clearing at the clean end instead brings back the need to know which stream a loss fell under, and with it the drafted rule.
5. **The note's Reopen paragraph changes too,** beyond the one paragraph the ruling names. **I recommend** taking it. Left as it was, it would call a true complete sentence a defect.

No ADR is missing beyond the note.

## 9. Files read

- **Whole:** the five .md files of D:/wt-data/bc-redraft-1222; `r-03-model.mjs`, `r-05-explore.mjs`, `r-05-explore.out.txt`, `r-07-cases-ids.mjs`, `r-07-cases-ids.out.txt`. In the checkout: `tileResidentSet.ts`, `tileIngest.ts`, `candidateArmSession.ts`, `residencyStatus.ts`, ADR-028.
- **In part:** `WorkingCanvas.tsx` (the handle's interface, the two pure functions, `clearTile` to `applyTileViewportContext`), `tileViewportStreamManager.ts` (`onCameraChange`), `App.tsx` (the status callback), `limits.ts`, `tileGridConstants.ts`, `tileResidentSet.test.ts`, `tileIngest.test.ts` (its B1 test), `governance/PLAN.yaml` (one node).
- **By search only:** `decodeBatch.ts`, the test files under `src/residency`.
- **Not read:** `candidateArmSession.realIngest.test.tsx`, whose mocks I take from the form; the tester's probe report; row 34's draft; the engine; the e2e suites; `release/v0.2`; docs/01, docs/08 and docs/09, which I cite from the form and the gates.

REPORT PATH: state/drafts/2026-12-22-leads-b-and-c-the-redraft-with-the-lost-ids-kept-architect-draft.md

Refusals: none. No tool call was refused. One search printed more than the tool shows; I did not open its saved copy and searched the single file again. One read of `candidateArmSession.ts` was cut by the tool, and I read the rest in two parts.

---

*Custodian's filing note (2026-12-22): the architect's redraft of the form for leads B and C by ADV-2026-12-22-17 item 3, whole as it arrived, its lines without the two-space indent the message frame adds (28124 bytes, sha256 401b479c82cae32023c414de5d439ff7237bf012ebf99a4efc719ac079d0baa4). A draft: both gates read its changed places narrowly, and the advisor rules it with their corrections. The custodian checked by script that each of its nineteen places is found once in the form's text and built the redrafted text from them, which is filed beside it.*
