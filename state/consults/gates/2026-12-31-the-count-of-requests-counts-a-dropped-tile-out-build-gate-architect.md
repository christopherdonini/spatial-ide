VERDICT: PASS WITH NOTES — the count of requests, pull request 533 at 5a8acbcfb, build gate, architect: the overrun needed yes; moments at which the count reads wrongly 0; clauses of the note untrue 1; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

`cut/the-count-counts-a-dropped-tile-out` @ 5a8acbcfbe0a09bb5d52b247d322c95fe17888e2. Correctness: pass. Evidence: pass. Documentation: W1 and W2, to fix before the merge.

**1. Overrun.** Needed. 168 = 118 tests, 32 session, 5 manager, 13 note. The tests are the five ordered. The guard serves the form's "once". No §21a category is touched, no guarantee, nothing a user is told. Class 6 and the 200 stop are right.

**2. `isTileTracked`.** The least that serves: a yes or no on a key the session already holds. `trackedTileCount` cannot name a tile. It has a product caller, `countLetGoTilesOut`. Counting in the manager alone would also count queued tiles at their ticket, so it would change what is counted.

**3. Order of calls.** No wrong moment found.
- `onCameraChange`: read after it returns. A pruned key is outside the view, so the same call cannot take it back.
- Second try: the state goes from issuing to queued with no gap.
- `onTileDropped`: called after the state is deleted and the queue drained.
- `clearAll`, `stop`: nothing is tracked when the count is read.
- Budget cancel, drop at drain, Cancel: counted by their own calls, as before.
- Session end: the manager deletes the ending tile, then calls `onSessionEnded`, then `onTerminal`. Without the guard that tile is counted in and out twice. The guard lists keys, so a tile never counted in still gets its one in and one out. It cannot go stale: every other stream is self-cancelled and never reaches `onTerminal`.

**4. The next piece.** They fit. Queued tiles stay tracked until the cancels are done, and the count is read after the clear. Its sentence that a tile started by a drain inside the clear is never counted in holds for a first wait. A tile waiting for its second try is already counted in, and is counted out after the clear either way. Its conclusion stands, and no sentence here becomes untrue.

**5. Who waits on it.** `residency-harness.mjs`, `layout.mjs`, `unplaced-rows-timing.mjs`.
- Zero can now be read while the ticket of a let-go tile is still on its way: one round trip and its cancel. A cancelled running tile already behaves so.
- The settle checks also need a quiet trace. `waitForCalmBeforeClick` does not, so it can click within that round trip; before, it waited out its limit and clicked anyway.
- No tile the map still wants is newly missed.
- `streamsIssued`, `tilesRequested` and the harness's tile delta can read higher than in older runs, as the form says.

**6. The note.**
- The refinement's two claims: true to the record.
- Not the manager's, kept by the session: true for the tiled map, which those runs used.
- Counted in when planned: true for a tile the plan starts at once; the last sentence covers the queued one.
- "Until", for a tile whose ticket was being made:

| Let go by | Counted out before |
|---|---|
| pan or zoom | no |
| Apply, Clear | no, key forgotten |
| refusal or failed connection, no second try | no |
| session end | no |
| close | no |
| Cancel | yes, since 2641efe6a |

  After a pan the key stayed, so the same tile asked for again and ended brought the count back. That was the second request's end; the clause holds.
- 2026-09-05: holds. `relinquishFill` counts out `droppedQueued`, which includes issuing tiles.
- 2026-08-31: holds for the session's count, new in 490e7710a. The counter function it calls is older.
- 43 and 42, and the table: "can come from" is no more than is shown. No number or reason is changed.
- 2026-09-07: holds; the record has 11 of 11 steps settled.
- Last sentence: **does not hold** (W1).

**7. Standing text.** No sentence of the ADRs searched, KNOWN-LIMITATIONS or docs/08 becomes untrue. In the covering form's rest rule, the words that such an Apply leaves the reading above zero for as long as the app runs (paraphrase) stay true of the builds it timed, not of builds from here. It is append-only: no edit.

**8. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**Findings**

**W1, wording, not blocking; `RESULTS.md`, not the human's words.** A queued tile that is started and then let go before its first batch is never counted in (`onTileSuperseded` finds no key). An ordinary pan reaches this. A tile taken from the queue for its second try is already counted in.
OLD
```
not meet it. A tile that is taken from the queue later is counted in at its first batch or at its
end, not while its ticket is being made, so the count can also read lower than the number of
requests.
```
NEW
```
not meet it. A tile that waited in the queue for its first ticket is counted in at its first batch or,
if it brings none, at the end of its stream, not while its ticket is being made. If it is let go
before that, it is never counted in. So the count can also read lower than the number of requests.
```
Clauses: the session counts in only `outcome.issued` at a plan; `onBatch` and `onTerminal` count in; every let-go path counts out only keys already held.

**W2, wording, not blocking; comment on `countLetGoTilesOut`.** It is not called after a budget cancel, a drop at drain or a Cancel.
OLD
```
Called after whatever can let a tile go. */
```
NEW
```
Called where a tile can be let go and nothing else counts it out. */
```

**F1, correctness, older than this piece, not blocking.** When the first look's stream, or the unplaced-rows stream, itself ends with the session-ended code, its `onTerminal` returns before `recordResidencyStreamEnded`. That stream stays counted. It is no tile, so it is outside this form; it needs its own node.

**Not established.** I ran nothing. CI and the mutation results are as reported to me. The manager's file at 2026-08-31 is not in the history given, so that a pan let go a tile being minted on that date is inferred from later comments.

**Read.** The form, amendments, diff, ruling, history, worker's report, next form; the manager from its plan types on; the session's counting, callbacks, look, statement, plan, clear, stop and Cancel; the instrument's counters; the three suites' waits; `RESULTS.md` around the runs; the entry-40 spike; docs/01, 02, 08, 09; AUTONOMY 21a to 21d. ADR-019, ADR-020, ADR-028 and KNOWN-LIMITATIONS by search only.

REPORT PATH: state/consults/gates/2026-12-31-the-count-of-requests-counts-a-dropped-tile-out-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
