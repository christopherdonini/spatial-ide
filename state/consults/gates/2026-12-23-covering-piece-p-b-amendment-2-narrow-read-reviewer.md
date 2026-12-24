P-B AMENDMENT 2, REVIEWER: holds with corrections; blocks 21 of 21 once, resulting bytes equal; figures equal; places missing 3, untrue 2; facts untrue 2; tests without power 1, mutations left green 2; Q3 can be run as written; the eight points 6 of 8; points 13, blocking 9

Read: amendment-2-v5.md, sha256 ebace97b…; code of main at e9d80ef0. No sentence touched below is the human's wording. Every mend changes the resulting bytes and sha256 the amendment names.

**1. Blocks and figures.** `r/check.py`, run once:
- Each OLD stands once in form-before.md, and once at its turn.
- Result: 51494 bytes, sha256 9ac1fc60f070dad887048d20f5d997094f8141cc788668458289ab69287c006d. This equals the figures the amendment names, and form-v5.md.
- All six table rows equal the source. The differences recomputed from the printed rows are equal too.

**2. Places.** Missing from the blocks and from "Read again and unchanged":
- §2.5, `cancelUnplacedRows()` "called from" four functions: now untrue, there is a fifth caller (point 7).
- §4, E4, "a second such query": can be untrue, since E3's pan may have made the open's statement be asked twice (point 11).
- §9, the list of product callers: lacks the new option (point 12).

My search found no other. F6, H2, §2.4, C3, C8, C9, S7, S10, S13, S17 and Q4 read true.

**3. Facts by symbol.** The five you ask about hold:
- `onCameraChange` calls `beginIssue`, which runs `mintAndStart` up to its first await. So `viewportQuery` is called before the plan returns.
- `viewport_query_mint` calls `open_engine_stream` (the lease) before `tickets.mint`. Want of a lease is `engine.connections_exhausted` at the ticket.
- A tile's failed terminal writes `failedCoveringTerminals` (cleared by the next plan) and `tilesEndedShort` (cleared by a clean end or a reissue).
- A dropped tile leaves `tileState`. Only a later `onCameraChange` that covers it asks again.
- There is one retry a candidacy, for `engine.connections_exhausted` alone, and not while over budget.

Two of the amendment's own facts are untrue: the CANCEL frame (point 1) and the time the lease is out (point 2). The facts on `discard` and `configure_new` hold.

**4. Tests' power.**
- C15: S18, S19 and G1 go red on the order of calls. S1 with M4 holds the other order, a statement asked while tiles run, for the first ask. S18 must hold it for the second (point 6).
- C16: S20 goes red. The claim's words are wrong (point 4).
- S18's clause on rows staying drawn has no power: rows let go at the cancel come back with the second statement.
- S19, S20 and G1 have power. S20 does not yet hold "not before" (point 10).
- M33 turns G1 and S18 red; M34 S18; M35 S19; M36 S18; M37 S20. None leaves all green.
- Two mutations of mine leave all green: the held rows let go at the cancel, and the log line never written.
- What a user can meet that no test holds: the Table or an export refused in the time of the cancel. It is stated as a gap in §5.

**5. Existing tests.**
- S2, S4, and S6's "a later plan asks nothing": the statement must have ended before the move. Y9's general line covers them.
- S7, S8, S13: the statement is not running at the move. Unchanged.
- S10, S11, S17, and S6's second and third parts: stopped by a Cancel, a filter or a failure, or the plan fetches nothing. Unchanged.
- U1 and Z2 are pure or canvas alone. Unchanged.
- E1 needs Y10, and has it. E2 follows E1's rest, so "exactly one" holds.
- E3 can start with a cancelled statement and still says what it says. E4 then does not (point 11). E5 has no move before the rows.

**6. Q3 and Q5.**
- **Q3 can be made.** The log line is in the session log, which suites already read. The window is narrow: the plan comes 120 ms after the camera change (`VIEWPORT_QUERY_MIN_INTERVAL_MS`), and the statement's own p50 on P is 187.185 ms. A camera change made just before the statement starts also serves.
- The count of trials made again shows how many, not which way the sample leans (point 9).
- Q3's stop is still a stop, and P5 can be proven wrong. P6 hardly can: one statement and three tiles are four, by §2.9's own count.
- **Q5's stop on P can be empty.** Nothing says that a trial met its set-up (point 8).

