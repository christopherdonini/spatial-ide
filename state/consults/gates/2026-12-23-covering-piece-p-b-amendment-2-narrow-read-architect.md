P-B AMENDMENT 2, ARCHITECT: holds with corrections; the hook right seam; orders with a tile beside a live statement 1; §2.9 sentences untrue 4; the connection's cost shown by none; the ADR-028 note: clauses to mend 4; posture (a) nothing (b) nothing (c) nothing; the eight points 5 of 8; points 9, blocking 5

Read: `amendment-2-v5.md`, uncommitted, against main @ e9d80ef05. I cannot compute a hash, so none of its sha256 values is recomputed. The five blocking points are words only; none changes the decision. The words below may go in with no second read. Point 5 widens what the human is asked on ADR-034. Point 7 is the advisor's.

**1. The hook.** Right seam.
- `mintAndStart` is called only by `beginIssue`. `beginIssue` is called only by `onCameraChange` and `drainQueueIfRoom`, and the one retry goes through the drain. `mintAndStart` calls `viewportQuery` before any await, so the head of `beginIssue` stands before every ticket.
- From the queue and after a refusal the call finds nothing to do: the statement is asked for only with no tile tracked, and a queued tile is tracked.
- The other way: the session works out beforehand whether the plan will ask. That copies the cover, the tracked and whole tests, the capacity cut and the headroom exception out of the manager. I take the hook.

**2. The states.**
- Running, or past its share: cancelled before the first ticket.
- Being minted: the one order with a tile beside a live statement. No handle exists yet, and the kernel takes the lease before the ticket comes back (`viewport_query_mint`, `open_engine_stream`). Points 2, 3, 6.
- Ended a moment before: `answered`, nothing to cancel. If its terminal is not handled yet it is cancelled, the late terminal changes nothing, and one spare statement is read.
- Under the over-budget flag: whichever of the two passes issues calls the hook; the ask comes after both.
- Look or reissue: the statement is stopped, and a new generation starts `due`. Cancel: unasked until the next plan. Session's end: both callers are latched.
- No statement is cancelled that no tile needed gone. None is left unasked, except while a queue is stalled over budget, which §5 says. No loop at rest: only camera changes plan, and the statement's rows start neither a fit nor a plan. One waste: point 7.

**3. §2.9, sentence by sentence.**
1. "no tile runs beside it": untrue in the minting (point 3).
2. "for the time of the cancel": untrue in the minting (point 3).
3. Four is the ceiling and the plan's tiles fit: true.
4. Refused only where something else holds a lease: true.
5. Refused at the ticket, the code, the lease before the ticket: true.
6. Asked for once more: untrue while over budget (point 4).
7. Ends on the areas sentence: untrue where line 2, 4 or 5 of §2.6's order holds. Never on the complete one: true (`isTileWhole`).
8. Asked again at the next plan and not before: true where that plan still covers it.
9. The statement asked for at that rest: true (`onTileDropped`).
10. The data plane's ceiling: true (`handle` in `protocol/data-plane/src/server.rs`; the permit goes back after the terminal is sent).
11. The filter's `Admission` lease, four, same code: true (`AdmittedPredicate::admit`).

**4. The discarded connection.** Told rightly (`Lease::drop`, `discard`, `acquire`, `configure_new`). No run shows its cost. Q3 ends at the first tile batch, and the first tile takes an idle connection where one is left. The time to the count at rest cannot separate it. Point 8 names it.

**5. Constitution and the human's words.** Principle 7 is kept, and its price (no count while the map keeps moving) is stated. Principle 8 is kept by the log line. ADR-010 rules 5 and 6 are kept: no ceiling changes. The exception to ADR-034 Decision 4(b) grows by a fourth ending, so it must stand in what the human is asked (point 5).

The ADR-028 note, four clauses, for the advisor; they do not block this amendment. (i) becomes untrue; (ii) to (iv) are silent.

(i) OLD
```
Unless that batch is also cut by the render budget, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it.
```
NEW
```
Unless that batch is also cut by the render budget, or a plan asks for a tile before the end, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it.
```
(ii) OLD
```
After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended.
```
NEW
```
After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended. Where a plan that asks for a tile has cancelled it, it is asked for again once the tiles of that plan have ended, unless a Cancel comes first.
```
(iii) OLD
```
That view reads as over the render budget.
```
NEW
```
That view reads as over the render budget. The statement gives way to tiles: a plan that asks for a tile cancels it first or, where its ticket is still being minted, cancels that ticket when it arrives. A plan that asks for no tile leaves it running.
```
(iv) OLD
```
or a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down, reopens this as a defect.
```
NEW
```
a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down; or a statement that a plan cancelled and that is not asked again once that plan's tiles have ended, with no Cancel between, reopens this as a defect.
```

