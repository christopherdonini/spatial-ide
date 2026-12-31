VERDICT: FAIL — the form of the page that cancels a failed stream, form gate, architect: the place right yes; places missing 0; races untrue 2, missing 5; clauses untrue in the words 2; blocking findings 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

The design passes. The three blockers are words of the form, none of them the human's. NEW words are below; once they stand in an amendment before code, I see no need for a second gate. All of this is read in the code; nothing was run.

## Answers

**1. The place: yes.** Docs/02 puts cancellation on the control plane; no bulk data moves and the wire is unchanged. The import stays inside the shell and makes no cycle. ADR-012 and ADR-019 are Proposed and bind nothing; ADR-020 is not touched. Only `startStream` can tell its own failed connection from a producer's `TransportFailed` frame, so a wrapper or caller would have to guess. The caller is worse: five copies, and the tile manager's next request sits inside its `onTerminal`. A second transport must repeat the policy: cancel by ticket, once, before the end is told, only on an end it made itself.

**2. The whole of it.** `viewportQuery` has five product callers, all in the table of 2.3. No mint place is missing. Two gaps are missing (finding 4). No named gap must be closed here.

**3. The races**

| Row | Result |
|---|---|
| Before the redemption | true (`StreamRegistry::cancel`, `redeem`) |
| Beside it | true (one lock) |
| After it | untrue at an edge: an entry redeemed over 300 s ago is swept (`TERMINAL_ENTRY_MAX_AGE`), so the cancel answers `unknown` and stops nothing |
| Producer ended | true |
| Cancelled already | untrue at an edge: `requested` if the second arrives first, `unknown` if the entry is gone |
| Refused, or channel gone | true |
| `error`, then `close` | true for the cancel and the end; not for the log line (finding 3) |
| Earlier look fails | true (`opts.ticketHandle`) |

Missing orders:
- **Before the mint's reply was read:** cannot happen; the page learns the ticket from that reply.
- **The tile manager's next request:** sent after the cancel, but arrival in that order is not guaranteed. `cancel` is a synchronous command, `viewport_query` runs on a blocking thread. The lease returns only when the producer has ended, so the request can still be refused `connections_exhausted`; it is requeued once.
- **A second view planned meanwhile:** the same, and no worse than today.
- **A close at that moment:** safe either way. Close first: `cancel_all_for_dataset` retires the ticket and the cancel answers `already_terminal`. Cancel first: the close finds it retired.
- **An end by a frame with no redemption:** finding 4.

**4. What a user meets.** Ending the session at a changed file is right, and today's cancel of a pending ticket already does it; only the occasion is new. It is not said openly enough: the whole map and Table are cleared though one connection failed. It is also narrower than it reads. A waiting producer has usually not made its end check when the stream drops, so the next query finds the change. Also changed: the closed Console's count rises.

**5. The attach: right.** No caller asks again by itself. Tiles and unplaced rows need a grid frame, so an attach has already succeeded and is kept. C7 claims no more than D1 shows.

**6. The words of 2.5**
- `TICKET_TTL`: first sentence true; second untrue (finding 1).
- `TERMINAL_ENTRY_MAX_AGE`: true, read with its pointer to `TICKET_TTL`; a cancel or a close also ends `Pending`.
- `sweep_expired`: true.
- `startStream`: first clause untrue (finding 2); second true.
- `dataPlaneAttach` (2.6): true.
- ADR-019 note: every clause true once built. For the advisor, not reworded: its quoted words begin with "An"; Decision 5 has "an".

**7. The three rules.** The form speaks to each, and each is kept.
- Records an operation uses: no sentence or count beside a button changes.
- Scrolling: no control's handler changes.
- Opening a tool: no layout changes. No camera call changes either; the form could say so.

**8. Posture**
- (a) docs/09: changes nothing.
- (b) Admission: changes nothing. Port, token, origin check and refusal of a cancelled ticket stay.
- (c) What the page may call: changes nothing. A second occasion for `cancel`, and one for `binding_data_plane_attach` after a rejection only.

**9. What a build could get wrong**
1. The close line guarded by `finished` alone: never written in the ordinary order `error`, then `close`. Only E1 would catch it.
2. A stream refused at the ceiling keeps its ticket, and T3 passes over it.
3. P6 proved only in an order the page cannot reach.

**The kernel's own timer** (ADV-2026-12-27-65 item 3 gives this to the form's architect; the form does not answer it). My answer: not in this piece. The cancel covers the failed connection; what remains waits for the next call, a close or the exit. A timer changes ticket lifetime in the kernel and needs its own node. Record this in the amendment.

## Findings

**1. BLOCKS, correctness (words). §2.5, `TICKET_TTL`.** A result that fits the queue ends its producer, and the lease returns while the ticket is still `Pending` (`engine/src/stream.rs`). Small files reach this in ordinary use.

OLD
```
No timer does it: with no such call the ticket keeps its lease until its dataset is closed or the process ends.
```
NEW
```
No timer does it: with no such call the ticket stays until its dataset is closed or the process ends, and it keeps its lease for as long as its producer has not ended.
```
Checked: no timer (`sweep_locked` has only callers); close (`cancel_all_for_dataset`); lease (the producer releases it at its end).

