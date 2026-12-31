# The page cancels a stream whose connection failed

**Title:** The page cancels a stream whose connection failed
**Node:** `the-page-cancels-a-stream-whose-connection-failed`
**Form:** full. It changes when a stream is cancelled, across an attach in flight, and `governance/AUTONOMY.md` §40 (ii) names cancellation and concurrency.
**Authority:** ADV-2026-12-27-65 item 3; ADV-2026-12-28-03; ADV-2026-12-28-04; ADR-019; ADR-006; docs/01 principles 7 and 8; docs/02; docs/10. ADR-019 is Proposed and binds nothing until it is accepted.
**Drafted by:** the architect, in two parts joined by the custodian, on the custodian's brief, from main at 1c59f068 and the covering piece's branch at 5448f47b0. Committed before any code. Append-only.
**Base:** the first main that holds the covering piece. An amendment names it before code, and §0 is read again there by symbol. A fact that no longer holds goes to the advisor.

## §0. Disclosure

Read in the code. Nothing was run.
- F1. `startStream` (`streaming/adapterWs.ts`) holds the shell's only `new WebSocket` for streams. Its `error` and `close` listeners make the end `TransportFailed` themselves. The flag `finished` lets one end through.
- F2. None of its five callers cancels on that end.
- F3. A ticket never redeemed stays `Pending` in `StreamRegistry` and keeps its engine stream. Where the result is larger than the producer can queue, the producer waits and keeps its lease.
- F4. `StreamRegistry::cancel` on a `Pending` ticket drops the source after the lock is released. On a redeemed one it cancels the producer once. An unknown or ended ticket gets an answer, not an error.
- F5. `redeem` and `cancel` take the same lock, so one comes first.
- F6. Every request and every log line is also an entry in the Console.
- F7. `dataPlaneAttach` (`streaming/dataPlaneClient.ts`) keeps its first promise, also a rejected one, for the life of the page. The host's command has no error of its own; no ordinary cause of a rejection was found.

**Hypotheses**
- H1. In WebView2 a refused connection gives `error`, then `close` with code 1006, not clean. E1 reads it.
- H2. The first look of the file BA is larger than the queue. E2 at the base shows it, or E2 is void.

**Prior art,** by the project's lookup, byte for byte:
```
No prior art recorded for "cancel stream after failed connection". Research it before planning an implementation.
```

## §1. What this form may and may not claim

| # | Claim | Falsified by |
|---|---|---|
| C1 | A stream whose connection fails with no end frame is cancelled once by this change, by its ticket, at every caller | T1, T2, P1 to P5, E1 |
| C2 | The cancel is sent before the caller hears of the failure | T1 |
| C3 | A stream that ended by a frame, or that `startStream` gave up itself (a decode failure, a poisoned sink), gets no such cancel; one that the page had cancelled by its ticket before its connection failed gets a second, which does no harm | T3 |
| C4 | A first look whose attach is rejected is cancelled | P6 |
| C5 | A cancel that fails is logged and shows nothing beside the map | T4 |
| C6 | One log line says whether the connection had opened, the close code and whether it was clean | T5, E1 |
| C7 | After a rejected attach, the next caller asks the host again; callers already waiting share the one rejection; an answer is kept as today | D1 |

**May not claim:** why a first connection fails; that a lease is back at the instant of the cancel; that nothing can be left behind (§5); that an attach is rejected in ordinary use; that asking again succeeds; anything for a reply that never comes; any figure of docs/08; macOS or Linux.

## §2. The change

**2.1 One place: `startStream`.** A local function `connectionFailed(detail)` does nothing if `finished` is set. Otherwise it
1. sets `finished`;
2. sends `cancel(opts.ticketHandle)` from `skp/client.ts`, not awaited; a rejection is logged as `failed-connection-cancel-rejected` with the error's message and no handle;
3. calls `opts.sink.onTerminal` with today's two texts, unchanged.

Both listeners call it.

*Why one place.* It covers all callers, and a later caller cannot forget it. No caller's handling of the end changes. The cancel is also sent before a caller's next request, which the tile manager makes inside its `onTerminal`; that it arrives first is not claimed.

