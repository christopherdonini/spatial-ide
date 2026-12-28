VERDICT: PASS WITH NOTES — the form of the page that cancels a failed stream, form gate, reviewer: facts untrue 0 of 7; places missing 1; tests buildable 12 of 12; mutations red as named 13 of 13; runs feasible E1 yes E2 yes; clauses untrue in the words 1; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
`cut/covering-unplaced-rows @ 5448f47b039726bc2f545e1bff4ae296d1d19b54`; form-3.md, sha256 5283e5093efd2a825a1031871fbdc4f5efd0225f9cbbc9c133c0e091b1a6351d. All by reading; nothing was built or run.

No finding stops the build from starting. R1 to R3 go into the form by amendment before the code. R1 would block the build's gate if it landed as written.

## Answers

**1. Facts.** F1 to F7 are true, each read at its symbol. On F3: a producer that has ended returns its lease by itself, so only a result larger than the queue holds one.

**2. Places.** My search finds five callers of `startStream`, and the same five mint:
- `issueUntiledQuery` and `issueUnplacedRows` (`candidateArmSession.ts`)
- `TileViewportStreamManager.mintAndStart`
- `TableSource.start` (the style panel's categories use this class too)
- `ViewportStreamManager.requestViewport`, reached only through the dev-gated arm switch

§2.3 has them all, and each cell is right. One end with no cancel is missing, common to all five: **an end frame sent before the redemption** (R2).

**3. Tests.**
- All twelve can be built on the `FakeWebSocket` of `adapterWs.test.ts` and the existing mocks.
- The 13 mutations: T1 2, T2 1, T3 2, T4 1, T5 2, P1 to P5 one shared, P6 2, D1 2. By reading, each is red for the reason given.
- The predicted reds are red at the base, and T3 is green.
- No existing test changes: none emits `close` or `error`, and none rejects the first look's attach.
- T5 has a hole (R4).

**4. Races.**
- `finished` holds in every order of `error`, `close`, end frame and `abandonStream`.
- Twice: yes, in one case. The page cancelled a stream, then its connection failed. §5 owns this and it is harmless, but C1 and C3 read against it (R3).
- A wrong stream: no. The handle is bound in the closure of its own call.

**5. Runs.**
- *Replacement:* `startStream` looks up the global `WebSocket` at the call, so a subclass set by `page.evaluate` before the open is used. Address and both subprotocols pass through. `"csp"` is null, so another loopback port is not blocked. A page reload would drop the replacement.
- *E1:* feasible. H1 is what it reads.
- *E2:* feasible by the code. The stream pool is four for each dataset and is refused at the acquire, never waited for. `TICKET_TTL` is 30 s, over the 25 s bound. Each Apply must be awaited to its failure.
- *Not established:* H2, and how long WebView2 takes to report a refused loopback connection. Four slow ones could use up the 25 s.
- *Predicate:* `id >= 0`. BA's `id` runs from 0 on every row, and `unplaced-rows-timing.mjs` uses this predicate already.
- *Session log:* a suite can read a wrong one, depending on the helper it copies (R5).

**6. Words.**

| Text | Result |
|---|---|
| `TICKET_TTL` | last clause untrue in part (R1) |
| `TERMINAL_ENTRY_MAX_AGE`, `sweep_expired` | true |
| `startStream` comment | true once built |
| `dataPlaneAttach` comment | true once built |
| ADR-019 note | one quotation mismatch, one incomplete sentence (R6); the rest true once built |

**7. Claims and ceilings.** Eleven files: `adapterWs.ts`, `dataPlaneClient.ts`, `candidateArmSession.ts`, `skp.rs`, `adapterWs.test.ts`, `dataPlaneClient.test.ts`, `failedConnection.test.ts`, `failed-connection.mjs`, `package.json`, `e2e/README.md`, ADR-019. The lines add up to 633. The stops leave room; the 230 lines of `failedConnection.test.ts` are the tightest. No file is missing. C5 is proven at the adapter only, not beside the map. No stop is missing apart from R2's decision.

**8. The human's three rules.** The form names all three and says how each is kept, and each is so. No sentence or count changes, no control's handler changes, and nothing in the layout or the view changes.

**9. Posture.**
- (a) docs/09: **changes nothing.** Its section "Local listening sockets" stays true as written.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** Port, token and origin check are untouched, and a cancelled ticket is refused as today.
- (c) What the page may call: **changes nothing.** Three commands it calls today get a second occasion:
  - `cancel`: at a failed connection, and at the first look's rejected attach.
  - `binding_data_plane_attach`: again after a rejection.
  - `binding_log_session_event`: the close line. This is the one I add to the form's own account.

**10. What a build could get wrong and this form would let through.**
1. The close line sits under `if (!finished)`. `error` comes first in a browser and sets `finished`, so the line is never written for a connection that did not open. T5 can stay green (R4).
2. A ticket refused by a frame before redemption keeps its lease, and the code's comment claims a full list of gaps (R2).
3. The suite reads another instance's session log and reports E1 green (R5).

## Findings

**Correctness**

**R1. `TICKET_TTL`, §2.5. Words; not the human's wording.** It does not block the form. The worker applies it with no re-gate. The ticket does not keep its lease once its producer has ended, and an ended dataset session also cancels it (`SessionInvalidator::end_generation`, through `StreamRegistry::cancel`).

OLD
```
No timer does it: with no such call the ticket keeps its lease until its dataset is closed or the process ends.
```
NEW
```
No timer does it: with no such call the ticket keeps its lease until its producer has ended, its dataset's session has ended or been closed, or the process ends.
```
Clauses checked:
- no timer: sweeps run only in `viewport_query`, `mint`, `redeem`, `cancel` and `cancel_all_for_dataset`
- producer ended: the engine's producer thread returns the lease
- session ended: `end_generation`
- closed: `close_dataset`

**R2. An end frame before the redemption, §5 gaps. Does not block; decide before the code.** In `server.rs`, `handle` can end a stream by a frame while its ticket is still `Pending`: at `MAX_CONCURRENT_STREAMS`, at a run-out wait for START, or at a START it cannot read. The page sees an end frame and sends no cancel, so the lease stays as in the case this piece repairs. The architect's reading of 2026-12-27 leaves the ceiling out on purpose, but the form does not say so. The smallest repair is to name it; cancelling there would change C3 and the blocks on sight.

OLD
```
**Gaps, to stand in the code's comment:** a ticket whose reply never reached the page;
```
NEW
```
**Gaps, to stand in the code's comment:** a stream that the data channel ends by a frame before it redeems the ticket (its ceiling on streams, a wait for START that ran out, a START it cannot read); a ticket whose reply never reached the page;
```

**R3. C3. Words; does not block.**

OLD
```
A stream that ended by a frame, or that the page gave up itself, gets no such cancel
```
NEW
```
A stream that ended by a frame, or that `abandonStream` ended, gets no such cancel; one the page had cancelled before its connection failed gets a second, which stops nothing
```
C1's "cancelled once" then means once by this change.

**Evidence**

**R4. T5. Does not block.** For the connection that had not opened, T5 should emit `error` and then `close`, as a browser does, and expect the line exactly once. Add the mutation "the line written only when `finished` is not set". Suggestion: T4 also asserts that its log line carries no handle.

**R5. §6 leaves the inputs open. Does not block.** The form should name:
- BA by its sha256 and the filed report that gives it
- the predicate `id >= 0`
- the log rule: that of `ownLogs` in `unplaced-rows-timing.mjs`. It takes a stamp not before the launch second, requires exactly one match, and copies the log into the run's folder. `newestSessionLogSinceLaunch` accepts a log from 5 s before the launch and takes the newest, so it can read a wrong one.
- that the replacement counts only connections with the data plane's subprotocol, so that the dev server's own socket is not counted

**Documentation**

**R6. ADR-019 note: ruled words, so this goes to the advisor. I do not reword it.** To be answered before the note is written.
- The note quotes "An unredeemed ticket is swept and its slot freed". Decision 5 has "an unredeemed ticket is swept and its slot freed". The first letter differs, and a search for the quoted form finds nothing in the file.
- Its last sentence lists what such a ticket waits for: a call, the close of its dataset, the end of the process. The end of the dataset's session by the file watcher also frees it, with none of the three.

**R7. The kernel's own timer.** ADV-2026-12-27-65 item 3 leaves to this form's architect whether the kernel should also sweep by a timer. The form says only that a timer is not in this piece. One sentence with the reason is owed.

## Not established
H1 and H2; the time of a refused connection in WebView2; any test's real colour. I did not read ADR-006 and ADR-012 whole, only by search.

## Files read
- *In D:/wt/pa-build-1222:*
  - shell: `adapterWs.ts`, `dataPlaneClient.ts`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, `tableSource.ts`, `residencyArm.ts`, `skp/client.ts`, `diagnostics/log.ts`, `surfaceRegistry.ts`, `App.tsx` in part, `commands.rs` in part, `tauri.conf.json`, `package.json`, their tests, and the e2e suites and helpers named above
  - Rust: `kernel/src/skp.rs`, `engine/src/stream.rs` in part, `protocol/data-plane/src/server.rs`
  - documents: ADR-019, ADR-020 and ADR-035 in part
- *In D:/wt/read-main-1c59f068:* the architect's reading of 2026-12-27, the human's message of 2026-12-17, docs/09, AUTONOMY §40, and BA's probe file in part
- *In D:/wt-data/cp-1228/form:* form-3.md, addition.md, adv-28-03.md

I changed nothing, and nothing of mine is running. The floor check exited 0 at the start and at the end.

REPORT PATH: state/consults/gates/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
