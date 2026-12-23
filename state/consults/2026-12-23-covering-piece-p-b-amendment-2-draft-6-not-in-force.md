*Filed by the custodian: a DRAFT of Amendment 2 of piece P-B's form, not in force and not in the form. It waits for the advisor (ADV-2026-12-23-29 item 6). The text begins below this line.*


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