*The cost.* The data channel's client now imports the control channel's client. No bulk data moves and the wire is unchanged. A second transport would have to do the same.

*Had it opened or not.* The cancel is sent either way: a connection can break after opening and before the kernel has read the ticket.

**2.2 One more call: the first look's rejected attach.** In `issueUntiledQuery`, the `catch` round `dataPlaneAttach` sends `skpCancel(stream)` before `endRefusedLook`, not awaited. A rejection goes to `logRejectedUntiledCancel`. The error is thrown on as today.

**2.3 The places**

| Place | Today, when it fails | After | Test, red today |
|---|---|---|---|
| First look, `issueUntiledQuery` | connection: no cancel; attach: no cancel | 2.1; 2.2 | P1; P6 |
| Tile, `mintAndStart` | connection: no cancel; attach: cancels | 2.1; unchanged | P2 |
| Table, `TableSource.start` | connection: no cancel; attach: cancels | 2.1; unchanged | P3 |
| Unplaced rows, `issueUnplacedRows` | connection: no cancel; attach: cancels | 2.1; unchanged | P4 |
| Baseline arm, `requestViewport` (dev only; missed by the reading) | connection: no cancel; attach: cancelled at the next request or `stop()` | 2.1; unchanged | P5 |

The ruling's fifth place, an attach rejected after the mint, is the second half of each row.

**2.4 The log line.** In the `close` listener of `startStream`, before that listener's own call of the sink if it makes one, and also where `error` came first and the end is already told. Only where no end frame came and `startStream` did not give the stream up itself (a decode failure, a poisoned sink); `finished` alone does not tell these apart. Level `stream-connection-closed`; text `opened=<yes|no> code=<n> clean=<yes|no>`. It must not hold the address, the port, the token, the subprotocols, the close reason, the ticket, a file name or a path. It names no consequence for the map. `transport.ts` forbids these words outside the adapter, so the line stands there alone.

**2.5 The words**
- `TICKET_TTL`, `kernel/src/skp.rs`: "ADR-019: an unredeemed ticket older than this is removed, and its stream cancelled, at the next call that enters the registry. No timer does it: with no such call the ticket keeps its lease until its producer has ended, its dataset's session has ended or been closed, or the process ends."
- `TERMINAL_ENTRY_MAX_AGE`, its last clause: "a client that disconnects after redemption is cleaned up by the data plane, not by this registry. A ticket never redeemed is not covered by that: it stays `Pending`, and [`TICKET_TTL`] says when it goes."
- `sweep_expired`, its sentence on the lockout: "Without an entry point reachable *before* the lease, that lockout would last until some other call swept. This one removes expired tickets before `viewport_query` leases; each lease comes back when its producer has ended. In an app that makes no further call it bounds nothing."
- `startStream`: its comment gains "A connection that fails or closes before this client has an end for its stream is cancelled over the control plane by its ticket: the kernel cannot see a connection that never reached it."
- **ADR-019, an appended note,** in the advisor's words (ADV-2026-12-28-04 item 3), byte for byte but for the date:

  **Note, <the date of its commit>, on Decision 5** (the advisor's wording under the human's delegation of 2026-11-13, ADV-2026-12-28-04). The words "an unredeemed ticket is swept and its slot freed" hold only at a call: no timer sweeps a ticket. One older than TICKET_TTL is removed, and its stream cancelled, at the next call that enters the ticket registry. Until then it keeps the connection that Decision 1 says it holds, for as long as its producer has not ended. A page whose connection fails now cancels the ticket itself. A ticket whose reply or whose cancel never arrived still waits for such a call, for the end or the close of its dataset's session, or for the end of the process.

  Both build gates check it clause by clause against the code at the head. A clause that one of them finds untrue goes to the advisor before the merge; nobody mends it.
- KNOWN-LIMITATIONS item 56 is not touched. The untrue doc on when a producer starts has its own node.

