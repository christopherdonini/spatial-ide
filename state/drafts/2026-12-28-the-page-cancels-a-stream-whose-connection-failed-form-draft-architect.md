FORM DRAFT: the page cancels a stream whose connection failed; class full, two gates; places 6, of them missed by the reading 1; the page calls something new no; kernel timer no; files 9, lines about 590 (code 30, comments 30, tests and documents 530); open questions 4.

## The kernel question, and the open questions

**Should the kernel sweep tickets by a timer? No.**
- **Already covered.** A reload closes the ended page's datasets (`run_end`, `page.rs`). The end of the app ends the process. Every `viewport_query` sweeps before it leases.
- **What is left after this piece:** a ticket whose reply or cancel was lost, or whose page died with no reload, in an app that makes no further call.
- **What that costs today:** one of the file's four stream leases, one waiting producer and its queued batches, until the next registry call after 30 s, the close, a reload or the exit.
- **What a timer would touch:** a new thread or task holding the registry weakly; the rule on `StreamRegistry::tickets` that no source is dropped under the lock; a source's drop that can end a session, now from an idle app; the order of shutdown; the tests that backdate `TICKET_TTL`.
- **When to reopen it:** a run in ordinary use that shows a request refused because of such leases. It is then a piece of its own.

**Open questions**
1. **The log line: at every close, or only where no end frame came?** The ruling does not say. I recommend only the failed ones. Otherwise each normal stream adds a log line and a Console entry.
2. **Run E2 at the base shows a request refused because of such leases, by failures the test forces.** Does that raise the grade to S2? I recommend no, since ordinary use did not reach it. Please rule before the run.
3. **The note on ADR-019:** the draft is in §2.5; the words are the advisor's.
4. **Three comments in `kernel/src/skp.rs` ride in this shell piece.** I recommend yes: comments only.

**Two findings for the custodian, not repaired here**
- `dataPlaneAttach` keeps its first promise. One rejected attach therefore fails every later stream until the page reloads.
- After a rejected attach, the baseline arm (dev only) keeps its ticket until its next request or `stop()`.

---

# The draft form

**Title:** The page cancels a stream whose connection failed
**Node:** `the-page-cancels-a-stream-whose-connection-failed`
**Form:** full. It changes when a stream is cancelled, across an attach in flight, and `governance/AUTONOMY.md` §40 (ii) names cancellation and concurrency.
**Authority:** ADV-2026-12-27-65 item 3; ADR-019; ADR-006; docs/01 principles 7 and 8; docs/02; docs/10
**Drafted by:** the architect, on the custodian's brief, from main at 1c59f068 and the covering piece's branch at 5448f47b0. Committed before any code. Append-only.
**Base:** the first main that holds the covering piece. An amendment names it before code, and §0 is read again there by symbol. A fact that no longer holds goes to the advisor.

## §0. Disclosure

Read in the code. Nothing was run.
- F1. `startStream` (`streaming/adapterWs.ts`) holds the shell's only `new WebSocket` for streams. Its `error` and `close` listeners make the end `TransportFailed` themselves. The flag `finished` lets one end through.
- F2. None of its five callers cancels on that end.
- F3. A ticket never redeemed stays `Pending` in `StreamRegistry` and keeps its engine stream. Where the result is larger than the producer can queue, the producer waits and keeps its lease.
- F4. `StreamRegistry::cancel` on a `Pending` ticket drops the source after the lock is released. On a redeemed one it cancels the producer once. An unknown or ended ticket gets an answer, not an error.
- F5. `redeem` and `cancel` take the same lock, so one comes first.
- F6. Every request and every log line is also an entry in the Console.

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
| C1 | A stream whose connection fails with no end frame is cancelled once, by its ticket, at every caller | T1, T2, P1 to P5, E1 |
| C2 | The cancel is sent before the caller hears of the failure | T1 |
| C3 | A stream that ended by a frame, or that the page gave up itself, gets no such cancel | T3 |
| C4 | A first look whose attach is rejected is cancelled | P6 |
| C5 | A cancel that fails is logged and shows nothing beside the map | T4 |
| C6 | One log line says whether the connection had opened, the close code and whether it was clean | T5, E1 |

**May not claim:** why a first connection fails; that a lease is back at the instant of the cancel; that nothing can be left behind (§5); any figure of docs/08; macOS or Linux.

## §2. The change

**2.1 One place: `startStream`.** A local function `connectionFailed(detail)` does nothing if `finished` is set. Otherwise it
1. sets `finished`;
2. sends `cancel(opts.ticketHandle)` from `skp/client.ts`, not awaited; a rejection is logged as `failed-connection-cancel-rejected` with the error's message and no handle;
3. calls `opts.sink.onTerminal` with today's two texts, unchanged.