**6. Posture.** (a) Changes nothing. (b) Changes nothing: no ceiling, ticket, origin or token is touched. (c) Changes nothing: the page calls `cancel` and `viewport_query` today. (docs/09, ADR-019 and ADR-020 were not opened; this is judged from the code.)
Three rules. Records beside a button: not touched. Scrolling changes no control: kept, only the status line's text changes. Opening a tool never moves the map: kept, the statement asked again starts no fit.

**7. The points of the two rulings.** ADV-2026-12-23-29 item 5:
- (a) not whole: the minting (points 2, 3).
- (b) held: all 18 figures equal P-A's section.
- (c) not whole: ADR-034's endings (point 5).
- (d) not as written (points 1, 3, 4).
- (e) held.
- (f) held: P5 and P6 stand before the run.
- (g) held: no string.
- (h) held: the sums are right (37 mutations; 477; 2,155; 45).

ADV-2026-12-23-32 item 4: held (Y21). Item 5: Q3 prints every refusal, held; the gates' words on the lease are held but for point 1.

**Points**

**1. BLOCKS.** The list before the blocks, "How long the cancelled statement's lease is still out". Untrue of the shell: it cancels by SKP `cancel` (`frontends/shell/src/skp/client.ts`), and `StreamRegistry::cancel` reaches the token. The CANCEL frame is sent only from `startStream` (`streaming/adapterWs.ts`), whose returned `cancel` neither the manager nor the session keeps.
OLD
```
The shell cancels by a CANCEL frame. The data plane answers that frame at once, and the producer may then still hold the lease. So the shell can ask for a tile, and can have seen the statement's terminal, while the lease is still out, and that tile can be refused at its ticket for want of a connection when the other leases are taken.
```
NEW
```
The shell cancels by the control plane's `cancel`, which reaches the producer's token itself and sends no CANCEL frame. It does not wait for that call: the tile's ticket is asked for at once, and the producer may then still hold the lease. So that tile can be refused at its ticket for want of a connection when the other leases are taken. (A client that sends a CANCEL frame is answered by the data plane at once, and can have seen the terminal while the lease is still out.)
```

**2. BLOCKS.** Y2, C15. Untrue in the minting: there is no handle to cancel, and the tile's ticket is asked for at once.
OLD
```
No tile is asked for while the statement runs or its ticket is minted: the cancel goes out first, and the statement is asked again once those tiles have ended.
```
NEW
```
No tile is asked for beside a running statement before its cancel has gone out. Where the statement's ticket is still being minted there is nothing to cancel yet: the tile is asked for at once, the ticket is cancelled when it arrives and its stream is never started. In both cases the statement is asked again once those tiles have ended.
```

**3. BLOCKS.** Y7, first two sentences. Ground: `open_engine_stream` takes the lease before the ticket.
OLD
```
The statement holds one `Stream` lease, and no tile runs beside it. After a plan has cancelled it the lease can still be out for the time of the cancel.
```
NEW
```
The statement holds one `Stream` lease, and a plan that asks for a tile cancels it first. The lease can then still be out for the time of the cancel or, where the statement's ticket was being minted, until that ticket has arrived and been cancelled; "that time" below means either.
```

**4. BLOCKS.** Y7, first list item. Ground: `mintAndStart` puts a refused tile back only while not over budget; §2.6's order.
OLD
```
The manager asks for the ticket once more by itself, as soon as it has room, which can still be inside that time. A tile refused again is dropped (`onTileDropped`) and is not complete on the canvas, so the view ends on the sentence for areas not loaded and never on the complete one;
```
NEW
```
The manager asks for the ticket once more by itself, as soon as it has room, which can still be inside that time; not while the over-budget flag is up. A tile refused again, or not asked for once more, is dropped (`onTileDropped`) and is not whole (`isTileWhole`), so the view never ends on the complete sentence: it ends on the sentence for areas not loaded, or on the over-budget or the failure sentence where §2.6's order puts one of them first;
```