**2.6 `dataPlaneAttach`.** Its rejection handler sets `cached` to null before it throws the same error on. Nothing calls again by itself. The comment's last sentence becomes: "The data plane starts once, in the Tauri app's `setup`, and its port and session token never change for the process's life -- so an answer is fetched once for each page and kept. A rejection is not kept: the next caller asks again, and nothing here retries."

**Not in this piece:** a retry, a timer, a change to a caller's `onTerminal`, the Console's sentence on `binding_data_plane_attach`.

**The kernel's own timer,** which ADV-2026-12-27-65 item 3 leaves to this form's architect: not in this piece. The cancel covers the failed connection; what remains waits for the next call, a close or the exit. A timer changes the lifetime of a ticket in the kernel and needs its own node.

## §3. Fixtures

Unit tests: a fake `WebSocket` that starts unopened, on the pattern of `adapterWs.test.ts`. App: the file BA.

## §4. Tests, each with its mutation

In `adapterWs.test.ts`:
- **T1.** `error` before `open`, then `close`: one cancel with the ticket, before the one `onTerminal`. *Mutations:* the cancel removed; the cancel moved after `onTerminal`.
- **T2.** `close` alone, before and after `open`: the same. *Mutation:* the `close` listener keeps its old body.
- **T3.** An end frame, a poisoned sink and a decode failure, each followed by `close`: no cancel over the control plane and no close line. *Mutations:* the cancel sent from `abandonStream`; the line written at every close.
- **T4.** A rejected cancel: one log line, with no handle in it, no throw, `onTerminal` still called once. *Mutation:* the rejection swallowed.
- **T5.** The whole text of the close line, once, for a connection that had opened and one that had not, each by `close` alone and by `error` then `close`, with a reason text in the event. *Mutations:* `opened` never set; the reason added; the line guarded by `finished` alone.

In the new `streaming/failedConnection.test.ts`, with the real `startStream` and the real callers, and only `skp/client`, `dataPlaneClient` and the socket replaced:
- **P1 to P5.** One per row of §2.3. The connection fails: one cancel with that ticket, and the status, scan or Table state is the one the base gives. P2 has a queued tile and reads that the cancel comes before the next request. *Mutation:* the call in `connectionFailed` removed.
- **P6.** The attach is rejected before any plan: one cancel, and the same error thrown. As a guard, in an order that the real `dataPlaneAttach` cannot give, the attach is rejected after a plan has run: one cancel, before any request for the unplaced rows, and the same error thrown. *Mutations:* the call removed, red in both; the call moved after `endRefusedLook`, red in the guard.

In `dataPlaneClient.test.ts`:
- **D1.** `invoke` rejects once, then answers. Two callers wait together: one `invoke`, the same error for both. A third gets the answer by a second `invoke`; a fourth makes none. The Console holds two entries, `threw` and `ok`. *Mutations:* the reset removed; the reset also made on an answer.

## §5. Predictions, what stays, the races

**Predictions.** T1, T2, T4, T5, P1 to P6 and D1 are red at the base. T3 is green there and guards. No existing test changes.

**The races.** At every place of §2.3 the same registry answers:

| Case | What happens |
|---|---|
| Cancel before the redemption | the ticket is retired; a later redemption is refused |
| Cancel beside the redemption | the lock orders them: refused, or redeemed and then cancelled |
| Cancel after the redemption | the producer is cancelled, as by any cancel; if the redemption is older than `TERMINAL_ENTRY_MAX_AGE` the answer is `unknown`, and only the data channel's own end stops it |
| The producer has ended | nothing is left to stop; the answer is `requested`, `already_terminal` or `unknown` |
| The page had cancelled it already | a second cancel, answered `already_terminal`, or `requested` if it arrives first, or `unknown` if the entry is gone |
| The cancel is refused, or its channel is gone | one log line, lost too if the channel is gone; the ticket waits for the next sweep, the close or the exit |
| `error`, then `close` | `finished` holds: one cancel, one end |
| An earlier look, replaced and still running, fails | it is cancelled by its own ticket; the new look is not touched |
| Cancel before the mint's reply was read | cannot happen: the page learns the ticket from that reply |
| The tile manager's next request, or a second view planned, beside the cancel | sent after the cancel, not sure to arrive after it. The lease comes back only when the producer has ended, so the request can still be refused with `connections_exhausted`, as today; a tile is put back in the queue once |
| The dataset is closed at that moment | safe in either order: the close retires the ticket and the cancel answers `already_terminal`, or the close finds it retired |