**7. Size.**
- Product: about 30 lines more, about 487 of 520.
- Tests: existing sibling files run 41 to 61 lines a test, and §7 allows 36. S18 has three parts and S20 two. With G1 and Q3's bookkeeping I estimate 225 to 290 lines, so 2,210 to 2,275 before Amendment 1's additions. The ceiling is passed (point 13).
- Files: 45 of 46, agreed.

**8. The eight points.**
- (a) held in Y3; C15's words are not (point 3).
- (b) held.
- (c) not held: three places missing.
- (d) not held: the way of the cancel and the time are untrue. The refusal, the retry and the sentence at rest are right.
- (e) held.
- (f) held.
- (g) held; no string is added.
- (h) held; the count of lines is low.
- ADV-2026-12-23-32 item 4: held (Y21).
- ADV-2026-12-23-32 item 5: held for Q3's printing of refusals. The lease passage is there, but with the untrue sentence of point 1.

**POINTS**

**1. Bullet "How long the cancelled statement's lease is still out". Blocks.**
The shell cancels by the `cancel` command: `skp/client.ts` `cancel`, then `StreamRegistry::cancel`. No product caller uses `RunningStream.cancel`. On that way `adapter_ws::drive` waits for the source's own failure, and `stream_inner`'s producer sends it after `drop(lease)`. So the shell cannot see the terminal while the lease is out. That the tile can be refused stays true. P-A's form, K4, tells the two ways apart.
OLD
```
The shell cancels by a CANCEL frame. The data plane answers that frame at once, and the producer may then still hold the lease. So the shell can ask for a tile, and can have seen the statement's terminal, while the lease is still out, and that tile can be refused at its ticket for want of a connection when the other leases are taken.
```
NEW
```
The shell cancels by the `cancel` command, which is answered at once, and the producer may then still hold the lease. The shell does not wait for that answer. So it can ask for a tile while the lease is still out, and that tile can be refused at its ticket for want of a connection when the other leases are taken. On this way the stream's terminal comes only after the lease is back. A CANCEL frame is answered by the data plane at once, and there the terminal can come first; the shell does not cancel a running statement by one.
```

**2. Y7, first two sentences. Blocks.**
With the ticket still being minted, the lease is taken inside the mint and `stream_inner` starts the producer there. The shell can cancel only when the ticket arrives, so the engine reads beside the tiles until then.
OLD
```
The statement holds one `Stream` lease, and no tile runs beside it. After a plan has cancelled it the lease can still be out for the time of the cancel.
```
NEW
```
The statement holds one `Stream` lease, and no tile is asked for while its state is `running`. After a plan has cancelled it the lease can still be out for the time of the cancel. Where its ticket was still being minted, the lease can be out, and the engine can read for it beside the tiles, until the ticket has come and its cancel has taken effect.
```
The same in Y12, P5:
OLD
```
On P the statement and the tiles run together for no longer than the cancel takes, and its p95 there is 7.700 ms.
```
NEW
```
On P a stream already running and the tiles run together for no longer than the cancel takes, and its p95 there is 7.700 ms. Where the ticket was still being minted they run together longer; those trials are told apart by the log line.
```

**3. Y2, C15. Blocks.**
Same ground: tiles are asked for while such a ticket is still being minted. S18's second part says so itself.
OLD
```
No tile is asked for while the statement runs or its ticket is minted: the cancel goes out first, and the statement is asked again once those tiles have ended.
```
NEW
```
No tile is asked for before the statement has given way: a running stream is cancelled first; a ticket still being minted is given up first, cancelled when it comes, and its stream never started. The statement is asked again once those tiles have ended.
```

**4. Y2, C16. Blocks.**
S20's second part, and its next plan, end in the complete sentence.
OLD
```
A tile refused for want of a connection never ends in the complete sentence
```
NEW
```
While a tile of the view was refused for want of a connection and has not been loaded since, the complete sentence is not shown
```

**5. Y1, C2. Blocks.**
A failed statement has ended too, and C9 asks for it again. The form's term is *answered*.
OLD
```
once the statement has ended with none of them lost, there is no second ask
```
NEW
```
once the statement stands answered with none of them lost, there is no second ask
```

**6. Y9, S18. Blocks (test power).**
Rows cleared at the cancel would come back unseen. The late terminal must have its real form: by the SKP cancel it is `ProducerFailed` (`EngineSource::next_into`, `pump::spawn`). With queued tiles the test also catches a second ask made when none is in flight but some are queued.
OLD
```
Rows it had brought stay drawn and are drawn once. A late batch and a late terminal of it change nothing.
```
NEW
```
The plan asks for more than three tiles, and the second ask comes after the last of them has ended. Rows the statement had brought are still drawn while those tiles run, before the second statement brings any, and are drawn once at the end. A late batch of it and its late terminal, a `ProducerFailed` with the engine's cancelled text, change nothing, whether they come while the tiles run or after the second ask. The log line on giving way is written once.
```

