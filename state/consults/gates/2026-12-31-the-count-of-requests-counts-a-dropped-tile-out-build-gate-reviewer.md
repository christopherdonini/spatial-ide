VERDICT: PASS WITH NOTES — the count of requests, pull request 533 at 5a8acbcfb, build gate, reviewer: ways to let a tile go 15, counted out 15, counted twice 0; mutations made 3, red as named 3; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/the-count-counts-a-dropped-tile-out @ 5a8acbcfbe0a09bb5d52b247d322c95fe17888e2 (branch name as the form gives it; the checkout is detached).

**1. The ways** (session = candidateArmSession.ts, `countLetGoTilesOut` unless said)

| Way | Counted out at |
|---|---|
| Pan, ticket being made | after the first `onCameraChange` |
| Pan, queued for a second try | same |
| Pan, running | `onTileSuperseded` |
| Dropped at the drain | `onTileSuperseded` |
| Apply or Clear, running | `onTileSuperseded` |
| Apply or Clear, being made or queued | `reissueUnrestricted` |
| Refused, no second try | `onTileDropped` |
| Attach failed | `onTileDropped` |
| Budget (`cancelTile`) | `onTileSuperseded` |
| Session end, other running tiles | `onTileSuperseded` |
| Session end, being made or queued | `endCandidateSession` |
| Session end, the tile whose terminal ended it | `endCandidateSession`, with the guard |
| Close, all states | after `manager.stop()` |
| Cancel | `relinquishFill` |
| Stream ended or its socket failed | `onTerminal` |

`countTileStreamEndedOnce` deletes the key first, so a second call does nothing. A tile taken from the queue and let go before its first batch was never counted in, and is not counted out.

I ran nine throwaway probes, all green, file removed: a second-try tile pruned by a pan; session end by a refused ticket; session end by a queue tile without a batch; failed attach; Cancel; budget; a clear with running, queued and second-try tiles; asked again after a pan; never more out than in.

**2. Second try.** Yes, at every moment. The state goes from `"issuing"` to `"queued"` with no gap. In the drain it is still `"queued"` when `onBeforeTileIssue` runs. No count is taken inside a drain or a clear.

**3. What must not change.** Nothing does. No manager call moves, no log line or status is added. The new code touches only the key set and the measuring functions.

**4. The tests.** Each holds what its name says. Mine, one at a time, file back at 1249875fac4ab0a5819910e281178de0434935796098b131ce64f779ecc5844a each time:
- M-1, both camera-change calls removed: `a_tile_let_go_by_a_pan_while_its_ticket_is_made_is_counted_out` red, `both let go, the new one being made: expected { in: 4, out: 1 } to deeply equal { in: 4, out: 3 }`.
- M-2b, `countedOutAtSessionEnd = countLetGoTilesOut();` removed: `a_clear_of_every_tile_counts_out_the_tickets_still_being_made` red, `session end: expected { in: 3, out: 2 } to deeply equal { in: 3, out: 3 }`.
- M-5, filter to `() => true`: `a_tile_that_waits_for_its_second_try_stays_counted_in_and_is_counted_out_once` red, `still counted in while it waits: expected { in: 4, out: 4 } to deeply equal { in: 4, out: 1 }`. The refused-ticket test is red too, as the worker said.

For M-2a, M-3 and M-4 the worker's evidence is enough: each message fits the code. I also remade its M-6; red as reported. At the head: 5 of 5 green, type check exit 0.

**5. The note.** Compared by script: the form's words with the ruling's sentence, equal; right place; no table touched.

Before this change, was a tile whose ticket was being made counted out when it was let go?
- Pan, refusal, failed attach, session end, close: no.
- Apply or Clear: no, the key was forgotten.
- Cancel: yes, since 2641efe6a of 2026-09-05, whose `droppedQueued` holds such tiles.

So "until" holds. If the same tile was asked for again, both requests counted as one.

Every clause holds but one. The counter itself (`residencyInFlightStreamCount`) came with a380793fd on 2026-08-30. What came with 490e7710a on 2026-08-31 is the session's counting of tiles. **Wording, does not block, fix before the merge:**
OLD
```
The count has stood in the code since 2026-08-31.
```
NEW
```
The count has stood in the code since 2026-08-30, and the session has counted tiles into it since 2026-08-31.
```
The last sentence holds for a tile that was queued when planned. A second-try tile is already counted. No rewrite needed.

**The guard** is right and needed: the manager ends the session before that tile's `onTerminal`, and without the guard the tile counts twice (M-6). It cannot hide a later tile, since nothing is issued after a session end. The session-end row already tests it.
**The untested way** (second-try tile pruned by a pan) goes through the call and predicate that T-1 holds. My probe is green and turns red without that call. No test is owed.

**6. Later numbers.** I found no fixed figure compared. `candidateArmSession.test.ts` compares two generations of one run. The suites wait on zero, or on a floor read in the same run. One derived number the worker did not name: `coveringTileDeltaFromCounters` in residency-harness.mjs subtracts evictions from `tilesRequested`, so it can also read higher. I found no comparison of it either.

**7. The two comments** are both true. A third is now untrue: in `reissueUnrestricted`, the comment before `budgetCancelledTileKeys.clear()` cites words of the comment above, which this piece rewrote. **Wording, does not block, fix before the merge:**
OLD
```
      // so any entry this set still held is consumed there -- cleared again here defensively, the
      // same "swept alongside every other per-generation counter" discipline the comment above already
      // states, so a stale key can never survive into a later generation's own budget-exhaustion cancel.
```
NEW
```
      // so any entry this set still held is consumed there -- cleared again here defensively, like the
      // other per-generation state this function resets,
      // so a stale key can never survive into a later generation's own budget-exhaustion cancel.
```
In unplaced-rows-timing.mjs, the remark that an Apply can leave the counter above zero no longer has this cause. The form puts the suites out of scope.

**8. The next piece.** The read stays right: it reads `tileState`, whose queued entries stand until the cancels are done, and the session reads only after the clear. I applied that order to the manager: 192 tests in five files green (my probes among them), then restored. Its form says a tile started by a drain inside the clear is never counted in; a second-try tile already is. Its conclusion stands.

**9. Size and scope.** `git diff --numstat` gives 168 in the four named files: 118 test, 32 session, 5 manager, 13 note; code and tests 155. The first amendment's figures are right. With both rewordings it stays under 200.
One line is not needed: the second `countLetGoTilesOut()`, after `replan`. That plan has the same box and frame as the first, so it lets nothing go uncounted. Without it all 14 tests and probes stay green. Harmless; I would leave it.

**10. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**Findings**
1. Wording, not blocking: the date clause, answer 5.
2. Wording, not blocking: the third comment, answer 7.
3. Correctness, older than this piece, outside its scope, not blocking: when the terminal of the first look or of the unplaced-rows request ends the dataset's session, the sink returns before `recordResidencyStreamEnded`, so that stream stays counted in. Read, not run. Worth a node.

**Not established:** the worker's red run at the base and its cite and quote checks, not rerun. The whole suite and build rest on the CI runs you name at this commit; I did not look at GitHub. No app run.

**Read:** the form, both amendments, the ruling, the worker's report, the next form, the diff; the manager from `isRetryableRefusal` to its end; the session's counting, callbacks, viewport, reissue, stop and Cancel parts; parts of residencyInstrument.ts, App.tsx, RESULTS.md and three suites; session and manager at 490e7710a and 2641efe6a.

REPORT PATH: state/consults/gates/2026-12-31-the-count-of-requests-counts-a-dropped-tile-out-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