**What the user sees.** No text changes. Three effects are owned:
- The open Console lists the cancel and the log line, as it lists every other, and the closed Console's count rises by them.
- If the file changed on disk and the producer had already ended and seen it, dropping the stream ends the session at once instead of at a later sweep, with today's message: the map and the Table are cleared though one connection alone failed. Where the producer was still waiting, usually the next query finds the change.
- After a rejected attach, opening the file again or an Apply asks the host again. The open Console then shows a second entry for that command.

**Gaps, to stand in the code's comment:** a stream that the data channel ends by a frame before it redeems the ticket (its ceiling on streams, a wait for START that ran out, a START it cannot read); a connection that neither opens nor fails; a ticket whose reply never reached the page; a page that dies with no reload; `new WebSocket` throwing at once; an attach whose reply never comes; the baseline arm's rejected attach, whose ticket waits for that arm's next request or `stop()`, though that request can now attach. The first is left on purpose: there the page has an end frame, and a cancel would go against C3 and block on sight 1.

**The human's three rules of 2026-12-17.** Which records an operation uses: no sentence and no count changes. Scrolling never changes a control that is not open: no handler of a control changes. Opening a tool never moves the map: nothing in the layout and no call that moves the view changes.

**Falsified if** an existing test needs a new expectation, or E1 shows a sentence other than the base's.

## §6. Instruments and runs

No existing suite makes a connection fail: `failed-first-look.mjs` fails by a broken row, over a working connection. The new suite `e2e/failed-connection.mjs --at base|head` replaces `window.WebSocket` in the page, by `page.evaluate`, before the file is opened. The replacement is a subclass that sends the next n connections to a loopback port the test opened and closed. It counts only connections that carry the data channel's subprotocol, so the development server's own socket is left alone. The page is not loaded again after it is set. The product is not changed, and the failure is a real one in WebView2.
- **E1.** One failure, at the open. Base: the failed-load sentence, no `cancel` row in the Console. Head: the same sentence, one `cancel` row at `ok`, and one close line in the session log of this run, read by the suite's own script.
- **E2.** Four failures, by the open and three Applies of `id >= 0`, which every row of BA meets, each waited for to its failure; then one Apply over a working connection, all within 25 s of the open. Base: refused with `engine.connections_exhausted`. Head: not refused. Void if the time is passed or the base is not refused. The test makes these failures itself, so the run shows the mechanism and does not raise the grade of the lease that stays behind (ADV-2026-12-28-03 item 3).

**The file:** BA, 151782711 bytes, sha256 `ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1`, as state/consults/gates/2026-12-23-covering-piece-p-a-a-tile-beside-one-statement-tester-report.md gives it. The suite checks the hash before it starts.

**The session log:** the suite reads that of its own launch alone, by its own script (ADV-2026-12-27-64 item 3), by the rule of `ownLogs` in `unplaced-rows-timing.mjs`: a stamp not before the second of the launch, exactly one match, copied into the run's folder. `newestSessionLogSinceLaunch` is not used, since it can take another log. The reviewer of the build says that the suite keeps to this.

Each is run once at the base and once at the head, unless §40 (vii) asks for more. Before the build gates: the shell's tests, type check and build; the kernel's build and tests; every mutation of §4; `verify-cites`; `verify-test-claims`; and the suites `console`, `failed-first-look`, `table` and `unplaced-rows`.

## §7. Declared values and ceilings