**7. Y3 against Y5. Blocks.**
"does nothing else" forbids the log line that Q3 counts by. The sentence before it in §2.5 names four callers.
OLD
```
The session passes a function that calls `cancelUnplacedRows()` where the state is `running`, and does nothing else: no status is sent there, and the end of the plan sends it.
```
NEW
```
The session passes a function that, where the state is `running`, calls `cancelUnplacedRows()` and writes the log line on giving way, and does nothing else: no status is sent there, and the end of the plan sends it. It is the fifth caller of `cancelUnplacedRows()`, beside the four named above, and the only one that writes that line.
```

**8. Y17, Q5. Blocks (a stop that can be empty).**
On P the lease is back within 7.700 ms at p95. An Apply that comes later meets three leases and cannot be refused.
OLD
```
an Apply pressed at once after a plan has cancelled the statement and asked for three tiles
```
NEW
```
an Apply pressed at once after a plan has cancelled the statement and asked for three tiles; a trial counts only where the log line on giving way and three tile queries come before the Apply's own query and none of those tiles has ended, one that does not is made again and counted, and the time from that line to the Apply's query is printed
```

**9. Y16, Q3. Does not block.**
OLD
```
one that does not is made again and counted.
```
NEW
```
one that does not is made again and counted, and its time to the first tile batch is printed; more than 20 made again goes to the advisor. Trials whose ticket was still being minted are printed apart.
```

**10. Y9, S20. Blocks (Y7's "and not before" has no test).**
OLD
```
At rest, with the statement answered, the sentence for areas not loaded stands and not the complete one.
```
NEW
```
At rest, with the statement answered, the sentence for areas not loaded stands and not the complete one, and nothing asks for that tile until the next plan.
```

**11. Y9, first line, for E4. Does not block.**
OLD
```
the statement has ended before the move.
```
NEW
```
the statement has ended before the move. E4 counts the queries that carry its filter: E3's pan may have made the statement of the open be asked twice.
```

**12. §9's product callers. Does not block.**
OLD
```
- **No string** is added or changed.
```
NEW
```
- **The product caller of `onBeforeTileIssue`** is named by line in the closing amendment, beside those §9 lists.
- **No string** is added or changed.
```

**13. Size. Does not block.**
OLD
```
Tests: about 170 lines more and one existing file, `tileViewportStreamManager.test.ts`: about 2,155 by §7's table
```
NEW
```
Tests: 225 to 290 lines more and one existing file, `tileViewportStreamManager.test.ts`: 2,210 to 2,275 by §7's table
```
OLD
```
So the ceiling of 2,200 may be passed;
```
NEW
```
So the ceiling of 2,200 will be passed;
```

A second script, `r/olds.py`, found each OLD above once in amendment-2-v5.md.

**Files read.**
- D:/wt-data/pbyield-1223, whole: amendment-2-v5.md, form-before.md, ruling-26.md, ruling-28.md, ruling-29.md, ruling-32.md, pa-new-cells-section.md. form-v5.md by script only.
- D:/wt/read-main-e9d80ef0, in part:
  - frontends/shell/src: streaming/tileViewportStreamManager.ts, streaming/adapterWs.ts, streaming/viewportStreamManager.ts, residency/candidateArmSession.ts, skp/client.ts, diagnostics/log.ts, diagnostics/renderTrace.ts, isInstrumentedBuild.ts, e2e-test-surface.ts, canvas/tileGridConstants.ts, testUtils/terminalShapes.ts; four session test files counted only
  - frontends/shell/src-tauri/src: commands.rs, page.rs
  - frontends/shell/e2e: searched only
  - engine/src: pool.rs, stream.rs, cancel.rs
  - kernel: src/skp.rs, src/lib.rs, README.md
  - protocol/data-plane/src: server.rs, adapter_ws.rs, pump.rs
  - P-A's form: searched only
- Not opened: residencyStatus.ts. Its behaviour is taken from its callers in candidateArmSession.ts.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-b-amendment-2-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian: the reviewer's narrow read of the fifth draft of Amendment 2 of piece P-B's form, ordered by ADV-2026-12-23-29 item 6, whole, as it arrived (13787 bytes, sha256 b6690d4dce80536d90e54a49ad47e4f5680c61bb1f770397668cd8b9748ec284). The draft it read was never committed; draft 6 answers its points.*