**5. BLOCKS.** Two new blocks, §5 and §9; OLD from `form-v5.md`. Giving way ends the statement without its counted end, and neither place says so.
§5 OLD
```
at a cut by the render budget; and on a Cancel or a failure, also past the share.
```
NEW
```
at a cut by the render budget; on a Cancel or a failure, also past the share; and where a plan that asks for a tile has cancelled it, until the statement asked again has ended.
```
§9 OLD
```
the three endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure)
```
NEW
```
the four endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure, and a plan that asks for a tile, there until the statement asked again has ended)
```

**6. Does not block; before the commit.** Y3. "does nothing else" contradicts Y5's log line. And by §2.5's order a ticket is compared only after the attach, a round trip later than S18 says.
OLD
```
The session passes a function that calls `cancelUnplacedRows()` where the state is `running`, and does nothing else: no status is sent there, and the end of the plan sends it.
```
NEW
```
The session passes a function that, where the state is `running`, calls `cancelUnplacedRows()` and writes the log line on giving way, and does nothing else: no status is sent there, and the end of the plan sends it. The attempt is compared as soon as the ticket arrives, before the attach, and again after it.
```

**7. Does not block; the advisor's to take or leave, since it changes what is built.** Y3. A tile that ends during a move asks for a statement that the waiting plan cancels at once: a discarded connection each time, against §0's "Rest". It is safe: a waiting change ends in a plan, a reissue or the teardown.
OLD
```
It is not a Cancel by the user, so the statement is asked again at the rest that follows.
```
NEW
```
It is not a Cancel by the user, so the statement is asked again at the rest that follows. It is not asked for while a camera change waits for its plan (`pendingViewportChange`): the end of that plan asks.
```
If taken, S18 asserts it in one line.

**8. Does not block.** Y16. A trial cancelled in the minting is another case than P5's, and the cost of a new connection is not seen.
OLD
```
A trial of the first kind counts only where the log line on giving way stands in it; one that does not is made again and counted.
```
NEW
```
A trial of the first kind counts only where the log line on giving way stands in it with the stream's handle; one that does not is made again and counted. Reported with no stop, in either kind: for the plan's first three tiles, from each ticket asked for to the ticket arrived, the longest of the three; the cost of a new connection in place of the discarded one falls there.
```

**9. Does not block; before the commit.** New block, §9; OLD from `form-v5.md`. Ground: the human's rule on seams of 2026-09-16 (paraphrase): no option lands without a product caller. The session is that caller; the list does not name it.
OLD
```
the counted terminal and the session's `hasUsableCovering` each have their product caller
```
NEW
```
the counted terminal, the session's `hasUsableCovering` and the tile manager's `onBeforeTileIssue` each have their product caller
```

**Files read.**
- In `D:/wt-data/pbyield-1223/`, whole: `amendment-2-v5.md`, `form-v5.md`, `ruling-26.md`, `ruling-28.md`, `ruling-29.md`, `ruling-32.md`, `pa-new-cells-section.md`. Not read: `form-before.md`.
- In `D:/wt/read-main-e9d80ef0/`, whole: `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `frontends/shell/src/streaming/adapterWs.ts`, `frontends/shell/src/residency/residencyStatus.ts`, `engine/src/pool.rs`, `docs/01_Principles.md`, the directive of ADV-2026-12-23-01.
- There, in part or by search: `frontends/shell/src/residency/candidateArmSession.ts`, `frontends/shell/src/skp/client.ts`, `frontends/shell/src/canvas/tileGridConstants.ts`, `frontends/shell/src/App.tsx`, `frontends/shell/src-tauri/src/commands.rs`, `kernel/src/skp.rs`, `kernel/src/lib.rs`, `kernel/README.md`, `protocol/data-plane/src/` (`server.rs`, `adapter_ws.rs`, `pump.rs`), `engine/src/` (`stream.rs`, `dataset.rs`, `predicate.rs`), ADR-018, ADR-034, and ADR-028 by its headings.
- Not opened: P-A's form and tree, ADR-010 (cited from the papers).
- One search over `state/` stopped at its own 20 s limit; a file-name search replaced it.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-b-amendment-2-narrow-read-architect.md

No call was refused.

---

*Filed by the custodian: the architect's narrow read of the fifth draft of Amendment 2 of piece P-B's form, ordered by ADV-2026-12-23-29 item 6, whole, as it arrived (14396 bytes, sha256 6edfeda7d42bb740b5703059fe2fcf7dc35dc1b46a1402f342f6b77c7dd56e90). The draft it read was never committed; draft 6 answers its points.*