Both listeners call it.

*Why one place.* It covers all callers, and a later caller cannot forget it. No caller's handling of the end changes. The cancel also precedes a caller's next request, which the tile manager makes inside its `onTerminal`.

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

**2.4 The log line.** In the `close` listener of `startStream`, before any call of the sink, and only where no end frame came and the page did not give the stream up itself. Level `stream-connection-closed`; text `opened=<yes|no> code=<n> clean=<yes|no>`. It must not hold the address, the port, the token, the subprotocols, the close reason, the ticket, a file name or a path. It names no consequence for the map. `transport.ts` forbids these words outside the adapter, so the line stands there alone.

**2.5 The words**
- `TICKET_TTL`, `kernel/src/skp.rs`: "ADR-019: an unredeemed ticket older than this is removed, and its stream cancelled, at the next call that enters the registry. No timer does it: with no such call the ticket keeps its lease until its dataset is closed or the process ends."
- `TERMINAL_ENTRY_MAX_AGE`, its last clause: "a client that disconnects after redemption is cleaned up by the data plane, not by this registry. A ticket never redeemed is not covered by that: it stays `Pending`, and [`TICKET_TTL`] says when it goes."
- `sweep_expired`, its sentence on the lockout: "Without an entry point reachable *before* the lease, that lockout would last until some other call swept. This one removes expired tickets before `viewport_query` leases; each lease comes back when its producer has ended. In an app that makes no further call it bounds nothing."
- `startStream`: its comment gains "A connection that ends with no end frame is cancelled over the control plane by its ticket: the kernel cannot see a connection that never reached it."
- **ADR-019, an appended note. DRAFT, the words are the advisor's:** "No timer sweeps a ticket: one older than `TICKET_TTL` is removed at the next call that enters the registry, and until then it keeps its lease. A page whose connection fails cancels the ticket itself. A ticket whose reply or cancel never arrived still waits for such a call, for the close of its dataset, or for the end of the process."
- KNOWN-LIMITATIONS item 56 is not touched. The untrue doc on when a producer starts has its own node.

**Not in this piece:** a retry, a timer, a change to `dataPlaneAttach`, a change to a caller's `onTerminal`.

## §3. Fixtures

Unit tests: a fake `WebSocket` that starts unopened, on the pattern of `adapterWs.test.ts`. App: the file BA.

## §4. Tests, each with its mutation

In `adapterWs.test.ts`:
- **T1.** `error` before `open`, then `close`: one cancel with the ticket, before the one `onTerminal`. *Mutations:* the cancel removed; the cancel moved after `onTerminal`.
- **T2.** `close` alone, before and after `open`: the same. *Mutation:* the `close` listener keeps its old body.
- **T3.** An end frame, a poisoned sink and a decode failure, each followed by `close`: no cancel over the control plane and no close line. *Mutations:* the cancel sent from `abandonStream`; the line written at every close.
- **T4.** A rejected cancel: one log line, no throw, `onTerminal` still called once. *Mutation:* the rejection swallowed.
- **T5.** The whole text of the close line, for a connection that had opened and one that had not, with a reason text in the event. *Mutations:* `opened` never set; the reason added.

In the new `streaming/failedConnection.test.ts`, with the real `startStream` and the real callers, and only `skp/client`, `dataPlaneClient` and the socket replaced:
- **P1 to P5.** One per row of §2.3. The connection fails: one cancel with that ticket, and the status, scan or Table state is the one the base gives. P2 has a queued tile and reads that the cancel comes before the next request. *Mutation:* the call in `connectionFailed` removed.
- **P6.** The attach is rejected after a plan has run: one cancel, before any request for the unplaced rows, and the same error thrown. *Mutations:* the call removed; the call moved after `endRefusedLook`.

## §5. Predictions, what stays, the races

**Predictions.** T1, T2, T4, T5 and P1 to P6 are red at the base. T3 is green there and guards. No existing test changes.

**The races.** At every place of §2.3 the same registry answers:

| Case | What happens |
|---|---|
| Cancel before the redemption | the ticket is retired; a later redemption is refused |
| Cancel beside the redemption | the lock orders them: refused, or redeemed and then cancelled |
| Cancel after the redemption | the producer is cancelled, as by any cancel |
| The producer has ended | nothing is left to stop; the answer is `requested`, `already_terminal` or `unknown` |
| The page had cancelled it already | a second cancel, answered `already_terminal` |
| The cancel is refused, or its channel is gone | one log line, lost too if the channel is gone; the ticket waits for the next sweep, the close or the exit |
| `error`, then `close` | `finished` holds: one cancel, one end |
| An earlier look, replaced and still running, fails | it is cancelled by its own ticket; the new look is not touched |