**2. BLOCKS, correctness (words). §2.5, `startStream`, and C3.** `abandonStream` also ends a stream with no end frame, and T3 demands no cancel there. C3's "gave up itself" also covers a stream the page cancelled by ticket, which §5 says does get a second cancel.

OLD
```
A connection that ends with no end frame is cancelled over the control plane by its ticket:
```
NEW
```
A connection that fails or closes before this client has an end for its stream is cancelled over the control plane by its ticket:
```
OLD
```
A stream that ended by a frame, or that the page gave up itself, gets no such cancel
```
NEW
```
A stream that ended by a frame, or that `startStream` gave up itself (a decode failure, a poisoned sink), gets no such cancel
```
Checked: `finished` is set by the end frame, by `abandonStream` and by the two listeners, nowhere else.

**3. BLOCKS, correctness (words). §2.4 and T5.** By H1 `error` comes first and its listener calls the sink; the line in `close` then cannot stand "before any call of the sink".

OLD
```
In the `close` listener of `startStream`, before any call of the sink, and only where no end frame came and the page did not give the stream up itself.
```
NEW
```
In the `close` listener of `startStream`, before that listener's own call of the sink if it makes one, and also where `error` came first and the end is already told. Only where no end frame came and `startStream` did not give the stream up itself (a decode failure, a poisoned sink); `finished` alone does not tell these apart.
```
OLD
```
The whole text of the close line, for a connection that had opened and one that had not, with a reason text in the event.
```
NEW
```
The whole text of the close line, once, for a connection that had opened and one that had not, each by `close` alone and by `error` then `close`, with a reason text in the event.
```
Add to T5's mutations: the line guarded by `finished` alone.

**4. Does not block; wording, must be fixed. §5, Gaps.** At `MAX_CONCURRENT_STREAMS` the data plane sends an end frame before it redeems the ticket (`handle`, `server.rs`). The ticket stays `Pending`, with its lease if the producer waits. The reading of 27 December names this; the form does not. That ordinary use reaches it is not established. Closing it would contradict C3 and block on sight 1, so that is the advisor's choice.

OLD
```
an attach whose reply never comes;
```
NEW
```
an attach whose reply never comes; a connection that neither opens nor fails; a stream the data plane ends by a frame before it redeems the ticket, as at its ceiling on streams;
```

**5. Does not block; wording. §5, two race rows.** Both edges need a stream over 300 s old or an order inside one round trip.

OLD
```
the producer is cancelled, as by any cancel
```
NEW
```
the producer is cancelled, as by any cancel; if the redemption is older than `TERMINAL_ENTRY_MAX_AGE` the answer is `unknown`, and only the data channel's own end stops it
```
OLD
```
a second cancel, answered `already_terminal`
```
NEW
```
a second cancel, answered `already_terminal`, or `requested` if it arrives first, or `unknown` if the entry is gone
```
Add the missing orders of answer 3 as rows.

**6. Does not block; wording. §5, what the user sees.**

OLD
```
If the file changed on disk, dropping the stream can end the session at once instead of at a later sweep, with today's message.
```
NEW
```
If the file changed on disk and the producer had already ended and seen it, dropping the stream ends the session at once instead of at a later sweep, with today's message: the map and the Table are cleared though one connection alone failed. Where the producer was still waiting, usually the next query finds the change.
```
OLD
```
The open Console lists the cancel and the log line, as it lists every other.
```
NEW
```
The open Console lists the cancel and the log line, as it lists every other, and the closed Console's count rises by them.
```

**7. Does not block; evidence. P6.** A plan needs a grid frame, so an attach has succeeded and is kept; a rejection after a plan cannot occur with the real `dataPlaneAttach`. Keep that case as a guard, and add the reachable one: the attach rejected before any plan, one cancel, the same error thrown.

**8. Does not block; wording. §2.1.** "The cancel also precedes a caller's next request" is true of sending, not of arrival. Say "is sent before".

**9. Does not block; documentation. Authority.** ADR-019 is Proposed and binds nothing until accepted; say so beside its name.

## Files read
- **Whole:** the form, the ruling ADV-2026-12-28-03, the addition; `adapterWs.ts` and its test, `dataPlaneClient.ts` and its test; ADR-019; the reading of 27 December; ADV-2026-12-27-64 and -65; the human's message of 17 December.
- **In part or by search:** `transport.ts`, `skp/client.ts`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, `tableSource.ts`, `log.ts`, `collapsedCountSync.ts`, `ConsolePanel.tsx`, `surfaceRegistry.ts`, `App.tsx`, `console.mjs`; `kernel/src/skp.rs`, `kernel/src/lib.rs`; `engine/src/stream.rs`, `pool.rs`; `server.rs`, `adapter_ws.rs`, `pump.rs`, `session.rs`; `commands.rs`, `tauri.conf.json`; docs/02, 09, 10; ADR-012, ADR-020; AUTONOMY §40; the plan's node.

**Not established:** the form's size and hash (no tool for it); H1 and H2; the order in which Tauri delivers two calls; how Tauri rejects a call. Docs/01, ADR-006 and the other e2e suites were not opened. My context was condensed during the work, so part of this rests on my notes of earlier reads. I did not measure my time against the 40 minutes.

REPORT PATH: state/consults/gates/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