| File | Lines |
|---|---|
| `streaming/adapterWs.ts` | 32 |
| `streaming/dataPlaneClient.ts` | 8 |
| `residency/candidateArmSession.ts` | 6 |
| `kernel/src/skp.rs`, comments only | 22 |
| `adapterWs.test.ts` | 110 |
| `dataPlaneClient.test.ts` | 35 |
| `failedConnection.test.ts`, new | 230 |
| `e2e/failed-connection.mjs`, new | 170 |
| `package.json`, `e2e/README.md`, ADR-019's note | 20 |
| **Total: 11 files** | **633** |

**The size stop is lines added plus removed:** 800 in all, 70 for the three product files, 12 files. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. A cancel sent for a stream that ended by a frame.
2. A cancel awaited before the user hears of the failure.
3. A new text on screen, or a caller's `onTerminal` changed.
4. A retry or a timer, or a call of `binding_data_plane_attach` that no user step or map request made.
5. The close line with the address, port, token, reason, ticket or path in it.
6. A code line changed in `kernel/`, or any change in `protocol/`.
7. A place of §2.3 with no test through the real caller.
8. An existing assertion changed.
9. A test hook added to the product to make a connection fail.

## §9. Gates

- **Posture, by this form:**
  - docs/09: nothing changes in what it covers.
  - How the data channel admits a consumer (ADR-019, ADR-020): nothing changes; the same port, token and origin check, and a cancelled ticket is refused as today.
  - What the page may call: nothing new. `cancel`, `binding_data_plane_attach` and `binding_log_session_event` are called today; this piece adds an occasion for each, the second only after a rejection.
- **Form gates (2), before code:** architect, reviewer. **Build gates (2):** architect, reviewer, over the whole diff. Each says what the piece changes of the three postures and reads §5's table against the code.
- **Before the pull request leaves draft:** E1 and E2 recorded at base and head; the note on ADR-019 in the ruled words, dated with the day of its commit; continuous integration green with main in.
- **Operator:** nothing to sit; no text changes.

## §10. Amendments

### Amendment 1, 2026-12-28: the two form gates, and the closing of the first, before any code

- **The text the gates read:** 16506 bytes, sha256 `5283e5093efd2a825a1031871fbdc4f5efd0225f9cbbc9c133c0e091b1a6351d`, filed as state/drafts/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-draft-3-the-text-its-gates-read-custodian.md.
- **The architect: FAIL.** Three blocking findings, all of them words of this form and none the human's. The report: state/consults/gates/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-gate-architect.md, 11516 bytes, sha256 `e4d6f8fe04287084c03d0c59b8295a1cd19a5d14b17c92695ba1f774375d1bbe`.
- **The reviewer: PASS WITH NOTES.** Nothing blocking. The report: state/consults/gates/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-gate-reviewer.md, 10311 bytes, sha256 `e0b4c2a17866ecdaa6a45f6861e911fffbf49cc28cf0f43fb9cfd9a55045ab62`.
- **The closing:** under `governance/AUTONOMY.md` §31, by ADV-2026-12-28-04, with no second gate.
- **What differs from the text above:** the line of authorities; C1 and C3; in §2, the order of the cancel and a caller's next request, the place of the close line, the docs of `TICKET_TTL` and `startStream`, the note on ADR-019 and the answer on the kernel's own timer; T4, T5 and P6; in §5, two rows changed and three added, what the user sees, the gaps and the third of the human's rules; in §6, the replacement of the socket, the predicate, the file and the session log; in §9, the third posture; and this section. Each comes from one of the two reports or from the ruling, but for two additions of the custodian's, which stood in the fourth draft when the ruling was given: that the suite checks the file's hash before it starts, and which of P6's two cases each mutation turns red.

### Amendment 2, 2026-12-30: the base, named before any code

- **The base** is main at f338ddbca9c301dafde48ac009d98bae7805aae7, the first main that holds the covering piece (pull request 474). The branch is cut from main's tip after it; between the two lie records alone.
- **§0 read again there by symbol,** by the custodian, by reading and with no run. F1 to F7 hold. `startStream` still holds the shell's only `new WebSocket` for streams, and its five callers are the five of §2.3. Since the commit that the drafting read, 5448f47b0, nothing has changed in `streaming/adapterWs.ts`, `streaming/dataPlaneClient.ts`, `skp/client.ts`, `table/tableSource.ts`, `streaming/viewportStreamManager.ts`, `kernel/src/skp.rs` or ADR-019. In `residency/candidateArmSession.ts` and `streaming/tileViewportStreamManager.ts` comments alone have changed.
- **The row of §2.3 for the unplaced rows** matches the code: `issueUnplacedRows` starts its stream through `startStream`, cancels on a rejected attach, and sends no cancel when the connection fails.