**What the user sees.** No text changes. Two effects are owned:
- The open Console lists the cancel and the log line, as it lists every other.
- If the file changed on disk, dropping the stream can end the session at once instead of at a later sweep, with today's message.

**Gaps, to stand in the code's comment:** a ticket whose reply never reached the page; a page that dies with no reload; `new WebSocket` throwing at once; the baseline arm's rejected attach.

**Falsified if** an existing test needs a new expectation, or E1 shows a sentence other than the base's.

## §6. Instruments and runs

No existing suite makes a connection fail: `failed-first-look.mjs` fails by a broken row, over a working connection. The new suite `e2e/failed-connection.mjs --at base|head` replaces `window.WebSocket` in the page, by `page.evaluate`, before the file is opened. The replacement is a subclass that sends the next n connections to a loopback port the test opened and closed. The product is not changed, and the failure is a real one in WebView2.
- **E1.** One failure, at the open. Base: the failed-load sentence, no `cancel` row in the Console. Head: the same sentence, one `cancel` row at `ok`, and one close line in the session log of this run, read by the suite's own script.
- **E2.** Four failures, by the open and three Applies of a predicate every row meets, then one Apply over a working connection, all within 25 s of the open. Base: refused with `engine.connections_exhausted`. Head: not refused. Void if the time is passed or the base is not refused.

Each is run once at the base and once at the head, unless §40 (vii) asks for more. Before the build gates: the shell's tests, type check and build; the kernel's build and tests; every mutation of §4; `verify-cites`; `verify-test-claims`; and the suites `console`, `failed-first-look`, `table` and `unplaced-rows`.

## §7. Declared values and ceilings

| File | Lines |
|---|---|
| `streaming/adapterWs.ts` | 32 |
| `residency/candidateArmSession.ts` | 6 |
| `kernel/src/skp.rs`, comments only | 22 |
| `adapterWs.test.ts` | 110 |
| `failedConnection.test.ts`, new | 230 |
| `e2e/failed-connection.mjs`, new | 170 |
| `package.json`, `e2e/README.md`, ADR-019's note | 20 |
| **Total: 9 files** | **590** |

**The size stop is lines added plus removed:** 750 in all, 60 for the two product files, 10 files. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. A cancel sent for a stream that ended by a frame.
2. A cancel awaited before the user hears of the failure.
3. A new text on screen, or a caller's `onTerminal` changed.
4. A retry or a timer.
5. The close line with the address, port, token, reason, ticket or path in it.
6. A code line changed in `kernel/`, or any change in `protocol/`.
7. A place of §2.3 with no test through the real caller.
8. An existing assertion changed.
9. A test hook added to the product to make a connection fail.

## §9. Gates

- **Posture, by this form:**
  - docs/09: nothing changes in what it covers.
  - How the data channel admits a consumer (ADR-019, ADR-020): nothing changes; a cancelled ticket is refused as today.
  - What the page may call: nothing new; `cancel` is called today with the same kind of handle, and this piece adds occasions.
- **Form gates (2), before code:** architect, reviewer. **Build gates (2):** architect, reviewer, over the whole diff. Each says what the piece changes of the three postures and reads §5's table against the code.
- **Before the pull request leaves draft:** E1 and E2 recorded at base and head; the note on ADR-019 in the advisor's words; continuous integration green with main in.
- **Operator:** nothing to sit; no text changes.

## §10. Amendments

None.

---

## What I did not check

- Nothing was built or run. H1, H2 and every red or green are predictions.
- Whether pull requests 469, 477 or 493 touch the nine files. The two shared product files are `frontends/shell/src/streaming/adapterWs.ts` and `frontends/shell/src/residency/candidateArmSession.ts`.
- Whether BA has a column that gives E2 a predicate every row meets. The worker names one.
- How the shell finds this run's session log when the suite moves its data folder. `residency-harness.mjs` resolves such a path; I did not follow it to the end.
- Whether an existing test asserts that no cancel follows a failed connection. I read the test files' mocks and searched, but not every test.
- Whether WebView2 reports a refused loopback connection exactly as H1 says.
- Whether the data channel's own cleanup frees a redeemed stream whose connection breaks. I took that from the reading. The cancel does not depend on it.

REPORT PATH: state/drafts/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-draft-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. A draft: no gate has read it, and nothing is built from it.*