### Amendment 3, 2026-12-30: a scope addition by ADV-2026-12-30-10 item 1, before any code: the note on ADR-034

- **What is added** (class 9): one appended note at the end of `docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md`, after the note of 2026-12-22, by the Edit tool alone, in a commit of its own. The words are the advisor's, item 1 of ADV-2026-12-30-02, byte for byte, with the day of the commit in the place of `<the date of its commit>`; both rulings stand under `state/directives/`. Nothing above the note is edited, and the index of the decisions does not change. It was ordered for a light batch; that lane admits no ADR.
- **Why this piece carries it:** one of the six cases that the note names is "the request failed", and this piece changes what the page does when a connection fails.
- **What it does not touch:** no product line, no text on the screen, no other claim of this form. The note says what the status line shows; this piece changes none of it, by §2.4 and §8 item 3.
- **Test and mutation:** none is possible for a note. In their place the worker compares the note with the ruling by a script, and a changed byte shows as a difference.
- **Block on sight,** added to §8: a word of the note other than the ruling's, or a change above it in that file.
- **The build gates:** the architect reads each clause of the note against the head, the case "the request failed" above all, and says whether it still holds there. A clause found untrue goes to the advisor before the merge; nobody mends it. If the piece changes what a user sees after a failure, the advisor rules that clause again before the merge.
- **Size:** 12 files, the ceiling of §7, and about four lines more. §7 is not edited.

### Amendment 4, 2026-12-30: the two build gates, and what came after them, by ADV-2026-12-30-19

- **The build gates,** both at 63967e76ff4e660402d59c1b3f5f244fb45123b2, its twenty checks green. The reviewer: PASS WITH NOTES (state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-build-gate-reviewer.md). The architect: PASS WITH NOTES (state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-build-gate-architect.md). Neither has a blocking finding; both say "changes nothing" for each of the three postures.
- **The clause "the request failed" of the note on ADR-034** stands unchanged, by item 1 of the ruling. Two things can follow a failure differently, and §5 names their ground: the place among the connections comes back sooner; and where the file on the disk changed in between and the producer had seen it, the failed connection ends the session at once, with today's message.
- **Three commits after the gated head,** at 6196fc02fb58ab752a92a117e1cc4023d35e6a0b (state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-commits-after-the-gates-worker-report.md). The first takes the note on ADR-019 out by a revert. The second appends it again with the ruled last sentence, so that nothing above the note differs from the base. The third holds one more line in each of P6's two tests, the reviewer's words at two places of the suite that say when its exit code covers the close line, and one older comment in `kernel/src/skp.rs`, whose clause becomes "`tickets.mint`'s own sweep.". No product line changed.
- **One mutation added after the gates** (class 4), P6 (iii): an `await` before the cancel of a rejected first attach. Both P6 tests go red with it, each at its time limit.
- **The one narrow read,** by the reviewer: PASS WITH NOTES (state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-narrow-read-reviewer.md). There is no third read.
- **The recorded runs** stand for this head, by item 6 of the ruling: E1, E2 and the four suites were made at the gated head.
- **The checks at this head,** as read before this amendment: eighteen of twenty green, Windows and Ubuntu among them. The two macOS rows are not. One job failed on `an_end_on_the_drop_path_emits_once`, a test this piece does not touch; the finding stands on the node `session-end-drop-path-event-timeout-on-macos`. The other got no machine and ran no step. By ADV-2026-12-30-22 the piece waits for every row green at this head, and the finding stays open whatever a further run shows.
- **Size:** 678 of 800 lines, 48 of 70 in the three product files, 12 of 12 files.
